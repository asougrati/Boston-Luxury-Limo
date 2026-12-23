import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.bostonluxurylimo.com").replace(/\/$/, "");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Boston Limo & Private Car Service | Boston Luxury Limo",
    template: "%s | Boston Luxury Limo",
  },
  description: "Professional Boston limo and private car service for Logan Airport transfers, corporate travel, and special events throughout Greater Boston.",
  applicationName: "Boston Luxury Limo",
  category: "transportation",
  keywords: [
    "Boston limo service",
    "Boston car service",
    "Boston Logan Airport transportation",
    "Boston private car service",
    "Boston chauffeur service",
    "corporate car service Boston",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Boston Luxury Limo",
    title: "Boston Limo & Private Car Service | Boston Luxury Limo",
    description: "Professional private transportation for Logan Airport, corporate travel, and special events throughout Greater Boston.",
    images: [
      {
        url: "/images/2020-cadillac-escalade-001-1567021710.jpg",
        width: 1200,
        height: 599,
        alt: "Boston Luxury Limo Cadillac Escalade",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Boston Limo & Private Car Service",
    description: "Professional private transportation throughout Greater Boston.",
    images: ["/images/2020-cadillac-escalade-001-1567021710.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#business`,
      name: "Boston Luxury Limo",
      url: siteUrl,
      telephone: "+1-781-690-2905",
      email: "bosluxlimo@gmail.com",
      image: `${siteUrl}/images/2020-cadillac-escalade-001-1567021710.jpg`,
      description: "Private car and chauffeured transportation for airport transfers, corporate travel, and special events in Greater Boston.",
      priceRange: "$$$",
      areaServed: [
        { "@type": "City", name: "Boston" },
        { "@type": "AdministrativeArea", name: "Greater Boston" },
        { "@type": "State", name: "Massachusetts" },
      ],
      sameAs: ["https://www.instagram.com/bostonluxurylimo/"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Boston Luxury Limo",
      publisher: { "@id": `${siteUrl}/#business` },
      inLanguage: "en-US",
    },
    {
      "@type": "Service",
      name: "Boston Private Car and Chauffeur Service",
      provider: { "@id": `${siteUrl}/#business` },
      areaServed: "Greater Boston, Massachusetts",
      serviceType: ["Airport transfer", "Corporate transportation", "Special event transportation"],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <Analytics />
      </body>
    </html>
  );
}
