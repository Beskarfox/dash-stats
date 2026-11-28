import { useEffect, useMemo, useRef, useState } from "react";
import { filterLogLines } from "@/lib/minecraftLogs";

/**
 * State of the server console: search, pause of the live flow and scroll to the latest line.
 * While paused, the lines shown are frozen on the last ones received before the pause.
 */
export function useLogConsole(logs: string[] | undefined) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isPaused, setIsPaused] = useState(false);
  const [frozenLogs, setFrozenLogs] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastScrolledContent = useRef("");

  // Follow the live flow unless paused
  useEffect(() => {
    if (logs && !isPaused) setFrozenLogs(logs);
  }, [logs, isPaused]);

  const lines = useMemo(() => filterLogLines(frozenLogs, searchTerm), [frozenLogs, searchTerm]);

  // Scroll to the bottom, only when the content actually changed
  useEffect(() => {
    const serialized = frozenLogs.join("\n");
    if (serialized !== lastScrolledContent.current) {
      if (containerRef.current) containerRef.current.scrollTop = containerRef.current.scrollHeight;
      lastScrolledContent.current = serialized;
    }
  }, [frozenLogs]);

  return {
    containerRef,
    lines,
    totalLines: frozenLogs.length,
    searchTerm,
    setSearchTerm,
    isPaused,
    togglePause: () => setIsPaused((paused) => !paused),
  };
}
