// ============================================================================
// FRAGUA, the Mountain That Swallowed a Factory, and the Burning Stairs.
// Cold basalt and rusty iron outside, fire inside: every gap tells it.
// ============================================================================

import { hash2, hex, mix, PixelCanvas, type RGBA } from '../../sprites/pixels';
import { BAYER, noise1 } from '../../sprites/stageKit';
import { around, clay, INK, limb, lump, repeat, stain, vein, type Clay, type Drawing, type LandArt, type Limb, type Pt, type RealmArt, type TitanArt } from './kit';

const BASALT = clay(hex('#aaa6d6'), hex('#4a4568'), hex('#191528'));
const BLACK = clay(hex('#7c769c'), hex('#322d48'), hex('#120f1e'));
const RUST = clay(hex('#f0b080'), hex('#8c4a3e'), hex('#2e1526'));
const STEEL = clay(hex('#e2e0f6'), hex('#77729a'), hex('#282440'));
const BRASS = clay(hex('#fff2b4'), hex('#d68c30'), hex('#5e2a1e'));
const RED = clay(hex('#ff9a72'), hex('#d23a2c'), hex('#5e1428'));
/** From a coal that dies to white iron. */
const FIRE = ['#4a0e24', '#8e1826', '#d2321e', '#ff6a1a', '#ff9f28', '#ffd34a', '#fff8d0'].map((k) => hex(k));
const RIM = hex('#c9c3f0');
const UNDER = hex('#d2483a');

const dither = (x: number, y: number) => (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

/** Color of something `v` hot, 0 to 1. */
function heat(v: number, x: number, y: number): RGBA {
  return FIRE[Math.max(0, Math.min(6, Math.floor(v * 6.4 - 0.2 + dither(x, y) * 0.9)))];
}

/** One of the five tones. The dithering is only a narrow band between two of them, so that the faces stay clean. */
function tone(t: Clay, light: number, x: number, y: number): RGBA {
  return t[Math.max(0, Math.min(4, Math.floor((1 - light) * 5 - 0.28 + dither(x, y) * 0.56)))];
}

/** Smooth noise out of a table: it repeats after `w` cells to the side and `h` down. For what covers a whole canvas. */
function field(w: number, h: number, seed: number): (x: number, y: number) => number {
  const g = new Float32Array(w * h);
  for (let i = 0; i < g.length; i++) g[i] = hash2(i % w, Math.floor(i / w), seed);
  return (x, y) => {
    const i = Math.floor(x);
    const j = Math.floor(y);
    let u = x - i;
    let v = y - j;
    u *= u * (3 - 2 * u);
    v *= v * (3 - 2 * v);
    const i0 = ((i % w) + w) % w;
    const i1 = i0 + 1 < w ? i0 + 1 : 0;
    const j0 = (((j % h) + h) % h) * w;
    const j1 = j0 + w < g.length ? j0 + w : 0;
    return (g[j0 + i0] * (1 - u) + g[j0 + i1] * u) * (1 - v) + (g[j1 + i0] * (1 - u) + g[j1 + i1] * u) * v;
  };
}

/** Every pixel of a polygon. */
function poly(pc: PixelCanvas, pts: Pt[], fn: (x: number, y: number) => RGBA | null): void {
  const ys = pts.map((p) => p[1]);
  for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= Math.min(pc.h - 1, Math.max(...ys)); y++) {
    const cuts: number[] = [];
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [xi, yi] = pts[i];
      const [xj, yj] = pts[j];
      if (yi > y + 0.5 !== yj > y + 0.5) cuts.push(((xj - xi) * (y + 0.5 - yi)) / (yj - yi) + xi);
    }
    cuts.sort((a, b) => a - b);
    for (let i = 0; i + 1 < cuts.length; i += 2) {
      for (let x = Math.max(0, Math.ceil(cuts[i] - 0.5)); x < Math.min(pc.w, cuts[i + 1] - 0.5); x++) {
        const k = fn(x, y);
        if (k) pc.set(x, y, k);
      }
    }
  }
}

/** The same as `plate` of the kit, but it does the slow part once for each edge: there are hundreds of plates here. */
function plate(pc: PixelCanvas, pts: Pt[], tones: Clay, o: { light?: number; edge?: number; seed?: number; grain?: number; slope?: number } = {}): void {
  const { light = 0.55, edge = 2.4, seed = 1, grain = 0.14, slope = 0.004 } = o;
  const n = pts.length;
  let [cx, cy, area] = [0, 0, 0];
  for (let i = 0; i < n; i++) {
    const [p, q] = [pts[i], pts[(i + 1) % n]];
    cx += p[0] / n;
    cy += p[1] / n;
    area += p[0] * q[1] - q[0] * p[1];
  }
  const turn = area > 0 ? 1 : -1;
  const E = new Float32Array(n * 6);
  for (let i = 0; i < n; i++) {
    const [p, q] = [pts[i], pts[(i + 1) % n]];
    const [ex, ey] = [q[0] - p[0], q[1] - p[1]];
    const len = Math.hypot(ex, ey) || 1;
    E.set([p[0], p[1], ex / len, ey / len, len, ((ey / len) * 0.45 + (ex / len) * 0.62) * turn * 0.5], i * 6);
  }
  poly(pc, pts, (x, y) => {
    let best = edge * edge;
    let lit = 9;
    for (let i = 0; i < n * 6; i += 6) {
      const dx = x + 0.5 - E[i];
      const dy = y + 0.5 - E[i + 1];
      const t = Math.max(0, Math.min(E[i + 4], dx * E[i + 2] + dy * E[i + 3]));
      const [qx, qy] = [dx - E[i + 2] * t, dy - E[i + 3] * t];
      const d = qx * qx + qy * qy;
      if (d < best) {
        best = d;
        lit = E[i + 5];
      }
    }
    const flat = light + ((x - cx) * 0.45 - (y - cy) * 0.62) * slope;
    return tone(tones, lit < 9 ? flat + lit : grain ? flat + (hash2(x >> 1, y >> 1, seed) - 0.5) * grain * 0.8 : flat, x, y);
  });
}

/** Every pixel of a bar: `t` along it (0 to 1), `s` across it (1 on the side of the light, -1 on the other one). */
function strip(pc: PixelCanvas, a: Pt, b: Pt, wa: number, wb: number, fn: (t: number, s: number, x: number, y: number) => RGBA | null): void {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const len = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / len, dy / len];
  const flip = -uy * 0.45 + ux * -0.62 > 0 ? 1 : -1;
  const [p, q] = [wa / 2, wb / 2];
  poly(pc, [[a[0] - uy * p, a[1] + ux * p], [b[0] - uy * q, b[1] + ux * q], [b[0] + uy * q, b[1] - ux * q], [a[0] + uy * p, a[1] - ux * p]], (x, y) => {
    const px = x + 0.5 - a[0];
    const py = y + 0.5 - a[1];
    const t = Math.max(0, Math.min(1, (px * ux + py * uy) / len));
    return fn(t, ((px * -uy + py * ux) * flip * 2) / (wa + (wb - wa) * t), x, y);
  });
}

/** An iron beam with its channel. `h0` and `h1`: how hot each end is. */
function girder(pc: PixelCanvas, a: Pt, b: Pt, wa: number, wb: number, tones: Clay, h0 = 0, h1 = 0): void {
  strip(pc, a, b, wa, wb, (t, s, x, y) => {
    const l = s > 0.78 ? 0.98 : s > 0.42 ? 0.72 : s > 0.24 ? 0.12 : s > -0.4 ? 0.4 : s > -0.52 ? 0.66 : s > -0.84 ? 0.3 : 0.08;
    const v = h0 + (h1 - h0) * t;
    return v > 0.12 + dither(x, y) * 0.12 ? heat(v + (l - 0.45) * 0.34, x, y) : tone(tones, l, x, y);
  });
}

/** A round pipe or a chimney, with bands. */
function pipe(pc: PixelCanvas, a: Pt, b: Pt, wa: number, wb: number, tones: Clay, band = 0, glow = 0): void {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  strip(pc, a, b, wa, wb, (t, s, x, y) => {
    let l = s > 0.86 ? 0.6 : s > 0.4 ? 0.95 : 0.62 + s * 0.52;
    if (band) {
      const k = (t * len) % band;
      if (k < 1) l = 0.05;
      else if (k < 3) l += 0.2;
    }
    if (glow && t > 1 - glow) return heat(0.3 + ((t - 1 + glow) / glow) * 0.45 + s * 0.12, x, y);
    return tone(tones, l, x, y);
  });
}

/** A prism of basalt that ends in a flat broken face. */
function column(pc: PixelCanvas, a: Pt, b: Pt, w: number, seed: number, tones: Clay = BASALT): void {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const cap = Math.min(0.4, (w * 0.42) / len);
  strip(pc, a, b, w * 1.08, w, (t, s, x, y) => {
    if (t > 1 - cap * (1 - s * s * 0.75)) return tone(tones, t > 1 - cap * 0.25 ? 0.98 : 0.86, x, y);
    const joint = hash2(Math.floor((t * len) / 9), Math.round(s * 0.6), seed) > 0.62 && (t * len) % 9 < 1;
    const down = (1 - t) * 0.16;
    return tone(tones, (s < -0.88 || joint ? 0.02 : s > 0.86 ? 0.9 : s > 0.32 ? 0.7 : s > -0.36 ? 0.44 : 0.2) - down, x, y);
  });
}

/** The head of a rivet. */
function rivet(pc: PixelCanvas, x: number, y: number, r = 1.5, tones: Clay = STEEL): void {
  if (r < 2) {
    pc.rect(x - 1, y - 1, 3, 3, tones[4]);
    pc.rect(x - 1, y - 1, 2, 2, tones[2]);
    pc.set(Math.round(x), Math.round(y - 1), tones[0]);
  } else {
    pc.disc(x, y + 0.6, r + 0.7, tones[4]);
    lump(pc, x, y, r, r, tones, { grain: 0 });
  }
}

/** A gear with a hole or a solid middle. */
function cog(pc: PixelCanvas, cx: number, cy: number, r: number, teeth: number, tones: Clay, turn = 0, open = false): void {
  for (let y = Math.floor(cy - r); y <= cy + r; y++) {
    for (let x = Math.floor(cx - r); x <= cx + r; x++) {
      const dx = x + 0.5 - cx;
      const dy = y + 0.5 - cy;
      const d = Math.hypot(dx, dy) / r;
      if (d > 1) continue;
      const a = Math.atan2(dy, dx) + turn;
      if (d > 0.82 && Math.cos(a * teeth) < -0.05) continue;
      const up = (dx * 0.45 - dy * 0.62) / (r * d + 0.01);
      let l = 0.42 + up * 0.3;
      if (d > 0.93) l = 0.6 + up * 0.55;
      else if (d < 0.7 && d > 0.62) l = 0.4 - up * 0.6;
      else if (d <= 0.62 && d > 0.3) {
        if (open && Math.cos(a * 5) < 0.45) continue;
        l = 0.24 + up * 0.1;
      } else if (d <= 0.3 && d > 0.22) l = 0.55 + up * 0.6;
      else if (d < 0.13) l = 0.02;
      pc.set(x, y, tone(tones, l, x, y));
    }
  }
}

/** Links one under another; `sway` moves the low end. */
function links(pc: PixelCanvas, x: number, y0: number, len: number, tones: Clay, sway = 0): void {
  for (let i = 0, y = 0; y < len; y += 6, i++) {
    const px = Math.round(x + sway * (y / len) * (y / len));
    const py = y0 + y;
    if (i % 2) {
      pc.rect(px - 1, py - 1, 3, 8, tones[3]);
      pc.rect(px, py - 1, 2, 7, tones[1]);
      pc.rect(px + 1, py - 1, 1, 5, tones[0]);
    } else {
      pc.rect(px - 3, py, 7, 6, tones[2]);
      pc.rect(px - 3, py, 7, 1, tones[0]);
      pc.rect(px + 2, py, 2, 5, tones[1]);
      pc.rect(px - 3, py + 1, 1, 5, tones[4]);
      pc.rect(px - 1, py + 2, 3, 3, INK);
    }
  }
}

/** A crack made of straight pieces, thinner at its end. */
function crack(pc: PixelCanvas, pts: Pt[], col: RGBA, edge: RGBA, thin = false): void {
  for (const pass of [0, 1]) {
    for (let i = 0; i + 1 < pts.length; i++) {
      const w = thin ? 2 - pass : pass ? (i ? 1 : 2) : i ? 3 : 4;
      const [a, b] = [pts[i], pts[i + 1]];
      const n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])));
      for (let k = 0; k <= n; k++) {
        const x = Math.round(a[0] + ((b[0] - a[0]) * k) / n - w / 2);
        const y = Math.round(a[1] + ((b[1] - a[1]) * k) / n - w / 2);
        for (let yy = 0; yy < w; yy++) for (let xx = 0; xx < w; xx++) if (pc.alpha(x + xx, y + yy)) pc.set(x + xx, y + yy, pass ? col : edge);
      }
    }
  }
}

/** Light of a fire on what is already painted around it. */
function shine(pc: PixelCanvas, cx: number, cy: number, r: number, force = 0.6, col: RGBA = FIRE[3]): void {
  stain(pc, Math.floor(cx - r), Math.floor(cy - r), Math.ceil(r * 2), Math.ceil(r * 2), (x, y) => {
    const v = (1 - Math.hypot(x - cx, y - cy) / r) * force;
    if (v <= 0) return null;
    const k = pc.get(x, y);
    // Three steps, so that it is still pixel art; what already shines stays
    if (k[0] > 200) return null;
    return mix(k, col, Math.floor(v * 4 + dither(x, y)) / 4);
  });
}

/** Cold light on the edges that look at the sky and red light on those that look at the ground, and the dark line. */
function finish(pc: PixelCanvas, up: RGBA | null = RIM, low: RGBA | null = UNDER): void {
  const { w, h, data } = pc;
  const solid = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) solid[i] = data[i * 4 + 3] > 128 ? 1 : 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      if (!solid[i] || data[i * 4] > 196) continue;
      if (up && (!solid[i - w] || (!solid[i + 1] && !solid[i - w + 1]))) pc.set(x, y, mix(pc.get(x, y), up, 0.62));
      else if (low && !solid[i + w] && (x + y) % 5) pc.set(x, y, mix(pc.get(x, y), low, 0.5));
    }
  }
  pc.outline(INK);
}

const turned = (pts: Pt[], [ox, oy]: Pt, deg: number, dx = 0, dy = 0): Pt[] => {
  const [c, s] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
  return pts.map(([x, y]) => [ox + (x - ox) * c - (y - oy) * s + dx, oy + (x - ox) * s + (y - oy) * c + dy]);
};

// --------------------------------------------------------------------- Head

const JOINT: Pt = [47, 70];

function paintHead(pc: PixelCanvas, frame: number): void {
  const roar = frame === 1;
  const hurt = frame === 2;
  const [up, low] = roar ? [-18, 24] : hurt ? [7, 17] : [0, 11];
  const S = (...pts: Pt[]) => turned(pts, JOINT, up, 0, roar ? 4 : hurt ? 3 : 0);
  const J = (...pts: Pt[]) => turned(pts, JOINT, low, hurt ? -5 : 0, roar ? -3 : 0);
  const s1 = (x: number, y: number) => S([x, y])[0];
  const j1 = (x: number, y: number) => J([x, y])[0];

  // The neck: rings of iron with fire between them
  for (let i = 0; i < 4; i++) {
    const x = 12 + i * 9;
    limb(pc, [x + 3, 50 + i], [x - 1, 88 + i * 2], 7, 7, i % 2 ? RUST : BLACK, { grain: 0.06 });
    if (i < 3) strip(pc, [x + 8, 48 + i], [x + 4, 92 + i * 2], 3, 3, (t, _s, px, py) => heat(0.35 + Math.sin(t * Math.PI) * 0.3, px, py));
  }

  // Exhaust pipes that go back as horns, the far one first
  for (const [k, tones] of [[1, BLACK], [0, RUST]] as Array<[number, Clay]>) {
    const pts = S([58 + k * 24, 23 - k * 2], [44 + k * 24, 12 - k * 2], [27 + k * 24, 10 - k * 2]);
    pipe(pc, pts[0], pts[1], 14 - k * 2, 11 - k * 2, tones, 6);
    lump(pc, pts[1][0], pts[1][1], 6 - k, 6 - k, tones, { grain: 0 });
    pipe(pc, pts[1], pts[2], 10 - k * 2, 14 - k * 2, tones, 0, 0.24);
  }

  // The mountain goes on over the back of the head
  for (const [x, y, tx, ty, w] of [[30, 40, 15, 25, 11], [36, 34, 25, 14, 12], [96, 30, 100, 11, 11], [84, 26, 86, 9, 12], [106, 36, 113, 20, 10]]) column(pc, s1(x, y), s1(tx, ty), w, x, BASALT);

  // The throat, that is a furnace
  const mouth: Pt[] = [s1(52, 62), s1(120, 60), s1(roar ? 106 : 118, roar ? 76 : 68), j1(roar ? 104 : 118, roar ? 70 : 74), j1(118, 82), j1(54, 80)];
  const heart: Pt = [(s1(92, 66)[0] + j1(92, 78)[0]) / 2, (s1(92, 66)[1] + j1(92, 78)[1]) / 2];
  const hot = roar ? 1.12 : hurt ? 0.62 : 0.86;
  poly(pc, mouth, (x, y) => heat(hot - Math.hypot((x - heart[0]) / 62, (y - heart[1]) / (roar ? 34 : 24)) * 0.62 + (noise1(x / 5 + y / 9, 5) - 0.5) * 0.16, x, y));

  // Lower jaw: the bucket of an excavator, full of slag
  const chin = J([43, 72], [55, 80], [112, 80], [121, 74], [132, 76], [131, 90], [120, 101], [92, 104], [64, 101], [46, 89]);
  plate(pc, chin, RUST, { light: 0.46, edge: 3, seed: 4, grain: 0.2 });
  plate(pc, J([92, 84], [128, 80], [127, 89], [117, 97], [96, 100]), BASALT, { light: 0.5, edge: 2.6, seed: 8 });
  for (const x of [58, 66, 74, 82]) strip(pc, j1(x, 86), j1(x + 2, 97), 4, 3, (t, s, px, py) => (s < -0.4 ? BLACK[4] : heat((roar ? 0.75 : hurt ? 0.3 : 0.5) - t * 0.3, px, py)));
  for (const [x, y] of [[54, 85], [90, 87], [90, 99], [124, 84], [99, 96], [115, 93]]) rivet(pc, ...j1(x, y));

  // Teeth: the bars of a grate, broken in points, one up and one down
  const fang = (at: (x: number, y: number) => Pt, x: number, y: number, dy: number, w: number) => {
    const m = at(x, y + dy);
    const pts: Pt[] = [at(x - w / 2, y), at(x + w / 2, y), at(x + w / 2 - 0.6, y + dy * 0.62), m, at(x - w / 2 + 0.6, y + dy * 0.62)];
    strip(pc, at(x, y), m, w + 2.4, w * 0.5, () => FIRE[0]);
    plate(pc, pts, STEEL, { light: 0.68, edge: 2, grain: 0, slope: 0.01 });
    poly(pc, pts, (px, py) => (Math.hypot(px - m[0], py - m[1]) < (roar ? 5 : 0) ? heat(0.62, px, py) : null));
  };
  const LOW = [[61, 10], [75, 13], [89, 11], [103, 13], [117, 16]];
  const HIGH = [[67, 12], [81, 14], [96, 12], [110, 15]];
  LOW.forEach(([x, dy], i) => {
    if (!hurt || i !== 2) fang(j1, x, 82 - (i === 4 ? 3 : 0), -dy * (roar ? 1.2 : 1), 9);
  });

  // The skull: a cliff of basalt
  plate(pc, S([20, 58], [22, 38], [36, 22], [58, 13], [88, 13], [110, 25], [121, 40], [118, 47], [126, 60], [121, 68], [60, 70], [44, 82], [28, 76]), BASALT, { light: 0.42, edge: 3, seed: 2, grain: 0.18, slope: 0.006 });
  // Its broken faces
  plate(pc, S([22, 40], [36, 23], [52, 17], [50, 34], [36, 46]), BASALT, { light: 0.62, edge: 2, seed: 5 });
  plate(pc, S([21, 58], [23, 42], [36, 48], [48, 38], [56, 56], [40, 66]), BASALT, { light: 0.32, edge: 2, seed: 6 });
  plate(pc, S([54, 16], [87, 14], [98, 20], [78, 28], [54, 32]), BASALT, { light: 0.74, edge: 2, seed: 7 });

  // The dark hollow of the eyes
  poly(pc, S([60, 40], [92, 38], [121, 48], [122, 56], [92, 62], [66, 62]), (x, y) => BLACK[(x + y) % 5 ? 4 : 3]);

  // One eye is a window with the fire behind it
  const eye = s1(80, 49);
  lump(pc, eye[0], eye[1], 17, 16.5, BRASS, { grain: 0 });
  const look: Pt = [eye[0] + 2.5, eye[1] + 1.5];
  for (let y = -13; y <= 13; y++) {
    for (let x = -13; x <= 13; x++) {
      const d = Math.hypot(x, y);
      if (d > 13) continue;
      const [px, py] = [Math.round(eye[0]) + x, Math.round(eye[1]) + y];
      if (d > 11.4) {
        pc.set(px, py, BRASS[4]);
        continue;
      }
      const e = Math.hypot(px - look[0], py - look[1]);
      const bar = Math.abs(x) < 1 || Math.abs(y - 1) < 1;
      pc.set(px, py, e < (hurt ? 2 : roar ? 3.4 : 4.6) ? FIRE[6] : bar ? FIRE[0] : heat((hurt ? 0.5 : roar ? 1 : 0.86) - e * 0.05, px, py));
    }
  }
  for (let i = 0; i < 8; i++) rivet(pc, eye[0] + Math.cos(i * 0.785 + 0.4) * 14.6, eye[1] + Math.sin(i * 0.785 + 0.4) * 14.2, 1.5, BRASS);

  // The other one, just a rivet
  const dead = s1(111, 52);
  rivet(pc, dead[0], dead[1], 5.5, STEEL);
  strip(pc, [dead[0] - 3, dead[1] + 2], [dead[0] + 3, dead[1] - 2], 2, 2, () => STEEL[4]);

  // Upper lip, and its bars
  HIGH.forEach(([x, dy], i) => fang(s1, x, 71 - (i === 3 ? 4 : 0), dy * (roar ? 1.35 : hurt && i === 1 ? 0.6 : 1), 9.4));
  plate(pc, S([54, 62], [92, 62], [112, 57], [124, 53], [131, 60], [127, 72], [110, 74], [92, 74], [56, 74]), RUST, { light: 0.56, edge: 2.6, seed: 9, grain: 0.2 });
  for (let i = 0; i < 5; i++) rivet(pc, ...s1(62 + i * 11.5, 68));

  // The holes it breathes through
  for (const x of [115, 121]) strip(pc, s1(x + 1.5, 60), s1(x - 1, 67), 3.4, 2.6, (t, s, px, py) => (s > 0.3 ? RUST[4] : heat(roar ? 0.8 : 0.5 - t * 0.2, px, py)));

  // The brow: one heavy visor that says everything about its temper
  const lift = roar ? -3 : hurt ? 6 : 0;
  plate(pc, S([52, 34 + lift], [60, 24], [86, 20], [112, 30], [131, 46], [127, 53], [104, 45], [84, 39], [58, 43 + lift]), RUST, { light: 0.6, edge: 3, seed: 3, grain: 0.18 });
  for (const [x, y] of [[62, 35], [76, 31], [90, 32], [103, 37], [116, 43]]) rivet(pc, ...s1(x, y));

  // The joint of the jaw: a gear
  cog(pc, JOINT[0], JOINT[1] + 2, 15.5, 10, STEEL, roar ? 0.3 : 0);
  rivet(pc, JOINT[0], JOINT[1] + 2, 4, BRASS);

  if (hurt) {
    // The glass is broken, and so is the rock
    for (const pts of [[[-11, -3], [-3, 0], [2, 8]], [[-3, 0], [6, -4], [11, -2]]] as Pt[][]) vein(pc, pts.map(([x, y]) => [eye[0] + x, eye[1] + y] as Pt), BLACK[4], 1);
    crack(pc, S([34, 22], [44, 32], [37, 40], [50, 50], [44, 58]), FIRE[6], FIRE[3]);
    crack(pc, S([92, 14], [97, 22], [88, 27], [96, 36]), FIRE[5], FIRE[2]);
    crack(pc, J([98, 83], [106, 89], [100, 94], [104, 101]), FIRE[5], FIRE[2]);
  }
  if (roar) shine(pc, heart[0] + 6, heart[1], 62, 0.62);
  else shine(pc, heart[0], heart[1], 32, 0.4);
  finish(pc);
}

const head: Limb = { w: 138, h: 126, frames: 3, pivot: [24, 72], tip: [120, 70], paint: paintHead };

// --------------------------------------------------------------------- Hands

/** A finger of beams, from the knuckle to a white-hot nail. */
function finger(pc: PixelCanvas, pts: Pt[], w: number, tones: Clay): void {
  const n = pts.length - 1;
  for (let i = 0; i < n; i++) {
    const last = i === n - 1;
    const [a, b] = [pts[i], pts[i + 1]];
    if (last) {
      // The nail: a chisel
      const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
      const len = Math.hypot(dx, dy);
      const [ux, uy] = [dx / len, dy / len];
      const m: Pt = [a[0] + dx * 0.5, a[1] + dy * 0.5];
      girder(pc, a, m, w, w * 0.92, tones, -0.1, 0.42);
      const o = w * 0.46;
      poly(pc, [[m[0] - uy * o, m[1] + ux * o], [b[0] - uy * 1.6, b[1] + ux * 1.6], [b[0] + uy * 1.6, b[1] - ux * 1.6], [m[0] + uy * o, m[1] - ux * o]], (x, y) => {
        const t = ((x - m[0]) * ux + (y - m[1]) * uy) / (len * 0.5);
        const s = (x - m[0]) * -uy + (y - m[1]) * ux;
        return heat(0.5 + t * 0.62 + (Math.abs(s) > o * 0.6 - t * 2 ? -0.16 : 0.08), x, y);
      });
    } else girder(pc, a, b, w * 1.06, w, tones);
  }
  for (let i = 1; i < n; i++) rivet(pc, pts[i][0], pts[i][1], w * 0.34, STEEL);
}

/** Rings of iron, as those of the neck. */
function wrist(pc: PixelCanvas, a: Pt, b: Pt): void {
  limb(pc, a, b, 13, 14, BLACK, { grain: 0.04 });
  for (const t of [0.15, 0.75]) {
    const [x, y] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    limb(pc, [x - 11, y], [x + 11, y], 4, 4, RUST, { grain: 0 });
  }
}

function paintHand(pc: PixelCanvas, frame: number): void {
  if (frame === 0) {
    wrist(pc, [54, 15], [54, 30]);
    finger(pc, [[28, 38], [12, 56], [8, 91]], 13, BLACK);
    finger(pc, [[82, 38], [99, 58], [102, 92]], 14, RUST);
    finger(pc, [[42, 44], [33, 64], [31, 93]], 14, RUST);
    finger(pc, [[68, 44], [77, 64], [79, 94]], 15, RUST);
    finger(pc, [[55, 44], [55, 66], [55, 94]], 15, RUST);
    // An anvil on the back of the hand
    plate(pc, [[34, 30], [76, 30], [88, 42], [82, 52], [30, 52], [22, 42]], BASALT, { light: 0.44, edge: 3, seed: 3, grain: 0.16 });
    vein(pc, [[27, 47], [44, 50], [58, 48], [72, 50], [84, 46]], FIRE[5], 1, FIRE[3]);
    plate(pc, [[30, 23], [78, 23], [96, 28], [78, 35], [70, 36], [66, 44], [42, 44], [38, 36], [30, 34]], STEEL, { light: 0.5, edge: 2.4, seed: 5, grain: 0.08 });
    for (const [x, y] of [[36, 29], [54, 38], [72, 29]]) rivet(pc, x, y, 2);
  } else if (frame === 1) {
    wrist(pc, [54, 15], [54, 30]);
    plate(pc, [[34, 28], [74, 28], [92, 44], [94, 62], [82, 74], [28, 74], [14, 62], [16, 44]], BASALT, { light: 0.46, edge: 3, seed: 3, grain: 0.18 });
    for (let i = 0; i < 4; i++) {
      const x = 13 + i * 20.5;
      const pts: Pt[] = [[x + 1, 50], [x + 18, 50], [x + 20, 58], [x + 19, 84], [x + 15, 92], [x + 5, 92], [x + 1, 84], [x, 58]];
      plate(pc, pts, RUST, { light: 0.52, edge: 2.8, seed: i, grain: 0.16 });
      poly(pc, pts, (px, py) => (px > x + 6 && px < x + 14 && py > 54 ? tone(RUST, px < x + 8 ? 0.62 : px > x + 12 ? 0.04 : 0.22, px, py) : null));
      poly(pc, pts, (px, py) => (py > 79 + Math.abs(px - x - 10) * 0.3 ? heat(0.3 + (py - 79) * 0.056 - Math.abs(px - x - 10) * 0.02, px, py) : null));
    }
    girder(pc, [16, 60], [66, 69], 16, 15, STEEL);
    poly(pc, [[65, 62], [74, 65], [76, 73], [63, 77]], (x, y) => heat(0.36 + (x - 64) * 0.04, x, y));
    rivet(pc, 17, 60, 6.5, STEEL);
    // The anvil comes forward, over the knuckles
    plate(pc, [[22, 34], [82, 32], [107, 38], [84, 48], [74, 50], [30, 50], [20, 46]], STEEL, { light: 0.54, edge: 2.8, seed: 5, grain: 0.08 });
    for (const x of [30, 46, 62, 78]) rivet(pc, x, 41, 2);
  } else if (frame === 2) {
    wrist(pc, [46, 15], [44, 32]);
    finger(pc, [[58, 34], [78, 14], [106, 24]], 13, BLACK);
    finger(pc, [[62, 42], [84, 34], [107, 47]], 14, RUST);
    finger(pc, [[62, 52], [83, 54], [102, 70]], 14, RUST);
    finger(pc, [[56, 60], [74, 72], [87, 91]], 13, RUST);
    plate(pc, [[28, 28], [58, 28], [70, 40], [68, 60], [52, 70], [30, 64], [20, 46]], BASALT, { light: 0.44, edge: 3, seed: 3, grain: 0.18 });
    vein(pc, [[56, 32], [62, 42], [60, 54], [50, 64]], FIRE[5], 1, FIRE[3]);
    finger(pc, [[32, 58], [38, 78], [62, 90]], 14, STEEL);
    plate(pc, [[22, 26], [56, 24], [58, 34], [50, 38], [48, 48], [56, 56], [28, 58], [32, 48], [30, 38], [6, 34]], STEEL, { light: 0.52, edge: 2.4, seed: 5, grain: 0.08 });
    for (const [x, y] of [[28, 32], [50, 30], [40, 43], [44, 53]]) rivet(pc, x, y, 2);
  } else {
    wrist(pc, [54, 92], [54, 78]);
    finger(pc, [[32, 48], [16, 36], [8, 6]], 13, BLACK);
    finger(pc, [[44, 42], [35, 26], [33, 2]], 14, RUST);
    finger(pc, [[58, 40], [60, 24], [58, 1]], 15, RUST);
    finger(pc, [[72, 44], [82, 28], [83, 5]], 14, RUST);
    finger(pc, [[78, 68], [96, 56], [103, 30]], 14, STEEL);
    plate(pc, [[26, 50], [40, 39], [70, 39], [82, 48], [82, 68], [70, 82], [38, 82], [26, 70]], BASALT, { light: 0.46, edge: 3, seed: 3, grain: 0.18 });
    // A grate in the palm, where it burns what it catches
    lump(pc, 54, 60, 18, 17, RUST, { grain: 0 });
    for (let y = -13; y <= 13; y++) for (let x = -14; x <= 14; x++) if (Math.hypot(x / 14, y / 13) < 1) pc.set(54 + x, 60 + y, ((x + 14) & 7) < 3 ? BLACK[((x + 14) & 7) === 2 ? 1 : 4] : heat(1.06 - Math.hypot(x, y) * 0.045, 54 + x, 60 + y));
    for (let i = 0; i < 8; i++) rivet(pc, 54 + Math.cos(i * 0.785 + 0.4) * 16, 60 + Math.sin(i * 0.785 + 0.4) * 15);
  }
  finish(pc);
}

const hand: Limb = { w: 110, h: 96, frames: 4, pivot: [54, 14], tip: [54, 90], paint: paintHand };

// --------------------------------------------------------------------- Arms

const upper: Limb = {
  w: 62,
  h: 104,
  frames: 1,
  pivot: [31, 28],
  tip: [31, 86],
  paint: (pc) => {
    limb(pc, [31, 40], [31, 86], 15, 15, BLACK, { grain: 0.1 });
    // A piston that helps it
    pipe(pc, [47, 40], [44, 84], 9, 7, STEEL, 12);
    girder(pc, [18, 40], [20, 84], 12, 10, RUST);
    for (const y of [52, 66]) strip(pc, [24, y], [40, y - 2], 4, 4, (t, _s, x, yy) => heat(0.8 - Math.abs(t - 0.5) * 0.7, x, yy));
    rivet(pc, 31, 87, 10, STEEL);
    cog(pc, 31, 87, 8, 8, BRASS);
    // The shoulder: a block of the mountain with an iron plate
    plate(pc, [[14, 8], [34, 3], [50, 9], [58, 26], [54, 44], [36, 53], [14, 47], [4, 30]], BASALT, { light: 0.46, edge: 3.4, seed: 2, grain: 0.2, slope: 0.01 });
    plate(pc, [[22, 11], [42, 10], [51, 26], [44, 40], [22, 42], [11, 28]], RUST, { light: 0.58, edge: 2.8, seed: 7, grain: 0.18, slope: 0.01 });
    for (const [x, y] of [[25, 16], [40, 15], [46, 26], [40, 36], [25, 37], [16, 28]]) rivet(pc, x, y);
    finish(pc);
  },
};

const fore: Limb = {
  w: 66,
  h: 112,
  frames: 1,
  pivot: [33, 18],
  tip: [33, 96],
  paint: (pc) => {
    limb(pc, [33, 18], [33, 40], 14, 18, BLACK, { grain: 0.1 });
    limb(pc, [33, 70], [33, 95], 18, 13.5, BLACK, { grain: 0.1 });
    // A boiler with doors of fire
    plate(pc, [[14, 32], [52, 30], [61, 48], [58, 72], [48, 86], [18, 86], [7, 70], [6, 48]], RUST, { light: 0.52, edge: 3.4, seed: 4, grain: 0.2, slope: 0.01 });
    for (const y of [40, 74]) strip(pc, [7, y], [60, y - 1], 6, 6, (t, s, x, yy) => tone(STEEL, 0.3 + s * 0.34 + t * 0.4, x, yy));
    for (const x of [14, 26, 40, 52]) for (const y of [40, 74]) rivet(pc, x, y);
    plate(pc, [[18, 47], [48, 46], [48, 68], [18, 68]], BLACK, { light: 0.4, edge: 2, grain: 0.05 });
    poly(pc, [[21, 50], [45, 49], [45, 65], [21, 65]], (x, y) => ((x - 21) % 6 < 2 ? BLACK[4] : heat(0.95 - Math.hypot(x - 34, (y - 60) * 1.4) * 0.036, x, y)));
    // Basalt that grew over the elbow
    plate(pc, [[16, 10], [34, 4], [50, 12], [52, 26], [36, 36], [16, 28]], BASALT, { light: 0.5, edge: 3, seed: 5, slope: 0.01 });
    rivet(pc, 33, 19, 6, BRASS);
    shine(pc, 33, 57, 26, 0.35);
    finish(pc);
  },
};

// --------------------------------------------------------------------- Body

/**
 * Broken basalt: plates of about `size` pixels, each one flat, and what burns between them.
 * `wrap`: the drawing repeats after so many plates, in both directions.
 * `form` says how lit a place is, `span` from where to where it goes in each row, and `fire` how hot its cracks are.
 */
function crag(pc: PixelCanvas, x0: number, y0: number, w: number, h: number, size: number, seed: number, tones: Clay, form: (x: number, y: number) => number, span: (y: number) => Pt, fire: (x: number, y: number) => number, wrap = 0): void {
  const [nx, ny] = [Math.ceil(w / size) + 2, Math.ceil(h / size) + 2];
  const sx = new Float32Array(nx * ny);
  const sy = new Float32Array(nx * ny);
  const sl = new Float32Array(nx * ny);
  const m = (n: number) => (wrap ? (n + wrap) % wrap : n);
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const k = j * nx + i;
      const [a, b] = [m(i - 1), m(j - 1)];
      sx[k] = x0 + (i - 1 + 0.12 + hash2(a, b, seed) * 0.76) * size;
      sy[k] = y0 + (j - 1 + 0.12 + hash2(a, b, seed + 1) * 0.76) * size;
      sl[k] = form(sx[k], sy[k]) + (hash2(a, b, seed + 2) - 0.5) * 0.24;
    }
  }
  for (let y = Math.max(0, y0); y < Math.min(pc.h, y0 + h); y++) {
    const [from, to] = span(y);
    for (let x = Math.max(0, x0, Math.ceil(from)); x < Math.min(pc.w, x0 + w, to); x++) {
      const i = Math.floor((x - x0) / size) + 1;
      const j = Math.floor((y - y0) / size) + 1;
      let d1 = 1e9;
      let d2 = 1e9;
      let best = 0;
      for (let b = Math.max(0, j - 1); b <= Math.min(ny - 1, j + 1); b++) {
        for (let a = Math.max(0, i - 1); a <= Math.min(nx - 1, i + 1); a++) {
          const k = b * nx + a;
          const d = (x - sx[k]) * (x - sx[k]) + (y - sy[k]) * (y - sy[k]);
          if (d < d1) {
            d2 = d1;
            d1 = d;
            best = k;
          } else if (d < d2) d2 = d;
        }
      }
      d1 = Math.sqrt(d1);
      const e = Math.sqrt(d2) - d1;
      const v = e < 3.4 ? fire(x, y) : 0;
      if (e < 1.7) {
        pc.set(x, y, v > 0.12 ? heat(v + (e < 0.8 ? 0.16 : 0), x, y) : tones[4]);
        continue;
      }
      const side = ((x - sx[best]) * 0.45 - (y - sy[best]) * 0.62) / (d1 + 0.5);
      const l = sl[best] + (e < 5 ? side * 0.62 : side * 0.12);
      // The cracks light the edges under them
      pc.set(x, y, v > 0.4 && e < 3.4 && side < -0.2 ? mix(tones[3], FIRE[2], 0.55) : tone(tones, l, x, y));
    }
  }
}

/** Light on the trunk: three big eggs, one inside another. */
const EGGS = [[80, 124, 74, 44], [142, 108, 47, 44], [112, 104, 54, 38]];
function trunk(x: number, y: number): number {
  let top = -1;
  let l = 0;
  for (const [cx, cy, rx, ry] of EGGS) {
    const [u, v] = [(x - cx) / rx, (y - cy) / ry];
    const d = u * u + v * v;
    if (d > 1) continue;
    const z = Math.sqrt(1 - d);
    if (z * ry > top) {
      top = z * ry;
      l = 0.5 + 0.62 * (u * 0.45 - v * 0.62 + z * 0.5 - 0.3);
    }
  }
  return top < 0 ? 0.2 : l;
}

/** Where a row of the trunk begins and ends. */
function girth(y: number): Pt {
  let [a, b] = [1e9, -1e9];
  for (const [cx, cy, rx, ry] of EGGS) {
    const v = (y - cy) / ry;
    if (Math.abs(v) >= 1) continue;
    const w = rx * Math.sqrt(1 - v * v);
    a = Math.min(a, cx - w);
    b = Math.max(b, cx + w);
  }
  return [a, b];
}

const body: Limb = {
  w: 240,
  h: 206,
  frames: 1,
  pivot: [134, 104],
  tip: [178, 86],
  paint: (pc) => {
    // Chimneys, behind everything
    for (const [x, y, tx, ty, w, t] of [[158, 74, 155, 32, 17, 1], [132, 62, 125, 9, 22, 0], [40, 84, 26, 48, 15, 1]] as number[][]) {
      pipe(pc, [x, y], [tx, ty], w * 1.15, w * 0.86, t ? BLACK : RUST, 11);
      pipe(pc, [tx + 0.8, ty + 6], [tx, ty], w * 1.2, w * 1.2, t ? STEEL : BLACK);
      poly(pc, [[tx - w * 0.46, ty + 1], [tx + w * 0.42, ty + 1], [tx + w * 0.42, ty - 1.5], [tx - w * 0.46, ty - 1.5]], (px, py) => heat(0.76, px, py));
    }
    // The far crown of basalt, that opens like a fan
    const fan = (n: number, from: number, to: number, r0: number, tones: Clay, seed: number, w: number) => {
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1);
        const a = Math.PI * (from + (to - from) * u);
        const R = r0 + hash2(i, 0, seed) * 22 - Math.abs(u - 0.5) * 16;
        column(pc, [96 + Math.cos(a) * 44, 118 + Math.sin(a) * 30], [96 + Math.cos(a) * R * 1.12, 118 + Math.sin(a) * R * 0.94], w, i + seed, tones);
      }
    };
    fan(12, 1.1, 1.82, 76, BLACK, 60, 14);
    // The factory it swallowed, still with its lights on
    const F = (...pts: Pt[]) => turned(pts, [80, 80], -11, 1, -7);
    const f1 = (x: number, y: number) => F([x, y])[0];
    pipe(pc, f1(97, 60), f1(98, 14), 13, 10, RED, 9);
    pipe(pc, f1(98, 18), f1(98, 13), 14, 14, STEEL);
    plate(pc, F([48, 46], [104, 46], [104, 92], [48, 92]), RED, { light: 0.4, edge: 2, seed: 4, grain: 0.3 });
    for (let i = 0; i < 4; i++) {
      const x = 47 + i * 14.5;
      plate(pc, F([x, 48], [x + 11, 33], [x + 14.5, 48]), STEEL, { light: 0.62, edge: 1.8, seed: i, grain: 0 });
      poly(pc, F([x + 11.6, 37], [x + 14, 46.5], [x + 11.4, 46.5]), (px, py) => heat(0.7, px, py));
    }
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i < 6; i++) {
        const [x, y] = [51 + i * 8.8, 52 + r * 11];
        const on = hash2(i, r, 21) > 0.22;
        poly(pc, F([x, y], [x + 5.6, y], [x + 5.6, y + 7.5], [x, y + 7.5]), (px, py) => (on ? heat(0.92 - (py - f1(x, y)[1]) * 0.04, px, py) : RED[4]));
      }
    }
    // The nearest columns close over it
    fan(6, 1.03, 1.26, 74, BASALT, 90, 15);
    fan(6, 1.52, 1.86, 66, BASALT, 97, 14);
    // The trunk
    const embers = field(12, 12, 8);
    crag(pc, 0, 54, 194, 120, 25, 31, BASALT, trunk, girth, (x, y) => Math.min(0.72, (y - 96) / 66 + embers(x / 22, y / 22) * 0.5 - 0.18));
    // A plate torn open: the gears still turn inside
    plate(pc, [[26, 100], [60, 92], [98, 100], [104, 126], [88, 148], [48, 152], [24, 134]], RUST, { light: 0.46, edge: 3.4, seed: 3, grain: 0.2, slope: 0.005 });
    poly(pc, [[36, 106], [60, 101], [90, 107], [94, 124], [82, 140], [50, 143], [34, 128]], (x, y) => heat(0.62 - Math.hypot((x - 64) / 34, (y - 126) / 24) * 0.5, x, y));
    cog(pc, 54, 122, 18, 12, STEEL, 0.1, true);
    cog(pc, 82, 116, 12, 9, BRASS, 0.2, true);
    for (const [x, y] of [[31, 104], [61, 97], [94, 104], [99, 126], [86, 143], [48, 147], [29, 131]]) rivet(pc, x, y, 2);
    // Ribs of iron around the belly, with a fire that is seen through them
    poly(pc, [[104, 146], [150, 140], [146, 150], [112, 162]], (x, y) => heat(0.9 - Math.abs(x - 126) * 0.016, x, y));
    for (const x of [106, 118, 130, 142]) girder(pc, [x - 3, 130], [x + 3, 162 - (x - 104) * 0.3], 8, 6, STEEL);
    girder(pc, [98, 134], [156, 126], 8, 8, RUST);
    // What it drags
    for (const [x, y, len, sway] of [[42, 155, 36, -9], [68, 162, 30, -7], [92, 163, 18, -5]]) links(pc, x, y, len, STEEL, sway);
    cog(pc, 33, 193, 10, 8, RUST, 0, true);
    // A hook at the end of the other one
    strip(pc, [61, 190], [61, 197], 4, 4, () => STEEL[1]);
    strip(pc, [61, 197], [67, 199], 4, 3, () => STEEL[2]);
    // The collar where the neck comes in
    limb(pc, [170, 62], [180, 112], 12, 13, RUST, { grain: 0.1 });
    limb(pc, [180, 66], [187, 106], 8, 9, BLACK, { grain: 0.1 });
    for (const y of [64, 78, 92, 106]) rivet(pc, 170 + (y - 64) * 0.2, y, 2.4);
    shine(pc, 126, 148, 30, 0.4);
    finish(pc);
  },
};

// ----------------------------------------------------------- Skin and pieces

const hide: Drawing = {
  w: 96,
  h: 96,
  frames: 1,
  paint: (pc) => {
    const embers = field(4, 4, 9);
    crag(pc, 0, 0, 96, 96, 24, 52, BLACK, () => 0.52, () => [0, 96], (x, y) => embers(x / 24, y / 24) * 0.62 - 0.12, 4);
    // Patches of iron
    plate(pc, [[8, 14], [40, 10], [44, 36], [12, 40]], RUST, { light: 0.32, edge: 2.4, seed: 3 });
    for (const [x, y] of [[13, 18], [36, 15], [39, 32], [16, 35]]) rivet(pc, x, y, 1.5, RUST);
    plate(pc, [[54, 56], [88, 52], [90, 82], [58, 86]], STEEL, { light: 0.24, edge: 2.4, seed: 4 });
    for (const [x, y] of [[59, 60], [84, 57], [86, 78], [62, 81]]) rivet(pc, x, y);
    for (let i = 0; i < 4; i++) for (let y = 63; y < 77; y++) for (let x = 0; x < 3; x++) pc.set(65 + i * 5 + x, y, x ? heat(0.12 + (y - 63) * 0.02, x, y) : BLACK[4]);
    cog(pc, 24, 72, 13, 9, RUST.map((k) => mix(k, INK, 0.3)) as Clay);
  },
};

const ledge: Drawing = {
  w: 48,
  h: 22,
  frames: 1,
  paint: (pc) => {
    for (let x = 0; x < 48; x++) {
      const post = x % 24 > 8 && x % 24 < 15;
      const col = [INK, hex('#fff6e2'), STEEL[0], STEEL[1], STEEL[2], STEEL[3], INK];
      for (let y = 0; y < 7; y++) pc.set(x, 3 + y, col[y]);
      for (let y = 10; y < 18; y++) pc.set(x, y, post ? tone(STEEL, x % 24 === 14 ? 0.9 : 0.55, x, y) : y === 10 ? RUST[4] : tone(RUST, 0.62 - (y - 10) * 0.045, x, y));
      for (let y = 18; y < 21; y++) pc.set(x, y, [RUST[0], RUST[2], RUST[4]][y - 18]);
      pc.set(x, 21, INK);
    }
    for (const x of [4, 20, 28, 44]) rivet(pc, x, 14, 1.5, BRASS);
    for (const x of [12, 36]) rivet(pc, x, 13, 2);
  },
};

const core: Drawing = {
  w: 44,
  h: 44,
  frames: 4,
  paint: (pc, frame) => {
    const [cx, cy] = [22, 21];
    const gone = frame === 3;
    // The pipe it closes
    pipe(pc, [22, 42], [22, 30], 22, 20, RUST);
    plate(pc, [[6, 37], [38, 37], [40, 42], [4, 42]], STEEL, { light: 0.55, edge: 1.6, grain: 0 });
    for (const x of [9, 17, 27, 35]) rivet(pc, x, 40);
    lump(pc, cx, cy, 18, 17.5, BRASS, { grain: 0 });
    pc.disc(cx, cy, 13.4, BRASS[4]);
    for (let y = -13; y <= 13; y++) {
      for (let x = -13; x <= 13; x++) {
        const d = Math.hypot(x, y);
        if (d > 12.6) continue;
        const lick = (noise1(Math.atan2(y, x) * 3 + 20, 5) - 0.5) * 0.2;
        const v = gone ? 0.36 - d * 0.045 : [0.62, 1.16, 0.96][frame] - d * [0.034, 0.03, 0.036][frame] + lick;
        pc.set(cx + x, cy + y, gone && v < 0.12 ? BLACK[4] : heat(v, cx + x, cy + y));
      }
    }
    if (!gone) {
      // The wheel of the valve
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
        if (frame === 2 && i === 1) continue;
        strip(pc, [cx + Math.cos(a) * 4, cy + Math.sin(a) * 4], [cx + Math.cos(a) * 14, cy + Math.sin(a) * 14], 3.4, 3.4, (_t, s, x, y) => tone(RED, 0.5 + s * 0.4, x, y));
      }
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
        lump(pc, cx + Math.cos(a) * 15.6, cy + Math.sin(a) * 15.6, 3.6, 3.6, RED, { grain: 0 });
      }
      if (frame !== 1) lump(pc, cx, cy, 4.5, 4.5, STEEL, { grain: 0 });
      else pc.disc(cx, cy, 4, FIRE[6]);
    } else {
      // Torn edges, and what is left of the wheel
      for (const [x, y, dx, dy] of [[11, 8, 5, 5], [32, 9, -4, 6], [35, 26, -7, 0], [12, 31, 4, -6], [22, 4, 0, 6]]) plate(pc, [[x - 4, y + 2], [x + 3, y - 3], [x + dx, y + dy]], BRASS, { light: 0.4, edge: 1.3, grain: 0 });
      crack(pc, [[4, 16], [10, 19], [8, 24]], BRASS[4], BRASS[3]);
      crack(pc, [[38, 12], [33, 15], [36, 21]], BRASS[4], BRASS[3]);
      strip(pc, [18, 14], [27, 30], 3.6, 3.6, (_t, s, x, y) => tone(RED, 0.5 + s * 0.4, x, y));
      lump(pc, 28, 32, 3.8, 3.8, RED, { grain: 0 });
    }
    if (frame === 2) {
      crack(pc, [[14, 1], [17, 8], [10, 13], [15, 20], [8, 27]], FIRE[6], FIRE[2]);
      crack(pc, [[41, 20], [33, 17], [30, 25], [36, 32]], FIRE[6], FIRE[2]);
    }
    finish(pc);
  },
};

const shot: Drawing = {
  w: 30,
  h: 30,
  frames: 2,
  paint: (pc, frame) => {
    // An ingot that left the mould too soon
    const R = (...pts: Pt[]) => turned(pts, [15, 15], frame ? 58 : -16);
    const side = (pts: Pt[], v: number) => poly(pc, R(...pts), (x, y) => heat(v, x, y));
    side([[2, 14], [22, 14], [25, 23], [4, 24]], 0.5);
    side([[22, 14], [27, 8], [28.5, 16], [25, 23]], 0.34);
    side([[2, 14], [8, 7], [27, 8], [22, 14]], 0.92);
    // The mark of the house, sunk in it
    side([[7, 13], [10.5, 9], [22, 9.4], [19.4, 13]], 0.66);
    side([[8.6, 13], [11, 10.4], [21, 10.6], [19.4, 13]], 1.1);
    const seam = R([2, 14], [22, 14], [27, 8], [25, 23]);
    for (const [a, b] of [[0, 1], [1, 2], [1, 3]]) pc.line(seam[a][0], seam[a][1], seam[b][0], seam[b][1], FIRE[6]);
    // It begins to go cold from below
    side([[3.4, 21], [7, 22.4], [11, 20.6], [16, 22.6], [20, 21], [24.8, 22], [25, 23], [4, 24]], 0.14);
    finish(pc, null, null);
  },
};

const titan: TitanArt = { head, body, upper, fore, hand, hide, ledge, core, shot };

// ----------------------------------------------------------------- The land

const DUSK = ['#0c0720', '#190b33', '#2c1042', '#4c164a', '#7a2048', '#ac3340', '#dc5a34', '#f8933e'].map((k) => hex(k));

/** Height of a range that repeats: each peak is [x, height, half of its width]. */
function peaks(pc: PixelCanvas, list: number[][], seed: number): (x: number) => number {
  const wrap = Math.round(pc.w / 7);
  const rough = field(wrap, 1, seed);
  return (x) => {
    let h = 0;
    for (const [px, tall, half] of list) {
      let d = Math.abs(x - px);
      d = Math.min(d, pc.w - d) / half;
      // Volcanoes: steep above, wide below
      if (d < 1) h = Math.max(h, Math.min(tall * 0.9, tall * (1 - d) * (1 - d * 0.42)));
    }
    return h + (rough((x * wrap) / pc.w, 0) - 0.5) * 6;
  };
}

function mountains(pc: PixelCanvas, list: number[][], seed: number, lit: RGBA, dark: RGBA, haze: RGBA): void {
  const top = peaks(pc, list, seed);
  const hs = Array.from({ length: pc.w }, (_, x) => top(x));
  const wrap = Math.round(pc.w / 10);
  const ribs = field(wrap, 6, seed + 5);
  for (let x = 0; x < pc.w; x++) {
    const up = hs[(x + 4) % pc.w] - hs[(x + pc.w - 4) % pc.w];
    const y0 = Math.round(pc.h - hs[x]);
    for (let y = Math.max(0, y0); y < pc.h; y++) {
      // Ridges that go down the slope
      const rib = ribs(((x + (up < 0 ? -1 : 1) * (y - y0) * 0.35) * wrap) / pc.w, y / 40);
      const k = (up < 0 ? rib > 0.36 : rib > 0.7) ? lit : dark;
      const v = Math.floor(((y - pc.h + 80) / 80) * 5 + dither(x, y)) / 5;
      pc.set(x, y, v > 0 ? mix(k, haze, v * 0.62) : k);
    }
  }
}

/** Lava that comes down, seen from far away: [x, y, width] at each bend. */
function flow(pc: PixelCanvas, pts: number[][], tones: [RGBA, RGBA, RGBA]): void {
  for (let i = 0; i + 1 < pts.length; i++) {
    const [[x0, y0, w0], [x1, y1, w1]] = [pts[i], pts[i + 1]];
    const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)));
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      const w = w0 + (w1 - w0) * t;
      const x = x0 + (x1 - x0) * t + Math.sin((y0 + k) * 0.3) * 1.3;
      const y = y0 + (y1 - y0) * t;
      for (let d = -Math.ceil(w / 2) - 1; d <= w / 2 + 1; d++) around(pc, x + d, y, Math.abs(d) > w / 2 ? tones[0] : Math.abs(d) > w / 4 || (k + i * 3) % 9 > 6 ? tones[1] : tones[2]);
    }
  }
}

const sky: Drawing = {
  w: 128,
  h: 210,
  frames: 1,
  paint: (pc) => {
    const [sheets, rags] = [field(4, 20, 71), field(8, 40, 72)];
    for (let y = 0; y < 210; y++) {
      const w = Math.max(0, Math.min(1, (y - 40) / 60));
      const v = Math.pow(y / 210, 1.35) * 7;
      for (let x = 0; x < 128; x++) {
        // Smoke in long sheets, lit from below
        const n = w ? sheets(x / 32, y / 13) * 0.65 + rags(x / 16, y / 6) * 0.35 : 0.5;
        const t = v + (n > 0.62 ? 0.9 : n > 0.52 ? 0.3 : n < 0.36 ? -0.7 : 0) * w;
        pc.set(x, y, DUSK[Math.max(0, Math.min(7, Math.floor(t + dither(x, y))))]);
      }
    }
    for (let i = 0; i < 26; i++) pc.set(Math.floor(hash2(i, 1, 73) * 128), Math.floor(hash2(i, 2, 73) * 92), i % 4 ? hex('#6f5a9c') : hex('#f0dcff'));
  },
};

const FAR: [RGBA, RGBA, RGBA] = [hex('#a8323e'), hex('#f0683a'), hex('#ffc060')];

/** Smoke that goes up and to the left, in balls. */
function smoke(pc: PixelCanvas, x: number, y: number, tall: number, r0: number, r1: number, seed: number, cols: [RGBA, RGBA, RGBA]): void {
  const n = Math.ceil(tall / (r0 * 0.9));
  for (const pass of [0, 1, 2]) {
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const r = (r0 + (r1 - r0) * t) * (0.8 + hash2(i, 1, seed) * 0.4) * (1 - pass * 0.27);
      const cx = x - t * t * tall * 0.55 + (hash2(i, 2, seed) - 0.5) * r0 + pass * r * 0.3;
      const cy = y - t * tall + pass * r * (t < 0.4 ? 0.3 : -0.18);
      for (let yy = Math.max(1, Math.floor(cy - r)); yy <= cy + r; yy++) for (let xx = Math.floor(cx - r); xx <= cx + r; xx++) if ((xx - cx) ** 2 + (yy - cy) ** 2 < r * r) around(pc, xx, yy, cols[pass]);
    }
  }
}

const far: Drawing = {
  w: 420,
  h: 150,
  frames: 1,
  paint: (pc) => {
    smoke(pc, 130, 40, 23, 6, 10, 4, [hex('#3a1246'), hex('#5c1c4a'), hex('#8a2c4a')]);
    mountains(pc, [[128, 118, 150], [330, 92, 120], [236, 70, 90], [20, 66, 90], [408, 60, 80]], 81, hex('#5e2352'), hex('#3a1546'), hex('#a03a48'));
    // The mouth of the biggest one
    for (let x = -7; x <= 7; x++) {
      const y = 151 - Math.round(118 * 0.9) + Math.round(Math.abs(x) * 0.12);
      for (let k = -2; k < 3; k++) pc.set(128 + x, y + k, k < 0 ? (Math.abs(x) < 6 ? FAR[2] : FAR[1]) : k < 1 + (8 - Math.abs(x)) * 0.2 ? FAR[1] : FAR[0]);
    }
    flow(pc, [[126, 45, 5], [121, 56, 3], [130, 70, 4], [124, 86, 4], [136, 104, 5], [128, 122, 7], [140, 150, 11]], FAR);
    flow(pc, [[130, 70, 2], [146, 84, 2], [150, 98, 3], [166, 112, 3], [170, 150, 6]], FAR);
    flow(pc, [[329, 69, 3], [336, 80, 3], [328, 92, 3], [340, 112, 5], [334, 150, 8]], FAR);
    // Old foundries, one over another, that go up as stairs
    const [wall, side, glow] = [hex('#4a1a4c'), hex('#74294f'), hex('#ffb055')];
    for (let i = 0; i < 9; i++) {
      const x = 196 + i * 12;
      const y = 124 - i * 7;
      if (i % 2) {
        pc.rect(x + 3, y - 24 - hash2(i, 1, 82) * 12, 4, 40, wall);
        pc.rect(x + 6, y - 24 - hash2(i, 1, 82) * 12, 1, 40, side);
      }
      pc.rect(x, y, 13, 150 - y, wall);
      pc.rect(x, y, 13, 1, side);
      pc.rect(x + 12, y, 1, 150 - y, side);
      for (let k = 0; k < 4; k++) if (hash2(i, k, 83) > 0.4) pc.rect(x + 2 + (k & 1) * 5, y + 4 + (k >> 1) * 7, 3, 3, glow);
    }
    // Their backs go down too
    for (const [x, y] of [[304, 86], [311, 104], [318, 122], [21, 112], [14, 122], [7, 132]]) {
      pc.rect(x, y, 7, 150 - y, wall);
      pc.rect(x, y, 7, 1, side);
      if (x > 300) pc.rect(x + 6, y, 1, 150 - y, side);
    }
    for (let i = 0; i < 5; i++) {
      const x = 28 + i * 11;
      const y = 104 + i * 8;
      pc.rect(x, y, 12, 150 - y, wall);
      pc.rect(x, y, 12, 1, side);
      pc.rect(x + 11, y, 1, 150 - y, side);
      if (i % 2 === 0) pc.rect(x + 4, y - 20, 4, 20, wall);
      if (hash2(i, 5, 83) > 0.3) pc.rect(x + 3, y + 5, 3, 4, glow);
    }
  },
};

/** The colors of what is near, but only to see: from the light to the dark, and its fires. */
const M = { edge: hex('#8c4266'), lit: hex('#5e2c56'), body: hex('#42204a'), dark: hex('#2c1539'), glow: hex('#ff9a48'), core: hex('#ffd98a'), ember: hex('#c2413a') };

const mid: Drawing = {
  w: 560,
  h: 170,
  frames: 1,
  paint: (pc) => {
    const box = (x: number, y: number, w: number, h: number) => {
      pc.rect(x, y, w, h, M.body);
      pc.rect(x, y, 3, h, M.dark);
      pc.rect(x + w - 4, y, 4, h, M.lit);
      pc.rect(x + w - 1, y, 1, h, M.edge);
      pc.rect(x, y, w, 2, M.edge);
    };
    const stack = (x: number, w: number, y: number) => {
      box(x, y, w, 170 - y);
      box(x - 2, y, w + 4, 6);
      for (let k = y + 16; k < 150; k += 18) pc.rect(x, k, w, 2, M.dark);
      pc.rect(x, y - 1, w, 1, M.glow);
    };
    const window = (x: number, y: number, w: number, h: number) => {
      pc.rect(x - 1, y - 1, w + 2, h + 2, M.dark);
      pc.rect(x, y, w, h, M.glow);
      pc.rect(x, y + h - 2, w, 2, M.core);
      pc.rect(x + (w >> 1), y, 1, h, M.dark);
    };
    const hang = (x: number, y0: number, len: number) => {
      for (let y = 0; y < len; y += 5) {
        pc.rect(x - 1, y0 + y, 3, 4, y % 10 ? M.lit : M.edge);
        pc.set(x, y0 + y + 1, M.dark);
      }
    };
    const puff: [RGBA, RGBA, RGBA] = [hex('#331541'), hex('#4c1d4c'), hex('#75294e')];
    // Chimneys and their smoke
    smoke(pc, 98, 34, 18, 6, 8, 6, puff);
    smoke(pc, 263, 46, 27, 5, 9, 9, puff);
    stack(88, 16, 32);
    stack(112, 12, 56);
    stack(66, 13, 72);
    stack(256, 13, 46);
    // The aqueduct that carries lava: piers, arches and a channel
    for (let x = 318; x < 520; x++) {
      const u = ((x - 318) % 50) - 25;
      const arch = Math.abs(u) < 19 ? 84 + 19 - Math.sqrt(19 * 19 - u * u) : 170;
      for (let y = 70; y < Math.min(170, arch); y++) pc.set(x, y, y < 74 ? M.edge : u > 19 && u < 22 ? M.edge : u > 0 && u < 23 && y > 84 ? M.lit : (y - 74) % 9 === 0 || (x + (Math.floor((y - 74) / 9) & 1) * 9) % 18 === 0 ? M.dark : M.body);
    }
    pc.rect(318, 66, 202, 4, M.ember);
    pc.rect(318, 66, 202, 2, mix(M.glow, M.ember, 0.35));
    for (let x = 320; x < 516; x += 13) pc.rect(x + (x % 5), 66, 6, 1, M.glow);
    // It falls at its end into a crucible
    flow(pc, [[522, 67, 4], [527, 76, 5], [529, 130, 7]], [M.ember, M.glow, M.core]);
    // A furnace as tall as a tower
    for (let y = 40; y < 170; y++) {
      const v = (y - 40) / 130;
      const w = v < 0.12 ? 15 : v < 0.62 ? 15 + (v - 0.12) * 34 : 32 - (v - 0.62) * 14;
      for (let x = -Math.round(w); x <= w; x++) {
        const s = x / w;
        pc.set(196 + x, y, y % 22 < 2 ? (s > 0.2 ? M.edge : M.dark) : s > 0.94 ? M.edge : s > 0.5 ? M.lit : s > -0.6 ? M.body : M.dark);
      }
    }
    pc.rect(178, 36, 36, 6, M.body);
    pc.rect(178, 36, 36, 1, M.edge);
    pc.rect(184, 34, 24, 2, M.glow);
    for (let y = -13; y <= 13; y++) for (let x = -13; x <= 13; x++) {
      const d = Math.hypot(x, Math.min(0, y));
      if (d < 13) pc.set(197 + x, 128 + y, d > 11 ? M.dark : (x + 13) % 6 === 0 ? M.dark : y > 5 ? M.core : y > -4 ? M.glow : M.ember);
    }
    // A crane that nobody moves any more
    box(286, 58, 8, 112);
    pc.rect(238, 60, 88, 5, M.body);
    pc.rect(238, 60, 88, 1, M.edge);
    pc.line(290, 46, 242, 60, M.lit);
    pc.line(290, 46, 322, 60, M.lit);
    pc.rect(288, 44, 4, 16, M.lit);
    hang(244, 65, 38);
    pc.rect(238, 103, 14, 10, M.body);
    pc.rect(238, 103, 14, 1, M.edge);
    pc.rect(240, 101, 10, 2, M.glow);
    // The stairs: terraces of brick with windows, that go up and down without an end
    const steps = [30, 30, 44, 58, 58, 44, 32, 32, 26, 26, 34, 34, 48, 62, 62, 44];
    steps.forEach((h, i) => {
      const x = i * 35;
      const y = 170 - h;
      const next = steps[(i + 1) % 16];
      const last = steps[(i + 15) % 16];
      for (let yy = y; yy < 170; yy++) for (let xx = x; xx < x + 35; xx++) pc.set(xx, yy, (yy - y) % 8 === 7 || (xx + (Math.floor((yy - y) / 8) & 1) * 7) % 14 === 0 ? M.dark : hash2(Math.floor((xx + (Math.floor((yy - y) / 8) & 1) * 7) / 14), Math.floor((yy - y) / 8) + i, 91) > 0.74 ? M.lit : M.body);
      pc.rect(x, y, 35, 3, M.lit);
      pc.rect(x, y, 35, 1, M.edge);
      if (next < h) pc.rect(x + 33, y, 2, h - next, M.edge);
      if (last < h) pc.rect(x, y + 3, 2, h - last, M.dark);
      // Steps between one terrace and the next one
      if (next > h) for (let k = 0; k < (next - h) / 4; k++) {
        pc.rect(x + 35 - k * 4 - 4, y - (next - h) + k * 4 + 4, 4, (next - h) - k * 4, M.body);
        pc.rect(x + 35 - k * 4 - 4, y - (next - h) + k * 4 + 4, 4, 1, M.edge);
      }
      if (i % 3 !== 1) for (const k of [7, 21]) if (hash2(i, k, 92) > 0.3) window(x + k, y + 9, 7, h > 40 ? 12 : 8);
      if (i % 3 === 1) {
        // A pipe along the wall
        pc.rect(x, y + 11, 35, 5, M.lit);
        pc.rect(x, y + 11, 35, 1, M.edge);
        pc.rect(x + 14, y + 9, 5, 9, M.body);
        pc.rect(x + 14, y + 9, 5, 1, M.edge);
      }
    });
    // Haze over the ground, so that nothing here is taken for something to jump on
    for (let y = 128; y < 170; y++) for (let x = 0; x < 560; x++) if ((y - 128) / 42 > dither(x, y) * 1.25 && pc.alpha(x, y)) pc.set(x, y, mix(pc.get(x, y), hex('#8a3048'), 0.26));
  },
};

const NIGHT = hex('#120c1c');

const ground: Drawing = {
  w: 192,
  h: 90,
  frames: 1,
  paint: (pc) => {
    // Basalt in columns, with the fire between some of them
    for (let x = 0; x < 192; x++) {
      const i = Math.floor(x / 12);
      const u = x - i * 12;
      const off = Math.floor(hash2(i, 1, 95) * 17);
      const warm = hash2(i, 2, 95);
      for (let y = 18; y < 90; y++) {
        const deep = (y - 18) / 72;
        const seg = Math.floor((y + off) / 17);
        const in17 = (y + off) % 17;
        let l = u > 9 ? 0.74 : u > 4 ? 0.46 : 0.24;
        l += (hash2(i, seg, 96) - 0.5) * 0.22 - deep * 0.3;
        if (in17 === 0) l = 0;
        else if (in17 === 1) l += 0.24;
        let k = tone(BASALT, l, x, y);
        if (u < 2) {
          const v = 0.9 - Math.abs(y - 30 - warm * 24) / 30;
          k = warm > 0.4 && v > 0.14 ? heat(v * (u ? 0.62 : 0.86), x, y) : NIGHT;
        }
        const f = Math.floor(deep * 6 + dither(x, y) - 0.6) / 6;
        pc.set(x, y, f > 0 ? mix(k, NIGHT, Math.min(1, f * 1.1)) : k);
      }
    }
    // What was left in there
    cog(pc, 52, 44, 15, 10, RUST, 0.2, true);
    pipe(pc, [96, 40], [150, 40], 11, 11, STEEL, 18);
    pipe(pc, [146, 40], [153, 40], 15, 15, RUST);
    pipe(pc, [94, 40], [100, 40], 15, 15, RUST);
    stain(pc, 34, 26, 122, 36, (x, y) => ((y > 30 + dither(x, y) * 24 && x < 70) || (x > 90 && y > 42 && dither(x, y) > 0.4) ? mix(pc.get(x, y), NIGHT, 0.34) : null));
    // Plates of iron, bolted, with their edge red from the heat
    for (let x = 0; x < 192; x++) {
      const u = x % 48;
      for (let y = 0; y < 19; y++) {
        const k =
          y === 0 ? hex('#fff0c0') : y === 1 ? FIRE[4] : y === 2 ? FIRE[3] : y === 3 ? FIRE[1]
          : y === 18 ? INK
          : u === 0 ? INK
          : y === 4 || u === 47 ? STEEL[1]
          : y === 17 || u === 1 ? STEEL[4]
          : tone(STEEL, 0.5 - (y - 5) * 0.018 + ((x + y) % 8 < 2 && y > 6 && y < 10 && x % 16 < 8 ? 0.22 : 0), x, y);
        pc.set(x, y, k);
      }
    }
    for (let x = 0; x < 192; x += 48) for (const k of [6, 24, 42]) rivet(pc, x + k, 13, 2);
  },
};

// ---------------------------------------------------------------- The props

const rock: Drawing = {
  w: 26,
  h: 24,
  frames: 2,
  paint: (pc, frame) => {
    plate(pc, [[1, 23], [2, 14], [6, 11], [8, 4], [14, 2], [19, 5], [20, 9], [24, 13], [24, 23]], BASALT, { light: 0.46, edge: 1.6, seed: 3, slope: 0.012 });
    plate(pc, [[8, 4], [14, 2], [19, 5], [16, 11], [10, 12]], BASALT, { light: 0.9, edge: 1, seed: 4 });
    plate(pc, [[16, 11], [20, 9], [24, 13], [24, 20], [18, 19]], BASALT, { light: 0.7, edge: 1.2, seed: 5 });
    plate(pc, [[2, 14], [6, 11], [10, 12], [9, 21], [1, 22]], BASALT, { light: 0.3, edge: 1.2, seed: 6 });
    crack(pc, [[2, 18], [8, 16], [11, 20], [17, 18], [23, 21]], FIRE[5], FIRE[2], true);
    crack(pc, [[8, 16], [10, 12]], FIRE[4], FIRE[2], true);
    if (frame) {
      crack(pc, [[13, 2], [11, 7], [16, 11], [13, 15], [17, 18]], FIRE[6], FIRE[3]);
      crack(pc, [[23, 14], [19, 14], [16, 11]], FIRE[6], FIRE[3], true);
      crack(pc, [[10, 12], [5, 12]], FIRE[6], FIRE[3], true);
    }
    finish(pc, RIM, null);
  },
};

const wall: Drawing = {
  w: 26,
  h: 66,
  frames: 2,
  paint: (pc, frame) => {
    const tilt = frame ? 1.5 : 0;
    plate(pc, [[4, 2], [22, 2], [23, 65], [3, 65]], BLACK, { light: 0.4, edge: 2 });
    plate(pc, [[2, 45], [24, 44], [24, 65], [2, 65]], RUST, { light: 0.46, edge: 2.2, seed: 2, grain: 0.3 });
    plate(pc, [[2, 23 + tilt], [24, 24 - tilt], [24, 43], [2, 44]], STEEL, { light: 0.44, edge: 2.2, seed: 3, grain: 0.2 });
    plate(pc, [[2 + tilt, 3], [24, 2 + tilt], [24, 22], [2, 23]], RUST, { light: 0.6, edge: 2.2, seed: 4, grain: 0.3 });
    for (const y of [6, 19, 27, 40, 48, 61]) for (const x of [6, 20]) rivet(pc, x, y);
    // The cracks that say where to hit it
    crack(pc, [[23, 12], [15, 16], [18, 25], [9, 31], [13, 38]], frame ? FIRE[6] : INK, frame ? FIRE[3] : RUST[4]);
    crack(pc, [[9, 31], [3, 35]], frame ? FIRE[5] : INK, frame ? FIRE[2] : RUST[4]);
    if (frame) {
      crack(pc, [[13, 38], [8, 47], [16, 54], [12, 63]], FIRE[6], FIRE[3]);
      crack(pc, [[16, 54], [23, 50]], FIRE[5], FIRE[2]);
      crack(pc, [[15, 16], [8, 11], [9, 4]], FIRE[6], FIRE[3]);
    }
    finish(pc, RIM, null);
  },
};

const beam: Drawing = {
  w: 24,
  h: 40,
  frames: 1,
  paint: (pc) => {
    links(pc, 12, 0, 18, STEEL);
    // The pipe, and a collar where the chain holds it
    for (let x = 0; x < 24; x++) {
      const collar = x > 6 && x < 17;
      for (let y = collar ? 15 : 17; y < 34; y++) {
        const v = (y - 16) / 18;
        pc.set(x, y, tone(collar ? BRASS : RUST, x === 7 ? 0 : v < 0.1 ? 0.7 : v < 0.3 ? 0.98 : 0.86 - v * 0.86, x, y));
      }
      // Stripes on the side that hits heads
      for (let y = 34; y < 39; y++) pc.set(x, y, (x + y) % 12 < 6 ? (y === 34 ? hex('#fff2b4') : hex('#ffc93c')) : hex('#241a30'));
      pc.set(x, 39, INK);
      pc.set(x, collar ? 14 : 16, INK);
    }
    pc.rect(6, 15, 1, 19, INK);
    pc.rect(17, 15, 1, 19, RUST[4]);
    links(pc, 12, 0, 14, STEEL);
    for (const y of [19, 29]) rivet(pc, 12, y, 2);
    // Steam that gets out where it can
    for (const [x, y, k] of [[20, 13, 2.4], [21, 8, 2], [19, 4, 1.4]]) repeat(pc, x, 4, (q) => pc.disc(q, y, k, hex('#cfc6e6', 210)));
  },
};

const plat: Drawing = {
  w: 24,
  h: 14,
  frames: 1,
  paint: (pc) => {
    for (let x = 0; x < 24; x++) {
      const bar = x % 6 < 2;
      for (let y = 0; y < 10; y++) pc.set(x, y, y === 0 ? hex('#f4f0ff') : y === 1 ? STEEL[1] : y === 2 ? STEEL[3] : y > 7 ? (y === 8 ? STEEL[1] : INK) : bar ? (x % 6 ? STEEL[1] : STEEL[3]) : hex('#1a1428'));
    }
    pc.rect(9, 0, 6, 9, STEEL[2]);
    pc.rect(9, 0, 6, 1, hex('#ffffff'));
    rivet(pc, 12, 5, 2, BRASS);
    pc.rect(10, 9, 4, 5, INK);
    pc.rect(11, 9, 2, 4, STEEL[1]);
  },
};

const weak: Drawing = {
  w: 24,
  h: 14,
  frames: 1,
  paint: (pc) => {
    for (let x = 0; x < 24; x++) {
      const sag = Math.round(3.4 + Math.sin((x / 24) * Math.PI * 2) * 0.9 + (x % 24 === 6 || x === 17 ? 2 : 0));
      const v = 0.72 + Math.sin((x / 24) * Math.PI * 4 + 1) * 0.16;
      for (let y = 0; y < sag; y++) pc.set(x, y, y === 0 ? hex('#fff0b0') : heat(v - y * 0.12, x, y));
      pc.set(x, sag, FIRE[0]);
    }
    // Drops that already fall, and the holes that they left
    for (const [x, y, h] of [[6, 5, 4], [17, 5, 6]]) {
      pc.rect(x - 1, y, 3, h, FIRE[2]);
      pc.rect(x, y, 1, h, FIRE[4]);
      pc.rect(x - 1, y + h, 3, 2, FIRE[4]);
    }
    for (const x of [11, 12, 21]) pc.rect(x, 1, 1, 2, FIRE[0]);
  },
};

const spring: Drawing = {
  w: 34,
  h: 22,
  frames: 2,
  paint: (pc, frame) => {
    const y = frame ? 2 : 8;
    if (frame) {
      for (const [x, yy, r] of [[5, 14, 3.4], [28, 14, 3.4], [3, 10, 2], [30, 9, 2.2]]) pc.disc(x, yy, r, hex('#d8d0ee'));
      for (const [x, yy, r] of [[6, 13, 2], [29, 13, 2]]) pc.disc(x, yy, r, hex('#ffffff'));
    }
    pipe(pc, [17, 16], [17, y + 3], 9, 9, STEEL);
    for (let k = y + 6; k < 14; k += 3) pc.rect(13, k, 9, 1, STEEL[4]);
    plate(pc, [[7, 13], [27, 13], [30, 21], [4, 21]], RUST, { light: 0.5, edge: 1.8, seed: 2 });
    rivet(pc, 8, 18);
    rivet(pc, 26, 18);
    pc.disc(17, 17, 3, BRASS[4]);
    pc.disc(17, 17, 2, frame ? FIRE[6] : FIRE[3]);
    // The plate that pushes
    plate(pc, [[3, y], [31, y], [30, y + 4], [4, y + 4]], RED, { light: 0.66, edge: 1.3, grain: 0 });
    for (const x of [9, 17, 25]) for (let k = 0; k < 3; k++) pc.rect(x - k, y + 1 + k, k * 2 + 1, 1, hex('#fff2b4'));
    finish(pc, RIM, null);
  },
};

const critter: Drawing = {
  w: 32,
  h: 26,
  frames: 3,
  paint: (pc, frame) => {
    // A stove that got tired of waiting
    const hit = frame === 2;
    const up = frame === 1 ? 1 : 0;
    const legs = [[[11, 25], [20, 23]], [[9, 23], [22, 25]], [[6, 24], [25, 24]]][frame];
    for (const [x, y] of legs) {
      const from = x < 16 ? 12 : 20;
      strip(pc, [from, 17], [x, y], 4, 3, (_t, s, px, py) => tone(STEEL, 0.5 + s * 0.4, px, py));
      pc.rect(x - 3, y - 1, 5, 2, STEEL[2]);
    }
    const cy = 14 - up;
    pipe(pc, [21, cy - 5], [hit ? 26 : 22, cy - 10], 5, 4, RUST);
    pipe(pc, [hit ? 25 : 22, cy - 9], [hit ? 27 : 22, cy - 11], 7, 7, STEEL);
    lump(pc, 16, cy, 10.5, 8, BLACK, { grain: 0 });
    strip(pc, [7, cy - 4.5], [25, cy - 4.5], 2, 2, (t, _s, x, y) => tone(STEEL, 0.3 + t * 0.6, x, y));
    // Its door is its mouth
    lump(pc, 10, cy + 3, 6.5, 5, RUST, { grain: 0 });
    for (let y = -3; y <= 3; y++) for (let x = -5; x <= 4; x++) if (Math.hypot((x + 0.5) / 5, y / 3.4) < 1) pc.set(10 + x, Math.round(cy + 3) + y, heat((hit ? 0.36 : 0.56) + (y + 3) * 0.05, 10 + x, y + 3));
    if (!hit) for (const x of [7, 11]) pc.rect(x, cy, 2, 3, STEEL[0]);
    if (hit) {
      for (const k of [0, 1]) {
        pc.line(11 + k, cy - 6, 15 + k, cy - 2, FIRE[6]);
        pc.line(11 + k, cy - 2, 15 + k, cy - 6, FIRE[6]);
      }
      crack(pc, [[25, cy - 3], [20, cy], [23, cy + 5]], FIRE[5], FIRE[2], true);
    } else {
      for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (x * x + y * y < 13) pc.set(14 + x, cy - 4 + y, x * x + y * y < 7 ? FIRE[6] : BRASS[4]);
      pc.rect(12, cy - 5, 2, 3, INK);
      // It is in a bad mood
      for (const k of [0, 1]) pc.line(10, cy - 6 - k, 18, cy - 8 - k, k ? STEEL[0] : STEEL[4]);
    }
    rivet(pc, 21, cy + 1);
    finish(pc);
  },
};

const deco: Drawing = {
  w: 64,
  h: 84,
  frames: 4,
  paint: (pc, frame) => {
    if (frame === 0) {
      // A gear bigger than a house, half buried
      cog(pc, 32, 52, 29, 14, RUST, 0.1, true);
      cog(pc, 32, 52, 11, 8, STEEL, 0.3);
      plate(pc, [[2, 83], [6, 72], [16, 76], [26, 70], [38, 77], [50, 69], [60, 75], [62, 83]], BASALT, { light: 0.5, edge: 2.4, seed: 2 });
      crack(pc, [[10, 80], [18, 78], [24, 82]], FIRE[5], FIRE[2]);
      crack(pc, [[40, 82], [48, 77], [56, 80]], FIRE[5], FIRE[2]);
    } else if (frame === 1) {
      // A small forge with its anvil
      pipe(pc, [18, 46], [18, 8], 13, 10, RUST, 10);
      pipe(pc, [18, 12], [18, 6], 15, 15, STEEL);
      plate(pc, [[4, 83], [4, 52], [10, 42], [28, 42], [34, 52], [34, 83]], BASALT, { light: 0.46, edge: 2.8, seed: 3 });
      poly(pc, [[10, 80], [10, 62], [14, 56], [24, 56], [28, 62], [28, 80]], (x, y) => heat(1.1 - Math.hypot(x - 19, (y - 76) * 0.8) * 0.05, x, y));
      for (const x of [13, 18, 23]) pc.rect(x, 57, 2, 23, BLACK[4]);
      plate(pc, [[38, 83], [42, 72], [54, 72], [58, 83]], RUST, { light: 0.4, edge: 2, seed: 4 });
      plate(pc, [[36, 58], [58, 58], [62, 62], [54, 66], [54, 72], [43, 72], [43, 67], [37, 64]], STEEL, { light: 0.6, edge: 2, seed: 5 });
      poly(pc, [[43, 55], [55, 55], [55, 58], [43, 58]], (x, y) => heat(0.8 - Math.abs(x - 49) * 0.05, x, y));
      shine(pc, 19, 70, 24, 0.5);
    } else if (frame === 2) {
      // Pipes with a wheel and a clock of pressure
      pipe(pc, [14, 83], [14, 34], 12, 12, RUST, 16);
      lump(pc, 15, 31, 7, 7, RUST, { grain: 0 });
      pipe(pc, [16, 30], [46, 30], 12, 12, RUST, 14);
      lump(pc, 47, 31, 7, 7, RUST, { grain: 0 });
      pipe(pc, [48, 32], [48, 83], 12, 12, RUST, 16);
      pipe(pc, [31, 83], [31, 20], 8, 8, STEEL, 12);
      pipe(pc, [31, 24], [31, 17], 13, 13, STEEL);
      for (const [x, y] of [[14, 60], [48, 60]]) pipe(pc, [x, y + 3], [x, y - 3], 17, 17, STEEL);
      cog(pc, 14, 46, 11, 6, RED, 0.2, true);
      lump(pc, 47, 46, 9, 9, BRASS, { grain: 0 });
      pc.disc(47, 46, 6, hex('#fff2d0'));
      pc.line(47, 46, 50, 42, RED[3]);
      pc.rect(42, 47, 3, 2, RED[2]);
      for (const [x, y, k] of [[31, 11, 4], [27, 6, 3]]) pc.disc(x, y, k, hex('#b9aed6'));
    } else {
      // A hammer of a press that fell and stayed there, on columns of basalt
      for (const [x, y, w] of [[8, 60, 11], [54, 56, 12], [20, 68, 12], [44, 66, 13], [32, 72, 13]]) column(pc, [x, 86], [x, y], w, x, BASALT);
      pc.rect(0, 83, 64, 1, [0, 0, 0, 0]);
      girder(pc, [36, 60], [50, 6], 9, 8, RUST);
      plate(pc, ...([turned([[14, 46], [48, 46], [52, 52], [52, 66], [48, 72], [14, 72], [10, 66], [10, 52]], [32, 60], 14), STEEL, { light: 0.5, edge: 3, seed: 6 }] as [Pt[], Clay, object]));
      for (const [x, y] of turned([[17, 52], [45, 52], [17, 66], [45, 66]], [32, 60], 14)) rivet(pc, x, y, 2);
      strip(pc, turned([[20, 59]], [32, 60], 14)[0], turned([[42, 59]], [32, 60], 14)[0], 4, 4, (_t, _s, x, y) => heat(0.5, x, y));
    }
    // It is only to see: softer than what can be touched
    stain(pc, 0, 0, 64, 84, (x, y) => mix(pc.get(x, y), M.body, 0.42));
    pc.outline(M.dark);
  },
};

const beacon: Drawing = {
  w: 34,
  h: 60,
  frames: 2,
  paint: (pc, frame) => {
    // A lamp of the forge, on a post with a foot
    plate(pc, [[8, 59], [10, 52], [24, 52], [26, 59]], BASALT, { light: 0.55, edge: 1.8 });
    girder(pc, [17, 53], [17, 34], 7, 7, RUST);
    plate(pc, [[5, 28], [29, 28], [25, 36], [9, 36]], STEEL, { light: 0.55, edge: 1.8 });
    if (frame) {
      const lick = (k: number, v: number) => poly(pc, [[17 - 9 * k, 28], [17 - 10 * k, 20], [17 - 5 * k, 14 + 3 * (1 - k)], [17 - 5 * k, 20], [17 + k, 3 + 14 * (1 - k)], [17 + 5 * k, 15 + 2 * (1 - k)], [17 + 8 * k, 12 + 6 * (1 - k)], [17 + 10 * k, 21], [17 + 9 * k, 28]], (x, y) => heat(v + (y - 14) * 0.012, x, y));
      lick(1, 0.4);
      lick(0.7, 0.66);
      lick(0.4, 0.95);
    } else {
      for (const [x, y] of [[11, 27], [16, 25], [22, 26]]) lump(pc, x, y, 4, 3.4, BLACK, { grain: 0 });
      pc.rect(15, 26, 2, 1, FIRE[2]);
      pc.rect(20, 27, 2, 1, FIRE[2]);
    }
    // Its cage
    for (const [x, b] of [[6, 5], [28, 29]]) strip(pc, [b, 28], [x, 12], 2.4, 2.4, (_t, s, px, py) => tone(STEEL, 0.5 + s * 0.4, px, py));
    for (const x of [4, 28]) pc.rect(x, 10, 3, 3, BRASS[1]);
    rivet(pc, 17, 32, 2, BRASS);
    for (const [x, y] of [[13, 56], [21, 56]]) rivet(pc, x, y);
    if (frame) shine(pc, 17, 26, 24, 0.5);
    finish(pc);
  },
};

const trap: Drawing = {
  w: 100,
  h: 110,
  frames: 2,
  paint: (pc, frame) => {
    // The frame that holds it
    for (const x of [12, 88]) {
      girder(pc, [x, 104], [x, 12], 11, 10, RUST);
      plate(pc, [[x - 10, 109], [x - 7, 100], [x + 7, 100], [x + 10, 109]], BASALT, { light: 0.56, edge: 2 });
    }
    girder(pc, [4, 10], [96, 10], 12, 12, STEEL);
    girder(pc, [14, 32], [30, 14], 6, 6, RUST);
    girder(pc, [86, 32], [70, 14], 6, 6, RUST);
    for (const x of [12, 34, 66, 88]) rivet(pc, x, 10, 2.4, BRASS);
    const T = (...pts: Pt[]) => (frame ? turned(pts, [50, 52], -68, 6, -2) : pts);
    const t1 = (x: number, y: number) => T([x, y])[0];
    if (frame) {
      // What it had inside, that falls as a river
      poly(pc, [[20, 50], [34, 44], [40, 62], [36, 109], [14, 109], [18, 70]], (x, y) => heat(1.02 - Math.abs(x - 28 + (y - 50) * 0.04) * 0.05 + (noise1(x / 3 + y / 14, 7) - 0.5) * 0.2, x, y));
      poly(pc, [[2, 109], [8, 102], [22, 98], [44, 100], [60, 104], [66, 109]], (x, y) => heat(0.92 - Math.abs(x - 28) * 0.014, x, y));
    }
    links(pc, 30, 16, frame ? 24 : 26, STEEL);
    links(pc, 70, 16, frame ? 24 : 26, STEEL);
    // The ladle
    const pot = T([22, 44], [78, 44], [74, 74], [64, 88], [36, 88], [26, 74]);
    plate(pc, pot, BLACK, { light: 0.52, edge: 3.4, seed: 3, slope: 0.01 });
    strip(pc, t1(24, 58), t1(76, 58), 5, 5, (t, s, x, y) => tone(STEEL, 0.3 + t * 0.4 + s * 0.3, x, y));
    strip(pc, t1(28, 74), t1(72, 74), 4, 4, (t, s, x, y) => tone(STEEL, 0.3 + t * 0.4 + s * 0.3, x, y));
    crack(pc, T([40, 62], [44, 68], [40, 73]), FIRE[4], FIRE[2]);
    crack(pc, T([58, 77], [62, 81], [59, 86]), FIRE[4], FIRE[2]);
    // The metal, and the lip it runs over
    poly(pc, T([22, 45], [26, 39], [50, 37], [74, 39], [78, 45], [50, 48]), (x, y) => heat(1.1 - Math.hypot(x - t1(50, 42)[0], y - t1(50, 42)[1]) * 0.016, x, y));
    plate(pc, T([14, 42], [22, 43], [50, 47], [78, 43], [83, 43], [79, 51], [50, 53], [22, 51]), RUST, { light: 0.62, edge: 1.8, seed: 5 });
    for (const x of [30, 70]) rivet(pc, ...t1(x, 58), 2);
    // The trunnions it turns on
    for (const x of [24, 76]) if (!frame || x === 76) lump(pc, ...t1(x, 56), 6, 6, BRASS, { grain: 0 });
    // The lever that lets it go
    if (!frame) {
      strip(pc, [88, 60], [97, 46], 4, 4, (_t, s, x, y) => tone(RED, 0.5 + s * 0.4, x, y));
      lump(pc, 96, 45, 3, 3, RED, { grain: 0 });
    } else {
      strip(pc, [88, 60], [96, 74], 4, 4, (_t, s, x, y) => tone(RED, 0.5 + s * 0.4, x, y));
      lump(pc, 95.5, 75, 3, 3, RED, { grain: 0 });
    }
    cog(pc, 88, 60, 9, 7, STEEL);
    rivet(pc, 88, 60, 2.6, BRASS);
    shine(pc, frame ? 28 : 50, frame ? 80 : 40, frame ? 40 : 26, 0.45);
    finish(pc);
  },
};

const land: LandArt = {
  top: '#0c0720',
  bottom: '#120c1c',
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
  air: { colors: ['#ff8a1f', '#ffd34a', '#e8431c'], vx: -0.4, vy: -1.1, size: 3, glow: true },
};

export const FRAGUA: RealmArt = { titan, land };
