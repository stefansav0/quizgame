
"use client";

import { useEffect, useState } from "react";

type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  timeZone: string;
  timeZoneLabel: string;
  targetYear: number;
  isChristmas: boolean;
};

function getChristmasCountdown(): Countdown {
  // Automatically uses the visitor's device time zone
  const now = new Date();

  const currentYear = now.getFullYear();

  // Detect the visitor's local time zone
  const timeZone =
    Intl.DateTimeFormat().resolvedOptions().timeZone ||
    "Local time";

  // Make the time zone readable
  const timeZoneLabel = timeZone.replace(/_/g, " ");

  // Check whether today is Christmas in the user's time zone
  const isChristmas =
    now.getMonth() === 11 && now.getDate() === 25;

  // Christmas at midnight in the visitor's local time zone
  let christmas = new Date(
    currentYear,
    11,
    25,
    0,
    0,
    0,
    0
  );

  // On Christmas Day, display the Christmas greeting
  if (isChristmas) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      timeZone,
      timeZoneLabel,
      targetYear: currentYear,
      isChristmas: true,
    };
  }

  // After Christmas, automatically count down to next year
  if (now.getTime() >= christmas.getTime()) {
    christmas = new Date(
      currentYear + 1,
      11,
      25,
      0,
      0,
      0,
      0
    );
  }

  // Calculate remaining time
  const difference = Math.max(
    0,
    christmas.getTime() - now.getTime()
  );

  const totalSeconds = Math.ceil(difference / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),

    hours: Math.floor(
      (totalSeconds % 86400) / 3600
    ),

    minutes: Math.floor(
      (totalSeconds % 3600) / 60
    ),

    seconds: totalSeconds % 60,

    timeZone,
    timeZoneLabel,

    targetYear: christmas.getFullYear(),

    isChristmas: false,
  };
}

export default function ChristmasCountdown() {
  const [time, setTime] =
    useState<Countdown | null>(null);

  useEffect(() => {
    const updateCountdown = () => {
      setTime(getChristmasCountdown());
    };

    // Run only in the visitor's browser
    updateCountdown();

    // Update every second
    const timer = window.setInterval(
      updateCountdown,
      1000
    );

    // Refresh when the visitor returns to the page
    window.addEventListener(
      "focus",
      updateCountdown
    );

    document.addEventListener(
      "visibilitychange",
      updateCountdown
    );

    return () => {
      window.clearInterval(timer);

      window.removeEventListener(
        "focus",
        updateCountdown
      );

      document.removeEventListener(
        "visibilitychange",
        updateCountdown
      );
    };
  }, []);

  const items = [
    {
      label: "Days",
      value: time?.days,
    },
    {
      label: "Hours",
      value: time?.hours,
    },
    {
      label: "Minutes",
      value: time?.minutes,
    },
    {
      label: "Seconds",
      value: time?.seconds,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-lg">

      {/* CHRISTMAS DAY GREETING */}

      {time?.isChristmas ? (
        <div className="rounded-3xl border border-amber-300/30 bg-white/10 px-5 py-8 text-center backdrop-blur-sm">

          <div
            aria-hidden="true"
            className="text-5xl sm:text-6xl"
          >
            🎅 🎄 🎁
          </div>

          <h2 className="mt-4 text-3xl font-black text-amber-200 sm:text-4xl">
            Merry Christmas!
          </h2>

          <p className="mt-3 text-sm leading-7 text-emerald-100">
            Christmas has arrived in your part of
            the world!
          </p>

          <p className="mt-2 text-sm text-white/80">
            Wishing you love, happiness and magical
            memories from GetKnowify.
          </p>
        </div>
      ) : (
        <>
          {/* COUNTDOWN TITLE */}

          <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.25em] text-amber-200">
            The magic begins in
          </p>

          {/* COUNTDOWN BOXES */}

          <div
            role="timer"
            aria-label="Time remaining until Christmas"
            aria-live="off"
            className="grid grid-cols-4 gap-2 sm:gap-4"
          >
            {items.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/20 bg-white/10 px-2 py-4 text-center shadow-sm backdrop-blur-sm sm:py-5"
              >
                <div className="text-2xl font-black tabular-nums text-white sm:text-4xl">
                  {item.value === undefined
                    ? "--"
                    : String(item.value).padStart(
                        2,
                        "0"
                      )}
                </div>

                <div className="mt-2 text-[10px] font-medium uppercase tracking-wider text-emerald-100 sm:text-xs">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {/* CHRISTMAS TARGET DATE */}

          <p className="mt-4 text-center text-xs font-medium text-amber-200 sm:text-sm">
            🎄 December 25
            {time ? `, ${time.targetYear}` : ""}
            {" · "}12:00 AM
          </p>
        </>
      )}

      {/* AUTOMATIC TIME ZONE DETECTION */}

      <div className="mt-5 flex flex-col items-center justify-center gap-2 text-center">

        <div className="inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2">

          {/* GLOBE ICON */}

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0 text-amber-200"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />

            <path d="M2 12h20" />

            <path d="M12 2a15 15 0 0 1 0 20" />

            <path d="M12 2a15 15 0 0 0 0 20" />
          </svg>

          <span className="break-all text-xs font-semibold text-emerald-100">
            {time
              ? time.timeZoneLabel
              : "Detecting your time zone..."}
          </span>
        </div>

        <p className="text-[11px] leading-5 text-emerald-100/70 sm:text-xs">
          Automatically adjusted to your local time zone
        </p>
      </div>
    </div>
  );
}
