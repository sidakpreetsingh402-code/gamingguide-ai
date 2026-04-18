import type { Difficulty } from "@/types/tip";
import { getDifficultyLabel } from "@/types/tip";

interface Props {
  difficulty: Difficulty;
  className?: string;
}

const STYLES = {
  Easy: "difficulty-easy border border-green-500/30 bg-green-950/40 px-2 py-0.5 rounded text-xs font-semibold font-mono",
  Medium:
    "difficulty-medium border border-yellow-500/30 bg-yellow-950/40 px-2 py-0.5 rounded text-xs font-semibold font-mono",
  Hard: "difficulty-hard border border-rose-500/30 bg-rose-950/40 px-2 py-0.5 rounded text-xs font-semibold font-mono",
} as const;

export function DifficultyBadge({ difficulty, className = "" }: Props) {
  const label = getDifficultyLabel(difficulty);
  return (
    <span
      className={`${STYLES[label]} ${className}`}
      data-ocid="difficulty-badge"
    >
      {label}
    </span>
  );
}
