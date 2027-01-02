"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/navbar";
import Hero from "./hero";

const TemplatesGallery = dynamic(() => import("@/components/TemplateGallery"));
const SaveTheDateShowcase = dynamic(() => import("@/components/SaveTheDateShowcase"));
const Testimonials = dynamic(() => import("./testimonials"));
const HowItWorks = dynamic(() => import("./how-it-works"));
const EssentialVsPremium = dynamic(() => import("./essential-vs-premium"));
const IncludedFeatures = dynamic(() => import("./included-features"));
const Faq = dynamic(() => import("./faq"));
const Footer = dynamic(() => import("@/components/footer"));

export default function Portfolio() {
  const [activeDemoUrl, setActiveDemoUrl] = useState<string>("");

  const handleSelectTemplate = (demoUrl: string) => {
    setActiveDemoUrl(demoUrl);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Navbar />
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
