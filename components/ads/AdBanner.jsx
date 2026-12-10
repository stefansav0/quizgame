"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

function AdCreative({ ad, placement }) {
  const bannerRef = useRef(null);
  const impressionTracked = useRef(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const isSidebar = placement.includes("SIDEBAR");

  // TRACK VIEWABLE IMPRESSION
  useEffect(() => {
    if (!imageLoaded || !bannerRef.current) return;
    if (impressionTracked.current) return;

    let timer = null;
    let visible = false;

    const clearTimer = () => {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
    };

    const checkVisibility = () => {
      clearTimer();

      if (
        !visible ||
        document.hidden ||
        impressionTracked.current
      ) {
        return;
      }

      timer = setTimeout(() => {
        if (document.hidden || !visible) return;
        if (impressionTracked.current) return;

        impressionTracked.current = true;

        fetch(`/api/ads/${ad._id}/impression`, {
  method: "POST",
  headers: {
    "x-ad-token": ad.trackingToken,
  },
  keepalive: true,
}).catch(console.error);
      }, 1000);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible =
          entry.isIntersecting &&
          entry.intersectionRatio >= 0.5;

        checkVisibility();
      },
      { threshold: 0.5 }
    );

    observer.observe(bannerRef.current);

    document.addEventListener(
      "visibilitychange",
      checkVisibility
    );

    return () => {
      clearTimer();
      observer.disconnect();

      document.removeEventListener(
        "visibilitychange",
        checkVisibility
      );
    };
  }, [ad._id, imageLoaded]);

  // TRACK CLICK
  const handleAdClick = () => {
    fetch(`/api/ads/${ad._id}/click`, {
  method: "POST",
  headers: {
    "x-ad-token": ad.trackingToken,
  },
  keepalive: true,
}).catch(console.error);
  };

  if (imageFailed) return null;

  return (
    <aside
      aria-label="Advertisement"
      className={`w-full ${
        isSidebar ? "max-w-[300px]" : "max-w-5xl"
      } mx-auto my-6`}
    >
      {/* Advertisement label */}
      <div className="mb-2 text-center">
        <span className="text-[10px] font-medium uppercase tracking-widest text-gray-400">
          Advertisement
        </span>
      </div>

      <a
        ref={bannerRef}
        href={ad.targetUrl}
        target="_blank"
        rel="sponsored noopener noreferrer"
        onClick={handleAdClick}
        className="group block overflow-hidden rounded-xl border border-gray-200 bg-white"
      >
        <div
          className={`relative w-full overflow-hidden bg-gray-50 ${
            isSidebar
              ? "aspect-[1/1]"
              : "aspect-[4/1]"
          }`}
        >
          <Image
            src={ad.image}
            alt={ad.title || "Advertisement"}
            fill
            sizes={
              isSidebar
                ? "(max-width: 640px) 100vw, 300px"
                : "(max-width: 1024px) 100vw, 1024px"
            }
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageFailed(true)}
            className="object-contain"
          />
        </div>
      </a>
    </aside>
  );
}

export default function AdBanner({ placement }) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!placement) return;

    const controller = new AbortController();

    async function loadAd() {
      try {
        const response = await fetch(
          `/api/ads/active?placement=${encodeURIComponent(
            placement
          )}`,
          {
            cache: "no-store",
            signal: controller.signal,
          }
        );

        if (!response.ok) return;

        const data = await response.json();

        if (!controller.signal.aborted) {
          setResult({
            placement,
            ad: data.success ? data.ad : null,
          });
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Ad loading failed:", error);
        }
      }
    }

    loadAd();

    return () => controller.abort();
  }, [placement]);

  if (
    !result?.ad ||
    result.placement !== placement
  ) {
    return null;
  }

  return (
    <AdCreative
      key={`${placement}-${result.ad._id}`}
      ad={result.ad}
      placement={placement}
    />
  );
}