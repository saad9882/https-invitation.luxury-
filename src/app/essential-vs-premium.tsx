"use client";

import React, { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { RealisticIPhone } from "@/components/RealisticIPhone";
import { TEMPLATES } from "@/data/templates";
import { TemplatePhoneArt } from "@/components/TemplateCardArt";
import { PLANS } from "@/lib/plans";

interface ComparisonPair {
  id: string;
  captionEn: string;
  captionFr: string;
  kind: "beach-countdown" | "mother-of-pearl" | "garden" | "fresco";
}

const COMPARISON_PAIRS: ComparisonPair[] = [
  {
    id: "beach-countdown",
    captionEn: "Beach design · Essential vs Premium",
    captionFr: "Modèle Plage · Essentiel vs Premium",
    kind: "beach-countdown",
  },
  {
    id: "mother-of-pearl",
    captionEn: "Mother of Pearl · Essential vs Premium",
    captionFr: "Nacre & Or · Essentiel vs Premium",
    kind: "mother-of-pearl",
  },
  {
    id: "garden",
    captionEn: "Embroidered Garden · Essential vs Premium",
    captionFr: "Jardin Brodé · Essentiel vs Premium",
    kind: "garden",
  },
  {
    id: "fresco",
    captionEn: "Fresco · Essential vs Premium",
    captionFr: "Fresco · Essentiel vs Premium",
    kind: "fresco",
  },
];

function EssentialSplitLayer({ pair }: { pair: ComparisonPair }) {
  if (pair.kind === "beach-countdown") {
    return (
      <div className="relative w-full h-full bg-[#DCE4E5] flex flex-col items-center justify-between overflow-hidden select-none text-center px-4 py-8">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #C9D8DF 0%, #D9E4E6 48%, #CBE0DF 70%, #E3DBD0 100%)",
          }}
        />
        <div className="relative z-10 mt-3 flex flex-col items-center">
          <span className="font-serif italic text-[17px] text-[#354042]">Countdown</span>
          <span className="text-[7px] text-[#5B6668] mt-1 tracking-wide">
            To the most special day of our lives
          </span>

          <div className="mt-4 grid grid-cols-2 gap-2.5 w-[176px]">
            {[
              { v: "145", label: "DAYS" },
              { v: "17", label: "HOURS" },
              { v: "35", label: "MINUTES" },
              { v: "53", label: "SECONDS" },
            ].map((box) => (
              <div
                key={box.label}
                className="rounded-lg bg-[#6F7B5E]/90 py-3 px-2 flex flex-col items-center justify-center text-white shadow-sm"
              >
                <span className="font-serif text-[20px] leading-none">{box.v}</span>
                <span className="text-[5.5px] tracking-[0.16em] uppercase text-white/80 mt-1">
                  {box.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 w-full pb-2">
          <p className="text-[6.5px] uppercase tracking-[0.2em] text-[#4C5658] font-semibold">
            COLLECTION PALETTE
          </p>
        </div>
      </div>
    );
  }

  const tpl =
    TEMPLATES.find((t) =>
      pair.kind === "mother-of-pearl"
        ? t.id === "mother-of-pearl"
        : pair.kind === "garden"
          ? t.id === "embroidered-garden"
          : t.id === "fresco"
    ) || TEMPLATES[0];

  return (
    <div className="relative w-full h-full">
      <TemplatePhoneArt tpl={tpl} />
    </div>
  );
}

function PremiumSplitLayer({ pair }: { pair: ComparisonPair }) {
  if (pair.kind === "beach-countdown") {
    return (
      <div className="relative w-full h-full bg-[#ECE7DD] flex flex-col items-center justify-between overflow-hidden select-none text-center px-4 py-8">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #EDE7DC 0%, #E7E0D3 62%, #DDD2C1 100%)",
          }}
        />
        <div className="relative z-10 mt-3 flex flex-col items-center">
          <span className="font-serif italic text-[17px] text-[#3E2C27]">Countdown</span>
          <span className="text-[7px] text-[#7D6C63] mt-1 tracking-wide">
            Custom floral wreaths &amp; typography
          </span>

          <div className="mt-4 grid grid-cols-2 gap-2.5 w-[176px]">
            {[
              { v: "145", label: "DAYS" },
              { v: "17", label: "HOURS" },
              { v: "35", label: "MINUTES" },
              { v: "53", label: "SECONDS" },
            ].map((box) => (
              <div
                key={box.label}
                className="rounded-xl border border-[#C8A89A]/70 bg-white/80 py-2.5 px-2 flex flex-col items-center justify-center shadow-sm relative"
              >
                <span className="w-8 h-1 rounded-full bg-[#8D2430]/25 mb-1" />
                <span className="font-serif italic text-[19px] text-[#4E1C24] leading-none">
                  {box.v}
                </span>
                <span className="text-[5.5px] tracking-[0.16em] uppercase text-[#7E6C66] mt-1">
                  {box.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 w-full flex items-center justify-between px-2 pb-1">
          <span className="text-[6px] uppercase tracking-[0.14em] px-2 py-0.5 rounded-full bg-[#5C1E2B] text-white font-semibold">
            EN · FR
          </span>
          <span className="text-[6.5px] uppercase tracking-[0.18em] text-[#6E5649] font-semibold">
            CUSTOM BESPOKE FINISH
          </span>
        </div>
      </div>
    );
  }

  const tpl =
    TEMPLATES.find((t) =>
      pair.kind === "mother-of-pearl"
        ? t.id === "mother-of-pearl"
        : pair.kind === "garden"
          ? t.id === "embroidered-garden"
          : t.id === "fresco"
    ) || TEMPLATES[0];

  return (
    <div className="relative w-full h-full">
      <div className="w-full h-full saturate-[1.15] contrast-[1.03]">
        <TemplatePhoneArt tpl={tpl} />
      </div>
      <div className="absolute top-8 inset-x-3 z-20 flex items-center justify-between pointer-events-none">
        <span className="px-2 py-0.5 rounded-full bg-[#5C1E2B]/90 text-white text-[5.5px] font-bold tracking-[0.14em] uppercase">
          CUSTOM VENUE &amp; AUDIO
        </span>
        <span className="px-2 py-0.5 rounded-full bg-white/95 text-[#5C1E2B] text-[5.5px] font-bold tracking-[0.14em] uppercase shadow-sm">
          EN · FR
        </span>
      </div>
    </div>
  );
}

interface MatrixRow {
  labelEn: string;
  labelFr: string;
  essentialEn: string;
  essentialFr: string;
  premiumEn: string;
  premiumFr: string;
  excellenceEn: string;
  excellenceFr: string;
  differs: boolean;
}

const MATRIX_ROWS: MatrixRow[] = [
  {
    labelEn: "Design",
    labelFr: "Design",
    essentialEn: "Collection design as shown",
    essentialFr: "Modèle de la collection tel quel",
    premiumEn: "Redesigned around your wedding style",
    premiumFr: "Repensé selon votre univers",
    excellenceEn: "Created from scratch with art direction",
    excellenceFr: "Créé de zéro avec direction artistique",
    differs: true,
  },
  {
    labelEn: "Personalisation",
    labelFr: "Personnalisation",
    essentialEn: "Your names, date, venue & photos (up to 3 blocks)",
    essentialFr: "Vos prénoms, date, lieu & photos (jusqu'à 3 blocs)",
    premiumEn: "Unlimited blocks, custom icons & florals",
    premiumFr: "Blocs illimités, icônes & décors sur-mesure",
    excellenceEn: "Fully custom aesthetic & editorial sections",
    excellenceFr: "Esthétique et sections 100% sur-mesure",
    differs: true,
  },
  {
    labelEn: "RSVP & guest dashboard",
    labelFr: "RSVP & tableau de bord",
    essentialEn: "Included",
    essentialFr: "Inclus",
    premiumEn: "Included",
    premiumFr: "Inclus",
    excellenceEn: "Included",
    excellenceFr: "Inclus",
    differs: false,
  },
  {
    labelEn: "Private guest links",
    labelFr: "Liens privés invités",
    essentialEn: "Included",
    essentialFr: "Inclus",
    premiumEn: "Included",
    premiumFr: "Inclus",
    excellenceEn: "Included",
    excellenceFr: "Inclus",
    differs: false,
  },
  {
    labelEn: "Personalized envelope",
    labelFr: "Enveloppe personnalisée",
    essentialEn: "Included",
    essentialFr: "Incluse",
    premiumEn: "Included, matching seal",
    premiumFr: "Incluse, sceau assorti",
    excellenceEn: "Custom monogram & bespoke envelope",
    excellenceFr: "Monogramme & enveloppe sur-mesure",
    differs: true,
  },
  {
    labelEn: "Save the Date",
    labelFr: "Save the Date",
    essentialEn: "Optional (€75)",
    essentialFr: "En option (75€)",
    premiumEn: "Optional matching card (€75)",
    premiumFr: "Carte assortie en option (75€)",
    excellenceEn: "Bespoke matching option",
    excellenceFr: "Déclinaison assortie sur-mesure",
    differs: true,
  },
  {
    labelEn: "Languages",
    labelFr: "Langues",
    essentialEn: "2 included (English & French)",
    essentialFr: "2 incluses (Anglais & Français)",
    premiumEn: "2 included (English & French)",
    premiumFr: "2 incluses (Anglais & Français)",
    excellenceEn: "2+ bespoke bilingual / custom text",
    excellenceFr: "2+ sur-mesure bilingue",
    differs: true,
  },
  {
    labelEn: "Design revisions",
    labelFr: "Révisions design",
    essentialEn: "2 rounds",
    essentialFr: "2 cycles",
    premiumEn: "4 rounds",
    premiumFr: "4 cycles",
    excellenceEn: "4+ editorial rounds",
    excellenceFr: "4+ cycles éditoriaux",
    differs: true,
  },
  {
    labelEn: "Ready in",
    labelFr: "Délai de création",
    essentialEn: "7–14 days",
    essentialFr: "7 à 14 jours",
    premiumEn: "7–14 days",
    premiumFr: "7 à 14 jours",
    excellenceEn: "Concierge priority schedule",
    excellenceFr: "Calendrier conciergerie prioritaire",
    differs: true,
  },
  {
    labelEn: "Your designer",
    labelFr: "Votre designer",
    essentialEn: "Contact after ordering",
    essentialFr: "Contact après commande",
    premiumEn: "Direct personal designer contact",
    premiumFr: "Échange direct avec votre designer",
    excellenceEn: "Dedicated art director (<24h response)",
    excellenceFr: "Directeur artistique dédié (réponse <24h)",
    differs: true,
  },
  {
    labelEn: "Video & background music",
    labelFr: "Vidéo & musique",
    essentialEn: "—",
    essentialFr: "—",
    premiumEn: "Included (splash, venue & custom music)",
    premiumFr: "Inclus (vidéo intro, lieu & musique)",
    excellenceEn: "Included (full bespoke motion & audio)",
    excellenceFr: "Inclus (direction vidéo & sonore)",
    differs: true,
  },
  {
    labelEn: "Custom typography & images",
    labelFr: "Typographie & images sur-mesure",
    essentialEn: "—",
    essentialFr: "—",
    premiumEn: "Included",
    premiumFr: "Inclus",
    excellenceEn: "Included + stationery recreation",
    excellenceFr: "Inclus + adaptation papeterie",
    differs: true,
  },
];

export function EssentialVsPremium() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const [pairIdx, setPairIdx] = useState(0);
  const [splitPercent, setSplitPercent] = useState(50);
  const [onlyDifferences, setOnlyDifferences] = useState(true);
  const sliderContainerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  const activePair = COMPARISON_PAIRS[pairIdx] || COMPARISON_PAIRS[0];

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const el = sliderContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.min(88, Math.max(12, pct)));
  }, []);

  const visibleRows = onlyDifferences
    ? MATRIX_ROWS.filter((r) => r.differs)
    : MATRIX_ROWS;

  const quickDiffRows = [
    {
      labelEn: "Design customization",
      labelFr: "Niveau de design",
      essEn: "Collection design as it is",
      essFr: "Modèle de collection tel quel",
      premEn: "Redesigned around your wedding",
      premFr: "Repensé autour de votre mariage",
    },
    {
      labelEn: "Typography & colors",
      labelFr: "Couleurs & typographie",
      essEn: "Original template palette",
      essFr: "Palette d'origine du modèle",
      premEn: "Custom fonts, colors & images",
      premFr: "Polices, couleurs & visuels personnalisés",
    },
    {
      labelEn: "Content blocks",
      labelFr: "Blocs de contenu",
      essEn: "Up to 3 blocks",
      essFr: "Jusqu'à 3 blocs",
      premEn: "Unlimited blocks & sections",
      premFr: "Blocs & sections illimités",
    },
    {
      labelEn: "Video & custom music",
      labelFr: "Vidéo & musique",
      essEn: "Not included",
      essFr: "Non inclus",
      premEn: "Splash video, venue clip & music",
      premFr: "Vidéo d'intro, lieu & musique",
    },
    {
      labelEn: "Languages",
      labelFr: "Langues",
      essEn: "2 included (English & French)",
      essFr: "2 incluses (Anglais & Français)",
      premEn: "2 included (English & French)",
      premFr: "2 incluses (Anglais & Français)",
    },
    {
      labelEn: "Design revisions",
      labelFr: "Révisions design",
      essEn: "2 rounds",
      essFr: "2 cycles",
      premEn: "4 rounds + direct designer chat",
      premFr: "4 cycles + contact direct designer",
    },
  ];

  return (
    <section
      id="essential-vs-premium"
      className="bg-[#FDFBF8] py-14 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 border-t border-[#EFE9E1] text-[#221D1C]"
    >
      <div className="max-w-[1280px] mx-auto w-full">
        {/* TOP METADATA ROW */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[9.5px] sm:text-[10px] font-semibold tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#8A807B]">
          <span>{isFr ? "ESSENTIEL OU PREMIUM ?" : "ESSENTIAL OR PREMIUM?"}</span>
          <span>{isFr ? "EXEMPLE RÉEL · COMPARATIF INTERACTIF" : "REAL EXAMPLE · INTERACTIVE COMPARISON"}</span>
        </div>

        {/* SECTION TITLE & DESCRIPTION */}
        <div className="mt-3.5 sm:mt-4 max-w-[580px]">
          <h2 className="font-serif italic font-normal text-[1.95rem] sm:text-4xl lg:text-[3.05rem] text-[#221D1C] leading-[1.08]">
            {isFr ? (
              <>
                Même modèle. Deux niveaux
                <br />
                de personnalisation.
              </>
            ) : (
              <>
                Same design. Two levels
                <br />
                of personalisation.
              </>
            )}
          </h2>

          <p className="mt-4 text-[13.5px] sm:text-[14px] text-[#6E6460] leading-[1.65] max-w-[460px]">
            {isFr
              ? "Les deux partent du même modèle de collection. À gauche, Essentiel : le design tel quel, avec vos prénoms et détails. À droite, Premium : notre designer le redessine autour de votre mariage."
              : "Both start from the same collection design. On the left, Essential: the design as it is, with your names and details. On the right, Premium: our designer redraws it around your wedding."}
          </p>
        </div>

        {/* PART 1: SPLIT BEFORE/AFTER PHONE + CONCISE SIDE TABLE (Reference 4) */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: Split iPhone Comparison Slider */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative bg-[#EDEAE4] rounded-[6px] pt-12 pb-8 px-4 sm:px-8 flex items-center justify-center overflow-hidden border border-[#E4DFD6]">
              {/* Top corner badges */}
              <div className="absolute top-3 left-3 z-30 bg-white/95 text-[#3B3330] px-2.5 py-1.5 text-[8px] sm:text-[8.5px] font-semibold tracking-[0.12em] uppercase leading-tight shadow-sm">
                <span className="block">{isFr ? "ESSENTIEL (175€)" : "ESSENTIAL · €175"}</span>
                <span className="block text-[#7A716D]">
                  {isFr ? "MODÈLE COLLECTION" : "EXISTING TEMPLATE"}
                </span>
              </div>

              <div className="absolute top-3 right-3 z-30 bg-[#5C1E2B] text-white px-2.5 py-1.5 text-[8px] sm:text-[8.5px] font-semibold tracking-[0.12em] uppercase leading-tight text-right shadow-sm">
                <span className="block">{isFr ? "PREMIUM (575€)" : "PREMIUM · €575"}</span>
                <span className="block text-white/85">
                  {isFr ? "REPENSÉ SUR-MESURE" : "REDESIGNED FOR YOUR WEDDING"}
                </span>
              </div>

              {/* Phone with interactive drag split inside */}
              <div
                ref={sliderContainerRef}
                onPointerDown={(e) => {
                  isDraggingRef.current = true;
                  updateSplitFromClientX(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (isDraggingRef.current) {
                    updateSplitFromClientX(e.clientX);
                  }
                }}
                onPointerUp={() => {
                  isDraggingRef.current = false;
                }}
                onPointerLeave={() => {
                  isDraggingRef.current = false;
                }}
                className="relative select-none touch-none cursor-ew-resize"
              >
                <RealisticIPhone
                  size="medium"
                  dynamicIslandSize="md"
                  shadowStyle="studio-left"
                  className="w-[205px] xs:w-[224px] sm:w-[248px] aspect-[9/19.2]"
                >
                  <div className="relative w-full h-full overflow-hidden">
                    {/* Right / Underlying Layer: Premium */}
                    <div className="absolute inset-0">
                      <PremiumSplitLayer pair={activePair} />
                    </div>

                    {/* Left / Clipped Overlay Layer: Essential */}
                    <div
                      className="absolute inset-0"
                      style={{
                        clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
                      }}
                    >
                      <EssentialSplitLayer pair={activePair} />
                    </div>

                    {/* Vertical Divider Handle */}
                    <div
                      className="absolute inset-y-0 z-30 w-[1.5px] bg-white shadow-[0_0_6px_rgba(0,0,0,0.45)] pointer-events-none"
                      style={{ left: `${splitPercent}%` }}
                    >
                      <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white text-[#5C1E2B] shadow-md border border-[#DFD8CE] flex items-center justify-center">
                        <MoveHorizontal className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </RealisticIPhone>
              </div>
            </div>

            {/* Bottom Example Switcher */}
            <div className="mt-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setPairIdx(
                      (prev) => (prev - 1 + COMPARISON_PAIRS.length) % COMPARISON_PAIRS.length
                    )
                  }
                  aria-label={isFr ? "Exemple précédent" : "Previous example"}
                  className="w-7 h-7 rounded-full border border-[#D8D0C6] bg-white hover:border-[#5C1E2B] flex items-center justify-center text-[#5A504C] cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="font-serif italic text-[13px] text-[#5E5450]">
                  {isFr ? activePair.captionFr : activePair.captionEn}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-medium text-[#7A716D]">
                  {pairIdx + 1}/{COMPARISON_PAIRS.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setPairIdx((prev) => (prev + 1) % COMPARISON_PAIRS.length)
                  }
                  aria-label={isFr ? "Exemple suivant" : "Next example"}
                  className="w-7 h-7 rounded-full border border-[#D8D0C6] bg-white hover:border-[#5C1E2B] flex items-center justify-center text-[#5A504C] cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Concise Key Differences Table */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E5DDD3]">
                    <th className="py-3 pr-4 text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#7E736E] w-[32%]">
                      {isFr ? "CE QUI CHANGE" : "WHAT CHANGES"}
                    </th>
                    <th className="py-3 px-3 text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#7E736E] w-[32%]">
                      {isFr ? `ESSENTIEL · ${PLANS.essential.price}€` : `ESSENTIAL · €${PLANS.essential.price}`}
                    </th>
                    <th className="py-3 pl-3 text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#9E703E] w-[36%]">
                      {isFr ? `PREMIUM · ${PLANS.premium.price}€` : `PREMIUM · €${PLANS.premium.price}`}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {quickDiffRows.map((row) => (
                    <tr key={row.labelEn} className="border-b border-[#EAE3D9]">
                      <td className="py-3.5 pr-4 text-[12.5px] sm:text-[13px] font-medium text-[#2A2321] align-top">
                        {isFr ? row.labelFr : row.labelEn}
                      </td>
                      <td className="py-3.5 px-3 text-[12px] sm:text-[12.5px] text-[#7A716D] align-top">
                        {isFr ? row.essFr : row.essEn}
                      </td>
                      <td className="py-3.5 pl-3 text-[12px] sm:text-[12.5px] text-[#352E2B] align-top">
                        <span className="inline-flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-[#A47949] shrink-0 mt-0.5" strokeWidth={2} />
                          <span>{isFr ? row.premFr : row.premEn}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/pricing/premium"
                className="bg-[#5C1E2B] hover:bg-[#481520] text-white rounded-full px-7 py-3 text-[11px] font-bold tracking-[0.15em] uppercase transition-colors shadow-sm"
              >
                {isFr ? "CHOISIR PREMIUM" : "CHOOSE PREMIUM"}
              </Link>
              <a
                href="#plan-comparison-matrix"
                className="text-[12.5px] font-medium text-[#5C1E2B] underline underline-offset-4 hover:opacity-80"
              >
                {isFr ? "Comparer toutes les formules" : "Compare all plans"}
              </a>
            </div>
          </div>
        </div>

        {/* PART 2: FULL 3-PLAN COMPARISON MATRIX (Reference 5) */}
        <div id="plan-comparison-matrix" className="mt-16 sm:mt-20 pt-8 border-t border-[#EFE9E1]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <label className="inline-flex items-center gap-2.5 cursor-pointer select-none text-[13px] font-medium text-[#3B3330]">
              <input
                type="checkbox"
                checked={onlyDifferences}
                onChange={(e) => setOnlyDifferences(e.target.checked)}
                className="w-4 h-4 accent-[#5C1E2B] rounded cursor-pointer"
              />
              <span>{isFr ? "Uniquement les différences" : "Only differences"}</span>
            </label>

            <span className="text-[11px] text-[#7A716D]">
              {isFr
                ? "Paiement unique · Sans abonnement"
                : "One-time payment · No subscription"}
            </span>
          </div>

          <div className="rounded-[18px] border border-[#E6DFD6] bg-[#FAF8F4] overflow-hidden shadow-[0_8px_28px_rgba(34,29,28,0.03)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[660px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E6DFD6]">
                    <th className="py-5 px-5 sm:px-7 font-serif italic font-normal text-[20px] sm:text-[23px] text-[#221D1C] w-[26%]">
                      {isFr ? "Inclus" : "Included"}
                    </th>
                    <th className="py-5 px-4 sm:px-6 font-serif italic font-normal text-[20px] sm:text-[23px] text-[#221D1C] w-[24%]">
                      <span>{isFr ? "Essentiel" : "Essential"}</span>
                      <span className="block font-sans not-italic text-[11px] font-semibold tracking-[0.12em] text-[#7A716D] mt-0.5">
                        €{PLANS.essential.price}
                      </span>
                    </th>
                    <th className="py-5 px-4 sm:px-6 font-serif italic font-normal text-[20px] sm:text-[23px] text-[#221D1C] bg-[#EFE9DF] w-[25%]">
                      <span>Premium</span>
                      <span className="block font-sans not-italic text-[11px] font-semibold tracking-[0.12em] text-[#8E6234] mt-0.5">
                        €{PLANS.premium.price} · {isFr ? "Populaire" : "Popular"}
                      </span>
                    </th>
                    <th className="py-5 px-4 sm:px-6 font-serif italic font-normal text-[20px] sm:text-[23px] text-[#221D1C] w-[25%]">
                      <span>Excellence</span>
                      <span className="block font-sans not-italic text-[11px] font-semibold tracking-[0.12em] text-[#7A716D] mt-0.5">
                        €{PLANS.excellence.price}
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRows.map((row) => (
                    <tr
                      key={row.labelEn}
                      className="border-b last:border-b-0 border-[#E6DFD6]"
                    >
                      <td className="py-4 px-5 sm:px-7 text-[12.5px] sm:text-[13px] font-medium text-[#2A2321] align-top">
                        {isFr ? row.labelFr : row.labelEn}
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-[12px] sm:text-[12.5px] text-[#6E6460] align-top">
                        {isFr ? row.essentialFr : row.essentialEn}
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-[12px] sm:text-[12.5px] font-medium text-[#2A2321] bg-[#EFE9DF] align-top">
                        {isFr ? row.premiumFr : row.premiumEn}
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-[12px] sm:text-[12.5px] text-[#4E4541] align-top">
                        {isFr ? row.excellenceFr : row.excellenceEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom Plan Links */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/pricing/essential"
                className="rounded-full border border-[#DFD8CE] hover:border-[#5C1E2B] bg-white px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#221D1C] transition-colors"
              >
                {isFr ? "Essentiel · 175€" : "Start Essential · €175"}
              </Link>
              <Link
                href="/pricing/premium"
                className="rounded-full bg-[#5C1E2B] hover:bg-[#481520] px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-white transition-colors"
              >
                {isFr ? "Premium · 575€" : "Start Premium · €575"}
              </Link>
              <Link
                href="/design/custom?plan=excellence"
                className="rounded-full border border-[#DFD8CE] hover:border-[#B48148] bg-[#FAF6F1] px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C4934] transition-colors"
              >
                {isFr ? "Excellence · 975€" : "Bespoke Excellence · €975"}
              </Link>
            </div>

            <Link
              href="/pricing"
              className="text-[12.5px] font-medium text-[#5C1E2B] hover:underline underline-offset-4"
            >
              {isFr ? "Voir les détails par formule →" : "View full plan specifications →"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EssentialVsPremium;
