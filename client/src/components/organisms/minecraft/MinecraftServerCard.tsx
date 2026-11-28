import { Sword, Wifi } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PingBars } from "@/components/atoms/PingBars";
import { MinecraftStatus } from "@/types";

const Row = ({ name, children }: { name: string; children: React.ReactNode }) => (
  <div className="flex items-center justify-between py-2 px-3">
    <span className="text-xs font-semibold text-muted-foreground/50">{name}</span>
    {children}
  </div>
);

const valueClass = "text-sm font-medium text-foreground/80 font-mono";

// Identity and health of the Minecraft server: icon, MOTD, players, ping, uptime, version
export const MinecraftServerCard = ({ status }: { status: MinecraftStatus }) => (
  <Card className="relative overflow-hidden glass-card-blended ring-0 bg-card/40 backdrop-blur-xl shadow-xl p-6">
    <div
      className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] pointer-events-none -z-10 transition-all duration-500"
      style={{ backgroundColor: status.online ? "rgba(16, 185, 129, 0.12)" : "rgba(239, 68, 68, 0.12)" }}
    />
    <div className="flex items-start gap-4 mb-3 bg-black/40 p-3 rounded-xl shadow-inner">
      <div className="w-16 h-16 shrink-0 bg-black/60 rounded-md overflow-hidden flex items-center justify-center">
        {status.favicon ? (
          <img src={status.favicon} alt="Server Icon" className="w-full h-full object-cover" />
        ) : (
          <Sword className="h-8 w-8 text-zinc-600" />
        )}
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-center py-0.5">
        <h3 className="font-bold font-mono text-base text-foreground/90 truncate leading-tight mb-1">Minecraft Server</h3>
        <div className="text-xs font-mono text-zinc-300 whitespace-pre-wrap break-words line-clamp-2">
          {status.motd || "A Minecraft Server"}
        </div>
      </div>

      <div className="flex flex-col items-end gap-1.5 shrink-0 pt-0.5">
        <div className="flex items-center gap-2.5">
          <span className="text-[11px] font-bold font-mono text-zinc-400">
            {status.players_online} <span className="font-normal text-zinc-600">/</span> {status.players_max}
          </span>
          <PingBars latencyMs={status.latency_ms} />
        </div>
      </div>
    </div>

    <div className="bg-black/20 rounded-xl py-1">
      <Row name="Statut">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full animate-pulse ${status.online ? "bg-emerald-400" : "bg-rose-500"}`} />
          <span className={`text-sm font-bold ${status.online ? "text-emerald-400" : "text-rose-400"}`}>
            {status.online ? "En ligne" : "Hors ligne"}
          </span>
        </div>
      </Row>
      <Row name="Uptime">
        <span className={valueClass}>{status.online && status.uptime ? status.uptime : "--"}</span>
      </Row>
      <Row name="Version">
        <span className={valueClass}>{status.online && status.version ? status.version : "--"}</span>
      </Row>
      <Row name="Latence">
        <div className={`flex items-center gap-1.5 ${valueClass}`}>
          <Wifi className="h-3.5 w-3.5 text-muted-foreground/45" />
          <span>{status.online && status.latency_ms !== null ? `${status.latency_ms} ms` : "--"}</span>
        </div>
      </Row>
    </div>
  </Card>
);
