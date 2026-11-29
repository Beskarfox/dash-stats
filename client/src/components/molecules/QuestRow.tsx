import { Checkbox } from "@/components/atoms/Checkbox";
import { ItemIcon } from "@/components/atoms/ItemIcon";
import { displayName } from "@/lib/ollacraft";
import { OllacraftQuest } from "@/types";

export const QuestRow = ({ quest }: { quest: OllacraftQuest }) => (
  <li className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${quest.current ? "bg-white/5" : ""}`}>
    <Checkbox state={quest.done ? "done" : quest.current ? "current" : "todo"} />
    <ItemIcon id={quest.id} />
    <span
      className={`text-sm truncate ${
        quest.done ? "text-muted-foreground/50 line-through" : quest.current ? "text-foreground font-semibold" : "text-foreground/70"
      }`}
    >
      {displayName(quest.id)}
      {quest.amount > 1 ? <span className="text-muted-foreground/40 font-mono"> x{quest.amount}</span> : null}
    </span>
  </li>
);
