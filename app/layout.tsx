import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { site, hero } from "@/lib/content";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Laguna Verde Craiova — Sală & locație de evenimente în natură",
  description:
    "Laguna Verde Craiova — locație de evenimente în mijlocul naturii, lângă lac. Nunți, botezuri, aniversări și petreceri într-un cadru de poveste din Craiova, Dolj.",
  keywords: [
    "sală evenimente Craiova",
    "nuntă Craiova",
    "locație nuntă natură Craiova",
    "locație evenimente Craiova",
    "botez Craiova",
    "petreceri Craiova",
    "Laguna Verde Craiova",
  ],
  authors: [{ name: site.fullName }],
  openGraph: {
    title: "Laguna Verde Craiova — Locul unde momentele devin amintiri",
    description:
      "Locație de evenimente în mijlocul naturii, lângă lac, în Craiova. Nunți, botezuri, aniversări, petreceri și evenimente corporate.",
    type: "website",
    locale: "ro_RO",
    siteName: site.fullName,
    images: [
      {
        url: hero.image,
        width: 1200,
        height: 630,
        alt: hero.imageAlt,
      },
    ],
  },
  robots: { index: true, follow: true },
};

// Date structurate pentru Google (SEO local)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "EventVenue"],
  name: site.fullName,
  description:
    "Locație de evenimente în mijlocul naturii, lângă lac, în Craiova: nunți, botezuri, aniversări, petreceri private și evenimente corporate.",
  telephone: "+40734469337",
  image: `${site.url}${hero.image}`,
  url: site.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Craiova",
    addressRegion: "Dolj",
    addressCountry: "RO",
  },
  areaServed: "Craiova, Dolj",
  sameAs: [site.tiktok, site.facebook],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
