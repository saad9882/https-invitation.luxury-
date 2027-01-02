"use client";

import React from "react";
import { LanguageProvider } from "@/lib/LanguageContext";

export function Layout({ children }: { children: React.ReactNode }) {
  return <LanguageProvider>{children}</LanguageProvider>;
}

export default Layout;
