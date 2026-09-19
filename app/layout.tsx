import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer, Header, JsonLd } from "./components";
import "./globals.css";
import { site } from "./site-data";
import { localAreas } from "./seo";
import { DM_Sans } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Jasa Bikin Website Jogja untuk UMKM & Bisnis Lokal",
    template: "%s | Bikin Website Jogja",
  },
  description:
    "Jasa bikin website Jogja untuk UMKM, company profile, landing page, dan toko online. Melayani Kota Jogja, Sleman, Bantul, Kulon Progo, dan Gunungkidul. Konsultasi gratis via WhatsApp.",
  keywords: [
    "bikin website jogja",
    "jasa pembuatan website jogja",
    "jasa website yogyakarta",
    "jasa website sleman",
    "jasa website bantul",
    "website umkm jogja",
    "web design jogja",
    "jasa landing page jogja",
    "jasa toko online jogja",
  ],
  authors: [{ name: site.company, url: site.url }],
  creator: site.company,
  publisher: site.company,
  category: "technology",
  alternates: {
    canonical: "/",
    languages: { "id-ID": "/" },
  },
  openGraph: {
    title: "Bikin Website Jogja | Cepat, Ramah, Profesional",
    description:
      "Solusi website terjangkau, cepat, bersahabat, dan profesional untuk bisnis lokal Yogyakarta.",
    url: site.url,
    siteName: site.name,
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Bikin Website Jogja - PT Zenit Technology Solution",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bikin Website Jogja",
    description:
      "Jasa bikin website untuk UMKM dan bisnis lokal di Yogyakarta. Konsultasi gratis via WhatsApp.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION to emit the Google Search Console
  // verification meta tag. Omitted entirely when the env var is not set.
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-dm-sans",
  display: "swap",
});

/**
 * Site-wide structured data (ProfessionalService + LocalBusiness + WebSite).
 * Rendered in the root layout so every page carries the business NAP, area
 * served and geo coordinates — important for local pack / map results.
 * Referenced by other schemas via "@id": `${site.url}/#business`.
 */
function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "LocalBusiness"],
        "@id": `${site.url}/#business`,
        name: site.name,
        legalName: site.company,
        url: site.url,
        logo: `${site.url}/assets/logo-zenit.png`,
        image: `${site.url}/og-image.png`,
        telephone: site.phone,
        email: site.email,
        priceRange: "Rp1.500.000–Rp6.500.000+",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Sleman",
          addressRegion: "Daerah Istimewa Yogyakarta",
          addressCountry: "ID",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: site.latitude,
          longitude: site.longitude,
        },
        hasMap: site.mapUrl,
        areaServed: localAreas.map((area) => ({
          "@type": area === "Kota Yogyakarta" ? "City" : "AdministrativeArea",
          name: area,
        })),
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "08:00",
          closes: "20:00",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.phone,
          contactType: "sales",
          areaServed: "ID",
          availableLanguage: ["Indonesian"],
        },
        knowsAbout: [
          "Pembuatan website",
          "Web design",
          "Local SEO",
          "Landing page",
          "Toko online",
          "Sistem informasi",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description:
          "Jasa pembuatan website untuk UMKM dan bisnis lokal di Yogyakarta.",
        inLanguage: "id-ID",
        publisher: { "@id": `${site.url}/#business` },
      },
    ],
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={dmSans.variable}>
      <body>
        <JsonLd data={siteJsonLd()} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
