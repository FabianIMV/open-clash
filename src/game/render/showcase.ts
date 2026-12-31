// ============================================================================
// A match that is not one: both fighters stand in the arena of the selection
// screen, and strike a pose when they are chosen.
// ============================================================================

import { NO_GIANT, STANDS } from '../giants';
import { fighterAt } from '../mix';
import { AWAKE_FIRST, INVERSE_FIRST, INVERSE_FORM, STAGES, type FighterView, type MatchView } from '../types';

const POSE_FRAMES = 70;
/** After the forms, the fighter as always with its giant behind. */
export const WITH_GIANT = AWAKE_FIRST + 1;

function standing(kind: number, x: number, facing: number, since: number, form = 0): FighterView {
  const beast = form === INVERSE_FORM || form === INVERSE_FIRST;
  const fused = form === INVERSE_FIRST || form === AWAKE_FIRST;
  const posing = since < POSE_FRAMES;
  return {
    kind: fighterAt(kind).id,
    x,
    y: 296,
    vx: 0,
    vy: 0,
    facing,
    hp: 1,
    maxHp: 1,
    meter: 0,
    spirit: 0,
    power: form === INVERSE_FORM ? 1 : fused ? 2 : form,
    powerTimer: form ? 600 : 0,
    powerTotal: form ? 720 : 0,
    inverse: beast ? 1 : 0,
    turning: 0,
    fused: fused ? 1 : 0,
    fusing: 0,
    feral: 0,
    touch: 0,
    venom: 0,
    action: posing ? 'victory' : 'idle',
    actionFrame: since,
    actionTotal: 0,
    comboHits: 0,
    comboDmg: 0,
    comboTimer: 0,
    lastHitDmg: 0,
    wins: 0,
    flash: since < 6 ? 6 - since : 0,
    invuln: 0,
    armor: 0,
    low: 0,
    down: 0,
    stun: 0,
    throwDir: 0,
    note: 0,
    noteTimer: 0,
  };
}

/** `form`: the one that the first of them is in, or `WITH_GIANT`. `sinceA` and `sinceB` are frames since each fighter was picked. `wild`: the rival is in its inverse form. */
export function showcase(a: number, b: number | null, stage: number, frame: number, sinceA: number, sinceB: number, wild = false, form = 0): MatchView {
  return {
    frame,
    mode: 0,
    stage: STAGES[stage].id,
    phase: 'fight',
    phaseTimer: 0,
    round: 1,
    timerSec: 0,
    hitstop: 0,
    slowmo: 0,
    shake: 0,
    superFreeze: 0,
    superOwner: 0,
    banner: '',
    winner: -1,
    score: 0,
    fighters: [standing(a, b === null ? 540 : 474, 1, sinceA, form === WITH_GIANT ? 0 : form), standing(b ?? a, b === null ? 5000 : 606, -1, sinceB, wild ? INVERSE_FORM : 0)],
    giants: [form === WITH_GIANT ? { ...NO_GIANT, stand: STANDS.indexOf('standing'), hp: 1, maxHp: 1, timer: 600 } : NO_GIANT, NO_GIANT],
    duel: 0,
    duelPush: 0,
    projectiles: [],
    sparks: [],
    events: [],
  };
}
