
import type { Metadata } from "next";
import ChristmasTriviaClient from "@/components/christmas/ChristmasTriviaClient";

const SITE_URL = "https://www.getknowify.com";
const PAGE_URL = `${SITE_URL}/christmas/trivia`;

const TITLE =
  "Christmas Trivia Quiz 2026 | Free Christmas Trivia Challenge";

const DESCRIPTION =
  "Test your Christmas knowledge with 60 fun trivia questions. Choose easy, medium or hard difficulty, beat the timer and share your personalized Christmas quiz results.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,

  keywords: [
    "Christmas trivia quiz",
    "Christmas trivia questions 2026",
    "Christmas quiz with answers",
    "Christmas trivia challenge",
    "Christmas games online",
    "Christmas movie trivia",
    "Christmas music trivia",
    "Christmas family quiz",
    "free Christmas quiz",
    "hard Christmas trivia questions",
    "easy Christmas trivia questions",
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
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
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

export default function ChristmasTriviaPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Christmas Trivia Challenge",
        url: PAGE_URL,
        description: DESCRIPTION,
        applicationCategory: "GameApplication",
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
            name: "Christmas Trivia Challenge",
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

      <ChristmasTriviaClient />
    </>
  );
}
