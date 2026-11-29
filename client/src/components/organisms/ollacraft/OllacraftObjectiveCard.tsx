import { ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/atoms/Badge";
import { ItemIcon } from "@/components/atoms/ItemIcon";
import { SectionTitle } from "@/components/atoms/SectionTitle";
import { displayName } from "@/lib/ollacraft";
import { OllacraftStatus } from "@/types";

export const OllacraftObjectiveCard = ({ objective }: { objective: OllacraftStatus["objective"] }) => (
  <Card className="glass-card-blended ring-0 bg-card/40 backdrop-blur-xl shadow-xl p-6">
    <SectionTitle title="Objectif en cours" extra={objective?.manual ? <Badge>MANUEL</Badge> : null} />
    <p className="flex items-center gap-2.5 text-lg font-bold text-foreground/90">
      {objective?.id && <ItemIcon id={objective.id} size={28} />}
      {displayName(objective?.id)}
      {objective && objective.amount > 1 ? <span className="text-muted-foreground/60"> x{objective.amount}</span> : null}
    </p>
    {objective?.directive && <p className="text-xs text-muted-foreground/60 mt-2 leading-relaxed">{objective.directive}</p>}
    {objective?.sub_goal && (
      <p className="flex items-center gap-1 text-xs text-foreground/90 mt-2 font-mono">
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" />
        {objective.sub_goal}
      </p>
    )}
  </Card>
);
