"use client";

import React from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import PricingPlans from "@/components/PricingPlans";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white text-[#221D1C] flex flex-col justify-between font-sans selection:bg-[#F0EBE1]">
      <Navbar />
      <main className="flex-1 pt-28 sm:pt-32">
        <PricingPlans planSlug="essential" />
      </main>
      <Footer />
    </div>
  );
}
