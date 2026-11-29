import { Cpu } from "lucide-react";
import { Card } from "@/components/ui/card";
import { AnimatedNumber } from "@/components/atoms/AnimatedNumber";
import { SectionTitle } from "@/components/atoms/SectionTitle";
import { MetricTile } from "@/components/molecules/MetricTile";
import { AiActivity } from "@/lib/ollacraft";

export const OllacraftActivityCard = ({ activity }: { activity: AiActivity }) => (
  <Card className="glass-card-blended ring-0 bg-card/40 backdrop-blur-xl shadow-xl p-6">
    <SectionTitle title="Activité de l'IA" icon={<Cpu className="h-4 w-4 text-violet-400" />} />
    <div className="grid grid-cols-2 gap-3">
      <MetricTile name="Décisions sans LLM" value={<AnimatedNumber value={activity.deterministicDecisions} />} />
      <MetricTile
        name="Décisions via LLM"
        value={
          <>
            <AnimatedNumber value={activity.llmDecisions} /> ({activity.llmPercent}%)
          </>
        }
      />
      <MetricTile name="Déblocages" value={<AnimatedNumber value={activity.recoveries} />} />
      <MetricTile name="Tokens" value={<AnimatedNumber value={activity.tokens} />} />
    </div>
  </Card>
);
