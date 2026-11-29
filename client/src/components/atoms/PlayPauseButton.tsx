import { Pause, Play } from "lucide-react";

interface PlayPauseButtonProps {
  isPaused: boolean;
  onToggle: () => void;
}

export const PlayPauseButton = ({ isPaused, onToggle }: PlayPauseButtonProps) => (
  <button
    onClick={onToggle}
    className={`p-2 rounded-lg border transition-all cursor-pointer ${
      isPaused
        ? "bg-amber-500/10 text-amber-300 border-amber-500/20"
        : "bg-black/40 text-muted-foreground border-white/5 hover:text-foreground hover:bg-black/60"
    }`}
    title={isPaused ? "Reprendre le flux en direct" : "Geler le flux des logs"}
  >
    {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
  </button>
);
