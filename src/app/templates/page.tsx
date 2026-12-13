import React from "react";
import { Navbar, Footer } from "@/components";
import TemplateGallery from "@/components/TemplateGallery";
import SaveTheDateShowcase from "@/components/SaveTheDateShowcase";

export default function TemplatesPage() {
  return (
    <>
      <Navbar />
      <div className="pt-20 sm:pt-24 bg-white min-h-screen">
        <TemplateGallery showPageHeading />
        <SaveTheDateShowcase defaultExpanded />
      </div>
      <Footer />
    </>
  );
}
