// ============================================================================
// The world of the titans: what the race, the climb and the last battle are
// made of. The rules live in `run.ts`, `climb.ts` and `duel.ts` (pure, 60 steps
// a second); `draw/` only reads what is here.
//
// Units are those of the arenas: a fighter is about 84 tall. Heights go UP
// from the ground, that is at 0.
// ============================================================================

export type TitanId = 'musgar' | 'abisma' | 'osario' | 'fragua' | 'ocaso';

/** One letter of the maps in `routes.ts`. */
export const CELL = 48;
export const ROW = 40;

/** What the thumbs ask for. The same buttons as in a fight, with other names. */
export interface RunInput {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  /** A or the stick up. */
  jump: boolean;
  /** B: breaks what is in front, and hurts hands and weak points. */
  hit: boolean;
  /** X: the power of the fighter, thrown at the titan. */
  shot: boolean;
  /** Y: a burst of speed. Nothing hurts while it lasts. */
  dash: boolean;
  /** The star, with the bar full. */
  best: boolean;
  /** Z and its inverse, with the spirit full. */
  power: boolean;
  invert: boolean;
}

export type Act = 'run' | 'climb' | 'duel';
/** `ready`: the countdown. `turn`: the trap goes off, or the last core breaks, and nobody controls anything. */
export type Phase = 'ready' | 'go' | 'turn' | 'won' | 'lost';

export type RunnerAction = 'idle' | 'run' | 'jump' | 'slide' | 'dash' | 'hit' | 'shot' | 'best' | 'power' | 'hurt' | 'win' | 'lose';

export interface Runner {
  x: number;
  /** Height of the feet. */
  y: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  ground: boolean;
  action: RunnerAction;
  /** Frames since the action began. */
  at: number;
  /** Sliding or crouched: half as tall. */
  low: boolean;
  hearts: number;
  maxHearts: number;
  /** Frames in which nothing hurts. */
  invuln: number;
  /** For the star and for Z, from 0 to 100. */
  meter: number;
  spirit: number;
  /** As `formOf` in `../types.ts`: 0, 1 (awakened), `INVERSE_FORM`, `INVERSE_FIRST` or `AWAKE_FIRST`. */
  form: number;
  formLeft: number;
  formTotal: number;
  /** Frames until X can be used again, out of `coolTotal`. */
  cool: number;
  coolTotal: number;
  dashCool: number;
}

export interface Titan {
  /** Where its reach begins: whoever is behind this is caught. The head is a bit behind. */
  x: number;
  /** Height that its body has been lifted (it comes out of the ground, falls...). */
  y: number;
  /** Units per frame right now. */
  speed: number;
  /** Goes around once for each gallop, from 0 to 1: the hands follow it. */
  gait: number;
  mood: 'chase' | 'roar' | 'hurt' | 'stuck';
  moodAt: number;
  /** Frames that it stays stopped. */
  stun: number;
}

/**
 * - `slam`: the open hand falls from the sky on `x`.
 * - `low`: the fist sweeps the ground from behind: to jump. `high`: the claw sweeps over it: to slide.
 * - `wave`: a shock that runs on the ground from behind: to jump.
 * - `rocks`: something that it throws falls on `x`.
 * - `burst`: the hand comes out of the ground at `x`, and stays as a wall.
 * - `breath`: its breath burns everything that is not close to the ground.
 * - `swat` (climb): the hand crosses at the height `y`, from the side `dir`.
 * - `shake` (climb): the whole body shakes; only whoever crouches holds on.
 */
export type AttackKind = 'slam' | 'low' | 'high' | 'wave' | 'rocks' | 'burst' | 'breath' | 'swat' | 'shake';

export interface Attack {
  id: number;
  kind: AttackKind;
  /** Where it hits, or where the hand is now if it moves. */
  x: number;
  y: number;
  dir: 1 | -1;
  /** Frames since it was announced. It hits from `warn` to `warn + live`, and stays harmless until `warn + live + rest`. */
  age: number;
  warn: number;
  live: number;
  rest: number;
  /** What the hand can still take while it can be reached. 0: it is not a hand, or it already hurts. */
  hp: number;
  /** Frames since it was hurt; -1 if it was not. */
  hurt: number;
  /** It already hit the player. */
  spent: boolean;
}

export interface Solid {
  id: number;
  /** `ground` goes down to the bottom of the screen; the others can be jumped through from below. `ledge` is one of the climb. */
  kind: 'ground' | 'plat' | 'weak' | 'ledge';
  x0: number;
  x1: number;
  /** Height of its top. */
  y: number;
  /** A weak one that was stepped on: frames since then, -1 before. It falls at `WEAK_FRAMES`. */
  at: number;
  /** In the climb: it only comes out once this many cores are broken. */
  after: number;
}

export const WEAK_FRAMES = 34;

export type ThingKind = 'rock' | 'wall' | 'beam' | 'spring' | 'critter' | 'spark' | 'heart' | 'beacon' | 'trap' | 'core';

export interface Thing {
  id: number;
  kind: ThingKind;
  /** Middle of its base. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Blows that it can still take. */
  hp: number;
  maxHp: number;
  /** Taken, broken, lit or used. */
  done: boolean;
  /** Frames since something last happened to it (hit, broken, stepped on, lit); 9999 if nothing did. */
  at: number;
  /** In the climb, as in `Solid`. */
  after: number;
  /** Where a critter walks to. */
  dir?: 1 | -1;
}

/** What the player throws. */
export interface Bolt {
  id: number;
  kind: 'shot' | 'best';
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
}

/** Something that happened, for the dust, the sparks and the numbers. The scene decides how it looks. */
export interface Burst {
  kind: 'dust' | 'smash' | 'spark' | 'hit' | 'bang' | 'splash' | 'heal' | 'ring' | 'text';
  x: number;
  y: number;
  age: number;
  life: number;
  /** How big, 1 is usual. For a text, what it says. */
  size: number;
  text?: string;
}

/** The last battle: both as big as mountains. `x` is in units of that scene, 780 wide. */
export interface Duel {
  /** Of the titan, from 0 to 1000. */
  hp: number;
  maxHp: number;
  /** Where its body leans, from 0 (its place) forward. */
  lean: number;
  /**
   * What it does. `high`: a claw at the head, to crouch. `low`: an arm over the clouds, to jump. `slam`: both hands from above, to step back or dash.
   * `beam`: from the crack of its mask, to crouch... `tired`: the moment to hit it.
   */
  move: 'wait' | 'high' | 'low' | 'slam' | 'beam' | 'tired' | 'hurt' | 'fall';
  at: number;
  warn: number;
  live: number;
  /** Where the hands of its `slam` fall. It follows the player until 16 frames before. */
  x: number;
  /** Round of its fury, from 0: each one is faster. */
  fury: number;
}

/** For the sounds and the vibration. */
export type RunEvent =
  | 'count' | 'go' | 'jump' | 'jump2' | 'land' | 'slide' | 'dash' | 'hit' | 'smash' | 'crack' | 'spark' | 'heart' | 'spring' | 'stomp'
  | 'shot' | 'best' | 'shot_hits' | 'hand_hurt' | 'power' | 'invert' | 'fuse' | 'form_ends' | 'hurt' | 'caught' | 'fall' | 'beacon'
  | 'step' | 'roar' | 'warn' | 'slam' | 'sweep' | 'wave' | 'rock_lands' | 'burst' | 'breath' | 'shake' | 'swat'
  | 'trap' | 'core_hit' | 'core_break' | 'titan_falls' | 'grow' | 'duel_hit' | 'won' | 'lost';

/** Everything there is on screen. `RunSim` in `run.ts` is one. */
export interface World {
  titanId: TitanId;
  /** Index of the fighter in `FIGHTERS`. */
  fighter: number;
  act: Act;
  phase: Phase;
  /** Frames since this phase began, and since everything did. */
  phaseAt: number;
  frame: number;
  /** Frames of the race that count for the time. */
  clock: number;
  endless: boolean;
  runner: Runner;
  titan: Titan;
  attacks: Attack[];
  solids: Solid[];
  things: Thing[];
  bolts: Bolt[];
  bursts: Burst[];
  duel: Duel | null;
  /** Sideways and upward limits: how long the way is, and how high the climb. */
  length: number;
  height: number;
  /** In the climb: the hand that comes up behind. Whoever is under it is caught. */
  chaser: number;
  cores: number;
  coresLeft: number;
  /** Sparks taken, and how many there were. */
  sparks: number;
  sparksTotal: number;
  /** Times that the player had to go back to a beacon. */
  falls: number;
  /** Metres of the endless race. */
  metres: number;
  /** Frames that the picture stays still after a big blow, and how much it shakes. */
  hitstop: number;
  shake: number;
  /** A big text in the middle ("RUN!"), and for how long. */
  banner: string;
  bannerAt: number;
  events: RunEvent[];
}

export interface RunResult {
  titan: TitanId;
  won: boolean;
  endless: boolean;
  metres: number;
  /** Seconds. */
  time: number;
  sparks: number;
  sparksTotal: number;
  falls: number;
  /** From 0 to 3: finished, without going back to a beacon, and with most of the sparks. */
  stars: number;
}
