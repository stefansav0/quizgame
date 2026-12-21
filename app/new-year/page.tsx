import type { Metadata } from "next";

import NewYearClient from "@/components/new-year/NewYearClient";

const SITE_URL = "https://www.getknowify.com";

const PAGE_URL = `${SITE_URL}/new-year`;

const TITLE =
  "Happy New Year 2027 Wishes & Free Greeting Card Maker";

const DESCRIPTION =
  "Create beautiful personalized Happy New Year 2027 greeting cards in multiple languages. Share animated surprises, heartfelt wishes and magical moments with friends, family and loved ones.";

export const metadata: Metadata = {
  title: TITLE,

  description: DESCRIPTION,

  keywords: [
    "Happy New Year 2027",
    "New Year wishes 2027",
    "New Year greeting card maker",
    "Happy New Year cards",
    "Personalized New Year wishes",
    "New Year wishes for friends",
    "New Year wishes for love",
    "New Year wishes for family",
    "New Year countdown 2027",
    "Free New Year ecards",
    "New Year surprise link",
    "Animated New Year greeting cards",
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    title: "Happy New Year 2027 - Create Your Special Wish",

    description: DESCRIPTION,

    url: PAGE_URL,

    siteName: "GetKnowify",

    type: "website",

    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function NewYearPage() {
  return (
    <div id="new-year-page">
      <NewYearClient />
    </div>
  );
}