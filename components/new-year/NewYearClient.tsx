"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";


import Countdown from "./Countdown";
import Character from "./Character";
import InteractiveCard from "./InteractiveCard";

import { SurpriseCharacter } from "./SurpriseCharacter";

import { translateText } from "@/lib/translate";

import {
  relationships,
  wishes,
  themes,
  type Relationship,
  type Theme,
} from "./wishes";

import {
  languages,
  countryLanguages,
  getCountryLanguage,
  type Country,
  type Language,
} from "./languages";

import styles from "./NewYear.module.css";

// ============================================
// TYPES
// ============================================

type Gender = "male" | "female";

type Greeting = {
  title: string;
  surprise: string;
  open: string;
  from: string;
  message: string;
};

type Card = {
  gender: Gender;
  sender: string;
  receiver: string;
  country: string;
  language: Language;
  relationship: Relationship;
  theme: Theme;
  wishIndex: number;
};

export type SharedCard = {
  card: Card;
  greeting: Greeting;
};

type NewYearClientProps = {
  initialSharedCard?: SharedCard;
};

type SavedWish = {
  fingerprint: string;
  wishId: string;
};

type PendingWish = {
  fingerprint: string;
  promise: Promise<string>;
};

type CreateWishResponse = {
  success: boolean;
  wishId?: string;
  url?: string;
  error?: string;
  message?: string;
};

// ============================================
// INITIAL VALUES
// ============================================

const initialCard: Card = {
  gender: "male",
  sender: "",
  receiver: "",
  country: "",
  language: "en",
  relationship: "special",
  theme: "gold",
  wishIndex: 0,
};

const initialGreeting: Greeting = {
  title: "Happy New Year",
  surprise: "A special surprise for you",
  open: "Untie the ribbon",
  from: "With love,",
  message: "",
};

// ============================================
// GETKNOWIFY ACTIVITIES
// ============================================

const activities = [
  {
    emoji: "💖",
    title: "Friendship Quiz",
    description:
      "Discover who knows you best this New Year!",
    href: "/create",
    prefetch: false,
  },
  {
    emoji: "🥳",
    title: "Never Have I Ever",
    description:
      "Start 2027 with laughter and unforgettable moments.",
    href: "/nhie",
    prefetch: false,
  },
  {
    emoji: "💌",
    title: "Secret Letter",
    description:
      "Start the year by sharing your heartfelt feelings.",
    href: "/letter/create",
    prefetch: false,
  },
];

// ============================================
// TRANSLATION LANGUAGE MAPPING
// ============================================

function getTranslationLanguage(
  code: Language
): string {
  const specialLanguages: Record<string, string> = {
    en: "English",
    hi: "Hindi",
    bn: "Bengali",
    ta: "Tamil",
    te: "Telugu",
    mr: "Marathi",
    es: "Spanish",
    fr: "French",
    pt: "Portuguese",
    de: "German",
    ja: "Japanese",
    "zh-CN": "Chinese (Mandarin)",
    "zh-TW": "Chinese (Cantonese)",
    tl: "Filipino",
    fil: "Filipino",
  };

  return (
    specialLanguages[code] ||
    languages.find(
      (language) => language.code === code
    )?.name ||
    code
  );
}

// ============================================
// OLD GREETING LINK SUPPORT
// ============================================

function decodeCard(value: string): SharedCard {
  if (!value || value.length > 8000) {
    throw new Error("Invalid greeting");
  }

  const base64 = value
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  const binary = atob(base64);

  const bytes = Uint8Array.from(
    binary,
    (character) => character.charCodeAt(0)
  );

  const parsed = JSON.parse(
    new TextDecoder().decode(bytes)
  );

  const { card, greeting } = parsed;

  if (
    !card ||
    !greeting ||
    !["male", "female"].includes(card.gender) ||
    typeof card.sender !== "string" ||
    !card.sender.trim() ||
    card.sender.length > 35 ||
    typeof card.receiver !== "string" ||
    !card.receiver.trim() ||
    card.receiver.length > 35 ||
    typeof card.country !== "string" ||
    !/^[A-Z]{2}$/.test(card.country) ||
    !languages.some(
      (item) => item.code === card.language
    ) ||
    !relationships.some(
      (item) => item.id === card.relationship
    ) ||
    typeof card.theme !== "string" ||
    !Object.prototype.hasOwnProperty.call(
      themes,
      card.theme
    )
  ) {
    throw new Error("Invalid card information");
  }

  const fields = [
    "title",
    "surprise",
    "open",
    "from",
    "message",
  ];

  for (const field of fields) {
    if (
      typeof greeting[field] !== "string" ||
      !greeting[field].trim() ||
      greeting[field].length >
        (field === "message" ? 500 : 180)
    ) {
      throw new Error("Invalid greeting message");
    }
  }

  return {
    card,
    greeting,
  };
}

// ============================================
// MAIN COMPONENT
// ============================================

export default function NewYearClient({
  initialSharedCard,
}: NewYearClientProps) {
  

  // ==========================================
  // STATES
  // ==========================================

  const [step, setStep] = useState(0);

  const [card, setCard] = useState<Card>(
    initialSharedCard?.card ?? initialCard
  );

  const [greeting, setGreeting] = useState<Greeting>(
    initialSharedCard?.greeting ?? initialGreeting
  );

  const [countries, setCountries] = useState<Country[]>(
    []
  );

  const [ready, setReady] = useState(
    Boolean(initialSharedCard)
  );

  const [received, setReceived] = useState(
    Boolean(initialSharedCard)
  );

  const [loading, setLoading] = useState(false);

  const [saving, setSaving] = useState(false);

  const [opened, setOpened] = useState(false);

  const [opening, setOpening] = useState(false);

  const [preview, setPreview] = useState(false);

  const [invalid, setInvalid] = useState(false);

  const [status, setStatus] = useState("");

  const [warning, setWarning] = useState("");

  const [customText, setCustomText] = useState("");

  const [translationFailed, setTranslationFailed] =
    useState(false);

  // ==========================================
  // REFERENCES
  // ==========================================

  const requestId = useRef(0);

  const savedWishRef = useRef<SavedWish | null>(null);

  const pendingSaveRef = useRef<PendingWish | null>(
    null
  );

  const navigatingRef = useRef(false);

  // ==========================================
  // SELECTED COUNTRY AND LANGUAGE
  // ==========================================

  const selectedCountry = countries.find(
    (item) => item.code === card.country
  );

  const selectedLanguage = languages.find(
    (item) => item.code === card.language
  );

  const recommendations =
    countryLanguages[card.country] ?? ["en"];

  // ==========================================
  // READ SHARED GREETING
  // ==========================================

  useEffect(() => {
    if (initialSharedCard) {
      setCard(initialSharedCard.card);

      setGreeting(initialSharedCard.greeting);

      setReceived(true);
      setOpened(false);
      setOpening(false);
      setInvalid(false);
      setReady(true);

      return;
    }

    const readGreeting = () => {
      const hash = window.location.hash;

      if (hash.startsWith("#card=")) {
        try {
          const result = decodeCard(hash.slice(6));

          setCard(result.card);
          setGreeting(result.greeting);

          setReceived(true);
          setOpened(false);
          setOpening(false);
          setInvalid(false);
        } catch {
          setInvalid(true);
        }
      } else {
        setReceived(false);
        setInvalid(false);
      }

      setReady(true);
    };

    readGreeting();

    window.addEventListener(
      "hashchange",
      readGreeting
    );

    return () => {
      window.removeEventListener(
        "hashchange",
        readGreeting
      );
    };
  }, [initialSharedCard]);

  // ==========================================
  // FETCH COUNTRIES
  // ==========================================

  useEffect(() => {
    if (!ready || received || invalid) return;

    const controller = new AbortController();

    const loadCountries = async () => {
      try {
        const response = await fetch(
          "/api/countries",
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(
            "Unable to load countries"
          );
        }

        const data: Country[] =
          await response.json();

        if (!Array.isArray(data) || !data.length) {
          throw new Error("Invalid country list");
        }

        setCountries(data);
      } catch {
        if (!controller.signal.aborted) {
          setCountries([
            {
              name: "India",
              code: "IN",
              flag: "🇮🇳",
            },
            {
              name: "United States",
              code: "US",
              flag: "🇺🇸",
            },
            {
              name: "United Kingdom",
              code: "GB",
              flag: "🇬🇧",
            },
            {
              name: "Bangladesh",
              code: "BD",
              flag: "🇧🇩",
            },
            {
              name: "Canada",
              code: "CA",
              flag: "🇨🇦",
            },
            {
              name: "Australia",
              code: "AU",
              flag: "🇦🇺",
            },
            {
              name: "Other",
              code: "ZZ",
              flag: "🌎",
            },
          ]);
        }
      }
    };

    loadCountries();

    return () => controller.abort();
  }, [ready, received, invalid]);

  // ==========================================
  // ANIMATED GIFT OPENING
  // ==========================================

  useEffect(() => {
    if (!opening) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timer = window.setTimeout(() => {
      setOpening(false);
      setOpened(true);

      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }, reducedMotion ? 0 : 1000);

    return () => window.clearTimeout(timer);
  }, [opening]);

  // ==========================================
  // UPDATE CARD
  // ==========================================

  const updateCard = (data: Partial<Card>) => {
    setCard((previous) => ({
      ...previous,
      ...data,
    }));

    setStatus("");
  };

  // ==========================================
  // CHANGE STEP
  // ==========================================

  const goToStep = (nextStep: number) => {
    setStep(nextStep);

    setStatus("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==========================================
  // COUNTRY SELECTION
  // ==========================================

  const handleCountryChange = (country: string) => {
    const language = getCountryLanguage(country);

    updateCard({
      country,
      language,
    });

    setWarning("");
    setTranslationFailed(false);
  };

  // ==========================================
  // GENERATE TRANSLATED GREETING
  // ==========================================

  const createGreeting = async (
    relationship: Relationship,
    index = 0
  ) => {
    const currentRequest = ++requestId.current;

    setLoading(true);
    setWarning("");
    setStatus("");
    setCustomText("");
    setTranslationFailed(false);

    const list = wishes[relationship];

    const safeIndex =
      index >= 0 && index < list.length
        ? index
        : 0;

    const original: Greeting = {
      title: "Happy New Year",
      surprise: "A special surprise for you",
      open: "Untie the ribbon",
      from: "With love,",
      message: list[safeIndex],
    };

    const romantic = [
      "love",
      "husband",
      "wife",
      "crush",
    ].includes(relationship);

    const selectedTheme: Theme =
      step === 7 &&
      relationship === card.relationship
        ? card.theme
        : romantic
          ? "rose"
          : "gold";

    try {
      let result = original;

      if (card.language !== "en") {
        const targetLanguage =
          getTranslationLanguage(card.language);

        const [
          title,
          surprise,
          open,
          from,
          message,
        ] = await Promise.all([
          translateText(
            original.title,
            targetLanguage
          ),

          translateText(
            original.surprise,
            targetLanguage
          ),

          translateText(
            original.open,
            targetLanguage
          ),

          translateText(
            original.from,
            targetLanguage
          ),

          translateText(
            original.message,
            targetLanguage
          ),
        ]);

        if (currentRequest !== requestId.current) {
          return;
        }

        if (
          !message?.trim() ||
          message === original.message ||
          message.length > 500
        ) {
          setTranslationFailed(true);

          setWarning(
            `Unable to translate into ${targetLanguage}. ` +
              "Showing the English wish. Please retry."
          );

          result = original;
        } else {
          result = {
            title: title || original.title,

            surprise:
              surprise || original.surprise,

            open: open || original.open,

            from: from || original.from,

            message,
          };

          if (
            title === original.title ||
            surprise === original.surprise ||
            open === original.open ||
            from === original.from
          ) {
            setWarning(
              "Some greeting labels may still be in English."
            );
          }
        }
      }

      if (currentRequest !== requestId.current) {
        return;
      }

      setGreeting(result);

      updateCard({
        relationship,
        wishIndex: safeIndex,
        theme: selectedTheme,
      });

      goToStep(7);
    } catch (error) {
      if (currentRequest !== requestId.current) {
        return;
      }

      console.error("Translation error:", error);

      setGreeting(original);

      updateCard({
        relationship,
        wishIndex: safeIndex,
        theme: selectedTheme,
      });

      setTranslationFailed(true);

      setWarning(
        "Translation is temporarily unavailable. " +
          "Showing the original English wish."
      );

      goToStep(7);
    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false);
      }
    }
  };

  // ==========================================
  // GENERATE ANOTHER WISH
  // ==========================================

  const anotherWish = () => {
    const list = wishes[card.relationship];

    const nextIndex =
      (card.wishIndex + 1) % list.length;

    createGreeting(card.relationship, nextIndex);
  };

  // ==========================================
  // CUSTOM MESSAGE TRANSLATION
  // ==========================================

  const translateCustom = async () => {
    if (!customText.trim()) return;

    const currentRequest = ++requestId.current;

    setLoading(true);
    setWarning("");
    setStatus("");

    try {
      const targetLanguage =
        getTranslationLanguage(card.language);

      const original = customText.trim();

      const result = await translateText(
        original,
        targetLanguage
      );

      if (currentRequest !== requestId.current) {
        return;
      }

      if (!result?.trim()) {
        setWarning(
          "Unable to translate your custom message."
        );

        return;
      }

      if (
        card.language !== "en" &&
        result === original
      ) {
        setWarning(
          "Translation unavailable. Your existing wish has been kept."
        );

        return;
      }

      if (result.length > 500) {
        setWarning(
          "The translated message is too long. Please shorten it."
        );

        return;
      }

      setGreeting((previous) => ({
        ...previous,
        message: result,
      }));

      setTranslationFailed(false);

      setStatus(
        "Your custom message has been translated!"
      );
    } catch (error) {
      console.error(
        "Custom translation error:",
        error
      );

      setWarning(
        "Unable to translate. Please try again."
      );
    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false);
      }
    }
  };

  // ==========================================
  // SAVE WISH TO MONGODB
  // ==========================================

  const saveWish = async (): Promise<string> => {
    if (!card.sender.trim()) {
      throw new Error("Please enter your name.");
    }

    if (!card.receiver.trim()) {
      throw new Error(
        "Please enter the recipient's name."
      );
    }

    if (!card.country) {
      throw new Error("Please select a country.");
    }

    if (!greeting.message.trim()) {
      throw new Error(
        "Please enter your New Year wish."
      );
    }

    if (greeting.message.trim().length > 500) {
      throw new Error(
        "Your wish cannot exceed 500 characters."
      );
    }

    const payload: SharedCard = {
      card: {
        ...card,

        sender: card.sender.trim(),

        receiver: card.receiver.trim(),

        language: translationFailed
          ? "en"
          : card.language,
      },

      greeting: {
        ...greeting,

        message: greeting.message.trim(),
      },
    };

    const fingerprint = JSON.stringify(payload);

    // Reuse an already saved greeting

    if (
      savedWishRef.current?.fingerprint ===
      fingerprint
    ) {
      return savedWishRef.current.wishId;
    }

    // Prevent simultaneous duplicate requests

    if (
      pendingSaveRef.current?.fingerprint ===
      fingerprint
    ) {
      return pendingSaveRef.current.promise;
    }

    const promise = (async (): Promise<string> => {
      const response = await fetch(
        "/api/new-year",
        {
          method: "POST",

          credentials: "same-origin",

          headers: {
            "Content-Type": "application/json",
          },

          body: fingerprint,
        }
      );

      const data: CreateWishResponse =
        await response.json();

      if (
        !response.ok ||
        !data.success ||
        typeof data.wishId !== "string" ||
        !/^[A-Za-z0-9_-]{16}$/.test(data.wishId)
      ) {
        throw new Error(
          data.error ||
            data.message ||
            "Unable to save your greeting."
        );
      }

      savedWishRef.current = {
        fingerprint,
        wishId: data.wishId,
      };

      return data.wishId;
    })();

    pendingSaveRef.current = {
      fingerprint,
      promise,
    };

    try {
      return await promise;
    } finally {
      if (
        pendingSaveRef.current?.promise === promise
      ) {
        pendingSaveRef.current = null;
      }
    }
  };

  // ==========================================
  // CREATE AND REDIRECT TO DASHBOARD
  // ==========================================

  const createWishAndOpenDashboard = async () => {
    if (
      saving ||
      loading ||
      navigatingRef.current
    ) {
      return;
    }

    navigatingRef.current = true;

    setSaving(true);
    setWarning("");

    setStatus(
      "✨ Creating your beautiful surprise..."
    );

    try {
      const wishId = await saveWish();

      setStatus(
        "🎉 Your wish is ready! Opening your dashboard..."
      );

      const dashboardUrl =
        `/new-year/my-wishes?created=${encodeURIComponent(
          wishId
        )}`;

      window.location.replace(dashboardUrl);
    } catch (error) {
      navigatingRef.current = false;

      setSaving(false);

      console.error(
        "Create New Year wish error:",
        error
      );

      setStatus(
        error instanceof Error
          ? error.message
          : "Unable to create your wish. Please try again."
      );
    }
  };

  // ==========================================
  // RESET CARD
  // ==========================================

  const resetCard = () => {
    if (saving) return;

    if (received || invalid) {
      window.location.assign("/new-year");

      return;
    }

    requestId.current++;

    savedWishRef.current = null;
    pendingSaveRef.current = null;
    navigatingRef.current = false;

    setCard(initialCard);
    setGreeting(initialGreeting);

    setReceived(false);
    setPreview(false);
    setOpening(false);
    setOpened(false);
    setInvalid(false);
    setLoading(false);
    setSaving(false);
    setCustomText("");
    setWarning("");
    setStatus("");
    setTranslationFailed(false);

    goToStep(1);
  };

  // ==========================================
  // INTERACTIVE GREETING CARD
  // ==========================================

  const renderCard = () => (
    <InteractiveCard
      sender={card.sender}
      receiver={card.receiver}
      language={
        translationFailed ? "en" : card.language
      }
      theme={card.theme}
      title={greeting.title}
      message={greeting.message}
      from={greeting.from}
    />
  );

  // ==========================================
  // LOADING SCREEN
  // ==========================================

  if (!ready || loading) {
    return (
      <div className={styles.page}>
        <div className={styles.loading}>
          <Character gender={card.gender} />

          <div className={styles.magic}>
            ✨
          </div>

          <h2>Creating something magical...</h2>

          {card.receiver && (
            <p>
              Preparing a beautiful{" "}
              {selectedLanguage?.name} surprise
              for {card.receiver}.
            </p>
          )}

          <div className={styles.dots}>
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <div className={styles.page}>

      {/* BACKGROUND STARS AND FIREWORKS */}

      <div
        className={styles.sky}
        aria-hidden="true"
      >
        {Array.from({ length: 90 }, (_, i) => (
          <span
            key={i}
            className={styles.star}
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 43) % 100}%`,
              animationDelay: `${(i % 8) * 0.4}s`,
            }}
          />
        ))}

        {[12, 85, 20, 78].map((position, i) => (
          <div
            key={position}
            className={styles.firework}
            style={{
              left: `${position}%`,
              top: `${10 + i * 18}%`,
              animationDelay: `${i * 1.2}s`,
            }}
          />
        ))}
      </div>

      {/* CONFETTI */}

      {opened && (
        <div
          className={styles.confetti}
          aria-hidden="true"
        >
          {Array.from({ length: 100 }, (_, i) => (
            <span
              key={i}
              style={{
                left: `${(i * 47) % 100}%`,

                background: [
                  "#ffce73",
                  "#f472b6",
                  "#a78bfa",
                  "#60a5fa",
                  "#34d399",
                ][i % 5],

                animationDelay:
                  `${(i % 15) * 0.1}s`,

                animationDuration:
                  `${3 + (i % 4)}s`,
              }}
            />
          ))}
        </div>
      )}

      <div
        className={`${styles.container} ${
          initialSharedCard
            ? "journey-content"
            : ""
        }`}
      >
        {/* INVALID GREETING */}

        {invalid ? (
          <section className={styles.panel}>
            <h2>
              This greeting link is incomplete.
            </h2>

            <p>
              Please ask the sender to share
              the full link.
            </p>

            <button
              type="button"
              className={styles.primary}
              onClick={resetCard}
            >
              Create Your Own Card
            </button>
          </section>
        ) : received || preview ? (
          <>
            {/* RECIPIENT EXPERIENCE */}

            {!opened ? (
              <SurpriseCharacter
                gender={card.gender}
                sender={card.sender}
                receiver={card.receiver}
                language={getTranslationLanguage(
                  translationFailed
                    ? "en"
                    : card.language
                )}
                openText={greeting.open}
                opening={opening}
                onOpen={() => setOpening(true)}
              />
            ) : (
              <section className={styles.revealed}>
                <div className={styles.finalCharacter}>
                  <Character
                    gender={card.gender}
                    mood={
                      [
                        "love",
                        "husband",
                        "wife",
                        "crush",
                      ].includes(card.relationship)
                        ? "love"
                        : "excited"
                    }
                    size={175}
                  />

                  <div className={styles.finalBubble}>
                    🎉 {greeting.title}! 🎉
                  </div>
                </div>

                {renderCard()}

                <div className={styles.actions}>
                  <button
                    type="button"
                    className={styles.secondary}
                    onClick={() => setOpened(false)}
                  >
                    ↻ Replay Surprise
                  </button>

                  {!preview && (
                    <button
                      type="button"
                      className={styles.primary}
                      onClick={resetCard}
                    >
                      💌 Create Your Own New Year Wish
                    </button>
                  )}
                </div>
              </section>
            )}

            {/* RETURN FROM PREVIEW */}

            {preview && (
              <button
                type="button"
                className={styles.back}
                onClick={() => {
                  setPreview(false);
                  setOpened(false);
                  setOpening(false);
                }}
              >
                ← Back to My Card
              </button>
            )}
          </>
        ) : (
          <>
            {/* ================================= */}
            {/* LANDING PAGE */}
            {/* ================================= */}

            {step === 0 && (
              <div className={styles.newYearLayout}>

                {/* LEFT SIDEBAR */}

                <aside
                  className={styles.leftSidebar}
                  aria-label="More activities"
                >
                  <div className={styles.sidebarWidget}>
                    <span
                      className={styles.sidebarBadge}
                    >
                      ✦ EXPLORE MORE
                    </span>

                    <h3>Keep the Fun Going</h3>

                    {activities.map((activity) => (
                      <Link
                        key={activity.href}
                        href={activity.href}
                        prefetch={activity.prefetch}
                        className={styles.activityCard}
                      >
                        <span>
                          {activity.emoji}
                        </span>

                        <h3>{activity.title}</h3>

                        <p>
                          {activity.description}
                        </p>

                        <span>Explore →</span>
                      </Link>
                    ))}
                  </div>
                </aside>

                {/* MAIN CONTENT */}

                <div
                  className={`journey-content ${styles.centerContent}`}
                >
                  <section className={styles.hero}>
                    <span className={styles.badge}>
                      ✦ A NEW CHAPTER BEGINS ✦
                    </span>

                    <h1>Happy New Year</h1>

                    <div className={styles.year}>
                      2027
                    </div>

                    <h2>
                      Make Someone Smile Today.
                    </h2>

                    <p>
                      Send a little love, a beautiful
                      wish and a magical surprise
                      they will remember.
                    </p>

                    <div className={styles.heroContent}>
                      <p>
                        Create a personalized New Year
                        greeting with animated characters,
                        beautiful card designs and
                        heartfelt messages in their
                        favorite language.
                      </p>

                      <p>
                        Surprise your friends, family
                        or someone special with a
                        magical gift they can unwrap
                        from anywhere in the world.
                      </p>
                    </div>

                    {/* CREATE CARD */}

                    <button
                      type="button"
                      className={styles.createButton}
                      onClick={() => goToStep(1)}
                    >
                      💌 Create Your New Year Card →
                    </button>

                    {/* MY WISHES DASHBOARD */}

                    <Link
                      href="/new-year/my-wishes"
                      prefetch={false}
                      className={styles.myWishesButton}
                    >
                      <span>💌</span>

                      <span>
                        My Wishes Dashboard
                      </span>

                      <span>→</span>
                    </Link>

                    <div className={styles.freeText}>
                      Free to create • No signup required
                    </div>

                    <Countdown />
                  </section>
                </div>

                {/* MEDIAVINE RIGHT SIDEBAR */}

                <aside
                  className={styles.rightSidebar}
                  aria-label="Sidebar"
                >
                  <div
                    id="journey-sidebar"
                    className={styles.journeySidebar}
                  >
                    <div
                      className={styles.sidebarWidget}
                    >
                      <span
                        className={styles.sidebarBadge}
                      >
                        ✦ NEW YEAR 2027
                      </span>

                      <h3>A Little Inspiration</h3>

                      <p>
                        The best gift you can give
                        someone this New Year is a
                        reminder that they matter
                        to you.
                      </p>
                    </div>
                  </div>
                </aside>
              </div>
            )}

            {/* ================================= */}
            {/* INTERACTIVE QUESTIONS */}
            {/* ================================= */}

            {step >= 1 && step <= 6 && (
              <section
                key={step}
                className={styles.panel}
              >
                <div className={styles.progressHeader}>
                  <span>YOUR NEW YEAR CARD</span>

                  <span>{step} / 7</span>
                </div>

                <div className={styles.progress}>
                  <div
                    style={{
                      width: `${(step / 7) * 100}%`,
                    }}
                  />
                </div>

                {step > 1 && (
                  <Character
                    gender={card.gender}
                    size={165}
                    mood={
                      step === 2
                        ? "wave"
                        : step === 3
                          ? "love"
                          : step === 4
                            ? "happy"
                            : step === 5
                              ? "excited"
                              : "love"
                    }
                  />
                )}

                {/* STEP 1 — GENDER */}

                {step === 1 && (
                  <>
                    <h2>
                      Hey! Let&apos;s meet you first 👋
                    </h2>

                    <p>
                      Choose your little New Year
                      messenger.
                    </p>

                    <div className={styles.genderGrid}>
                      <button
                        type="button"
                        className={styles.option}
                        onClick={() => {
                          updateCard({
                            gender: "male",
                          });

                          goToStep(2);
                        }}
                      >
                        <Character
                          gender="male"
                          mood="wave"
                          size={175}
                        />

                        <strong>Male</strong>

                        <small>Hey there! 👋</small>
                      </button>

                      <button
                        type="button"
                        className={styles.option}
                        onClick={() => {
                          updateCard({
                            gender: "female",
                          });

                          goToStep(2);
                        }}
                      >
                        <Character
                          gender="female"
                          mood="love"
                          size={175}
                        />

                        <strong>Female</strong>

                        <small>Hello, lovely! 💖</small>
                      </button>
                    </div>
                  </>
                )}

                {/* STEP 2 — SENDER NAME */}

                {step === 2 && (
                  <>
                    <h2>
                      Hey there! What&apos;s your name?
                    </h2>

                    <p>
                      Let&apos;s put your name on
                      something beautiful.
                    </p>

                    <form
                      onSubmit={(event) => {
                        event.preventDefault();

                        if (card.sender.trim()) {
                          updateCard({
                            sender: card.sender.trim(),
                          });

                          goToStep(3);
                        }
                      }}
                    >
                      <input
                        autoFocus
                        required
                        maxLength={35}
                        className={styles.input}
                        placeholder="Enter your name"
                        aria-label="Your name"
                        value={card.sender}
                        onChange={(event) =>
                          updateCard({
                            sender: event.target.value,
                          })
                        }
                      />

                      <button
                        type="submit"
                        className={styles.primary}
                        disabled={!card.sender.trim()}
                      >
                        Continue →
                      </button>
                    </form>
                  </>
                )}

                {/* STEP 3 — RECEIVER NAME */}

                {step === 3 && (
                  <>
                    <h2>
                      Lovely to meet you, {card.sender}!
                    </h2>

                    <p>
                      Who deserves a little New Year
                      magic?
                    </p>

                    <form
                      onSubmit={(event) => {
                        event.preventDefault();

                        if (card.receiver.trim()) {
                          updateCard({
                            receiver:
                              card.receiver.trim(),
                          });

                          goToStep(4);
                        }
                      }}
                    >
                      <input
                        autoFocus
                        required
                        maxLength={35}
                        className={styles.input}
                        placeholder="Enter their name"
                        aria-label="Recipient name"
                        value={card.receiver}
                        onChange={(event) =>
                          updateCard({
                            receiver:
                              event.target.value,
                          })
                        }
                      />

                      <button
                        type="submit"
                        className={styles.primary}
                        disabled={!card.receiver.trim()}
                      >
                        Continue →
                      </button>
                    </form>
                  </>
                )}

                {/* STEP 4 — COUNTRY */}

                {step === 4 && (
                  <>
                    <h2>
                      Where does {card.receiver} live?
                    </h2>

                    <p>
                      Let&apos;s find a language that
                      feels like home.
                    </p>

                    <div className={styles.globe}>
                      {selectedCountry?.flag || "🌎"}
                    </div>

                    <select
                      className={styles.input}
                      aria-label="Recipient country"
                      value={card.country}
                      onChange={(event) =>
                        handleCountryChange(
                          event.target.value
                        )
                      }
                    >
                      <option value="">
                        {countries.length
                          ? "Select their country"
                          : "Loading countries..."}
                      </option>

                      {countries.map((country) => (
                        <option
                          key={country.code}
                          value={country.code}
                        >
                          {country.flag} {country.name}
                        </option>
                      ))}
                    </select>

                    {card.country && (
                      <div className={styles.detected}>
                        <span>
                          ✨ Suggested language
                        </span>

                        <strong>
                          {selectedLanguage?.native}
                        </strong>
                      </div>
                    )}

                    <button
                      type="button"
                      className={styles.primary}
                      disabled={!card.country}
                      onClick={() => goToStep(5)}
                    >
                      Continue →
                    </button>
                  </>
                )}

                {/* STEP 5 — LANGUAGE */}

                {step === 5 && (
                  <>
                    <h2>
                      Let&apos;s speak{" "}
                      {card.receiver}&apos;s language!
                    </h2>

                    <p>
                      Recommended for{" "}
                      {selectedCountry?.flag}{" "}
                      {selectedCountry?.name}
                    </p>

                    <div className={styles.languageGrid}>
                      {recommendations.map((code) => {
                        const item = languages.find(
                          (language) =>
                            language.code === code
                        );

                        if (!item) return null;

                        return (
                          <button
                            type="button"
                            key={item.code}
                            aria-pressed={
                              card.language === item.code
                            }
                            className={`${styles.option} ${
                              card.language === item.code
                                ? styles.selected
                                : ""
                            }`}
                            onClick={() =>
                              updateCard({
                                language: item.code,
                              })
                            }
                          >
                            <strong>
                              {item.native}
                            </strong>

                            <small>
                              {item.name}
                            </small>
                          </button>
                        );
                      })}
                    </div>

                    <p>Or choose another language</p>

                    <select
                      className={styles.input}
                      aria-label="Greeting language"
                      value={card.language}
                      onChange={(event) =>
                        updateCard({
                          language:
                            event.target.value as Language,
                        })
                      }
                    >
                      {languages.map((language) => (
                        <option
                          key={language.code}
                          value={language.code}
                        >
                          {language.name} —{" "}
                          {language.native}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      className={styles.primary}
                      onClick={() => goToStep(6)}
                    >
                      Continue in{" "}
                      {selectedLanguage?.name} →
                    </button>
                  </>
                )}

                {/* STEP 6 — RELATIONSHIP */}

                {step === 6 && (
                  <>
                    <h2>
                      Who is {card.receiver} to you?
                    </h2>

                    <p>
                      Every relationship deserves
                      a special wish.
                    </p>

                    <div
                      className={styles.relationshipGrid}
                    >
                      {relationships.map((item) => (
                        <button
                          type="button"
                          key={item.id}
                          className={styles.option}
                          disabled={loading}
                          onClick={() =>
                            createGreeting(item.id)
                          }
                        >
                          <span>{item.emoji}</span>

                          <strong>{item.name}</strong>
                        </button>
                      ))}
                    </div>
                  </>
                )}

                <button
                  type="button"
                  className={styles.back}
                  onClick={() => goToStep(step - 1)}
                >
                  ← Go Back
                </button>
              </section>
            )}

            {/* ================================= */}
            {/* STEP 7 — FINAL GREETING */}
            {/* ================================= */}

            {step === 7 && (
              <section className={styles.result}>
                <div className={styles.resultHeader}>
                  <span className={styles.badge}>
                    ✦ YOUR MAGIC IS READY ✦
                  </span>

                  <h1>
                    A Little Surprise for{" "}
                    {card.receiver}
                  </h1>

                  <p>
                    Personalize your card and create
                    a special link to share.
                  </p>
                </div>

                {/* TRANSLATION WARNING */}

                {warning && (
                  <div
                    role="status"
                    className={styles.warning}
                  >
                    <p>{warning}</p>

                    {translationFailed && (
                      <button
                        type="button"
                        className={styles.secondary}
                        disabled={saving}
                        onClick={() =>
                          createGreeting(
                            card.relationship,
                            card.wishIndex
                          )
                        }
                      >
                        🌐 Retry Translation
                      </button>
                    )}
                  </div>
                )}

                <div className={styles.editor}>

                  {/* CUSTOMIZATION */}

                  <div
                    id="customize-card"
                    className={styles.customize}
                  >
                    <h2>
                      Choose your favorite design
                    </h2>

                    <div className={styles.compactThemes}>
                      {(Object.keys(themes) as Theme[]).map(
                        (key) => {
                          const theme = themes[key];

                          const selected =
                            card.theme === key;

                          return (
                            <button
                              key={key}
                              type="button"
                              disabled={saving}
                              aria-label={theme.name}
                              aria-pressed={selected}
                              title={theme.name}
                              className={`${styles.colorChoice} ${
                                selected
                                  ? styles.activeColor
                                  : ""
                              }`}
                              onClick={() =>
                                updateCard({
                                  theme: key,
                                })
                              }
                            >
                              <span
                                className={
                                  styles.colorCircle
                                }
                                style={{
                                  background:
                                    `linear-gradient(
                                      135deg,
                                      ${theme.secondary},
                                      ${theme.background}
                                    )`,

                                  borderColor:
                                    theme.accent,
                                }}
                              >
                                {selected && (
                                  <span
                                    style={{
                                      color:
                                        theme.accent,
                                    }}
                                  >
                                    ✓
                                  </span>
                                )}
                              </span>

                              <small>
                                {key === "gold"
                                  ? "Gold"
                                  : key === "rose"
                                    ? "Rose"
                                    : key === "ivory"
                                      ? "Ivory"
                                      : key === "emerald"
                                        ? "Emerald"
                                        : key === "purple"
                                          ? "Purple"
                                          : "Blue"}
                              </small>
                            </button>
                          );
                        }
                      )}
                    </div>

                    <div className={styles.selectedDesign}>
                      ✦ {themes[card.theme].name}
                    </div>

                    {/* EDIT WISH */}

                    <label htmlFor="wish">
                      Your personalized wish
                    </label>

                    <textarea
                      id="wish"
                      dir="auto"
                      rows={4}
                      disabled={saving}
                      className={styles.input}
                      maxLength={500}
                      value={greeting.message}
                      onChange={(event) => {
                        const value =
                          event.target.value;

                        setGreeting((previous) => ({
                          ...previous,
                          message: value,
                        }));

                        setStatus("");
                      }}
                    />

                    <small className={styles.privacy}>
                      {greeting.message.length}/500
                      {" "}characters
                    </small>

                    <button
                      type="button"
                      className={styles.secondary}
                      disabled={saving}
                      onClick={anotherWish}
                    >
                      ✨ Generate Another Wish
                    </button>

                    {/* CUSTOM TRANSLATION */}

                    {card.language !== "en" && (
                      <>
                        <label
                          className={styles.customLabel}
                          htmlFor="custom-message"
                        >
                          Write your own English message
                        </label>

                        <textarea
                          id="custom-message"
                          rows={3}
                          maxLength={300}
                          disabled={saving}
                          className={styles.input}
                          placeholder="Write something special..."
                          value={customText}
                          onChange={(event) =>
                            setCustomText(
                              event.target.value
                            )
                          }
                        />

                        <button
                          type="button"
                          className={styles.secondary}
                          disabled={
                            !customText.trim() ||
                            saving
                          }
                          onClick={translateCustom}
                        >
                          🌐 Translate to{" "}
                          {selectedLanguage?.name}
                        </button>

                        <small className={styles.privacy}>
                          Custom translations are sent
                          to an external translation
                          service.
                        </small>
                      </>
                    )}

                    {/* MOBILE PREVIEW BUTTON */}

                    <button
                      type="button"
                      className={styles.mobileJump}
                      disabled={saving}
                      onClick={() => {
                        document
                          .getElementById("card-preview")
                          ?.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                      }}
                    >
                      ✨ See My Updated Card
                    </button>

                    <button
                      type="button"
                      className={styles.back}
                      disabled={saving}
                      onClick={() => goToStep(6)}
                    >
                      ← Change Relationship
                    </button>

                    <button
                      type="button"
                      className={styles.back}
                      disabled={saving}
                      onClick={() => goToStep(5)}
                    >
                      🌐 Change Language
                    </button>
                  </div>

                  {/* LIVE CARD PREVIEW */}

                  <div
                    id="card-preview"
                    className={styles.preview}
                  >
                    {renderCard()}

                    <button
                      type="button"
                      className={styles.mobileJump}
                      disabled={saving}
                      onClick={() => {
                        document
                          .getElementById("customize-card")
                          ?.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                      }}
                    >
                      🎨 Customize My Card
                    </button>

                    {/* FINAL ACTIONS */}

                    <div className={styles.actions}>
                      <button
                        type="button"
                        className={styles.secondary}
                        disabled={
                          !greeting.message.trim() ||
                          saving
                        }
                        onClick={() => {
                          setPreview(true);
                          setOpened(false);
                          setOpening(false);

                          window.scrollTo({
                            top: 0,
                            behavior: "smooth",
                          });
                        }}
                      >
                        🎁 Preview the Surprise
                      </button>

                      {/* SAVE AND OPEN DASHBOARD */}

                      <button
                        type="button"
                        className={
                          styles.createWishDashboardButton
                        }
                        disabled={
                          !greeting.message.trim() ||
                          saving ||
                          loading
                        }
                        onClick={
                          createWishAndOpenDashboard
                        }
                      >
                        {saving ? (
                          <>
                            <span
                              className={
                                styles.wishSpinner
                              }
                            />

                            <span>
                              Creating Your Wish...
                            </span>
                          </>
                        ) : (
                          <>
                            <span>💌</span>

                            <span>
                              Create Wish & Get Link
                            </span>

                            <span>→</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* STATUS */}

                    {status && (
                      <div
                        role="status"
                        aria-live="polite"
                        className={styles.saveStatus}
                      >
                        {status}
                      </div>
                    )}

                    {/* DASHBOARD INFORMATION */}

                    <div className={styles.dashboardInfo}>
                      <div
                        className={
                          styles.dashboardInfoIcon
                        }
                      >
                        ✨
                      </div>

                      <div>
                        <strong>
                          Your personal wish collection
                        </strong>

                        <p>
                          Create your link, share your
                          surprise and manage all your
                          wishes from one dashboard.
                        </p>
                      </div>
                    </div>

                    {/* VIEW EXISTING WISHES */}

                    {!saving && (
                      <Link
                        href="/new-year/my-wishes"
                        prefetch={false}
                        className={styles.dashboardAccess}
                      >
                        <span>💌</span>

                        <span>
                          View My Saved Wishes
                        </span>

                        <span>→</span>
                      </Link>
                    )}

                    {/* PRIVACY */}

                    <small className={styles.privacy}>
                      🔒 No signup required. Your
                      collection is linked to this
                      browser. Anyone with the greeting
                      link can open that individual wish.
                    </small>

                    {/* START OVER */}

                    <button
                      type="button"
                      className={styles.back}
                      disabled={saving}
                      onClick={resetCard}
                    >
                      ↻ Start Over
                    </button>
                  </div>
                </div>
              </section>
            )}
          </>
        )}

        {/* MOBILE CONTENT BELOW CREATE WISH BUTTON */}

        {initialSharedCard && opened && (
          <>
            <h2 className={styles.mobileWishHeading}>
              ✨ Make Their New Year Special
            </h2>

            <p className={styles.mobileWishText}>
              A little message can make someone&apos;s
              entire day. Surprise your friends, family
              or someone special with a personalized
              New Year greeting.
            </p>

            <p className={styles.mobileWishText}>
              Choose a beautiful card, write your own
              heartfelt message and share a magical
              surprise in their favourite language.
            </p>

            <p className={styles.mobileWishClosing}>
              💛 Free to create. No signup required.
            </p>
          </>
        )}

        {/* ================================= */}
        {/* EXISTING GETKNOWIFY ACTIVITIES */}
        {/* ================================= */}

        {((!received && (step === 0 || step === 7)) ||
          opened) &&
          !preview &&
          !invalid && (
            <section className={styles.more}>
              <span className={styles.badge}>
                ✦ KEEP THE FUN GOING ✦
              </span>

              <h2>
                Make New Memories Together
              </h2>

              <div className={styles.activityGrid}>
                {activities.map((activity) => (
                  <Link
                    href={activity.href}
                    key={activity.href}
                    prefetch={activity.prefetch}
                    className={styles.activity}
                  >
                    <span>{activity.emoji}</span>

                    <h3>{activity.title}</h3>

                    <p>{activity.description}</p>

                    <strong>Explore Now →</strong>
                  </Link>
                ))}
              </div>
            </section>
          )}
      </div>
    </div>
  );
}