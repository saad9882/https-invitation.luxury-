import { KnowledgeDocument } from "./types";

const STOPWORDS = new Set([
  "the", "a", "an", "is", "are", "was", "were", "do", "does", "did", "can", "could",
  "how", "what", "when", "where", "which", "who", "why", "i", "me", "my", "we", "our",
  "you", "your", "to", "for", "of", "in", "on", "at", "by", "with", "about", "and", "or",
  "it", "this", "that", "there", "have", "has", "will", "would", "please", "hi", "hello",
]);

const SYNONYM_MAP: Record<string, string[]> = {
  price: ["cost", "pricing", "package", "packages", "plan", "plans", "euro", "fee", "tarif"],
  cost: ["price", "pricing", "package", "plan", "euro"],
  pricing: ["price", "cost", "package", "packages", "plan", "plans"],
  package: ["plan", "plans", "pricing", "tier", "essential", "premium", "excellence"],
  template: ["design", "designs", "style", "styles", "theme", "card", "invitation"],
  design: ["template", "templates", "style", "styles", "theme", "custom"],
  invite: ["invitation", "invitations", "guest", "guests", "share", "rsvp"],
  guest: ["guests", "invite", "rsvp", "link", "dashboard", "plus"],
  pay: ["payment", "checkout", "stripe", "card", "buy", "purchase"],
  refund: ["cancel", "cancellation", "money", "policy", "guarantee"],
  create: ["make", "build", "customize", "edit", "start", "design"],
  save: ["save the date", "announcement", "3d", "popup", "pdf"],
  music: ["audio", "song", "sound"],
  support: ["help", "contact", "email", "issue", "problem", "faq"],
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w));
}

/**
 * Simple Damerau-Levenshtein bounded edit distance (for typo tolerance).
 */
function editDistance(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const dp: number[][] = Array.from({ length: a.length + 1 }, () =>
    Array(b.length + 1).fill(0)
  );
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[a.length][b.length];
}

function expandTokensWithSynonyms(tokens: string[]): string[] {
  const expanded = new Set<string>(tokens);
  for (const t of tokens) {
    if (SYNONYM_MAP[t]) {
      for (const syn of SYNONYM_MAP[t]) expanded.add(syn);
    }
    // Also fuzzy-match keys in synonym map for typos like "pricng" or "invtation"
    for (const [key, syns] of Object.entries(SYNONYM_MAP)) {
      if (t.length >= 4 && editDistance(t, key) <= 1) {
        expanded.add(key);
        for (const syn of syns) expanded.add(syn);
      }
    }
  }
  return Array.from(expanded);
}

export interface RetrievedDocument {
  doc: KnowledgeDocument;
  score: number;
}

/**
 * Retrieves top-k most relevant knowledge base documents using synonym expansion,
 * typo-tolerant matching, and keyword/title boosting.
 */
export function retrieveRelevantDocs(
  query: string,
  docs: KnowledgeDocument[],
  topK = 5
): RetrievedDocument[] {
  const rawTokens = tokenize(query);
  const queryTokens = expandTokensWithSynonyms(rawTokens);
  const lowerQuery = query.toLowerCase();

  const scored: RetrievedDocument[] = docs.map((doc) => {
    const titleLower = doc.title.toLowerCase();
    const contentLower = doc.content.toLowerCase();
    const keywordSet = new Set(doc.keywords.map((k) => k.toLowerCase()));
    const docWords = Array.from(new Set(tokenize(`${doc.title} ${doc.content}`)));

    let score = 0;

    // Exact phrase boost in title or keywords
    if (lowerQuery.includes("save the date") && doc.category === "save_the_dates") {
      score += 8;
    }
    if (
      (lowerQuery.includes("how much") ||
        lowerQuery.includes("cost") ||
        lowerQuery.includes("price") ||
        lowerQuery.includes("pricing") ||
        lowerQuery.includes("package")) &&
      doc.category === "pricing"
    ) {
      score += 6;
    }

    for (const qt of queryTokens) {
      const isOriginal = rawTokens.includes(qt);
      const weight = isOriginal ? 2.2 : 1.0;

      if (keywordSet.has(qt)) {
        score += 3.5 * weight;
      }
      if (titleLower.includes(qt)) {
        score += 2.8 * weight;
      }
      if (contentLower.includes(qt)) {
        score += 1.4 * weight;
      } else if (isOriginal && qt.length >= 5) {
        // Typo tolerance against doc vocabulary
        for (const dw of docWords) {
          if (Math.abs(dw.length - qt.length) <= 1 && editDistance(qt, dw) === 1) {
            score += 1.8;
            break;
          }
        }
      }
    }

    // Prefer admin-curated docs slightly on tie so admin overrides surface naturally
    if (doc.source === "admin" && score > 0) {
      score += 0.6;
    }

    return { doc, score };
  });

  return scored
    .filter((item) => item.score > 0.5)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}
