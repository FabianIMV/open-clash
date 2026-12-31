// ============================================================================
// What a giant is made of (`giant.rs` in the engine): a puppet of a few pieces
// that `render/giants.ts` moves, so each one is painted once and moves at 60
// frames per second. The files of this folder import values only from here,
// from `../pixels.ts` and from `../art.ts`. The `README.md` says how to draw one.
// The brushes are the same as those of the titans.
// ============================================================================

import type { Tones } from '../art';
import { hash2, mix, PixelCanvas, type RGBA } from '../pixels';
import { BAYER, noise1 } from '../stageKit';

export type Pt = [number, number];
/** Five colors, from the brightest to the darkest. */
export type Clay = [RGBA, RGBA, RGBA, RGBA, RGBA];

/** One pixel of a giant is two units of the arena, as everything else: a fighter is 42 pixels tall. */
export interface Piece {
  w: number;
  h: number;
  frames: number;
  /** The point it is held by, in its own canvas. */
  pivot: Pt;
  paint: (pc: PixelCanvas, frame: number) => void;
}

/** A piece that hangs straight down: from `pivot`, above, to `tip`, below, where the next one goes. */
export interface Limb extends Piece {
  tip: Pt;
}

export interface GiantArt {
  /** From the brightest to the darkest: its blows, its breath and what is left when it breaks. */
  tones: Tones;
  /** `pivot`: the middle of its base, on the floor. */
  body: Piece;
  /** In the canvas of the body: where the pivot of the head goes. */
  neck: Pt;
  /** Two frames: calm, and roaring. `pivot`: where it joins the body. */
  head: Piece;
  /** In the canvas of the head: where its breath, or its tongue, comes out. */
  mouth: Pt;
  /** The head goes before the body, or behind it. */
  headBehind?: boolean;
  /** Behind it all: wings, a tail, a halo. It sways. `at`: in the canvas of the body, where its pivot goes. */
  back?: Piece & { at: Pt; sway?: number };
  /** Two equal arms (paws, wings, fins). `near` and `far`: in the canvas of the body, the shoulders. */
  arms?: {
    near: Pt;
    far: Pt;
    upper: Limb;
    fore: Limb;
    /** `pivot`: the wrist, above. Two frames: at rest, and striking. */
    hand: Piece;
    /** From each shoulder, where the hands are when it only stands, in pixels: x forward, y down. */
    rest?: [near: Pt, far: Pt];
  };
  /** A trunk, a tongue, a tentacle, or the neck of who strikes with its head. */
  whip?: {
    /** In the canvas of the head, or of the body. Not used for a neck. */
    from: ['head' | 'body', Pt];
    /** One link of the chain, that goes to the right. `pivot`: its middle. */
    link: Piece;
    links: number;
    /** What is at the end, looking right. `pivot`: where the chain ends. Two frames: at rest, and striking. */
    tip?: Piece;
    /** From where it comes out, where the tip is at rest: x forward, y down. Without it, it only comes out to strike. */
    rest?: Pt;
  };
  /** What it strikes with. */
  strikes: 'arm' | 'whip' | 'head';
  /** What falls or flies in its wrath, looking down if it falls. Two frames, held by its middle. */
  shot: Piece;
}

// ------------------------------------------------------------------ brushes

/** Direction of the light: from the upper right, and towards us. */
const L = [0.45, -0.62, 0.64];

const at = (tones: Clay, light: number, x: number, y: number): RGBA => {
  // `light` 0 is the darkest and 1 the brightest, with ordered dithering between two tones
  const v = (1 - Math.max(0, Math.min(0.999, light))) * 5 - 0.5;
  const d = (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
  return tones[Math.max(0, Math.min(4, Math.floor(v + d)))];
};

/** Five tones out of three colors. */
export function clay(light: RGBA, body: RGBA, dark: RGBA): Clay {
  return [light, mix(light, body, 0.55), body, mix(body, dark, 0.55), dark];
}

export interface Rough {
  /** How uneven the edge is, in pixels, and how big its bumps are. */
  bumps?: number;
  size?: number;
  seed?: number;
  /** Stains of the surface: 0 none, 0.3 many. */
  grain?: number;
}

/** A ball, or an egg turned `deg` degrees, with volume. */
export function lump(pc: PixelCanvas, cx: number, cy: number, rx: number, ry: number, tones: Clay, o: Rough & { deg?: number } = {}): void {
  const { bumps = 0, size = 6, seed = 1, grain = 0.12, deg = 0 } = o;
  const [ca, sa] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
  const R = Math.max(rx, ry) + bumps + 1;
  for (let y = Math.max(0, Math.floor(cy - R)); y <= Math.min(pc.h - 1, cy + R); y++) {
    for (let x = Math.max(0, Math.floor(cx - R)); x <= Math.min(pc.w - 1, cx + R); x++) {
      const dx = x + 0.5 - cx;
      const dy = y + 0.5 - cy;
      const u = (dx * ca + dy * sa) / rx;
      const v = (-dx * sa + dy * ca) / ry;
      let d = u * u + v * v;
      if (bumps && d > 0.5) d *= 1 - ((noise1((Math.atan2(v, u) + 7) * (R / size), seed) - 0.5) * 2 * bumps) / Math.min(rx, ry);
      if (d > 1) continue;
      const nz = Math.sqrt(1 - d);
      const nx = u * ca - v * sa;
      const ny = u * sa + v * ca;
      const g = grain ? (hash2(x >> 1, y >> 1, seed) - 0.5) * grain : 0;
      pc.set(x, y, at(tones, 0.5 + 0.55 * (nx * L[0] + ny * L[1] + nz * L[2] - 0.38) + g, x, y));
    }
  }
}

/** A limb from one point to another, with a radius at each end. */
export function limb(pc: PixelCanvas, a: Pt, b: Pt, ra: number, rb: number, tones: Clay, o: Rough = {}): void {
  const { bumps = 0, size = 7, seed = 1, grain = 0.12 } = o;
  const R = Math.max(ra, rb) + bumps + 1;
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const len = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / len, dy / len];
  for (let y = Math.max(0, Math.floor(Math.min(a[1], b[1]) - R)); y <= Math.min(pc.h - 1, Math.max(a[1], b[1]) + R); y++) {
    for (let x = Math.max(0, Math.floor(Math.min(a[0], b[0]) - R)); x <= Math.min(pc.w - 1, Math.max(a[0], b[0]) + R); x++) {
      const px = x + 0.5 - a[0];
      const py = y + 0.5 - a[1];
      const t = Math.max(0, Math.min(1, (px * ux + py * uy) / len));
      const qx = px - ux * len * t;
      const qy = py - uy * len * t;
      let r = ra + (rb - ra) * t;
      const side = qx * -uy + qy * ux;
      if (bumps) r += (noise1((t * len) / size + (side > 0 ? 40 : 0), seed) - 0.5) * 2 * bumps;
      const d = Math.hypot(qx, qy) / Math.max(0.5, r);
      if (d > 1) continue;
      const nz = Math.sqrt(1 - d * d);
      const k = 1 / Math.max(0.5, r);
      const g = grain ? (hash2(x >> 1, y >> 1, seed) - 0.5) * grain : 0;
      pc.set(x, y, at(tones, 0.5 + 0.55 * (qx * k * L[0] + qy * k * L[1] + nz * L[2] - 0.38) + g, x, y));
    }
  }
}

/** A limb with bends: one after another, from the first point to the last. */
export function chain(pc: PixelCanvas, pts: Pt[], radii: number[], tones: Clay, o: Rough = {}): void {
  for (let i = 0; i < pts.length - 1; i++) limb(pc, pts[i], pts[i + 1], radii[i], radii[i + 1], tones, { ...o, seed: (o.seed ?? 1) + i });
}

/** Whether a point is inside a polygon. */
export function inside(pts: Pt[], x: number, y: number): boolean {
  let on = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i];
    const [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) on = !on;
  }
  return on;
}

/** A hard plate: flat in the middle (`light` 0 to 1), with edges that catch the light or lose it. */
export function plate(pc: PixelCanvas, pts: Pt[], tones: Clay, o: { light?: number; edge?: number; seed?: number; grain?: number; slope?: number } = {}): void {
  const { light = 0.55, edge = 2.4, seed = 1, grain = 0.14, slope = 0.004 } = o;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const cx = xs.reduce((a, b) => a + b, 0) / xs.length;
  const cy = ys.reduce((a, b) => a + b, 0) / ys.length;
  const turn = pts.reduce((s, p, i) => s + p[0] * pts[(i + 1) % pts.length][1] - pts[(i + 1) % pts.length][0] * p[1], 0) > 0 ? 1 : -1;
  for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= Math.min(pc.h - 1, Math.max(...ys)); y++) {
    for (let x = Math.max(0, Math.floor(Math.min(...xs))); x <= Math.min(pc.w - 1, Math.max(...xs)); x++) {
      if (!inside(pts, x + 0.5, y + 0.5)) continue;
      let best = 1e9;
      let lit = 0;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const q = pts[(i + 1) % pts.length];
        const ex = q[0] - p[0];
        const ey = q[1] - p[1];
        const el = Math.hypot(ex, ey) || 1;
        const t = Math.max(0, Math.min(1, ((x + 0.5 - p[0]) * ex + (y + 0.5 - p[1]) * ey) / (el * el)));
        const d = Math.hypot(x + 0.5 - p[0] - ex * t, y + 0.5 - p[1] - ey * t);
        if (d < best) {
          best = d;
          lit = ((ey / el) * L[0] - (ex / el) * L[1]) * turn;
        }
      }
      const g = grain ? (hash2(x >> 1, y >> 1, seed) - 0.5) * grain : 0;
      const flat = light + ((x - cx) * L[0] + (y - cy) * L[1]) * slope;
      pc.set(x, y, at(tones, best < edge ? flat + lit * 0.5 : flat + g, x, y));
    }
  }
}

/** A line that shakes, for cracks, veins and roots. `glow` paints a softer border. */
export function vein(pc: PixelCanvas, pts: Pt[], color: RGBA, thick = 1, glow?: RGBA, seed = 3): void {
  for (const pass of glow ? [1, 0] : [0]) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = [pts[i], pts[i + 1]];
      const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]));
      for (let k = 0; k <= n; k++) {
        const t = k / Math.max(1, n);
        const j = (hash2(Math.floor((i * 31 + k) / 4), seed, 9) - 0.5) * 3;
        const r = thick / 2 + (pass ? 1.4 : 0);
        const x = a[0] + (b[0] - a[0]) * t + j;
        const y = a[1] + (b[1] - a[1]) * t + j * 0.6;
        for (let yy = Math.floor(y - r); yy <= y + r; yy++) for (let xx = Math.floor(x - r); xx <= x + r; xx++) if (pc.alpha(xx, yy) > 0) pc.set(xx, yy, pass ? glow! : color);
      }
    }
  }
}

/** Paints over what is already there, only where `test` says so: moss, rust, shadows. */
export function stain(pc: PixelCanvas, x0: number, y0: number, w: number, h: number, test: (x: number, y: number) => RGBA | null): void {
  for (let y = Math.max(0, y0 | 0); y < Math.min(pc.h, y0 + h); y++) {
    for (let x = Math.max(0, x0 | 0); x < Math.min(pc.w, x0 + w); x++) {
      if (pc.alpha(x, y) === 0) continue;
      const c = test(x, y);
      if (c) pc.set(x, y, c);
    }
  }
}

/** Noise in two dimensions, from 0 to 1. `wrapX`, `wrapY`: it repeats after so many cells. */
export function noise2(x: number, y: number, seed: number, wrapX = 0, wrapY = 0): number {
  const [i, j] = [Math.floor(x), Math.floor(y)];
  const s = (t: number) => t * t * (3 - 2 * t);
  const [u, v] = [s(x - i), s(y - j)];
  const w = (n: number, m: number) => (m ? ((n % m) + m) % m : n);
  const h = (a: number, b: number) => hash2(w(a, wrapX), w(b, wrapY), seed);
  return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v;
}

/** Dark line around the silhouette. */
export const INK: RGBA = [12, 10, 20, 255];
