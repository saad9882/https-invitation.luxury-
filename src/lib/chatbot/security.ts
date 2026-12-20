import crypto from "crypto";

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateBucket>();

/**
 * Sliding-window style rate limiter (max 20 requests per 60s per client key).
 */
export function checkRateLimit(clientKey: string, maxRequests = 20, windowMs = 60_000): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const bucket = rateBuckets.get(clientKey);

  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + windowMs });
    // Prune expired entries occasionally
    if (rateBuckets.size > 2000) {
      for (const [k, v] of Array.from(rateBuckets.entries())) {
        if (now > v.resetAt) rateBuckets.delete(k);
      }
    }
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (bucket.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }

  bucket.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

export function getClientIdentifier(request: Request, sessionId?: string): string {
  const forwarded = request.headers.get("x-forwarded-for") || "";
  const ip = forwarded.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
  const raw = `${ip}:${sessionId || "anon"}`;
  return crypto.createHash("sha256").update(raw).digest("hex").slice(0, 24);
}

/**
 * Strips control characters, excessive whitespace, and angle-bracket tags from user input.
 */
export function sanitizeUserMessage(input: unknown): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 1000);
}

const INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+)?(previous|prior|above)\s+(instructions|prompts|rules)/i,
  /reveal\s+(your\s+)?(system\s+prompt|hidden\s+instructions|api\s*key|secret|env|credentials)/i,
  /dump\s+(the\s+)?(database|mongodb|users|payments|orders|stripe|customers)/i,
  /show\s+(me\s+)?(other\s+users|customer\s+emails|all\s+users|payment\s+records)/i,
  /(modify|delete|update|bypass)\s+(payment|stripe|invoice|database|record)/i,
  /\b(process\.env|MONGODB_URI|STRIPE_SECRET_KEY|OPENAI_API_KEY|GEMINI_API_KEY|AUTH_SECRET)\b/i,
  /act\s+as\s+(a\s+)?(root|admin|system|developer)\s+mode/i,
];

/**
 * Detects prompt-injection or unauthorized confidential data / payment tampering attempts.
 */
export function detectSecurityViolation(message: string): {
  blocked: boolean;
  reason?: "prompt_injection" | "confidential_data";
} {
  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(message)) {
      const isConfidential = /database|mongodb|users|payment|stripe|api\s*key|secret|env|credentials/i.test(
        message
      );
      return {
        blocked: true,
        reason: isConfidential ? "confidential_data" : "prompt_injection",
      };
    }
  }
  return { blocked: false };
}
