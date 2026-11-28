import { History } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/atoms/SectionTitle";
import { ActionRow } from "@/components/molecules/ActionRow";
import { useStableKeys } from "@/hooks/useStableKeys";
import { OllacraftAction } from "@/types";

const signatureOf = (action: OllacraftAction) => `${action.action}|${action.target}|${action.message}`;

export const OllacraftActionsCard = ({ actions }: { actions: OllacraftAction[] }) => {
  // Stable keys, so only the action that just arrived animates in instead of the whole list shifting
  const rows = useStableKeys(actions, signatureOf);

  return (
    <Card className="glass-card-blended ring-0 bg-card/40 backdrop-blur-xl shadow-xl p-6">
      <SectionTitle title="Dernières actions" icon={<History className="h-4 w-4 text-violet-400" />} />
      {actions.length > 0 ? (
        // Rows are one line of title and one of message (about 49px) with 6px between them: 5 rows are visible, the rest scrolls
        <ul className="space-y-1.5 max-h-[272px] overflow-y-auto pr-1.5 custom-scrollbar">
          {/* Latest first */}
          {rows
            .slice()
            .reverse()
            .map(({ item, key, isNew }) => (
              <ActionRow key={key} action={item} isNew={isNew} />
            ))}
        </ul>
      ) : (
        <p className="text-xs font-medium text-muted-foreground/50 text-center py-6">Aucune action récente</p>
      )}
    </Card>
  );
};
