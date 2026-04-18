import { GameIcon } from "@/components/GameIcon";
import { TipCard } from "@/components/TipCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useListTips, useRecommendedTips } from "@/hooks/useQueries";
import { useGameStore } from "@/store/useGameStore";
import { GAMES } from "@/types/tip";
import { RefreshCw, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export function RecommendedPage() {
  const [seed, setSeed] = useState(0);
  const { isLoading } = useListTips();
  const recommended = useRecommendedTips(seed);
  const triedTipIds = useGameStore((s) => s.triedTipIds);
  const getTriedCount = useGameStore((s) => s.getTriedCount);
  const { data: allTips = [] } = useListTips();

  const topGame = GAMES.reduce(
    (best, game) => {
      const count = getTriedCount(game.id, allTips);
      return count > best.count ? { game, count } : best;
    },
    { game: GAMES[0], count: 0 },
  );

  const hasActivity = triedTipIds.length > 0;

  return (
    <div
      className="max-w-4xl mx-auto px-4 py-6 space-y-8"
      data-ocid="recommended-page"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold font-display tracking-tight text-foreground">
            <span className="text-glow-magenta">For You</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {hasActivity
              ? "Personalized picks based on your activity"
              : "Start trying tips to get personalized recommendations"}
          </p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="gap-1.5 text-muted-foreground"
          data-ocid="refresh-btn"
          onClick={() => setSeed((s) => s + 1)}
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh
        </Button>
      </motion.div>

      {/* Personalization context */}
      {hasActivity && (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border neon-border-magenta bg-card p-4 flex items-center gap-4"
          data-ocid="personalization-card"
        >
          <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-accent" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-card-foreground">
              Most active:{" "}
              <span className="text-accent">{topGame.game.label}</span>
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {triedTipIds.length} tip{triedTipIds.length !== 1 ? "s" : ""}{" "}
              tried · Showing untried tips weighted by game
            </p>
          </div>
          <GameIcon gameId={topGame.game.id} size="md" />
        </motion.div>
      )}

      {/* Recommendations grid */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4 font-mono flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-accent" />
          Recommended Tips
        </h2>

        {isLoading ? (
          <div
            className="grid sm:grid-cols-2 gap-3"
            data-ocid="recommended-loading"
          >
            {Array.from({ length: 6 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
              <Skeleton key={i} className="h-40 rounded-lg" />
            ))}
          </div>
        ) : recommended.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
            data-ocid="recommended-empty"
          >
            {allTips.length === 0 ? (
              <>
                <div className="text-4xl mb-3">⏳</div>
                <h3 className="text-base font-semibold text-foreground mb-1">
                  No tips available yet
                </h3>
                <p className="text-sm text-muted-foreground">
                  Check back soon — tips are on their way!
                </p>
              </>
            ) : (
              <>
                <div className="text-4xl mb-3">🎯</div>
                <h3 className="text-base font-semibold text-foreground mb-1">
                  You've tried everything!
                </h3>
                <p className="text-sm text-muted-foreground">
                  You've completed all available tips. Check back soon for new
                  content.
                </p>
              </>
            )}
          </motion.div>
        ) : (
          <div
            className="grid sm:grid-cols-2 gap-3"
            data-ocid="recommended-grid"
          >
            {recommended.map((tip, i) => (
              <TipCard key={tip.id} tip={tip} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* Per-game progress */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4 font-mono">
          Game Completion
        </h2>
        <div className="space-y-3" data-ocid="game-completion">
          {GAMES.map((game, i) => {
            const tried = getTriedCount(game.id, allTips);
            const total = allTips.filter((t) => t.gameId === game.id).length;
            const pct = total > 0 ? Math.round((tried / total) * 100) : 0;
            return (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.07 }}
                className="flex items-center gap-3 bg-card border border-border rounded-lg px-4 py-3"
                data-ocid={`completion-${game.id}`}
              >
                <GameIcon gameId={game.id} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold text-card-foreground">
                      {game.label}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      {tried}/{total}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, delay: 0.4 + i * 0.1 }}
                      className="h-full rounded-full bg-primary"
                    />
                  </div>
                </div>
                <span className="text-xs font-bold font-mono text-primary w-10 text-right">
                  {pct}%
                </span>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
