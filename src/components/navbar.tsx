"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ChevronDown, Gift, Globe, Menu, X, Check, Copy } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

type DropdownKey = "invitations" | "pricing" | "features" | "help" | null;

interface DropdownItem {
  labelEn: string;
  labelFr: string;
  href: string;
  badge?: string;
}

interface DropdownConfig {
  key: Exclude<DropdownKey, null>;
  labelEn: string;
  labelFr: string;
  eyebrowEn: string;
  eyebrowFr: string;
  items: DropdownItem[];
}

const DROPDOWNS: DropdownConfig[] = [
  {
    key: "invitations",
    labelEn: "Invitations",
    labelFr: "Invitations",
    eyebrowEn: "For your wedding",
    eyebrowFr: "Pour votre mariage",
    items: [
      {
        labelEn: "Wedding invitations",
        labelFr: "Faire-part de mariage",
        href: "/#templates",
      },
      {
        labelEn: "Save the Dates",
        labelFr: "Save the Dates",
        href: "/#save-the-dates",
      },
      {
        labelEn: "3D Pop-Up Save the Dates",
        labelFr: "Save the Dates Pop-Up 3D",
        href: "/#save-the-dates?mode=3d",
        badge: "NEW",
      },
    ],
  },
  {
    key: "pricing",
    labelEn: "Plans & pricing",
    labelFr: "Formules & tarifs",
    eyebrowEn: "Transparent one-time pricing",
    eyebrowFr: "Tarif unique sans abonnement",
    items: [
      {
        labelEn: "Compare all plans",
        labelFr: "Comparer les formules",
        href: "/pricing",
      },
      {
        labelEn: "Essential — €175",
        labelFr: "Essentiel — 175 €",
        href: "/pricing/essential",
      },
      {
        labelEn: "Premium — €575",
        labelFr: "Premium — 575 €",
        href: "/pricing/premium",
        badge: "POPULAR",
      },
      {
        labelEn: "Excellence — €975",
        labelFr: "Excellence — 975 €",
        href: "/pricing/excellence",
      },
    ],
  },
  {
    key: "features",
    labelEn: "Features",
    labelFr: "Fonctionnalités",
    eyebrowEn: "Included in every invitation",
    eyebrowFr: "Inclus dans chaque création",
    items: [
      {
        labelEn: "Interactive envelope & music",
        labelFr: "Enveloppe interactive & musique",
        href: "/#how-it-works",
      },
      {
        labelEn: "Essential vs Premium",
        labelFr: "Essentiel vs Premium",
        href: "/#essential-vs-premium",
      },
      {
        labelEn: "Paper vs Digital comparison",
        labelFr: "Papier vs Numérique",
        href: "/#the-difference",
      },
      {
        labelEn: "RSVP & guest dashboard",
        labelFr: "Tableau de bord RSVP",
        href: "/dashboard",
      },
    ],
  },
  {
    key: "help",
    labelEn: "Help",
    labelFr: "Aide",
    eyebrowEn: "Guidance & support",
    eyebrowFr: "Accompagnement & FAQ",
    items: [
      {
        labelEn: "How it works",
        labelFr: "Comment ça marche",
        href: "/#how-it-works",
      },
      {
        labelEn: "Frequently asked questions",
        labelFr: "Questions fréquentes",
        href: "/#faq",
      },
      {
        labelEn: "Couple reviews (4.9/5)",
        labelFr: "Avis des mariés (4.9/5)",
        href: "/reviews",
      },
      {
        labelEn: "Bespoke concierge",
        labelFr: "Conciergerie sur-mesure",
        href: "/design/custom",
      },
    ],
  },
];

/** Engraved vintage Cherub / Cupid emblem matching Reference Images 4 & 5 */
function CherubEmblem() {
  return (
    <svg
      viewBox="0 0 64 52"
      className="w-8 h-7 text-[#6A2B36] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Left Wing */}
      <path d="M27 18C20 11 11 10 7 15c5 1 8 3 10 6-4 0-7 2-8 5 4 1 8 0 11-2-2 2-3 5-2 7 3-1 6-4 8-7" />
      {/* Right Wing */}
      <path d="M38 18c6-7 15-8 19-3-5 1-8 3-10 6 4 0 7 2 8 5-4 1-8 0-11-2 2 2 3 5 2 7-3-1-6-4-8-7" />
      {/* Head & Curls */}
      <circle cx="32.5" cy="14" r="4.5" />
      <path d="M29.5 11.5c1-2 5-2 6 0" />
      {/* Torso & Draped Scarf */}
      <path d="M28 20c0 6 2 11 4.5 15.5 2.5-4.5 4.5-9.5 4.5-15.5" />
      <path d="M26 24c-2 4-4 7-3 11 2-1 4-3 5-5" />
      <path d="M39 24c2 4 4 7 3 11-2-1-4-3-5-5" />
      {/* Envelope Held in Hands */}
      <rect x="20" y="21" width="11" height="8" rx="1" transform="rotate(-14 25 25)" fill="#FAF6F6" />
      <path d="M20.5 22l5.2 3.4 4.8-3.5" />
      <path d="M25.3 25.3c.4-.5 1.1-.4 1.3.1.2.6-.7 1.3-1.2 1.7-.5-.4-1.3-1.1-1.1-1.7.2-.5.8-.6 1-.1z" fill="#6A2B36" stroke="none" />
      {/* Legs */}
      <path d="M30 35c-1 4-3 8-5 11" />
      <path d="M35 35c1 4 3 8 5 11" />
    </svg>
  );
}

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const isFr = language === "fr";

  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileLangMenuOpen, setMobileLangMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>("invitations");
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);
  const langDropdownRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let mounted = true;
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (mounted && data && data.user) {
          setIsSignedIn(true);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
    setLangMenuOpen(false);
    setMobileLangMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setLangMenuOpen(false);
        setMobileLangMenuOpen(false);
        setMobileOpen(false);
        setShowGiftModal(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
        setLangMenuOpen(false);
      } else if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const openMenu = (key: Exclude<DropdownKey, null>) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setActiveDropdown(key);
  };

  const scheduleCloseMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setActiveDropdown(null), 160);
  };

  const handleNavTarget = (href: string, e: React.MouseEvent) => {
    setActiveDropdown(null);
    setMobileOpen(false);

    if (href.startsWith("/#")) {
      const [hashPart, queryPart] = href.slice(2).split("?");
      if (pathname === "/") {
        e.preventDefault();
        if (queryPart === "mode=3d") {
          window.dispatchEvent(new CustomEvent("set-std-mode", { detail: "3d" }));
        } else if (hashPart === "save-the-dates") {
          window.dispatchEvent(new CustomEvent("set-std-mode", { detail: "limited" }));
        }
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        e.preventDefault();
        router.push(href);
      }
    }
  };

  const activeConfig = DROPDOWNS.find((d) => d.key === activeDropdown);

  const handleCopyCode = () => {
    try {
      navigator.clipboard.writeText("SUMMER15");
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <>
      <header
        ref={navRef}
        onMouseLeave={scheduleCloseMenu}
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#EAE0E2]"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-[66px] flex items-center justify-between gap-4">
          {/* LEFT: Cherub Brand + Wordmark + Navigation Dropdowns */}
          <div className="flex items-center gap-6 lg:gap-10">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-[#3F3537] hover:opacity-85 transition-opacity shrink-0"
              aria-label="The Digital Yes Home"
            >
              <CherubEmblem />
              <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#4B3F42] hidden sm:inline-block">
                THE DIGITAL YES
              </span>
            </Link>

            {/* Desktop Dropdown Triggers (Exact 4 items from References 4 & 5) */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 xl:gap-8">
              {DROPDOWNS.map((menu) => {
                const isOpen = activeDropdown === menu.key;
                return (
                  <button
                    key={menu.key}
                    type="button"
                    onMouseEnter={() => openMenu(menu.key)}
                    onClick={() => setActiveDropdown(isOpen ? null : menu.key)}
                    aria-expanded={isOpen}
                    className={`group flex items-center gap-1.5 text-[13.5px] font-normal transition-colors bg-transparent border-0 py-2 cursor-pointer ${
                      isOpen ? "text-[#5C1E2B]" : "text-[#4D4244] hover:text-[#5C1E2B]"
                    }`}
                  >
                    <span>{isFr ? menu.labelFr : menu.labelEn}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#5C1E2B]" : "text-[#7A6F72] group-hover:text-[#5C1E2B]"
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* RIGHT: Today's gift, EN · EUR, Sign in, Buy now (Exact Reference 4 controls) */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6">
            {/* Today's gift button */}
            <button
              type="button"
              onClick={() => {
                setActiveDropdown(null);
                setShowGiftModal(true);
              }}
              className="inline-flex items-center gap-2 rounded-[8px] border border-[#3E3537]/65 bg-white/80 hover:bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#292123] transition-colors cursor-pointer"
            >
              <span className="relative inline-flex items-center">
                <Gift className="w-3.5 h-3.5 text-[#292123]" strokeWidth={1.75} />
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#D93848] ring-1 ring-white" />
              </span>
              <span>{isFr ? "Cadeau du jour" : "Today's gift"}</span>
            </button>

            {/* Language Selector Dropdown (English & French only) */}
            <div ref={langDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setActiveDropdown(null);
                  setLangMenuOpen((v) => !v);
                }}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
                aria-label={isFr ? "Choisir la langue" : "Select language"}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD1D5] bg-white/85 hover:bg-white px-3 py-1.5 text-[11.5px] font-semibold tracking-[0.04em] text-[#5C1E2B] transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#5C1E2B]" strokeWidth={1.75} />
                <span>{isFr ? "Français" : "English"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#7A6F72] transition-transform duration-200 ${
                    langMenuOpen ? "rotate-180 text-[#5C1E2B]" : ""
                  }`}
                  strokeWidth={1.75}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label={isFr ? "Options de langue" : "Language options"}
                  className="absolute right-0 mt-2 w-[176px] rounded-[14px] border border-[#E6DCE0] bg-white p-1.5 shadow-[0_18px_40px_rgba(32,12,18,0.14)] z-[80]"
                >
                  {(
                    [
                      { code: "en", label: "English", tag: "EN" },
                      { code: "fr", label: "Français", tag: "FR" },
                    ] as const
                  ).map((opt) => {
                    const selected = language === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setLanguage(opt.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between rounded-[10px] px-3 py-2 text-left text-[12.5px] transition-colors border-0 cursor-pointer ${
                          selected
                            ? "bg-[#F7F1F3] text-[#5C1E2B] font-semibold"
                            : "bg-white text-[#3E3436] hover:bg-[#FAF7F5] font-medium"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-[10px] font-bold tracking-[0.08em] text-[#8E7D82]">
                            {opt.tag}
                          </span>
                          <span>{opt.label}</span>
                        </span>
                        {selected && <Check className="w-3.5 h-3.5 text-[#5C1E2B]" strokeWidth={2.2} />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Sign in / Dashboard */}
            <Link
              href={isSignedIn ? "/dashboard" : "/login"}
              className="text-[13px] font-medium text-[#3E3436] hover:text-[#5C1E2B] transition-colors whitespace-nowrap"
            >
              {isSignedIn ? (isFr ? "Mon espace" : "Dashboard") : isFr ? "Connexion" : "Sign in"}
            </Link>

            {/* Buy now burgundy pill */}
            <Link
              href="/templates"
              className="bg-[#5C1E2B] hover:bg-[#481520] text-white rounded-full px-5 py-2.5 text-[12.5px] font-semibold tracking-[0.01em] transition-all shadow-sm hover:shadow-md whitespace-nowrap"
            >
              {isFr ? "Commander" : "Buy now"}
            </Link>
          </div>

          {/* Mobile Right Quick Controls + Hamburger */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              type="button"
              onClick={() => setShowGiftModal(true)}
              aria-label={isFr ? "Cadeau du jour" : "Today's gift"}
              className="relative p-2 rounded-lg border border-[#D8CDD0] bg-white/80 text-[#292123] cursor-pointer"
            >
              <Gift className="w-4 h-4" strokeWidth={1.75} />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#D93848]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="p-2 text-[#292123] bg-transparent border-0 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* DESKTOP EDITORIAL DROPDOWN PANEL (Solid White with Crisp Contrast) */}
        {activeConfig && (
          <div
            onMouseEnter={() => openMenu(activeConfig.key)}
            onMouseLeave={scheduleCloseMenu}
            className="hidden lg:block absolute left-0 right-0 top-[66px] bg-white border-b border-[#E5DADC] shadow-[0_24px_50px_-12px_rgba(32,12,18,0.14)] z-50"
          >
            <div className="max-w-[1380px] mx-auto px-12 py-10 pl-[230px] xl:pl-[260px]">
              <p className="text-[12px] font-medium text-[#7A6E6B] mb-4">
                {isFr ? activeConfig.eyebrowFr : activeConfig.eyebrowEn}
              </p>
              <ul className="flex flex-col gap-3.5">
                {activeConfig.items.map((item) => (
                  <li key={item.labelEn}>
                    <Link
                      href={item.href}
                      onClick={(e) => handleNavTarget(item.href, e)}
                      className="inline-flex items-center gap-3 font-serif text-[28px] xl:text-[31px] font-normal text-[#1F181A] hover:text-[#5C1E2B] transition-colors leading-[1.2]"
                    >
                      <span>{isFr ? item.labelFr : item.labelEn}</span>
                      {item.badge && (
                        <span className="bg-[#5C1E2B] text-white font-sans text-[9px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full align-middle">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* MOBILE & TABLET DRAWER */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-[#EAE0E2] px-5 py-5 max-h-[82vh] overflow-y-auto shadow-xl">
            <div className="divide-y divide-[#ECE3E5]">
              {DROPDOWNS.map((menu) => {
                const isExpanded = mobileAccordion === menu.key;
                return (
                  <div key={menu.key} className="py-3">
                    <button
                      type="button"
                      onClick={() => setMobileAccordion(isExpanded ? null : menu.key)}
                      className="w-full flex items-center justify-between text-left text-[15px] font-medium text-[#2A2224] bg-transparent border-0 py-1 cursor-pointer"
                    >
                      <span>{isFr ? menu.labelFr : menu.labelEn}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180 text-[#5C1E2B]" : "text-[#7A6F72]"}`}
                      />
                    </button>
                    {isExpanded && (
                      <div className="mt-2.5 pl-2 flex flex-col gap-2.5">
                        <span className="text-[11px] text-[#8D807D]">
                          {isFr ? menu.eyebrowFr : menu.eyebrowEn}
                        </span>
                        {menu.items.map((item) => (
                          <Link
                            key={item.labelEn}
                            href={item.href}
                            onClick={(e) => handleNavTarget(item.href, e)}
                            className="inline-flex items-center gap-2 font-serif text-[22px] text-[#251E20] hover:text-[#5C1E2B] py-0.5"
                          >
                            <span>{isFr ? item.labelFr : item.labelEn}</span>
                            {item.badge && (
                              <span className="bg-[#5C1E2B] text-white font-sans text-[8px] font-bold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full">
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-[#E6DCE0] flex flex-wrap items-center justify-between gap-3">
              {/* Mobile Language Dropdown (English & French only) */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMobileLangMenuOpen((v) => !v)}
                  aria-expanded={mobileLangMenuOpen}
                  aria-haspopup="listbox"
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.04em] text-[#5C1E2B] bg-white border border-[#DFD2D5] rounded-full px-3.5 py-2 cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{isFr ? "Français" : "English"}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      mobileLangMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {mobileLangMenuOpen && (
                  <div
                    role="listbox"
                    className="absolute left-0 bottom-full mb-2 w-[172px] rounded-[14px] border border-[#E6DCE0] bg-white p-1.5 shadow-[0_14px_34px_rgba(32,12,18,0.16)] z-[80]"
                  >
                    {(
                      [
                        { code: "en", label: "English", tag: "EN" },
                        { code: "fr", label: "Français", tag: "FR" },
                      ] as const
                    ).map((opt) => {
                      const selected = language === opt.code;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onClick={() => {
                            setLanguage(opt.code);
                            setMobileLangMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between rounded-[10px] px-3 py-2 text-left text-[12.5px] border-0 cursor-pointer ${
                            selected
                              ? "bg-[#F7F1F3] text-[#5C1E2B] font-semibold"
                              : "bg-white text-[#3E3436] hover:bg-[#FAF7F5] font-medium"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className="text-[10px] font-bold tracking-[0.08em] text-[#8E7D82]">
                              {opt.tag}
                            </span>
                            <span>{opt.label}</span>
                          </span>
                          {selected && <Check className="w-3.5 h-3.5 text-[#5C1E2B]" strokeWidth={2.2} />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href={isSignedIn ? "/dashboard" : "/login"}
                  onClick={() => setMobileOpen(false)}
                  className="text-[13px] font-medium text-[#3E3436] px-2 py-2"
                >
                  {isSignedIn ? (isFr ? "Mon espace" : "Dashboard") : isFr ? "Connexion" : "Sign in"}
                </Link>
                <Link
                  href="/templates"
                  onClick={() => setMobileOpen(false)}
                  className="bg-[#5C1E2B] text-white rounded-full px-5 py-2.5 text-[12.5px] font-semibold"
                >
                  {isFr ? "Commander" : "Buy now"}
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* TODAY'S GIFT MODAL */}
      {showGiftModal && (
        <div
          className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowGiftModal(false)}
        >
          <div
            className="bg-[#FAF7F3] border border-[#E5DDD4] rounded-2xl max-w-md w-full p-7 shadow-2xl relative text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowGiftModal(false)}
              aria-label="Close"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white border border-[#E5DDD4] flex items-center justify-center text-[#5A504C] hover:text-[#221D1C] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-full bg-[#5C1E2B]/10 text-[#5C1E2B] flex items-center justify-center mx-auto mb-4">
              <Gift className="w-6 h-6" />
            </div>

            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5C1E2B]">
              {isFr ? "OFFRE DU JOUR" : "TODAY'S GIFT"}
            </span>
            <h3 className="font-serif italic text-3xl text-[#221D1C] mt-1">
              {isFr ? "15€ offerts + Save the Date" : "€15 Off + Free Save the Date"}
            </h3>
            <p className="text-xs text-[#6B615E] leading-relaxed mt-3">
              {isFr
                ? "Utilisez le code ci-dessous lors de votre commande, et recevez votre Save the Date offert avec la formule Premium."
                : "Apply this seasonal code at checkout for €15 off your wedding invitation, plus a complimentary Save the Date with Premium."}
            </p>

            <div className="mt-5 flex items-center justify-between bg-white border border-dashed border-[#5C1E2B]/40 rounded-xl px-4 py-3">
              <span className="font-mono text-sm font-bold tracking-[0.18em] text-[#5C1E2B]">
                SUMMER15
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C1E2B] bg-[#FAF6F1] hover:bg-[#F2EAE0] px-3 py-1.5 rounded-lg border-0 cursor-pointer transition-colors"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? (isFr ? "Copié" : "Copied") : isFr ? "Copier" : "Copy"}</span>
              </button>
            </div>

            <Link
              href="/templates"
              onClick={() => setShowGiftModal(false)}
              className="mt-5 block w-full bg-[#5C1E2B] hover:bg-[#481520] text-white rounded-full py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors"
            >
              {isFr ? "Explorer les modèles" : "Explore designs →"}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
