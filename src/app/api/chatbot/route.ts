import crypto from "crypto";
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import {
  checkRateLimit,
  detectSecurityViolation,
  getClientIdentifier,
  sanitizeUserMessage,
} from "@/lib/chatbot/security";
import { generateWeddingAssistantReply } from "@/lib/chatbot/engine";
import { DEFAULT_WELCOME_MESSAGE, getChatbotSettings } from "@/lib/chatbot/knowledgeBase";
import { ChatTurn } from "@/lib/chatbot/types";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const settings = await getChatbotSettings();
    return NextResponse.json({
      success: true,
      welcomeMessage: settings.welcomeMessage || DEFAULT_WELCOME_MESSAGE,
      quickActions: [
        "Explore Invitation Templates",
        "Create My Wedding Invitation",
        "View Pricing & Packages",
        "How Does It Work?",
        "Payment & Support",
      ],
    });
  } catch {
    return NextResponse.json({
      success: true,
      welcomeMessage: DEFAULT_WELCOME_MESSAGE,
      quickActions: [
        "Explore Invitation Templates",
        "Create My Wedding Invitation",
        "View Pricing & Packages",
        "How Does It Work?",
        "Payment & Support",
      ],
    });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const rawSessionId = typeof body.sessionId === "string" ? body.sessionId : "";
    const sessionId =
      /^[a-zA-Z0-9_-]{8,64}$/.test(rawSessionId)
        ? rawSessionId
        : `wa_${crypto.randomBytes(12).toString("hex")}`;

    // Rate limiting per IP + session
    const clientKey = getClientIdentifier(request, sessionId);
    const rateCheck = checkRateLimit(clientKey, 20, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `You're sending messages a bit too quickly. Please wait ${rateCheck.retryAfterSeconds}s and try again.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
        }
      );
    }

    const message = sanitizeUserMessage(body.message);
    if (!message) {
      return NextResponse.json(
        { success: false, error: "Please enter a message." },
        { status: 400 }
      );
    }

    // Prompt injection & confidential data protection
    const security = detectSecurityViolation(message);
    if (security.blocked) {
      const safeRefusal =
        security.reason === "confidential_data"
          ? "I cannot access internal database records, customer information, payment records, or system configuration. I'm happy to help with our wedding invitation templates, packages, customization, or guest RSVP features!"
          : "I'm here exclusively as your Wedding Assistant for THE DIGITAL YES. How can I help you explore our invitation designs, pricing plans, or creation steps?";

      return NextResponse.json({
        success: true,
        reply: safeRefusal,
        links: [
          { label: "Explore Templates", href: "/templates" },
          { label: "View Pricing", href: "/pricing" },
        ],
        followUpSuggestions: ["Explore Invitation Templates", "View Pricing & Packages"],
        providerMode: "rag_grounded",
        confidence: "high",
        sessionId,
      });
    }

    // Sanitize conversation history
    const rawHistory = Array.isArray(body.history) ? body.history : [];
    const history: ChatTurn[] = rawHistory
      .slice(-10)
      .filter(
        (item: any) =>
          item &&
          (item.role === "user" || item.role === "assistant") &&
          typeof item.content === "string"
      )
      .map((item: any) => ({
        role: item.role,
        content: sanitizeUserMessage(item.content),
      }))
      .filter((item: ChatTurn) => item.content.length > 0);

    const result = await generateWeddingAssistantReply({
      message,
      history,
      sessionId,
    });

    // Persist conversation & unanswered log separately from customer/payment tables
    try {
      const client = await clientPromise;
      const db = client.db("wedding_app");
      const now = new Date();

      await db.collection("chatbot_conversations").updateOne(
        { sessionId },
        {
          $setOnInsert: { sessionId, createdAt: now },
          $set: { updatedAt: now, lastMessage: message, lastConfidence: result.confidence },
          $push: {
            messages: {
              $each: [
                { role: "user", content: message, timestamp: now.toISOString() },
                {
                  role: "assistant",
                  content: result.reply,
                  links: result.links,
                  confidence: result.confidence,
                  providerMode: result.providerMode,
                  timestamp: now.toISOString(),
                },
              ],
              $slice: -40,
            },
          } as any,
        },
        { upsert: true }
      );

      if (result.confidence === "low") {
        await db.collection("chatbot_unanswered").insertOne({
          sessionId,
          question: message,
          normalizedQuestion: message.toLowerCase(),
          resolved: false,
          createdAt: now.toISOString(),
        });
      }
    } catch (dbErr) {
      // Do not fail user chat response if logging hits transient DB issue
      console.warn("Chatbot conversation persistence skipped:", dbErr);
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Chatbot POST error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Our Wedding Assistant is momentarily busy. Please try again in a moment.",
      },
      { status: 500 }
    );
  }
}
