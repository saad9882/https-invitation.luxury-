import "./globals.css";
import type { Metadata } from "next";
import { playfairDisplay, cormorantGaramond, inter } from "@/lib/fonts";
import { Layout, FixedPlugin, StickyCTA, WeddingAssistant } from "@/components";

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
        <script
          defer
          data-site="YOUR_DOMAIN_HERE"
          src="https://api.nepcha.com/js/nepcha-analytics.js"
        ></script>
        <link rel="icon" href="/image/logo.png" type="image/png" />
        <link rel="shortcut icon" href="/image/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/image/logo.png" />
      </head>
      <body className="font-sans bg-[#FBF9F6] text-[#2A2726] overflow-x-hidden">
        <Layout>
          {children}
          <FixedPlugin />
          <StickyCTA />
          <WeddingAssistant />
        </Layout>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.1/css/all.min.css"
          integrity="sha512-MV7K8+y+gLIBoVD59lQIYicR65iaqukzvf/nwasF0nqhPay5w/9lJmVM2hMDcnK1OnMGCdVK+iQrJ7lzPJQd1w=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </body>
    </html>
  );
}
