"use client";

import React, { useState } from "react";
import { Globe, Sparkles, ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function LanguageAnnouncement() {
  const { language, setLanguage } = useLanguage();
  const isFr = language === "fr";
  const [showRtlPanel, setShowRtlPanel] = useState(false);

  return (
    <section
      aria-label="Multilingual Wedding Invitations"
      className="relative z-30 bg-[#FAF6F1] border-b border-[#E5DDD3] pt-[60px] sm:pt-[66px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-14 py-3 sm:py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Left: Elegant Announcement Copy */}
        <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0">
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#5C1E2B]/10 text-[#5C1E2B] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
            <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] sm:text-[13.5px] text-[#221D1C] leading-snug">
              <strong className="font-serif italic text-[14px] sm:text-[15px] text-[#5C1E2B] font-medium mr-2">
                {isFr ? "Votre Mariage, Votre Langue." : "Your Wedding, Your Language."}
              </strong>
              <span className="text-[#5F5551] text-[11.5px] sm:text-[12.5px]">
                {isFr
                  ? "Créez et explorez de magnifiques faire-part multilingues. Changez de langue et célébrez vos moments précieux dans la langue que vous aimez."
                  : "Create and explore beautiful wedding invitations with multilingual support. Switch languages and celebrate your special moments in the language you love."}
              </span>
            </p>
          </div>
        </div>

        {/* Right: Compact Language & RTL Switcher Pills */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setLanguage("en")}
            className={`px-3 py-1 rounded-full text-[10.5px] font-semibold tracking-wider uppercase transition-all cursor-pointer border ${
              language === "en"
                ? "bg-[#5C1E2B] text-white border-[#5C1E2B]"
                : "bg-white text-[#4E4244] border-[#DFD6CC] hover:border-[#5C1E2B]/50"
            }`}
          >
            English
          </button>

          <button
            type="button"
            onClick={() => setLanguage("fr")}
            className={`px-3 py-1 rounded-full text-[10.5px] font-semibold tracking-wider uppercase transition-all cursor-pointer border ${
              language === "fr"
                ? "bg-[#5C1E2B] text-white border-[#5C1E2B]"
                : "bg-white text-[#4E4244] border-[#DFD6CC] hover:border-[#5C1E2B]/50"
            }`}
          >
            Français
          </button>

          <button
            type="button"
            onClick={() => setShowRtlPanel((v) => !v)}
            aria-expanded={showRtlPanel}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10.5px] font-semibold transition-all cursor-pointer border ${
              showRtlPanel
                ? "bg-[#B48148] text-white border-[#B48148]"
                : "bg-white text-[#5C1E2B] border-[#DFD6CC] hover:border-[#B48148]"
            }`}
          >
            <span>العربية · RTL</span>
            <ChevronDown
              className={`w-3 h-3 transition-transform ${showRtlPanel ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Compact, Regrouped RTL Showcase Strip (Proper Right-to-Left Alignment & Reduced Sizes) */}
      {showRtlPanel && (
        <div className="border-t border-[#E8DFD5] bg-white/90">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-14 py-3.5">
            <div
              dir="rtl"
              lang="ar"
              className="rounded-2xl border border-[#E6DCD0] bg-[#FAF6F1] p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-right"
            >
              {/* Grouped RTL Invitation Header */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-[#5C1E2B] text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[14px] sm:text-[15px] font-semibold text-[#221D1C]">
                      دعوة زفاف رقمية · سارة وكريم
                    </span>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#EDF2EC] text-[#49634C] border border-[#D4E2D1]">
                      اتجاه من اليمين إلى اليسار (RTL)
                    </span>
                  </div>
                  <p className="text-[11.5px] sm:text-[12px] text-[#5F5551] mt-0.5 leading-relaxed">
                    يسعدنا دعوتكم لحضور حفل زفافنا يوم ١٨ سبتمبر ٢٠٢٧ · الرد عبر رابط RSVP الخاص بكل ضيف.
                  </p>
                </div>
              </div>

              {/* Compact RTL Metadata Pills */}
              <div className="flex flex-wrap items-center gap-2 shrink-0 self-end sm:self-center">
                <span className="px-2.5 py-1 rounded-full bg-white border border-[#E2D8CC] text-[10.5px] text-[#4A3D39] font-medium">
                  ١٨ سبتمبر ٢٠٢٧
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#5C1E2B] text-white text-[10.5px] font-semibold">
                  تأكيد الحضور RSVP
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default LanguageAnnouncement;
