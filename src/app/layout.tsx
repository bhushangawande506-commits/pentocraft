import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import HideOnHome from "@/components/pc/HideOnHome";
import SmoothScroll from "@/components/pc/SmoothScroll";
import Effects from "@/components/motion/Effects";
import { SITE } from "@/lib/site";

const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", weight: ["400", "500", "600"], display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], variable: "--font-instrument", weight: "400", style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Paintocraft | House painting & home improvement in Pune", template: "%s | Paintocraft Pune" },
  description:
    "House painting, designer walls, waterproofing and false ceilings in Pune. 30+ years in the paint industry, exact Excel quotations and a free site visit.",
  openGraph: { siteName: "Paintocraft", locale: "en_IN", type: "website" },
};
export const viewport: Viewport = { themeColor: "#faf8f4" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["HousePainter", "LocalBusiness"],
  name: "Paintocraft",
  url: SITE.url,
  "@id": `${SITE.url}/#business`,
  telephone: SITE.phoneTel,
  contactPoint: { "@type": "ContactPoint", telephone: SITE.phoneTel, contactType: "customer service", areaServed: "IN", availableLanguage: ["English", "Hindi"] },
  image: `${SITE.url}/images/project-designer-wall-belcastel-keshavnagar.jpg`,
  description: "House painting and home improvement in Pune.",
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
  areaServed: { "@type": "City", name: "Pune" },
  sameAs: SITE.social.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${interTight.variable} ${instrument.variable}`}>
      <body>
        <Script id="js-flag" strategy="beforeInteractive">{"document.documentElement.dataset.js=1"}</Script>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-paper focus:px-4 focus:py-2">
          Skip to content
        </a>
        <SmoothScroll />
        <HideOnHome><Header /></HideOnHome>
        <main id="main">{children}</main>
        <HideOnHome><Footer /></HideOnHome>
        <WhatsAppFloat />
        <Effects />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
