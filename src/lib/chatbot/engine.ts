import { TEMPLATES, SAVE_THE_DATES } from "@/data/templates";
import { PLANS } from "@/lib/plans";
import { getChatbotSettings, getCombinedKnowledgeBase } from "./knowledgeBase";
import { retrieveRelevantDocs, RetrievedDocument } from "./retriever";
import { detectChatbotLanguage } from "./language";
import {
  ChatActionLink,
  ChatbotLanguage,
  ChatbotResponsePayload,
  ChatTurn,
  KnowledgeDocument,
} from "./types";

function dedupeLinks(links: ChatActionLink[]): ChatActionLink[] {
  const seen = new Set<string>();
  return links.filter((l) => {
    if (seen.has(l.href)) return false;
    seen.add(l.href);
    return true;
  });
}

function localizeLinkLabel(category: string, isFr: boolean): string {
  switch (category) {
    case "templates":
      return isFr ? "Explorer les modèles" : "Explore Templates";
    case "pricing":
      return isFr ? "Voir les tarifs" : "View Pricing & Plans";
    case "save_the_dates":
      return isFr ? "Découvrir les Save the Dates" : "Explore Save the Dates";
    case "workflow":
      return isFr ? "Créer mon faire-part" : "Start Designing";
    case "features":
      return isFr ? "Tableau de bord" : "Open Dashboard";
    case "policy":
      return isFr ? "Aller au paiement" : "Go to Checkout";
    default:
      return isFr ? "En savoir plus" : "Learn More";
  }
}

function buildLinksForDocs(
  docs: RetrievedDocument[],
  queryLower: string,
  lang: ChatbotLanguage
): ChatActionLink[] {
  const isFr = lang === "fr";
  const links: ChatActionLink[] = [];

  for (const { doc } of docs) {
    if (doc.url) {
      links.push({
        label: localizeLinkLabel(doc.category, isFr),
        href: doc.category === "save_the_dates" ? "/#save-the-dates" : doc.url,
      });
    }
  }

  if (/custom|bespoke|excellence|sur-mesure|sur mesure/i.test(queryLower)) {
    links.unshift({
      label: isFr ? "Conciergerie sur-mesure" : "Bespoke Concierge",
      href: "/design/custom?plan=excellence",
    });
  }
  if (/login|sign in|account|connexion|compte|inscrire/i.test(queryLower)) {
    links.unshift({
      label: isFr ? "Connexion / Inscription" : "Sign In / Register",
      href: "/login",
    });
  }

  return dedupeLinks(links).slice(0, 3);
}

function buildContextAwareQuery(message: string, history: ChatTurn[]): string {
  const lower = message.toLowerCase();
  const lastUserTurn = [...history].reverse().find((t) => t.role === "user")?.content || "";
  const isFollowUp =
    message.split(/\s+/).length <= 8 ||
    /\b(it|that|this|they|those|them|one|ones|more|cost|much|how|combien|coûte|coute|prix|tarif|celui|celle|ça|ca)\b/i.test(
      lower
    );

  if (isFollowUp && lastUserTurn) {
    return `${message} ${lastUserTurn}`.trim();
  }
  return message;
}

async function tryExternalLLM(
  systemInstructions: string,
  retrievedDocs: RetrievedDocument[],
  history: ChatTurn[],
  userMessage: string,
  lang: ChatbotLanguage
): Promise<{ reply: string; providerMode: "gemini" | "openai" } | null> {
  const contextBlock = retrievedDocs
    .map((r, idx) => `[Source ${idx + 1}: ${r.doc.title}]\n${r.doc.content}`)
    .join("\n\n");

  const languageDirective =
    lang === "fr"
      ? "CRITICAL: Respond naturally in refined, warm FRENCH (Français). Keep all exact € prices, template names, and URL paths accurate."
      : "Respond naturally in warm, refined ENGLISH. Keep all exact € prices, template names, and URL paths accurate.";

  const fullSystemPrompt = `${systemInstructions}\n\n${languageDirective}\n\nVERIFIED WEBSITE KNOWLEDGE BASE:\n${contextBlock}\n\nIf the user's question is not covered by the verified knowledge above, politely explain that you don't have that exact detail documented and direct them to privacy@luxuryinvitation.co or /design/custom. Keep answers concise (2–5 sentences or short clear bullets).`;

  const recentHistory = history.slice(-6);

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

function buildGroundedResponse(
  message: string,
  history: ChatTurn[],
  retrieved: RetrievedDocument[],
  allDocs: KnowledgeDocument[],
  lang: ChatbotLanguage
): {
  reply: string;
  links: ChatActionLink[];
  followUpSuggestions: string[];
  confidence: "high" | "medium" | "low";
} {
  const isFr = lang === "fr";
  const lower = message.toLowerCase();
  const prevContext = history.map((h) => h.content.toLowerCase()).join(" ");

  const defaultSuggestions = isFr
    ? ["Explorer les modèles", "Voir tarifs & formules", "Comment ça marche ?"]
    : ["Explore Invitation Templates", "View Pricing & Packages", "How Does It Work?"];

  // 1. Greeting
  if (
    /^(hi|hello|hey|bonjour|bonsoir|salut|coucou|good\s*(morning|afternoon|evening)|hola)\b/i.test(
      lower.trim()
    ) &&
    message.trim().length < 26
  ) {
    return {
      reply: isFr
        ? "Bonjour ! Bienvenue dans notre univers de mariage. ❤️ Je suis votre Assistant Mariage. Souhaitez-vous découvrir nos 4 modèles d'invitation, comparer nos formules (Essentiel, Premium, Excellence) ou savoir comment fonctionne le suivi RSVP ?"
        : "Hello! Welcome to our wedding world. ❤️ I'm your Wedding Assistant. Would you like help choosing an invitation style, comparing our Essential, Premium, and Excellence plans, or learning how guest RSVPs work?",
      links: [
        { label: isFr ? "Explorer les modèles" : "Explore Templates", href: "/templates" },
        { label: isFr ? "Voir les tarifs" : "View Pricing", href: "/pricing" },
      ],
      followUpSuggestions: defaultSuggestions,
      confidence: "high",
    };
  }

  // 2. Admin-created FAQ override
  if (retrieved.length > 0 && retrieved[0].doc.source === "admin" && retrieved[0].score >= 6) {
    const topAdmin = retrieved[0].doc;
    return {
      reply: topAdmin.content,
      links: topAdmin.url ? [{ label: isFr ? "En savoir plus" : "Learn More", href: topAdmin.url }] : [],
      followUpSuggestions: defaultSuggestions.slice(0, 2),
      confidence: "high",
    };
  }

  // 3. Refund / cancellation policy
  if (/\b(refund|refunds|cancel|cancellation|money\s*back|remboursement|rembourser|annulation|annuler)\b/i.test(lower)) {
    return {
      reply: isFr
        ? "Nos Conditions de Service et Politique de Confidentialité ne publient pas de barème automatique de remboursement en ligne. Cependant, vous pouvez tester nos démos en direct et personnaliser votre modèle sans engagement avant de payer. Chaque formule inclut également des maquettes réelles et des cycles de révisions (2 en Essentiel, 4 en Premium, 4+ en Excellence). Pour toute demande particulière, contactez privacy@luxuryinvitation.co ou notre conciergerie."
        : "Our Terms of Service and Privacy Policy do not list an automated refund or cancellation schedule online. However, you can preview every live demo and customize your invitation before paying — there is no commitment until checkout. Every plan also includes real proofs and revision rounds (2 in Essential, 4 in Premium, 4+ in Excellence). For specific billing or cancellation questions, please contact privacy@luxuryinvitation.co or message our concierge team.",
      links: [
        { label: isFr ? "Contacter la conciergerie" : "Contact Concierge", href: "/design/custom" },
        { label: isFr ? "Conditions de service" : "Terms of Service", href: "/terms-of-service" },
      ],
      followUpSuggestions: defaultSuggestions.slice(0, 2),
      confidence: "high",
    };
  }

  // 4. Save the Date (3D Pop-Up & Limited Edition — Classic removed)
  if (/\b(save\s*the\s*date|save-the-date|3d\s*pop\s*-?\s*up|popup)\b/i.test(lower)) {
    const stdCount = SAVE_THE_DATES.length;
    return {
      reply: isFr
        ? `Nous proposons ${stdCount} modèles Save the Date en éditions **3D Pop-Up** (Orangerie de Paris 3D, Jardin Botanique 3D, Palais de Marbre 3D, Château des Cygnes 3D) et **Édition Limitée** (Imperial Winter, Château Winter, Starlight Noel, London Carousel...). Le tarif est de **${PLANS.save_the_date.price}€** seul (ou offert avec notre formule Premium), livré en 3 à 5 jours avec enveloppe à initiales, musique et studio PDF HD 13×18 cm prêt à imprimer.`
        : `We offer ${stdCount} Save the Date designs across **3D Pop-Up** (Orangerie de Paris 3D, Jardin Botanique 3D, Palais de Marbre 3D, Château des Cygnes 3D) and **Limited Edition** (Imperial Winter, Château Winter, Starlight Noel, London Carousel, and more). They are **€${PLANS.save_the_date.price}** on their own — or complimentary with our Premium plan — ready in 3–5 days, including an envelope with your initials, music, and a 5x7" print-ready HD PDF studio.`,
      links: [
        { label: isFr ? "Voir les Save the Dates" : "Explore Save the Dates", href: "/#save-the-dates" },
        { label: isFr ? "Personnaliser un Save the Date" : "Customize Save the Date", href: "/templates/orangerie-3d" },
      ],
      followUpSuggestions: defaultSuggestions.slice(1),
      confidence: "high",
    };
  }

  // 5. Pricing / Cost / Packages (context-aware for follow-ups)
  if (
    /\b(price|prices|pricing|cost|costs|how\s*much|tarif|tarifs|prix|cout|coût|combien|forfait|forfaits|formule|formules|package|packages|plan|plans|free|gratuit|discount|summer15|gift|cadeau)\b/i.test(
      lower
    )
  ) {
    const mentionsPremiumContext =
      /\bpremium\b/i.test(lower) || (/\bpremium\b/i.test(prevContext) && message.split(/\s+/).length <= 8);

    if (mentionsPremiumContext && !/\ball\b|\bcompare\b|\btous\b|\bcomparer\b|\bother\b|\bautres\b/i.test(lower)) {
      return {
        reply: isFr
          ? `Notre formule **Premium** est un paiement unique de **${PLANS.premium.price}€** (prête en 14 à 21 jours). Elle inclut tout ce qui est dans Essentiel plus une refonte artistique complète autour de votre lieu et vos couleurs, icônes & typographies sur-mesure, vidéo d'intro et du lieu, musique personnalisée, blocs illimités, 4 cycles de révisions, contact direct avec votre designer dédié et un Save the Date offert. (Astuce : le code **SUMMER15** offre 15€ de réduction !)`
          : `Our **Premium** plan is a one-time payment of **€${PLANS.premium.price}** (ready in 14–21 days). It includes everything in Essential plus a full artistic redesign around your wedding palette and venue, custom icons & typography, intro/venue video, background music, unlimited blocks, 4 revision rounds, direct contact with your personal designer, and a complimentary Save the Date. (Tip: code **SUMMER15** gives €15 off at checkout!)`,
        links: [
          { label: isFr ? "Détails formule Premium" : "Premium Details", href: "/pricing/premium" },
          { label: isFr ? "Comparer les formules" : "Compare All Plans", href: "/pricing" },
        ],
        followUpSuggestions: defaultSuggestions,
        confidence: "high",
      };
    }

    return {
      reply: isFr
        ? `Toutes nos formules sont un paiement unique (sans abonnement) :
• **Save the Date — ${PLANS.save_the_date.price}€** (ou offert avec Premium) : Annonce date & lieu avec musique, enveloppe à initiales et studio PDF HD.
• **Essentiel — ${PLANS.essential.price}€** : Votre modèle choisi tel que dans la démo, personnalisé avec vos prénoms, photos, RSVP, enveloppe & sceau offerts et 2 langues (prêt en 7–14 jours).
• **Premium — ${PLANS.premium.price}€** (Le plus populaire) : Tout d'Essentiel, plus le modèle redessiné autour de votre lieu et vos couleurs, vidéo & musique, blocs illimités, 4 révisions et designer dédié.
• **Excellence — ${PLANS.excellence.price}€** : Création 100% sur-mesure de zéro avec direction artistique et conciergerie prioritaire (<24h).
Le code **SUMMER15** vous offre 15€ de réduction aujourd'hui.`
        : `All of our plans are a one-time payment (no subscription):
• **Save the Date — €${PLANS.save_the_date.price}** (or complimentary with Premium): Date & place announcement with music, envelope with initials, and HD PDF studio.
• **Essential — €${PLANS.essential.price}**: Your chosen template as shown in the demo, customized with your names, photos, RSVP, personalized envelope/seal, and 2 languages (ready in 7–14 days).
• **Premium — €${PLANS.premium.price}** (Most Popular): Everything in Essential, plus your chosen design redrawn around your venue & colors, video & music, unlimited blocks, 4 revision rounds, and direct designer contact.
• **Excellence — €${PLANS.excellence.price}**: 100% bespoke design from scratch with editorial art direction and priority concierge (<24h response).
You can preview live demos for free before paying, and apply code **SUMMER15** for €15 off today.`,
      links: [
        { label: isFr ? "Voir les tarifs & formules" : "View Pricing & Plans", href: "/pricing" },
        { label: isFr ? "Explorer les modèles" : "Explore Templates", href: "/templates" },
      ],
      followUpSuggestions: defaultSuggestions,
      confidence: "high",
    };
  }

  // 6. Inviting Guests & RSVP Workflow
  if (/\b(invite|inviter|guest|guests|invité|invités|invites|rsvp|share|partager|whatsapp|sms|link|links|lien|liens|track|attend)\b/i.test(lower)) {
    return {
      reply: isFr
        ? `Inviter vos proches et suivre les RSVP se fait directement depuis votre **Tableau de bord** après publication :
1. Partagez le lien public de votre mariage (ex. \`/vos-prenoms\` ou \`vos-prenoms.invitation.luxury\`) par WhatsApp, e-mail ou SMS.
2. Ou ouvrez **/dashboard**, sélectionnez votre faire-part et ajoutez vos invités (avec ou sans +1) pour générer des liens privés uniques (\`/{slug}/g/{token}\`).
3. Chaque invité répond directement sur le faire-part (présence, régime alimentaire, chanson, transport/hébergement) et tout se synchronise en temps réel sur votre tableau de bord.`
        : `Inviting your guests is simple and happens right in your **Dashboard** after publishing:
1. Share your main wedding URL (e.g., \`/your-names\` or \`your-names.invitation.luxury\`) via WhatsApp, email, or SMS.
2. Or open **/dashboard**, select your wedding, and add individual guests (with optional +1 permission) to generate unique, private guest-specific links (\`/{slug}/g/{token}\`).
3. Guests RSVP directly inside the invitation (attending status, dietary notes, song requests, transport/accommodation), and every answer syncs instantly to your Dashboard.`,
      links: [
        { label: isFr ? "Ouvrir le Tableau de bord" : "Open Dashboard", href: "/dashboard" },
        { label: isFr ? "Créer mon faire-part" : "Create My Invitation", href: "/templates" },
      ],
      followUpSuggestions: defaultSuggestions.slice(1),
      confidence: "high",
    };
  }

  // 7. Templates & Style Recommendations (Strictly our 4 real templates)
  if (
    /\b(template|templates|modèle|modèles|modele|modeles|faire-part|faire part|design|designs|style|styles|options|recommend|recommander|floral|classic|classique|cultural|culturel|destination|luxury|luxe|traditional|traditionnel|modern|moderne|mother of pearl|embroidered|fresco|m&s|samrah|mohid)\b/i.test(
      lower
    ) ||
    (/\b(invitation|invitations|invite)\b/i.test(lower) &&
      /\b(want|looking|have|offer|choose|pick|veux|cherche|proposez|avez)\b/i.test(lower))
  ) {
    if (/\b(m&s|samrah|mohid|watercolor|aquarelle|hydrangea|hortensia|blush)\b/i.test(lower)) {
      return {
        reply: isFr
          ? "**M&S Botanical Blush** est notre dernière création aquarelle : hortensias roses, rayons dorés et papillons poétiques avec vidéo d'ouverture, musique et code QR de localisation."
          : "**M&S Botanical Blush** is our newest botanical watercolor invitation featuring blush hydrangeas, golden sunbeams, delicate butterflies, intro video, music, and a venue QR accent.",
        links: [
          { label: isFr ? "Aperçu M&S Botanical" : "Preview M&S Botanical", href: "/templates/m-and-s" },
          { label: isFr ? "Tous les modèles" : "Browse All Templates", href: "/templates" },
        ],
        followUpSuggestions: defaultSuggestions,
        confidence: "high",
      };
    }

    if (/\b(floral|garden|jardin|rose|botanical|fleur|fleurs)\b/i.test(lower)) {
      return {
        reply: isFr
          ? "Pour un thème floral, je vous recommande **Embroidered Garden** (jardin provençal brodé à la main entre lin sauge et roses), **M&S Botanical Blush** (aquarelle d'hortensias roses et papillons) ou **Fresco** (Côte Amalfitaine & bougainvilliers). Chaque modèle dispose d'une démo interactive dans notre iPhone !"
          : "For a floral wedding theme, I recommend **Embroidered Garden** (hand-embroidered Provençal garden in sage linen with roses and wisteria), **M&S Botanical Blush** (watercolor blush hydrangeas and butterflies), or **Fresco** (Amalfi Coast bougainvillea & lemons). Each has an interactive live demo!",
        links: [
          { label: isFr ? "Aperçu Embroidered Garden" : "Preview Embroidered Garden", href: "/templates/embroidered-garden" },
          { label: isFr ? "Aperçu M&S Botanical" : "Preview M&S Botanical", href: "/templates/m-and-s" },
        ],
        followUpSuggestions: defaultSuggestions,
        confidence: "high",
      };
    }

    if (/\b(destination|beach|plage|amalfi|italy|italie|coastal|mer|travel)\b/i.test(lower)) {
      return {
        reply: isFr
          ? "Pour un mariage destination ou en bord de mer, **Fresco** est idéal avec ses fresques peintes à la main de la Côte Amalfitaine, ses citrons et ses bougainvilliers (ou notre formule **Premium** pour redessiner le modèle autour de votre propre lieu !)."
          : "For a destination or coastal wedding, **Fresco** features hand-painted Amalfi Coast frescoes, lemons, and bougainvillea — and with our **Premium** plan (€575) we can even redraw any design around your exact venue and color palette!",
        links: [
          { label: isFr ? "Aperçu Fresco" : "Preview Fresco", href: "/templates/fresco" },
          { label: isFr ? "Voir Premium" : "Explore Premium", href: "/pricing/premium" },
        ],
        followUpSuggestions: defaultSuggestions,
        confidence: "high",
      };
    }

    if (/\b(traditional|classic|classique|luxury|luxe|premium|pearl|nacre|elegant|élégant)\b/i.test(lower) && !/\ball\b|\btous\b/i.test(lower)) {
      return {
        reply: isFr
          ? "Nous serions ravis de créer votre faire-part ! Nous proposons **4 modèles signatures** avec démos interactives : **Mother of Pearl** (nacre irisée, ginkgo et sceau d'or), **Embroidered Garden** (lin sauge et château provençal), **Fresco** (Côte Amalfitaine) et **M&S Botanical Blush** (aquarelle hortensias). Préférez-vous un style classique, floral, destination ou culturel ?"
          : "We would love to help craft your invitation! We offer **4 signature designs** with live interactive demos: **Mother of Pearl** (iridescent silk folds & gold seal), **Embroidered Garden** (sage linen & Provençal manor), **Fresco** (Amalfi Coast watercolor), and **M&S Botanical Blush** (blush hydrangeas & sunbeams). Are you leaning toward a classic, floral, destination, or cultural style?",
        links: [
          { label: isFr ? "Explorer les 4 modèles" : "Explore All 4 Designs", href: "/templates" },
          { label: isFr ? "Aperçu Mother of Pearl" : "Preview Mother of Pearl", href: "/templates/mother-of-pearl" },
        ],
        followUpSuggestions: defaultSuggestions,
        confidence: "high",
      };
    }

    const names = TEMPLATES.map((t) => `**${t.name}** (${isFr ? t.categoryLabelFr || t.category : t.categoryLabelEn || t.category})`).join(", ");
    return {
      reply: isFr
        ? `Nous proposons ${TEMPLATES.length} modèles de faire-part numériques sur-mesure : ${names}. Chaque modèle inclut une démo interactive sur mobile, une enveloppe personnalisée offerte et le suivi RSVP dès ${PLANS.essential.price}€. Quel univers vous attire le plus ?`
        : `We offer ${TEMPLATES.length} curated digital wedding invitation designs: ${names}. Every template includes a live interactive mobile demo, personalized envelope, and RSVP tracking starting at €${PLANS.essential.price}. Which aesthetic fits your wedding best?`,
      links: [
        { label: isFr ? "Explorer les modèles" : "Explore Templates", href: "/templates" },
        { label: isFr ? "Voir les tarifs" : "View Pricing", href: "/pricing" },
      ],
      followUpSuggestions: defaultSuggestions,
      confidence: "high",
    };
  }

  // 8. Creation / How it works / Publishing
  if (/\b(create|créer|creer|make|start|edit|customize|personnaliser|publish|publier|work|works|marche|fonctionne|step|steps|étape|how|comment)\b/i.test(lower)) {
    return {
      reply: isFr
        ? `Créer et publier votre faire-part prend 4 étapes simples :
1. **Choisissez votre modèle et formule** sur \`/templates\` (Essentiel 175€, Premium 575€, ou Excellence 975€).
2. **Personnalisez en direct** dans notre studio (\`/design\`) : prénoms, date, lieu & carte Google Maps, programme du jour, dress code, liste de mariage et questions RSVP.
3. **Réglez en toute sécurité** via Stripe (\`/checkout\`) — votre lien unique (ex. \`/vos-prenoms\`) est mis en ligne automatiquement.
4. **Invitez vos proches** depuis \`/dashboard\` avec votre lien public ou des liens RSVP privés par invité.`
        : `Creating and publishing your wedding invitation takes 4 simple steps:
1. **Pick a design & plan** at \`/templates\` (Essential €175, Premium €575, or bespoke Excellence €975).
2. **Customize live** in our editor (\`/design\`) with your names, date, venue & Google Maps pin, timeline, dress code, gift registry, and RSVP questions.
3. **Complete checkout** securely via Stripe (\`/checkout\`) — your unique wedding URL (e.g., \`/your-names\`) publishes automatically.
4. **Invite guests** from \`/dashboard\` using your shareable link or private guest-specific RSVP links.`,
      links: [
        { label: isFr ? "Créer mon faire-part" : "Create My Invitation", href: "/templates" },
        { label: isFr ? "Conciergerie Excellence" : "Bespoke Excellence Brief", href: "/design/custom?plan=excellence" },
      ],
      followUpSuggestions: defaultSuggestions,
      confidence: "high",
    };
  }

  // 9. Languages & RTL Support
  if (/\b(language|languages|langue|langues|french|français|francais|english|anglais|arabic|arabe|rtl|bilingual|bilingue|multilingual|multilingue|translate|traduire)\b/i.test(lower)) {
    return {
      reply: isFr
        ? "Chaque faire-part Essentiel (175€) et Premium (575€) inclut **2 langues au choix** (n'importe quelle langue au monde, y compris le français, l'anglais, l'arabe en mode RTL, l'espagnol, l'italien...), et Excellence (975€) prend en charge autant de langues que nécessaire. Vous pouvez également basculer l'interface du site et ce chat entre anglais et français."
        : "Every Essential (€175) and Premium (€575) wedding invitation includes **2 languages of your choice** (any language in the world, including English, French, Arabic RTL, Spanish, Italian, etc.), and Excellence (€975) supports as many languages as your international guest list needs. You can also switch both our website and this chat between English and French anytime.",
      links: [
        { label: isFr ? "Comparer les formules" : "Compare Plans", href: "/pricing" },
        { label: isFr ? "Explorer les modèles" : "Explore Templates", href: "/templates" },
      ],
      followUpSuggestions: defaultSuggestions,
      confidence: "high",
    };
  }

  // 10. General RAG fallback when matched docs exist (translate intro when in French)
  if (retrieved.length > 0 && retrieved[0].score >= 3.2) {
    const top = retrieved[0].doc;
    return {
      reply: isFr && lang === "fr" && top.source === "codebase"
        ? `Voici les informations vérifiées à ce sujet (${top.title}) :\n\n${top.content}`
        : top.content,
      links: buildLinksForDocs(retrieved, lower, lang),
      followUpSuggestions: defaultSuggestions,
      confidence: retrieved[0].score >= 6 ? "high" : "medium",
    };
  }

  // 11. Honest low-confidence fallback (logged for admin)
  const fallbackCount = allDocs.length;
  return {
    reply: isFr
      ? `Je souhaite vous donner uniquement des informations exactes — je n'ai pas trouvé de réponse précise à cette question dans nos ${fallbackCount} guides vérifiés. Je peux vous renseigner sur nos 4 modèles d'invitation, nos Save the Dates (75€), nos formules Essentiel/Premium/Excellence (175€–975€), la personnalisation, Stripe ou les liens RSVP. Vous pouvez aussi contacter notre équipe à privacy@luxuryinvitation.co.`
      : `I want to make sure I give you completely accurate information — I couldn't find an exact match for that in our ${fallbackCount} verified platform guides. I can help you with our 4 invitation templates, Save the Dates (€75), Essential/Premium/Excellence packages (€175–€975), customization, Stripe checkout, or guest RSVP links. For custom requests, you can also reach our team at privacy@luxuryinvitation.co or via our bespoke concierge page.`,
    links: [
      { label: isFr ? "Explorer les modèles" : "Explore Templates", href: "/templates" },
      { label: isFr ? "Voir les tarifs" : "View Pricing & Packages", href: "/pricing" },
      { label: isFr ? "Contacter la conciergerie" : "Contact Concierge", href: "/design/custom" },
    ],
    followUpSuggestions: defaultSuggestions,
    confidence: "low",
  };
}

export async function generateWeddingAssistantReply(params: {
  message: string;
  history: ChatTurn[];
  sessionId: string;
  explicitLanguage?: ChatbotLanguage;
}): Promise<ChatbotResponsePayload> {
  const { message, history, sessionId, explicitLanguage } = params;

  const detectedLanguage = detectChatbotLanguage(message, explicitLanguage, history);

  const [knowledgeDocs, settings] = await Promise.all([
    getCombinedKnowledgeBase(),
    getChatbotSettings(),
  ]);

  const contextQuery = buildContextAwareQuery(message, history);
  const retrieved = retrieveRelevantDocs(contextQuery, knowledgeDocs, 5);
  const queryLower = message.toLowerCase();

  const llmResult = await tryExternalLLM(
    settings.systemInstructions,
    retrieved,
    history,
    message,
    detectedLanguage
  );

  if (llmResult) {
    const links = buildLinksForDocs(retrieved, queryLower, detectedLanguage);
    const confidence = retrieved.length > 0 && retrieved[0].score >= 3 ? "high" : "medium";
    return {
      success: true,
      reply: llmResult.reply,
      links,
      followUpSuggestions:
        detectedLanguage === "fr"
          ? ["Explorer les modèles", "Voir tarifs & formules", "Comment inviter mes proches ?"]
          : ["Explore Invitation Templates", "View Pricing & Packages", "How do I invite my guests?"],
      providerMode: llmResult.providerMode,
      confidence,
      detectedLanguage,
      sessionId,
    };
  }

  const grounded = buildGroundedResponse(
    message,
    history,
    retrieved,
    knowledgeDocs,
    detectedLanguage
  );

  return {
    success: true,
    reply: grounded.reply,
    links: grounded.links,
    followUpSuggestions: grounded.followUpSuggestions,
    providerMode: "rag_grounded",
    confidence: grounded.confidence,
    detectedLanguage,
    sessionId,
  };
}
