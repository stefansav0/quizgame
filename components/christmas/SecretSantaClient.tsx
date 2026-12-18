
"use client";

import { useState } from "react";
import Link from "next/link";

type Assignment = {
  giver: string;
  receiver: string;
};

const MAX_PARTICIPANTS = 50;

const faqs = [
  {
    question: "What is a Secret Santa generator?",
    answer:
      "A Secret Santa generator randomly assigns each participant another person to buy a Christmas gift for. Everyone gives and receives one gift.",
  },
  {
    question: "Is this Secret Santa generator free?",
    answer:
      "Yes! GetKnowify's Secret Santa generator is completely free to use without registration.",
  },
  {
    question: "Can someone draw their own name?",
    answer:
      "No. Our assignment algorithm ensures that nobody is assigned their own name.",
  },
  {
    question: "How many people can participate?",
    answer:
      "You can organize a Secret Santa gift exchange with 3 to 50 participants.",
  },
  {
    question: "Do I need an email address?",
    answer:
      "No email address or account is required. Participants can reveal their assignments on the same device, or the organizer can share individual assignments privately.",
  },
  {
    question: "Are my participants' names stored?",
    answer:
      "This tool processes names and assignments in your browser. They are not submitted to a database by the generator. Refreshing the page clears the current exchange.",
  },
];

function createAssignments(
  participants: string[]
): Assignment[] {
  const shuffled = [...participants];

  // Fisher-Yates shuffle.
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i],
    ];
  }

  // Create a circular gift exchange.
  // Every participant gives and receives exactly one gift.
  return shuffled.map((giver, index) => ({
    giver,
    receiver: shuffled[(index + 1) % shuffled.length],
  }));
}

export default function SecretSantaClient() {
  const [name, setName] = useState("");
  const [participants, setParticipants] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [exchangeDate, setExchangeDate] = useState("");
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [revealed, setRevealed] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState<number | null>(null);

  const generated = assignments.length > 0;

  const addParticipant = () => {
    const cleanName = name.trim();

    if (!cleanName) {
      setError("Please enter a participant's name.");
      return;
    }

    if (
      participants.some(
        (person) =>
          person.toLowerCase() === cleanName.toLowerCase()
      )
    ) {
      setError("This participant has already been added.");
      return;
    }

    if (participants.length >= MAX_PARTICIPANTS) {
      setError("You can add a maximum of 50 participants.");
      return;
    }

    setParticipants((previous) => [
      ...previous,
      cleanName,
    ]);

    setName("");
    setError("");
  };

  const removeParticipant = (index: number) => {
    setParticipants((previous) =>
      previous.filter((_, i) => i !== index)
    );

    setError("");
  };

  const generateSecretSanta = () => {
    if (participants.length < 3) {
      setError("Please add at least 3 participants.");
      return;
    }

    setAssignments(createAssignments(participants));
    setRevealed(null);
    setCopied(null);
    setError("");
  };

  const getFormattedDate = () => {
    if (!exchangeDate) return "";

    return new Date(
      `${exchangeDate}T00:00:00`
    ).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getAssignmentMessage = (
    assignment: Assignment
  ) => {
    return [
      `🎅 Secret Santa Assignment`,
      "",
      `Hello ${assignment.giver}!`,
      `Your Secret Santa gift partner is ${assignment.receiver}! 🎁`,
      budget.trim()
        ? `Gift Budget: ${budget.trim()}`
        : "",
      exchangeDate
        ? `Gift Exchange: ${getFormattedDate()}`
        : "",
      "",
      "Keep your gift partner a secret!",
      "Merry Christmas! 🎄",
      "",
      "Generated with GetKnowify:",
      "https://www.getknowify.com/christmas/secret-santa",
    ]
      .filter((line) => line !== "")
      .join("\n");
  };

  const copyAssignment = async (
    assignment: Assignment,
    index: number
  ) => {
    try {
      await navigator.clipboard.writeText(
        getAssignmentMessage(assignment)
      );

      setCopied(index);
      setError("");
    } catch {
      setError(
        "Unable to copy. Please select and copy the assignment manually."
      );
    }
  };

  const shareAssignment = (assignment: Assignment) => {
    const message = getAssignmentMessage(assignment);

    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const regenerate = () => {
    const confirmed = window.confirm(
      "Generate new assignments? Any previously shared assignments will become outdated."
    );

    if (!confirmed) return;

    generateSecretSanta();
  };

  const editParticipants = () => {
    const confirmed = window.confirm(
      "Editing participants will clear the current Secret Santa assignments. Continue?"
    );

    if (!confirmed) return;

    setAssignments([]);
    setRevealed(null);
    setCopied(null);
    setError("");
  };

  const reset = () => {
    const confirmed = window.confirm(
      "Clear all participants and Secret Santa assignments?"
    );

    if (!confirmed) return;

    setName("");
    setParticipants([]);
    setBudget("");
    setExchangeDate("");
    setAssignments([]);
    setRevealed(null);
    setCopied(null);
    setError("");
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#061c16] via-[#0b3024] to-[#061c16] px-4 py-10 text-white sm:py-14">
      <div className="mx-auto max-w-4xl">

        {/* Back Navigation */}
        <Link
          href="/christmas"
          className="text-sm font-semibold text-emerald-200 transition hover:text-white"
        >
          ← Back to Christmas Games
        </Link>

        {/* Hero */}
        <header className="mb-10 mt-8 text-center">
          <div className="text-7xl">🎅</div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
            GetKnowify Christmas Special
          </p>

          <h1 className="mt-4 text-4xl font-black sm:text-6xl">
            Secret Santa Generator
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-emerald-100">
            Organize a magical Christmas gift exchange!
            Add your friends, family or coworkers and
            randomly assign Secret Santa gift partners.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs font-bold">
            {[
              "🎁 100% Free",
              "🔒 No Login",
              "🎄 Instant Results",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-emerald-100"
              >
                {item}
              </span>
            ))}
          </div>
        </header>

        {/* Setup Screen */}
        {!generated && (
          <section className="rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur sm:p-8">

            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-extrabold">
                🎁 Add Participants
              </h2>

              <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-emerald-950">
                {participants.length}/50
              </span>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                addParticipant();
              }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="text"
                aria-label="Participant name"
                value={name}
                maxLength={60}
                onChange={(event) => {
                  setName(event.target.value);
                  setError("");
                }}
                placeholder="Enter participant name"
                className="min-w-0 flex-1 rounded-xl border border-white/20 bg-emerald-950/70 px-5 py-4 text-white outline-none placeholder:text-emerald-300/50 focus:border-amber-300"
              />

              <button
                type="submit"
                className="rounded-xl bg-amber-400 px-6 py-4 font-extrabold text-emerald-950 transition hover:bg-amber-300"
              >
                + Add Name
              </button>
            </form>

            {/* Participant List */}
            <div className="mt-6">
              {participants.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/20 p-8 text-center">
                  <div className="text-4xl">🎄</div>

                  <p className="mt-3 text-sm text-emerald-200">
                    No participants yet. Add at least
                    3 people to get started.
                  </p>
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {participants.map((person, index) => (
                    <div
                      key={person}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-emerald-950/50 p-4"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-700 font-bold">
                          {index + 1}
                        </span>

                        <span className="break-all font-semibold">
                          {person}
                        </span>
                      </div>

                      <button
                        type="button"
                        aria-label={`Remove ${person}`}
                        onClick={() =>
                          removeParticipant(index)
                        }
                        className="shrink-0 rounded-lg bg-red-500/15 px-3 py-2 text-sm font-bold text-red-300 transition hover:bg-red-500 hover:text-white"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Exchange Settings */}
            <div className="mt-8 border-t border-white/10 pt-8">
              <h2 className="text-xl font-extrabold">
                ⚙️ Gift Exchange Settings
              </h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="gift-budget"
                    className="mb-2 block text-sm font-bold text-emerald-100"
                  >
                    Gift Budget (Optional)
                  </label>

                  <input
                    id="gift-budget"
                    type="text"
                    maxLength={60}
                    value={budget}
                    onChange={(event) =>
                      setBudget(event.target.value)
                    }
                    placeholder="e.g. ₹500 or $25"
                    className="w-full rounded-xl border border-white/20 bg-emerald-950/70 px-4 py-4 text-white outline-none placeholder:text-emerald-300/50 focus:border-amber-300"
                  />
                </div>

                <div>
                  <label
                    htmlFor="exchange-date"
                    className="mb-2 block text-sm font-bold text-emerald-100"
                  >
                    Gift Exchange Date (Optional)
                  </label>

                  <input
                    id="exchange-date"
                    type="date"
                    value={exchangeDate}
                    onChange={(event) =>
                      setExchangeDate(event.target.value)
                    }
                    className="w-full rounded-xl border border-white/20 bg-emerald-950/70 px-4 py-4 text-white outline-none [color-scheme:dark] focus:border-amber-300"
                  />
                </div>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="mt-5 rounded-xl border border-red-400/30 bg-red-500/15 p-4 text-sm font-semibold text-red-200"
              >
                {error}
              </p>
            )}

            <button
              type="button"
              disabled={participants.length < 3}
              onClick={generateSecretSanta}
              className="mt-8 w-full rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 px-6 py-5 text-lg font-black text-emerald-950 shadow-xl transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              🎁 Generate Secret Santa
            </button>

            <p className="mt-4 text-center text-xs text-emerald-200">
              At least 3 participants required.
              Nobody will draw their own name.
            </p>
          </section>
        )}

        {/* Results Screen */}
        {generated && (
          <section className="rounded-3xl border border-amber-300/25 bg-white/10 p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="mb-8 text-center">
              <div className="text-6xl">🎉</div>

              <h2 className="mt-4 text-3xl font-black sm:text-4xl">
                Secret Santa Is Ready!
              </h2>

              <p className="mt-3 text-emerald-100">
                All {assignments.length} participants have
                been assigned a gift partner.
              </p>
            </div>

            {(budget || exchangeDate) && (
              <div className="mb-6 grid gap-3 sm:grid-cols-2">
                {budget && (
                  <div className="rounded-xl bg-emerald-950/50 p-4">
                    <p className="text-xs font-bold uppercase text-emerald-300">
                      Gift Budget
                    </p>

                    <p className="mt-2 break-words text-lg font-extrabold text-amber-300">
                      {budget}
                    </p>
                  </div>
                )}

                {exchangeDate && (
                  <div className="rounded-xl bg-emerald-950/50 p-4">
                    <p className="text-xs font-bold uppercase text-emerald-300">
                      Exchange Date
                    </p>

                    <p className="mt-2 text-lg font-extrabold text-amber-300">
                      {getFormattedDate()}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="mb-6 rounded-xl border border-amber-300/20 bg-amber-300/10 p-4 text-sm leading-6 text-amber-100">
              🔒 Pass the device to each participant and
              let them reveal their own gift partner.
              Hide the result before passing the device
              to the next person.
            </div>

            {/* Assignment Cards */}
            <div className="space-y-4">
              {assignments.map((assignment, index) => (
                <div
                  key={assignment.giver}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-emerald-950/60"
                >
                  <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="text-3xl">🎅</span>

                      <span className="break-all font-extrabold sm:text-lg">
                        {assignment.giver}
                      </span>
                    </div>

                    <button
                      type="button"
                      aria-expanded={revealed === index}
                      onClick={() => {
                        setRevealed(
                          revealed === index ? null : index
                        );
                        setCopied(null);
                        setError("");
                      }}
                      className="shrink-0 rounded-xl bg-amber-400 px-4 py-3 text-sm font-extrabold text-emerald-950 transition hover:bg-amber-300"
                    >
                      {revealed === index
                        ? "Hide Result"
                        : "🎁 Reveal"}
                    </button>
                  </div>

                  {revealed === index && (
                    <div className="border-t border-white/10 bg-gradient-to-br from-red-900/70 to-emerald-900 p-6 text-center">
                      <p className="text-sm font-semibold text-emerald-100">
                        Your Secret Santa gift partner is...
                      </p>

                      <div className="mt-4 text-5xl">🎁</div>

                      <h3 className="mt-4 break-all text-3xl font-black text-amber-300 sm:text-4xl">
                        {assignment.receiver}
                      </h3>

                      <p className="mt-3 text-sm text-emerald-100">
                        Shhh! Keep it a secret.
                      </p>

                      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                        <button
                          type="button"
                          onClick={() =>
                            copyAssignment(
                              assignment,
                              index
                            )
                          }
                          className="rounded-xl border border-white/25 px-5 py-3 text-sm font-bold transition hover:bg-white/10"
                        >
                          {copied === index
                            ? "✓ Copied!"
                            : "📋 Copy Assignment"}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            shareAssignment(assignment)
                          }
                          className="rounded-xl bg-green-600 px-5 py-3 text-sm font-bold transition hover:bg-green-500"
                        >
                          Share Privately on WhatsApp
                        </button>
                      </div>

                      <p className="mt-4 text-xs text-emerald-200">
                        Only send this result to the
                        intended participant.
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {error && (
              <p
                role="alert"
                className="mt-5 rounded-xl bg-red-500/15 p-4 text-sm text-red-200"
              >
                {error}
              </p>
            )}

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={regenerate}
                className="rounded-xl bg-amber-400 px-5 py-4 text-sm font-extrabold text-emerald-950 transition hover:bg-amber-300"
              >
                🔄 Generate Again
              </button>

              <button
                type="button"
                onClick={editParticipants}
                className="rounded-xl border border-white/20 px-5 py-4 text-sm font-bold transition hover:bg-white/10"
              >
                ✏️ Edit Participants
              </button>

              <button
                type="button"
                onClick={reset}
                className="rounded-xl border border-red-400/30 bg-red-500/10 px-5 py-4 text-sm font-bold text-red-200 transition hover:bg-red-500/20"
              >
                Start Over
              </button>
            </div>

            <p className="mt-5 text-center text-xs leading-6 text-emerald-200">
              Assignments are not saved after refreshing
              or closing this page. Share or copy them
              before leaving.
            </p>
          </section>
        )}

        {/* How It Works */}
        <section className="mt-14">
          <h2 className="mb-7 text-center text-3xl font-black">
            How Does Secret Santa Work?
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                emoji: "👥",
                title: "Add Names",
                description:
                  "Enter the names of your friends, family members or coworkers.",
              },
              {
                emoji: "🎲",
                title: "Generate Matches",
                description:
                  "Randomly assign everyone a unique gift partner.",
              },
              {
                emoji: "🎁",
                title: "Exchange Gifts",
                description:
                  "Reveal assignments privately and enjoy your Christmas gift exchange.",
              },
            ].map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center"
              >
                <div className="text-4xl">
                  {step.emoji}
                </div>

                <p className="mt-4 text-xs font-bold uppercase tracking-widest text-amber-300">
                  Step {index + 1}
                </p>

                <h3 className="mt-2 text-xl font-extrabold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-emerald-100">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SEO Content */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold">
            Free Online Secret Santa Generator
          </h2>

          <p className="mt-4 leading-7 text-emerald-100">
            Make your Christmas celebrations more exciting
            with GetKnowify's free online Secret Santa
            generator. Whether you are organizing a family
            Christmas party, an office gift exchange or a
            holiday celebration with friends, our tool
            makes assigning gift partners quick and easy.
          </p>

          <p className="mt-4 leading-7 text-emerald-100">
            Simply add your participants, choose an
            optional gift budget and exchange date, and
            generate your Secret Santa assignments.
            No registration or email address is required.
          </p>

          <h2 className="mt-10 text-2xl font-extrabold">
            Frequently Asked Questions
          </h2>

          <div className="mt-5 space-y-3">
            {faqs.map((faq) => (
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

        {/* Related Christmas Games */}
        <section className="mt-14">
          <h2 className="mb-6 text-center text-2xl font-extrabold">
            More Christmas Games
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/christmas/would-you-rather"
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-800 to-green-600 p-6 transition hover:-translate-y-1"
            >
              <div className="text-4xl">🎄</div>

              <h3 className="mt-4 text-xl font-extrabold">
                Christmas Would You Rather
              </h3>

              <p className="mt-2 text-sm text-emerald-100">
                Choose between hilarious festive situations.
              </p>

              <p className="mt-4 font-bold text-amber-300">
                Play Now →
              </p>
            </Link>

            <Link
              href="/christmas/personality-quiz"
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-purple-900 to-pink-700 p-6 transition hover:-translate-y-1"
            >
              <div className="text-4xl">🎅</div>

              <h3 className="mt-4 text-xl font-extrabold">
                Christmas Personality Quiz
              </h3>

              <p className="mt-2 text-sm text-purple-100">
                Discover your festive personality.
              </p>

              <p className="mt-4 font-bold text-amber-300">
                Take Quiz →
              </p>
            </Link>
          </div>
        </section>

        <footer className="mt-12 text-center text-sm text-emerald-200">
          Made for Christmas fun by{" "}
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
