import { ItemSlot } from "@/components/atoms/ItemSlot";
import { ItemStack, stackLabel } from "@/lib/ollacraft";
import { useSlotTooltip } from "@/hooks/useSlotTooltip";
import { OllacraftStatus } from "@/types";

type Equipment = NonNullable<OllacraftStatus["equipment"]>;

interface EquipmentRowProps {
  equipment: Equipment;
  bind: ReturnType<typeof useSlotTooltip>["bind"];
  // Index of the first equipment slot, after the slots of the inventory
  firstIndex: number;
}

const ARMOR_PARTS = ["head", "chest", "legs", "feet"] as const;

// Each group is framed by a 6px shadow instead of padding, so its slots keep exactly the size of the slots of
// the inventory below (same 9 columns, same gaps). The frame is the same colour as the inventory panel.
const GROUP = "grid gap-1 rounded-sm bg-black/30 shadow-[0_0_0_6px_rgba(0,0,0,0.3)]";

// Two separate groups on the 9 columns of the inventory: the armor (helmet to boots) on the left, the off hand on the right
export const EquipmentRow = ({ equipment, bind, firstIndex }: EquipmentRowProps) => {
  const slot = (stack: ItemStack | null, index: number) => (
    <ItemSlot key={index} stack={stack} {...bind(index, stack ? stackLabel(stack) : null)} />
  );

  return (
    <div className="grid grid-cols-9 gap-1 px-1.5 py-1.5">
      <div className={`col-span-4 grid-cols-4 ${GROUP}`}>
        {ARMOR_PARTS.map((part, offset) => slot(equipment[part], firstIndex + offset))}
      </div>
      <div className={`col-start-9 ${GROUP}`}>{slot(equipment.offhand, firstIndex + ARMOR_PARTS.length)}</div>
    </div>
  );
};
