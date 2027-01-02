"use client";

import { usePathname, useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import { LimitModal } from "./limit-modal";
import { useLanguage } from "@/lib/LanguageContext";

export function StickyCTA() {
  const pathname = usePathname();
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 200);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleStartDesigning = (e: React.MouseEvent) => {
    e.preventDefault();
    router.push("/templates");
  };

  if (
    pathname === "/design" ||
    pathname?.startsWith("/pricing") ||
    pathname?.startsWith("/templates/") ||
    pathname?.startsWith("/admin")
  ) {
    return null;
  }

  return (
    <>
      <div
        className={`fixed bottom-5 left-4 sm:left-6 z-40 max-w-[calc(100vw-6.5rem)] transition-all duration-300 ${
          isVisible
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-6 pointer-events-none"
        }`}
      >
        <button
          onClick={handleStartDesigning}
          className="bg-white/95 backdrop-blur-md hover:bg-white text-[#2A2224] px-5 py-3 rounded-full font-sans text-xs transition-all shadow-[0_12px_32px_rgba(32,18,22,0.14)] border border-[#E5DDD4] flex items-center gap-4 cursor-pointer whitespace-nowrap"
        >
          <span className="hidden sm:inline text-[12px] text-[#6E6460] font-normal">
            {language === "fr"
              ? "Votre faire-part, conçu à la main"
              : "Your invitation, designed by hand"}
          </span>
          <span className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#5C1E2B]">
            {language === "fr" ? "CRÉER MON INVITATION" : "START MY INVITATION"}
          </span>
        </button>
      </div>

      <LimitModal
        isOpen={showLimitModal}
        onClose={() => setShowLimitModal(false)}
        onGoToDesign={() => {
          setShowLimitModal(false);
          router.push("/templates");
        }}
      />
    </>
  );
}

export default StickyCTA;
