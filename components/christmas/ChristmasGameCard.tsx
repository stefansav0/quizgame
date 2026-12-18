
import Link from "next/link";

export type ChristmasGame = {
  title: string;
  description: string;
  emoji: string;
  href: string;
  color: string;
  category: string;
  available: boolean;
};

export default function ChristmasGameCard({
  game,
}: {
  game: ChristmasGame;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div
        className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${game.color}`}
      >
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />

        <div className="absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-white/10" />

        <span
          aria-hidden="true"
          className="text-7xl drop-shadow-lg transition-transform duration-300 group-hover:scale-110"
        >
          {game.emoji}
        </span>

        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-800">
          {game.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-extrabold text-slate-900">
          {game.title}
        </h3>

        <p className="mb-6 mt-3 flex-1 text-sm leading-7 text-slate-600">
          {game.description}
        </p>

        {game.available ? (
          <Link
            href={game.href}
            className="flex items-center justify-center rounded-xl bg-emerald-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-900"
          >
            Play Now →
          </Link>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-center text-sm font-semibold text-slate-500">
            Coming Soon
          </div>
        )}
      </div>
    </article>
  );
}
