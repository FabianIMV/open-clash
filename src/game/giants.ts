// ============================================================================
// The giants: the name of each one, how it strikes, how it leaves and how it
// stands. The styles are those of `giant_of` in `giant.rs`: change both,
// `npm run verify` compares them.
// ============================================================================

import type { FighterId } from './types';

/** In the order of the Rust engine. */
export const BLOWS = ['slam', 'sweep', 'cut', 'breath', 'grasp'] as const;
export const WRATHS = ['crush', 'rain', 'ray'] as const;
export const GUARDS = ['shell', 'beast', 'colossus'] as const;
export const STANDS = ['gone', 'rising', 'standing', 'striking', 'wrath', 'leaving', 'broken'] as const;

export type BlowStyle = (typeof BLOWS)[number];
export type WrathStyle = (typeof WRATHS)[number];
export type GuardStyle = (typeof GUARDS)[number];

/** Part of the Super bar that it costs, and that it costs to answer another one. */
export const CALL_COST = 50;
export const ANSWER_COST = 25;
/** Frames of a duel: when they lock hands, and when it ends. */
export const DUEL_LOCK = 30;
export const DUEL_FRAMES = DUEL_LOCK + 120;
/** Frames from its blow to its place again, as in the engine. */
export const RECOVER = 24;

export interface GiantView {
  /** Index of STANDS. */
  stand: number;
  frame: number;
  /** Frames that `stand` lasts; 0 while it only stands. */
  total: number;
  hp: number;
  maxHp: number;
  /** Frames left before it leaves on its own. */
  timer: number;
  /** Frames until it can strike again, and until another one can be called. */
  cool: number;
  rest: number;
  /** 1: the button calls it right now. */
  ready: number;
  /** Where its blow lands, and to which side. */
  at: number;
  side: number;
  flash: number;
}

/** Nobody has been called. */
export const NO_GIANT: GiantView = { stand: 0, frame: 0, total: 0, hp: 0, maxHp: 0, timer: 0, cool: 0, rest: 0, ready: 0, at: 0, side: 1, flash: 0 };

/** What the button does right now; '' when it does nothing yet. */
export type GiantCall = '' | 'GIANT' | 'ANSWER' | 'STRIKE' | 'busy';
export function callOf(mine: GiantView, theirs: GiantView): GiantCall {
  const stand = STANDS[mine.stand];
  if (stand === 'standing') return mine.cool > 0 ? 'busy' : 'STRIKE';
  if (stand !== 'gone') return 'busy';
  if (!mine.ready) return '';
  return STANDS[theirs.stand] === 'standing' || STANDS[theirs.stand] === 'striking' ? 'ANSWER' : 'GIANT';
}

export interface GiantMeta {
  name: string;
  wrathName: string;
  blow: BlowStyle;
  wrath: WrathStyle;
  guard: GuardStyle;
}

export const GIANTS: Record<FighterId, GiantMeta> = {
  kairo: { name: 'Whale of the High Winds', wrathName: 'The Sky Falls In', blow: 'sweep', wrath: 'crush', guard: 'colossus' },
  bram: { name: 'The Anvil That Stood Up', wrathName: 'Last Blow of the Shift', blow: 'slam', wrath: 'crush', guard: 'colossus' },
  vesper: { name: 'Chameleon of a Thousand Signs', wrathName: 'Every Sign Goes Out', blow: 'grasp', wrath: 'rain', guard: 'beast' },
  cora: { name: 'Octopus of the Drowned Lighthouse', wrathName: 'Night of Shipwrecks', blow: 'sweep', wrath: 'rain', guard: 'shell' },
  solis: { name: 'Giant of Boiling Glass', wrathName: 'Noon in a Bottle', blow: 'breath', wrath: 'ray', guard: 'shell' },
  umbra: { name: 'The Bell Tower That Walks', wrathName: 'The Hour Nobody Rang', blow: 'cut', wrath: 'ray', guard: 'colossus' },
  rumbo: { name: 'The Inn on the Snail', wrathName: 'No Vacancies', blow: 'slam', wrath: 'crush', guard: 'shell' },
  niva: { name: 'Mammoth of the Frozen Bells', wrathName: 'Avalanche in C Major', blow: 'sweep', wrath: 'rain', guard: 'shell' },
  tambo: { name: 'Rhino of the First Storm', wrathName: 'The Ground Claps', blow: 'slam', wrath: 'crush', guard: 'colossus' },
  oriel: { name: 'Peacock of Mirrors', wrathName: 'A Hundred Eyes of Light', blow: 'breath', wrath: 'ray', guard: 'shell' },
  nadir: { name: 'The Moth That Ate the Moon', wrathName: 'Crumbs of the Moon', blow: 'grasp', wrath: 'rain', guard: 'shell' },
  zarek: { name: 'Crocodile of the Moon River', wrathName: 'The River Closes Its Mouth', blow: 'cut', wrath: 'crush', guard: 'beast' },
  mirela: { name: 'Tiger of Seven Brushstrokes', wrathName: 'The Inkwell Tips Over', blow: 'cut', wrath: 'rain', guard: 'beast' },
  boldo: { name: 'The Tortoise With a Valley', wrathName: 'The Valley Sits Down', blow: 'slam', wrath: 'crush', guard: 'shell' },
  alba: { name: 'The Rooster That Wakes the Sun', wrathName: 'First Crow of the World', blow: 'breath', wrath: 'ray', guard: 'beast' },
  reves: { name: 'The Puppet Without Strings', wrathName: 'The Theater Turns Around', blow: 'grasp', wrath: 'ray', guard: 'colossus' },
  bruma: { name: 'The Dog That Guards the Fog', wrathName: 'The Moon Rains Lanterns', blow: 'slam', wrath: 'rain', guard: 'beast' },
  ascua: { name: 'Mother of Ash', wrathName: 'What the Mother Kept', blow: 'breath', wrath: 'ray', guard: 'colossus' },
};

/** What each style does, for the list of moves. */
export const BLOW_SAYS: Record<BlowStyle, string> = {
  slam: 'Falls on the rival',
  sweep: 'Sweeps the floor: it has to be jumped',
  cut: 'Cuts at chest height: it can be ducked',
  breath: 'Breathes and burns three times',
  grasp: 'Grabs from far away and brings the rival',
};
export const GUARD_SAYS: Record<GuardStyle, string> = {
  shell: 'Takes half of every blow',
  beast: 'Strikes more often',
  colossus: 'Hits the hardest',
};
