import { notFound } from "next/navigation";
import Link from "next/link";
import { sports } from "@/lib/data";
import { fetchAllGames } from "@/lib/api";
import StatusBadge from "@/components/StatusBadge";

export const revalidate = 30;

interface Props {
  params: Promise<{ id: string }>;
}

const eventIcon: Record<string, string> = {
  goal: "⚽",
  yellow_card: "🟨",
  red_card: "🟥",
  substitution: "🔄",
  basket: "🏀",
  wicket: "🏏",
  ace: "🎾",
  run: "🏃",
  timeout: "⏱",
};

export default async function GamePage({ params }: Props) {
  const { id } = await params;

  // Fetch all of today's games and find the one matching this id
  const allGames = await fetchAllGames();
  const game = allGames.find((g) => g.id === id);
  if (!game) notFound();

  const sport = sports.find((s) => s.key === game.sport);
  const isUpcoming = game.status === "upcoming";

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <span>/</span>
        <Link href={`/sports/${game.sport}`} className="hover:text-white transition-colors capitalize">
          {sport?.icon} {game.sport}
        </Link>
        <span>/</span>
        <span className="text-white">{game.homeTeam.shortName} vs {game.awayTeam.shortName}</span>
      </div>

      {/* Score Hero */}
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6">
        <div className="flex justify-center mb-5">
          <StatusBadge game={game} />
        </div>

        <div className="flex items-center justify-between gap-6">
          {/* Home */}
          <div className="flex flex-col items-center gap-2 flex-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {game.homeTeam.logo.startsWith("http") ? (
              <img src={game.homeTeam.logo} alt={game.homeTeam.name} className="w-16 h-16 object-contain" />
            ) : (
              <span className="text-5xl">{game.homeTeam.logo}</span>
            )}
            <span className="font-bold text-lg text-center">{game.homeTeam.name}</span>
            <span className="text-xs text-[var(--text-muted)] bg-[var(--surface-2)] px-2 py-0.5 rounded">{game.homeTeam.shortName}</span>
          </div>

          {/* Score */}
          <div className="flex flex-col items-center gap-1">
            {isUpcoming ? (
              <>
                <span className="text-3xl font-bold text-[var(--text-muted)]">vs</span>
                <span className="text-xs text-[var(--text-muted)] mt-1">
                  {new Date(game.startTime).toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" })}
                </span>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <span className={`text-5xl font-extrabold tabular-nums ${game.homeScore > game.awayScore ? "text-white" : "text-[var(--text-muted)]"}`}>
                  {game.homeScore}
                </span>
                <span className="text-[var(--text-muted)] text-3xl">–</span>
                <span className={`text-5xl font-extrabold tabular-nums ${game.awayScore > game.homeScore ? "text-white" : "text-[var(--text-muted)]"}`}>
                  {game.awayScore}
                </span>
              </div>
            )}
          </div>

          {/* Away */}
          <div className="flex flex-col items-center gap-2 flex-1">
            {game.awayTeam.logo.startsWith("http") ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={game.awayTeam.logo} alt={game.awayTeam.name} className="w-16 h-16 object-contain" />
            ) : (
              <span className="text-5xl">{game.awayTeam.logo}</span>
            )}
            <span className="font-bold text-lg text-center">{game.awayTeam.name}</span>
            <span className="text-xs text-[var(--text-muted)] bg-[var(--surface-2)] px-2 py-0.5 rounded">{game.awayTeam.shortName}</span>
          </div>
        </div>

        <p className="text-center text-[var(--text-muted)] text-sm mt-5">📍 {game.venue}</p>
      </div>

      {/* Stats */}
      {!isUpcoming && Object.keys(game.homeStats).length > 0 && (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5">
          <h2 className="text-lg font-bold text-white mb-4">Match Statistics</h2>
          <div className="space-y-3">
            {Object.keys(game.homeStats).map((key) => {
              const homeVal = String(game.homeStats[key]);
              const awayVal = String(game.awayStats[key]);
              const homeNum = parseFloat(homeVal);
              const awayNum = parseFloat(awayVal);
              const total = homeNum + awayNum;
              const homePercent = total > 0 ? (homeNum / total) * 100 : 50;

              return (
                <div key={key}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-semibold text-white">{homeVal}</span>
                    <span className="text-[var(--text-muted)] text-xs">{key}</span>
                    <span className="font-semibold text-white">{awayVal}</span>
                  </div>
                  {!isNaN(homeNum) && (
                    <div className="flex h-1.5 rounded-full overflow-hidden bg-[var(--surface-2)]">
                      <div className="bg-blue-500 rounded-full" style={{ width: `${homePercent}%` }} />
                      <div className="bg-red-500 rounded-full flex-1" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-3 text-xs text-[var(--text-muted)]">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" /> {game.homeTeam.shortName}</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500 inline-block" /> {game.awayTeam.shortName}</span>
          </div>
        </div>
      )}

      {/* Timeline */}
      {game.events.length > 0 && (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5">
          <h2 className="text-lg font-bold text-white mb-4">Match Timeline</h2>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[var(--border)] -translate-x-1/2" />
            <div className="space-y-3">
              {[...game.events].reverse().map((event, idx) => {
                const isHome = event.team === "home";
                return (
                  <div key={idx} className={`flex items-center gap-3 ${isHome ? "flex-row" : "flex-row-reverse"}`}>
                    <div className={`flex-1 text-sm ${isHome ? "text-right" : "text-left"}`}>
                      <p className="text-white">{event.description}</p>
                    </div>
                    <div className="flex flex-col items-center z-10 w-14 shrink-0">
                      <div className="w-8 h-8 flex items-center justify-center bg-[var(--surface-2)] border border-[var(--border)] rounded-full text-base">
                        {eventIcon[event.type] ?? "•"}
                      </div>
                      <span className="text-[var(--text-muted)] text-xs mt-0.5">{event.minute}&apos;</span>
                    </div>
                    <div className={`flex-1 text-xs text-[var(--text-muted)] ${isHome ? "text-left" : "text-right"}`}>
                      {isHome ? game.homeTeam.shortName : game.awayTeam.shortName}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex justify-between mt-4 pt-3 border-t border-[var(--border)] text-xs text-[var(--text-muted)]">
            <span>← {game.homeTeam.shortName}</span>
            <span>{game.awayTeam.shortName} →</span>
          </div>
        </div>
      )}

      {/* Back links */}
      <div className="flex gap-3 pb-4">
        <Link href="/" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">← All Games</Link>
        <Link href={`/sports/${game.sport}`} className="text-sm text-blue-400 hover:text-blue-300 transition-colors capitalize">
          More {game.sport} →
        </Link>
      </div>
    </div>
  );
}
