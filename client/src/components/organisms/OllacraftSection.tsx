import { WifiOff } from "lucide-react";
import { LoadingSpinner } from "@/components/atoms/LoadingSpinner";
import { Notice } from "@/components/molecules/Notice";
import { OfflineBanner } from "@/components/molecules/OfflineBanner";
import { OllacraftActionsCard } from "@/components/organisms/ollacraft/OllacraftActionsCard";
import { OllacraftActivityCard } from "@/components/organisms/ollacraft/OllacraftActivityCard";
import { OllacraftIdentityCard } from "@/components/organisms/ollacraft/OllacraftIdentityCard";
import { OllacraftInventoryCard } from "@/components/organisms/ollacraft/OllacraftInventoryCard";
import { OllacraftLandmarksCard } from "@/components/organisms/ollacraft/OllacraftLandmarksCard";
import { OllacraftObjectiveCard } from "@/components/organisms/ollacraft/OllacraftObjectiveCard";
import { OllacraftProgressCard } from "@/components/organisms/ollacraft/OllacraftProgressCard";
import {
  botState,
  formatAgo,
  groupQuestsByPhase,
  hasNothingToShow,
  questProgress,
  resolveInventorySlots,
  summarizeAiActivity,
} from "@/lib/ollacraft";
import { OllacraftStatus } from "@/types";

interface OllacraftSectionProps {
  status: OllacraftStatus | null;
  loading: boolean;
  // Why the last request failed (HTTP status or network error), shown when no status could be loaded
  fetchError?: string | null;
}

// Container of the Ollama tab: picks what to show (loading, failure, offline, live or last known state),
// computes what the cards display with lib/ollacraft, and lays the cards out. It holds no markup of its own.
export const OllacraftSection = ({ status, loading, fetchError }: OllacraftSectionProps) => {
  if (!status && loading) return <LoadingSpinner />;

  if (!status) {
    return (
      <Notice>
        Impossible de charger le suivi d&apos;Ollama.
        {fetchError && <span className="block mt-1 font-mono text-rose-300/70">{fetchError}</span>}
      </Notice>
    );
  }

  // Offline with nothing ever received: there is no progress to show. Otherwise the last known state stays visible.
  if (hasNothingToShow(status)) {
    return (
      <Notice icon={<WifiOff className="h-8 w-8 text-rose-400/70" />} title="Ollama est hors ligne">
        {status.connected === false && !status.error
          ? "Le bot est lancé mais n'est pas encore connecté au serveur Minecraft."
          : status.error || "L'API du bot est injoignable."}
      </Notice>
    );
  }

  const username = status.username || "Ollama";
  const state = botState(status);

  const activity = <OllacraftActivityCard activity={summarizeAiActivity(status)} />;

  return (
    <div className="flex flex-col gap-6">
      {state === "offline" && <OfflineBanner username={username} lastSeen={formatAgo(status.last_seen)} />}

      {/* On a wide screen: the bot's cards on the left with the AI activity under them, the progress on the right.
          On a narrow one the cards stack in DOM order, so the AI activity comes last. */}
      <div className="grid gap-6 grid-cols-1 xl:grid-cols-3 xl:grid-rows-[auto_1fr]">
        <div className="flex flex-col gap-6 xl:col-start-1 xl:row-start-1">
          <OllacraftIdentityCard status={status} username={username} state={state} />
          <OllacraftObjectiveCard objective={status.objective} />
          <OllacraftInventoryCard slots={resolveInventorySlots(status)} equipment={status.equipment} />
        </div>

        <div className="flex flex-col gap-6 xl:col-start-2 xl:col-span-2 xl:row-start-1 xl:row-span-2">
          <OllacraftProgressCard phases={groupQuestsByPhase(status.quests)} progress={questProgress(status.quests)} />
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            <OllacraftActionsCard actions={status.recent_actions} />
            <OllacraftLandmarksCard status={status} />
          </div>
        </div>

        <div className="xl:col-start-1 xl:row-start-2 xl:self-start">{activity}</div>
      </div>
    </div>
  );
};
