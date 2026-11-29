import { Bot } from "lucide-react";
import { Card } from "@/components/ui/card";
import { AnimatedNumber } from "@/components/atoms/AnimatedNumber";
import { SectionTitle } from "@/components/atoms/SectionTitle";
import { PhaseQuestList } from "@/components/molecules/PhaseQuestList";
import { PhaseSummary } from "@/components/molecules/PhaseSummary";
import { PhaseProgress, QuestProgress } from "@/lib/ollacraft";

interface OllacraftProgressCardProps {
  phases: PhaseProgress[];
  progress: QuestProgress;
}

export const OllacraftProgressCard = ({ phases, progress }: OllacraftProgressCardProps) => (
  <Card className="glass-card-blended ring-0 bg-card/40 backdrop-blur-xl shadow-xl p-6">
    <SectionTitle
      title="Progression"
      icon={<Bot className="h-4 w-4 text-violet-400" />}
      extra={
        <span className="text-[11px] font-bold font-mono text-zinc-400">
          <AnimatedNumber value={progress.done} /> <span className="font-normal text-zinc-600">/</span> {progress.total} · <AnimatedNumber value={progress.percent} />%
        </span>
      }
    />
    {/* One segment per world, each filled by its own share of finished quests */}
    <div className="grid grid-cols-3 gap-2 mb-6">
      {phases.map((phase) => (
        <PhaseSummary key={phase.id} phase={phase} />
      ))}
    </div>
    <div className="flex flex-col gap-5">
      {phases.map((phase) => (
        <PhaseQuestList key={phase.id} phase={phase} />
      ))}
    </div>
  </Card>
);
