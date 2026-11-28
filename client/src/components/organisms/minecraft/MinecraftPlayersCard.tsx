import { Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PlayerRow } from "@/components/molecules/PlayerRow";
import { MinecraftStatus } from "@/types";

export const MinecraftPlayersCard = ({ status }: { status: MinecraftStatus }) => (
  <Card className="flex-1 glass-card-blended ring-0 bg-card/40 backdrop-blur-xl shadow-xl p-6 flex flex-col">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2 text-foreground/90 font-bold">
        <Users className="h-4 w-4 text-violet-400" />
        <span>Joueurs connectés</span>
      </div>
      <span className="text-[11px] font-bold font-mono text-zinc-400">
        {status.players_online} <span className="font-normal text-zinc-600">/</span> {status.players_max}
      </span>
    </div>

    <div className="flex-1 overflow-y-auto max-h-[300px] xl:max-h-[none] space-y-2.5 pr-1.5 custom-scrollbar min-h-[150px]">
      {status.online && status.players_online > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2">
          {status.players_list
            .slice()
            .sort((a, b) => a.localeCompare(b))
            .map((player) => (
              <PlayerRow key={player} name={player} />
            ))}
        </div>
      ) : (
        <div className="h-full flex flex-col items-center justify-center text-center p-6 text-muted-foreground/50 gap-2">
          <Users className="h-8 w-8 opacity-25" />
          <p className="text-xs font-medium">Aucun joueur connecté actuellement</p>
        </div>
      )}
    </div>
  </Card>
);
