import { BotState } from "@/lib/ollacraft";

const STYLES: Record<BotState, { dot: string; text: string; label: string }> = {
  offline: { dot: "bg-rose-500", text: "text-rose-400", label: "Hors ligne" },
  active: { dot: "bg-emerald-400", text: "text-emerald-400", label: "Actif" },
  paused: { dot: "bg-amber-400", text: "text-amber-300", label: "En pause" },
};

export const StatusLabel = ({ state }: { state: BotState }) => {
  const style = STYLES[state];
  return (
    <div className="flex items-center gap-2">
      <span className={`h-2 w-2 rounded-full animate-pulse ${style.dot}`} />
      <span className={`text-xs font-bold ${style.text}`}>{style.label}</span>
    </div>
  );
};
