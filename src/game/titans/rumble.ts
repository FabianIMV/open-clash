// ============================================================================
// What the phone vibrates in front of a titan. Its steps come up through the
// ground: the closer it is, the stronger. Above them, only what matters: its
// blows, the ones that land on it and, over everything, the ones that hurt.
// As in the matches, it answers with one tap at most for each step.
// ============================================================================

import type { Tap } from '../rumble';
import type { RunEvent, World } from './types';

type Pattern = readonly (readonly [frame: number, tap: Tap])[];

/** Frames between two taps: closer than this they blur into one. */
const GAP = 3;

/** How much each thing matters (a weaker one never cuts a stronger one), and how it feels. */
const FEELS: Partial<Record<RunEvent, readonly [rank: number, pattern: Pattern]>> = {
  go: [2, [[0, 'heavy']]],
  land: [1, [[0, 'medium']]],
  spring: [2, [[0, 'rigid'], [4, 'heavy']]],
  stomp: [2, [[0, 'heavy']]],
  smash: [2, [[0, 'heavy'], [3, 'rigid']]],
  crack: [2, [[0, 'rigid']]],
  shot: [2, [[0, 'rigid'], [4, 'rigid']]],
  best: [5, [[0, 'heavy'], [4, 'heavy'], [8, 'heavy'], [12, 'buzz']]],
  shot_hits: [3, [[0, 'heavy']]],
  hand_hurt: [3, [[0, 'heavy'], [4, 'rigid']]],
  power: [5, [[0, 'medium'], [4, 'rigid'], [8, 'heavy'], [12, 'heavy'], [16, 'buzz']]],
  invert: [5, [[0, 'medium'], [4, 'rigid'], [8, 'heavy'], [12, 'heavy'], [16, 'buzz']]],
  fuse: [5, [[0, 'rigid'], [4, 'heavy'], [8, 'heavy'], [12, 'buzz'], [16, 'heavy'], [20, 'buzz']]],
  form_ends: [2, [[0, 'medium'], [5, 'light']]],
  beacon: [2, [[0, 'rigid'], [5, 'rigid']]],
  roar: [3, [[0, 'heavy'], [4, 'rigid'], [8, 'heavy'], [12, 'rigid'], [16, 'heavy']]],
  slam: [4, [[0, 'buzz'], [4, 'heavy'], [8, 'rigid']]],
  burst: [4, [[0, 'buzz'], [4, 'heavy'], [8, 'rigid']]],
  sweep: [3, [[0, 'heavy']]],
  wave: [3, [[0, 'heavy'], [4, 'rigid']]],
  swat: [3, [[0, 'heavy']]],
  shake: [4, [[0, 'heavy'], [4, 'heavy'], [8, 'heavy'], [12, 'heavy'], [16, 'heavy'], [20, 'rigid']]],
  rock_lands: [3, [[0, 'heavy']]],
  breath: [3, [[0, 'rigid'], [5, 'rigid'], [10, 'rigid'], [15, 'rigid']]],
  hurt: [6, [[0, 'buzz'], [3, 'heavy'], [6, 'heavy'], [10, 'heavy']]],
  caught: [6, [[0, 'buzz'], [3, 'heavy'], [6, 'heavy'], [9, 'heavy'], [12, 'buzz'], [16, 'heavy'], [21, 'rigid']]],
  fall: [6, [[0, 'buzz'], [4, 'heavy'], [9, 'rigid']]],
  trap: [5, [[0, 'heavy'], [6, 'heavy'], [12, 'buzz']]],
  core_hit: [3, [[0, 'heavy']]],
  core_break: [5, [[0, 'buzz'], [4, 'heavy'], [8, 'heavy'], [12, 'buzz']]],
  duel_hit: [3, [[0, 'heavy'], [4, 'heavy']]],
  grow: [5, [[0, 'medium'], [5, 'rigid'], [10, 'heavy'], [15, 'heavy'], [20, 'buzz'], [25, 'buzz']]],
  titan_falls: [6, [[0, 'buzz'], [5, 'heavy'], [10, 'heavy'], [16, 'buzz'], [24, 'heavy'], [32, 'rigid'], [40, 'medium']]],
  lost: [6, [[0, 'buzz'], [6, 'heavy'], [14, 'medium']]],
};

/** A step of the titan at this distance. Far away it is only heard. */
function stepOf(gap: number): Tap | null {
  return gap < 260 ? 'buzz' : gap < 430 ? 'heavy' : gap < 640 ? 'rigid' : gap < 900 ? 'medium' : null;
}

export class RunRumble {
  private queue: Pattern = [];
  private rank = 0;
  private age = 0;
  private rest = 0;

  private play(rank: number, pattern: Pattern): void {
    if (this.queue.length > 0 && rank < this.rank) return;
    this.queue = pattern;
    this.rank = rank;
    this.age = 0;
  }

  /** Call it once per step of the race. */
  step(w: World): Tap | null {
    for (const e of w.events) {
      const feel = FEELS[e];
      if (feel) this.play(feel[0], feel[1]);
      else if (e === 'step') {
        const tap = stepOf(w.act === 'run' ? w.runner.x - w.titan.x : 500);
        if (tap) this.play(1, [[0, tap]]);
      }
    }
    this.rest--;
    let tap: Tap | null = null;
    if (this.queue.length > 0 && this.queue[0][0] <= this.age && (this.rest <= 0 || (this.age === 0 && this.rank >= 4))) {
      tap = this.queue[0][1];
      this.rest = GAP;
      this.queue = this.queue.slice(1);
    }
    this.age++;
    return tap;
  }
}
