import { Game } from "@/lib/data";
import LiveBadge from "./LiveBadge";

export default function StatusBadge({ game }: { game: Pick<Game, "status" | "minute" | "startTime"> }) {
  if (game.status === "live") return <LiveBadge minute={game.minute} />;

  if (game.status === "finished") {
    return (
      <span className="inline-flex items-center bg-gray-800 text-gray-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-gray-700">
        FT
      </span>
    );
  }

  const date = new Date(game.startTime);
  const time = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  return (
    <span className="inline-flex items-center bg-blue-950 text-blue-300 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-800">
      {time}
    </span>
  );
}
