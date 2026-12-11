// src/components/PricingPlans.tsx
"use client";

import React from "react";
import { TarifDetailView } from "@/components/TarifDetailView";
import { TarifSlug } from "@/data/tarifDetails";

interface PricingPlansProps {
  planSlug?: TarifSlug;
}

export function PricingPlans({ planSlug = "essential" }: PricingPlansProps) {
  return <TarifDetailView activeSlug={planSlug} />;
}

export default PricingPlans;
