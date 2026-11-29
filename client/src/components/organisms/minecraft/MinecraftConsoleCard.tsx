import { FileText, Search, Terminal } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PlayPauseButton } from "@/components/atoms/PlayPauseButton";
import { LogLine } from "@/components/molecules/LogLine";
import { useLogConsole } from "@/hooks/useLogConsole";
import { useStableKeys } from "@/hooks/useStableKeys";

type LogConsole = ReturnType<typeof useLogConsole>;

// Live console of the server: search, pause and the log lines. Its state comes from useLogConsole.
export const MinecraftConsoleCard = ({ console: logConsole }: { console: LogConsole }) => {
  const { containerRef, lines, totalLines, searchTerm, setSearchTerm, isPaused, togglePause } = logConsole;
  const playPause = <PlayPauseButton isPaused={isPaused} onToggle={togglePause} />;
  // Only the lines that just arrived fade in. A search replaces the whole list: that is not news, nothing animates.
  const rows = useStableKeys(lines, (line) => line);

  return (
    <Card className="flex-grow glass-card-blended ring-0 bg-card/40 backdrop-blur-xl shadow-xl flex flex-col overflow-hidden gap-0 py-0">
      <div className="px-4 py-3 sm:px-5 border-b border-white/5 bg-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
        {/* Title and line counter, with play/pause beside them on mobile */}
        <div className="flex items-center justify-between w-full sm:w-auto">
          <div className="flex items-center gap-2.5 shrink-0">
            <Terminal className="h-4 w-4 text-violet-400" />
            <h3 className="font-bold text-sm tracking-wide text-foreground/80">Console</h3>
            <span className="text-[10px] text-muted-foreground/50 font-mono bg-black/30 px-2 py-0.5 rounded-md">
              {lines.length !== totalLines ? `${lines.length}/` : ""}{totalLines} lignes
            </span>
          </div>
          <div className="sm:hidden shrink-0">{playPause}</div>
        </div>

        {/* Search, with play/pause beside it on desktop */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-48">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground/45 pointer-events-none" />
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="w-full pl-7 pr-2.5 py-1 text-xs rounded-lg bg-black/20 text-foreground placeholder-muted-foreground/40 focus:outline-none focus:border-violet-500/30 transition-all font-mono"
            />
          </div>
          <div className="hidden sm:block shrink-0">{playPause}</div>
        </div>
      </div>

      <div
        ref={containerRef}
        className="flex-grow p-3 sm:p-4 bg-black/10 overflow-y-auto overscroll-contain font-mono custom-scrollbar h-0 min-h-[400px]"
      >
        {lines.length > 0 ? (
          <div className="space-y-0.5">
            {rows.map(({ item, key, isNew }) => (
              <LogLine key={key} line={item} isNew={isNew} />
            ))}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground/40 py-12 gap-1.5 font-sans">
            <FileText className="h-6 w-6 opacity-30" />
            <span className="text-xs font-medium">Aucune ligne de log correspondante</span>
          </div>
        )}
      </div>
    </Card>
  );
};
