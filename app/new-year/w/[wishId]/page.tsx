import type { Metadata } from "next";

import { notFound } from "next/navigation";

import { connectDB } from "@/lib/mongodb";

import NewYearWish from "@/models/NewYearWish";

import NewYearClient, {
  type SharedCard,
} from "@/components/new-year/NewYearClient";

import type {
  Relationship,
  Theme,
} from "@/components/new-year/wishes";

import type {
  Language,
} from "@/components/new-year/languages";
import styles from "@/components/new-year/NewYear.module.css";

export const dynamic = "force-dynamic";

export const runtime = "nodejs";

type Props = {
  params: Promise<{
    wishId: string;
  }>;
};

export const metadata: Metadata = {
  title: "A Special New Year Surprise For You",

  description:
    "Someone has sent you a beautiful New Year greeting. Open your personalized surprise and celebrate 2027!",

  robots: {
    index: false,
    follow: false,
  },

  openGraph: {
    title: "Someone Sent You a New Year Surprise! 🎁",

    description:
      "A beautiful personalized New Year greeting is waiting for you. Tap to unwrap your surprise.",

    siteName: "GetKnowify",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "A New Year Surprise For You!",

    description:
      "Open your personalized New Year greeting.",
  },
};

export default async function SharedWishPage({
  params,
}: Props) {
  const { wishId } = await params;

  if (!/^[A-Za-z0-9_-]{16}$/.test(wishId)) {
    notFound();
  }

  await connectDB();

  const wish = await NewYearWish.findOneAndUpdate(
    {
      wishId,
    },
    {
      $inc: {
        views: 1,
      },
    },
    {
      returnDocument: "after",
    }
  ).lean();

  if (!wish) {
    notFound();
  }

  const sharedCard: SharedCard = {
    card: {
      gender: wish.gender,

      sender: wish.sender,

      receiver: wish.receiver,

      country: wish.country,

      language: wish.language as Language,

      relationship:
        wish.relationship as Relationship,

      theme: wish.theme as Theme,

      wishIndex: wish.wishIndex,
    },

    greeting: {
      title: wish.greeting.title,

      surprise: wish.greeting.surprise,

      open: wish.greeting.open,

      from: wish.greeting.from,

      message: wish.greeting.message,
    },
  };

  return (
  <div
    id="new-year-shared-wish"
    className={styles.sharedPage}
  >
    <div className={styles.sharedLayout}>

      {/* LEFT SIDEBAR */}

      <aside className={styles.sharedLeftSidebar}>
        <div className={styles.sharedWidget}>
          <span className={styles.sharedBadge}>
            ✦ CELEBRATE 2027 ✦
          </span>

          <h3>Spread More Happiness</h3>

          <p>
            Make someone smile with a beautiful,
            personalized New Year surprise.
          </p>

          <a
            href="/new-year"
            className={styles.sharedCreateButton}
          >
            💌 Create Your Wish
          </a>
        </div>

        <div className={styles.sharedWidget}>
          <h3>More Fun Together</h3>

          <a
            href="/create"
            className={styles.sharedActivity}
          >
            💖 Friendship Quiz
          </a>

          <a
            href="/nhie"
            className={styles.sharedActivity}
          >
            🥳 Never Have I Ever
          </a>

          <a
            href="/letter/create"
            className={styles.sharedActivity}
          >
            💌 Secret Letter
          </a>
        </div>
      </aside>

      {/* MAIN GREETING CONTENT */}

      <div className={styles.sharedCenter}>
  <NewYearClient initialSharedCard={sharedCard} />
</div>

      {/* MEDIAVINE JOURNEY SIDEBAR */}

      <aside className={styles.sharedRightSidebar}>
        <div
          id="journey-sidebar"
          className={styles.sharedJourneySidebar}
        >
          <div className={styles.sharedWidget}>
            <span className={styles.sharedBadge}>
              ✨ HAPPY NEW YEAR
            </span>

            <h3>A Beautiful New Beginning</h3>

            <p>
              May 2027 bring you beautiful memories,
              unexpected happiness and countless
              reasons to smile.
            </p>
          </div>
        </div>
      </aside>

    </div>
  </div>
);
}