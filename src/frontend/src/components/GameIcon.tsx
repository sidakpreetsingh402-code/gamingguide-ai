import type { GameId } from "@/types/tip";

interface Props {
  gameId: GameId | string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const GAME_CONFIG: Record<
  string,
  { icon: string; label: string; bg: string; border: string }
> = {
  roblox: {
    icon: "⬛",
    label: "Roblox",
    bg: "bg-red-950/40",
    border: "border-red-500/40",
  },
  minecraft: {
    icon: "⛏️",
    label: "Minecraft",
    bg: "bg-green-950/40",
    border: "border-green-500/40",
  },
  "among-us": {
    icon: "🫘",
    label: "Among Us",
    bg: "bg-red-950/40",
    border: "border-orange-500/40",
  },
  valorant: {
    icon: "🔫",
    label: "Valorant",
    bg: "bg-rose-950/40",
    border: "border-rose-500/40",
  },
  fortnite: {
    icon: "⚡",
    label: "Fortnite",
    bg: "bg-yellow-950/40",
    border: "border-yellow-500/40",
  },
};

const SIZE_MAP = {
  sm: "w-7 h-7 text-sm",
  md: "w-10 h-10 text-lg",
  lg: "w-14 h-14 text-2xl",
};

export function GameIcon({ gameId, size = "md", className = "" }: Props) {
  const config = GAME_CONFIG[gameId] ?? {
    icon: "🎮",
    label: gameId,
    bg: "bg-muted",
    border: "border-border",
  };
  const sizeClass = SIZE_MAP[size];

  return (
    <div
      className={`${sizeClass} rounded-md border ${config.bg} ${config.border} flex items-center justify-center shrink-0 ${className}`}
      aria-label={config.label}
      title={config.label}
    >
      <span role="img" aria-hidden="true">
        {config.icon}
      </span>
    </div>
  );
}
