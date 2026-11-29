import { LogLevel, LogKind, parseLogLine } from "@/lib/minecraftLogs";

const MESSAGE_COLORS: Record<LogKind, string> = {
  chat: "text-fuchsia-300 font-semibold",
  join: "text-emerald-400 font-medium",
  leave: "text-rose-400 font-medium",
  default: "text-zinc-300",
};

const LEVEL_COLORS: Record<LogLevel, string> = {
  INFO: "text-cyan-400",
  WARN: "text-amber-400 font-bold",
  ERROR: "text-red-400 font-bold",
  FATAL: "text-red-400 font-bold",
};

// One line of the server console, coloured by its level and by what it says (chat, join, leave)
export const LogLine = ({ line, isNew = false }: { line: string; isNew?: boolean }) => {
  const parsed = parseLogLine(line);
  const enter = isNew ? "motion-safe:animate-in motion-safe:fade-in duration-500" : "";

  // Not in the standard format (stack traces, wrapped lines): shown as plain text
  if (!parsed) {
    return <div className={`text-zinc-500 font-mono text-xs py-[1px] px-1 ${enter}`}>{line}</div>;
  }

  return (
    <div className={`leading-normal hover:bg-white/5 py-[1px] px-1 rounded transition-colors duration-100 flex flex-col sm:flex-row sm:items-start gap-0.5 sm:gap-2 ${enter}`}>
      <div className="flex items-center gap-1.5 shrink-0 select-none">
        <span className="text-zinc-500 font-mono text-[10px] sm:text-xs">[{parsed.time}]</span>
        <span className={`${LEVEL_COLORS[parsed.level]} font-mono text-[10px] sm:text-xs`}>[{parsed.source}]</span>
      </div>
      <span className={`${MESSAGE_COLORS[parsed.kind]} font-mono text-xs break-all sm:break-words flex-1 pl-1 sm:pl-0`}>
        {parsed.message}
      </span>
    </div>
  );
};
