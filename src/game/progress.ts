// ============================================================================
// What a save holds, and how two saves become one. No phone and no network
// here: `storage/` keeps it on the phone, and in the cloud.
// ============================================================================

import type { SaveProgress } from './types';

export const DEFAULT_PROGRESS: SaveProgress = {
  arcadeClears: {},
  bestArcadeScore: 0,
  bestSurvivalStreak: 0,
  totalWins: 0,
  umbraUnlocked: false,
  storyChapter: 0,
  arcs: {},
  fighterWins: {},
  bestCombo: 0,
  forge: {},
  titans: {},
  titanRuns: {},
};

const count = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.floor(v) : 0);

function group<T>(v: unknown, read: (x: unknown) => T): Record<string, T> {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, read(x)]));
}

/** Whatever was stored, by any version of the game, as a whole save. */
export function readProgress(v: unknown): SaveProgress {
  const p = (v && typeof v === 'object' ? v : {}) as Partial<Record<keyof SaveProgress, unknown>>;
  return {
    arcadeClears: group(p.arcadeClears, Boolean),
    bestArcadeScore: count(p.bestArcadeScore),
    bestSurvivalStreak: count(p.bestSurvivalStreak),
    totalWins: count(p.totalWins),
    umbraUnlocked: p.umbraUnlocked === true,
    storyChapter: count(p.storyChapter),
    arcs: group(p.arcs, count),
    fighterWins: group(p.fighterWins, count),
    bestCombo: count(p.bestCombo),
    forge: group(p.forge, count),
    titans: group(p.titans, count),
    titanRuns: group(p.titanRuns, count),
  };
}

function bestOf(a: Record<string, number>, b: Record<string, number>): Record<string, number> {
  const out = { ...a };
  for (const [k, n] of Object.entries(b)) out[k] = Math.max(out[k] ?? 0, n);
  return out;
}

/** The best of both saves. Progress never goes back, whichever is newer. */
export function mergeProgress(a: SaveProgress, b: SaveProgress): SaveProgress {
  const clears = { ...a.arcadeClears };
  for (const [k, done] of Object.entries(b.arcadeClears)) clears[k] = clears[k] || done;
  return {
    arcadeClears: clears,
    bestArcadeScore: Math.max(a.bestArcadeScore, b.bestArcadeScore),
    bestSurvivalStreak: Math.max(a.bestSurvivalStreak, b.bestSurvivalStreak),
    totalWins: Math.max(a.totalWins, b.totalWins),
    umbraUnlocked: a.umbraUnlocked || b.umbraUnlocked,
    storyChapter: Math.max(a.storyChapter, b.storyChapter),
    arcs: bestOf(a.arcs, b.arcs),
    fighterWins: bestOf(a.fighterWins, b.fighterWins),
    bestCombo: Math.max(a.bestCombo, b.bestCombo),
    forge: bestOf(a.forge, b.forge),
    titans: bestOf(a.titans, b.titans),
    titanRuns: bestOf(a.titanRuns, b.titanRuns),
  };
}

const sorted = (g: Record<string, unknown>) => Object.entries(g).filter(([, v]) => v).sort(([x], [y]) => (x < y ? -1 : 1));

/** Whether both hold the same, in any order. */
export function sameProgress(a: SaveProgress, b: SaveProgress): boolean {
  const flat = (p: SaveProgress) => JSON.stringify([p.bestArcadeScore, p.bestSurvivalStreak, p.totalWins, p.umbraUnlocked, p.storyChapter, p.bestCombo, sorted(p.arcadeClears), sorted(p.arcs), sorted(p.fighterWins), sorted(p.forge), sorted(p.titans), sorted(p.titanRuns)]);
  return flat(a) === flat(b);
}
