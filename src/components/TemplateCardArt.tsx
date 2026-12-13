"use client";

import React from "react";
import { SaveTheDateTemplate, TemplateSummary } from "@/data/templates";

/**
 * Renders crisp, bespoke invitation screen & open-card artwork when paired
 * with our AI-generated assets so every template in the grid looks like
 * an authentic studio-photographed digital stationery product.
 */
export function TemplatePhoneArt({ tpl }: { tpl: TemplateSummary }) {
  switch (tpl.artVariant) {
    case "day-and-night":
      return (
        <div className="relative w-full h-full bg-[#F2EBE0] flex flex-col items-center justify-between overflow-hidden select-none">
          {/* Sky & Clouds */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#EDE6DC] via-[#F4EEE4] to-[#DCD3C2]" />
          {/* Top Couple Calligraphy */}
          <div className="relative z-10 pt-[22%] text-center px-2">
            <span className="block text-[5px] tracking-[0.22em] uppercase text-[#7B6D5F]">
              THE WEDDING OF
            </span>
            <span className="block font-serif italic text-[13px] text-[#3B302A] mt-0.5 leading-tight">
              Lucía &amp; Felipe
            </span>
            <span className="block text-[4.5px] tracking-[0.18em] uppercase text-[#8A7B6D] mt-0.5">
              JULY 14 · MADRID
            </span>
          </div>
          {/* Sunlit European Palazzo SVG Illustration */}
          <svg viewBox="0 0 180 175" className="relative z-10 w-full h-[64%] mt-auto" preserveAspectRatio="xMidYMax slice">
            <defs>
              <linearGradient id="palDayWall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E9DEC9" />
                <stop offset="100%" stopColor="#CFC0A6" />
              </linearGradient>
            </defs>
            {/* Garden Trees */}
            <ellipse cx="18" cy="112" rx="18" ry="26" fill="#768462" />
            <ellipse cx="162" cy="112" rx="18" ry="26" fill="#768462" />
            <path d="M12 135c2-24 6-38 8-48 2 10 6 24 8 48z" fill="#5D6D4A" />
            <path d="M152 135c2-24 6-38 8-48 2 10 6 24 8 48z" fill="#5D6D4A" />
            {/* Main Palazzo Facade */}
            <rect x="26" y="48" width="128" height="82" fill="url(#palDayWall)" stroke="#9B8970" strokeWidth="0.8" />
            {/* Pediment & Cornice */}
            <polygon points="58,48 90,26 122,48" fill="#DFD1B9" stroke="#9B8970" strokeWidth="0.8" />
            <rect x="23" y="45" width="134" height="5" fill="#C4B49A" />
            {/* Upper Windows */}
            {[36, 54, 72, 90, 108, 126].map((x) => (
              <rect key={x} x={x} y="58" width="10" height="16" rx="5" fill="#7D6F5D" />
            ))}
            {/* Arched Colonnade */}
            {[35, 55, 75, 95, 115, 135].map((x) => (
              <path key={x} d={`M${x} 130V96a6 6 0 0 1 12 0v34z`} fill="#594C40" />
            ))}
            {/* Balustrade */}
            <rect x="24" y="84" width="132" height="4" fill="#E3D7C2" stroke="#9B8970" strokeWidth="0.6" />
            {/* Courtyard & Fountain */}
            <rect x="0" y="130" width="180" height="45" fill="#D5C8B3" />
            <ellipse cx="90" cy="154" rx="44" ry="12" fill="#B5A68E" stroke="#8E7E66" strokeWidth="0.8" />
            <ellipse cx="90" cy="153" rx="34" ry="8" fill="#9BB3B4" />
            <path d="M90 152v-16M90 136c-5 2-9 6-11 12M90 136c5 2 9 6 11 12" stroke="#F4F8F8" strokeWidth="1.2" fill="none" />
          </svg>
        </div>
      );

    case "atelier-minimal":
      return (
        <div className="relative w-full h-full bg-[#EFEBE4] flex flex-col items-center justify-center p-4 overflow-hidden select-none">
          {/* Diagonal Envelope Flap */}
          <svg viewBox="0 0 180 340" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <rect width="180" height="340" fill="#F2EEE8" />
            <path d="M0 0L90 170L180 0" fill="#FAF7F2" stroke="#DDD6CA" strokeWidth="1.2" />
            <path d="M0 340L90 185L180 340" fill="#EAE4DA" stroke="#DDD6CA" strokeWidth="0.9" />
          </svg>
          {/* Champagne Dot Seal & Blind Deboss Monogram */}
          <div className="relative z-10 flex flex-col items-center">
            <span className="font-serif text-[20px] tracking-[0.14em] text-[#9E9487] mb-3">
              M&amp;S
            </span>
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#DFCCA8] via-[#C3A97B] to-[#987E52] shadow-md border border-white/40 flex items-center justify-center">
              <span className="font-serif italic text-[9px] text-[#4E3D22]">m</span>
            </div>
          </div>
        </div>
      );

    case "villa-como":
      return (
        <div className="relative w-full h-full bg-[#2E4234] flex flex-col items-center justify-center p-3 overflow-hidden select-none">
          <div className="absolute inset-2.5 border border-[#C7B07B]/55 rounded-[8px]" />
          <div className="absolute inset-4 border border-[#C7B07B]/25 rounded-[6px]" />
          <div className="relative z-10 flex flex-col items-center text-center">
            <svg viewBox="0 0 80 80" className="w-14 h-14 text-[#DFC88E] mb-2" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M16 62V34a24 24 0 0 1 48 0v28" />
              <path d="M24 62V36a16 16 0 0 1 32 0v26" strokeOpacity="0.6" />
              <path d="M12 62h56" />
              <circle cx="40" cy="20" r="3" fill="currentColor" />
            </svg>
            <span className="font-serif italic text-[17px] tracking-[0.06em] text-[#EBD9AA]">
              É &amp; L
            </span>
            <span className="text-[5px] tracking-[0.26em] uppercase text-[#C9B684] mt-1">
              LAKE COMO
            </span>
          </div>
        </div>
      );

    case "chateau-lumiere":
      return (
        <div className="relative w-full h-full bg-[#EBD9D6] flex flex-col items-center justify-center overflow-hidden select-none">
          <div className="absolute inset-0 bg-gradient-to-b from-[#F3E5E2] via-[#E8D2CE] to-[#DFC3BE]" />
          {/* Vertical Velvet Ribbon */}
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 bg-gradient-to-r from-[#8D4B55] via-[#A95F6A] to-[#7D4049] shadow-md" />
          {/* Wax Seal */}
          <div className="relative z-10 w-11 h-11 rounded-full bg-gradient-to-br from-[#F2D590] via-[#CCA252] to-[#8F6924] shadow-[0_6px_14px_rgba(60,25,30,0.3)] border border-[#FFF2C6]/50 flex items-center justify-center">
            <span className="font-serif italic text-[14px] text-[#5B3D12]">G&amp;T</span>
          </div>
        </div>
      );

    default:
      return (
        <img
          src={tpl.phoneImage}
          alt={`${tpl.name} phone preview`}
          className="w-full h-full object-cover block"
        />
      );
  }
}

export function TemplateOpenCardArt({ tpl }: { tpl: TemplateSummary }) {
  switch (tpl.artVariant) {
    case "embroidered-garden":
      /* Matches Reference Image 6 right-hand card closely! */
      return (
        <div className="relative w-full h-full bg-[#F5F1E9] flex flex-col items-center justify-between overflow-hidden select-none">
          {/* Top Die-Cut Curtain Valance & Slot */}
          <div className="relative w-full pt-2 px-2 flex flex-col items-center">
            {/* Ribbon Slot */}
            <div className="w-7 h-1.5 rounded-full bg-[#DED7CA] shadow-inner mb-1" />
            {/* Draped Pleated Cream Silk Valance */}
            <svg viewBox="0 0 180 54" className="w-full h-auto drop-shadow-xs">
              <defs>
                <linearGradient id="drapeCream" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FAF6EE" />
                  <stop offset="100%" stopColor="#E3DBCC" />
                </linearGradient>
              </defs>
              <path d="M0 0h52c-2 22-14 38-36 46L0 52z" fill="url(#drapeCream)" stroke="#CBBFA9" strokeWidth="0.6" />
              <path d="M180 0h-52c2 22 14 38 36 46l16 6z" fill="url(#drapeCream)" stroke="#CBBFA9" strokeWidth="0.6" />
              <path d="M48 0c18 20 66 20 84 0z" fill="url(#drapeCream)" stroke="#CBBFA9" strokeWidth="0.6" />
              {/* Pleat lines */}
              <path d="M12 0c0 16-4 32-10 42M24 0c-2 16-8 28-16 38M168 0c0 16 4 32 10 42M156 0c2 16 8 28 16 38" stroke="#CFC4AF" strokeWidth="0.6" fill="none" />
            </svg>
          </div>

          {/* Couple Names */}
          <div className="relative z-10 text-center -mt-3 px-2">
            <span className="block font-serif text-[13px] text-[#35302D] leading-[1.08]">
              Camille
              <br />
              <span className="text-[10px] italic">&amp;</span>
              <br />
              Antoine
            </span>
            <span className="block text-[4px] tracking-[0.2em] uppercase text-[#8A8178] mt-1">
              JUNE 24, 2027
            </span>
          </div>

          {/* Provençal Manor House + Fountain + Sculpted Roses + Wisteria */}
          <div className="relative w-full mt-auto">
            <img
              src="/demos/template_1/welcome1.png"
              alt="Provençal manor"
              className="w-[88%] mx-auto h-auto object-contain block relative z-10 -mb-2"
            />
            {/* Sculpted Roses Row + Purple Wisteria Trellis */}
            <svg viewBox="0 0 180 56" className="relative z-20 w-full h-auto block">
              <rect width="180" height="56" fill="#F2ECE2" />
              {/* Sculpted Blush & Cream Roses */}
              {[18, 38, 60, 82, 104, 126, 148, 166].map((cx, i) => (
                <g key={cx}>
                  <circle cx={cx} cy={12} r="9" fill={i % 2 === 0 ? "#F4EDE2" : "#BA7E84"} stroke="#A5696F" strokeWidth="0.5" />
                  <circle cx={cx} cy={12} r="4.5" fill={i % 2 === 0 ? "#E4D7C5" : "#D49B9F"} />
                </g>
              ))}
              {/* Wisteria Vines & Purple Blossoms */}
              <path d="M0 24c40 6 120 6 180 0" stroke="#6E7C5A" strokeWidth="1.4" fill="none" />
              {[22, 54, 92, 132, 162].map((x) => (
                <g key={x} fill="#8C6386">
                  <ellipse cx={x} cy={36} rx="7" ry="11" />
                  <ellipse cx={x - 5} cy={40} rx="4" ry="7" fill="#A0789A" />
                  <ellipse cx={x + 5} cy={39} rx="4" ry="7" fill="#785173" />
                </g>
              ))}
            </svg>
          </div>
        </div>
      );

    case "day-and-night":
      return (
        <div className="relative w-full h-full bg-[#19243B] flex flex-col items-center justify-between overflow-hidden select-none">
          {/* Starry Midnight Sky */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(180deg, #0E172A 0%, #1C2B4A 52%, #243554 100%)",
            }}
          />
          {/* Stars & Crescent Moon */}
          <svg viewBox="0 0 180 90" className="relative z-10 w-full">
            <path d="M136 16a10 10 0 1 0 10 14 8 8 0 1 1-10-14z" fill="#F3DEB0" />
            {[
              [28, 18], [52, 12], [74, 24], [108, 14], [156, 28], [40, 38], [122, 34],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r={idx % 2 === 0 ? 1.1 : 0.8} fill="#F9EBC8" opacity="0.85" />
            ))}
          </svg>
          {/* Gold Serif Names */}
          <div className="relative z-10 -mt-10 text-center px-2">
            <span className="block text-[4.5px] tracking-[0.22em] uppercase text-[#C9B38A]">
              EVENING RECEPTION
            </span>
            <span className="block font-serif italic text-[13px] text-[#F4E1B8] mt-0.5 leading-tight">
              Lucía &amp; Felipe
            </span>
          </div>
          {/* Illuminated Night Palazzo */}
          <svg viewBox="0 0 180 155" className="relative z-10 w-full h-[64%] mt-auto" preserveAspectRatio="xMidYMax slice">
            <ellipse cx="18" cy="96" rx="18" ry="24" fill="#17242A" />
            <ellipse cx="162" cy="96" rx="18" ry="24" fill="#17242A" />
            <rect x="26" y="34" width="128" height="80" fill="#2A344B" stroke="#5E6A85" strokeWidth="0.7" />
            <polygon points="58,34 90,14 122,34" fill="#323D57" stroke="#5E6A85" strokeWidth="0.7" />
            {/* Warm Golden Lit Windows */}
            {[36, 54, 72, 90, 108, 126].map((x) => (
              <rect key={x} x={x} y="44" width="10" height="16" rx="5" fill="#F2C86B" opacity="0.92" />
            ))}
            {[35, 55, 75, 95, 115, 135].map((x) => (
              <path key={x} d={`M${x} 114V82a6 6 0 0 1 12 0v32z`} fill="#E8B959" opacity="0.82" />
            ))}
            <rect x="0" y="114" width="180" height="41" fill="#1A2233" />
            <ellipse cx="90" cy="136" rx="44" ry="11" fill="#2D3952" stroke="#6E7C99" strokeWidth="0.8" />
            <ellipse cx="90" cy="135" rx="34" ry="7" fill="#52728F" />
          </svg>
        </div>
      );

    case "fresco":
      return (
        <div className="relative w-full h-full bg-[#FAF6EE] flex flex-col items-center justify-between overflow-hidden select-none p-2.5">
          {/* Hand-painted Amalfi Coast Frame */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#DDE9EF] via-[#FAF6EE] to-[#E6EEF2]" />
          <svg viewBox="0 0 180 340" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            {/* Top Lemon & Leaf Garland */}
            <path d="M0 0h180v36c-40-10-140-10-180 0z" fill="#E6EFE4" opacity="0.65" />
            {[24, 52, 128, 156].map((x, idx) => (
              <circle key={idx} cx={x} cy={18 + (idx % 2) * 8} r="7" fill="#F3CC4D" stroke="#C59C2A" strokeWidth="0.7" />
            ))}
            {/* Pink Bougainvillea Corners */}
            {[16, 28, 152, 164].map((x, idx) => (
              <circle key={idx} cx={x} cy={46 + (idx % 2) * 14} r="6" fill="#DF658D" opacity="0.88" />
            ))}
            {/* Bottom Amalfi Cliffside & Azure Sea */}
            <path d="M0 250c40-12 75 16 115 4s45-18 65-10v96H0z" fill="#4E8DB8" />
            <path d="M0 232c35-20 68-8 88 22H0z" fill="#E7D8C3" />
            <rect x="14" y="218" width="22" height="22" fill="#F4E3CC" stroke="#B89B7C" strokeWidth="0.7" />
            <polygon points="12,218 25,208 38,218" fill="#D57B5E" />
            <rect x="44" y="224" width="18" height="20" fill="#F7EAE0" stroke="#B89B7C" strokeWidth="0.7" />
            <polygon points="42,224 53,216 64,224" fill="#CE6D50" />
          </svg>
          {/* Central Ivory Card Overlay */}
          <div className="relative z-10 mt-10 bg-[#FCF9F3]/95 border border-[#D8CBB8] rounded-[6px] px-3 py-5 text-center shadow-sm w-[82%]">
            <span className="block text-[4.5px] tracking-[0.22em] uppercase text-[#6D7D82]">
              TOGETHER WITH THEIR FAMILIES
            </span>
            <span className="block font-serif italic text-[14px] text-[#28353B] mt-1 leading-tight">
              Elena
              <br />
              <span className="text-[10px]">&amp;</span>
              <br />
              Richard
            </span>
            <span className="block text-[4.5px] tracking-[0.18em] uppercase text-[#7E766E] mt-2">
              SEPTEMBER 12 · RAVELLO
            </span>
          </div>
        </div>
      );

    case "atelier-minimal":
      return (
        <div className="relative w-full h-full bg-[#FBF9F5] border border-[#E5DFD5] flex flex-col items-center justify-between p-4 text-center overflow-hidden select-none">
          <div className="pt-4">
            <span className="block text-[4.5px] tracking-[0.26em] uppercase text-[#8A8279]">
              SAVE THE DATE · INVITATION
            </span>
          </div>
          <div className="my-auto">
            <span className="block font-serif text-[14px] text-[#221D1C] tracking-[0.04em] leading-snug">
              MARGAUX
              <br />
              <span className="italic text-[11px] text-[#7A7269]">&amp;</span>
              <br />
              SÉBASTIEN
            </span>
            <div className="w-6 h-[0.75px] bg-[#C9C0B5] mx-auto my-2.5" />
            <span className="block text-[5px] tracking-[0.2em] uppercase text-[#6D655E]">
              28 · 08 · 2027
            </span>
            <span className="block text-[4.5px] tracking-[0.16em] uppercase text-[#9A9188] mt-0.5">
              GENEVA
            </span>
          </div>
          <img
            src="/demos/template2/assets/vase.png"
            alt=""
            className="w-8 h-auto opacity-75 mb-1"
          />
        </div>
      );

    case "palais-dore":
      return (
        <div className="relative w-full h-full bg-[#FAF6EE] flex flex-col items-center justify-center overflow-hidden select-none">
          <img
            src="/demos/save-the-dates/muslim.png"
            alt="Palais Doré arch"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="relative z-10 text-center px-3 -mt-2">
            <span className="block text-[4.5px] tracking-[0.22em] uppercase text-[#8C6A2E]">
              BISMILLAH
            </span>
            <span className="block font-serif italic text-[14px] text-[#4E3814] mt-1 leading-tight">
              Yasmine
              <br />
              <span className="text-[10px]">&amp;</span>
              <br />
              Zayd
            </span>
            <span className="block text-[4.5px] tracking-[0.16em] uppercase text-[#7E6230] mt-2">
              OCTOBER 9 · MARRAKECH
            </span>
          </div>
        </div>
      );

    case "villa-como":
      return (
        <div className="relative w-full h-full bg-[#FAF7F0] overflow-hidden select-none">
          <img
            src="/demos/template2/assets/front.png"
            alt="Villa Como editorial card"
            className="w-full h-full object-cover"
          />
        </div>
      );

    case "chateau-lumiere":
      return (
        <div className="relative w-full h-full bg-[#FAF5F2] flex flex-col items-center justify-between overflow-hidden select-none p-2">
          <div className="pt-4 text-center">
            <span className="block text-[4.5px] tracking-[0.22em] uppercase text-[#8C6E72]">
              PARIS · FRANCE
            </span>
            <span className="block font-serif italic text-[14px] text-[#4B232B] mt-1 leading-tight">
              Gabrielle &amp; Thomas
            </span>
            <span className="block text-[4.5px] tracking-[0.18em] uppercase text-[#8A7577] mt-1">
              MAY 22, 2027
            </span>
          </div>
          <img
            src="/demos/template_1/welcome1.png"
            alt="French Château"
            className="w-[92%] h-auto object-contain mb-1"
          />
        </div>
      );

    default:
      return (
        <img
          src={tpl.envelopeImage}
          alt={`${tpl.name} invitation card`}
          className="w-full h-full object-cover block"
        />
      );
  }
}

export function SaveTheDateScreenArt({ item }: { item: SaveTheDateTemplate }) {
  switch (item.artVariant) {
    case "imperial-winter":
      return (
        <div className="relative w-full h-full bg-[#4A0E17] flex flex-col items-center justify-between py-6 px-3 text-center overflow-hidden select-none">
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at 50% 42%, #681623 0%, #480C15 65%, #32070E 100%)",
            }}
          />
          <span className="relative z-10 text-[4.5px] tracking-[0.24em] uppercase text-[#E4C99A]/85 mt-2">
            SAVE THE DATE
          </span>
          {/* Ornate Gold Oval Frame + Winter Tree */}
          <div className="relative z-10 w-[72%] aspect-[3/4] rounded-[50%] border-[3px] border-[#C59B49] shadow-[0_0_0_1.5px_#7E5C1E,0_10px_20px_rgba(0,0,0,0.45)] overflow-hidden bg-[#1D0B0E] flex items-end justify-center">
            <svg viewBox="0 0 100 135" className="w-full h-full">
              <defs>
                <radialGradient id="treeGlow" cx="50%" cy="55%" r="50%">
                  <stop offset="0%" stopColor="#FCE7A2" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#1D0B0E" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="100" height="135" fill="#1F0B10" />
              <circle cx="50" cy="70" r="45" fill="url(#treeGlow)" />
              {/* Golden Illuminated Pine Tree */}
              <polygon points="50,18 22,108 78,108" fill="#8B6F39" opacity="0.55" />
              <polygon points="50,24 27,92 73,92" fill="#B5914D" opacity="0.65" />
              <polygon points="50,30 33,76 67,76" fill="#D4AF64" opacity="0.72" />
              {/* Sparkle Lights */}
              {[
                [50, 26], [44, 42], [56, 46], [39, 60], [52, 62], [61, 66], [35, 80], [48, 84], [64, 82], [41, 98], [58, 96],
              ].map(([x, y], idx) => (
                <circle key={idx} cx={x} cy={y} r={idx === 0 ? 2.2 : 1.4} fill="#FFF2BA" />
              ))}
              <rect x="46" y="108" width="8" height="10" fill="#5A401B" />
            </svg>
          </div>
          {/* Couple Names */}
          <div className="relative z-10 mb-2">
            <span className="block font-serif italic text-[14px] text-[#F4DFB4]">
              {item.coupleNames || "Lucía & Felipe"}
            </span>
            <span className="block text-[4.5px] tracking-[0.2em] uppercase text-[#D8BC88] mt-0.5">
              18 · DECEMBER · 2027
            </span>
            <span className="mt-2 inline-block px-2.5 py-0.5 rounded-full bg-white/15 text-[4.5px] tracking-[0.18em] uppercase text-white/90">
              ADD TO CALENDAR
            </span>
          </div>
        </div>
      );

    case "chateau-winter":
      return (
        <div className="relative w-full h-full bg-[#EFE7D9] flex flex-col items-center justify-between overflow-hidden select-none">
          {/* Top Pleated Curtains & Crimson Ribbon */}
          <svg viewBox="0 0 180 75" className="w-full relative z-10">
            <path d="M0 0h70c-5 35-25 58-70 72z" fill="#E6DAC5" stroke="#BFA98B" strokeWidth="0.7" />
            <path d="M180 0h-70c5 35 25 58 70 72z" fill="#E6DAC5" stroke="#BFA98B" strokeWidth="0.7" />
            <path d="M40 0c25 22 75 22 100 0z" fill="#DED0B8" stroke="#BFA98B" strokeWidth="0.7" />
            {/* Crimson Bow */}
            <circle cx="90" cy="14" r="5" fill="#8C1D2D" />
            <path d="M90 14l-14-7v14zM90 14l14-7v14z" fill="#A52437" />
            <path d="M88 18l-5 14M92 18l5 14" stroke="#8C1D2D" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <div className="relative z-10 text-center -mt-3 px-2">
            <span className="block text-[4.5px] tracking-[0.2em] uppercase text-[#7C7166]">
              WE&apos;RE GETTING MARRIED
            </span>
            <span className="block font-serif italic text-[14px] text-[#322925] mt-0.5">
              {item.coupleNames || "Clara & Nour"}
            </span>
            <span className="block text-[4.5px] tracking-[0.18em] uppercase text-[#7C7166] mt-0.5">
              OCTOBER 23 · FRANCE
            </span>
            <span className="mt-1.5 inline-block px-2.5 py-0.5 rounded-full bg-[#6E1E2A] text-[4.5px] tracking-[0.16em] uppercase text-white">
              SAVE THE DATE
            </span>
          </div>
          {/* Snowy Pine Aisle */}
          <svg viewBox="0 0 180 125" className="w-full mt-auto">
            <rect width="180" height="125" fill="#E6DFD2" />
            {[16, 40, 140, 164].map((x) => (
              <g key={x}>
                <polygon points={`${x},16 ${x - 18},92 ${x + 18},92`} fill="#49604B" />
                <polygon points={`${x},16 ${x - 11},52 ${x + 11},52`} fill="#EFF2EE" opacity="0.65" />
              </g>
            ))}
            <polygon points="75,45 105,45 128,125 52,125" fill="#F8F5EE" />
            {[64, 78, 102, 116].map((x, idx) => (
              <circle key={idx} cx={x} cy={98 + (idx % 2) * 10} r="5.5" fill="#E5C1BA" />
            ))}
          </svg>
        </div>
      );

    case "starlight-noel":
      return (
        <div className="relative w-full h-full bg-[#10203A] flex flex-col items-center justify-between overflow-hidden select-none">
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, #0D1A30 0%, #1B3258 55%, #2D4263 100%)" }}
          />
          {/* Gentle Snow Dots */}
          <svg viewBox="0 0 180 120" className="relative z-10 w-full">
            {[
              [24, 22], [66, 16], [114, 28], [148, 18], [38, 52], [92, 44], [134, 62],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="1.2" fill="#FFFFFF" opacity="0.7" />
            ))}
          </svg>
          <div className="relative z-10 -mt-14 text-center px-2">
            <span className="block font-serif italic text-[13px] text-[#E9EEF7]">
              {item.coupleNames || "Camila & James"}
            </span>
            <span className="block font-serif text-[13px] tracking-[0.06em] text-white mt-1 leading-tight">
              MERRY
              <br />
              CHRISTMAS
            </span>
            <span className="block text-[4.5px] tracking-[0.2em] uppercase text-[#A9BEDB] mt-1">
              SAVE THE DATE · NEW YORK
            </span>
          </div>
          {/* Golden City Tree & Buildings */}
          <svg viewBox="0 0 180 135" className="relative z-10 w-full mt-auto">
            <rect x="6" y="45" width="32" height="90" fill="#233654" />
            <rect x="140" y="38" width="34" height="97" fill="#233654" />
            {[12, 22, 148, 158].map((x) => (
              <rect key={x} x={x} y="56" width="5" height="8" fill="#F2CB74" opacity="0.8" />
            ))}
            <polygon points="90,26 56,118 124,118" fill="#B88E3F" opacity="0.88" />
            <polygon points="90,34 65,102 115,102" fill="#DFB65F" opacity="0.9" />
            {[90, 82, 98, 76, 90, 104].map((x, idx) => (
              <circle key={idx} cx={x} cy={36 + idx * 11} r="1.8" fill="#FFF7D6" />
            ))}
            <rect x="0" y="118" width="180" height="17" fill="#EAE5DC" />
          </svg>
        </div>
      );

    case "london-carousel":
      return (
        <div className="relative w-full h-full bg-[#3A284C] flex flex-col items-center justify-between overflow-hidden select-none">
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, #322142 0%, #583E69 52%, #7D5D78 100%)" }}
          />
          <div className="relative z-10 pt-8 text-center px-2">
            <span className="block text-[4.5px] tracking-[0.22em] uppercase text-[#E7D8EC]">
              WE&apos;RE GETTING MARRIED
            </span>
            <span className="block font-serif italic text-[14.5px] text-white mt-0.5">
              {item.coupleNames || "Sophia & Tom"}
            </span>
            <span className="block text-[4.5px] tracking-[0.18em] uppercase text-[#DECBE4] mt-1">
              DECEMBER 2027 · LONDON
            </span>
          </div>
          {/* London Georgian Street & Glowing Carousel */}
          <svg viewBox="0 0 180 140" className="relative z-10 w-full mt-auto">
            <rect x="0" y="34" width="76" height="90" fill="#463152" />
            <rect x="116" y="42" width="64" height="82" fill="#463152" />
            {[10, 26, 42, 58, 126, 144, 160].map((x) => (
              <rect key={x} x={x} y="52" width="8" height="14" rx="1" fill="#F2C87E" opacity="0.85" />
            ))}
            {/* Glowing Carousel */}
            <polygon points="58,76 92,48 126,76" fill="#C9735A" stroke="#F4D38B" strokeWidth="1" />
            <rect x="64" y="76" width="56" height="44" fill="#F3D185" opacity="0.28" />
            <rect x="62" y="114" width="60" height="8" fill="#D5A65A" />
            <rect x="0" y="122" width="180" height="18" fill="#E8DFDF" />
          </svg>
        </div>
      );

    case "palais-3d":
      return (
        <div className="relative w-full h-full bg-[#FAF6EE] flex flex-col items-center justify-center overflow-hidden select-none">
          <img src="/demos/save-the-dates/muslim.png" alt={item.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3">
            <span className="text-[4.5px] tracking-[0.22em] uppercase text-[#8A692C]">3D POP-UP</span>
            <span className="font-serif italic text-[14px] text-[#4C3612] mt-0.5">
              {item.coupleNames || "Yasmine & Zayd"}
            </span>
          </div>
        </div>
      );

    case "chateau-3d":
      return (
        <div className="relative w-full h-full bg-[#FAF6EE] flex flex-col items-center justify-center overflow-hidden select-none">
          <img src="/demos/save-the-dates/france.png" alt={item.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3 pt-4">
            <span className="text-[4.5px] tracking-[0.22em] uppercase text-[#756862]">3D POP-UP</span>
            <span className="font-serif italic text-[14px] text-[#3B302C] mt-0.5">
              {item.coupleNames || "Amélie & Pierre"}
            </span>
          </div>
        </div>
      );

    default:
      return (
        <img
          src={item.phoneImage}
          alt={item.name}
          className="w-full h-full object-cover block"
        />
      );
  }
}
