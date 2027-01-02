import { ChatbotLanguage, ChatTurn } from "./types";

const FRENCH_MARKERS = [
  "bonjour",
  "bonsoir",
  "salut",
  "coucou",
  "merci",
  "svp",
  "combien",
  "coûte",
  "coute",
  "prix",
  "tarif",
  "tarifs",
  "forfait",
  "forfaits",
  "formule",
  "formules",
  "modèle",
  "modèles",
  "modele",
  "modeles",
  "faire-part",
  "faire part",
  "mariage",
  "invité",
  "invités",
  "invite",
  "invites",
  "inviter",
  "personnaliser",
  "personnalisation",
  "paiement",
  "payer",
  "remboursement",
  "annulation",
  "langue",
  "langues",
  "français",
  "francais",
  "anglais",
  "comment",
  "créer",
  "creer",
  "aide",
  "besoin",
  "je veux",
  "j'aimerais",
  "est-ce",
  "avez-vous",
  "puis-je",
  "votre",
  "vos",
  "notre",
  "quel",
  "quelle",
  "quels",
  "quelles",
  "fonctionne",
  "marche",
  "carte",
  "musique",
  "essentiel",
];

const ENGLISH_MARKERS = [
  "hello",
  "hi",
  "hey",
  "how much",
  "price",
  "pricing",
  "cost",
  "package",
  "packages",
  "template",
  "templates",
  "wedding",
  "invitation",
  "invitations",
  "guests",
  "invite my",
  "customize",
  "payment",
  "refund",
  "language",
  "english",
  "french",
  "create",
  "explore",
  "help",
  "does it work",
  "what options",
  "do you have",
];

/**
 * Automatically detects whether the user's message is in French or English.
 * French characters or French keywords override a default English UI state so
 * visitors writing in French naturally receive French responses even without toggling.
 */
export function detectChatbotLanguage(
  message: string,
  explicitLanguage?: unknown,
  history: ChatTurn[] = []
): ChatbotLanguage {
  const lower = message.toLowerCase();
  const hasFrenchAccents = /[éèêëàâçùûîïôœ]/i.test(message);

  let frScore = hasFrenchAccents ? 2 : 0;
  let enScore = 0;

  for (const marker of FRENCH_MARKERS) {
    if (lower.includes(marker)) frScore += 2;
  }
  for (const marker of ENGLISH_MARKERS) {
    if (lower.includes(marker)) enScore += 2;
  }

  // Common French short function words
  if (/\b(je|tu|nous|vous|mon|ma|mes|un|une|des|les|pour|avec|dans|sur|qui|que|quoi|oui|non)\b/i.test(lower)) {
    frScore += 1.5;
  }
  if (/\b(the|and|for|with|what|how|can|my|your|we|you|do|does|is|are)\b/i.test(lower)) {
    enScore += 1.5;
  }

  if (frScore > enScore && frScore >= 2) return "fr";
  if (enScore > frScore && enScore >= 2) return "en";

  if (explicitLanguage === "fr" || explicitLanguage === "en") {
    return explicitLanguage;
  }

  // Fallback to most recent user turn if ambiguous short follow-up
  const lastUser = [...history].reverse().find((h) => h.role === "user")?.content || "";
  if (lastUser) {
    const lastLower = lastUser.toLowerCase();
    if (/[éèêëàâçùûîïôœ]/i.test(lastUser) || FRENCH_MARKERS.some((m) => lastLower.includes(m))) {
      return "fr";
    }
  }

  return "en";
}
