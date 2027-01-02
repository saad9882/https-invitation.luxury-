import { PLANS, PlanId } from "@/lib/plans";

export type TarifSlug = "essential" | "premium" | "excellence" | "save-the-date";

export interface TarifHighlight {
  number: string;
  en: string;
  fr: string;
}

export interface TarifSpecRow {
  labelEn: string;
  labelFr: string;
  valueEn: string;
  valueFr: string;
}

export interface TarifDetailConfig {
  slug: TarifSlug;
  planId: PlanId;
  nameEn: string;
  nameFr: string;
  tierBadgeEn: string;
  tierBadgeFr: string;
  categoryEn: string;
  categoryFr: string;
  subtitleEn: string;
  subtitleFr: string;
  ratingTextEn: string;
  ratingTextFr: string;
  price: number;
  deliveryNoteEn: string;
  deliveryNoteFr: string;
  ctaLabelEn: string;
  ctaLabelFr: string;
  ctaHref: string;
  secondaryLinkLabelEn: string;
  secondaryLinkLabelFr: string;
  secondaryHref: string;
  guaranteesEn: string[];
  guaranteesFr: string[];
  previewDemoUrl: string | null;
  previewImage: string;
  previewBadgeEn: string;
  previewBadgeFr: string;
  everythingHeadingEn: string;
  everythingHeadingFr: string;
  whoItsForEn: string;
  whoItsForFr: string;
  highlights: TarifHighlight[];
  specs: TarifSpecRow[];
  inEveryPlanEn: string[];
  inEveryPlanFr: string[];
}

export const TARIF_ORDER: TarifSlug[] = [
  "save-the-date",
  "essential",
  "premium",
  "excellence",
];

export const TARIF_DETAILS: Record<TarifSlug, TarifDetailConfig> = {
  essential: {
    slug: "essential",
    planId: "essential",
    nameEn: "Essential",
    nameFr: "Essentiel",
    tierBadgeEn: "STARTER",
    tierBadgeFr: "ESSENTIEL",
    categoryEn: "TEMPLATE AS IS",
    categoryFr: "MODÈLE TEL QUEL",
    subtitleEn:
      "The collection design exactly as you see it in the live demo, composed with your names, photos and details.",
    subtitleFr:
      "Le design de notre collection exactement tel que dans la démo interactive, personnalisé avec vos prénoms, photos et informations.",
    ratingTextEn: "4.9/5 · 278 reviews",
    ratingTextFr: "4.9/5 · 278 avis",
    price: PLANS.essential.price,
    deliveryNoteEn: "One-time payment · ready in 7–14 days",
    deliveryNoteFr: "Paiement unique · prêt en 7 à 14 jours",
    ctaLabelEn: "START WITH ESSENTIAL",
    ctaLabelFr: "COMMENCER AVEC ESSENTIEL",
    ctaHref: "/templates",
    secondaryLinkLabelEn: "Choose the design first →",
    secondaryLinkLabelFr: "Choisir le modèle d'abord →",
    secondaryHref: "/templates",
    guaranteesEn: [
      "You'll-Love-It Promise",
      "Real proofs and revisions included",
      "One-time payment · No subscription",
    ],
    guaranteesFr: [
      "Garantie Satisfaction Totale",
      "Maquettes réelles et révisions incluses",
      "Paiement unique · Sans abonnement",
    ],
    previewDemoUrl: "/demos/template_3/index.html",
    previewImage: "/demos/template_3/assets/display.webp",
    previewBadgeEn: "THE DESIGN AS IT IS",
    previewBadgeFr: "LE MODÈLE TEL QUEL",
    everythingHeadingEn: "Everything Essential includes.",
    everythingHeadingFr: "Tout ce qu'inclut Essentiel.",
    whoItsForEn:
      "For couples who have found their design: we adapt it with your names, wording, photos and wedding details.",
    whoItsForFr:
      "Pour les couples qui ont trouvé leur modèle coup de cœur : nous l'adaptons avec vos prénoms, textes, photos et détails du mariage.",
    highlights: [
      {
        number: "01",
        en: "The template as shown in the demo",
        fr: "Le modèle tel que présenté dans la démo",
      },
      {
        number: "02",
        en: "Your names, photos, venue and details",
        fr: "Vos prénoms, photos, lieu et programme",
      },
      {
        number: "03",
        en: "RSVP, guest dashboard and client portal",
        fr: "RSVP intégré, tableau de bord et lien privé",
      },
      {
        number: "04",
        en: "2 rounds of design revisions",
        fr: "2 cycles de révisions inclus",
      },
    ],
    specs: [
      {
        labelEn: "DESIGN",
        labelFr: "DESIGN",
        valueEn: "From the collection, as is",
        valueFr: "Issu de la collection, tel quel",
      },
      {
        labelEn: "PERSONALIZATION",
        labelFr: "PERSONNALISATION",
        valueEn: "Your details, colors and photos",
        valueFr: "Vos informations, couleurs et photos",
      },
      {
        labelEn: "REVISIONS",
        labelFr: "RÉVISIONS",
        valueEn: "2 design rounds + unlimited info updates",
        valueFr: "2 cycles design + mises à jour infos illimitées",
      },
      {
        labelEn: "LANGUAGES",
        labelFr: "LANGUES",
        valueEn: "2 included (any language)",
        valueFr: "2 incluses (toutes langues)",
      },
      {
        labelEn: "VIDEO & MUSIC",
        labelFr: "VIDÉO & MUSIQUE",
        valueEn: "Optional",
        valueFr: "En option",
      },
      {
        labelEn: "SAVE THE DATE",
        labelFr: "SAVE THE DATE",
        valueEn: "Optional",
        valueFr: "En option",
      },
      {
        labelEn: "GUEST PORTAL",
        labelFr: "ESPACE INVITÉS",
        valueEn: "Included",
        valueFr: "Inclus",
      },
      {
        labelEn: "DESIGNER",
        labelFr: "DESIGNER",
        valueEn: "Contact after ordering",
        valueFr: "Contact après commande",
      },
    ],
    inEveryPlanEn: ["RSVP built in", "Unlimited sends", "Any language"],
    inEveryPlanFr: ["RSVP intégré", "Envois illimités", "Toutes les langues"],
  },

  premium: {
    slug: "premium",
    planId: "premium",
    nameEn: "Premium",
    nameFr: "Premium",
    tierBadgeEn: "MOST POPULAR",
    tierBadgeFr: "LE PLUS CHOISI",
    categoryEn: "TEMPLATE REDESIGNED",
    categoryFr: "MODÈLE REPENSÉ",
    subtitleEn:
      "Your chosen template artistically redesigned around your wedding palette, custom typography, music and animated moments.",
    subtitleFr:
      "Votre modèle préféré repensé sur-mesure selon votre palette, votre typographie, votre musique et vos animations vidéo.",
    ratingTextEn: "4.9/5 · 340+ reviews",
    ratingTextFr: "4.9/5 · 340+ avis",
    price: PLANS.premium.price,
    deliveryNoteEn: "One-time payment · ready in 7–14 days",
    deliveryNoteFr: "Paiement unique · prêt en 7 à 14 jours",
    ctaLabelEn: "START WITH PREMIUM",
    ctaLabelFr: "COMMENCER AVEC PREMIUM",
    ctaHref: "/templates",
    secondaryLinkLabelEn: "Choose the design first →",
    secondaryLinkLabelFr: "Choisir le modèle d'abord →",
    secondaryHref: "/templates",
    guaranteesEn: [
      "You'll-Love-It Promise",
      "Direct contact with your personal designer",
      "One-time payment · No subscription",
    ],
    guaranteesFr: [
      "Garantie Satisfaction Totale",
      "Contact direct avec votre designer dédié",
      "Paiement unique · Sans abonnement",
    ],
    previewDemoUrl: "/demos/template_1/index.html",
    previewImage: "/demos/template_1/welcome1.png",
    previewBadgeEn: "REDESIGNED TO YOUR STYLE",
    previewBadgeFr: "REPENSÉ POUR VOTRE MARIAGE",
    everythingHeadingEn: "Everything Premium includes.",
    everythingHeadingFr: "Tout ce qu'inclut Premium.",
    whoItsForEn:
      "For couples who love a collection design and want it tailored to their vision with custom illustrations, video and music.",
    whoItsForFr:
      "Pour les couples qui aiment l'un de nos modèles et souhaitent le transformer à leur image avec illustrations, vidéo et musique.",
    highlights: [
      {
        number: "01",
        en: "Template redesigned to match your wedding style",
        fr: "Modèle entièrement adapté à votre univers",
      },
      {
        number: "02",
        en: "Custom icons, typography & editorial illustrations",
        fr: "Icônes, typographies et illustrations sur-mesure",
      },
      {
        number: "03",
        en: "Video intro, venue film & background music included",
        fr: "Vidéo d'ouverture, film du lieu et musique inclus",
      },
      {
        number: "04",
        en: "4 revision rounds with your personal designer",
        fr: "4 cycles de révisions avec votre designer dédié",
      },
    ],
    specs: [
      {
        labelEn: "DESIGN",
        labelFr: "DESIGN",
        valueEn: "Redesigned from your chosen template",
        valueFr: "Repensé à partir du modèle choisi",
      },
      {
        labelEn: "PERSONALIZATION",
        labelFr: "PERSONNALISATION",
        valueEn: "Unlimited blocks, custom icons & florals",
        valueFr: "Blocs illimités, icônes & décors sur-mesure",
      },
      {
        labelEn: "REVISIONS",
        labelFr: "RÉVISIONS",
        valueEn: "4 design rounds + unlimited info updates",
        valueFr: "4 cycles design + mises à jour infos illimitées",
      },
      {
        labelEn: "LANGUAGES",
        labelFr: "LANGUES",
        valueEn: "2 included (additional available)",
        valueFr: "2 incluses (langues supplémentaires possibles)",
      },
      {
        labelEn: "VIDEO & MUSIC",
        labelFr: "VIDÉO & MUSIQUE",
        valueEn: "Included (Splash, venue & custom audio)",
        valueFr: "Inclus (Intro vidéo, lieu & musique au choix)",
      },
      {
        labelEn: "SAVE THE DATE",
        labelFr: "SAVE THE DATE",
        valueEn: "Optional matching card",
        valueFr: "Carte assortie en option",
      },
      {
        labelEn: "GUEST PORTAL",
        labelFr: "ESPACE INVITÉS",
        valueEn: "Included with private tokenized links",
        valueFr: "Inclus avec liens privés par invité",
      },
      {
        labelEn: "DESIGNER",
        labelFr: "DESIGNER",
        valueEn: "Direct personal designer contact",
        valueFr: "Échange direct avec votre designer personnel",
      },
    ],
    inEveryPlanEn: ["RSVP built in", "Unlimited sends", "Any language"],
    inEveryPlanFr: ["RSVP intégré", "Envois illimités", "Toutes les langues"],
  },

  excellence: {
    slug: "excellence",
    planId: "excellence",
    nameEn: "Excellence",
    nameFr: "Excellence",
    tierBadgeEn: "BESPOKE",
    tierBadgeFr: "SUR-MESURE",
    categoryEn: "100% CUSTOM DESIGN",
    categoryFr: "CRÉATION DE ZÉRO",
    subtitleEn:
      "A 100% bespoke digital invitation crafted from scratch with dedicated editorial art direction — or recreated from your physical stationery.",
    subtitleFr:
      "Un faire-part numérique 100% sur-mesure conçu à partir d'une page blanche avec direction artistique dédiée, ou recréé depuis votre papeterie.",
    ratingTextEn: "5.0/5 · 112 reviews",
    ratingTextFr: "5.0/5 · 112 avis",
    price: PLANS.excellence.price,
    deliveryNoteEn: "One-time payment · concierge turnaround",
    deliveryNoteFr: "Paiement unique · accompagnement conciergerie",
    ctaLabelEn: "START WITH EXCELLENCE",
    ctaLabelFr: "COMMENCER AVEC EXCELLENCE",
    ctaHref: "/design/custom?plan=excellence",
    secondaryLinkLabelEn: "Explore templates for inspiration →",
    secondaryLinkLabelFr: "Explorer les modèles pour inspiration →",
    secondaryHref: "/templates",
    guaranteesEn: [
      "You'll-Love-It Promise",
      "Priority concierge support (< 24h)",
      "One-time payment · No subscription",
    ],
    guaranteesFr: [
      "Garantie Satisfaction Totale",
      "Support conciergerie prioritaire (< 24h)",
      "Paiement unique · Sans abonnement",
    ],
    previewDemoUrl: "/demos/template2/index.html",
    previewImage: "/demos/template2/assets/front.png",
    previewBadgeEn: "100% BESPOKE FROM SCRATCH",
    previewBadgeFr: "100% SUR-MESURE",
    everythingHeadingEn: "Everything Excellence includes.",
    everythingHeadingFr: "Tout ce qu'inclut Excellence.",
    whoItsForEn:
      "For couples seeking an extraordinary, one-of-a-kind digital suite designed purely around their venue, story and aesthetic.",
    whoItsForFr:
      "Pour les couples qui désirent une création unique au monde, dessinée exclusivement autour de leur lieu, leur histoire et leur esthétique.",
    highlights: [
      {
        number: "01",
        en: "100% original creation designed from scratch",
        fr: "Création 100% originale conçue de zéro",
      },
      {
        number: "02",
        en: "Editorial art direction & physical suite recreation",
        fr: "Direction artistique & adaptation de papeterie papier",
      },
      {
        number: "03",
        en: "Bespoke venue illustrations, crest, video & music",
        fr: "Illustrations du lieu, monogramme, vidéo & musique",
      },
      {
        number: "04",
        en: "Priority concierge support with <24h response",
        fr: "Conciergerie prioritaire avec réponse sous 24h",
      },
    ],
    specs: [
      {
        labelEn: "DESIGN",
        labelFr: "DESIGN",
        valueEn: "100% bespoke from scratch (no template)",
        valueFr: "100% sur-mesure de zéro (sans modèle)",
      },
      {
        labelEn: "PERSONALIZATION",
        labelFr: "PERSONNALISATION",
        valueEn: "Full art direction & custom sections",
        valueFr: "Direction artistique complète & sections dédiées",
      },
      {
        labelEn: "REVISIONS",
        labelFr: "RÉVISIONS",
        valueEn: "4+ editorial rounds until perfection",
        valueFr: "4+ cycles éditoriaux jusqu'à la perfection",
      },
      {
        labelEn: "LANGUAGES",
        labelFr: "LANGUES",
        valueEn: "2+ included (multilingual ready)",
        valueFr: "2+ incluses (prêt pour le multilingue)",
      },
      {
        labelEn: "VIDEO & MUSIC",
        labelFr: "VIDÉO & MUSIQUE",
        valueEn: "Full bespoke motion & audio direction",
        valueFr: "Animations vidéo & direction sonore sur-mesure",
      },
      {
        labelEn: "SAVE THE DATE",
        labelFr: "SAVE THE DATE",
        valueEn: "Bespoke matching option available",
        valueFr: "Déclinaison Save the Date assortie possible",
      },
      {
        labelEn: "GUEST PORTAL",
        labelFr: "ESPACE INVITÉS",
        valueEn: "Included with private tokenized links",
        valueFr: "Inclus avec liens privés par invité",
      },
      {
        labelEn: "DESIGNER",
        labelFr: "DESIGNER",
        valueEn: "Dedicated art director & concierge (<24h)",
        valueFr: "Directeur artistique & conciergerie (<24h)",
      },
    ],
    inEveryPlanEn: ["RSVP built in", "Unlimited sends", "Any language"],
    inEveryPlanFr: ["RSVP intégré", "Envois illimités", "Toutes les langues"],
  },

  "save-the-date": {
    slug: "save-the-date",
    planId: "save_the_date",
    nameEn: "Save the Date",
    nameFr: "Save the Date",
    tierBadgeEn: "ANNOUNCEMENT",
    tierBadgeFr: "ANNONCE",
    categoryEn: "PRINTABLE HD CARD",
    categoryFr: "CARTE HD À IMPRIMER",
    subtitleEn:
      "An illustrated, high-definition Save the Date card customized live in our studio — ready as a vector PDF for digital sharing or printing.",
    subtitleFr:
      "Une carte Save the Date haute définition personnalisée en direct dans notre studio, prête en PDF vectoriel pour envoi ou impression.",
    ratingTextEn: "4.9/5 · 185 reviews",
    ratingTextFr: "4.9/5 · 185 avis",
    price: PLANS.save_the_date.price,
    deliveryNoteEn: "One-time payment · instant HD PDF download",
    deliveryNoteFr: "Paiement unique · téléchargement PDF instantané",
    ctaLabelEn: "START WITH SAVE THE DATE",
    ctaLabelFr: "CRÉER MON SAVE THE DATE",
    ctaHref: "/templates/bridgerton",
    secondaryLinkLabelEn: "Browse Save the Date styles →",
    secondaryLinkLabelFr: "Voir les styles Save the Date →",
    secondaryHref: "/templates",
    guaranteesEn: [
      "Live studio preview before purchase",
      "5x7 inch (13x18 cm) print-ready HD PDF",
      "One-time payment · Instant download",
    ],
    guaranteesFr: [
      "Aperçu en direct avant paiement",
      "PDF HD 13x18 cm (5x7 po) prêt à imprimer",
      "Paiement unique · Téléchargement immédiat",
    ],
    previewDemoUrl: null,
    previewImage: "/demos/save-the-dates/bridgerton.png",
    previewBadgeEn: "PRINTABLE HD SAVE THE DATE",
    previewBadgeFr: "SAVE THE DATE HD",
    everythingHeadingEn: "Everything Save the Date includes.",
    everythingHeadingFr: "Tout ce qu'inclut Save the Date.",
    whoItsForEn:
      "For couples who want to announce their wedding date with elegance before sending out the full interactive invitation.",
    whoItsForFr:
      "Pour les couples qui souhaitent annoncer la date de leur mariage avec élégance avant d'envoyer le faire-part complet.",
    highlights: [
      {
        number: "01",
        en: "Choice of 4 curated illustrated collections",
        fr: "Choix parmi 4 collections illustrées d'exception",
      },
      {
        number: "02",
        en: "Live customization of names, date & venue",
        fr: "Personnalisation en direct des prénoms, date & lieu",
      },
      {
        number: "03",
        en: "Typography & color palette controls",
        fr: "Choix des typographies et palettes de couleurs",
      },
      {
        number: "04",
        en: "Instant 5x7\" vector PDF download after checkout",
        fr: "Téléchargement immédiat du PDF HD 13x18 cm",
      },
    ],
    specs: [
      {
        labelEn: "DESIGN",
        labelFr: "DESIGN",
        valueEn: "4 signature illustrated styles",
        valueFr: "4 styles illustrés signatures",
      },
      {
        labelEn: "PERSONALIZATION",
        labelFr: "PERSONNALISATION",
        valueEn: "Names, date, venue, fonts & colors",
        valueFr: "Prénoms, date, lieu, polices & couleurs",
      },
      {
        labelEn: "FORMAT",
        labelFr: "FORMAT",
        valueEn: "HD 13x18 cm (5x7\") print-ready PDF",
        valueFr: "PDF HD 13x18 cm prêt à imprimer",
      },
      {
        labelEn: "DELIVERY",
        labelFr: "LIVRAISON",
        valueEn: "Instant download right after payment",
        valueFr: "Téléchargement instantané après paiement",
      },
      {
        labelEn: "LANGUAGES",
        labelFr: "LANGUES",
        valueEn: "Any language / custom wording",
        valueFr: "Toute langue / texte personnalisable",
      },
      {
        labelEn: "UPGRADE",
        labelFr: "ÉVOLUTION",
        valueEn: "Can pair with Essential, Premium or Excellence",
        valueFr: "Complémentaire à Essentiel, Premium ou Excellence",
      },
    ],
    inEveryPlanEn: [
      "Instant HD export",
      "Unlimited personal sharing",
      "Any language",
    ],
    inEveryPlanFr: [
      "Export HD immédiat",
      "Partage illimité",
      "Toutes les langues",
    ],
  },
};

export function getTarifBySlug(slug: string): TarifDetailConfig | null {
  const normalized = slug.toLowerCase().replace("_", "-");
  if (normalized in TARIF_DETAILS) {
    return TARIF_DETAILS[normalized as TarifSlug];
  }
  return null;
}
