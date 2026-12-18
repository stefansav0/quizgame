
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Create Quiz", path: "/create" },
  { name: "Never Have I Ever", path: "/nhie" },
  { name: "Quiz & Game Ideas", path: "/ideas" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState(false);

  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();

  const isChristmasPage =
    pathname === "/christmas" ||
    pathname.startsWith("/christmas/");

  // SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  // CLOSE MENU WHEN ROUTE CHANGES
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // PREVENT BACKGROUND SCROLLING
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  // CLOSE MENU WITH ESCAPE KEY
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  // CLOSE MOBILE MENU ON DESKTOP
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () =>
      window.removeEventListener("resize", handleResize);
  }, []);

  // ACTIVE NAVIGATION
  const isLinkActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }

    return (
      pathname === path ||
      pathname.startsWith(`${path}/`)
    );
  };

  return (
    <>
      {/* =========================================
          FIXED HEADER
      ========================================== */}

      <header
        className={`fixed left-0 top-0 z-[100] w-full border-b transition-all duration-300 ${
          scrolled
            ? "border-slate-200 bg-white/95 shadow-sm backdrop-blur-xl"
            : "border-slate-100 bg-white/90 backdrop-blur-lg"
        }`}
      >
        {/* MAIN NAVBAR */}

        <div className="relative z-[110] mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

          {/* LOGO */}

          <Link
            href="/"
            prefetch={false}
            aria-label="GetKnowify Home"
            className="shrink-0"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Image
              src="/favicon.ico"
              alt="GetKnowify"
              width={140}
              height={50}
              priority
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* =====================================
              DESKTOP NAVIGATION
          ====================================== */}

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 xl:flex 2xl:gap-7"
          >
            {navLinks.map((link) => {
              const isActive = isLinkActive(link.path);

              return (
                <Link
                  key={link.name}
                  href={link.path}
                  prefetch={false}
                  aria-current={
                    isActive ? "page" : undefined
                  }
                  className={`relative whitespace-nowrap text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "text-emerald-600"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {link.name}

                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-emerald-500"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* =====================================
              DESKTOP ACTION BUTTONS
          ====================================== */}

          <div className="hidden shrink-0 items-center gap-3 xl:flex">

            {/* CHRISTMAS SPECIAL */}

            <Link
              href="/christmas"
              prefetch={false}
              aria-current={
                isChristmasPage ? "page" : undefined
              }
              className={`group relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-full border px-4 py-3 text-sm font-bold transition-all duration-300 active:scale-95 ${
                isChristmasPage
                  ? "border-amber-300 bg-red-900 text-amber-100 ring-2 ring-amber-300/40"
                  : "border-red-700 bg-gradient-to-r from-red-800 to-red-600 text-white shadow-sm hover:from-red-900 hover:to-red-700 hover:shadow-md"
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute -right-3 -top-5 h-14 w-14 rounded-full bg-white/10"
              />

              <span
                aria-hidden="true"
                className="relative text-lg transition-transform duration-300 group-hover:rotate-12"
              >
                🎄
              </span>

              <span className="relative">
                Christmas Special
              </span>

              <span
                aria-hidden="true"
                className="relative text-amber-300"
              >
                ✨
              </span>
            </Link>

            {/* START QUIZ */}

            <Link
              href="/create"
              prefetch={false}
              className="whitespace-nowrap rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-emerald-600 hover:shadow-md active:scale-95"
            >
              Start Quiz
            </Link>
          </div>

          {/* =====================================
              MOBILE HEADER ACTIONS
          ====================================== */}

          <div className="flex shrink-0 items-center gap-2 sm:gap-3 xl:hidden">

            {/* MOBILE CHRISTMAS BUTTON */}

            <Link
              href="/christmas"
              prefetch={false}
              aria-label="Christmas Special"
              aria-current={
                isChristmasPage ? "page" : undefined
              }
              onClick={() => setIsMobileMenuOpen(false)}
              className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-full border px-3 text-xs font-bold transition-all active:scale-95 sm:px-4 sm:text-sm ${
                isChristmasPage
                  ? "border-amber-300 bg-red-900 text-amber-100"
                  : "border-red-700 bg-red-700 text-white hover:bg-red-800"
              }`}
            >
              <span aria-hidden="true" className="text-base">
                🎄
              </span>

              <span>Christmas</span>

              <span
                aria-hidden="true"
                className="hidden text-amber-300 sm:inline"
              >
                ✨
              </span>
            </Link>

            {/* MOBILE MENU BUTTON */}

            <button
              type="button"
              aria-label={
                isMobileMenuOpen
                  ? "Close Menu"
                  : "Open Menu"
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() =>
                setIsMobileMenuOpen((prev) => !prev)
              }
              className="relative z-[120] flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-all hover:bg-slate-50 active:scale-95"
            >
              {isMobileMenuOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 7h16M4 12h16M4 17h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* =========================================
          HEADER SPACER
      ========================================== */}

      <div
        className="h-20 w-full shrink-0"
        aria-hidden="true"
      />

      {/* =========================================
          MOBILE SIDE DRAWER
      ========================================== */}

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* BACKDROP */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-[9998] bg-slate-950/45 backdrop-blur-[2px] xl:hidden"
              aria-hidden="true"
            />

            {/* RIGHT SIDE DRAWER */}

            <motion.aside
              id="mobile-navigation"
              aria-label="Mobile menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "tween",
                duration: 0.28,
                ease: "easeOut",
              }}
              className="fixed bottom-0 right-0 top-0 z-[9999] flex w-[min(86vw,360px)] flex-col bg-white shadow-2xl xl:hidden"
            >
              {/* DRAWER HEADER */}

              <div className="flex h-20 shrink-0 items-center justify-between border-b border-slate-200 px-5">

                <Link
                  href="/"
                  prefetch={false}
                  onClick={() =>
                    setIsMobileMenuOpen(false)
                  }
                  className="shrink-0"
                >
                  <Image
                    src="/favicon.ico"
                    alt="GetKnowify"
                    width={110}
                    height={40}
                    className="h-9 w-auto object-contain"
                  />
                </Link>

                <button
                  type="button"
                  aria-label="Close Menu"
                  onClick={() =>
                    setIsMobileMenuOpen(false)
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-all hover:bg-slate-50 active:scale-95"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* =================================
                  DRAWER CONTENT
              ================================== */}

              <div className="flex flex-1 flex-col overflow-y-auto overscroll-contain px-4 py-6">

                {/* CHRISTMAS PROMOTIONAL CARD */}

                <Link
                  href="/christmas"
                  prefetch={false}
                  onClick={() =>
                    setIsMobileMenuOpen(false)
                  }
                  className="group relative mb-6 block shrink-0 overflow-hidden rounded-2xl border border-emerald-800 bg-gradient-to-br from-emerald-950 via-emerald-800 to-green-700 p-5 text-white shadow-md transition-all hover:shadow-lg"
                >
                  {/* DECORATIONS */}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-amber-300/10"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-3 text-5xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
                  >
                    🎄
                  </span>

                  <div className="relative">
                    <span className="inline-flex items-center rounded-full border border-amber-200/30 bg-amber-200/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-200">
                      ✨ Holiday Special
                    </span>

                    <h2 className="mt-4 text-xl font-black text-white">
                      Christmas Special
                    </h2>

                    <p className="mt-2 max-w-[220px] text-xs leading-6 text-emerald-100">
                      Festive quizzes, Christmas games and
                      magical moments with friends.
                    </p>

                    <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-300 px-4 py-2.5 text-xs font-extrabold text-emerald-950 transition-colors group-hover:bg-amber-200">
                      Explore Christmas
                      <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>

                {/* SECTION TITLE */}

                <div className="mb-4 px-2">
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400">
                    Navigation
                  </p>
                </div>

                {/* NAVIGATION LINKS */}

                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-1.5"
                >
                  {navLinks.map((link) => {
                    const isActive = isLinkActive(
                      link.path
                    );

                    return (
                      <Link
                        key={link.name}
                        href={link.path}
                        prefetch={false}
                        aria-current={
                          isActive ? "page" : undefined
                        }
                        onClick={() =>
                          setIsMobileMenuOpen(false)
                        }
                        className={`group flex min-h-[52px] items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold transition-all ${
                          isActive
                            ? "bg-emerald-50 text-emerald-600"
                            : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                      >
                        <span>{link.name}</span>

                        <span
                          aria-hidden="true"
                          className={`text-lg transition-transform duration-200 group-hover:translate-x-1 ${
                            isActive
                              ? "text-emerald-500"
                              : "text-slate-300"
                          }`}
                        >
                          →
                        </span>
                      </Link>
                    );
                  })}

                  {/* CHRISTMAS NAVIGATION LINK */}

                  <Link
                    href="/christmas"
                    prefetch={false}
                    aria-current={
                      isChristmasPage ? "page" : undefined
                    }
                    onClick={() =>
                      setIsMobileMenuOpen(false)
                    }
                    className={`group flex min-h-[52px] items-center justify-between rounded-xl px-4 py-3 text-[15px] font-bold transition-all ${
                      isChristmasPage
                        ? "bg-red-100 text-red-800 ring-1 ring-red-200"
                        : "bg-red-50 text-red-700 hover:bg-red-100"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span aria-hidden="true">🎄</span>
                      Christmas Special
                    </span>

                    <span
                      aria-hidden="true"
                      className="text-red-500 transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </nav>

                {/* CREATE QUIZ CTA */}

                <div className="mt-6 border-t border-slate-100 pt-6">
                  <Link
                    href="/create"
                    prefetch={false}
                    onClick={() =>
                      setIsMobileMenuOpen(false)
                    }
                    className="flex w-full items-center justify-center rounded-xl bg-emerald-500 px-5 py-3.5 text-base font-bold text-white shadow-sm transition-all hover:bg-emerald-600 active:scale-[0.98]"
                  >
                    Create Your Quiz →
                  </Link>
                </div>

                {/* DESCRIPTION */}

                <div className="mt-5 rounded-xl bg-slate-50 p-4">
                  <p className="text-xs leading-6 text-slate-500">
                    Create quizzes, play fun games, and
                    connect with the people you know.
                  </p>
                </div>

                {/* CHRISTMAS GREETING */}

                <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 p-4 text-center">
                  <p className="text-sm font-bold text-emerald-900">
                    🎄 Merry Christmas!
                  </p>

                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Wishing you love, happiness and
                    magical memories.
                  </p>

                  <p className="mt-2 text-[11px] font-semibold text-red-700">
                    With love, GetKnowify ❤️
                  </p>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
