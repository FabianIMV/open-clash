// The Moth That Ate the Moon: velvet and dust of silver. All the phases of the moon are on its wings,
// the last bite is still in its mouth, and the rest shines through its belly.

import { hash2, hex, type PixelCanvas, type RGBA } from '../pixels';
import { clay, INK, inside, limb, lump, plate, stain, type Clay, type GiantArt, type Pt } from './kit';

const VELVET: Clay = clay(hex('#c9a2ff'), hex('#6d3fc4'), hex('#26124e'));
const FUR: Clay = clay(hex('#ffffff'), hex('#d9d2f6'), hex('#7a6cb8'));
const MOON: Clay = clay(hex('#ffffff'), hex('#fff0b8'), hex('#d0a070'));
const ROCK: Clay = clay(hex('#ffffff'), hex('#c4c8e6'), hex('#5c5c98'));
const NIGHT = hex('#1c0f3e');
const PLUM = hex('#4a2494');
const ROSE = hex('#e070e0');
const GLOW = hex('#fff6cc');
const STAR = hex('#ffffff');

/** A moon with its craters. `phase`: how much of it is in the dark, from 0 to 1; `side`: from where. */
function moon(pc: PixelCanvas, x: number, y: number, r: number, phase: number, side: number): void {
  pc.disc(x, y, r + 3, NIGHT);
  pc.disc(x, y, r + 1.6, ROSE);
  for (let j = Math.floor(-r); j <= r; j++) for (let i = Math.floor(-r); i <= r; i++) {
    if (i * i + j * j > r * r) continue;
    const cut = phase > 0 && Math.hypot(i + side * r * 2 * (1 - phase), j) < r * 1.02;
    pc.set(Math.round(x + i), Math.round(y + j), cut ? NIGHT : i - j > -r * 0.5 ? STAR : MOON[2]);
  }
  if (phase < 0.3 && r > 6) for (const [i, j, k] of [[-3, 2, 1.8], [2, -3, 1.3], [3, 3, 1]]) pc.disc(x + (i * r) / 9, y + (j * r) / 9, (k * r) / 9, MOON[2]);
}

/** One wing: bands of velvet, and a border of night with stars. */
function wing(pc: PixelCanvas, pts: Pt[], root: Pt, far: number, seed: number): void {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= Math.max(...ys); y++) {
    for (let x = Math.max(0, Math.floor(Math.min(...xs))); x <= Math.max(...xs); x++) {
      if (!inside(pts, x + 0.5, y + 0.5)) continue;
      let d = 99;
      for (let i = 0; i < pts.length; i++) {
        const [p, q] = [pts[i], pts[(i + 1) % pts.length]];
        const [ex, ey] = [q[0] - p[0], q[1] - p[1]];
        const t = Math.max(0, Math.min(1, ((x - p[0]) * ex + (y - p[1]) * ey) / (ex * ex + ey * ey)));
        d = Math.min(d, Math.hypot(x - p[0] - ex * t, y - p[1] - ey * t));
      }
      const [dx, dy] = [x - root[0], y - root[1]];
      const r = Math.hypot(dx, dy) / far;
      const a = Math.atan2(dy, dx);
      // Veins that open from the root
      const v = Math.abs((((a * 5.2 + seed) % 1) + 1) % 1 - 0.5) * r * far * 0.4;
      const band = r + Math.sin(a * 10) * 0.03;
      pc.set(x, y, d < 1.7 ? FUR[1] : d < 7 ? (hash2(x >> 1, y >> 1, seed) > 0.93 ? STAR : NIGHT) : d < 8.2 ? ROSE : v < 0.6 && r > 0.2 ? VELVET[0] : band < 0.34 ? PLUM : band < 0.6 ? VELVET[2] : band < 0.68 ? ROSE : VELVET[1]);
    }
  }
}

/** Tufts of hair around a ball. */
const fluff = (pc: PixelCanvas, list: Array<[number, number, number, number]>, tones: Clay = FUR) => {
  for (const [x, y, rx, ry] of list) lump(pc, x, y, rx, ry, tones, { bumps: 2, size: 3.4, seed: x, grain: 0 });
};

/** An antenna as a feather: a stem with barbs on both sides. */
function feather(pc: PixelCanvas, a: Pt, b: Pt, c: Pt, long: number, tones: Clay): void {
  const at = (t: number): Pt => [(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * b[0] + t * t * c[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * b[1] + t * t * c[1]];
  for (let i = 1; i <= 13; i++) {
    const t = i / 13;
    const [p, q] = [at(t - 0.04), at(t)];
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    const [ux, uy] = [(q[0] - p[0]) / l, (q[1] - p[1]) / l];
    const h = long * Math.sin(Math.min(1, 0.22 + t * 0.86) * Math.PI) + 1.5;
    for (const s of [-1, 1]) limb(pc, q, [q[0] + (ux * 0.6 - uy * s) * h, q[1] + (uy * 0.6 + ux * s) * h], 1.1, 0.6, [tones[0], tones[0], tones[s > 0 ? 1 : 2], tones[2], tones[2]], { grain: 0 });
  }
  for (let i = 0; i < 12; i++) limb(pc, at(i / 12), at((i + 1) / 12), 1.5, 1.3, [tones[3], tones[3], tones[3], tones[4], tones[4]], { grain: 0 });
}

const crescent = (pc: PixelCanvas, x: number, y: number, r: number, up: number, thick: number) => {
  // Its dark line first, and then the moon. Somebody bit it below
  for (const e of [1.6, 0]) for (let j = Math.floor(-r - 2); j <= r + 2; j++) for (let i = Math.floor(-r - 2); i <= r + 2; i++) {
    if (Math.hypot(i, j) > r + e || Math.hypot(i, j + up) < thick - e || Math.hypot(i - r * 0.62, j - r) < r * 0.36 - e) continue;
    pc.set(Math.round(x + i), Math.round(y + j), e ? NIGHT : i - j < -r * 0.9 ? MOON[3] : i > 0 ? MOON[0] : MOON[1]);
  }
};

export const NADIR: GiantArt = {
  tones: ['#ffffff', '#fff0b8', '#e39cf0', '#6d3fc4', '#1c0f3e'],
  body: {
    w: 118,
    h: 92,
    frames: 1,
    pivot: [58, 89],
    paint: (pc) => {
      // Small legs, folded
      for (const [x, y, u, v] of [[30, 52, 14, 66], [28, 64, 15, 80], [86, 50, 102, 64], [88, 64, 102, 80]]) {
        limb(pc, [58, y - 6], [x, y], 4, 3.4, VELVET, { grain: 0 });
        limb(pc, [x, y], [u, v], 3.4, 1.4, VELVET, { grain: 0 });
      }
      // Its belly, in rings, with what it ate inside
      lump(pc, 58, 66, 32, 34, VELVET, { grain: 0.03 });
      for (const [x, y, r] of [[54, 58, 24]]) {
        for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
          const d = Math.hypot(i, j);
          if (d > r || pc.alpha(x + i, y + j) === 0) continue;
          pc.set(x + i, y + j, d < 16 ? (i - j > -8 ? GLOW : MOON[2]) : d < 18.5 ? hex('#ffd6a0') : d < 21.5 ? ROSE : hex('#9a54dc'));
        }
        for (const [i, j, k] of [[-7, 3, 3.4], [3, 8, 2.6], [5, -4, 2.2], [-4, -8, 1.8]]) {
          pc.disc(x + i, y + j, k, MOON[3]);
          pc.disc(x + i + 0.6, y + j - 0.6, k - 1, MOON[2]);
        }
      }
      // The rings go over it
      for (const y0 of [66, 78]) for (let x = 26; x < 91; x++) {
        const y = Math.round(y0 + 7 - ((x - 58) / 32) ** 2 * 9);
        if (pc.alpha(x, y) > 0) {
          pc.set(x, y, VELVET[4]);
          if (pc.alpha(x, y + 1) > 0) pc.set(x, y + 1, x > 58 ? VELVET[0] : VELVET[1]);
        }
      }
      // A stole of silver fur
      fluff(pc, [[32, 32, 11, 11], [84, 32, 11, 11], [40, 40, 10, 10], [76, 40, 10, 10], [50, 44, 9, 9], [66, 44, 9, 9], [58, 30, 24, 15]]);
      // Pieces of moon, where it stands
      for (const [x, y, rx, ry] of [[16, 84, 14, 9], [102, 84, 14, 9], [36, 87, 15, 8], [80, 87, 16, 8], [58, 90, 20, 8]]) lump(pc, x, y, rx, ry, ROCK, { bumps: 1.6, size: 6, seed: x, grain: 0 });
      for (const [x, y, r] of [[13, 82, 3], [22, 86, 2], [38, 87, 3], [60, 88, 3.4], [82, 86, 3], [103, 82, 3.4], [95, 87, 1.8]]) {
        pc.disc(x, y, r, ROCK[3]);
        pc.disc(x + 0.6, y + 0.8, r - 1, ROCK[2]);
      }
      pc.outline(INK);
    },
  },
  neck: [60, 32],
  head: {
    w: 100,
    h: 76,
    frames: 2,
    pivot: [48, 65],
    paint: (pc, n) => {
      const open = n === 1;
      const silk = open ? clay(STAR, hex('#ffe9a0'), hex('#d068d8')) : clay(hex('#ffffff'), hex('#c9a2ff'), hex('#5a34a8'));
      if (open) {
        feather(pc, [40, 26], [28, 6], [8, 13], 8, silk);
        feather(pc, [56, 26], [70, 6], [91, 13], 8, silk);
      } else {
        feather(pc, [40, 26], [36, 9], [13, 12], 7, silk);
        feather(pc, [56, 26], [62, 9], [86, 12], 7, silk);
      }
      fluff(pc, [[28, 48, 10, 11], [68, 48, 10, 11], [34, 58, 11, 8], [62, 58, 11, 8]]);
      lump(pc, 48, 42, 23, 21, VELVET, { bumps: 1, size: 3, grain: 0.03 });
      // A crest of fur between its eyes, and a mark of three stars
      fluff(pc, [[48, 23, 8, 6], [43, 27, 5, 5], [53, 27, 5, 5]]);
      if (open) {
        // Moonlight comes out of it
        lump(pc, 51, 59, 14, 14, [NIGHT, NIGHT, NIGHT, NIGHT, NIGHT], { grain: 0 });
        pc.disc(51, 60, 10.5, hex('#b03ac0'));
        pc.disc(51, 61, 8.5, hex('#ffd6a0'));
        pc.disc(51, 62, 6, STAR);
        for (const [x, h] of [[41, 8], [47, 5], [55, 5], [61, 8]]) plate(pc, [[x - 2.6, 47], [x + 2.6, 47], [x + (x < 51 ? 1.5 : -1.5), 48 + h]], FUR, { light: 0.95, edge: 0.6, grain: 0 });
        // What was left of the bite
        for (const [x, y, r] of [[73, 66, 3], [80, 57, 2.2], [27, 68, 2.4], [86, 66, 1.5]]) lump(pc, x, y, r, r, MOON, { bumps: 0.8, size: 2, seed: x, grain: 0 });
      }
      // Eyes as two calm lakes
      for (const [x, y, r] of [[35, 39, 10], [62, 39, 11]]) {
        pc.disc(x, y, r + 1.8, NIGHT);
        if (open) {
          pc.disc(x, y, r, hex('#ff4fc0'));
          pc.disc(x, y, r - 2.4, hex('#ffd35a'));
          pc.disc(x + 1, y, r - 5.4, STAR);
        } else {
          for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j < r * r) pc.set(x + i, y + j, j > r * 0.42 ? hex('#f4f6ff') : j > -r * 0.1 ? hex('#c2cdf6') : hex('#8d9be4'));
          pc.disc(x + 2, y + 1, r * 0.5, NIGHT);
          pc.rect(x + 3, y - 4, 3, 3, STAR);
          pc.rect(x - 2, y + 3, 2, 2, STAR);
        }
        // Lids: sleepy, or furious
        const s = x < 48 ? 1 : -1;
        for (let i = -r - 1; i <= r + 1; i++) for (let j = -r - 2; j <= 0; j++) {
          if (i * i + j * j > (r + 1.8) ** 2) continue;
          const line = open ? -r * 0.35 + s * i * 0.42 : -r * 0.42 - s * i * 0.12;
          if (j < line) pc.set(x + i, y + j, j > line - 1.6 ? NIGHT : VELVET[i > 0 ? 0 : 1]);
        }
      }
      if (!open) crescent(pc, 49, 51, 17, 9, 16);
      pc.outline(INK);
    },
  },
  mouth: [51, 60],
  back: {
    w: 130,
    h: 112,
    frames: 1,
    pivot: [65, 66],
    at: [58, 46],
    sway: 2.5,
    paint: (pc) => {
      wing(pc, [[62, 62], [50, 66], [30, 62], [9, 70], [14, 86], [24, 92], [30, 104], [44, 106], [56, 94], [63, 76]], [62, 66], 52, 2);
      moon(pc, 28, 84, 7, 0.62, 1);
      wing(pc, [[64, 46], [54, 26], [36, 12], [16, 4], [2, 3], [6, 16], [2, 26], [9, 35], [5, 46], [13, 54], [12, 64], [30, 68], [48, 70], [63, 68]], [64, 62], 78, 5);
      moon(pc, 25, 29, 10, 0, 1);
      moon(pc, 21, 53, 5, 0.75, -1);
      // The other side is the same, in a mirror
      for (let y = 0; y < 112; y++) for (let x = 0; x < 65; x++) if (pc.alpha(x, y) > 0) pc.set(129 - x, y, pc.get(x, y));
      stain(pc, 58, 40, 14, 40, () => NIGHT);
      pc.outline(INK);
    },
  },
  arms: {
    near: [82, 40],
    far: [38, 40],
    upper: {
      w: 34,
      h: 56,
      frames: 1,
      pivot: [17, 12],
      tip: [17, 44],
      paint: (pc) => {
        for (const y of [16, 24, 32, 40]) plate(pc, [[13, y - 6], [2, y + 5], [14, y + 4]], FUR, { light: 0.6, edge: 1.2, grain: 0 });
        limb(pc, [17, 12], [17, 44], 7, 5, VELVET, { grain: 0 });
        fluff(pc, [[17, 11, 10, 8]]);
        pc.outline(INK);
      },
    },
    fore: {
      w: 38,
      h: 56,
      frames: 1,
      pivot: [21, 10],
      tip: [21, 45],
      paint: (pc) => {
        // Hair as a comb, along all of it
        for (const y of [12, 19, 26, 33, 40]) plate(pc, [[18, y - 5], [3, y + 7], [19, y + 4]], FUR, { light: y > 30 ? 0.85 : 0.62, edge: 1.2, grain: 0 });
        limb(pc, [21, 10], [21, 45], 5.6, 4.4, VELVET, { grain: 0 });
        for (const y of [18, 34]) plate(pc, [[15, y], [27, y], [27, y + 3], [15, y + 3]], MOON, { light: 0.7, edge: 1, grain: 0 });
        pc.outline(INK);
      },
    },
    hand: {
      w: 48,
      h: 46,
      frames: 2,
      pivot: [24, 9],
      paint: (pc, n) => {
        const hook = n ? clay(STAR, hex('#ffe58a'), hex('#ff8ad8')) : MOON;
        // Three hooks, that close like a crescent
        const list: Array<[Pt, Pt, Pt]> = n
          ? [[[16, 18], [6, 28], [17, 40]], [[32, 18], [43, 28], [31, 41]], [[25, 20], [27, 31], [23, 41]]]
          : [[[16, 17], [9, 26], [13, 36]], [[32, 17], [40, 26], [36, 37]], [[24, 20], [25, 30], [24, 39]]];
        for (const [a, b, c] of list) {
          limb(pc, a, b, 5, 3.8, hook, { grain: 0 });
          limb(pc, b, c, 3.8, 0.9, hook, { grain: 0 });
        }
        lump(pc, 24, 14, 11, 9, VELVET, { grain: 0 });
        fluff(pc, [[24, 9, 12, 6]]);
        pc.outline(INK);
      },
    },
    rest: [[34, 20], [-24, 20]],
  },
  strikes: 'arm',
  shot: {
    w: 38,
    h: 42,
    frames: 2,
    pivot: [19, 21],
    paint: (pc, n) => {
      // A piece of moon, with the mark of a bite
      const p: RGBA = hex('#ffd35a');
      for (const [x, h] of [[11, 13], [19, 17], [27, 12]]) plate(pc, [[x - 4, 18], [x + 4, 18], [x + (n ? 1 : -1), 18 - h]], [STAR, GLOW, p, ROSE, ROSE], { light: 0.5, edge: 1, grain: 0 });
      lump(pc, 19, 25, 15, 14, MOON, { bumps: 1.6, size: 6, seed: 3, grain: 0 });
      for (const [x, y, r] of [[13, 25, 3], [23, 32, 2.4], [22, 20, 2]]) {
        pc.disc(x, y, r, MOON[3]);
        pc.disc(x + 0.6, y + 0.6, r - 1, MOON[2]);
      }
      pc.outline(INK);
    },
  },
};
