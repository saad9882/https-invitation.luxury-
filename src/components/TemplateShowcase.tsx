"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Maximize2,
  Star,
  X,
} from "lucide-react";
import { Navbar, Footer } from "@/components";
import { TEMPLATES, TemplateSummary } from "@/data/templates";
import { PLANS } from "@/lib/plans";
import { useLanguage } from "@/lib/LanguageContext";

interface TemplateShowcaseProps {
  template: TemplateSummary;
}

type FormatOption = "invitation" | "save_the_date";

interface PlanCardOption {
  id: "essential" | "premium" | "excellence";
  nameEn: string;
  nameFr: string;
  taglineEn: string;
  taglineFr: string;
  descEn: string;
  descFr: string;
  price: number;
  recommended?: boolean;
  specs: Array<{
    labelEn: string;
    labelFr: string;
    valEn: string;
    valFr: string;
  }>;
}

const PERSONALIZATION_PLANS: PlanCardOption[] = [
  {
    id: "essential",
    nameEn: "Essential",
    nameFr: "Essentiel",
    taglineEn: "This design with your details",
    taglineFr: "Ce modèle avec vos informations",
    descEn:
      "For couples who have found their design: we adapt it with your names, wording, photos and wedding details.",
    descFr:
      "Pour les couples qui ont trouvé leur modèle coup de cœur : nous l'adaptons avec vos prénoms, textes, photos et détails.",
    price: PLANS.essential.price,
    specs: [
      {
        labelEn: "PERSONALIZATION",
        labelFr: "PERSONNALISATION",
        valEn: "Your details and photos",
        valFr: "Vos informations et photos",
      },
      {
        labelEn: "REVISIONS",
        labelFr: "RÉVISIONS",
        valEn: "2 rounds",
        valFr: "2 cycles",
      },
      {
        labelEn: "LANGUAGES",
        labelFr: "LANGUES",
        valEn: "2 included",
        valFr: "2 incluses",
      },
      {
        labelEn: "SAVE THE DATE",
        labelFr: "SAVE THE DATE",
        valEn: "Optional",
        valFr: "En option",
      },
    ],
  },
  {
    id: "premium",
    nameEn: "Premium",
    nameFr: "Premium",
    taglineEn: "Redesigned just for your wedding",
    taglineFr: "Repensé spécialement pour votre mariage",
    descEn:
      "Your chosen template artistically tailored around your wedding palette, custom typography, video intro and music.",
    descFr:
      "Votre modèle préféré repensé selon votre palette, vos typographies sur-mesure, vidéo d'intro et musique.",
    price: PLANS.premium.price,
    recommended: true,
    specs: [
      {
        labelEn: "PERSONALIZATION",
        labelFr: "PERSONNALISATION",
        valEn: "Full redesign & custom blocks",
        valFr: "Refonte & blocs illimités",
      },
      {
        labelEn: "REVISIONS",
        labelFr: "RÉVISIONS",
        valEn: "4 rounds",
        valFr: "4 cycles",
      },
      {
        labelEn: "LANGUAGES",
        labelFr: "LANGUES",
        valEn: "2 included",
        valFr: "2 incluses",
      },
      {
        labelEn: "VIDEO & MUSIC",
        labelFr: "VIDÉO & MUSIQUE",
        valEn: "Included",
        valFr: "Inclus",
      },
    ],
  },
  {
    id: "excellence",
    nameEn: "Excellence",
    nameFr: "Excellence",
    taglineEn: "100% bespoke design from scratch",
    taglineFr: "Création 100% sur-mesure de zéro",
    descEn:
      "Full editorial art direction built exclusively around your venue and story — or recreated from your paper suite.",
    descFr:
      "Direction artistique complète conçue de zéro autour de votre lieu et votre histoire, ou recréée depuis votre papeterie.",
    price: PLANS.excellence.price,
    specs: [
      {
        labelEn: "PERSONALIZATION",
        labelFr: "PERSONNALISATION",
        valEn: "100% bespoke from scratch",
        valFr: "100% sur-mesure",
      },
      {
        labelEn: "REVISIONS",
        labelFr: "RÉVISIONS",
        valEn: "4+ editorial rounds",
        valFr: "4+ cycles éditoriaux",
      },
      {
        labelEn: "CONCIERGE",
        labelFr: "CONCIERGERIE",
        valEn: "Priority (<24h)",
        valFr: "Prioritaire (<24h)",
      },
      {
        labelEn: "VIDEO & MUSIC",
        labelFr: "VIDÉO & MUSIQUE",
        valEn: "Included",
        valFr: "Inclus",
      },
    ],
  },
];

function IPhoneDeviceFrame({
  demoUrl,
  fallbackImage,
  title,
  expanded = false,
}: {
  demoUrl: string | null;
  fallbackImage: string;
  title: string;
  expanded?: boolean;
}) {
  const handleIframeLoad = (e: React.SyntheticEvent<HTMLIFrameElement>) => {
    try {
      const iframe = e.currentTarget;
      if (iframe.contentDocument) {
        const style = iframe.contentDocument.createElement("style");
        style.textContent = `
          ::-webkit-scrollbar {
            display: none !important;
            width: 0 !important;
            height: 0 !important;
          }
          html, body {
            scrollbar-width: none !important;
            -ms-overflow-style: none !important;
            overflow-x: hidden !important;
            overflow-y: auto !important;
          }
        `;
        iframe.contentDocument.head.appendChild(style);
      }
    } catch {
      // Cross-origin safeguard
    }
  };

  return (
    <div
      className={`relative flex-shrink-0 transition-all duration-300 ${
        expanded
          ? "w-[min(86vw,365px)] aspect-[9/19.2] max-h-[86vh]"
          : "w-[min(78vw,328px)] aspect-[9/19.2]"
      }`}
    >
      {/* Ambient soft drop shadow */}
      <div className="pointer-events-none absolute -inset-x-6 -bottom-6 h-12 bg-black/20 blur-2xl rounded-full" />

      {/* Realistic Titanium / Matte Frame */}
      <div
        className="relative w-full h-full rounded-[3.2rem] p-[3px] shadow-[0_32px_70px_-16px_rgba(28,22,20,0.38)]"
        style={{
          background:
            "linear-gradient(155deg, #4b4540 0%, #24201e 28%, #161413 55%, #37322e 82%, #1a1715 100%)",
        }}
      >
        {/* Subtle metallic edge highlight */}
        <div className="pointer-events-none absolute inset-0 rounded-[3.2rem] [box-shadow:inset_0_0_0_1px_rgba(255,255,255,0.22),inset_0_1px_2px_rgba(255,255,255,0.3)]" />

        {/* Hardware Buttons: Action / Mute + Volume Up + Volume Down */}
        <div className="absolute -left-[3px] top-[95px] w-[3px] h-8 rounded-l-sm bg-[#3a3430]" />
        <div className="absolute -left-[3px] top-[142px] w-[3px] h-12 rounded-l-sm bg-[#3a3430]" />
        <div className="absolute -left-[3px] top-[200px] w-[3px] h-12 rounded-l-sm bg-[#3a3430]" />
        {/* Hardware Button: Power */}
        <div className="absolute -right-[3px] top-[160px] w-[3px] h-16 rounded-r-sm bg-[#3a3430]" />

        {/* Inner Black Bezel */}
        <div className="relative w-full h-full rounded-[3rem] bg-black p-[8px]">
          {/* Active iPhone Screen */}
          <div className="relative w-full h-full bg-white rounded-[2.52rem] overflow-hidden">
            {/* Dynamic Island */}
            <div className="pointer-events-none absolute top-[11px] left-1/2 -translate-x-1/2 w-[92px] h-[24px] bg-black rounded-full z-30 flex items-center justify-end pr-2.5 shadow-sm">
              <div className="w-[7px] h-[7px] rounded-full bg-[#1a1a1d] ring-1 ring-[#2c2c30]" />
            </div>

            {/* Live Interactive Invitation Viewport */}
            {demoUrl ? (
              <iframe
                key={`${demoUrl}-${expanded ? "exp" : "std"}`}
                src={demoUrl}
                onLoad={handleIframeLoad}
                className="w-full h-full border-0 block bg-white"
                allow="autoplay"
                title={title}
              />
            ) : (
              <div className="w-full h-full overflow-y-auto bg-white">
                <img
                  src={fallbackImage}
                  alt={title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Home Indicator Bar */}
            <div className="pointer-events-none absolute bottom-[7px] left-1/2 -translate-x-1/2 w-[108px] h-[4px] rounded-full bg-black/25 z-30" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function TemplateShowcase({ template }: TemplateShowcaseProps) {
  const router = useRouter();
  const { language } = useLanguage();
  const isFr = language === "fr";

  const [format, setFormat] = useState<FormatOption>("invitation");
  const [selectedPlan, setSelectedPlan] = useState<
    "essential" | "premium" | "excellence"
  >(template.tier === "premium" ? "premium" : "essential");
  const [isFavorite, setIsFavorite] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("luxury_template_favorites");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setIsFavorite(parsed.includes(template.id));
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, [template.id]);

  const toggleFavorite = () => {
    try {
      const saved = localStorage.getItem("luxury_template_favorites");
      const list: string[] = saved ? JSON.parse(saved) : [];
      const next = list.includes(template.id)
        ? list.filter((x) => x !== template.id)
        : [...list, template.id];
      localStorage.setItem("luxury_template_favorites", JSON.stringify(next));
      setIsFavorite(next.includes(template.id));
    } catch {
      setIsFavorite((v) => !v);
    }
  };

  // Cycle between available templates consistently inside the iPhone frame
  const currentIndex = TEMPLATES.findIndex((t) => t.id === template.id);
  const prevTemplate =
    currentIndex >= 0
      ? TEMPLATES[(currentIndex - 1 + TEMPLATES.length) % TEMPLATES.length]
      : TEMPLATES[0];
  const nextTemplate =
    currentIndex >= 0
      ? TEMPLATES[(currentIndex + 1) % TEMPLATES.length]
      : TEMPLATES[TEMPLATES.length - 1];

  const activePlanObj =
    PERSONALIZATION_PLANS.find((p) => p.id === selectedPlan) ||
    PERSONALIZATION_PLANS[0];

  const handleContinue = () => {
    if (format === "save_the_date") {
      router.push("/templates/bridgerton");
      return;
    }
    if (selectedPlan === "excellence") {
      router.push(`/design/custom?plan=excellence&inspiration=${template.id}`);
    } else {
      router.push(`/design?plan=${selectedPlan}&template=${template.id}`);
    }
  };

  const descText = isFr
    ? template.description
    : template.descriptionEn || template.description;

  return (
    <div className="min-h-screen bg-white text-[#221D1C] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-8 md:px-12">
        <div className="max-w-7xl mx-auto w-full">
          {/* BREADCRUMB */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[#7A7571] mb-6"
          >
            <Link
              href="/templates"
              className="hover:text-[#5C2C35] transition-colors"
            >
              {isFr ? "Collection" : "Collection"}
            </Link>
            <span>/</span>
            <span className="text-[#221D1C] font-medium">{template.name}</span>
          </nav>

          {/* 2-COLUMN SPLIT LAYOUT (Matches Screenshot 3) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* LEFT COLUMN: Mandatory Realistic Interactive iPhone Preview */}
            <div className="lg:col-span-7">
              <div className="relative bg-[#FAF8F5] border border-[#EFEAE2] rounded-[20px] sm:rounded-[24px] py-10 sm:py-12 px-3 sm:px-10 flex flex-col items-center justify-center min-h-[480px] sm:min-h-[680px]">
                {/* Top-left INTERACTIVE DEMO Pill */}
                <span className="absolute top-5 left-5 z-20 bg-white border border-[#E6DFD5] rounded-full px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#5F5854] shadow-xs">
                  {isFr ? "DÉMO INTERACTIVE" : "INTERACTIVE DEMO"}
                </span>

                {/* Top-right Expand Button */}
                <button
                  type="button"
                  onClick={() => setIsExpanded(true)}
                  aria-label={isFr ? "Agrandir l'aperçu" : "Expand preview"}
                  className="absolute top-5 right-5 z-20 w-9 h-9 rounded-xl bg-white border border-[#E6DFD5] flex items-center justify-center text-[#5F5854] hover:text-[#5C2C35] hover:border-[#5C2C35] transition-colors shadow-xs cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>

                {/* Previous Template Arrow */}
                {TEMPLATES.length > 1 && (
                  <button
                    type="button"
                    onClick={() => router.push(`/templates/${prevTemplate.id}`)}
                    aria-label={
                      isFr ? "Modèle précédent" : "Previous template"
                    }
                    className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-lg bg-white border border-[#E6DFD5] items-center justify-center text-[#5F5854] hover:text-[#5C2C35] hover:border-[#5C2C35] shadow-xs transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                )}

                {/* Next Template Arrow */}
                {TEMPLATES.length > 1 && (
                  <button
                    type="button"
                    onClick={() => router.push(`/templates/${nextTemplate.id}`)}
                    aria-label={isFr ? "Modèle suivant" : "Next template"}
                    className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-lg bg-white border border-[#E6DFD5] items-center justify-center text-[#5F5854] hover:text-[#5C2C35] hover:border-[#5C2C35] shadow-xs transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}

                {/* THE MANDATORY LIVE iPHONE PREVIEW */}
                <IPhoneDeviceFrame
                  demoUrl={template.demoUrl}
                  fallbackImage={template.phoneImage}
                  title={`${template.name} Interactive Mobile Preview`}
                />

                {/* Helpful mobile scroll hint + mobile switcher */}
                <div className="mt-5 flex items-center gap-4 text-[11px] text-[#7A7571]">
                  {TEMPLATES.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        router.push(`/templates/${prevTemplate.id}`)
                      }
                      className="sm:hidden underline bg-transparent border-0 text-[#5C2C35] cursor-pointer"
                    >
                      ← {prevTemplate.name}
                    </button>
                  )}
                  <span>
                    {isFr
                      ? "Faites défiler et cliquez directement dans l'iPhone"
                      : "Scroll and tap directly inside the iPhone"}
                  </span>
                  {TEMPLATES.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        router.push(`/templates/${nextTemplate.id}`)
                      }
                      className="sm:hidden underline bg-transparent border-0 text-[#5C2C35] cursor-pointer"
                    >
                      {nextTemplate.name} →
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Details, Format Switcher & Plan Selection */}
            <div className="lg:col-span-5 flex flex-col">
              {/* Eyebrow */}
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#7A7571]">
                {isFr ? "FAIRE-PART NUMÉRIQUE" : "DIGITAL INVITATION"}
              </span>

              {/* Italic Serif Title */}
              <h1
                style={{ fontFamily: "var(--font-display)" }}
                className="text-3xl sm:text-4xl lg:text-5xl italic font-normal text-[#221D1C] mt-1 leading-[1.08]"
              >
                {template.name}
              </h1>

              {/* Rating Pill */}
              <div className="mt-3 inline-flex items-center gap-1.5 bg-[#FAF8F5] border border-[#ECE6DE] rounded-full px-3.5 py-1 text-[11px] text-[#7A7571] w-fit">
                <span className="flex items-center gap-0.5 text-[#C9A56B]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3 h-3 fill-[#C9A56B] text-[#C9A56B]"
                    />
                  ))}
                </span>
                <strong className="text-[#221D1C] font-semibold">4.9</strong>
                <span>·</span>
                <span>{isFr ? "278 avis" : "278 reviews"}</span>
                <span className="hidden sm:inline text-[#9E968E]">
                  ·{" "}
                  {isFr
                    ? "Avis de nos mariés"
                    : "Reviews left by our clients"}
                </span>
              </div>

              {/* Short Description */}
              <p className="mt-4 text-sm text-[#5F5854] leading-relaxed">
                {descText}
              </p>

              {/* Format Switcher (Wedding Invitation vs Save the Date) + Heart */}
              <div className="mt-6 flex items-stretch gap-2.5">
                <div className="flex-1 grid grid-cols-2 rounded-xl border border-[#DFD8CE] bg-[#FAF8F5] p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => setFormat("invitation")}
                    className={`rounded-lg py-2.5 px-3 text-center transition-all cursor-pointer border-0 ${
                      format === "invitation"
                        ? "bg-[#5C2C35] text-white shadow-xs"
                        : "bg-transparent text-[#5F5854] hover:bg-white/70"
                    }`}
                  >
                    <span className="block text-[9px] font-bold uppercase tracking-[0.14em]">
                      {isFr ? "FAIRE-PART" : "WEDDING INVITATION"}
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-display)" }}
                      className="block italic text-base leading-tight mt-0.5"
                    >
                      {isFr ? "dès 175€" : "from €175"}
                    </span>
                    <span
                      className={`block text-[10px] mt-0.5 ${
                        format === "invitation"
                          ? "text-white/80"
                          : "text-[#7A7571]"
                      }`}
                    >
                      {isFr ? "Complet, avec RSVP" : "Complete, with RSVP"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormat("save_the_date")}
                    className={`rounded-lg py-2.5 px-3 text-center transition-all cursor-pointer border-0 ${
                      format === "save_the_date"
                        ? "bg-[#5C2C35] text-white shadow-xs"
                        : "bg-transparent text-[#5F5854] hover:bg-white/70"
                    }`}
                  >
                    <span className="block text-[9px] font-bold uppercase tracking-[0.14em]">
                      SAVE THE DATE
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-display)" }}
                      className="block italic text-base leading-tight mt-0.5"
                    >
                      {isFr ? "75€" : "€75"}
                    </span>
                    <span
                      className={`block text-[10px] mt-0.5 ${
                        format === "save_the_date"
                          ? "text-white/80"
                          : "text-[#7A7571]"
                      }`}
                    >
                      {isFr ? "Date et lieu seuls" : "Just date and place"}
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={toggleFavorite}
                  aria-label={
                    isFr ? "Ajouter aux favoris" : "Save to favorites"
                  }
                  className="w-12 rounded-xl border border-[#DFD8CE] bg-white flex items-center justify-center hover:border-[#5C2C35] transition-colors cursor-pointer shrink-0"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isFavorite
                        ? "fill-[#5C2C35] text-[#5C2C35]"
                        : "text-[#4A3F3B]"
                    }`}
                  />
                </button>
              </div>

              {/* PERSONALIZATION PLAN CARDS */}
              {format === "invitation" ? (
                <div className="mt-7">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A7571]">
                      {isFr
                        ? "CHOISISSEZ LA PERSONNALISATION"
                        : "CHOOSE THE PERSONALISATION"}
                    </span>
                    <Link
                      href="/pricing"
                      className="text-xs text-[#5F5854] underline underline-offset-4 hover:text-[#5C2C35]"
                    >
                      {isFr ? "Comparer" : "Compare"}
                    </Link>
                  </div>

                  <div className="space-y-3">
                    {PERSONALIZATION_PLANS.map((plan) => {
                      const isSelected = selectedPlan === plan.id;
                      const pName = isFr ? plan.nameFr : plan.nameEn;
                      const pTagline = isFr ? plan.taglineFr : plan.taglineEn;
                      const pDesc = isFr ? plan.descFr : plan.descEn;
                      const pPrice = isFr ? `${plan.price}€` : `€${plan.price}`;

                      return (
                        <div
                          key={plan.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setSelectedPlan(plan.id)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelectedPlan(plan.id);
                            }
                          }}
                          className={`w-full text-left rounded-xl border transition-all cursor-pointer overflow-hidden ${
                            isSelected
                              ? "border-[#5C2C35] ring-1 ring-[#5C2C35]/20 bg-white shadow-xs"
                              : "border-[#DFD8CE] hover:border-[#B89B78] bg-white"
                          } ${
                            plan.recommended
                              ? "bg-gradient-to-b from-[#F5E7D6]/70 via-[#FAF3EA]/40 to-white"
                              : ""
                          }`}
                        >
                          {/* Top Row */}
                          <div className="p-4 flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                              {/* Radio indicator */}
                              <span
                                className={`mt-1 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                  isSelected
                                    ? "border-[#5C2C35]"
                                    : "border-[#C4BBB1]"
                                }`}
                              >
                                {isSelected && (
                                  <span className="w-2 h-2 rounded-full bg-[#5C2C35]" />
                                )}
                              </span>

                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span
                                    style={{ fontFamily: "var(--font-display)" }}
                                    className="text-lg italic text-[#221D1C] leading-none"
                                  >
                                    {pName}
                                  </span>
                                  {plan.recommended && (
                                    <span className="bg-[#B88B58] text-white text-[8px] font-bold uppercase tracking-[0.14em] px-2 py-0.5 rounded-[4px]">
                                      {isFr ? "RECOMMANDÉ" : "RECOMMENDED"}
                                    </span>
                                  )}
                                </div>
                                <span className="block text-xs text-[#7A7571] mt-1">
                                  {pTagline}
                                </span>
                              </div>
                            </div>

                            <span
                              style={{ fontFamily: "var(--font-display)" }}
                              className="text-lg text-[#221D1C] shrink-0"
                            >
                              {pPrice}
                            </span>
                          </div>

                          {/* Expanded Details for Selected Plan */}
                          {isSelected && (
                            <div className="px-4 pb-4 pt-3 border-t border-[#ECE6DE]/80">
                              <p className="text-xs text-[#5F5854] leading-relaxed mb-3.5">
                                {pDesc}
                              </p>
                              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                                {plan.specs.map((spec) => (
                                  <div key={spec.labelEn}>
                                    <span className="block text-[9px] font-bold uppercase tracking-[0.14em] text-[#7A7571]">
                                      {isFr ? spec.labelFr : spec.labelEn}
                                    </span>
                                    <span className="block text-xs text-[#221D1C] font-medium mt-0.5">
                                      {isFr ? spec.valFr : spec.valEn}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* SAVE THE DATE SELECTED */
                <div className="mt-7 rounded-xl border border-[#5C2C35] ring-1 ring-[#5C2C35]/20 bg-[#FAF8F5] p-5 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span
                      style={{ fontFamily: "var(--font-display)" }}
                      className="text-xl italic text-[#221D1C]"
                    >
                      Save the Date — Studio HD
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-display)" }}
                      className="text-xl text-[#5C2C35]"
                    >
                      {isFr ? "75€" : "€75"}
                    </span>
                  </div>
                  <p className="text-xs text-[#5F5854] leading-relaxed">
                    {isFr
                      ? "Personnalisez votre carte Save the Date en direct (prénoms, date, lieu, typographies et couleurs) et téléchargez votre PDF haute définition prêt à imprimer."
                      : "Customize your Save the Date card live with your names, wedding date, venue, fonts and palette — instant 5x7\" print-ready PDF download."}
                  </p>
                </div>
              )}

              {/* PRIMARY CTA BUTTON */}
              <button
                type="button"
                onClick={handleContinue}
                className="mt-6 w-full bg-[#5C2C35] hover:bg-[#4A2229] text-white py-4 rounded-full font-bold text-xs tracking-[0.16em] uppercase transition-all shadow-sm hover:shadow-md cursor-pointer border-0"
              >
                {format === "save_the_date"
                  ? isFr
                    ? "CRÉER MON SAVE THE DATE — 75€"
                    : "CREATE SAVE THE DATE — €75"
                  : isFr
                  ? `COMMENCER AVEC ${activePlanObj.nameFr.toUpperCase()} — ${activePlanObj.price}€`
                  : `START WITH ${activePlanObj.nameEn.toUpperCase()} — €${activePlanObj.price}`}
              </button>

              <p className="mt-3 text-center text-[11px] text-[#7A7571]">
                {isFr
                  ? "Garantie Satisfaction Totale · Paiement unique · Sans engagement avant validation"
                  : "You'll-Love-It Promise · One-time payment · Customize live before checkout"}
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* EXPANDED FULLSCREEN IPHONE MODAL */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setIsExpanded(false)}
            aria-label={isFr ? "Fermer l'aperçu" : "Close preview"}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white text-[#221D1C] flex items-center justify-center shadow-lg hover:bg-[#FAF8F5] cursor-pointer border-0"
          >
            <X className="w-5 h-5" />
          </button>

          <IPhoneDeviceFrame
            demoUrl={template.demoUrl}
            fallbackImage={template.phoneImage}
            title={`${template.name} Expanded Mobile Preview`}
            expanded
          />
        </div>
      )}

      <Footer />
    </div>
  );
}

export default TemplateShowcase;
