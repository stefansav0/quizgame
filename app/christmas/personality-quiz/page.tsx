
import type { Metadata } from "next";

import ChristmasPersonalityClient from "@/components/christmas/ChristmasPersonalityClient";

const SITE_URL = "https://www.getknowify.com";
const PAGE_URL = `${SITE_URL}/christmas/personality-quiz`;

const TITLE =
  "Christmas Personality Quiz – Which Christmas Character Are You?";

const DESCRIPTION =
  "Take this free Christmas personality quiz and discover whether you are Santa Claus, a Christmas Elf, the Grinch or a Reindeer. Play and share your festive results!";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,

  keywords: [
    "Christmas personality quiz",
    "Christmas personality test",
    "which Christmas character are you",
    "Christmas quiz",
    "fun Christmas quiz",
    "Christmas games online",
    "Christmas quiz for friends",
    "Christmas quiz for adults",
    "Santa personality quiz",
    "Grinch personality quiz",
    "free Christmas games",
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

export default function ChristmasPersonalityPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        name: TITLE,
        description: DESCRIPTION,
        url: PAGE_URL,
        inLanguage: "en",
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
            name: "Christmas Personality Quiz",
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

      <ChristmasPersonalityClient />
    </>
  );
}
