
import type { Metadata } from "next";

import SecretSantaClient from "@/components/christmas/SecretSantaClient";

const SITE_URL = "https://www.getknowify.com";
const PAGE_URL = `${SITE_URL}/christmas/secret-santa`;

const TITLE =
  "Free Secret Santa Generator | Random Christmas Gift Exchange";

const DESCRIPTION =
  "Organize your Christmas gift exchange with GetKnowify's free Secret Santa generator. Add names, randomly assign gift partners, set a budget and reveal your Secret Santa. No login required.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,

  keywords: [
    "Secret Santa generator",
    "free Secret Santa generator",
    "Secret Santa online",
    "Secret Santa name picker",
    "Christmas gift exchange",
    "Secret Santa randomizer",
    "Secret Santa generator no email",
    "Secret Santa generator no signup",
    "Christmas party games",
    "Secret Santa draw names",
    "online Secret Santa picker",
    "Secret Santa 2026",
  ],

  alternates: {
    canonical: PAGE_URL,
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

  category: "Entertainment",
};

export default function SecretSantaPage() {
  const structuredData = {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${PAGE_URL}#application`,
        name: "Secret Santa Generator",
        description: DESCRIPTION,
        url: PAGE_URL,
        applicationCategory: "EntertainmentApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        name: TITLE,
        description: DESCRIPTION,
        url: PAGE_URL,
        inLanguage: "en",
        mainEntity: {
          "@id": `${PAGE_URL}#application`,
        },
        breadcrumb: {
          "@id": `${PAGE_URL}#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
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
            name: "Christmas Games",
            item: `${SITE_URL}/christmas`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Secret Santa Generator",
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

      <SecretSantaClient />
    </>
  );
}
