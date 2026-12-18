
"use client";

import { useState } from "react";
import Link from "next/link";

const questions = [
  {
    question: "Would you rather...",
    a: "Receive one big Christmas gift",
    b: "Receive ten small Christmas gifts",
  },
  {
    question: "Would you rather...",
    a: "Live in a house made of gingerbread",
    b: "Live in a house made of candy canes",
  },
  {
    question: "Would you rather...",
    a: "Have Christmas every month",
    b: "Have your birthday twice a year",
  },
  {
    question: "Would you rather...",
    a: "Meet Santa Claus",
    b: "Meet the real Christmas elves",
  },
  {
    question: "Would you rather...",
    a: "Decorate a giant Christmas tree",
    b: "Decorate your entire house with lights",
  },
  {
    question: "Would you rather...",
    a: "Get unlimited Christmas cookies",
    b: "Get unlimited hot chocolate",
  },
  {
    question: "Would you rather...",
    a: "Spend Christmas in the snow",
    b: "Spend Christmas on a sunny beach",
  },
  {
    question: "Would you rather...",
    a: "Ride in Santa's sleigh",
    b: "Visit Santa's workshop",
  },
  {
    question: "Would you rather...",
    a: "Wear an ugly Christmas sweater",
    b: "Wear a Santa costume all day",
  },
  {
    question: "Would you rather...",
    a: "Open presents on Christmas Eve",
    b: "Open presents on Christmas morning",
  },
  {
    question: "Would you rather...",
    a: "Build a huge snowman",
    b: "Have an epic snowball fight",
  },
  {
    question: "Would you rather...",
    a: "Eat Christmas dinner every day",
    b: "Eat Christmas desserts every day",
  },
  {
    question: "Would you rather...",
    a: "Be Santa for one night",
    b: "Be one of Santa's elves for a week",
  },
  {
    question: "Would you rather...",
    a: "Get a puppy for Christmas",
    b: "Get a kitten for Christmas",
  },
  {
    question: "Would you rather...",
    a: "Sing Christmas carols in public",
    b: "Dance to Christmas music in public",
  },
  {
    question: "Would you rather...",
    a: "Have a white Christmas every year",
    b: "Have a warm Christmas every year",
  },
  {
    question: "Would you rather...",
    a: "Travel around the world with Santa",
    b: "Stay at the North Pole for a week",
  },
  {
    question: "Would you rather...",
    a: "Get your dream phone for Christmas",
    b: "Get your dream gaming setup for Christmas",
  },
  {
    question: "Would you rather...",
    a: "Make a snow angel",
    b: "Build an igloo",
  },
  {
    question: "Would you rather...",
    a: "Have magical Christmas powers",
    b: "Have a reindeer as your best friend",
  },
  {
    question: "Would you rather...",
    a: "Watch Christmas movies all day",
    b: "Play Christmas games all day",
  },
  {
    question: "Would you rather...",
    a: "Eat only candy canes for a day",
    b: "Eat only gingerbread for a day",
  },
  {
    question: "Would you rather...",
    a: "Find a surprise gift under your tree",
    b: "Find a surprise trip ticket under your tree",
  },
  {
    question: "Would you rather...",
    a: "Have a Christmas party with friends",
    b: "Have a quiet Christmas with family",
  },
  {
    question: "Would you rather...",
    a: "Meet your favorite celebrity at Christmas",
    b: "Spend Christmas with your best friend",
  },
  {
    question: "Would you rather...",
    a: "Have a never-ending Christmas playlist",
    b: "Have a never-ending Christmas movie collection",
  },
  {
    question: "Would you rather...",
    a: "Wrap presents perfectly",
    b: "Decorate a Christmas tree perfectly",
  },
  {
    question: "Would you rather...",
    a: "Get one mystery gift",
    b: "Choose all your own gifts",
  },
  {
    question: "Would you rather...",
    a: "Have a magical talking reindeer",
    b: "Have a magical talking snowman",
  },
  {
    question: "Would you rather...",
    a: "Spend Christmas in New York",
    b: "Spend Christmas in Lapland",
  },
  {
    question: "Would you rather...",
    a: "Have unlimited Christmas lights",
    b: "Have unlimited Christmas decorations",
  },
  {
    question: "Would you rather...",
    a: "Go ice skating",
    b: "Go sledding",
  },
  {
    question: "Would you rather...",
    a: "Receive handmade gifts",
    b: "Receive expensive gifts",
  },
  {
    question: "Would you rather...",
    a: "Have snow fall whenever you want",
    b: "Make Christmas lights glow with your mind",
  },
  {
    question: "Would you rather...",
    a: "Cook Christmas dinner",
    b: "Clean up after Christmas dinner",
  },
  {
    question: "Would you rather...",
    a: "Have a secret Santa surprise",
    b: "Know exactly who bought every gift",
  },
  {
    question: "Would you rather...",
    a: "Spend Christmas in a cozy cabin",
    b: "Spend Christmas in a luxury hotel",
  },
  {
    question: "Would you rather...",
    a: "Have a Christmas tree that decorates itself",
    b: "Have presents that wrap themselves",
  },
  {
    question: "Would you rather...",
    a: "Listen to Christmas music for a week",
    b: "Watch Christmas movies for a week",
  },
  {
    question: "Would you rather...",
    a: "Give everyone the perfect gift",
    b: "Receive the perfect gift yourself",
  },
  {
    question: "Would you rather...",
    a: "Have a snow day every Christmas",
    b: "Have a surprise holiday every December",
  },
  {
    question: "Would you rather...",
    a: "Be able to fly like Santa",
    b: "Be able to teleport anywhere",
  },
  {
    question: "Would you rather...",
    a: "Have a giant Christmas feast",
    b: "Have a giant Christmas dessert buffet",
  },
  {
    question: "Would you rather...",
    a: "Celebrate Christmas with your childhood friends",
    b: "Celebrate Christmas with new friends",
  },
  {
    question: "Would you rather...",
    a: "Find out how Santa delivers presents",
    b: "Find out where all the lost Christmas socks go",
  },
  {
    question: "Would you rather...",
    a: "Have Christmas lights in every room",
    b: "Have a Christmas tree in every room",
  },
  {
    question: "Would you rather...",
    a: "Get a surprise gift from Santa",
    b: "Give Santa a surprise gift",
  },
  {
    question: "Would you rather...",
    a: "Spend Christmas with no internet",
    b: "Spend Christmas with no television",
  },
  {
    question: "Would you rather...",
    a: "Have a magical Christmas morning",
    b: "Have a magical New Year's Eve",
  },
  {
    question: "Would you rather...",
    a: "Keep Christmas decorations up all year",
    b: "Start decorating for Christmas in October",
  },
];

export default function ChristmasWouldYouRather() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<("A" | "B")[]>([]);
  const [finished, setFinished] = useState(false);

  const chooseAnswer = (answer: "A" | "B") => {
    const updated = [...answers, answer];
    setAnswers(updated);

    if (current === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrent((prev) => prev + 1);
    }
  };

  const restart = () => {
    setCurrent(0);
    setAnswers([]);
    setFinished(false);
  };

  const aCount = answers.filter((answer) => answer === "A").length;
  const bCount = answers.filter((answer) => answer === "B").length;

  const shareResult = () => {
    const message = `🎄 I played Christmas Would You Rather on GetKnowify!\n\nI chose Option A ${aCount} times and Option B ${bCount} times.\n\nPlay here: https://getknowify.com/christmas/would-you-rather`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#061c16] via-[#0b3024] to-[#061c16] px-4 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/christmas"
          className="text-sm text-emerald-200 hover:text-white"
        >
          ← Back to Christmas Special
        </Link>

        <header className="mb-10 mt-8 text-center">
          <div className="mb-3 text-5xl">🎄</div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">
            GetKnowify Christmas Games
          </p>
          <h1 className="mt-3 text-3xl font-black sm:text-5xl">
            Christmas Would You Rather?
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-emerald-100">
            Make your Christmas more fun! Pick between two festive choices
            and see what you would rather do.
          </p>
        </header>

        {!finished ? (
          <section className="rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="mb-7 flex items-center justify-between gap-4">
              <span className="text-sm font-semibold text-emerald-100">
                Question {current + 1} of {questions.length}
              </span>
              <span className="text-sm font-semibold text-amber-300">
                {Math.round(((current + 1) / questions.length) * 100)}%
              </span>
            </div>

            <div className="mb-8 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-amber-400 transition-all duration-300"
                style={{
                  width: `${((current + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h2 className="mb-8 text-center text-2xl font-extrabold sm:text-3xl">
              {questions[current].question}
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <button
                onClick={() => chooseAnswer("A")}
                className="group min-h-48 rounded-2xl border-2 border-emerald-300/40 bg-emerald-700/60 p-6 text-center transition hover:-translate-y-1 hover:border-amber-300 hover:bg-emerald-600 focus:outline-none focus:ring-4 focus:ring-amber-300/40"
              >
                <span className="mb-4 block text-sm font-black uppercase tracking-widest text-amber-300">
                  Option A
                </span>
                <span className="text-xl font-bold leading-relaxed">
                  {questions[current].a}
                </span>
              </button>

              <button
                onClick={() => chooseAnswer("B")}
                className="group min-h-48 rounded-2xl border-2 border-red-300/40 bg-red-800/50 p-6 text-center transition hover:-translate-y-1 hover:border-amber-300 hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-amber-300/40"
              >
                <span className="mb-4 block text-sm font-black uppercase tracking-widest text-amber-300">
                  Option B
                </span>
                <span className="text-xl font-bold leading-relaxed">
                  {questions[current].b}
                </span>
              </button>
            </div>

            <p className="mt-7 text-center text-sm text-emerald-200">
              🎁 There are no wrong answers. Just have fun!
            </p>
          </section>
        ) : (
          <section className="rounded-3xl border border-amber-300/30 bg-white/10 p-7 text-center shadow-2xl backdrop-blur sm:p-10">
            <div className="text-6xl">🎅</div>
            <h2 className="mt-5 text-3xl font-black sm:text-4xl">
              Merry Christmas!
            </h2>
            <p className="mt-3 text-emerald-100">
              You completed all {questions.length} questions!
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-emerald-700/60 p-6">
                <p className="text-sm font-bold uppercase text-emerald-200">
                  Option A
                </p>
                <p className="mt-2 text-4xl font-black">{aCount}</p>
                <p className="mt-1 text-sm text-emerald-100">choices</p>
              </div>

              <div className="rounded-2xl bg-red-800/50 p-6">
                <p className="text-sm font-bold uppercase text-red-200">
                  Option B
                </p>
                <p className="mt-2 text-4xl font-black">{bCount}</p>
                <p className="mt-1 text-sm text-red-100">choices</p>
              </div>
            </div>

            <p className="mt-6 text-lg font-semibold text-amber-200">
              {aCount > bCount
                ? "You're Team A! 🎄"
                : bCount > aCount
                ? "You're Team B! 🎁"
                : "You're perfectly balanced! ⚖️"}
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                onClick={restart}
                className="rounded-xl bg-amber-400 px-7 py-3 font-extrabold text-emerald-950 transition hover:bg-amber-300"
              >
                Play Again
              </button>

              <button
                onClick={shareResult}
                className="rounded-xl border border-white/30 px-7 py-3 font-bold transition hover:bg-white/10"
              >
                Share on WhatsApp
              </button>
            </div>
          </section>
        )}

        <footer className="mt-10 text-center text-sm text-emerald-200">
          More festive fun at{" "}
          <Link href="/christmas" className="font-bold text-amber-300 underline">
            GetKnowify Christmas Special
          </Link>
        </footer>
      </div>
    </main>
  );
}
