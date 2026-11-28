// Pure logic of the server console: parsing and filtering log lines. The colours are chosen by the components.

export type LogLevel = "INFO" | "WARN" | "ERROR" | "FATAL";
export type LogKind = "chat" | "join" | "leave" | "default";

export interface ParsedLogLine {
  time: string;
  // Thread and level as written in the log, e.g. "Server thread/INFO"
  source: string;
  level: LogLevel;
  kind: LogKind;
  message: string;
}

// Standard format: [HH:MM:SS] [thread/LEVEL]: Message
const LOG_LINE = /^\[(\d{2}:\d{2}:\d{2})\]\s+\[([^\]]+)\]:\s+(.*)$/;

/** Parses a line of the server log, or returns null when it does not follow the standard format. */
export const parseLogLine = (line: string): ParsedLogLine | null => {
  const match = line.match(LOG_LINE);
  if (!match) return null;

  const [, time, source, message] = match;
  let level: LogLevel = "INFO";
  if (source.includes("WARN")) level = "WARN";
  if (source.includes("ERROR")) level = "ERROR";
  if (source.includes("FATAL")) level = "FATAL";

  let kind: LogKind = "default";
  if (message.startsWith("<") && message.includes(">")) kind = "chat";
  else if (message.includes("joined the game")) kind = "join";
  else if (message.includes("left the game") || message.includes("lost connection")) kind = "leave";

  return { time, source, level, kind, message };
};

/** Keeps the lines containing the search term, and always hides the "issued server command" lines. */
export const filterLogLines = (lines: string[], searchTerm: string): string[] => {
  const term = searchTerm.toLowerCase();
  return lines.filter((line) => {
    const lower = line.toLowerCase();
    return !lower.includes("issued server command") && lower.includes(term);
  });
};

/** Number of ping bars to light, from 0 (offline) to 4 (fast). */
export const pingBars = (latencyMs: number | null): number => {
  if (latencyMs === null) return 0;
  if (latencyMs < 150) return 4;
  if (latencyMs < 300) return 3;
  if (latencyMs < 600) return 2;
  return 1;
};
