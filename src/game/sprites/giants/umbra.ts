// The Bell Tower That Walks: a crooked tower of violet stone that got tired of standing. Its bell is its
// head, with two cold eyes in the dark and a clapper for a tongue; its arms are the pendulums of its clock.

import { hex, mix, type PixelCanvas, type RGBA } from '../pixels';
import { clay, INK, inside, limb, lump, plate, stain, type Clay, type GiantArt, type Pt } from './kit';

const STONE: Clay = clay(hex('#e6d6ff'), hex('#9672dc'), hex('#351a66'));
const SLATE: Clay = clay(hex('#f2a2ee'), hex('#9a3fb4'), hex('#2c0f4a'));
const BRASS: Clay = clay(hex('#fff3b0'), hex('#e0a032'), hex('#6a2e1e'));
const STEEL: Clay = clay(hex('#ffffff'), hex('#a9b8e0'), hex('#3c3a78'));
const COLD = hex('#7ff0ff');
const PALE = hex('#d6fbff');
const WHITE = hex('#ffffff');
const DARK = hex('#140826');

const tone = (c: Clay, light: number, x: number, y: number): RGBA =>
  c[Math.max(0, Math.min(4, Math.floor((1 - light) * 5 - 0.5 + ((x + y) & 1 ? 0.7 : 0.3))))];

/** A pointed roof of slates, from its tip to its two eaves, that may be crooked. */
function roof(pc: PixelCanvas, a: Pt, l: Pt, r: Pt, bend = 0): void {
  const mid: Pt = [(l[0] + r[0]) / 2, (l[1] + r[1]) / 2];
  const h = Math.hypot(mid[0] - a[0], mid[1] - a[1]);
  const [hx, hy] = [(r[0] - l[0]) / 2, (r[1] - l[1]) / 2];
  const half = Math.hypot(hx, hy);
  for (let i = 0; i <= h * 1.7; i++) {
    const t = i / (h * 1.7);
    const w = 0.04 + 0.96 * t ** 1.35;
    const m = Math.ceil(half * w * 1.6) + 1;
    const row = Math.floor((t * h) / 5.5);
    const low = (t * h) / 5.5 - row;
    for (let j = -m; j <= m; j++) {
      const u = j / m;
      const x = Math.round(a[0] + (mid[0] - a[0]) * t + hx * w * u + bend * Math.sin(t * 3.14));
      const y = Math.round(a[1] + (mid[1] - a[1]) * t + hy * w * u + (1 - u * u) * 4 * t);
      const light = 0.42 + u * 0.36;
      const gap = Math.abs((((u * w * half) / 7 + row * 0.5) % 1 + 1) % 1 - 0.5) < 0.1;
      pc.set(x, y, t > 0.92 ? tone(BRASS, light + 0.22, x, y) : low > 0.76 || gap ? SLATE[4] : tone(SLATE, light + (low < 0.25 ? 0.16 : 0), x, y));
    }
  }
  pc.disc(a[0], a[1] + 1, 2.2, BRASS[1]);
  pc.set(Math.round(a[0] + 1), Math.round(a[1]), WHITE);
}

/** The joints between big blocks, on what is painted of stone. */
const blocks = (pc: PixelCanvas, x0: number, y0: number, w: number, h: number, c: RGBA = STONE[3]) =>
  stain(pc, x0, y0, w, h, (x, y) => {
    const row = Math.floor(y / 9);
    if (pc.get(x, y)[2] < 90) return null;
    return y % 9 === 0 || (x + (row & 1) * 9) % 18 === 0 ? c : null;
  });

/** A pointed window with a cold light in it. */
function lancet(pc: PixelCanvas, x: number, y: number, w: number, h: number): void {
  const pts = (k: number): Pt[] => [[x - w - k, y + h + k], [x - w - k, y + w], [x, y - k * 1.4], [x + w + k, y + w], [x + w + k, y + h + k]];
  plate(pc, pts(2), STONE, { light: 0.9, edge: 1, grain: 0 });
  const hole = pts(0);
  for (let yy = y - 1; yy <= y + h; yy++) for (let xx = x - w; xx <= x + w; xx++) if (inside(hole, xx + 0.5, yy + 0.5)) pc.set(xx, yy, xx === x ? DARK : yy > y + h * 0.55 ? COLD : PALE);
}

/** Links of brass that hang between two points. */
function links(pc: PixelCanvas, a: Pt, b: Pt, sag: number): void {
  const n = Math.round((Math.hypot(b[0] - a[0], b[1] - a[1]) + sag) / 4.4);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = a[0] + (b[0] - a[0]) * t;
    const y = a[1] + (b[1] - a[1]) * t + 4 * sag * t * (1 - t);
    pc.disc(x, y, 3, INK);
    pc.disc(x, y, 2.1, i & 1 ? BRASS[2] : BRASS[0]);
    if (i % 2 === 0) pc.set(Math.round(x), Math.round(y), BRASS[4]);
  }
}

/** A bell seen from below its rim: from its crown to the middle of its mouth. `r`: its rim, `e`: how much of its mouth is seen. */
function bell(pc: PixelCanvas, crown: Pt, m: Pt, r: number, e: number): void {
  const len = Math.hypot(m[0] - crown[0], m[1] - crown[1]);
  const [ax, ay] = [(m[0] - crown[0]) / len, (m[1] - crown[1]) / len];
  const [nx, ny] = [-ay, ax];
  const R = r + e + 2;
  for (let y = Math.floor(Math.min(crown[1], m[1]) - R); y < m[1] + R; y++) {
    for (let x = Math.floor(Math.min(crown[0], m[0]) - R); x < m[0] + R; x++) {
      const [dx, dy] = [x + 0.5 - crown[0], y + 0.5 - crown[1]];
      const s = dx * ax + dy * ay;
      const q = dx * nx + dy * ny;
      const d = Math.hypot(q / r, (s - len) / e);
      if (d <= 1) {
        // The lip, and then the dark
        const lit = 0.55 - (q * nx - (s - len) * ay) * 0.004 + ((x - m[0]) * 0.45 - (y - m[1]) * 0.6) / r * 0.45;
        pc.set(x, y, d > 0.86 ? tone(BRASS, lit + 0.2, x, y) : d > 0.79 ? BRASS[4] : d > 0.62 ? hex('#2a1048') : DARK);
        continue;
      }
      if (s > len) continue;
      const t = Math.max(0, s + 5) / (len + 5);
      const w = r * (t < 0.25 ? 0.62 * Math.sqrt(1 - (1 - t / 0.25) ** 2) : 0.62 + 0.38 * ((t - 0.25) / 0.75) ** 2.4);
      if (s < -5 || Math.abs(q) > w) continue;
      const u = q / w;
      const lit = 0.52 + (u * nx * 0.45 - u * ny * 0.6 + Math.sqrt(1 - u * u) * 0.3) * 0.62 - 0.08;
      const band = Math.abs(t - 0.42) < 0.035 || Math.abs(t - 0.8) < 0.035;
      pc.set(x, y, band ? BRASS[4] : tone(BRASS, lit, x, y));
    }
  }
}

export const UMBRA: GiantArt = {
  tones: ['#ffffff', '#c8fbff', '#7fd8ff', '#8a5cf0', '#2c1656'],
  body: {
    w: 118,
    h: 80,
    frames: 1,
    pivot: [59, 78],
    paint: (pc) => {
      // Feet: two pieces of the street that came with it
      for (const [x, y, r, k] of [[22, 74, 17, 1], [97, 74, 17, 2], [48, 78, 13, 3], [74, 79, 12, 4]]) lump(pc, x, y, r, r * 0.62, STONE, { grain: 0, bumps: 2, size: 5, seed: k });
      // Buttresses, as legs that open
      plate(pc, [[22, 26], [40, 30], [38, 76], [10, 76], [14, 52]], STONE, { light: 0.4, edge: 3, grain: 0 });
      plate(pc, [[78, 30], [97, 26], [104, 52], [109, 76], [80, 76]], STONE, { light: 0.62, edge: 3, grain: 0 });
      // The tower
      plate(pc, [[33, 4], [83, 4], [86, 38], [92, 80], [26, 80], [31, 38]], STONE, { light: 0.54, edge: 3.4, grain: 0 });
      blocks(pc, 8, 6, 104, 68);
      stain(pc, 25, 6, 14, 82, (x, y) => (x < 38 - (y & 1) && pc.get(x, y)[0] > 90 ? STONE[3] : null));
      // Its door, that nobody uses
      const door: Pt[] = [[45, 80], [45, 66], [58, 56], [71, 66], [71, 80]];
      plate(pc, door.map(([x, y]): Pt => [58 + (x - 58) * 1.25, y - (y < 80 ? 4 : 0)]), STONE, { light: 0.8, edge: 1.6, grain: 0 });
      stain(pc, 43, 54, 30, 34, (x, y) => (inside(door, x + 0.5, y + 0.5) ? mix(DARK, hex('#3a1c78'), Math.max(0, (y - 60) / 50)) : null));
      lancet(pc, 26, 46, 3, 13);
      lancet(pc, 94, 46, 3, 13);
      // Shoulders, with their pinnacles
      for (const x of [21, 97]) {
        lump(pc, x, 27, 15, 13, STONE, { grain: 0 });
        plate(pc, [[x - 13, 20], [x + 13, 20], [x + 15, 27], [x - 15, 27]], BRASS, { light: 0.6, edge: 1.6, grain: 0 });
      }
      roof(pc, [10, 3], [8, 20], [21, 20]);
      roof(pc, [108, 3], [97, 20], [110, 20]);
      // The clock: it has all the marks, and none of the hours
      pc.disc(58, 33, 19, INK);
      lump(pc, 58, 33, 18, 18, BRASS, { grain: 0 });
      pc.disc(58, 33, 15, BRASS[4]);
      pc.disc(58, 33, 14, COLD);
      pc.disc(59, 32, 12, PALE);
      for (let i = 0; i < 12; i++) {
        const [c, s] = [Math.cos(i * 0.5236), Math.sin(i * 0.5236)];
        pc.disc(58 + c * 11, 33 + s * 11, i % 3 ? 0.9 : 1.8, SLATE[2]);
      }
      limb(pc, [58, 33], [52, 27], 1.8, 1.2, [SLATE[3], SLATE[3], SLATE[3], SLATE[4], SLATE[4]], { grain: 0 });
      limb(pc, [58, 33], [66, 25], 1.4, 0.8, [SLATE[3], SLATE[3], SLATE[3], SLATE[4], SLATE[4]], { grain: 0 });
      pc.disc(58, 33, 2.6, BRASS[1]);
      links(pc, [21, 36], [97, 36], 21);
      pc.outline(INK);
    },
  },
  neck: [58, 13],
  head: {
    w: 80,
    h: 72,
    frames: 2,
    pivot: [36, 58],
    paint: (pc, n) => {
      // The floor of the belfry, and its posts
      const post = (x0: number, x1: number, y: number) => {
        limb(pc, [x0, 52], [x1, y], 4, 3.4, STONE, { grain: 0 });
        plate(pc, [[x0 - 6, 47], [x0 + 6, 47], [x0 + 6, 52], [x0 - 6, 52]], BRASS, { light: 0.55, edge: 1, grain: 0 });
      };
      post(17, n ? 14 : 16, 24);
      post(55, n ? 52 : 56, n ? 18 : 24);
      plate(pc, [[8, 53], [64, 53], [60, 64], [13, 64]], STONE, { light: 0.62, edge: 2.4, grain: 0 });
      plate(pc, [[6, 50], [66, 50], [65, 55], [7, 55]], BRASS, { light: 0.6, edge: 1.4, grain: 0 });
      if (n) {
        // The roof jumps, the bell turns to the enemy, and there is a voice in it
        roof(pc, [9, 3], [3, 33], [58, 15], -3);
        bell(pc, [27, 24], [46, 40], 26, 23);
        const [mx, my] = [48, 43];
        for (let y = 20; y < 66; y++) for (let x = 24; x < 72; x++) {
          const d = Math.hypot((x - mx) / 13, (y - my - 6) / 10);
          if (d < 1) pc.set(x, y, d < 0.42 ? WHITE : d < 0.66 ? PALE : d < 0.86 ? COLD : hex('#6a48e0'));
        }
        for (const [x, y, k] of [[37, 31, 1], [56, 31, -1]]) {
          const eye: Pt[] = [[x - 8 * k, y - 7], [x + 7 * k, y - 1], [x + 5 * k, y + 5], [x - 4 * k, y + 5]];
          plate(pc, eye, [COLD, COLD, COLD, COLD, COLD], { edge: 0.1, grain: 0 });
          pc.disc(x - k, y + 0.5, 3, WHITE);
        }
        // Its tongue
        limb(pc, [49, 46], [62, 58], 2.6, 3, BRASS, { grain: 0 });
        pc.disc(64, 60, 8, INK);
        lump(pc, 64, 60, 7, 7, BRASS, { grain: 0 });
      } else {
        roof(pc, [20, 2], [5, 25], [68, 25], -4);
        // The yoke it hangs from
        lump(pc, 40, 26, 9, 4, BRASS, { grain: 0 });
        bell(pc, [39, 29], [43, 45], 25, 13.5);
        for (const [x, y, k] of [[33, 45, 1], [52, 42, -1]]) {
          // Half shut: it is not in a hurry
          const eye: Pt[] = [[x - 6 * k, y - 4], [x + 5 * k, y - 0.5], [x + 4 * k, y + 4], [x - 4 * k, y + 4]];
          plate(pc, eye, [COLD, COLD, COLD, COLD, COLD], { edge: 0.1, grain: 0 });
          pc.disc(x, y + 1.5, 1.8, WHITE);
        }
        limb(pc, [44, 50], [45, 58], 2, 2.4, BRASS, { grain: 0 });
        pc.disc(45, 61, 6.6, INK);
        lump(pc, 45, 61, 5.6, 5.6, BRASS, { grain: 0 });
      }
      pc.outline(INK);
    },
  },
  mouth: [49, 48],
  // A smaller tower that follows it, and a wheel of its clock
  back: {
    w: 132,
    h: 100,
    frames: 1,
    pivot: [58, 94],
    at: [48, 72],
    sway: 1.4,
    paint: (pc) => {
      for (let i = 0; i < 12; i++) {
        const [c, s] = [Math.cos(i * 0.5236 + 0.2), Math.sin(i * 0.5236 + 0.2)];
        limb(pc, [108 + c * 16, 38 + s * 16], [108 + c * 20, 38 + s * 20], 3, 2.4, BRASS, { grain: 0 });
      }
      lump(pc, 108, 38, 18, 18, BRASS, { grain: 0 });
      pc.disc(108, 38, 11, SLATE[4]);
      for (const [dx, dy] of [[10, 5], [-5, 10]]) limb(pc, [108 - dx, 38 - dy], [108 + dx, 38 + dy], 1.8, 1.8, BRASS, { grain: 0 });
      plate(pc, [[13, 40], [38, 36], [56, 94], [26, 94]], STONE, { light: 0.42, edge: 3, grain: 0 });
      blocks(pc, 12, 36, 46, 58);
      lancet(pc, 26, 48, 3, 12);
      roof(pc, [9, 3], [4, 41], [45, 33], -2);
      pc.outline(INK);
    },
  },
  arms: {
    near: [97, 28],
    far: [21, 28],
    upper: {
      w: 32,
      h: 50,
      frames: 1,
      pivot: [16, 13],
      tip: [16, 39],
      paint: (pc) => {
        limb(pc, [16, 13], [16, 38], 11, 8.4, STONE, { grain: 0 });
        blocks(pc, 4, 14, 24, 24);
        plate(pc, [[6, 27], [26, 27], [25, 32], [7, 32]], BRASS, { light: 0.6, edge: 1.2, grain: 0 });
        // The wheel of its elbow
        lump(pc, 16, 39, 9, 9, BRASS, { grain: 0 });
        pc.disc(16, 39, 4.4, SLATE[4]);
        pc.disc(16, 39, 2.4, COLD);
        pc.outline(INK);
      },
    },
    fore: {
      w: 30,
      h: 58,
      frames: 1,
      pivot: [15, 9],
      tip: [15, 48],
      paint: (pc) => {
        limb(pc, [15, 9], [15, 48], 5, 5, STEEL, { grain: 0 });
        plate(pc, [[7, 14], [23, 14], [26, 40], [4, 40]], STONE, { light: 0.55, edge: 2.4, grain: 0 });
        lancet(pc, 15, 19, 2, 11);
        for (const y of [13, 39]) plate(pc, [[5, y], [25, y], [26, y + 5], [4, y + 5]], BRASS, { light: 0.62, edge: 1.2, grain: 0 });
        lump(pc, 15, 9, 7.4, 6.4, BRASS, { grain: 0 });
        pc.outline(INK);
      },
    },
    hand: {
      w: 70,
      h: 56,
      frames: 2,
      pivot: [35, 9],
      paint: (pc, n) => {
        // The weight of a pendulum, and a moon of steel under it
        for (let y = 14; y < 54; y++) for (let x = 2; x < 68; x++) {
          const d = Math.hypot(x + 0.5 - 35, (y + 0.5 - 20) * 1.04);
          if (d > 33 || Math.hypot((x + 0.5 - 35) / 32, (y + 0.5 - 7) / 24) < 1) continue;
          const edge = 33 - d;
          pc.set(x, y, n ? (edge < 4 ? WHITE : edge < 7 ? PALE : edge < 10 ? COLD : tone(STEEL, 0.62, x, y)) : edge < 3 ? WHITE : edge < 4.4 ? STEEL[3] : tone(STEEL, 0.55 + (x - 35) * 0.012, x, y));
        }
        limb(pc, [35, 9], [35, 34], 4, 4.6, BRASS, { grain: 0 });
        pc.disc(35, 24, 12.4, INK);
        lump(pc, 35, 24, 11.4, 11.4, BRASS, { grain: 0 });
        pc.disc(35, 24, 6.4, BRASS[4]);
        pc.disc(35, 24, 5.2, n ? WHITE : COLD);
        lump(pc, 35, 9, 7, 6, BRASS, { grain: 0 });
        pc.outline(INK);
      },
    },
    rest: [[17, 20], [-20, 16]],
  },
  strikes: 'arm',
  shot: {
    w: 36,
    h: 40,
    frames: 2,
    pivot: [18, 20],
    paint: (pc, n) => {
      bell(pc, [18, 9], [18, 26], 14, 5);
      pc.disc(n ? 22 : 14, 32, 3.4, BRASS[1]);
      pc.outline(INK);
    },
  },
};
