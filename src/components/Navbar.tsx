import Link from "next/link";
import { sports } from "@/lib/data";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[var(--surface)] border-b border-[var(--border)] backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2 font-extrabold text-xl text-white hover:text-blue-400 transition-colors">
            <span className="text-2xl">🏆</span>
            <span>LiveScore</span>
          </Link>
          <nav className="hidden sm:flex items-center gap-1 text-sm text-[var(--text-muted)]">
            <Link href="/" className="px-3 py-1.5 rounded-lg hover:bg-[var(--surface-2)] hover:text-white transition-colors">Home</Link>
            {sports.map((s) => (
              <Link key={s.key} href={`/sports/${s.key}`} className="px-3 py-1.5 rounded-lg hover:bg-[var(--surface-2)] hover:text-white transition-colors">
                {s.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile sport links */}
        <div className="sm:hidden flex gap-2 pb-2 overflow-x-auto text-sm">
          {sports.map((s) => (
            <Link key={s.key} href={`/sports/${s.key}`} className="whitespace-nowrap flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--surface-2)] text-[var(--text-muted)] hover:text-white transition-colors">
              <span>{s.icon}</span>{s.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
