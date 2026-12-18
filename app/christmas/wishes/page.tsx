
import type { Metadata } from "next";
import ChristmasWishesClient from "@/components/christmas/ChristmasWishesClient";

const SITE_URL = "https://www.getknowify.com";
const PAGE_URL = `${SITE_URL}/christmas/wishes`;

const TITLE =
  "Create Christmas Wishes 2026 | Free Christmas Greeting Card Maker";

const DESCRIPTION =
  "Create beautiful personalized Christmas wishes and greeting cards for your friends, family and loved ones. Customize, download and share Christmas cards for free.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,

  keywords: [
    "Christmas wishes 2026",
    "Merry Christmas wishes",
    "Christmas greeting card maker",
    "Christmas wishes generator",
    "personalized Christmas cards",
    "Christmas wishes for friends",
    "Christmas wishes for family",
    "Christmas wishes with name",
    "free Christmas greeting cards",
    "Christmas WhatsApp wishes",
    "online Christmas card maker",
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "GetKnowify",
    locale: "en_US",
  },

  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function ChristmasWishesPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Christmas Wishes Generator",
        url: PAGE_URL,
        description: DESCRIPTION,
        applicationCategory: "EntertainmentApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Christmas",
            item: `${SITE_URL}/christmas`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Create Christmas Wishes",
            item: PAGE_URL,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <ChristmasWishesClient />
    </>
  );
}
