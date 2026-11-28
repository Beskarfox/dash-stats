import { Card } from "@/components/ui/card";
import { FloatingTip } from "@/components/atoms/FloatingTip";
import { SectionTitle } from "@/components/atoms/SectionTitle";
import { EquipmentRow } from "@/components/molecules/EquipmentRow";
import { SlotGrid } from "@/components/molecules/SlotGrid";
import { useSlotTooltip } from "@/hooks/useSlotTooltip";
import { INVENTORY_SLOT_COUNT, ItemStack, MAIN_SLOT_COUNT } from "@/lib/ollacraft";
import { OllacraftStatus } from "@/types";

interface OllacraftInventoryCardProps {
  slots: (ItemStack | null)[];
  equipment: OllacraftStatus["equipment"];
}

const PANEL = "p-1.5 rounded-lg bg-black/30";

export const OllacraftInventoryCard = ({ slots, equipment }: OllacraftInventoryCardProps) => {
  const { tip, bind } = useSlotTooltip();
  const used = slots.filter(Boolean).length;

  return (
    <Card className="glass-card-blended ring-0 bg-card/40 backdrop-blur-xl shadow-xl p-6">
      <SectionTitle
        title="Inventaire"
        extra={<span className="text-[11px] font-bold font-mono text-zinc-400">{used} / {INVENTORY_SLOT_COUNT}</span>}
      />
      <div className="flex flex-col gap-1">
        {/* Armor and off hand, each in a panel of its own */}
        {equipment && <EquipmentRow equipment={equipment} bind={bind} firstIndex={INVENTORY_SLOT_COUNT} />}
        {/* Like the Minecraft inventory: 3 rows of 9, then the hotbar apart */}
        <div className={PANEL}>
          <SlotGrid stacks={slots.slice(0, MAIN_SLOT_COUNT)} firstIndex={0} bind={bind} />
          <SlotGrid stacks={slots.slice(MAIN_SLOT_COUNT)} firstIndex={MAIN_SLOT_COUNT} bind={bind} className="mt-3" />
        </div>
      </div>
      <FloatingTip tip={tip} />
    </Card>
  );
};
