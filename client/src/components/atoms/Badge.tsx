import { ReactNode } from "react";

export const Badge = ({ children }: { children: ReactNode }) => (
  <span className="text-[10px] font-bold text-violet-300 bg-violet-500/10 px-2 py-0.5 rounded-md">{children}</span>
);
