// ============================================================================
// Skeleton rig for the fighters. A pose is a handful of points (hips, feet,
// hands, head); knees and elbows are solved, and every limb is painted with
// three tones and its own inner line, so all the animation frames of a fighter
// share the same body. `zoom` paints the same pose bigger (portraits).
// ============================================================================

import type { FighterId } from '../types';
import { hex, mix, PixelCanvas, type RGBA } from './pixels';

export type Ramp = [RGBA, RGBA, RGBA]; // dark, base, light

const NIGHT = hex('#1b1035');
const SUN = hex('#fff4d6');
export const OUTLINE = hex('#0c0a14');

export function ramp(color: string, dark = 0.42, light = 0.34): Ramp {
  const c = hex(color);
  return [mix(c, NIGHT, dark), c, mix(c, SUN, light)];
}

export type Pt = [number, number];

export interface Arc {
  /** Center from the feet (x forward, y up), radius, from/to angle in degrees
   *  (0 forward, 90 up) and thickness. It is thickest at `to`. */
  at: Pt;
  r: number;
  from: number;
  to: number;
  thick: number;
  color?: string;
  /** Vertical squash: a flat ellipse for ground sweeps and spins. */
  flat?: number;
}

export interface Pose {
  /** Hips, from their standing place: x forward, y down. */
  hip?: Pt;
  /** Torso lean forward, in degrees. */
  lean?: number;
  /** Head offset and tilt. */
  head?: Pt;
  tilt?: number;
  /** Feet from the ground center: x forward, y up. Near and far leg. */
  footN?: Pt;
  footF?: Pt;
  /** Hands from the middle of the shoulders: x forward, y down. */
  handN?: Pt;
  handF?: Pt;
  /** Whole body turned around the hips, in degrees (forward is positive). */
  spin?: number;
  /** Weapon angle in degrees: 0 forward, 90 up. */
  weapon?: number;
  /** Which prop is out this frame (each fighter knows its own). */
  prop?: string;
  face?: 'calm' | 'shout' | 'hurt';
  /** Where the cloth flies: x back, y up. */
  wind?: Pt;
  arcs?: Arc[];
}

export type FullPose = Required<Pose> & {
  /** Forged fighters: whose pose this is, when it is not that of the body. Its prop comes with it. */
  of?: FighterId;
};

export const STAND: FullPose = {
  hip: [0, 1],
  lean: 7,
  head: [0, 0],
  tilt: 0,
  footN: [-8, 0],
  footF: [8, 0],
  handN: [7, 3],
  handF: [12, -1],
  spin: 0,
  weapon: 60,
  prop: '',
  face: 'calm',
  wind: [9, -5],
  arcs: [],
};

export interface Body {
  legs: [number, number]; // thigh, shin
  arms: [number, number];
  legR: [number, number, number]; // hip, knee, ankle
  armR: [number, number, number];
  torso: number; // length
  waist: number; // half widths
  chest: number;
  shoulder: number; // half distance between shoulders
}

export const BODY: Body = {
  legs: [10, 10.5],
  arms: [8, 8],
  legR: [3.6, 3, 2.4],
  armR: [2.7, 2.3, 2],
  torso: 13,
  waist: 4.6,
  chest: 6.4,
  shoulder: 4.4,
};

/** Solved points of a pose, in canvas pixels (already zoomed). */
export interface Bones {
  zoom: number;
  hip: Pt;
  neck: Pt;
  shoulderN: Pt;
  shoulderF: Pt;
  elbowN: Pt;
  elbowF: Pt;
  handN: Pt;
  handF: Pt;
  hipN: Pt;
  hipF: Pt;
  kneeN: Pt;
  kneeF: Pt;
  footN: Pt;
  footF: Pt;
  /** Turns a direction (x forward, y up) with the body. */
  turn: (deg: number) => number;
  ground: Pt;
}

const RAD = Math.PI / 180;

function joint(a: Pt, b: Pt, l1: number, l2: number, bend: number): Pt {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const d = Math.min(Math.hypot(dx, dy) || 0.001, l1 + l2 - 0.01);
  const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const off = Math.sqrt(Math.max(0, l1 * l1 - along * along)) * bend;
  const len = Math.hypot(dx, dy) || 0.001;
  const ux = dx / len;
  const uy = dy / len;
  return [a[0] + ux * along - uy * off, a[1] + uy * along + ux * off];
}

function reach(a: Pt, b: Pt, max: number): Pt {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (d <= max) return b;
  return [a[0] + ((b[0] - a[0]) * max) / d, a[1] + ((b[1] - a[1]) * max) / d];
}

export function solve(pose: FullPose, body: Body, ground: Pt, zoom: number): Bones {
  const z = (p: Pt): Pt => [ground[0] + p[0] * zoom, ground[1] + p[1] * zoom];
  const stand = body.legs[0] + body.legs[1] - 1.5;
  const hip: Pt = [pose.hip[0], -stand + pose.hip[1]];
  const s = pose.spin * RAD;
  const spin = (p: Pt): Pt => {
    const x = p[0] - hip[0];
    const y = p[1] - hip[1];
    return [hip[0] + x * Math.cos(s) - y * Math.sin(s), hip[1] + x * Math.sin(s) + y * Math.cos(s)];
  };
  const lean = pose.lean * RAD;
  const neck: Pt = [hip[0] + Math.sin(lean) * body.torso, hip[1] - Math.cos(lean) * body.torso];
  const mid: Pt = [neck[0], neck[1] + 2];
  const side = (k: number): Pt => [mid[0] + Math.cos(lean) * body.shoulder * k, mid[1] + Math.sin(lean) * body.shoulder * k];
  const sN = side(-1);
  const sF = side(1);
  const arm = body.arms[0] + body.arms[1];
  const leg = body.legs[0] + body.legs[1];
  const hN = reach(sN, [mid[0] + pose.handN[0], mid[1] + pose.handN[1]], arm);
  const hF = reach(sF, [mid[0] + pose.handF[0], mid[1] + pose.handF[1]], arm);
  const lN: Pt = [hip[0] - 1.6, hip[1]];
  const lF: Pt = [hip[0] + 1.6, hip[1]];
  const fN = reach(lN, [pose.footN[0], -2 - pose.footN[1]], leg);
  const fF = reach(lF, [pose.footF[0], -2 - pose.footF[1]], leg);
  const eN = joint(sN, hN, body.arms[0], body.arms[1], hN[0] >= sN[0] - 2 ? 1 : -1);
  const eF = joint(sF, hF, body.arms[0], body.arms[1], hF[0] >= sF[0] - 2 ? 1 : -1);
  const kN = joint(lN, fN, body.legs[0], body.legs[1], -1);
  const kF = joint(lF, fF, body.legs[0], body.legs[1], -1);
  const p = (q: Pt): Pt => z(spin(q));
  return {
    zoom,
    hip: p(hip),
    neck: p([neck[0] + pose.head[0], neck[1] + pose.head[1]]),
    shoulderN: p(sN),
    shoulderF: p(sF),
    elbowN: p(eN),
    elbowF: p(eF),
    handN: p(hN),
    handF: p(hF),
    hipN: p(lN),
    hipF: p(lF),
    kneeN: p(kN),
    kneeF: p(kF),
    footN: p(fN),
    footF: p(fF),
    turn: (deg) => deg - pose.spin,
    ground,
  };
}

/** Paints one body part at a time, each with an inner line over what is behind. */
export class RigPainter {
  readonly out: PixelCanvas;
  /** Where the head goes, for the portraits. */
  headAt: Pt = [0, 0];
  private part: PixelCanvas;
  private x0 = 1e9;
  private y0 = 1e9;
  private x1 = -1;
  private y1 = -1;

  constructor(
    readonly w: number,
    readonly h: number,
    /** Only takes note of what it is asked to paint, and does it in `work`, a little at a time. */
    later = false
  ) {
    this.out = new PixelCanvas(w, h);
    this.part = new PixelCanvas(w, h);
    this.todo = later ? [] : null;
  }

  private todo: Array<() => void> | null;
  private done = 0;

  /** Paints what it has pending until `end`, a time of `Date.now`. Returns whether that was all. */
  work(end: number): boolean {
    const list = this.todo;
    if (!list) return true;
    this.todo = null;
    while (this.done < list.length) {
      list[this.done++]();
      if (Date.now() >= end) break;
    }
    if (this.done < list.length) this.todo = list;
    return !this.todo;
  }

  px(x: number, y: number, c: RGBA): void {
    if (this.todo) return void this.todo.push(() => this.px(x, y, c));
    x = Math.round(x);
    y = Math.round(y);
    if (x < 1 || y < 1 || x >= this.w - 1 || y >= this.h - 1) return;
    const i = (y * this.w + x) * 4;
    const d = this.part.data;
    d[i] = c[0];
    d[i + 1] = c[1];
    d[i + 2] = c[2];
    d[i + 3] = 255;
    if (x < this.x0) this.x0 = x;
    if (y < this.y0) this.y0 = y;
    if (x > this.x1) this.x1 = x;
    if (y > this.y1) this.y1 = y;
  }

  /** Closes the part: draws it with its line on top of the ones before. */
  end(line: RGBA = OUTLINE): void {
    if (this.todo) return void this.todo.push(() => this.end(line));
    if (this.x1 < 0) return;
    const { w } = this;
    const s = this.part.data;
    const o = this.out.data;
    const on = (x: number, y: number) => s[(y * w + x) * 4 + 3] !== 0;
    for (let y = Math.max(1, this.y0 - 1); y <= Math.min(this.h - 2, this.y1 + 1); y++) {
      for (let x = Math.max(1, this.x0 - 1); x <= Math.min(w - 2, this.x1 + 1); x++) {
        const i = (y * w + x) * 4;
        if (s[i + 3] !== 0) continue;
        if (o[i + 3] !== 0 && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) {
          o[i] = line[0];
          o[i + 1] = line[1];
          o[i + 2] = line[2];
        }
      }
    }
    for (let y = this.y0; y <= this.y1; y++) {
      for (let x = this.x0; x <= this.x1; x++) {
        const i = (y * w + x) * 4;
        if (s[i + 3] === 0) continue;
        o[i] = s[i];
        o[i + 1] = s[i + 1];
        o[i + 2] = s[i + 2];
        o[i + 3] = 255;
        s[i + 3] = 0;
      }
    }
    this.x0 = this.y0 = 1e9;
    this.x1 = this.y1 = -1;
  }

  /** A limb: thick line from a to b, lit from above and ahead. */
  limb(a: Pt, b: Pt, ra: number, rb: number, c: Ramp): void {
    if (this.todo) return void this.todo.push(() => this.limb(a, b, ra, rb, c));
    const m = Math.max(ra, rb) + 1;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len2 = dx * dx + dy * dy || 0.0001;
    for (let y = Math.floor(Math.min(a[1], b[1]) - m); y <= Math.max(a[1], b[1]) + m; y++) {
      for (let x = Math.floor(Math.min(a[0], b[0]) - m); x <= Math.max(a[0], b[0]) + m; x++) {
        const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / len2));
        const ox = x - (a[0] + dx * t);
        const oy = y - (a[1] + dy * t);
        const r = ra + (rb - ra) * t;
        const d2 = ox * ox + oy * oy;
        if (d2 > r * r) continue;
        const lit = (ox * 0.45 - oy * 0.9) / r;
        this.px(x, y, lit > 0.42 ? c[2] : lit < -0.34 ? c[0] : c[1]);
      }
    }
  }

  ball(p: Pt, r: number, c: Ramp): void {
    this.limb(p, [p[0] + 0.01, p[1]], r, r, c);
  }

  /** Torso from the hips to the neck. `paint` gets u (0 hips, 1 neck) and v
   *  (-1 back, 1 chest) and picks the cloth. */
  trunk(b: Bones, body: Body, paint: (u: number, v: number) => Ramp): void {
    if (this.todo) return void this.todo.push(() => this.trunk(b, body, paint));
    const z = b.zoom;
    const dx = b.neck[0] - b.hip[0];
    const dy = b.neck[1] - b.hip[1];
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const m = (body.chest + 2) * z;
    for (let y = Math.floor(Math.min(b.hip[1], b.neck[1]) - m); y <= Math.max(b.hip[1], b.neck[1]) + m; y++) {
      for (let x = Math.floor(Math.min(b.hip[0], b.neck[0]) - m); x <= Math.max(b.hip[0], b.neck[0]) + m; x++) {
        const px = x - b.hip[0];
        const py = y - b.hip[1];
        const u = (px * ux + py * uy) / len;
        if (u < -0.2 || u > 1.02) continue;
        // Narrow waist, wide chest, sloped shoulders
        const k = Math.max(0, Math.min(1, (u - 0.1) / 0.6));
        let half = body.waist + (body.chest - body.waist) * k;
        if (u > 0.86) half *= 1 - (u - 0.86) * 2.4;
        if (u < 0) half *= 1 + u * 1.2;
        const v = (px * -uy + py * ux) / (half * z);
        if (Math.abs(v) > 1) continue;
        const c = paint(u, v);
        this.px(x, y, v > 0.5 ? c[2] : v < -0.42 ? c[0] : c[1]);
      }
    }
  }

  /** Cloth that flies behind: a chain of shrinking balls. */
  ribbon(from: Pt, wind: Pt, z: number, length: number, r: number, c: Ramp, phase: number): void {
    if (this.todo) return void this.todo.push(() => this.ribbon(from, wind, z, length, r, c, phase));
    const n = Math.ceil(length * 1.4);
    const pts: Array<[number, number, number]> = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const wave = Math.sin(t * 5 + phase) * 2.2 * t;
      pts.push([
        from[0] - wind[0] * t * (length / 10) * z,
        from[1] - (wind[1] * t + wave + (t * t * 3 - t * 2)) * z,
        r * (1 - t * 0.35) * z,
      ]);
    }
    // Dark cloth, the lit face on top, and a thin fold of light
    for (const [x, y, w] of pts) this.disc(x, y, w, c[0]);
    for (const [x, y, w] of pts) this.disc(x, y - w * 0.3, w * 0.72, c[1]);
    for (const [x, y, w] of pts.slice(1, Math.ceil(n * 0.6))) this.disc(x, y - w * 0.55, w * 0.3, c[2]);
  }

  private disc(x: number, y: number, r: number, c: RGBA): void {
    for (let yy = Math.floor(y - r); yy <= y + r; yy++) {
      for (let xx = Math.floor(x - r); xx <= x + r; xx++) {
        if ((xx - x) * (xx - x) + (yy - y) * (yy - y) <= r * r) this.px(xx, yy, c);
      }
    }
  }

  /** ASCII head, turned `deg` around its neck (column 7.5, last row). */
  head(rows: string[], pal: Record<string, RGBA>, neck: Pt, deg: number, zoom: number): void {
    if (this.todo) return void this.todo.push(() => this.head(rows, pal, neck, deg, zoom));
    let src = rows.map((r) => [...r]);
    for (let z = 1; z < zoom; z *= 2) src = smooth2x(src);
    const h = src.length;
    const w = src[0].length;
    const cx = (w - 1) / 2;
    const cy = h - 1;
    const a = deg * RAD;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const m = Math.ceil(Math.hypot(w, h));
    for (let y = -m; y <= m; y++) {
      for (let x = -m; x <= m; x++) {
        const sx = Math.round(x * cos + y * sin + cx);
        const sy = Math.round(-x * sin + y * cos + cy);
        if (sx < 0 || sy < 0 || sx >= w || sy >= h) continue;
        const c = pal[src[sy][sx]];
        if (c) this.px(Math.round(neck[0]) + x, Math.round(neck[1]) + y, c);
      }
    }
  }

  outline(): void {
    if (this.todo) {
      // In a portrait this is a lot of rows
      const mark: number[] = [];
      for (let y = 0; y < this.h; y += 40) this.todo.push(() => this.out.edges(y, y + 40, mark));
      this.todo.push(() => this.out.drawEdges(mark, OUTLINE));
      return;
    }
    this.out.outline(OUTLINE);
  }

  /** The trail of a blow: a crescent, white inside. Goes over everything. */
  arc(a: Arc, ground: Pt, zoom: number, color: RGBA): void {
    if (this.todo) return void this.todo.push(() => this.arc(a, ground, zoom, color));
    const cx = ground[0] + a.at[0] * zoom;
    const cy = ground[1] - a.at[1] * zoom;
    const r = a.r * zoom;
    const flat = a.flat ?? 1;
    const span = a.to - a.from;
    const soft: RGBA = mix(color, hex('#ffffff'), 0.72);
    for (let y = Math.floor(cy - r * flat - 1); y <= cy + r * flat + 1; y++) {
      for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) {
        const px = x - cx;
        const py = (cy - y) / flat;
        const d = Math.hypot(px, py);
        if (d > r) continue;
        let ang = Math.atan2(py, px) / RAD;
        // Bring the angle into the span, whichever way it turns
        while (span > 0 ? ang < a.from : ang > a.from) ang += span > 0 ? 360 : -360;
        while (span > 0 ? ang >= a.from + 360 : ang <= a.from - 360) ang -= span > 0 ? 360 : -360;
        const t = (ang - a.from) / span;
        if (t < 0 || t > 1) continue;
        const th = a.thick * zoom * Math.pow(t, 0.8) * (t > 0.94 ? (1 - t) / 0.06 : 1);
        if (d < r - th) continue;
        const inner = (r - d) / Math.max(0.01, th);
        this.out.set(x, y, inner < 0.3 ? color : inner < 0.75 ? soft : hex('#ffffff'));
      }
    }
  }
}

/** Scale2x: doubles pixel art keeping its curves. */
function smooth2x(src: string[][]): string[][] {
  const h = src.length;
  const w = src[0].length;
  const at = (x: number, y: number) => src[Math.max(0, Math.min(h - 1, y))][Math.max(0, Math.min(w - 1, x))];
  const out: string[][] = [];
  for (let y = 0; y < h; y++) {
    const r0: string[] = [];
    const r1: string[] = [];
    for (let x = 0; x < w; x++) {
      const e = src[y][x];
      const b = at(x, y - 1);
      const d = at(x - 1, y);
      const f = at(x + 1, y);
      const g = at(x, y + 1);
      const turn = b !== g && d !== f;
      r0.push(turn && d === b ? d : e, turn && b === f ? f : e);
      r1.push(turn && d === g ? d : e, turn && g === f ? f : e);
    }
    out.push(r0, r1);
  }
  return out;
}

const num = (a: number, b: number, t: number) => a + (b - a) * t;
const pt = (a: Pt, b: Pt, t: number): Pt => [num(a[0], b[0], t), num(a[1], b[1], t)];

/** A frame between two poses. Props, face and trails come from the nearest. */
export function tween(a: FullPose, b: FullPose, t: number): FullPose {
  const near = t < 0.5 ? a : b;
  return {
    hip: pt(a.hip, b.hip, t),
    lean: num(a.lean, b.lean, t),
    head: pt(a.head, b.head, t),
    tilt: num(a.tilt, b.tilt, t),
    footN: pt(a.footN, b.footN, t),
    footF: pt(a.footF, b.footF, t),
    handN: pt(a.handN, b.handN, t),
    handF: pt(a.handF, b.handF, t),
    spin: num(a.spin, b.spin, t),
    weapon: num(a.weapon, b.weapon, t),
    wind: pt(a.wind, b.wind, t),
    prop: near.prop,
    face: near.face,
    of: near.of,
    arcs: [],
  };
}
