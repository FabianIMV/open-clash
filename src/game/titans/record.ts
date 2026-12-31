// ============================================================================
// What a race leaves in the save. The best of each titan stays, whatever the
// last race was.
// ============================================================================

import type { SaveProgress } from '../types';
import type { RunResult } from './types';

const best = (g: Record<string, number>, k: string, n: number): Record<string, number> => (n > (g[k] ?? 0) ? { ...g, [k]: n } : g);

export function afterRun(p: SaveProgress, r: RunResult): SaveProgress {
  return r.endless ? { ...p, titanRuns: best(p.titanRuns, r.titan, Math.floor(r.metres)) } : { ...p, titans: best(p.titans, r.titan, r.stars) };
}
