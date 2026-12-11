export type TemplateTier = "essential" | "premium";

export type TemplateCategory =
  | "CLASSIC"
  | "FLORAL"
  | "MINIMAL"
  | "CULTURAL"
  | "DESTINATION";

export interface TemplateSummary {
  id: string;
  name: string;
  tier: TemplateTier;
  phoneImage: string;
  cardImage: string;
  envelopeImage: string;
  demoUrl: string | null;
  description?: string;
  descriptionEn?: string;
  tag?: string;
  category?: TemplateCategory;
  categoryLabelEn?: string;
  categoryLabelFr?: string;
  isNew?: boolean;
}

export interface SaveTheDateTemplate {
  id: string;
  name: string;
  description: string;
  descriptionEn?: string;
  phoneImage: string;
  tag?: string;
  category?: TemplateCategory;
  price: number;
}

const DEFAULT_ENVELOPE_FALLBACK = "/image/luxury_envelope_bg.png";

const TEMPLATES_RAW = [
  {
    id: "template_3",
    name: "Majestueux",
    tier: "essential" as const,
    demoUrl: "/demos/template_3/index.html",
    tag: "ÉLÉGANT",
    category: "FLORAL" as TemplateCategory,
    categoryLabelEn: "FLORAL · CLASSIC",
    categoryLabelFr: "FLORAL · CLASSIQUE",
    description:
      "Un design majestueux conçu pour marquer les esprits dès la première seconde. Finitions d'une grande finesse.",
    descriptionEn:
      "Botanical olive and parchment suite with gold wax seal and smooth editorial storytelling.",
    envelopeImage: "/demos/template_3/assets/download.jfif",
    phoneImage: "/demos/template_3/assets/display.png",
    isNew: false,
  },
  {
    id: "template_1",
    name: "Romance à la Française",
    tier: "essential" as const,
    demoUrl: "/demos/template_1/index.html",
    tag: "ROMANTIQUE",
    category: "CLASSIC" as TemplateCategory,
    categoryLabelEn: "CLASSIC · DESTINATION",
    categoryLabelFr: "CLASSIQUE · DESTINATION",
    description:
      "Une invitation romantique inspirée par la Ville Lumière, agrémentée de détails floraux et d'une architecture classique.",
    descriptionEn:
      "Romantic French château invitation with blush florals, classic arches and interactive reveal.",
    envelopeImage: "/demos/template_1/assets/download.jfif",
    phoneImage: "/demos/template_1/welcome1.png",
    isNew: true,
  },
  {
    id: "template2",
    name: "Moderne Épuré",
    tier: "essential" as const,
    demoUrl: "/demos/template2/index.html",
    tag: "MODERNE",
    category: "MINIMAL" as TemplateCategory,
    categoryLabelEn: "MINIMAL · DESTINATION",
    categoryLabelFr: "ÉPURÉ · DESTINATION",
    description:
      "Un style épuré et contemporain associant typographie raffinée et lignes architecturales légères.",
    descriptionEn:
      "Lakeside ivory and forest-green editorial design with hand-drawn botanical dividers.",
    envelopeImage: "/demos/template2/assets/download.jfif",
    phoneImage: "/demos/template2/assets/front.png",
    isNew: true,
  },
];

export const TEMPLATES: TemplateSummary[] = TEMPLATES_RAW.map((t) => ({
  ...t,
  phoneImage: t.phoneImage,
  cardImage: t.phoneImage, // use phone image as fallback for loading errors
  envelopeImage: t.envelopeImage || DEFAULT_ENVELOPE_FALLBACK,
}));

export const SAVE_THE_DATES: SaveTheDateTemplate[] = [
  {
    id: "bridgerton",
    name: "Charme Régence (Bridgerton)",
    description:
      "Draperies d'or baroque, colonnes théâtrales et bouquets de fleurs sur toile crème princière.",
    descriptionEn:
      "Baroque gold draperies, architectural columns and floral bouquets on warm ivory.",
    phoneImage: "/demos/save-the-dates/bridgerton.png",
    tag: "BRIDGERTON",
    category: "CLASSIC",
    price: 75,
  },
  {
    id: "france",
    name: "Château de France",
    description:
      "Médaillon baroque aux deux cygnes majestueux sur fond de paysage champêtre romantique.",
    descriptionEn:
      "Baroque medallion with twin swans framed against a romantic French countryside estate.",
    phoneImage: "/demos/save-the-dates/france.png",
    tag: "FRANCE",
    category: "DESTINATION",
    price: 75,
  },
  {
    id: "muslim",
    name: "Palais Oriental (Muslim)",
    description:
      "Architectures d'arches sculptées royales, rinceaux dorés et fleurs de lotus délicates.",
    descriptionEn:
      "Sculpted royal arches, golden filigree detailing and delicate lotus blossoms.",
    phoneImage: "/demos/save-the-dates/muslim.png",
    tag: "MUSLIM",
    category: "CULTURAL",
    price: 75,
  },
  {
    id: "global",
    name: "Universel Botanique (Global)",
    description:
      "Lampions suspendus aquarelle, colonne en pierre de taille et nénuphars en fleurs.",
    descriptionEn:
      "Watercolor hanging lanterns, carved stone columns and blooming botanical water lilies.",
    phoneImage: "/demos/save-the-dates/global.png",
    tag: "GLOBAL",
    category: "FLORAL",
    price: 75,
  },
];

export function getTemplateById(id: string): TemplateSummary | undefined {
  const mainTemplate = TEMPLATES.find((t) => t.id === id);
  if (mainTemplate) return mainTemplate;

  const stdTemplate = SAVE_THE_DATES.find((s) => s.id === id);
  if (stdTemplate) {
    return {
      id: stdTemplate.id,
      name: stdTemplate.name,
      tier: "essential",
      phoneImage: stdTemplate.phoneImage,
      cardImage: "/demos/template_3/assets/display.png",
      envelopeImage: stdTemplate.phoneImage,
      demoUrl: "/demos/template_3/index.html",
      description: stdTemplate.description,
      descriptionEn: stdTemplate.descriptionEn,
      tag: stdTemplate.tag,
      category: stdTemplate.category,
    };
  }

  return undefined;
}
