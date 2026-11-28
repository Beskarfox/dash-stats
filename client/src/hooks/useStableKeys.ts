import { useState } from "react";

interface Tracked {
  signatures: string[];
  keys: number[];
  isNew: boolean[];
  nextKey: number;
}

export interface KeyedItem<T> {
  item: T;
  key: number;
  // True for an item that arrived with the last update, so it can be animated in
  isNew: boolean;
}

interface Options {
  // More arrivals than this at once is a replacement of the list (a new search, say), not news: nothing is flagged
  maxNew?: number;
}

const sameList = (a: string[], b: string[]) => a.length === b.length && a.every((signature, index) => signature === b[index]);

// Items arrive at the end and old ones leave from the start. Find how many left by looking for the longest
// part of the previous list that is the beginning of the new one, and give the rest new keys.
const advance = (previous: Tracked, signatures: string[], maxNew: number): Tracked => {
  let dropped = previous.signatures.length;
  for (let offset = 0; offset <= previous.signatures.length; offset += 1) {
    const kept = previous.signatures.slice(offset);
    if (kept.length <= signatures.length && kept.every((signature, index) => signature === signatures[index])) {
      dropped = offset;
      break;
    }
  }

  const keptKeys = previous.keys.slice(dropped);
  const arrivals = signatures.length - keptKeys.length;
  const keys = [...keptKeys, ...Array.from({ length: arrivals }, (_, index) => previous.nextKey + index)];
  const animate = arrivals <= maxNew;
  return {
    signatures,
    keys,
    isNew: keys.map((_, index) => animate && index >= keptKeys.length),
    nextKey: previous.nextKey + arrivals,
  };
};

/**
 * Stable keys for a list that scrolls like a log, so that React keeps existing rows and only the arrivals are new.
 * Without them, keys by position make every row look changed on each update.
 * `signature` must identify an item by its content.
 */
export function useStableKeys<T>(items: T[], signature: (item: T) => string, { maxNew = 20 }: Options = {}): KeyedItem<T>[] {
  const signatures = items.map(signature);
  const [tracked, setTracked] = useState<Tracked>(() => ({
    signatures,
    keys: signatures.map((_, index) => index),
    isNew: signatures.map(() => false),
    nextKey: signatures.length,
  }));

  // Adjusting state while rendering: React re-renders right away with the new state
  if (!sameList(tracked.signatures, signatures)) {
    setTracked(advance(tracked, signatures, maxNew));
  }

  return items.map((item, index) => ({ item, key: tracked.keys[index] ?? index, isNew: tracked.isNew[index] ?? false }));
}
