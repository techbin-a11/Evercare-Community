import "./globals.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import { Metadata } from "next";

const SITE_URL = "https://evercarecommunity.com.au";
const SITE_NAME = "EverCare Community Support";
const DEFAULT_TITLE = `${SITE_NAME} | NDIS Provider Melbourne & Victoria`;
const DESCRIPTION =
  "Empathetic, nurse-led NDIS disability support in Melbourne. Core supports, capacity building & community access tailored to your goals.";
// Global share image (original file, _next/image wala URL nahi)
const OG_IMAGE = "/images/evercare-logo.png";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  keywords:
    "NDIS provider Melbourne, NDIS services Victoria, disability support Melbourne, NDIS registered provider",
  // "./" = har page ka apna URL
  alternates: { canonical: "./" },
  // title/description yahan nahi: har page ke title/description se aayenge
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: SITE_NAME,
    url: "./",
    images: [{ url: OG_IMAGE, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary",
    images: [OG_IMAGE],
  },
  verification: {
    google: "TsDnQO_vtntW4QHDjgJkDnDEVmeJ8SrLtGfavy3SiIQ",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: SITE_NAME,
  description:
    "NDIS registered provider in Melbourne and Victoria offering nurse-led disability support services",
  url: SITE_URL,
  logo: `${SITE_URL}${OG_IMAGE}`,
  image: `${SITE_URL}${OG_IMAGE}`,
  telephone: "03 7303 7203",
  email: "support@evercarecommunity.com.au",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Melbourne",
    addressRegion: "Victoria",
    addressCountry: "AU",
  },
  areaServed: { "@type": "State", name: "Victoria" },
  priceRange: "$$",
  openingHours: "Mo-Su 00:00-23:59",
  sameAs: [
    "https://www.facebook.com/evercare",
    "https://www.instagram.com/evercare",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "127",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "NDIS Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Core Supports",
          description:
            "Daily living assistance, household tasks, and community participation",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Capacity Building",
          description:
            "Skill development, support coordination, and health wellbeing support",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Poppins:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <meta name="google-site-verification" content="TsDnQO_vtntW4QHDjgJkDnDEVmeJ8SrLtGfavy3SiIQ" />
        
      </head>
      <body suppressHydrationWarning>
        <Navigation />
        <main className="pt-32 md:pt-36">{children}</main>
        <Footer />
      </body>
    </html>
  );
}