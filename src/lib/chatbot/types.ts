export type KnowledgeCategory =
  | "templates"
  | "save_the_dates"
  | "pricing"
  | "workflow"
  | "features"
  | "faq"
  | "support"
  | "policy";

export interface KnowledgeDocument {
  id: string;
  title: string;
  category: KnowledgeCategory;
  content: string;
  keywords: string[];
  url?: string;
  source: "codebase" | "admin";
  updatedAt?: string;
}

export interface ChatActionLink {
  label: string;
  href: string;
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
  links?: ChatActionLink[];
  timestamp?: string;
}

export interface ChatbotSettings {
  id: "default";
  systemInstructions: string;
  welcomeMessage: string;
  updatedAt: string;
}

export interface UnansweredQuestion {
  id: string;
  sessionId: string;
  question: string;
  normalizedQuestion: string;
  createdAt: string;
  resolved: boolean;
  adminNote?: string;
}

export type ChatbotLanguage = "en" | "fr";

export interface ChatbotResponsePayload {
  success: boolean;
  reply: string;
  links: ChatActionLink[];
  followUpSuggestions?: string[];
  providerMode: "gemini" | "openai" | "rag_grounded";
  confidence: "high" | "medium" | "low";
  detectedLanguage: ChatbotLanguage;
  sessionId: string;
}
