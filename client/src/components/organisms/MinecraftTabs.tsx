import { useState } from "react";
import { Bot, Server } from "lucide-react";
import { SubTab, SubTabs } from "@/components/molecules/SubTabs";
import { MinecraftSection } from "@/components/organisms/MinecraftSection";
import { OllacraftSection } from "@/components/organisms/OllacraftSection";
import { MinecraftStatus, OllacraftStatus } from "@/types";

type MinecraftSubTab = "server" | "ollama";

interface MinecraftTabsProps {
  status: MinecraftStatus | null;
  loading: boolean;
  ollacraft: OllacraftStatus | null;
  ollacraftError?: string | null;
}

// The Minecraft tab: switches between the server and the Ollama bot
export const MinecraftTabs = ({ status, loading, ollacraft, ollacraftError }: MinecraftTabsProps) => {
  const [active, setActive] = useState<MinecraftSubTab>("server");

  const tabs: SubTab<MinecraftSubTab>[] = [
    { id: "server", label: "Serveur", icon: <Server className="h-4 w-4" /> },
    { id: "ollama", label: "Ollama", icon: <Bot className="h-4 w-4" />, live: ollacraft?.online },
  ];

  return (
    <div className="flex flex-col gap-6">
      <SubTabs tabs={tabs} active={active} onChange={setActive} />
      {active === "server" ? (
        <MinecraftSection status={status} loading={loading} />
      ) : (
        <OllacraftSection status={ollacraft} loading={loading} fetchError={ollacraftError} />
      )}
    </div>
  );
};
