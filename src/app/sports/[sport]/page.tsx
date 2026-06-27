import { notFound } from "next/navigation";
import Link from "next/link";
import { sports, getGamesBySport, SportKey } from "@/lib/data";
import ScoreCard from "@/components/ScoreCard";

interface Props {
  params: Promise<{ sport: string }>;
}

export function generateStaticParams() {
  return sports.map((s) => ({ sport: s.key }));
}

export default async function SportPage({ params }: Props) {
  const { sport } = await params;
  const sportInfo = sports.find((s) => s.key === sport);
  if (!sportInfo) notFound();

  const allGames = getGamesBySport(sport as SportKey);
  const liveGames = allGames.filter((g) => g.status === "live");
  const upcomingGames = allGames.filter((g) => g.status === "upcoming");
  const finishedGames = allGames.filter((g) => g.status === "finished");

  return (
    <div className="space-y-8">
      {/* Back + Header */}
      <div>
        <Link href="/" className="text-[var(--text-muted)] hover:text-white text-sm transition-colors">
          ← Back to Home
        </Link>
        <div className="flex items-center gap-3 mt-3">
          <span className="text-5xl">{sportInfo.icon}</span>
          <div>
            <h1 className="text-3xl font-extrabold text-white">{sportInfo.label}</h1>
            <p className="text-[var(--text-muted)] text-sm">{allGames.length} matches today</p>
          </div>
        </div>
      </div>

      {/* No games at all */}
      {allGames.length === 0 && (
        <div className="text-center py-20 text-[var(--text-muted)]">
          <p className="text-5xl mb-4">{sportInfo.icon}</p>
          <p className="text-lg">No matches scheduled for today.</p>
        </div>
      )}

      {/* Live */}
      {liveGames.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-4">
            <span className="live-dot w-2 h-2 rounded-full bg-green-400 inline-block" />
            <h2 className="text-lg font-bold text-white">Live</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {liveGames.map((g) => <ScoreCard key={g.id} game={g} />)}
          </div>
        </section>
      )}

      {/* Upcoming */}
      {upcomingGames.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-white mb-4">Upcoming</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {upcomingGames.map((g) => <ScoreCard key={g.id} game={g} />)}
          </div>
        </section>
      )}

      {/* Finished */}
      {finishedGames.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-white mb-4">Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {finishedGames.map((g) => <ScoreCard key={g.id} game={g} />)}
          </div>
        </section>
      )}

      {/* Other sports */}
      <section>
        <h2 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-widest mb-3">Other Sports</h2>
        <div className="flex flex-wrap gap-2">
          {sports.filter((s) => s.key !== sport).map((s) => (
            <Link key={s.key} href={`/sports/${s.key}`} className="flex items-center gap-1.5 bg-[var(--surface)] border border-[var(--border)] hover:border-blue-600 text-[var(--text-muted)] hover:text-white px-3 py-1.5 rounded-full text-sm transition-all">
              {s.icon} {s.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
