import { createActor } from "@/backend";
import { useGameStore } from "@/store/useGameStore";
import type { TipPublic } from "@/types/tip";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// --- Sample data for fallback when backend is empty ---
const SAMPLE_TIPS: TipPublic[] = [
  // Roblox (6 tips)
  {
    id: "tip-001",
    gameId: "roblox",
    title: "Master the Obby Jump",
    description:
      "Precision jumping is the foundation of every obby. Use shift-lock to align your character and always look at your landing zone before jumping.",
    aiSummary:
      "Enable shift-lock for straight jumps. Look at target before leaping. Practice timing with short hops first.",
    difficulty: "Easy",
    tags: ["movement", "obby", "beginner"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(142),
  },
  {
    id: "tip-002",
    gameId: "roblox",
    title: "Exploit Server-Side Latency in PvP",
    description:
      "When fighting other players, lead your shots slightly ahead of their movement direction. The server registers hit detection with a small delay window.",
    aiSummary:
      "Lead shots ahead of moving targets. Use burst-fire for better hit registration. Lag compensation favors the attacker.",
    difficulty: "Hard",
    tags: ["pvp", "combat", "advanced"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(89),
  },
  {
    id: "tip-012",
    gameId: "roblox",
    title: "Maximize Robux Efficiency",
    description:
      "Before buying gamepasses, check if the developer runs limited-time 50% sales. Most popular games discount passes during update launches and holidays.",
    aiSummary:
      "Wait for holiday discount events. Check DevForum for update announcements. Bundle purchases during 2x Robux events.",
    difficulty: "Easy",
    tags: ["economy", "robux", "tips"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(201),
  },
  {
    id: "tip-013",
    gameId: "roblox",
    title: "Camera Manipulation for Better Views",
    description:
      "Press Shift+P while in default camera mode to toggle the camera view type. In many games this reveals hidden angles and lets you scout areas before entering.",
    aiSummary:
      "Toggle camera modes with Shift+P. Use free-cam perspective in permitted games. Scout danger zones before pushing.",
    difficulty: "Medium",
    tags: ["camera", "scouting", "tips"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(77),
  },
  {
    id: "tip-014",
    gameId: "roblox",
    title: "Trade Sniper Strategy",
    description:
      "Monitor the Roblox trading post for underpriced limited items. Set price alerts and be ready to buy within seconds — deals often disappear in under a minute.",
    aiSummary:
      "Check trading post daily. Set alerts for target items. Act fast — good deals sell in under 60 seconds.",
    difficulty: "Medium",
    tags: ["trading", "economy", "limiteds"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(134),
  },
  {
    id: "tip-015",
    gameId: "roblox",
    title: "Group Game Perk Farming",
    description:
      "Joining developer groups grants free in-game items in group games. Most top-100 games give group members exclusive gear, XP boosts, or currency every week.",
    aiSummary:
      "Join game developer groups for free perks. Claim weekly group rewards. Prioritize groups with active game updates.",
    difficulty: "Easy",
    tags: ["groups", "free-items", "beginner"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(312),
  },
  // Minecraft (6 tips)
  {
    id: "tip-003",
    gameId: "minecraft",
    title: "Strip Mining at Y-Level 12",
    description:
      "The optimal strip mining level for diamonds in 1.18+ is Y=-58 but for a balanced risk-reward setup, mine at Y=12 to avoid most lava lakes.",
    aiSummary:
      "Mine at Y=12 for safe diamond hunting. Bring fire resistance potions. Mine in a 1x2 tunnel pattern for max efficiency.",
    difficulty: "Medium",
    tags: ["mining", "diamonds", "survival"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(234),
  },
  {
    id: "tip-004",
    gameId: "minecraft",
    title: "Villager Trading Hall Setup",
    description:
      "Build a curing station using zombie villagers for massive discounts. Each cure resets trade prices to minimum, letting you get enchanted books for 1 emerald.",
    aiSummary:
      "Cure zombie villagers for 1-emerald trades. Build a zombie spawner nearby. Stack 2 cures per villager for maximum discount.",
    difficulty: "Hard",
    tags: ["trading", "economy", "farms"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(178),
  },
  {
    id: "tip-011",
    gameId: "minecraft",
    title: "Efficient Nether Highway",
    description:
      "1 block of Nether travel = 8 blocks in the Overworld. Build highways at Y=117 above the Nether ceiling using ice+boat for near-instant travel across your world.",
    aiSummary:
      "Build at Y=117 above Nether ceiling. Use blue ice + boat for max speed. Map out coords before building.",
    difficulty: "Medium",
    tags: ["travel", "nether", "infrastructure"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(156),
  },
  {
    id: "tip-016",
    gameId: "minecraft",
    title: "Automatic Crop Farm with Villagers",
    description:
      "A farmer villager will automatically plant and harvest crops if given seeds. Funnel harvested items through hoppers into chests for a fully passive food source.",
    aiSummary:
      "Use farmer villager for auto-harvest. Connect hoppers under farmland to chest. Give villager excess seeds to start planting.",
    difficulty: "Medium",
    tags: ["farming", "automation", "food"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(289),
  },
  {
    id: "tip-017",
    gameId: "minecraft",
    title: "Enderman XP Farm on End Island",
    description:
      "Build a 2-block high room on the main End island after defeating the dragon. Endermen spawn en masse and can't teleport inside, making them easy to kill for XP and ender pearls.",
    aiSummary:
      "Build 2-high trap on End island. Endermen can't teleport in tight spaces. One hit kills with sword for rapid XP.",
    difficulty: "Hard",
    tags: ["xp", "farming", "endgame"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(198),
  },
  {
    id: "tip-018",
    gameId: "minecraft",
    title: "Bed Bombing in the Nether",
    description:
      "Beds explode in the Nether and End. This makes them the most powerful explosive in the game — use them to quickly mine ancient debris for netherite at Y=15 in the Nether.",
    aiSummary:
      "Mine at Y=15 in the Nether with beds. Place bed, stand back, detonate. Each blast reveals a large area for ancient debris.",
    difficulty: "Hard",
    tags: ["mining", "netherite", "advanced"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(167),
  },
  // Among Us (6 tips)
  {
    id: "tip-005",
    gameId: "among-us",
    title: "The Calculated Hesitation",
    description:
      "When accused, don't defend immediately. Wait 2-3 seconds then calmly redirect with evidence. Instant defensiveness reads as guilt to most players.",
    aiSummary:
      "Pause before defending yourself. Present alibi evidence calmly. Redirect suspicion with task verification requests.",
    difficulty: "Medium",
    tags: ["social", "deception", "imposter"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(312),
  },
  {
    id: "tip-006",
    gameId: "among-us",
    title: "Vent Route Memorization",
    description:
      "Each map has unique vent chains. Memorizing The Skeld's vent network lets you travel reactor-to-admin in one action, perfect for alibi creation.",
    aiSummary:
      "Memorize vent chains for each map. Use vents to create distance from kills. Never vent in front of cameras.",
    difficulty: "Easy",
    tags: ["movement", "imposter", "vents"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(267),
  },
  {
    id: "tip-019",
    gameId: "among-us",
    title: "Task Bar Watching",
    description:
      "Watch the task completion bar at the top of the screen during meetings. If someone claims to have done a visual task like scanning but the bar didn't move, they're lying.",
    aiSummary:
      "Monitor task bar after each claim. Call out players whose tasks don't update the bar. Visual tasks always increment the counter.",
    difficulty: "Easy",
    tags: ["crewmate", "detection", "tasks"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(398),
  },
  {
    id: "tip-020",
    gameId: "among-us",
    title: "The Fake Task Loop",
    description:
      "As an imposter, stand at a terminal and pretend to do tasks by mimicking the animation duration. Fool crewmates by staying at consoles for exactly as long as real tasks take.",
    aiSummary:
      "Time your fake tasks to match real durations. Learn which tasks have visible animations. Never rush away from a terminal.",
    difficulty: "Medium",
    tags: ["imposter", "deception", "strategy"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(445),
  },
  {
    id: "tip-021",
    gameId: "among-us",
    title: "Buddy System Crewmate Defense",
    description:
      "Pair up with another crewmate and do tasks together. Imposters rarely kill in pairs since both players become witnesses. This dramatically reduces your kill risk.",
    aiSummary:
      "Stick with a trusted crewmate at all times. Confirm alibis together. Never follow someone you don't trust into isolated areas.",
    difficulty: "Easy",
    tags: ["crewmate", "survival", "strategy"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(521),
  },
  {
    id: "tip-022",
    gameId: "among-us",
    title: "Emergency Meeting Manipulation",
    description:
      "Save your emergency meeting button strategically. Use it when you spot a kill rather than immediately — waiting until others are nearby means more witnesses for your accusation.",
    aiSummary:
      "Wait for witnesses before calling a meeting. Press emergency after others gather nearby. Never waste it on weak suspicions.",
    difficulty: "Hard",
    tags: ["crewmate", "meetings", "advanced"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(234),
  },
  // Valorant (6 tips)
  {
    id: "tip-007",
    gameId: "valorant",
    title: "Counter-Strafing for Accuracy",
    description:
      "In Valorant, standing still gives you maximum accuracy. Learn to counter-strafe: press the opposite direction key for 1 frame to instantly stop your movement before shooting.",
    aiSummary:
      "Tap opposite key to stop instantly. Shoot only when fully stopped. Practice the A+D rhythm in firing range.",
    difficulty: "Medium",
    tags: ["aim", "movement", "mechanics"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(445),
  },
  {
    id: "tip-008",
    gameId: "valorant",
    title: "Sage Wall Boost Spots",
    description:
      "Sage's barrier orb can be used as a platform. On Bind, placing a wall on the B-site box gives teammates a sightline over the entire short area.",
    aiSummary:
      "Use Sage wall as a boost platform. Learn map-specific boost spots. Coordinate with teammates before executing.",
    difficulty: "Hard",
    tags: ["sage", "utility", "positioning"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(198),
  },
  {
    id: "tip-023",
    gameId: "valorant",
    title: "Crosshair Placement Fundamentals",
    description:
      "Always keep your crosshair at head height as you move around the map. Most missed shots happen because your aim is at chest or floor level when an enemy rounds a corner.",
    aiSummary:
      "Maintain head-level crosshair at all times. Pre-aim corners at enemy head height. Reduce mouse movement needed per engagement.",
    difficulty: "Easy",
    tags: ["aim", "fundamentals", "beginner"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(678),
  },
  {
    id: "tip-024",
    gameId: "valorant",
    title: "Economy Management",
    description:
      "Valorant matches are won on economic discipline. On a loss, decide as a team: full save, force-buy, or eco. Half-buying alone after a full team loss wastes money and loses rounds.",
    aiSummary:
      "Always discuss buy strategy with teammates. Full save means everyone saves. Half-buys hurt more than full saves.",
    difficulty: "Medium",
    tags: ["economy", "team", "strategy"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(356),
  },
  {
    id: "tip-025",
    gameId: "valorant",
    title: "Jett Dash Escape Techniques",
    description:
      "Jett's dash (E) direction is determined by your movement input at the moment of activation. Pressing A+Dash lets you dash left even while your camera faces forward, enabling surprise escapes.",
    aiSummary:
      "Dash direction follows WASD input, not camera. Combine with updraft for vertical escapes. Use after smoking for maximum survival.",
    difficulty: "Hard",
    tags: ["jett", "movement", "mechanics"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(267),
  },
  {
    id: "tip-026",
    gameId: "valorant",
    title: "Sound Cue Discipline",
    description:
      "Valorant's sound engine is directional and precise. Crouching while walking eliminates footstep noise. Learn to walk (hold Shift) when repositioning near enemies to go completely silent.",
    aiSummary:
      "Hold Shift to walk silently. Crouch-walk for absolute stealth. Listen for enemy footsteps to track positions through walls.",
    difficulty: "Medium",
    tags: ["sound", "stealth", "awareness"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(423),
  },
  // Fortnite (6 tips)
  {
    id: "tip-009",
    gameId: "fortnite",
    title: "Edit + Reset Speed",
    description:
      "The fastest way to play builds is to edit a piece, make your play, then immediately reset the edit. This muscle memory takes time but enables instant window-peek-reset combos.",
    aiSummary:
      "Learn edit+reset as one fluid motion. Practice in creative mode daily. Start with cone edits before wall edits.",
    difficulty: "Hard",
    tags: ["building", "edits", "mechanics"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(523),
  },
  {
    id: "tip-010",
    gameId: "fortnite",
    title: "Zone Prediction for Free Loot",
    description:
      "The storm circle always closes toward the center-weighted area. Rotate early and set up in predicted zone edges to ambush late rotators who have no choice but to run through you.",
    aiSummary:
      "Move toward zone center early. Hold high ground at predicted entry paths. Third-party players forced to rotate.",
    difficulty: "Medium",
    tags: ["strategy", "zone", "positioning"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(389),
  },
  {
    id: "tip-027",
    gameId: "fortnite",
    title: "Box Fighting Fundamentals",
    description:
      "Box fighting is the most efficient way to end 1v1s. Build a 1x1 around both you and the enemy, then edit floors and walls to gain angle advantages while denying theirs.",
    aiSummary:
      "Wrap enemy in a shared box. Edit floor panels for low ground angles. Always control the ceiling to prevent escapes.",
    difficulty: "Hard",
    tags: ["building", "pvp", "advanced"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(412),
  },
  {
    id: "tip-028",
    gameId: "fortnite",
    title: "Drop Spot Selection",
    description:
      "Early-game loot determines your mid-game power level. Choose drops based on how many players target the area — high-traffic for fast action, low-traffic for clean loot and positioning.",
    aiSummary:
      "High-traffic drops give combat practice. Low-traffic drops give cleaner loot. Track where the bus path crosses named locations.",
    difficulty: "Easy",
    tags: ["drop", "looting", "strategy"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(567),
  },
  {
    id: "tip-029",
    gameId: "fortnite",
    title: "Shotgun Swap Technique",
    description:
      "Carrying two shotguns lets you fire every 0.5 seconds instead of waiting for a single shotgun to pump. After firing one, immediately switch to the second for back-to-back shots.",
    aiSummary:
      "Dual-carry two shotguns for rapid fire. Swap after every shot. Practice the rhythm in Team Rumble first.",
    difficulty: "Medium",
    tags: ["combat", "weapons", "mechanics"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(344),
  },
  {
    id: "tip-030",
    gameId: "fortnite",
    title: "High Ground Control Strategy",
    description:
      "Height advantage gives you visual cover, angles on enemies, and build-rushing options. Once you have high ground in a fight, build outward and downward — never let the opponent reach your level.",
    aiSummary:
      "Hold high ground once earned. Build horizontal platforms to maintain elevation. Ramp-push enemies who are level with you.",
    difficulty: "Medium",
    tags: ["building", "strategy", "positioning"],
    createdAt: BigInt(Date.now()),
    triedCount: BigInt(489),
  },
];

export function useListTips() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<TipPublic[]>({
    queryKey: ["tips", "all"],
    queryFn: async () => {
      if (!actor) return SAMPLE_TIPS;
      try {
        const result = await (
          actor as unknown as { listTips: () => Promise<TipPublic[]> }
        ).listTips();
        return result.length > 0 ? result : SAMPLE_TIPS;
      } catch {
        return SAMPLE_TIPS;
      }
    },
    enabled: !isFetching,
    staleTime: 30_000,
  });
}

export function useTipsByGame(gameId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<TipPublic[]>({
    queryKey: ["tips", "game", gameId],
    queryFn: async () => {
      if (!actor) return SAMPLE_TIPS.filter((t) => t.gameId === gameId);
      try {
        const result = await (
          actor as unknown as {
            getTipsByGame: (id: string) => Promise<TipPublic[]>;
          }
        ).getTipsByGame(gameId);
        return result.length > 0
          ? result
          : SAMPLE_TIPS.filter((t) => t.gameId === gameId);
      } catch {
        return SAMPLE_TIPS.filter((t) => t.gameId === gameId);
      }
    },
    enabled: !isFetching,
    staleTime: 30_000,
  });
}

export function useSearchTips(query: string, gameId?: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<TipPublic[]>({
    queryKey: ["tips", "search", query, gameId],
    queryFn: async () => {
      const lower = query.toLowerCase();
      const base = gameId
        ? SAMPLE_TIPS.filter((t) => t.gameId === gameId)
        : SAMPLE_TIPS;
      const fallback = query
        ? base.filter(
            (t) =>
              t.title.toLowerCase().includes(lower) ||
              t.description.toLowerCase().includes(lower) ||
              t.tags.some((tag) => tag.toLowerCase().includes(lower)),
          )
        : base;
      if (!actor) return fallback;
      try {
        const result = gameId
          ? await (
              actor as unknown as {
                searchTipsByGame: (
                  g: string,
                  q: string,
                ) => Promise<TipPublic[]>;
              }
            ).searchTipsByGame(gameId, query)
          : await (
              actor as unknown as {
                searchTips: (q: string) => Promise<TipPublic[]>;
              }
            ).searchTips(query);
        return result.length > 0 ? result : fallback;
      } catch {
        return fallback;
      }
    },
    enabled: !isFetching && query.length >= 2,
    staleTime: 10_000,
  });
}

export function useTip(id: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<TipPublic | null>({
    queryKey: ["tips", "detail", id],
    queryFn: async () => {
      const fallback = SAMPLE_TIPS.find((t) => t.id === id) ?? null;
      if (!actor) return fallback;
      try {
        const result = await (
          actor as unknown as {
            getTip: (id: string) => Promise<TipPublic | null>;
          }
        ).getTip(id);
        return result ?? fallback;
      } catch {
        return fallback;
      }
    },
    enabled: !isFetching && !!id,
  });
}

export function useIsPremium() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["premium", "status"],
    queryFn: async () => {
      if (!actor) return false;
      try {
        return await actor.isPremium();
      } catch {
        return false;
      }
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useAskQuestion() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      question,
      isPremiumUser,
    }: {
      question: string;
      isPremiumUser: boolean;
    }) => {
      if (!actor) {
        return {
          ok: "I'm not connected to the backend right now. Please try again in a moment.",
        };
      }
      const result = await actor.askQuestion(question, isPremiumUser);
      if (result.__kind__ === "Ok") {
        return { ok: result.Ok };
      }
      return { err: result.Err };
    },
  });
}

export function useSetPremiumStatus() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (status: boolean) => {
      if (!actor) return;
      const principal = await actor.getCallerPrincipal();
      await actor.setPremiumStatus(principal, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["premium"] });
    },
  });
}

export function useMarkTipTried() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);
  const markTried = useGameStore((s) => s.markTried);
  const unmarkTried = useGameStore((s) => s.unmarkTried);
  const isTriedId = useGameStore((s) => s.isTriedId);

  return useMutation({
    mutationFn: async (id: string) => {
      const wasTried = isTriedId(id);
      if (wasTried) {
        unmarkTried(id);
        return { id, tried: false };
      }
      markTried(id);
      if (actor) {
        try {
          await (
            actor as unknown as {
              markTipTried: (id: string) => Promise<boolean>;
            }
          ).markTipTried(id);
        } catch {
          // local store is source of truth
        }
      }
      return { id, tried: true };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tips"] });
    },
  });
}

export function useRecommendedTips(seed = 0) {
  const { data: allTips = [] } = useListTips();
  const triedTipIds = useGameStore((s) => s.triedTipIds);

  // Weight by most-tried game, exclude tried tips, fallback to random
  const gameCounts = allTips.reduce<Record<string, number>>((acc, tip) => {
    if (triedTipIds.includes(tip.id)) {
      acc[tip.gameId] = (acc[tip.gameId] ?? 0) + 1;
    }
    return acc;
  }, {});

  const sortedGames = Object.entries(gameCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([gameId]) => gameId);

  const untried = allTips.filter((t) => !triedTipIds.includes(t.id));

  // Seeded shuffle so refresh button produces different results
  const shuffled = [...untried].sort(
    (a, b) =>
      Math.sin(seed * 9301 + a.id.charCodeAt(0)) -
      Math.sin(seed * 9301 + b.id.charCodeAt(0)),
  );

  if (untried.length === 0 && allTips.length > 0) {
    // All tried — show a sample of tried tips as "all done" fallback
    return allTips.slice(0, 6);
  }

  if (allTips.length === 0) return [];

  const recommended: TipPublic[] = [];
  for (const gameId of sortedGames) {
    const gameTips = shuffled.filter((t) => t.gameId === gameId);
    recommended.push(...gameTips.slice(0, 2));
    if (recommended.length >= 6) break;
  }

  if (recommended.length < 6) {
    const remaining = shuffled.filter((t) => !recommended.includes(t));
    recommended.push(...remaining.slice(0, 6 - recommended.length));
  }

  return recommended.slice(0, 6);
}
