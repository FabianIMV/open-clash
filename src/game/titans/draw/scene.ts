// ============================================================================
// What the picture remembers between steps: the camera, the trails, the stones
// that fall and the hands that go back to the sky. Runs once per step of the
// race; drawing only reads it.
// ============================================================================

import type { Attack, World } from '../types';

/** Taller than an arena, so that a titan is huge and there is time to see what comes. */
export const VIEW_H = 510;
const MIN_VIEW_W = 930;
const MAX_VIEW_W = 1330;
/** How much of the ground is seen under the way. */
export const UNDER = 104;

export interface View {
  /** Screen pixels for each unit. */
  s: number;
  vw: number;
  vh: number;
  /** World x of the left side of the screen. */
  left: number;
  /** Where height 0 is, from the top of the screen. */
  base: number;
}

export interface Ghost {
  x: number;
  y: number;
  frame: string;
  run: boolean;
  facing: number;
  form: number;
  age: number;
}

/** Dust, a stone or a spark, with a life of its own. */
export interface Bit {
  kind: 'puff' | 'stone' | 'glow';
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
}

/** A hand that has finished, on its way out. */
export interface Leaving {
  a: Attack;
  age: number;
}

const ease = (from: number, to: number, k: number) => from + (to - from) * k;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export class RunScene {
  x: number;
  y: number;
  /** Where the runner is across the screen, from 0 to 1. */
  at = 0.5;
  ghosts: Ghost[] = [];
  bits: Bit[] = [];
  leaving: Leaving[] = [];
  /** White frames after a big blow, and red ones after a wound. */
  flash = 0;
  hurt = 0;
  /** The floor under the runner: its shadow and its aura go there. */
  floor = 0;
  /** Meters that follow the real ones. */
  meter = 0;
  spirit = 0;
  /** Frames since the star or Z filled up. */
  full = 999;
  /** Frames since a spark was taken. */
  took = 999;
  /** Turns of the feet: the run goes by the ground that is covered. */
  stride = 0;
  /** The head of the titan goes after what it looks at. */
  look = 0;
  /** Which frame of the sheet the runner shows: the renderer leaves it here for the ghosts. */
  shown: { frame: string; run: boolean } = { frame: 'idle0', run: false };
  private hands: Attack[] = [];
  private act: World['act'];
  private steps = 0;

  constructor(w: World) {
    this.x = w.runner.x;
    this.y = w.act === 'climb' ? w.runner.y : 0;
    this.act = w.act;
    this.floor = w.runner.y;
  }

  update(w: World): void {
    const r = w.runner;
    this.steps++;
    if (w.act !== this.act) {
      // Another place: nothing of the last one stays
      this.act = w.act;
      this.x = r.x;
      this.y = r.y;
      this.ghosts = [];
      this.bits = [];
      this.leaving = [];
      this.hands = [];
    }
    if (w.act === 'climb') {
      this.x = ease(this.x, w.length / 2 + (r.x - w.length / 2) * 0.4, 0.12);
      // Quick to go up, lazy to go down
      this.y = ease(this.y, r.y, r.y > this.y ? 0.09 : 0.06);
      this.at = 0.5;
    } else {
      const gap = r.x - w.titan.x;
      // As far to the right as it takes to see the titan, but never so much that the way is not seen
      this.at = ease(this.at, gap > 900 ? 0.46 : clamp((gap + 230) / 1106, 0.46, 0.57), 0.03);
      if (Math.abs(r.x - this.x) > 900) this.x = r.x;
      this.x = ease(this.x, r.x + clamp(r.vx, -7, 12) * 5, 0.22);
      this.y = ease(this.y, Math.max(0, r.y - 150) * 0.75, 0.08);
    }

    // The floor is the one under the feet
    let floor = -999;
    for (const s of w.solids) if (r.x > s.x0 - 14 && r.x < s.x1 + 14 && s.y <= r.y + 6 && s.y > floor) floor = s.y;
    this.floor = r.ground ? r.y : floor;

    this.stride += Math.abs(r.vx) / 15.5;
    this.meter = ease(this.meter, r.meter, 0.25);
    this.spirit = ease(this.spirit, r.spirit, 0.25);
    this.full = r.meter >= 100 || r.spirit >= 100 ? this.full + 1 : 0;
    this.took = w.events.includes('spark') ? 0 : this.took + 1;
    this.look = ease(this.look, clamp((r.y - 60) / 200, -0.3, 1), 0.06);
    if (this.flash > 0) this.flash--;
    if (this.hurt > 0) this.hurt--;

    for (const e of w.events) {
      if (e === 'best' || e === 'core_break' || e === 'trap' || e === 'grow') this.flash = 9;
      else if (e === 'hurt' || e === 'caught' || e === 'fall') this.hurt = 16;
      else if (e === 'land' && r.ground) for (const d of [-1, 1]) this.puff(r.x + d * 8, r.y + 6, d * 1.6, 0.5, 0.7);
      else if (e === 'jump' || e === 'jump2') this.puff(r.x, r.y + 4, -1, -0.3, 0.8);
    }
    // Feet that run raise dust
    if (r.ground && Math.abs(r.vx) > 4 && w.phase === 'go' && w.act === 'run' && this.steps % (r.low ? 3 : 9) === 0) this.puff(r.x - r.facing * 16, r.y + 5, -r.facing * 0.9, 0.7, r.low ? 0.8 : 0.5);
    if ((r.action === 'dash' || r.form > 0) && Math.abs(r.vx) > 3 && w.hitstop === 0 && this.steps % 3 === 0) {
      this.ghosts.push({ x: r.x, y: r.y, ...this.shown, facing: r.facing, form: r.form, age: 0 });
    }
    for (const g of this.ghosts) g.age++;
    this.ghosts = this.ghosts.filter((g) => g.age < 12).slice(-8);

    // What a blow throws in the air
    for (const a of w.attacks) {
      const at = a.age - a.warn;
      if (at !== 0) continue;
      if (a.kind === 'slam' || a.kind === 'rocks' || a.kind === 'burst') {
        const n = a.kind === 'rocks' ? 4 : 9;
        for (let i = 0; i < n; i++) this.stone(a.x + (i - n / 2) * 13, a.y + 8, (i - n / 2) * 0.9 + (i % 2) - 0.5, 5 + ((i * 37) % 5), 0.8 + (i % 3) * 0.5);
        for (const d of [-1, 1]) for (let i = 0; i < 3; i++) this.puff(a.x + d * (30 + i * 22), a.y + 8 + i * 3, d * (2.6 - i * 0.5), 0.7 + i * 0.3, 1.6 - i * 0.2);
      }
    }
    // Hands that are not there any more go back up
    for (const a of this.hands) if (!w.attacks.some((b) => b.id === a.id)) this.leaving.push({ a, age: 0 });
    this.hands = w.attacks.filter((a) => ['slam', 'low', 'high', 'burst', 'swat'].includes(a.kind));
    for (const l of this.leaving) l.age++;
    this.leaving = this.leaving.filter((l) => l.age < 18);

    for (const b of this.bits) {
      b.age++;
      b.x += b.vx;
      b.y += b.vy;
      if (b.kind === 'stone') b.vy -= 0.42;
      else {
        b.vx *= 0.92;
        b.vy *= 0.94;
      }
    }
    this.bits = this.bits.filter((b) => b.age < b.life).slice(-44);
  }

  puff(x: number, y: number, vx: number, vy: number, size: number): void {
    this.bits.push({ kind: 'puff', x, y, vx, vy, age: 0, life: 22, size });
  }

  stone(x: number, y: number, vx: number, vy: number, size: number): void {
    this.bits.push({ kind: 'stone', x, y, vx, vy, age: 0, life: 46, size });
  }

  view(viewW: number, viewH: number, w: World): View {
    const s = Math.max(Math.min(viewH / VIEW_H, viewW / MIN_VIEW_W), viewW / MAX_VIEW_W);
    const vw = viewW / s;
    const vh = viewH / s;
    if (w.act === 'climb') return { s, vw, vh, left: this.x - vw / 2, base: Math.min(vh * 0.6 + this.y, Math.max(vh - UNDER, vh * 0.6 + this.y)) };
    return { s, vw, vh, left: this.x - vw * this.at, base: vh - UNDER + this.y };
  }
}
