import { ComponentProps } from "react";
import { ItemIcon } from "@/components/atoms/ItemIcon";
import { useChangeFlash } from "@/hooks/useChangeFlash";
import { durabilityBar, ItemStack } from "@/lib/ollacraft";

interface ItemSlotProps extends ComponentProps<"div"> {
  // null for an empty slot
  stack: ItemStack | null;
}

// One square of an inventory. The pointer handlers of the name bubble are passed in as regular div props.
export const ItemSlot = ({ stack, ...props }: ItemSlotProps) => {
  const bar = durabilityBar(stack?.durability);
  // Fades back in when what the slot holds, how many, or how worn it is, changes
  const flash = useChangeFlash(stack ? `${stack.name}:${stack.count}:${stack.durability?.used ?? ""}` : "");

  return (
    <div
      {...props}
      className={`relative aspect-square rounded-[3px] bg-white/10 border border-black/40 shadow-inner flex items-center justify-center ${stack ? "cursor-pointer" : ""} ${flash}`}
    >
      {stack && (
        <>
          <ItemIcon id={stack.name} size={24} />
          {stack.count > 1 && (
            <span
              className="absolute bottom-0 right-0.5 text-[10px] leading-none font-bold font-mono text-white"
              style={{ textShadow: "1px 1px 0 #1f1f1f" }}
            >
              {stack.count}
            </span>
          )}
          {/* Durability of a damaged tool, like the bar of the game */}
          {bar && (
            <div className="absolute bottom-[2px] left-[2px] right-[2px] h-[3px] bg-black/70 overflow-hidden">
              <div className="h-full transition-[width,background-color] duration-500" style={{ width: `${bar.percent}%`, backgroundColor: bar.color }} />
            </div>
          )}
        </>
      )}
    </div>
  );
};
