import { Check } from "lucide-react";

export type CheckState = "done" | "current" | "todo";

const BOX: Record<CheckState, string> = {
  done: "border-white/25 bg-white/25",
  current: "border-white/70 animate-pulse",
  todo: "border-white/25",
};

// A checkbox for lists, display only: a box with well rounded corners. When done, the usual green check mark,
// a bit wider than the box and centred on it, so both of its tips slightly cross the sides of the box.
export const Checkbox = ({ state }: { state: CheckState }) => (
  <span className={`relative h-4 w-4 shrink-0 inline-block rounded-[5px] border-[2.5px] bg-clip-padding transition-colors ${BOX[state]}`}>
    {state === "done" && <Check className="absolute -top-[5px] -left-[5.5px] h-[22px] w-[22px] text-emerald-400 motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:fade-in duration-300" strokeWidth={2.8} />}
  </span>
);
