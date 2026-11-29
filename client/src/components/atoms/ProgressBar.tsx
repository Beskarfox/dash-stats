interface ProgressBarProps {
  // 0 to 100
  percent: number;
  // Tailwind class of the filled part, e.g. "bg-emerald-400"
  colorClass: string;
}

export const ProgressBar = ({ percent, colorClass }: ProgressBarProps) => (
  <div className="h-1.5 rounded-full bg-black/30 overflow-hidden">
    <div className={`h-full rounded-full ${colorClass} transition-all duration-500`} style={{ width: `${percent}%` }} />
  </div>
);
