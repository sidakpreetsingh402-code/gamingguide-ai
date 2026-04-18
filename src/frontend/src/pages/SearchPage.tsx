import { GameIcon } from "@/components/GameIcon";
import { TipCard } from "@/components/TipCard";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useListTips, useSearchTips } from "@/hooks/useQueries";
import { GAMES } from "@/types/tip";
import type { GameId } from "@/types/tip";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";

export function SearchPage() {
  const [query, setQuery] = useState("");
  const [activeGame, setActiveGame] = useState<GameId | "">("");

  const { data: allTips = [], isLoading: allLoading } = useListTips();
  const { data: searchResults = [], isFetching: searching } = useSearchTips(
    query,
    activeGame || undefined,
  );

  const clearFilters = useCallback(() => {
    setQuery("");
    setActiveGame("");
  }, []);

  const hasFilters = query.length > 0 || activeGame !== "";

  const displayTips =
    query.length >= 2
      ? searchResults
      : activeGame
        ? allTips.filter((t) => t.gameId === activeGame)
        : allTips;

  return (
    <div
      className="max-w-5xl mx-auto px-4 py-6 space-y-6"
      data-ocid="search-page"
    >
      {/* Search header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-1"
      >
        <h1 className="text-2xl font-bold font-display tracking-tight text-foreground">
          Search <span className="text-glow-cyan">Tips</span>
        </h1>
        <p className="text-sm text-muted-foreground">
          Find the right tips across all your games.
        </p>
      </motion.div>

      {/* Search bar */}
      <div className="relative" data-ocid="search-bar">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tips, tags, game mechanics…"
          className="pl-9 pr-9 bg-card border-border focus:neon-border-cyan font-body h-10"
          data-ocid="search-input"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Game filter */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground uppercase tracking-widest">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Filter by game
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="ml-auto text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
              data-ocid="clear-filters-btn"
            >
              <X className="w-3 h-3" />
              Clear all
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2" data-ocid="game-filter-pills">
          {GAMES.map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() =>
                setActiveGame(activeGame === game.id ? "" : game.id)
              }
              className={
                activeGame === game.id
                  ? "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-smooth bg-primary/15 border-primary/50 text-primary"
                  : "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-smooth border-border text-muted-foreground hover:text-foreground hover:border-border/80 bg-card"
              }
              data-ocid={`filter-game-${game.id}`}
            >
              <GameIcon gameId={game.id} size="sm" />
              {game.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p
            className="text-xs font-mono text-muted-foreground"
            data-ocid="result-count"
          >
            {allLoading || searching
              ? "Searching…"
              : `${displayTips.length} tip${displayTips.length !== 1 ? "s" : ""} found`}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {allLoading ? (
            <div className="grid sm:grid-cols-2 gap-3" key="loading">
              {Array.from({ length: 6 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
                <Skeleton key={i} className="h-40 rounded-lg" />
              ))}
            </div>
          ) : displayTips.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center py-16 text-center"
              data-ocid="search-empty-state"
            >
              <div className="text-4xl mb-3">🔍</div>
              <h3 className="text-base font-semibold text-foreground mb-1">
                No tips found
              </h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                Try different keywords or clear the game filter to see all tips.
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 text-xs text-primary hover:underline transition-colors"
                  data-ocid="empty-clear-btn"
                >
                  Clear filters
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid sm:grid-cols-2 gap-3"
              data-ocid="search-results"
            >
              {displayTips.map((tip, i) => (
                <TipCard
                  key={tip.id}
                  tip={tip}
                  index={i}
                  showGame={!activeGame}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
