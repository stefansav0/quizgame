
"use client";

import { useState } from "react";
import Link from "next/link";

import ChristmasCountdown from "./ChristmasCountdown";
import ChristmasGameCard, {
  type ChristmasGame,
} from "./ChristmasGameCard";
import Snowfall from "./Snowfall";

const CHRISTMAS_URL =
  "https://www.getknowify.com/christmas";

const games: ChristmasGame[] = [
  {
  title: "Christmas Personality Quiz",
  description:
    "Are you Santa, an Elf, the Grinch or a Reindeer? Discover your festive personality with this fun Christmas quiz!",
  emoji: "🎅",
  href: "/christmas/personality-quiz",
  color: "from-purple-800 to-pink-500",
  category: "Personality Quiz",
  available: true,
},
  {
  title: "Christmas Would You Rather",
  description:
    "Choose between hilarious Christmas situations, challenge your friends and family, and discover what everyone would rather do!",
  emoji: "🎄",
  href: "/christmas/would-you-rather",
  color: "from-emerald-800 to-green-500",
  category: "Party Game",
  available: true,
},
 {
  title: "Secret Santa Generator",
  description:
    "Organize your Christmas gift exchange, randomly assign gift partners, set a budget and reveal your Secret Santa!",
  emoji: "🎁",
  href: "/christmas/secret-santa",
  color: "from-red-800 to-rose-500",
  category: "Gift Exchange",
  available: true,
},
  {
  title: "Create Christmas Wishes",
  description:
    "Create personalized festive greeting cards with beautiful designs, heartfelt messages and share magical Christmas wishes with your loved ones.",
  emoji: "💌",
  href: "/christmas/wishes",
  color: "from-pink-600 to-rose-500",
  category: "Greeting Cards",
  available: true,
},
 {
  title: "Christmas Trivia Challenge",
  description:
    "Test your Christmas knowledge with 60 festive trivia questions, multiple difficulty levels, countdown timers and exciting personalized results.",
  emoji: "🧠",
  href: "/christmas/trivia",
  color: "from-blue-700 to-cyan-500",
  category: "Trivia Quiz",
  available: true,
},
  {
  title: "Naughty or Nice Quiz",
  description:
    "Have you been naughty or nice this year? Discover your festive personality, get Santa's verdict and share your personalized Christmas result with friends.",
  emoji: "📜",
  href: "/christmas/naughty-or-nice",
  color: "from-purple-700 to-fuchsia-500",
  category: "Fun Quiz",
  available: true,
},
];

const faqs = [
  {
    question: "What is GetKnowify Christmas Special?",
    answer:
      "GetKnowify Christmas Special is a festive collection of Christmas quizzes, party games and interactive activities for friends, couples and families.",
  },
  {
    question: "Are the Christmas games free?",
    answer:
      "Our Christmas games are designed to be free to play. New activities will become available as they are released.",
  },
  {
    question: "Can I play Christmas games on my phone?",
    answer:
      "Yes. GetKnowify is designed for mobile phones, tablets, laptops and desktop computers.",
  },
  {
    question: "Can I share Christmas games with friends?",
    answer:
      "Yes. You can share the Christmas Special page through WhatsApp, social media or by copying the page link.",
  },
];

export default function ChristmasClient() {
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [shareMessage, setShareMessage] = useState("");

  async function handleShare() {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "GetKnowify Christmas Special",
          text: "Celebrate Christmas with fun quizzes and festive games! 🎄",
          url: CHRISTMAS_URL,
        });

        return;
      }

      await navigator.clipboard.writeText(CHRISTMAS_URL);
      setShareMessage("Christmas link copied!");
    } catch (error) {
      if (
        error instanceof Error &&
        error.name === "AbortError"
      ) {
        return;
      }

      setShareMessage(
        "Unable to share automatically. You can copy the page URL."
      );
    }
  }

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `Celebrate Christmas with GetKnowify! 🎄 ${CHRISTMAS_URL}`
  )}`;

  return (
    <div
  id="christmas-content"
  className="min-h-screen bg-[#faf8f3] text-slate-900"
>
      {/* FESTIVE ANNOUNCEMENT */}

      <div className="bg-red-800 px-4 py-3 text-center text-xs font-semibold text-white sm:text-sm">
        🎄 Celebrate the most magical season with GetKnowify!
      </div>

      {/* HERO */}

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#052e23] via-[#064e3b] to-[#022c22] px-5 pb-16 pt-20 text-white sm:pb-24 sm:pt-24">
        {snowEnabled && <Snowfall />}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl"
        />

        <button
          type="button"
          onClick={() => setSnowEnabled((value) => !value)}
          aria-pressed={snowEnabled}
          className="absolute right-4 top-4 z-20 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
        >
          ❄️ Snow {snowEnabled ? "On" : "Off"}
        </button>

        <div className="relative z-20 mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-amber-100/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-amber-200">
            ✨ Christmas Special
          </div>

          <div
            aria-hidden="true"
            className="mb-5 text-6xl drop-shadow-xl sm:text-8xl"
          >
            🎄
          </div>

          <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Make Your Christmas
            <span className="mt-2 block text-amber-200">
              More Magical!
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-emerald-50/90 sm:text-lg">
            Celebrate the festive season with Christmas quizzes,
            exciting party games, Secret Santa and magical
            experiences for friends, couples and families.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#christmas-games"
              className="rounded-full bg-amber-300 px-7 py-4 text-sm font-extrabold text-emerald-950 transition hover:bg-amber-200"
            >
              🎁 Explore Christmas Games
            </a>

            <button
              type="button"
              onClick={handleShare}
              className="rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/20"
            >
              Share Christmas Magic
            </button>
          </div>

          {shareMessage && (
            <p
              role="status"
              className="mt-4 text-sm text-amber-200"
            >
              {shareMessage}
            </p>
          )}

          <div className="mt-12">
            <ChristmasCountdown />
          </div>
        </div>
      </section>

      {/* FEATURES */}

      <section
        aria-label="Christmas Special features"
        className="border-b border-amber-100 bg-white"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 text-center md:grid-cols-4">
          {[
            { icon: "🎁", text: "Free to Play" },
            { icon: "👨‍👩‍👧‍👦", text: "Family Friendly" },
            { icon: "📱", text: "Mobile Friendly" },
            { icon: "❤️", text: "Made for Sharing" },
          ].map((feature) => (
            <div key={feature.text}>
              <span
                aria-hidden="true"
                className="text-3xl"
              >
                {feature.icon}
              </span>

              <p className="mt-2 text-sm font-bold text-slate-700">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CHRISTMAS GAMES */}

      <section
        id="christmas-games"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mb-10 text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-red-700">
            Let the festive fun begin
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight text-emerald-950 sm:text-5xl">
            Christmas Games & Quizzes
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Make unforgettable memories with our collection of
            festive activities. Perfect for Christmas parties,
            family gatherings and cozy winter evenings.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => (
            <ChristmasGameCard
              key={game.href}
              game={game}
            />
          ))}
        </div>
      </section>

      {/* SHARING SECTION */}

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-red-900 via-red-800 to-rose-700 px-6 py-12 text-center text-white sm:py-16">
          <div aria-hidden="true" className="text-6xl">
            🎅 🎁 🎄
          </div>

          <h2 className="mt-6 text-3xl font-black sm:text-4xl">
            Christmas Is Better Together
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-red-100">
            Invite your friends and family to celebrate the
            holidays with GetKnowify. Spread smiles, laughter
            and a little Christmas magic.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-green-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-green-700"
            >
              Share on WhatsApp
            </a>

            <button
              type="button"
              onClick={handleShare}
              className="rounded-full bg-white px-6 py-3.5 text-sm font-bold text-red-800 transition hover:bg-red-50"
            >
              Share with Friends
            </button>
          </div>

          {shareMessage && (
            <p role="status" className="mt-4 text-sm">
              {shareMessage}
            </p>
          )}
        </div>
      </section>

      {/* SEO CONTENT */}

<section
  id="christmas-article"
  className="journey-content mx-auto max-w-5xl px-5 pb-16 sm:px-8"
>
        <div className="rounded-3xl border border-amber-100 bg-white p-6 sm:p-10">
          <h2 className="text-2xl font-black text-emerald-950 sm:text-3xl">
            Celebrate Christmas with Fun Online Games
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Christmas is a wonderful time to connect with the
            people who matter most. Whether you are hosting a
            holiday party, spending time with your family or
            celebrating with friends online, festive games can
            make the occasion even more memorable.
          </p>

          <h3 className="mt-7 text-xl font-bold text-emerald-950">
            Christmas Games for Friends and Family
          </h3>

          <p className="mt-3 leading-8 text-slate-600">
            Explore Christmas personality quizzes, funny Would
            You Rather questions, holiday trivia and creative
            activities. These games are designed to encourage
            conversation, laughter and friendly competition.
          </p>

          <h3 className="mt-7 text-xl font-bold text-emerald-950">
            More Ways to Have Fun This Holiday Season
          </h3>

          <p className="mt-3 leading-8 text-slate-600">
            Looking for more entertainment? Explore our
            friendship quizzes, interactive games and creative
            ideas for making meaningful memories with your
            favorite people.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/create"
              className="rounded-full bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-800 hover:bg-emerald-100"
            >
              Friendship Quiz →
            </Link>

            <Link
              href="/ideas"
              className="rounded-full bg-red-50 px-5 py-3 text-sm font-bold text-red-800 hover:bg-red-100"
            >
              Explore Game Ideas →
            </Link>

            <Link
              href="/nhie"
              className="rounded-full bg-amber-50 px-5 py-3 text-sm font-bold text-amber-800 hover:bg-amber-100"
            >
              Never Have I Ever →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}

      <section className="mx-auto max-w-4xl px-5 pb-20">
        <h2 className="mb-8 text-center text-3xl font-black text-emerald-950">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-slate-200 bg-white p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-800">
                {faq.question}

                <span
                  aria-hidden="true"
                  className="text-xl text-emerald-700 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* CHRISTMAS CLOSING */}

      <section className="border-t border-emerald-900 bg-emerald-950 px-5 py-10 text-center text-white">
        <p className="text-4xl" aria-hidden="true">
          🎄
        </p>

        <h2 className="mt-4 text-2xl font-black text-amber-200">
          Merry Christmas from GetKnowify!
        </h2>

        <p className="mt-3 text-sm text-emerald-100">
          Wishing you happiness, love, laughter and magical
          memories this holiday season.
        </p>
      </section>
    </div>
  );
}
