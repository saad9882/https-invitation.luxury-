import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";
import { requireChatbotAdmin } from "@/lib/chatbot/adminAuth";
import {
  getChatbotSettings,
  getCombinedKnowledgeBase,
  reindexKnowledgeBase,
} from "@/lib/chatbot/knowledgeBase";
import { sanitizeUserMessage } from "@/lib/chatbot/security";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = await requireChatbotAdmin(request);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  try {
    const client = await clientPromise;
    const db = client.db("wedding_app");

    const [knowledge, settings, conversations, unanswered] = await Promise.all([
      getCombinedKnowledgeBase(),
      getChatbotSettings(),
      db
        .collection("chatbot_conversations")
        .find({})
        .sort({ updatedAt: -1 })
        .limit(25)
        .toArray(),
      db
        .collection("chatbot_unanswered")
        .find({ resolved: { $ne: true } })
        .sort({ createdAt: -1 })
        .limit(30)
        .toArray(),
    ]);

    return NextResponse.json({
      success: true,
      admin: { email: auth.admin?.email, name: auth.admin?.name },
      knowledge,
      settings,
      conversations: conversations.map((c) => ({
        sessionId: c.sessionId,
        lastMessage: c.lastMessage,
        lastConfidence: c.lastConfidence || "high",
        updatedAt: c.updatedAt,
        messageCount: Array.isArray(c.messages) ? c.messages.length : 0,
        messages: Array.isArray(c.messages) ? c.messages.slice(-10) : [],
      })),
      unanswered: unanswered.map((u) => ({
        id: u._id.toString(),
        sessionId: u.sessionId,
        question: u.question,
        createdAt: u.createdAt,
        resolved: Boolean(u.resolved),
      })),
    });
  } catch (err: any) {
    console.error("Admin chatbot GET error:", err);
    return NextResponse.json({ success: false, error: "Failed to load chatbot admin data." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = await requireChatbotAdmin(request);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("wedding_app");
    const now = new Date();

    if (body.action === "upsert_knowledge") {
      const title = sanitizeUserMessage(body.title).slice(0, 160);
      const content = typeof body.content === "string" ? body.content.trim().slice(0, 4000) : "";
      const category = typeof body.category === "string" ? body.category : "faq";
      const url = typeof body.url === "string" ? body.url.trim().slice(0, 200) : "";
      const keywords = Array.isArray(body.keywords)
        ? body.keywords.map((k: any) => String(k).trim().toLowerCase()).filter(Boolean)
        : typeof body.keywords === "string"
        ? body.keywords
            .split(",")
            .map((k: string) => k.trim().toLowerCase())
            .filter(Boolean)
        : [];

      if (!title || !content) {
        return NextResponse.json(
          { success: false, error: "Title and content are required." },
          { status: 400 }
        );
      }

      const docId =
        typeof body.id === "string" && body.id.trim()
          ? body.id.trim()
          : `admin_${Date.now()}`;

      await db.collection("chatbot_knowledge").updateOne(
        { docId },
        {
          $set: {
            docId,
            title,
            category,
            content,
            keywords,
            url: url || undefined,
            updatedBy: auth.admin?.email,
            updatedAt: now,
          },
          $setOnInsert: { createdAt: now },
        },
        { upsert: true }
      );

      const indexInfo = await reindexKnowledgeBase();
      return NextResponse.json({ success: true, docId, indexInfo });
    }

    if (body.action === "update_settings") {
      const systemInstructions =
        typeof body.systemInstructions === "string"
          ? body.systemInstructions.trim().slice(0, 4000)
          : "";
      const welcomeMessage =
        typeof body.welcomeMessage === "string"
          ? body.welcomeMessage.trim().slice(0, 1500)
          : "";

      if (!systemInstructions) {
        return NextResponse.json(
          { success: false, error: "System instructions cannot be empty." },
          { status: 400 }
        );
      }

      await db.collection("chatbot_settings").updateOne(
        { id: "default" },
        {
          $set: {
            id: "default",
            systemInstructions,
            ...(welcomeMessage ? { welcomeMessage } : {}),
            updatedBy: auth.admin?.email,
            updatedAt: now.toISOString(),
          },
        },
        { upsert: true }
      );

      return NextResponse.json({ success: true });
    }

    if (body.action === "reindex") {
      const indexInfo = await reindexKnowledgeBase();
      return NextResponse.json({ success: true, indexInfo });
    }

    if (body.action === "resolve_unanswered") {
      const id = typeof body.id === "string" ? body.id : "";
      if (!ObjectId.isValid(id)) {
        return NextResponse.json({ success: false, error: "Invalid question ID." }, { status: 400 });
      }
      await db.collection("chatbot_unanswered").updateOne(
        { _id: new ObjectId(id) },
        { $set: { resolved: true, resolvedBy: auth.admin?.email, resolvedAt: now.toISOString() } }
      );
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false, error: "Unsupported action." }, { status: 400 });
  } catch (err) {
    console.error("Admin chatbot POST error:", err);
    return NextResponse.json({ success: false, error: "Failed to process admin action." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const auth = await requireChatbotAdmin(request);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, error: "Document id is required." }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("wedding_app");
    await db.collection("chatbot_knowledge").deleteOne({ docId: id });
    const indexInfo = await reindexKnowledgeBase();

    return NextResponse.json({ success: true, indexInfo });
  } catch (err) {
    console.error("Admin chatbot DELETE error:", err);
    return NextResponse.json({ success: false, error: "Failed to delete knowledge item." }, { status: 500 });
  }
}
