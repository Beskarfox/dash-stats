import { OllacraftWaypoint } from "@/types";

export const WaypointRow = ({ waypoint }: { waypoint: OllacraftWaypoint }) => (
  <li className="flex items-center justify-between p-2 rounded-lg bg-black/10 gap-3">
    <span className="text-xs text-foreground/80 truncate">{waypoint.name.replace(/_/g, " ")}</span>
    <span className="text-[11px] font-mono text-zinc-400 shrink-0">
      {waypoint.x}, {waypoint.y}, {waypoint.z}
    </span>
  </li>
);
