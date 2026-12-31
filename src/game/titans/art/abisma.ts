// ============================================================================
// ABISMA, the Tide That Walks, and its land, the Drowned Causeway.
// Something of the deep that wears a sea shell as a diving bell: the eye looks out
// of its round window, a lamp hangs before the glass teeth, and a ship that
// was never found is still stuck on its back.
// ============================================================================

import { hash2, mix, type PixelCanvas, type RGBA } from '../../sprites/pixels';
import { BAYER, c, disc, noise1, TAU } from '../../sprites/stageKit';
import { around, INK, noise2, stain, type Clay, type LandArt, type Pt, type RealmArt, type TitanArt } from './kit';

// ------------------------------------------------------------------ colors

/** Five tones, the line that closes the shape, and the shine of what is wet. */
interface Skin {
  t: Clay;
  line: RGBA;
  wet?: RGBA;
}

const five = (s: string): Clay => s.split(' ').map((k) => c(k)) as Clay;
const HIDE: Skin = { t: five('#8ce2ea #3b9fc6 #21659c #174076 #0f264f'), line: c('#091330'), wet: c('#e6ffff') };
const DEEP: Skin = { t: five('#4a9fc4 #26699c #184878 #11305c #0b1d40'), line: c('#070f28'), wet: c('#a8e8f0') };
const SHELL: Skin = { t: five('#fff4de #f5cfb2 #d39a92 #945e7c #563862'), line: c('#2a1838'), wet: c('#ffffff') };
const CORAL: Skin = { t: five('#ffd8b4 #ff8f78 #ea4a60 #a82b5c #631a4c'), line: c('#310e2e') };
const CRAB: Skin = { t: five('#ffc49a #f0745e #b83a56 #762450 #451540'), line: c('#210a28'), wet: c('#fff0dc') };
const PALE: Skin = { t: five('#d4f4e4 #8fcfd0 #5796b0 #356890 #20426e'), line: c('#0c1a3a') };
const WEB: Skin = { t: five('#a6f5da #4fcab8 #2b8f9c #1f607f #173e64'), line: c('#0a1a38') };
const WOOD: Skin = { t: five('#f0b878 #bf7a4c #8a4d3c #5a3038 #361d30'), line: c('#1c0f20') };
const STONE: Skin = { t: five('#c6e2ee #83a9c8 #577aa6 #3c5484 #283a62'), line: c('#141c3c'), wet: c('#f0ffff') };
const FLESH: Skin = { t: five('#ff9aa0 #dc5478 #a32c60 #6a1a4c #3a0f34'), line: c('#1c0620') };
const KELP: Skin = { t: five('#c8e86a #7cb84a #3f8a4c #24604c #164044'), line: c('#0a2030') };
const [LAMP0, LAMP1, LAMP2, LAMP3] = ['#ffffff', '#c8fff2', '#6ff5e2', '#25c4cc'].map((k) => c(k));

// ------------------------------------------------------------------ brushes

/** Soft noise from 0 to 1. It is called for thousands of pixels: nothing in it is made anew. `wrap`: it repeats after so many cells. */
function soft(x: number, y: number, seed: number, wrap = 0): number {
  const i = Math.floor(x);
  const j = Math.floor(y);
  let u = x - i;
  let v = y - j;
  u *= u * (3 - 2 * u);
  v *= v * (3 - 2 * v);
  const a = wrap ? ((i % wrap) + wrap) % wrap : i;
  const b = wrap ? (a + 1) % wrap : i + 1;
  const top = hash2(a, j, seed) * (1 - u) + hash2(b, j, seed) * u;
  return top * (1 - v) + (hash2(a, j + 1, seed) * (1 - u) + hash2(b, j + 1, seed) * u) * v;
}

const L = [0.45, -0.62, 0.64];
const WET = [0.28, -0.4, 0.87];

/** Color of a point of a surface that looks at (nx, ny, nz). The steps between tones are clean, with a little dithering. */
function lit(s: Skin, nx: number, ny: number, nz: number, more: number, x: number, y: number): RGBA {
  if (s.wet && nx * WET[0] + ny * WET[1] + nz * WET[2] > 0.985 && more > -0.12) return s.wet;
  const l = 0.5 + 0.62 * (nx * L[0] + ny * L[1] + nz * L[2] - 0.42) + more;
  const v = (1 - Math.max(0, Math.min(0.999, l))) * 5 - 0.5;
  const d = 0.37 + ((BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16) * 0.26;
  return s.t[Math.max(0, Math.min(4, Math.floor(v + d)))];
}

/** A smooth curve through the points. The third number, if there is one, goes along (a radius). */
function curve(pts: number[][], closed: boolean, step = 3): number[][] {
  const out: number[][] = [];
  const n = pts.length;
  const at = (i: number) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, d, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const k = Math.max(1, Math.ceil(Math.hypot(d[0] - b[0], d[1] - b[1]) / step));
    for (let j = 0; j < k; j++) {
      const t = j / k;
      const q: number[] = [0, 0, 0];
      for (let m = 0; m < b.length; m++) q[m] = b[m] + 0.5 * t * (d[m] - a[m] + t * (2 * a[m] - 5 * b[m] + 4 * d[m] - e[m] + t * (3 * (b[m] - d[m]) + e[m] - a[m])));
      out.push(q);
    }
  }
  if (!closed) out.push(pts[n - 1]);
  return out;
}

interface FormLook {
  /** How deep the edge is round, in pixels: small for plates, big for bellies. */
  round?: number;
  /** Corners as they are, instead of a curve. */
  hard?: boolean;
  light?: number;
  /** No line around. */
  bare?: boolean;
  /** Shade that changes over the whole piece: how much from one side to the other. */
  tilt?: number;
  /** Something painted on it: more or less light, or a color. */
  mark?: (x: number, y: number, edge: number) => number | RGBA;
}

/** A shape with any silhouette, inflated: the light goes round it as on a pillow. */
function form(pc: PixelCanvas, pts: Pt[], s: Skin, o: FormLook = {}): void {
  const { round = 9, light = 0, tilt = 0.14, mark } = o;
  const poly = o.hard ? pts : curve(pts, true);
  let [x0, y0, x1, y1] = [1e9, 1e9, -1e9, -1e9];
  for (const [x, y] of poly) {
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  }
  x0 = Math.floor(x0) - 2;
  y0 = Math.floor(y0) - 2;
  const w = Math.ceil(x1) + 3 - x0;
  const h = Math.ceil(y1) + 3 - y0;
  // Far from the edge, in every direction
  const d = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const yy = y + y0 + 0.5;
    const cuts: number[] = [];
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [a, b] = [poly[i], poly[j]];
      if (a[1] > yy !== b[1] > yy) cuts.push(((b[0] - a[0]) * (yy - a[1])) / (b[1] - a[1]) + a[0]);
    }
    cuts.sort((a, b) => a - b);
    for (let i = 0; i + 1 < cuts.length; i += 2) for (let x = Math.ceil(cuts[i] - x0 - 0.5); x < cuts[i + 1] - x0 - 0.5; x++) d[y * w + x] = 999;
  }
  for (let i = w + 1; i < d.length - 1; i++) if (d[i]) d[i] = Math.min(d[i], d[i - 1] + 1, d[i - w] + 1, d[i - w - 1] + 1.41, d[i - w + 1] + 1.41);
  for (let i = d.length - w - 2; i > 0; i--) if (d[i]) d[i] = Math.min(d[i], d[i + 1] + 1, d[i + w] + 1, d[i + w + 1] + 1.41, d[i + w - 1] + 1.41);
  const z = new Float32Array(w * h);
  for (let i = 0; i < d.length; i++) if (d[i]) z[i] = round * Math.sqrt(1 - (1 - Math.min(1, d[i] / round)) ** 2);
  for (let y = 2; y < h - 2; y++) {
    for (let x = 2; x < w - 2; x++) {
      const i = y * w + x;
      if (!d[i]) continue;
      const [px, py] = [x + x0, y + y0];
      if (d[i] < 1.5 && !o.bare) {
        pc.set(px, py, s.line);
        continue;
      }
      // The slope, from far enough to forget the steps of the pixels
      const nx = (z[i - 2] + z[i - 1] + z[i - 1 - w] + z[i - 1 + w] - z[i + 2] - z[i + 1] - z[i + 1 - w] - z[i + 1 + w]) / 9;
      const ny = (z[i - 2 * w] + z[i - w] + z[i - w - 1] + z[i - w + 1] - z[i + 2 * w] - z[i + w] - z[i + w - 1] - z[i + w + 1]) / 9;
      const k = 1 / Math.sqrt(nx * nx + ny * ny + 1);
      const m = mark ? mark(px, py, d[i]) : 0;
      if (typeof m !== 'number') pc.set(px, py, m);
      else pc.set(px, py, lit(s, nx * k, ny * k, k, light + m + tilt * ((x / w - 0.5) * 0.7 - (y / h - 0.5)), px, py));
    }
  }
}

interface TubeLook {
  light?: number;
  bare?: boolean;
  /** Along (pixels from the beginning), across (-1 to 1): more or less light, or a color. */
  mark?: (along: number, across: number, x: number, y: number) => number | RGBA;
}

/** A limb that follows a curve: points are x, y and radius. */
function tube(pc: PixelCanvas, pts: number[][], s: Skin, o: TubeLook = {}): void {
  const path = curve(pts, false, Math.max(1.4, pts[0][2] * 0.13));
  let [x0, y0, x1, y1] = [1e9, 1e9, -1e9, -1e9];
  for (const [x, y, r] of path) {
    x0 = Math.min(x0, x - r);
    x1 = Math.max(x1, x + r);
    y0 = Math.min(y0, y - r);
    y1 = Math.max(y1, y + r);
  }
  x0 = Math.floor(x0) - 1;
  y0 = Math.floor(y0) - 1;
  const w = Math.ceil(x1) + 2 - x0;
  const h = Math.ceil(y1) + 2 - y0;
  const best = new Float32Array(w * h).fill(1); // Squared, as part of the radius
  const who = new Int16Array(w * h).fill(-1);
  for (let n = 0; n < path.length; n++) {
    const [cx, cy, r] = path[n];
    const k = 1 / (r * r);
    const to = Math.min(w - 1, Math.floor(cx + r - x0));
    for (let y = Math.max(0, Math.floor(cy - r - y0)); y <= Math.min(h - 1, cy + r - y0); y++) {
      const dy = y + y0 + 0.5 - cy;
      for (let x = Math.max(0, Math.floor(cx - r - x0)), i = y * w + x; x <= to; x++, i++) {
        const dx = x + x0 + 0.5 - cx;
        const q = (dx * dx + dy * dy) * k;
        if (q < best[i]) {
          best[i] = q;
          who[i] = n;
        }
      }
    }
  }
  const far: number[] = [0];
  for (let i = 1; i < path.length; i++) far.push(far[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const n = who[y * w + x];
      if (n < 0) continue;
      const [cx, cy, r] = path[n];
      const q = Math.sqrt(best[y * w + x]);
      const px = x + x0;
      const py = y + y0;
      if (!o.bare && (1 - q) * r < 1) {
        pc.set(px, py, s.line);
        continue;
      }
      const nx = (px + 0.5 - cx) / r;
      const ny = (py + 0.5 - cy) / r;
      const [a, b] = [path[Math.max(0, n - 1)], path[Math.min(path.length - 1, n + 1)]];
      const side = (b[0] - a[0]) * ny - (b[1] - a[1]) * nx;
      const m = o.mark ? o.mark(far[n], q * Math.sign(side), px, py) : 0;
      pc.set(px, py, typeof m === 'number' ? lit(s, nx, ny, Math.sqrt(1 - q * q), (o.light ?? 0) + m, px, py) : m);
    }
  }
}

/** A ball or an egg with its line. */
function ball(pc: PixelCanvas, cx: number, cy: number, rx: number, ry: number, s: Skin, light = 0): void {
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++) {
    for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
      const [u, v] = [(x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry];
      const q = Math.hypot(u, v);
      if (q > 1) continue;
      pc.set(x, y, (1 - q) * Math.min(rx, ry) < 1 ? s.line : lit(s, u, v, Math.sqrt(1 - q * q), light, x, y));
    }
  }
}

/** A tooth of glass or a claw: from its root to its point, bent to one side. */
function fang(pc: PixelCanvas, a: Pt, b: Pt, wide: number, bend: number, tones: [RGBA, RGBA, RGBA], line: RGBA): void {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const len = Math.hypot(dx, dy) || 1;
  const [nx, ny] = [-dy / len, dx / len];
  const right = nx > 0 ? 1 : -1;
  for (const pass of [0, 1]) {
    for (let i = 0; i <= len * 2; i++) {
      const t = i / (len * 2);
      const off = Math.sin(t * Math.PI * 0.8) * bend;
      const [x, y] = [a[0] + dx * t + nx * off, a[1] + dy * t + ny * off];
      const r = (wide / 2) * (1 - t) ** 0.72 + (pass ? 0 : 1);
      for (let k = -r; k <= r; k += 0.5) {
        const u = (k / r) * right;
        pc.set(Math.floor(x + nx * k), Math.floor(y + ny * k), pass ? (u > 0.35 ? tones[0] : u > -0.35 ? tones[1] : tones[2]) : line);
      }
    }
  }
}

const GLASS: [RGBA, RGBA, RGBA] = [c('#ffffff'), c('#bff6f2'), c('#6cc8d8')];
const GLASS_FAR: [RGBA, RGBA, RGBA] = [c('#8fd0dc'), c('#5c9cb8'), c('#3c6c94')];
const CLAW: [RGBA, RGBA, RGBA] = [c('#fff4de'), c('#e8b8a4'), c('#94607c')];

// From the side, as a small volcano: the mouth above, and its ridges down to the rock
const BARNACLES = [
  ['..hhh...', '.bhhha..', '.bcbaca.', 'dbcbaca.', 'dcbcbacb', 'ddcdcbcd', '.dddddd.'],
  ['.hh..', 'bhha.', 'bcac.', 'cbcad', '.ddd.'],
  ['.h.', 'bca', 'dcd'],
];
const LIME: Record<string, RGBA> = { a: c('#fff2dc'), b: c('#dcb0a4'), c: c('#a07488'), d: c('#5a4060'), h: c('#38204a') };

/** A barnacle. Three sizes, by `r`. */
function barnacle(pc: PixelCanvas, x: number, y: number, r: number): void {
  const rows = BARNACLES[r >= 4 ? 0 : r >= 2.9 ? 1 : 2];
  const [x0, y0] = [Math.round(x - rows[0].length / 2), Math.round(y - rows.length / 2)];
  for (let j = 0; j < rows.length; j++) for (let i = 0; i < rows[j].length; i++) if (rows[j][i] !== '.' && pc.alpha(x0 + i, y0 + j) > 0) pc.set(x0 + i, y0 + j, LIME[rows[j][i]]);
}

/** Foam from `x0` to `x1`, that stands on row `y`. */
function foam(pc: PixelCanvas, x0: number, x1: number, y: number, size: number, seed: number): void {
  const n = Math.round((x1 - x0) / 6);
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i <= n; i++) {
      const k = size * (0.55 + hash2(i, 1, seed) * 0.6) * (1 - pass * 0.24);
      disc(pc, x0 + ((x1 - x0) * i) / n + pass, y - (i % 2) * 3 - pass * 1.4, k, [c('#3a7ea0'), c('#8fd8e0'), c('#f0ffff')][pass]);
    }
  }
}

/** Light in the air: soft rings, that let see what is behind. */
function halo(pc: PixelCanvas, cx: number, cy: number, r: number, col: RGBA, power = 0.5): void {
  for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(pc.h - 1, cy + r); y++) {
    for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(pc.w - 1, cx + r); x++) {
      const q = Math.hypot(x + 0.5 - cx, y + 0.5 - cy) / r;
      if (q >= 1) continue;
      const step = Math.floor((1 - q) * 4 + (BAYER[(y & 3) * 4 + (x & 3)] / 16) * 0.8) / 4;
      if (step > 0) pc.set(x, y, [col[0], col[1], col[2], Math.round(120 * power * step)]);
    }
  }
}

/** What is near a light takes its color. */
function shine(pc: PixelCanvas, cx: number, cy: number, r: number, col: RGBA, power: number): void {
  stain(pc, cx - r, cy - r, r * 2, r * 2, (x, y) => {
    const q = Math.hypot(x - cx, y - cy) / r;
    if (q > 1) return null;
    const step = Math.ceil((1 - q) * 4 - (BAYER[(y & 3) * 4 + (x & 3)] / 16) * 0.7) / 4;
    const k = pc.get(x, y);
    return k[0] + k[1] + k[2] < 90 ? null : mix(k, col, step * power);
  });
}

/** A bush of coral that opens as it grows. */
function coral(pc: PixelCanvas, x: number, y: number, deg: number, long: number, r: number, depth: number, seed: number, s = CORAL): void {
  const a = (deg * Math.PI) / 180;
  const bend = (hash2(depth, seed, 5) - 0.5) * 0.7;
  const [mx, my] = [x + Math.cos(a) * long * 0.5, y + Math.sin(a) * long * 0.5];
  const [ex, ey] = [mx + Math.cos(a + bend) * long * 0.5, my + Math.sin(a + bend) * long * 0.5];
  if (depth > 0) {
    coral(pc, ex, ey, deg - 34 + hash2(seed, 1, 7) * 14, long * 0.74, r * 0.8, depth - 1, seed * 3 + 1, s);
    coral(pc, mx, my, deg + 38 - hash2(seed, 2, 7) * 14, long * 0.7, r * 0.76, depth - 1, seed * 3 + 2, s);
  }
  tube(pc, [[x, y, r * 1.1], [mx, my, r * 0.9], [ex, ey, depth ? r * 0.85 : r * 1.05]], s, { bare: true });
  if (!depth) pc.set(Math.round(ex), Math.round(ey - 1), c('#fff0d8'));
}

// ------------------------------------------------------------------ the titan

const spin = (cx: number, cy: number, deg: number) => {
  const [ca, sa] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
  return (x: number, y: number): Pt => [cx + (x - cx) * ca - (y - cy) * sa, cy + (x - cx) * sa + (y - cy) * ca];
};

/** Head: 0 calm, 1 roaring, 2 hurt. The skull and the jaw turn around the same hinge. */
function head(pc: PixelCanvas, frame: number): void {
  const roar = frame === 1;
  const hurt = frame === 2;
  const [HX, HY] = [46, 80];
  const up = spin(HX, HY, roar ? -17 : hurt ? -21 : 0);
  const down = spin(HX, HY, roar ? 12.5 : hurt ? -9 : -2);
  const U = (pts: Pt[]) => pts.map(([x, y]) => up(x, y));
  const D = (pts: Pt[]) => pts.map(([x, y]) => down(x, y));

  // A fan of skin and spines behind the cheek
  const fan = spin(40, 84, roar ? -10 : hurt ? 24 : 0);
  const spines: Pt[] = [[2, 62], [1, 82], [6, 102], [20, 117], [38, 121]].map(([x, y]) => fan(x, y)).map(([x, y]) => [Math.max(6, x), Math.min(118, y)] as Pt);
  const edge: Pt[] = [[40, 74]];
  spines.forEach((p, i) => {
    edge.push(p);
    const q = spines[i + 1];
    if (q) edge.push([(p[0] + q[0]) / 2 * 0.8 + 40 * 0.2, (p[1] + q[1]) / 2 * 0.8 + 84 * 0.2]);
  });
  edge.push([50, 100]);
  form(pc, edge, WEB, { hard: true, round: 3, tilt: 0.3, mark: (x, y) => {
    const q = Math.hypot(x - 40, y - 84);
    return q < 22 ? -0.28 : Math.floor(q / 6) % 2 ? -0.1 : 0.02;
  } });
  for (const p of spines) tube(pc, [[40, 84, 3.2], [(40 + p[0]) / 2, (84 + p[1]) / 2 - 2, 2.4], [p[0], p[1], 1.4]], CORAL, { bare: true, light: -0.05 });

  // Neck
  tube(pc, [[18, 84, 15], [30, 82, 20], [48, 78, 24]], DEEP, { mark: (s, v) => (Math.floor(s / 5) % 2 ? 0 : -0.12) - Math.abs(v) * 0.05 });

  // Inside of the mouth
  const roof = U([[112, 72], [92, 74], [72, 78], [56, 86]]);
  const bed = D([[50, 94], [70, 102], [94, 102], [114, 96], [124, 86]]);
  // The cheek closes it in front, as a curtain
  const [tip, chin] = [roof[0], bed[4]];
  const gap = Math.abs(tip[1] - chin[1]);
  const curtain = [0.12, 0.3, 0.5, 0.7, 0.88].map((k): Pt => [chin[0] + (tip[0] - chin[0]) * k - Math.sin(k * Math.PI) ** 0.7 * gap * 0.42, chin[1] + (tip[1] - chin[1]) * k]);
  form(pc, [...roof, ...bed, ...curtain], FLESH, { hard: true, bare: true, round: 4, light: -0.3, mark: (x, y, e) => {
    const q = Math.hypot(x - (roar ? 70 : 54), (y - (roar ? 82 : 86)) * (roar ? 0.9 : 1.15));
    // The throat, ring after ring, down to where there is light again
    if (roar && q < 22) return q < 5 ? LAMP1 : q < 9 ? LAMP2 : q < 12 ? LAMP3 : q < 16 ? c('#1c5a86') : c('#1c1446');
    if (e < 2) return c('#a32c60');
    return q < 24 ? c('#12041a') : q < 34 ? c('#2a0a2c') : Math.floor((q + noise1(y / 5, 4) * 4) / 8) % 2 ? c('#4c1240') : c('#701c4e');
  } });
  if (roar) {
    tube(pc, [[62, 100, 6], [80, 98, 7.5], [98, 104, 6], [108, 98, 4], [114, 90, 2.4]], FLESH, { light: 0.06, mark: (_s, v) => (Math.abs(v) < 0.16 ? -0.24 : 0) });
  }
  if (hurt) tube(pc, [[70, 92, 5], [90, 88, 6.5], [104, 86, 5], [110, 80, 3]], FLESH, { light: 0.06, mark: (_s, v) => (Math.abs(v) < 0.16 ? -0.24 : 0) });

  // Teeth of the far side, and those that hang
  const tooth = (m: (x: number, y: number) => Pt, x: number, y: number, tx: number, ty: number, w: number, bend: number, tones = GLASS) => fang(pc, m(x, y), m(tx, ty), w, bend, tones, c('#12203e'));
  for (const [x, l] of [[70, 9], [82, 12], [94, 10], [104, 12]]) tooth(down, x, 100, x + 3, 98 - l, 4, 1, GLASS_FAR);
  for (const [x, y, l, w] of [[64, 80, 11, 5], [75, 76, 15, 6], [87, 74, 20, 7], [99, 74, 13, 5], [108, 72, 19, 6.5]]) tooth(up, x, y, x - 4, y + l * (roar ? 1.35 : 1), w, 1.6);

  // The crown, behind the shell
  for (const [x, y, deg, long, r, seed] of [[26, 49, -140, 7.6, 3.2, 3], [37, 38, -120, 11, 3.6, 8], [53, 31, -96, 11.5, 3.9, 5], [70, 32, -66, 10, 3.4, 12]]) {
    const [px, py] = up(x, y);
    coral(pc, px, py, deg + (roar || hurt ? -6 : 0), long * (hurt ? 0.9 : 1), r, 2, seed);
  }

  // The skull: wet skin, a short snout with a thick lip
  form(pc, U([[18, 82], [22, 54], [48, 32], [80, 34], [98, 42], [112, 54], [117, 66], [113, 75], [98, 74], [80, 76], [64, 84], [54, 96], [34, 98]]), HIDE, {
    round: 15,
    mark: (x, y) => (soft(x / 6, y / 5, 71) > 0.72 ? -0.13 : 0),
  });
  // Folds of the snout, over the lip
  for (const k of hurt ? [0, 1, 2] : [0, 1]) tube(pc, U([[96 + k * 5, 50 + k * 3], [101 + k * 4, 60 + k * 2], [98 + k * 4, 68 + k]]).map(([x, y]) => [x, y, 1.1]), { ...HIDE, t: DEEP.t }, { bare: true, light: -0.3 });
  tube(pc, U([[56, 91], [64, 84], [80, 76], [98, 74], [112, 73], [117, 65]]).map(([x, y], i) => [x, y, [3, 4, 4.4, 4.2, 4.6, 3.4][i]]), HIDE, { light: 0.05 });
  const [n0, n1] = [up(109, 58), up(112, 60)];
  pc.line(Math.round(n0[0]), Math.round(n0[1]), Math.round(n1[0]), Math.round(n1[1]), HIDE.line);
  pc.line(Math.round(n0[0]), Math.round(n0[1]) + 1, Math.round(n1[0]), Math.round(n1[1]) + 1, HIDE.line);

  // The far eye looks over the snout
  const [fx, fy] = up(100, 42);
  ball(pc, fx, fy, 8, 8, SHELL, -0.1);
  ball(pc, fx + 2, fy, 5, 5.5, { t: five('#ffffff #e8fff4 #b8e8dc #7cb4b8 #4c7c94'), line: c('#1c2c4c') });

  // The bell: a shell with its ribs from the nape to the brow
  const [ax, ay] = up(20, 66);
  form(pc, U([[17, 70], [20, 52], [34, 36], [54, 27], [74, 29], [92, 38], [97, 45], [90, 50], [78, 56], [66, 68], [58, 82], [50, 86], [40, 80], [26, 78]]), SHELL, {
    round: 10,
    tilt: 0.34,
    mark: (x, y, e) => {
      const a = Math.atan2(y - ay, x - ax);
      const q = Math.hypot(x - ax, y - ay);
      const rib = Math.abs((((a / 0.17) % 1) + 1) % 1 - 0.5) * 2;
      if (rib < 0.2 && q > 12) return -0.36;
      return (rib > 0.62 ? 0.1 : 0) + (Math.floor((q + rib * 3) / 13) % 2 ? -0.1 : 0.03) + (e < 3.4 ? 0.12 : 0);
    },
  });
  // Lip of the shell, thick, that goes around the window
  tube(pc, U([[97, 43], [84, 50], [69, 62], [60, 78], [51, 88]]).map(([x, y], i) => [x, y, [3.2, 4.4, 4.8, 4.4, 3.4][i]]), SHELL, { light: 0.1, mark: (s) => (Math.floor(s / 6) % 2 ? -0.14 : 0.04) });

  // The window and its eye
  const [ex, ey] = up(80, 58);
  ball(pc, ex, ey, 16, 16, SHELL, 0.02);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.3;
    const [bx, by] = [ex + Math.cos(a) * 13.2, ey + Math.sin(a) * 13.2];
    pc.rect(bx - 1, by - 1, 2, 2, SHELL.line);
    pc.set(Math.round(bx), Math.round(by) - 1, c('#fff4de'));
  }
  const tear = roar ? 11 : 10.4;
  for (let y = -12; y <= 12; y++) {
    for (let x = -12; x <= 12; x++) {
      const q = Math.hypot(x + 0.5, y + 0.5);
      if (q > tear + 0.6) continue;
      // Pale, as those that never saw the sun. The lid comes down to the front, angry
      const [u, v] = [Math.round(ex) + x, Math.round(ey) + y];
      const pinch = Math.abs(y - 1) - (5 - x) * 0.5; // Squeezed: two lids that meet in front
      const lid = hurt ? Math.abs(pinch) > 1.1 || x > 6 : roar ? y < -9 + x * 0.55 : y < -5 + x * 0.5 || y > 8.5 - x * 0.1;
      const p = Math.hypot(x - 2, y - 0.5);
      if (q > tear - 1) pc.set(u, v, SHELL.line);
      else if (hurt) pc.set(u, v, !lid ? HIDE.line : pinch < 0 ? (pinch < -3 ? c('#d4f4e6') : c('#8fc4c8')) : HIDE.t[y > 1 ? (pinch < 2.6 ? 2 : 3) : pinch < 2.6 ? 0 : 1]);
      else if (lid) pc.set(u, v, y > 0 ? HIDE.t[2] : y > -7 + x * 0.5 && !roar ? HIDE.t[3] : HIDE.t[1]);
      else if (y < (roar ? -7.6 : -3.4) + x * 0.52) pc.set(u, v, HIDE.line);
      else if (p < (roar ? 1.6 : 2.6)) pc.set(u, v, c('#7fb0b8'));
      else if (p < (roar ? 4 : 5.4)) pc.set(u, v, p > (roar ? 3 : 4.2) ? c('#9ccfcc') : c('#d4f4e6'));
      else pc.set(u, v, q > 8 && x - y < 0 ? c('#a4cfd4') : x - y > 6 ? c('#ffffff') : c('#eefff2'));
    }
  }
  if (!hurt) pc.rect(ex + 3, ey - (roar ? 4 : 1), 2, 2, c('#ffffff'));
  else {
    // The shell cracks, and light comes out
    const crack = U([[60, 29], [56, 36], [61, 41], [53, 47], [56, 54], [48, 60]]);
    for (const [k, col] of [[1, SHELL.line], [0, LAMP1]] as Array<[number, RGBA]>) {
      crack.slice(1).forEach((p, i) => {
        for (const [ox, oy] of k ? [[-1, 0], [1, 0], [0, 1], [2, 0]] : [[0, 0]]) pc.line(Math.round(crack[i][0]) + ox, Math.round(crack[i][1]) + oy, Math.round(p[0]) + ox, Math.round(p[1]) + oy, col);
      });
    }
  }

  // Barnacles that live on the shell
  for (const [x, y, r] of [[38, 48, 5.4], [46, 42, 3.6], [33, 57, 3.4], [48, 53, 2.8], [66, 39, 3.4]]) {
    const [bx, by] = up(x, y);
    barnacle(pc, bx, by, r);
  }

  // Teeth of the jaw, over the snout, and the jaw
  for (const [x, y, l, w, b] of [[66, 100, 13, 5.5, -1.6], [78, 102, 21, 7, -2], [91, 102, 16, 6, -2], [103, 100, 27, 8, -2.6], [115, 95, 19, 6.5, -2], [123, 90, 24, 7, -3]]) tooth(down, x, y, x + 3, y - l, w, b);
  form(pc, D([[34, 82], [46, 90], [62, 98], [80, 101], [100, 99], [116, 92], [126, 84], [131, 88], [130, 99], [118, 108], [98, 113], [72, 113], [50, 109], [34, 100]]), HIDE, {
    round: 11,
    mark: (x, y) => (soft(x / 6, y / 5, 72) > 0.72 ? -0.13 : 0),
  });
  tube(pc, D([[48, 93], [62, 99], [80, 102], [100, 100], [116, 93], [127, 86]]).map(([x, y], i) => [x, y, [3, 4, 4.6, 4.6, 4.4, 3.4][i]]), HIDE, { light: 0.05 });
  // Beads of light along the jaw
  for (const [x, y] of [[58, 105], [70, 108.5], [83, 110], [96, 109], [108, 106], [119, 101]]) {
    const [px, py] = down(x, y).map(Math.round);
    pc.rect(px - 1, py - 1, 3, 3, HIDE.line);
    pc.rect(px, py - 1, 1, 3, hurt ? WEB.t[2] : LAMP2);
    pc.rect(px - 1, py, 3, 1, hurt ? WEB.t[2] : LAMP2);
    if (!hurt) pc.set(px, py, LAMP0);
  }
  // Gills
  for (let k = 0; k < 3; k++) {
    const [gx, gy] = down(43 - k * 7, 88 + k * 2);
    tube(pc, [[gx + 2, gy - 6, 1.4], [gx - 1, gy, 2], [gx + 1, gy + 7, 1.2]], FLESH, { bare: true, light: 0.05 });
    pc.line(Math.round(gx - 2), Math.round(gy - 6), Math.round(gx - 4), Math.round(gy + 6), HIDE.line);
  }

  // The lamp
  const [sx, sy] = up(86, 38);
  const lamp: Pt = roar ? [112, 14] : hurt ? [62, 10] : [122, 46];
  const stalk = roar ? [[sx, sy, 3], [92, 9, 2.2], [104, 5, 1.8], [lamp[0], lamp[1] - 5, 1.6]] : hurt ? [[sx, sy, 3], [86, 8, 2.2], [72, 4, 1.8], [lamp[0] + 5, lamp[1] - 1, 1.6]] : [[sx, sy, 3], [96, 17, 2.4], [112, 14, 2], [122, 24, 1.7], [122, 39, 1.6]];
  tube(pc, stalk, HIDE, { light: 0.08, mark: (s) => (Math.floor(s / 4) % 2 ? -0.16 : 0.05) });
  if (hurt) ball(pc, lamp[0], lamp[1], 6.5, 6, WEB, -0.05);
  else {
    for (const [r, k] of [[7.5, HIDE.line], [6.5, LAMP3], [5.4, LAMP2], [3.8, LAMP1], [2.2, LAMP0]] as Array<[number, RGBA]>) pc.disc(lamp[0], lamp[1], r, k);
    shine(pc, lamp[0], lamp[1], 30, LAMP2, roar ? 0.4 : 0.55);
    pc.disc(lamp[0], lamp[1], 3, LAMP0);
  }
  pc.outline(INK);
  if (!hurt) halo(pc, lamp[0], lamp[1], roar ? 14 : 15, LAMP2, 0.7);
}

/** The ship that was never found: hull, castle, mast and what is left of its sail. */
function wreck(pc: PixelCanvas): void {
  const at = spin(92, 64, -15);
  const back = spin(92, 64, 15);
  const S = (pts: Pt[]) => pts.map(([x, y]) => at(x, y));
  const planks = (x: number, y: number): number | RGBA => {
    const [u, v] = back(x, y);
    const row = Math.floor((v + ((u - 92) / 50) ** 2 * 5) / 5);
    const f = (v + ((u - 92) / 50) ** 2 * 5) / 5 - row;
    if (f < 0.2 || Math.floor((u + row * 11) / 23) !== Math.floor((u + 1 + row * 11) / 23)) return WOOD.line;
    return (hash2(Math.floor((u + row * 11) / 23), row, 81) - 0.5) * 0.26 + (f < 0.42 ? 0.12 : 0);
  };
  // Mast, leaning back, with its yard; ropes behind
  const top = at(80, 3);
  for (const [x, y] of [[44, 40], [142, 44], [120, 44]]) {
    const [rx, ry] = at(x, y);
    pc.line(Math.round(top[0]), Math.round(top[1]) + 4, Math.round(rx), Math.round(ry), c('#8a6a78'));
  }
  const [m0, m1] = [at(94, 58), top];
  tube(pc, [[m0[0], m0[1], 3.4], [m1[0], m1[1], 2.4]], WOOD, { mark: (k) => (Math.floor(k) % 17 < 2 ? -0.3 : 0.08) });
  const SAIL: Skin = { t: five('#fff0dc #ecc8b8 #c090a0 #855c84 #56406c'), line: c('#24163a') };
  form(pc, S([[52, 13], [84, 10], [116, 13], [119, 24], [114, 29], [117, 38], [108, 34], [103, 42], [97, 33], [88, 39], [80, 31], [73, 42], [64, 32], [54, 35], [57, 25]]), SAIL, {
    hard: true,
    round: 7,
    tilt: 0.2,
    mark: (x, y) => {
      const [u, v] = back(x, y);
      // A faded stripe, seams, and two holes
      if (Math.hypot(u - 68, (v - 23) * 1.3) < 4 || Math.hypot(u - 104, (v - 21) * 0.8) < 3) return c('#4a3462');
      return (Math.floor(u / 11) % 2 ? -0.16 : 0.04) + (Math.abs(v - 13 - Math.sin(u / 9)) < 1 ? -0.2 : 0);
    },
  });
  const [y0, y1] = [at(48, 11), at(120, 11)];
  tube(pc, [[y0[0], y0[1], 1.8], [(y0[0] + y1[0]) / 2, (y0[1] + y1[1]) / 2 - 1, 2.4], [y1[0], y1[1], 1.8]], WOOD, { light: 0.1 });
  // Bowsprit, castle and hull
  const [b0, b1] = [at(134, 50), at(160, 40)];
  tube(pc, [[b0[0], b0[1], 2.6], [b1[0], b1[1], 1.6]], WOOD);
  form(pc, S([[38, 34], [66, 38], [66, 56], [40, 56]]), WOOD, { hard: true, round: 3, light: 0.06, mark: planks });
  form(pc, S([[35, 32], [69, 36], [69, 40], [35, 36]]), WOOD, { hard: true, round: 2, light: 0.2 });
  for (const x of [44, 53]) form(pc, S([[x, 42], [x + 6, 43], [x + 6, 50], [x, 49]]), WOOD, { hard: true, mark: () => (x === 44 ? LAMP2 : c('#2a1838')) });
  form(pc, S([[36, 50], [66, 53], [100, 55], [130, 50], [144, 42], [140, 62], [128, 80], [60, 84], [42, 72]]), WOOD, { hard: true, round: 7, mark: planks });
  form(pc, S([[36, 49], [66, 52], [100, 54], [130, 49], [146, 40], [146, 45], [131, 54], [100, 59], [66, 57], [36, 54]]), WOOD, { hard: true, round: 2, light: 0.16 });
  // A hole with the ribs of the ship
  form(pc, S([[96, 62], [104, 60], [111, 64], [120, 60], [123, 68], [116, 78], [100, 78], [92, 70]]), WOOD, { hard: true, bare: true, mark: (x, y, e) => (e < 1.6 ? WOOD.t[0] : Math.floor(back(x, y)[0]) % 9 < 3 ? WOOD.t[3] : c('#160a20')) });
}

/** Body: a big wet back with a shell collar, a fin that goes to the tail and the ship. */
function body(pc: PixelCanvas): void {
  // Tail that goes back into the sea, with its fin
  form(pc, [[74, 62], [62, 44], [57, 60], [44, 58], [40, 76], [26, 78], [27, 96], [12, 104], [18, 118], [4, 134], [14, 142], [8, 160], [30, 150], [80, 110]], WEB, {
    hard: true,
    round: 4,
    tilt: 0.3,
    mark: (x, y) => (Math.floor((Math.atan2(y - 150, x - 110) * 40) / 3) % 2 ? -0.14 : 0.02),
  });
  for (const [x, y, ex, ey] of [[80, 78, 62, 44], [66, 86, 44, 57], [54, 98, 26, 77], [42, 112, 11, 103], [32, 128, 4, 133], [28, 144, 8, 160]]) tube(pc, [[x, y, 3], [(x + ex) / 2, (y + ey) / 2 - 1, 2.2], [ex, ey, 1.2]], CORAL, { bare: true });
  tube(pc, [[92, 118, 44], [60, 122, 30], [38, 140, 19], [28, 164, 11], [34, 186, 6]], DEEP, { light: 0.04, mark: (s) => (Math.floor(s / 9) % 2 ? -0.1 : 0.02) });
  wreck(pc);
  // Weeds and ropes that hang from the belly
  for (let i = 0; i < 9; i++) {
    const x = 74 + i * 13 + hash2(i, 1, 82) * 6;
    const long = 14 + hash2(i, 2, 82) * 16;
    const y = 146 + i * 4.4;
    tube(pc, [[x, y - 10, 2.6], [x - 3, y + long * 0.4, 2.6], [x + 1 - i % 3, y + long, 1.4]], i % 3 === 1 ? CORAL : KELP, { mark: (s) => (Math.floor(s / 3) % 2 ? -0.16 : 0.05) });
  }
  // The trunk: plates of wet skin, one over another as in a lobster, and a pale belly
  form(pc, [[198, 72], [178, 60], [150, 54], [120, 57], [90, 66], [62, 82], [46, 104], [48, 128], [70, 148], [102, 160], [130, 175], [160, 184], [188, 176], [205, 152], [211, 118], [208, 90]], HIDE, {
    round: 34,
    light: 0.02,
    tilt: 0.3,
    mark: (x, y) => {
      const low = y - (138 + (x - 130) * 0.13 - ((x - 130) / 84) ** 2 * 24);
      if (low > 0) {
        const f = ((x + low * (x - 130) * -0.006 + 600) % 17) / 17;
        return low < 1.6 ? HIDE.line : f < 0.09 ? HIDE.t[4] : PALE.t[Math.max(0, Math.min(4, Math.floor(1 + low / 11 + f * 1.3 + (x < 100 ? 1 : 0) + (BAYER[(y & 3) * 4 + (x & 3)] / 16) * 0.5)))];
      }
      const u = (x - ((y - 116) / 60) ** 2 * 26 + 10 + 600) / 29;
      const f = u - Math.floor(u);
      if (f < 0.05) return HIDE.line;
      return (f < 0.17 ? -0.24 : f > 0.9 ? 0.24 : f * 0.16 - 0.1) + (soft(x / 8, y / 6, 83) > 0.76 ? -0.1 : 0);
    },
  });
  // Lights along the side
  for (let i = 0; i < 10; i++) {
    const x = 62 + i * 14;
    const y = Math.round(131 + (x - 130) * 0.13 - ((x - 130) / 84) ** 2 * 24 + (i % 2) * 2);
    ball(pc, x, y, 3.6, 3.6, { t: [LAMP0, LAMP1, LAMP2, LAMP3, LAMP3], line: HIDE.line }, 0.1);
  }
  // Collar of shells behind the head
  for (const [x, y, r, deg] of [[128, 92, 34, -128], [148, 84, 40, -106], [172, 84, 42, -84]]) scallop(pc, x, y, r, deg, 104, 7, SHELL, -0.02);
  for (const [x, y, r] of [[84, 96, 6], [94, 91, 4], [78, 106, 4], [100, 100, 3], [72, 96, 3], [160, 112, 5], [152, 120, 3.4], [168, 122, 3], [110, 118, 4], [118, 124, 3], [62, 118, 4.4], [70, 124, 3]]) barnacle(pc, x, y, r);
  pc.outline(INK);
}

/** A scallop: a fan of `lobes` that opens from its foot (x, y) towards `deg`, with its ribs. */
function scallop(pc: PixelCanvas, x: number, y: number, r: number, deg: number, spread: number, lobes: number, s = SHELL, light = 0, round = 7): void {
  const pts: Pt[] = [];
  const [a0, a1] = [((deg - spread / 2) * Math.PI) / 180, ((deg + spread / 2) * Math.PI) / 180];
  const n = lobes * 4;
  const go = (a: number, q: number): Pt => [x + Math.cos(a) * q, y + Math.sin(a) * q];
  pts.push(go(a0 + Math.PI / 2 + 0.6, r * 0.16), go(a0, r * 0.2));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push(go(a0 + (a1 - a0) * t, r * (0.8 + 0.2 * Math.sin(t * Math.PI) ** 0.6) * (0.93 + 0.09 * Math.abs(Math.sin(t * lobes * Math.PI)))));
  }
  pts.push(go(a1, r * 0.2), go(a1 - Math.PI / 2 - 0.6, r * 0.16));
  const mid = (a0 + a1) / 2;
  form(pc, pts, s, {
    hard: true,
    round,
    light,
    tilt: 0.26,
    mark: (u, v) => {
      let a = Math.atan2(v - y, u - x) - mid;
      a = a > Math.PI ? a - TAU : a < -Math.PI ? a + TAU : a;
      const f = ((a / (a1 - a0) + 0.5) * lobes + 90) % 1;
      const q = Math.hypot(u - x, v - y);
      const thin = Math.min(0.2, 1.1 / Math.max(1, (q * (a1 - a0)) / lobes));
      if (q > r * 0.2 && (f < thin || f > 1 - thin)) return -0.4;
      return (f > 0.3 && f < 0.75 ? 0.08 : -0.03) + (Math.floor((q / r) * 5.5) % 2 ? -0.1 : 0.03);
    },
  });
}

/** Ribs of a shell that open from (ax, ay). */
const ribs = (ax: number, ay: number, wide = 0.2) => (x: number, y: number, e: number): number => {
  const a = Math.atan2(y - ay, x - ax);
  const q = Math.hypot(x - ax, y - ay);
  const rib = Math.abs((((a / wide) % 1) + 1) % 1 - 0.5) * 2;
  return (rib < 0.22 && q > 9 ? -0.34 : 0) + (Math.floor((q + rib * 2) / 9) % 2 ? -0.09 : 0.03) + (e < 3 ? 0.1 : 0);
};

function upper(pc: PixelCanvas): void {
  tube(pc, [[31, 20, 14], [32, 50, 12.5], [31, 82, 12.5]], HIDE, { mark: (s, v) => (Math.floor(s / 6) % 2 ? -0.12 : 0.02) - (v > 0.6 ? 0.1 : 0) });
  fang(pc, [16, 54], [5, 63], 8, 1, CLAW, SHELL.line);
  form(pc, [[14, 46], [32, 42], [49, 48], [49, 64], [32, 74], [15, 62]], CRAB, { round: 6, mark: ribs(32, 16, 0.17) });
  scallop(pc, 31, 5, 48, 90, 98, 7, SHELL, 0, 9);
  for (const [x, y, r] of [[22, 28, 4.6], [28, 22, 3], [17, 36, 2]]) barnacle(pc, x, y, r);
  pc.outline(INK);
}

function fore(pc: PixelCanvas): void {
  for (const [x, y, tx, ty] of [[16, 30, 3, 26], [13, 46, 1, 45], [15, 62, 3, 65]] as number[][]) fang(pc, [x + 2, y], [tx, ty], 9, 1, CLAW, SHELL.line);
  tube(pc, [[31, 16, 13], [31, 34, 17], [31, 58, 17], [31, 78, 12], [31, 91, 11.5]], HIDE, { mark: (s, v) => (s > 58 && Math.floor(s / 5) % 2 ? -0.13 : 0) - (v > 0.6 ? 0.08 : 0) });
  form(pc, [[13, 30], [20, 20], [32, 17], [44, 21], [51, 34], [51, 52], [45, 68], [32, 78], [19, 68], [12, 50]], CRAB, { round: 9, mark: ribs(31, 104, 0.12) });
  // Joint of the elbow
  ball(pc, 31, 16, 11, 11, DEEP, 0.05);
  for (const y of [38, 47, 56]) ball(pc, 45, y, 3, 3, { t: [LAMP0, LAMP1, LAMP2, LAMP3, LAMP3], line: CRAB.line }, 0.1);
  for (const [x, y, r] of [[23, 52, 4.4], [29, 59, 3], [21, 42, 2.8]]) barnacle(pc, x, y, r);
  pc.outline(INK);
}

/**
 * A finger: joints are x, y, radius; the last point is the end of the claw.
 * Each bone has a crab plate on its back, that ends in a spur.
 */
function finger(pc: PixelCanvas, pts: number[][], light = 0): void {
  const n = pts.length;
  const [a, b, z] = [pts[n - 2], pts[n - 1], pts[n - 3]];
  const turn = (a[0] - z[0]) * (b[1] - a[1]) - (a[1] - z[1]) * (b[0] - a[0]) > 0 ? 1 : -1;
  fang(pc, [a[0], a[1]], [b[0], b[1]], a[2] * 2.1, -turn * 2.4, CLAW, SHELL.line);
  for (let i = n - 3; i >= 0; i--) {
    const [p, q] = [pts[i], pts[i + 1]];
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    const [ux, uy] = [(q[0] - p[0]) / len, (q[1] - p[1]) / len];
    const [nx, ny] = [uy * turn, -ux * turn];
    tube(pc, [[p[0], p[1], p[2]], [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, Math.min(p[2], q[2]) * 0.86], [q[0], q[1], q[2]]], HIDE, { light, mark: (k) => (Math.floor(k / 3) % 3 === 2 ? -0.12 : 0) });
    const on = (along: number, out: number, r: number): Pt => [p[0] + ux * along + nx * out * r, p[1] + uy * along + ny * out * r];
    form(pc, [on(-p[2] * 0.6, -0.3, p[2]), on(-p[2] * 0.4, 0.95, p[2]), on(len * 0.5, 1.02, q[2]), on(len + q[2] * 0.9, 1.4, q[2]), on(len + q[2] * 0.45, 0.2, q[2]), on(len * 0.55, -0.5, q[2])], CRAB, { hard: true, round: 5.5, light, tilt: 0.24 });
  }
}

/** Skin between two fingers, as a sail with its folds. `low`: down to this row, for a hand on the ground. */
function web(pc: PixelCanvas, a: number[][], b: number[][], dip = 0.4, light = 0, low = 0): void {
  const n = Math.min(a.length, b.length) - 2;
  const [p, q] = [a[n], b[n]];
  const [rx, ry] = [(a[0][0] + b[0][0]) / 2, (a[0][1] + b[0][1]) / 2];
  // On the ground it reaches almost to the claws
  const [u, v] = [a[a.length - 1], b[b.length - 1]];
  const [ex, ey] = low ? [[p[0] * 0.4 + u[0] * 0.6, low], [q[0] * 0.4 + v[0] * 0.6, low]] : [p, q];
  const mid = (k: number): Pt => {
    const d = dip * Math.sin(k * Math.PI);
    return [(ex[0] + (ey[0] - ex[0]) * k) * (1 - d) + rx * d, (ex[1] + (ey[1] - ex[1]) * k) * (1 - d) + ry * d];
  };
  const poly = [...a.slice(0, n + 1), mid(0), mid(0.25), mid(0.5), mid(0.75), mid(1), ...b.slice(0, n + 1).reverse()].map(([x, y]) => [x, y] as Pt);
  form(pc, poly, WEB, { hard: true, round: 3, light, mark: (x, y, e) => {
    const f = Math.atan2(y - ry, x - rx) / 0.22;
    return (e < 2.6 ? 0.16 : 0) + (Math.abs(f - Math.round(f)) < 0.13 ? -0.26 : 0) - Math.max(0, 0.26 - Math.hypot(x - rx, y - ry) / 100);
  } });
}

/** The wrist: wet skin with a cuff of crab, that has thorns. */
function wrist(pc: PixelCanvas, pts: number[][]): void {
  tube(pc, pts, DEEP, { light: -0.02, mark: (s) => (Math.floor(s / 5) % 2 ? -0.13 : 0) });
}
function cuff(pc: PixelCanvas, x: number, y: number, r: number): void {
  for (const k of [-1, 1]) fang(pc, [x + k * (r - 2), y + 3], [x + k * (r + 9), y - 7], 8, k * 1.4, CLAW, SHELL.line);
  form(pc, [[x - r, y - 3], [x, y + 1], [x + r, y - 3], [x + r + 2, y + 6], [x + r * 0.5, y + 11], [x, y + 13], [x - r * 0.5, y + 11], [x - r - 2, y + 6]], CRAB, { round: 5, light: 0.04, mark: ribs(x, y - 34, 0.13) });
}

/** Hand: 0 open on the ground, 1 fist, 2 claw to the right, 3 out of the ground with the fingers up. */
function hand(pc: PixelCanvas, frame: number): void {
  if (frame === 0) {
    const f1 = [[68, 60, 8.4], [84, 52, 7.2], [96, 67, 5.8], [102, 91, 0]];
    const f2 = [[62, 68, 8.4], [77, 71, 7.4], [87, 92, 0]];
    const f3 = [[44, 72, 8.4], [45, 79, 7.6], [52, 92, 0]];
    const f4 = [[34, 62, 8.4], [21, 56, 7.2], [13, 69, 5.6], [8, 91, 0]];
    web(pc, f1, f2, 0.3, -0.04, 82);
    web(pc, f2, f3, 0.12, 0, 89);
    web(pc, f3, f4, 0.12, -0.08, 88);
    wrist(pc, [[48, 14, 11.5], [49, 32, 12], [51, 50, 17]]);
    finger(pc, f4, -0.05);
    finger(pc, f1);
    form(pc, [[30, 52], [42, 40], [60, 40], [74, 52], [78, 66], [68, 78], [48, 82], [32, 78], [24, 64]], HIDE, { round: 13 });
    finger(pc, f2);
    finger(pc, f3);
    form(pc, [[30, 56], [36, 44], [50, 37], [64, 42], [74, 55], [66, 66], [51, 71], [36, 67]], CRAB, { round: 8, mark: ribs(50, 22, 0.17) });
    cuff(pc, 49, 28, 13);
    barnacle(pc, 45, 54, 4.6);
    barnacle(pc, 53, 60, 3);
  } else if (frame === 1) {
    wrist(pc, [[48, 14, 11.5], [50, 30, 13], [52, 44, 20]]);
    for (const x of [30, 50, 70]) fang(pc, [x, 42], [x - 2 + (x - 50) * 0.35, 24], 10, x < 50 ? -1.5 : 1.5, CLAW, SHELL.line);
    form(pc, [[22, 46], [38, 34], [66, 34], [82, 46], [87, 64], [80, 80], [26, 80], [17, 62]], HIDE, { round: 12, light: -0.12 });
    // Four fingers closed: each one with a plate that strikes the ground
    [[74, 9.6], [26, 9.6], [58, 10.4], [42, 10.4]].forEach(([x, r], i) => {
      const low = i < 2 ? 89 : 91;
      tube(pc, [[x + (52 - x) * 0.2, 56, r * 0.9], [x, 70, r], [x, low - r - 1, r]], HIDE, { mark: (s) => (Math.floor(s / 4) % 3 === 2 ? -0.1 : 0) });
      form(pc, [[x - r * 0.8, 68], [x, 64], [x + r * 0.8, 68], [x + r, 79], [x + r * 0.62, low - 4], [x, low + 1], [x - r * 0.62, low - 4], [x - r, 79]], CRAB, { hard: true, round: 8, light: 0, tilt: 0.34, mark: (u, v) => (Math.abs(u - x) < 0.8 && v > 70 ? 0.16 : 0) });
    });
    form(pc, [[24, 48], [38, 37], [54, 35], [70, 37], [83, 50], [78, 62], [54, 66], [28, 62]], CRAB, { round: 8, mark: ribs(53, 4, 0.13) });
    finger(pc, [[86, 56, 8], [95, 68, 6.8], [84, 79, 5.6], [64, 79, 0]]);
    cuff(pc, 49, 22, 13);
    barnacle(pc, 42, 50, 4.8);
    barnacle(pc, 50, 56, 3);
  } else if (frame === 2) {
    const f1 = [[58, 34, 8], [78, 19, 6.8], [96, 29, 5.4], [103, 53, 0]];
    const f2 = [[66, 44, 8], [86, 39, 6.8], [98, 53, 5.4], [97, 75, 0]];
    const f3 = [[60, 56, 8], [79, 58, 6.8], [88, 72, 5.4], [80, 91, 0]];
    const th = [[40, 58, 8.4], [36, 76, 7], [47, 87, 5.6], [68, 86, 0]];
    web(pc, f3, th, 0.3, -0.12);
    web(pc, f1, f2, 0.24);
    web(pc, f2, f3, 0.24, -0.04);
    finger(pc, th, -0.05);
    wrist(pc, [[48, 14, 11.5], [46, 28, 12.5], [50, 44, 16]]);
    finger(pc, f1);
    form(pc, [[30, 44], [42, 30], [60, 27], [73, 38], [74, 54], [62, 67], [44, 70], [30, 60]], HIDE, { round: 12 });
    finger(pc, f3);
    finger(pc, f2);
    form(pc, [[31, 46], [40, 31], [55, 26], [68, 35], [66, 50], [52, 62], [36, 60]], CRAB, { round: 8, mark: ribs(30, 20, 0.19) });
    cuff(pc, 47, 18, 13);
    barnacle(pc, 45, 45, 4.6);
    barnacle(pc, 53, 50, 3);
  } else {
    const f1 = [[36, 52, 8], [23, 37, 6.8], [19, 22, 5.2], [26, 6, 0]];
    const f2 = [[47, 46, 8], [43, 26, 6.8], [44, 16, 5.4], [52, 4, 0]];
    const f3 = [[60, 46, 8], [68, 27, 6.8], [73, 17, 5.4], [68, 4, 0]];
    const f4 = [[70, 54, 8], [87, 42, 6.8], [95, 30, 5.2], [90, 13, 0]];
    const th = [[32, 68, 8], [18, 66, 6.6], [12, 55, 5], [14, 39, 0]];
    web(pc, th, f1, 0.26, -0.06);
    web(pc, f1, f2, 0.2);
    web(pc, f2, f3, 0.2);
    web(pc, f3, f4, 0.22, 0.04);
    wrist(pc, [[50, 60, 17], [50, 76, 13], [49, 93, 12]]);
    for (const f of [th, f1, f4, f2, f3]) finger(pc, f);
    // The palm, pale, with its pads, its lines and a pad for each finger
    form(pc, [[32, 54], [38, 44], [49, 40], [62, 41], [73, 48], [75, 61], [66, 76], [52, 81], [38, 78], [30, 67]], PALE, {
      round: 14,
      light: -0.08,
      tilt: 0.3,
      mark: (x, y) => (Math.abs(y - 57 - ((x - 58) / 9) ** 2 * 0.8) < 0.9 || Math.abs(x - 48 + ((y - 72) / 8) ** 2) < 0.9 ? -0.32 : 0),
    });
    form(pc, [[31, 60], [40, 61], [45, 69], [42, 78], [34, 77], [28, 68]], PALE, { round: 7, light: -0.02 });
    for (const [x, y, k] of [[37, 49, 4], [49, 45, 4.4], [61, 45, 4.4], [71, 52, 4]]) {
      ball(pc, x, y, k, k * 0.9, FLESH, 0.06);
    }
    // Foam that it brings up
    foam(pc, 27, 72, 91, 7, 90);
    for (const [x, y] of [[20, 80], [82, 78], [88, 86], [14, 88]]) pc.rect(x, y, 2, 3, c('#c8f4f4'));
  }
  pc.outline(INK);
}

/** Skin to climb: big scales, one row over another. It repeats after 96 pixels in both directions. */
function hide(pc: PixelCanvas): void {
  const [W, H] = [32, 24];
  for (let y = 0; y < 96; y++) {
    for (let x = 0; x < 96; x++) {
      let row = Math.floor(y / H);
      let shift = row % 2 ? 0 : W / 2;
      // The scale of the row above hangs over this one
      let u = ((x + shift + W / 2) % W) - W / 2 + 0.5;
      let end = row * H + 11 * Math.sqrt(1 - Math.min(1, (u / (W / 2)) ** 2));
      const over = y < end;
      if (over) row = (row + 3) % 4;
      else {
        shift = shift ? 0 : W / 2;
        u = ((x + shift + W / 2) % W) - W / 2 + 0.5;
        end = (Math.floor(y / H) + 1) * H + 11 * Math.sqrt(1 - Math.min(1, (u / (W / 2)) ** 2));
      }
      const deep = end - y; // To its lower edge
      const col = Math.floor(((x + shift + W / 2) % 96) / W);
      const r = hash2(col, row, 61);
      let l = 0.36 + (u / W) * 0.34 - deep * 0.004 + (r - 0.5) * 0.12;
      if (deep < 1.2) l = 0;
      else if (deep < 3) l = u > -4 ? 0.74 : 0.5;
      else if (deep > 22) l -= 0.2;
      else if (Math.abs(u) < 0.8 && deep > 6) l -= 0.14;
      if (deep >= 3 && noise2(x / 6, y / 6, 62, 16, 16) > 0.74) l -= 0.1;
      const v = (1 - Math.max(0, Math.min(0.99, l))) * 5 - 0.5 + 0.3 + (BAYER[(y & 3) * 4 + (x & 3)] / 16) * 0.4;
      pc.set(x, y, deep < 1.2 ? HIDE.line : DEEP.t[Math.max(0, Math.min(4, Math.floor(v)))]);
    }
  }
  // Barnacles and lights, away from the edges
  for (const [x, y, k] of [[22, 20, 5], [30, 25, 3], [16, 27, 2.6], [74, 66, 4.6], [66, 71, 3], [80, 74, 2.6]]) barnacle(pc, x, y, k);
  for (const [x, y] of [[62, 14], [68, 17], [74, 18], [80, 17], [14, 62], [20, 65], [26, 66], [32, 65]]) {
    pc.disc(x, y, 1.6, HIDE.line);
    pc.rect(x - 1, y, 3, 1, LAMP3);
    pc.rect(x, y - 1, 1, 3, LAMP3);
    pc.set(x, y, LAMP1);
  }
}

/** Ledge: the lip of a shell that grew on the skin. Flat on row 4. */
function ledge(pc: PixelCanvas): void {
  for (let x = 0; x < 48; x++) {
    const f = ((x % 16) + 0.5) / 16;
    const drop = Math.round(9 + 7 * Math.sin(f * Math.PI) ** 0.7);
    for (let y = 3; y <= 4 + drop; y++) {
      const v = (y - 4) / drop;
      const rib = Math.abs(((f * 4) % 1) - 0.5) > 0.36;
      const l = v < 0.3 ? 1 : v < 0.55 ? 2 : v < 0.85 ? 3 : 4;
      pc.set(x, y, y === 3 || y === 4 + drop || (f < 0.06 && y > 8) ? SHELL.line : y < 6 ? SHELL.t[0] : y < 8 ? SHELL.t[1] : y === 8 ? SHELL.t[3] : SHELL.t[Math.min(4, l + (rib ? 1 : 0) + (f < 0.3 ? 1 : 0) - (f > 0.66 && v < 0.8 ? 1 : 0))]);
    }
  }
  // Weeds that hang, and small coral that stands
  for (const [x, long] of [[5, 5], [16, 9], [31, 7], [33, 10], [46, 6]]) {
    const y0 = 5 + Math.round(9 + 7 * Math.sin((((x % 16) + 0.5) / 16) * Math.PI) ** 0.7) - 3;
    for (let k = 0; k < long && y0 + k < 22; k++) {
      pc.set(x + (k % 4 > 1 ? 1 : 0), y0 + k, KELP.t[k < 3 ? 1 : 2]);
      pc.set(x + 1 + (k % 4 > 1 ? 1 : 0), y0 + k, KELP.t[3]);
    }
  }
  for (const [x, h] of [[9, 3], [11, 2], [37, 3], [40, 2]]) {
    pc.rect(x, 4 - h, 2, h, CORAL.t[1]);
    pc.rect(x, 4 - h, 1, h, CORAL.t[3]);
  }
}

/** Weak point: a pearl of light in an open shell. 0 dark, 1 bright, 2 cracked, 3 broken. */
function core(pc: PixelCanvas, frame: number): void {
  const dead = frame === 3;
  if (!dead) scallop(pc, 22, 39, 34, -90, 100, 7, SHELL, frame === 1 ? 0.06 : -0.06, 6);
  else {
    // What is left of the shell: three pieces like teeth
    form(pc, [[4, 38], [3, 22], [8, 17], [12, 24], [15, 38]], SHELL, { hard: true, round: 4, light: -0.12, mark: ribs(20, 46, 0.24) });
    form(pc, [[29, 38], [30, 20], [35, 12], [37, 19], [41, 22], [40, 38]], SHELL, { hard: true, round: 4, light: -0.12, mark: ribs(24, 46, 0.24) });
    form(pc, [[14, 38], [16, 27], [21, 31], [25, 24], [30, 38]], SHELL, { hard: true, round: 4, light: -0.2 });
  }
  if (!dead) {
    ball(pc, 22, 27, 12.4, 12.4, FLESH, -0.06);
    const G: Skin = {
      t: frame === 0 ? [LAMP1, LAMP2, LAMP3, c('#1c8aa8'), c('#17608c')] : [LAMP0, LAMP0, LAMP1, LAMP2, LAMP3],
      line: c('#0c3a5c'),
      wet: LAMP0,
    };
    ball(pc, 22, 26, 10.4, 10.4, G, 0.06);
    if (frame === 2) {
      for (const [k, col] of [[1, c('#0c3a5c')], [0, LAMP0]] as Array<[number, RGBA]>) {
        for (const [ax, ay, bx, by] of [[14, 20, 20, 25], [20, 25, 18, 31], [20, 25, 27, 24], [27, 24, 31, 29], [27, 24, 27, 17], [18, 31, 22, 35]]) {
          if (k) for (const o of [-1, 1]) pc.line(ax + o, ay, bx + o, by, col);
          else pc.line(ax, ay, bx, by, c('#0f2f50'));
        }
      }
      // A bite out of the shell
      for (const [x, y, k] of [[8, 12, 7.4], [36, 11, 4]]) for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) if (Math.abs(i) + Math.abs(j) * 0.8 < k) pc.clear(x + i, y + j);
    }
  } else {
    for (const [x, y, k] of [[17, 33, 4.6], [27, 34, 3.6]]) ball(pc, x, y, k, k, { t: five('#9cc4cc #5c8ca4 #3c6488 #2a4870 #1c3054'), line: c('#0c1a34') }, 0);
  }
  // The other half, below
  form(pc, [[4, 32], [11, 35], [22, 37], [33, 35], [40, 32], [38, 37], [30, 41], [22, 42.4], [14, 41], [6, 37]], CRAB, { round: 4, light: dead ? -0.16 : 0.02, mark: ribs(22, 14, 0.2) });
  pc.outline(INK);
  if (frame === 1) halo(pc, 22, 25, 18, LAMP1, 0.7);
  if (frame === 2) halo(pc, 22, 26, 17, LAMP2, 0.5);
}

const URCHIN: Skin = { t: five('#ffc4f4 #e070dc #9440b8 #562488 #2c1450'), line: c('#160830'), wet: c('#ffffff') };

/** A sea urchin as big as a cart. */
function shot(pc: PixelCanvas, frame: number): void {
  const turn = frame * 0.2;
  for (const back of [1, 0]) {
    for (let i = 0; i < 9; i++) {
      const a = ((i + back * 0.5) / 9) * TAU + turn;
      const r = back ? 11.4 : 13.6;
      fang(pc, [15 + Math.cos(a) * 5, 15 + Math.sin(a) * 5], [15 + Math.cos(a) * r, 15 + Math.sin(a) * r], back ? 2.4 : 3.8, 0, back ? [URCHIN.t[2], URCHIN.t[3], URCHIN.t[4]] : [c('#fff0ff'), URCHIN.t[1], URCHIN.t[3]], URCHIN.line);
    }
  }
  ball(pc, 15, 15, 6.8, 6.8, URCHIN, -0.02);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU + turn * 2;
    pc.rect(15 + Math.cos(a) * 3.6 - 0.5, 15 + Math.sin(a) * 3.6 - 0.5, 2, 2, i % 2 ? LAMP2 : LAMP1);
  }
  pc.outline(INK);
}

const titan: TitanArt = {
  head: { w: 138, h: 126, frames: 3, pivot: [24, 84], tip: [100, 80], paint: head },
  body: { w: 216, h: 206, frames: 1, pivot: [134, 102], tip: [172, 94], paint: body },
  upper: { w: 62, h: 98, frames: 1, pivot: [31, 17], tip: [31, 82], paint: upper },
  fore: { w: 58, h: 106, frames: 1, pivot: [31, 16], tip: [31, 90], paint: fore },
  hand: { w: 110, h: 94, frames: 4, pivot: [48, 14], tip: [48, 80], paint: hand },
  hide: { w: 96, h: 96, frames: 1, paint: hide },
  ledge: { w: 48, h: 22, frames: 1, paint: ledge },
  core: { w: 44, h: 44, frames: 4, paint: core },
  shot: { w: 30, h: 30, frames: 2, paint: shot },
};

// ------------------------------------------------------------------ the land

/** The same material seen through the air: closer to the color of the sky. */
const haze = (s: Skin, col: RGBA, k: number): Skin => ({ t: s.t.map((t) => mix(t, col, k)) as Clay, line: mix(s.line, col, k) });

const HORIZON = 112;

function paintSky(pc: PixelCanvas): void {
  const cols = five('#150f2e #1f1a48 #2b3062 #35507a #5a5688');
  cols.push(...five('#95587e #d06a62 #f59a55 #ffc46e #ffe09a'));
  for (let y = 0; y < pc.h; y++) {
    // Slow at the top, and fast near the line of light
    const t = Math.min(1, y / 172) ** 1.25 * (cols.length - 1);
    for (let x = 0; x < pc.w; x++) {
      const d = (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
      pc.set(x, y, cols[Math.min(cols.length - 1, Math.floor(t + d))]);
    }
  }
  // Shelves of storm: dark above, lit from below by the sun that leaves
  for (const [y0, tall, seed, a, b, edge] of [[26, 26, 101, '#1b1238', '#251a4a', '#3a3a70'], [70, 22, 102, '#241a48', '#33285e', '#6a5490'], [112, 15, 103, '#3a2a60', '#5a3a72', '#c0688a'], [142, 9, 104, '#6a3c70', '#8e4a72', '#ffa66a']] as Array<[number, number, number, string, string, string]>) {
    const [ca, cb, ce] = [c(a), c(b), c(edge)];
    for (let x = 0; x < pc.w; x++) {
      const n = soft(x / 32, 0, seed, 4) * 0.6 + soft(x / 8, 0, seed + 9, 16) * 0.4;
      const m = soft(x / 16, 3, seed, 8) * 0.7 + soft(x / 4, 3, seed + 9, 32) * 0.3;
      const from = Math.round(y0 + n * tall * 0.9);
      const to = Math.round(y0 + tall * 0.75 + m * tall * 0.8);
      for (let y = from; y < to; y++) {
        const v = (y - from) / Math.max(1, to - from);
        const tuft = soft(x / 8 + 0.5, y / 4, seed + 3, 16);
        pc.set(x, y, to - y <= 1 + (tuft > 0.6 ? 1 : 0) ? ce : v + tuft * 0.6 > 0.8 ? cb : ca);
      }
    }
  }
}

/** A tower that the sea took, of the color of the air. `lean` in pixels at the top. */
function drowned(pc: PixelCanvas, x: number, w: number, h: number, lean: number, top: 'dome' | 'broken' | 'spire', s: Skin, seed: number): void {
  const base = HORIZON + 5;
  const at = (y: number) => x + (lean * y) / h;
  for (let y = 0; y < h; y++) {
    const cx = at(y);
    const band = y % 19 < 2;
    const r = w / 2 + (band ? 1 : 0);
    const cut = top === 'broken' ? h - noise1(y / 2, seed) * 3 : h;
    for (let i = Math.round(-r); i < r; i++) {
      if (top === 'broken' && y > cut - (noise1((i + 40) / 3, seed) * 14 + (i + r) * 0.4)) continue;
      const u = (i + r) / (2 * r);
      pc.set(Math.round(cx + i), base - y, band ? s.t[u > 0.6 ? 0 : 1] : u > 0.82 ? s.t[0] : u > 0.55 ? s.t[1] : u > 0.25 ? s.t[2] : s.t[3]);
    }
    // Windows with their arch
    if (y % 19 === 9 && y < h - 12) {
      for (const k of w > 16 ? [-0.22, 0.2] : [0]) {
        const wx = Math.round(cx + k * w);
        pc.rect(wx - 1, base - y - 4, 3, 7, s.line);
        pc.rect(wx, base - y - 5, 1, 1, s.line);
      }
    }
  }
  const cx = at(h);
  if (top === 'dome') {
    for (let y = 0; y < w * 0.62; y++) {
      const r = (w / 2 + 1) * Math.sqrt(1 - (y / (w * 0.62)) ** 2);
      for (let i = -r; i < r; i++) pc.set(Math.round(cx + i), base - h - y, i > r * 0.45 ? s.t[0] : i > -r * 0.2 ? s.t[1] : s.t[3]);
    }
    pc.rect(cx - 0.5, base - h - w * 0.62 - 6, 1, 7, s.t[1]);
  } else if (top === 'spire') {
    for (let y = 0; y < w * 1.7; y++) {
      const r = (w / 2 + 2) * (1 - y / (w * 1.7));
      for (let i = -r; i < r; i++) pc.set(Math.round(cx + i + (lean * y) / h), base - h - y, i > r * 0.3 ? s.t[0] : i > -r * 0.4 ? s.t[2] : s.t[3]);
    }
  }
}

function far(pc: PixelCanvas): void {
  const w = pc.w;
  // The sun, already in the water
  disc(pc, 262, HORIZON, 23, c('#ffd884'), (dx, dy, d) => (dy > 0 || (dy > -13 && (dy + 14) % 4 === 0 && Math.abs(dx) > 6) ? null : d > 21.6 ? c('#ffb066') : dy < -14 ? c('#fff0b8') : c('#ffd884')));
  const A = haze({ t: five('#f0a088 #a8688e #6c4c86 #4c3a74 #3a2e64'), line: c('#2c2456') }, c('#7a5688'), 0.34);
  const B: Skin = { t: five('#f0987c #94567e #55407a #3c3068 #2c2456'), line: c('#1e1a44') };
  // A bridge that goes nowhere, far away
  for (let x = 20; x < 200; x++) {
    const f = ((x + 4) % 26) / 26;
    const arch = HORIZON + 4 - Math.sin(Math.min(1, Math.max(0, (f - 0.14) / 0.72)) * Math.PI) ** 0.6 * 16;
    const roof = HORIZON - 19 - (x % 13 < 7 ? 2 : 0);
    if (x > 116 && x < 142) continue;
    const bite = x > 104 && x < 154 ? noise1(x / 4, 111) * 12 : 0;
    for (let y = roof + bite; y < (f > 0.14 && f < 0.86 ? arch : HORIZON + 4); y++) pc.set(x, Math.round(y), y < roof + bite + 1 ? A.t[0] : f > 0.86 ? A.t[1] : A.t[2]);
  }
  drowned(pc, 74, 13, 50, 4, 'spire', A, 3);
  drowned(pc, 180, 17, 62, -5, 'broken', A, 4);
  drowned(pc, 214, 11, 34, 2, 'dome', A, 5);
  drowned(pc, 320, 15, 44, 5, 'broken', A, 6);
  drowned(pc, 112, 24, 62, -7, 'dome', B, 7);
  drowned(pc, 146, 15, 36, 6, 'broken', B, 8);
  drowned(pc, 398, 20, 46, 6, 'broken', B, 9);
  drowned(pc, 24, 18, 40, -3, 'dome', B, 10);
  // The lighthouse, that nobody told to stop
  const LX = 352;
  const LY = HORIZON - 72;
  for (let y = LY - 26; y < LY + 40; y++) {
    for (let x = LX - 88; x < LX + 60; x++) {
      const [dx, dy] = [x - LX, y - LY];
      const k = dx < 0 ? Math.abs(dy - dx * 0.05) < 2 - dx * 0.07 : Math.abs(dy + dx * 0.05) < 2 + dx * 0.07;
      const fade = 1 - Math.abs(dx) / (dx < 0 ? 88 : 60);
      if (k) around(pc, x, y, [255, 226, 150, [0, 22, 44, 66, 88][Math.min(4, Math.floor(fade * 4 + (BAYER[(y & 3) * 4 + (x & 3)] / 16) * 0.9))]]);
    }
  }
  for (let y = LY + 6; y < HORIZON + 5; y++) {
    const r = 5 + ((y - LY) / 78) * 4.6;
    const band = Math.floor((y - LY) / 13) % 2;
    for (let i = Math.round(-r); i < r; i++) pc.set(LX + i, y, i > r * 0.5 ? (band ? c('#ffc0a0') : c('#e07a78')) : i > -r * 0.3 ? (band ? c('#b88a9c') : c('#8c4470')) : band ? c('#7a6490') : c('#542f62'));
  }
  pc.rect(LX - 8, LY + 5, 16, 2, B.t[0]);
  pc.rect(LX - 7, LY + 7, 14, 1, B.line);
  pc.rect(LX - 4, LY - 5, 8, 10, c('#ffe9a8'));
  pc.rect(LX - 2, LY - 4, 4, 8, c('#ffffff'));
  for (const k of [-5, 4]) pc.rect(LX + k, LY - 5, 1, 10, B.line);
  for (let k = 0; k < 6; k++) pc.rect(LX - 6 + k, LY - 6 - k, 12 - k * 2, 1, k < 1 ? B.t[0] : B.t[2]);
  // Rock under it
  for (let i = -20; i <= 20; i++) {
    const h = Math.round((1 - Math.abs(i) / 21) * 9 + noise1((i + 30) / 4, 112) * 4);
    pc.rect(LX + i, HORIZON + 5 - h, 1, h, i > 4 ? B.t[1] : B.t[3]);
    pc.rect(LX + i, HORIZON + 5 - h, 1, 1, B.t[i > -4 ? 0 : 2]);
  }
  // The sea: bars of light, longer as they come closer
  const sea = five('#ffbe78 #c06a78 #5a4c84 #3c4478 #2c3868');
  for (let y = HORIZON; y < pc.h; y++) {
    const v = (y - HORIZON) / (pc.h - HORIZON);
    for (let x = 0; x < w; x++) {
      if (y < HORIZON + 6 && pc.alpha(x, y) > 0 && y < HORIZON + 5 - soft(x / 6, 0, 113, 70) * 3) continue;
      const n = soft(x / 14, y / 1.6, 114, 30) * 0.6 + soft(x / 5, y / 1.2, 115, 84) * 0.4;
      const sun = Math.max(0, 1 - Math.abs(x - 262) / (16 + v * 50));
      pc.set(x, y, y === HORIZON ? sea[sun > 0 ? 0 : 1] : n + sun * 0.42 > 0.86 ? sea[0] : n + sun * 0.5 > 0.7 ? sea[1] : n > 0.5 ? sea[2] : n > 0.32 ? sea[3] : sea[4]);
    }
  }
}

/** A row of waves with a crest that breaks: it repeats every `pc.w` pixels. */
function waves(pc: PixelCanvas, y0: number, amp: number, n: number, phase: number, tones: Clay, seed: number): void {
  for (let x = 0; x < pc.w; x++) {
    const t = (((x / pc.w) * n + phase) % 1 + 1) % 1;
    const k = Math.floor((x / pc.w) * n + phase) % n;
    // Rises slowly, falls at once
    const tall = amp * (0.6 + 0.4 * hash2((k + n) % n, 1, seed));
    const h = tall * (t < 0.72 ? (t / 0.72) ** 1.7 : ((1 - t) / 0.28) ** 1.4);
    const top = Math.round(y0 - h);
    // The next row covers the rest
    for (let y = top; y < Math.min(pc.h, y0 + 16); y++) {
      const d = y - top;
      const froth = soft(x / 5, y / 2, seed + 1, pc.w / 5);
      const col = d < 1 ? 0 : t > 0.58 && t < 0.86 && d < 5 && froth > 0.36 ? 0 : d < 3 && t > 0.3 ? 1 : froth > 0.72 && d < 24 ? 1 : t > 0.6 ? 3 : d < 12 ? 2 : 3;
      pc.set(x, y, tones[col]);
    }
  }
}

function mid(pc: PixelCanvas): void {
  const air = c('#4a4a80');
  const wood = haze(WOOD, air, 0.42);
  const stone = haze(STONE, c('#584a80'), 0.62);
  const kelp = haze(KELP, air, 0.4);
  const cloth = haze({ t: five('#ffe8d0 #e0b0a8 #a87890 #705078 #483864'), line: c('#241a40') }, air, 0.36);
  waves(pc, 137, 9, 8, 0.2, five('#a8c4cc #5c8aa6 #3a5c8c #2f4a7c #283e6c'), 121);
  // Ships that went down with their masts out of the water
  const ship = (x: number, lean: number, tall: number, seed: number) => {
    const top: Pt = [x + lean, 150 - tall];
    const on = (k: number): Pt => [x + lean * k, 150 - tall * k];
    for (const far0 of [-34, 38]) pc.line(Math.round(top[0]), Math.round(top[1]) + 6, x + far0, 142, wood.t[3]);
    tube(pc, [[x, 152, 3.6], [top[0], top[1], 2]], wood, { mark: (k) => (Math.floor(k) % 21 < 2 ? -0.3 : 0) });
    for (const [k, half] of [[0.82, 20], [0.5, 27]]) {
      const [cx, cy] = on(k);
      const drop = half * 1.05;
      const tilt = lean * 0.08;
      const rag: Pt[] = [[cx - half, cy + tilt], [cx + half * 0.7, cy - tilt], [cx + half * 0.74, cy + drop * 0.5]];
      for (let i = 0; i < 5; i++) rag.push([cx + half * (0.6 - i * 0.36), cy + drop * (i % 2 ? 0.5 : 0.7 + hash2(i, 2, seed) * 0.3)]);
      form(pc, rag, cloth, { hard: true, round: 5, tilt: 0.3, mark: (u) => (Math.floor((u - cx + 200) / 9) % 2 ? -0.12 : 0.04) });
      tube(pc, [[cx - half - 4, cy + tilt * 1.2, 1.5], [cx + half + 4, cy - tilt * 1.2, 1.5]], wood, { light: 0.1 });
    }
    disc(pc, on(0.93)[0], on(0.93)[1], 4, wood.t[2]);
  };
  ship(84, 16, 122, 1);
  ship(446, -20, 104, 2);
  // Columns of the old road, broken, with weeds
  const column = (x: number, h: number, w: number, seed: number, cap: boolean) => {
    for (let i = 0; i < w; i++) {
      const top = 152 - h + (cap ? 0 : Math.round(noise1(i / 3, seed) * 9 + (i / w) * 5));
      for (let y = top; y < 160; y++) {
        const u = i / w;
        const flute = i % 5 === 0;
        const drum = (y + seed * 5) % 22 === 0;
        pc.set(x + i, y, drum ? stone.line : y === top ? stone.t[0] : stone.t[Math.min(4, (u > 0.78 ? 0 : u > 0.5 ? 1 : u > 0.24 ? 2 : 3) + (flute ? 1 : 0))]);
      }
    }
    if (cap) {
      for (const [o, y, t] of [[2, 0, 3], [4, -3, 3], [6, -6, 4]]) {
        pc.rect(x - o, 152 - h + y - 3, w + o * 2, t, stone.t[1]);
        pc.rect(x - o, 152 - h + y - 3, w + o * 2, 1, stone.t[0]);
        pc.rect(x - o, 152 - h + y - 3, (w + o * 2) * 0.35, t, stone.t[3]);
      }
    }
    for (let k = 0; k < 5; k++) {
      const wx = x + 1 + k * (w / 5);
      const long = 10 + hash2(k, 3, seed) * 26;
      for (let y = 0; y < long; y++) pc.rect(wx + Math.sin(y / 4 + k) * 1.4, 156 - h + 8 + y, 2, 1, kelp.t[y > long - 4 ? 1 : y % 5 === 0 ? 1 : 2]);
    }
  };
  column(168, 66, 17, 3, true);
  column(206, 34, 17, 4, false);
  column(244, 78, 17, 5, true);
  // What is left of the arch that joined them
  form(pc, [[238, 64], [252, 60], [268, 62], [266, 71], [246, 71], [232, 76], [222, 84], [216, 82], [224, 71]], stone, { hard: true, round: 4, mark: (x) => (x % 13 === 0 ? -0.5 : 0) });
  column(352, 52, 15, 6, false);
  column(384, 26, 15, 7, false);
  column(520, 60, 17, 8, true);
  waves(pc, 150, 9, 11, 0.55, five('#c4e0e0 #6ca4b8 #37688e #2b5080 #22406e'), 122);
  // Buoys that go up and down
  for (const [x, y] of [[300, 141], [24, 143]]) {
    tube(pc, [[x, y + 6, 6], [x, y, 6], [x + 1, y - 9, 2.4]], haze(CORAL, air, 0.3), { mark: (k) => (k > 4 && k < 9 ? cloth.t[0] : 0) });
    pc.rect(x, y - 16, 2, 6, wood.t[2]);
    pc.rect(x - 1, y - 18, 4, 3, c('#ffd890'));
  }
  waves(pc, 163, 8, 14, 0.1, five('#b8dcdc #69a8b8 #33708f #26547e #1e406c'), 123);
}

const SLAB: Skin = { t: five('#d8f2f6 #8fc2d6 #5a8cb0 #3e6690 #2a4872'), line: c('#101838') };
const DEEPEST = '#0c1230';

function ground(pc: PixelCanvas): void {
  const w = pc.w;
  const cuts = [0, 41, 78, 124, 160, 192];
  // The sea wall: courses of big stones, darker as they go down
  for (let y = 12; y < pc.h; y++) {
    const row = Math.floor((y - 12) / 17);
    const v = (y - 12) / (pc.h - 12);
    for (let x = 0; x < w; x++) {
      const u = (x + (row % 2) * 16) % w;
      const i = Math.floor(u / 32);
      const [fx, fy] = [u - i * 32, (y - 12) % 17];
      const r = hash2(i, row, 131);
      const n = soft(x / 6, y / 4, 132, 32);
      let k = fx < 1 || fy < 1 ? 4 : fy < 3 || fx > 29 ? 1 : fx < 3 || fy > 14 ? 3 : n > 0.7 ? 3 : r > 0.6 ? 2 : 2.4;
      k = Math.min(4, k + (n > 0.62 ? 0.4 : 0) + (BAYER[(y & 3) * 4 + (x & 3)] / 16) * 0.6);
      const col = fx < 1 || fy < 1 ? SLAB.line : mix(SLAB.t[Math.floor(k)], c('#1a2858'), 0.4);
      pc.set(x, y, mix(col, c(DEEPEST), Math.min(1, Math.floor(v * 7) / 6)));
    }
  }
  // A drain that never stops: its water falls into the dark
  for (let y = -11; y <= 11; y++) for (let x = -10; x <= 10; x++) {
    const q = y < 0 ? Math.hypot(x, y) : Math.abs(x);
    if (q > 10 || y > 9) continue;
    pc.set(102 + x, 38 + y, q > 7.6 ? (x > 0 || y < -5 ? SLAB.t[2] : SLAB.t[4]) : x % 4 === 0 ? c('#24345c') : c('#080c22'));
  }
  for (let y = 44; y < 84; y++) for (let x = -5; x <= 5; x++) if (hash2(x + 9, (y + x * 3) >> 2, 133) > 0.3 && Math.abs(x) < 5.5 - (y > 76 ? (y - 76) * 0.6 : 0)) pc.set(102 + x, y, mix(hash2(x + 9, 1, 134) > 0.5 ? c('#7fd4dc') : c('#3c8cb0'), c(DEEPEST), Math.floor(((y - 44) / 40) * 6) / 6.5));
  // The slabs of the road, wet
  for (let i = 0; i + 1 < cuts.length; i++) {
    const [a, b] = [cuts[i], cuts[i + 1]];
    const r = hash2(i, 1, 135);
    for (let x = a; x < b; x++) {
      const e = Math.min(x - a, b - 1 - x);
      for (let y = 0; y < 13; y++) {
        const edge = x === a || y === 12 || (y === 11 && e < 2);
        const n = soft(x / 5, y / 2.5, 136, w / 5 - 0.4);
        const chip = y < 2 && e < 2;
        pc.set(x, y, edge ? SLAB.line : y === 0 ? c('#f2ffff') : chip ? SLAB.t[2] : y < 3 ? SLAB.t[y === 1 ? 0 : 1] : y > 9 ? SLAB.t[4] : b - x < 4 ? SLAB.t[1] : n > 0.72 ? SLAB.t[3] : r > 0.5 && n < 0.3 ? SLAB.t[1] : y > 7 ? SLAB.t[3] : SLAB.t[2]);
      }
    }
    // A puddle that keeps the light of the sunset
    if (i % 2 === 0) {
      pc.rect(a + 9, 1, 15 + r * 6, 1, c('#ffb676'));
      pc.rect(a + 12, 2, 9 + r * 4, 1, c('#d0707c'));
    }
  }
  // Weeds and barnacles under the edge
  for (let i = 0; i < 26; i++) {
    const x = Math.round(hash2(i, 1, 137) * w);
    const long = 4 + hash2(i, 2, 137) * 17;
    for (let y = 0; y < long; y++) {
      const wx = x + Math.round(Math.sin(y / 3 + i) * 1.2);
      around(pc, wx, 11 + y, y === 0 ? KELP.t[3] : KELP.t[y > long - 3 ? 1 : 2]);
      around(pc, wx + 1, 11 + y, KELP.t[y > long - 3 ? 2 : 3]);
    }
  }
  for (const [x, y, k] of [[20, 24, 4.4], [28, 27, 3], [14, 29, 2.6], [146, 34, 4.2], [153, 31, 2.8], [140, 40, 2.6], [70, 46, 3], [180, 22, 3]]) barnacle(pc, x, y, k);
}

function rock(pc: PixelCanvas, frame: number): void {
  form(pc, [[3, 22], [3, 14], [6, 7], [12, 3], [18, 4], [22, 10], [23, 21], [13, 23]], STONE, { round: 8, tilt: 0.24, mark: (x, y) => (soft(x / 4, y / 3, 141) > 0.7 ? -0.16 : 0) });
  for (const [x, y, k] of [[8, 12, 4], [14, 9, 2.6], [7, 18, 2.4]]) barnacle(pc, x, y, k);
  for (const x of [15, 18, 20]) for (let y = 0; y < 7; y++) pc.set(x + (y % 3 ? 0 : 1), 5 + y + (x - 15), KELP.t[y > 4 ? 0 : 1]);
  if (frame) cracks(pc, [[13, 2, 16, 9], [16, 9, 11, 14], [11, 14, 14, 22], [16, 9, 22, 13], [11, 14, 4, 16]]);
  pc.rect(3, 22, 20, 2, STONE.line);
  pc.outline(INK);
}

/** Black cracks with a light side, to say "one more blow". */
function cracks(pc: PixelCanvas, list: number[][], col: RGBA = INK, side: RGBA = c('#e8f8ff')): void {
  for (const [a, b, d, e] of list) pc.line(a + 1, b, d + 1, e, side);
  for (const [a, b, d, e] of list) pc.line(a, b, d, e, col);
}

/** A board with its grain: light above, dark below. */
function board(pc: PixelCanvas, x: number, y: number, w: number, h: number, s: Skin, seed: number, light = 0): void {
  x = Math.round(x);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j === 0 ? 0 : j === h - 1 ? 3 : (i + j * 7 + seed * 5) % 11 === 0 || (j === (seed % 3) + 1 && i % 13 < 7) ? 2 : 1;
    pc.set(x + i, y + j, s.t[Math.max(0, Math.min(4, k - light))]);
  }
}

/** Crates with a net over them. */
function wall(pc: PixelCanvas, frame: number): void {
  [[2, 44, 21], [3, 23, 20], [2, 2, 20]].forEach(([x, y, h], n) => {
    pc.rect(x, y, 21, h, WOOD.line);
    for (let i = 0; i < 4; i++) board(pc, x + 1 + i * 5, y + 1, 4, h - 2, WOOD, i + n, n === 1 ? 0 : -1 + (i > 2 ? 1 : 0));
    // Frame with nails, and the diagonal
    for (let k = 0; k < 18; k++) pc.rect(x + 1 + k, y + 2 + ((n % 2 ? 17 - k : k) * (h - 6)) / 17, 2, 3, k % 5 ? WOOD.t[1] : WOOD.t[2]);
    for (const j of [1, h - 5]) {
      pc.rect(x + 1, y + j, 19, 4, WOOD.t[1]);
      pc.rect(x + 1, y + j, 19, 1, WOOD.t[0]);
      pc.rect(x + 1, y + j + 3, 19, 1, WOOD.t[3]);
      for (const k of [2, 17]) pc.rect(x + k, y + j + 1, 1, 1, c('#ffe8c0'));
    }
  });
  // The net
  const net = frame ? 34 : 50;
  for (let y = 0; y < net; y++) for (let x = 1; x < 25; x++) {
    if (((x + y) % 8 === 0 || (x - y + 80) % 8 === 0) && (x < 12 + Math.sin(y / 7) * 4) && pc.alpha(x, y + 6) > 0) pc.set(x, y + 6, (x + y) % 8 === 0 && (x - y + 80) % 8 === 0 ? KELP.t[0] : KELP.t[1]);
  }
  for (const [x, y] of [[8, 14], [7, 40]]) ball(pc, x, y, 3.4, 3.4, CORAL, 0.04);
  if (frame) {
    for (const [x, y, k] of [[17, 32, 5], [9, 53, 4.6], [16, 11, 3.6]]) {
      form(pc, [[x - k, y - 1], [x - 1, y - k], [x + 1, y - 2], [x + k, y - 3], [x + k - 1, y + 2], [x + 1, y + k], [x - 1, y + 2], [x - k + 1, y + k - 1]], WOOD, { hard: true, bare: true, mark: (_u, _v, e) => (e < 1.5 ? WOOD.t[0] : c('#12081c')) });
    }
    cracks(pc, [[17, 27, 20, 18], [20, 18, 17, 14], [12, 34, 9, 48], [9, 58, 13, 64], [18, 36, 20, 50], [15, 8, 11, 2]], WOOD.line, WOOD.t[1]);
  }
  pc.outline(INK);
}

/** A fallen mast with what is left of its sail: a flat hem says "under here". */
function beam(pc: PixelCanvas): void {
  const cloth: Clay = five('#fff4e0 #f0cdb8 #c08c98 #85587e #4c345c');
  const red: Clay = five('#ff9c80 #dc5260 #a83458 #702450 #40163c');
  for (let y = 12; y < 38; y++) {
    for (let x = 0; x < 24; x++) {
      const t = x < 12 ? cloth : red;
      const fold = Math.sin((x / 12) * TAU + Math.sin(y / 9) * 0.8);
      const k = y < 17 ? 3 : y > 34 ? 2 : fold > 0.45 ? 0 : fold > -0.35 ? 1 : 2;
      pc.set(x, y, t[k]);
    }
  }
  // Torn in one place, and mended in another
  for (const [x, y] of [[4, 22], [5, 22], [5, 23], [4, 23], [5, 24], [6, 24], [5, 25], [6, 25], [6, 26]]) pc.set(x, y, c('#2a1838'));
  for (const y of [21, 24, 27]) pc.rect(16, y, 4, 1, c('#ffe0c0'));
  // Hem of rope, flat
  for (let x = 0; x < 24; x++) {
    pc.set(x, 35, INK);
    pc.rect(x, 36, 1, 3, (x + 1) % 4 < 2 ? c('#ffe09a') : c('#c08a4c'));
    pc.set(x, 38, (x + 1) % 4 < 2 ? c('#b87c48') : c('#7a4c3c'));
    pc.set(x, 39, INK);
  }
  // The mast
  for (let y = 0; y < 14; y++) for (let x = 0; x < 24; x++) {
    const v = y / 13;
    pc.set(x, y, y === 0 || y === 13 ? INK : WOOD.t[v < 0.2 ? 0 : v < 0.45 ? 1 : v < 0.75 ? 2 : 3]);
    if (y > 1 && y < 12 && (x * 3 + y * 11) % 37 < 4) pc.set(x, y, WOOD.t[v < 0.5 ? 2 : 3]);
  }
  // Rope that ties it
  for (const x of [17, 20]) for (let y = 0; y < 15; y++) {
    pc.set(x, y, c('#ffe09a'));
    pc.set(x + 1, y, c('#c08a4c'));
    pc.set(x + 2, y, WOOD.line);
  }
}

/** A pier: boards on a beam tied with rope. */
function plat(pc: PixelCanvas): void {
  for (let x = 0; x < 24; x++) {
    const f = x % 12;
    for (let y = 0; y < 7; y++) pc.set(x, y, f === 0 || y === 6 ? INK : y === 0 ? c('#ffdca0') : y === 1 ? WOOD.t[0] : y < 4 ? (f > 9 || (f + y * 3) % 7 === 0 ? WOOD.t[2] : WOOD.t[1]) : WOOD.t[f > 9 ? 3 : 2]);
    for (let y = 7; y < 12; y++) pc.set(x, y, y === 11 ? INK : WOOD.t[y === 7 ? 4 : y === 8 ? 2 : 3]);
  }
  for (const f of [3, 15]) pc.rect(f, 2, 1, 2, c('#3a2038'));
  for (const x of [8, 11]) for (let y = 5; y < 13; y++) {
    pc.set(x, y, c('#ffe09a'));
    pc.set(x + 1, y, c('#b87c48'));
  }
  pc.rect(9, 12, 3, 2, c('#b87c48'));
}

/** A rotten plank: thin, with holes, and green. */
function weak(pc: PixelCanvas): void {
  const rot: Clay = five('#e8e0a0 #b0a868 #7c7c54 #545848 #343c40');
  for (let x = 0; x < 24; x++) {
    const low = 5 - (soft(x / 3, 0, 151, 8) > 0.6 ? 1 : 0);
    for (let y = 0; y <= low; y++) pc.set(x, y, y === low ? INK : rot[y === 0 ? 0 : y === 1 ? 1 : (x * 5 + y * 3) % 9 < 3 ? 3 : 2]);
  }
  for (const [x, y, w, h] of [[4, 1, 4, 5], [15, 2, 3, 4]]) {
    pc.rect(x - 1, y, w + 2, h, INK);
    for (let j = y + 1; j < 7; j++) for (let i = x; i < x + w; i++) pc.clear(i, j);
  }
  cracks(pc, [[20, 0, 21, 2], [21, 2, 20, 5], [11, 0, 12, 3], [12, 3, 11, 4]], INK, rot[0]);
  // Threads of a rope that gives up
  for (const [x, long] of [[11, 7], [13, 4], [22, 5]]) for (let y = 0; y < long; y++) pc.set(x + (y > 3 ? 1 : 0), 6 + y, y % 2 ? c('#d8b070') : c('#8a5a44'));
}

/** A giant clam: 0 waiting, 1 throwing. */
function spring(pc: PixelCanvas, frame: number): void {
  const lip = (y: number, h: number) => {
    // Its mantle, that waves
    for (let x = 3; x < 31; x++) {
      const k = Math.round(Math.sin(x * 0.75) * 1.4);
      pc.rect(x, y + k, 1, h, LAMP3);
      pc.rect(x, y + k, 1, 1, LAMP1);
      pc.set(x, y + k + h - 1, c('#1c6a94'));
      if (x % 5 === 2) pc.set(x, y + k + 1, c('#ff8ad0'));
    }
  };
  const under: Pt[] = [[2, 13], [7, 15], [17, 16], [27, 15], [32, 13], [30, 19], [24, 21], [10, 21], [4, 19]];
  if (frame === 0) {
    form(pc, [[3, 12], [5, 7], [11, 4], [17, 3], [23, 4], [29, 7], [31, 12], [24, 14], [17, 15], [10, 14]], CORAL, { round: 5, light: 0.04, mark: ribs(17, 26, 0.24) });
    lip(12, 4);
  } else {
    scallop(pc, 17, 17, 16, -90, 150, 7, CORAL, 0.06, 4);
    pc.rect(6, 12, 22, 5, c('#5a1546'));
    ball(pc, 17, 11, 4, 4, { t: [LAMP0, LAMP0, LAMP1, LAMP2, LAMP3], line: c('#0c3a5c') }, 0.1);
    lip(13, 4);
  }
  form(pc, under, CORAL, { round: 5, light: -0.04, mark: ribs(17, 2, 0.24) });
  pc.outline(INK);
}

/** A crab that found a shell for its head. It looks left. 0 and 1 walk, 2 hit. */
function critter(pc: PixelCanvas, frame: number): void {
  const hit = frame === 2;
  const up = frame === 1 ? 1 : 0;
  // Legs: bent up at the knee and down to a point
  for (let i = 0; i < 4; i++) {
    const x = 11 + i * 4.6;
    const out = i < 2 ? -1 : 1;
    const step = hit ? out * 3 : (i + frame) % 2 ? -1.6 : 1.6;
    tube(pc, [[x, 18 - up, 1.8], [x + out * 2.4 + step * 0.5, 18.6 - (hit ? 1 : 0), 1.7], [x + out * 2 + step, 24.2 - (!hit && (i + frame) % 2 ? 1 : 0), 0.9]], CRAB, { bare: true, light: i % 2 ? -0.16 : 0.04 });
  }
  form(pc, ([[6, 16], [9, 12], [17, 11], [25, 12], [28, 16], [25, 20], [16, 21.6], [9, 20]] as Pt[]).map(([x, y]) => [x, y - up]), CRAB, { round: 5, tilt: 0.24 });
  // The helmet: a snail shell, with the turns drawn on it
  form(pc, ([[10, 13], [10, 8], [14, 4], [20, 2.6], [27, 5], [30, 10], [28, 14], [18, 14]] as Pt[]).map(([x, y]) => [x, y - up * 0.5]), SHELL, { round: 8, light: 0.04, tilt: 0.3 });
  for (let k = 0; k < 40; k++) {
    const a = 2.5 + k * 0.24;
    const q = 6.6 - k * 0.16;
    if (q > 0.6) pc.set(Math.round(21.5 + Math.cos(a) * q * 1.1), Math.round(8.4 - up * 0.5 + Math.sin(a) * q * 0.82), SHELL.t[k < 4 ? 3 : 4]);
  }
  // Eyes on their stalks, with a lid that is not happy
  for (const [x, y] of [[9, 7 - up], [4, 8 - up]]) {
    pc.rect(x + 1, y + 4, 2, 5, CRAB.t[2]);
    pc.rect(x - 1, y - 1, 6, 6, INK);
    pc.rect(x, y, 4, 4, c('#ffffff'));
    if (hit) {
      pc.line(x, y, x + 3, y + 3, INK);
      pc.line(x + 3, y, x, y + 3, INK);
    } else {
      pc.rect(x, y + 1, 2, 2, INK);
      pc.rect(x, y, 4, 1, CRAB.t[1]);
    }
  }
  // Its claw, in front
  const [px, py] = [4, 18 - up];
  if (hit) tube(pc, [[8, 17, 2], [3.6, 15, 1.8], [4, 9, 1.8]], CRAB, { bare: true });
  form(pc, hit ? [[1, 5], [1, 1], [3, 2], [4.4, 5], [6.4, 2], [9, 1], [9, 6], [7, 10], [3, 10]] : [[px - 3, py - 3], [px + 2, py - 4], [px + 6, py - 1], [px + 5, py + 4], [px, py + 5], [px - 3, py + 3], [px + 1, py]], CRAB, { hard: true, round: 3, light: 0.08, bare: hit });
  pc.outline(INK);
}

/** Along the way: a column, a boat on end, a post with nets and an anchor with coral. Softer, as nobody touches them. */
function deco(pc: PixelCanvas, frame: number): void {
  const air = c('#44508a');
  const [wood, stone, kelp, crab, coralS, shell] = [WOOD, STONE, KELP, CRAB, CORAL, SHELL].map((s) => haze(s, air, 0.26));
  const line = haze({ t: WOOD.t, line: INK }, air, 0.2).line;
  if (frame === 0) {
    // A column with a face of the sea on its capital
    form(pc, [[12, 83], [12, 74], [18, 71], [46, 71], [52, 74], [52, 83]], stone, { hard: true, round: 3 });
    for (const [y0, y1, o] of [[56, 71, 0], [38, 56, 1], [22, 38, -2]]) {
      form(pc, [[19 + o, y1], [19 + o, y0], [45 + o, y0], [45 + o, y1]], stone, { hard: true, round: 9, mark: (x) => ((x - o) % 5 === 0 ? -0.22 : 0) });
    }
    form(pc, [[14, 22], [10, 14], [15, 8], [22, 11], [27, 6], [34, 10], [40, 4], [44, 12], [50, 10], [48, 20], [44, 23]], stone, { hard: true, round: 5 });
    for (let k = 0; k < 6; k++) tube(pc, [[18 + k * 5.4, 24, 1.6], [16 + k * 5.6, 32 + hash2(k, 1, 161) * 8, 1.8], [18 + k * 5.4, 42 + hash2(k, 2, 161) * 22, 1.1]], kelp, { bare: true, mark: (s) => (Math.floor(s / 3) % 2 ? -0.16 : 0.04) });
    for (const [x, y, r] of [[41, 60, 4.2], [36, 65, 2.8], [44, 67, 2.6]]) barnacle(pc, x, y, r);
  } else if (frame === 1) {
    // The bell for the days of fog
    const bronze = haze({ t: five('#ffe6a0 #dca860 #a06c58 #684460 #3c2c54'), line: c('#1c1430') }, air, 0.3);
    for (const [x, y] of [[10, 5], [54, 5]]) tube(pc, [[x + (x < 32 ? -2 : 2), 80, 3.8], [x, y + 6, 3.2]], wood, { mark: (s) => (Math.floor(s) % 23 < 2 ? -0.3 : 0) });
    form(pc, [[3, 14], [12, 9], [32, 5], [52, 9], [61, 14], [60, 19], [32, 13], [4, 19]], wood, { round: 4, light: 0.06 });
    tube(pc, [[24, 78, 2.4], [8, 58, 2.4]], wood, {});
    tube(pc, [[40, 78, 2.4], [56, 58, 2.4]], wood, {});
    pc.rect(30, 12, 5, 10, bronze.line);
    pc.rect(31, 13, 3, 8, bronze.t[1]);
    tube(pc, [[32, 44, 1.4], [34, 59, 1.4], [34, 63, 3.6]], bronze);
    form(pc, [[32, 19], [40, 22], [44, 32], [46, 46], [53, 55], [32, 58], [11, 55], [18, 46], [20, 32], [24, 22]], bronze, { round: 13, mark: (_x, y) => (y === 47 || y === 28 ? -0.4 : y === 48 || y === 29 ? 0.16 : 0) });
    for (const [x, y, r] of [[23, 42, 4.2], [28, 38, 3], [22, 36, 2], [10, 70, 3]]) barnacle(pc, x, y, r);
    for (let k = 0; k < 4; k++) tube(pc, [[44 + k * 4, 13 + k, 1.5], [43 + k * 4, 22 + hash2(k, 1, 163) * 9, 1.6], [45 + k * 4, 30 + hash2(k, 2, 163) * 16, 1]], kelp, { bare: true });
    form(pc, [[3, 83], [5, 76], [12, 75], [32, 78], [52, 75], [59, 76], [61, 83]], stone, { hard: true, round: 4 });
  } else if (frame === 2) {
    // A post with a yard, nets that dry, and glass floats
    tube(pc, [[20, 83, 4], [21, 40, 3.4], [20, 6, 2.8]], wood, { mark: (s) => (Math.floor(s) % 19 < 2 ? -0.3 : 0) });
    tube(pc, [[8, 14, 2], [34, 12, 2.2], [59, 16, 1.8]], wood, { light: 0.08 });
    pc.line(20, 6, 56, 15, kelp.t[3]);
    for (let y = 16; y < 62; y++) for (let x = 24; x < 58; x++) {
      const low = 40 + Math.sin(((x - 24) / 34) * Math.PI) * 20;
      if (y > low) continue;
      const [a, b] = [(x + y) % 7 === 0, (x - y + 210) % 7 === 0];
      if (a || b || Math.abs(y - low) < 1.2) pc.set(x, y, a && b ? kelp.t[0] : kelp.t[2]);
    }
    for (const [x, y, r, s] of [[33, 50, 5, haze(WEB, air, 0.2)], [43, 58, 6, coralS], [52, 46, 4.4, haze(WEB, air, 0.2)]] as Array<[number, number, number, Skin]>) ball(pc, x, y, r, r, s, 0.05);
    form(pc, [[8, 83], [9, 72], [20, 70], [32, 72], [33, 83]], stone, { hard: true, round: 4 });
    tube(pc, [[12, 15, 1], [11, 26, 1], [12, 34, 1]], kelp, { bare: true });
    form(pc, [[7, 34], [12, 31], [17, 34], [16, 44], [8, 44]], crab, { hard: true, round: 3, mark: (_x, y) => (y === 38 ? -0.5 : 0) });
  } else {
    // An anchor that was forgotten, and what grew on it
    const iron = haze({ t: five('#d0b0b0 #8c7490 #5c4c74 #40345c #2a2244'), line: c('#141028') }, air, 0.16);
    coral(pc, 18, 80, -100, 14, 3.4, 2, 5, coralS);
    tube(pc, [[24, 74, 3.4], [33, 44, 3.6], [42, 16, 3.2]], iron, {});
    tube(pc, [[30, 20, 2.6], [43, 25, 3], [55, 30, 2.6]], iron, { light: 0.06 });
    disc(pc, 44, 9, 6.6, iron.t[1], (dx, dy, d) => (d < 3 ? null : d < 4 || d > 5.8 ? iron.line : dx - dy > 2 ? iron.t[0] : iron.t[2]));
    tube(pc, [[8, 58, 2.6], [11, 72, 3.6], [24, 78, 4.4], [38, 78, 3.6], [48, 70, 2.6]], iron, { light: 0.03 });
    form(pc, [[4, 62], [6, 50], [13, 58], [10, 63]], iron, { hard: true, round: 3 });
    form(pc, [[44, 70], [54, 61], [53, 74], [47, 77]], iron, { hard: true, round: 3 });
    coral(pc, 50, 82, -78, 13, 3, 2, 9, haze({ ...WEB, t: five('#ffe8a8 #f0b868 #b87868 #7c4c68 #4c3058') }, air, 0.2));
    scallop(pc, 34, 83, 15, -90, 130, 7, shell, 0, 4);
    form(pc, [[0.5, 84], [8, 78], [26, 80], [44, 79], [62, 81], [63, 85]].map(([x, y]) => [Math.max(4, Math.min(59, x)), Math.min(83, y)] as Pt), stone, { hard: true, round: 3 });
  }
  pc.outline(line);
}

/** A buoy with a lantern on a post: 0 off, 1 lit. */
function beacon(pc: PixelCanvas, frame: number): void {
  const on = frame === 1;
  tube(pc, [[17, 58, 3.6], [17, 40, 3.2], [17, 26, 3]], WOOD, { mark: (s) => (Math.floor(s) % 12 < 2 ? -0.3 : 0) });
  form(pc, [[7, 58], [9, 51], [17, 49], [25, 51], [27, 58]], STONE, { hard: true, round: 4 });
  // The buoy, red and white, tied to the post
  const band: Clay = five('#fff8ea #f0d8d0 #c0a0b0 #886888 #503c60');
  form(pc, [[8, 40], [10, 32], [17, 29], [24, 32], [26, 40], [22, 46], [12, 46]], CRAB, { round: 7, mark: (x, y) => (y > 35 && y < 41 ? band[x > 20 ? 0 : x > 13 ? 1 : 2] : 0) });
  pc.rect(9, 41, 17, 1, CRAB.line);
  // The lantern
  form(pc, [[8, 27], [10, 25], [24, 25], [26, 27], [24, 30], [10, 30]], WOOD, { hard: true, round: 2, light: 0.1 });
  pc.rect(10, 12, 14, 13, INK);
  for (let y = 13; y < 25; y++) for (let x = 11; x < 23; x++) {
    const q = Math.hypot(x + 0.5 - 17, (y + 0.5 - 20) * 0.9);
    pc.set(x, y, on ? (q < 2.6 ? c('#ffffff') : q < 4.6 ? c('#fff2a0') : q < 6.4 ? c('#ffc648') : c('#f08a38')) : x - y > 2 ? c('#4c6c90') : q < 1.6 ? c('#141c38') : c('#28406a'));
  }
  for (const x of [14, 19]) pc.rect(x, 12, 1, 13, on ? c('#a85430') : INK);
  form(pc, [[7, 13], [12, 6], [17, 4], [22, 6], [27, 13], [17, 14]], CRAB, { hard: true, round: 4, light: 0.06 });
  disc(pc, 17, 4, 2.4, WOOD.t[1], (_x, _y, d) => (d < 1 ? null : WOOD.t[0]));
  // A rope, and a flag of weed
  tube(pc, [[24, 44, 1.3], [28, 49, 1.3], [26, 56, 1.3]], { ...WOOD, t: five('#ffe09a #d8a860 #a87048 #6c4038 #40202c') }, { bare: true });
  pc.outline(INK);
  if (on) {
    shine(pc, 17, 19, 22, c('#ffc060'), 0.4);
    pc.rect(15, 17, 4, 5, c('#ffffff'));
    halo(pc, 17, 19, 16.8, c('#ffd878'), 0.8);
  }
}

const IRON: Skin = { t: five('#e0d8e8 #9c90b4 #665c88 #443c68 #2a2448'), line: c('#110d24'), wet: c('#ffffff') };

/** The great anchor, from its ring down. */
function anchor(pc: PixelCanvas, x: number, y: number): void {
  disc(pc, x, y + 5, 7, IRON.t[1], (dx, dy, d) => (d < 3.4 ? null : d < 4.2 || d > 6.2 ? IRON.line : dx - dy > 2 ? IRON.t[0] : IRON.t[2]));
  tube(pc, [[x - 22, y + 17, 3], [x, y + 16, 3.8], [x + 22, y + 17, 3]], WOOD, { mark: (s) => (Math.floor(s) % 11 < 2 ? -0.3 : 0) });
  // Rust that comes down from the joints
  tube(pc, [[x, y + 13, 5], [x, y + 36, 4.6], [x, y + 56, 6]], IRON, { mark: (s, v) => (s > 6 && soft(s / 5, v * 2 + 9, 171) > 0.62 ? c('#a85a4c') : 0) });
  tube(pc, [[x - 27, y + 40, 3], [x - 22, y + 52, 5], [x, y + 60, 7], [x + 22, y + 52, 5], [x + 27, y + 40, 3]], IRON, { light: 0.02 });
  for (const k of [-1, 1]) form(pc, [[x + k * 27, y + 27], [x + k * 35, y + 45], [x + k * 25, y + 43], [x + k * 18, y + 45]], IRON, { hard: true, round: 4, light: k * 0.05 });
  form(pc, [[x - 6, y + 62], [x, y + 58], [x + 6, y + 62], [x, y + 71]], IRON, { hard: true, round: 3, light: 0.08 });
  for (const [bx, by, r] of [[x - 14, y + 57, 4], [x - 9, y + 61, 2.8], [x + 2, y + 40, 2.8]]) barnacle(pc, bx, by, r);
}

/** Links of a chain, from one point to another. */
function links(pc: PixelCanvas, ax: number, ay: number, bx: number, by: number): void {
  const n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / 5));
  const [ux, uy] = [(bx - ax) / n, (by - ay) / n];
  for (const wide of [1, 0]) {
    for (let i = wide ? 0 : 1; i < n; i += 2) {
      // One from the front, as a ring, and one from the side, as a bar
      const [x0, y0, x1, y1] = [ax + ux * (i - 0.2), ay + uy * (i - 0.2), ax + ux * (i + 1.2), ay + uy * (i + 1.2)];
      tube(pc, [[x0, y0, wide ? 3.4 : 2], [x1, y1, wide ? 3.4 : 2]], IRON, { light: 0.05 });
      if (wide) pc.line(Math.round(x0 + ux * 0.3), Math.round(y0 + uy * 0.3), Math.round(x1 - ux * 0.3), Math.round(y1 - uy * 0.3), IRON.line);
    }
  }
}

/** The crane of the old port with an anchor bigger than a house: 0 it hangs, 1 it fell. */
function trap(pc: PixelCanvas, frame: number): void {
  const beamAt = (a: Pt, b: Pt, r: number, seed: number) => tube(pc, [[a[0], a[1], r], [b[0], b[1], r]], WOOD, { mark: (s, v) => (Math.floor(s + seed) % 17 < 2 ? -0.3 : Math.abs(v - 0.1) < 0.12 && Math.floor(s / 7) % 2 ? -0.16 : 0) });
  // Legs, arm and strut
  beamAt([64, 106], [80, 22], 4.4, 3);
  beamAt([94, 106], [82, 20], 4.4, 8);
  beamAt([70, 74], [90, 74], 3, 2);
  beamAt([82, 62], [48, 18], 3.2, 5);
  beamAt([93, 20], [16, 11], 5, 1);
  for (const [x, y] of [[80, 18], [50, 15], [24, 12]]) {
    pc.rect(x - 3, y - 6, 7, 13, IRON.line);
    pc.rect(x - 2, y - 5, 5, 11, IRON.t[2]);
    pc.rect(x + 1, y - 5, 2, 11, IRON.t[0]);
    pc.rect(x, y - 1, 1, 2, IRON.line);
  }
  // The wheel at the end, and the winch
  const wheel = (x: number, y: number, r: number) => disc(pc, x, y, r, IRON.t[1], (dx, dy, d) => (d > r - 1 || d < 1.4 || (d > r - 3.4 && d < r - 2.4) ? IRON.line : d > r - 2.4 ? (dx - dy > 0 ? IRON.t[0] : IRON.t[2]) : Math.abs(((Math.atan2(dy, dx) / TAU) * 6 + 6 + frame * 0.25) % 1 - 0.5) > 0.32 ? IRON.t[1] : c('#1c1434')));
  if (frame === 0) {
    links(pc, 34, 17, 34, 32);
    links(pc, 41, 14, 73, 48);
    anchor(pc, 36, 30);
  } else {
    links(pc, 34, 17, 34, 27);
    anchor(pc, 36, 42);
    // It broke the road: slabs on their edge, stones that jump and the sea that comes up
    for (const [x, y, deg, w] of [[12, 101, -38, 22], [30, 104, 14, 18], [46, 103, -16, 18], [61, 100, 34, 22]]) {
      const t = spin(x, y, deg);
      form(pc, ([[x - w / 2, y - 5], [x + w / 2, y - 5], [x + w / 2, y + 5], [x - w / 2, y + 5]] as Pt[]).map(([u, v]) => t(u, v)), SLAB, { hard: true, round: 3, light: -0.04 });
    }
    foam(pc, 10, 66, 106, 7, 173);
    for (const [x, y, k] of [[8, 80, 3.6], [64, 78, 4], [71, 88, 2.8], [17, 76, 2.6], [54, 72, 2.8]]) form(pc, [[x - k, y], [x, y - k], [x + k, y - 1], [x + 1, y + k]], SLAB, { hard: true, round: 3 });
    for (const [x, y] of [[4, 90], [13, 88], [24, 66], [48, 64], [60, 88], [68, 72]]) {
      pc.rect(x, y, 2, 4, c('#c8f4f4'));
      pc.rect(x, y, 2, 1, c('#ffffff'));
    }
    // The end of the chain, that swings
    links(pc, 76, 50, 70, 62);
  }
  wheel(35, 14, 9);
  wheel(78, 52, 10);
  form(pc, [[56, 109], [58, 102], [97, 102], [98, 109]], STONE, { hard: true, round: 4 });
  pc.outline(INK);
}

const land: LandArt = {
  top: '#150f2e',
  bottom: DEEPEST,
  sky: { w: 128, h: 210, frames: 1, paint: paintSky },
  far: { w: 420, h: 150, frames: 1, paint: far },
  mid: { w: 560, h: 170, frames: 1, paint: mid },
  ground: { w: 192, h: 90, frames: 1, paint: ground },
  rock: { w: 26, h: 24, frames: 2, paint: rock },
  wall: { w: 26, h: 66, frames: 2, paint: wall },
  beam: { w: 24, h: 40, frames: 1, paint: beam },
  plat: { w: 24, h: 14, frames: 1, paint: plat },
  weak: { w: 24, h: 14, frames: 1, paint: weak },
  spring: { w: 34, h: 22, frames: 2, paint: spring },
  critter: { w: 32, h: 26, frames: 3, paint: critter },
  deco: { w: 64, h: 84, frames: 4, paint: deco },
  beacon: { w: 34, h: 60, frames: 2, paint: beacon },
  trap: { w: 100, h: 110, frames: 2, paint: trap },
  air: { colors: ['#e8fbff', '#8fd8e8', '#ffb88a'], vx: -2.4, vy: 0.9, size: 3 },
};

export const ABISMA: RealmArt = { titan, land };
