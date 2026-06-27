import Link from "next/link";
import { sports } from "@/lib/data";
import { fetchAllGames } from "@/lib/api";
import ScoreCard from "@/components/ScoreCard";

// Refresh the page every 30 seconds so live scores stay current
export const revalidate = 30;

export default async function HomePage() {
  const allGames = await fetchAllGames();

  const liveGames     = allGames.filter((g) => g.status === "live");
  const upcomingGames = allGames.filter((g) => g.status === "upcoming");
  const finishedGames = allGames.filter((g) => g.status === "finished");

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="text-center py-8">
        <h1 className="text-4xl font-extrabold text-white mb-2">Live Sports Scores</h1>
        <p className="text-[var(--text-muted)] text-lg">
          Real-time results from Football, Basketball & Baseball
        </p>
      </section>

      {/* Sport category pills */}
      <section>
        <h2 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-widest mb-3">Browse by Sport</h2>
        <div className="flex flex-wrap gap-3">
          {sports.map((s) => {
            const count = allGames.filter((g) => g.sport === s.key).length;
            return (
              <Link
                key={s.key}
                href={`/sports/${s.key}`}
                className="flex items-center gap-2 bg-[var(--surface)] border border-[var(--border)] hover:border-blue-600 hover:text-white text-[var(--text-muted)] px-4 py-2 rounded-full text-sm font-medium transition-all"
              >
                <span className="text-xl">{s.icon}</span>
                {s.label}
                {count > 0 && (
                  <span className="bg-[var(--surface-2)] text-xs px-1.5 py-0.5 rounded-full">{count}</span>
                )}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Live now */}
      {liveGames.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-4">
            <span className="live-dot w-2 h-2 rounded-full bg-green-400 inline-block" />
            <h2 className="text-xl font-bold text-white">Live Now</h2>
            <span className="text-green-400 text-sm font-semibold">{liveGames.length} matches</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {liveGames.map((game) => <ScoreCard key={game.id} game={game} />)}
          </div>
        </section>
      )}

      {/* Upcoming */}
      {upcomingGames.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-white mb-4">Upcoming</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {upcomingGames.slice(0, 9).map((game) => <ScoreCard key={game.id} game={game} />)}
          </div>
        </section>
      )}

      {/* Recent results */}
      {finishedGames.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-white mb-4">Recent Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {finishedGames.slice(0, 9).map((game) => <ScoreCard key={game.id} game={game} />)}
          </div>
        </section>
      )}

      {/* Empty state */}
      {allGames.length === 0 && (
        <div className="text-center py-20 text-[var(--text-muted)]">
          <p className="text-5xl mb-4">🏆</p>
          <p className="text-lg">No matches found right now. Check back later!</p>
        </div>
      )}
    </div>
  );
}
