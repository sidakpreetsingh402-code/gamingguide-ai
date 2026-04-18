// Difficulty matches the backend Candid enum — plain string values
export type Difficulty = "Easy" | "Medium" | "Hard";

export type GameId =
  | "roblox"
  | "minecraft"
  | "among-us"
  | "valorant"
  | "fortnite";

export interface TipPublic {
  id: string;
  gameId: string;
  title: string;
  description: string;
  aiSummary: string;
  difficulty: Difficulty;
  tags: string[];
  createdAt: bigint;
  triedCount: bigint;
}

export interface GameMeta {
  id: GameId;
  label: string;
  emoji: string;
  color: string;
  glowClass: string;
}

export const GAMES: GameMeta[] = [
  {
    id: "roblox",
    label: "Roblox",
    emoji: "🟥",
    color: "oklch(0.62 0.22 20)",
    glowClass: "glow-roblox",
  },
  {
    id: "minecraft",
    label: "Minecraft",
    emoji: "🟩",
    color: "oklch(0.62 0.2 130)",
    glowClass: "glow-minecraft",
  },
  {
    id: "among-us",
    label: "Among Us",
    emoji: "🔴",
    color: "oklch(0.58 0.24 25)",
    glowClass: "glow-among",
  },
  {
    id: "valorant",
    label: "Valorant",
    emoji: "🔫",
    color: "oklch(0.62 0.22 20)",
    glowClass: "glow-valorant",
  },
  {
    id: "fortnite",
    label: "Fortnite",
    emoji: "⚡",
    color: "oklch(0.7 0.22 80)",
    glowClass: "glow-fortnite",
  },
];

/**
 * Returns the human-readable difficulty label.
 * Handles both the new plain-string enum and legacy Candid variant objects
 * so existing persisted data or backend edge cases don't crash.
 */
export function getDifficultyLabel(
  d: Difficulty | unknown,
): "Easy" | "Medium" | "Hard" {
  if (typeof d === "string") {
    if (d === "Easy" || d === "Medium" || d === "Hard") return d;
    // Legacy candid-style strings: "#Easy", "#Medium", "#Hard"
    if (d === "#Easy") return "Easy";
    if (d === "#Medium") return "Medium";
    if (d === "#Hard") return "Hard";
  }
  // Legacy Candid variant objects: { "#Easy": null }
  if (typeof d === "object" && d !== null) {
    if ("#Easy" in (d as object)) return "Easy";
    if ("#Medium" in (d as object)) return "Medium";
    if ("#Hard" in (d as object)) return "Hard";
  }
  return "Easy";
}

export function getGameMeta(gameId: string): GameMeta {
  return GAMES.find((g) => g.id === gameId) ?? GAMES[0];
}
