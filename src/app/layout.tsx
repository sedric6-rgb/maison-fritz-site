import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource-variable/archivo";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Maisons Fritz | Construction et rénovation au Congo", template: "%s | Maisons Fritz" },
  description: "Construction de maisons, rénovation, travaux du bâtiment, VEFA et gestion immobilière à Pointe-Noire et Brazzaville.",
  openGraph: { type: "website", locale: "fr_CG", siteName: "Maisons Fritz" },
};
export const viewport: Viewport = { themeColor: "#0b2239" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = { "@context": "https://schema.org", "@type": "GeneralContractor", name: SITE.name, url: SITE.url, telephone: SITE.phone, email: SITE.email, areaServed: ["Pointe-Noire", "Brazzaville"] };
  return (
    <html lang="fr"><body>
      <Script src="/assistant.js" strategy="lazyOnload" /><Header /><main id="contenu">{children}</main><Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </body></html>
  );
}
