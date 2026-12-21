"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";

import { themes, type Theme } from "./wishes";
import { isRTL, type Language } from "./languages";

import styles from "./InteractiveCard.module.css";

type Props = {
  sender: string;
  receiver: string;
  language: Language;
  theme: Theme;
  title: string;
  message: string;
  from: string;
};

type Sparkle = {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
  size: number;
};

export default function InteractiveCard({
  sender,
  receiver,
  language,
  theme,
  title,
  message,
  from,
}: Props) {
  const cardRef = useRef<HTMLDivElement>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const sparkleId = useRef(0);

  const timers = useRef<number[]>([]);

  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  const [expanded, setExpanded] = useState(false);

  const colors = themes[theme];

  const romantic = theme === "rose";

  const longMessage = message.length > 180;

  const veryLongMessage = message.length > 300;

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) =>
        window.clearTimeout(timer)
      );
    };
  }, []);

  // ==========================================
  // MOUSE MOVEMENT
  // ==========================================

  const handleMove = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (event.pointerType !== "mouse") return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const element = event.currentTarget;

    const rect = element.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;

    const y = (event.clientY - rect.top) / rect.height;

    const rotateX = (0.5 - y) * 7;

    const rotateY = (x - 0.5) * 7;

    element.style.setProperty("--rx", `${rotateX}deg`);

    element.style.setProperty("--ry", `${rotateY}deg`);

    element.style.setProperty("--mx", `${x * 100}%`);

    element.style.setProperty("--my", `${y * 100}%`);
  };

  const resetMovement = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    const element = event.currentTarget;

    element.style.setProperty("--rx", "0deg");
    element.style.setProperty("--ry", "0deg");
    element.style.setProperty("--mx", "50%");
    element.style.setProperty("--my", "50%");
  };

  // ==========================================
  // TOUCH SPARKLES
  // ==========================================

  const createSparkles = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const rect =
      event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const particles: Sparkle[] = Array.from(
      { length: 14 },
      (_, index) => {
        const angle = (index / 14) * Math.PI * 2;

        const distance = 30 + Math.random() * 65;

        return {
          id: ++sparkleId.current,
          x,
          y,
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance,
          size: 10 + Math.random() * 14,
          color: [
            colors.accent,
            "#ff91b6",
            "#fff1af",
            "#c9a8ff",
            "#ffffff",
          ][index % 5],
        };
      }
    );

    setSparkles((previous) => [
      ...previous.slice(-42),
      ...particles,
    ]);

    const ids = new Set(
      particles.map((particle) => particle.id)
    );

    const timer = window.setTimeout(() => {
      setSparkles((previous) =>
        previous.filter(
          (particle) => !ids.has(particle.id)
        )
      );

      timers.current = timers.current.filter(
        (item) => item !== timer
      );
    }, 1000);

    timers.current.push(timer);
  };

  // ==========================================
  // FULL VIEW
  // ==========================================

  const openFullView = () => {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
      setExpanded(true);
    }
  };

  const closeFullView = () => {
    dialogRef.current?.close();
    setExpanded(false);
  };

  const renderDesign = (fullView = false) => (
    <div className={styles.perspective}>
      <div
        key={theme}
        ref={fullView ? undefined : cardRef}
        lang={language}
        dir={isRTL(language) ? "rtl" : "ltr"}
        onPointerMove={handleMove}
        onPointerLeave={resetMovement}
        onPointerDown={createSparkles}
        className={`
          ${styles.card}
          ${fullView ? styles.fullCard : ""}
          ${longMessage ? styles.longMessage : ""}
          ${veryLongMessage ? styles.veryLongMessage : ""}
        `}
        style={
          {
            "--background": colors.background,
            "--secondary": colors.secondary,
            "--accent": colors.accent,
            "--text": colors.text,
          } as React.CSSProperties
        }
      >
        {/* Animated border */}

        <div className={styles.borderGlow} />

        {/* Decorative stars */}

        <div
          className={styles.stars}
          aria-hidden="true"
        >
          {Array.from({ length: 35 }, (_, i) => (
            <span
              key={i}
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 47) % 100}%`,
                animationDelay: `${(i % 8) * 0.4}s`,
                fontSize: `${7 + (i % 4) * 3}px`,
              }}
            >
              {i % 3 === 0 ? "✦" : "·"}
            </span>
          ))}
        </div>

        {/* Light reflection */}

        <div className={styles.reflection} />

        {/* Card content */}

        <div className={styles.inner}>
          <div
            className={styles.topDecoration}
            aria-hidden="true"
          >
            {romantic ? "♡ ✦ ♡" : "✦ ✧ ✦"}
          </div>

          <div className={styles.title}>
            {title}
          </div>

          <div className={styles.yearRow}>
            <span aria-hidden="true">
              {romantic ? "♡" : "✧"}
            </span>

            <div className={styles.year}>
              2027
            </div>

            <span aria-hidden="true">
              {romantic ? "♡" : "✧"}
            </span>
          </div>

          <div className={styles.divider}>
            {romantic ? "♥" : "✦"}
          </div>

          <h2
            dir="auto"
            className={styles.receiver}
          >
            {receiver}
          </h2>

          <p
            dir="auto"
            className={styles.message}
          >
            {message}
          </p>

          <div className={styles.signature}>
            <em>{from}</em>

            <strong dir="auto">
              {sender}
            </strong>
          </div>

          <div className={styles.brand}>
            <span>✦</span>
            GetKnowify.com
            <span>✦</span>
          </div>
        </div>

        {/* Interactive particles */}

        {expanded === fullView &&
          sparkles.map((particle) => (
            <span
              key={particle.id}
              aria-hidden="true"
              className={styles.particle}
              style={
                {
                  left: particle.x,
                  top: particle.y,
                  color: particle.color,
                  fontSize: particle.size,
                  "--dx": `${particle.dx}px`,
                  "--dy": `${particle.dy}px`,
                } as React.CSSProperties
              }
            >
              {romantic ? "♥" : "✦"}
            </span>
          ))}
      </div>
    </div>
  );

  return (
    <div className={styles.wrapper}>
      {renderDesign()}

      <div className={styles.cardTools}>
        <span className={styles.touchHint}>
          ✨ Tap the card for magic
        </span>

        <button
          type="button"
          className={styles.expandButton}
          onClick={openFullView}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M8 3H3V8" />
            <path d="M16 3H21V8" />
            <path d="M3 16V21H8" />
            <path d="M21 16V21H16" />
          </svg>

          Full View
        </button>
      </div>

      {/* Full-screen card experience */}

      <dialog
        ref={dialogRef}
        aria-label="Full greeting card"
        className={styles.dialog}
        onClose={() => setExpanded(false)}
      >
        <div className={styles.dialogContent}>
          <button
            type="button"
            className={styles.closeButton}
            onClick={closeFullView}
            aria-label="Close full view"
          >
            ✕
          </button>

          <div className={styles.fullViewContent}>
            {expanded && renderDesign(true)}
          </div>

          <div className={styles.fullViewHint}>
            ✨ Touch your greeting to create magic
          </div>
        </div>
      </dialog>
    </div>
  );
}