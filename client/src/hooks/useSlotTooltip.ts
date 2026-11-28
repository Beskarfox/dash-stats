import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

export interface SlotTip {
  index: number;
  // Position on the screen, in pixels (centre of the bubble, top edge)
  x: number;
  y: number;
  text: string;
}

const GAP_BELOW_SLOT = 6;

/**
 * Name bubble of an item slot. A mouse shows it on hover; touch has no hover, so a tap toggles it.
 * It closes when tapping elsewhere or scrolling, since it is positioned on the screen.
 * Spread `bind(index, text)` on every slot and render the returned `tip` once, outside the slots.
 */
export function useSlotTooltip() {
  const [tip, setTip] = useState<SlotTip | null>(null);
  const lastPointerType = useRef("mouse");

  useEffect(() => {
    if (tip === null) return;
    const close = () => setTip(null);
    const closeOnOutsideTap = (event: PointerEvent) => {
      if (!(event.target as HTMLElement).closest("[data-slot]")) close();
    };
    document.addEventListener("pointerdown", closeOnOutsideTap);
    window.addEventListener("scroll", close, true);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideTap);
      window.removeEventListener("scroll", close, true);
    };
  }, [tip]);

  const bind = (index: number, text: string | null) => {
    const open = (element: HTMLElement) => {
      if (!text) return;
      const rect = element.getBoundingClientRect();
      setTip({ index, x: rect.left + rect.width / 2, y: rect.bottom + GAP_BELOW_SLOT, text });
    };

    return {
      "data-slot": true,
      onPointerDown: (event: ReactPointerEvent<HTMLElement>) => {
        lastPointerType.current = event.pointerType;
      },
      onPointerEnter: (event: ReactPointerEvent<HTMLElement>) => {
        if (event.pointerType === "mouse") open(event.currentTarget);
      },
      onPointerLeave: (event: ReactPointerEvent<HTMLElement>) => {
        if (event.pointerType === "mouse") setTip((current) => (current?.index === index ? null : current));
      },
      onClick: (event: React.MouseEvent<HTMLElement>) => {
        // A mouse already showed the bubble on hover: only touch and pen toggle it
        if (lastPointerType.current === "mouse") return;
        if (tip?.index === index) setTip(null);
        else open(event.currentTarget);
      },
    };
  };

  return { tip, bind };
}
