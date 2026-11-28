import { ItemSlot } from "@/components/atoms/ItemSlot";
import { ItemStack, stackLabel } from "@/lib/ollacraft";
import { useSlotTooltip } from "@/hooks/useSlotTooltip";

interface SlotGridProps {
  stacks: (ItemStack | null)[];
  // Index of the first stack among all the slots, so every slot of the inventory has a distinct index
  firstIndex: number;
  // From useSlotTooltip, shared by all the grids of an inventory so a single bubble is open at a time
  bind: ReturnType<typeof useSlotTooltip>["bind"];
  className?: string;
}

// Panel of item slots in rows of 9, like the Minecraft inventory
export const SlotGrid = ({ stacks, firstIndex, bind, className = "" }: SlotGridProps) => (
  <div className={`grid grid-cols-9 gap-1 ${className}`}>
    {stacks.map((stack, offset) => (
      <ItemSlot key={firstIndex + offset} stack={stack} {...bind(firstIndex + offset, stack ? stackLabel(stack) : null)} />
    ))}
  </div>
);
