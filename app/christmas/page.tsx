
import type { Metadata } from "next";

import ChristmasClient from "@/components/christmas/ChristmasClient";
import SantaSound from "@/components/christmas/SantaSound";

const SITE_URL = "https://www.getknowify.com";
const PAGE_URL = `${SITE_URL}/christmas`;

const TITLE =
  "Christmas Games & Quizzes | Free Festive Fun";

const DESCRIPTION =
  "Celebrate Christmas with GetKnowify! Discover festive quizzes, Christmas party games, Secret Santa, holiday trivia and fun activities for friends and family.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,

  keywords: [
    "Christmas games",
    "Christmas games online",
    "free Christmas games",
    "Christmas quiz",
    "Christmas party games",
    "Christmas trivia",
    "Christmas would you rather",
    "Christmas personality quiz",
    "Secret Santa generator",
    "Christmas games for adults",
    "Christmas games for family",
    "Christmas countdown",
    "Christmas games for friends",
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

export default function ChristmasPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#webpage`,
        name: TITLE,
        description: DESCRIPTION,
        url: PAGE_URL,
        inLanguage: "en",
        isPartOf: {
          "@type": "WebSite",
          name: "GetKnowify",
          url: SITE_URL,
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

    <ChristmasClient />

    <SantaSound />
  </>
);
}
