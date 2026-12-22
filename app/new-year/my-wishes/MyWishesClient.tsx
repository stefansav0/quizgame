"use client";

import Link from "next/link";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { deleteWish } from "./actions";

import styles from "./MyWishes.module.css";

type ShareWish = {
  wishId: string;
  sender: string;
  receiver: string;
};

type Wish = ShareWish & {
  language: string;
  relationship: string;
  theme: string;
  views: number;
  createdAt: string;
};

type Props = {
  wishes: Wish[];
  total: number;
  totalViews: number;
  page: number;
  totalPages: number;
  createdWish: ShareWish | null;
  creationRequested: boolean;
};

const SITE_URL = "https://www.getknowify.com";

function getWishUrl(wishId: string) {
  return `${SITE_URL}/new-year/w/${wishId}`;
}

function getEmoji(relationship: string) {
  const value = relationship?.toLowerCase() || "";

  if (
    value.includes("love") ||
    value.includes("partner")
  ) {
    return "💖";
  }

  if (value.includes("friend")) {
    return "🥳";
  }

  if (value.includes("mother")) {
    return "🌷";
  }

  if (value.includes("father")) {
    return "💙";
  }

  if (value.includes("family")) {
    return "🏡";
  }

  return "💌";
}

function formatDate(date: string) {
  if (!date) return "";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(date));
}

function getLanguage(code: string) {
  try {
    return (
      new Intl.DisplayNames(["en"], {
        type: "language",
      }).of(code) || code
    );
  } catch {
    return code;
  }
}

export default function MyWishesClient({
  wishes,
  total,
  totalViews,
  page,
  totalPages,
  createdWish,
  creationRequested,
}: Props) {
  const router = useRouter();

  const [copied, setCopied] = useState<
    string | null
  >(null);

  const [deleting, setDeleting] = useState<
    string | null
  >(null);

  const [message, setMessage] = useState("");

  // ==========================================
  // COPY LINK
  // ==========================================

  async function copyWish(wishId: string) {
    const url = getWishUrl(wishId);

    try {
      await navigator.clipboard.writeText(url);

      setCopied(wishId);

      setMessage("✅ Wish link copied successfully!");

      setTimeout(() => {
        setCopied(null);
      }, 2200);
    } catch {
      window.prompt("Copy your wish link:", url);
    }
  }

  // ==========================================
  // WHATSAPP SHARE
  // ==========================================

  function shareWhatsApp(wish: ShareWish) {
    const url = getWishUrl(wish.wishId);

    const text = `🎁 Hey ${wish.receiver}!

${wish.sender} has created a special New Year surprise just for you! ❤️

✨ Something magical is waiting for you.

🎆 Tap to open your surprise:
${url}`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  // ==========================================
  // NATIVE SHARE
  // ==========================================

  async function shareWish(wish: ShareWish) {
    const url = getWishUrl(wish.wishId);

    try {
      if (navigator.share) {
        await navigator.share({
          title: "A Special New Year Surprise 🎁",

          text:
            `Hey ${wish.receiver}! ` +
            `${wish.sender} has a special surprise for you!`,

          url,
        });
      } else {
        await copyWish(wish.wishId);
      }
    } catch (error) {
      if (
        error instanceof Error &&
        error.name !== "AbortError"
      ) {
        await copyWish(wish.wishId);
      }
    }
  }

  // ==========================================
  // DELETE WISH
  // ==========================================

  async function handleDelete(wish: Wish) {
    const confirmed = window.confirm(
      `Delete your wish for ${wish.receiver}?\n\n` +
        "The shared link will stop working. " +
        "This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeleting(wish.wishId);

      const result = await deleteWish(wish.wishId);

      setMessage(result.message);

      if (result.success) {
        const nextPage =
          wishes.length === 1 && page > 1
            ? page - 1
            : page;

        router.replace(
          `/new-year/my-wishes?page=${nextPage}`
        );

        router.refresh();
      }
    } catch {
      setMessage("Unable to delete your wish.");
    } finally {
      setDeleting(null);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>

        {/* NEWLY CREATED WISH */}

        {createdWish && (
          <section className={styles.successCard}>
            <div className={styles.gift}>
              🎁
            </div>

            <span className={styles.successBadge}>
              ✨ WISH CREATED SUCCESSFULLY
            </span>

            <h1>Your Surprise Is Ready!</h1>

            <p>
              Your beautiful New Year wish for{" "}
              <strong>
                {createdWish.receiver}
              </strong>{" "}
              is ready to make them smile.
            </p>

            <div className={styles.linkBox}>
              <input
                value={getWishUrl(createdWish.wishId)}
                readOnly
                aria-label="Your wish sharing link"
                onClick={(event) =>
                  event.currentTarget.select()
                }
              />

              <button
                type="button"
                onClick={() =>
                  copyWish(createdWish.wishId)
                }
              >
                {copied === createdWish.wishId
                  ? "✅ Copied"
                  : "📋 Copy"}
              </button>
            </div>

            <button
              type="button"
              className={styles.whatsapp}
              onClick={() =>
                shareWhatsApp(createdWish)
              }
            >
              💬 Share on WhatsApp
            </button>

            <div className={styles.successActions}>
              <button
                type="button"
                onClick={() =>
                  shareWish(createdWish)
                }
              >
                📤 Share
              </button>

              <Link
                href={`/new-year/w/${createdWish.wishId}`}
                prefetch={false}
              >
                👀 Preview
              </Link>
            </div>

            <small>
              🔒 Only your greeting link is shared.
            </small>
          </section>
        )}

        {creationRequested && !createdWish && (
          <div className={styles.message}>
            This wish could not be found in your
            browser&apos;s collection. Check that cookies
            are enabled.
          </div>
        )}

        {/* DASHBOARD HEADER */}

        <div className={styles.header}>
          <span className={styles.badge}>
            ✨ YOUR PERSONAL COLLECTION
          </span>

          <h1>My Wishes</h1>

          <p>
            All your little surprises in one place.
          </p>
        </div>

        {/* STATISTICS */}

        <div className={styles.statsGrid}>
          <div className={styles.statBox}>
            <span>💌</span>

            <strong>{total}</strong>

            <small>Saved Wishes</small>
          </div>

          <div className={styles.statBox}>
            <span>👀</span>

            <strong>{totalViews}</strong>

            <small>Recorded Views</small>
          </div>
        </div>

        {/* CREATE NEW */}

        <Link
          href="/new-year"
          prefetch={false}
          className={styles.createButton}
        >
          ＋ Create Another New Year Wish
        </Link>

        <p className={styles.deviceNote}>
          🔒 Your wishes are linked to this browser.
          Clearing cookies will remove your access.
        </p>

        {message && (
          <div
            className={styles.message}
            role="status"
          >
            {message}
          </div>
        )}

        {/* EMPTY STATE */}

        {wishes.length === 0 ? (
          <div className={styles.empty}>
            <span>🎁</span>

            <h2>No Wishes Yet</h2>

            <p>
              Let&apos;s create something beautiful
              for someone special.
            </p>

            <Link
              href="/new-year"
              prefetch={false}
              className={styles.createButton}
            >
              💌 Create Your First Wish
            </Link>
          </div>
        ) : (
          <div className={styles.grid}>
            {wishes.map((wish) => (
              <article
                key={wish.wishId}
                className={styles.card}
              >
                <div className={styles.cardTop}>
                  <span className={styles.avatar}>
                    {getEmoji(wish.relationship)}
                  </span>

                  <div className={styles.details}>
                    <h2>For {wish.receiver}</h2>

                    <p>From {wish.sender}</p>
                  </div>
                </div>

                <div className={styles.meta}>
                  <span>
                    🌍 {getLanguage(wish.language)}
                  </span>

                  <span>
                    📅 {formatDate(wish.createdAt)}
                  </span>

                  <span>
                    👀 {wish.views} views
                  </span>
                </div>

                <button
                  type="button"
                  className={styles.whatsapp}
                  onClick={() => shareWhatsApp(wish)}
                >
                  💬 Share on WhatsApp
                </button>

                <div className={styles.actions}>
                  <Link
                    href={`/new-year/w/${wish.wishId}`}
                    prefetch={false}
                    className={styles.view}
                  >
                    👀 View
                  </Link>

                  <button
                    type="button"
                    className={styles.copy}
                    onClick={() =>
                      copyWish(wish.wishId)
                    }
                  >
                    {copied === wish.wishId
                      ? "✅ Copied"
                      : "🔗 Copy"}
                  </button>

                  <button
                    type="button"
                    className={styles.delete}
                    disabled={deleting !== null}
                    onClick={() => handleDelete(wish)}
                  >
                    {deleting === wish.wishId
                      ? "Wait..."
                      : "🗑️ Delete"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* PAGINATION */}

        {totalPages > 1 && (
          <nav className={styles.pagination}>
            {page > 1 && (
              <Link
                href={`/new-year/my-wishes?page=${page - 1}`}
                prefetch={false}
              >
                ← Previous
              </Link>
            )}

            <span>
              {page} / {totalPages}
            </span>

            {page < totalPages && (
              <Link
                href={`/new-year/my-wishes?page=${page + 1}`}
                prefetch={false}
              >
                Next →
              </Link>
            )}
          </nav>
        )}

        <div className={styles.footer}>
          <Link
            href="/new-year"
            prefetch={false}
          >
            ← Back to New Year
          </Link>
        </div>

      </div>
    </div>
  );
}