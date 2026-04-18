import type { TipPublic } from "@/types/tip";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface GameStoreState {
  triedTipIds: string[];
  markTried: (id: string) => void;
  unmarkTried: (id: string) => void;
  isTriedId: (id: string) => boolean;
  getTriedCount: (gameId: string, allTips: TipPublic[]) => number;
}

export const useGameStore = create<GameStoreState>()(
  persist(
    (set, get) => ({
      triedTipIds: [],
      markTried: (id) =>
        set((s) => ({
          triedTipIds: s.triedTipIds.includes(id)
            ? s.triedTipIds
            : [...s.triedTipIds, id],
        })),
      unmarkTried: (id) =>
        set((s) => ({
          triedTipIds: s.triedTipIds.filter((t) => t !== id),
        })),
      isTriedId: (id) => get().triedTipIds.includes(id),
      getTriedCount: (gameId, allTips) => {
        const tried = get().triedTipIds;
        return allTips.filter(
          (t) => t.gameId === gameId && tried.includes(t.id),
        ).length;
      },
    }),
    {
      name: "gaming-guide-store",
    },
  ),
);
