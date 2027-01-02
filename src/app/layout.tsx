import "./globals.css";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { playfairDisplay, cormorantGaramond, inter } from "@/lib/fonts";
import { Layout } from "@/components/layout";

const StickyCTA = dynamic(() => import("@/components/sticky-cta"), {
  ssr: false,
});
const WeddingAssistant = dynamic(
  () => import("@/components/WeddingAssistant").then((m) => m.WeddingAssistant),
  { ssr: false }
);

export const metadata: Metadata = {
  title: "THE DIGITAL YES | Bespoke Digital Wedding Invitations & Save the Dates",
  description:
    "Premium digital wedding invitations crafted by a real designer. Animated, with RSVP and guest answers in one place.",
  icons: {
    icon: [{ url: "/image/logo.png", type: "image/png" }],
    shortcut: [{ url: "/image/logo.png", type: "image/png" }],
    apple: [{ url: "/image/logo.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${cormorantGaramond.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/image/logo.png" type="image/png" />
        <link rel="shortcut icon" href="/image/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/image/logo.png" />
      </head>
      <body className="font-sans bg-[#FBF9F6] text-[#2A2726] overflow-x-hidden">
        <Layout>
          {children}
          <StickyCTA />
          <WeddingAssistant />
        </Layout>
      </body>
    </html>
  );
}
