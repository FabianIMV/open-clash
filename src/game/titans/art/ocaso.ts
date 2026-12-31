// ============================================================================
// OCASO, the Last Evening, and the Roof of the Sky.
// Its body is a window: night inside the glass, and the sunset on every edge.
// The face is a mask of old ivory, and what is behind it is the day that ends.
// ============================================================================

import { hash2, mix, PixelCanvas, type RGBA } from '../../sprites/pixels';
import { BAYER, c, disc, TAU } from '../../sprites/stageKit';
import { around, INK, type Drawing, type GiantArt, type LandArt, type Pt, type RealmArt, type TitanArt } from './kit';

// ------------------------------------------------------------------ colors

type Ramp = RGBA[];
const ramp = (...k: string[]): Ramp => k.map((s) => c(s));

/** All of them go from the brightest to the darkest. */
const SUNSET = ramp('#fff4cc', '#ffcf6e', '#ff9a56', '#f2607a', '#b8409a', '#6c348e');
const NIGHT = ramp('#8a4cb8', '#5a389c', '#3a2a80', '#271f62', '#1a164a', '#110e36');
const GOLD = ramp('#fff6c8', '#ffd866', '#eba238', '#b0622e', '#6c3036', '#3c1a34');
const IVORY = ramp('#fffaf0', '#ffe9d2', '#f7c9b8', '#d897a8', '#9d6a9c', '#604684', '#392a62');
const PUFF = ramp('#fff3dc', '#ffd3b4', '#f79fa2', '#c872a6', '#8652a2', '#513a88');
const MARBLE = ramp('#ffffff', '#f2eafc', '#d5c8ee', '#a998d2', '#7564ae', '#483c86');
const [WHITE, HOT, SUN, EMBER, ROSE] = ['#ffffff', '#fff2b8', '#ffcc58', '#ff8048', '#ee4f78'].map((k) => c(k));
const [LINE, BOUNCE] = [c('#0e0a2a'), c('#4854c4')];

/** `v` from 1 (the first color) to 0 (the last), with ordered dithering between two of them. */
function tone(r: Ramp, v: number, x: number, y: number): RGBA {
  const d = (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16 - 0.5;
  const i = Math.floor((1 - v) * r.length + d * 0.75);
  return r[i < 0 ? 0 : i >= r.length ? r.length - 1 : i];
}

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
/** The same noise as `noise2`, without any list on the way: every pixel of the night asks for it. */
function haze(x: number, y: number, seed: number, wx = 0, wy = 0): number {
  const i = Math.floor(x);
  const j = Math.floor(y);
  let u = x - i;
  let v = y - j;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  const i0 = wx ? ((i % wx) + wx) % wx : i;
  const i1 = wx ? (i0 + 1) % wx : i + 1;
  const j0 = wy ? ((j % wy) + wy) % wy : j;
  const j1 = wy ? (j0 + 1) % wy : j + 1;
  const a = hash2(i0, j0, seed);
  const b = hash2(i0, j1, seed);
  const p = a + (hash2(i1, j0, seed) - a) * u;
  return p + (b + (hash2(i1, j1, seed) - b) * u - p) * v;
}
const bump = (x: number, y: number, cx: number, cy: number, rx: number, ry: number) => {
  const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
  return d > 6 ? 0 : Math.exp(-d);
};

// ------------------------------------------------------------------ shapes

/** A closed curve that goes through all the points. */
function curve(pts: Pt[], n = 6, closed = true): Pt[] {
  const out: Pt[] = [];
  const m = pts.length;
  const p = (i: number) => (closed ? pts[(i + m) % m] : pts[clamp(i, 0, m - 1)]);
  for (let i = 0; i < (closed ? m : m - 1); i++) {
    const [a, b, d, e] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const f = (j: 0 | 1) => 0.5 * (2 * b[j] + (d[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t * t * t);
      out.push([f(0), f(1)]);
    }
  }
  if (!closed) out.push(pts[m - 1]);
  return out;
}

/** The outline of something long that bends, with a radius at each point. */
function tube(pts: Pt[], radii: number[], n = 6): Pt[] {
  const mid = curve(pts, n, false);
  const rad = curve(radii.map((r, i): Pt => [i, r]), n, false).map((p) => p[1]);
  const [a, b]: [Pt[], Pt[]] = [[], []];
  const cap = (i: number, dir: number, to: Pt[]) => {
    const [p, q] = dir > 0 ? [mid[i], mid[i - 1]] : [mid[i], mid[i + 1]];
    const ang = Math.atan2(p[1] - q[1], p[0] - q[0]);
    for (let k = 1; k < 6; k++) to.push([p[0] + Math.cos(ang - Math.PI / 2 + (k * Math.PI) / 6) * rad[i], p[1] + Math.sin(ang - Math.PI / 2 + (k * Math.PI) / 6) * rad[i]]);
  };
  mid.forEach((p, i) => {
    const [u, v] = [mid[Math.max(0, i - 1)], mid[Math.min(mid.length - 1, i + 1)]];
    const l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1;
    const [nx, ny] = [-(v[1] - u[1]) / l, (v[0] - u[0]) / l];
    a.push([p[0] - nx * rad[i], p[1] - ny * rad[i]]);
    b.push([p[0] + nx * rad[i], p[1] + ny * rad[i]]);
  });
  const end: Pt[] = [];
  cap(mid.length - 1, 1, end);
  const start: Pt[] = [];
  cap(0, -1, start);
  return [...a, ...end, ...b.reverse(), ...start];
}

/** What is inside of some polygons, and how far each pixel is from the edge. */
interface Shape {
  x0: number;
  y0: number;
  w: number;
  h: number;
  /** Thirds of a pixel; 0 is outside. It has a border of one empty pixel. */
  d: Int16Array;
}

function shape(pc: PixelCanvas, polys: Pt[][], keep?: (x: number, y: number) => boolean): Shape {
  let [ax, ay, bx, by] = [1e9, 1e9, -1e9, -1e9];
  for (const p of polys) for (const [x, y] of p) [ax, ay, bx, by] = [Math.min(ax, x), Math.min(ay, y), Math.max(bx, x), Math.max(by, y)];
  const x0 = Math.max(0, Math.floor(ax)) - 1;
  const y0 = Math.max(0, Math.floor(ay)) - 1;
  const w = Math.max(3, Math.min(pc.w, Math.ceil(bx) + 1) - x0 + 1);
  const h = Math.max(3, Math.min(pc.h, Math.ceil(by) + 1) - y0 + 1);
  const d = new Int16Array(w * h);
  for (const p of polys) {
    for (let j = 1; j < h - 1; j++) {
      const y = y0 + j + 0.5;
      const cuts: Pt[] = [];
      for (let i = 0; i < p.length; i++) {
        const [u, v] = [p[i], p[(i + 1) % p.length]];
        if (u[1] > y !== v[1] > y) cuts.push([u[0] + ((y - u[1]) / (v[1] - u[1])) * (v[0] - u[0]), v[1] > u[1] ? 1 : -1]);
      }
      cuts.sort((s, t) => s[0] - t[0]);
      let turn = 0;
      for (let i = 0; i < cuts.length - 1; i++) {
        turn += cuts[i][1];
        if (!turn) continue;
        const to = Math.min(w - 2, Math.ceil(cuts[i + 1][0] - 0.5) - 1 - x0);
        for (let x = Math.max(1, Math.ceil(cuts[i][0] - 0.5) - x0); x <= to; x++) d[j * w + x] = 9999;
      }
    }
  }
  if (keep) for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) if (d[j * w + i] && !keep(x0 + i, y0 + j)) d[j * w + i] = 0;
  for (let i = w + 1; i < d.length - w - 1; i++) if (d[i]) d[i] = Math.min(d[i], d[i - 1] + 3, d[i - w] + 3, d[i - w - 1] + 4, d[i - w + 1] + 4);
  for (let i = d.length - w - 2; i > w; i--) if (d[i]) d[i] = Math.min(d[i], d[i + 1] + 3, d[i + w] + 3, d[i + w + 1] + 4, d[i + w - 1] + 4);
  return { x0, y0, w, h, d };
}

type Look = (x: number, y: number, deep: number, sun: number) => RGBA | null;

/** Fills a shape. `look` gets the distance to the edge, and how much that edge looks at the sun (-1 to 1). */
function fill(pc: PixelCanvas, s: Shape, look: Look, line: RGBA | null = LINE): void {
  const { x0, y0, w, h, d } = s;
  for (let j = 1; j < h - 1; j++) {
    for (let i = 1, k = j * w + 1; i < w - 1; i++, k++) {
      const x = x0 + i;
      const y = y0 + j;
      if (!d[k]) {
        // A dark line over what is behind
        if (line && (d[k - 1] || d[k + 1] || d[k - w] || d[k + w]) && pc.alpha(x, y) > 0) pc.set(x, y, line);
        continue;
      }
      const wide = i > 1 && i < w - 2 && j > 1 && j < h - 2;
      const gx = 2 * (d[k + 1] - d[k - 1]) + d[k + 1 - w] - d[k - 1 - w] + d[k + 1 + w] - d[k - 1 + w] + (wide ? 2 * (d[k + 2] - d[k - 2]) + d[k + 2 - w] - d[k - 2 - w] + d[k + 2 + w] - d[k - 2 + w] : 0);
      const gy = 2 * (d[k + w] - d[k - w]) + d[k + w - 1] - d[k - w - 1] + d[k + w + 1] - d[k - w + 1] + (wide ? 2 * (d[k + 2 * w] - d[k - 2 * w]) + d[k + 2 * w - 1] - d[k - 2 * w - 1] + d[k + 2 * w + 1] - d[k - 2 * w + 1] : 0);
      const l = Math.sqrt(gx * gx + gy * gy) || 1;
      const col = look(x, y, d[k] / 3, (-gx * 0.62 + gy * 0.78) / l);
      if (col) pc.set(x, y, col);
    }
  }
}

/** The night inside: a slow nebula. `lift` makes it brighter. */
function night(x: number, y: number, seed: number, lift = 0): RGBA {
  const n = haze(x / 23 + y / 60, y / 15 - x / 50, seed) * 0.72 + haze(x / 8, y / 7, seed + 1) * 0.28;
  return tone(NIGHT, clamp((n - 0.26) * 1.25 + lift, 0, 0.99), x, y);
}

interface Glass {
  /** How wide the light on the edge is. */
  rim?: number;
  seed?: number;
  lift?: number;
  /** One star for each square of so many pixels. 0: none. */
  stars?: number;
  line?: RGBA | null;
}

/** The body of the titan: glass full of night, with the sunset on the edges that look at it. */
function glass(pc: PixelCanvas, polys: Pt[][], o: Glass = {}): Shape {
  const { rim = 6, seed = 1, lift = 0, stars = 11 } = o;
  const s = shape(pc, polys);
  fill(pc, s, (x, y, deep, sun) => {
    if (sun > 0.06) {
      const wide = rim * Math.min(1, 0.18 + sun);
      if (deep < wide) return tone(SUNSET, 1 - (deep - 0.8) / wide + (sun - 0.75) * 0.4, x, y);
    } else if (sun < -0.3 && deep < 1.4) return BOUNCE;
    // It is darker on the side of the night
    return night(x, y, seed, lift + (sun < -0.2 ? -0.16 * clamp(1 - deep / rim) : 0.03));
  }, o.line === undefined ? LINE : o.line);
  if (stars) {
    for (let j = 0; j < s.h; j += stars) {
      for (let i = 0; i < s.w; i += stars) {
        const px = i + Math.floor(hash2(i, j, seed + 5) * stars);
        const py = j + Math.floor(hash2(i, j, seed + 6) * stars);
        const at = (u: number, v: number) => u >= 0 && v >= 0 && u < s.w && v < s.h && s.d[v * s.w + u] > rim * 2.1;
        const big = hash2(i, j, seed + 7);
        if (!at(px, py)) continue;
        star(pc, s.x0 + px, s.y0 + py, big > 0.8 && at(px + 2, py) && at(px - 2, py) ? 2 : big > 0.45 ? 1 : 0);
      }
    }
  }
  return s;
}

/** A star: a point, a small cross or a big one. */
function star(pc: PixelCanvas, x: number, y: number, size: number, col: RGBA = WHITE): void {
  const soft = mix(col, c('#7a6ad8'), 0.45);
  if (size > 0) for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let k = 1; k <= size; k++) pc.set(x + u * k, y + v * k, k === 1 && size > 1 ? mix(col, soft, 0.4) : soft);
  pc.set(x, y, size ? col : soft);
}

/** Polished gold. */
function gold(pc: PixelCanvas, polys: Pt[][], o: { line?: RGBA | null; edge?: number; shade?: number } = {}): void {
  const { edge = 2, shade = 0 } = o;
  fill(pc, shape(pc, polys), (x, y, deep, sun) => GOLD[Math.round(clamp(0.42 + shade - (deep < edge + 0.4 ? sun * 0.42 : 0.1), 0, 1) * 5)], o.line === undefined ? LINE : o.line);
}

/** Ring around an arm that hangs, seen a bit from above. Only half of it: `front` or the one behind. `gaps` in turns. */
function ring(pc: PixelCanvas, cx: number, cy: number, rx: number, ry: number, thick: number, front: boolean, gaps: Array<[number, number]> = [], deg = 0): void {
  const s = Math.sin((deg * Math.PI) / 180);
  for (let x = -Math.ceil(rx); x <= rx; x++) {
    const u = clamp(x / rx, -1, 1);
    const a = Math.acos(u) / Math.PI; // 0 right, 1 left
    if (gaps.some(([p, q]) => a > p && a < q)) continue;
    const y = Math.round(cy + (front ? 1 : -1) * Math.sqrt(1 - u * u) * ry + x * s);
    for (let k = -1; k <= thick; k++) {
      const v = k / Math.max(1, thick - 1);
      const lit = front ? 0.62 + 0.36 * Math.sin(clamp(u + 0.25, -1, 1) * 1.7) - v * 0.32 + (k === 0 ? 0.18 : 0) : 0.3 - v * 0.2;
      pc.set(Math.round(cx + x), y + k, k < 0 || k === thick ? LINE : tone(GOLD, clamp(lit, 0, 0.99), Math.round(cx + x), y + k));
    }
  }
}

/** Heaped clouds: each puff is a ball with its light above, and the lower ones are in front. */
function puffs(pc: PixelCanvas, list: Array<[number, number, number]>, r: Ramp = PUFF, o: { floor?: number; lift?: number; wrap?: boolean; flat?: number; fade?: number } = {}): void {
  const { floor = pc.h, lift = 0, wrap = false, flat = 0.86, fade = 0 } = o;
  const all = list.slice().sort((a, b) => a[1] + a[2] * 0.4 - b[1] - b[2] * 0.4);
  for (const [cx, cy, rad] of all) {
    for (let y = Math.max(0, Math.floor(cy - rad)); y < Math.min(pc.h, floor, cy + rad); y++) {
      const v = (y + 0.5 - cy) / (rad * flat);
      if (v < -1 || v > 1) continue;
      for (let px = Math.floor(cx - rad); px <= cx + rad; px++) {
        const u = (px + 0.5 - cx) / rad;
        const d = u * u + v * v;
        if (d > 1) continue;
        const x = wrap ? ((px % pc.w) + pc.w) % pc.w : px;
        // The light only gets to the cap that looks at it
        const q = (u - 0.32) ** 2 + (v + 0.42) ** 2;
        const t = 0.86 - q * 0.42 - (v > 0.35 ? (v - 0.35) * 0.3 : 0) + lift - (fade ? (1 - y / pc.h) * -fade : 0);
        if (x >= 0 && x < pc.w) pc.set(x, y, tone(r, clamp(t, 0, 0.99), x, y));
      }
    }
  }
}

/** Long hair: locks of cloud, bright at the head and lost in the evening at the tips. */
function locks(pc: PixelCanvas, list: Array<{ pts: Pt[]; r: number[]; lift?: number }>, root: Pt, reach: number): void {
  for (const { pts, r, lift = 0 } of list) {
    // Its edge goes up and down, as that of a cloud
    const line = curve(pts, 9, false);
    const wide = curve(r.map((v, i): Pt => [i, v]), 9, false).map((p, i) => p[1] * (0.86 + 0.3 * Math.abs(Math.sin(i * 0.47 + pts[0][1]))));
    fill(pc, shape(pc, [tube(line, wide, 1)]), (x, y, deep, sun) => {
      const far = Math.hypot(x - root[0], y - root[1]) / reach;
      // Lines that follow the lock, as combed by the wind
      const strand = far > 0.12 && ((deep > 3.6 && deep < 4.7) || (deep > 7 && deep < 8)) ? 0.17 : 0;
      return tone(PUFF, clamp(0.94 + lift - strand - far * 0.6 + (deep < 2.6 ? sun * 0.24 : deep < 5 ? sun * 0.12 : -0.02), 0, 0.99), x, y);
    }, c('#5a2f78'));
  }
}

/** A row of puffs that follows a line. */
function drift(pts: Array<[number, number, number]>, seed: number, step = 0.62): Array<[number, number, number]> {
  const out: Array<[number, number, number]> = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b] = [pts[i], pts[i + 1]];
    const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / (((a[2] + b[2]) / 2) * step)));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const r = (a[2] + (b[2] - a[2]) * t) * (0.78 + hash2(i * 17 + k, 1, seed) * 0.44);
      out.push([a[0] + (b[0] - a[0]) * t + (hash2(i * 17 + k, 2, seed) - 0.5) * r * 0.5, a[1] + (b[1] - a[1]) * t + (hash2(i * 17 + k, 3, seed) - 0.5) * r * 0.8, r]);
    }
  }
  return out;
}

const move = (pts: Pt[], dx: number, dy: number, deg = 0, k = 1): Pt[] => {
  const [co, si] = [Math.cos((deg * Math.PI) / 180) * k, Math.sin((deg * Math.PI) / 180) * k];
  return pts.map(([x, y]): Pt => [dx + x * co - y * si, dy + x * si + y * co]);
};

// ------------------------------------------------------------------ the broken sun

/** Behind the head: a sun of gold that lost some of its pieces. */
function halo(pc: PixelCanvas, cx: number, cy: number, r: number, mood: number, back: 1 | -1): void {
  const rays = 20;
  const R = r * 1.5;
  for (let y = Math.max(1, Math.floor(cy - R)); y <= Math.min(pc.h - 2, cy + R); y++) {
    for (let x = Math.max(1, Math.floor(cx - R)); x <= Math.min(pc.w - 2, cx + R); x++) {
      let dx = (x - cx) * back;
      let dy = y - cy;
      const away = dx * dx + dy * dy;
      if (away < (r * 0.72) ** 2 || away > (r * 1.68) ** 2) continue;
      let a = ((Math.atan2(dy, dx) / TAU + 1) % 1) * rays;
      // Two pieces that went away from their place
      const loose = a > 10.9 && a < 13.1 ? 1 : 0;
      if (loose) {
        const m = ((12 / rays) * TAU);
        dx -= Math.cos(m) * r * 0.16;
        dy -= Math.sin(m) * r * 0.16;
        a = ((Math.atan2(dy, dx) / TAU + 1) % 1) * rays;
        if (a < 11.25 || a > 12.8) continue;
      } else if ((a > 10.6 && a < 13.5) || (a > 7.1 && a < 8.2)) continue;
      const d = Math.hypot(dx, dy) / r;
      const i = Math.floor(a);
      const f = Math.abs(a - i - 0.5) * 2;
      const long = i % 2 ? 1.46 : 1.25;
      const ray = 1.06 + (long - 1.06) * (1 - f / 0.72);
      if (d < 0.78 || d > Math.max(1.06, ray)) continue;
      const side = a - i - 0.5;
      const lit = (dx * back * 0.5 - dy * 0.75) / (r * d) * 0.16;
      let v: number;
      if (d > 1.06) v = 0.62 + lit + (side * (Math.cos((i / rays) * TAU) > 0 ? -1 : 1) > 0 ? 0.2 : -0.12) - (d - 1.06) * 0.2;
      else if (d > 1.01) v = 0.24;
      else if (d < 0.82) v = 0.98;
      else v = 0.66 + lit - Math.abs(d - 0.9) * 1.4 + (Math.abs(f - 1) < 0.12 && d > 0.86 ? -0.3 : 0);
      pc.set(x, y, tone(mood === 1 ? SUNSET : GOLD, clamp(v - (mood === 2 ? 0.16 : 0), 0, 0.99), x, y));
    }
  }
}

// ------------------------------------------------------------------ the mask

/** The shape of the mask, looking right, from its middle: 46 wide and 86 tall. */
const FACE: Pt[] = curve([[1, -43], [12, -41], [19, -34], [22, -23], [20.5, -14], [22, -4], [20, 8], [15.5, 20], [11, 32], [6, 41], [1, 43], [-5, 38], [-12, 26], [-18, 10], [-21, -6], [-22, -21], [-18, -34], [-9, -41]], 5);
/** The crack: from the forehead to the jaw, between the eye and the nose. */
const CRACK: Pt[] = [[-4, -46], [-6, -38], [-1, -32], [-3, -26], [3, -20], [1.5, -12], [4.5, -6], [1, 1], [-3, 6], [-2, 12], [-8, 17], [-9, 30]];
const crackAt = (y: number): number => {
  for (let i = 0; i < CRACK.length - 1; i++) if (y <= CRACK[i + 1][1]) return CRACK[i][0] + ((CRACK[i + 1][0] - CRACK[i][0]) * (y - CRACK[i][1])) / (CRACK[i + 1][1] - CRACK[i][1]);
  return CRACK[CRACK.length - 1][0];
};

/** How far each point of the mask comes out: brow, sockets, nose, cheeks, lips and chin. */
function relief(x: number, y: number): number {
  const nose = 8.5 + (y + 16) * 0.1;
  const down = clamp((y + 24) / 31);
  let z = 27 * Math.sqrt(Math.max(0.02, 1 - (x / 25) ** 2 - (y / 50) ** 2));
  z += (y < 9 ? 1 : Math.max(0, 1 - (y - 9) / 2.4)) * (1.5 + 8.5 * down * down) * Math.exp(-(((x - nose) / (2.6 + down * 1.4)) ** 2)) * (y > -30 ? 1 : 0);
  z += 4.6 * bump(x, y, -7, -20 + (x + 7) * (x + 7) * 0.012, 13, 3.4) + 3.6 * bump(x, y, 17, -20, 6, 3.4);
  z -= 5.5 * bump(x, y, -6, -10.5, 9.5, 5) + 4.5 * bump(x, y, 16.5, -10.5, 4.6, 5);
  z += 4 * bump(x, y, -10, 2, 7, 6) + 3 * bump(x, y, 18, 1, 4, 6);
  z -= 2.6 * bump(x, y, -7, 16, 6, 9);
  z += 3.4 * bump(x, y, 7, 18.4, 6.5, 2.3) + 3.8 * bump(x, y, 6.6, 23.4, 5.4, 2.5) - 1.8 * bump(x, y, 6, 28, 6, 2);
  z += 4 * bump(x, y, 4.5, 35, 6, 5);
  return z;
}

/** The relief is measured only once, the first time that a mask is painted. */
let heights: Float32Array | null = null;
const [HW, HH] = [54, 98];
function heightAt(x: number, y: number): number {
  if (!heights) {
    heights = new Float32Array(HW * HH);
    for (let j = 0; j < HH; j++) for (let i = 0; i < HW; i++) heights[j * HW + i] = relief(i - HW / 2, j - HH / 2);
  }
  const u = clamp(x + HW / 2, 0, HW - 1.01);
  const v = clamp(y + HH / 2, 0, HH - 1.01);
  const i = Math.floor(u);
  const k = Math.floor(v) * HW + i;
  const a = heights[k] + (heights[k + 1] - heights[k]) * (u - i);
  const b = heights[k + HW] + (heights[k + HW + 1] - heights[k + HW]) * (u - i);
  return a + (b - a) * (v - Math.floor(v));
}

/** 0 calm, 1 open, 2 hurt. */
type Mood = 0 | 1 | 2;

/** Colors of the mask at one of its points, or null where something is missing. */
function faceAt(x: number, y: number, mood: Mood, lx: number, ly: number, px: number, py: number): RGBA | null {
  const z = heightAt(x, y);
  const nx = (heightAt(x - 0.8, y) - heightAt(x + 0.8, y)) / 1.6;
  const ny = (heightAt(x, y - 0.8) - heightAt(x, y + 0.8)) / 1.6;
  let v = 0.24 + (0.66 * (nx * lx + ny * ly + 0.72)) / Math.sqrt(1 + nx * nx + ny * ny) + (z - 24) * 0.007;
  // Eyes: long, half closed, and in each one a sun that sets
  for (const [ex, ey, w, side] of [[-8.6, -10, 9.6, -1], [16.6, -10.6, 4.6, 1]]) {
    const u = (x - ex) / w;
    if (Math.abs(u) > 1) continue;
    const arc = 1 - u * u;
    // The outer corner goes up
    const tilt = ey - u * side * 2.2;
    if (mood === 2) {
      const shut = tilt + 1.6 - arc * 2.6;
      if (Math.abs(y - shut) < 1) return IVORY[6];
      if (Math.abs(y - shut + 3.4) < 0.7 && arc > 0.3) return IVORY[4];
      continue;
    }
    const [top, low] = mood === 1 ? [tilt - arc * 4.4, tilt + arc * 4.2] : [tilt - arc * 2.4, tilt + arc * 3.6];
    if (y > top - 1.7 && y < top + 0.2) return IVORY[6];
    if (y >= top && y <= low) {
      if (mood === 1) return y > top + 1 ? WHITE : HOT;
      const sun = Math.hypot((x - ex - 1) / Math.min(4.2, w * 0.62), (y - ey - 3.6) / 4.6);
      return sun < 0.55 ? WHITE : sun < 1 ? SUN : sun < 1.35 ? ROSE : c('#1b1450');
    }
    if (y > low && y < low + 1.1 && arc > 0.12) return GOLD[2];
    // Brow of gold, thin, that ends in the temple
    const brow = ey - 9 - u * side * 1.4 - arc * 1.8;
    if (Math.abs(y - brow) < 0.5 + arc * 0.5) return arc > 0.5 ? GOLD[1] : GOLD[2];
  }
  // The mouth: a line that knows something
  const m = (x - 6.6) / 7.4;
  if (Math.abs(m) < 1 && Math.abs(y - 20.8 - m * m * (mood === 2 ? 1.6 : -1.4)) < 0.72) return IVORY[6];
  // Tears of gold, a line on the chin, and a sun on the forehead
  if (Math.abs(x + 10.5 - (y - 4) * 0.1) < 0.9 && y > -4 && y < 12) return GOLD[2];
  if (Math.abs(x - 17.4 + (y - 4) * 0.12) < 0.6 && y > -4 && y < 7) return GOLD[2];
  if (Math.abs(x - 5.6 + (y - 30) * 0.12) < 0.8 && y > 26.5 && y < 40) return GOLD[2];
  const s = Math.hypot(x - 9, y + 31);
  if (s < 2.4) return GOLD[1];
  if (s < 5.2 && s > 3.4 && y < -30) return GOLD[2];
  v += (hash2(Math.floor(x / 2) + 60, Math.floor(y / 2) + 60, 71) - 0.5) * 0.05;
  return tone(IVORY, clamp(v, 0.16, 0.99), px, py);
}

/** The whole mask. `flip` -1 looks left. The light on it can come more from the front, so that it is always seen. */
function mask(pc: PixelCanvas, cx: number, cy: number, deg: number, k: number, flip: 1 | -1, mood: Mood): void {
  const place = (pts: Pt[], dx = 0, dy = 0, turn = 0): Pt[] => move(move(pts, dx, dy, turn).map(([x, y]): Pt => [x * flip, y]), cx, cy, deg * flip, k);
  const front: Pt = flip > 0 ? [0.42, -0.62] : [-0.3, -0.66];
  // Edge of gold behind it
  if (mood !== 1) fill(pc, shape(pc, [place(move(FACE, -1.6, 0, 0, 1.06))]), (_x, _y, deep, sun) => (deep < 5 ? GOLD[Math.round(clamp(0.52 - (deep < 2.4 ? sun * 0.42 : 0.1), 0, 1) * 5)] : null));
  const pieces: Array<{ side: (x: number, y: number) => boolean; dx: number; dy: number; turn: number }> =
    mood === 1
      ? [
          { side: (x, y) => x < crackAt(y) - 0.5 && y < 14 - x * 0.2, dx: -10, dy: -1, turn: -10 },
          { side: (x, y) => x > crackAt(y) + 0.5 && y < 19.4 - x * 0.06, dx: 5, dy: -5, turn: 7 },
          { side: (x, y) => (x < crackAt(y) ? y >= 16 - x * 0.2 : y > 20.6 - x * 0.06), dx: -1, dy: 6, turn: 8 },
        ]
      : [{ side: () => true, dx: 0, dy: 0, turn: 0 }];
  if (mood === 1) {
    // The day that is inside comes out
    const beams: Pt[] = [];
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * TAU;
      const r = i % 2 ? 0.8 : 1.12 + hash2(i, 2, 77) * 0.2;
      beams.push([Math.cos(a) * 27 * r, Math.sin(a) * 44 * r]);
    }
    fill(pc, shape(pc, [place(beams)]), (x, y, deep) => (deep < 1.6 ? EMBER : deep < 4 ? SUN : deep < 7 ? HOT : WHITE), c('#7a2458'));
  }
  for (const p of pieces) {
    const [co, si] = [Math.cos((deg * flip * Math.PI) / 180), Math.sin((deg * flip * Math.PI) / 180)];
    const [ct, st] = [Math.cos((p.turn * Math.PI) / 180), Math.sin((p.turn * Math.PI) / 180)];
    const local = (x: number, y: number): Pt => {
      const [u, v] = [(x + 0.5 - cx) / k, (y + 0.5 - cy) / k];
      const [a, b] = [(u * co + v * si) * flip - p.dx, -u * si + v * co - p.dy];
      return [a * ct + b * st, -a * st + b * ct];
    };
    const s = shape(pc, [place(FACE, p.dx, p.dy, p.turn)], (x, y) => p.side(...local(x, y)));
    // The light, in the space of the mask
    const turn = ((deg + p.turn) * Math.PI) / 180;
    const [fx, fy] = [front[0] * flip, front[1]];
    const [lx, ly] = [fx * Math.cos(turn) + fy * Math.sin(turn), -fx * Math.sin(turn) + fy * Math.cos(turn)];
    fill(pc, s, (x, y, deep, sun) => {
      const [u, v] = local(x, y);
      const cut = u - crackAt(v);
      if (mood === 1 && deep < 2.2 && Math.abs(u) < 17 && v > -38 && v < 36) return deep < 1.2 ? HOT : EMBER;
      if (mood === 2 && u < crackAt(v) - 1 && v > -7 - (u + 6) * 0.5 && v < 15 + (u + 14) * 0.8 && u > -30) {
        // A piece fell: night and a hot edge
        const rim = Math.min(Math.abs(u - crackAt(v) + 1), Math.abs(v + 7 + (u + 6) * 0.5), Math.abs(v - 15 - (u + 14) * 0.8));
        return rim < 1.3 ? HOT : rim < 2.4 ? EMBER : hash2(x, y, 5) > 0.95 ? WHITE : night(x, y, 9, rim < 5 ? 0.2 : 0);
      }
      if (v < 24 && mood !== 1) {
        // The crack, wider above
        const wide = (mood === 2 ? 1.7 : 1.15) * (1.2 - (v + 40) / 90);
        if (Math.abs(cut) < wide) return Math.abs(cut) < wide * 0.55 ? WHITE : SUN;
        if (Math.abs(cut) < wide + 1.2) return cut < 0 ? EMBER : IVORY[1];
      }
      if (deep < 1.4) return sun > 0.2 ? IVORY[0] : sun < -0.3 ? IVORY[5] : IVORY[3];
      return faceAt(u, v, mood, lx, ly, x, y);
    }, mood === 1 ? c('#8a2a4c') : LINE);
  }
}

// ------------------------------------------------------------------ hands

/** A finger with its joints, and a nail of gold. */
function finger(pc: PixelCanvas, pts: Pt[], r: number, seed: number, o: { ring?: number; lift?: number } = {}): void {
  const n = pts.length - 1;
  // It is a bit wider at the joints
  const radii = pts.map((_, i) => (i === n ? r * 0.3 : r * (1 - (i / n) * 0.34)));
  glass(pc, [tube(pts, radii, 7)], { rim: r * 0.85, seed, lift: o.lift ?? 0.08, stars: 0 });
  const [a, b] = [pts[n - 1], pts[n]];
  const t = 0.42;
  gold(pc, [tube([[a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], [a[0] + (b[0] - a[0]) * 0.75, a[1] + (b[1] - a[1]) * 0.75], b], [r * 0.56, r * 0.46, 0.7], 4)], { edge: 1 });
  if (o.ring !== undefined) {
    const i = Math.floor(o.ring);
    const f = o.ring - i;
    const [p, q] = [pts[i], pts[i + 1]];
    const [x, y] = [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f];
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const [ux, uy] = [(q[0] - p[0]) / l, (q[1] - p[1]) / l];
    gold(pc, [tube([[x - uy * r, y + ux * r], [x + uy * r, y - ux * r]], [1.5, 1.5], 3)], { edge: 1 });
  }
}

/** The wide bracelet that hides the wrist: gold, with a small sun in the middle. */
function cuff(pc: PixelCanvas, x: number, y: number, r: number): void {
  gold(pc, [curve([[x - r, y - 5], [x, y - 2], [x + r, y - 5], [x + r + 1, y + 1], [x + r - 1, y + 4], [x, y + 7], [x - r + 1, y + 4], [x - r - 1, y + 1]], 4)], { edge: 1.6 });
  disc(pc, x + 1, y + 2, 4, LINE);
  disc(pc, x + 1, y + 2, 3, HOT, (u, v) => (v > 0.5 ? ROSE : u > 0 ? WHITE : HOT));
}

const hand: TitanArt['hand'] = {
  w: 110,
  h: 96,
  frames: 4,
  pivot: [44, 12],
  tip: [44, 12],
  paint: (pc, n) => {
    if (n === 0) {
      // Flat on the ground, with the weight of the body on it: long fingers that arch
      finger(pc, [[44, 40], [27, 46], [15, 66], [7, 93]], 6.5, 31);
      finger(pc, [[56, 40], [84, 38], [99, 62], [106, 93]], 6, 32, { lift: -0.04 });
      glass(pc, [curve([[36, 6], [52, 6], [56, 18], [68, 32], [67, 48], [54, 55], [39, 54], [28, 46], [31, 30], [36, 18]])], { rim: 7, seed: 33, stars: 9 });
      finger(pc, [[60, 40], [76, 46], [88, 68], [91, 93]], 6.4, 34, { ring: 1.3 });
      finger(pc, [[52, 44], [61, 52], [70, 72], [70, 93]], 6.8, 35);
      finger(pc, [[43, 44], [45, 54], [49, 74], [46, 93]], 6.6, 36);
      cuff(pc, 44, 17, 12);
    } else if (n === 1) {
      // Knuckles down
      glass(pc, [curve([[36, 6], [52, 6], [56, 20], [72, 34], [77, 54], [72, 72], [46, 78], [24, 70], [20, 48], [30, 26]])], { rim: 8, seed: 41 });
      [[69, 50, 7.5], [56, 54, 8], [42, 54, 8], [28, 50, 7.4]].forEach(([x, y, r], i) => {
        glass(pc, [curve([[x - r, y - 12], [x, y - 16], [x + r, y - 12], [x + r, y + 10], [x, y + 16], [x - r, y + 10]])], { rim: r * 0.85, seed: 42 + i, lift: 0.08, stars: 0 });
        glass(pc, [curve([[x - r + 1, y + 12], [x, y + 7], [x + r, y + 12], [x + r + 0.5, y + 24], [x + r * 0.5, y + 33], [x - r * 0.5, y + 33], [x - r, y + 24]])], { rim: r * 0.9, seed: 46 + i, lift: 0.14, stars: 0 });
      });
      finger(pc, [[24, 40], [34, 56], [50, 62], [64, 58]], 7, 47, { ring: 1.5 });
      cuff(pc, 44, 17, 12);
    } else if (n === 2) {
      // A claw that reaches forward
      finger(pc, [[50, 34], [76, 18], [96, 22], [106, 40]], 6, 51, { lift: -0.04 });
      glass(pc, [curve([[36, 6], [52, 6], [62, 16], [74, 32], [72, 50], [56, 58], [38, 50], [32, 26]])], { rim: 7, seed: 53, stars: 9 });
      finger(pc, [[64, 34], [82, 34], [98, 44], [104, 62]], 6.4, 54, { ring: 1.2 });
      finger(pc, [[62, 42], [78, 48], [90, 62], [92, 80]], 6.6, 55);
      finger(pc, [[54, 48], [64, 58], [73, 72], [72, 90]], 6.4, 56);
      finger(pc, [[42, 40], [34, 54], [36, 70], [48, 84]], 6.8, 57);
      cuff(pc, 45, 17, 12);
    } else {
      // Out of the ground, looking for somebody
      glass(pc, [tube([[52, 94], [52, 74]], [11, 12])], { rim: 6, seed: 61 });
      finger(pc, [[40, 62], [24, 58], [13, 44], [12, 26]], 6.6, 62);
      finger(pc, [[66, 56], [80, 40], [88, 24], [84, 6]], 6, 63, { lift: -0.04 });
      glass(pc, [curve([[40, 86], [35, 66], [38, 50], [54, 44], [70, 50], [70, 68], [64, 86]])], { rim: 7, seed: 64, stars: 9 });
      finger(pc, [[62, 54], [68, 36], [70, 18], [63, 3]], 6.5, 65);
      finger(pc, [[52, 52], [52, 34], [50, 16], [42, 3]], 6.8, 66, { ring: 0.7 });
      finger(pc, [[42, 56], [36, 38], [32, 22], [24, 9]], 6.4, 67);
      cuff(pc, 52, 78, 15);
      puffs(pc, [[34, 94, 9], [46, 95, 8], [60, 95, 9], [73, 94, 8], [24, 96, 6], [84, 96, 6]]);
    }
    pc.outline(INK);
  },
};

// ------------------------------------------------------------------ arms

const upper: TitanArt['upper'] = {
  w: 54,
  h: 94,
  frames: 1,
  pivot: [27, 14],
  tip: [27, 82],
  paint: (pc) => {
    ring(pc, 27, 58, 19, 5, 4, false, [], -6);
    glass(pc, [curve([[27, 2], [38, 6], [42, 18], [39, 36], [36, 56], [37, 74], [35, 86], [27, 91], [19, 86], [17, 74], [18, 56], [15, 36], [12, 18], [16, 6]])], { rim: 7, seed: 21 });
    // Two plates of glass over the muscle
    glass(pc, [curve([[27, 5], [38, 11], [39, 26], [30, 44], [20, 32], [16, 14]])], { rim: 5, seed: 22, lift: 0.12, stars: 9 });
    ring(pc, 27, 58, 19, 5, 4, true, [[0.52, 0.66]], -6);
    pc.outline(INK);
  },
};

const fore: TitanArt['fore'] = {
  w: 60,
  h: 102,
  frames: 1,
  pivot: [30, 13],
  tip: [30, 90],
  paint: (pc) => {
    ring(pc, 30, 38, 23, 6, 4, false, [], 7);
    ring(pc, 30, 74, 17, 4, 4, false, [], -5);
    glass(pc, [curve([[30, 2], [39, 7], [43, 20], [43, 36], [39, 56], [38, 76], [38, 92], [30, 99], [22, 92], [21, 76], [19, 56], [16, 36], [18, 20], [21, 7]])], { rim: 7, seed: 24 });
    glass(pc, [curve([[30, 6], [38, 16], [39, 34], [34, 54], [27, 34], [23, 16]])], { rim: 5, seed: 25, lift: 0.12, stars: 0 });
    ring(pc, 30, 38, 23, 6, 4, true, [[0.24, 0.36]], 7);
    ring(pc, 30, 74, 17, 4, 4, true, [], -5);
    pc.outline(INK);
  },
};

// ------------------------------------------------------------------ head and body

const head: TitanArt['head'] = {
  w: 138,
  h: 126,
  frames: 3,
  pivot: [36, 104],
  tip: [36, 104],
  paint: (pc, n) => {
    const mood = n as Mood;
    const [hx, hy, deg] = ([[92, 78, 12], [92, 74, 5], [86, 76, -9]] as const)[n];
    halo(pc, hx - 18, hy - 16, 40, mood, 1);
    glass(pc, [tube([[34, 104], [52, 92], [hx - 20, hy + 6]], [16, 14, 17])], { rim: 7, seed: 12 });
    const lift = n === 1 ? -6 : n === 2 ? 5 : 0;
    locks(pc, [
      { pts: [[hx - 14, hy + 6], [hx - 38, hy + 10], [hx - 58, hy + 2 + lift], [hx - 82, hy + 8 + lift]], r: [9, 8, 6, 0.8], lift: -0.16 },
      { pts: [[hx - 8, hy - 26], [hx - 34, hy - 26], [hx - 56, hy - 10 + lift], [hx - 86, hy - 14 + lift]], r: [10, 9, 7, 0.8] },
      { pts: [[hx - 14, hy - 10], [hx - 36, hy - 6], [hx - 56, hy + 6 + lift], [hx - 78, hy + 22 + lift]], r: [10, 9, 6, 0.8], lift: -0.06 },
      { pts: [[hx + 2, hy - 42], [hx - 20, hy - 42], [hx - 42, hy - 28 + lift], [hx - 70, hy - 34 + lift]], r: [6, 9, 7, 0.8], lift: 0.04 },
      { pts: [[hx - 10, hy - 34], [hx - 26, hy - 20], [hx - 34, hy + 2], [hx - 52, hy + 26 + lift]], r: [8, 9, 7, 0.8], lift: 0.06 },
    ], [hx, hy - 20], 90);
    mask(pc, hx, hy, deg, 1, 1, mood);
    pc.outline(INK);
  },
};

/** Stars joined with thin lines. */
function figure(pc: PixelCanvas, pts: Pt[], links: Array<[number, number]>, col: RGBA = c('#8a80e8')): void {
  for (const [a, b] of links) pc.line(pts[a][0], pts[a][1], pts[b][0], pts[b][1], col);
  pts.forEach(([x, y], i) => star(pc, x, y, i % 3 === 0 ? 2 : 1, i % 2 ? HOT : WHITE));
}

const body: TitanArt['body'] = {
  w: 224,
  h: 190,
  frames: 1,
  pivot: [140, 84],
  tip: [184, 62],
  paint: (pc) => {
    // What comes behind is only evening: a trail of clouds
    puffs(pc, drift([[14, 156, 7], [34, 140, 15], [62, 150, 18], [92, 152, 13], [112, 146, 8]], 91), PUFF, { lift: -0.22 });
    // Pieces of the sun that stayed on its back
    [[44, 66, -52, 15], [66, 46, -44, 19], [92, 28, -34, 23], [120, 17, -20, 20], [146, 14, -6, 15]].forEach(([x, y, deg, k]) => {
      gold(pc, [move([[-0.36, 0.5], [-0.3, 0], [0, -0.95], [0.3, 0], [0.36, 0.5]], x, y + 4, deg, k)], { edge: k * 0.17 });
    });
    // The far shoulder
    glass(pc, [curve([[150, 40], [180, 34], [204, 52], [208, 78], [190, 96], [160, 90]])], { rim: 4, seed: 14, lift: -0.08 });
    // The back, like a bow
    glass(pc, [curve([[7, 148], [19, 112], [48, 70], [88, 36], [126, 22], [164, 26], [192, 48], [204, 78], [196, 108], [172, 130], [136, 138], [104, 134], [70, 144], [40, 160], [14, 164]], 8)], { rim: 11, seed: 15, stars: 13 });
    // The side, under the arm: three long plates that follow the ribs
    glass(pc, [curve([[28, 122], [58, 92], [96, 84], [118, 98], [112, 122], [80, 130], [48, 142]])], { rim: 6, seed: 16, lift: 0.1, stars: 12 });
    glass(pc, [curve([[60, 84], [84, 58], [116, 48], [132, 66], [124, 92], [96, 92]])], { rim: 6, seed: 17, lift: 0.04, stars: 12 });
    figure(pc, [[52, 128], [66, 112], [84, 118], [98, 104], [90, 94], [106, 116]], [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5]]);
    // The chest
    glass(pc, [curve([[150, 78], [172, 72], [190, 82], [187, 104], [168, 122], [146, 124], [132, 108]])], { rim: 5, seed: 18, lift: 0.12, stars: 11 });
    // A sun that sets under its throat
    disc(pc, 171, 101, 12, LINE);
    disc(pc, 171, 101, 11, GOLD[2], (x, y, d) => (d > 9 ? GOLD[x - y > 0 ? 1 : 4] : y > 3 ? NIGHT[4] : y > 1 ? HOT : d < 5 ? WHITE : d < 7.5 ? SUN : EMBER));
    // The shoulder of this side, where the arm hangs
    glass(pc, [curve([[116, 60], [136, 44], [160, 52], [168, 76], [158, 100], [138, 108], [118, 96], [110, 78]])], { rim: 9, seed: 19, lift: 0.08, stars: 12 });
    // A spiral of stars turns inside of it
    for (let i = 0; i < 130; i++) {
      const a = i * 0.075;
      for (const half of [0, Math.PI]) {
        const r = 1.5 + a * 1.75;
        const [x, y] = [Math.round(138 + Math.cos(a + half) * r), Math.round(76 + Math.sin(a + half) * r * 0.62 - Math.cos(a + half) * r * 0.25)];
        if (hash2(i, half ? 1 : 0, 23) > 0.25) pc.set(x, y, i < 40 ? HOT : i < 80 ? c('#e48ad0') : c('#7a5ad0'));
      }
    }
    disc(pc, 138, 76, 2, WHITE);
    // The collar
    gold(pc, [tube([[152, 50], [166, 66], [186, 78], [203, 78]], [4, 4.6, 4.4, 2.6])], { edge: 1.8 });
    // Clouds that hold to the hip
    puffs(pc, drift([[14, 162, 8], [30, 159, 12], [50, 160, 14], [74, 154, 10], [90, 148, 6]], 92), PUFF, { lift: -0.04 });
    pc.outline(INK);
  },
};

/** Its skin from close: big panes of night, joined with gold where they once broke. */
const hide: Drawing = {
  w: 96,
  h: 96,
  frames: 1,
  paint: (pc) => {
    // Panes around these points, as they repeat to every side
    const seeds: Pt[] = [[14, 12], [52, 6], [82, 26], [30, 40], [62, 50], [8, 66], [90, 72], [40, 78], [68, 88]];
    const near: Array<[number, number, number]> = [];
    seeds.forEach(([x, y], i) => [-96, 0, 96].forEach((u) => [-96, 0, 96].forEach((v) => near.push([x + u, y + v, i]))));
    const own = near.filter(([x, y]) => x > -34 && y > -34 && x < 130 && y < 130);
    for (let y = 0; y < 96; y++) {
      for (let x = 0; x < 96; x++) {
        const px = x + (haze(x / 12, y / 12, 201, 8, 8) - 0.5) * 9;
        const py = y + (haze(x / 12, y / 12, 202, 8, 8) - 0.5) * 9;
        let [a, b, i, j] = [1e9, 1e9, 0, 0];
        for (let k = 0; k < own.length; k++) {
          const d = (own[k][0] - px) * (own[k][0] - px) + (own[k][1] - py) * (own[k][1] - py);
          if (d < a) {
            b = a;
            j = i;
            a = d;
            i = k;
          } else if (d < b) {
            b = d;
            j = k;
          }
        }
        const [p, q] = [own[i], own[j]];
        const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
        const edge = (b - a) / (2 * l);
        // Where the edge looks: up and right it takes the light
        const sun = ((q[0] - p[0]) * 0.62 - (q[1] - p[1]) * 0.78) / l;
        const n = haze(x / 24, y / 16, 203, 4, 6) * 0.7 + haze(x / 8, y / 8, 204, 12, 12) * 0.3;
        let k: RGBA = tone(NIGHT, clamp((n - 0.3) * 0.95 + (hash2(p[2], 1, 205) - 0.5) * 0.16, 0.02, 0.82), x, y);
        if (edge < 0.7) k = hash2(p[2] + q[2], 3, 206) > 0.35 ? c('#a8683c') : c('#6a3450');
        else if (edge < 1.7) k = LINE;
        else if (sun > 0.15 && edge < 1.7 + sun * 3) k = edge < 1.7 + sun * 1.3 ? c('#a4509c') : c('#653a94');
        else if (sun < -0.4 && edge < 2.7) k = c('#37409c');
        pc.set(x, y, k);
      }
    }
    for (let i = 0; i < 16; i++) {
      const [x, y] = [Math.floor(hash2(i, 1, 207) * 96), Math.floor(hash2(i, 2, 207) * 96)];
      const col = i % 3 ? c('#8f86dc') : c('#d8d0ff');
      around(pc, x, y, col);
      if (i % 4 === 0) for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) pc.set((x + u + 96) % 96, (y + v + 96) % 96, c('#6a5cc0'));
    }
  },
};

/** A ring of its armor, seen from the side: ivory above, gold in front, and light under it. */
const ledge: Drawing = {
  w: 48,
  h: 22,
  frames: 1,
  paint: (pc) => {
    for (let x = 0; x < 48; x++) {
      const u = (x + 0.5) % 24;
      const seam = x % 24 === 0;
      pc.set(x, 3, LINE);
      pc.set(x, 4, IVORY[0]);
      pc.set(x, 5, seam ? IVORY[3] : IVORY[0]);
      pc.set(x, 6, seam ? IVORY[4] : IVORY[1]);
      pc.set(x, 7, IVORY[3]);
      pc.set(x, 8, LINE);
      // Gold, with a drop that hangs from each piece
      const low = 13 + Math.round(6 * Math.max(0, 1 - Math.abs(u - 12) / 8) ** 0.8);
      for (let y = 9; y <= low; y++) pc.set(x, y, y === low ? GOLD[4] : y === 9 ? GOLD[0] : seam || u > 23 ? GOLD[4] : u < 3 ? GOLD[3] : y > low - 2 ? GOLD[3] : u > 18 || y === 10 ? GOLD[1] : GOLD[2]);
      pc.set(x, low + 1, LINE);
    }
    for (const x of [12, 36]) {
      disc(pc, x, 13, 3, LINE);
      disc(pc, x, 13, 2, ROSE, (_, y) => (y < 0 ? HOT : y < 1 ? SUN : ROSE));
      pc.set(x, 12, WHITE);
    }
  },
};

/** A small sun that sets, held by a crescent of gold. */
const core: Drawing = {
  w: 44,
  h: 44,
  frames: 4,
  paint: (pc, n) => {
    const [cx, cy] = [22, 20];
    const hot = n === 1;
    if (n < 3) {
      // Rays between the sun and the gold
      for (let i = 0; i < 9; i++) {
        const a = Math.PI + (i / 8) * Math.PI;
        const r = (hot ? 18.5 : 16.5) + (i % 2 ? -1.5 : 0.5);
        const [x, y] = [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
        const [px, py] = [-Math.sin(a) * 2.4, Math.cos(a) * 2.4];
        const [bx, by] = [cx + Math.cos(a) * 11, cy + Math.sin(a) * 11];
        fill(pc, shape(pc, [[[bx - px, by - py], [x, y], [bx + px, by + py]]]), () => (hot ? HOT : n === 2 ? EMBER : ROSE), null);
      }
      disc(pc, cx, cy, 13, LINE);
      disc(pc, cx, cy, 12, SUN, (x, y, d) => {
        // Bands of evening across it
        const band = y > 1 && (y % 4 < (y > 6 ? 2.2 : 1.1));
        const q = Math.hypot(x - 3, y + 4) / 14;
        if (band) return hot ? EMBER : c('#8a2a78');
        return hot ? (d > 10.6 ? SUN : q < 0.62 ? WHITE : HOT) : q < 0.3 ? HOT : q < 0.6 ? SUN : q < 0.9 ? EMBER : ROSE;
      });
      if (n === 2) for (const pts of [[[18, 8], [21, 14], [17, 19], [22, 25], [19, 31]], [[21, 14], [28, 17], [33, 16]], [[22, 25], [28, 27]]] as Pt[][]) for (let i = 0; i < pts.length - 1; i++) {
        pc.line(pts[i][0] + 1, pts[i][1], pts[i + 1][0] + 1, pts[i + 1][1], WHITE);
        pc.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], LINE);
      }
    } else {
      // Only a shell without light, and what is left of it
      glass(pc, [[[10, 21], [13, 13], [16, 18], [19, 15], [22, 24], [26, 20], [29, 24], [33, 19], [34, 27], [28, 33], [16, 33]]], { rim: 3, seed: 7, stars: 0 });
      for (const [x, y, d] of [[13, 7, 20], [25, 9, -30], [33, 12, 50]]) gold(pc, [move([[-3, 1], [0, -3], [3, 2]], x, y, d)], { edge: 1, shade: 0.15 });
    }
    // The crescent that holds it, and its foot
    gold(pc, [curve([[4, 17], [6, 28], [14, 37], [22, 39], [30, 37], [38, 28], [40, 17], [34, 26], [28, 31], [22, 32], [16, 31], [10, 26]], 5)], { edge: 1.8, shade: n === 3 ? 0.16 : 0 });
    gold(pc, [[[12, 42], [15, 36], [29, 36], [32, 42]]], { edge: 1.4, shade: n === 3 ? 0.16 : 0 });
    disc(pc, 22, 37, 2.2, n === 3 ? NIGHT[3] : hot ? WHITE : ROSE);
    pc.outline(INK);
  },
};

/** A star that falls, with the evening burning around it. */
const shot: Drawing = {
  w: 32,
  h: 32,
  frames: 2,
  paint: (pc, n) => {
    const spikes = (r0: number, r1: number, turn: number): Pt[] => Array.from({ length: 16 }, (_, i): Pt => {
      const a = (i / 16) * TAU + turn;
      const r = i % 2 ? r0 : r1 * (i % 4 ? 0.74 : 1);
      return [16 + Math.cos(a) * r, 16 + Math.sin(a) * r];
    });
    const t = n * (TAU / 16) * 1.0;
    fill(pc, shape(pc, [spikes(8.6, 14.6, t)]), (_x, _y, deep) => (deep < 1.5 ? c('#b8409a') : deep < 3 ? ROSE : EMBER), null);
    fill(pc, shape(pc, [spikes(6, 11.4, t)]), (_x, _y, deep) => (deep < 1.6 ? SUN : HOT), null);
    disc(pc, 16, 16, 5.4, WHITE, (x, y, d) => (d > 4.4 ? HOT : Math.hypot(x + 1.5, y - 1.5) < 1.6 ? c('#ffe08a') : WHITE));
    pc.outline(INK);
  },
};

const titan: TitanArt = { head, body, upper, fore, hand, hide, ledge, core, shot };

// ------------------------------------------------------------------ the land

/** What is far has less contrast, and the color of the evening. */
const FAR_PUFF = ramp('#ffe9bc', '#ffcf9e', '#fba898', '#e4849c', '#c06ea6', '#985ea8');
const MID_PUFF = ramp('#f4b8b4', '#dc94b0', '#b878ae', '#9264a6', '#70509a', '#543e8a');
const FAR_STONE = ramp('#ffe0c0', '#f4b0a4', '#d488a4', '#a86aa4', '#80549c', '#66468e');
const MID_STONE = ramp('#f0b4b8', '#cf90b4', '#a672ae', '#7c5aa2', '#5a4490', '#423478');
const DEEP_PUFF = ramp('#c8b4ec', '#a88cd8', '#8a68c0', '#7050aa', '#5a3c92', '#4a2a78');

const sky: Drawing = {
  w: 128,
  h: 210,
  frames: 1,
  paint: (pc) => {
    const k = ramp('#140f3c', '#1a1348', '#231856', '#311e66', '#432576', '#5a2c84', '#76358e', '#944092', '#b44e92', '#d2608c', '#ea7884', '#f8967c', '#ffb47c', '#ffd08a', '#ffe2a0');
    for (let y = 0; y < 210; y++) {
      // The night takes longer than the sunset
      const t = Math.pow(y / 178, 1.25) * (k.length - 1);
      for (let x = 0; x < 128; x++) pc.set(x, y, k[Math.min(k.length - 1, Math.floor(t + (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16))]);
    }
    for (let i = 0; i < 34; i++) {
      const x = 3 + Math.floor(hash2(i, 1, 301) * 122);
      const y = 3 + Math.floor(Math.pow(hash2(i, 2, 301), 1.5) * 118);
      star(pc, x, y, i === 19 ? 2 : i % 17 === 0 ? 1 : 0, i % 3 ? c('#dcd2ff') : c('#ffe6c4'));
    }
  },
};

/** A tower of the islands: a body, a lit window or two, and a roof that ends in a point. */
function tower(pc: PixelCanvas, x: number, base: number, w: number, tall: number, r: Ramp): void {
  for (let k = 0; k < w; k++) for (let y = 0; y < tall; y++) pc.set(x + k, base - y, r[k >= w - Math.max(1, w * 0.3) ? 0 : k < w * 0.4 ? 3 : 1]);
  const roof = Math.round(w * 1.7);
  for (let y = 0; y < roof; y++) {
    const h = Math.max(0.5, (w / 2 + 1) * (1 - y / roof));
    for (let k = Math.round(-h); k < h; k++) pc.set(Math.floor(x + w / 2 + k), base - tall - y, k > 0 ? GOLD[1] : r[3]);
  }
  for (let y = 4; y < tall - 3; y += 7) pc.rect(x + Math.floor(w * 0.45), base - y - 1, 1, 2, r[5]);
}

/** An island that floats: grass of cloud above, and rock that ends in a point below. */
function island(pc: PixelCanvas, cx: number, y0: number, half: number, deep: number, seed: number, r: Ramp): void {
  for (let x = -half; x <= half; x++) {
    const u = x / half;
    const low = deep * Math.pow(1 - Math.abs(u), 0.8) * (0.62 + haze((x + 90) / 5, 1, seed) * 0.6) + 2;
    const slope = haze((x + 92) / 5, 1, seed) - haze((x + 88) / 5, 1, seed);
    for (let y = 0; y < low; y++) {
      const v = 0.52 + u * 0.24 - (y / deep) * 0.42 - slope * 0.8;
      pc.set(cx + x, y0 + y, y < 2 ? r[u > -0.3 ? 0 : 1] : tone(r, clamp(v, 0.02, 0.9), cx + x, y0 + y));
    }
  }
}

const far: Drawing = {
  w: 420,
  h: 150,
  frames: 1,
  paint: (pc) => {
    // The sun, huge, with the evening in bands across it
    const [sx, sy, R] = [150, 74, 50];
    for (let y = sy - 66; y < 112; y++) {
      for (let x = sx - 66; x <= sx + 66; x++) {
        const d = Math.hypot(x - sx, y - sy);
        if (d > R) {
          if (y > 0 && d < 65 && BAYER[(y & 3) * 4 + (x & 3)] < 8 - (d - R) * 0.55) pc.set(x, y, c('#ffb27e'));
          continue;
        }
        const v = (y - sy) / R;
        const band = v > -0.12 && ((y - sy + 6) % 9) < 1 + (v + 0.12) * 5.2;
        const t = clamp(0.98 - (v + 1) * 0.3, 0, 0.99);
        pc.set(x, y, band ? tone(BANDS, clamp(1 - (v + 0.12) * 0.9, 0, 0.99), x, y) : d > R - 1.5 ? SUNSET[0] : tone(SUNDISC, t, x, y));
      }
    }
    // Thin clouds that cross it
    for (const [x0, y, w, k] of [[84, 50, 74, 0], [138, 62, 92, 1], [250, 34, 66, 1], [20, 30, 54, 1], [340, 60, 70, 0]]) {
      for (let x = 0; x < w; x++) {
        const h = Math.round(Math.sin((x / w) * Math.PI) * 3 + haze(x / 7, 3, y) * 1.6);
        for (let q = 0; q < h; q++) pc.set((x0 + x) % 420, y - q, q >= h - 1 ? FAR_PUFF[k] : FAR_PUFF[3]);
      }
    }
    // Islands with their towers
    island(pc, 296, 58, 46, 42, 311, FAR_STONE);
    for (const [x, w, t] of [[262, 6, 15], [272, 8, 28], [284, 11, 40], [299, 7, 25], [309, 9, 18], [322, 5, 10]]) tower(pc, x, 57, w, t, FAR_STONE);
    island(pc, 42, 76, 24, 24, 312, FAR_STONE);
    for (const [x, w, t] of [[30, 5, 13], [38, 7, 23], [48, 5, 11]]) tower(pc, x, 75, w, t, FAR_STONE);
    island(pc, 384, 34, 17, 19, 313, FAR_STONE);
    tower(pc, 380, 33, 7, 13, FAR_STONE);
    // A bridge between two of them, broken
    for (let x = 338; x < 356; x++) pc.rect(x, 59 - Math.round(Math.sin((x - 338) / 12) * 2), 1, 2, FAR_STONE[x % 6 < 3 ? 1 : 2]);
    // Water that falls from the island into nothing
    for (let y = 60; y < 108; y++) for (let k = 0; k < 4; k++) if (hash2(k, y >> 2, 314) > (y - 60) / 60) pc.set(268 + k, y, k > 1 ? HOT : FAR_PUFF[1]);
    // The sea of clouds
    for (const [y, r, lift, seed, n] of [[108, 9, 0.12, 321, 46], [119, 13, 0, 322, 40], [134, 17, -0.14, 323, 34], [150, 20, -0.26, 324, 30]]) {
      const list = Array.from({ length: n }, (_, i): [number, number, number] => [((i + hash2(i, 1, seed) * 0.8) / n) * 420, y + (hash2(i, 2, seed) - 0.5) * r * 0.7, r * (0.6 + hash2(i, 3, seed) * 0.7)]);
      puffs(pc, list, FAR_PUFF, { wrap: true, flat: 0.55, lift });
    }
    // What the sun leaves on them
    for (let y = 104; y < 150; y++) {
      const w = 34 + (y - 104) * 0.5;
      for (let x = Math.round(sx - w); x < sx + w; x++) if (haze(x / 9, y / 1.6, 325) > 0.52 + (Math.abs(x - sx) / w) * 0.3 && pc.alpha(x, y) > 0) pc.set(x, y, mix(pc.get(x, y), HOT, 0.55));
    }
  },
};

/** The colors of the sun of the far layer, and those of its bands. */
const SUNDISC = ramp('#fffbe0', '#fff0b4', '#ffdc86', '#ffbe68', '#ff9c5e', '#f87866');
const BANDS = ramp('#ffc070', '#f88e70', '#e06a86', '#c05a96');

/** A column with its flutes. `top` is where it ends; without a capital, it is broken there. */
function column(pc: PixelCanvas, x: number, top: number, base: number, w: number, r: Ramp, whole: boolean, seed = 1): void {
  for (let k = 0; k < w; k++) {
    const u = (k + 0.5) / w;
    const lit = 0.18 + 0.72 * Math.sin(clamp(u * 0.9 + 0.08) * Math.PI * 0.62);
    const from = whole ? top : top + Math.round(haze(k / 3, 2, seed) * w * 0.7);
    for (let y = from; y < base; y++) {
      const groove = w > 7 && k % 4 === 1 && y > top + 9 && y < base - 7;
      const drum = (y - top + seed * 5) % 31 === 30;
      pc.set(x + k, y, y === from && !whole ? r[0] : tone(r, clamp(lit - (groove ? 0.2 : 0) - (drum ? 0.24 : 0), 0, 0.99), x + k, y));
    }
  }
  const slab = (y: number, o: number, h: number) => {
    for (let k = -o; k < w + o; k++) for (let q = 0; q < h; q++) pc.set(x + k, y + q, q === 0 ? r[0] : q === h - 1 ? r[4] : r[k > w * 0.6 ? 1 : k > w * 0.25 ? 2 : 3]);
  };
  slab(base - 4, 2, 5);
  slab(base - 7, 1, 3);
  if (!whole) return;
  slab(top + 5, 1, 3);
  slab(top, 4, 4);
  for (const [cx, k] of [[x - 1, 3], [x + w, 1]]) {
    disc(pc, cx, top + 5, 3, r[k]);
    pc.set(cx, top + 5, r[5]);
  }
}

/** A chain from one point to another; links seen from the front and from the side. */
function links(pc: PixelCanvas, a: Pt, b: Pt, size: number, r: Ramp): void {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [ux, uy] = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const n = Math.round(len / (size * 1.5));
  for (let i = 0; i <= n; i++) {
    const [cx, cy] = [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n];
    const side = i % 2 === 1;
    for (let y = Math.floor(cy - size * 1.3); y <= cy + size * 1.3; y++) {
      for (let x = Math.floor(cx - size * 1.3); x <= cx + size * 1.3; x++) {
        const [p, q] = [(x - cx) * ux + (y - cy) * uy, -(x - cx) * uy + (y - cy) * ux];
        const o = Math.hypot(p / (size * 1.12), q / (side ? size * 0.3 : size * 0.72));
        if (o > 1 || (!side && Math.hypot(p / (size * 0.68), q / (size * 0.3)) < 1)) continue;
        const v = 0.5 + (x - cx) * (0.3 / size) - (y - cy) * (0.34 / size) + (o > 0.84 ? -0.12 : 0.08);
        pc.set(x, y, tone(r, clamp(v, 0, 0.99), x, y));
      }
    }
  }
}

const mid: Drawing = {
  w: 560,
  h: 170,
  frames: 1,
  paint: (pc) => {
    const r = MID_STONE;
    // The chains that hold the sky
    links(pc, [230, 22], [286, 158], 9, r);
    links(pc, [528, 20], [486, 156], 7, r);
    // Each one is tied to a star
    for (const [x, y, k] of [[228, 14, 12], [530, 12, 10]]) {
      const ray = (u: number): Pt[] => Array.from({ length: 16 }, (_, i): Pt => {
        const q = u * (i % 2 ? 0.34 : i % 4 ? 0.56 : 1);
        return [x + Math.cos((i / 16) * TAU) * q, y + Math.sin((i / 16) * TAU) * q];
      });
      fill(pc, shape(pc, [ray(k)]), (_x, _y, deep, sun) => (deep > 2.4 ? c('#ffe6b0') : sun > 0 ? c('#ffcf9a') : r[1]), r[4]);
    }
    // An arch, with one side that already fell
    for (let y = 18; y < 78; y++) {
      for (let x = 30; x < 166; x++) {
        const d = Math.hypot(x - 96, (y - 76) * 1.08);
        if (d < 42 || d > 57 || (x > 134 && y > 44 + haze(x / 4, 2, 331) * 12)) continue;
        const a = Math.atan2(76 - y, x - 96);
        const joint = Math.abs(((a / 0.29) % 1) - 0.5) > 0.45;
        pc.set(x, y, d > 55.4 ? r[x > 80 ? 0 : 2] : d < 43.6 ? r[x < 96 ? 1 : 5] : joint ? r[4] : tone(r, clamp(0.5 + (x - 96) * 0.004 - (d - 49) * -0.02, 0, 0.99), x, y));
      }
    }
    // Its key: a small sun
    disc(pc, 96, 27, 8, r[4]);
    disc(pc, 96, 27, 6.4, SUN, (_x, y) => (y > 1 ? r[2] : y > 0 ? r[0] : c('#ffd49a')));
    column(pc, 38, 72, 168, 17, r, true, 3);
    column(pc, 136, 96, 168, 17, r, false, 5);
    // A ring to measure the stars, half sunk
    const [gx, gy] = [404, 118];
    for (const [rx, ry, deg, w] of [[60, 60, 0, 5], [58, 20, -24, 3.4], [22, 57, 18, 3.4]]) {
      const [co, si] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
      for (let i = 0; i < 520; i++) {
        const a = (i / 520) * TAU;
        const [u, v] = [Math.cos(a) * rx, Math.sin(a) * ry];
        const [x, y] = [gx + u * co - v * si, gy + u * si + v * co];
        if (y > 168) continue;
        const lit = 0.56 + Math.cos(a) * 0.2 - Math.sin(a) * 0.26;
        for (let k = 0; k < w; k++) pc.set(Math.round(x - (Math.cos(a) * k)), Math.round(y - Math.sin(a) * k), k < 1 ? tone(r, clamp(lit + 0.24, 0, 0.99), 0, 0) : k > w - 1.2 ? r[4] : tone(r, clamp(lit, 0, 0.99), Math.round(x), Math.round(y)));
      }
    }
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      const [x, y] = [gx + Math.cos(a) * 65, gy + Math.sin(a) * 65];
      if (y < 160) disc(pc, x, y, i % 3 ? 2 : 4, i % 3 ? r[2] : r[1]);
    }
    disc(pc, gx, gy, 13, r[3], (x, y, d) => (d > 11.6 ? r[4] : x * 0.5 - y > 4 ? c('#ffd49a') : x * 0.5 - y > -4 ? r[1] : r[3]));
    // Columns alone
    column(pc, 318, 86, 168, 13, r, false, 8);
    column(pc, 192, 118, 168, 12, r, false, 4);
    column(pc, 500, 62, 168, 14, r, true, 6);
    // A stone that did not fall
    for (const [x, y, w, h] of [[150, 64, 22, 12], [324, 62, 15, 9], [336, 40, 9, 6]]) for (let q = 0; q < h; q++) for (let k = 0; k < w - (q > h * 0.6 ? 3 : 0); k++) pc.set(x + k + (q > h * 0.6 ? 2 : 0), y + q, q < 2 ? r[0] : q > h - 3 ? r[4] : r[k > w * 0.6 ? 1 : 3]);
    // Clouds that come up to the road
    for (const [y, rad, lift, seed, n] of [[150, 15, 0.02, 341, 40], [166, 18, -0.16, 342, 36]]) {
      const list = Array.from({ length: n }, (_, i): [number, number, number] => [((i + hash2(i, 1, seed) * 0.8) / n) * 560, y + (hash2(i, 2, seed) - 0.5) * rad * 0.9, rad * (0.6 + hash2(i, 3, seed) * 0.75)]);
      puffs(pc, list, MID_PUFF, { wrap: true, flat: 0.72, lift });
    }
    pc.rect(0, 166, 560, 4, MID_PUFF[4]);
  },
};

const ground: Drawing = {
  w: 192,
  h: 90,
  frames: 1,
  paint: (pc) => {
    pc.rect(0, 0, 192, 90, DEEP_PUFF[5]);
    // Clouds under the road, darker the deeper they are
    [[80, 15, -0.42, 351, 17], [62, 15, -0.26, 352, 17], [45, 14, -0.1, 353, 18], [31, 12, 0.06, 354, 20]].forEach(([y, rad, lift, seed, n]) => {
      const list = Array.from({ length: n }, (_, i): [number, number, number] => [((i + hash2(i, 1, seed) * 0.7) / n) * 192, y + (hash2(i, 2, seed) - 0.5) * 8, rad * (0.65 + hash2(i, 3, seed) * 0.6)]);
      puffs(pc, list, DEEP_PUFF, { wrap: true, lift, floor: 88 });
    });
    // The marble: blocks of different lengths, that end lower or higher
    const cuts = [0, 42, 74, 118, 150, 192];
    for (let i = 0; i < 5; i++) {
      const [x0, x1] = [cuts[i], cuts[i + 1]];
      const low = 24 + Math.floor(hash2(i, 1, 355) * 7);
      for (let x = x0; x < x1; x++) {
        const k = x - x0;
        // Broken corners below
        const end = low - Math.max(0, 5 - k) - Math.max(0, 6 - (x1 - 1 - x)) * (i % 2 ? 1 : 0.5) - Math.round(haze(x / 5, 4, 356) * 3);
        for (let y = 0; y <= end + 1; y++) {
          const vein = Math.abs(haze(x / 17 + y / 23, y / 9 + i * 7, 357) - 0.5) < 0.022;
          pc.set(x, y, y > end ? LINE
            : y === 0 ? WHITE
            : y === 1 ? MARBLE[0]
            : y === 2 ? MARBLE[1]
            : k === 0 ? MARBLE[4]
            : y === 5 || y === 10 ? c('#7a4460')
            : y > 5 && y < 10 ? GOLD[y === 6 ? 0 : y < 9 ? 1 + (hash2(x >> 2, i, 358) > 0.86 ? 1 : 0) : 2]
            : y === 11 ? MARBLE[4]
            : y < 5 ? (k === 1 ? MARBLE[0] : MARBLE[y === 4 ? 2 : 1])
            : y > end - 3 ? MARBLE[4]
            : vein ? MARBLE[4]
            : tone(MARBLE, clamp(0.68 - (y - 11) * 0.02 + (k < 2 ? 0.16 : x1 - x < 3 ? -0.18 : 0), 0, 0.9), x, y));
        }
      }
    }
  },
};

/** Marble carved into a shape, with the light on its edges. */
function carved(pc: PixelCanvas, pts: Pt[], o: { flat?: number; edge?: number; r?: Ramp; line?: RGBA | null; veins?: number } = {}): void {
  const { flat = 0.64, edge = 2, r = MARBLE, veins = 0 } = o;
  fill(pc, shape(pc, [pts]), (x, y, deep, sun) => {
    if (veins && deep > edge && Math.abs(haze(x / 11 + y / 17, y / 8, veins) - 0.5) < 0.03) return r[3];
    return tone(r, clamp(flat + (deep < edge ? sun * 0.4 : 0), 0, 0.99), x, y);
  }, o.line === undefined ? LINE : o.line);
}

/** A crack with light inside. */
function split(pc: PixelCanvas, pts: Pt[], hot = false): void {
  for (let i = 0; i < pts.length - 1; i++) {
    const [[x0, y0], [x1, y1]] = [pts[i], pts[i + 1]];
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let k = 0; k <= n; k++) {
      const [x, y] = [Math.round(x0 + ((x1 - x0) * k) / n), Math.round(y0 + ((y1 - y0) * k) / n)];
      if (pc.alpha(x, y) === 0) continue;
      pc.set(x, y, hot ? HOT : MARBLE[5]);
      if (pc.alpha(x + 1, y) > 0) pc.set(x + 1, y, hot ? EMBER : MARBLE[0]);
      if (hot && pc.alpha(x - 1, y) > 0) pc.set(x - 1, y, c('#a03c6c'));
    }
  }
}

const rock: Drawing = {
  w: 28,
  h: 24,
  frames: 2,
  paint: (pc, n) => {
    // The capital of a column, on its side: a neck with flutes, two scrolls and a slab
    carved(pc, [[3, 22], [5, 12], [22, 12], [24, 22]], { flat: 0.44 });
    for (const x of [8, 12, 16, 20]) pc.rect(x, 14, 1, 8, MARBLE[4]);
    for (const [x, k] of [[6, 1], [21, 0]]) {
      disc(pc, x, 11, 5.4, LINE);
      disc(pc, x, 11, 4.6, MARBLE[1], (u, v, d) => (d > 3.6 ? MARBLE[u - v > 0 ? 0 : 2 + k] : d > 2.4 ? MARBLE[4] : d > 1.2 ? MARBLE[1] : GOLD[1]));
    }
    carved(pc, [[2, 7], [4, 3], [15, 2], [18, 5], [21, 2.4], [26, 4], [26, 7]], { flat: 0.76, edge: 1.4 });
    pc.rect(9, 9, 10, 1, GOLD[1]);
    pc.rect(9, 10, 10, 1, GOLD[3]);
    if (n) {
      split(pc, [[17, 2], [13, 8], [16, 13], [12, 22]], true);
      split(pc, [[13, 8], [7, 13], [6, 20]], true);
      split(pc, [[16, 13], [22, 18]], true);
    }
    pc.outline(INK);
  },
};

const wall: Drawing = {
  w: 28,
  h: 66,
  frames: 2,
  paint: (pc, n) => {
    carved(pc, [[2, 65], [2, 12], [7, 4], [14, 1], [21, 4], [26, 12], [26, 65]], { flat: 0.7, edge: 2.4, veins: 361 });
    // The panel, and on it a sun that sets over three waves
    carved(pc, [[6, 61], [6, 15], [10, 8], [14, 6.5], [18, 8], [22, 15], [22, 61]], { flat: 0.4, edge: 1.2, line: MARBLE[4] });
    for (let i = 0; i < 7; i++) {
      const a = Math.PI + (i / 6) * Math.PI;
      pc.line(Math.round(14 + Math.cos(a) * 6.4), Math.round(25 + Math.sin(a) * 6.4), Math.round(14 + Math.cos(a) * 8), Math.round(25 + Math.sin(a) * 10), GOLD[i > 2 ? 1 : 2]);
    }
    disc(pc, 14, 25, 5, GOLD[1], (x, y, d) => (y > 0 ? null : d > 4 ? GOLD[3] : x > -1 ? GOLD[0] : GOLD[2]));
    for (let q = 0; q < 3; q++) for (let x = 7; x < 22; x++) pc.rect(x, 27 + q * 4 + Math.round(Math.sin(x * 0.85 + q * 2)), 1, 1, q ? MARBLE[1] : GOLD[2]);
    for (let y = 41; y < 60; y += 1) if (y % 6 !== 0) for (const x of [9, 10, 13, 14, 17, 18]) pc.set(x, y, x % 2 ? MARBLE[4] : MARBLE[1]);
    // The lock
    disc(pc, 14, 44, 3.4, LINE);
    disc(pc, 14, 44, 2.4, GOLD[1]);
    pc.set(14, 44, LINE);
    split(pc, [[24, 9], [19, 17], [22, 26], [16, 34]], !!n);
    split(pc, [[3, 48], [9, 43], [8, 54], [13, 64]], !!n);
    if (n) {
      split(pc, [[16, 34], [9, 38], [9, 43]], true);
      split(pc, [[16, 34], [23, 42], [19, 52], [24, 60]], true);
      split(pc, [[19, 17], [10, 14], [4, 22]], true);
      for (const [x, y] of [[24, 27], [25, 28], [24, 28], [3, 34], [3, 35], [2, 35], [4, 34]]) pc.set(x, y, LINE);
    }
    pc.outline(INK);
  },
};

const beam: Drawing = {
  w: 24,
  h: 40,
  frames: 1,
  paint: (pc) => {
    for (let x = 0; x < 24; x++) {
      const seam = x === 0;
      for (let y = 0; y < 31; y++) {
        const k =
          y === 0 || y === 30 ? INK
          : y < 3 ? MARBLE[0]
          : y === 3 ? MARBLE[3]
          : y === 4 ? LINE
          : y < 21 ? (seam ? MARBLE[5] : x === 1 ? MARBLE[0] : y === 5 ? MARBLE[3] : y > 18 ? MARBLE[3] : tone(MARBLE, 0.62 - y * 0.008, x, y))
          : y === 21 ? LINE
          : y < 24 ? GOLD[y === 22 ? 0 : 1]
          : y < 26 ? GOLD[2]
          : y === 26 ? GOLD[4]
          : MARBLE[y === 27 ? 1 : 4];
        pc.set(x, y, k);
      }
    }
    // A star on each block
    fill(pc, shape(pc, [Array.from({ length: 16 }, (_, i): Pt => [12.5 + Math.cos((i / 16) * TAU) * (i % 2 ? 2.6 : i % 4 ? 4.6 : 6.6), 12.5 + Math.sin((i / 16) * TAU) * (i % 2 ? 2.6 : i % 4 ? 4.6 : 6.6)])]), (_x, _y, _d, sun) => GOLD[sun > 0.3 ? 0 : sun > -0.3 ? 1 : 3], MARBLE[5]);
    // Stars that hang, all of them at the same height
    for (const x of [6, 18]) {
      pc.rect(x, 31, 1, 2, GOLD[3]);
      for (const [u, v] of [[0, -3], [0, 3], [-3, 0], [3, 0], [0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]]) for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (pc.alpha(x + u + p, 35 + v + q) === 0) pc.set(x + u + p, 35 + v + q, INK);
      for (let k = -3; k <= 3; k++) {
        pc.set(x + k, 35, Math.abs(k) < 2 ? WHITE : HOT);
        pc.set(x, 35 + k, Math.abs(k) < 2 ? WHITE : SUN);
      }
      for (const [u, v] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) pc.set(x + u, 35 + v, SUN);
    }
  },
};

const plat: Drawing = {
  w: 24,
  h: 14,
  frames: 1,
  paint: (pc) => {
    puffs(pc, [[2, 8, 5], [9, 8, 5.4], [16, 8.4, 5], [21, 8, 4.6]], PUFF, { wrap: true, lift: -0.06, floor: 13 });
    // Dark line under the clouds
    const mark: number[] = [];
    pc.edges(7, 14, mark);
    pc.drawEdges(mark, INK);
    for (let x = 0; x < 24; x++) {
      const seam = x === 0;
      [WHITE, MARBLE[0], seam ? MARBLE[4] : MARBLE[1], seam ? MARBLE[4] : MARBLE[2], GOLD[1], GOLD[2], LINE].forEach((k, y) => pc.set(x, y, k));
    }
  },
};

const weak: Drawing = {
  w: 24,
  h: 14,
  frames: 1,
  paint: (pc) => {
    // Glass made of cloud: thin, with holes, and it drips
    const [a, b, d, e] = ['#ffffff', '#c4f0ff', '#86c4f4', '#5a84d4'].map((k) => c(k));
    for (let x = 0; x < 24; x++) {
      const low = 4 + Math.round(haze(x / 4, 1, 371, 6) * 3);
      for (let y = 0; y <= low; y++) pc.set(x, y, y === 0 ? a : y === low ? INK : (x + y * 2) % 12 < 2 ? a : (x + y * 2) % 12 < 5 ? b : y > low - 2 ? e : d);
    }
    for (const [x, y] of [[5, 1], [6, 2], [5, 3], [6, 4], [7, 2], [8, 3], [9, 3], [15, 1], [15, 2], [16, 3], [17, 3], [18, 4], [14, 3], [21, 1], [20, 2], [21, 3]]) pc.set(x, y, c('#30509c'));
    for (const [x, y] of [[3, 9], [11, 8], [12, 11], [18, 9]]) {
      pc.set(x, y, b);
      pc.set(x, y + 1, d);
    }
  },
};

const spring: Drawing = {
  w: 34,
  h: 28,
  frames: 2,
  paint: (pc, n) => {
    if (n) {
      // It stretches, and the ring goes up with whoever jumps
      ring(pc, 17, 9, 13, 3, 3, false);
      puffs(pc, [[17, 23, 8], [11, 24, 6], [23, 24, 6], [16, 16, 7], [19, 11, 6], [15, 9, 5], [18, 6, 4.4]], PUFF, { flat: 1, lift: 0.06, floor: 27 });
      ring(pc, 17, 9, 13, 3, 3, true);
      for (const [x, y, h] of [[4, 17, 7], [29, 17, 7], [8, 21, 4], [25, 21, 4]]) pc.rect(x, y, 1, h, HOT);
    } else {
      puffs(pc, [[10, 17, 6], [24, 17, 6], [17, 15, 7.4], [6, 23, 4.4], [28, 23, 4.4], [12, 23, 5], [22, 23, 5], [17, 23, 5.4]], PUFF, { lift: 0.06, floor: 27 });
      ring(pc, 17, 17, 14, 3.4, 3, true);
      // An arrow of light, that says up
      for (let k = 0; k < 4; k++) for (const x of [17 - k, 17 + k]) {
        pc.set(x, 11 + k, EMBER);
        pc.set(x, 12 + k, ROSE);
      }
    }
    pc.outline(INK);
  },
};

const critter: Drawing = {
  w: 32,
  h: 30,
  frames: 3,
  paint: (pc, n) => {
    const hit = n === 2;
    const [cx, cy] = [16 + (hit ? 1 : 0), 13 + (n === 1 ? -1 : 0) + (hit ? 1 : 0)];
    // Two legs with shoes of gold
    const foot = hit ? [[10, 28], [23, 27]] : n === 0 ? [[9, 28], [21, 28]] : [[13, 28], [18, 26]];
    foot.forEach(([x, y], i) => {
      for (const o of [0, 1]) pc.line(cx - 2 + i * 6 + o, cy + 8, x + 1 + o, y - 2, i ? NIGHT[2] : NIGHT[1]);
      pc.rect(x - 3, y - 2, 6, 3, GOLD[1]);
      pc.rect(x - 1, y - 3, 4, 1, GOLD[2]);
      pc.rect(x - 3, y, 6, 1, GOLD[3]);
    });
    // The moon: thin as paper, with a nose and a bad mood
    fill(pc, shape(pc, [curve([[cx + 1, cy - 10], [cx + 8, cy - 6], [cx + 11, cy + 1], [cx + 8, cy + 8], [cx, cy + 11], [cx - 9, cy + 9], [cx - 3, cy + 6.4], [cx - 1, cy + 3], [cx - 6, cy + 1.4], [cx - 1.6, cy - 2], [cx - 2, cy - 6], [cx - 8, cy - 9]], 4)]),
      (x, _y, deep, sun) => (deep < 1.8 && sun > 0 ? WHITE : deep < 2 && sun < -0.3 ? c('#a8a0e8') : x > cx + 6 ? c('#d8d4ff') : c('#fff4d8')));
    disc(pc, cx + 6, cy + 4, 1.4, c('#c8c0f4'));
    disc(pc, cx + 6, cy - 4, 1, c('#c8c0f4'));
    if (hit) for (const k of [-1, 0, 1]) {
      pc.set(cx + 2 + k, cy - 3 + k, INK);
      pc.set(cx + 2 + k, cy - 3 - k, INK);
    } else {
      pc.rect(cx + 1, cy - 4, 2, 3, INK);
      pc.set(cx + 1, cy - 4, ROSE);
      for (const [x, y] of [[0, -6], [1, -6], [2, -7], [3, -7]]) pc.set(cx + x, cy + y - 0, NIGHT[3]);
    }
    for (const [x, y] of hit ? [[0, 6], [1, 5], [2, 6], [3, 5]] : [[0, 6], [1, 5], [2, 5], [3, 6]]) pc.set(cx + x, cy + y, c('#7a3a7c'));
    pc.outline(INK);
  },
};

const PLUM = c('#33265e');
const deco: Drawing = {
  w: 64,
  h: 84,
  frames: 4,
  paint: (pc, n) => {
    const r = ramp('#fbe4ec', '#dcc0e2', '#b69ad2', '#8f78ba', '#6a58a0', '#4a3f84');
    if (n === 0) {
      // A broken column, with a vine whose flowers are stars
      column(pc, 22, 22, 82, 20, r, false, 9);
      carved(pc, [[44, 82], [46, 72], [56, 70], [60, 75], [59, 82]], { r, flat: 0.5, line: PLUM });
      const at = (y: number): number => 32 + Math.sin(y * 0.15) * 12;
      const front = (y: number): boolean => Math.cos(y * 0.15) > -0.1;
      const leaf = (x: number, y: number, d: number) => {
        for (let k = 0; k < 5; k++) pc.rect(x + d * k, y - (k === 0 || k === 4 ? 0 : 1), 1, k === 0 || k === 4 ? 1 : 3, k < 3 ? c('#4fa8a8') : c('#96e4cc'));
      };
      for (let y = 25; y < 80; y++) {
        if (!front(y)) continue;
        for (let k = 0; k < 2; k++) pc.set(Math.round(at(y + k / 2)), y, c('#2c6a84'));
        pc.rect(at(y) - 1, y + 1, 3, 1, c('#2c6a84'));
      }
      for (let y = 25; y < 80; y += 4) if (front(y)) leaf(Math.round(at(y)), y + (y % 8 ? 2 : -2), y % 8 ? -1 : 1);
      for (const y of [30, 45, 68, 76]) if (front(y)) {
        const x = Math.round(at(y));
        for (const [u, v] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) pc.set(x + u, y + v, SUN);
        star(pc, x, y, 2, HOT);
      }
    } else if (n === 1) {
      // Somebody of stone, under a veil, who offers a star
      carved(pc, [[12, 83], [13, 74], [51, 74], [52, 83]], { r, flat: 0.5, line: PLUM });
      carved(pc, curve([[34, 12], [42, 15], [46, 26], [45, 38], [52, 54], [54, 74], [16, 74], [20, 56], [26, 42], [25, 24], [28, 15]]), { r, flat: 0.52, edge: 4, line: PLUM });
      // The folds of the veil
      for (const [a, b, d, e] of [[30, 34, 22, 73], [35, 40, 31, 73], [40, 38, 41, 73], [43, 42, 49, 72]]) {
        pc.line(a, b, d, e, r[4]);
        pc.line(a + 1, b, d + 1, e, r[0]);
      }
      // The face that is not there, and the hands
      carved(pc, curve([[29, 19], [35, 18], [37, 26], [33, 34], [28, 30], [27, 23]]), { r, flat: 0.12, edge: 1, line: PLUM });
      carved(pc, curve([[36, 42], [26, 46], [13, 43], [12, 47], [24, 53], [38, 50]]), { r, flat: 0.72, line: PLUM });
      star(pc, 13, 36, 2);
      for (const [u, v] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) pc.set(13 + u, 36 + v, SUN);
      for (const [u, v] of [[0, 4], [0, -4], [4, 0], [-4, 0]]) pc.set(13 + u, 36 + v, SUN);
    } else if (n === 2) {
      // Rings of gold that turn around a small night
      carved(pc, [[18, 83], [21, 77], [27, 74], [29, 62], [35, 62], [37, 74], [43, 77], [46, 83]], { r, flat: 0.55, line: PLUM });
      const hoop = (rx: number, ry: number, deg: number, front: boolean) => {
        const [co, si] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
        for (let i = 0; i < 180; i++) {
          const a = (front ? 0 : Math.PI) + (i / 180) * Math.PI;
          const [u, v] = [Math.cos(a) * rx, Math.sin(a) * ry];
          const [x, y] = [Math.round(32 + u * co - v * si), Math.round(37 + u * si + v * co)];
          pc.rect(x, y, 2, 2, GOLD[front ? (u * co > 0 ? 1 : 2) : 4]);
        }
      };
      hoop(26, 8, -24, false);
      hoop(25, 9, 58, false);
      disc(pc, 32, 37, 11, PLUM);
      disc(pc, 32, 37, 10, NIGHT[2], (x, y, d) => (d > 8.2 && x - y > 3 ? (x - y > 8 ? SUN : ROSE) : night(x + 40, y + 40, 381, 0.1)));
      star(pc, 29, 35, 1);
      star(pc, 35, 41, 0);
      hoop(26, 8, -24, true);
      hoop(25, 9, 58, true);
      disc(pc, 55, 25, 3, HOT);
      disc(pc, 21, 14, 2.4, c('#b8d8ff'));
    } else {
      // A tree of silver that grew against the wind, with evening in its leaves
      const wood = ramp('#f4e8ff', '#c8b8ec', '#9484cc', '#6858a4', '#483a80', '#33265e');
      const limb2 = (pts: Pt[], w: number[]) => fill(pc, shape(pc, [tube(pts, w, 5)]), (x, y, deep, sun) => tone(wood, clamp(0.45 + (deep < 2 ? sun * 0.4 : 0), 0, 0.99), x, y), PLUM);
      limb2([[42, 82], [41, 66], [34, 50], [36, 34]], [5.6, 3.8, 3.2, 1.6]);
      limb2([[36, 54], [26, 44], [16, 42]], [2.6, 2, 1]);
      limb2([[37, 48], [46, 38], [50, 30]], [2.4, 1.8, 1]);
      limb2([[41, 80], [32, 82]], [2.6, 1]);
      limb2([[43, 80], [54, 82]], [2.6, 1]);
      puffs(pc, [[36, 22, 11], [24, 26, 9], [14, 36, 8], [46, 22, 9], [51, 28, 7], [30, 14, 8], [8, 40, 5], [22, 38, 6]], PUFF, { lift: -0.02 });
      for (const [x, y] of [[8, 54], [17, 60], [26, 68], [12, 72], [52, 48]]) {
        pc.rect(x, y, 2, 1, PUFF[2]);
        pc.set(x + 1, y - 1, PUFF[1]);
      }
    }
    pc.outline(PLUM);
  },
};

const beacon: Drawing = {
  w: 34,
  h: 60,
  frames: 2,
  paint: (pc, n) => {
    if (n) {
      const fire = (k: number, dy: number): Pt[] => curve(([[17, -3], [21, 6], [26, 11], [25, 21], [17, 26], [9, 21], [8, 12], [12, 9], [13, 3]] as Pt[]).map(([x, y]): Pt => [17 + (x - 17) * k, 26 + (y - 26) * k * 0.88 + dy]), 4);
      fill(pc, shape(pc, [fire(1, 0)]), (_x, _y, deep) => (deep < 1.4 ? ROSE : deep < 2.8 ? SUN : HOT), null);
      fill(pc, shape(pc, [fire(0.62, 0)]), () => WHITE, null);
      star(pc, 5, 8, 1);
      star(pc, 29, 5, 1);
    }
    // The bowl
    carved(pc, curve([[4, 24], [30, 24], [27, 32], [20, 36], [14, 36], [7, 32]], 4), { flat: 0.62 });
    gold(pc, [[[2.5, 21.5], [31.5, 21.5], [30, 26], [4, 26]]], { edge: 1.4 });
    if (!n) for (let x = 7; x < 27; x++) pc.rect(x, 20 - (hash2(x >> 1, 1, 391) > 0.5 ? 1 : 0), 1, 2, NIGHT[x % 4 ? 3 : 1]);
    // The foot
    carved(pc, [[14, 35], [20, 35], [21, 52], [13, 52]], { flat: 0.6 });
    gold(pc, [[[11.5, 39], [22.5, 39], [22.5, 42.6], [11.5, 42.6]]], { edge: 1.2 });
    carved(pc, [[6, 59], [9, 51], [25, 51], [28, 59]], { flat: 0.66 });
    disc(pc, 17, 30, 2.4, n ? WHITE : MARBLE[4]);
    if (n) pc.set(17, 30, SUN);
    pc.outline(INK);
  },
};

const trap: Drawing = {
  w: 104,
  h: 112,
  frames: 2,
  paint: (pc, n) => {
    const sprung = n === 1;
    const [cx, cy, R] = [52, 38, 34];
    if (sprung) {
      // Bars of the last light close the way
      for (let i = 0; i < 6; i++) {
        const x = 26 + i * 9;
        for (let y = 60; y < 111; y++) for (let k = 0; k < 6; k++) pc.set(x + k, y, k === 0 || k === 5 ? EMBER : k === 1 || k === 4 ? SUN : WHITE);
      }
    }
    // Two pillars
    for (const x of [6, 82]) {
      column(pc, x, 52, 108, 16, MARBLE, true, x);
      carved(pc, [[x - 4, 111], [x - 3, 105], [x + 19, 105], [x + 20, 111]], { flat: 0.6 });
      gold(pc, [[[x - 1, 84], [x + 17, 84], [x + 17, 88], [x - 1, 88]]], { edge: 1.3 });
    }
    // The dial: marble with a ring of gold and its hours
    disc(pc, cx, cy, R + 2, LINE);
    disc(pc, cx, cy, R + 1, GOLD[1], (x, y, d) => {
      const lit = (x * 0.62 - y * 0.78) / R;
      if (d > R - 3) return tone(GOLD, clamp(0.55 + lit * 0.42 + (d > R - 0.5 ? 0.1 : 0), 0, 0.99), x + cx, y + cy);
      if (d > R - 4) return LINE;
      const a = ((Math.atan2(y, x) / TAU + 1) % 1) * 12;
      const f = Math.abs(a - Math.round(a));
      if (d > R - 11 && f * d < 0.95) return Math.round(a) % 3 ? MARBLE[4] : GOLD[2];
      if (Math.abs(d - (R - 13)) < 0.6) return GOLD[2];
      if (d < R - 13) return y > 7 ? (y % 4 < 2 ? NIGHT[1] : NIGHT[2]) : y > 6 ? HOT : hash2(x + 50, y + 50, 393) > 0.97 ? WHITE : tone(NIGHT, clamp(0.3 + y * 0.03 + (sprung ? 0.2 : 0), 0, 0.99), x + cx, y + cy);
      return tone(MARBLE, clamp(0.74 + lit * 0.24, 0, 0.99), x + cx, y + cy);
    });
    // The sun that waits in the middle of it
    disc(pc, cx, cy + 6, sprung ? 13 : 9, SUN, (x, y, d) => (y > 0 ? null : d > (sprung ? 11 : 7.4) ? EMBER : d > (sprung ? 8 : 4.5) ? SUN : sprung ? WHITE : HOT));
    // The needle: up while it waits, and down like a sword once it closes
    if (!sprung) gold(pc, [[[cx - 3, cy + 8], [cx - 5, cy + 2], [cx + 23, cy - 26], [cx + 3, cy + 7]]], { edge: 1.6 });
    else {
      gold(pc, [[[cx - 7, cy + 4], [cx + 7, cy + 4], [cx + 5, 88], [cx, 110], [cx - 5, 88]]], { edge: 2.4 });
      pc.rect(cx, cy + 10, 1, 58, WHITE);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU + 0.26;
        const [x, y] = [Math.round(cx + Math.cos(a) * 28), Math.round(cy + Math.sin(a) * 28)];
        star(pc, x, y, 1, HOT);
      }
    }
    disc(pc, cx, cy + 6, 4, LINE);
    disc(pc, cx, cy + 6, 3, sprung ? WHITE : GOLD[0]);
    pc.outline(INK);
  },
};

const land: LandArt = {
  top: '#140f3c',
  bottom: '#4a2a78',
  sky,
  far,
  mid,
  ground,
  rock,
  wall,
  beam,
  plat,
  weak,
  spring,
  critter,
  deco,
  beacon,
  trap,
  air: { colors: ['#fff2b8', '#ffcc58', '#ffffff', '#c8b0ff'], vx: -0.25, vy: 0.12, size: 2, glow: true },
};

// ------------------------------------------------------------------ standing, for the last battle

const bust: GiantArt['bust'] = {
  w: 172,
  h: 194,
  frames: 3,
  pivot: [138, 104],
  tip: [30, 106],
  paint: (pc, n) => {
    const mood = n as Mood;
    const [hx, hy, deg] = ([[70, 67, 6], [66, 68, 12], [80, 65, -12]] as const)[n];
    halo(pc, hx + 17, hy - 15, 34, mood, -1);
    // The far shoulder, and the neck
    glass(pc, [curve([[14, 104], [22, 90], [44, 86], [62, 98], [58, 124], [38, 134], [18, 124]])], { rim: 7, seed: 111, lift: -0.06 });
    glass(pc, [tube([[96, 116], [94, 96], [hx + 14, hy + 10]], [20, 15, 17])], { rim: 6, seed: 112 });
    // Chest, waist, and the plates over them
    glass(pc, [curve([[20, 112], [50, 98], [92, 102], [134, 90], [154, 106], [148, 138], [132, 164], [134, 193], [44, 193], [40, 166], [24, 140]], 8)], { rim: 10, seed: 114, stars: 13 });
    glass(pc, [curve([[52, 142], [82, 150], [120, 140], [130, 156], [122, 193], [52, 193], [46, 164]])], { rim: 6, seed: 115, lift: 0.04, stars: 12 });
    glass(pc, [curve([[82, 112], [112, 104], [136, 112], [140, 132], [122, 146], [94, 148], [80, 138]])], { rim: 8, seed: 116, lift: 0.1, stars: 12 });
    glass(pc, [curve([[28, 116], [52, 106], [76, 112], [78, 138], [62, 147], [40, 142], [28, 130]])], { rim: 8, seed: 117, lift: 0.1, stars: 11 });
    figure(pc, [[98, 158], [110, 168], [104, 180], [88, 176], [72, 164], [62, 174]], [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5]]);
    // Collar of gold, broken on one side, with the sun that sets
    gold(pc, [tube([[34, 100], [54, 116], [78, 124]], [2.4, 4.6, 5.2])], { edge: 1.8 });
    gold(pc, [tube([[88, 124], [108, 116], [122, 100]], [5, 4.6, 3])], { edge: 1.8 });
    disc(pc, 80, 127, 15, LINE);
    disc(pc, 80, 127, 14, GOLD[2], (x, y, d) => (d > 11.4 ? GOLD[x - y > 4 ? 0 : x - y > -6 ? 2 : 4] : d > 10.6 ? LINE : y > 4 ? (y < 5 ? EMBER : NIGHT[y > 7 ? 5 : 3]) : y > 3 ? HOT : d < 5.5 ? WHITE : d < 8 ? (n === 1 ? WHITE : SUN) : n === 1 ? HOT : EMBER));
    // The near shoulder, where the arm hangs
    glass(pc, [curve([[112, 98], [130, 84], [152, 88], [163, 106], [158, 128], [140, 136], [120, 126]])], { rim: 9, seed: 118, lift: 0.08, stars: 12 });
    const lift = n === 1 ? -7 : n === 2 ? 6 : 0;
    locks(pc, [
      { pts: [[hx + 12, hy + 8], [hx + 34, hy + 14], [hx + 52, hy + 8 + lift], [hx + 74, hy + 16 + lift]], r: [9, 8, 6, 0.8], lift: -0.16 },
      { pts: [[hx + 8, hy - 26], [hx + 32, hy - 26], [hx + 54, hy - 10 + lift], [hx + 82, hy - 12 + lift]], r: [10, 9, 7, 0.8] },
      { pts: [[hx + 12, hy - 10], [hx + 34, hy - 6], [hx + 52, hy + 8 + lift], [hx + 72, hy + 30 + lift]], r: [10, 9, 6, 0.8], lift: -0.06 },
      { pts: [[hx - 2, hy - 42], [hx + 20, hy - 42], [hx + 42, hy - 28 + lift], [hx + 72, hy - 32 + lift]], r: [6, 9, 7, 0.8], lift: 0.04 },
      { pts: [[hx + 10, hy - 34], [hx + 26, hy - 20], [hx + 34, hy + 2], [hx + 50, hy + 34 + lift]], r: [8, 9, 7, 0.8], lift: 0.06 },
    ], [hx, hy - 20], 92);
    mask(pc, hx, hy, deg, 1, -1, mood);
    // It rises from the clouds
    puffs(pc, drift([[30, 188, 9], [58, 182, 13], [92, 186, 15], [124, 182, 13], [146, 190, 8]], 119), PUFF);
    pc.outline(INK);
  },
};

const palm: GiantArt['hand'] = {
  w: 92,
  h: 80,
  frames: 2,
  pivot: [78, 48],
  tip: [78, 48],
  paint: (pc, n) => {
    if (n === 0) {
      // Open, about to fall on somebody
      finger(pc, [[52, 36], [56, 22], [50, 10], [40, 3]], 5.8, 121, { lift: -0.04 });
      glass(pc, [curve([[88, 40], [88, 56], [74, 58], [58, 66], [42, 62], [36, 48], [42, 34], [58, 30], [74, 38]])], { rim: 6, seed: 122, stars: 9 });
      finger(pc, [[48, 38], [42, 24], [32, 14], [19, 10]], 6.2, 123, { ring: 0.8 });
      finger(pc, [[42, 44], [30, 34], [18, 28], [6, 30]], 6.2, 124);
      finger(pc, [[40, 52], [27, 48], [16, 48], [6, 55]], 6, 125);
      finger(pc, [[56, 58], [46, 70], [32, 73], [20, 68]], 6.4, 126);
    } else {
      glass(pc, [curve([[88, 40], [88, 56], [72, 60], [52, 72], [28, 70], [16, 56], [16, 36], [30, 22], [54, 22], [72, 36]])], { rim: 7, seed: 131 });
      // Knuckles first
      [[30, 27, 7.4], [28, 40, 7.8], [29, 53, 7.6], [33, 65, 6.6]].forEach(([x, y, r], i) => {
        glass(pc, [curve([[x + 18, y - r], [x + 20, y], [x + 18, y + r], [x + 2, y + r], [x - 1, y], [x + 2, y - r]])], { rim: r * 0.8, seed: 132 + i, lift: 0.06, stars: 0 });
        glass(pc, [curve([[x + 4, y - r], [x + 6, y], [x + 4, y + r], [x - 12, y + r * 0.9], [x - 18, y], [x - 12, y - r * 0.9]])], { rim: r * 0.9, seed: 136 + i, lift: 0.14, stars: 0 });
      });
      finger(pc, [[62, 34], [52, 48], [38, 54], [22, 48]], 6.6, 141, { ring: 1.4 });
    }
    // The bracelet, standing
    gold(pc, [curve([[70, 36], [73, 48], [70, 61], [77, 62], [81, 60], [84, 48], [81, 37], [77, 35]], 4)], { edge: 1.6 });
    disc(pc, 77, 49, 4, LINE);
    disc(pc, 77, 49, 3, HOT, (u, v) => (v > 0.5 ? ROSE : u > 0 ? WHITE : HOT));
    pc.outline(INK);
  },
};

const giant: GiantArt = { bust, upper, fore, hand: palm };

export const OCASO: RealmArt = { titan, land, giant };
