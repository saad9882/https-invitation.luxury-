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
  tier: TemplateTier;
  phoneImage: string;
  cardImage: string;
  envelopeImage: string;
  demoUrl: string | null;
  artVariant?:
    | "mother-of-pearl"
    | "embroidered-garden"
    | "day-and-night"
    | "fresco"
    | "atelier-minimal"
    | "palais-dore"
    | "villa-como"
    | "chateau-lumiere";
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

const DEFAULT_ENVELOPE_FALLBACK = "/image/luxury_envelope_bg.png";

const TEMPLATES_RAW: Array<Omit<TemplateSummary, "cardImage"> & { cardImage?: string }> = [
  {
    id: "mother-of-pearl",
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
    phoneImage: "/image/templates/mother-of-pearl-phone.jpg",
    envelopeImage: "/image/templates/mother-of-pearl-card.jpg",
    cardImage: "/image/templates/mother-of-pearl-card.jpg",
    isNew: false,
  },
  {
    id: "embroidered-garden",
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
    phoneImage: "/image/templates/embroidered-garden-phone.jpg",
    envelopeImage: "/demos/template_1/welcome1.png",
    cardImage: "/demos/template_1/welcome1.png",
    isNew: false,
  },
  {
    id: "day-and-night",
    name: "Day & Night",
    tier: "premium",
    demoUrl: "/demos/template_3/index.html",
    artVariant: "day-and-night",
    tag: "CLASSIC",
    category: "CLASSIC",
    categoryLabelEn: "CLASSIC",
    categoryLabelFr: "CLASSIQUE",
    description: "Du soleil doré de l'après-midi à la magie d'une nuit étoilée.",
    descriptionEn: "From day to night",
    phoneImage: "/demos/template_3/assets/display.png",
    envelopeImage: "/demos/template_3/assets/display.png",
    cardImage: "/demos/template_3/assets/display.png",
    isNew: false,
  },
  {
    id: "fresco",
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
    phoneImage: "/image/templates/fresco-phone.jpg",
    envelopeImage: "/demos/template2/assets/front.png",
    cardImage: "/demos/template2/assets/front.png",
    isNew: false,
  },
  {
    id: "atelier-minimal",
    name: "Atelier Minimal",
    tier: "essential",
    demoUrl: "/demos/template2/index.html",
    artVariant: "atelier-minimal",
    tag: "MINIMAL",
    category: "MINIMAL",
    categoryLabelEn: "MINIMAL",
    categoryLabelFr: "ÉPURÉ",
    description: "Typographie éditoriale épurée sur papier coton texturé.",
    descriptionEn: "Quiet architectural typography on fine cotton paper",
    phoneImage: "/demos/template2/assets/front.png",
    envelopeImage: "/demos/template2/assets/front.png",
    cardImage: "/demos/template2/assets/front.png",
    isNew: false,
  },
  {
    id: "palais-dore",
    name: "Palais Doré",
    tier: "premium",
    demoUrl: "/demos/template_1/index.html",
    artVariant: "palais-dore",
    tag: "CULTURAL",
    category: "CULTURAL",
    categoryLabelEn: "CULTURAL · CLASSIC",
    categoryLabelFr: "CULTUREL · CLASSIQUE",
    description: "Arches royales sculptées, filigranes dorés et fleurs de lotus.",
    descriptionEn: "Sculpted royal arches and antique gold filigree",
    phoneImage: "/image/templates/palais-dore-phone.jpg",
    envelopeImage: "/demos/save-the-dates/muslim.png",
    cardImage: "/demos/save-the-dates/muslim.png",
    isNew: true,
  },
  {
    id: "villa-como",
    name: "Villa Como",
    tier: "essential",
    demoUrl: "/demos/template2/index.html",
    artVariant: "villa-como",
    tag: "DESTINATION",
    category: "DESTINATION",
    categoryLabelEn: "DESTINATION · MINIMAL",
    categoryLabelFr: "DESTINATION · ÉPURÉ",
    description: "Jardins de cyprès au bord du lac de Côme et lignes pures.",
    descriptionEn: "Lakeside cypress gardens and quiet Italian luxury",
    phoneImage: "/demos/template2/assets/front.png",
    envelopeImage: "/demos/template2/assets/front.png",
    cardImage: "/demos/template2/assets/front.png",
    isNew: false,
  },
  {
    id: "chateau-lumiere",
    name: "Château Lumière",
    tier: "premium",
    demoUrl: "/demos/template_1/index.html",
    artVariant: "chateau-lumiere",
    tag: "ROMANTIC",
    category: "FLORAL",
    categoryLabelEn: "CLASSIC · FLORAL",
    categoryLabelFr: "CLASSIQUE · FLORAL",
    description: "Architecture parisienne classique et roses de jardin poudrées.",
    descriptionEn: "Romantic French château with blush garden roses",
    phoneImage: "/demos/template_3/assets/envelope.png",
    envelopeImage: "/demos/template_1/welcome1.png",
    cardImage: "/demos/template_1/welcome1.png",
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
    id: "imperial-winter",
    name: "Imperial Winter",
    coupleNames: "Lucía & Felipe",
    description: "Velours bordeaux profond, médaillon doré baroque et sapin illuminé.",
    descriptionEn: "Deep burgundy velvet with antique gold oval frame and winter pine.",
    phoneImage: "/demos/save-the-dates/bridgerton.png",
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
    phoneImage: "/demos/save-the-dates/france.png",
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
    phoneImage: "/demos/save-the-dates/global.png",
    artVariant: "starlight-noel",
    editionType: "limited",
    badge: "LIMITED EDITION",
    tag: "DESTINATION",
    category: "DESTINATION",
    price: 75,
  },
  {
    id: "london-carousel",
    name: "London Carousel",
    coupleNames: "Sophia & Tom",
    description: "Crépuscule londonien violet-prune, architecture géorgienne et carrousel doré.",
    descriptionEn: "Twilight London Georgian square with glowing vintage carousel.",
    phoneImage: "/demos/save-the-dates/france.png",
    artVariant: "london-carousel",
    editionType: "limited",
    badge: "LIMITED EDITION",
    tag: "DESTINATION",
    category: "DESTINATION",
    price: 75,
  },
  {
    id: "orangerie-3d",
    name: "Orangerie de Paris 3D",
    coupleNames: "Chloé & Henri",
    description: "Diorama papier découpé 3D d'une verrière parisienne et roses blanches.",
    descriptionEn: "Layered 3D paper-cut Parisian greenhouse diorama with garden roses.",
    phoneImage: "/image/save-the-dates/orangerie-3d-popup.jpg",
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
    phoneImage: "/demos/template2/assets/front.png",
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
    phoneImage: "/demos/save-the-dates/muslim.png",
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
    phoneImage: "/demos/save-the-dates/france.png",
    artVariant: "chateau-3d",
    editionType: "3d",
    badge: "3D POP-UP",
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
    phoneImage: "/demos/save-the-dates/bridgerton.png",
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
    phoneImage: "/demos/save-the-dates/france.png",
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
    phoneImage: "/demos/save-the-dates/muslim.png",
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
    phoneImage: "/demos/save-the-dates/global.png",
    editionType: "limited",
    badge: "LIMITED EDITION",
    tag: "GLOBAL",
    category: "FLORAL",
    price: 75,
  },
];

// Legacy aliases so existing links/DB records using template_3 / template_1 / template2 stay valid
const LEGACY_MAP: Record<string, string> = {
  template_3: "mother-of-pearl",
  template_1: "embroidered-garden",
  template2: "fresco",
};

export function getTemplateById(id: string): TemplateSummary | undefined {
  const resolvedId = LEGACY_MAP[id] || id;
  const mainTemplate = TEMPLATES.find((t) => t.id === resolvedId);
  if (mainTemplate) return mainTemplate;

  const stdTemplate = SAVE_THE_DATES.find((s) => s.id === id);
  if (stdTemplate) {
    return {
      id: stdTemplate.id,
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
