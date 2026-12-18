
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Link from "next/link";
import { toBlob } from "html-to-image";

import {
  triviaQuestions,
  type TriviaQuestion,
  type TriviaDifficulty,
} from "@/data/christmas/triviaQuestions";

const PAGE_URL =
  "https://www.getknowify.com/christmas/trivia";

const QUESTION_TIME = 20;

type GameStage = "setup" | "playing" | "result";

type Difficulty = TriviaDifficulty | "mixed";

type AnswerRecord = {
  question: TriviaQuestion;
  selectedAnswer: number | null;
  correct: boolean;
};

const difficulties: {
  id: Difficulty;
  title: string;
  emoji: string;
  description: string;
}[] = [
  {
    id: "easy",
    title: "Easy",
    emoji: "🎄",
    description: "Perfect for everyone",
  },
  {
    id: "medium",
    title: "Medium",
    emoji: "🎅",
    description: "A festive challenge",
  },
  {
    id: "hard",
    title: "Hard",
    emoji: "🔥",
    description: "For Christmas experts",
  },
  {
    id: "mixed",
    title: "Mixed",
    emoji: "🎁",
    description: "All difficulty levels",
  },
];

const questionCounts = [10, 15, 20];

function shuffle<T>(items: T[]): T[] {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(
      Math.random() * (i + 1)
    );

    [result[i], result[j]] = [
      result[j],
      result[i],
    ];
  }

  return result;
}

function shuffleQuestion(
  question: TriviaQuestion
): TriviaQuestion {
  const options = shuffle(
    question.options.map((text, index) => ({
      text,
      correct: index === question.correctAnswer,
    }))
  );

  return {
    ...question,
    options: options.map((option) => option.text),
    correctAnswer: options.findIndex(
      (option) => option.correct
    ),
  };
}

function getResult(percentage: number) {
  if (percentage === 100) {
    return {
      emoji: "🏆",
      title: "Christmas Trivia Champion",
      description:
        "Absolutely perfect! You are a true Christmas trivia master.",
      background:
        "linear-gradient(135deg, #422006, #78350f, #171717)",
      accent: "#fde68a",
    };
  }

  if (percentage >= 80) {
    return {
      emoji: "🌟",
      title: "Christmas Expert",
      description:
        "Amazing work! Your Christmas knowledge is truly impressive.",
      background:
        "linear-gradient(135deg, #052e16, #166534)",
      accent: "#fde68a",
    };
  }

  if (percentage >= 60) {
    return {
      emoji: "🎅",
      title: "Festive Genius",
      description:
        "Great job! You know plenty about the magic of Christmas.",
      background:
        "linear-gradient(135deg, #450a0a, #b91c1c)",
      accent: "#fef3c7",
    };
  }

  if (percentage >= 40) {
    return {
      emoji: "🧝",
      title: "Santa's Little Helper",
      description:
        "Nice effort! Keep exploring Christmas traditions and try again.",
      background:
        "linear-gradient(135deg, #312e81, #581c87)",
      accent: "#e9d5ff",
    };
  }

  return {
    emoji: "☃️",
    title: "Christmas Rookie",
    description:
      "Every Christmas expert starts somewhere. Give it another try!",
    background:
      "linear-gradient(135deg, #082f49, #0369a1)",
    accent: "#cffafe",
  };
}

export default function ChristmasTriviaClient() {
  const cardRef = useRef<HTMLDivElement>(null);

  const answerLock = useRef(false);

  const [name, setName] = useState("");

  const [stage, setStage] =
    useState<GameStage>("setup");

  const [difficulty, setDifficulty] =
    useState<Difficulty>("mixed");

  const [questionCount, setQuestionCount] =
    useState(10);

  const [questions, setQuestions] =
    useState<TriviaQuestion[]>([]);

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [selectedAnswer, setSelectedAnswer] =
    useState<number | null>(null);

  const [answered, setAnswered] =
    useState(false);

  const [timeLeft, setTimeLeft] =
    useState(QUESTION_TIME);

  const [history, setHistory] =
    useState<AnswerRecord[]>([]);

  const [showReview, setShowReview] =
    useState(false);

  const [busy, setBusy] = useState(false);

  const [notice, setNotice] = useState("");

  const [preparedFile, setPreparedFile] =
    useState<File | null>(null);

  const currentQuestion = questions[currentIndex];

  const score = history.filter(
    (answer) => answer.correct
  ).length;

  const wrongAnswers = history.filter(
    (answer) =>
      !answer.correct &&
      answer.selectedAnswer !== null
  ).length;

  const timedOutAnswers = history.filter(
    (answer) => answer.selectedAnswer === null
  ).length;

  const percentage =
    questions.length > 0
      ? Math.round(
          (score / questions.length) * 100
        )
      : 0;

  const result = getResult(percentage);

  const difficultyName =
    difficulties.find(
      (item) => item.id === difficulty
    )?.title || "Mixed";

  // Start a new randomized game.
  const startQuiz = () => {
    const pool =
      difficulty === "mixed"
        ? triviaQuestions
        : triviaQuestions.filter(
            (question) =>
              question.difficulty === difficulty
          );

    const selectedQuestions = shuffle(pool)
      .slice(0, questionCount)
      .map(shuffleQuestion);

    if (selectedQuestions.length === 0) {
      setNotice("No questions are available.");
      return;
    }

    answerLock.current = false;

    setQuestions(selectedQuestions);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setAnswered(false);
    setTimeLeft(QUESTION_TIME);
    setHistory([]);
    setPreparedFile(null);
    setShowReview(false);
    setNotice("");
    setStage("playing");
  };

  // Countdown timer.
  useEffect(() => {
    if (
      stage !== "playing" ||
      answered ||
      !currentQuestion
    ) {
      return;
    }

    if (timeLeft <= 0) {
      if (answerLock.current) return;

      answerLock.current = true;

      setAnswered(true);
      setSelectedAnswer(null);

      setHistory((previous) => [
        ...previous,
        {
          question: currentQuestion,
          selectedAnswer: null,
          correct: false,
        },
      ]);

      return;
    }

    const timer = window.setTimeout(() => {
      setTimeLeft((previous) =>
        Math.max(0, previous - 1)
      );
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [
    stage,
    answered,
    timeLeft,
    currentQuestion,
  ]);

  // Handle selected answer.
  const handleAnswer = (index: number) => {
    if (
      answered ||
      answerLock.current ||
      !currentQuestion ||
      timeLeft <= 0
    ) {
      return;
    }

    answerLock.current = true;

    const isCorrect =
      index === currentQuestion.correctAnswer;

    setSelectedAnswer(index);
    setAnswered(true);

    setHistory((previous) => [
      ...previous,
      {
        question: currentQuestion,
        selectedAnswer: index,
        correct: isCorrect,
      },
    ]);
  };

  // Move to next question.
  const nextQuestion = () => {
    if (!answered) return;

    if (
      currentIndex + 1 >= questions.length
    ) {
      setStage("result");
      return;
    }

    answerLock.current = false;

    setCurrentIndex((previous) => previous + 1);
    setSelectedAnswer(null);
    setAnswered(false);
    setTimeLeft(QUESTION_TIME);
  };

  // Restart the quiz.
  const restartQuiz = () => {
    answerLock.current = false;

    setStage("setup");
    setQuestions([]);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setAnswered(false);
    setTimeLeft(QUESTION_TIME);
    setHistory([]);
    setPreparedFile(null);
    setNotice("");
    setShowReview(false);
  };

  // Generate the shareable text.
  const getShareMessage = () => {
    return [
      "\u{1F384} Christmas Trivia Challenge!",
      "",
      name.trim()
        ? `${name.trim()}'s Christmas Quiz Result`
        : "My Christmas Quiz Result",
      "",
      `Score: ${score}/${questions.length}`,
      `Accuracy: ${percentage}%`,
      `Difficulty: ${difficultyName}`,
      `Achievement: ${result.title}`,
      "",
      "Can you beat my Christmas trivia score?",
      PAGE_URL,
    ].join("\n");
  };

  // Generate actual PNG result card.
  const createImageFile = async () => {
    if (!cardRef.current) {
      throw new Error("Result card unavailable.");
    }

    await document.fonts.ready;

    const blob = await toBlob(cardRef.current, {
      pixelRatio: 3,
      cacheBust: true,
    });

    if (!blob) {
      throw new Error("Image generation failed.");
    }

    return new File(
      [blob],
      "getknowify-christmas-trivia.png",
      {
        type: "image/png",
      }
    );
  };

  const saveImage = (file: File) => {
    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;
    link.download = file.name;

    link.click();

    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 30000);
  };

  // Download result image.
  const downloadCard = async () => {
    if (busy) return;

    try {
      setBusy(true);
      setNotice("");

      const file =
        preparedFile ||
        (await createImageFile());

      saveImage(file);

      setNotice(
        "Your Christmas trivia result card is ready to save!"
      );
    } catch (error) {
      console.error(error);

      setNotice(
        "Unable to download your result card. Please try again."
      );
    } finally {
      setBusy(false);
    }
  };

  // Native image sharing.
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
            "Your card is ready to download. Save it and attach it manually in WhatsApp."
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
          title: "Christmas Trivia Result",
          text: getShareMessage(),
        });
      } else {
        saveImage(preparedFile);

        setNotice(
          "Please save your result card and attach it manually in WhatsApp."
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
        "Unable to share the image. Please download your result card instead."
      );
    } finally {
      setBusy(false);
    }
  };

  // WhatsApp text sharing.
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
    <main className="min-h-screen bg-gradient-to-b from-[#052e16] via-[#450a0a] to-[#052e16] px-4 py-10 text-white sm:py-14">

      <div className="mx-auto max-w-5xl">

        {/* Back Navigation */}
        <Link
          href="/christmas"
          className="text-sm font-bold text-amber-200 hover:text-white"
        >
          ← Back to Christmas Games
        </Link>

        {/* Hero Section */}
        <header className="mb-10 mt-8 text-center">

          <div className="text-7xl">
            🎄
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
            GetKnowify Christmas Special 2026
          </p>

          <h1 className="mt-4 text-4xl font-black sm:text-6xl">
            Christmas Trivia Challenge
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-green-100">
            Think you know everything about Christmas?
            Test your festive knowledge, beat the timer
            and become a Christmas Trivia Champion!
          </p>

          <p className="mt-5 text-sm font-semibold text-amber-200">
            60 Questions • 3 Difficulty Levels • Free to Play
          </p>

        </header>

        {/* =====================
            SETUP SCREEN
        ===================== */}

        {stage === "setup" && (
          <section className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl sm:p-10">

            <div className="text-center">
              <div className="text-6xl">
                🏆
              </div>

              <h2 className="mt-5 text-3xl font-black">
                Ready for a Christmas Challenge?
              </h2>

              <p className="mt-4 text-green-100">
                Customize your game and test your
                Christmas knowledge.
              </p>
            </div>

            {/* Player Name */}
            <div className="mt-8">

              <label
                htmlFor="player-name"
                className="mb-3 block text-sm font-bold"
              >
                Your Name (Optional)
              </label>

              <input
                id="player-name"
                value={name}
                maxLength={40}
                onChange={(event) =>
                  setName(event.target.value)
                }
                placeholder="Enter your name"
                className="w-full rounded-xl border border-white/20 bg-black/20 px-5 py-4 text-white outline-none placeholder:text-white/40 focus:border-amber-300"
              />

            </div>

            {/* Difficulty */}
            <h3 className="mt-8 text-xl font-extrabold">
              🎯 Choose Difficulty
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">

              {difficulties.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={difficulty === item.id}
                  onClick={() =>
                    setDifficulty(item.id)
                  }
                  className={`rounded-2xl border-2 p-5 text-center transition hover:-translate-y-1 ${
                    difficulty === item.id
                      ? "border-amber-400 bg-amber-400/15"
                      : "border-white/10 bg-black/20 hover:border-white/30"
                  }`}
                >

                  <div className="text-4xl">
                    {item.emoji}
                  </div>

                  <p className="mt-3 font-black">
                    {item.title}
                  </p>

                  <p className="mt-2 text-xs text-green-100">
                    {item.description}
                  </p>

                </button>
              ))}

            </div>

            {/* Number of Questions */}
            <h3 className="mt-8 text-xl font-extrabold">
              ❓ Number of Questions
            </h3>

            <div className="mt-4 grid grid-cols-3 gap-3">

              {questionCounts.map((count) => (
                <button
                  key={count}
                  type="button"
                  aria-pressed={questionCount === count}
                  onClick={() =>
                    setQuestionCount(count)
                  }
                  className={`rounded-xl border-2 p-5 text-center transition ${
                    questionCount === count
                      ? "border-amber-400 bg-amber-400/15"
                      : "border-white/10 bg-black/20"
                  }`}
                >

                  <p className="text-3xl font-black">
                    {count}
                  </p>

                  <p className="mt-2 text-xs font-bold">
                    Questions
                  </p>

                </button>
              ))}

            </div>

            {/* Game Information */}
            <div className="mt-7 grid grid-cols-3 gap-3">

              {[
                {
                  emoji: "⏱️",
                  text: "20 Sec / Question",
                },
                {
                  emoji: "🎲",
                  text: "Random Questions",
                },
                {
                  emoji: "🏆",
                  text: "Instant Results",
                },
              ].map((item) => (
                <div
                  key={item.text}
                  className="rounded-xl bg-black/20 p-4 text-center"
                >
                  <div className="text-3xl">
                    {item.emoji}
                  </div>

                  <p className="mt-3 text-xs font-bold">
                    {item.text}
                  </p>
                </div>
              ))}

            </div>

            <button
              type="button"
              onClick={startQuiz}
              className="mt-8 w-full rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 px-6 py-5 text-xl font-black text-emerald-950 shadow-lg transition hover:brightness-110"
            >
              🎄 Start Christmas Trivia
            </button>

            {notice && (
              <p role="status" className="mt-4 text-center text-amber-200">
                {notice}
              </p>
            )}

          </section>
        )}

        {/* =====================
            GAME SCREEN
        ===================== */}

        {stage === "playing" && currentQuestion && (
          <section className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl sm:p-8">

            {/* Game Stats */}
            <div className="grid grid-cols-3 gap-3">

              <div className="rounded-xl bg-black/20 p-4 text-center">
                <p className="text-xs font-bold text-green-100">
                  QUESTION
                </p>

                <p className="mt-2 text-2xl font-black">
                  {currentIndex + 1}/{questions.length}
                </p>
              </div>

              <div className="rounded-xl bg-black/20 p-4 text-center">
                <p className="text-xs font-bold text-green-100">
                  SCORE
                </p>

                <p className="mt-2 text-2xl font-black text-amber-300">
                  {score}
                </p>
              </div>

              <div className="rounded-xl bg-black/20 p-4 text-center">
                <p className="text-xs font-bold text-green-100">
                  TIME LEFT
                </p>

                <p
                  className={`mt-2 text-2xl font-black ${
                    timeLeft <= 5
                      ? "text-red-400"
                      : "text-emerald-300"
                  }`}
                >
                  {timeLeft}s
                </p>
              </div>

            </div>

            {/* Quiz Progress */}
            <div
              role="progressbar"
              aria-label="Quiz progress"
              aria-valuemin={0}
              aria-valuemax={questions.length}
              aria-valuenow={history.length}
              className="mt-5 h-3 overflow-hidden rounded-full bg-white/10"
            >

              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 transition-all"
                style={{
                  width: `${
                    (history.length /
                      questions.length) *
                    100
                  }%`,
                }}
              />

            </div>

            {/* Timer Progress */}
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">

              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  timeLeft <= 5
                    ? "bg-red-500"
                    : "bg-emerald-400"
                }`}
                style={{
                  width: `${
                    (timeLeft / QUESTION_TIME) * 100
                  }%`,
                }}
              />

            </div>

            {/* Question */}
            <div className="mt-8 text-center">

              <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                {currentQuestion.difficulty}
              </span>

              <h2 className="mt-6 text-2xl font-black leading-relaxed sm:text-3xl">
                {currentQuestion.question}
              </h2>

            </div>

            {/* Answer Options */}
            <div className="mt-8 space-y-4">

              {currentQuestion.options.map(
                (option, index) => {
                  const isCorrect =
                    index ===
                    currentQuestion.correctAnswer;

                  const isSelected =
                    index === selectedAnswer;

                  let style =
                    "border-white/15 bg-black/20 hover:border-amber-300 hover:bg-white/10";

                  if (answered) {
                    if (isCorrect) {
                      style =
                        "border-emerald-400 bg-emerald-500/20";
                    } else if (isSelected) {
                      style =
                        "border-red-400 bg-red-500/20";
                    } else {
                      style =
                        "border-white/10 bg-black/10 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={`${currentQuestion.id}-${index}`}
                      type="button"
                      disabled={answered}
                      onClick={() =>
                        handleAnswer(index)
                      }
                      className={`flex w-full items-center gap-4 rounded-2xl border-2 p-5 text-left font-bold transition disabled:cursor-default ${style}`}
                    >

                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-300">
                        {String.fromCharCode(65 + index)}
                      </span>

                      <span className="flex-1">
                        {option}
                      </span>

                      {answered && isCorrect && (
                        <span className="text-2xl text-emerald-300">
                          ✓
                        </span>
                      )}

                      {answered &&
                        isSelected &&
                        !isCorrect && (
                          <span className="text-2xl text-red-300">
                            ✕
                          </span>
                        )}

                    </button>
                  );
                }
              )}

            </div>

            {/* Answer Explanation */}
            {answered && (
              <div
                role="status"
                className={`mt-6 rounded-2xl border p-5 ${
                  selectedAnswer ===
                  currentQuestion.correctAnswer
                    ? "border-emerald-400/40 bg-emerald-500/10"
                    : "border-amber-400/40 bg-amber-400/10"
                }`}
              >

                <h3 className="text-lg font-black">

                  {selectedAnswer === null
                    ? "⏰ Time's Up!"
                    : selectedAnswer ===
                      currentQuestion.correctAnswer
                    ? "🎉 Correct Answer!"
                    : "❌ Incorrect Answer"}

                </h3>

                <p className="mt-3 text-sm leading-7 text-white/90">
                  {currentQuestion.explanation}
                </p>

              </div>
            )}

            {/* Next Button */}
            {answered && (
              <button
                type="button"
                onClick={nextQuestion}
                className="mt-6 w-full rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-6 py-4 font-black text-emerald-950 transition hover:brightness-110"
              >

                {currentIndex + 1 === questions.length
                  ? "🏆 View My Results"
                  : "Next Question →"}

              </button>
            )}

          </section>
        )}

        {/* =====================
            RESULT SCREEN
        ===================== */}

        {stage === "result" && (
          <section className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl sm:p-8">

            <div className="mb-7 text-center">

              <p className="text-xs font-bold uppercase tracking-widest text-amber-300">
                Challenge Completed
              </p>

              <h2 className="mt-4 text-3xl font-black">
                Your Christmas Trivia Results
              </h2>

            </div>

            {/* Downloadable Card */}
            <div
              ref={cardRef}
              style={{
                background: result.background,
                color: "#ffffff",
              }}
              className="overflow-hidden rounded-2xl p-4 sm:p-6"
            >

              <div
                style={{
                  borderColor: result.accent,
                }}
                className="rounded-xl border-2 px-4 py-10 text-center sm:px-8"
              >

                <p
                  style={{ color: result.accent }}
                  className="text-xl tracking-widest"
                >
                  ✦ ❄ ✦ ❄ ✦
                </p>

                <p
                  style={{ color: result.accent }}
                  className="mt-6 text-xs font-bold uppercase tracking-widest"
                >
                  Christmas Trivia Challenge 2026
                </p>

                <div className="mt-6 text-8xl">
                  {result.emoji}
                </div>

                <p className="mt-6 break-words text-xl font-bold">
                  {name.trim()
                    ? `Congratulations, ${name.trim()}!`
                    : "Congratulations!"}
                </p>

                <h3
                  style={{ color: result.accent }}
                  className="mt-4 text-3xl font-black sm:text-5xl"
                >
                  {result.title}
                </h3>

                <p
                  style={{ color: result.accent }}
                  className="mt-8 text-6xl font-black sm:text-8xl"
                >
                  {score}/{questions.length}
                </p>

                <p className="mt-3 text-lg font-bold">
                  Final Score
                </p>

                <div
                  style={{
                    backgroundColor:
                      "rgba(255,255,255,0.15)",
                  }}
                  className="mx-auto mt-7 h-5 max-w-md overflow-hidden rounded-full"
                >

                  <div
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: result.accent,
                    }}
                    className="h-full rounded-full"
                  />

                </div>

                <p
                  style={{ color: result.accent }}
                  className="mt-4 text-3xl font-black"
                >
                  {percentage}% Accuracy
                </p>

                {/* Detailed Statistics */}
                <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">

                  {[
                    {
                      label: "Correct",
                      value: score,
                      color: "#86efac",
                    },
                    {
                      label: "Wrong",
                      value: wrongAnswers,
                      color: "#fca5a5",
                    },
                    {
                      label: "Timed Out",
                      value: timedOutAnswers,
                      color: "#fde68a",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      style={{
                        backgroundColor:
                          "rgba(255,255,255,0.10)",
                      }}
                      className="rounded-xl p-3 sm:p-5"
                    >

                      <p
                        style={{ color: item.color }}
                        className="text-3xl font-black"
                      >
                        {item.value}
                      </p>

                      <p className="mt-2 text-xs font-bold sm:text-sm">
                        {item.label}
                      </p>

                    </div>
                  ))}

                </div>

                <p className="mt-6 text-sm font-bold">
                  Difficulty: {difficultyName}
                </p>

                <p className="mx-auto mt-6 max-w-lg text-base leading-8">
                  {result.description}
                </p>

                <p
                  style={{ color: result.accent }}
                  className="mt-7 font-serif text-2xl font-bold italic"
                >
                  Merry Christmas!
                </p>

                <p
                  style={{ color: result.accent }}
                  className="mt-6 text-xl tracking-widest"
                >
                  ✦ ❄ ✦ ❄ ✦
                </p>

                <p className="mt-6 text-xs font-semibold">
                  Created with GetKnowify.com
                </p>

              </div>

            </div>

            {/* Result Buttons */}
            <div className="mt-7 space-y-3">

              <button
                type="button"
                disabled={busy}
                onClick={downloadCard}
                className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-6 py-4 font-black text-emerald-950 transition hover:brightness-110 disabled:opacity-50"
              >
                📥 Download Result Card
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={shareCard}
                className="w-full rounded-xl bg-green-600 px-6 py-4 font-black text-white transition hover:bg-green-700 disabled:opacity-50"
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
                className="w-full rounded-xl border border-green-400/40 bg-green-500/10 px-6 py-4 font-bold text-green-200 hover:bg-green-500/20"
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
                aria-expanded={showReview}
                onClick={() =>
                  setShowReview((previous) => !previous)
                }
                className="w-full rounded-xl border border-white/20 px-6 py-4 font-bold hover:bg-white/10"
              >

                {showReview
                  ? "Hide Answer Review"
                  : "📋 Review All Answers"}

              </button>

              <button
                type="button"
                disabled={busy}
                onClick={restartQuiz}
                className="w-full rounded-xl border border-white/20 px-6 py-4 font-bold hover:bg-white/10 disabled:opacity-50"
              >
                🔄 Play Again
              </button>

            </div>

            {/* Answer Review */}
            {showReview && (
              <div className="mt-8 space-y-4">

                <h3 className="text-2xl font-black">
                  Answer Review
                </h3>

                {history.map((item, index) => (
                  <div
                    key={item.question.id}
                    className={`rounded-2xl border p-5 ${
                      item.correct
                        ? "border-emerald-400/30 bg-emerald-500/10"
                        : "border-red-400/30 bg-red-500/10"
                    }`}
                  >

                    <p className="font-bold">
                      {item.correct ? "✓" : "✕"}{" "}
                      {index + 1}. {item.question.question}
                    </p>

                    <p className="mt-3 text-sm text-white/80">
                      Your answer:{" "}
                      {item.selectedAnswer === null
                        ? "Time expired"
                        : item.question.options[
                            item.selectedAnswer
                          ]}
                    </p>

                    <p className="mt-2 text-sm font-bold text-emerald-300">
                      Correct answer:{" "}
                      {
                        item.question.options[
                          item.question.correctAnswer
                        ]
                      }
                    </p>

                    <p className="mt-3 text-sm leading-7 text-white/80">
                      {item.question.explanation}
                    </p>

                  </div>
                ))}

              </div>
            )}

          </section>
        )}

        {/* How to Play */}
        <section className="mt-14">

          <h2 className="mb-7 text-center text-3xl font-black">
            How to Play Christmas Trivia
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">

            {[
              {
                emoji: "🎯",
                title: "Choose Difficulty",
                description:
                  "Select easy, medium, hard or mixed difficulty and your preferred number of questions.",
              },
              {
                emoji: "⏱️",
                title: "Beat the Timer",
                description:
                  "Answer each Christmas trivia question within 20 seconds to earn points.",
              },
              {
                emoji: "🏆",
                title: "Share Your Score",
                description:
                  "Discover your final score, download your personalized result and challenge your friends.",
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

                <p className="mt-3 text-sm leading-7 text-green-100">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </section>

        {/* SEO Content */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-10">

          <h2 className="text-2xl font-black">
            Free Christmas Trivia Questions and Answers 2026
          </h2>

          <p className="mt-5 leading-8 text-green-100">
            Celebrate the festive season with
            GetKnowify&apos;s free Christmas Trivia
            Challenge. Test your knowledge of Christmas
            traditions, festive songs, holiday movies,
            Santa Claus and Christmas history.
          </p>

          <p className="mt-4 leading-8 text-green-100">
            Our online Christmas quiz features 60
            questions across easy, medium and hard
            difficulty levels. Choose a quick
            10-question challenge or test yourself
            with a longer 20-question game.
          </p>

          <p className="mt-4 leading-8 text-green-100">
            Perfect for Christmas parties, family
            gatherings, friends and holiday
            celebrations. Every question includes
            an explanation so you can learn something
            new while having festive fun.
          </p>

          <h2 className="mt-10 text-2xl font-black">
            Frequently Asked Questions
          </h2>

          <div className="mt-6 space-y-3">

            {[
              {
                question:
                  "Is the Christmas Trivia Challenge free?",
                answer:
                  "Yes. The Christmas Trivia Challenge is completely free and requires no registration.",
              },
              {
                question:
                  "How many Christmas trivia questions are available?",
                answer:
                  "There are 60 questions, including 20 easy, 20 medium and 20 hard questions.",
              },
              {
                question:
                  "Can I choose the difficulty level?",
                answer:
                  "Yes. Choose easy, medium, hard or mixed difficulty before starting your quiz.",
              },
              {
                question:
                  "How much time do I have to answer each question?",
                answer:
                  "Each question has a 20-second countdown timer.",
              },
              {
                question:
                  "Are the questions randomized?",
                answer:
                  "Yes. Both questions and answer options are shuffled whenever you start a new game.",
              },
              {
                question:
                  "Can I review incorrect answers?",
                answer:
                  "Yes. Every question includes an explanation, and you can review all your answers after completing the quiz.",
              },
              {
                question:
                  "Can I download my Christmas trivia result?",
                answer:
                  "Yes. Your personalized result card can be downloaded as a PNG image.",
              },
              {
                question:
                  "Can I share my Christmas trivia score on WhatsApp?",
                answer:
                  "Yes. Compatible devices can share the actual result card image through the native sharing menu. Other devices can download the image for manual sharing.",
              },
            ].map((faq) => (
              <details
                key={faq.question}
                className="rounded-xl border border-white/10 bg-white/5 p-5"
              >

                <summary className="cursor-pointer font-bold">
                  {faq.question}
                </summary>

                <p className="mt-3 text-sm leading-7 text-green-100">
                  {faq.answer}
                </p>

              </details>
            ))}

          </div>

        </section>

        {/* Related Games */}
        <section className="mt-14">

          <h2 className="mb-7 text-center text-3xl font-black">
            More Christmas Games
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">

            {[
              {
                title: "Naughty or Nice Quiz",
                emoji: "📜",
                href: "/christmas/naughty-or-nice",
                color: "from-purple-800 to-fuchsia-600",
              },
              {
                title: "Christmas Would You Rather",
                emoji: "🎄",
                href: "/christmas/would-you-rather",
                color: "from-emerald-800 to-green-600",
              },
              {
                title: "Create Christmas Wishes",
                emoji: "💌",
                href: "/christmas/wishes",
                color: "from-pink-700 to-rose-500",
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
        <footer className="mt-12 text-center text-sm text-green-100">

          Celebrate Christmas with{" "}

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
