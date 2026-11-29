import { ReactNode } from "react";
import { useChangeFlash } from "@/hooks/useChangeFlash";

interface StatRowProps {
  name: string;
  value: ReactNode;
  // When this changes, the value fades back in. Leave it out for a value that changes on every refresh.
  flashKey?: string | number | null;
}

export const StatRow = ({ name, value, flashKey }: StatRowProps) => {
  const flash = useChangeFlash(flashKey);
  return (
    <div className="flex items-center justify-between py-2 px-3">
      <span className="text-xs font-semibold text-muted-foreground/50">{name}</span>
      <span className={`text-sm font-medium text-foreground/80 font-mono rounded px-1 -mx-1 ${flash}`}>{value}</span>
    </div>
  );
};
