// ============================================================================
// OSARIO, What the Desert Kept, and the Glass Dunes.
// Bones that never belonged to the same animal, tied with the ropes of the
// caravans it ate. The sand holds it up, and never stops leaving it.
// ============================================================================

import { hash2, mix, PixelCanvas, type RGBA } from '../../sprites/pixels';
import { BAYER, c, noise1, sky, TAU } from '../../sprites/stageKit';
import { around, INK, noise2, repeat, stain, type Clay, type LandArt, type Pt, type RealmArt, type TitanArt } from './kit';

// ------------------------------------------------------------------- colors

const tones = (...k: string[]): Clay => k.map((s) => c(s)) as Clay;
const BONE = tones('#fff8e2', '#f6d9a6', '#d99f74', '#93565f', '#4d2947');
const FARBONE = tones('#e0b088', '#b87c68', '#8a5160', '#5a3150', '#35193a');
const HORN = tones('#ffcf8e', '#c97a4c', '#8b4448', '#552a44', '#2d1631');
const SAND = tones('#fff0a0', '#ffc94f', '#ea9434', '#b05a34', '#6a2f3c');
const ROPE = tones('#f3cf86', '#c98d4c', '#935a3a', '#5c3238', '#341a2e');
const SAILCLOTH = tones('#fff0cc', '#f0c890', '#c08868', '#824c56', '#4a2844');
const RED = tones('#ff8a6a', '#e2414c', '#b0243f', '#741838', '#420f2c');
const BLUE = tones('#8fa8e8', '#4f62b8', '#36408c', '#262865', '#18163f');
const WOOD = tones('#e0a068', '#a86844', '#74403a', '#4a2734', '#2a1526');
const CLAYPOT = tones('#ffc08a', '#dc7a4c', '#a84a3c', '#6c2b38', '#3c182c');
const BRASS = tones('#fff2a8', '#f2b93c', '#b87a2c', '#74442e', '#3e2228');
const GLASS = tones('#f2fff8', '#9df5e4', '#3fc9c6', '#1d8597', '#134a66');
const [FIRE_W, FIRE_L, FIRE, FIRE_D, FIRE_N] = ['#f4fff6', '#a0ffe6', '#2fe0cf', '#128b9c', '#0f4560'].map((k) => c(k));
const [HOLLOW, PIT, SEAM] = ['#3a1a3c', '#1d0c24', '#2b1230'].map((k) => c(k));
const FARHORN = HORN.map((k) => mix(k, HOLLOW, 0.4)) as Clay;
const DEEPBONE = FARBONE.map((k) => mix(k, HOLLOW, 0.5)) as Clay;

// ------------------------------------------------------------------ brushes

/** Light from the upper right and towards us, and a tone for it. No dithering: bones are read by their planes. */
const [LX, LY, LZ] = [0.45, -0.62, 0.64];
const shadeOf = (nx: number, ny: number, nz: number) => 0.53 + 0.58 * (nx * LX + ny * LY + nz * LZ - 0.36);
const tone = (t: Clay, light: number): RGBA => t[light > 0.79 ? 0 : light > 0.57 ? 1 : light > 0.36 ? 2 : light > 0.17 ? 3 : 4];
const soft = (t: Clay, light: number, x: number, y: number): RGBA => tone(t, light + ((BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16 - 0.5) * 0.16);

/** A canvas that knows which part of it was painted, to put an outline around each piece without reading it all. */
class Sheet extends PixelCanvas {
  x0 = 1e9;
  y0 = 1e9;
  x1 = -1;
  y1 = -1;
  set(x: number, y: number, k: RGBA): void {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    if (x < this.x0) this.x0 = x;
    if (x > this.x1) this.x1 = x;
    if (y < this.y0) this.y0 = y;
    if (y > this.y1) this.y1 = y;
    super.set(x, y, k);
  }
  rect(x: number, y: number, w: number, h: number, k: RGBA): void {
    for (let yy = Math.round(y); yy < Math.round(y + h); yy++) for (let xx = Math.round(x); xx < Math.round(x + w); xx++) this.set(xx, yy, k);
  }
}
let spare: Sheet | null = null;

/** Paints a piece apart, draws a line around it and puts it over the rest: this is what keeps the bones from melting together. */
function part(pc: PixelCanvas, draw: (s: PixelCanvas) => void, line: RGBA = SEAM): void {
  const s = spare && spare.w === pc.w && spare.h === pc.h ? spare : new Sheet(pc.w, pc.h);
  spare = null;
  draw(s);
  const [x0, y0, x1, y1] = [Math.max(0, s.x0 - 1), Math.max(0, s.y0 - 1), Math.min(pc.w - 1, s.x1 + 1), Math.min(pc.h - 1, s.y1 + 1)];
  const [d, to, row] = [s.data, pc.data, pc.w * 4];
  for (let y = y0; y <= y1; y++) {
    for (let x = x0, i = y * row + x0 * 4; x <= x1; x++, i += 4) {
      if (d[i + 3]) {
        to[i] = d[i];
        to[i + 1] = d[i + 1];
        to[i + 2] = d[i + 2];
        to[i + 3] = 255;
      } else if ((x > 0 && d[i - 1]) || (x < pc.w - 1 && d[i + 7]) || (y > 0 && d[i - row + 3]) || (y < pc.h - 1 && d[i + row + 3])) {
        to[i] = line[0];
        to[i + 1] = line[1];
        to[i + 2] = line[2];
        to[i + 3] = 255;
      }
    }
  }
  for (let y = y0; y <= y1; y++) d.fill(0, y * row + x0 * 4, y * row + x1 * 4 + 4);
  s.x0 = s.y0 = 1e9;
  s.x1 = s.y1 = -1;
  spare = s;
}

/** The outline of what has some pieces with their own line already: it does not make it double. */
function rim(pc: PixelCanvas): void {
  const [d, row] = [pc.data, pc.w * 4];
  const on = (i: number) => d[i + 3] > 128 && (d[i] !== INK[0] || d[i + 1] !== INK[1] || d[i + 2] !== INK[2]);
  const mark: number[] = [];
  for (let y = 0; y < pc.h; y++) {
    for (let x = 0, i = y * row; x < pc.w; x++, i += 4) {
      if (d[i + 3] === 0 && ((x > 0 && on(i - 4)) || (x < pc.w - 1 && on(i + 4)) || (y > 0 && on(i - row)) || (y < pc.h - 1 && on(i + row)))) mark.push(x, y);
    }
  }
  pc.drawEdges(mark, INK);
}

/** A smooth line through some points (closed or open). */
function curve(pts: Pt[], n = 4, closed = true): Pt[] {
  const out: Pt[] = [];
  const L = pts.length;
  const p = (i: number) => (closed ? pts[(i + L) % L] : pts[Math.max(0, Math.min(L - 1, i))]);
  for (let i = 0; i < (closed ? L : L - 1); i++) {
    const [a, b, d, e] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const f = (j: 0 | 1) => 0.5 * (2 * b[j] + (d[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t * t * t);
      out.push([f(0), f(1)]);
    }
  }
  if (!closed) out.push(pts[L - 1]);
  return out;
}

/** A ball or an egg, turned `deg`. */
function ball(pc: PixelCanvas, cx: number, cy: number, rx: number, ry: number, t: Clay, deg = 0, lift = 0): void {
  const [ca, sa] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
  const R = Math.max(rx, ry);
  for (let y = Math.floor(cy - R); y <= cy + R; y++) {
    for (let x = Math.floor(cx - R); x <= cx + R; x++) {
      const [dx, dy] = [x + 0.5 - cx, y + 0.5 - cy];
      const [u, v] = [(dx * ca + dy * sa) / rx, (-dx * sa + dy * ca) / ry];
      const d = u * u + v * v;
      if (d <= 1) pc.set(x, y, tone(t, lift + shadeOf(u * ca - v * sa, u * sa + v * ca, Math.sqrt(1 - d))));
    }
  }
}

/** A stick with a radius at each end. */
function rod(pc: PixelCanvas, a: Pt, b: Pt, ra: number, rb: number, t: Clay, lift = 0): void {
  const R = Math.max(ra, rb);
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const len = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / len, dy / len];
  for (let y = Math.floor(Math.min(a[1], b[1]) - R); y <= Math.max(a[1], b[1]) + R; y++) {
    for (let x = Math.floor(Math.min(a[0], b[0]) - R); x <= Math.max(a[0], b[0]) + R; x++) {
      const [px, py] = [x + 0.5 - a[0], y + 0.5 - a[1]];
      const k = Math.max(0, Math.min(1, (px * ux + py * uy) / len));
      const r = Math.max(0.5, ra + (rb - ra) * k);
      const [qx, qy] = [(px - ux * len * k) / r, (py - uy * len * k) / r];
      const d = qx * qx + qy * qy;
      if (d <= 1) pc.set(x, y, tone(t, lift + shadeOf(qx, qy, Math.sqrt(1 - d))));
    }
  }
}

let near = new Float32Array(0);
/** A stick that bends: `r0` thick in the first point, `r1` in the last one. Every pixel belongs to the closest piece, so no joint is seen. */
function bend(pc: PixelCanvas, pts: Pt[], r0: number, r1: number, t: Clay, lift = 0, n = 5): void {
  const p = curve(pts, n, false);
  if (near.length < pc.w * pc.h) near = new Float32Array(pc.w * pc.h).fill(9);
  const boxes: number[][] = [];
  for (let i = 0; i + 1 < p.length; i++) {
    const [a, b] = [p[i], p[i + 1]];
    const [ra, rb] = [r0 + ((r1 - r0) * i) / (p.length - 1), r0 + ((r1 - r0) * (i + 1)) / (p.length - 1)];
    const R = Math.max(ra, rb);
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const l2 = dx * dx + dy * dy || 1;
    const [x0, x1] = [Math.max(0, Math.floor(Math.min(a[0], b[0]) - R)), Math.min(pc.w - 1, Math.max(a[0], b[0]) + R)];
    const [y0, y1] = [Math.max(0, Math.floor(Math.min(a[1], b[1]) - R)), Math.min(pc.h - 1, Math.max(a[1], b[1]) + R)];
    boxes.push([x0, x1, y0, y1]);
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const px = x + 0.5 - a[0];
        const py = y + 0.5 - a[1];
        const k = Math.max(0, Math.min(1, (px * dx + py * dy) / l2));
        const r = Math.max(0.6, ra + (rb - ra) * k);
        const qx = (px - dx * k) / r;
        const qy = (py - dy * k) / r;
        const d = qx * qx + qy * qy;
        if (d > 1 || d >= near[y * pc.w + x]) continue;
        near[y * pc.w + x] = d;
        pc.set(x, y, tone(t, lift + shadeOf(qx, qy, Math.sqrt(1 - d))));
      }
    }
  }
  for (const [x0, x1, y0, y1] of boxes) for (let y = y0; y <= y1; y++) near.fill(9, y * pc.w + x0, y * pc.w + Math.floor(x1) + 1);
}

const BONE_CUT = [[0, 0.6], [0.05, 1.08], [0.16, 1.16], [0.32, 0.76], [0.66, 0.68], [0.82, 1.02], [0.94, 1.1], [1, 0.62]];
/** A bone: thin in the middle, wide and hard at both ends. */
function bone(pc: PixelCanvas, a: Pt, b: Pt, r: number, t: Clay, lift = 0): void {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [ux, uy] = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const e = Math.min(0.16, (r * 0.9) / len);
  const side = (k: number) =>
    BONE_CUT.map(([u, w], i): Pt => {
      const v = i < 3 ? u * (e / 0.16) : i > 4 ? 1 - (1 - u) * (e / 0.16) : u;
      return [a[0] + ux * len * v - uy * w * r * k, a[1] + uy * len * v + ux * w * r * k];
    });
  slab(pc, [...side(-1), ...side(1).reverse()], t, { round: r, light: lift, tilt: 0 });
  // The groove of the joint
  for (const v of [e * 0.5, 1 - e * 0.5]) {
    const [x, y] = [a[0] + ux * len * v, a[1] + uy * len * v];
    if (r > 4.5) for (let k = 0; k < r * 0.7; k++) {
      const [gx, gy] = [Math.round(x + ux * (v < 0.5 ? -1 : 1) * (k - 1)), Math.round(y + uy * (v < 0.5 ? -1 : 1) * (k - 1))];
      if (pc.alpha(gx, gy)) pc.set(gx, gy, t[3]);
    }
  }
}

/** A closed shape with round edges and a flat middle. `round`: how wide the edge is. `tilt`: how much darker it gets away from the light. */
function slab(pc: PixelCanvas, pts: Pt[], t: Clay, o: { round?: number; light?: number; tilt?: number; dither?: boolean } = {}): void {
  const { round = 7, light = 0, tilt = 0.004, dither = false } = o;
  let [ax, bx, ay, by, turn] = [1e9, -1e9, 1e9, -1e9, 0];
  const n = pts.length;
  const E = new Float64Array(n * 7);
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % n];
    turn += p[0] * q[1] - q[0] * p[1];
    ax = Math.min(ax, p[0]);
    bx = Math.max(bx, p[0]);
    ay = Math.min(ay, p[1]);
    by = Math.max(by, p[1]);
    const [ex, ey] = [q[0] - p[0], q[1] - p[1]];
    const l = Math.hypot(ex, ey) || 1;
    E.set([p[0], p[1], ex, ey, l * l, ey / l, -ex / l], i * 7);
  });
  const way = turn > 0 ? 1 : -1;
  const [cx, cy] = [(ax + bx) / 2, (ay + by) / 2];
  for (let y = Math.max(0, Math.floor(ay)); y <= Math.min(pc.h - 1, by); y++) {
    const py = y + 0.5;
    const cuts: number[] = [];
    for (let i = 0; i < E.length; i += 7) {
      const [y0, y1] = [E[i + 1], E[i + 1] + E[i + 3]];
      if (y0 > py !== y1 > py) cuts.push(E[i] + (E[i + 2] * (py - y0)) / E[i + 3]);
    }
    cuts.sort((p, q) => p - q);
    for (let j = 0; j + 1 < cuts.length; j += 2) {
      let flat = 0; // How many pixels from here are far from every edge
      for (let x = Math.max(0, Math.ceil(cuts[j] - 0.5)); x < Math.min(pc.w, cuts[j + 1] - 0.5); x++) {
        const px = x + 0.5;
        if (flat > 0) {
          flat--;
          const l = light + shadeOf(0, 0, 1) + ((px - cx) * LX + (py - cy) * LY) * tilt;
          pc.set(x, y, dither ? soft(t, l, x, y) : tone(t, l));
          continue;
        }
        let best = 1e9;
        let nx = 0;
        let ny = 0;
        let sum = 0;
        for (let i = 0; i < E.length; i += 7) {
          const qx = px - E[i];
          const qy = py - E[i + 1];
          let k = (qx * E[i + 2] + qy * E[i + 3]) / E[i + 4];
          k = k < 0 ? 0 : k > 1 ? 1 : k;
          const ox = qx - E[i + 2] * k;
          const oy = qy - E[i + 3] * k;
          const d = ox * ox + oy * oy;
          if (d < best) best = d;
          const w = 1 / ((d + 1) * (d + 1));
          nx += E[i + 5] * w;
          ny += E[i + 6] * w;
          sum += w;
        }
        const deep = Math.sqrt(best);
        flat = Math.floor(deep - round);
        const k = (Math.max(0, 1 - deep / round) / sum) * way;
        nx *= k;
        ny *= k;
        const l = light + shadeOf(nx, ny, Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny))) + ((px - cx) * LX + (py - cy) * LY) * tilt;
        pc.set(x, y, dither ? soft(t, l, x, y) : tone(t, l));
      }
    }
  }
}

/** A closed shape of one color, or of the color that `k` says. */
function fill(pc: PixelCanvas, pts: Pt[], k: RGBA | ((x: number, y: number) => RGBA)): void {
  const ys = pts.map((p) => p[1]);
  for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= Math.min(pc.h - 1, Math.max(...ys)); y++) {
    const cuts: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      const [a, b] = [pts[i], pts[(i + 1) % pts.length]];
      if (a[1] > y + 0.5 !== b[1] > y + 0.5) cuts.push(a[0] + ((b[0] - a[0]) * (y + 0.5 - a[1])) / (b[1] - a[1]));
    }
    cuts.sort((p, q) => p - q);
    for (let j = 0; j + 1 < cuts.length; j += 2) for (let x = Math.ceil(cuts[j] - 0.5); x < cuts[j + 1] - 0.5; x++) pc.set(x, y, typeof k === 'function' ? k(x, y) : k);
  }
}

/** Rope wound around something that goes from `a` to `b`, `r` wide. */
function lash(pc: PixelCanvas, a: Pt, b: Pt, r: number, t: Clay = ROPE, pitch = 3): void {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [ux, uy] = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const R = r + 1;
  for (let y = Math.floor(Math.min(a[1], b[1]) - R); y <= Math.max(a[1], b[1]) + R; y++) {
    for (let x = Math.floor(Math.min(a[0], b[0]) - R); x <= Math.max(a[0], b[0]) + R; x++) {
      const [px, py] = [x + 0.5 - a[0], y + 0.5 - a[1]];
      const u = px * ux + py * uy;
      const v = (-px * uy + py * ux) / r;
      if (u < 0 || u > len || Math.abs(v) > 1) continue;
      const w = ((u + v * 1.6 + 60) % pitch) / pitch;
      const l = shadeOf(-uy * v, ux * v, Math.sqrt(1 - v * v)) + 0.12;
      pc.set(x, y, w < 0.3 ? t[4] : tone(t, l));
    }
  }
}

/** A fang, from its root to its point. */
function fang(pc: PixelCanvas, x: number, y: number, dx: number, dy: number, w: number, t: Clay = BONE): void {
  const n = Math.ceil(Math.hypot(dx, dy) * 1.4);
  for (let i = 0; i <= n; i++) {
    const k = i / n;
    const r = (w / 2) * (1 - k ** 1.5);
    const [px, py] = [x + dx * k, y + dy * k];
    for (let u = -r; u <= r; u += 0.7) pc.set(Math.round(px + u), Math.round(py), u > r * 0.35 ? t[0] : u > -r * 0.45 ? t[1] : t[2]);
  }
}

/** A flame that leans to one side: white inside, dark on its edge. */
function flame(pc: PixelCanvas, cx: number, base: number, w: number, h: number, lean = 0, seed = 1, k: RGBA[] = [FIRE_W, FIRE_L, FIRE, FIRE_D]): void {
  for (let y = 0; y < h; y++) {
    const v = y / h;
    const wide = Math.sin(Math.min(1, v * 1.9 + 0.32) * 1.57) * (1 - v) ** 0.75 * w * 0.62 * (0.82 + noise1(y / 2.6, seed) * 0.4);
    const x0 = cx + lean * v * v + (noise1(y / 3, seed + 5) - 0.5) * 3 * v;
    for (let x = Math.floor(x0 - wide); x <= x0 + wide; x++) {
      const d = Math.abs(x + 0.5 - x0) / Math.max(0.6, wide) + v * 0.45;
      pc.set(x, Math.round(base - y), d < 0.38 ? k[0] : d < 0.68 ? k[1] : d < 1 ? k[2] : k[3]);
    }
  }
}

/** Sand that falls: grains in columns, tight above and loose below. It has no outline. */
function pour(pc: PixelCanvas, x: number, y0: number, y1: number, w: number, seed: number, drift = 0): void {
  for (let i = 0; i < w; i++) {
    const e = Math.abs((i + 0.5) / w - 0.5) * 2;
    const from = y0 + e * 2;
    const to = y1 - e * e * (y1 - y0) * 0.45 - hash2(i, 1, seed) * (y1 - y0) * 0.18;
    for (let y = Math.floor(from); y < to; y++) {
      const v = (y - y0) / (y1 - y0);
      if (v > 0.45 && hash2(i, y >> 1, seed) < (v - 0.45) * 1.5) continue;
      const g = hash2(i, (y - i) >> 2, seed + 3);
      pc.set(Math.round(x - w / 2 + i + drift * v * v), y, g > 0.8 ? SAND[0] : e > 0.72 ? SAND[2] : g > 0.25 ? SAND[1] : SAND[2]);
    }
  }
}

/** Old cloth that hangs between two points, with folds and a torn edge. */
function cloth(pc: PixelCanvas, a: Pt, b: Pt, long: number, t: Clay, seed: number, o: { sway?: number; hem?: Clay; tear?: number; bands?: boolean } = {}): void {
  const { sway = 0, hem, tear = 0.35, bands = false } = o;
  const n = Math.max(1, Math.round(b[0] - a[0]));
  const L = Array.from({ length: n + 1 }, (_, i) => long * (1 - tear * noise1(i / 3.2, seed) - tear * 0.6 * hash2(i >> 1, 2, seed)));
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const y0 = a[1] + (b[1] - a[1]) * u + Math.sin(u * Math.PI) * 2;
    for (let y = 0; y < L[i]; y++) {
      const v = y / long;
      const f = Math.sin(u * TAU * (n / 13) + v * 1.8 + seed) * 0.5 + (u - 0.5) * 0.3;
      const last = y > L[i] - 3.2;
      const k = hem && (last || (bands && v > 0.3 && v < 0.42)) ? hem : t;
      const l = 0.5 + f * 0.42 - v * 0.12;
      for (const s of [0, 1]) pc.set(Math.round(a[0] + i + sway * v * v) + s, Math.round(y0 + y), tone(k, l));
    }
  }
}

/** A clay jar, broken or not, that hangs or lies: turned `deg` from standing. */
function jar(pc: PixelCanvas, cx: number, cy: number, r: number, deg: number, t: Clay = CLAYPOT, broken = false): void {
  const [ca, sa] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
  const R = r * 1.8;
  for (let y = Math.floor(cy - R); y <= cy + R; y++) {
    for (let x = Math.floor(cx - R); x <= cx + R; x++) {
      const [dx, dy] = [x + 0.5 - cx, y + 0.5 - cy];
      const [u, v] = [(dx * ca + dy * sa) / r, (-dx * sa + dy * ca) / r]; // v: -1.5 the mouth, 1.2 the foot
      const w = v < -1.55 || v > 1.25 ? 0 : v < -1.25 ? 0.66 : v < -0.85 ? 0.42 : Math.sqrt(Math.max(0, 1 - ((v - 0.05) / 1.32) ** 2));
      if (Math.abs(u) > w || w === 0) continue;
      if (broken && v < -0.35 + Math.abs(((u * 2.4 + 9) % 1) - 0.5) * 0.7) continue;
      const q = u / w;
      const l = shadeOf(q * ca, q * sa, Math.sqrt(Math.max(0, 1 - q * q))) + 0.05;
      const band = (v > -0.35 && v < -0.18) || (v > 0.3 && v < 0.45);
      pc.set(x, y, v < -1.25 && v > -1.36 ? t[3] : tone(band ? BLUE : t, l));
    }
  }
}

/** A crack: a dark line that jumps, with its lower lip in the light. */
function crack(pc: PixelCanvas, pts: Pt[], dark: RGBA, lip?: RGBA, thick = 1): void {
  for (let i = 0; i + 1 < pts.length; i++) {
    const [a, b] = [pts[i], pts[i + 1]];
    const n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])));
    for (let k = 0; k <= n; k++) {
      const [x, y] = [Math.round(a[0] + ((b[0] - a[0]) * k) / n), Math.round(a[1] + ((b[1] - a[1]) * k) / n)];
      if (lip && pc.alpha(x - 1, y + thick)) pc.set(x - 1, y + thick, lip);
      for (let q = 0; q < thick; q++) if (pc.alpha(x, y + q)) pc.set(x, y + q, dark);
    }
  }
}

/** Turns points around another one. */
const turner = (deg: number, ox: number, oy: number, dx = 0, dy = 0) => {
  const [ca, sa] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
  return (x: number, y: number): Pt => [ox + (x - ox) * ca - (y - oy) * sa + dx, oy + (x - ox) * sa + (y - oy) * ca + dy];
};

/** A vertebra seen from the side: its body, and the blade that goes out of it. */
function vertebra(pc: PixelCanvas, x: number, y: number, r: number, deg: number, blade: number, t: Clay, crook = 0): void {
  const P = turner(deg, x, y);
  if (blade > 0) {
    part(pc, (s) => slab(s, curve([P(x - r * 0.55, y), P(x - r * 0.5 + crook * 0.5, y - blade * 0.55), P(x - r * 0.35 + crook, y - blade), P(x + r * 0.35 + crook, y - blade * 0.94), P(x + r * 0.35 + crook * 0.4, y - blade * 0.5), P(x + r * 0.7, y)], 3), t, { round: 3.4 }));
  }
  part(pc, (s) => {
    slab(s, curve([P(x - r, y - r * 0.8), P(x, y - r * 0.55), P(x + r, y - r * 0.8), P(x + r * 0.86, y), P(x + r, y + r * 0.8), P(x, y + r * 0.6), P(x - r, y + r * 0.8), P(x - r * 0.86, y)], 2), t, { round: r * 0.8 });
  });
}

// --------------------------------------------------------------------- head

const HEAD_W = 138;
const HEAD_H = 126;

/** A hole in the skull, cut straight above by the brow, with a fire far inside. */
function eye(pc: PixelCanvas, P: (x: number, y: number) => Pt, x: number, y: number, r: number, fire: number, seed: number): void {
  const e = (k: number, dx = 0, dy = 0) => curve([[-1, -0.5], [0, -0.62], [1.05, 0.1], [1.1, 0.62], [0.3, 1], [-0.7, 0.8], [-1.15, 0.1]].map(([u, v]) => P(x + u * r * k + dx, y + v * r * k + dy)), 3);
  const [cx, cy] = P(x, y + r * 0.2);
  fill(pc, e(1, -1.3, 1.6), BONE[0]);
  fill(pc, e(1), BONE[3]);
  fill(pc, e(0.96, 0.8, -0.8), (px, py) => {
    const g = Math.hypot(px - cx, py - cy) / r;
    return fire > 0 && g < 0.46 ? FIRE_D : fire > 0 && g < 0.68 ? FIRE_N : PIT;
  });
  if (fire > 0) flame(pc, cx + r * 0.12, cy + r * 0.48, r * 0.92 * Math.min(1.2, fire), r * 1.25 * fire, -r * 0.55, seed);
}

function paintHead(pc: PixelCanvas, n: number): void {
  const roar = n === 1;
  const hurt = n === 2;
  // The skull turns on the neck, the jaw on its hinge
  const turn = roar ? -22 : hurt ? 10 : 0;
  const go = roar ? 9 : hurt ? -4 : 0;
  const P = turner(turn, 48, 84, go, roar ? 1 : hurt ? -4 : 0);
  const [hx, hy] = P(58, 88);
  const J0 = turner(roar ? 15 : hurt ? 15 : 4, hx, hy);
  const J = (x: number, y: number): Pt => J0((x - 58) * (roar ? 0.93 : 1) + hx, y - 88 + hy);
  const all = (f: (x: number, y: number) => Pt, pts: number[][], k = 3) => curve(pts.map(([x, y]) => f(x, y)), k);
  const path = (f: (x: number, y: number) => Pt, pts: number[][]) => pts.map(([x, y]) => f(x, y));

  // Far horn: it goes to the front, and changes its mind twice
  part(pc, (s) => {
    bend(s, path(P, [[74, 46], [86, 38], [87, 26]]), 6.5, 4.4, FARHORN, 0.1);
    bend(s, path(P, [[86, 27], [97, 31], [103, 23], [114, 24]]), 4.4, 0.8, FARHORN, 0.1);
  });
  // Neck: vertebrae of three different animals
  for (const [x, y, r, d, b] of [[15, 97, 12, 22, 0], [30, 91, 11, 10, 17], [45, 84, 10, -2, 13]]) vertebra(pc, x + (go * (x - 15)) / 30, y, r, d - 24, b, BONE, -4);

  // The inside of the mouth
  part(pc, (s) => {
    // Open to the front: only the teeth are seen against the sky
    const [ux, uy] = P(118, 80);
    const [lx, ly] = J(116, 92);
    const pts = curve([P(60, 80), P(90, 82), [ux, uy], [(ux + lx) / 2 - (roar ? 17 : hurt ? 7 : 1), (uy + ly) / 2], [lx, ly], J(96, 95), J(62, 95)], 3);
    fill(s, pts, PIT);
    if (roar) {
      const [gx, gy] = J(76, 82);
      stain(s, gx - 24, gy - 26, 52, 44, (x, y) => {
        const d = Math.hypot((x - gx) / 1.4, y - gy) + (BAYER[(y & 3) * 4 + (x & 3)] / 16) * 4;
        return d < 7 ? FIRE_L : d < 11 ? FIRE : d < 16 ? FIRE_D : d < 22 ? FIRE_N : null;
      });
    }
  });
  // Far teeth, in the shadow
  for (let i = 0; i < 6; i++) {
    const [ux, uy] = P(76 + i * 8.5, 80);
    fang(pc, ux, uy, roar ? 3 : 0, 6 + hash2(i, 3, 11) * 3, 5, FARBONE);
    if (roar || hurt) {
      const [vx, vy] = J(80 + i * 8, 91);
      fang(pc, vx, vy, 2, -6 - hash2(i, 4, 11) * 3, 5, FARBONE);
    }
  }

  // Jaw: a long heavy bone, with a chin like a plough
  part(pc, (s) => {
    slab(s, all(J, [[50, 84], [57, 77], [66, 85], [80, 92], [100, 92], [116, 89], [126, 88], [132, 94], [129, 107], [118, 108], [106, 103], [90, 106], [70, 106], [55, 99]], 2), BONE, { round: 8, light: -0.05, tilt: 0.003 });
    crack(s, path(J, [[88, 106], [92, 100], [90, 96]]), BONE[3], BONE[0]);
    crack(s, path(J, [[108, 104], [105, 98]]), BONE[3], BONE[0]);
    for (const [x, y] of [[66, 96], [73, 99], [122, 98]]) s.rect(J(x, y)[0], J(x, y)[1], 2, 2, BONE[3]);
  });
  for (const [x, l, w, a] of [[125, 15, 8, 3], [115, 8, 6, 1], [106, 11, 7, 0], [97, 7, 6, 0], [88, 10, 7, -1], [79, 7, 6, -2]]) {
    if (hurt && (x === 106 || x === 88)) continue;
    const [px, py] = J(x, 93);
    const [qx, qy] = J(x + a, 93 - l);
    part(pc, (s) => fang(s, px, py, qx - px, qy - py, w));
  }

  // Spikes behind the skull
  for (const [x, y, tx, ty, r] of [[42, 72, 26, 74, 5], [40, 62, 23, 58, 5.5], [44, 52, 30, 42, 4.5]]) part(pc, (s) => bend(s, [P(x, y), P((x + tx) / 2, (y + ty) / 2 - 1), P(tx, ty)], r, 0.8, BONE, -0.06));
  // Skull
  part(pc, (s) => {
    slab(s, all(P, [[37, 64], [40, 48], [52, 39], [66, 38], [80, 45], [92, 56], [104, 61], [114, 59], [124, 60], [133, 67], [136, 77], [130, 84], [112, 82], [98, 81], [86, 87], [76, 99], [64, 97], [56, 86], [44, 79]], 2), BONE, { round: 11, light: 0.02, tilt: 0.004 });
  });
  // Under the cheekbone the skull sinks: that is what makes it long
  fill(pc, path(P, [[84, 82], [92, 75], [104, 77], [116, 75], [128, 78], [110, 80], [96, 80]]), (x, y) => (pc.get(x, y)[1] > 120 ? BONE[2] : pc.get(x, y)));
  // Cheekbone: an arch from the hinge to under the eyes
  part(pc, (s) => bend(s, path(P, [[50, 76], [62, 80], [76, 78], [92, 74]]), 5.4, 2.6, BONE, 0.06), BONE[3]);
  // Nose: two slits
  for (const [x, y] of [[129, 69], [124, 66]]) rod(pc, P(x + 2, y - 2), P(x - 2, y + 5), 2.1, 1.1, [PIT, PIT, PIT, PIT, PIT]);

  // Four eyes, from the temple to the nose
  const f = roar ? 1.35 : hurt ? 0.7 : 1;
  eye(pc, P, 51, 57, 5.6, f, 3);
  eye(pc, P, 72, 60, 11.5, hurt ? 0 : f, 7);
  eye(pc, P, 93, 67, 6.4, f, 5);
  eye(pc, P, 106, 70, 3.8, f, 9);
  // The brow: one hard edge over all of them, that ends in thorns
  part(pc, (s) => {
    slab(s, path(P, [[41, 54], [46, 46], [58, 44], [72, 47], [84, 53], [97, 60], [112, 66], [100, 66], [96, 71], [90, 64], [82, 61], [79, 65], [72, 56], [60, 52], [52, 53]]), BONE, { round: 4, light: 0.16 });
  }, BONE[4]);

  if (roar) {
    // The fires do not fit in the skull any more
    const [ax, ay] = P(72, 60);
    const [bx, by] = P(51, 58);
    flame(pc, ax, ay + 7, 17, 38, -24, 17);
    flame(pc, bx, by + 4, 8, 20, -14, 13);
  }

  // What is left of a bridle: some caravan thought that it could be ridden
  part(pc, (s) => {
    slab(s, path(P, [[112, 59], [118, 58], [120, 70], [118, 84], [112, 83], [114, 70]]), RED, { round: 4, light: 0.02 });
  });
  part(pc, (s) => ball(s, ...P(115, 83), 4.4, 4.4, BRASS));
  part(pc, (s) => ball(s, ...P(116.5, 68), 2.6, 2.6, BRASS));

  // Near horn: it broke once, and somebody tied it with rope to a piece of oar
  const stump: Pt[] = path(P, [[53, 47], [38, 43], [27, 33], [24, 22]]);
  part(pc, (s) => bend(s, stump, 9.5, 6, HORN, 0.06));
  const line = curve(stump, 12, false);
  for (const k of [0.2, 0.38, 0.54]) {
    const [a, b] = [line[Math.round(k * (line.length - 1))], line[Math.round(k * (line.length - 1)) + 1]];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const [ox, oy, r] = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l, 9.4 - k * 3.4];
    crack(pc, [[a[0] + ox * r, a[1] + oy * r], [a[0] - ox * r * 0.2 + (b[0] - a[0]) * 2, a[1] - oy * r * 0.2 + (b[1] - a[1]) * 2], [a[0] - ox * r, a[1] - oy * r]], HORN[3]);
  }
  part(pc, (s) => bend(s, path(P, [[19, 27], [28, 15], [43, 18], [55, 9]]), 5.6, 0.9, HORN, 0.06));
  part(pc, (s) => rod(s, P(16, 34), P(30, 9), 2, 2, WOOD, 0.08));
  part(pc, (s) => lash(s, P(26, 32), P(22, 19), 7.4));
  part(pc, (s) => {
    const [x, y] = P(20, 31);
    cloth(s, [Math.max(3, x - 8), y], [Math.max(12, x + 2), y + 1], hurt ? 20 : 25, RED, 6, { sway: roar ? 0 : -5, hem: BRASS, tear: 0.4 });
  });

  // Cracks of a long life
  crack(pc, path(P, [[62, 39], [66, 43]]), BONE[3]);
  if (hurt) {
    // The fire gets out by the crack
    const [fx, fy] = P(70, 42);
    part(pc, (s) => {
      flame(s, fx + 2, fy + 3, 15, 30, -20, 4);
      flame(s, fx + 6, fy + 5, 11, 24, 5, 8);
      flame(s, fx - 5, fy + 3, 9, 15, -14, 6);
    }, FIRE_N);
    const w = path(P, [[68, 38], [75, 45], [70, 52], [78, 60], [74, 67], [84, 74], [82, 84]]);
    crack(pc, w, FIRE_D, undefined, 6);
    crack(pc, w.map(([x, y]) => [x, y + 1]), FIRE_L, undefined, 3);
    crack(pc, path(P, [[76, 60], [62, 66], [58, 74]]), FIRE, undefined, 2);
    // Pieces that fly
    for (const [x, y, r] of [[92, 40, 3.4], [102, 48, 2.2], [84, 30, 2]]) part(pc, (s) => slab(s, path(P, [[x - r, y], [x + r * 0.4, y - r], [x + r, y + r * 0.6], [x - r * 0.3, y + r]]), BONE, { round: 2 }));
  }
  pc.outline(INK);

  // The sand never stops
  const [mx, my] = J(66, 104);
  const [chx, chy] = J(106, 104);
  if (roar) {
    const [tx, ty] = J(97, 91);
    pour(pc, tx, ty - 2, 125, 12, 21, 3);
    pour(pc, mx, my, 124, 6, 23);
  } else {
    pour(pc, mx, my, 125, 7, 23, -5);
    pour(pc, chx, chy, 123, 4, 24, -3);
  }
}

// --------------------------------------------------------------------- arms

/** A finger: bones one after another, and a claw. */
function finger(pc: PixelCanvas, pts: Pt[], r: number, far = false, claw = true): void {
  for (let i = pts.length - 2; i >= 0; i--) {
    const last = i === pts.length - 2;
    const w = r * (1 - i * 0.08);
    const [a, b] = [pts[i], pts[i + 1]];
    part(pc, (s) => {
      if (last && claw) {
        const mid: Pt = [(a[0] + b[0]) / 2 + (b[1] - a[1]) * 0.14, (a[1] + b[1]) / 2 - (b[0] - a[0]) * 0.14];
        bend(s, [a, mid, b], w * 0.95, 0.7, far ? FARHORN : HORN, 0.06);
      } else bone(s, a, b, w, far ? FARBONE : BONE, far ? 0 : 0.03);
    });
  }
}

/** The bones of the back of the hand, from the wrist to each knuckle. */
function palm(pc: PixelCanvas, knuckles: Pt[], from: Pt, r: number): void {
  const mid = (knuckles.length - 1) / 2;
  part(pc, (s) => slab(s, curve([[from[0] - 11, from[1] - 6], [from[0] + 11, from[1] - 6], ...knuckles.map(([x, y]): Pt => [from[0] + (x - from[0]) * 0.86, from[1] + (y - from[1]) * 0.86]).reverse()], 2), [HOLLOW, HOLLOW, PIT, PIT, PIT], { round: 5 }));
  const order = knuckles.map((_, i) => i).sort((a, b) => Math.abs(b - mid) - Math.abs(a - mid));
  for (const i of order) part(pc, (s) => bone(s, [from[0] + (i - mid) * 5, from[1]], knuckles[i], r, BONE, -0.02));
}

/** Small bones, tied with a red cloth: every hand hangs from them. */
function wristOf(pc: PixelCanvas, y: number, down = false): void {
  part(pc, (s) => {
    slab(s, curve([[37, y - 5], [46, y - 9], [55, y - 7], [64, y - 9], [72, y - 4], [71, y + 7], [54, y + 9], [38, y + 7]], 2), BONE, { round: 6, light: -0.06 });
    crack(s, [[48, y - 8], [50, y - 1], [47, y + 8]], BONE[4], BONE[0]);
    crack(s, [[60, y - 8], [59, y], [62, y + 8]], BONE[4], BONE[0]);
  });
  part(pc, (s) => lash(s, [54, y + (down ? -10 : 2)], [54, y + (down ? -2 : 10)], 17, RED, 4));
}

function paintHand(pc: PixelCanvas, n: number): void {
  if (n === 0) {
    finger(pc, [[40, 30], [18, 36], [9, 60], [5, 91]], 5, true);
    finger(pc, [[68, 30], [92, 34], [100, 58], [102, 89]], 5, true);
    finger(pc, [[28, 42], [20, 58], [22, 76], [16, 93]], 5.6);
    finger(pc, [[82, 42], [92, 57], [89, 76], [92, 93]], 5.6);
    finger(pc, [[42, 50], [37, 64], [40, 79], [35, 93]], 6);
    finger(pc, [[69, 50], [76, 64], [72, 79], [76, 93]], 6);
    finger(pc, [[55, 52], [57, 66], [55, 80], [56, 93]], 6.2);
    palm(pc, [[28, 42], [41, 50], [55, 53], [69, 50], [82, 42]], [54, 22], 6);
    wristOf(pc, 13);
  } else if (n === 1) {
    // Seen from the side of the thumb: every finger closes as a hook, one behind another
    for (const [ox, oy, far] of [[17, -9, 1], [7, -5, 1], [-5, 0, 0]]) {
      const [t, w] = [far ? FARBONE : BONE, 9.4];
      const m = (x: number, y: number): Pt => [x + ox, y + oy];
      if (!far) part(pc, (s) => fill(s, [m(30, 50), m(66, 44), m(74, 78), m(34, 84)], PIT));
      part(pc, (s) => bone(s, m(far ? 60 : 58, far ? 32 : 18), m(73, 72), w, t, far ? 0.02 : -0.02));
      if (!far) {
        part(pc, (s) => bend(s, [m(27, 54), m(38, 47), m(52, 52)], 7.6, 1, HORN, 0.06));
        part(pc, (s) => bone(s, m(24, 80), m(25, 52), w * 0.9, t));
      }
      part(pc, (s) => bone(s, m(74, 81), m(24, 82), w, t, far ? 0.02 : 0));
      // The knuckle: a hard corner
      part(pc, (s) => slab(s, [m(66, 68), m(77, 65), m(86, 73), m(85, 86), m(75, 92), m(66, 86)], t, { round: 8, light: 0.05 }));
    }
    part(pc, (s) => bone(s, [42, 22], [32, 44], 8, BONE, 0.02));
    part(pc, (s) => bone(s, [32, 45], [47, 63], 8, BONE, 0.02));
    part(pc, (s) => bend(s, [[47, 62], [57, 68], [72, 66]], 7.4, 0.8, HORN, 0.06));
    wristOf(pc, 13);
  } else if (n === 2) {
    finger(pc, [[42, 40], [28, 56], [36, 76], [52, 90]], 5.4, true);
    finger(pc, [[66, 24], [82, 12], [97, 16], [106, 32]], 5.4, true);
    finger(pc, [[56, 54], [60, 70], [72, 80], [88, 90]], 6);
    finger(pc, [[68, 49], [80, 61], [91, 66], [103, 79]], 6.2);
    finger(pc, [[75, 38], [88, 40], [98, 47], [106, 62]], 6.4);
    palm(pc, [[44, 50], [57, 54], [69, 49], [76, 38]], [54, 21], 6.6);
    wristOf(pc, 13);
  } else {
    finger(pc, [[40, 58], [20, 50], [11, 32], [18, 10]], 5.2, true);
    finger(pc, [[70, 58], [92, 50], [100, 32], [94, 9]], 5.2, true);
    finger(pc, [[34, 48], [26, 34], [30, 20], [40, 5]], 5.8);
    finger(pc, [[72, 46], [81, 32], [82, 18], [74, 4]], 5.8);
    finger(pc, [[52, 42], [49, 28], [54, 15], [64, 3]], 6.2);
    palm(pc, [[33, 49], [52, 43], [72, 47]], [54, 80], 7.4);
    wristOf(pc, 84, true);
    // The sand it comes out of
    part(pc, (s) => {
      for (let x = 5; x < 104; x++) {
        const h = Math.max(0, Math.sin(((x - 5) / 99) * Math.PI) ** 0.8 * 14 + (noise1(x / 5, 31) - 0.5) * 5);
        for (let y = 0; y < h; y++) {
          const d = h - y;
          s.set(x, 94 - y, d < 2 ? SAND[0] : d < 5 ? SAND[1] : noise1(x / 9 + y * 0.35, 32) > 0.62 ? SAND[3] : SAND[2]);
        }
      }
    });
  }
  pc.outline(INK);
}

/** The round shield of a caravan guard, that ended as a shoulder. */
function shield(pc: PixelCanvas, cx: number, cy: number, r: number): void {
  part(pc, (s) => {
    for (let y = Math.floor(cy - r); y <= cy + r; y++) {
      for (let x = Math.floor(cx - r); x <= cx + r; x++) {
        const [dx, dy] = [(x + 0.5 - cx) / r, (y + 0.5 - cy) / r];
        const d = Math.hypot(dx, dy);
        if (d > 1) continue;
        const a = ((Math.atan2(dy, dx) / TAU) * 9 + 9.2) % 1;
        const l = shadeOf(dx * 0.75, dy * 0.75, Math.sqrt(1 - d * d * 0.56));
        const tooth = d > 0.4 && d < 0.84 && Math.abs(a - 0.5) * 2 < (d - 0.4) / 0.44;
        s.set(x, y, d > 0.86 ? tone(BRASS, l + (dx - dy) * 0.1) : d > 0.82 || (d > 0.32 && d < 0.4) ? RED[4] : d < 0.32 ? tone(BRASS, shadeOf(dx * 3, dy * 3, Math.sqrt(Math.max(0, 1 - d * d * 9))) + 0.04) : tone(tooth ? SAILCLOTH : RED, l));
      }
    }
  });
  // A bite in its edge
  const [bx, by] = [cx - r * 0.78, cy + r * 0.66];
  for (let y = by - 5; y < by + 6; y++) for (let x = bx - 6; x < bx + 5; x++) if (Math.hypot(x - bx, (y - by) * 1.2) < 4.6 && Math.hypot(x - cx, y - cy) > r * 0.8) pc.set(Math.round(x), Math.round(y), SEAM);
}

function paintUpper(pc: PixelCanvas): void {
  // Two arm bones of different animals, that cross each other
  part(pc, (s) => bone(s, [15, 26], [43, 88], 8.5, FARBONE));
  part(pc, (s) => bone(s, [37, 14], [26, 94], 11.5, BONE));
  part(pc, (s) => lash(s, [31, 45], [30, 58], 16));
  part(pc, (s) => lash(s, [30, 62], [30, 69], 14.5, RED, 4));
  shield(pc, 31, 21.5, 18.5);
  pc.outline(INK);
}

function paintFore(pc: PixelCanvas): void {
  part(pc, (s) => bone(s, [51, 22], [42, 108], 8, FARBONE));
  // The third bone was lost: this is the oar of a boat that crossed the dunes
  part(pc, (s) => rod(s, [46, 26], [36, 98], 3, 2.6, WOOD, 0.08));
  part(pc, (s) => bone(s, [27, 22], [25, 108], 9.5, BONE));
  // Elbow: two heads with a furrow, and a point that goes out behind
  part(pc, (s) => {
    slab(s, curve([[5, 5], [16, 7], [27, 5], [36, 8], [46, 6], [54, 14], [52, 27], [42, 33], [33, 30], [24, 35], [15, 27], [11, 16]], 3), BONE, { round: 8 });
    crack(s, [[33, 9], [34, 17], [31, 24], [33, 30]], BONE[4], BONE[0]);
    crack(s, [[44, 26], [47, 20], [45, 15]], BONE[3], BONE[0]);
  });
  part(pc, (s) => lash(s, [36, 48], [35, 62], 19));
  part(pc, (s) => lash(s, [34, 82], [33, 91], 17));
  pc.outline(INK);
}

// --------------------------------------------------------------------- body

const BODY_W = 238;
const BODY_H = 204;
const SPINE: Pt[] = [[12, 158], [26, 130], [44, 104], [68, 82], [98, 68], [130, 63], [162, 68], [186, 79], [204, 90]];

function wheel(pc: PixelCanvas, cx: number, cy: number, r: number): void {
  for (let i = 0; i < 7; i++) {
    const a = i * (TAU / 8) + 0.5;
    rod(pc, [cx, cy], [cx + Math.cos(a) * r, cy + Math.sin(a) * r], 1.8, 1.5, WOOD);
  }
  for (let y = Math.floor(cy - r - 3); y <= cy + r + 3; y++) {
    for (let x = Math.floor(cx - r - 3); x <= cx + r + 3; x++) {
      const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
      const a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx);
      if (d < r - 2.5 || d > r + 2.5 || (a > -1.25 && a < -0.65)) continue;
      const k = (d - r) / 2.5;
      pc.set(x, y, tone(WOOD, shadeOf(Math.cos(a) * k, Math.sin(a) * k, Math.sqrt(1 - k * k)) + 0.05));
    }
  }
  ball(pc, cx, cy, 5, 5, BRASS);
}

function paintBody(pc: PixelCanvas): void {
  const sp = curve(SPINE, 10, false);
  const on = (k: number) => sp[Math.round(k * (sp.length - 1))];
  const ang = (k: number) => {
    const [a, b] = [on(Math.max(0, k - 0.03)), on(Math.min(1, k + 0.03))];
    return Math.atan2(b[1] - a[1], b[0] - a[0]);
  };
  part(pc, (s) => wheel(s, 50, 72, 22));

  // Blades of the spine, and the tent of a caravan that got caught in them
  const verts = Array.from({ length: 15 }, (_, i) => i / 14);
  const blades = [7, 10, 13, 17, 23, 32, 41, 46, 50, 44, 36, 27, 19, 13, 0];
  const crook = (i: number) => (i % 2 ? -8 : -3);
  const tip = (i: number): Pt => turner((ang(verts[i]) * 180) / Math.PI, ...on(verts[i]))(on(verts[i])[0] + crook(i), on(verts[i])[1] - blades[i] * 0.86);
  part(pc, (s) => {
    for (let i = 5; i < 11; i++) {
      const [a, b, lowA, lowB] = [tip(i), tip(i + 1), on(verts[i]), on(verts[i + 1])];
      const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) * 1.6);
      for (let k = 0; k <= n; k++) {
        const u = k / n;
        const top: Pt = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + Math.sin(u * Math.PI) * 7];
        const low: Pt = [lowA[0] + (lowB[0] - lowA[0]) * u, lowA[1] + (lowB[1] - lowA[1]) * u];
        const m = Math.round((low[1] - top[1]) * 1.2);
        for (let q = 0; q <= m; q++) {
          const v = q / m;
          // Holes that the wind made
          if (Math.hypot(u - 0.5, (v - 0.55) * 1.4) < [0, 0.2, 0, 0.26, 0, 0.15][i - 5]) continue;
          const stripe = Math.floor(u * 3 + i) % 2 === 0;
          const l = 0.66 - v * 0.42 + Math.sin(u * TAU) * 0.13;
          s.set(Math.round(top[0] + (low[0] - top[0]) * v), Math.round(top[1] + (low[1] - top[1]) * v), q < 3 ? tone(BRASS, l) : tone(stripe ? RED : SAILCLOTH, l));
        }
      }
    }
  });

  // The hollow of the chest: dark above, with the ribs of the other side, and below the sand that it has for flesh
  const chest = curve([[32, 128], [60, 94], [100, 76], [140, 72], [180, 84], [202, 100], [198, 126], [180, 150], [146, 170], [104, 174], [66, 164], [40, 148]], 3);
  part(pc, (s) => {
    fill(s, chest, HOLLOW);
    stain(s, 30, 70, 176, 106, (x, y) => {
      // A fire where the heart was, in front, where the arm does not hide it
      const g = Math.hypot((x - 180) / 1.2, y - 112) + (BAYER[(y & 3) * 4 + (x & 3)] / 16) * 5;
      const heap = 132 + noise1(x / 17, 41) * 16 - Math.sin((x / 230) * Math.PI) * 6;
      if (y > heap) {
        const d = y - heap;
        const l = 0.72 - d * 0.017 + (x - 110) * 0.0016 + (noise1(x / 5 + (y >> 2) * 7.3, 42) - 0.5) * 0.16;
        return d < 2 ? SAND[0] : soft(SAND, l, x, y);
      }
      if (g < 32) return g < 17 ? FIRE_D : g < 25 ? FIRE_N : mix(FIRE_N, PIT, 0.5);
      const u = (((x - 48 - Math.sin((y - 70) / 34) * 11) % 16) + 16) % 16;
      return u < 6 ? DEEPBONE[u < 1.5 ? 4 : u < 3.5 ? 3 : 2] : null;
    });
    flame(s, 183, 130, 25, 42, -10, 12);
  });

  verts.forEach((k, i) => {
    const [x, y] = on(k);
    vertebra(pc, x, y, i < 3 ? 8.5 : 9.5, (ang(k) * 180) / Math.PI, blades[i], BONE, crook(i));
  });

  // Ribs, and between them the way out for the sand
  const ribs: Array<[number, number, number]> = [[0.2, 44, 8], [0.29, 68, 12], [0.38, 88, 16], [0.47, 102, 18], [0.56, 110, 18], [0.65, 110, 16], [0.73, 104, 12], [0.93, 66, 1]];
  for (const [k, long, out] of ribs) {
    const [x, y] = on(k);
    part(pc, (s) => bend(s, [[x, y + 3], [x + out * 0.9, y + long * 0.24], [x + out, y + long * 0.56], [x + out * 0.2, y + long * 0.84], [x - out * 0.9, y + long]], 6, 2.4, BONE, 0, 6));
  }
  // Shoulder blade: a big triangle with a ridge
  part(pc, (s) => {
    slab(s, curve([[104, 70], [134, 58], [160, 70], [162, 84], [150, 104], [136, 114], [122, 104]], 3), BONE, { round: 7, light: -0.03, tilt: 0.007 });
    crack(s, [[112, 76], [120, 80], [118, 86], [124, 90]], BONE[3], BONE[0]);
  });
  part(pc, (s) => bend(s, [[108, 70], [128, 80], [144, 100]], 3, 5, BONE, 0.12), BONE[3]);
  // Jars that somebody hung there, and never came back for
  for (const [x, y, l, r, d, b] of [[84, 146, 16, 8, 12, 0], [168, 146, 12, 7, -14, 1]]) {
    pc.line(x, y - l, x, y, ROPE[2]);
    pc.line(x + 1, y - l, x + 1, y, ROPE[4]);
    part(pc, (s) => jar(s, x, y + r * 1.3, r, d, b ? BLUE : CLAYPOT, b === 1));
  }
  pc.outline(INK);
  for (const [x, y, w, seed] of [[70, 164, 7, 3], [100, 172, 11, 4], [130, 171, 8, 5], [158, 164, 7, 6], [44, 150, 4, 7]]) pour(pc, x, y, 203, w, seed, -6);
}

// -------------------------------------------------------------------- skins

/** Draws on a wider canvas and folds it over the drawing, so that what goes out by one side comes back by the other. */
function folded(pc: PixelCanvas, margin: number, draw: (s: PixelCanvas) => void, vertical = false): void {
  const s = new PixelCanvas(pc.w + margin * 2, pc.h + (vertical ? margin * 2 : 0));
  draw(s);
  for (let y = 0; y < s.h; y++) {
    for (let x = 0; x < s.w; x++) {
      if (!s.alpha(x, y)) continue;
      pc.set((x - margin + pc.w) % pc.w, vertical ? (y - margin + pc.h) % pc.h : y, s.get(x, y));
    }
  }
}

const OLDBONE = BONE.map((k, i) => mix(k, c('#8a4a4c'), 0.34 + i * 0.04)) as Clay;

/** Packed sand with bones in it, and the net of ropes that keeps it together. */
function paintHide(pc: PixelCanvas): void {
  const T = tones('#c4744c', '#a85a46', '#8a4544', '#6b3341', '#4f253a');
  for (let y = 0; y < 96; y += 2) {
    for (let x = 0; x < 96; x += 2) {
      const n = noise2(x / 16, y / 12, 51, 6, 8) * 0.6 + noise2(x / 6, y / 4, 52, 16, 24) * 0.4;
      for (let q = 0; q < 4; q++) pc.set(x + (q & 1), y + (q >> 1), soft(T, 0.02 + n * 0.85, x + (q & 1), y + (q >> 1)));
    }
  }
  folded(pc, 34, (s) => {
    const m = (x: number, y: number): Pt => [x + 34, y + 34];
    const line = T[4];
    // Long bones, half buried
    part(s, (q) => bend(q, [m(6, 40), m(24, 22), m(48, 18), m(66, 28)], 5, 3.4, OLDBONE, -0.02), line);
    part(s, (q) => bend(q, [m(50, 88), m(70, 72), m(94, 70), m(112, 80)], 5.4, 3.2, OLDBONE, -0.02), line);
    part(s, (q) => bone(q, m(84, 16), m(92, 52), 6, OLDBONE, -0.02), line);
    vertebra(s, 34 + 26, 34 + 66, 11, 24, 15, OLDBONE, -4);
    vertebra(s, 34 + 45, 34 + 72, 9, 30, 11, OLDBONE, -4);
    // A small skull that looks at whoever climbs
    part(s, (q) => {
      slab(q, curve([m(8, 84), m(16, 78), m(26, 82), m(30, 90), m(25, 97), m(22, 104), m(12, 104), m(10, 97), m(5, 92)], 2), OLDBONE, { round: 6 });
      for (const [x, y] of [m(12.5, 92), m(22, 92)]) ball(q, x, y, 3.4, 3.6, [PIT, PIT, PIT, PIT, PIT]);
      q.rect(m(17, 97)[0], m(17, 97)[1], 1, 3, PIT);
      for (let i = 0; i < 4; i++) q.rect(m(13 + i * 2.5, 102)[0], m(13, 101)[1], 1, 3, OLDBONE[4]);
    }, line);
  }, true);
  // The net: two families of ropes that cross
  const net = ROPE.map((k) => mix(k, T[2], 0.25)) as Clay;
  for (let k = 0; k < 192; k++) {
    for (const way of [1, -1]) {
      const x = way * k + 24;
      const y = Math.round(k / 1 + Math.sin((k / 96) * TAU * 2) * 2);
      for (let q = -1; q < 4; q++) {
        const tie = (k + 12) % 48 < 0;
        around(pc, x, (((y + q) % 96) + 96) % 96, q === 3 || tie ? T[4] : q === -1 ? T[4] : (k * 2 + q) % 6 < 2 ? net[3] : net[q + 0]);
      }
    }
  }
}

/** A long bone to stand on, with sand that somebody left on it. */
function paintLedge(pc: PixelCanvas): void {
  for (let x = 0; x < 48; x++) {
    const tied = x % 24 > 15;
    const thick = 10 + Math.round(Math.sin((x / 24) * TAU) * 0.9) + (tied ? 1 : 0);
    pc.set(x, 3, INK);
    for (let y = 0; y < thick; y++) {
      const v = y / thick;
      const l = 0.95 - v * 0.95;
      const rope = (x + (y >> 1)) % 3 === 0 ? ROPE[4] : tone(ROPE, l + 0.1);
      pc.set(x, 4 + y, y === 0 ? (tied ? ROPE[0] : BONE[0]) : tied ? rope : tone(BONE, l));
    }
    pc.set(x, 4 + thick, INK);
  }
  crack(pc, [[4, 13], [6, 9], [5, 7]], BONE[3], BONE[0]);
  crack(pc, [[31, 6], [35, 9], [34, 12]], BONE[3], BONE[0]);
  // Sand over the edge, that goes on falling
  for (const [x, w, h] of [[1, 12, 5], [26, 9, 4]]) {
    for (let i = 0; i < w; i++) {
      const d = Math.round(Math.sin(((i + 0.5) / w) * Math.PI) * h + hash2(i, x, 61));
      for (let y = 0; y < d; y++) pc.set(x + i, 4 + y, y === 0 ? SAND[0] : y === d - 1 ? SAND[3] : SAND[1]);
    }
  }
  // A pennant and two ends of rope
  part(pc, (s) => { for (let y = 0; y < 6; y++) s.rect(15 + y * 0.5, 15 + y, 8 - y, 1, RED[y < 2 ? 3 : y < 4 ? 2 : 1]); }, INK);
  for (const [x, l] of [[41, 5], [44, 3]]) for (let y = 0; y < l; y++) pc.set(x, 15 + y, ROPE[y === 0 ? 3 : 1]);
}

/** A fire inside a cage of ribs. */
function paintCore(pc: PixelCanvas, n: number): void {
  const [bright, split, dead] = [n === 1, n === 2, n === 3];
  // Behind: the hollow and its light
  if (!dead) {
    for (let y = 2; y < 40; y++) {
      for (let x = 3; x < 41; x++) {
        const d = Math.hypot((x + 0.5 - 22) / 16.5, (y + 0.5 - 22) / 18.5);
        const g = Math.hypot(x + 0.5 - 22, (y + 0.5 - 25) * 0.9) + (BAYER[(y & 3) * 4 + (x & 3)] / 16) * 3;
        if (d < 1) pc.set(x, y, bright ? (g < 15 ? FIRE : FIRE_D) : g < 10 ? FIRE_D : g < 15 ? FIRE_N : PIT);
      }
    }
    flame(pc, split ? 24 : 22, 36, bright ? 25 : split ? 18 : 16, bright ? 34 : split ? 30 : 25, split ? 8 : bright ? -3 : 2, bright ? 5 : 8);
  }
  // Ribs that close over it
  const rib = (x: number, pts: Pt[], r = 3): void => part(pc, (s) => bend(s, [[x, 37], ...pts], r + 0.6, r * 0.6, BONE, 0.03), INK);
  if (dead) {
    rib(9, [[6, 29], [6, 22]]);
    rib(35, [[38, 31], [38, 26]]);
    rib(17, [[14, 32], [13, 28]]);
    rib(28, [[31, 30], [30, 24]]);
    // It went out: only smoke, and a spark
    for (let i = 0; i < 16; i++) {
      const y = 31 - i * 1.6;
      const w = 1.4 + i * 0.16;
      for (let k = -w; k <= w; k++) if (i < 8 || (Math.round(k) + i) % 2) pc.set(Math.round(22 + Math.sin(i * 0.55) * 3 + k), Math.round(y), i < 5 ? FIRE : i < 10 ? c('#7fa8b0') : c('#b8a8b4'));
    }
    pc.rect(21, 31, 2, 2, FIRE_L);
  } else {
    rib(8.5, [[5, 24], [9, 12], [19, 5]]);
    rib(16, [[12, 25], [13, 14], [20, 5]], 2.4);
    if (split) {
      rib(28, [[32, 26], [31, 19]], 2.4);
      rib(35.5, [[39, 25], [36, 14]]);
      part(pc, (s) => bend(s, [[31, 3.5], [26, 4], [21, 5.5]], 1.4, 2.4, BONE), INK);
      for (const [x, y] of [[34, 7], [39, 5], [29, 11]]) pc.rect(x, y, 2, 2, FIRE_L);
      crack(pc, [[5, 18], [9, 15], [8, 11]], FIRE, undefined, 2);
      crack(pc, [[13, 29], [17, 25], [14, 21]], FIRE, undefined, 2);
    } else {
      rib(28, [[32, 25], [31, 14], [24, 5]], 2.4);
      rib(35.5, [[39, 24], [35, 12], [25, 5]]);
    }
    part(pc, (s) => lash(s, [17, 6], [split ? 22 : 27, 6], 4.2, ROPE), INK);
  }
  // Base: a bone across, and sand
  part(pc, (s) => bone(s, [6, 37], [38, 37], 4, BONE, 0.02), INK);
  for (let x = 2; x < 42; x++) {
    const h = Math.round(Math.sin((x / 44) * Math.PI) * 2.4 + noise1(x / 4, 71) * 2.4);
    for (let y = 0; y <= h; y++) pc.set(x, 41 - y, y === h ? SAND[0] : SAND[y === 0 ? 2 : 1]);
  }
  rim(pc);
}

/** A vertebra as big as a cart, that spins. */
function paintShot(pc: PixelCanvas, n: number): void {
  const P = turner(n * 58, 15, 15);
  for (const [dx, dy, r] of [[0, -13, 4.4], [12, 6, 4], [-12, 6, 4], [8, -8, 3]]) part(pc, (s) => bend(s, [P(15 + dx * 0.3, 15 + dy * 0.3), P(15 + dx * 0.8 + dy * 0.1, 15 + dy * 0.8), P(15 + dx, 15 + dy)], r, 1.2, BONE));
  part(pc, (s) => ball(s, 15, 15, 8.4, 8.4, BONE));
  ball(pc, 14.6, 15.4, 4.8, 4.8, [PIT, PIT, PIT, PIT, PIT]);
  ball(pc, 14.6, 15.4, 3.4, 3.4, [FIRE_L, FIRE_L, FIRE, FIRE_D, FIRE_N]);
  pc.outline(INK);
}

const titan: TitanArt = {
  head: { w: HEAD_W, h: HEAD_H, frames: 3, pivot: [14, 96], tip: [58, 88], paint: paintHead },
  body: { w: BODY_W, h: BODY_H, frames: 1, pivot: [136, 92], tip: [204, 88], paint: paintBody },
  upper: { w: 60, h: 104, frames: 1, pivot: [31, 22], tip: [29, 88], paint: paintUpper },
  fore: { w: 66, h: 114, frames: 1, pivot: [34, 20], tip: [33, 101], paint: paintFore },
  hand: { w: 110, h: 95, frames: 4, pivot: [54, 14], tip: [54, 90], paint: paintHand },
  hide: { w: 96, h: 96, frames: 1, paint: paintHide },
  ledge: { w: 48, h: 22, frames: 1, paint: paintLedge },
  core: { w: 44, h: 44, frames: 4, paint: paintCore },
  shot: { w: 30, h: 30, frames: 2, paint: paintShot },
};

// ================================================================= the land

const STONE = tones('#ffe2a4', '#f0b070', '#cf7e54', '#95494c', '#562b45');
const FARSTONE = tones('#ffd2a0', '#f7b088', '#e88f7e', '#cf7078', '#b85a74');
const MIDSTONE = tones('#ffdc9c', '#f6b47c', '#df8866', '#b85f64', '#8f4560');

/** A dune: from its crest comes down a line that bends, with the light on one side and the shadow on the other. */
function dune(pc: PixelCanvas, px: number, base: number, h: number, wl: number, wr: number, k: [RGBA, RGBA, RGBA, RGBA], seed: number): void {
  repeat(pc, px, Math.max(wl, wr), (x0) => {
    for (let dx = -wl; dx <= wr; dx++) {
      const x = Math.round(x0 + dx);
      if (x < 0 || x >= pc.w) continue;
      const u = dx < 0 ? 1 + dx / wl : 1 - dx / wr;
      const top = Math.round(base - h * (dx < 0 ? u ** 1.7 : u * u * (3 - 2 * u)));
      for (let y = top; y < pc.h; y++) {
        const d = (y - (base - h)) / h;
        const ridge = Math.sin(d * 3.4 + seed) * 9 * d - Math.sin(seed) * 9 * d - d * wl * 0.18;
        const dark = dx < ridge;
        const wave = (y * 3 + Math.round(Math.sin(dx / 7 + seed) * 4) + dx) % 17;
        pc.set(x, y, dark ? (d > 0.5 && wave < 2 ? k[2] : k[3]) : y - top < 2 ? k[0] : dx < ridge + 2 ? k[0] : wave < 2 && d > 0.15 ? k[2] : k[1]);
      }
    }
  });
}

/** A mountain with a flat top and layers. */
function mesa(pc: PixelCanvas, x0: number, base: number, h: number, w: number, k: Clay, seed: number): void {
  repeat(pc, x0, w, (cx) => {
    for (let y = 0; y < h; y++) {
      const v = y / h;
      const step = v < 0.4 ? 0 : v < 0.52 ? (v - 0.4) * 3 : 0.36 + (v - 0.52) * 0.8;
      const l = Math.round(w * (0.5 + step * 0.5) + noise1(y / 4, seed) * 4);
      const r = Math.round(w * (0.46 + step * 0.5) + noise1(y / 4, seed + 1) * 4);
      for (let dx = -l; dx <= r; dx++) {
        const cut = noise1((dx + 90) / 5, seed + 2);
        const lit = dx > r * 0.25 - cut * 12;
        const band = Math.floor(v * 9 + noise1(dx / 16 + 20, seed + 3) * 0.8) % 3 === 0;
        pc.set(cx + dx, base - h + y, y < 2 ? k[0] : cut > 0.76 ? k[lit ? 3 : 4] : lit ? k[band ? 2 : 1] : k[band ? 4 : 3]);
      }
    }
  });
}

/** Glass that the lightning left: tall splinters, with a face in the light. */
function shards(pc: PixelCanvas, x: number, base: number, list: number[][], k: Clay, line?: RGBA): void {
  const one = (s: PixelCanvas, [dx, h, w, lean]: number[]) => {
    for (let y = 0; y < h; y++) {
      const v = y / h;
      const r = w * (v > 0.72 ? (1 - v) / 0.28 : 0.72 + v * 0.38);
      const cx = x + dx + lean * v;
      for (let xx = Math.round(cx - r); xx <= cx + r; xx++) {
        const u = (xx - cx) / Math.max(0.6, r);
        s.set(xx, Math.round(base - y), u > 0.35 ? k[1] : u > 0.1 ? k[0] : u > -0.5 ? k[2] : k[3]);
      }
    }
  };
  for (const q of list) line ? part(pc, (s) => one(s, q), line) : one(pc, q);
}

/** A needle of stone with signs, straight or broken. */
function obelisk(pc: PixelCanvas, x: number, base: number, h: number, w: number, lean: number, k: Clay, broken: boolean, sign?: RGBA): void {
  for (let y = 0; y < h; y++) {
    const v = y / h;
    const point = !broken && v > 0.88 ? (1 - v) / 0.12 : 1;
    const r = w * (1 - v * 0.42) * point;
    const cx = x + lean * v;
    for (let xx = Math.round(cx - r); xx <= cx + r; xx++) {
      if (broken && v > 0.9 - noise1(xx / 3, 81) * 0.16) continue;
      const u = (xx - cx) / Math.max(1, w * (1 - v * 0.42));
      const lit = u > 0.3;
      const mark = sign && u > -0.62 && u < 0.08 && v > 0.12 && v < 0.8 && y % 9 > 2 && hash2(Math.round((u + 1) * 5), Math.floor(y / 1.5), 82) > 0.5;
      pc.set(xx, Math.round(base - y), mark ? sign! : lit ? (u > 0.86 ? k[0] : k[1]) : u > -0.7 ? k[2] : k[3]);
    }
  }
}

function paintSky(pc: PixelCanvas): void {
  const s = sky(['#b43f70', '#cf5070', '#e96a68', '#f98f62', '#ffb866', '#ffd888', '#fff0bc']);
  const d = s.data;
  const veil = new Float32Array(pc.w);
  for (let y = 0; y < pc.h; y++) {
    const at = (up: number) => ((Math.min(s.h - 1, Math.floor(((y + up) / pc.h) * s.h)) & ~3) | (y & 3)) * s.w;
    const rows = [at(0), at(9), at(20)];
    // Dust that travels in long veils takes the color from lower in the sky
    const thin = 0.7 - Math.sin((y / pc.h) * Math.PI) * 0.05;
    for (let x = 0; x < pc.w; x += 2) {
      const n = y & 1 ? veil[x] : (veil[x] = noise2(x / 32, y / 9, 91, 4) * 0.72 + noise2(x / 12.8, y / 3.5, 92, 10) * 0.28);
      const row = rows[n > thin + 0.05 ? 2 : n > thin - 0.02 ? 1 : 0];
      for (let q = x; q < x + 2; q++) {
        const i = (row + q) * 4;
        pc.set(q, y, [d[i], d[i + 1], d[i + 2], 255]);
      }
    }
  }
}

/** Far away: mesas, and a giant of stone that the sand is still covering. */
function paintFar(pc: PixelCanvas): void {
  const B = 150;
  mesa(pc, 74, B, 82, 58, FARSTONE.map((k) => mix(k, c('#ffc890'), 0.3)) as Clay, 3);
  mesa(pc, 330, B, 96, 44, FARSTONE, 5);
  mesa(pc, 396, B, 64, 34, FARSTONE.map((k) => mix(k, c('#ffc890'), 0.25)) as Clay, 9);
  mesa(pc, 156, B, 50, 40, FARSTONE.map((k) => mix(k, c('#ffc890'), 0.4)) as Clay, 13);
  // The giant: a long face asleep, with the shell of a sea that is gone for a crown
  const K = FARSTONE;
  const gx = 232;
  const S = (pts: Pt[], light = 0, round = 7) => part(pc, (s) => slab(s, curve(pts.map(([x, y]): Pt => [gx + x, y]), 2), K, { round, light: 0.06 + light }), K[4]);
  S([[-52, 150], [-46, 126], [-28, 114], [0, 110], [28, 114], [48, 128], [54, 150]], -0.08, 12);
  // Each turn of the shell is smaller, and leans more
  for (const [x, y, rx, ry] of [[-31, 14, 5, 5], [-27, 22, 9, 7], [-20, 32, 15, 9], [-10, 44, 22, 11], [0, 57, 28, 11]]) S([[x - rx, y + 1], [x - rx * 0.6, y - ry * 0.8], [x + rx * 0.5, y - ry * 0.7], [x + rx, y + 2], [x + rx * 0.7, y + ry * 0.8], [x - rx * 0.7, y + ry * 0.8]], 0.02, 6);
  for (const [x, y, w] of [[-20, 32, 11], [-10, 44, 18], [0, 57, 24]]) for (let i = -w; i <= w; i += 6) crack(pc, [[gx + x + i, y - 3], [gx + x + i - 3, y + 5]], K[3]);
  S([[-22, 70], [-21, 62], [0, 59], [21, 62], [22, 70], [19, 92], [9, 114], [0, 119], [-9, 114], [-19, 92]], 0.02, 10);
  // Lids closed, a nose like a wedge, a mouth that says nothing
  for (const x of [-16, 4]) {
    pc.rect(gx + x, 76, 12, 5, K[1]);
    pc.rect(gx + x, 81, 12, 2, K[4]);
    pc.rect(gx + x + 2, 85, 8, 1, K[3]);
  }
  S([[-2, 72], [3, 72], [5, 93], [-1, 96], [-5, 93]], 0.08, 3);
  pc.rect(gx - 6, 103, 12, 2, K[4]);
  crack(pc, [[gx + 14, 62], [gx + 9, 72], [gx + 16, 82], [gx + 11, 94], [gx + 14, 104]], K[4], K[0]);
  // Needles, and the first glass
  obelisk(pc, 128, B, 74, 6, 5, FARSTONE, false);
  obelisk(pc, 290, B, 52, 5, -6, FARSTONE, true);
  const far = GLASS.map((k) => mix(k, c('#ffc890'), 0.38)) as Clay;
  shards(pc, 20, B, [[-7, 42, 3, -6], [6, 36, 3, 8], [0, 62, 4, 2]], far);
  shards(pc, 364, B - 2, [[5, 38, 3, 6], [-3, 52, 3.4, -4]], far);
  const k: [RGBA, RGBA, RGBA, RGBA] = [c('#ffe2a4'), c('#fcc083'), c('#f3a878'), c('#de8579')];
  for (const [x, h, l, r, s] of [[60, 34, 80, 90, 1], [180, 28, 70, 90, 2], [285, 36, 90, 80, 4], [390, 30, 80, 80, 3]]) dune(pc, x, B + 2, h, l, r, k, s);
}

/** Closer: dunes with sheets of glass, an arch, a hand of stone. */
function paintMid(pc: PixelCanvas): void {
  const B = 170;
  const back: [RGBA, RGBA, RGBA, RGBA] = [c('#ffdc94'), c('#f8b06e'), c('#ea9866'), c('#cf6f6c')];
  const front: [RGBA, RGBA, RGBA, RGBA] = [c('#ffd684'), c('#f2a05c'), c('#e08858'), c('#b95a62')];
  dune(pc, 90, B, 62, 110, 100, back, 2);
  dune(pc, 330, B, 74, 120, 130, back, 5);
  dune(pc, 500, B, 54, 100, 90, back, 1);
  const G = GLASS.map((k) => mix(k, c('#f8b078'), 0.16)) as Clay;
  // Lightning glass on the back of the dunes
  shards(pc, 132, B - 22, [[-14, 34, 4, -10], [16, 28, 4, 12], [-5, 58, 5, -4], [7, 46, 5, 7]], G, G[4]);
  shards(pc, 424, B - 14, [[-12, 26, 3.6, -8], [10, 36, 4.4, 9], [0, 62, 5.4, 2]], G, G[4]);
  // A gate with nothing behind
  const K = MIDSTONE;
  const col = (x: number, h: number, w: number) => part(pc, (s) => {
    for (let y = 0; y < h; y++) {
      const drum = y % 19;
      const r = w - (drum === 0 ? 1 : 0) + (y > h - 5 ? 3 : 0);
      for (let dx = -r; dx < r; dx++) s.set(x + dx, B - y, drum === 0 ? K[4] : dx > r * 0.45 ? K[0] : dx > -r * 0.1 ? K[1] : dx > -r * 0.6 ? K[2] : K[3]);
    }
  }, K[4]);
  col(214, 92, 8);
  col(270, 92, 8);
  part(pc, (s) => {
    for (let x = 200; x < 292; x++) {
      if (x > 240 && x < 249 + noise1(x, 3) * 3) continue; // Its beam is broken
      const sag = x < 245 ? (x - 200) * 0.1 : (284 - x) * 0.05;
      const top = 62 + sag;
      for (let y = top; y < top + 16; y++) s.set(x, Math.round(y), y < top + 2 ? K[0] : y < top + 6 ? K[1] : y < top + 8 ? K[4] : (x >> 2) % 3 ? K[2] : K[3]);
    }
  }, K[4]);
  // A ring of stone as big as a square, half buried: it was a door, or a clock
  part(pc, (s) => {
    for (let y = 66; y < B; y++) {
      for (let x = 0; x < 96; x++) {
        const [dx, dy] = [(x + 0.5 - 48) * 1.08 + (y - 116) * 0.12, y + 0.5 - 116];
        const d = Math.hypot(dx, dy);
        if (d < 30 || d > 45) continue;
        const a = (Math.atan2(dy, dx) / TAU + 1) * 18;
        const g = a - Math.floor(a);
        const i = Math.floor(a) % 18;
        if (i === 14) continue; // One stone fell
        const face = d > 42 ? (dx * LX + dy * LY > 0 ? 0 : 2) : d < 33 ? (dy > 0 || dx < 0 ? 1 : 4) : dx * LX + dy * LY > 4 ? 1 : dx * LX + dy * LY > -18 ? 2 : 3;
        const mark = d > 36 && d < 39 && g > 0.3 && g < 0.75 && i % 3 !== 1;
        s.set(x, y, g < 0.08 ? K[4] : mark ? K[4] : K[face]);
      }
    }
  }, K[4]);
  // Needles, one of them asleep
  part(pc, (s) => obelisk(s, 372, B, 108, 9, 10, K, true, K[4]), K[4]);
  part(pc, (s) => obelisk(s, 536, B, 84, 8, -9, K, false, K[4]), K[4]);
  // Poles of a caravan road, with their flags
  for (const [x, h] of [[176, 62], [316, 54], [470, 66]]) {
    pc.rect(x, B - h, 2, h, K[4]);
    pc.rect(x + 1, B - h, 1, h, K[2]);
    part(pc, (s) => cloth(s, [x - 15, B - h + 3], [x - 1, B - h + 1], 13, tones('#f58a70', '#de5a5c', '#c0485c', '#9a3a58', '#6e2c50'), x, { sway: -4, tear: 0.5 }), c('#7a3050'));
  }
  // In front, lower dunes that bury the feet of everything
  dune(pc, 20, B + 2, 34, 90, 80, front, 3);
  dune(pc, 226, B + 2, 30, 90, 100, front, 1);
  dune(pc, 400, B + 2, 36, 100, 90, front, 6);
  dune(pc, 520, B + 2, 26, 70, 90, front, 4);
  dune(pc, 130, B + 2, 26, 80, 80, front, 5);
  // Sheets of glass where the lightning fell, flat on the sand
  for (const [x, y, w] of [[48, 158, 24], [168, 160, 28], [262, 157, 20], [430, 156, 30], [548, 160, 20], [340, 161, 22]]) {
    repeat(pc, x, w, (cx) => {
      for (let dy = -3; dy <= 3; dy++) {
        const r = Math.round(w * Math.sqrt(1 - (dy / 3.6) ** 2) * (0.86 + hash2(dy + 9, x, 95) * 0.2));
        for (let dx = -r; dx <= r; dx++) {
          const g = (dx + dy * 4 + 200) % 23;
          pc.set(cx + dx, y + dy, dy === -3 || dx > r - 2 ? G[0] : dy > 1 ? G[3] : g < 4 ? G[0] : g < 9 ? G[1] : G[2]);
        }
      }
    });
  }
}

function paintGround(pc: PixelCanvas): void {
  const [W, H] = [pc.w, pc.h];
  const deep = c('#4a2344');
  const bands = ['#cf7a4c', '#e39a5e', '#bd6448', '#d2834f', '#a64f49', '#b85e49', '#8f4349', '#a04e4c', '#753650', '#642f4b'].map((k) => c(k));
  const wave = (x: number, seed: number, amp: number) => (noise2(x / 24, 0, seed, 8) - 0.5) * 2 * amp + (noise2(x / 8, 0, seed + 1, 24) - 0.5) * amp;
  for (let x = 0; x < W; x++) {
    const sand = 15 + wave(x, 101, 4);
    const off = wave(x, 103, 4);
    for (let y = 0; y < H; y++) {
      let k: RGBA;
      if (y < sand) {
        const r = noise2(x / 12, y / 2.4, 104, 16);
        k = y < 2 ? SAND[0] : y > sand - 2 ? SAND[3] : y < 4 ? SAND[1] : r > 0.66 ? SAND[1] : r < 0.2 ? c('#d07e34') : SAND[2];
      } else {
        const v = ((y - sand + off) / (H - 16)) * bands.length;
        const i = Math.max(0, Math.min(bands.length - 1, Math.floor(v)));
        const f = v - Math.floor(v);
        k = bands[i];
        if (f < 0.13) k = mix(k, SAND[1], 0.42);
        else if (f > 0.87) k = mix(k, deep, 0.45);
        else if (hash2(x >> 2, y >> 1, 105) > 0.88) k = mix(k, deep, 0.2);
        const fade = (y - 58) / 30 + (BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.5) * 0.5;
        if (fade > 0.8) k = deep;
        else if (fade > 0.35) k = mix(k, deep, 0.55);
      }
      pc.set(x, y, k);
    }
  }
  const dark = c('#6b3046');
  // A shell as big as a wheel, that was here when this was a sea
  const [sx, sy] = [44, 40];
  for (let a = 0; a < 17; a += 0.05) {
    const r = 1 + a * 0.78;
    const [x, y] = [sx + Math.cos(a) * r, sy + Math.sin(a) * r];
    pc.rect(x - 1, y - 1, 3, 3, Math.sin(a) < 0.1 ? STONE[0] : STONE[1]);
  }
  for (let a = 0; a < 17; a += 0.05) {
    const r = 1 + a * 0.78 - 2.4;
    if (r > 0) pc.set(Math.round(sx + Math.cos(a) * r), Math.round(sy + Math.sin(a) * r), dark);
  }
  // Something with ribs that swam
  for (let i = 0; i < 40; i++) {
    const y = 47 + Math.sin(i / 9) * 3;
    pc.rect(108 + i, y, 1, 2, i % 4 === 3 ? dark : STONE[0]);
    if (i % 4 === 1 && i > 6 && i < 36) {
      const l = Math.round(Math.sin(((i - 4) / 34) * Math.PI) * 9);
      for (let q = 2; q < l + 2; q++) for (const s of [-1, 1]) pc.set(Math.round(108 + i - q * 0.35), Math.round(y + s * q + (s > 0 ? 1 : 0)), q > l ? STONE[3] : STONE[1]);
    }
  }
  slab(pc, curve([[147, 47], [152, 41], [160, 42], [168, 48], [160, 52], [152, 52]], 2), STONE, { round: 3 });
  pc.rect(156, 45, 3, 3, dark);
  // Lightning went in here and turned to glass
  for (const [x0, pts] of [[86, [[0, 1], [3, 10], [-2, 19], [4, 27], [0, 36], [3, 44]]], [182, [[0, 1], [-3, 9], [1, 16], [-2, 24]]]] as Array<[number, number[][]]>) {
    const path = pts.map(([x, y]): Pt => [x0 + x, y]);
    for (let i = 0; i + 1 < path.length; i++) {
      const [a, b] = [path[i], path[i + 1]];
      for (let k = 0; k <= 12; k++) {
        const [x, y] = [a[0] + ((b[0] - a[0]) * k) / 12, a[1] + ((b[1] - a[1]) * k) / 12];
        const r = 2.6 * (1 - y / 60);
        for (let q = -r - 1; q <= r + 1; q++) around(pc, x + q, y, q < -r ? dark : q > r ? dark : q > r * 0.3 ? GLASS[0] : q > -r * 0.4 ? GLASS[1] : GLASS[2]);
      }
    }
  }
  // Loose stones, and a jar that nobody found
  for (let i = 0; i < 12; i++) {
    const [x, y, r] = [hash2(i, 1, 107) * W, 20 + hash2(i, 2, 107) * 38, 1.5 + hash2(i, 3, 107) * 2];
    if (Math.abs(x - 44) < 18 || (x > 100 && x < 172)) continue;
    repeat(pc, x, 5, (cx) => ball(pc, cx, y, r * 1.5, r, STONE));
  }
  part(pc, (s) => jar(s, 18, 62, 7, 62), dark);
  pc.rect(0, 0, W, 1, c('#fff6c8'));
}

// ------------------------------------------------------------------- props

/** Dark signs, cut in the stone. */
function sign(pc: PixelCanvas, x: number, y: number, k: RGBA, lip: RGBA): void {
  // An eye with a wave under it
  for (let i = -5; i <= 5; i++) {
    const h = Math.round(Math.sqrt(Math.max(0, 1 - (i / 5.5) ** 2)) * 3);
    for (const s of [-h, h]) pc.set(x + i, y + s, k);
    pc.set(x + i, y + h + 1, lip);
    pc.set(x + i, y + 7 + (Math.abs(i) % 4 > 1 ? 1 : 0), k);
  }
  pc.rect(x - 1, y - 1, 3, 3, k);
}

function paintRock(pc: PixelCanvas, n: number): void {
  part(pc, (s) => slab(s, [[2, 23], [2, 9], [5, 4], [15, 2], [23, 5], [24, 14], [24, 23]], STONE, { round: 4, light: 0.02 }), INK);
  stain(pc, 3, 3, 21, 20, (x, y) => ((y + (x >> 3)) % 8 === 1 ? STONE[3] : null));
  sign(pc, 13, 11, STONE[4], STONE[0]);
  if (n) {
    crack(pc, [[8, 3], [12, 8], [8, 13], [14, 17], [11, 23]], INK, STONE[0], 1);
    crack(pc, [[12, 8], [19, 10], [23, 8]], INK, STONE[0]);
    crack(pc, [[14, 17], [20, 19], [24, 18]], INK, STONE[0]);
    for (const [x, y] of [[8, 2], [9, 3], [23, 14], [24, 15], [24, 14], [2, 10], [3, 10]]) pc.clear(x, y);
  }
  rim(pc);
}

/** Mud bricks with poles, and glass on top so that nobody jumps over. */
function paintWall(pc: PixelCanvas, n: number): void {
  shards(pc, 13, 20, [[-6, 12, 2.4, -1.5], [6, 13, 2.4, 1.5], [0, 17.5, 3, 0]], GLASS, INK);
  part(pc, (s) => {
    for (let y = 14; y < 66; y++) {
      const row = Math.floor((y - 14) / 6);
      const f = (y - 14) % 6;
      for (let x = 2; x < 24; x++) {
        const u = x + (row % 2) * 5;
        const [i, g] = [Math.floor(u / 10), u % 10];
        const r = hash2(i, row, 111);
        const joint = f === 5 || g === 9;
        const l = (r > 0.7 ? 0.74 : r < 0.25 ? 0.44 : 0.6) + (x > 18 ? 0.22 : x < 6 ? -0.24 : 0) + (f === 0 ? 0.16 : 0);
        if (n && ((row === 1 && i === 1) || (row === 4 && i === 0) || (row === 5 && i === 1)) && !joint) {
          s.set(x, y, f < 2 ? PIT : HOLLOW);
          continue;
        }
        s.set(x, y, joint ? STONE[3] : tone(STONE, l));
      }
    }
  }, INK);
  // It already wants to fall
  const w: Pt[] = n ? [[9, 14], [13, 22], [7, 30], [15, 39], [10, 48], [17, 57], [14, 65]] : [[16, 14], [13, 21], [17, 28], [13, 35]];
  crack(pc, w, INK, STONE[0], n ? 2 : 1);
  if (n) {
    crack(pc, [[13, 22], [19, 26], [22, 24]], INK, STONE[0]);
    crack(pc, [[15, 39], [21, 43]], INK, STONE[0]);
    crack(pc, [[10, 48], [4, 52]], INK, STONE[0]);
  } else crack(pc, [[7, 65], [10, 57], [6, 50]], INK, STONE[0]);
  for (const [x, y] of [[4, 27], [14, 45]]) {
    part(pc, (s) => {
      s.rect(x, y, 6, 3, WOOD[1]);
      s.rect(x, y + 2, 6, 1, WOOD[3]);
      s.rect(x + 5, y, 1, 3, WOOD[0]);
    }, INK);
  }
  rim(pc);
}

/** The rib of something huge, with cloths and a bar that says how low to go. */
function paintBeam(pc: PixelCanvas): void {
  for (let x = 0; x < 24; x++) {
    const thick = 12 + Math.round(Math.sin((x / 24) * TAU));
    pc.set(x, 0, INK);
    for (let y = 0; y < thick; y++) {
      const l = 0.95 - (y / thick) * 0.95;
      const tied = x > 8 && x < 14;
      pc.set(x, 1 + y, tied ? (y + (x >> 1)) % 3 === 0 ? ROPE[4] : tone(ROPE, l + 0.08) : tone(BONE, l));
    }
    if (x === 8 || x === 14) for (let y = 0; y < thick; y++) pc.set(x, 1 + y, SEAM);
    pc.set(x, 1 + thick, INK);
    // Cloths
    for (let y = 2 + thick; y < 35; y++) {
      const second = x > 13;
      const u = second ? (x - 14) / 9 : x / 13;
      const l = 0.44 + Math.sin(u * TAU * 1.2 + y * 0.07) * 0.2 + (y < 17 ? -0.25 : 0);
      const band = y > 28 && y < 31;
      const lozenge = !second && Math.abs(x - 6.5) + Math.abs(y - 22) < 4.5;
      pc.set(x, y, x === 0 || x === 13 ? INK : band || lozenge ? tone(BRASS, l + 0.15) : tone(second ? BLUE : RED, l));
    }
    // The bar: flat, bright, hard
    pc.set(x, 34, INK);
    for (let y = 35; y < 39; y++) pc.set(x, y, x === 0 ? INK : BRASS[[0, 1, 2, 3][y - 35]]);
    pc.set(x, 39, INK);
  }
}

function paintPlat(pc: PixelCanvas): void {
  for (let x = 0; x < 24; x++) {
    for (let y = 0; y < 13; y++) {
      const joint = x === 0 || (y > 5 && y < 11 && x === 12);
      const k = y === 0 ? c('#fff2c0') : y < 3 ? STONE[0] : y === 5 ? STONE[4] : y < 5 ? STONE[1] : y < 10 ? STONE[2] : y < 12 ? STONE[3] : INK;
      pc.set(x, y, joint && y > 0 && y < 12 ? STONE[4] : k);
    }
    // Teeth cut in the edge
    if (Math.abs((x % 12) - 6) < 3 && x % 12) pc.rect(x, 7, 1, 3 - Math.abs((x % 12) - 6), BLUE[1]);
  }
  for (let x = 0; x < 24; x++) if (x % 8 < 5) pc.set(x, 13, x % 8 === 0 || x % 8 === 4 ? INK : STONE[4]);
}

/** Glass as thin as a leaf, already broken. */
function paintWeak(pc: PixelCanvas): void {
  const teeth = [5, 6, 8, 10, 8, 6, 5, 6, 7, 6, 5, 7, 9, 11, 12, 9, 7, 5, 6, 8, 7, 6, 5, 5];
  for (let x = 0; x < 24; x++) {
    const low = teeth[x];
    for (let y = 0; y < low; y++) {
      const g = (x + y * 2) % 24;
      pc.set(x, y, y === 0 ? GLASS[0] : y === low - 1 ? GLASS[3] : g < 3 ? GLASS[0] : g < 9 ? GLASS[1] : GLASS[2]);
    }
    pc.set(x, low, INK);
  }
  crack(pc, [[7, 0], [9, 3], [6, 6]], INK);
  crack(pc, [[9, 3], [14, 4], [17, 7]], INK);
  crack(pc, [[18, 0], [14, 4]], INK);
}

/** A buried jar that breathes sand. */
function paintSpring(pc: PixelCanvas, n: number): void {
  const up = n === 1;
  const top = up ? 14 : 10;
  if (up) {
    for (let y = 2; y < 16; y++) {
      const w = 5 + (y < 6 ? (6 - y) * 1.5 : 0) + noise1(y / 2, 131) * 2;
      for (let x = Math.round(19 - w); x <= 19 + w; x++) if (y > 4 || hash2(x >> 1, y >> 1, 132) > 0.3) pc.set(x, y, Math.abs(x - 19) < w * 0.35 ? SAND[0] : Math.abs(x - 19) < w * 0.75 ? SAND[1] : SAND[2]);
    }
    for (const [x, y] of [[6, 8], [31, 6], [9, 3], [28, 10]]) pc.rect(x, y, 2, 2, SAND[0]);
  }
  part(pc, (s) => {
    for (let y = top; y < 25; y++) {
      const v = (y - top) / (25 - top);
      const w = y < top + 3 ? (up ? 12.5 : 10.5) : 9.5 + Math.sin(v * 2.4) * (up ? 6 : 5);
      for (let x = Math.round(19 - w); x < 19 + w; x++) {
        const u = (x + 0.5 - 19) / w;
        const l = shadeOf(u, (v - 0.5) * 0.6, Math.sqrt(Math.max(0, 1 - u * u)) * 0.9) + 0.06;
        // Arrows that look up
        const k = Math.abs(((x + 0.5 - 19 + 63.5) % 9) - 4.5) + top + 4.5;
        s.set(x, y, y < top + 3 ? tone(BRASS, l + 0.05) : y >= k && y < k + 2.4 ? tone(BLUE, l + 0.1) : tone(CLAYPOT, l));
      }
    }
  }, INK);
  if (!up) {
    for (let x = 11; x < 28; x++) {
      const h = Math.round(Math.sin(((x - 10) / 18) * Math.PI) * 5 + (x % 3 ? 0 : 1));
      for (let y = 0; y < h; y++) pc.set(x, top - 1 - y, y === h - 1 ? SAND[0] : SAND[1]);
    }
  }
  for (const x0 of [1, 28]) for (let i = 0; i < 9; i++) for (let y = 0; y < Math.sin(((i + 0.5) / 9) * Math.PI) * 4; y++) pc.set(x0 + i, 24 - y, y > 1 ? SAND[0] : SAND[1]);
  rim(pc);
}

/** A scorpion that found a hat: a skull too big for it. It looks to the left. */
function paintCritter(pc: PixelCanvas, n: number): void {
  const hit = n === 2;
  const step = n === 1 ? 1 : 0;
  const SHELL = tones('#ffb08a', '#e2604c', '#a83248', '#6a1c3c', '#36122c');
  const FAR = SHELL.map((k) => mix(k, HOLLOW, 0.4)) as Clay;
  // Tail, with a drop of glass
  part(pc, (s) => bend(s, hit ? [[26, 19], [31, 15], [31, 9], [28, 5]] : [[26, 19], [31.5, 14], [30, 6], [23, 4.4]], 3.2, 2, SHELL, 0.04), INK);
  part(pc, (s) => bend(s, hit ? [[28, 5], [25, 5], [24, 9]] : [[24, 4.5], [20.5, 4.5], [19, 9]], 2.7, 0.7, GLASS, 0.1), INK);
  // The pincer of the other side
  part(pc, (s) => bend(s, hit ? [[13, 19], [9, 14], [11, 10]] : [[13, 19], [8, 16 + step], [4, 13 + step]], 1.7, 2.4, FAR, 0.05), INK);
  // Legs
  for (let i = 0; i < 4; i++) {
    const x = 15 + i * 4;
    const o = hit ? (i - 1.5) * 1.6 : (i + step) % 2 ? 2 : -1.4;
    part(pc, (s) => {
      rod(s, [x, 21], [x + o + 1, 24], 1, 0.9, SHELL, 0.1);
      rod(s, [x + o + 1, 24], [x + o, hit ? 25 : 27], 0.9, 0.6, SHELL);
    }, INK);
  }
  part(pc, (s) => slab(s, curve([[11, 19], [16, 15], [24, 14.5], [30, 18], [28, 22.6], [16, 23.6]], 2), SHELL, { round: 4, light: 0.04 }), INK);
  for (const x of [20, 24]) crack(pc, [[x + 1, 14], [x, 18], [x + 1, 23]], SHELL[4]);
  // Its pincer in front, open
  part(pc, (s) => bend(s, hit ? [[13, 21], [7, 19], [5, 15]] : [[14, 22], [9, 24 - step], [6, 22 - step]], 1.8, 2, SHELL, 0.05), INK);
  const [px, py] = hit ? [5, 12] : [5, 20 - step];
  part(pc, (s) => fill(s, [[px - 1.8, py + 3.4], [px - 3.6, py - 0.4], [px - 2.4, py - 4.6], [px - 0.4, py - 0.6], [px + 2.6, py - 4], [px + 3.6, py + 1], [px + 1.6, py + 3.6]], (x) => SHELL[x > px + 0.5 ? 0 : 1]), INK);
  // The hat
  const [hx, hy] = hit ? [2, -4] : [0, step];
  part(pc, (s) => {
    slab(s, curve([[9, 14], [11, 9], [16, 7], [21, 9], [22, 13.6], [19, 17], [14.6, 17], [10.6, 17.6]].map(([x, y]): Pt => [x + hx, y + hy]), 2), BONE, { round: 4, light: 0.02 });
    ball(s, 13 + hx, 12.6 + hy, 2.4, 2.6, [PIT, PIT, PIT, PIT, PIT]);
    ball(s, 18 + hx, 12.2 + hy, 1.7, 2, [PIT, PIT, PIT, PIT, PIT]);
    s.rect(10 + hx, 15 + hy, 1, 2, PIT);
  }, INK);
  if (hit) {
    pc.line(13, 7, 16, 10, FIRE_L);
    pc.line(16, 7, 13, 10, FIRE_L);
  } else pc.rect(12, 12 + hy, 2, 2, FIRE_L);
  rim(pc);
}

/** Sand against the foot of something. */
function drift(pc: PixelCanvas, x0: number, x1: number, h: number, seed: number): void {
  for (let x = x0; x <= x1; x++) {
    const t = Math.round(Math.sin(((x - x0 + 0.5) / (x1 - x0 + 1)) * Math.PI) ** 0.7 * h + (noise1(x / 5, seed) - 0.5) * 2);
    for (let y = 0; y < t; y++) pc.set(x, pc.h - 1 - y, t - y < 2 ? SAND[0] : t - y < 4 ? SAND[1] : SAND[2]);
  }
}

function paintDeco(pc: PixelCanvas, n: number): void {
  const D = SEAM;
  if (n === 0) {
    // An obelisk that lightning cut in two
    shards(pc, 44, 82, [[8, 22, 3.4, 6], [0, 34, 4, 5]], GLASS, D);
    part(pc, (s) => obelisk(s, 27, 82, 76, 12, 5, STONE, true, STONE[4]), D);
    part(pc, (s) => {
      for (let y = 0; y < 9; y++) s.rect(12 - (y > 4 ? 2 : 0), 73 + y, 30 + (y > 4 ? 4 : 0), 1, y === 0 || y === 5 ? STONE[0] : y < 5 ? STONE[2] : STONE[3]);
    }, D);
    crack(pc, [[34, 12], [28, 22], [33, 32], [27, 40]], GLASS[2], GLASS[0], 2);
    drift(pc, 2, 60, 5, 141);
  } else if (n === 1) {
    // A tree of glass: the shape of the lightning that made it
    const limbs: Array<[Pt[], number]> = [
      [[[30, 82], [27, 64], [33, 50], [28, 34], [33, 20], [30, 6]], 5.4],
      [[[28, 62], [17, 54], [14, 44], [6, 38]], 3.6],
      [[[33, 48], [44, 42], [47, 31], [57, 26]], 3.6],
      [[[29, 34], [19, 26], [18, 16], [12, 11]], 2.8],
      [[[33, 22], [42, 17], [44, 8]], 2.4],
      [[[45, 34], [52, 38], [58, 37]], 2],
    ];
    for (const [pts, r] of limbs.slice().reverse()) part(pc, (s) => bend(s, pts, r, 1, GLASS, 0.04, 2), D);
    drift(pc, 10, 52, 6, 142);
  } else if (n === 2) {
    // The cart that did not arrive
    part(pc, (s) => slab(s, [[8, 58], [56, 50], [58, 64], [12, 71]], WOOD, { round: 4 }), D);
    for (const x of [20, 32, 44]) crack(pc, [[x, 57 - (x - 20) * 0.17], [x + 2, 70 - (x - 20) * 0.17]], WOOD[4]);
    for (const [x, y] of [[14, 24], [48, 16]]) part(pc, (s) => rod(s, [x, 60], [x + 2, y], 1.6, 1.4, WOOD), D);
    part(pc, (s) => cloth(s, [11, 26], [53, 17], 24, RED, 9, { hem: BRASS, tear: 0.55, sway: -3, bands: true }), D);
    part(pc, (s) => jar(s, 37, 48, 7, 14), D);
    part(pc, (s) => jar(s, 24, 52, 5.4, -8, BLUE), D);
    part(pc, (s) => wheel(s, 18, 70, 10.5), D);
    part(pc, (s) => jar(s, 50, 76, 5.4, 80, CLAYPOT, true), D);
    drift(pc, 1, 62, 6, 143);
  } else {
    // Ribs of one that came before, with a string of flags
    for (const [x, h, o] of [[16, 52, 8], [29, 66, 12], [44, 56, 10]]) part(pc, (s) => bend(s, [[x - 4, 83], [x - 8, 83 - h * 0.45], [x - 2, 83 - h * 0.85], [x + o, 83 - h]], 4.4, 1, BONE, -0.02), D);
    pc.line(20, 32, 40, 24, D);
    pc.line(40, 24, 56, 31, D);
    [[23, 31], [31, 28], [43, 26], [50, 29]].forEach(([x, y], i) => part(pc, (s) => { for (let q = 0; q < 8; q++) s.rect(x - 3 + q / 2, y + q, 7 - q, 1, tone(i % 2 ? BLUE : RED, 0.62 - q * 0.03)); }, D));
    part(pc, (s) => {
      slab(s, curve([[28, 78], [32, 68], [44, 64], [54, 68], [62, 75], [60, 80], [48, 80], [42, 84], [32, 84]], 2), BONE, { round: 6 });
      ball(s, 45, 72, 3.6, 3.2, [PIT, PIT, PIT, PIT, PIT], 20);
    }, D);
    part(pc, (s) => bend(s, [[33, 71], [26, 66], [24, 58]], 3, 0.8, HORN), D);
    drift(pc, 1, 62, 5, 144);
  }
  pc.outline(D);
  // Softer than what can be touched
  const air = c('#f0a87c');
  stain(pc, 0, 0, pc.w, pc.h, (x, y) => mix(pc.get(x, y), air, 0.26));
}

/** A brazier of brass on the back of three legs. */
function paintBeacon(pc: PixelCanvas, n: number): void {
  if (n) {
    flame(pc, 17, 29, 24, 27, -3, 5, [c('#fffbe0'), c('#ffe36a'), c('#ff8a3a'), c('#e03a4a')]);
    flame(pc, 9, 27, 9, 13, -3, 8, [c('#fffbe0'), c('#ffe36a'), c('#ff8a3a'), c('#e03a4a')]);
    flame(pc, 25, 27, 9, 16, 0, 3, [c('#fffbe0'), c('#ffe36a'), c('#ff8a3a'), c('#e03a4a')]);
  } else {
    for (let x = 6; x < 29; x++) for (let y = 0; y < 3 + hash2(x >> 1, 1, 151) * 3; y++) pc.set(x, 28 - y, (x + y) % 5 === 0 ? c('#8a4a4c') : HOLLOW);
  }
  for (const [x, tx] of [[10, 4], [24, 30], [17, 17]]) part(pc, (s) => bend(s, [[x, 38], [x + (tx - x) * 0.3, 48], [tx, 58]], 2, 1.6, BRASS), INK);
  part(pc, (s) => s.rect(8, 47, 18, 2, BRASS[2]), INK);
  part(pc, (s) => {
    for (let y = 28; y < 40; y++) {
      const v = (y - 28) / 12;
      const w = v < 0.22 ? 14.5 : 13.4 * Math.sqrt(1 - ((v - 0.2) / 0.82) ** 2);
      for (let x = Math.round(17 - w); x < 17 + w; x++) {
        const u = (x + 0.5 - 17) / w;
        const l = shadeOf(u, v * 0.7 - 0.2, Math.sqrt(Math.max(0, 1 - u * u)) * 0.8) + 0.06;
        const hole = v > 0.36 && v < 0.62 && (x + 60) % 6 < 2;
        s.set(x, y, hole ? (n ? c('#ffe36a') : BRASS[4]) : tone(BRASS, l));
      }
    }
  }, INK);
  if (n) for (const x of [5, 28]) part(pc, (s) => cloth(s, [x - 2, 32], [x + 1, 32], 13, RED, x, { tear: 0.2 }), INK);
  drift(pc, 1, 32, 3, 152);
  rim(pc);
}

/** The bell: it waits over a pit, held by two ropes. Under it nothing gets out, not even the sand. */
function paintTrap(pc: PixelCanvas, n: number): void {
  const down = n === 1;
  const B = 109;
  // The pit, with its edge of stone
  part(pc, (s) => {
    for (let y = 0; y < 13; y++) {
      const r = 41 * Math.sqrt(Math.max(0, 1 - ((y - 6) / 7) ** 2));
      for (let x = Math.round(50 - r); x < 50 + r; x++) s.set(x, B - 12 + y, y < 9 && Math.abs(x + 0.5 - 50) < r - 5 && y > 1 ? (y < 4 ? PIT : HOLLOW) : (x >> 3) % 2 ? STONE[y > 8 ? 2 : 1] : STONE[y > 8 ? 3 : 2]);
    }
  }, INK);
  // Two posts of bone and a beam of wood
  for (const x of [12, 88]) {
    part(pc, (s) => bend(s, [[x, 104], [x + (x < 50 ? -3 : 3), 60], [x + (x < 50 ? 4 : -4), 14]], 5, 3.8, BONE), INK);
    part(pc, (s) => lash(s, [x, 58], [x, 66], 6.6), INK);
  }
  part(pc, (s) => bend(s, [[7, 13], [50, down ? 10 : 8], [93, 13]], 4, 4, WOOD, 0.05), INK);
  for (const x of [16, 84]) part(pc, (s) => lash(s, [x - 4, 12.5], [x + 4, 12.5], 6), INK);
  // The wheel where the ropes go
  part(pc, (s) => ball(s, 50, 10, 6.4, 6.4, BRASS), INK);
  ball(pc, 50, 10, 2.4, 2.4, [PIT, PIT, PIT, PIT, PIT]);
  const top = down ? 44 : 27;
  if (down) {
    // The rope broke
    part(pc, (s) => bend(s, [[50, 15], [54, 22], [49, 29], [53, 35]], 1.7, 0.9, ROPE, 0.05), INK);
    part(pc, (s) => bend(s, [[84, 16], [80, 34], [84, 50]], 1.5, 0.8, ROPE, 0.05), INK);
  } else {
    part(pc, (s) => s.rect(49, 15, 3, 9, ROPE[1]), INK);
    for (const [x, tx] of [[14, 26], [86, 74]]) part(pc, (s) => rod(s, [x, 66], [tx, 72], 1.2, 1.2, ROPE, 0.05), INK);
  }
  // The bell: thick glass, that lets the light go through
  part(pc, (s) => {
    const h = 57;
    for (let y = 0; y < h; y++) {
      const v = y / h;
      const w = v < 0.5 ? 27 * Math.sqrt(1 - (1 - v / 0.5) ** 2 * 0.98) : 27 + ((v - 0.5) / 0.5) ** 2.2 * 9;
      const rim = y > h - 6;
      for (let x = Math.round(50 - w); x < 50 + w; x++) {
        const u = (x + 0.5 - 50) / w;
        const a = Math.abs(u);
        const shine = (u > 0.42 && u < 0.62 && v > 0.16 && v < 0.78) || (u > -0.72 && u < -0.64 && v > 0.3 && v < 0.86);
        const band = v > 0.6 && v < 0.67;
        const k = rim ? tone(BRASS, shadeOf(u * 0.9, (y - h + 3) / 4, 0.6) + 0.08) : band ? BRASS[u > 0.3 ? 1 : 2] : shine ? GLASS[0] : a > 0.9 ? GLASS[u > 0 ? 1 : 3] : v < 0.1 ? GLASS[1] : u > 0.1 - v * 0.3 ? GLASS[2] : GLASS[3];
        s.set(x, top + y, k);
      }
    }
  }, INK);
  // What is seen inside: signs that shine when it closes
  for (const [x, y] of [[33, 26], [43, 24], [53, 24]]) {
    const k = down ? FIRE_W : GLASS[4];
    for (let i = 0; i < 6; i++) {
      pc.set(x - i / 2, top + y + i, k);
      pc.set(x + (i + 1) / 2, top + y + i, k);
    }
    pc.rect(x - 3, top + y + 6, 7, 1, k);
    pc.rect(x, top + y + 3, 1, 2, k);
  }
  part(pc, (s) => {
    ball(s, 50, top - 1, 5, 4.6, BRASS);
  }, INK);
  if (down) {
    // Dust that jumps from both sides
    for (const s of [-1, 1]) for (const [dx, dy, r] of [[38, 101, 5], [42, 96, 4], [34, 103, 4], [44, 103, 3]]) ball(pc, 50 + s * dx, dy, r, r * 0.9, SAND, 0, 0.12);
  }
  drift(pc, 2, 97, 3, 161);
  rim(pc);
}

const land: LandArt = {
  top: '#b43f70',
  bottom: '#4a2344',
  sky: { w: 128, h: 210, frames: 1, paint: paintSky },
  far: { w: 420, h: 150, frames: 1, paint: paintFar },
  mid: { w: 560, h: 170, frames: 1, paint: paintMid },
  ground: { w: 192, h: 90, frames: 1, paint: paintGround },
  rock: { w: 26, h: 24, frames: 2, paint: paintRock },
  wall: { w: 26, h: 66, frames: 2, paint: paintWall },
  beam: { w: 24, h: 40, frames: 1, paint: paintBeam },
  plat: { w: 24, h: 14, frames: 1, paint: paintPlat },
  weak: { w: 24, h: 14, frames: 1, paint: paintWeak },
  spring: { w: 38, h: 25, frames: 2, paint: paintSpring },
  critter: { w: 36, h: 29, frames: 3, paint: paintCritter },
  deco: { w: 64, h: 84, frames: 4, paint: paintDeco },
  beacon: { w: 34, h: 60, frames: 2, paint: paintBeacon },
  trap: { w: 100, h: 110, frames: 2, paint: paintTrap },
  air: { colors: ['#fff3b0', '#ffd35c', '#f0a040', '#ffc0a0'], vx: -1.6, vy: 0.25, size: 3 },
};

export const OSARIO: RealmArt = { titan, land };
