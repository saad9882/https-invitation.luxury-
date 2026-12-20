import { getAuthUser } from "@/lib/auth";
import clientPromise from "@/lib/mongodb";

export interface AuthenticatedAdmin {
  id: string;
  email: string;
  name: string;
}

/**
 * Enforces strict authentication & admin authorization for chatbot management endpoints.
 * Requires a valid signed session cookie/token AND either:
 * 1. Email listed in CHATBOT_ADMIN_EMAILS / ADMIN_EMAILS env var, OR
 * 2. User document in MongoDB `wedding_app.users` has `role: "admin"`.
 */
export async function requireChatbotAdmin(request: Request): Promise<{
  ok: boolean;
  status: number;
  admin?: AuthenticatedAdmin;
  error?: string;
}> {
  const user = await getAuthUser(request);
  if (!user) {
    return { ok: false, status: 401, error: "Authentication required" };
  }

  const normalizedEmail = user.email.toLowerCase().trim();
  const envAdmins = (process.env.CHATBOT_ADMIN_EMAILS || process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((s) => s.toLowerCase().trim())
    .filter(Boolean);

  if (envAdmins.includes(normalizedEmail)) {
    return { ok: true, status: 200, admin: user };
  }

  try {
    const client = await clientPromise;
    const db = client.db("wedding_app");
    const dbUser = await db.collection("users").findOne({ email: normalizedEmail });
    if (dbUser && dbUser.role === "admin") {
      return { ok: true, status: 200, admin: user };
    }
  } catch (err) {
    console.error("Admin role lookup error:", err);
  }

  return {
    ok: false,
    status: 403,
    error: "Forbidden: Admin privileges required",
  };
}
