"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Smartphone,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { InteractiveSnowfall } from "@/components/InteractiveSnowfall";
import { RealisticIPhone } from "@/components/RealisticIPhone";
import { TEMPLATES } from "@/data/templates";
import { TemplatePhoneArt } from "@/components/TemplateCardArt";

interface HeroProps {
  activeDemoUrl?: string;
}

const EXPLORABLE_TEMPLATES = TEMPLATES;

export function Hero({ activeDemoUrl }: HeroProps) {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"live" | "cover">("cover");
  const [overrideDemoUrl, setOverrideDemoUrl] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeDemoUrl) {
      setOverrideDemoUrl(activeDemoUrl);
      setViewMode("live");
    }
  }, [activeDemoUrl]);

  const currentTemplate = EXPLORABLE_TEMPLATES[activeIndex] || EXPLORABLE_TEMPLATES[0];
  const currentIframeSrc = `${overrideDemoUrl || currentTemplate.demoUrl || "/demos/template_3/index.html"}?preview=1`;

  const goPrev = () => {
    setOverrideDemoUrl(null);
    setActiveIndex((prev) => (prev - 1 + EXPLORABLE_TEMPLATES.length) % EXPLORABLE_TEMPLATES.length);
  };

  const goNext = () => {
    setOverrideDemoUrl(null);
    setActiveIndex((prev) => (prev + 1) % EXPLORABLE_TEMPLATES.length);
  };

  const handleSelectIndex = (idx: number) => {
    setOverrideDemoUrl(null);
    setActiveIndex(idx);
    setViewMode("live");
  };

  const handleIframeLoad = () => {
    try {
      const iframe = document.getElementById("hero-template-iframe") as HTMLIFrameElement | null;
      if (iframe && iframe.contentDocument) {
        const style = iframe.contentDocument.createElement("style");
        style.textContent = `
          ::-webkit-scrollbar { display: none !important; }
          html, body { scrollbar-width: none !important; -ms-overflow-style: none !important; }
        `;
        iframe.contentDocument.head.appendChild(style);
      }
    } catch {
      // Cross-origin safeguard
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      className="relative min-h-[78vh] lg:min-h-[760px] w-full flex items-center overflow-hidden bg-[#53111F]"
      style={{
        background:
          "radial-gradient(ellipse at 72% 45%, #7D1B2F 0%, #5B1322 48%, #470D19 82%, #360812 100%)",
      }}
    >
      {/* Blended Bespoke Hero Background (background.png / background.webp + Ruby Vignette) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <picture>
          <source srcSet="/image/background.webp" type="image/webp" />
          <img
            src="/image/background.png"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[72%_center] sm:object-center opacity-[0.42] scale-[1.02]"
          />
        </picture>
        {/* Warm ruby color-blend wash so background artwork melts naturally into the crimson identity */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(58,10,20,0.92) 0%, rgba(78,15,28,0.78) 44%, rgba(86,18,32,0.52) 72%, rgba(62,12,22,0.68) 100%)",
          }}
        />
        <div
          className="absolute inset-0 mix-blend-color opacity-60"
          style={{ backgroundColor: "#75172A" }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background: "linear-gradient(to top, rgba(48,8,16,0.72), transparent)",
          }}
        />
      </div>

      {/* Interactive Cursor-Responsive Snowfall */}
      <InteractiveSnowfall className="z-10" />

      {/* Subtle Ambient Glow behind iPhone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-[20%] w-[360px] sm:w-[440px] h-[360px] sm:h-[440px] rounded-full bg-[#B53D54]/20 blur-[96px] z-[1]"
      />

      <div className="relative z-20 w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-14 pt-24 sm:pt-28 lg:pt-[118px] pb-12 sm:pb-16 lg:pb-20 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
        {/* LEFT COLUMN: Clean Editorial Headline & CTA */}
        <div className="lg:col-span-6 flex flex-col items-start text-left max-w-[540px]">
          {/* Rating Row */}
          <div className="flex items-center gap-2 text-[12px] sm:text-[12.5px] text-white/90">
            <span className="flex items-center gap-0.5 text-[#E8AF82] tracking-tight text-[11.5px]">
              ★★★★★
            </span>
            <span>
              <strong className="font-semibold text-white">4.9/5</strong>
              <span className="text-white/75">
                {" "}
                · {isFr ? "3 000+ couples" : "3,000+ couples"}
              </span>
            </span>
          </div>

          {/* Eyebrow */}
          <p className="mt-3 sm:mt-4 text-[10px] sm:text-[11px] font-medium tracking-[0.22em] sm:tracking-[0.25em] uppercase text-white/75">
            {isFr ? "FAIRE-PART DE MARIAGE NUMÉRIQUES" : "DIGITAL WEDDING INVITATIONS"}
          </p>

          {/* Responsive Hero Italic Serif H1 */}
          <h1 className="mt-2.5 sm:mt-3 font-serif italic font-normal text-white text-[2.05rem] xs:text-[2.35rem] sm:text-[3.3rem] xl:text-[4.15rem] leading-[1.08] sm:leading-[1.04] tracking-[-0.01em]">
            {isFr ? (
              <>
                Le Plus Beau
                <br />
                Faire-Part Numérique
                <br />
                au Monde
              </>
            ) : (
              <>
                The World&apos;s Best
                <br />
                Digital Wedding
                <br />
                Invitation
              </>
            )}
          </h1>

          {/* Description Copy */}
          <p className="mt-4 sm:mt-6 text-[13.5px] sm:text-[15.5px] text-white/85 leading-[1.6] max-w-[435px]">
            {isFr ? (
              <>
                Des invitations numériques d&apos;exception, conçues par un vrai designer.
                Animées, avec RSVP et réponses des invités réunies au même endroit.
                À partir de 175€, paiement unique.
              </>
            ) : (
              <>
                Premium digital invitations, crafted by a real designer.
                Animated, with RSVP and guest answers in one place.
                From €175, one payment.
              </>
            )}
          </p>

          {/* Language Availability Line */}
          <p className="mt-3 text-[12.5px] sm:text-[13.5px] font-medium tracking-[0.01em] text-[#F5DCC2]/95 leading-[1.5]">
            {isFr
              ? "Disponible en anglais et en français – Célébrez votre amour dans votre langue."
              : "Available in English & French – Celebrate your love in your language."}
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => scrollToSection("templates")}
              className="bg-white hover:bg-[#FAF4EE] text-[#3E1820] rounded-full px-6 sm:px-7 py-3 sm:py-3.5 text-[10.5px] sm:text-[11px] font-bold tracking-[0.15em] uppercase inline-flex items-center gap-2 shadow-[0_14px_32px_rgba(0,0,0,0.24)] transition-all hover:scale-[1.025] active:scale-[0.98] border-0 cursor-pointer"
            >
              <span>{isFr ? "EXPLORER LES MODÈLES" : "EXPLORE DESIGNS"}</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("essential-vs-premium")}
              className="text-[12.5px] sm:text-[13px] font-medium text-white/90 hover:text-white underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors bg-transparent border-0 p-0 cursor-pointer"
            >
              {isFr ? "Comparer les formules" : "Compare plans"}
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Explorable Interactive iPhone Template Showcase */}
        <div className="lg:col-span-6 relative flex flex-col items-center justify-center w-full">
          {/* Mode & Template Header Bar above Phone */}
          <div className="mb-8 sm:mb-10 flex items-center justify-between w-full max-w-[300px] sm:max-w-[350px] gap-2 relative z-40">
            <div className="inline-flex items-center rounded-full bg-white/10 border border-white/15 p-0.5 backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setViewMode("live")}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1 text-[9.5px] sm:text-[10px] font-semibold tracking-[0.08em] uppercase transition-all border-0 cursor-pointer ${
                  viewMode === "live"
                    ? "bg-white text-[#3E1820] shadow-sm"
                    : "bg-transparent text-white/80 hover:text-white"
                }`}
              >
                <Smartphone className="w-3 h-3" />
                <span>{isFr ? "Démo live" : "Live demo"}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("cover")}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1 text-[9.5px] sm:text-[10px] font-semibold tracking-[0.08em] uppercase transition-all border-0 cursor-pointer ${
                  viewMode === "cover"
                    ? "bg-white text-[#3E1820] shadow-sm"
                    : "bg-transparent text-white/80 hover:text-white"
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>{isFr ? "Enveloppe" : "Cover"}</span>
              </button>
            </div>

            <Link
              href={`/templates/${currentTemplate.id}`}
              className="inline-flex items-center gap-1 text-[10.5px] sm:text-[11px] font-medium text-white/85 hover:text-white transition-colors"
            >
              <span>{isFr ? "Personnaliser" : "Explore full"}</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          {/* Phone + Prev/Next Controls + 4 Bespoke Ornaments */}
          <div
            className="relative flex items-center justify-center gap-4 sm:gap-7 w-full"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              if (Math.abs(delta) > 48) {
                if (delta < 0) goNext();
                else goPrev();
              }
              touchStartX.current = null;
            }}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label={isFr ? "Modèle précédent" : "Previous template"}
              className="relative z-40 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#3E1820] border border-white/25 flex items-center justify-center transition-all shadow-md cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <div className="relative inline-flex items-center justify-center">
              {/* Top-left: Engraved Swan */}
              <img
                src="/image/swan.png"
                alt=""
                aria-hidden="true"
                decoding="async"
                className="pointer-events-none select-none absolute -top-7 -left-8 xs:-top-8 xs:-left-10 sm:-top-11 sm:-left-14 z-30 w-[56px] xs:w-[64px] sm:w-[92px] h-auto -rotate-[6deg] drop-shadow-[0_14px_24px_rgba(0,0,0,0.34)]"
              />

              {/* Top-right: Gold Venetian Masquerade Mask */}
              <img
                src="/image/face.png"
                alt=""
                aria-hidden="true"
                decoding="async"
                className="pointer-events-none select-none absolute -top-7 -right-7 xs:-top-8 xs:-right-9 sm:-top-11 sm:-right-14 z-30 w-[56px] xs:w-[64px] sm:w-[90px] h-auto rotate-[10deg] drop-shadow-[0_14px_24px_rgba(0,0,0,0.36)]"
              />

              {/* Bottom-left: Burgundy Lace Bow */}
              <img
                src="/image/bow.png"
                alt=""
                aria-hidden="true"
                decoding="async"
                className="pointer-events-none select-none absolute -bottom-5 -left-8 xs:-bottom-6 xs:-left-10 sm:-bottom-8 sm:-left-14 z-30 w-[64px] xs:w-[74px] sm:w-[104px] h-auto -rotate-[12deg] drop-shadow-[0_12px_22px_rgba(0,0,0,0.42)]"
              />

              {/* Bottom-right: Crimson Folding Hand Fan */}
              <img
                src="/image/fan.png"
                alt=""
                aria-hidden="true"
                decoding="async"
                className="pointer-events-none select-none absolute -bottom-4 -right-9 xs:-bottom-5 xs:-right-11 sm:-bottom-6 sm:-right-16 z-30 w-[72px] xs:w-[82px] sm:w-[116px] h-auto rotate-[10deg] drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
              />

              <RealisticIPhone
                size="hero"
                variant="black-titanium"
                dynamicIslandSize="lg"
                className="relative z-20 w-[200px] xs:w-[220px] sm:w-[268px] md:w-[286px] aspect-[9/19.2]"
              >
                {viewMode === "live" ? (
                  <iframe
                    key={`${currentTemplate.id}-${currentIframeSrc}`}
                    id="hero-template-iframe"
                    src={currentIframeSrc}
                    onLoad={handleIframeLoad}
                    className="w-full h-full border-0 block bg-white"
                    title={`${currentTemplate.name} Interactive Wedding Invitation`}
                  />
                ) : (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setViewMode("live")}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setViewMode("live");
                      }
                    }}
                    className="relative w-full h-full cursor-pointer group"
                  >
                    {activeIndex === 0 ? (
                      <picture>
                        <source srcSet="/image/hero/lace-bow-invitation.webp" type="image/webp" />
                        <img
                          src="/image/hero/lace-bow-invitation.jpg"
                          alt="Mother of Pearl silk & lace cover"
                          fetchPriority="high"
                          decoding="async"
                          className="w-full h-full object-cover block"
                        />
                      </picture>
                    ) : (
                      <TemplatePhoneArt tpl={currentTemplate} />
                    )}
                    <div className="absolute inset-x-0 bottom-8 sm:bottom-10 flex justify-center pointer-events-none">
                      <span className="bg-white/95 text-[#3E1820] text-[9px] sm:text-[9.5px] font-bold uppercase tracking-[0.14em] px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full shadow-lg">
                        {isFr ? "Toucher pour explorer →" : "Tap to explore live →"}
                      </span>
                    </div>
                  </div>
                )}
              </RealisticIPhone>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label={isFr ? "Modèle suivant" : "Next template"}
              className="relative z-40 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#3E1820] border border-white/25 flex items-center justify-center transition-all shadow-md cursor-pointer shrink-0"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Explorable Template Selector Pills below iPhone (4 real templates) */}
          <div className="mt-7 sm:mt-9 flex flex-col items-center gap-2 w-full max-w-[440px]">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {EXPLORABLE_TEMPLATES.map((tpl, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleSelectIndex(idx)}
                    className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10.5px] sm:text-[11px] font-medium transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-white text-[#3E1820] border-white shadow-sm font-semibold"
                        : "bg-white/10 text-white/85 border-white/20 hover:bg-white/20 hover:text-white"
                    }`}
                  >
                    {tpl.name}
                  </button>
                );
              })}
            </div>
            <p className="text-[10.5px] sm:text-[11px] text-white/70 text-center">
              {isFr
                ? "Faites défiler dans l'iPhone ou changez de modèle ci-dessus"
                : "Scroll inside the iPhone or switch designs above to explore"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
