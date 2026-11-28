import { AnimatedNumber } from "@/components/atoms/AnimatedNumber";
import { ProgressBar } from "@/components/atoms/ProgressBar";
import { PhaseProgress } from "@/lib/ollacraft";

// One segment of the progress bar: the world, how many of its quests are done, and its own bar
export const PhaseSummary = ({ phase }: { phase: PhaseProgress }) => (
  <div>
    <div className="flex items-center justify-between mb-1.5">
      <span className={`text-[11px] font-bold ${phase.text}`}>{phase.label}</span>
      <span className="text-[10px] font-mono text-zinc-500"><AnimatedNumber value={phase.done} />/{phase.items.length}</span>
    </div>
    <ProgressBar percent={phase.percent} colorClass={phase.bar} />
  </div>
);
