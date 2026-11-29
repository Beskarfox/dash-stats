import { Compass, Drumstick, Heart, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PlayerAvatar } from "@/components/atoms/PlayerAvatar";
import { StatRow } from "@/components/atoms/StatRow";
import { StatusLabel } from "@/components/atoms/StatusLabel";
import { BotState, dimensionName, formatUptime } from "@/lib/ollacraft";
import { OllacraftStatus } from "@/types";

interface OllacraftIdentityCardProps {
  status: OllacraftStatus;
  username: string;
  state: BotState;
}

const GLOW: Record<BotState, string> = {
  offline: "rgba(239, 68, 68, 0.12)",
  active: "rgba(16, 185, 129, 0.12)",
  paused: "rgba(245, 158, 11, 0.12)",
};

const iconValue = (icon: React.ReactNode, text: string) => (
  <span className="inline-flex items-center gap-1.5">
    {icon}
    {text}
  </span>
);

// Who the bot is, whether it is running, and its vitals
export const OllacraftIdentityCard = ({ status, username, state }: OllacraftIdentityCardProps) => (
  <Card className="relative overflow-hidden glass-card-blended ring-0 bg-card/40 backdrop-blur-xl shadow-xl p-6">
    <div
      className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] pointer-events-none -z-10"
      style={{ backgroundColor: GLOW[state] }}
    />
    <div className="flex items-center gap-4 mb-3 bg-black/40 p-3 rounded-xl shadow-inner">
      <div className="w-10 h-10 shrink-0 bg-black/60 rounded-md overflow-hidden flex items-center justify-center">
        <PlayerAvatar username={username} size={32} />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-bold font-mono text-base text-foreground/90 truncate">{username}</h3>
        <div className="mt-1">
          <StatusLabel state={state} />
        </div>
      </div>
    </div>

    <div className="bg-black/20 rounded-xl py-1">
      <StatRow
        name="Vie"
        flashKey={status.health}
        value={iconValue(<Heart className="h-3.5 w-3.5 text-rose-400" />, status.health !== null ? `${Math.round(status.health)} / 20` : "--")}
      />
      <StatRow
        name="Faim"
        flashKey={status.food}
        value={iconValue(<Drumstick className="h-3.5 w-3.5 text-amber-400" />, status.food !== null ? `${Math.round(status.food)} / 20` : "--")}
      />
      <StatRow
        name="Dimension"
        flashKey={status.dimension}
        value={iconValue(<Compass className="h-3.5 w-3.5 text-muted-foreground/45" />, dimensionName(status.dimension))}
      />
      <StatRow
        name="Position"
        flashKey={status.position ? `${status.position.x},${status.position.y},${status.position.z}` : null}
        value={iconValue(
          <MapPin className="h-3.5 w-3.5 text-muted-foreground/45" />,
          status.position ? `${status.position.x}, ${status.position.y}, ${status.position.z}` : "--"
        )}
      />
      <StatRow name="Uptime du bot" value={formatUptime(status.uptime_seconds)} />
    </div>
  </Card>
);
