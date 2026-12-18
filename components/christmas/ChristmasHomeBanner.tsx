
"use client";

import Link from "next/link";
import { useState } from "react";

import ChristmasCountdown from "./ChristmasCountdown";
import Snowfall from "./Snowfall";

export default function ChristmasHomeBanner() {
  const [snowEnabled, setSnowEnabled] = useState(true);

  return (
    <section
      aria-labelledby="christmas-home-title"
      className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-emerald-800 bg-gradient-to-br from-[#022c22] via-[#064e3b] to-[#065f46] text-white shadow-xl">

        {/* ANIMATED SNOWFALL */}

        {snowEnabled && <Snowfall />}

        {/* BACKGROUND DECORATIONS */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-amber-300/10 blur-3xl"
        />

        {/* SNOW TOGGLE */}

        <button
          type="button"
          aria-pressed={snowEnabled}
          onClick={() => setSnowEnabled((prev) => !prev)}
          className="absolute right-4 top-4 z-30 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-white/20"
        >
          ❄️ Snow {snowEnabled ? "On" : "Off"}
        </button>

        {/* MAIN CONTENT */}

        <div className="relative z-20 grid items-center gap-8 px-6 pb-8 pt-16 sm:px-10 lg:grid-cols-[1.5fr_1fr] lg:px-12 lg:py-12">

          {/* LEFT CONTENT */}

          <div className="text-center lg:text-left">

            {/* CHRISTMAS LABEL */}

            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-amber-200/10 px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-amber-200">
              ✨ Christmas Special
            </div>

            {/* TITLE */}

            <h2
              id="christmas-home-title"
              className="mt-5 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Christmas Fun
              <span className="block text-amber-200">
                Starts Here!
              </span>
            </h2>

            {/* DESCRIPTION */}

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-emerald-50/90 sm:text-base lg:mx-0">
              Make this holiday season unforgettable with
              festive quizzes, Christmas party games, Secret
              Santa and magical experiences for friends,
              couples and families.
            </p>

            {/* ACTION BUTTONS */}

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">

              <Link
                href="/christmas"
                prefetch={false}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-amber-300 px-6 py-3.5 text-sm font-extrabold text-emerald-950 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-amber-200 active:scale-95"
              >
                <span aria-hidden="true">🎁</span>

                Explore Christmas Special

                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>

              <Link
                href="/christmas#christmas-games"
                prefetch={false}
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Discover Games
              </Link>
            </div>

            {/* FEATURE LABELS */}

            <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-medium text-emerald-100 lg:justify-start">
              <span>🎁 Free Activities</span>
              <span>❤️ Made for Sharing</span>
              <span>👨‍👩‍👧‍👦 Family Friendly</span>
            </div>
          </div>

          {/* RIGHT CHRISTMAS ARTWORK */}

          <div
            aria-hidden="true"
            className="relative flex min-h-[220px] items-center justify-center sm:min-h-[280px]"
          >
            {/* GLOW */}

            <div className="absolute h-52 w-52 rounded-full bg-amber-300/10 blur-3xl sm:h-72 sm:w-72" />

            {/* DECORATIVE STARS */}

            <span className="absolute left-[15%] top-[10%] text-3xl text-amber-200">
              ✨
            </span>

            <span className="absolute right-[12%] top-[18%] text-2xl">
              ⭐
            </span>

            <span className="absolute bottom-[20%] left-[12%] text-3xl">
              ❄️
            </span>

            <span className="absolute bottom-[25%] right-[10%] text-2xl">
              ✨
            </span>

            {/* CHRISTMAS TREE */}

            <div className="relative select-none text-[130px] leading-none drop-shadow-2xl sm:text-[180px] lg:text-[200px]">
              🎄
            </div>

            {/* GIFTS */}

            <span className="absolute bottom-1 left-[22%] select-none text-5xl drop-shadow-xl sm:text-6xl">
              🎁
            </span>

            <span className="absolute bottom-2 right-[18%] select-none text-4xl drop-shadow-xl sm:text-5xl">
              🎁
            </span>
          </div>
        </div>

        {/* CHRISTMAS COUNTDOWN */}

        <div className="relative z-20 border-t border-white/10 bg-black/10 px-4 py-7 sm:px-10">
          <ChristmasCountdown />
        </div>

        {/* BOTTOM GREETING */}

        <div className="relative z-20 border-t border-white/10 bg-emerald-950/50 px-4 py-3 text-center text-xs font-medium text-emerald-100">
          🎄 Spreading happiness, laughter and Christmas
          magic with GetKnowify.
        </div>
      </div>
    </section>
  );
}
