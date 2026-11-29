import { OllacraftDurability, OllacraftQuest, OllacraftStatus } from "@/types";
import { itemName } from "@/lib/minecraftAssets";

// Pure logic of the Ollama tab: no React, no markup. The components only display what these functions compute.

export interface ItemStack {
  name: string;
  count: number;
  // Only for tools and armor
  durability?: OllacraftDurability | null;
}

export interface QuestPhase {
  id: string;
  label: string;
  // Tailwind classes of the phase colour
  bar: string;
  text: string;
  quests: string[];
}

export interface PhaseProgress extends QuestPhase {
  items: OllacraftQuest[];
  done: number;
  // Share of the phase's quests that are finished, 0 to 100
  percent: number;
}

// The quest chain split by the world it is played in (quests the dashboard does not know land in the last phase)
export const QUEST_PHASES: QuestPhase[] = [
  {
    id: "overworld",
    label: "Overworld",
    // A muted emerald: less green and less saturated than the Tailwind emerald next to the other two worlds
    bar: "bg-[#33cc99]",
    text: "text-[#7cdebe]",
    quests: [
      "wooden_pickaxe", "cobblestone", "stone_pickaxe", "furnace", "raw_iron", "iron_ingot", "iron_pickaxe",
      "iron_sword", "shield", "iron_helmet", "iron_chestplate", "iron_leggings", "iron_boots", "bucket",
      "water_bucket", "flint_and_steel", "bed",
    ],
  },
  {
    id: "nether",
    label: "Nether",
    bar: "bg-rose-400",
    text: "text-rose-300",
    quests: ["nether_portal", "blaze_rod", "blaze_powder", "ender_pearl", "ender_eye"],
  },
  {
    id: "end",
    label: "End",
    bar: "bg-violet-400",
    text: "text-violet-300",
    quests: ["bow", "arrow", "end_bed", "stronghold", "end_portal", "ender_dragon"],
  },
];

// Names for the quest stages that are not items of the resource pack (everything else is named by the pack)
const STAGE_NAMES: Record<string, string> = {
  bed: "Bed",
  end_bed: "End Bed",
  nether_portal: "Nether Portal",
  stronghold: "Stronghold",
  end_portal: "End Portal",
  ender_dragon: "Ender Dragon",
};

const DIMENSION_NAMES: Record<string, string> = {
  overworld: "Overworld",
  the_nether: "Nether",
  the_end: "End",
};

export const INVENTORY_SLOT_COUNT = 36;
// Slots of the main inventory, before the hotbar
export const MAIN_SLOT_COUNT = 27;
const MAX_STACK = 64;

/** Name of a quest stage that is not an item, then the name from the resource pack, then the identifier. */
export const displayName = (id: string | null | undefined): string =>
  id ? STAGE_NAMES[id] || itemName(id) || id.replace(/_/g, " ") : "--";

export const dimensionName = (dimension: string | null): string =>
  dimension ? DIMENSION_NAMES[dimension] || dimension : "--";

export const formatUptime = (seconds: number | null): string => {
  if (seconds === null) return "--";
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (days > 0) return `${days}j ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}min`;
  return `${minutes}min`;
};

/** How long ago an ISO date was, as a short French phrase ("12 min", "3 h"), or null when it cannot be read. */
export const formatAgo = (iso: string | null | undefined, now: number = Date.now()): string | null => {
  if (!iso) return null;
  const time = new Date(iso).getTime();
  if (Number.isNaN(time)) return null;
  const seconds = Math.max(0, Math.round((now - time) / 1000));
  if (seconds < 90) return "quelques secondes";
  const minutes = Math.round(seconds / 60);
  if (minutes < 90) return `${minutes} min`;
  const hours = Math.round(minutes / 60);
  if (hours < 48) return `${hours} h`;
  return `${Math.round(hours / 24)} j`;
};

/** Text of a count shown after a name: nothing for a single item ("x1" is never displayed). */
export const countSuffix = (count: number): string => (count > 1 ? ` x${count}` : "");

/** Text of an item stack in its name bubble: "Oak Log x4", "Oak Log" for a single item, and for a tool its durability on a second line. */
export const stackLabel = (stack: ItemStack): string => {
  const name = `${displayName(stack.name)}${countSuffix(stack.count)}`;
  if (!stack.durability) return name;
  return `${name}\nDurability: ${stack.durability.max - stack.durability.used} / ${stack.durability.max}`;
};

export interface DurabilityBar {
  // Share of the durability left, 0 to 100
  percent: number;
  color: string;
}

/** Durability bar of a damaged tool: none for an undamaged one, from green through yellow to red as it wears out, with the hue of the game's own bar. */
export const durabilityBar = (durability: OllacraftDurability | null | undefined): DurabilityBar | null => {
  if (!durability || durability.max <= 0 || durability.used <= 0) return null;
  const left = Math.min(1, Math.max(0, 1 - durability.used / durability.max));
  return { percent: Math.round(left * 100), color: `hsl(${Math.round(left * 120)} 100% 50%)` };
};

/** Groups the quests by world and computes the progress of each. */
export const groupQuestsByPhase = (quests: OllacraftQuest[]): PhaseProgress[] =>
  QUEST_PHASES.map((phase, index) => {
    const isLast = index === QUEST_PHASES.length - 1;
    const items = quests.filter(
      (quest) => phase.quests.includes(quest.id) || (isLast && !QUEST_PHASES.some((other) => other.quests.includes(quest.id)))
    );
    const done = items.filter((quest) => quest.done).length;
    return { ...phase, items, done, percent: items.length > 0 ? Math.round((done / items.length) * 100) : 0 };
  });

/**
 * The 36 slots of the player inventory: 3 rows of 9, then the hotbar. Bots older than the slot report only send
 * totals per item: those are split into stacks of 64 and laid out in the same grid.
 */
export const resolveInventorySlots = (status: OllacraftStatus): (ItemStack | null)[] => {
  if (status.inventory_slots?.length === INVENTORY_SLOT_COUNT) return status.inventory_slots;

  const stacks = Object.entries(status.inventory)
    .sort((a, b) => b[1] - a[1])
    .flatMap(([name, count]) =>
      Array.from({ length: Math.ceil(count / MAX_STACK) }, (_, index) => ({
        name,
        count: Math.min(MAX_STACK, count - index * MAX_STACK),
      }))
    );
  return Array.from({ length: INVENTORY_SLOT_COUNT }, (_, index) => stacks[index] ?? null);
};

export interface AiActivity {
  deterministicDecisions: number;
  llmDecisions: number;
  // Share of the decisions that needed the model, 0 to 100
  llmPercent: number;
  recoveries: number;
  tokens: number;
}

export const summarizeAiActivity = (status: OllacraftStatus): AiActivity => {
  const deterministicDecisions = status.metrics.deterministicDecisions || 0;
  const llmDecisions = status.metrics.llmDecisions || 0;
  const decisions = deterministicDecisions + llmDecisions;
  return {
    deterministicDecisions,
    llmDecisions,
    llmPercent: decisions > 0 ? Math.round((llmDecisions / decisions) * 100) : 0,
    recoveries: status.metrics.recoveries || 0,
    tokens: status.tokens.totalTokens || 0,
  };
};

export type BotState = "offline" | "active" | "paused";

export const botState = (status: OllacraftStatus): BotState => (!status.online ? "offline" : status.running ? "active" : "paused");

export interface QuestProgress {
  done: number;
  total: number;
  percent: number;
}

export const questProgress = (quests: OllacraftQuest[]): QuestProgress => {
  const done = quests.filter((quest) => quest.done).length;
  return { done, total: quests.length, percent: quests.length > 0 ? Math.round((done / quests.length) * 100) : 0 };
};

/** True when there is nothing to show: the bot is offline and no status was ever received from it. */
export const hasNothingToShow = (status: OllacraftStatus): boolean => !status.online && status.quests.length === 0;
