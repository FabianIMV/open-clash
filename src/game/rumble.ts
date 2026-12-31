/**
 * What the phone vibrates in a match, always from the player's side: their
 * steps, the blows they land and, above all, the ones they take. It reads the
 * match one step at a time and answers with the tap for that step, so pauses
 * and slow motion never leave taps behind. `GameView` plays them.
 *
 * The buttons and the pad answer on their own, in the touch controls.
 *
 * It is strong on purpose: with both thumbs pressing on the glass, a single
 * soft tap is not felt at all.
 */

import { DUEL_LOCK } from './giants';
import { NOTES, POWER_BURST, type FighterView, type MatchView } from './types';

/** From the faintest to the strongest. A buzz is a heavy tap that goes on for a moment. */
export const TAPS = ['light', 'medium', 'rigid', 'heavy', 'buzz'] as const;
export type Tap = (typeof TAPS)[number];

/** Taps and the frame each one falls on, counted from the start. */
type Pattern = readonly (readonly [frame: number, tap: Tap])[];

/** The floor of every arena (as in the Rust engine). */
const GROUND_Y = 296;
/** Ground covered by each step: quick fighters tap faster. */
const STRIDE = 58;
/** Frames between two taps: closer than this they blur into one. */
const GAP = 3;

const POWERS = ['special', 'skill', 'super', 'ultra', 'air_power', 'feral', 'feral_skill', 'feral_super', 'fused'];
/** Those that stop time to announce themselves. */
const BIG = ['super', 'ultra', 'feral_super', 'fused', 'power', 'call'];

// How much each pattern matters: a weaker one never cuts a stronger one
const STEP = 0;
const MOVE = 1;
const LANDED = 2;
const GUARD = 3;
const CAST = 4;
const TAKEN = 5;
const LAST = 6;

const CHARGE: Pattern = [[0, 'medium'], [4, 'medium'], [8, 'rigid'], [12, 'heavy'], [16, 'heavy']];

/** A blow the player takes: dry when it is a punch, a long roll when it is a power. */
function taken(share: number, power: boolean): Pattern {
  if (power) {
    if (share >= 0.09) return [[0, 'buzz'], [3, 'heavy'], [6, 'heavy'], [9, 'heavy'], [12, 'buzz'], [15, 'heavy'], [18, 'heavy'], [22, 'heavy'], [27, 'rigid']];
    if (share >= 0.04) return [[0, 'buzz'], [3, 'heavy'], [6, 'heavy'], [9, 'heavy'], [13, 'heavy'], [18, 'rigid']];
    return [[0, 'buzz'], [3, 'heavy'], [7, 'rigid']];
  }
  if (share >= 0.09) return [[0, 'buzz'], [3, 'heavy'], [6, 'heavy'], [10, 'heavy']];
  if (share >= 0.04) return [[0, 'heavy'], [3, 'heavy'], [7, 'rigid']];
  return [[0, 'heavy']];
}

/** A blow the player lands: always shorter than taking the same one. */
function landed(share: number, power: boolean): Pattern {
  if (power) return share >= 0.04 ? [[0, 'heavy'], [3, 'heavy']] : [[0, 'heavy']];
  return share >= 0.09 ? [[0, 'heavy'], [4, 'rigid']] : [[0, 'rigid']];
}

interface Seen {
  x: number;
  air: boolean;
  hp: number;
  action: string;
  actionFrame: number;
  noteTimer: number;
  /** A shot of the other fighter was about to touch this one. */
  shot: boolean;
}

function look(m: MatchView, i: 0 | 1): Seen {
  const f = m.fighters[i];
  return {
    x: f.x,
    air: f.y < GROUND_Y - 0.5,
    hp: f.hp,
    action: f.action,
    actionFrame: f.actionFrame,
    noteTimer: f.noteTimer,
    shot: m.projectiles.some((p) => p.owner !== i && p.delay <= 0 && Math.abs(p.x - f.x) < p.w / 2 + 48),
  };
}

export class Rumble {
  private was: [Seen, Seen] | null = null;
  private queue: Pattern = [];
  private rank = STEP;
  private age = 0;
  private rest = 0;
  private walked = STRIDE;

  private play(rank: number, pattern: Pattern): void {
    if (this.queue.length > 0 && rank < this.rank) return;
    this.queue = pattern;
    this.rank = rank;
    this.age = 0;
  }

  /** Call it once per step of the match. */
  step(m: MatchView): Tap | null {
    const now: [Seen, Seen] = [look(m, 0), look(m, 1)];
    if (this.was) this.read(m, this.was, now);
    this.was = now;

    this.rest--;
    let tap: Tap | null = null;
    // Everything keeps the gap, except the start of what matters most
    const due = this.queue.length > 0 && this.queue[0][0] <= this.age;
    if (due && (this.rest <= 0 || (this.age === 0 && this.rank >= CAST))) {
      tap = this.queue[0][1];
      this.rest = GAP;
      this.queue = this.queue.slice(1);
    }
    this.age++;
    return tap;
  }

  private read(m: MatchView, [me0, foe0]: [Seen, Seen], [me, foe]: [Seen, Seen]): void {
    const [p, r] = m.fighters;
    const began = me.action !== me0.action || me.actionFrame < me0.actionFrame;
    const lost = me0.hp - me.hp;
    const dealt = foe0.hp - foe.hp;
    const said = (f: FighterView, now: Seen, was: Seen, what: (typeof NOTES)[number]) => NOTES[f.note] === what && now.noteTimer > was.noteTimer;

    // The last blow of the round
    if (m.events.includes('ko')) {
      return this.play(LAST, p.hp <= 0
        ? [[0, 'buzz'], [3, 'heavy'], [6, 'heavy'], [9, 'heavy'], [13, 'buzz'], [18, 'heavy'], [24, 'heavy'], [32, 'rigid'], [42, 'medium']]
        : [[0, 'heavy'], [3, 'heavy'], [7, 'heavy'], [14, 'rigid']]);
    }

    // What the other one does to the player
    if (m.events.includes('block') && me.action === 'block') {
      this.play(GUARD, lost > 0 ? [[0, 'heavy'], [4, 'rigid']] : [[0, 'heavy']]);
    } else if (lost > 0) {
      this.play(TAKEN, taken(lost / p.maxHp, POWERS.includes(r.action) || me0.shot));
    } else if (said(p, me, me0, 'PARRY!')) {
      this.play(TAKEN, [[0, 'buzz'], [3, 'heavy'], [7, 'heavy']]);
    } else if (me.action === 'knockdown' && me0.air && !me.air) {
      this.play(TAKEN, [[0, 'heavy'], [3, 'heavy']]);
    } else if (foe.action !== foe0.action && BIG.includes(foe.action)) {
      this.play(CAST, [[0, 'heavy']]); // A warning
    }

    // Two giants with their hands locked: it shakes all along, and more when the player gives way
    if (m.duel > DUEL_LOCK) this.play(GUARD, [[0, m.duelPush < 40 ? 'heavy' : 'medium']]);
    if (m.events.includes('giant_break')) this.play(TAKEN, [[0, 'buzz'], [3, 'heavy'], [6, 'heavy'], [10, 'heavy'], [15, 'rigid']]);

    // What the player does
    if (dealt > 0) this.play(LANDED, landed(dealt / r.maxHp, POWERS.includes(p.action) || foe0.shot));
    if (began) {
      if (BIG.includes(p.action)) this.play(CAST, CHARGE);
      else if (POWERS.includes(p.action)) this.play(MOVE, [[0, 'heavy']]);
      else if (p.action === 'dash') this.play(MOVE, [[0, 'heavy'], [4, 'rigid']]);
      else if (p.action === 'jump') this.play(MOVE, [[0, 'rigid']]);
    }
    if (p.action === 'power' && me.actionFrame >= POWER_BURST && me0.actionFrame < POWER_BURST) {
      this.play(CAST, [[0, 'buzz'], [3, 'heavy'], [6, 'heavy'], [10, 'heavy']]);
    }
    if (me0.air && !me.air && p.action !== 'knockdown') this.play(MOVE, [[0, 'rigid']]);

    // Steps: the first one at once, and none against a wall or a rival
    if (p.action !== 'walk' || m.phase !== 'fight') {
      this.walked = STRIDE;
      return;
    }
    this.walked += Math.min(Math.abs(me.x - me0.x), 12);
    if (this.walked >= STRIDE && me.x !== me0.x) {
      // Setting off is felt a bit more than the steps that follow
      const first = me0.action !== 'walk' || began;
      this.walked %= STRIDE;
      this.play(STEP, [[0, first ? 'heavy' : 'rigid']]);
    }
  }
}
