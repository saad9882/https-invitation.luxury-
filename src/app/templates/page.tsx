import React from "react";
import { Navbar, Footer } from "@/components";
import TemplateGallery from "@/components/TemplateGallery";

export default function TemplatesPage() {
  return (
    <>
      <Navbar />
      <div className="pt-28 sm:pt-32 bg-white min-h-screen">
        <TemplateGallery />
      </div>
      <Footer />
    </>
  );
}
