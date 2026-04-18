import { GameIcon } from "@/components/GameIcon";
import { TipCard } from "@/components/TipCard";
import { UpgradeModal } from "@/components/UpgradeModal";
import { Skeleton } from "@/components/ui/skeleton";
import { useListTips, useSetPremiumStatus } from "@/hooks/useQueries";
import { useGameStore } from "@/store/useGameStore";
import { GAMES } from "@/types/tip";
import type { GameId } from "@/types/tip";
import { Link } from "@tanstack/react-router";
import { Crown, Flame, TrendingUp, Trophy, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const STAT_COLORS: Record<GameId, string> = {
  roblox: "oklch(0.62 0.22 20)",
  minecraft: "oklch(0.62 0.2 130)",
  "among-us": "oklch(0.58 0.24 25)",
  valorant: "oklch(0.62 0.22 20)",
  fortnite: "oklch(0.7 0.22 80)",
};

export function DashboardPage() {
  const { data: allTips = [], isLoading } = useListTips();
  const triedTipIds = useGameStore((s) => s.triedTipIds);
  const getTriedCount = useGameStore((s) => s.getTriedCount);
  const [activeGame, setActiveGame] = useState<GameId | "all">("all");
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const { mutate: applyPremium } = useSetPremiumStatus();

  // Handle ?upgraded=true return from Stripe
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("upgraded") === "true") {
      applyPremium(true, {
        onSuccess: () => {
          toast.success("You are now a Premium member! 🎉", {
            description:
              "All premium features are now unlocked on your account.",
            duration: 6000,
          });
        },
        onError: () => {
          toast.error("Payment received, but upgrade failed to apply.", {
            description: "Please contact support with your payment receipt.",
            duration: 8000,
          });
        },
      });
      // Clean the URL without reloading
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, [applyPremium]);

  const totalTried = triedTipIds.length;
  const totalTips = allTips.length;
  const streakDays = Math.min(Math.ceil(totalTried / 2), 99);

  const displayedTips =
    activeGame === "all"
      ? allTips.slice(0, 6)
      : allTips.filter((t) => t.gameId === activeGame).slice(0, 6);

  return (
    <div
      className="max-w-7xl mx-auto px-4 py-6 space-y-8"
      data-ocid="dashboard-page"
    >
      {/* Overview banner */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-lg border border-border bg-card px-5 py-4 flex items-center justify-between gap-4 flex-wrap"
        data-ocid="overview-banner"
      >
        <div>
          <h1 className="text-lg font-bold font-display tracking-tight text-foreground">
            Welcome to <span className="text-glow-cyan">GamingGuide</span>
            <span className="text-glow-magenta">.ai</span>
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            AI-powered tips for Roblox, Minecraft, Among Us, Valorant & Fortnite
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/25 shrink-0">
          <span className="text-accent text-xs font-bold font-mono uppercase tracking-widest">
            Made by Bombastic Team
          </span>
        </div>
        <button
          type="button"
          onClick={() => setUpgradeOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold font-mono border border-accent/50 bg-accent/10 text-accent hover:bg-accent/20 transition-smooth neon-border-magenta shrink-0"
          data-ocid="dashboard-upgrade-btn"
          aria-label="Upgrade to Premium"
        >
          <Crown className="w-3.5 h-3.5" />
          ₹50 Premium
        </button>
      </motion.div>
      <UpgradeModal open={upgradeOpen} onOpenChange={setUpgradeOpen} />
      {/* Stats bar */}
      <motion.section
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
        data-ocid="stats-grid"
      >
        {[
          {
            icon: Flame,
            label: "Day Streak",
            value: streakDays,
            sub: "keep it up!",
            color: "text-accent",
            glow: "glow-magenta",
          },
          {
            icon: Trophy,
            label: "Tips Tried",
            value: totalTried,
            sub: `of ${totalTips} total`,
            color: "text-primary",
            glow: "glow-cyan",
          },
          {
            icon: TrendingUp,
            label: "Completion",
            value:
              totalTips > 0
                ? `${Math.round((totalTried / totalTips) * 100)}%`
                : "0%",
            sub: "overall progress",
            color: "text-chart-3",
            glow: "",
          },
          {
            icon: Zap,
            label: "Games Active",
            value: GAMES.filter((g) => getTriedCount(g.id, allTips) > 0).length,
            sub: `of ${GAMES.length} games`,
            color: "text-chart-5",
            glow: "",
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
            className="bg-card border border-border rounded-lg p-4 flex items-start gap-3"
          >
            <div
              className={`w-8 h-8 rounded-md bg-muted/60 flex items-center justify-center ${stat.glow}`}
            >
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
            <div className="min-w-0">
              <div
                className={`text-xl font-bold font-display ${stat.color} ${i === 0 ? "streak-pulse" : ""}`}
              >
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
              <div className="text-xs text-muted-foreground/60 font-mono">
                {stat.sub}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.section>

      {/* Game filter row */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 font-mono">
          Browse by Game
        </h2>
        <div className="flex gap-2 flex-wrap" data-ocid="game-filter">
          <button
            type="button"
            onClick={() => setActiveGame("all")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold border transition-smooth ${activeGame === "all" ? "bg-primary/15 border-primary/50 text-primary neon-border-cyan" : "border-border text-muted-foreground hover:border-border/80 hover:text-foreground bg-card"}`}
            data-ocid="filter-all"
          >
            🎮 All Games
          </button>
          {GAMES.map((game) => {
            const count = getTriedCount(game.id, allTips);
            const total = allTips.filter((t) => t.gameId === game.id).length;
            return (
              <button
                key={game.id}
                type="button"
                onClick={() => setActiveGame(game.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold border transition-smooth ${activeGame === game.id ? "bg-primary/15 border-primary/50 text-primary neon-border-cyan" : "border-border text-muted-foreground hover:border-border/80 hover:text-foreground bg-card"}`}
                data-ocid={`filter-${game.id}`}
              >
                <GameIcon gameId={game.id} size="sm" />
                <span>{game.label}</span>
                {count > 0 && (
                  <span
                    className="font-mono text-xs px-1 rounded"
                    style={{ color: STAT_COLORS[game.id] }}
                  >
                    {count}/{total}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Per-game streak breakdown */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 font-mono">
          Progress Breakdown
        </h2>
        <div
          className="grid grid-cols-2 md:grid-cols-5 gap-2"
          data-ocid="progress-breakdown"
        >
          {GAMES.map((game, i) => {
            const tried = getTriedCount(game.id, allTips);
            const total = allTips.filter((t) => t.gameId === game.id).length;
            const pct = total > 0 ? (tried / total) * 100 : 0;
            return (
              <motion.button
                key={game.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                onClick={() => setActiveGame(game.id)}
                className="bg-card border border-border rounded-lg p-3 text-left hover:border-primary/40 transition-smooth"
                data-ocid={`progress-${game.id}`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <GameIcon gameId={game.id} size="sm" />
                  <span className="text-xs font-semibold text-card-foreground truncate">
                    {game.label}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden mb-1">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                    className="h-full rounded-full"
                    style={{ background: STAT_COLORS[game.id] }}
                  />
                </div>
                <div className="text-xs font-mono text-muted-foreground">
                  {tried}/{total} tried
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Tips feed */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold font-display text-foreground">
            {activeGame === "all"
              ? "Latest Tips"
              : `${GAMES.find((g) => g.id === activeGame)?.label} Tips`}
          </h2>
          <Link
            to="/search"
            className="text-xs text-muted-foreground hover:text-primary transition-colors underline-accent"
            data-ocid="browse-all-link"
          >
            Browse all →
          </Link>
        </div>

        {isLoading ? (
          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3"
            data-ocid="tips-loading"
          >
            {Array.from({ length: 6 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
              <Skeleton key={i} className="h-40 rounded-lg" />
            ))}
          </div>
        ) : (
          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3"
            data-ocid="tips-grid"
          >
            {displayedTips.map((tip, i) => (
              <TipCard
                key={tip.id}
                tip={tip}
                index={i}
                showGame={activeGame === "all"}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
