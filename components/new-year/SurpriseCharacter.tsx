"use client";

import { useEffect, useState } from "react";

import Character from "./Character";

import { translateText } from "@/lib/translate";

import styles from "./NewYear.module.css";

type Mood =
  | "happy"
  | "wave"
  | "love"
  | "excited"
  | "point";

type Dialogue = {
  message: string;
  mood: Mood;
};

interface SurpriseCharacterProps {
  gender: "male" | "female";
  sender: string;
  receiver: string;
  language: string;
  openText: string;
  opening: boolean;
  onOpen: () => void;
}

export function SurpriseCharacter({
  gender,
  sender,
  receiver,
  language,
  openText,
  opening,
  onOpen,
}: SurpriseCharacterProps) {
  const [scene, setScene] = useState(0);

  const [dialogues, setDialogues] = useState<Dialogue[]>(
    []
  );

  const [ready, setReady] = useState(false);

  // Prepare personalized character messages

  useEffect(() => {
    let cancelled = false;

    const prepareMessages = async () => {
      const messages = [
  "Hey",
  "I've traveled all this way to find you!",
  "Someone made something special just for you.",
  "Ready for a little New Year magic?",
  "Tap the gift and make a wish!",
];

      let translated = messages;

      try {
        if (
          language &&
          language !== "English" &&
          language !== "en"
        ) {
          translated = await Promise.all(
            messages.map((message) =>
              translateText(message, language)
            )
          );
        }
      } catch (error) {
        console.error(
          "Character translation error:",
          error
        );

        translated = messages;
      }

      if (cancelled) return;

      const story: Dialogue[] = [
        {
          message: `${translated[0]}, ${receiver}! 👋`,
          mood: "wave",
        },
        {
          message: `${translated[1]} 💭`,
          mood: "happy",
        },
        {
          message: `${translated[2]} 💝`,
          mood: "love",
        },
        {
          message: `${translated[3]} 🤩`,
          mood: "excited",
        },
        {
          message: `${translated[4]} 🎁`,
          mood: "point",
        },
      ];

      setDialogues(story);

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      setScene(reducedMotion ? 4 : 0);

      setReady(true);
    };

    prepareMessages();

    return () => {
      cancelled = true;
    };
  }, [receiver, language]);

  // Automatically switch character expressions

  useEffect(() => {
    if (!ready || scene >= 4 || opening) {
      return;
    }

    const durations = [
  1200,
  1500,
  1600,
  1400,
];

    const timer = window.setTimeout(() => {
      setScene((previous) =>
        Math.min(previous + 1, 4)
      );
    }, durations[scene]);

    return () => window.clearTimeout(timer);
  }, [scene, ready, opening]);

  const currentDialogue = dialogues[scene];

  return (
    <section className={styles.storyContainer}>
      {/* New Year heading */}

      <div className={styles.storyBadge}>
        ✦ A SPECIAL DELIVERY ✦
      </div>

      <div className={styles.storyYear}>
        2027
      </div>

      {/* Talking speech bubble */}

      <div
        className={styles.speechBubble}
        aria-live="polite"
      >
        {ready && currentDialogue ? (
          <div
            key={scene}
            className={styles.dialogueText}
            dir="auto"
          >
            {currentDialogue.message}
          </div>
        ) : (
          <div className={styles.dots}>
            <span />
            <span />
            <span />
          </div>
        )}
      </div>

      {/* Animated cartoon character */}

      <div className={styles.characterStage}>
        <div className={styles.characterGlow} />

        <Character
          gender={gender}
          mood={currentDialogue?.mood || "wave"}
          size={245}
        />
      </div>

      {/* Sender information */}

      <div className={styles.fromPerson}>
        <span>💌</span>

        <strong dir="auto">
          {sender}
        </strong>
      </div>

      {/* Story progress */}

      {ready && scene < 4 && (
        <>
          <div className={styles.storyProgress}>
            {[0, 1, 2, 3, 4].map((item) => (
              <span
                key={item}
                className={
                  item <= scene
                    ? styles.storyActive
                    : ""
                }
              />
            ))}
          </div>

          <button
            type="button"
            className={styles.skipButton}
            onClick={() => setScene(4)}
          >
            Skip to my surprise →
          </button>
        </>
      )}

      {/* Animated gift box */}

      {ready && scene === 4 && (
        <div className={styles.giftEntrance}>
          <button
            type="button"
            className={styles.giftButton}
            onClick={onOpen}
            disabled={opening}
            aria-label={openText}
          >
            <span
              className={`${styles.giftBox} ${
                opening ? styles.openGift : ""
              }`}
            >
              <span className={styles.giftLabel}>
                {receiver}
              </span>

              <span
                className={styles.verticalRibbon}
              />

              <span
                className={styles.horizontalRibbon}
              />

              <span className={styles.bow}>
                <span />
                <span />
                <i />
              </span>
            </span>
          </button>

          <button
            type="button"
            className={styles.openSurpriseButton}
            disabled={opening}
            onClick={onOpen}
          >
            {opening
              ? "✨ ✨ ✨"
              : `🎀 ${openText}`}
          </button>
        </div>
      )}

      {/* Allow opening while translation loads */}

      {!ready && (
        <button
          type="button"
          className={styles.skipButton}
          disabled={opening}
          onClick={onOpen}
        >
          🎁 {openText}
        </button>
      )}
    </section>
  );
}