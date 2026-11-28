import { useState } from "react";

type Flashable = string | number | boolean | null | undefined;

/**
 * Class to put on an element so that it fades back in when `value` changes (never on the first render).
 * The two animation names alternate on each change, which restarts the animation without remounting the element.
 * It is skipped for people who asked for reduced motion.
 */
export function useChangeFlash(value: Flashable): string {
  const [seen, setSeen] = useState(value);
  const [changes, setChanges] = useState(0);

  // Adjusting state while rendering: React re-renders right away with the new state, no effect needed
  if (!Object.is(seen, value)) {
    setSeen(value);
    setChanges((count) => count + 1);
  }

  if (changes === 0) return "";
  return changes % 2 === 1 ? "motion-safe:animate-update-a" : "motion-safe:animate-update-b";
}
