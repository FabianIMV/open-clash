// ============================================================================
// The race in front of a titan, 60 steps a second: how the runner moves, what
// is on the way, how the titan follows and attacks, and what the forms do.
// The climb and the last battle are in `climb.ts` and `duel.ts`, with the same
// runner. Nothing here knows about the screen or the clock of the phone.
// ============================================================================

import { fighterAt } from '../mix';
import { AWAKE_FIRST, INVERSE_FIRST, INVERSE_FORM } from '../types';
import { startClimb, stepClimb } from './climb';
import { startDuel, stepDuel } from './duel';
import { climbOf, emptyLevel, nextPiece, sparksIn, wayOf, type Level } from './routes';
import { WEAK_FRAMES, type Act, type Attack, type AttackKind, type Bolt, type Burst, type Duel, type Phase, type RunEvent, type RunInput, type Runner, type RunnerAction, type RunResult, type Solid, type Thing, type Titan, type TitanId, type World } from './types';

export const EMPTY_INPUT: RunInput = { left: false, right: false, up: false, down: false, jump: false, hit: false, shot: false, dash: false, best: false, power: false, invert: false };

// ------------------------------------------------------------------- numbers

const GRAVITY = 0.62;
const JUMP = 12.2;
const JUMP_AGAIN = 10.6;
const SPRING = 20.5;
const COYOTE = 6;
const BUFFER = 7;
export const TALL = 84;
export const LOW = 34;
const HALF = 14;
const SLIDE_MIN = 18;
const SLIDE_FAST = 45;
const CRAWL = 3.4;
const DASH = { frames: 14, speed: 12, cool: 40 };
const HIT = { frames: 16, from: 3, to: 11 };
const SHOT_COOL = 100;
const BEST_FRAMES = 34;
const TURN_FRAMES = 24;
const FORM_FRAMES = 540;
const FUSION_FRAMES = 720;
const PER_SPARK = 3.2;
const SAFE = 90;
const STUMBLE = 22;
/** Share of the sparks that gives the third star. */
export const MOST = 0.8;
/** Of a gallop. */
const STRIDE = 520;

/** What changes with the difficulty: easy, normal and hard. */
export const HARDNESS = [
  { hearts: 6, gap: 410, slack: 0.55, warn: 60, chaser: 0.5 },
  { hearts: 5, gap: 330, slack: 0.48, warn: 50, chaser: 0.72 },
  { hearts: 4, gap: 270, slack: 0.4, warn: 42, chaser: 1 },
] as const;

/** How long the hand hurts, how long it stays there, and what it can take. */
const HANDS: Record<AttackKind, { live: number; rest: number; hp: number }> = {
  slam: { live: 6, rest: 54, hp: 3 },
  low: { live: 120, rest: 12, hp: 0 },
  high: { live: 120, rest: 12, hp: 0 },
  wave: { live: 120, rest: 4, hp: 0 },
  rocks: { live: 6, rest: 18, hp: 0 },
  burst: { live: 8, rest: 84, hp: 3 },
  breath: { live: 46, rest: 10, hp: 0 },
  swat: { live: 52, rest: 8, hp: 0 },
  shake: { live: 40, rest: 6, hp: 0 },
};
const SWEEP = 14;
export const SLAM_R = 56;
const ROCK_R = 40;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Everything that a beacon remembers. */
interface Memory {
  act: Act;
  x: number;
  y: number;
  all: { solids: Solid[]; things: Thing[] };
  mark: number;
  sparks: number;
  meter: number;
  spirit: number;
  cores: number;
  chaser: number;
  duel: Duel | null;
}

const copy = <T extends object>(list: T[]): T[] => list.map((o) => ({ ...o }));

export interface RunOptions {
  titan: TitanId;
  fighter: number;
  difficulty: 0 | 1 | 2;
  endless?: boolean;
  seed: number;
}

export class RunSim implements World {
  readonly titanId: TitanId;
  readonly fighter: number;
  readonly endless: boolean;
  readonly hard: (typeof HARDNESS)[number];
  act: Act = 'run';
  phase: Phase = 'ready';
  phaseAt = 0;
  frame = 0;
  clock = 0;
  runner: Runner;
  titan: Titan;
  attacks: Attack[] = [];
  /** Only what is near: everything is in `level`. */
  solids: Solid[] = [];
  things: Thing[] = [];
  bolts: Bolt[] = [];
  bursts: Burst[] = [];
  duel: Duel | null = null;
  length = 0;
  height = 0;
  chaser = -9999;
  cores = 0;
  coresLeft = 3;
  sparks = 0;
  sparksTotal = 0;
  falls = 0;
  metres = 0;
  hitstop = 0;
  shake = 0;
  banner = '';
  bannerAt = 0;
  events: RunEvent[] = [];

  // ---- what only the rules need
  /** Jumps left in the air. */
  jumps = 1;
  /** Frames since each thing began, -1 when it is not happening. */
  hitAt = -1;
  shotAt = -1;
  bestAt = -1;
  dashAt = -1;
  /** Which way it goes: in the last battle nobody turns around for it. */
  dashDir: 1 | -1 = 1;
  powerAt = -1;
  /** Frames without control, and whether it hurt. */
  stumble = 0;
  /** Frames falling through every ledge. */
  slip = 0;
  /** In the last battle: blows since the titan was last tired. */
  duelRow = 0;
  level: Level;
  readonly power: number;
  private readonly speed: number;
  private readonly reach: number;
  private seed: number;
  private ids = 1;
  private slideAt = 0;
  private slideFast = false;
  private sinceGround = 0;
  private jumpWanted = 0;
  /** Frames since a jump, that lets it be cut; -1 for a spring. */
  private jumpAge = -1;
  private wasHeld = false;
  private struck = new Set<number>();
  private kept: RunInput | null = null;
  private keptSpeed = 0;
  private nextForm = 0;
  private mark = 0;
  private solidAt = 0;
  private thingAt = 0;
  private pieces = 0;
  private memory: Memory;

  constructor(o: RunOptions) {
    const f = fighterAt(o.fighter);
    this.titanId = o.titan;
    this.fighter = o.fighter;
    this.endless = o.endless === true;
    this.hard = HARDNESS[o.difficulty];
    this.speed = 6.3 + 0.12 * f.speed;
    this.power = f.power;
    this.reach = 74 + 6 * f.reach;
    this.seed = (o.seed | 0) || 1;
    this.runner = {
      x: 200, y: 0, vx: 0, vy: 0, facing: 1, ground: true, action: 'idle', at: 0, low: false,
      hearts: this.hard.hearts, maxHearts: this.hard.hearts, invuln: 0, meter: 0, spirit: 0,
      form: 0, formLeft: 0, formTotal: 1, cool: 0, coolTotal: SHOT_COOL, dashCool: 0,
    };
    this.titan = { x: 200 - this.hard.gap - 80, y: 0, speed: 0, gait: 0, mood: 'chase', moodAt: 0, stun: 0 };
    if (this.endless) {
      this.level = emptyLevel();
      this.grow();
    } else {
      this.level = wayOf(o.titan);
      this.length = this.level.things.find((t) => t.kind === 'trap')?.x ?? this.level.length;
      this.sparksTotal = sparksIn(this.level) + sparksIn(climbOf(o.titan));
    }
    this.look();
    this.memory = this.remember();
    this.say('RUN!');
  }

  // ------------------------------------------------------------ small tools

  random(): number {
    this.seed = (this.seed + 0x6d2b79f5) | 0;
    let t = Math.imul(this.seed ^ (this.seed >>> 15), 1 | this.seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  tell(e: RunEvent): void {
    this.events.push(e);
  }

  say(banner: string): void {
    this.banner = banner;
    this.bannerAt = 0;
  }

  burst(kind: Burst['kind'], x: number, y: number, size = 1, life = 24, text?: string): void {
    this.bursts.push({ kind, x, y, age: 0, life, size, text });
    if (this.bursts.length > 40) this.bursts.shift();
  }

  quake(n: number): void {
    this.shake = Math.max(this.shake, n);
  }

  enter(phase: Phase): void {
    this.phase = phase;
    this.phaseAt = 0;
  }

  /** The runner is in a fusion, or in one of its two halves. */
  private get swift(): boolean {
    const f = this.runner.form;
    return f === 1 || f === INVERSE_FIRST || f === AWAKE_FIRST;
  }

  get wild(): boolean {
    const f = this.runner.form;
    return f >= INVERSE_FORM;
  }

  get tall(): number {
    return this.runner.low ? LOW : TALL;
  }

  /** What a blow takes from a weak point. */
  get blow(): number {
    return (0.7 + 0.1 * this.power) * (this.wild ? 2 : 1);
  }

  get top(): number {
    return (this.act === 'run' ? this.speed : 5.2) * (this.swift ? 1.12 : 1);
  }

  charge(meter: number): void {
    this.runner.meter = Math.min(100, this.runner.meter + meter);
  }

  stunTitan(frames: number, mood: Titan['mood'] = 'hurt'): void {
    this.titan.stun = Math.max(this.titan.stun, frames);
    this.titan.mood = mood;
    this.titan.moodAt = 0;
  }

  // -------------------------------------------------- what is near, and beacons

  /** The endless way is made as somebody runs on it. */
  private grow(): void {
    while (this.level.length < this.runner.x + 2600) nextPiece(this.level, this.titanId, this.pieces++, () => this.random());
  }

  /** Fills `solids` and `things` with what is around the runner. */
  look(fresh = true): void {
    const { solids, things } = this.level;
    if (this.act !== 'run') {
      this.solids = solids;
      this.things = things;
      return;
    }
    const [from, to] = [this.runner.x - 1300, this.runner.x + 1600];
    if (fresh) {
      this.solids = [];
      this.things = [];
      this.solidAt = this.thingAt = 0;
    }
    while (this.solidAt < solids.length && solids[this.solidAt].x0 < to) {
      const s = solids[this.solidAt++];
      if (s.x1 > from) this.solids.push(s);
    }
    while (this.thingAt < things.length && things[this.thingAt].x < to) {
      const t = things[this.thingAt++];
      if (t.x > from) this.things.push(t);
    }
    if (this.frame % 40 === 0) {
      this.solids = this.solids.filter((s) => s.x1 > from);
      this.things = this.things.filter((t) => t.x > from);
      if (this.endless) this.forget(from);
    }
  }

  /** What was left behind in an endless race is not needed any more. */
  private forget(from: number): void {
    const { level } = this;
    const [s, t] = [level.solids.findIndex((k) => k.x1 > from), level.things.findIndex((k) => k.x > from)];
    if (s > 0) {
      level.solids.splice(0, s);
      this.solidAt -= s;
    }
    if (t > 0) {
      level.things.splice(0, t);
      this.thingAt -= t;
    }
    const m = level.marks.findIndex((k) => k.x > from);
    if (m > 0 && m <= this.mark) {
      level.marks.splice(0, m);
      this.mark -= m;
    }
  }

  /** Height of what is under the runner. */
  floor(): number {
    const r = this.runner;
    let y = 0;
    for (const s of this.solids) if (s.y <= r.y + 2 && s.y > y && s.after <= this.cores && s.x0 < r.x && s.x1 > r.x) y = s.y;
    return y;
  }

  private remember(): Memory {
    const r = this.runner;
    return {
      act: this.act, x: r.x, y: this.floor(), all: { solids: copy(this.level.solids), things: copy(this.level.things) }, mark: this.mark,
      sparks: this.sparks, meter: r.meter, spirit: r.spirit, cores: this.cores, chaser: this.chaser, duel: this.duel && { ...this.duel },
    };
  }

  /** Somebody who loses comes back to this moment. */
  save(): void {
    if (!this.endless) this.memory = this.remember();
  }

  /** Back to the last beacon, to the last core or to the last round, with every heart. */
  retry(): void {
    const m = this.memory;
    const r = this.runner;
    this.falls++;
    if (this.endless) {
      this.level = emptyLevel();
      this.pieces = 0;
      this.metres = 0;
      this.clock = 0;
      this.sparks = 0;
      this.mark = 0;
      r.x = 200;
      this.grow();
    } else {
      this.level = { ...this.level, solids: copy(m.all.solids), things: copy(m.all.things) };
      this.act = m.act;
      this.mark = m.mark;
      this.sparks = m.sparks;
      this.cores = m.cores;
      this.coresLeft = 3 - m.cores;
      this.chaser = m.chaser;
      this.duel = m.duel && { ...m.duel };
      r.x = m.x;
    }
    Object.assign(r, { y: this.endless ? 0 : m.y, vx: 0, vy: 0, facing: 1, ground: true, action: 'idle', at: 0, low: false, hearts: r.maxHearts, invuln: 0, meter: this.endless ? 0 : m.meter, spirit: this.endless ? 0 : m.spirit, form: 0, formLeft: 0, cool: 0, dashCool: 0 });
    this.hitAt = this.shotAt = this.bestAt = this.dashAt = this.powerAt = -1;
    this.stumble = this.slip = this.duelRow = this.hitstop = this.shake = 0;
    this.jumps = 1;
    this.kept = null;
    this.attacks = [];
    this.bolts = [];
    this.bursts = [];
    this.titan = { x: r.x - this.hard.gap - 80, y: 0, speed: 0, gait: 0, mood: 'chase', moodAt: 0, stun: 0 };
    this.look();
    this.say(this.act === 'run' ? 'RUN!' : this.act === 'climb' ? 'CLIMB!' : 'FIGHT!');
    this.enter('ready');
  }

  result(): RunResult {
    const won = this.phase === 'won';
    const most = this.sparksTotal > 0 && this.sparks >= this.sparksTotal * MOST;
    return {
      titan: this.titanId, won, endless: this.endless, metres: this.metres, time: Math.floor(this.clock / 60), sparks: this.sparks, sparksTotal: this.sparksTotal, falls: this.falls,
      stars: won ? 1 + (this.falls === 0 ? 1 : 0) + (most ? 1 : 0) : 0,
    };
  }

  // ------------------------------------------------------------------ a step

  step(input: RunInput, taps: RunInput): void {
    this.events = [];
    this.frame++;
    this.bannerAt++;
    if (this.shake > 0) this.shake = Math.max(0, this.shake - 0.5);
    for (const b of this.bursts) b.age++;
    if (this.bursts.some((b) => b.age >= b.life)) this.bursts = this.bursts.filter((b) => b.age < b.life);
    if (this.hitstop > 0) {
      // A button touched now is not lost
      this.hitstop--;
      const old = this.kept;
      this.kept = { ...taps };
      if (old) for (const k of Object.keys(old) as Array<keyof RunInput>) this.kept[k] = this.kept[k] || old[k];
      return;
    }
    if (this.kept) {
      const old = this.kept;
      taps = { ...taps };
      for (const k of Object.keys(old) as Array<keyof RunInput>) taps[k] = taps[k] || old[k];
      this.kept = null;
    }
    this.phaseAt++;
    if (this.phase === 'ready') return this.stepReady();
    if (this.phase === 'won' || this.phase === 'lost') return this.stepOver();
    const free = this.phase === 'go';
    if (free) this.clock++;
    this.control(free ? input : EMPTY_INPUT, free ? taps : EMPTY_INPUT);
    this.stepThings();
    this.stepBolts();
    if (this.act === 'run') this.stepRace();
    else if (this.act === 'climb') stepClimb(this);
    else stepDuel(this);
    this.stepAttacks();
    this.show();
  }

  /** The count before the start. */
  private stepReady(): void {
    const first = this.falls === 0 && this.act === 'run' && this.clock === 0;
    const wait = first ? 100 : 50;
    if (first && (this.phaseAt === 1 || this.phaseAt === 34 || this.phaseAt === 67)) this.tell('count');
    if (this.act === 'run') {
      this.titan.gait = (this.titan.gait + 0.006) % 1;
      if (this.phaseAt === (first ? 40 : 10)) {
        this.titan.mood = 'roar';
        this.titan.moodAt = 0;
        this.tell('roar');
        this.quake(5);
      }
      this.titan.moodAt++;
      if (this.titan.moodAt > 50) this.titan.mood = 'chase';
    }
    this.runner.at++;
    if (this.phaseAt < wait) return;
    this.say(this.act === 'run' ? 'RUN!' : this.act === 'climb' ? 'CLIMB!' : 'FIGHT!');
    this.tell('go');
    this.enter('go');
  }

  /** After the end everything settles down. */
  private stepOver(): void {
    const r = this.runner;
    r.at++;
    r.vx *= 0.85;
    this.fall();
    if (this.phase === 'lost' && this.act === 'run') this.titan.moodAt++;
  }

  // -------------------------------------------------------------- the runner

  private control(i: RunInput, t: RunInput): void {
    const r = this.runner;
    const held = i.jump || i.up;
    const jump = t.jump || t.up || (held && !this.wasHeld);
    this.wasHeld = held || t.jump || t.up;
    if (jump) this.jumpWanted = BUFFER;
    else if (this.jumpWanted > 0) this.jumpWanted--;
    if (r.invuln > 0) r.invuln--;
    if (r.cool > 0) r.cool--;
    if (r.dashCool > 0) r.dashCool--;
    if (this.slip > 0) this.slip--;
    this.stepForm();
    if (this.powerAt >= 0) return this.stepPower();
    if (this.stumble > 0) {
      this.stumble--;
      if (r.ground) r.vx *= 0.9;
      return this.fall();
    }
    this.buttons(i, t);
    this.crouch(i);
    this.walk(i, held);
    this.fall();
  }

  private buttons(i: RunInput, t: RunInput): void {
    const r = this.runner;
    const want = (k: 'power' | 'invert') => (t[k] || i[k]) && r.spirit >= 100;
    if (this.phase === 'go' && (want('power') || want('invert'))) return this.turn(want('power') ? 'power' : 'invert');
    if (this.dashAt < 0 && t.dash && r.dashCool <= 0) {
      this.dashAt = 0;
      r.dashCool = DASH.cool;
      if (i.left !== i.right) r.facing = i.left ? -1 : 1;
      this.dashDir = r.facing;
      this.burst('dust', r.x - r.facing * 20, r.y, 1.2);
      this.tell('dash');
    }
    if (this.hitAt < 0 && this.bestAt < 0 && (t.hit || i.hit)) {
      this.hitAt = 0;
      this.struck.clear();
      this.tell('hit');
    }
    if (this.shotAt < 0 && this.bestAt < 0 && t.shot && r.cool <= 0) {
      this.shotAt = 0;
      r.cool = SHOT_COOL;
      this.tell('shot');
    }
    if (this.bestAt < 0 && t.best && r.meter >= 100) {
      this.bestAt = 0;
      this.hitAt = this.shotAt = -1;
      r.meter = 0;
      this.tell('best');
      this.hitstop = 8;
    }
    if (this.hitAt >= 0) {
      if (this.hitAt >= HIT.from && this.hitAt <= HIT.to) this.strike();
      if (++this.hitAt >= HIT.frames) this.hitAt = -1;
    }
    if (this.shotAt >= 0) {
      if (this.shotAt === 5) this.throwBolt('shot');
      if (++this.shotAt >= 16) this.shotAt = -1;
    }
    if (this.bestAt >= 0) {
      if (this.bestAt === 10) this.throwBolt('best');
      if (++this.bestAt >= BEST_FRAMES) this.bestAt = -1;
    }
  }

  private crouch(i: RunInput): void {
    const r = this.runner;
    if (!r.ground) {
      if (r.low && !this.roof()) r.low = false;
      // Down in the air: straight to the ground
      if (i.down && r.vy < 9 && this.dashAt < 0) r.vy = Math.min(r.vy, -15);
      return;
    }
    if (i.down && !r.low) {
      r.low = true;
      this.slideAt = 0;
      this.slideFast = Math.abs(r.vx) >= 4;
      if (this.slideFast) this.tell('slide');
    } else if (r.low) {
      this.slideAt++;
      const held = i.down || (this.slideFast && this.slideAt < SLIDE_MIN);
      if (!held && !this.roof()) r.low = false;
    }
  }

  /** Something hangs over whoever is crouched. */
  private roof(): boolean {
    const r = this.runner;
    return this.things.some((t) => t.kind === 'beam' && !t.done && Math.abs(t.x - r.x) < t.w / 2 + HALF && t.y < r.y + TALL && t.y >= r.y + LOW - 2);
  }

  private walk(i: RunInput, held: boolean): void {
    const r = this.runner;
    const dir = Number(i.right) - Number(i.left);
    if (this.dashAt >= 0) {
      r.vx = DASH.speed * this.dashDir;
      r.vy = 0;
      if (++this.dashAt >= DASH.frames) {
        this.dashAt = -1;
        r.vx = this.top * this.dashDir;
      }
    } else {
      const back = this.act === 'run' && dir < 0 ? 4 : this.top;
      let goal = dir * back;
      const sliding = r.low && r.ground;
      if (sliding) goal = this.slideFast && this.slideAt < SLIDE_FAST ? (dir || r.facing) * this.top * 1.05 : dir * CRAWL;
      const speed = r.ground ? (sliding ? 0.25 : this.act === 'run' ? 0.5 : 0.7) : this.act === 'run' ? 0.35 : 0.5;
      const step = goal === 0 && !r.ground ? speed * 0.4 : speed;
      r.vx += clamp(goal - r.vx, -step, step);
      if (dir && this.hitAt < 0) r.facing = dir > 0 ? 1 : -1;
    }
    this.jump(held);
  }

  private jump(held: boolean): void {
    const r = this.runner;
    this.sinceGround = r.ground ? 0 : this.sinceGround + 1;
    if (this.jumpWanted > 0 && !this.roof()) {
      const first = r.ground || this.sinceGround <= COYOTE;
      if (first || (this.jumps > 0 && r.vy < 9)) {
        r.vy = first ? JUMP : JUMP_AGAIN;
        r.low = false;
        this.dashAt = -1;
        this.jumpAge = 0;
        this.jumpWanted = 0;
        this.sinceGround = 99;
        if (!first) this.jumps--;
        r.ground = false;
        this.burst(first ? 'dust' : 'ring', r.x, r.y, first ? 0.8 : 1, 16);
        this.tell(first ? 'jump' : 'jump2');
      }
    }
    // Letting go early makes the jump lower
    if (this.jumpAge >= 0) {
      this.jumpAge++;
      if (r.vy <= 0) this.jumpAge = -1;
      else if (!held && this.jumpAge > 5 && r.vy > 5.5) r.vy = 5.5;
    }
  }

  /** Moves the runner, and finds where it stands. */
  fall(): void {
    const r = this.runner;
    if (this.dashAt < 0) r.vy = Math.max(-16, r.vy - GRAVITY);
    const was = r.y;
    r.x += r.vx;
    this.sides();
    r.y += r.vy;
    const stood = r.ground;
    r.ground = false;
    if (r.vy <= 0) {
      let best = -1e9;
      let on: Solid | null = null;
      for (const s of this.solids) {
        if (r.x + HALF * 0.7 < s.x0 || r.x - HALF * 0.7 > s.x1 || s.y > was + 0.5 || s.y < r.y || s.y <= best) continue;
        if (s.at >= WEAK_FRAMES || s.after > this.cores || (this.slip > 0 && s.kind !== 'ground')) continue;
        best = s.y;
        on = s;
      }
      for (const t of this.things) {
        if (t.done || (t.kind !== 'rock' && t.kind !== 'wall' && t.kind !== 'beam') || this.wild) continue;
        const top = t.y + t.h;
        if (Math.abs(t.x - r.x) > t.w / 2 + HALF * 0.6 || top > was + 0.5 || top < r.y || top <= best) continue;
        best = top;
        on = null;
        // Straight down: it breaks
        if (t.kind === 'rock' && r.vy < -14) this.smash(t);
      }
      if (best > -1e8) this.land(best, on, stood);
    }
    if (r.y < -190 && this.act !== 'climb') this.pit();
  }

  private land(y: number, on: Solid | null, stood: boolean): void {
    const r = this.runner;
    if (!stood && r.vy < -5) {
      this.tell('land');
      this.burst('dust', r.x, y, r.vy < -13 ? 1.5 : 0.8);
      if (r.vy < -14) this.quake(2);
    }
    r.y = y;
    r.vy = 0;
    r.ground = true;
    this.jumps = this.swift ? 2 : 1;
    if (on?.kind === 'weak' && on.at < 0) {
      on.at = 0;
      this.tell('crack');
    }
  }

  /** Higher ground stops the way, unless it is a low step. */
  private sides(): void {
    const r = this.runner;
    if (this.act !== 'run') {
      const [a, b] = this.act === 'climb' ? [16, this.length - 16] : [40, 520];
      if (r.x < a || r.x > b) r.vx = 0;
      r.x = clamp(r.x, a, b);
      return;
    }
    for (const s of this.solids) {
      if (s.kind !== 'ground' || s.y <= r.y + 0.5 || r.x + HALF < s.x0 || r.x - HALF > s.x1) continue;
      if (s.y <= r.y + 24 && r.vy <= 0.1) {
        r.y = s.y;
        continue;
      }
      if (r.x < (s.x0 + s.x1) / 2) r.x = s.x0 - HALF - 0.1;
      else r.x = s.x1 + HALF + 0.1;
      if (this.dashAt >= 0) this.dashAt = -1;
      r.vx = 0;
    }
  }

  /** Into a hole: a heart less, and back over the ground ahead. */
  private pit(): void {
    const r = this.runner;
    this.tell('fall');
    this.burst('splash', r.x, -120, 1.5);
    r.invuln = 0;
    this.dashAt = -1;
    if (!this.hurt('pit')) return;
    const ahead = this.solids.filter((s) => s.kind === 'ground' && s.x1 > r.x + 20 && s.x1 - s.x0 >= 96).sort((a, b) => a.x0 - b.x0)[0];
    if (ahead) {
      r.x = Math.max(r.x, ahead.x0 + 50);
      r.y = ahead.y + 150;
    } else r.y = 200;
    r.vx = 3;
    r.vy = 0;
    this.stumble = 0;
    this.jumps = 1;
    this.titan.stun = Math.max(this.titan.stun, 24);
  }

  /** Takes a heart, if anything can hurt now. */
  hurt(by: 'pit' | 'caught' | 'blow'): boolean {
    const r = this.runner;
    if (this.phase !== 'go' || r.invuln > 0 || this.dashAt >= 0 || this.powerAt >= 0 || this.bestAt >= 0) return false;
    r.hearts--;
    r.invuln = SAFE;
    this.tell(by === 'caught' ? 'caught' : 'hurt');
    this.burst('bang', r.x, r.y + 44, 1.2);
    this.hitstop = 7;
    this.quake(8);
    this.hitAt = this.shotAt = -1;
    if (r.hearts <= 0) {
      r.vy = 7;
      r.vx = -2;
      this.tell('lost');
      this.enter('lost');
      return false;
    }
    if (by === 'blow') {
      this.stumble = 12;
      r.vy = Math.max(r.vy, 5);
      r.vx *= 0.4;
      r.ground = false;
    }
    return true;
  }

  /** Against something hard: no heart, but time. */
  private bump(): void {
    const r = this.runner;
    if (this.stumble > 0) return;
    this.stumble = STUMBLE;
    this.dashAt = -1;
    r.vx = -r.facing * 3;
    this.tell('crack');
    this.burst('hit', r.x + r.facing * 20, r.y + 40, 0.8);
    this.quake(3);
  }

  // --------------------------------------------------------------- the forms

  private turn(button: 'power' | 'invert'): void {
    const r = this.runner;
    const own = button === 'power' ? 1 : INVERSE_FORM;
    const fused = r.form >= INVERSE_FIRST;
    this.nextForm = fused ? r.form : r.form && r.form !== own ? (r.form === INVERSE_FORM ? INVERSE_FIRST : AWAKE_FIRST) : own;
    r.spirit = 0;
    this.powerAt = 0;
    this.keptSpeed = r.vx;
    this.hitAt = this.shotAt = this.dashAt = -1;
    this.titan.stun = Math.max(this.titan.stun, TURN_FRAMES + 6);
    this.tell(this.nextForm >= INVERSE_FIRST ? 'fuse' : this.nextForm === INVERSE_FORM ? 'invert' : 'power');
  }

  private stepPower(): void {
    const r = this.runner;
    if (++this.powerAt < TURN_FRAMES) return;
    this.powerAt = -1;
    r.form = this.nextForm;
    r.formTotal = r.formLeft = r.form >= INVERSE_FIRST ? FUSION_FRAMES : FORM_FRAMES;
    r.invuln = Math.max(r.invuln, 20);
    r.vx = Math.max(this.keptSpeed, 0);
    this.jumps = 2;
    this.burst('ring', r.x, r.y + 40, 2, 20);
    this.quake(5);
  }

  private stepForm(): void {
    const r = this.runner;
    if (!r.form || this.powerAt >= 0 || --r.formLeft > 0) return;
    r.form = 0;
    r.formLeft = 0;
    this.jumps = Math.min(this.jumps, 1);
    this.tell('form_ends');
  }

  // --------------------------------------------------- blows, shots and stars

  /** The blow is out: everything in front takes it once. */
  private strike(): void {
    const r = this.runner;
    const reach = (x: number, half: number) => {
      const d = (x - r.x) * r.facing;
      return d > -half - 24 && d < half + this.reach;
    };
    for (const t of this.things) {
      if (t.done || t.after > this.cores || this.struck.has(t.id)) continue;
      if (!reach(t.x, t.w / 2) || t.y > r.y + 100 || t.y + t.h < r.y - 14) continue;
      if (t.kind === 'rock' || t.kind === 'critter') this.smash(t);
      else if (t.kind === 'wall') this.chip(t, this.power >= 4 || r.form ? 2 : 1);
      else if (t.kind === 'core') this.hurtCore(t, this.blow);
      else continue;
      this.struck.add(t.id);
      this.charge(5);
    }
    for (const a of this.attacks) {
      if (a.hp <= 0 || a.age < a.warn + a.live || this.struck.has(-a.id) || !reach(a.x, 50) || r.y > a.y + 150) continue;
      this.struck.add(-a.id);
      this.hurtHand(a, this.wild ? 2 : 1);
    }
  }

  hurtHand(a: Attack, n: number): void {
    a.hp -= n;
    a.hurt = 0;
    this.charge(8);
    this.hitstop = 3;
    this.burst('hit', a.x, a.y + 50, 1.3);
    this.tell('hand_hurt');
    if (a.hp > 0) return;
    a.hp = 0;
    a.age = Math.max(a.age, a.warn + a.live + a.rest - 10);
    this.stunTitan(64);
    this.charge(15);
    this.hitstop = 8;
    this.quake(9);
    this.burst('spark', a.x, a.y + 60, 2, 34);
    this.tell('roar');
  }

  smash(t: Thing): void {
    t.done = true;
    t.at = 0;
    t.hp = 0;
    this.burst('smash', t.x, t.y + t.h / 2, t.kind === 'wall' || t.kind === 'beam' ? 1.6 : 1);
    this.tell(t.kind === 'critter' ? 'stomp' : 'smash');
  }

  private chip(t: Thing, n: number): void {
    t.hp -= n;
    t.at = 0;
    if (t.hp <= 0) {
      this.smash(t);
      this.hitstop = 2;
      return;
    }
    this.tell('crack');
    this.burst('hit', t.x - 10, this.runner.y + 46, 0.9);
  }

  hurtCore(t: Thing, n: number): void {
    if (t.done) return;
    t.hp -= n;
    t.at = 0;
    this.hitstop = Math.max(this.hitstop, 2);
    this.burst('hit', t.x, t.y + 40, 1.2);
    if (t.hp > 0) return this.tell('core_hit');
    t.done = true;
    t.hp = 0;
    this.cores++;
    this.coresLeft = Math.max(0, this.coresLeft - 1);
    this.hitstop = 16;
    this.quake(14);
    this.charge(20);
    this.burst('spark', t.x, t.y + 40, 3, 44);
    this.burst('bang', t.x, t.y + 40, 2.4, 30);
    this.tell('core_break');
  }

  /** Where a shot goes: a hand that can be reached, a weak point, or the face. */
  private aim(): [number, number] {
    const r = this.runner;
    if (this.act === 'duel') return [600 - (this.duel?.lean ?? 0), 190];
    if (this.act === 'climb') {
      const core = this.things.find((t) => t.kind === 'core' && !t.done && t.after <= this.cores && Math.abs(t.y - r.y) < 260);
      return core ? [core.x, core.y + 40] : [r.x, this.chaser - 30];
    }
    const hand = this.attacks.filter((a) => a.hp > 0 && a.age < a.warn + a.live + a.rest - 12 && Math.abs(a.x - r.x) < 620).sort((a, b) => Math.abs(a.x - r.x) - Math.abs(b.x - r.x))[0];
    return hand ? [hand.x, hand.y + 50] : [this.titan.x - 40, 250];
  }

  private throwBolt(kind: Bolt['kind']): void {
    const r = this.runner;
    const [x, y] = this.aim();
    const from = [r.x + Math.sign(x - r.x) * 26, r.y + (r.low ? 24 : 50)];
    const d = Math.hypot(x - from[0], y - from[1]) || 1;
    const v = kind === 'best' ? 22 : 17;
    this.bolts.push({ id: this.ids++, kind, x: from[0], y: from[1], vx: ((x - from[0]) / d) * v, vy: ((y - from[1]) / d) * v, age: 0 });
    if (kind !== 'best') return;
    // The star also clears the way
    this.quake(10);
    this.attacks = [];
    for (const t of this.things) {
      if (t.done || t.after > this.cores || t.x < r.x - 200 || t.x > r.x + 520 || Math.abs(t.y - r.y) > 320) continue;
      if (t.kind === 'rock' || t.kind === 'wall' || t.kind === 'beam' || t.kind === 'critter') this.smash(t);
    }
  }

  private stepBolts(): void {
    if (this.bolts.length === 0) return;
    for (const b of this.bolts) {
      b.age++;
      const [x, y] = this.aim();
      const v = Math.hypot(b.vx, b.vy);
      const d = Math.hypot(x - b.x, y - b.y);
      if (d <= v + 30 || b.age > 90) {
        this.boltHits(b, x, y);
        b.age = 999;
        continue;
      }
      b.vx = ((x - b.x) / d) * v;
      b.vy = ((y - b.y) / d) * v;
      b.x += b.vx;
      b.y += b.vy;
    }
    this.bolts = this.bolts.filter((b) => b.age < 999);
  }

  private boltHits(b: Bolt, x: number, y: number): void {
    const best = b.kind === 'best';
    this.tell('shot_hits');
    this.burst('bang', x, y, best ? 3 : 1.4, best ? 36 : 22);
    if (best) {
      this.hitstop = 10;
      this.quake(14);
    } else this.charge(6);
    if (this.act === 'duel') {
      if (this.duel) this.hitTitan(best ? 150 : 34 + this.power * 3);
      return;
    }
    if (this.act === 'climb') {
      const core = this.things.find((t) => t.kind === 'core' && !t.done && Math.abs(t.x - x) < 20 && Math.abs(t.y - y) < 60);
      if (core) this.hurtCore(core, (best ? 6 : 1.8) * (this.wild ? 1.5 : 1));
      else this.chaser -= best ? 260 : 40;
      return;
    }
    const hand = best ? undefined : this.attacks.find((a) => a.hp > 0 && Math.abs(a.x - x) < 30);
    if (hand) this.hurtHand(hand, 1);
    else this.stunTitan(best ? 110 : 10 + 2 * this.power);
    if (best) this.tell('roar');
  }

  /** In the last battle: what the titan loses. */
  hitTitan(n: number): void {
    const d = this.duel;
    if (!d || d.move === 'fall' || d.move === 'hurt') return;
    // Outside of its weak moment it hardly feels it
    d.hp = Math.max(0, d.hp - n * (d.move === 'tired' ? 1 : 0.35) * (this.wild ? 1.6 : 1));
    this.charge(4);
    this.tell('duel_hit');
  }

  // ------------------------------------------------------- what is on the way

  private stepThings(): void {
    const r = this.runner;
    if (this.act === 'duel') return;
    for (const s of this.solids) {
      if (s.kind === 'weak' && s.at >= 0) s.at++;
      // In the climb they come back
      if (this.act === 'climb' && s.at > 240) s.at = -1;
    }
    const over = (t: Thing, grow = 0) => Math.abs(t.x - r.x) < t.w / 2 + HALF + grow && t.y < r.y + this.tall + grow && t.y + t.h > r.y - grow;
    for (const t of this.things) {
      if (t.at < 9999) t.at++;
      if (t.done || t.after > this.cores) continue;
      if (t.kind === 'critter') this.crawl(t);
      const magnet = t.kind === 'spark' && this.swift ? 120 : 0;
      if (magnet && over(t, magnet)) {
        t.x += (r.x - t.x) * 0.24 + r.vx * 0.8;
        t.y += (r.y + 40 - t.y) * 0.24;
      }
      if (Math.abs(t.x - r.x) > 200 && t.kind !== 'trap' && t.kind !== 'beacon' && t.w < 200) continue;
      switch (t.kind) {
        case 'spark':
          if (over(t, 10)) this.take(t);
          break;
        case 'heart':
          if (!over(t, 8)) break;
          t.done = true;
          t.at = 0;
          r.hearts = Math.min(r.maxHearts, r.hearts + 1);
          this.burst('heal', r.x, r.y + 50, 1.4, 30);
          this.tell('heart');
          break;
        case 'spring':
          if (r.vy <= 0 && r.y <= t.y + t.h && r.y >= t.y - 1 && Math.abs(t.x - r.x) < t.w / 2 + HALF && this.phase === 'go') {
            r.vy = SPRING;
            r.ground = false;
            r.low = false;
            this.jumpAge = -1;
            this.sinceGround = 99;
            this.jumps = this.swift ? 2 : 1;
            t.at = 0;
            this.tell('spring');
          }
          break;
        case 'critter':
          if (over(t)) this.meet(t);
          break;
        case 'rock':
        case 'wall':
        case 'beam':
          this.obstacle(t);
          break;
        case 'beacon':
          if (r.x < t.x || this.phase !== 'go') break;
          t.done = true;
          t.at = 0;
          this.save();
          this.burst('ring', t.x, 90, 1.6, 26);
          this.tell('beacon');
          break;
        case 'trap':
          if (r.x < t.x || this.phase !== 'go') break;
          this.spring(t);
          break;
        default:
      }
    }
  }

  private take(t: Thing): void {
    const r = this.runner;
    t.done = true;
    t.at = 0;
    this.sparks++;
    this.charge(1);
    // A form does not charge the next one so fast
    r.spirit = Math.min(100, r.spirit + PER_SPARK * (r.form ? 0.7 : 1));
    this.burst('spark', t.x, t.y + 11, 0.7, 14);
    this.tell('spark');
  }

  /** Critters go from one side to the other of where they are. */
  private crawl(t: Thing): void {
    const dir = t.dir ?? -1;
    const ahead = t.x + dir * 30;
    if (this.frame % 4 === 0) {
      const floor = this.solids.some((s) => Math.abs(s.y - t.y) < 2 && s.x0 < ahead && s.x1 > ahead);
      const wall = this.things.some((o) => o !== t && !o.done && (o.kind === 'rock' || o.kind === 'wall' || o.kind === 'critter') && Math.abs(o.y - t.y) < 40 && Math.abs(o.x - ahead) < 30 + o.w / 2 && (o.x - t.x) * dir > 0);
      const step = this.solids.some((s) => s.kind === 'ground' && s.y > t.y + 2 && s.x0 < ahead && s.x1 > ahead);
      if (!floor || wall || step) t.dir = dir > 0 ? -1 : 1;
    }
    t.x += (t.dir ?? -1) * 0.9;
  }

  private meet(t: Thing): void {
    const r = this.runner;
    if (this.wild || this.dashAt >= 0) {
      this.charge(5);
      return this.smash(t);
    }
    if (r.vy < 0 && r.y > t.y + 8) {
      // On its head: up again
      this.smash(t);
      this.charge(6);
      r.vy = 10.5;
      this.jumps = Math.max(this.jumps, 1);
      this.jumpAge = -1;
      return;
    }
    if (this.hurt('blow')) this.smash(t);
  }

  private obstacle(t: Thing): void {
    const r = this.runner;
    // A bit of mercy at the edges
    if (Math.abs(t.x - r.x) >= t.w / 2 + HALF - 4 || t.y >= r.y + this.tall - 4 || t.y + t.h <= r.y + 6) return;
    if (this.wild) {
      this.charge(3);
      return this.smash(t);
    }
    if (t.kind === 'rock' && this.dashAt >= 0) return this.smash(t);
    // Almost over it: helps with the last bit
    if (t.y + t.h - r.y < 16 && r.vy <= 3) {
      r.y = t.y + t.h;
      return;
    }
    if (t.kind === 'beam' && t.w > 60 && Math.abs(t.x - r.x) < t.w / 2 - 20) {
      // Under it, standing up: down again
      r.low = true;
      if (r.vy > 0) r.vy = 0;
      return;
    }
    const side = r.x < t.x ? -1 : 1;
    r.x = t.x + side * (t.w / 2 + HALF - 3);
    if (r.vx * side < 0) {
      if (Math.abs(r.vx) > 3) this.bump();
      else r.vx = 0;
    }
  }

  // ---------------------------------------------------- the race and the titan

  private stepRace(): void {
    this.look(false);
    if (this.endless) {
      this.grow();
      this.metres = Math.max(this.metres, Math.floor((this.runner.x - 200) / 50));
    }
    if (this.phase === 'turn') return this.stepTrap();
    this.chase();
    const { marks } = this.level;
    while (this.mark < marks.length && marks[this.mark].x <= this.runner.x) this.attack(marks[this.mark++].kind);
  }

  /** The titan keeps a distance: it never lets go, and never comes too fast. */
  private chase(): void {
    const { titan: t, runner: r, hard } = this;
    t.moodAt++;
    if (t.stun > 0) {
      t.stun--;
      t.speed *= 0.8;
    } else {
      if (t.mood !== 'chase' && t.moodAt > 40) {
        t.mood = 'chase';
        t.moodAt = 0;
      }
      const gap = r.x - t.x;
      // An endless race gets faster little by little
      const far = this.endless ? Math.min(0.55, this.metres / 4200) : 0;
      const eq = hard.gap * (1 - far);
      const k = gap < eq ? 1 - (hard.slack - far) * (1 - gap / eq) : 1 + 1.3 * Math.min(1, (gap - eq) / 300);
      t.speed += clamp(this.speed * k - t.speed, -0.6, 0.6);
    }
    this.gallop();
    if (r.x > t.x) return;
    if (this.hurt('caught')) {
      // It throws whoever it catches
      r.vx = 13;
      r.vy = 11;
      r.ground = false;
      this.stumble = 14;
      this.jumps = 1;
      // And whatever was in the way goes with them
      for (const k of this.things) if (!k.done && (k.kind === 'rock' || k.kind === 'wall' || k.kind === 'beam' || k.kind === 'critter') && Math.abs(k.x - k.w / 2 - r.x - 100) < 160) this.smash(k);
      this.stunTitan(56, 'roar');
      this.tell('roar');
    } else if (r.invuln > 0) t.x = r.x - 1;
  }

  private gallop(): void {
    const t = this.titan;
    t.x += t.speed;
    const was = t.gait;
    t.gait = (t.gait + t.speed / STRIDE) % 1;
    if (Math.floor(was * 2) === Math.floor(t.gait * 2)) return;
    this.tell('step');
    const near = clamp(1 - (this.runner.x - t.x) / 900, 0, 1);
    this.quake(1 + near * 3);
  }

  private spring(t: Thing): void {
    t.done = true;
    t.at = 0;
    this.attacks = [];
    this.bolts = [];
    this.runner.invuln = 0;
    this.stumble = 0;
    this.titan.stun = 0;
    this.enter('turn');
    this.tell('trap');
    this.say('');
  }

  /** The trap goes off: the runner stops and looks back, and the titan falls into it. */
  private stepTrap(): void {
    const { titan: t, runner: r } = this;
    const trap = this.things.find((k) => k.kind === 'trap');
    const x = trap?.x ?? r.x;
    r.low = false;
    if (this.phaseAt < 40) r.vx = Math.max(0, Math.min(6, (x + 300 - r.x) * 0.08));
    else {
      r.vx *= 0.8;
      r.facing = -1;
    }
    t.moodAt++;
    if (t.mood !== 'stuck') {
      t.speed = clamp((x + 30 - t.x) * 0.12, 7, 26);
      if (t.x + t.speed >= x + 30) {
        t.x = x + 30;
        t.speed = 0;
        t.mood = 'stuck';
        t.moodAt = 0;
        this.quake(16);
        this.hitstop = 8;
        this.burst('smash', x + 10, 60, 3, 40);
        this.burst('dust', x, 0, 3, 40);
        this.tell('roar');
      } else this.gallop();
    }
    if (this.phaseAt >= 150) startClimb(this);
  }

  /** Changes the way under the runner: the climb and the last battle begin. */
  goTo(act: Act, level: Level, x: number): void {
    const r = this.runner;
    this.act = act;
    this.level = level;
    this.attacks = [];
    this.bolts = [];
    this.bursts = [];
    this.stumble = 0;
    this.titan.stun = 0;
    Object.assign(r, { x, y: 0, vx: 0, vy: 0, facing: 1, ground: true, low: false, invuln: 60 });
    this.hitAt = this.shotAt = this.bestAt = this.dashAt = -1;
    this.look();
    this.save();
    this.enter('go');
    this.tell('go');
    this.say(act === 'climb' ? 'CLIMB!' : 'FIGHT!');
  }

  beginDuel(): void {
    startDuel(this);
  }

  // -------------------------------------------------------------- the attacks

  attack(kind: AttackKind, x?: number, y = 0, dir: 1 | -1 = 1): Attack | null {
    const { runner: r, titan: t } = this;
    if (this.phase !== 'go') return null;
    // Far into an endless race there is less time to look
    const base = this.hard.warn * (this.endless ? 1 - Math.min(0.5, this.metres / 4200) : 1);
    const warn = Math.round(kind === 'low' || kind === 'high' || kind === 'wave' ? base * 0.62 : base);
    const { live, rest, hp } = HANDS[kind];
    const make = (at: number, more = 0): Attack => {
      const a: Attack = { id: this.ids++, kind, x: at, y, dir, age: 0, warn: warn + more, live, rest, hp, hurt: -1, spent: false };
      this.attacks.push(a);
      return a;
    };
    this.tell('warn');
    // Where it will be if it goes on like this
    const ahead = r.x + Math.max(3, r.vx) * warn;
    if (kind === 'low' || kind === 'high' || kind === 'wave') return make(Math.max(t.x - 60, r.x - 620));
    if (kind === 'breath') {
      t.mood = 'roar';
      t.moodAt = 0;
      return make(t.x);
    }
    if (kind === 'rocks') {
      make(ahead);
      // The others fall farther on: there is room to stop, or to go through
      make(ahead + 260, 14);
      return make(ahead + 520, 28);
    }
    return make(x ?? ahead);
  }

  private stepAttacks(): void {
    if (this.attacks.length === 0) return;
    for (const a of this.attacks) {
      a.age++;
      if (a.hurt >= 0) a.hurt++;
      this.move(a);
      if (a.age === a.warn) this.lands(a);
      if (a.age >= a.warn && a.age < a.warn + a.live) this.reaches(a);
      if (a.kind === 'burst' && a.hp > 0 && a.age >= a.warn + a.live && a.age < a.warn + a.live + a.rest - 14) this.block(a);
    }
    this.attacks = this.attacks.filter((a) => a.age < a.warn + a.live + a.rest);
  }

  private move(a: Attack): void {
    const r = this.runner;
    if (a.kind === 'low' || a.kind === 'high' || a.kind === 'wave') {
      if (a.age < a.warn) a.x = Math.max(this.titan.x - 60, r.x - 620);
      else if (a.age < a.warn + a.live) a.x += SWEEP;
      if (a.x > r.x + 700 && a.age < a.warn + a.live) a.age = a.warn + a.live;
    } else if (a.kind === 'breath') a.x = this.titan.x;
    else if (a.kind === 'swat' && a.age >= a.warn) a.x += a.dir * 20;
  }

  /** The announced moment. */
  private lands(a: Attack): void {
    const r = this.runner;
    const near = Math.abs(a.x - r.x);
    switch (a.kind) {
      case 'slam':
        this.tell('slam');
        this.quake(10);
        this.burst('dust', a.x, a.y, 2.4, 34);
        if (near > SLAM_R + HALF && near < SLAM_R + 60 && r.y < 90) {
          this.burst('text', r.x, r.y + 110, 1, 44, 'CLOSE!');
          this.charge(6);
        }
        break;
      case 'burst':
        this.tell('burst');
        this.quake(9);
        this.burst('smash', a.x, a.y + 30, 2, 34);
        break;
      case 'rocks':
        this.tell('rock_lands');
        this.quake(5);
        this.burst('smash', a.x, a.y + 14, 1.4, 28);
        break;
      case 'breath':
        this.tell('breath');
        this.quake(5);
        break;
      case 'wave':
        this.tell('wave');
        this.quake(8);
        break;
      case 'swat':
        this.tell('swat');
        break;
      case 'shake':
        this.tell('shake');
        this.quake(12);
        break;
      default:
        this.tell('sweep');
    }
  }

  /** Whether an attack touches the runner now. */
  private reaches(a: Attack): void {
    const r = this.runner;
    if (a.kind === 'shake') {
      this.quake(7);
      if (!r.ground || r.low || this.slip > 0 || this.dashAt >= 0 || this.powerAt >= 0) return;
      // It loses its grip
      this.slip = 26;
      this.stumble = 18;
      r.ground = false;
      r.vy = 5;
      r.vx = r.x < this.length / 2 ? 2 : -2;
      this.tell('crack');
      return;
    }
    if (a.kind === 'breath') this.quake(3);
    if (a.spent) return;
    const near = Math.abs(a.x - r.x) - HALF;
    const head = r.y + this.tall;
    const hit =
      a.kind === 'slam' ? near < SLAM_R && r.y < a.y + 88
      : a.kind === 'burst' ? near < 50 && r.y < a.y + 150
      : a.kind === 'rocks' ? near < ROCK_R && r.y < a.y + 60
      : a.kind === 'low' ? near < 46 && r.y < 62
      : a.kind === 'wave' ? near < 34 && r.y < 40
      : a.kind === 'high' ? near < 46 && head > 50 && r.y < 175
      : a.kind === 'breath' ? r.x > a.x && head > 50
      : near < 42 && r.y < a.y + 44 && head > a.y;
    if (!hit || !this.hurt('blow')) return;
    a.spent = true;
  }

  /** A hand that came out of the ground is a wall. */
  private block(a: Attack): void {
    const r = this.runner;
    if (r.y > 150 || Math.abs(a.x - r.x) > 44 + HALF || this.dashAt >= 0) return;
    if (this.wild) return this.hurtHand(a, 3);
    const side = r.x < a.x ? -1 : 1;
    r.x = a.x + side * (44 + HALF);
    if (r.vx * side >= 0) return;
    if (Math.abs(r.vx) > 3) this.bump();
    else r.vx = 0;
  }

  // ------------------------------------------------------------ how it looks

  private show(): void {
    const r = this.runner;
    const moving = Math.abs(r.vx) > 0.8;
    const now: RunnerAction =
      this.phase === 'lost' ? 'lose'
      : this.powerAt >= 0 ? 'power'
      : this.stumble > 0 ? 'hurt'
      : this.bestAt >= 0 ? 'best'
      : this.shotAt >= 0 ? 'shot'
      : this.hitAt >= 0 ? 'hit'
      : this.dashAt >= 0 ? 'dash'
      : !r.ground ? 'jump'
      : r.low ? 'slide'
      : moving ? 'run'
      : 'idle';
    // A second blow in a row starts again
    if (now !== r.action || (now === 'hit' && this.hitAt === 1)) {
      r.action = now;
      r.at = 0;
    } else r.at++;
  }
}
