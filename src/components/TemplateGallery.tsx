"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Heart, Search } from "lucide-react";
import {
  TEMPLATES,
  SAVE_THE_DATES,
  TemplateSummary,
  SaveTheDateTemplate,
} from "@/data/templates";
import { useLanguage } from "@/lib/LanguageContext";

type FilterCategory =
  | "ALL"
  | "CLASSIC"
  | "FLORAL"
  | "MINIMAL"
  | "CULTURAL"
  | "DESTINATION"
  | "SAVE THE DATES";

const FILTER_TABS: Array<{ id: FilterCategory; en: string; fr: string }> = [
  { id: "ALL", en: "ALL", fr: "TOUS" },
  { id: "CLASSIC", en: "CLASSIC", fr: "CLASSIQUE" },
  { id: "FLORAL", en: "FLORAL", fr: "FLORAL" },
  { id: "MINIMAL", en: "MINIMAL", fr: "ÉPURÉ" },
  { id: "CULTURAL", en: "CULTURAL", fr: "CULTUREL" },
  { id: "DESTINATION", en: "DESTINATION", fr: "DESTINATION" },
  { id: "SAVE THE DATES", en: "SAVE THE DATES", fr: "SAVE THE DATES" },
];

interface TemplateGalleryProps {
  onSelectTemplate?: (demoUrl: string) => void;
}

export function TemplateGallery({ onSelectTemplate }: TemplateGalleryProps = {}) {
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
    if (activeFilter === "SAVE THE DATES") return [];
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

  const filteredSaveTheDates = useMemo(() => {
    if (activeFilter !== "ALL" && activeFilter !== "SAVE THE DATES") {
      return SAVE_THE_DATES.filter((item) => {
        if (showFavoritesOnly && !favorites.includes(item.id)) return false;
        if (item.category !== activeFilter) return false;
        if (normalizedQuery) {
          const haystack = [
            item.name,
            item.tag,
            item.category,
            item.description,
            item.descriptionEn,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();
          return haystack.includes(normalizedQuery);
        }
        return true;
      });
    }
    return SAVE_THE_DATES.filter((item) => {
      if (showFavoritesOnly && !favorites.includes(item.id)) return false;
      if (normalizedQuery) {
        const haystack = [
          item.name,
          item.tag,
          item.category,
          item.description,
          item.descriptionEn,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(normalizedQuery);
      }
      return true;
    });
  }, [activeFilter, normalizedQuery, showFavoritesOnly, favorites]);

  const totalResults = filteredTemplates.length + filteredSaveTheDates.length;

  return (
    <section
      id="templates"
      className="bg-white py-10 sm:py-14 px-5 sm:px-8 md:px-12 text-[#221D1C]"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* TOP HEADER */}
        <div className="mb-8">
          <h1
            style={{ fontFamily: "var(--font-display)" }}
            className="text-4xl sm:text-5xl md:text-[3.35rem] italic font-normal text-[#221D1C] tracking-tight leading-[1.08]"
          >
            {isFr ? "Faire-part de mariage numériques" : "Digital wedding invitations"}
          </h1>
          <p className="mt-3 text-sm text-[#7A7571] max-w-xl leading-relaxed">
            {isFr
              ? "Chaque modèle dispose d'une véritable démo interactive. Choisissez votre coup de cœur et notre atelier le compose autour de votre histoire."
              : "Every design has a real live demo. Choose the one you love and a real designer composes it around your story, at the level of your plan."}
          </p>
          <p className="mt-2.5 text-xs font-medium text-[#5C2C35]">
            {isFr ? "Chaque modèle à partir de 175€" : "Every design from €175"}
          </p>
        </div>

        {/* FILTER TABS + FAVORITES PILL */}
        <div className="border-y border-[#ECE7E0] py-4 mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-[6px] text-[10px] font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#5C2C35] text-white border-[#5C2C35]"
                      : "bg-white text-[#5C2C35] border-[#DFD8CE] hover:border-[#5C2C35]/50"
                  }`}
                >
                  {isFr ? tab.fr : tab.en}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowFavoritesOnly((v) => !v)}
            className={`px-3.5 py-2 rounded-[8px] border text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
              showFavoritesOnly
                ? "bg-[#5C2C35] text-white border-[#5C2C35]"
                : "bg-white text-[#221D1C] border-[#DFD8CE] hover:border-[#5C2C35]"
            }`}
            aria-label={isFr ? "Filtrer par favoris" : "Filter by favorites"}
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                showFavoritesOnly ? "fill-white text-white" : "text-[#5C2C35]"
              }`}
            />
            <span>{favorites.length}</span>
          </button>
        </div>

        {/* SEARCH BAR & COUNT */}
        <div className="mb-10">
          <label
            htmlFor="template-search-input"
            className="block text-xs text-[#7A7571] mb-2"
          >
            {isFr
              ? "Rechercher un modèle par nom ou style"
              : "Search designs by name or style"}
          </label>
          <div className="w-full max-w-[320px] border border-[#DFD8CE] rounded-[10px] px-3.5 py-2.5 flex items-center gap-2.5 bg-white focus-within:border-[#5C2C35] transition-colors">
            <Search className="w-4 h-4 text-[#7A7571] shrink-0" />
            <input
              id="template-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isFr
                  ? "ex. floral, château, moderne"
                  : "e.g. Mediterranean, floral, editorial"
              }
              className="w-full bg-transparent text-xs text-[#221D1C] placeholder:text-[#9E968E] focus:outline-none border-0"
            />
          </div>
          <p className="text-xs text-[#7A7571] mt-2">
            {totalResults} {isFr ? "résultats" : "results"}
          </p>
        </div>

        {/* SECTION 1: DIGITAL INVITATION DESIGNS */}
        {filteredTemplates.length > 0 && (
          <div className="mb-16">
            <div className="mb-7">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A7571] block">
                {isFr ? "FAIRE-PART" : "INVITATIONS"}
              </span>
              <h2
                style={{ fontFamily: "var(--font-display)" }}
                className="text-3xl sm:text-4xl italic font-normal text-[#221D1C] mt-1"
              >
                {filteredTemplates.length}{" "}
                {isFr ? "modèles d'invitation" : "invitation designs"}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
              {filteredTemplates.map((tpl) => (
                <InvitationGridCard
                  key={tpl.id}
                  tpl={tpl}
                  isFr={isFr}
                  isFavorite={favorites.includes(tpl.id)}
                  onToggleFavorite={(e) => toggleFavorite(tpl.id, e)}
                  onSelect={() => {
                    if (onSelectTemplate && tpl.demoUrl) {
                      onSelectTemplate(tpl.demoUrl);
                    } else {
                      router.push(`/templates/${tpl.id}`);
                    }
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* SECTION 2: SAVE THE DATES */}
        {filteredSaveTheDates.length > 0 && (
          <div className="pt-12 border-t border-[#ECE7E0]">
            <div className="mb-7">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A7571] block">
                SAVE THE DATES
              </span>
              <h2
                style={{ fontFamily: "var(--font-display)" }}
                className="text-3xl sm:text-4xl italic font-normal text-[#221D1C] mt-1"
              >
                {filteredSaveTheDates.length}{" "}
                {isFr ? "modèles Save the Date" : "Save the Date designs"}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
              {filteredSaveTheDates.map((item) => (
                <SaveTheDateGridCard
                  key={item.id}
                  item={item}
                  isFr={isFr}
                  isFavorite={favorites.includes(item.id)}
                  onToggleFavorite={(e) => toggleFavorite(item.id, e)}
                  onSelect={() => router.push(`/templates/${item.id}`)}
                />
              ))}
            </div>
          </div>
        )}

        {/* EMPTY STATE */}
        {totalResults === 0 && (
          <div className="py-16 text-center border border-[#ECE7E0] rounded-2xl bg-[#FAF8F5]">
            <p
              style={{ fontFamily: "var(--font-display)" }}
              className="text-2xl italic text-[#221D1C] mb-2"
            >
              {isFr ? "Aucun modèle trouvé" : "No designs match your search"}
            </p>
            <p className="text-xs text-[#7A7571] mb-5">
              {isFr
                ? "Essayez un autre mot-clé ou réinitialisez les filtres."
                : "Try another keyword or clear your active filters."}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("ALL");
                setSearchQuery("");
                setShowFavoritesOnly(false);
              }}
              className="bg-[#5C2C35] text-white px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest border-0 cursor-pointer"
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
  const [phoneSrc, setPhoneSrc] = useState(tpl.phoneImage);
  const [envelopeSrc, setEnvelopeSrc] = useState(tpl.envelopeImage);

  const categoryText = isFr
    ? tpl.categoryLabelFr || tpl.tag || "CLASSIQUE"
    : tpl.categoryLabelEn || tpl.category || "CLASSIC";
  const descText = isFr
    ? tpl.description
    : tpl.descriptionEn || tpl.description;

  return (
    <div className="flex flex-col w-full group">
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
        className="aspect-[1.05/1] bg-[#E5DFD6] w-full rounded-[16px] relative overflow-hidden flex items-center justify-center p-4 sm:p-5 hover:shadow-md transition-all duration-300 cursor-pointer select-none"
      >
        {/* Top-left NEW badge */}
        {tpl.isNew && (
          <span className="absolute top-3.5 left-3.5 z-20 text-[9px] uppercase tracking-[0.14em] font-bold bg-[#5C2C35] text-white px-2.5 py-1 rounded-full shadow-xs">
            NEW
          </span>
        )}

        {/* Top-right Favorite Heart */}
        <button
          type="button"
          onClick={onToggleFavorite}
          aria-label={isFr ? "Ajouter aux favoris" : "Save to favorites"}
          className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full flex items-center justify-center text-[#5C2C35] hover:bg-white/60 transition-colors bg-transparent border-0 cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${
              isFavorite ? "fill-[#5C2C35] text-[#5C2C35]" : "text-[#4A3F3B]"
            }`}
          />
        </button>

        {/* SIDE-BY-SIDE MOCKUPS: PHONE (LEFT) & INVITATION CARD (RIGHT) */}
        <div className="w-full h-full flex items-end justify-center gap-3 pt-4 pb-1">
          {/* Phone Mockup (Left) */}
          <div className="relative w-[41%] h-[82%] rounded-[1.25rem] bg-[#161413] p-[3px] shadow-[0_14px_28px_-8px_rgba(0,0,0,0.3)] flex-shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5">
            <div className="relative w-full h-full bg-white rounded-[1.08rem] overflow-hidden">
              <div className="absolute top-[5px] left-1/2 -translate-x-1/2 w-[34%] h-[8px] bg-black rounded-full z-20" />
              <img
                src={phoneSrc}
                alt={`${tpl.name} mobile screen`}
                onError={() => setPhoneSrc(tpl.cardImage || "/image/wedding-hero.png")}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Flat Invitation Card (Right) */}
          <div className="relative w-[44%] h-[88%] rounded-[0.85rem] bg-white shadow-[0_12px_24px_-8px_rgba(0,0,0,0.2)] overflow-hidden flex-shrink-0 border border-black/5 transition-transform duration-300 group-hover:-translate-y-0.5">
            <img
              src={envelopeSrc}
              alt={`${tpl.name} invitation card`}
              onError={() =>
                setEnvelopeSrc(tpl.cardImage || "/image/luxury_envelope_bg.png")
              }
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* CAPTION BELOW CARD (Matches Screenshots 1 & 2) */}
      <button
        type="button"
        onClick={onSelect}
        className="mt-3 text-left bg-transparent border-0 p-0 cursor-pointer"
      >
        <h3
          style={{ fontFamily: "var(--font-display)" }}
          className="text-[17px] italic font-normal text-[#221D1C] group-hover:text-[#5C2C35] transition-colors leading-snug"
        >
          {tpl.name}
        </h3>
        <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-[#7A7571] mt-0.5">
          {categoryText}
        </span>
        <p className="text-xs text-[#7A7571] leading-relaxed mt-1 line-clamp-2">
          {descText}
        </p>
      </button>
    </div>
  );
}

function SaveTheDateGridCard({
  item,
  isFr,
  isFavorite,
  onToggleFavorite,
  onSelect,
}: {
  item: SaveTheDateTemplate;
  isFr: boolean;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent) => void;
  onSelect: () => void;
}) {
  const [imgSrc, setImgSrc] = useState(item.phoneImage);
  const descText = isFr
    ? item.description
    : item.descriptionEn || item.description;

  return (
    <div className="flex flex-col w-full group">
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
        className="aspect-[1.05/1] bg-[#E5DFD6] w-full rounded-[16px] relative overflow-hidden flex items-center justify-center p-5 hover:shadow-md transition-all duration-300 cursor-pointer select-none"
      >
        <button
          type="button"
          onClick={onToggleFavorite}
          aria-label={isFr ? "Ajouter aux favoris" : "Save to favorites"}
          className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full flex items-center justify-center text-[#5C2C35] hover:bg-white/60 transition-colors bg-transparent border-0 cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${
              isFavorite ? "fill-[#5C2C35] text-[#5C2C35]" : "text-[#4A3F3B]"
            }`}
          />
        </button>

        <div className="relative w-[52%] h-[90%] rounded-[0.95rem] bg-white shadow-[0_14px_28px_-8px_rgba(0,0,0,0.22)] overflow-hidden border border-black/5 transition-transform duration-300 group-hover:-translate-y-0.5">
          <img
            src={imgSrc}
            alt={item.name}
            onError={() => setImgSrc("/image/wedding-hero.png")}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onSelect}
        className="mt-3 text-left bg-transparent border-0 p-0 cursor-pointer"
      >
        <h3
          style={{ fontFamily: "var(--font-display)" }}
          className="text-[17px] italic font-normal text-[#221D1C] group-hover:text-[#5C2C35] transition-colors leading-snug"
        >
          {item.name}
        </h3>
        <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-[#7A7571] mt-0.5">
          SAVE THE DATE &middot; €{item.price}
        </span>
        <p className="text-xs text-[#7A7571] leading-relaxed mt-1 line-clamp-2">
          {descText}
        </p>
      </button>
    </div>
  );
}

export default TemplateGallery;
