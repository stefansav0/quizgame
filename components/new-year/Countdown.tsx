"use client";

import { useEffect, useState } from "react";
import styles from "./NewYear.module.css";

export default function Countdown() {
  const [remaining, setRemaining] =
    useState<number | null>(null);

  useEffect(() => {
    const target = new Date(
      2027, 0, 1, 0, 0, 0
    ).getTime();

    const update = () => {
      const seconds = Math.max(
        0,
        Math.ceil((target - Date.now()) / 1000)
      );

      setRemaining(seconds);

      return seconds;
    };

    if (update() === 0) return;

    const timer = window.setInterval(() => {
      if (update() === 0) {
        window.clearInterval(timer);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  if (remaining === 0) {
    return (
      <div className={styles.celebration}>
        <div>🎉 🥂 🎆</div>

        <h2>Happy New Year 2027!</h2>

        <p>
          A beautiful new chapter begins today.
        </p>
      </div>
    );
  }

  const seconds = remaining ?? 0;

  const values = [
    {
      label: "Days",
      value: Math.floor(seconds / 86400),
    },
    {
      label: "Hours",
      value: Math.floor(seconds / 3600) % 24,
    },
    {
      label: "Minutes",
      value: Math.floor(seconds / 60) % 60,
    },
    {
      label: "Seconds",
      value: seconds % 60,
    },
  ];

  return (
    <section className={styles.countdown}>
      <span>✦ COUNTDOWN TO MIDNIGHT ✦</span>

      <div
        className={styles.countdownGrid}
        role="timer"
        aria-label="New Year countdown"
      >
        {values.map((item) => (
          <div
            key={item.label}
            className={styles.timeBox}
          >
            <strong>
              {remaining === null
                ? "--"
                : String(item.value).padStart(2, "0")}
            </strong>

            <small>{item.label}</small>
          </div>
        ))}
      </div>

      <p>🌎 Based on your local time zone</p>
    </section>
  );
}