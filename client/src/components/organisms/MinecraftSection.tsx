import { LoadingSpinner } from "@/components/atoms/LoadingSpinner";
import { Notice } from "@/components/molecules/Notice";
import { MinecraftConsoleCard } from "@/components/organisms/minecraft/MinecraftConsoleCard";
import { MinecraftPlayersCard } from "@/components/organisms/minecraft/MinecraftPlayersCard";
import { MinecraftServerCard } from "@/components/organisms/minecraft/MinecraftServerCard";
import { useLogConsole } from "@/hooks/useLogConsole";
import { MinecraftStatus } from "@/types";

interface MinecraftSectionProps {
  status: MinecraftStatus | null;
  loading: boolean;
}

// Container of the Server tab: the status and players on the left, the console on the right
export const MinecraftSection = ({ status, loading }: MinecraftSectionProps) => {
  const logConsole = useLogConsole(status?.logs);

  if (!status && loading) return <LoadingSpinner />;
  if (!status) return <Notice>Impossible de charger les statistiques Minecraft.</Notice>;

  return (
    <div className="grid gap-6 grid-cols-1 xl:grid-cols-3 xl:h-[75vh] min-h-[500px]">
      <div className="xl:col-span-1 flex flex-col gap-6">
        <MinecraftServerCard status={status} />
        <MinecraftPlayersCard status={status} />
      </div>
      <div className="xl:col-span-2 flex">
        <MinecraftConsoleCard console={logConsole} />
      </div>
    </div>
  );
};
