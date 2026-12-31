// ============================================================================
// How the bosses with a file of their own throw and strike. Each one draws its
// shots, before and after awakening, and what goes around its moves.
// ============================================================================

import type { SkCanvas } from '@shopify/react-native-skia';
import type { FighterId, ProjectileView, PureView as FighterView, StageId } from '../../types';
import type { PureMatch as MatchView } from '../../mix';
import { ascua } from './ascua';
import { bruma } from './bruma';
import { reves } from './reves';

/**
 * The details that drift in an arena, behind everybody or in `front` of them. `drift(i, speed)`
 * is the x of detail `i`, that goes from side to side and moves with the camera.
 */
export type Ambience = (c: SkCanvas, t: number, vw: number, front: boolean, drift: (i: number, speed: number) => number) => void;

export interface BossMoves {
  /** What moves in the arena it lives in. */
  ambience: Ambience;
  /** Its shots, awakened or not. False: it does not know this one. `t` is the frame of the match. */
  shot: (c: SkCanvas, p: ProjectileView, f: FighterView, t: number) => boolean;
  /** Behind and in front of the fighter, only while awakened. */
  back?: (c: SkCanvas, m: MatchView, f: FighterView) => void;
  front?: (c: SkCanvas, m: MatchView, f: FighterView) => void;
  /**
   * What falls from the sky in its Ultra, once it has landed: `k` goes from 0 to 1 and
   * `big` is how much bigger the last one is. Only for those whose Ultra is a rain.
   */
  land?: (c: SkCanvas, p: ProjectileView, f: FighterView, t: number, k: number, big: number) => void;
}

export const BOSS_MOVES: Partial<Record<FighterId, BossMoves>> = { reves, bruma, ascua };

export const AMBIENCE: Partial<Record<StageId, Ambience>> = { overturned_lake: reves.ambience, fog_moor: bruma.ambience, dragons_cradle: ascua.ambience };
