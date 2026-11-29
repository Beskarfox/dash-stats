import { useCallback, useEffect, useState } from "react";
import { metricsService } from "@/services/api";
import { MinecraftStatus, OllacraftStatus } from "@/types";

const POLL_INTERVAL_MS = 5000;

interface MinecraftData {
  server: MinecraftStatus | null;
  ollacraft: OllacraftStatus | null;
  // Why the last request for the bot failed (HTTP status or network error), null when it worked
  ollacraftError: string | null;
}

const errorText = (error: { response?: { status?: number }; message?: string }) =>
  error?.response?.status ? `HTTP ${error.response.status}` : error?.message || "Erreur réseau";

/**
 * Data of the Minecraft tab: the server status and the ollaCraft bot status, fetched together
 * and refreshed every few seconds while the tab is active.
 */
export function useMinecraftData(active: boolean) {
  const [data, setData] = useState<MinecraftData>({ server: null, ollacraft: null, ollacraftError: null });
  const [hasLoaded, setHasLoaded] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const [server, bot] = await Promise.all([
        metricsService.getMinecraftStatus(),
        // The bot being unreachable must never break the server tab
        metricsService.getOllacraftStatus().then(
          (value) => ({ value, error: null as string | null }),
          (error) => ({ value: null, error: errorText(error) })
        ),
      ]);
      // Keep the last known bot status when its request fails, instead of blanking the tab
      setData((previous) => ({ server, ollacraft: bot.value ?? previous.ollacraft, ollacraftError: bot.error }));
    } catch (error) {
      console.error("Failed to fetch Minecraft status:", error);
    } finally {
      setHasLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!active) return;
    refresh();
    const timer = setInterval(refresh, POLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [active, refresh]);

  return { ...data, loading: active && !hasLoaded, refresh };
}
