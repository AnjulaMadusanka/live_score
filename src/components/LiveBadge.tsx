export default function LiveBadge({ minute }: { minute?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-green-950 text-green-400 text-xs font-bold px-2.5 py-1 rounded-full border border-green-800">
      <span className="live-dot w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
      LIVE {minute && <span className="text-green-300 font-normal">{minute}</span>}
    </span>
  );
}
