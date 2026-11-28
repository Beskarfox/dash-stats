import { ReactNode } from "react";

export interface SubTab<T extends string> {
  id: T;
  label: string;
  icon: ReactNode;
  // Small green dot, e.g. when the bot is online
  live?: boolean;
}

interface SubTabsProps<T extends string> {
  tabs: SubTab<T>[];
  active: T;
  onChange: (id: T) => void;
}

export function SubTabs<T extends string>({ tabs, active, onChange }: SubTabsProps<T>) {
  return (
    <div className="flex items-center gap-1 p-1 rounded-xl bg-black/20 w-fit">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
            active === tab.id ? "bg-white/10 text-white" : "text-muted-foreground/60 hover:text-foreground"
          }`}
        >
          {tab.icon}
          {tab.label}
          {tab.live && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
        </button>
      ))}
    </div>
  );
}
