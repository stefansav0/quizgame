import type { Metadata } from "next";
import NaughtyOrNiceClient from "@/components/christmas/NaughtyOrNiceClient";

const SITE_URL = "https://www.getknowify.com";
const PAGE_URL = `${SITE_URL}/christmas/naughty-or-nice`;

const TITLE =
  "Naughty or Nice Quiz 2026 | Are You on Santa's Nice List?";

const DESCRIPTION =
  "Take our free Christmas Naughty or Nice Quiz and discover whether you are on Santa's naughty or nice list. Get your personalized result and share it with friends.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,

  keywords: [
    "naughty or nice quiz",
    "naughty or nice list 2026",
    "Santa naughty or nice quiz",
    "Christmas personality quiz",
    "Santa nice list test",
    "Christmas quiz",
    "Christmas games online",
    "am I naughty or nice",
    "free Christmas quiz",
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

  category: "Entertainment",
};

export default function NaughtyOrNicePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Naughty or Nice Quiz",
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
            name: "Christmas Games",
            item: `${SITE_URL}/christmas`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Naughty or Nice Quiz",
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

      <NaughtyOrNiceClient />
    </>
  );
}