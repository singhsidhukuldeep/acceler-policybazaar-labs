// Writes one log line to stderr, in the same format as logs/quotes.log.
// stderr, not stdout: the MCP server uses stdout to talk to Claude.

type Level = "INFO" | "WARN" | "ERROR";
type Fields = Record<string, string | number | boolean>;

export function log(level: Level, event: string, fields: Fields = {}): void {
  if (process.env.VITEST) return; // keep test output clean

  const pairs = Object.entries(fields).map(([key, value]) => `${key}=${value}`);
  console.error([new Date().toISOString(), level.padEnd(5), event, ...pairs].join(" "));
}
