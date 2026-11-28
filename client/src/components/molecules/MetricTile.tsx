import { ReactNode } from "react";

export const MetricTile = ({ name, value }: { name: string; value: ReactNode }) => (
  <div className="bg-black/20 rounded-xl p-3">
    <p className="text-[11px] font-semibold text-muted-foreground/50">{name}</p>
    <p className="text-lg font-bold font-mono text-foreground/85 mt-0.5">{value}</p>
  </div>
);
