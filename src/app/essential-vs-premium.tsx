"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Volume2, VolumeX } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { RealisticIPhone } from "@/components/RealisticIPhone";

function EssentialBeachScreen() {
  return (
    <div className="relative w-full h-full bg-[#E3EAEB] flex flex-col items-center justify-between overflow-hidden select-none text-center">
      {/* Coastal Sky to Sandy Shore Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #C7D7DF 0%, #D9E4E8 42%, #CBE0E3 64%, #E3DDD1 82%, #D7CFC1 100%)",
        }}
      />

      {/* Top Draped Floral & Foliage Arch */}
      <svg viewBox="0 0 220 90" className="relative z-10 w-full h-auto" aria-hidden="true">
        <path d="M0 0h220v18c-38 24-75 30-110 10C75 48 38 42 0 18z" fill="#7D8C6D" opacity="0.32" />
        <path d="M0 0c24 38 42 54 64 62M220 0c-24 38-42 54-64 62" stroke="#5E704F" strokeWidth="1.8" fill="none" />
        {/* White Coastal Blossoms & Leaves */}
        {[18, 34, 54, 166, 186, 202].map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy={14 + (i % 3) * 9} r="6.5" fill="#FAF7F0" stroke="#CBD2C3" strokeWidth="0.6" />
            <circle cx={cx} cy={14 + (i % 3) * 9} r="2.2" fill="#D5BA7C" />
          </g>
        ))}
        {/* Palm Silhouettes Left & Right */}
        <path d="M12 18c16 4 28 14 34 26M12 24c14 0 26 6 34 14" stroke="#6B7E5C" strokeWidth="1.2" fill="none" />
        <path d="M208 18c-16 4-28 14-34 26M208 24c-14 0-26 6-34 14" stroke="#6B7E5C" strokeWidth="1.2" fill="none" />
      </svg>

      {/* Center Invitation Typography */}
      <div className="relative z-10 px-4 -mt-4 flex flex-col items-center">
        {/* Monogram Crest */}
        <div className="w-9 h-9 rounded-full border border-[#5B6B6E]/35 flex items-center justify-center mb-2 bg-white/35">
          <span className="font-serif italic text-[13px] text-[#3E4C50]">R&amp;S</span>
        </div>

        <span className="font-serif italic text-[22px] text-[#2F3A3D] leading-tight">
          Rosie &amp; Scott
        </span>

        <span className="mt-2.5 text-[5.5px] font-semibold tracking-[0.2em] uppercase text-[#566366] max-w-[140px] leading-relaxed">
          INVITE YOU TO CELEBRATE
          <br />
          THEIR WEDDING WEEKEND
        </span>

        <span className="mt-2.5 text-[7px] font-medium tracking-[0.22em] uppercase text-[#3E4A4D]">
          19 JUNE · 2027
        </span>
      </div>

      {/* Ocean Horizon & Palm Coast */}
      <svg viewBox="0 0 220 125" className="relative z-10 w-full mt-auto" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <rect x="0" y="34" width="220" height="36" fill="#9BBDC6" opacity="0.55" />
        <path d="M0 64c45-6 95 6 140 0s55-8 80 0v61H0z" fill="#E3DACB" />
        <path d="M0 66c50 5 100-4 150 2s45-4 70 0" stroke="#FFFFFF" strokeWidth="1.3" strokeOpacity="0.65" fill="none" />
        {/* Bottom-left & Bottom-right Botanicals */}
        <circle cx="24" cy="108" r="8" fill="#FAF7F0" />
        <circle cx="38" cy="114" r="6" fill="#E9ECE5" />
        <circle cx="194" cy="108" r="8" fill="#FAF7F0" />
        <circle cx="180" cy="114" r="6" fill="#E9ECE5" />
      </svg>

      {/* Bottom Scroll Hint */}
      <div className="absolute bottom-3.5 inset-x-0 z-20 flex flex-col items-center pointer-events-none">
        <span className="text-[5.5px] font-semibold tracking-[0.2em] uppercase text-[#4B5659]">
          KEEP SCROLLING AND RSVP
        </span>
      </div>
    </div>
  );
}

function PremiumBeachScreen({
  lang,
  onToggleLang,
  soundOn,
  onToggleSound,
}: {
  lang: "EN" | "PL";
  onToggleLang: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
}) {
  return (
    <div className="relative w-full h-full bg-[#ECE6DB] flex flex-col items-center justify-between overflow-hidden select-none text-center">
      {/* Warm Editorial Coastal Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #E2E7E5 0%, #EFEAE0 45%, #D9E5E3 64%, #E6D8C5 100%)",
        }}
      />

      {/* Custom Language & Theme Pill Bar (Interactive inside Phone!) */}
      <div className="relative z-20 w-full flex items-center justify-between px-3 pt-7">
        <span className="w-4 h-4 rounded-full bg-[#8D2430] text-white text-[7px] font-bold flex items-center justify-center shadow-sm">
          ♥
        </span>
        <button
          type="button"
          onClick={onToggleLang}
          className="px-2 py-0.5 rounded-full bg-[#8D2430] text-white text-[6.5px] font-bold tracking-[0.14em] uppercase border-0 cursor-pointer"
        >
          {lang} ▾
        </button>
      </div>

      {/* Top Foliage Garland */}
      <svg viewBox="0 0 220 56" className="relative z-10 w-full h-auto -mt-2" aria-hidden="true">
        <path d="M0 0c30 28 58 38 92 40M220 0c-30 28-58 38-92 40" stroke="#5A6C4B" strokeWidth="1.5" fill="none" />
        {[20, 42, 64, 156, 178, 200].map((cx) => (
          <circle key={cx} cx={cx} cy={14} r="5.5" fill="#FAF6EE" stroke="#C5CEBC" strokeWidth="0.6" />
        ))}
      </svg>

      {/* Couple Names & Venue Details */}
      <div className="relative z-10 px-4 -mt-3 flex flex-col items-center">
        <span className="font-serif italic text-[21px] text-[#352E2B] leading-tight">
          Sietse &amp; Wiktoria
        </span>
        <span className="mt-2 text-[5.5px] font-semibold tracking-[0.18em] uppercase text-[#5C534E] leading-relaxed">
          {lang === "EN" ? "INVITE YOU TO CELEBRATE OUR WEDDING" : "ZAPRASZAMY NA NASZ ŚLUB"}
        </span>
        <span className="mt-2 text-[6.5px] font-medium tracking-[0.2em] uppercase text-[#4B433F]">
          14 NOVEMBER · 2026
        </span>
      </div>

      {/* Redrawn Custom Beach Venue Illustration (Palm Trees + Striped Burgundy Umbrellas + Terrace Bar) */}
      <svg viewBox="0 0 220 150" className="relative z-10 w-full mt-auto" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        {/* Sea Horizon */}
        <rect x="0" y="56" width="220" height="28" fill="#9BC3C8" opacity="0.65" />
        {/* Warm Sand */}
        <rect x="0" y="84" width="220" height="66" fill="#E5D5BE" />
        {/* Palm Trees */}
        {[26, 52, 168, 194].map((x) => (
          <g key={x}>
            <path d={`M${x} 95Q${x + 4} 58 ${x + 2} 28`} stroke="#78634B" strokeWidth="2.4" fill="none" />
            <path
              d={`M${x + 2} 28c-12-4-20 4-24 12M${x + 2} 28c12-4 20 4 24 12M${x + 2} 28c-6-10-16-10-22-4M${x + 2} 28c6-10 16-10 22-4`}
              stroke="#4D6C47"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        ))}
        {/* Custom Burgundy-Striped Beach Umbrellas */}
        {[34, 72, 148, 186].map((ux, idx) => (
          <g key={ux}>
            <line x1={ux} y1={72 + (idx % 2) * 4} x2={ux} y2={106} stroke="#6E5641" strokeWidth="1.4" />
            <path d={`M${ux - 18} ${74 + (idx % 2) * 4} Q${ux} ${60 + (idx % 2) * 4} ${ux + 18} ${74 + (idx % 2) * 4} Z`} fill="#8D2430" />
            <path d={`M${ux - 7} ${74 + (idx % 2) * 4} Q${ux} ${62 + (idx % 2) * 4} ${ux + 7} ${74 + (idx % 2) * 4} Z`} fill="#F4ECE1" />
          </g>
        ))}
        {/* Custom Beachfront Terrace Bar */}
        <polygon points="74,98 148,98 158,128 64,128" fill="#C9A882" stroke="#7A5F43" strokeWidth="0.9" />
        <rect x="78" y="106" width="66" height="18" fill="#8C593B" />
        <rect x="84" y="100" width="54" height="6" fill="#EFE7DA" />
      </svg>

      {/* Bottom Interactive Sound Toggle */}
      <button
        type="button"
        onClick={onToggleSound}
        aria-label="Toggle music preview"
        className="absolute bottom-3 right-3 z-20 w-6 h-6 rounded-full bg-white/90 text-[#352E2B] shadow-sm flex items-center justify-center border-0 cursor-pointer"
      >
        {soundOn ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
      </button>
    </div>
  );
}

export function EssentialVsPremium() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const [previewLang, setPreviewLang] = useState<"EN" | "PL">("EN");
  const [soundOn, setSoundOn] = useState(false);

  return (
    <section
      id="essential-vs-premium"
      className="bg-white py-14 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 border-t border-[#EFE9E1] text-[#221D1C]"
    >
      <div className="max-w-[1280px] mx-auto w-full">
        {/* TOP METADATA ROW */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[9.5px] sm:text-[10px] font-semibold tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#8A807B]">
          <span>{isFr ? "ESSENTIEL OU PREMIUM ?" : "ESSENTIAL OR PREMIUM?"}</span>
          <span>{isFr ? "EXEMPLE RÉEL · MODÈLE PLAGE" : "REAL EXAMPLE · BEACH DESIGN"}</span>
        </div>

        {/* SECTION TITLE & DESCRIPTION */}
        <div className="mt-3.5 sm:mt-4 max-w-[540px]">
          <h2 className="font-serif italic font-normal text-[1.95rem] sm:text-4xl lg:text-[3.1rem] text-[#221D1C] leading-[1.08]">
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

          <p className="mt-4 text-[14px] text-[#6E6460] leading-[1.65] max-w-[440px]">
            {isFr
              ? "Les deux partent du même modèle de collection. À gauche, Essentiel : le design tel quel, avec vos prénoms et détails. À droite, Premium : notre designer le redessine autour de votre mariage."
              : "Both start from the same collection design. On the left, Essential: the design as it is, with your names and details. On the right, Premium: our designer redraws it around your wedding."}
          </p>
        </div>

        {/* COMPARISON CARDS GRID (Stacked Cleanly on Mobile, Side-by-Side on Desktop) */}
        <div className="mt-9 sm:mt-12 grid grid-cols-1 lg:grid-cols-11 items-center gap-6 lg:gap-4">
          {/* LEFT: ESSENTIAL · €175 */}
          <div className="lg:col-span-5 flex flex-col">
            <div>
              <span className="inline-block rounded-full border border-[#DFD8CE] bg-white px-3.5 py-1 text-[9.5px] font-semibold tracking-[0.14em] uppercase text-[#5E5450]">
                {isFr ? "ESSENTIEL · 175€" : "ESSENTIAL · €175"}
              </span>
              <h3 className="font-serif italic font-normal text-[21px] sm:text-[24px] text-[#221D1C] mt-2.5 sm:mt-3 leading-snug">
                {isFr ? "Le modèle tel quel" : "The design as it is"}
              </h3>
              <p className="text-[12px] sm:text-[12.5px] text-[#7A716D] mt-1 mb-4 sm:mb-5">
                {isFr
                  ? "Vos prénoms, votre date et vos détails sur le design de collection."
                  : "Your names, date and details on the collection design."}
              </p>
            </div>

            <div className="bg-[#E6E1D7] rounded-[18px] sm:rounded-[20px] p-5 sm:p-8 flex items-center justify-center min-h-[370px] sm:min-h-[460px]">
              <RealisticIPhone
                size="medium"
                dynamicIslandSize="md"
                shadowStyle="studio-left"
                className="w-[186px] xs:w-[200px] sm:w-[236px] aspect-[9/19.2]"
              >
                <EssentialBeachScreen />
              </RealisticIPhone>
            </div>
          </div>

          {/* CENTER CONNECTOR */}
          <div className="lg:col-span-1 flex flex-col items-center justify-center text-center py-1 sm:py-2">
            <span className="text-[9px] font-bold tracking-[0.15em] uppercase text-[#A47949] leading-[1.45] max-w-[140px]">
              {isFr ? "REPENSÉ POUR VOTRE MARIAGE" : "REDESIGNED FOR YOUR WEDDING"}
            </span>
            <ArrowRight className="hidden lg:block w-5 h-5 text-[#A47949] mt-2.5" strokeWidth={1.75} />
            <ArrowDown className="lg:hidden w-5 h-5 text-[#A47949] mt-1.5" strokeWidth={1.75} />
          </div>

          {/* RIGHT: PREMIUM · €575 */}
          <div className="lg:col-span-5 flex flex-col">
            <div>
              <span className="inline-block rounded-full bg-[#B48148] text-white px-3.5 py-1 text-[9.5px] font-semibold tracking-[0.14em] uppercase">
                {isFr ? "PREMIUM · 575€" : "PREMIUM · €575"}
              </span>
              <h3 className="font-serif italic font-normal text-[21px] sm:text-[24px] text-[#221D1C] mt-2.5 sm:mt-3 leading-snug">
                {isFr ? "Redessiné autour de votre mariage" : "Redrawn around your wedding"}
              </h3>
              <p className="text-[12px] sm:text-[12.5px] text-[#7A716D] mt-1 mb-4 sm:mb-5">
                {isFr
                  ? "Le même modèle, avec votre lieu, vos couleurs et vos langues."
                  : "Same design, now with your venue, your colours and your languages."}
              </p>
            </div>

            <div className="bg-[#E6E1D7] rounded-[18px] sm:rounded-[20px] p-5 sm:p-8 flex items-center justify-center min-h-[370px] sm:min-h-[460px] ring-1 ring-[#C79B63]/70 ring-offset-2 sm:ring-offset-4 ring-offset-white">
              <RealisticIPhone
                size="medium"
                dynamicIslandSize="md"
                shadowStyle="studio-left"
                className="w-[186px] xs:w-[200px] sm:w-[236px] aspect-[9/19.2]"
              >
                <PremiumBeachScreen
                  lang={previewLang}
                  onToggleLang={() => setPreviewLang((l) => (l === "EN" ? "PL" : "EN"))}
                  soundOn={soundOn}
                  onToggleSound={() => setSoundOn((s) => !s)}
                />
              </RealisticIPhone>
            </div>
          </div>
        </div>

        {/* SUBTLE ACTION LINKS TO PLANS */}
        <div className="mt-10 pt-6 border-t border-[#EFE9E1] flex flex-wrap items-center justify-between gap-4">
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
            {isFr ? "Comparer toutes les formules →" : "Compare all plans & features →"}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default EssentialVsPremium;
