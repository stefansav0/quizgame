
"use client";

import { useState } from "react";
import Link from "next/link";

type Personality = "santa" | "elf" | "grinch" | "reindeer";

type Question = {
  question: string;
  options: {
    text: string;
    type: Personality;
  }[];
};

const questions: Question[] = [
  {
    question: "What is your favorite thing about Christmas?",
    options: [
      { text: "Giving gifts to everyone 🎁", type: "santa" },
      { text: "Decorating everything 🎨", type: "elf" },
      { text: "Enjoying the holidays alone 😴", type: "grinch" },
      { text: "Going on winter adventures ❄️", type: "reindeer" },
    ],
  },
  {
    question: "How do you prepare for Christmas?",
    options: [
      { text: "Make handmade decorations", type: "elf" },
      { text: "Plan exciting holiday trips", type: "reindeer" },
      { text: "Buy gifts for everyone", type: "santa" },
      { text: "Wait until the last minute", type: "grinch" },
    ],
  },
  {
    question: "Choose your perfect Christmas evening.",
    options: [
      { text: "Watching movies alone", type: "grinch" },
      { text: "Having dinner with family", type: "santa" },
      { text: "Exploring Christmas markets", type: "reindeer" },
      { text: "Baking festive cookies", type: "elf" },
    ],
  },
  {
    question: "What is your ideal Christmas gift?",
    options: [
      { text: "A surprise adventure", type: "reindeer" },
      { text: "Something creative", type: "elf" },
      { text: "A peaceful day off", type: "grinch" },
      { text: "Seeing my loved ones happy", type: "santa" },
    ],
  },
  {
    question: "How would your friends describe you?",
    options: [
      { text: "Kind and generous", type: "santa" },
      { text: "Funny and sarcastic", type: "grinch" },
      { text: "Creative and cheerful", type: "elf" },
      { text: "Adventurous and outgoing", type: "reindeer" },
    ],
  },
  {
    question: "Choose a Christmas treat.",
    options: [
      { text: "Gingerbread cookies", type: "elf" },
      { text: "Hot chocolate", type: "reindeer" },
      { text: "Milk and cookies", type: "santa" },
      { text: "Anything that isn't festive", type: "grinch" },
    ],
  },
  {
    question: "What is your role at a Christmas party?",
    options: [
      { text: "The quiet observer", type: "grinch" },
      { text: "The life of the party", type: "reindeer" },
      { text: "The caring host", type: "santa" },
      { text: "The game organizer", type: "elf" },
    ],
  },
  {
    question: "Pick your dream Christmas destination.",
    options: [
      { text: "A snowy mountain", type: "reindeer" },
      { text: "Santa's workshop", type: "elf" },
      { text: "A quiet cabin", type: "grinch" },
      { text: "Home with my family", type: "santa" },
    ],
  },
  {
    question: "How do you react to Christmas music?",
    options: [
      { text: "Sing along happily", type: "santa" },
      { text: "Turn it off immediately", type: "grinch" },
      { text: "Dance to every song", type: "reindeer" },
      { text: "Create my own festive playlist", type: "elf" },
    ],
  },
  {
    question: "Choose a Christmas superpower.",
    options: [
      { text: "Make magical toys", type: "elf" },
      { text: "Deliver gifts worldwide", type: "santa" },
      { text: "Fly through the snowy sky", type: "reindeer" },
      { text: "Disappear from crowded parties", type: "grinch" },
    ],
  },
  {
    question: "What makes you happiest during the holidays?",
    options: [
      { text: "Having time to myself", type: "grinch" },
      { text: "Making someone smile", type: "santa" },
      { text: "Creating something special", type: "elf" },
      { text: "Trying something new", type: "reindeer" },
    ],
  },
  {
    question: "Choose your Christmas motto.",
    options: [
      { text: "Adventure is calling!", type: "reindeer" },
      { text: "Spread joy everywhere!", type: "santa" },
      { text: "Keep calm and stay cozy.", type: "grinch" },
      { text: "Make every moment magical!", type: "elf" },
    ],
  },
];

const personalities = {
  santa: {
    title: "Santa Claus",
    emoji: "🎅",
    subtitle: "The Heart of Christmas",
    description:
      "You are generous, warm-hearted and love making people happy. Christmas is all about kindness, family and spreading joy for you.",
    traits: ["Generous", "Caring", "Warm-hearted", "Thoughtful"],
    color: "from-red-800 to-red-500",
  },
  elf: {
    title: "Christmas Elf",
    emoji: "🧝",
    subtitle: "The Creative Christmas Spirit",
    description:
      "You are cheerful, creative and full of festive energy. You love decorations, surprises and making every Christmas moment special.",
    traits: ["Creative", "Energetic", "Playful", "Optimistic"],
    color: "from-emerald-800 to-green-500",
  },
  grinch: {
    title: "The Grinch",
    emoji: "💚",
    subtitle: "The Independent Christmas Soul",
    description:
      "You enjoy Christmas on your own terms. You are independent, witty and secretly have a soft spot for the people you love.",
    traits: ["Independent", "Witty", "Honest", "Unique"],
    color: "from-lime-900 to-green-600",
  },
  reindeer: {
    title: "Christmas Reindeer",
    emoji: "🦌",
    subtitle: "The Festive Adventurer",
    description:
      "You are adventurous, friendly and always ready for something exciting. You bring energy and unforgettable memories to the holiday season.",
    traits: ["Adventurous", "Friendly", "Confident", "Fun-loving"],
    color: "from-amber-800 to-orange-500",
  },
};

export default function ChristmasPersonalityClient() {
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<Personality[]>([]);

  const current = answers.length;
  const finished = current === questions.length;

  const progress = Math.round(
    (current / questions.length) * 100
  );

  const scores: Record<Personality, number> = {
    santa: 0,
    elf: 0,
    grinch: 0,
    reindeer: 0,
  };

  answers.forEach((answer) => {
    scores[answer]++;
  });

  const highestScore = Math.max(...Object.values(scores));

  // Use the most recent matching answer to resolve ties.
  const winner =
    [...answers]
      .reverse()
      .find((answer) => scores[answer] === highestScore) ??
    "santa";

  const result = personalities[winner];

  const selectAnswer = (type: Personality) => {
    setAnswers((previous) =>
      previous.length < questions.length
        ? [...previous, type]
        : previous
    );
  };

  const restart = () => {
    setAnswers([]);
    setStarted(true);
  };

  const shareResult = () => {
    const message =
      `${result.emoji} My Christmas personality is ${result.title}!\n\n` +
      `${result.subtitle}\n\n` +
      `Discover your Christmas personality on GetKnowify!\n` +
      `https://www.getknowify.com/christmas/personality-quiz`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#061c16] via-[#0b3024] to-[#061c16] px-4 py-10 text-white sm:py-14">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/christmas"
          className="text-sm font-semibold text-emerald-200 transition hover:text-white"
        >
          ← Back to Christmas Games
        </Link>

        <header className="mb-10 mt-8 text-center">
          <div className="text-6xl">🎄</div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
            GetKnowify Christmas Special
          </p>

          <h1 className="mt-4 text-3xl font-black sm:text-5xl">
            Christmas Personality Quiz
          </h1>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-emerald-100">
            Are you Santa Claus, a cheerful Elf, the Grinch
            or an adventurous Reindeer? Discover your
            festive personality!
          </p>
        </header>

        {/* Start Screen */}
        {!started && (
          <section className="rounded-3xl border border-white/10 bg-white/10 p-6 text-center shadow-2xl backdrop-blur sm:p-10">
            <h2 className="text-2xl font-black sm:text-3xl">
              Which Christmas Character Are You?
            </h2>

            <div className="my-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {Object.entries(personalities).map(
                ([key, personality]) => (
                  <div
                    key={key}
                    className={`rounded-2xl bg-gradient-to-br ${personality.color} p-5 shadow-lg`}
                  >
                    <div className="text-5xl">
                      {personality.emoji}
                    </div>

                    <p className="mt-3 text-sm font-bold">
                      {personality.title}
                    </p>
                  </div>
                )
              )}
            </div>

            <p className="text-emerald-100">
              12 fun questions • Free to play • No login
            </p>

            <button
              type="button"
              onClick={() => setStarted(true)}
              className="mt-8 rounded-xl bg-amber-400 px-10 py-4 text-lg font-extrabold text-emerald-950 shadow-lg transition hover:-translate-y-1 hover:bg-amber-300"
            >
              Start Quiz →
            </button>
          </section>
        )}

        {/* Quiz Screen */}
        {started && !finished && (
          <section className="rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="mb-4 flex items-center justify-between text-sm font-bold">
              <span className="text-emerald-100">
                Question {current + 1} of {questions.length}
              </span>

              <span className="text-amber-300">
                {progress}% Completed
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="Quiz progress"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mb-8 h-3 overflow-hidden rounded-full bg-white/10"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-300 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <h2 className="mb-8 text-center text-2xl font-extrabold sm:text-3xl">
              {questions[current].question}
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              {questions[current].options.map(
                (option, index) => (
                  <button
                    key={`${current}-${index}`}
                    type="button"
                    onClick={() => selectAnswer(option.type)}
                    className="group flex min-h-24 items-center gap-4 rounded-2xl border border-white/20 bg-emerald-900/60 p-5 text-left transition hover:-translate-y-1 hover:border-amber-300 hover:bg-emerald-800 focus-visible:ring-4 focus-visible:ring-amber-300/40"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 font-black text-amber-300 transition group-hover:bg-amber-400 group-hover:text-emerald-950">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span className="font-bold leading-relaxed">
                      {option.text}
                    </span>
                  </button>
                )
              )}
            </div>

            <div className="mt-7 flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={current === 0}
                onClick={() =>
                  setAnswers((previous) =>
                    previous.slice(0, -1)
                  )
                }
                className="text-sm font-semibold text-emerald-200 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                ← Previous
              </button>

              <p className="text-right text-xs text-emerald-200 sm:text-sm">
                Choose what feels most like you!
              </p>
            </div>
          </section>
        )}

        {/* Result Screen */}
        {started && finished && (
          <section className="overflow-hidden rounded-3xl border border-amber-300/30 bg-white/10 shadow-2xl">
            <div
              className={`bg-gradient-to-br ${result.color} p-8 text-center sm:p-12`}
            >
              <p className="text-sm font-bold uppercase tracking-widest text-white/80">
                Your Christmas Personality
              </p>

              <div className="my-6 text-8xl">
                {result.emoji}
              </div>

              <h2 className="text-4xl font-black sm:text-5xl">
                {result.title}
              </h2>

              <p className="mt-3 text-lg font-semibold text-white/90">
                {result.subtitle}
              </p>
            </div>

            <div className="p-6 text-center sm:p-10">
              <p className="mx-auto max-w-xl text-lg leading-8 text-emerald-100">
                {result.description}
              </p>

              <h3 className="mt-8 text-xl font-extrabold text-amber-300">
                Your Personality Traits
              </h3>

              <div className="mt-4 flex flex-wrap justify-center gap-3">
                {result.traits.map((trait) => (
                  <span
                    key={trait}
                    className="rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-bold text-amber-200"
                  >
                    {trait}
                  </span>
                ))}
              </div>

              {/* Personality Breakdown */}
              <div className="mx-auto mt-10 max-w-lg space-y-5 text-left">
                <h3 className="text-center text-xl font-extrabold">
                  Your Answer Breakdown
                </h3>

                {(
                  Object.keys(personalities) as Personality[]
                ).map((type) => {
                  const percentage = Math.round(
                    (scores[type] / questions.length) * 100
                  );

                  return (
                    <div key={type}>
                      <div className="mb-2 flex justify-between text-sm font-semibold">
                        <span>
                          {personalities[type].emoji}{" "}
                          {personalities[type].title}
                        </span>

                        <span>{percentage}%</span>
                      </div>

                      <div className="h-3 overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${personalities[type].color}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={shareResult}
                  className="rounded-xl bg-green-600 px-7 py-4 font-extrabold transition hover:bg-green-500"
                >
                  Share on WhatsApp
                </button>

                <button
                  type="button"
                  onClick={restart}
                  className="rounded-xl bg-amber-400 px-7 py-4 font-extrabold text-emerald-950 transition hover:bg-amber-300"
                >
                  Play Again
                </button>
              </div>

              <Link
                href="/christmas"
                className="mt-6 inline-block text-sm font-bold text-emerald-200 underline hover:text-white"
              >
                Explore More Christmas Games →
              </Link>
            </div>
          </section>
        )}

        {/* SEO Content */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold">
            Discover Your Christmas Personality
          </h2>

          <p className="mt-4 leading-7 text-emerald-100">
            Our free Christmas personality quiz is a fun
            holiday activity for friends, families, couples
            and Christmas parties. Answer 12 festive
            questions to discover which Christmas character
            best matches your choices.
          </p>

          <h2 className="mt-8 text-2xl font-extrabold">
            Frequently Asked Questions
          </h2>

          <div className="mt-5 space-y-3">
            {[
              {
                question: "Is the Christmas personality quiz free?",
                answer:
                  "Yes! You can play the quiz for free without creating an account.",
              },
              {
                question: "How many questions are in the quiz?",
                answer:
                  "The quiz includes 12 Christmas-themed personality questions.",
              },
              {
                question: "What Christmas characters can I get?",
                answer:
                  "You can get Santa Claus, a Christmas Elf, the Grinch or a Christmas Reindeer.",
              },
              {
                question: "Can I share my Christmas personality result?",
                answer:
                  "Yes! After completing the quiz, you can share your result with friends and family on WhatsApp.",
              },
              {
                question: "Is this a real psychological personality test?",
                answer:
                  "No. This quiz is designed purely for festive entertainment.",
              },
            ].map((faq) => (
              <details
                key={faq.question}
                className="rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <summary className="cursor-pointer font-bold">
                  {faq.question}
                </summary>

                <p className="mt-3 text-sm leading-7 text-emerald-100">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <footer className="mt-10 text-center text-sm text-emerald-200">
          Made for festive fun by{" "}
          <Link
            href="/"
            className="font-bold text-amber-300"
          >
            GetKnowify
          </Link>
          {" "}🎄
        </footer>
      </div>
    </main>
  );
}
