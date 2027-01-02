"use client";

import React, { useState } from "react";
// components
import { Navbar, Footer } from "@/components";

// sections
import LanguageAnnouncement from "@/components/LanguageAnnouncement";
import Hero from "./hero";
import IncludedFeatures from "./included-features";
import TemplatesGallery from "@/components/TemplateGallery";
import SaveTheDateShowcase from "@/components/SaveTheDateShowcase";
import Testimonials from "./testimonials";
import HowItWorks from "./how-it-works";
import EssentialVsPremium from "./essential-vs-premium";
import Faq from "./faq";

export default function Portfolio() {
  const [activeDemoUrl, setActiveDemoUrl] = useState<string>("");

  const handleSelectTemplate = (demoUrl: string) => {
    setActiveDemoUrl(demoUrl);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Navbar />
      <LanguageAnnouncement />
      <Hero activeDemoUrl={activeDemoUrl || undefined} />
      <TemplatesGallery onSelectTemplate={handleSelectTemplate} />
      <SaveTheDateShowcase />
      <Testimonials />
      <HowItWorks />
      <EssentialVsPremium />
      <IncludedFeatures />
      <Faq />
      <Footer />
    </>
  );
}
