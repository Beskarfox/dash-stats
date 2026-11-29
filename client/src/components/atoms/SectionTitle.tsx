import { ReactNode } from "react";

interface SectionTitleProps {
  title: string;
  icon?: ReactNode;
  // Shown on the right: a counter, a badge...
  extra?: ReactNode;
}

export const SectionTitle = ({ title, icon, extra }: SectionTitleProps) => (
  <div className="flex items-center justify-between mb-4">
    <div className="flex items-center gap-2 text-foreground/90 font-bold">
      {icon}
      <span>{title}</span>
    </div>
    {extra}
  </div>
);
