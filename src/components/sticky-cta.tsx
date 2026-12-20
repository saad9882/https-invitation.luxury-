"use client";

import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState, useEffect } from "react";
import { LimitModal } from "./limit-modal";
import { useLanguage } from "@/lib/LanguageContext";

export function StickyCTA() {
  const pathname = usePathname();
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState(false);
  const { language } = useLanguage();

  // Control visibility on scroll so it appears after scrolling down a bit
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleStartDesigning = (e: React.MouseEvent) => {
    e.preventDefault();
    router.push("/templates"); // Redirect to templates first
  };

  // Hide on customizer, pricing, admin, and template detail pages to avoid overlapping controls
  if (
    pathname === "/design" ||
    pathname?.startsWith("/pricing") ||
    pathname?.startsWith("/templates/") ||
    pathname?.startsWith("/admin")
  )
    return null;

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed bottom-5 left-4 sm:left-6 z-40 max-w-[calc(100vw-6.5rem)]"
          >
            <button
              onClick={handleStartDesigning}
              className="bg-white/95 backdrop-blur-md hover:bg-white text-[#2A2224] px-5 py-3 rounded-full font-sans text-xs transition-all shadow-[0_12px_32px_rgba(32,18,22,0.14)] border border-[#E5DDD4] flex items-center gap-4 cursor-pointer whitespace-nowrap"
            >
              <span className="hidden sm:inline text-[12px] text-[#6E6460] font-normal">
                {language === "fr" ? "Votre faire-part, conçu à la main" : "Your invitation, designed by hand"}
              </span>
              <span className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#5C1E2B]">
                {language === "fr" ? "CRÉER MON INVITATION" : "START MY INVITATION"}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Security Limit Modal */}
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
