// ============================================================================
// What a titan and its land have to bring, and the brushes to paint them with.
// The files of `art/` import values only from here and from `pixels.ts`,
// `stageKit.ts` and `sprites/art.ts`. Its `README.md` says what each drawing is.
// ============================================================================

import { hash2, mix, PixelCanvas, type RGBA } from '../../sprites/pixels';
import { BAYER, noise1 } from '../../sprites/stageKit';

export type Pt = [number, number];
/** Five colors, from the brightest to the darkest. */
export type Clay = [RGBA, RGBA, RGBA, RGBA, RGBA];

/** A drawing with one or several frames. Everything looks right, and the light comes from the upper right. */
export interface Drawing {
  w: number;
  h: number;
  frames: number;
  paint: (pc: PixelCanvas, frame: number) => void;
}

/** A piece of the body: it hangs from `pivot`, and the next one from `tip`. */
export interface Limb extends Drawing {
  pivot: Pt;
  tip: Pt;
}

/** One pixel of a titan is three units of the world: a fighter is about 84 units tall. */
export const TITAN_PX = 3;
/** One pixel of the land is two, as in the arenas. */
export const LAND_PX = 2;

export interface TitanArt {
  /** Head and neck, from the side, looking right. Frames: calm, roaring, hurt. `pivot`: where the neck comes out of the body. About 120 x 110. */
  head: Limb;
  /** The back, the shoulders and the chest of something that runs bent over, almost on all fours, to the right. `pivot`: the shoulder. `tip`: the neck. About 210 x 180. */
  body: Limb;
  /** From the shoulder (`pivot`, up) to the elbow (`tip`, down), hanging straight down. About 54 x 92. */
  upper: Limb;
  /** From the elbow (up) to the wrist (down), straight down. About 60 x 100. */
  fore: Limb;
  /** `pivot`: the wrist, up in the middle in the first three. Frames: open hand flat on the ground, fist (knuckles down), claw that reaches to the right, and hand that comes out of the ground with the fingers up (here the wrist is below). About 96 x 84. */
  hand: Limb;
  /** Skin to climb: 96 x 96, and it repeats in both directions without a seam. */
  hide: Drawing;
  /** Ledge of its body to stand on: 48 wide, repeats to both sides; the top is flat, on row 4. 48 x 22. */
  ledge: Drawing;
  /** Weak point. Four frames: beating (dark, bright), cracked, broken. 44 x 44, stands on its base. */
  core: Drawing;
  /** What it throws. Two frames. 30 x 30. */
  shot: Drawing;
}

export interface LandArt {
  /** Colors above the sky and under the ground. */
  top: string;
  bottom: string;
  /** 128 x 210, repeats to both sides. Row 210 is behind the horizon. */
  sky: Drawing;
  /** Far away. 420 x 150, repeats to both sides, transparent above. Its base is hidden behind `mid`. */
  far: Drawing;
  /** Closer. 560 x 170, repeats to both sides, transparent above. It touches the ground. */
  mid: Drawing;
  /** The ground cut from the side: 192 x 90, repeats to both sides. Row 0 is where they run: a clear edge, then the earth. */
  ground: Drawing;
  /** To jump over or break. 26 x 24. Two frames: whole, and cracked. */
  rock: Drawing;
  /** A wall to break. 26 x 66. Two frames: whole, and cracked. */
  wall: Drawing;
  /** What hangs across the way, to slide under: 24 wide and 40 tall, repeats to both sides. */
  beam: Drawing;
  /** To stand on: 24 wide, repeats to both sides, 14 tall. The top is flat, on row 0. */
  plat: Drawing;
  /** One that falls when somebody steps on it: the same size, and it has to look weak. */
  weak: Drawing;
  /** Throws up whoever steps on it. Two frames: waiting, and letting go. 34 x 22, stands on its base. */
  spring: Drawing;
  /** A small creature that walks to the left (it looks LEFT). Frames: two steps, and hit. 32 x 26, stands on its base. */
  critter: Drawing;
  /** What there is along the way, only to see: four different things, one for each frame. 64 x 84, they stand on their base. */
  deco: Drawing;
  /** Where the race starts again from. Frames: off, and lit. 34 x 60, stands on its base. */
  beacon: Drawing;
  /** The trap at the end of the way, the one that stops the titan. Frames: ready, and sprung. 100 x 110, stands on its base. */
  trap: Drawing;
  /** What drifts in the air: colors of the motes, and how they move, in units per frame. */
  air: { colors: string[]; vx: number; vy: number; size: number; glow?: boolean };
}

/** The titan standing, from the waist up, to fight somebody of its size. It looks LEFT, at the player. Also 3 units per pixel. */
export interface GiantArt {
  /** Head, neck, shoulders and chest down to the waist, that goes into the clouds. Frames: calm, about to strike, hurt. `pivot`: the shoulder of the near arm. `tip`: that of the far one. About 150 x 170. */
  bust: Limb;
  /** Upper arm and forearm: the same as those of `TitanArt` will do. */
  upper: Limb;
  fore: Limb;
  /** `pivot`: the wrist, on the right. Frames: open hand (palm to the left, fingers up), fist that goes to the left. About 80 x 70. */
  hand: Limb;
}

export interface RealmArt {
  titan: TitanArt;
  land: LandArt;
  /** Only the last one. */
  giant?: GiantArt;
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

/** The same as `pc.set`, but what goes out by one side comes back by the other one. For what repeats. */
export function around(pc: PixelCanvas, x: number, y: number, c: RGBA): void {
  pc.set(((Math.round(x) % pc.w) + pc.w) % pc.w, Math.round(y), c);
}

/**
 * Something drawn over the seam of a drawing that repeats: `draw` is called with the piece
 * at its place and, if it goes out by one side, again at the other one.
 */
export function repeat(pc: PixelCanvas, x: number, reach: number, draw: (x: number) => void): void {
  draw(x);
  if (x - reach < 0) draw(x + pc.w);
  if (x + reach > pc.w) draw(x - pc.w);
}

/** Dark line around the silhouette. */
export const INK: RGBA = [12, 10, 20, 255];

/** One frame of a drawing, painted. */
export function painted(d: Drawing, frame: number): PixelCanvas {
  const pc = new PixelCanvas(d.w, d.h);
  d.paint(pc, frame);
  return pc;
}
