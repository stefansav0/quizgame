
"use client";

import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "getknowify-christmas-music";

export default function SantaSound() {
  const audioRef = useRef<HTMLAudioElement>(null);

  const enabledRef = useRef(true);

  const [enabled, setEnabled] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  // Automatic music playback
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    let active = true;

    audio.volume = 0.25;
    audio.loop = true;

    // Restore saved music preference
    try {
      const savedPreference =
        localStorage.getItem(STORAGE_KEY);

      enabledRef.current = savedPreference !== "off";
    } catch {
      enabledRef.current = true;
    }

    setEnabled(enabledRef.current);

    const startMusic = async () => {
      if (!active || !enabledRef.current) return;

      try {
        await audio.play();

        if (!active || !enabledRef.current) {
          audio.pause();
          return;
        }

        setIsPlaying(true);
      } catch {
        // Browser may block automatic playback.
        // Retry after the visitor interacts.
        if (active) {
          setIsPlaying(false);
        }
      }
    };

    // Attempt autoplay immediately
    if (enabledRef.current) {
      void startMusic();
    }

    // Fallback for browsers blocking autoplay
    const handleInteraction = () => {
      if (enabledRef.current && audio.paused) {
        void startMusic();
      }
    };

    document.addEventListener(
      "click",
      handleInteraction
    );

    document.addEventListener(
      "keydown",
      handleInteraction
    );

    // Cleanup when leaving Christmas page
    return () => {
      active = false;

      audio.pause();

      document.removeEventListener(
        "click",
        handleInteraction
      );

      document.removeEventListener(
        "keydown",
        handleInteraction
      );
    };
  }, []);

  // Turn music ON or OFF
  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (!audio.paused) {
      enabledRef.current = false;

      setEnabled(false);

      audio.pause();

      setIsPlaying(false);

      try {
        localStorage.setItem(STORAGE_KEY, "off");
      } catch {}

      return;
    }

    enabledRef.current = true;

    setEnabled(true);

    try {
      localStorage.setItem(STORAGE_KEY, "on");
    } catch {}

    try {
      audio.volume = 0.25;

      await audio.play();

      setIsPlaying(true);
    } catch (error) {
      console.error("Christmas music error:", error);

      setIsPlaying(false);
    }
  };

  return (
    <>
      {/* Christmas Background Music */}
      <audio
        ref={audioRef}
        src="/sounds/santa.mp3"
        preload="auto"
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setIsPlaying(false)}
      />

      {/* Floating Music Control */}
      <div className="fixed right-4 top-24 z-40 sm:right-6">

        <button
          type="button"
          onClick={toggleMusic}
          aria-label={
            isPlaying
              ? "Turn off Christmas music"
              : "Turn on Christmas music"
          }
          aria-pressed={isPlaying}
          title={
            isPlaying
              ? "Turn off Christmas music"
              : "Play Christmas music"
          }
          className={`flex items-center gap-3 rounded-full border-2 border-yellow-300 px-5 py-3 text-white shadow-2xl transition-all duration-300 hover:scale-105 ${
            isPlaying
              ? "bg-gradient-to-r from-green-800 to-green-600"
              : "bg-gradient-to-r from-red-800 to-red-600"
          }`}
        >

          {/* Music Icon */}
          <span
            className={`text-2xl ${
              isPlaying ? "animate-bounce" : ""
            }`}
          >
            {isPlaying ? "🎵" : "🔇"}
          </span>

          {/* Button Text */}
          <span className="text-sm font-extrabold">
            {isPlaying
              ? "Music ON"
              : enabled
              ? "Play Music"
              : "Music OFF"}
          </span>

          {/* Animated Music Equalizer */}
          {isPlaying && (
            <span
              aria-hidden="true"
              className="flex h-5 items-center gap-1"
            >
              <span className="h-2 w-1 animate-pulse rounded-full bg-yellow-300" />

              <span className="h-5 w-1 animate-pulse rounded-full bg-yellow-300 [animation-delay:150ms]" />

              <span className="h-3 w-1 animate-pulse rounded-full bg-yellow-300 [animation-delay:300ms]" />

              <span className="h-4 w-1 animate-pulse rounded-full bg-yellow-300 [animation-delay:450ms]" />
            </span>
          )}

        </button>

      </div>
    </>
  );
}
