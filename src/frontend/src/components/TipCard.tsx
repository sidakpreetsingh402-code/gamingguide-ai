import { DifficultyBadge } from "@/components/DifficultyBadge";
import { GameIcon } from "@/components/GameIcon";
import { Button } from "@/components/ui/button";
import { useMarkTipTried } from "@/hooks/useQueries";
import { useGameStore } from "@/store/useGameStore";
import { getGameMeta } from "@/types/tip";
import type { TipPublic } from "@/types/tip";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, ChevronRight, Circle } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

interface Props {
  tip: TipPublic;
  index?: number;
  showGame?: boolean;
}

export function TipCard({ tip, index = 0, showGame = true }: Props) {
  const isTriedId = useGameStore((s) => s.isTriedId);
  const tried = isTriedId(tip.id);
  const { mutate: toggleTried, isPending } = useMarkTipTried();
  const game = getGameMeta(tip.gameId);

  const handleTried = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleTried(tip.id, {
      onSuccess: ({ tried: nowTried }) => {
        if (nowTried) {
          toast.success("Marked as tried! 🎯", {
            description: tip.title,
            duration: 3000,
          });
        } else {
          toast.info("Unmarked tip", {
            description: tip.title,
            duration: 2000,
          });
        }
      },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.07 }}
      className={`group relative rounded-lg border bg-card transition-smooth hover:border-primary/50 overflow-hidden ${tried ? "border-accent/40 neon-border-magenta" : "border-border"}`}
      data-ocid="tip-card"
    >
      {tried && (
        <div className="absolute inset-0 bg-accent/5 pointer-events-none" />
      )}
      <div className="p-4 flex flex-col gap-3">
        {/* Header row */}
        <div className="flex items-start gap-3">
          {showGame && <GameIcon gameId={tip.gameId} size="sm" />}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              {showGame && (
                <span className="text-xs text-muted-foreground font-mono uppercase tracking-wide">
                  {game.label}
                </span>
              )}
              <DifficultyBadge difficulty={tip.difficulty} />
            </div>
            <h3 className="text-sm font-semibold text-card-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
              {tip.title}
            </h3>
          </div>
        </div>

        {/* AI Summary */}
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 font-mono">
          {tip.aiSummary}
        </p>

        {/* Tags */}
        {tip.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {tip.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs px-1.5 py-0.5 rounded bg-muted/60 text-muted-foreground border border-border font-mono"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 pt-1 border-t border-border/50">
          <Button
            variant="ghost"
            size="sm"
            className={`text-xs gap-1.5 transition-smooth h-7 px-2 ${
              tried
                ? "text-accent-foreground bg-accent/20 hover:bg-accent/30"
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={handleTried}
            disabled={isPending}
            data-ocid="mark-tried-btn"
            aria-label={tried ? "Unmark as tried" : "Mark as tried"}
          >
            {tried ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
            ) : (
              <Circle className="w-3.5 h-3.5" />
            )}
            {tried ? "Tried!" : "Mark tried"}
          </Button>

          <Link
            to="/tips/$id"
            params={{ id: tip.id }}
            className="ml-auto flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
            data-ocid="tip-detail-link"
          >
            Details
            <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
