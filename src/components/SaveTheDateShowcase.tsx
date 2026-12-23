"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Check, Heart } from "lucide-react";
import { SAVE_THE_DATES, SaveTheDateEdition, SaveTheDateTemplate } from "@/data/templates";
import { useLanguage } from "@/lib/LanguageContext";
import { RealisticIPhone } from "@/components/RealisticIPhone";
import { SaveTheDateScreenArt } from "@/components/TemplateCardArt";

const STD_PILLS_EN = [
  "NAMES, DATE AND PLACE",
  "READY IN 3–5 DAYS",
  "ENVELOPE WITH INITIALS, INCLUDED",
  "ANY LANGUAGE IN THE WORLD",
];

const STD_PILLS_FR = [
  "PRÉNOMS, DATE ET LIEU",
  "PRÊT EN 3 À 5 JOURS",
  "ENVELOPPE AVEC INITIALES INCLUSE",
  "TOUTES LES LANGUES DU MONDE",
];

interface SaveTheDateShowcaseProps {
  defaultExpanded?: boolean;
}

export function SaveTheDateShowcase({ defaultExpanded = false }: SaveTheDateShowcaseProps) {
  const router = useRouter();
  const { language } = useLanguage();
  const isFr = language === "fr";

  const [edition, setEdition] = useState<SaveTheDateEdition>("3d");
  const [showAll, setShowAll] = useState(defaultExpanded);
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

    const handleModeEvent = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail === "3d" || custom.detail === "limited") {
        setEdition(custom.detail);
      }
    };
    window.addEventListener("set-std-mode", handleModeEvent);
    return () => window.removeEventListener("set-std-mode", handleModeEvent);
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

  const filteredItems = useMemo(() => {
    if (showAll) {
      return SAVE_THE_DATES;
    }
    return SAVE_THE_DATES.filter((item) => item.editionType === edition).slice(0, 4);
  }, [edition, showAll]);

  const pills = isFr ? STD_PILLS_FR : STD_PILLS_EN;

  return (
    <section
      id="save-the-dates"
      className="bg-white py-12 sm:py-18 lg:py-20 px-4 sm:px-8 lg:px-14 border-t border-[#EFE9E1] text-[#221D1C]"
    >
      <div className="max-w-[1280px] mx-auto w-full">
        {/* TOP HEADER ROW */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 sm:gap-5">
          <div>
            <div className="flex items-center gap-2.5 sm:gap-3">
              <h2 className="font-serif italic font-normal text-3xl sm:text-4xl lg:text-[2.95rem] text-[#221D1C] tracking-tight leading-none">
                Save the Dates
              </h2>
              <span className="inline-flex items-center justify-center rounded-full border border-[#DFD8CE] px-2.5 py-0.5 text-[11px] font-medium text-[#6F6662]">
                {SAVE_THE_DATES.length}
              </span>
            </div>

            {/* Sage-Green Pricing Pill */}
            <div className="mt-3 inline-flex items-center gap-1.5 bg-[#EDF2EC] border border-[#DCE6DA] text-[#49634C] rounded-full px-3 py-1 text-[11px] sm:text-[11.5px] font-medium">
              <Check className="w-3 h-3 shrink-0" strokeWidth={2.5} />
              <span>
                {isFr
                  ? "Offert avec Premium · 75€ par modèle seul"
                  : "Complimentary with Premium · €75 per design on its own"}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="self-start rounded-full border border-[#5C1E2B]/35 hover:border-[#5C1E2B] bg-white px-5 sm:px-6 py-2.5 sm:py-3 text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#4E1B26] transition-colors cursor-pointer"
          >
            {showAll
              ? isFr
                ? "VOIR MOINS"
                : "SHOW FEATURED"
              : isFr
              ? "VOIR TOUS LES SAVE THE DATES"
              : "VIEW ALL SAVE THE DATES"}
          </button>
        </div>

        {/* EDITION SWITCHER (Classic Option Removed — 3D Pop-Up & Limited Edition Only) */}
        <div className="mt-5 sm:mt-6 inline-flex flex-wrap items-center gap-1 bg-[#FAF6F1] border border-[#E7E0D6] rounded-[12px] p-1">
          <button
            type="button"
            onClick={() => {
              setEdition("3d");
              setShowAll(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-[8px] text-[11.5px] sm:text-[12px] font-medium transition-all border-0 cursor-pointer ${
              edition === "3d" && !showAll
                ? "bg-[#5C1E2B] text-white shadow-sm"
                : "bg-transparent text-[#5E5450] hover:text-[#221D1C]"
            }`}
          >
            <span>3D Pop-Up</span>
            <span
              className={`text-[8.5px] font-bold uppercase tracking-[0.12em] px-1.5 py-0.5 rounded-full ${
                edition === "3d" && !showAll
                  ? "bg-white/20 text-white"
                  : "bg-[#F3E5E7] text-[#7A2D3C]"
              }`}
            >
              NEW
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setEdition("limited");
              setShowAll(false);
            }}
            className={`px-3.5 sm:px-4 py-1.5 rounded-[8px] text-[11.5px] sm:text-[12px] font-medium transition-all border-0 cursor-pointer ${
              edition === "limited" && !showAll
                ? "bg-[#5C1E2B] text-white shadow-sm"
                : "bg-transparent text-[#5E5450] hover:text-[#221D1C]"
            }`}
          >
            {isFr ? "Édition Limitée" : "Limited Edition"}
          </button>
        </div>

        {/* DESCRIPTION + 4 FEATURE PILLS */}
        <div className="mt-4 sm:mt-5 max-w-[580px]">
          <p className="text-[13.5px] sm:text-[14px] text-[#6E6460] leading-[1.6]">
            {isFr
              ? "La première annonce, simple et élégante : vos prénoms, la date et le lieu, avec musique et enveloppe, en un seul lien à partager par WhatsApp, e-mail ou SMS."
              : "The first announcement, simple and beautiful: your names, the date and the place, with music and envelope, in one link to share by WhatsApp, email or SMS."}
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-1.5 sm:gap-2">
            {pills.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-1.5 bg-[#FAF6F1] border border-[#EAE2D8] rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 text-[9px] sm:text-[9.5px] font-semibold tracking-[0.11em] uppercase text-[#5C524E]"
              >
                <Check className="w-2.5 h-2.5 text-[#7A6A64] shrink-0" strokeWidth={2.5} />
                <span>{pill}</span>
              </span>
            ))}
          </div>
        </div>

        {/* RESPONSIVE SAVE THE DATE GRID */}
        <div className="mt-7 sm:mt-8 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {/* Card 1: Bespoke Star Card */}
          <button
            type="button"
            onClick={() => router.push("/design/custom?plan=excellence&type=save-the-date")}
            className="group relative bg-[#FAF6F0] hover:bg-[#F5EFE6] border border-[#ECE4D8] hover:border-[#5C1E2B]/35 rounded-[18px] min-h-[260px] sm:min-h-[320px] flex flex-col items-center justify-center p-6 text-center transition-all duration-300 cursor-pointer"
          >
            <svg
              viewBox="0 0 48 48"
              className="w-9 h-9 sm:w-10 sm:h-10 text-[#B48A5E] transition-transform duration-300 group-hover:scale-110"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M24 4c1.2 11.2 8.8 18.8 20 20-11.2 1.2-18.8 8.8-20 20-1.2-11.2-8.8-18.8-20-20 11.2-1.2 18.8-8.8 20-20z" />
            </svg>
            <span className="mt-4 sm:mt-5 font-serif italic text-[16px] sm:text-[17px] text-[#352C29] opacity-85 group-hover:opacity-100 transition-opacity">
              {isFr ? "Création sur-mesure" : "Bespoke Save the Date"}
            </span>
            <span className="mt-1 text-[9.5px] sm:text-[10px] tracking-[0.14em] uppercase text-[#8A7D74]">
              {isFr ? "CONÇU POUR VOUS" : "DESIGNED FROM SCRATCH"}
            </span>
          </button>

          {/* Cards 2+: Save the Date Designs in Realistic iPhone Frames */}
          {filteredItems.map((item) => (
            <SaveTheDateCard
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
    </section>
  );
}

function SaveTheDateCard({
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
  return (
    <div className="flex flex-col group">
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
        className="relative bg-[#FBF9F5] border border-[#EAE2D6] hover:border-[#5C1E2B]/35 rounded-[18px] p-3 pt-4 pb-4 flex flex-col items-center justify-center min-h-[290px] sm:min-h-[320px] hover:shadow-[0_14px_30px_-10px_rgba(38,29,24,0.16)] transition-all duration-300 cursor-pointer select-none"
      >
        {item.badge && (
          <span className="absolute top-3 left-3 z-30 bg-[#5C1E2B] text-white text-[8px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full shadow-sm">
            {item.badge}
          </span>
        )}

        <button
          type="button"
          onClick={onToggleFavorite}
          aria-label={isFr ? "Ajouter aux favoris" : "Save to favorites"}
          className="absolute top-2.5 right-2.5 z-30 w-7 h-7 rounded-full bg-white border border-[#EAE2D6] shadow-sm flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
        >
          <Heart
            className={`w-3.5 h-3.5 ${
              isFavorite ? "fill-[#5C1E2B] text-[#5C1E2B]" : "text-[#4A3F3B]"
            }`}
            strokeWidth={1.75}
          />
        </button>

        {/* Realistic iPhone Mockup Inside Card */}
        <div className="w-[62%] xs:w-[70%] sm:w-[72%] max-w-[164px] aspect-[9/19.2] mt-5 transition-transform duration-300 group-hover:-translate-y-1">
          <RealisticIPhone
            size="compact"
            dynamicIslandSize="sm"
            shadowStyle="centered"
            showHomeIndicator={false}
            className="w-full h-full"
          >
            <SaveTheDateScreenArt item={item} />
          </RealisticIPhone>
        </div>
      </div>

      {/* Caption below card */}
      <button
        type="button"
        onClick={onSelect}
        className="mt-2.5 text-left bg-transparent border-0 p-0 cursor-pointer px-0.5"
      >
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-serif italic text-[16px] sm:text-[17px] text-[#221D1C] group-hover:text-[#5C1E2B] transition-colors leading-snug">
            {item.name}
          </h3>
          <span className="text-[11px] font-medium text-[#7A716D] shrink-0">
            €{item.price}
          </span>
        </div>
        <p className="text-[11.5px] text-[#7A716D] line-clamp-1 mt-0.5">
          {isFr ? item.description : item.descriptionEn || item.description}
        </p>
      </button>
    </div>
  );
}

export default SaveTheDateShowcase;
