import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Analytics } from "@/components/analytics";
import { siteUrl } from "@/lib/env";
import "./globals.css";

const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-serif", weight: ["400", "500", "600"], display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl), title: { default: "Jérémy Paquot — Photographe en Bourgogne", template: "%s — Jérémy Paquot" },
  description: "Photographies animalières, végétales, urbaines et paysages de Jérémy Paquot, photographe en Côte-d’Or.",
  openGraph: { type: "website", locale: "fr_FR", siteName: "Jérémy Paquot Photographie", images: ["/brand/og.jpg"] },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = { "@context": "https://schema.org", "@type": "Photographer", name: "Jérémy Paquot Photographie", url: siteUrl, areaServed: "Côte-d’Or, Bourgogne, France", sameAs: ["https://instagram.com/_jeremypqt"] };
  return <html lang="fr" className={`${sans.variable} ${serif.variable}`}><body className="font-sans"><SiteHeader /><main className="min-h-screen pt-[var(--header)]">{children}</main><SiteFooter /><Analytics /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /></body></html>;
}
