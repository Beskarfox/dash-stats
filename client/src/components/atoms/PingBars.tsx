import { pingBars } from "@/lib/minecraftLogs";

export const PingBars = ({ latencyMs }: { latencyMs: number | null }) => {
  const lit = pingBars(latencyMs);
  return (
    <div className="flex items-end gap-[2px] h-4 pb-[1px]" title={latencyMs !== null ? `${latencyMs} ms` : "Offline"}>
      {[1, 2, 3, 4].map((bar) => (
        <div
          key={bar}
          className={`w-[3px] rounded-sm transition-colors ${bar <= lit ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]" : "bg-white/20"}`}
          style={{ height: `${(bar / 4) * 100}%` }}
        />
      ))}
    </div>
  );
};
