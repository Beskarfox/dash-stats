import { ReactNode } from "react";
import { Card } from "@/components/ui/card";

interface NoticeProps {
  icon?: ReactNode;
  title?: string;
  children: ReactNode;
}

// Full-width message replacing a section: failed to load, offline with nothing to show...
export const Notice = ({ icon, title, children }: NoticeProps) => (
  <Card className="glass-card-blended ring-0 bg-card/40 backdrop-blur-xl shadow-xl p-8 flex flex-col items-center text-center gap-3 text-muted-foreground">
    {icon}
    {title && <h3 className="font-bold text-foreground/90">{title}</h3>}
    <div className="text-xs text-muted-foreground/60 max-w-md">{children}</div>
  </Card>
);
