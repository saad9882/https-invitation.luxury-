export type TemplateTier = "essential" | "premium";

export type TemplateCategory =
  | "CLASSIC"
  | "FLORAL"
  | "MINIMAL"
  | "CULTURAL"
  | "DESTINATION";

export type SaveTheDateEdition = "3d" | "limited";

export interface TemplateSummary {
  id: string;
  name: string;
  folderName: string;
  tier: TemplateTier;
  phoneImage: string;
  cardImage: string;
  envelopeImage: string;
  demoUrl: string | null;
  artVariant?: "mother-of-pearl" | "embroidered-garden" | "fresco" | "m-and-s";
  hasNotchCard?: boolean;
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
  coupleNames?: string;
  description: string;
  descriptionEn?: string;
  phoneImage: string;
  artVariant?:
    | "imperial-winter"
    | "chateau-winter"
    | "starlight-noel"
    | "london-carousel"
    | "orangerie-3d"
    | "jardin-3d"
    | "palais-3d"
    | "chateau-3d";
  editionType: SaveTheDateEdition;
  badge?: string;
  tag?: string;
  category?: TemplateCategory;
  price: number;
}

const DEFAULT_ENVELOPE_FALLBACK = "/image/luxury_envelope_bg.webp";

/**
 * Exactly the 4 real invitation templates present in public/demos:
 * 1. template_3 (Mother of Pearl)
 * 2. template_1 (Embroidered Garden)
 * 3. template2  (Fresco)
 * 4. M&S        (M&S Botanical Blush)
 */
const TEMPLATES_RAW: Array<Omit<TemplateSummary, "cardImage"> & { cardImage?: string }> = [
  {
    id: "mother-of-pearl",
    folderName: "template_3",
    name: "Mother of Pearl",
    tier: "essential",
    demoUrl: "/demos/template_3/index.html",
    artVariant: "mother-of-pearl",
    tag: "CLASSIC",
    category: "CLASSIC",
    categoryLabelEn: "CLASSIC",
    categoryLabelFr: "CLASSIQUE",
    description: "Nacre irisée, feuilles de ginkgo et sceau doré à la main.",
    descriptionEn: "Mother of pearl, ginkgo leaves and a golden seal",
    phoneImage: "/image/templates/mother-of-pearl-phone.webp",
    envelopeImage: "/image/templates/mother-of-pearl-card.jpg",
    cardImage: "/image/templates/mother-of-pearl-card.jpg",
    isNew: false,
  },
  {
    id: "embroidered-garden",
    folderName: "template_1",
    name: "Embroidered Garden",
    tier: "premium",
    demoUrl: "/demos/template_1/index.html",
    artVariant: "embroidered-garden",
    hasNotchCard: true,
    tag: "FLORAL",
    category: "FLORAL",
    categoryLabelEn: "FLORAL",
    categoryLabelFr: "FLORAL",
    description: "Un jardin provençal brodé à la main entre lin sauge et roses.",
    descriptionEn: "A hand-embroidered Provençal garden",
    phoneImage: "/image/templates/embroidered-garden-phone.webp",
    envelopeImage: "/demos/template_1/welcome1.png",
    cardImage: "/demos/template_1/welcome1.png",
    isNew: false,
  },
  {
    id: "fresco",
    folderName: "template2",
    name: "Fresco",
    tier: "essential",
    demoUrl: "/demos/template2/index.html",
    artVariant: "fresco",
    tag: "DESTINATION",
    category: "DESTINATION",
    categoryLabelEn: "DESTINATION · FLORAL",
    categoryLabelFr: "DESTINATION · FLORAL",
    description: "Fresques, bougainvilliers et soleil de la Côte Amalfitaine.",
    descriptionEn: "Frescoes, bougainvillea and the Amalfi Coast",
    phoneImage: "/image/templates/fresco-phone.webp",
    envelopeImage: "/demos/template2/assets/front.webp",
    cardImage: "/demos/template2/assets/front.webp",
    isNew: false,
  },
  {
    id: "m-and-s",
    folderName: "M&S",
    name: "M&S Botanical Blush",
    tier: "premium",
    demoUrl: "/demos/M%26S/index.html",
    artVariant: "m-and-s",
    tag: "FLORAL",
    category: "CULTURAL",
    categoryLabelEn: "FLORAL · CULTURAL",
    categoryLabelFr: "FLORAL · CULTUREL",
    description: "Aquarelle d'hortensias roses, lueurs dorées et papillons poétiques.",
    descriptionEn: "Watercolor blush hydrangeas, golden sunbeams and delicate butterflies",
    phoneImage: "/demos/M%26S/background.webp",
    envelopeImage: "/demos/M%26S/background.webp",
    cardImage: "/demos/M%26S/background.webp",
    isNew: true,
  },
];

export const TEMPLATES: TemplateSummary[] = TEMPLATES_RAW.map((t) => ({
  ...t,
  cardImage: t.cardImage || t.phoneImage,
  envelopeImage: t.envelopeImage || DEFAULT_ENVELOPE_FALLBACK,
}));

export const SAVE_THE_DATES: SaveTheDateTemplate[] = [
  {
    id: "orangerie-3d",
    name: "Orangerie de Paris 3D",
    coupleNames: "Chloé & Henri",
    description: "Diorama papier découpé 3D d'une verrière parisienne et roses blanches.",
    descriptionEn: "Layered 3D paper-cut Parisian greenhouse diorama with garden roses.",
    phoneImage: "/image/save-the-dates/orangerie-3d-popup.webp",
    artVariant: "orangerie-3d",
    editionType: "3d",
    badge: "3D POP-UP",
    tag: "FLORAL",
    category: "FLORAL",
    price: 75,
  },
  {
    id: "jardin-3d",
    name: "Jardin Botanique 3D",
    coupleNames: "Ava & Noah",
    description: "Architecture papier découpé en relief et couronne florale botanique.",
    descriptionEn: "Sculpted paper-cut architectural arch with botanical florals.",
    phoneImage: "/demos/template2/assets/front.webp",
    artVariant: "jardin-3d",
    editionType: "3d",
    badge: "3D POP-UP",
    tag: "FLORAL",
    category: "FLORAL",
    price: 75,
  },
  {
    id: "palais-3d",
    name: "Palais de Marbre 3D",
    coupleNames: "Yasmine & Zayd",
    description: "Arches sculptées en perspective 3D, filigrane or et fleurs de lotus.",
    descriptionEn: "Multi-layered sculpted royal arch diorama with gold filigree.",
    phoneImage: "/demos/save-the-dates/muslim.webp",
    artVariant: "palais-3d",
    editionType: "3d",
    badge: "3D POP-UP",
    tag: "CULTURAL",
    category: "CULTURAL",
    price: 75,
  },
  {
    id: "chateau-3d",
    name: "Château des Cygnes 3D",
    coupleNames: "Amélie & Pierre",
    description: "Médaillon baroque en relief avec cygnes royaux et jardins français.",
    descriptionEn: "Dimensional baroque medallion with twin swans and French estate.",
    phoneImage: "/demos/save-the-dates/france.webp",
    artVariant: "chateau-3d",
    editionType: "3d",
    badge: "3D POP-UP",
    tag: "DESTINATION",
    category: "DESTINATION",
    price: 75,
  },
  {
    id: "imperial-winter",
    name: "Imperial Winter",
    coupleNames: "Lucía & Felipe",
    description: "Velours bordeaux profond, médaillon doré baroque et sapin illuminé.",
    descriptionEn: "Deep burgundy velvet with antique gold oval frame and winter pine.",
    phoneImage: "/demos/save-the-dates/bridgerton.webp",
    artVariant: "imperial-winter",
    editionType: "limited",
    badge: "LIMITED EDITION",
    tag: "WINTER",
    category: "DESTINATION",
    price: 75,
  },
  {
    id: "chateau-winter",
    name: "Château Winter",
    coupleNames: "Clara & Nour",
    description: "Draperies de soie crème, ruban de velours rouge et allée enneigée.",
    descriptionEn: "Pleated ivory curtains, crimson velvet bow and snowy chateau aisle.",
    phoneImage: "/demos/save-the-dates/france.webp",
    artVariant: "chateau-winter",
    editionType: "limited",
    badge: "LIMITED EDITION",
    tag: "DESTINATION",
    category: "DESTINATION",
    price: 75,
  },
  {
    id: "starlight-noel",
    name: "Starlight Noel",
    coupleNames: "Camila & James",
    description: "Nuit étoilée bleu minuit sur la ville illuminée sous la neige.",
    descriptionEn: "Starry midnight city skyline under gentle snowfall and warm lights.",
    phoneImage: "/demos/save-the-dates/global.webp",
    artVariant: "starlight-noel",
    editionType: "limited",
    badge: "LIMITED EDITION",
    tag: "WINTER",
    category: "DESTINATION",
    price: 75,
  },
  {
    id: "london-carousel",
    name: "London Carousel",
    coupleNames: "Sophia & Tom",
    description: "Crépuscule londonien violet-prune, architecture géorgienne et carrousel doré.",
    descriptionEn: "Twilight London Georgian square with glowing vintage carousel.",
    phoneImage: "/demos/save-the-dates/france.webp",
    artVariant: "london-carousel",
    editionType: "limited",
    badge: "LIMITED EDITION",
    tag: "DESTINATION",
    category: "DESTINATION",
    price: 75,
  },
  {
    id: "bridgerton",
    name: "Charme Régence (Bridgerton)",
    coupleNames: "Daphne & Simon",
    description: "Draperies d'or baroque, colonnes théâtrales et bouquets de fleurs.",
    descriptionEn: "Baroque gold draperies, architectural columns and floral bouquets.",
    phoneImage: "/demos/save-the-dates/bridgerton.webp",
    editionType: "limited",
    badge: "LIMITED EDITION",
    tag: "BRIDGERTON",
    category: "FLORAL",
    price: 75,
  },
  {
    id: "france",
    name: "Château de France",
    coupleNames: "Camille & Bastien",
    description: "Médaillon baroque aux deux cygnes majestueux sur paysage champêtre.",
    descriptionEn: "Baroque medallion with twin swans framed against a French estate.",
    phoneImage: "/demos/save-the-dates/france.webp",
    editionType: "limited",
    badge: "LIMITED EDITION",
    tag: "FRANCE",
    category: "DESTINATION",
    price: 75,
  },
  {
    id: "muslim",
    name: "Palais Oriental (Muslim)",
    coupleNames: "Yasmin & Zayd",
    description: "Architectures d'arches sculptées royales, rinceaux dorés et lotus.",
    descriptionEn: "Sculpted royal arches, golden filigree detailing and lotus blossoms.",
    phoneImage: "/demos/save-the-dates/muslim.webp",
    editionType: "limited",
    badge: "LIMITED EDITION",
    tag: "MUSLIM",
    category: "CULTURAL",
    price: 75,
  },
  {
    id: "global",
    name: "Universel Botanique (Global)",
    coupleNames: "Sophia & Ethan",
    description: "Lampions suspendus aquarelle, colonne en pierre et nénuphars.",
    descriptionEn: "Watercolor hanging lanterns, stone columns and water lilies.",
    phoneImage: "/demos/save-the-dates/global.webp",
    editionType: "limited",
    badge: "LIMITED EDITION",
    tag: "GLOBAL",
    category: "FLORAL",
    price: 75,
  },
];

// Map both friendly slug IDs and folder names cleanly
const LEGACY_MAP: Record<string, string> = {
  template_3: "mother-of-pearl",
  template_1: "embroidered-garden",
  template2: "fresco",
  "M&S": "m-and-s",
  "M%26S": "m-and-s",
  m_and_s: "m-and-s",
};

export function resolveTemplateFolder(templateId: string): string {
  const tpl = getTemplateById(templateId);
  if (tpl && tpl.folderName) return tpl.folderName;
  if (templateId === "m-and-s" || templateId === "M%26S") return "M&S";
  return templateId || "template_3";
}

export function getTemplateById(id: string): TemplateSummary | undefined {
  const resolvedId = LEGACY_MAP[id] || id;
  const mainTemplate = TEMPLATES.find((t) => t.id === resolvedId);
  if (mainTemplate) return mainTemplate;

  const stdTemplate = SAVE_THE_DATES.find((s) => s.id === id);
  if (stdTemplate) {
    return {
      id: stdTemplate.id,
      folderName: "template_3",
      name: stdTemplate.name,
      tier: "essential",
      phoneImage: stdTemplate.phoneImage,
      cardImage: stdTemplate.phoneImage,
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
