import { WifiOff } from "lucide-react";
import { Card } from "@/components/ui/card";

interface OfflineBannerProps {
  username: string;
  // How long ago the last data was received ("3 h"), null when unknown
  lastSeen: string | null;
}

export const OfflineBanner = ({ username, lastSeen }: OfflineBannerProps) => (
  <Card className="xl:col-span-3 glass-card-blended ring-0 bg-rose-500/10 backdrop-blur-xl shadow-xl px-5 py-3.5 flex-row items-center gap-3">
    <WifiOff className="h-4 w-4 text-rose-400 shrink-0" />
    <p className="text-sm text-rose-200/90">
      <span className="font-bold">{username} est hors ligne.</span>{" "}
      {lastSeen ? `Dernières données reçues il y a ${lastSeen}.` : "Voici les dernières données reçues."}
    </p>
  </Card>
);
