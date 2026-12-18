
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { toPng } from "html-to-image";

const SITE_URL =
  "https://www.getknowify.com/christmas/wishes";

const themes = [
  {
    id: "classic",
    name: "Classic Christmas",
    emoji: "🎄",
    background:
      "linear-gradient(135deg, #052e16, #166534, #052e16)",
    accent: "#fde68a",
  },
  {
    id: "santa",
    name: "Santa Magic",
    emoji: "🎅",
    background:
      "linear-gradient(135deg, #450a0a, #b91c1c, #7f1d1d)",
    accent: "#fef3c7",
  },
  {
    id: "winter",
    name: "Winter Wonderland",
    emoji: "❄️",
    background:
      "linear-gradient(135deg, #082f49, #0369a1, #164e63)",
    accent: "#cffafe",
  },
  {
    id: "gold",
    name: "Luxury Gold",
    emoji: "🔔",
    background:
      "linear-gradient(135deg, #171717, #422006, #171717)",
    accent: "#fcd34d",
  },
  {
    id: "love",
    name: "Christmas Love",
    emoji: "💝",
    background:
      "linear-gradient(135deg, #831843, #be185d, #881337)",
    accent: "#fce7f3",
  },
  {
    id: "night",
    name: "Silent Night",
    emoji: "🌟",
    background:
      "linear-gradient(135deg, #020617, #312e81, #172554)",
    accent: "#e0e7ff",
  },
];

const wishes = [
  {
    category: "General",
    text: "May your Christmas be filled with love, laughter, happiness and beautiful memories. Wishing you a magical Christmas!",
  },
  {
    category: "General",
    text: "May the magic of Christmas fill your heart with joy, your home with love and your life with endless blessings.",
  },
  {
    category: "General",
    text: "Wishing you a season filled with warm smiles, wonderful surprises and unforgettable Christmas moments.",
  },
  {
    category: "General",
    text: "May this Christmas bring you peace, happiness, good health and countless reasons to smile.",
  },
  {
    category: "Friends",
    text: "Christmas is even more special because of wonderful friends like you. Wishing you happiness, laughter and lots of festive fun!",
  },
  {
    category: "Friends",
    text: "May your Christmas be as amazing as our friendship. Here's to more laughter and beautiful memories together!",
  },
  {
    category: "Friends",
    text: "Sending warm Christmas wishes to a friend who makes every season brighter. Merry Christmas!",
  },
  {
    category: "Family",
    text: "The greatest Christmas gift is having a loving family. May our home always be filled with happiness, peace and togetherness.",
  },
  {
    category: "Family",
    text: "Wishing my wonderful family a Christmas filled with love, laughter and countless beautiful memories.",
  },
  {
    category: "Family",
    text: "May the warmth of family and the magic of Christmas bring endless happiness to our hearts.",
  },
  {
    category: "Romantic",
    text: "You are my favorite Christmas gift and the brightest light in my life. Merry Christmas, my love!",
  },
  {
    category: "Romantic",
    text: "Every Christmas moment feels magical when I share it with you. Wishing us a lifetime of love and happiness.",
  },
  {
    category: "Romantic",
    text: "All I want this Christmas is your smile, your happiness and more beautiful moments together.",
  },
  {
    category: "Funny",
    text: "May your Christmas be full of presents, cookies and absolutely no awkward family questions!",
  },
  {
    category: "Funny",
    text: "Dear Santa, I've been good all year. Well, most of the year. Okay, let's just focus on the presents!",
  },
  {
    category: "Funny",
    text: "Eat, drink and be merry! Christmas calories are officially on holiday too.",
  },
  {
    category: "Professional",
    text: "Wishing you and your family a joyful Christmas and a prosperous New Year filled with success and happiness.",
  },
  {
    category: "Professional",
    text: "Season's greetings! May the holidays bring you peace, renewed energy and wonderful opportunities in the coming year.",
  },
];

const categories = [
  "All",
  "General",
  "Friends",
  "Family",
  "Romantic",
  "Funny",
  "Professional",
];

export default function ChristmasWishesClient() {
  const cardRef = useRef<HTMLDivElement>(null);

  const [sender, setSender] = useState("");
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState(wishes[0].text);
  const [category, setCategory] = useState("All");
  const [selectedTheme, setSelectedTheme] =
    useState("classic");

  const [downloading, setDownloading] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [notice, setNotice] = useState("");
  const [preparedCard, setPreparedCard] = useState<{ file: File; key: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const theme =
    themes.find((item) => item.id === selectedTheme) ||
    themes[0];

  const cardKey = JSON.stringify([sender, recipient, message, selectedTheme]);
  const readyCard = preparedCard?.key === cardKey ? preparedCard.file : null;

  const filteredWishes =
    category === "All"
      ? wishes
      : wishes.filter(
          (wish) => wish.category === category
        );

  const generateWish = () => {
    const pool = filteredWishes.filter(
      (wish) => wish.text !== message
    );

    const available =
      pool.length > 0 ? pool : filteredWishes;

    const random =
      available[
        Math.floor(Math.random() * available.length)
      ];

    setMessage(random.text);
    setCopied(false);
  };

  const getShareMessage = () => {
    return [
      `\u{1F384} Merry Christmas${
        recipient.trim() ? `, ${recipient.trim()}` : ""
      }!`,
      "",
      message,
      "",
      sender.trim()
        ? `With love, ${sender.trim()} \u2764\uFE0F`
        : "",
      "",
      "Create your own Christmas wishes:",
      SITE_URL,
    ].join("\n");
  };

  const copyWish = async () => {
    try {
      await navigator.clipboard.writeText(
        getShareMessage()
      );

      setCopied(true);
      setError("");
    } catch {
      setError(
        "Unable to copy the message. Please copy it manually."
      );
    }
  };

  
  const saveImage = (file: File) => {
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  };

  const shareWhatsApp = async () => {
    if (!cardRef.current || sharing || downloading) return;
    setSharing(true);
    setError("");
    setNotice("");

    try {
      // Share on a fresh click, preserving browser user activation.
      if (readyCard) {
        if (navigator.share && navigator.canShare?.({ files: [readyCard] })) {
          await navigator.share({ files: [readyCard] });
        } else {
          saveImage(readyCard);
          setNotice("Card download started. Open WhatsApp and attach the PNG image.");
        }
        return;
      }

      await document.fonts.ready;
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 3,
        cacheBust: true,
      });
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], "getknowify-christmas-card.png", { type: "image/png" });
      setPreparedCard({ file, key: cardKey });

      if (
  typeof navigator.share === "function" &&
  typeof navigator.canShare === "function" &&
  navigator.canShare({ files: [file] })
) {
        setNotice("Your card is ready! Tap Share Card Now and select WhatsApp.");
      } else {
        saveImage(file);
        setNotice("Card download started. Open WhatsApp and attach the PNG image.");
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      console.error("Card sharing failed:", err);
      setError("Unable to share the card. Please download it and share manually.");
    } finally {
      setSharing(false);
    }
  };

  const downloadCard = async () => {
    if (!cardRef.current || downloading || sharing) return;

    try {
      setDownloading(true);
      setError("");

      await document.fonts.ready;

      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 3,
        cacheBust: true,
      });

      const link = document.createElement("a");

      link.download = "getknowify-christmas-wishes.png";
      link.href = dataUrl;
      link.click();
    } catch {
      setError(
        "Unable to download the card. Please try again."
      );
    } finally {
      setDownloading(false);
    }
  };

  const reset = () => {
    setPreparedCard(null);
    setNotice("");
    setSender("");
    setRecipient("");
    setMessage(wishes[0].text);
    setCategory("All");
    setSelectedTheme("classic");
    setCopied(false);
    setError("");
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#fff8f0] via-white to-[#fff1f2] px-4 py-10 text-slate-900 sm:py-14">
      <div className="mx-auto max-w-7xl">

        <Link
          href="/christmas"
          className="text-sm font-bold text-red-700 hover:text-red-900"
        >
          ← Back to Christmas Special
        </Link>

        {/* Hero Section */}
        <header className="mb-12 mt-8 text-center">
          <div className="text-7xl">💌</div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.25em] text-red-600">
            GetKnowify Christmas Special 2026
          </p>

          <h1 className="mt-4 text-4xl font-black sm:text-6xl">
            Create Christmas Wishes
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Create beautiful personalized Christmas
            greeting cards for your friends, family
            and loved ones. Spread happiness this
            festive season!
          </p>

          <p className="mt-5 text-sm font-semibold text-emerald-700">
            Free to use • No login • Instant download
          </p>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-2">

          {/* Card Editor */}
          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl sm:p-8">
            <h2 className="text-2xl font-black">
              🎁 Personalize Your Card
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sender"
                  className="mb-2 block text-sm font-bold"
                >
                  Your Name
                </label>

                <input
                  id="sender"
                  value={sender}
                  maxLength={40}
                  onChange={(event) => {
                    setSender(event.target.value);
                    setCopied(false);
                  }}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label
                  htmlFor="recipient"
                  className="mb-2 block text-sm font-bold"
                >
                  Recipient's Name
                </label>

                <input
                  id="recipient"
                  value={recipient}
                  maxLength={40}
                  onChange={(event) => {
                    setRecipient(event.target.value);
                    setCopied(false);
                  }}
                  placeholder="Someone special"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-red-500"
                />
              </div>
            </div>

            {/* Themes */}
            <h3 className="mt-8 text-lg font-extrabold">
              🎨 Choose Card Design
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {themes.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selectedTheme === item.id}
                  onClick={() => setSelectedTheme(item.id)}
                  style={{
                    background: item.background,
                  }}
                  className={`rounded-2xl border-4 p-4 text-center text-white transition hover:-translate-y-1 ${
                    selectedTheme === item.id
                      ? "border-amber-400"
                      : "border-transparent"
                  }`}
                >
                  <div className="text-4xl">
                    {item.emoji}
                  </div>

                  <p className="mt-3 text-xs font-bold">
                    {item.name}
                  </p>
                </button>
              ))}
            </div>

            {/* Wish Categories */}
            <h3 className="mt-8 text-lg font-extrabold">
              💌 Choose Wish Category
            </h3>

            <div className="mt-4 flex flex-wrap gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                    category === item
                      ? "bg-red-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-red-50"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-6">
              <label
                htmlFor="wish-template"
                className="mb-2 block text-sm font-bold"
              >
                Select a Ready-Made Wish
              </label>

              <select
                id="wish-template"
                value={
                  filteredWishes.some(
                    (wish) => wish.text === message
                  )
                    ? message
                    : ""
                }
                onChange={(event) => {
                  if (event.target.value) {
                    setMessage(event.target.value);
                    setCopied(false);
                  }
                }}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm"
              >
                <option value="">
                  Choose a Christmas wish
                </option>

                {filteredWishes.map((wish) => (
                  <option
                    key={wish.text}
                    value={wish.text}
                  >
                    {wish.text}
                  </option>
                ))}
              </select>
            </div>

            {/* Custom Message */}
            <div className="mt-6">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-bold"
              >
                Your Christmas Message
              </label>

              <textarea
                id="message"
                value={message}
                maxLength={300}
                rows={5}
                onChange={(event) => {
                  setMessage(event.target.value);
                  setCopied(false);
                }}
                className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 leading-7 outline-none focus:border-red-500"
              />

              <p className="mt-2 text-right text-xs text-slate-500">
                {message.length}/300 characters
              </p>
            </div>

            <button
              type="button"
              onClick={generateWish}
              className="mt-4 w-full rounded-xl bg-gradient-to-r from-red-600 to-rose-500 px-6 py-4 font-extrabold text-white transition hover:brightness-110"
            >
              ✨ Generate Another Wish
            </button>

            <button
              type="button"
              onClick={reset}
              className="mt-3 w-full rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
            >
              Reset Card
            </button>
          </section>

          {/* Live Preview */}
          <section className="min-w-0 rounded-3xl border border-slate-200 bg-white p-5 shadow-xl sm:p-8">
            <h2 className="text-center text-2xl font-black">
              ✨ Live Card Preview
            </h2>

            <p className="mt-2 text-center text-sm text-slate-500">
              Your changes appear instantly.
            </p>

            {/* Downloadable Card */}
            <div
              ref={cardRef}
              style={{
                background: theme.background,
                color: "#ffffff",
              }}
              className="relative mt-6 overflow-hidden rounded-2xl p-4 sm:p-6"
            >
              <div
                className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full"
                style={{
                  backgroundColor: theme.accent,
                  opacity: 0.08,
                }}
              />

              <div
                className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full"
                style={{
                  backgroundColor: theme.accent,
                  opacity: 0.08,
                }}
              />

              <div
                style={{ borderColor: theme.accent }}
                className="relative rounded-xl border-2 px-4 py-10 text-center sm:px-7"
              >
                <p
                  style={{ color: theme.accent }}
                  className="text-xl tracking-widest"
                >
                  ✦ ❄ ✦ ❄ ✦
                </p>

                <div className="mt-7 text-7xl">
                  {theme.emoji}
                </div>

                <p
                  style={{ color: theme.accent }}
                  className="mt-6 font-serif text-4xl font-bold italic sm:text-5xl"
                >
                  Merry Christmas
                </p>

                <p
                  style={{ color: theme.accent }}
                  className="mt-3 text-sm font-bold tracking-[0.3em]"
                >
                  2026
                </p>

                <div
                  style={{
                    backgroundColor: theme.accent,
                  }}
                  className="mx-auto my-7 h-px w-24"
                />

                <p className="break-words text-xl font-bold">
                  Dear {recipient.trim() || "Someone Special"},
                </p>

                <p className="mt-5 whitespace-pre-wrap break-words text-base leading-8 sm:text-lg">
                  {message ||
                    "Write your Christmas message here."}
                </p>

                <p
                  style={{ color: theme.accent }}
                  className="mt-8 font-serif text-xl italic"
                >
                  With love,
                </p>

                <p
                  style={{ color: theme.accent }}
                  className="mt-2 break-words text-2xl font-bold"
                >
                  {sender.trim() || "Your Name"} ❤️
                </p>

                <p
                  style={{ color: theme.accent }}
                  className="mt-8 text-xl tracking-widest"
                >
                  ✦ ❄ ✦ ❄ ✦
                </p>

                <p className="mt-7 text-xs font-semibold text-white/80">
                  Created with GetKnowify.com
                </p>
              </div>
            </div>

            {/* Download and Share */}
            <div className="mt-6 space-y-3">
              <button
                type="button"
                disabled={downloading || sharing}
                onClick={downloadCard}
                className="w-full rounded-xl bg-gradient-to-r from-red-600 to-rose-500 px-6 py-4 font-extrabold text-white transition hover:brightness-110 disabled:opacity-50"
              >
                {downloading
                  ? "Creating Your Card..."
                  : "📥 Download Christmas Card"}
              </button>

              <button
                type="button"
                onClick={shareWhatsApp}
                disabled={sharing || downloading}
                className="w-full rounded-xl bg-green-600 px-6 py-4 font-extrabold text-white transition hover:bg-green-700 disabled:opacity-50"
              >
                {sharing ? "Preparing Your Card..." : readyCard ? "Share Card Now" : "Share Christmas Card"}
              </button>

              <button
                type="button"
                onClick={copyWish}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-6 py-4 font-bold text-slate-700 hover:bg-slate-100"
              >
                {copied
                  ? "✓ Message Copied!"
                  : "📋 Copy Christmas Wish"}
              </button>
            </div>

            {notice && (
              <p role="status" className="mt-4 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
                {notice}
              </p>
            )}

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <p className="mt-5 text-center text-xs leading-6 text-slate-500">
              Download your personalized card and share
              it on WhatsApp, Instagram, Facebook or
              with someone special.
            </p>
          </section>
        </div>

        {/* How It Works */}
        <section className="mt-16">
          <h2 className="mb-8 text-center text-3xl font-black">
            How to Create Christmas Wishes
          </h2>

          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                emoji: "✍️",
                title: "Personalize",
                text: "Enter your name and the name of someone special.",
              },
              {
                emoji: "🎨",
                title: "Customize",
                text: "Choose a beautiful festive design and Christmas message.",
              },
              {
                emoji: "💌",
                title: "Download & Share",
                text: "Save your personalized greeting card and spread Christmas happiness.",
              },
            ].map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm"
              >
                <div className="text-5xl">
                  {step.emoji}
                </div>

                <h3 className="mt-5 text-xl font-extrabold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SEO Content */}
        <section className="mt-16 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
          <h2 className="text-2xl font-black">
            Free Christmas Wishes and Greeting Card Maker
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Celebrate Christmas 2026 with personalized
            Christmas greeting cards from GetKnowify.
            Create heartfelt wishes for friends, family,
            colleagues and loved ones using our free
            online Christmas card maker.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Choose from six festive designs, select a
            ready-made Christmas message or write your
            own wish. Download your personalized greeting
            card as an image and share it with the people
            who make your Christmas special.
          </p>

          <h2 className="mt-10 text-2xl font-black">
            Frequently Asked Questions
          </h2>

          <div className="mt-6 space-y-3">
            {[
              {
                question: "Is the Christmas wishes generator free?",
                answer:
                  "Yes! You can create and download personalized Christmas greeting cards for free without registration.",
              },
              {
                question: "Can I create Christmas wishes with my name?",
                answer:
                  "Yes. Add your name and the recipient's name to personalize your Christmas greeting card.",
              },
              {
                question: "Can I download my Christmas greeting card?",
                answer:
                  "Yes. Click Download Christmas Card to save your personalized greeting as a PNG image.",
              },
              {
                question: "Can I share Christmas wishes on WhatsApp?",
                answer:
                  "Yes. Share the actual greeting card through the native sharing menu on supported devices, or download the PNG and attach it in WhatsApp.",
              },
              {
                question: "Can I write my own Christmas message?",
                answer:
                  "Absolutely! You can edit the ready-made wishes or write a completely custom Christmas message.",
              },
              {
                question: "Do I need to create an account?",
                answer:
                  "No. You can use the Christmas wishes generator without creating an account.",
              },
            ].map((faq) => (
              <details
                key={faq.question}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <summary className="cursor-pointer font-bold">
                  {faq.question}
                </summary>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <footer className="mt-12 text-center text-sm text-slate-500">
          Spread love and happiness with{" "}
          <Link
            href="/"
            className="font-bold text-red-600"
          >
            GetKnowify
          </Link>
          {" "}🎄
        </footer>
      </div>
    </main>
  );
}
