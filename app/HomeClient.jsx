import Link from "next/link";
import LatestBlogs from "@/components/LatestBlogs";
import AdBanner from "@/components/ads/AdBanner";
import ChristmasHomeBanner from "@/components/christmas/ChristmasHomeBanner";


const games = [
  {
    emoji: "🧠",
    label: "Know your people",
    title: "Friendship Quiz",
    description: "Make a 10-question quiz about yourself and find out how well your friends really know you.",
    href: "/create",
    action: "Create a quiz",
    color: "bg-indigo-100 text-indigo-800",
    surface: "bg-indigo-50/60 hover:border-indigo-300",
  },
  {
    emoji: "🎉",
    label: "For the whole group",
    title: "Never Have I Ever",
    description: "Break the ice, discover unexpected stories and turn any get-together into a fun conversation.",
    href: "/nhie",
    action: "Play now",
    color: "bg-orange-100 text-orange-800",
    surface: "bg-orange-50/60 hover:border-orange-300",
  },
  {
    emoji: "💌",
    label: "Make it personal",
    title: "Secret Letters",
    description: "Write a heartfelt digital letter and share a special message with someone who matters to you.",
    href: "/letter/create",
    action: "Write a letter",
    color: "bg-rose-100 text-rose-800",
    surface: "bg-rose-50/60 hover:border-rose-300",
  },
];

const steps = [
  { number: "01", title: "Make it yours", description: "Enter your name, choose a language and personalize 10 questions." },
  { number: "02", title: "Pick your answers", description: "Choose the correct answers and save your personal quiz." },
  { number: "03", title: "Share the link", description: "Send your unique quiz link to friends, family or classmates." },
  { number: "04", title: "See who knows you", description: "Check your dashboard to see how your friends scored." },
];

const examples = [
  "What is my perfect weekend?",
  "Which food could I eat every day?",
  "What always makes me laugh?",
  "Which place would I love to visit?",
];

const faqs = [
  { question: "What is GetKnowify?", answer: "GetKnowify is a social quiz and game platform where you can create friendship quizzes, play group games and share personal digital letters with people you know." },
  { question: "How many questions are in a friendship quiz?", answer: "Each quiz contains 10 questions. You can edit or replace them before saving and sharing your quiz." },
  { question: "Can I personalize my quiz questions?", answer: "Yes! You can edit questions and answer options or replace questions using the available question bank." },
  { question: "How do I share my quiz?", answer: "After saving, copy your unique quiz link and send it to the people you want to challenge." },
  { question: "Who can I play with?", answer: "Play with friends, family, classmates, partners or people who live far away." },
  { question: "Do I need to share sensitive information?", answer: "No. Use fun topics such as favorites, hobbies and shared memories. Avoid passwords, private addresses and other sensitive details." },
];

const pageLinks = [
  { href: "#explore-games", label: "Explore games" },
  { href: "#how-it-works", label: "How to play" },
  { href: "#about-getknowify", label: "About" },
  { href: "#ideas", label: "Ideas" },
  { href: "#faq", label: "FAQ" },
];

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600";
const primary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-indigo-700 ${focus}`;
const secondary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition-colors hover:border-indigo-300 hover:bg-indigo-50 ${focus}`;
const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

export default function HomeClient() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      {/* In-page navigation: complements the existing site-wide navbar. */}
      <nav aria-label="Homepage sections" className="border-b border-slate-100 bg-white">
        <div className={`${container} flex flex-wrap items-center justify-center gap-x-1 gap-y-1 py-2 sm:gap-x-4`}>
          {pageLinks.map((item) => (
            <a key={item.href} href={item.href} className={`rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-700 ${focus}`}>
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      

      {/* HERO */}
      <section aria-labelledby="hero-heading" className="relative isolate bg-gradient-to-b from-indigo-50 via-white to-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-28 -top-20 h-80 w-80 rounded-full bg-violet-200/50 blur-3xl" />
          <div className="absolute -bottom-10 -left-32 h-72 w-72 rounded-full bg-rose-100/60 blur-3xl" />
        </div>
        <div className={`${container} grid items-center gap-12 pb-14 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-24`}>
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-4 py-2 text-xs font-bold text-indigo-700 sm:text-sm">
              <span aria-hidden="true">✦</span> Little games. Real connections.
            </span>
            <h1 id="hero-heading" className="mt-5 text-4xl font-black leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              How well do your friends <span className="text-indigo-600">really know you?</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg lg:mx-0">
              Create a friendship quiz, play fun group games or send a letter from the heart. GetKnowify makes it easy to share a little more of yourself with the people you love.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link href="/create" prefetch={false} className={primary}>Create my quiz <Arrow /></Link>
              <a href="#explore-games" className={secondary}>Explore all games</a>
            </div>
            <p className="mt-5 text-sm font-medium leading-6 text-slate-500">10 personal questions · One shareable link · Fun for everyone</p>
          </div>

          {/* Static quiz preview, not a simulated functional game. */}
          <div className="relative mx-auto w-full max-w-md">
            <div aria-hidden="true" className="absolute -inset-2 -rotate-2 rounded-[2rem] bg-gradient-to-br from-indigo-200 to-rose-100 sm:-inset-3" />
            <div className="relative rounded-[1.75rem] border border-indigo-100 bg-white p-5 shadow-xl shadow-indigo-950/5 sm:p-7">
              <div className="flex items-center gap-3">
                <div aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-indigo-100 text-2xl">💭</div>
                <div className="min-w-0 flex-1">
                  <p className="font-extrabold">Friendship challenge</p>
                  <p className="text-xs text-slate-500">A little quiz about you</p>
                </div>
                <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">Preview</span>
              </div>
              <div aria-hidden="true" className="mt-5 flex gap-1.5">
                {Array.from({ length: 10 }, (_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${i === 0 ? "bg-indigo-600" : "bg-slate-100"}`} />)}
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-indigo-700">Question 1 of 10 · Example</p>
              <p className="mt-2 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">What is my ideal weekend?</p>
              <ul className="mt-4 space-y-2" aria-label="Example answers">
                {[
                  { emoji: "☕", text: "Coffee and conversations" },
                  { emoji: "🎬", text: "Movies at home" },
                  { emoji: "🌿", text: "An outdoor adventure" },
                  { emoji: "🍕", text: "Food with friends" },
                ].map((answer) => (
                  <li key={answer.text} className="flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700">
                    <span aria-hidden="true" className="text-lg">{answer.emoji}</span>{answer.text}
                  </li>
                ))}
              </ul>
              <Link href="/create" prefetch={false} className={`mt-5 w-full ${primary}`}>Make your own quiz <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>
      <ChristmasHomeBanner />
      

      {/* HOUSE / DIRECT AD: below hero */}
      <div className={`${container} empty:hidden`}>
        <AdBanner placement="HOME_TOP" />
      </div>

      {/* GAMES */}
      <section id="explore-games" aria-labelledby="games-heading" className="scroll-mt-24 border-y border-slate-100 bg-slate-50/70">
        <div className={`${container} py-14 sm:py-20`}>
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wider text-indigo-700">Find your kind of fun</p>
            <h2 id="games-heading" className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">What are we playing today?</h2>
            <p className="mt-3 leading-7 text-slate-600">Three simple ways to laugh, connect and get to know each other better.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {games.map((game) => (
              <Link key={game.href} href={game.href} prefetch={false} className={`group flex min-w-0 flex-col rounded-[1.5rem] border border-slate-200 p-6 transition-colors ${game.surface} ${focus}`}>
                <div aria-hidden="true" className={`grid h-14 w-14 place-items-center rounded-2xl text-3xl ${game.color}`}>{game.emoji}</div>
                <p className="mt-5 text-xs font-bold uppercase tracking-wide text-slate-600">{game.label}</p>
                <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight">{game.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{game.description}</p>
                <span className="mt-6 flex items-center justify-between gap-2 border-t border-slate-200 pt-4 text-sm font-bold text-indigo-700 group-hover:underline">{game.action} <Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOUSE / DIRECT AD: between games and instructions */}
      <div className={`${container} empty:hidden`}>
        <AdBanner placement="HOME_MIDDLE" />
      </div>

      {/* HOW IT WORKS */}
      <section id="how-it-works" aria-labelledby="steps-heading" className={`${container} scroll-mt-24 py-14 sm:py-20`}>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-indigo-700">Easy from the first question</p>
          <h2 id="steps-heading" className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Your quiz in four simple steps</h2>
          <p className="mt-3 leading-7 text-slate-600">A few questions are all it takes to start a great conversation.</p>
        </div>
        <ol className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.number} className="rounded-2xl border border-slate-200 bg-white p-5">
              <span className="inline-grid h-10 w-10 place-items-center rounded-full bg-indigo-50 text-sm font-black text-indigo-700">{step.number}</span>
              <h3 className="mt-4 text-lg font-extrabold">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="mt-7 text-center"><Link href="/create" prefetch={false} className={primary}>Start creating <Arrow /></Link></div>
      </section>

      {/* ABOUT */}
      <section id="about-getknowify" aria-labelledby="about-heading" className="scroll-mt-24 bg-indigo-50/60">
        <div className={`${container} grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-indigo-700">Meet GetKnowify</p>
            <h2 id="about-heading" className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">More than a game. A way to get closer.</h2>
            <p className="mt-4 leading-8 text-slate-600">GetKnowify is a social quiz and game platform for friends, couples, families and classmates. Whether you want to discover how well your best friend knows you or send someone a thoughtful message, there is something here to bring you together.</p>
            <p className="mt-3 leading-8 text-slate-600">It's about shared memories, inside jokes and the little things that make your relationships special.</p>
            <Link href="/about" prefetch={false} className={`mt-6 ${secondary}`}>Get to know us <Arrow /></Link>
          </div>
          <div className="rounded-[1.5rem] border border-indigo-100 bg-white p-6 shadow-sm sm:p-8">
            <p aria-hidden="true" className="text-3xl">✨</p>
            <h3 className="mt-3 text-xl font-extrabold">Need a little inspiration?</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Try these questions in your next friendship quiz.</p>
            <ul className="mt-5 space-y-3">
              {examples.map((example) => (
                <li key={example} className="flex items-start gap-3 rounded-xl bg-slate-50 p-3 text-sm font-medium leading-6 text-slate-700"><span aria-hidden="true" className="text-indigo-600">✦</span>{example}</li>
              ))}
            </ul>
            <Link href="/ideas" prefetch={false} className={`mt-5 inline-flex items-center gap-2 rounded text-sm font-bold text-indigo-700 hover:underline ${focus}`}>Discover more question ideas <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* EXISTING BLOG FEED */}
      <section id="ideas" aria-labelledby="ideas-heading" className={`${container} scroll-mt-24 py-14 sm:py-20`}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wider text-indigo-700">Fresh inspiration</p>
            <h2 id="ideas-heading" className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Quiz &amp; game ideas</h2>
            <p className="mt-3 leading-7 text-slate-600">Discover fun questions, conversation starters and activities for your favorite people.</p>
          </div>
          <Link href="/ideas" prefetch={false} className={secondary}>View all ideas <Arrow /></Link>
        </div>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <div className="min-w-0 flex-1">
            <LatestBlogs />
          </div>

          {/* Sidebar on desktop; below articles on mobile.
              Collapses automatically when there is no active campaign. */}
          <div className="mx-auto w-full max-w-[300px] empty:hidden lg:mx-0 lg:w-[300px] lg:shrink-0">
            <AdBanner placement="HOME_SIDEBAR" />
          </div>
        </div>
      </section>

      {/* FAQ: native accessible disclosure controls, no extra dependencies. */}
      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 border-y border-slate-100 bg-slate-50">
        <div className={`${container} py-14 sm:py-20`}>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-indigo-700">Good to know</p>
            <h2 id="faq-heading" className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Frequently asked questions</h2>
            <p className="mt-3 leading-7 text-slate-600">Everything you need to get started.</p>
          </div>
          <div className="mx-auto mt-8 max-w-3xl space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl border border-slate-200 bg-white open:border-indigo-200">
                <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left font-bold text-slate-900 [&::-webkit-details-marker]:hidden ${focus}`}>
                  {faq.question}
                  <span aria-hidden="true" className="shrink-0 text-xl font-normal text-indigo-700 group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden shrink-0 text-xl font-normal text-indigo-700 group-open:inline">−</span>
                </summary>
                <p className="px-5 pb-5 text-sm leading-7 text-slate-600 sm:text-base">{faq.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-7 text-center text-sm leading-7 text-slate-600">Learn how we handle information in our <Link href="/privacy" prefetch={false} className={`rounded font-semibold text-indigo-700 underline underline-offset-4 ${focus}`}>Privacy Policy</Link>.</p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section aria-labelledby="final-heading" className={`${container} py-12 sm:py-16`}>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-800 to-violet-800 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full border-[40px] border-white/5" />
          <p className="text-sm font-bold uppercase tracking-wider text-indigo-100">The best part? Sharing it.</p>
          <h2 id="final-heading" className="mx-auto mt-3 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">Make your next conversation a little more fun.</h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-indigo-100">Start with a personal friendship quiz and see who knows you best.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/create" prefetch={false} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-indigo-800 transition-colors hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Create my quiz <Arrow /></Link>
            <a href="#explore-games" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/50 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Explore games</a>
          </div>
        </div>
      </section>

      {/* HOUSE / DIRECT AD: before the site-wide footer */}
      <div className={`${container} empty:hidden`}>
        <AdBanner placement="HOME_BOTTOM" />
      </div>
    </div>
  );
}
