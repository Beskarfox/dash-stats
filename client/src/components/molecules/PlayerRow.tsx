import { PlayerAvatar } from "@/components/atoms/PlayerAvatar";

export const PlayerRow = ({ name }: { name: string }) => (
  <div className="flex items-center gap-3 p-2.5 rounded-xl bg-black/10 hover:bg-black/20 transition-all duration-150 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-left-2 duration-300">
    <div className="h-8 w-8 rounded-lg overflow-hidden shrink-0 bg-black/40 flex items-center justify-center">
      <PlayerAvatar username={name} size={32} />
    </div>
    <div className="min-w-0 flex-1">
      <span className="text-sm font-semibold text-foreground/90 truncate block">{name}</span>
    </div>
  </div>
);
