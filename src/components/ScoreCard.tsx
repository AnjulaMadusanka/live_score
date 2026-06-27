import Link from "next/link";
import { Game } from "@/lib/data";
import StatusBadge from "./StatusBadge";

export default function ScoreCard({ game }: { game: Game }) {
  const isUpcoming = game.status === "upcoming";

  return (
    <Link href={`/game/${game.id}`} className="block group">
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-4 hover:border-blue-600 hover:shadow-lg hover:shadow-blue-950/40 transition-all duration-200 cursor-pointer">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <StatusBadge game={game} />
          <span className="text-[var(--text-muted)] text-xs capitalize">{game.sport}</span>
        </div>

        {/* Teams + Scores */}
        <div className="flex items-center justify-between gap-4">
          {/* Home team */}
          <div className="flex flex-col items-center flex-1 gap-1">
            {game.homeTeam.logo.startsWith("http") ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={game.homeTeam.logo} alt={game.homeTeam.name} className="w-10 h-10 object-contain" />
            ) : (
              <span className="text-3xl">{game.homeTeam.logo}</span>
            )}
            <span className="text-sm font-semibold text-center leading-tight">{game.homeTeam.name}</span>
          </div>

          {/* Score */}
          <div className="flex flex-col items-center gap-0.5">
            {isUpcoming ? (
              <span className="text-2xl font-bold text-[var(--text-muted)]">vs</span>
            ) : (
              <div className="flex items-center gap-3">
                <span className={`text-3xl font-extrabold tabular-nums ${game.homeScore > game.awayScore ? "text-white" : "text-[var(--text-muted)]"}`}>
                  {game.homeScore}
                </span>
                <span className="text-[var(--text-muted)] text-xl">–</span>
                <span className={`text-3xl font-extrabold tabular-nums ${game.awayScore > game.homeScore ? "text-white" : "text-[var(--text-muted)]"}`}>
                  {game.awayScore}
                </span>
              </div>
            )}
          </div>

          {/* Away team */}
          <div className="flex flex-col items-center flex-1 gap-1">
            {game.awayTeam.logo.startsWith("http") ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={game.awayTeam.logo} alt={game.awayTeam.name} className="w-10 h-10 object-contain" />
            ) : (
              <span className="text-3xl">{game.awayTeam.logo}</span>
            )}
            <span className="text-sm font-semibold text-center leading-tight">{game.awayTeam.name}</span>
          </div>
        </div>

        {/* Venue */}
        <p className="text-[var(--text-muted)] text-xs text-center mt-3 truncate">{game.venue}</p>
      </div>
    </Link>
  );
}
