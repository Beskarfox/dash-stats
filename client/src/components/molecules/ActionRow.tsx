import { OllacraftAction } from "@/types";

export const ActionRow = ({ action, isNew = false }: { action: OllacraftAction; isNew?: boolean }) => (
  <li
    className={`flex items-start gap-2.5 p-2 rounded-lg bg-black/10 ${isNew ? "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 duration-500" : ""}`}
  >
    <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${action.success ? "bg-emerald-400" : "bg-rose-400"}`} />
    <div className="min-w-0">
      <p className="text-xs font-mono text-foreground/80 truncate">
        {action.action} {action.target && action.target !== "none" ? `· ${action.target}` : ""}
      </p>
      {action.message && (
        <p className="text-[11px] text-muted-foreground/50 truncate" title={action.message}>
          {action.message}
        </p>
      )}
    </div>
  </li>
);
