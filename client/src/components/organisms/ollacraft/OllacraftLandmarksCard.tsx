import { Flag } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/atoms/SectionTitle";
import { StatRow } from "@/components/atoms/StatRow";
import { WaypointRow } from "@/components/molecules/WaypointRow";
import { OllacraftStatus } from "@/types";

const strongholdText = (stronghold: OllacraftStatus["stronghold"]) =>
  stronghold?.reached ? "Atteint" : stronghold?.located ? "Localisé" : "Inconnu";

const endPortalText = (endPortal: OllacraftStatus["end_portal"]) =>
  endPortal && endPortal.frame_count > 0 ? `${endPortal.filled_count} / ${endPortal.frame_count}` : "--";

export const OllacraftLandmarksCard = ({ status }: { status: OllacraftStatus }) => (
  <Card className="glass-card-blended ring-0 bg-card/40 backdrop-blur-xl shadow-xl p-6">
    <SectionTitle title="Repères" icon={<Flag className="h-4 w-4 text-violet-400" />} />
    <div className="bg-black/20 rounded-xl py-1 mb-3">
      <StatRow name="Stronghold" value={strongholdText(status.stronghold)} />
      <StatRow name="Portail de l'End" value={endPortalText(status.end_portal)} />
      <StatRow name="Advancements" value={status.unlocked_advancements} />
    </div>
    {status.waypoints.length > 0 ? (
      <ul className="space-y-1.5">
        {status.waypoints.map((waypoint) => (
          <WaypointRow key={waypoint.name} waypoint={waypoint} />
        ))}
      </ul>
    ) : (
      <p className="text-xs font-medium text-muted-foreground/50 text-center py-3">Aucun repère enregistré</p>
    )}
  </Card>
);
