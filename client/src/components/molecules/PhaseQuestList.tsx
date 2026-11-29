import { QuestRow } from "@/components/molecules/QuestRow";
import { PhaseProgress } from "@/lib/ollacraft";

export const PhaseQuestList = ({ phase }: { phase: PhaseProgress }) => (
  <div>
    <h4 className={`text-[11px] font-bold uppercase tracking-wider mb-2 ${phase.text}`}>{phase.label}</h4>
    <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
      {phase.items.map((quest) => (
        <QuestRow key={quest.id} quest={quest} />
      ))}
    </ol>
  </div>
);
