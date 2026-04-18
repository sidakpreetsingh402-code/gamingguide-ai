import { DifficultyBadge } from "@/components/DifficultyBadge";
import { GameIcon } from "@/components/GameIcon";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useMarkTipTried, useTip } from "@/hooks/useQueries";
import { useGameStore } from "@/store/useGameStore";
import { getGameMeta } from "@/types/tip";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  Tag,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

export function TipDetailPage() {
  const { id } = useParams({ from: "/tips/$id" });
  const { data: tip, isLoading } = useTip(id);
  const isTriedId = useGameStore((s) => s.isTriedId);
  const tried = isTriedId(id);
  const { mutate: toggleTried, isPending } = useMarkTipTried();

  const handleTried = () => {
    toggleTried(id, {
      onSuccess: ({ tried: nowTried }) => {
        if (nowTried) {
          toast.success("Tip marked as tried! 🎯", { duration: 3000 });
        } else {
          toast.info("Tip unmarked", { duration: 2000 });
        }
      },
    });
  };

  if (isLoading) {
    return (
      <div
        className="max-w-2xl mx-auto px-4 py-6 space-y-4"
        data-ocid="tip-detail-loading"
      >
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-20 w-full" />
      </div>
    );
  }

  if (!tip) {
    return (
      <div
        className="max-w-2xl mx-auto px-4 py-16 text-center"
        data-ocid="tip-not-found"
      >
        <div className="text-4xl mb-3">🎮</div>
        <h2 className="text-lg font-semibold text-foreground mb-2">
          Tip not found
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
          This tip may have been removed or the link is incorrect.
        </p>
        <Link to="/search" className="text-primary hover:underline text-sm">
          Browse all tips →
        </Link>
      </div>
    );
  }

  const game = getGameMeta(tip.gameId);
  const createdDate = new Date(Number(tip.createdAt)).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    },
  );

  return (
    <div
      className="max-w-2xl mx-auto px-4 py-6 space-y-6"
      data-ocid="tip-detail-page"
    >
      {/* Back nav */}
      <Link
        to="/search"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors group"
        data-ocid="back-link"
      >
        <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
        Back to Search
      </Link>

      {/* Main card */}
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className={
          tried
            ? "rounded-xl border bg-card p-6 space-y-5 neon-border-magenta"
            : "rounded-xl border bg-card p-6 space-y-5 neon-border-cyan"
        }
        data-ocid="tip-detail-card"
      >
        {/* Game + difficulty */}
        <div className="flex items-center gap-3 flex-wrap">
          <GameIcon gameId={tip.gameId} size="md" />
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
              {game.label}
            </p>
            <DifficultyBadge difficulty={tip.difficulty} />
          </div>
          {tried && (
            <span className="ml-auto flex items-center gap-1 text-xs text-accent font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              Tried!
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold font-display tracking-tight text-card-foreground leading-snug">
          {tip.title}
        </h1>

        {/* AI Summary */}
        <div className="rounded-lg bg-primary/5 border border-primary/20 p-4 space-y-1">
          <p className="text-xs font-semibold text-primary uppercase tracking-widest font-mono mb-2">
            ⚡ AI Summary
          </p>
          <p className="text-sm text-card-foreground/90 font-mono leading-relaxed">
            {tip.aiSummary}
          </p>
        </div>

        {/* Full description */}
        <div className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground font-mono">
            Full Guide
          </h2>
          <p className="text-sm text-card-foreground leading-relaxed">
            {tip.description}
          </p>
        </div>

        {/* Tags */}
        {tip.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 items-center">
            <Tag className="w-3.5 h-3.5 text-muted-foreground" />
            {tip.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-full bg-muted/60 text-muted-foreground border border-border font-mono"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Meta */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground font-mono border-t border-border pt-4">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {createdDate}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            {tip.triedCount.toString()} tried
          </span>
        </div>

        {/* CTA */}
        <Button
          onClick={handleTried}
          disabled={isPending}
          className={
            tried
              ? "w-full gap-2 h-10 font-semibold transition-smooth bg-accent/20 hover:bg-accent/30 text-accent border border-accent/40"
              : "w-full gap-2 h-10 font-semibold transition-smooth bg-primary hover:bg-primary/90 text-primary-foreground glow-cyan"
          }
          data-ocid="mark-tried-detail-btn"
        >
          {tried ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              Tried — click to undo
            </>
          ) : (
            <>
              <Circle className="w-4 h-4" />
              Mark as Tried
            </>
          )}
        </Button>
      </motion.article>
    </div>
  );
}
