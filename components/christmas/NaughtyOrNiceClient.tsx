
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { toBlob } from "html-to-image";

const PAGE_URL =
  "https://www.getknowify.com/christmas/naughty-or-nice";

const questions = [
  {
    question: "You find a lost wallet. What do you do?",
    options: [
      "Return it to its owner",
      "Ask someone to help find the owner",
      "Leave it where it is",
      "Keep it for myself",
    ],
  },
  {
    question: "There is one Christmas cookie left. What happens?",
    options: [
      "Offer it to someone else",
      "Split it with a friend",
      "Eat it myself",
      "Hide the whole cookie jar",
    ],
  },
  {
    question: "A friend needs help wrapping presents.",
    options: [
      "Help happily",
      "Help for a few minutes",
      "Make an excuse",
      "Hide the wrapping paper",
    ],
  },
  {
    question: "You receive a gift you don't like.",
    options: [
      "Thank them sincerely",
      "Smile politely",
      "Ask to exchange it",
      "Complain immediately",
    ],
  },
  {
    question: "Someone cuts ahead of you in a queue.",
    options: [
      "Stay calm and speak politely",
      "Let it go",
      "Grumble loudly",
      "Cut ahead of them",
    ],
  },
  {
    question: "When you make a mistake, you usually...",
    options: [
      "Apologize and fix it",
      "Admit it after thinking",
      "Hope nobody notices",
      "Blame the Christmas elves",
    ],
  },
  {
    question: "Your family is cleaning after a Christmas party.",
    options: [
      "Volunteer to help",
      "Help when asked",
      "Disappear for a while",
      "Pretend to be asleep",
    ],
  },
  {
    question: "A friend tells you a secret.",
    options: [
      "Keep it private",
      "Ask before sharing",
      "Drop a few hints",
      "Tell everyone",
    ],
  },
  {
    question: "You spot someone sitting alone at a party.",
    options: [
      "Invite them to join",
      "Smile and say hello",
      "Wait for them to approach",
      "Ignore them",
    ],
  },
  {
    question: "Santa asks what you want for Christmas.",
    options: [
      "Happiness for everyone",
      "A gift and time with family",
      "Lots of presents",
      "All the presents in the sleigh",
    ],
  },
];

const results = [
  {
    min: 90,
    title: "Santa's Golden Star",
    emoji: "🌟",
    description:
      "You spread kindness and Christmas cheer wherever you go! Santa is incredibly proud of you.",
    background:
      "linear-gradient(135deg, #14532d, #052e16)",
    accent: "#fde68a",
  },
  {
    min: 70,
    title: "Officially Nice",
    emoji: "😇",
    description:
      "Santa has plenty of reasons to put you on the nice list. Keep spreading happiness!",
    background:
      "linear-gradient(135deg, #166534, #064e3b)",
    accent: "#bbf7d0",
  },
  {
    min: 45,
    title: "Festive Mischief Maker",
    emoji: "🎅",
    description:
      "A little kindness and a little mischief make your holidays memorable.",
    background:
      "linear-gradient(135deg, #92400e, #78350f)",
    accent: "#fde68a",
  },
  {
    min: 20,
    title: "Cheeky Christmas Elf",
    emoji: "🧝",
    description:
      "You love a little festive trouble. There is still time to impress Santa!",
    background:
      "linear-gradient(135deg, #6b21a8, #3b0764)",
    accent: "#e9d5ff",
  },
  {
    min: 0,
    title: "Naughty List Legend",
    emoji: "😈",
    description:
      "Your playful mischief might keep Santa's elves busy this year!",
    background:
      "linear-gradient(135deg, #991b1b, #450a0a)",
    accent: "#fecaca",
  },
];

type GameStage = "setup" | "quiz" | "result";

export default function NaughtyOrNiceClient() {
  const cardRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [stage, setStage] = useState<GameStage>("setup");
  const [answers, setAnswers] = useState<number[]>([]);

  const [preparedFile, setPreparedFile] =
    useState<File | null>(null);

  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  const current = answers.length;
  const question = questions[current];

  const totalScore = answers.reduce(
    (total, answer) => total + answer,
    0
  );

  const nicePercentage = Math.round(
    (totalScore / (questions.length * 3)) * 100
  );

  const naughtyPercentage = 100 - nicePercentage;

  const result =
    results.find(
      (item) => nicePercentage >= item.min
    ) || results[results.length - 1];

  const startQuiz = () => {
    setAnswers([]);
    setPreparedFile(null);
    setNotice("");
    setStage("quiz");
  };

  const selectAnswer = (index: number) => {
    if (stage !== "quiz" || !question) return;

    const updatedAnswers = [
      ...answers,
      3 - index,
    ];

    setAnswers(updatedAnswers);

    if (updatedAnswers.length === questions.length) {
      setStage("result");
    }
  };

  const previousQuestion = () => {
    if (answers.length === 0) return;

    setAnswers((previous) =>
      previous.slice(0, -1)
    );
  };

  const restartQuiz = () => {
    setAnswers([]);
    setPreparedFile(null);
    setNotice("");
    setStage("setup");
  };

  // WhatsApp text message.
  const getShareMessage = () => {
    return [
      "\u{1F385} Santa's Naughty or Nice Quiz!",
      "",
      name.trim()
        ? `${name.trim()}'s Christmas Result`
        : "My Christmas Result",
      "",
      `Nice: ${nicePercentage}%`,
      `Naughty: ${naughtyPercentage}%`,
      `Result: ${result.title}`,
      "",
      result.description,
      "",
      "Are you naughty or nice? Take the quiz!",
      PAGE_URL,
    ].join("\n");
  };

  // Generate the actual result card image.
  const createImageFile = async () => {
    if (!cardRef.current) {
      throw new Error("Result card is unavailable.");
    }

    await document.fonts.ready;

    const blob = await toBlob(cardRef.current, {
      pixelRatio: 3,
      cacheBust: true,
    });

    if (!blob) {
      throw new Error("Unable to generate image.");
    }

    return new File(
      [blob],
      "getknowify-naughty-or-nice.png",
      {
        type: "image/png",
      }
    );
  };

  // Save the PNG image.
  const saveImage = (file: File) => {
    const url = window.URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;
    link.download = file.name;

    link.click();

    window.setTimeout(() => {
      window.URL.revokeObjectURL(url);
    }, 30000);
  };

  // Download result card.
  const downloadCard = async () => {
    if (busy) return;

    try {
      setBusy(true);
      setNotice("");

      const file =
        preparedFile || (await createImageFile());

      saveImage(file);

      setNotice("Your result card has been downloaded!");
    } catch (error) {
      console.error(error);

      setNotice(
        "Unable to download the result card. Please try again."
      );
    } finally {
      setBusy(false);
    }
  };

  // Share actual PNG image.
  const shareCard = async () => {
    if (busy) return;

    try {
      setBusy(true);
      setNotice("");

      if (!preparedFile) {
        const file = await createImageFile();

        if (
          typeof navigator.share === "function" &&
          typeof navigator.canShare === "function" &&
          navigator.canShare({
            files: [file],
          })
        ) {
          setPreparedFile(file);

          setNotice(
            "Your card is ready! Tap Share Image Now and choose WhatsApp."
          );
        } else {
          saveImage(file);

          setNotice(
            "Your card has been downloaded. Open WhatsApp and attach the image manually."
          );
        }

        return;
      }

      if (
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({
          files: [preparedFile],
        })
      ) {
        await navigator.share({
          files: [preparedFile],
          title: "My Naughty or Nice Result",
          text: getShareMessage(),
        });
      } else {
        saveImage(preparedFile);

        setNotice(
          "Your card has been downloaded. Attach it manually in WhatsApp."
        );
      }
    } catch (error) {
      if (
        error instanceof Error &&
        error.name === "AbortError"
      ) {
        return;
      }

      console.error(error);

      setNotice(
        "Image sharing is unavailable. Please download your result card instead."
      );
    } finally {
      setBusy(false);
    }
  };

  const shareWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(
        getShareMessage()
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#450a0a] via-[#052e16] to-[#450a0a] px-4 py-10 text-white sm:py-14">
      <div className="mx-auto max-w-4xl">

        {/* Back Button */}
        <Link
          href="/christmas"
          className="text-sm font-bold text-amber-200 transition hover:text-white"
        >
          ← Back to Christmas Games
        </Link>

        {/* Hero Section */}
        <header className="mb-10 mt-8 text-center">
          <div className="text-7xl">
            🎅
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
            GetKnowify Christmas Special 2026
          </p>

          <h1 className="mt-4 text-4xl font-black sm:text-6xl">
            Naughty or Nice Quiz
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-red-100">
            Have you been naughty or nice this year?
            Answer these fun Christmas questions and
            discover where you belong on Santa&apos;s
            legendary list!
          </p>

          <p className="mt-5 text-sm font-semibold text-amber-200">
            Free to play • No login • Instant results
          </p>
        </header>

        {/* Setup Screen */}
        {stage === "setup" && (
          <section className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl sm:p-10">
            <div className="text-center">
              <div className="text-6xl">
                📜
              </div>

              <h2 className="mt-5 text-3xl font-black">
                Santa Is Checking His List!
              </h2>

              <p className="mt-4 leading-7 text-red-100">
                Santa wants to know how you have
                behaved this year. Take this fun
                Christmas personality quiz to find out.
              </p>
            </div>

            <div className="mt-8">
              <label
                htmlFor="player-name"
                className="mb-3 block text-sm font-bold"
              >
                Enter Your Name (Optional)
              </label>

              <input
                id="player-name"
                type="text"
                value={name}
                maxLength={40}
                onChange={(event) =>
                  setName(event.target.value)
                }
                placeholder="Your name"
                className="w-full rounded-xl border border-white/20 bg-black/20 px-5 py-4 text-white outline-none placeholder:text-white/40 focus:border-amber-300"
              />
            </div>

            <div className="mt-7 grid grid-cols-3 gap-3">
              {[
                {
                  emoji: "❓",
                  title: "10 Questions",
                },
                {
                  emoji: "⏱️",
                  title: "2 Minutes",
                },
                {
                  emoji: "🎁",
                  title: "Fun Results",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl bg-black/20 p-4 text-center"
                >
                  <div className="text-3xl">
                    {item.emoji}
                  </div>

                  <p className="mt-3 text-xs font-bold sm:text-sm">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={startQuiz}
              className="mt-8 w-full rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 px-6 py-5 text-xl font-black text-emerald-950 shadow-lg transition hover:brightness-110"
            >
              🎅 Start Naughty or Nice Quiz
            </button>

            <p className="mt-4 text-center text-xs text-red-100">
              Just for fun. Santa won&apos;t actually
              judge you!
            </p>
          </section>
        )}

        {/* Quiz Screen */}
        {stage === "quiz" && question && (
          <section className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl sm:p-10">

            <div className="flex items-center justify-between text-sm font-bold">
              <span>
                Question {current + 1} of{" "}
                {questions.length}
              </span>

              <span className="text-amber-300">
                {Math.round(
                  (current / questions.length) * 100
                )}
                % Complete
              </span>
            </div>

            {/* Progress Bar */}
            <div
              role="progressbar"
              aria-label="Quiz progress"
              aria-valuemin={0}
              aria-valuemax={questions.length}
              aria-valuenow={current}
              className="mt-4 h-3 overflow-hidden rounded-full bg-white/10"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 transition-all duration-300"
                style={{
                  width: `${
                    (current / questions.length) * 100
                  }%`,
                }}
              />
            </div>

            <div className="mt-8 text-center">
              <div className="text-5xl">
                🎄
              </div>

              <h2 className="mt-6 text-2xl font-black leading-relaxed sm:text-3xl">
                {question.question}
              </h2>
            </div>

            {/* Answer Options */}
            <div className="mt-8 space-y-4">
              {question.options.map(
                (option, index) => (
                  <button
                    key={`${current}-${index}`}
                    type="button"
                    onClick={() =>
                      selectAnswer(index)
                    }
                    className="group flex w-full items-center gap-4 rounded-2xl border-2 border-white/15 bg-black/20 p-5 text-left font-bold transition hover:border-amber-300 hover:bg-white/10"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-300 transition group-hover:bg-amber-400 group-hover:text-emerald-950">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span className="flex-1">
                      {option}
                    </span>

                    <span className="text-white/40 group-hover:text-amber-300">
                      →
                    </span>
                  </button>
                )
              )}
            </div>

            {current > 0 && (
              <button
                type="button"
                onClick={previousQuestion}
                className="mt-6 text-sm font-bold text-amber-200 hover:text-white"
              >
                ← Previous Question
              </button>
            )}
          </section>
        )}

        {/* Result Screen */}
        {stage === "result" && (
          <section className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl sm:p-8">
            <div className="mb-7 text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-amber-300">
                Quiz Completed
              </p>

              <h2 className="mt-3 text-3xl font-black">
                Santa&apos;s Verdict Is Here!
              </h2>
            </div>

            {/* Downloadable Result Card */}
            <div
              ref={cardRef}
              style={{
                background: result.background,
                color: "#ffffff",
              }}
              className="relative overflow-hidden rounded-2xl p-4 sm:p-6"
            >
              <div
                style={{
                  borderColor: result.accent,
                }}
                className="rounded-xl border-2 px-5 py-10 text-center sm:px-8"
              >
                <p
                  style={{
                    color: result.accent,
                  }}
                  className="text-xl tracking-widest"
                >
                  ✦ ❄ ✦ ❄ ✦
                </p>

                <p
                  style={{
                    color: result.accent,
                  }}
                  className="mt-6 text-xs font-bold uppercase tracking-[0.2em]"
                >
                  Santa&apos;s Official Christmas List
                </p>

                <div className="mt-6 text-8xl">
                  {result.emoji}
                </div>

                <p className="mt-6 break-words text-xl font-bold">
                  {name.trim()
                    ? `${name.trim()}, you are...`
                    : "Your Christmas Result"}
                </p>

                <h3
                  style={{
                    color: result.accent,
                  }}
                  className="mt-4 text-3xl font-black sm:text-5xl"
                >
                  {result.title}
                </h3>

                {/* Nice and Naughty Scores */}
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div
                    style={{
                      backgroundColor:
                        "rgba(255,255,255,0.10)",
                    }}
                    className="rounded-2xl p-5"
                  >
                    <div className="text-3xl">
                      😇
                    </div>

                    <p
                      style={{
                        color: "#86efac",
                      }}
                      className="mt-3 text-4xl font-black sm:text-5xl"
                    >
                      {nicePercentage}%
                    </p>

                    <p className="mt-2 font-bold">
                      Nice
                    </p>
                  </div>

                  <div
                    style={{
                      backgroundColor:
                        "rgba(255,255,255,0.10)",
                    }}
                    className="rounded-2xl p-5"
                  >
                    <div className="text-3xl">
                      😈
                    </div>

                    <p
                      style={{
                        color: "#fca5a5",
                      }}
                      className="mt-3 text-4xl font-black sm:text-5xl"
                    >
                      {naughtyPercentage}%
                    </p>

                    <p className="mt-2 font-bold">
                      Naughty
                    </p>
                  </div>
                </div>

                {/* Result Meter */}
                <div
                  style={{
                    backgroundColor: "#dc2626",
                  }}
                  className="mt-7 h-5 overflow-hidden rounded-full"
                >
                  <div
                    style={{
                      width: `${nicePercentage}%`,
                      backgroundColor: "#22c55e",
                    }}
                    className="h-full rounded-full"
                  />
                </div>

                <div className="mt-3 flex justify-between text-xs font-bold">
                  <span>😇 Nice</span>
                  <span>Naughty 😈</span>
                </div>

                <p className="mx-auto mt-7 max-w-lg text-base leading-8 sm:text-lg">
                  {result.description}
                </p>

                <p
                  style={{
                    color: result.accent,
                  }}
                  className="mt-7 font-serif text-2xl font-bold italic"
                >
                  Merry Christmas!
                </p>

                <p
                  style={{
                    color: result.accent,
                  }}
                  className="mt-6 text-xl tracking-widest"
                >
                  ✦ ❄ ✦ ❄ ✦
                </p>

                <p className="mt-6 text-xs font-semibold">
                  Created with GetKnowify.com
                </p>

                <p className="mt-2 text-xs">
                  Christmas Special 2026
                </p>
              </div>
            </div>

            {/* Sharing Buttons */}
            <div className="mt-7 space-y-3">
              <button
                type="button"
                disabled={busy}
                onClick={downloadCard}
                className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-6 py-4 font-extrabold text-emerald-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                📥 Download Result Card
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={shareCard}
                className="w-full rounded-xl bg-green-600 px-6 py-4 font-extrabold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {busy
                  ? "Preparing Your Result Card..."
                  : preparedFile
                  ? "🎁 Share Image Now"
                  : "🎁 Share Result Card"}
              </button>

              <button
                type="button"
                onClick={shareWhatsApp}
                className="w-full rounded-xl border border-green-400/40 bg-green-500/10 px-6 py-4 font-bold text-green-200 transition hover:bg-green-500/20"
              >
                Share Text on WhatsApp
              </button>

              {notice && (
                <p
                  role="status"
                  className="rounded-xl border border-amber-300/20 bg-amber-300/10 p-4 text-sm leading-6 text-amber-100"
                >
                  {notice}
                </p>
              )}

              <button
                type="button"
                disabled={busy}
                onClick={restartQuiz}
                className="w-full rounded-xl border border-white/20 px-6 py-4 font-bold transition hover:bg-white/10 disabled:opacity-50"
              >
                🔄 Play Again
              </button>
            </div>
          </section>
        )}

        {/* How It Works */}
        <section className="mt-14">
          <h2 className="mb-7 text-center text-3xl font-black">
            How to Play
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                emoji: "✍️",
                title: "Enter Your Name",
                description:
                  "Personalize your Christmas quiz result with your name.",
              },
              {
                emoji: "❓",
                title: "Answer Questions",
                description:
                  "Answer 10 fun questions about your habits and personality.",
              },
              {
                emoji: "🎁",
                title: "Discover Your Result",
                description:
                  "Find out whether you are naughty or nice and share your result.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center"
              >
                <div className="text-5xl">
                  {item.emoji}
                </div>

                <h3 className="mt-5 text-xl font-extrabold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-red-100">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SEO Content */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <h2 className="text-2xl font-black">
            Free Christmas Naughty or Nice Quiz 2026
          </h2>

          <p className="mt-5 leading-8 text-red-100">
            Are you on Santa&apos;s naughty list or
            nice list? Get into the festive spirit
            with GetKnowify&apos;s free Christmas
            Naughty or Nice Quiz. Answer entertaining
            questions and discover your Christmas
            personality.
          </p>

          <p className="mt-4 leading-8 text-red-100">
            Our Christmas quiz is perfect for friends,
            families, holiday parties and festive
            gatherings. Get your personalized naughty
            and nice percentages, download your
            Christmas result card and challenge your
            friends to take the quiz.
          </p>

          <p className="mt-4 leading-8 text-red-100">
            This quiz is designed for entertainment
            purposes only and is not a scientific
            personality or character assessment.
          </p>

          {/* FAQs */}
          <h2 className="mt-10 text-2xl font-black">
            Frequently Asked Questions
          </h2>

          <div className="mt-6 space-y-3">
            {[
              {
                question:
                  "Is the Naughty or Nice Quiz free?",
                answer:
                  "Yes! You can play the quiz for free without registration or payment.",
              },
              {
                question:
                  "How many questions are in the quiz?",
                answer:
                  "The quiz contains 10 fun Christmas personality questions.",
              },
              {
                question:
                  "How is my naughty or nice score calculated?",
                answer:
                  "Each answer receives between zero and three points. Your nice percentage is calculated from your total score.",
              },
              {
                question:
                  "Can I download my Christmas result?",
                answer:
                  "Yes. You can download your personalized result card as a PNG image.",
              },
              {
                question:
                  "Can I share my result on WhatsApp?",
                answer:
                  "Yes. Supported devices can share the actual result card image using the native sharing menu. You can also download the card and attach it manually.",
              },
              {
                question:
                  "Can I take the quiz more than once?",
                answer:
                  "Absolutely! Click Play Again to restart the quiz whenever you want.",
              },
              {
                question:
                  "Is this a real personality assessment?",
                answer:
                  "No. The Naughty or Nice Quiz is a fun Christmas entertainment activity.",
              },
            ].map((faq) => (
              <details
                key={faq.question}
                className="rounded-xl border border-white/10 bg-white/5 p-5"
              >
                <summary className="cursor-pointer font-bold">
                  {faq.question}
                </summary>

                <p className="mt-3 text-sm leading-7 text-red-100">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Related Christmas Games */}
        <section className="mt-14">
          <h2 className="mb-7 text-center text-3xl font-black">
            More Christmas Fun
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "Christmas Would You Rather",
                emoji: "🎄",
                href: "/christmas/would-you-rather",
                color:
                  "from-emerald-800 to-green-600",
              },
              {
                title: "Create Christmas Wishes",
                emoji: "💌",
                href: "/christmas/wishes",
                color:
                  "from-pink-700 to-rose-500",
              },
              {
                title: "Secret Santa Generator",
                emoji: "🎁",
                href: "/christmas/secret-santa",
                color:
                  "from-red-900 to-red-600",
              },
            ].map((game) => (
              <Link
                key={game.href}
                href={game.href}
                className={`rounded-2xl border border-white/10 bg-gradient-to-br ${game.color} p-6 text-center shadow-lg transition hover:-translate-y-1`}
              >
                <div className="text-5xl">
                  {game.emoji}
                </div>

                <h3 className="mt-4 text-lg font-extrabold">
                  {game.title}
                </h3>

                <p className="mt-4 text-sm font-bold text-amber-200">
                  Play Now →
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-red-100">
          Made for Christmas fun by{" "}
          <Link
            href="/"
            className="font-bold text-amber-300 hover:text-white"
          >
            GetKnowify
          </Link>
          {" "}🎄
        </footer>
      </div>
    </main>
  );
}
