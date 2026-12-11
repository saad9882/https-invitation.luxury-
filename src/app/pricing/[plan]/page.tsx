import React from "react";
import { notFound } from "next/navigation";
import { Navbar, Footer } from "@/components";
import { TarifDetailView } from "@/components/TarifDetailView";
import { TARIF_ORDER, getTarifBySlug } from "@/data/tarifDetails";

export function generateStaticParams() {
  return TARIF_ORDER.map((plan) => ({ plan }));
}

interface TarifPlanPageProps {
  params: {
    plan: string;
  };
}

export default function TarifPlanPage({ params }: TarifPlanPageProps) {
  const tarif = getTarifBySlug(params.plan);

  if (!tarif) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white text-[#221D1C] flex flex-col justify-between font-sans selection:bg-[#F0EBE1]">
      <Navbar />
      <main className="flex-1 pt-28 sm:pt-32">
        <TarifDetailView activeSlug={tarif.slug} />
      </main>
      <Footer />
    </div>
  );
}
