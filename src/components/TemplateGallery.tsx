"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Check, Heart, Search } from "lucide-react";
import { TEMPLATES, TemplateSummary } from "@/data/templates";
import { useLanguage } from "@/lib/LanguageContext";
import { RealisticIPhone } from "@/components/RealisticIPhone";
import { TemplatePhoneArt, TemplateOpenCardArt } from "@/components/TemplateCardArt";

type FilterCategory =
  | "ALL"
  | "CLASSIC"
  | "FLORAL"
  | "MINIMAL"
  | "CULTURAL"
  | "DESTINATION";

const FILTER_TABS: Array<{ id: FilterCategory; en: string; fr: string }> = [
  { id: "ALL", en: "ALL", fr: "TOUS" },
  { id: "CLASSIC", en: "CLASSIC", fr: "CLASSIQUE" },
  { id: "FLORAL", en: "FLORAL", fr: "FLORAL" },
  { id: "MINIMAL", en: "MINIMAL", fr: "ÉPURÉ" },
  { id: "CULTURAL", en: "CULTURAL", fr: "CULTUREL" },
  { id: "DESTINATION", en: "DESTINATION", fr: "DESTINATION" },
];

const FEATURE_PILLS_EN = [
  "PERSONALISED RSVP",
  "READY IN 7 DAYS",
  "PERSONALISED ENVELOPE, INCLUDED FREE",
  "ANY LANGUAGE IN THE WORLD",
];

const FEATURE_PILLS_FR = [
  "RSVP PERSONNALISÉ",
  "PRÊT EN 7 JOURS",
  "ENVELOPPE PERSONNALISÉE OFFERTE",
  "TOUTES LES LANGUES DU MONDE",
];

interface TemplateGalleryProps {
  onSelectTemplate?: (demoUrl: string) => void;
  showPageHeading?: boolean;
}

export function TemplateGallery({
  onSelectTemplate,
  showPageHeading = false,
}: TemplateGalleryProps) {
  const router = useRouter();
  const { language } = useLanguage();
  const isFr = language === "fr";

  const [activeFilter, setActiveFilter] = useState<FilterCategory>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("luxury_template_favorites");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setFavorites(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem("luxury_template_favorites", JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTemplates = useMemo(() => {
    return TEMPLATES.filter((tpl) => {
      if (showFavoritesOnly && !favorites.includes(tpl.id)) return false;
      if (activeFilter !== "ALL") {
        const cat = tpl.category || "";
        const catLabels = `${tpl.categoryLabelEn || ""} ${tpl.categoryLabelFr || ""}`.toUpperCase();
        if (cat !== activeFilter && !catLabels.includes(activeFilter)) {
          return false;
        }
      }
      if (normalizedQuery) {
        const haystack = [
          tpl.name,
          tpl.tag,
          tpl.category,
          tpl.categoryLabelEn,
          tpl.categoryLabelFr,
          tpl.description,
          tpl.descriptionEn,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(normalizedQuery);
      }
      return true;
    });
  }, [activeFilter, normalizedQuery, showFavoritesOnly, favorites]);

  const featurePills = isFr ? FEATURE_PILLS_FR : FEATURE_PILLS_EN;

  return (
    <section
      id="templates"
      className="bg-white py-12 sm:py-18 lg:py-20 px-4 sm:px-8 lg:px-14 text-[#221D1C]"
    >
      <div className="max-w-[1280px] mx-auto w-full">
        {showPageHeading && (
          <div className="mb-4 sm:mb-5">
            <h1 className="font-serif italic font-normal text-3xl sm:text-4xl lg:text-5xl text-[#221D1C] tracking-tight leading-[1.08]">
              {isFr ? "Faire-part de mariage numériques" : "Digital wedding invitations"}
            </h1>
          </div>
        )}

        {/* TOP EDITORIAL DESCRIPTION & 4 PILLS */}
        <div className="max-w-[560px]">
          <p className="text-[13.5px] sm:text-[15px] text-[#6E6460] leading-[1.6]">
            {isFr
              ? "Votre faire-part de mariage complet en un seul lien : l'enveloppe qui s'ouvre, chaque détail du jour J et le RSVP. Partagez-le par WhatsApp, e-mail ou SMS."
              : "Your complete wedding invitation in one link: the envelope that opens, every detail of the day and the RSVP. Share it by WhatsApp, email, SMS or anywhere you like."}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {featurePills.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-1.5 bg-[#FAF6F1] border border-[#EAE2D8] rounded-full px-3 py-1.5 text-[9.5px] font-semibold tracking-[0.12em] uppercase text-[#5C524E]"
              >
                <Check className="w-2.5 h-2.5 text-[#7A6A64]" strokeWidth={2.5} />
                <span>{pill}</span>
              </span>
            ))}
          </div>

          <p className="mt-6 text-[13px] font-medium text-[#3C2B2D]">
            {isFr ? "Chaque modèle à partir de 175€" : "Every design from €175"}
          </p>
        </div>

        {/* FILTER STRIP (Matches Reference Image 2) */}
        <div className="mt-4 mb-9 bg-[#FAF6F1] rounded-[12px] px-3 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-[7px] text-[10px] font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer border ${
                    isActive
                      ? "bg-[#5C1E2B] text-white border-[#5C1E2B] shadow-sm"
                      : "bg-white text-[#524648] border-[#E4DDD4] hover:border-[#5C1E2B]/45"
                  }`}
                >
                  {isFr ? tab.fr : tab.en}
                </button>
              );
            })}
          </div>

          {/* Compact Search + Favorites Toggle (Full Responsive on Mobile) */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
            <div className="flex flex-1 sm:flex-initial items-center gap-2 bg-white border border-[#E4DDD4] rounded-[8px] px-2.5 py-1.5 focus-within:border-[#5C1E2B]/60">
              <Search className="w-3.5 h-3.5 text-[#8A7F7B] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isFr ? "Rechercher..." : "Search..."}
                className="w-full sm:w-28 lg:w-36 bg-transparent text-[11px] text-[#221D1C] placeholder:text-[#9C928E] focus:outline-none border-0"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowFavoritesOnly((v) => !v)}
              aria-label={isFr ? "Favoris" : "Filter favorites"}
              className={`px-3 py-1.5 rounded-[8px] border text-[11px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                showFavoritesOnly
                  ? "bg-[#5C1E2B] text-white border-[#5C1E2B]"
                  : "bg-white text-[#4A3F3B] border-[#E4DDD4] hover:border-[#5C1E2B]/50"
              }`}
            >
              <Heart
                className={`w-3.5 h-3.5 ${
                  showFavoritesOnly ? "fill-white text-white" : "text-[#5C1E2B]"
                }`}
              />
              <span>{favorites.length}</span>
            </button>
          </div>
        </div>

        {/* 4-COLUMN INVITATION GRID (Matches Reference Images 2 & 6) */}
        {filteredTemplates.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-11">
            {filteredTemplates.map((tpl) => (
              <InvitationGridCard
                key={tpl.id}
                tpl={tpl}
                isFr={isFr}
                isFavorite={favorites.includes(tpl.id)}
                onToggleFavorite={(e) => toggleFavorite(tpl.id, e)}
                onSelect={() => {
                  router.push(`/templates/${tpl.id}`);
                  if (onSelectTemplate && tpl.demoUrl) {
                    // Keep optional callback compatibility without overriding navigation
                  }
                }}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center border border-[#ECE7E0] rounded-2xl bg-[#FAF8F5]">
            <p className="font-serif italic text-2xl text-[#221D1C] mb-2">
              {isFr ? "Aucun modèle trouvé" : "No designs match your filters"}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("ALL");
                setSearchQuery("");
                setShowFavoritesOnly(false);
              }}
              className="mt-3 bg-[#5C1E2B] text-white px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] border-0 cursor-pointer"
            >
              {isFr ? "Réinitialiser" : "Reset filters"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function InvitationGridCard({
  tpl,
  isFr,
  isFavorite,
  onToggleFavorite,
  onSelect,
}: {
  tpl: TemplateSummary;
  isFr: boolean;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent) => void;
  onSelect: () => void;
}) {
  const categoryText = isFr
    ? tpl.categoryLabelFr || tpl.tag || "CLASSIQUE"
    : tpl.categoryLabelEn || tpl.category || "CLASSIC";
  const descText = isFr
    ? tpl.description
    : tpl.descriptionEn || tpl.description;

  return (
    <div className="flex flex-col w-full group">
      {/* Studio Backdrop Box (#E6E1D7) */}
      <div
        role="button"
        tabIndex={0}
        onClick={onSelect}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect();
          }
        }}
        className="aspect-[1.06/1] bg-[#E6E1D7] w-full rounded-[16px] relative overflow-hidden flex items-center justify-center p-3.5 sm:p-5 hover:shadow-[0_14px_30px_-10px_rgba(38,29,24,0.18)] transition-all duration-300 cursor-pointer select-none"
      >
        {/* Top-left NEW badge if applicable */}
        {tpl.isNew && (
          <span className="absolute top-3.5 left-3.5 z-20 text-[8.5px] uppercase tracking-[0.14em] font-bold bg-[#5C1E2B] text-white px-2.5 py-1 rounded-full shadow-sm">
            NEW
          </span>
        )}

        {/* Top-right Circular White Heart Button (Matches Reference 2) */}
        <button
          type="button"
          onClick={onToggleFavorite}
          aria-label={isFr ? "Ajouter aux favoris" : "Save to favorites"}
          className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-white shadow-sm flex items-center justify-center transition-transform hover:scale-105 border-0 cursor-pointer"
        >
          <Heart
            className={`w-3.5 h-3.5 ${
              isFavorite ? "fill-[#5C1E2B] text-[#5C1E2B]" : "text-[#4A3F3B]"
            }`}
            strokeWidth={1.75}
          />
        </button>

        {/* SIDE-BY-SIDE: REALISTIC iPHONE (LEFT) + OPEN INVITATION CARD (RIGHT) */}
        <div className="w-full h-full flex items-center justify-center gap-2.5 sm:gap-3.5 pt-2">
          {/* Left: Photorealistic iPhone Mockup */}
          <div className="w-[41%] aspect-[9/19.2] flex-shrink-0 transition-transform duration-300 group-hover:-translate-y-1">
            <RealisticIPhone
              size="compact"
              dynamicIslandSize="sm"
              shadowStyle="studio-left"
              showHomeIndicator={false}
              className="w-full h-full"
            >
              <TemplatePhoneArt tpl={tpl} />
            </RealisticIPhone>
          </div>

          {/* Right: Open Physical-Style Vertical Invitation Card */}
          <div className="relative w-[42%] aspect-[9/19.2] rounded-[9px] bg-[#FAF7F0] shadow-[-10px_14px_22px_-6px_rgba(38,31,24,0.24)] overflow-hidden flex-shrink-0 border border-black/[0.06] transition-transform duration-300 group-hover:-translate-y-1">
            <TemplateOpenCardArt tpl={tpl} />
          </div>
        </div>
      </div>

      {/* CAPTION BELOW STUDIO BOX */}
      <button
        type="button"
        onClick={onSelect}
        className="mt-3 text-left bg-transparent border-0 p-0 cursor-pointer"
      >
        <h3 className="font-serif italic font-normal text-[17px] sm:text-[19px] text-[#221D1C] group-hover:text-[#5C1E2B] transition-colors leading-snug">
          {tpl.name}
        </h3>
        <span className="block text-[9px] sm:text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#7B726E] mt-0.5">
          {categoryText}
        </span>
        <p className="text-[12px] sm:text-[12.5px] text-[#7A716D] leading-snug mt-1 line-clamp-2">
          {descText}
        </p>
      </button>
    </div>
  );
}

export default TemplateGallery;
