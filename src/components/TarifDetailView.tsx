"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, CheckCircle2, Star } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { LivePhonePreview } from "@/components/LivePhonePreview";
import {
  TARIF_DETAILS,
  TARIF_ORDER,
  TarifDetailConfig,
  TarifSlug,
} from "@/data/tarifDetails";

interface TarifDetailViewProps {
  activeSlug: TarifSlug;
}

export function TarifDetailView({ activeSlug }: TarifDetailViewProps) {
  const { language } = useLanguage();
  const router = useRouter();
  const isFr = language === "fr";

  const tarif: TarifDetailConfig =
    TARIF_DETAILS[activeSlug] || TARIF_DETAILS.essential;

  const planName = isFr ? tarif.nameFr : tarif.nameEn;
  const tierBadge = isFr ? tarif.tierBadgeFr : tarif.tierBadgeEn;
  const category = isFr ? tarif.categoryFr : tarif.categoryEn;
  const subtitle = isFr ? tarif.subtitleFr : tarif.subtitleEn;
  const ratingText = isFr ? tarif.ratingTextFr : tarif.ratingTextEn;
  const deliveryNote = isFr ? tarif.deliveryNoteFr : tarif.deliveryNoteEn;
  const ctaLabel = isFr ? tarif.ctaLabelFr : tarif.ctaLabelEn;
  const secondaryLabel = isFr
    ? tarif.secondaryLinkLabelFr
    : tarif.secondaryLinkLabelEn;
  const guarantees = isFr ? tarif.guaranteesFr : tarif.guaranteesEn;
  const previewBadge = isFr ? tarif.previewBadgeFr : tarif.previewBadgeEn;
  const everythingHeading = isFr
    ? tarif.everythingHeadingFr
    : tarif.everythingHeadingEn;
  const whoItsFor = isFr ? tarif.whoItsForFr : tarif.whoItsForEn;
  const inEveryPlan = isFr ? tarif.inEveryPlanFr : tarif.inEveryPlanEn;
  const formattedPrice = isFr ? `${tarif.price}€` : `€${tarif.price}`;

  return (
    <div className="bg-white text-[#221D1C] w-full">
      {/* MAIN CONTAINER */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 pt-8 pb-20">
        {/* TOP BAR: Breadcrumb + Plan Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[#7A7571]"
          >
            <Link
              href="/pricing"
              className="hover:text-[#5C2C35] transition-colors"
            >
              {isFr ? "Tarifs" : "Plans"}
            </Link>
            <span>/</span>
            <span className="text-[#221D1C] font-medium">{planName}</span>
          </nav>

          {/* Plan Switcher Tabs across all 4 Tarif pages */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#F7F3ED] p-1 rounded-full border border-[#E6DFD5] w-fit">
            {TARIF_ORDER.map((slug) => {
              const item = TARIF_DETAILS[slug];
              const isActive = slug === tarif.slug;
              const itemName = isFr ? item.nameFr : item.nameEn;
              const itemPrice = isFr ? `${item.price}€` : `€${item.price}`;
              return (
                <Link
                  key={slug}
                  href={`/pricing/${slug}`}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    isActive
                      ? "bg-[#5C2C35] text-white shadow-sm"
                      : "text-[#5C2C35]/80 hover:text-[#5C2C35] hover:bg-white/70"
                  }`}
                >
                  <span>{itemName}</span>
                  <span
                    className={`text-[10px] ${
                      isActive ? "text-white/80" : "text-[#7A7571]"
                    }`}
                  >
                    {itemPrice}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* SECTION 1: HERO (2-COLUMN EDITORIAL LAYOUT) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-20">
          {/* LEFT COLUMN: Plan Header, Price, CTA, Guarantees */}
          <motion.div
            key={tarif.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            {/* Tier Pill + Category Label */}
            <div className="flex items-center gap-3 mb-5">
              <span className="border border-[#D4C4B7] rounded-full px-3 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#5C2C35]">
                {tierBadge}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A7571]">
                {category}
              </span>
            </div>

            {/* Big Editorial Italic Serif Title */}
            <h1
              style={{ fontFamily: "var(--font-display)" }}
              className="text-3xl sm:text-5xl md:text-[4rem] italic font-normal text-[#221D1C] leading-[1.05] tracking-tight"
            >
              {planName}
            </h1>

            {/* Subtitle */}
            <p className="mt-4 text-sm sm:text-[15px] text-[#5F5854] leading-relaxed max-w-md">
              {subtitle}
            </p>

            {/* Rating */}
            <div className="mt-5 flex items-center gap-2 text-xs text-[#7A7571]">
              <div className="flex items-center gap-0.5 text-[#C9A56B]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 fill-[#C9A56B] text-[#C9A56B]"
                  />
                ))}
              </div>
              <span className="font-medium text-[#221D1C]">{ratingText}</span>
            </div>

            {/* Price & Turnaround */}
            <div className="mt-7">
              <div
                style={{ fontFamily: "var(--font-display)" }}
                className="text-4xl sm:text-[3.5rem] font-normal text-[#221D1C] leading-none tracking-tight"
              >
                {formattedPrice}
              </div>
              <p className="mt-2 text-xs text-[#7A7571]">{deliveryNote}</p>
            </div>

            {/* Primary CTA & Secondary Link */}
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => router.push(tarif.ctaHref)}
                className="bg-[#5C2C35] hover:bg-[#4A2229] text-white px-8 py-3.5 rounded-full text-[11px] font-bold uppercase tracking-[0.16em] transition-all shadow-sm hover:shadow-md active:scale-[0.98] cursor-pointer border-0"
              >
                {ctaLabel}
              </button>

              <Link
                href={tarif.secondaryHref}
                className="text-xs sm:text-[13px] text-[#221D1C] underline underline-offset-4 decoration-[#D4C4B7] hover:decoration-[#5C2C35] transition-colors font-medium"
              >
                {secondaryLabel}
              </Link>
            </div>

            {/* 3 Trust Guarantees */}
            <ul className="mt-8 space-y-2.5">
              {guarantees.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-xs text-[#7A7571]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#B89B78] shrink-0 stroke-[1.75]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* RIGHT COLUMN: Warm Stationery Card with Phone Mockup */}
          <motion.div
            key={`${tarif.slug}-preview`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="relative bg-[#EAE4DC] rounded-[1.5rem] sm:rounded-[1.75rem] p-5 sm:p-10 min-h-[390px] sm:min-h-[520px] flex flex-col items-center justify-center overflow-hidden shadow-sm border border-[#DFD7CB]">
              {/* Subtle stationery props around the phone */}
              <img
                src="/demos/template_3/assets/envelope.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="pointer-events-none select-none hidden sm:block absolute top-7 left-7 w-24 h-auto opacity-85 -rotate-6 drop-shadow-md rounded-sm"
              />
              <img
                src="/demos/template_3/assets/flower.png"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="pointer-events-none select-none hidden sm:block absolute bottom-10 left-6 w-24 h-auto opacity-80 rotate-12 drop-shadow-sm"
              />
              <img
                src="/image/wedding-wax-seal.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="pointer-events-none select-none hidden sm:block absolute right-6 top-1/2 -translate-y-1/2 w-20 h-20 object-cover rounded-full opacity-90 shadow-md border-2 border-white/60"
              />

              {/* Centered Realistic iPhone Mockup */}
              <div className="relative z-10 w-[min(66vw,244px)] aspect-[9/19.2] rounded-[2.4rem] sm:rounded-[2.6rem] bg-[#161413] p-[6px] sm:p-[7px] shadow-[0_28px_55px_-14px_rgba(34,29,28,0.38)]">
                {/* Inner Screen */}
                <div className="relative w-full h-full bg-white rounded-[2.2rem] overflow-hidden">
                  {/* Dynamic Island */}
                  <div className="absolute top-[9px] left-1/2 -translate-x-1/2 w-[74px] h-[19px] bg-black rounded-full z-30 flex items-center justify-end pr-2">
                    <div className="w-[6px] h-[6px] rounded-full bg-[#1C1C1E]" />
                  </div>

                  <LivePhonePreview
                    demoUrl={tarif.previewDemoUrl}
                    fallbackImage={tarif.previewImage}
                    alt={`${planName} preview`}
                  />
                </div>
              </div>

              {/* Bottom Pill Badge */}
              <div className="relative z-20 -mt-4 bg-[#FBF9F6] border border-[#E6DFD5] px-5 py-2 rounded-full shadow-md">
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-[#221D1C]">
                  {previewBadge}
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION 2: EVERYTHING [PLAN] INCLUDES + SPECIFICATIONS */}
        <section
          id="details"
          className="pt-16 pb-16 border-t border-[#E6DFD5] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* LEFT COLUMN: Title + "WHO IT'S FOR" Box */}
          <div className="lg:col-span-4">
            <div className="border-t border-[#5C2C35]/70 pt-3 mb-5 flex items-center justify-between text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] text-[#5C2C35]">
              <span>{planName}</span>
              <span className="text-[#7A7571] font-semibold">{category}</span>
            </div>

            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="text-3xl sm:text-[2.65rem] italic font-normal text-[#221D1C] leading-[1.08] tracking-tight"
            >
              {everythingHeading}
            </h2>

            {/* WHO IT'S FOR Card */}
            <div className="mt-8 bg-[#F7F3ED] border border-[#E6DFD5] rounded-2xl p-6">
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#5C2C35] block mb-2.5">
                {isFr ? "POUR QUI EST CETTE FORMULE" : "WHO IT'S FOR"}
              </span>
              <p
                style={{ fontFamily: "var(--font-accent)" }}
                className="italic text-lg sm:text-[1.15rem] text-[#3A3230] leading-relaxed"
              >
                {whoItsFor}
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: 2x2 Numbered Grid + Specification Rows + In Every Plan */}
          <div className="lg:col-span-8">
            {/* 2x2 Numbered Grid (01 - 04) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
              {tarif.highlights.map((item) => (
                <div
                  key={item.number}
                  className="border-t border-[#E6DFD5] py-5 flex items-start gap-4"
                >
                  <span
                    style={{ fontFamily: "var(--font-accent)" }}
                    className="text-sm font-medium text-[#B89B78] pt-0.5 shrink-0"
                  >
                    {item.number}
                  </span>
                  <p
                    style={{ fontFamily: "var(--font-accent)" }}
                    className="text-lg sm:text-[1.2rem] text-[#221D1C] leading-snug font-normal"
                  >
                    {isFr ? item.fr : item.en}
                  </p>
                </div>
              ))}
            </div>

            {/* Specification Rows */}
            <div className="mt-8 border-t border-[#E6DFD5]">
              {tarif.specs.map((row) => (
                <div
                  key={row.labelEn}
                  className="border-b border-[#E6DFD5] py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-4 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7A7571]">
                    {isFr ? row.labelFr : row.labelEn}
                  </span>
                  <span className="sm:col-span-8 text-sm text-[#221D1C]">
                    {isFr ? row.valueFr : row.valueEn}
                  </span>
                </div>
              ))}
            </div>

            {/* IN EVERY PLAN Row */}
            <div className="pt-7">
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#5C2C35] block mb-3">
                {isFr ? "DANS CHAQUE FORMULE" : "IN EVERY PLAN"}
              </span>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5F5854]">
                {inEveryPlan.map((feature) => (
                  <span key={feature} className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#B89B78]" />
                    <span>{feature}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: EXPLORE ALL TARIFS AT A GLANCE */}
        <section
          id="compare"
          className="pt-14 pb-8 border-t border-[#E6DFD5]"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#5C2C35] block mb-2">
                {isFr ? "TOUTES NOS FORMULES" : "ALL PLANS & PRICING"}
              </span>
              <h3
                style={{ fontFamily: "var(--font-display)" }}
                className="text-2xl sm:text-3xl italic font-normal text-[#221D1C]"
              >
                {isFr
                  ? "Comparer les autres tarifs"
                  : "Explore our other plans"}
              </h3>
            </div>
            <Link
              href="/templates"
              className="text-xs text-[#5C2C35] underline underline-offset-4 decoration-[#D4C4B7] hover:decoration-[#5C2C35] font-medium"
            >
              {isFr ? "Voir la galerie de modèles →" : "Browse template gallery →"}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TARIF_ORDER.map((slug) => {
              const p = TARIF_DETAILS[slug];
              const isCurrent = slug === tarif.slug;
              const pName = isFr ? p.nameFr : p.nameEn;
              const pPrice = isFr ? `${p.price}€` : `€${p.price}`;
              const pCat = isFr ? p.categoryFr : p.categoryEn;
              const pSub = isFr ? p.subtitleFr : p.subtitleEn;

              return (
                <Link
                  key={slug}
                  href={`/pricing/${slug}`}
                  className={`group rounded-2xl p-5 border transition-all flex flex-col justify-between ${
                    isCurrent
                      ? "bg-[#F7F3ED] border-[#5C2C35]/50 shadow-sm"
                      : "bg-white border-[#E6DFD5] hover:border-[#C9A56B] hover:bg-[#FBF9F6]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#7A7571]">
                        {pCat}
                      </span>
                      {isCurrent && (
                        <span className="text-[8px] font-bold uppercase tracking-widest bg-[#5C2C35] text-white px-2 py-0.5 rounded-full">
                          {isFr ? "Actuel" : "Current"}
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h4
                        style={{ fontFamily: "var(--font-display)" }}
                        className="text-2xl italic font-normal text-[#221D1C]"
                      >
                        {pName}
                      </h4>
                      <span
                        style={{ fontFamily: "var(--font-display)" }}
                        className="text-xl text-[#5C2C35]"
                      >
                        {pPrice}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-[#7A7571] line-clamp-2 leading-relaxed">
                      {pSub}
                    </p>
                  </div>
                  <span className="mt-4 text-[10px] font-bold uppercase tracking-widest text-[#5C2C35] group-hover:translate-x-0.5 transition-transform inline-block">
                    {isFr ? "Découvrir →" : "View plan →"}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      {/* FLOATING BOTTOM-LEFT STICKY PILL (Clears Bottom-Right Wedding Assistant Launcher) */}
      <div className="fixed bottom-5 left-5 z-40 hidden sm:flex items-center gap-4 bg-[#FBF9F6]/95 backdrop-blur-md border border-[#D4C4B7] rounded-full pl-5 pr-2 py-1.5 shadow-xl">
        <span className="text-xs font-medium text-[#7A7571] whitespace-nowrap">
          {planName} &middot;{" "}
          <strong className="text-[#221D1C] font-semibold">
            {formattedPrice}
          </strong>
        </span>
        <button
          type="button"
          onClick={() => router.push(tarif.ctaHref)}
          className="bg-[#5C2C35] hover:bg-[#4A2229] text-white px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] transition-colors cursor-pointer border-0 whitespace-nowrap"
        >
          {ctaLabel}
        </button>
      </div>
    </div>
  );
}

export default TarifDetailView;
