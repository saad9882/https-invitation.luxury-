import { TEMPLATES, SAVE_THE_DATES } from "@/data/templates";
import { PLANS } from "@/lib/plans";
import { getChatbotSettings, getCombinedKnowledgeBase } from "./knowledgeBase";
import { retrieveRelevantDocs, RetrievedDocument } from "./retriever";
import { ChatActionLink, ChatbotResponsePayload, ChatTurn, KnowledgeDocument } from "./types";

function dedupeLinks(links: ChatActionLink[]): ChatActionLink[] {
  const seen = new Set<string>();
  return links.filter((l) => {
    if (seen.has(l.href)) return false;
    seen.add(l.href);
    return true;
  });
}

function buildLinksForDocs(docs: RetrievedDocument[], queryLower: string): ChatActionLink[] {
  const links: ChatActionLink[] = [];

  for (const { doc } of docs) {
    if (doc.url) {
      if (doc.category === "templates") {
        links.push({ label: "Explore Templates", href: doc.url });
      } else if (doc.category === "pricing") {
        links.push({ label: "View Pricing & Plans", href: doc.url });
      } else if (doc.category === "save_the_dates") {
        links.push({ label: "Explore Save the Dates", href: "/#save-the-dates" });
      } else if (doc.category === "workflow") {
        links.push({ label: "Start Designing", href: "/templates" });
      } else if (doc.category === "features") {
        links.push({ label: "Open Dashboard", href: doc.url });
      } else if (doc.category === "policy") {
        links.push({ label: "Go to Checkout", href: "/checkout" });
      }
    }
  }

  if (queryLower.includes("custom") || queryLower.includes("bespoke") || queryLower.includes("excellence")) {
    links.unshift({ label: "Bespoke Concierge", href: "/design/custom?plan=excellence" });
  }
  if (queryLower.includes("login") || queryLower.includes("sign in") || queryLower.includes("account")) {
    links.unshift({ label: "Sign In / Register", href: "/login" });
  }

  return dedupeLinks(links).slice(0, 3);
}

/**
 * Combines the latest user message with recent conversation context so follow-up
 * questions ("How much does it cost?", "What about floral ones?") resolve accurately.
 */
function buildContextAwareQuery(message: string, history: ChatTurn[]): string {
  const lower = message.toLowerCase();
  const lastUserTurn = [...history].reverse().find((t) => t.role === "user")?.content || "";
  const lastAssistantTurn = [...history].reverse().find((t) => t.role === "assistant")?.content || "";

  const isFollowUp =
    message.split(/\s+/).length <= 8 ||
    /\b(it|that|this|they|those|them|one|ones|more|cost|much|how)\b/i.test(lower);

  if (isFollowUp && (lastUserTurn || lastAssistantTurn)) {
    return `${message} ${lastUserTurn}`.trim();
  }
  return message;
}

/**
 * Attempts real LLM generation via Gemini or OpenAI using server-side env credentials.
 * Returns null if no provider key is configured or if the external request fails.
 */
async function tryExternalLLM(
  systemInstructions: string,
  retrievedDocs: RetrievedDocument[],
  history: ChatTurn[],
  userMessage: string
): Promise<{ reply: string; providerMode: "gemini" | "openai" } | null> {
  const contextBlock = retrievedDocs
    .map((r, idx) => `[Source ${idx + 1}: ${r.doc.title}]\n${r.doc.content}`)
    .join("\n\n");

  const fullSystemPrompt = `${systemInstructions}\n\nVERIFIED WEBSITE KNOWLEDGE BASE:\n${contextBlock}\n\nIf the user's question is not covered by the verified knowledge above, politely say you don't have that exact detail documented and direct them to privacy@luxuryinvitation.co or our concierge page (/design/custom). Keep answers concise (2–5 sentences or short clear bullets).`;

  const recentHistory = history.slice(-6);

  // 1. Google Gemini API (if GEMINI_API_KEY or GOOGLE_API_KEY is set)
  const geminiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (geminiKey) {
    try {
      const contents = [
        ...recentHistory.map((turn) => ({
          role: turn.role === "assistant" ? "model" : "user",
          parts: [{ text: turn.content }],
        })),
        { role: "user", parts: [{ text: userMessage }] },
      ];

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 12_000);
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: fullSystemPrompt }] },
            contents,
            generationConfig: { temperature: 0.35, maxOutputTokens: 450 },
          }),
          signal: controller.signal,
        }
      );
      clearTimeout(timeout);

      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) return { reply: text, providerMode: "gemini" };
      }
    } catch (err) {
      console.warn("Gemini API fallback triggered:", err);
    }
  }

  // 2. OpenAI API (if OPENAI_API_KEY is set)
  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey) {
    try {
      const messages = [
        { role: "system", content: fullSystemPrompt },
        ...recentHistory.map((t) => ({ role: t.role, content: t.content })),
        { role: "user", content: userMessage },
      ];

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 12_000);
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          messages,
          temperature: 0.35,
          max_tokens: 450,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (res.ok) {
        const data = await res.json();
        const text = data?.choices?.[0]?.message?.content?.trim();
        if (text) return { reply: text, providerMode: "openai" };
      }
    } catch (err) {
      console.warn("OpenAI API fallback triggered:", err);
    }
  }

  return null;
}

/**
 * Grounded conversational synthesizer backed strictly by verified website data & RAG docs.
 * Used when external LLM credentials are not set or unavailable.
 */
function buildGroundedResponse(
  message: string,
  history: ChatTurn[],
  retrieved: RetrievedDocument[],
  allDocs: KnowledgeDocument[]
): {
  reply: string;
  links: ChatActionLink[];
  followUpSuggestions: string[];
  confidence: "high" | "medium" | "low";
} {
  const lower = message.toLowerCase();
  const prevContext = history.map((h) => h.content.toLowerCase()).join(" ");

  // Greeting check
  if (/^(hi|hello|hey|bonjour|good\s*(morning|afternoon|evening)|hola)\b/i.test(lower.trim()) && message.trim().length < 24) {
    return {
      reply:
        "Hello! Welcome to our wedding world. ❤️ I'm your Wedding Assistant. Would you like help choosing an invitation style, comparing our Essential, Premium, and Excellence plans, or learning how guest RSVPs work?",
      links: [
        { label: "Explore Templates", href: "/templates" },
        { label: "View Pricing", href: "/pricing" },
      ],
      followUpSuggestions: ["Explore Invitation Templates", "View Pricing & Packages", "How Does It Work?"],
      confidence: "high",
    };
  }

  // Specific Admin FAQ override check: if top match is admin-created and high score, lead with it!
  if (retrieved.length > 0 && retrieved[0].doc.source === "admin" && retrieved[0].score >= 6) {
    const topAdmin = retrieved[0].doc;
    return {
      reply: topAdmin.content,
      links: topAdmin.url ? [{ label: "Learn More", href: topAdmin.url }] : [],
      followUpSuggestions: ["View Pricing & Packages", "Explore Invitation Templates"],
      confidence: "high",
    };
  }

  // Refund / cancellation policy question
  if (/\b(refund|refunds|cancel|cancellation|money\s*back)\b/i.test(lower)) {
    return {
      reply:
        "Our Terms of Service and Privacy Policy do not list an automated refund or cancellation schedule online. However, you can preview every live demo and customize your invitation before paying — there is no commitment until checkout. Every plan also includes real proofs and revision rounds (2 in Essential, 4 in Premium, 4+ in Excellence). For specific billing or cancellation questions, please contact privacy@luxuryinvitation.co or message our concierge team.",
      links: [
        { label: "Contact Concierge", href: "/design/custom" },
        { label: "Terms of Service", href: "/terms-of-service" },
      ],
      followUpSuggestions: ["View Pricing & Packages", "Explore Invitation Templates"],
      confidence: "high",
    };
  }

  // Save the Date & 3D Pop-Up inquiry
  if (/\b(save\s*the\s*date|save-the-date|3d\s*pop\s*-?\s*up|popup)\b/i.test(lower)) {
    const stdCount = SAVE_THE_DATES.length;
    return {
      reply: `We offer ${stdCount} Save the Date designs in both Classic (including Imperial Winter, Château Winter, Starlight Noel, and London Carousel) and 3D Pop-Up editions (such as Orangerie de Paris 3D and Jardin Botanique 3D). They are €${PLANS.save_the_date.price} on their own — or complimentary with our Premium plan — ready in 3–5 days, and include an envelope with your initials, music, and a 5x7" print-ready HD PDF studio.`,
      links: [
        { label: "Explore Save the Dates", href: "/#save-the-dates" },
        { label: "Customize Save the Date", href: "/templates/imperial-winter" },
      ],
      followUpSuggestions: ["View Pricing & Packages", "Explore Invitation Templates"],
      confidence: "high",
    };
  }

  // Pricing / cost / packages inquiry (including context follow-ups like "how much does it cost?")
  if (
    /\b(price|prices|pricing|cost|costs|how\s*much|tarif|package|packages|plan|plans|free|discount|summer15|gift)\b/i.test(
      lower
    )
  ) {
    const mentionsPremiumContext = /\bpremium\b/i.test(lower) || (/\bpremium\b/i.test(prevContext) && lower.length < 40);
    if (mentionsPremiumContext && !/\ball\b|\bcompare\b|\bother\b/i.test(lower)) {
      return {
        reply: `Our **Premium** plan is a one-time payment of **€${PLANS.premium.price}** (ready in 14–21 days). It includes everything in Essential plus a full artistic redesign around your wedding palette and venue, custom icons & typography, intro/venue video, background music, unlimited blocks, 4 revision rounds, direct contact with your personal designer, and a complimentary Save the Date. (Tip: code **SUMMER15** gives €15 off at checkout!)`,
        links: [
          { label: "Premium Details", href: "/pricing/premium" },
          { label: "Compare All Plans", href: "/pricing" },
        ],
        followUpSuggestions: ["Explore Invitation Templates", "How Does It Work?"],
        confidence: "high",
      };
    }

    return {
      reply: `All of our plans are a one-time payment (no subscription):
• **Save the Date — €${PLANS.save_the_date.price}** (or complimentary with Premium): Date & place announcement with music, envelope with initials, and HD PDF studio.
• **Essential — €${PLANS.essential.price}**: Your chosen template as shown in the demo, customized with your names, photos, RSVP, personalized envelope/seal, and 2 languages (ready in 7–14 days).
• **Premium — €${PLANS.premium.price}** (Most Popular): Everything in Essential, plus your chosen design redrawn around your venue & colors, video & music, unlimited blocks, 4 revision rounds, and direct designer contact.
• **Excellence — €${PLANS.excellence.price}**: 100% bespoke design from scratch with editorial art direction and priority concierge (<24h response).
You can preview live demos for free before paying, and apply code **SUMMER15** for €15 off today.`,
      links: [
        { label: "View Pricing & Plans", href: "/pricing" },
        { label: "Explore Templates", href: "/templates" },
      ],
      followUpSuggestions: ["Explore Invitation Templates", "How Does It Work?"],
      confidence: "high",
    };
  }

  // Inviting guests & RSVP workflow
  if (/\b(invite|guest|guests|rsvp|share|whatsapp|sms|link|links|track|attend)\b/i.test(lower)) {
    return {
      reply: `Inviting your guests is simple and happens right in your **Dashboard** after publishing:
1. Share your main wedding URL (e.g., \`/your-names\` or \`your-names.invitation.luxury\`) via WhatsApp, email, or SMS.
2. Or open **/dashboard**, select your wedding, and add individual guests (with optional +1 permission) to generate unique, private guest-specific links (\`/{slug}/g/{token}\`).
3. Guests RSVP directly inside the invitation (attending status, dietary notes, song requests, transport/accommodation), and every answer syncs instantly to your Dashboard.`,
      links: [
        { label: "Open Dashboard", href: "/dashboard" },
        { label: "Create My Invitation", href: "/templates" },
      ],
      followUpSuggestions: ["View Pricing & Packages", "How Does It Work?"],
      confidence: "high",
    };
  }

  // Style / Template recommendation (including follow-ups like "I want a premium/floral/luxury/modern invitation. What options do you have?")
  if (
    /\b(template|templates|design|designs|style|styles|options|recommend|floral|classic|minimal|modern|traditional|cultural|destination|luxury|mother of pearl|embroidered|fresco|palais|como|chateau)\b/i.test(
      lower
    ) ||
    (/\b(invitation|invitations|invite)\b/i.test(lower) && /\b(want|looking|have|offer|choose|pick)\b/i.test(lower))
  ) {
    if (/\bfloral|garden|rose|botanical\b/i.test(lower)) {
      return {
        reply:
          "For a floral wedding theme, I recommend **Embroidered Garden** (hand-embroidered Provençal garden in sage linen with roses and wisteria), **Château Lumière** (romantic Parisian château with blush garden roses), or **Fresco** (Amalfi Coast bougainvillea & lemons). Each has an interactive demo you can preview inside our phone showcase!",
        links: [
          { label: "Preview Embroidered Garden", href: "/templates/embroidered-garden" },
          { label: "Browse All Templates", href: "/templates" },
        ],
        followUpSuggestions: ["View Pricing & Packages", "Create My Wedding Invitation"],
        confidence: "high",
      };
    }

    if (/\bminimal|modern|clean|simple\b/i.test(lower)) {
      return {
        reply:
          "For a modern, minimalist aesthetic, take a look at **Atelier Minimal** (quiet architectural typography on fine cotton paper) or **Villa Como** (lakeside cypress gardens with refined, uncluttered lines). Both start at €175 with Essential or can be tailored in Premium (€575).",
        links: [
          { label: "Preview Atelier Minimal", href: "/templates/atelier-minimal" },
          { label: "Browse All Templates", href: "/templates" },
        ],
        followUpSuggestions: ["View Pricing & Packages", "How Does It Work?"],
        confidence: "high",
      };
    }

    if (/\bcultural|royal|palace|arab|muslim|morocco|gold\b/i.test(lower)) {
      return {
        reply:
          "For a regal cultural celebration, **Palais Doré** features emerald silk, sculpted royal arches, and antique gold filigree (or for a Save the Date, **Palais Oriental** & **Palais de Marbre 3D**). You can customize it in any 2+ languages worldwide!",
        links: [
          { label: "Preview Palais Doré", href: "/templates/palais-dore" },
          { label: "Browse All Templates", href: "/templates" },
        ],
        followUpSuggestions: ["View Pricing & Packages", "How Does It Work?"],
        confidence: "high",
      };
    }

    if (/\btraditional|classic|luxury|premium\b/i.test(lower) && !/\ball\b/i.test(lower)) {
      return {
        reply:
          "We would love to help craft your invitation! For a classic, luxurious feel, couples especially love **Mother of Pearl** (iridescent silk folds, ginkgo leaves & gold seal) and **Day & Night** (sunlit palazzo transforming to a starry twilight reception), or **Fresco** for coastal destination weddings. Are you leaning toward a classic, floral, minimal, or destination style?",
        links: [
          { label: "Explore All 8 Designs", href: "/templates" },
          { label: "Preview Mother of Pearl", href: "/templates/mother-of-pearl" },
        ],
        followUpSuggestions: ["View Pricing & Packages", "How Does It Work?"],
        confidence: "high",
      };
    }

    const names = TEMPLATES.map((t) => `**${t.name}** (${t.categoryLabelEn || t.category})`).join(", ");
    return {
      reply: `We offer ${TEMPLATES.length} curated digital wedding invitation designs: ${names}. Every template includes a live interactive mobile demo, personalized envelope, and RSVP tracking starting at €${PLANS.essential.price}. Which aesthetic fits your wedding best — classic, floral, minimal, cultural, or destination?`,
      links: [
        { label: "Explore Templates", href: "/templates" },
        { label: "View Pricing", href: "/pricing" },
      ],
      followUpSuggestions: ["View Pricing & Packages", "Create My Wedding Invitation"],
      confidence: "high",
    };
  }

  // Creation / How it works / Editing / Publishing
  if (/\b(create|make|start|edit|customize|publish|work|works|step|steps|how)\b/i.test(lower)) {
    return {
      reply: `Creating and publishing your wedding invitation takes 4 simple steps:
1. **Pick a design & plan** at \`/templates\` (Essential €175, Premium €575, or bespoke Excellence €975).
2. **Customize live** in our editor (\`/design\`) with your names, date, venue & Google Maps pin, timeline, dress code, gift registry, and RSVP questions.
3. **Complete checkout** securely via Stripe (\`/checkout\`) — your unique wedding URL (e.g., \`/your-names\`) publishes automatically.
4. **Invite guests** from \`/dashboard\` using your shareable link or private guest-specific RSVP links.`,
      links: [
        { label: "Create My Invitation", href: "/templates" },
        { label: "Bespoke Excellence Brief", href: "/design/custom?plan=excellence" },
      ],
      followUpSuggestions: ["View Pricing & Packages", "How do I invite my guests?"],
      confidence: "high",
    };
  }

  // Languages
  if (/\b(language|languages|french|english|spanish|italian|arabic|bilingual|multilingual|translate)\b/i.test(lower)) {
    return {
      reply:
        "Every Essential (€175) and Premium (€575) wedding invitation includes **2 languages of your choice** (any language in the world), and our Excellence (€975) plan supports as many languages as your international guest list needs. Our website navigation also switches between English and French via `EN · EUR` / `FR · EUR`.",
      links: [
        { label: "Compare Plans", href: "/pricing" },
        { label: "Explore Templates", href: "/templates" },
      ],
      followUpSuggestions: ["Explore Invitation Templates", "View Pricing & Packages"],
      confidence: "high",
    };
  }

  // Account / Login / Payment methods / Support
  if (/\b(account|login|register|sign\s*in|sign\s*up|stripe|card|payment|support|help|problem|error|music|audio|video)\b/i.test(lower)) {
    const topDoc = retrieved[0]?.doc;
    if (topDoc) {
      return {
        reply: topDoc.content,
        links: buildLinksForDocs(retrieved, lower),
        followUpSuggestions: ["Explore Invitation Templates", "View Pricing & Packages"],
        confidence: "medium",
      };
    }
  }

  // General RAG fallback when matched docs exist
  if (retrieved.length > 0 && retrieved[0].score >= 3.2) {
    const top = retrieved[0].doc;
    const second = retrieved[1] && retrieved[1].score >= 3.2 ? `\n\n${retrieved[1].doc.content}` : "";
    return {
      reply: `${top.content}${second}`,
      links: buildLinksForDocs(retrieved, lower),
      followUpSuggestions: ["Explore Invitation Templates", "View Pricing & Packages", "How Does It Work?"],
      confidence: retrieved[0].score >= 6 ? "high" : "medium",
    };
  }

  // Low-confidence / Unknown query (honest fallback, logged for Admin review!)
  const fallbackCatalogCount = allDocs.length;
  return {
    reply: `I want to make sure I give you completely accurate information — I couldn't find an exact match for that in our ${fallbackCatalogCount} verified platform guides. I can help you with our invitation templates, Save the Dates (€75), Essential/Premium/Excellence packages (€175–€975), customization, Stripe checkout, or guest RSVP links. For custom requests, you can also reach our team at privacy@luxuryinvitation.co or via our bespoke concierge page.`,
    links: [
      { label: "Explore Templates", href: "/templates" },
      { label: "View Pricing & Packages", href: "/pricing" },
      { label: "Contact Concierge", href: "/design/custom" },
    ],
    followUpSuggestions: ["Explore Invitation Templates", "View Pricing & Packages", "How Does It Work?"],
    confidence: "low",
  };
}

export async function generateWeddingAssistantReply(params: {
  message: string;
  history: ChatTurn[];
  sessionId: string;
}): Promise<ChatbotResponsePayload> {
  const { message, history, sessionId } = params;

  const [knowledgeDocs, settings] = await Promise.all([
    getCombinedKnowledgeBase(),
    getChatbotSettings(),
  ]);

  const contextQuery = buildContextAwareQuery(message, history);
  const retrieved = retrieveRelevantDocs(contextQuery, knowledgeDocs, 5);
  const queryLower = message.toLowerCase();

  // Attempt external LLM if configured on server
  const llmResult = await tryExternalLLM(
    settings.systemInstructions,
    retrieved,
    history,
    message
  );

  if (llmResult) {
    const links = buildLinksForDocs(retrieved, queryLower);
    const confidence = retrieved.length > 0 && retrieved[0].score >= 3 ? "high" : "medium";
    return {
      success: true,
      reply: llmResult.reply,
      links,
      followUpSuggestions: ["Explore Invitation Templates", "View Pricing & Packages", "How do I invite my guests?"],
      providerMode: llmResult.providerMode,
      confidence,
      sessionId,
    };
  }

  // Grounded RAG conversational responder
  const grounded = buildGroundedResponse(message, history, retrieved, knowledgeDocs);
  return {
    success: true,
    reply: grounded.reply,
    links: grounded.links,
    followUpSuggestions: grounded.followUpSuggestions,
    providerMode: "rag_grounded",
    confidence: grounded.confidence,
    sessionId,
  };
}
