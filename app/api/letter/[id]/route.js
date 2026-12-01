
import { notFound } from "next/navigation";

import { connectDB } from "@/lib/mongodb";
import Letter from "@/models/Letter";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

// Prevent search engines from indexing
// personal letters.

export const metadata = {
  title: "A Secret Letter for You | GetKnowify",
  description:
    "Someone has written a special letter for you.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  referrer: "no-referrer",
};

// ======================================
// LETTER THEMES
// ======================================

const THEMES = {
  purple: {
    background: "#F5F3FF",
    accent: "#7C3AED",
    border: "#DDD6FE",
    emoji: "💜",
  },

  rose: {
    background: "#FFF1F2",
    accent: "#E11D48",
    border: "#FECDD3",
    emoji: "💗",
  },

  lavender: {
    background: "#FAF5FF",
    accent: "#9333EA",
    border: "#E9D5FF",
    emoji: "🪻",
  },

  sunshine: {
    background: "#FFFBEB",
    accent: "#D97706",
    border: "#FDE68A",
    emoji: "🌻",
  },

  mint: {
    background: "#ECFDF5",
    accent: "#059669",
    border: "#A7F3D0",
    emoji: "🍃",
  },
};

// ======================================
// READ SECRET LETTER
// ======================================

export default async function SecretLetterPage({
  params,
}) {
  const { id } = await params;

  // Validate the MongoDB ObjectId.
  if (
    typeof id !== "string" ||
    !/^[a-f0-9]{24}$/i.test(id)
  ) {
    notFound();
  }

  // Connect to your existing database.
  await connectDB();

  // Read from the existing Letter model.
  const letter = await Letter.findById(id)
    .select(
      "recipientName senderName message theme createdAt"
    )
    .lean();

  if (!letter) {
    notFound();
  }

  const theme =
    THEMES[letter.theme] || THEMES.purple;

  return (
    <main
      className="min-h-screen px-4 py-12 sm:py-20"
      style={{
        backgroundColor: theme.background,
      }}
    >
      <div className="mx-auto max-w-2xl">

        {/* BRAND */}

        <div className="mb-10 text-center">
          <a
            href="/"
            className="text-lg font-black"
            style={{
              color: theme.accent,
            }}
          >
            ✨ GetKnowify
          </a>

          <p className="mt-2 text-sm text-slate-500">
            A little letter, a lot of love.
          </p>
        </div>

        {/* INTRO */}

        <div className="mb-9 text-center">
          <div className="mb-5 text-6xl">
            💌
          </div>

          <h1
            className="text-3xl font-black sm:text-4xl"
            style={{
              color: theme.accent,
            }}
          >
            You've Got a Secret Letter!
          </h1>

          <p className="mt-4 text-sm leading-7 text-slate-500">
            Someone has written something
            special just for you.
          </p>
        </div>

        {/* LETTER CARD */}

        <article
          className="rounded-3xl border bg-white p-6 shadow-xl sm:p-12"
          style={{
            borderColor: theme.border,
          }}
        >
          {/* DECORATION */}

          <div className="mb-8 text-center text-5xl">
            {theme.emoji}
          </div>

          <div
            className="mx-auto mb-8 w-fit rounded-full px-5 py-2 text-center text-xs font-black tracking-wider"
            style={{
              backgroundColor: theme.background,
              color: theme.accent,
            }}
          >
            MADE ESPECIALLY FOR YOU
          </div>

          {/* RECIPIENT */}

          <h2
            className="mb-6 break-words text-2xl font-black sm:text-3xl"
            style={{
              color: theme.accent,
            }}
          >
            Dear {letter.recipientName},
          </h2>

          <div
            className="mb-8 h-px"
            style={{
              backgroundColor: theme.border,
            }}
          />

          {/* LETTER MESSAGE */}

          <div
            className="text-base leading-9 text-slate-700 sm:text-lg"
            style={{
              whiteSpace: "pre-wrap",
              overflowWrap: "anywhere",
            }}
          >
            {letter.message}
          </div>

          {/* SENDER */}

          <div className="mt-12 text-right">
            <p className="text-sm text-slate-500">
              With love,
            </p>

            <p
              className="mt-3 break-words text-2xl font-black"
              style={{
                color: theme.accent,
              }}
            >
              {letter.senderName}{" "}
              {theme.emoji}
            </p>
          </div>
        </article>

        {/* FOOTER */}

        <div className="mt-10 text-center">
          <p className="text-sm text-slate-500">
            Every letter tells a story. 💌
          </p>

          <a
            href="/letter/create"
            className="mt-6 inline-block rounded-2xl px-6 py-4 text-sm font-black text-white"
            style={{
              backgroundColor: theme.accent,
            }}
          >
            Write Your Own Secret Letter
          </a>

          <p className="mt-8 text-xs leading-6 text-slate-400">
            Made with love on GetKnowify.
            Anyone with this link can read
            the message.
          </p>
        </div>
      </div>
    </main>
  );
}
