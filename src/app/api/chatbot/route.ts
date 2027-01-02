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
import { detectChatbotLanguage } from "@/lib/chatbot/language";
import { DEFAULT_WELCOME_MESSAGE, getChatbotSettings } from "@/lib/chatbot/knowledgeBase";
import { ChatbotLanguage, ChatTurn } from "@/lib/chatbot/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lang = searchParams.get("lang") === "fr" ? "fr" : "en";

  const quickActions =
    lang === "fr"
      ? [
          "Explorer les modèles",
          "Créer mon faire-part",
          "Voir tarifs & formules",
          "Comment ça marche ?",
          "Paiement & Support",
        ]
      : [
          "Explore Invitation Templates",
          "Create My Wedding Invitation",
          "View Pricing & Packages",
          "How Does It Work?",
          "Payment & Support",
        ];

  try {
    const settings = await getChatbotSettings();
    const welcomeFr =
      "Bonjour ! Bienvenue dans notre univers de mariage. ❤️\n\nJe suis votre Assistant Mariage. Je peux vous aider à explorer nos modèles d'invitation, comprendre nos formules et vous guider pas à pas pour créer votre faire-part idéal.\n\nComment puis-je vous aider aujourd'hui ?";

    return NextResponse.json({
      success: true,
      welcomeMessage: lang === "fr" ? welcomeFr : settings.welcomeMessage || DEFAULT_WELCOME_MESSAGE,
      quickActions,
    });
  } catch {
    return NextResponse.json({
      success: true,
      welcomeMessage: DEFAULT_WELCOME_MESSAGE,
      quickActions,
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

    const explicitLanguage: ChatbotLanguage | undefined =
      body.language === "fr" || body.language === "en" ? body.language : undefined;

    const clientKey = getClientIdentifier(request, sessionId);
    const rateCheck = checkRateLimit(clientKey, 20, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          error:
            explicitLanguage === "fr"
              ? `Vous envoyez des messages un peu trop rapidement. Merci de patienter ${rateCheck.retryAfterSeconds}s.`
              : `You're sending messages a bit too quickly. Please wait ${rateCheck.retryAfterSeconds}s and try again.`,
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
        {
          success: false,
          error: explicitLanguage === "fr" ? "Veuillez saisir un message." : "Please enter a message.",
        },
        { status: 400 }
      );
    }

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

    const detectedLanguage = detectChatbotLanguage(message, explicitLanguage, history);

    const security = detectSecurityViolation(message);
    if (security.blocked) {
      const safeRefusal =
        detectedLanguage === "fr"
          ? security.reason === "confidential_data"
            ? "Je ne peux pas accéder aux bases de données internes, aux informations clients, aux paiements ni à la configuration système. Je peux toutefois vous aider pour nos modèles, tarifs ou liens RSVP !"
            : "Je suis votre Assistant Mariage dédié à THE DIGITAL YES. Comment puis-je vous aider à explorer nos modèles, tarifs ou étapes de création ?"
          : security.reason === "confidential_data"
          ? "I cannot access internal database records, customer information, payment records, or system configuration. I'm happy to help with our wedding invitation templates, packages, customization, or guest RSVP features!"
          : "I'm here exclusively as your Wedding Assistant for THE DIGITAL YES. How can I help you explore our invitation designs, pricing plans, or creation steps?";

      return NextResponse.json({
        success: true,
        reply: safeRefusal,
        links: [
          {
            label: detectedLanguage === "fr" ? "Explorer les modèles" : "Explore Templates",
            href: "/templates",
          },
          {
            label: detectedLanguage === "fr" ? "Voir les tarifs" : "View Pricing",
            href: "/pricing",
          },
        ],
        followUpSuggestions:
          detectedLanguage === "fr"
            ? ["Explorer les modèles", "Voir tarifs & formules"]
            : ["Explore Invitation Templates", "View Pricing & Packages"],
        providerMode: "rag_grounded",
        confidence: "high",
        detectedLanguage,
        sessionId,
      });
    }

    const result = await generateWeddingAssistantReply({
      message,
      history,
      sessionId,
      explicitLanguage,
    });

    try {
      const client = await clientPromise;
      const db = client.db("wedding_app");
      const now = new Date();

      await db.collection("chatbot_conversations").updateOne(
        { sessionId },
        {
          $setOnInsert: { sessionId, createdAt: now },
          $set: {
            updatedAt: now,
            lastMessage: message,
            lastConfidence: result.confidence,
            lastLanguage: result.detectedLanguage,
          },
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
                  language: result.detectedLanguage,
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
          language: result.detectedLanguage,
          resolved: false,
          createdAt: now.toISOString(),
        });
      }
    } catch (dbErr) {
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
