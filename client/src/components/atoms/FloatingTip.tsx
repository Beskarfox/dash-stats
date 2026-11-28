import { createPortal } from "react-dom";
import { SlotTip } from "@/hooks/useSlotTooltip";

const EDGE_MARGIN = 80;

// Drawn in a portal, outside the cards: a backdrop blur does not work inside another element that already has one
export const FloatingTip = ({ tip }: { tip: SlotTip | null }) => {
  if (!tip || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="tooltip"
      style={{ left: Math.min(Math.max(tip.x, EDGE_MARGIN), window.innerWidth - EDGE_MARGIN), top: tip.y }}
      className="fixed z-50 -translate-x-1/2 pointer-events-none whitespace-pre px-2 py-1 rounded-md bg-black/55 backdrop-blur-md border border-white/10 text-xs font-medium text-white shadow-lg"
    >
      {tip.text}
    </div>,
    document.body
  );
};
