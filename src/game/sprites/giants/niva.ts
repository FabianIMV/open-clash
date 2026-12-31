// Mammoth of the Frozen Bells: it walked through a winter that had no end, and the bells of every
// village it passed froze in its fur. When it runs, all of them ring. The aurora sleeps on its back.

import { hash2, hex, mix, type PixelCanvas, type RGBA } from '../pixels';
import { chain, clay, INK, limb, lump, plate, stain, type Clay, type GiantArt, type Pt } from './kit';

const FUR: Clay = clay(hex('#ffffff'), hex('#8ab6f2'), hex('#2c3f9c'));
const MID: Clay = clay(hex('#b5d6ff'), hex('#5a80da'), hex('#232c84'));
const LOW: Clay = clay(hex('#7f9fee'), hex('#3b52b4'), hex('#181c60'));
const SKIN: Clay = clay(hex('#e2f1ff'), hex('#7898dc'), hex('#2a3488'));
const ICE: Clay = clay(hex('#ffffff'), hex('#9ff3ff'), hex('#2e8fd0'));
const SNOW: Clay = clay(hex('#ffffff'), hex('#e3f0ff'), hex('#7f9fe0'));
const SILVER: Clay = clay(hex('#ffffff'), hex('#c3cbe2'), hex('#4b5684'));
const PINK: Clay = clay(hex('#ffc6e6'), hex('#f0589c'), hex('#701a5c'));
const WHITE = hex('#ffffff');
const NIGHT = hex('#141048');
const RIBBON = hex('#ff4f9a');

/** A smooth way through some points. */
function way(p: Pt[], n: number): Pt[] {
  const out: Pt[] = [];
  const g = (i: number) => p[Math.max(0, Math.min(p.length - 1, i))];
  for (let i = 0; i <= n; i++) {
    const u = (i / n) * (p.length - 1);
    const k = Math.min(p.length - 2, Math.floor(u));
    const t = u - k;
    const [a, b, c, d] = [g(k - 1), g(k), g(k + 1), g(k + 2)];
    const f = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3);
    out.push([f(0), f(1)]);
  }
  return out;
}

/** Thinner to its end. */
const horn = (pc: PixelCanvas, pts: Pt[], r0: number, r1: number, tones: Clay, n = 16) => {
  chain(pc, way(pts, n), Array.from({ length: n + 1 }, (_, i) => r0 + (r1 - r0) * (i / n) ** 1.3), tones, { grain: 0 });
};

/** A lock of hair, that hangs and ends in a point. */
const lock = (pc: PixelCanvas, x: number, y: number, len: number, r: number, tones: Clay, bend = -2) => {
  limb(pc, [x, y], [x + bend * 0.3, y + len * 0.5], r, r * 0.86, tones, { grain: 0 });
  limb(pc, [x + bend * 0.3, y + len * 0.5], [x + bend, y + len], r * 0.86, 0.6, tones, { grain: 0 });
};

/** A bell of silver, from where it hangs. */
function bell(pc: PixelCanvas, x: number, y: number, s: number): void {
  pc.rect(Math.round(x) - 1, y - 3, 2, 4, SILVER[4]);
  for (let r = 0; r <= s * 1.7; r++) {
    const half = s * (0.5 + 0.5 * (r / (s * 1.7)) ** 2.2) + (r > s * 1.5 ? 0.8 : 0);
    for (let d = Math.ceil(-half); d <= half; d++) {
      const u = d / half;
      pc.set(Math.round(x + d), y + r, r > s * 1.5 ? SILVER[1] : SILVER[u > 0.65 ? 2 : u > 0.1 ? 0 : u > -0.5 ? 2 : 3]);
    }
  }
  pc.disc(x, y + s * 1.7 + 1.4, s * 0.36, NIGHT);
}

/** An icicle, down from a point. */
const icicle = (pc: PixelCanvas, x: number, y: number, len: number, r: number) => {
  plate(pc, [[x - r, y], [x + r, y], [x + 0.6, y + len]], ICE, { light: 0.66, edge: 1.2, grain: 0 });
};

export const NIVA: GiantArt = {
  tones: ['#ffffff', '#a8f6ff', '#6cc4ff', '#ff7fc0', '#2c3f9c'],
  body: {
    w: 118,
    h: 92,
    frames: 1,
    pivot: [58, 90],
    paint: (pc) => {
      // Four legs like towers
      for (const [x, r, tones] of [[42, 10, LOW], [92, 10, LOW], [22, 12.5, MID], [72, 12.5, MID]] as [number, number, Clay][]) {
        limb(pc, [x, 60], [x, 84], r, r * 1.04, tones, { grain: 0 });
        for (let k = -1; k < 2; k++) pc.disc(x + 2 + k * 6.5, 82, 2.6, WHITE);
      }
      // The great hill of its back
      lump(pc, 42, 44, 33, 29, LOW, { deg: -20, grain: 0 });
      lump(pc, 68, 38, 31, 32, LOW, { grain: 0 });
      // Its coat, lock over lock, from below
      const rows: [number, number, number, Clay][] = [[57, 12, 102, LOW], [48, 10, 102, LOW], [38, 11, 98, MID], [29, 16, 96, MID], [20, 27, 94, FUR], [12, 44, 84, FUR]];
      rows.forEach(([y, x0, x1, tones], i) => {
        for (let x = x0 + (i & 1) * 4; x <= x1; x += 8.4) {
          const j = hash2(Math.round(x), i, 4);
          const u = (x - x0) / (x1 - x0);
          lock(pc, x, y + (1 - Math.sin(u * Math.PI)) * 7 + j * 3, 15 + j * 6, 5.6, tones, -3 + j * 2);
        }
      });
      // What froze in it
      for (const [x, y, l, r] of [[15, 70, 11, 2.6], [32, 73, 9, 2.4], [50, 73, 10, 2.6], [57, 74, 7, 2], [88, 74, 9, 2.4], [101, 70, 9, 2.4]]) icicle(pc, x, y, l, r);
      for (const [x, y, k] of [[25, 42, 7], [42, 55, 5.4], [40, 27, 5]]) {
        // Each one keeps the ribbon that it had
        lump(pc, x, y + k * 0.9, k + 1.2, k * 1.3 + 0.6, [NIGHT, NIGHT, NIGHT, NIGHT, NIGHT], { grain: 0 });
        bell(pc, x, y, k);
        plate(pc, [[x - 5, y - 4], [x, y - 1], [x + 5, y - 4], [x + 5, y + 1], [x, y], [x - 5, y + 1]], [RIBBON, RIBBON, RIBBON, RIBBON, mix(RIBBON, NIGHT, 0.4)], { grain: 0, edge: 1 });
      }
      // Snow on its back, and all that it pushes
      for (const [x, y, rx, ry] of [[38, 13, 12, 4], [22, 25, 8, 3.4]]) lump(pc, x, y, rx, ry, SNOW, { grain: 0, deg: -26 });
      for (const [x, y, rx, ry] of [[16, 88, 14, 8], [102, 88, 13, 8], [38, 91, 15, 6], [86, 91, 14, 6], [62, 92, 16, 6]]) lump(pc, x, y, rx, ry, SNOW, { grain: 0 });
      pc.outline(INK);
    },
  },
  neck: [72, 38],
  head: {
    w: 94,
    h: 92,
    frames: 2,
    pivot: [30, 62],
    paint: (pc, n) => {
      const open = n === 1;
      // The tusk of the other side
      horn(pc, [[68, 58], [78, 68], [89, 60], [87, 45], [79, 42]], 4.6, 1.4, [ICE[1], ICE[2], ICE[3], ICE[3], ICE[4]], 14);
      // Beard
      for (const [x, y, l] of [[26, 62, 20], [36, 66, 21], [46, 67, 17]]) lock(pc, x, y, l, 6.4, LOW, -2);
      if (open) {
        lump(pc, 56, 69, 11, 8, LOW, { grain: 0 });
        lump(pc, 60, 62, 10, 9.5, [PINK[4], PINK[4], PINK[4], NIGHT, NIGHT], { grain: 0 });
        lump(pc, 59, 68, 7, 3.6, PINK, { grain: 0 });
      } else {
        lump(pc, 56, 62, 10, 7, LOW, { grain: 0 });
      }
      // Skull: a high dome, and a face that goes into the trunk
      lump(pc, 36, 40, 25, 26, FUR, { grain: 0 });
      lump(pc, 56, 45, 18, 16, [SKIN[0], SKIN[1], SKIN[1], SKIN[2], SKIN[3]], { deg: 24, grain: 0 });
      lump(pc, 66, 49, 11, 10, SKIN, { grain: 0 });
      for (let k = 0; k < 3; k++) for (let a = -0.6; a < 0.9; a += 0.08) pc.set(Math.round(56 + k * 5 + Math.cos(a) * 8), Math.round(47 + Math.sin(a) * 9), SKIN[3]);
      // Ear
      lump(pc, 20, 48, 11, 15, FUR, { deg: 14, grain: 0 });
      lump(pc, 20, 50, 7, 10.6, MID, { deg: 14, grain: 0 });
      for (const [x, y, l] of [[10, 38, 18], [17, 34, 15], [25, 33, 13]]) lock(pc, x, y, l, 4.6, FUR, -2);
      // Eye
      const [ex, ey] = [50, 40];
      if (open) {
        pc.disc(ex, ey, 7.4, NIGHT);
        pc.disc(ex + 0.5, ey + 0.5, 5.8, hex('#59e8ff'));
        pc.disc(ex + 1, ey + 0.5, 3.8, WHITE);
        // Cold that comes out of it
        plate(pc, [[ex - 4, ey - 2], [ex - 15, ey - 8], [ex - 5, ey + 3]], [WHITE, ICE[1], ICE[2], ICE[2], ICE[2]], { grain: 0, edge: 1 });
        limb(pc, [ex - 8, ey - 9], [ex + 9, ey - 1.5], 3, 2.4, LOW, { grain: 0 });
      } else {
        pc.disc(ex, ey, 6, NIGHT);
        pc.disc(ex + 0.5, ey, 5, WHITE);
        pc.disc(ex + 1.5, ey + 0.6, 4, hex('#1c37c8'));
        pc.disc(ex + 1.8, ey + 1, 2.2, NIGHT);
        pc.rect(ex + 2, ey - 2, 2, 2, WHITE);
        limb(pc, [ex - 8, ey - 3], [ex + 7, ey - 5], 3, 2.4, FUR, { grain: 0 });
      }
      // The tuft of its forehead, like snow that slides
      for (const [x, y, l, r, b] of [[22, 20, 17, 6, -9], [30, 14, 20, 7, -5], [54, 18, 16, 5.6, 9], [46, 14, 20, 7, 4], [38, 11, 22, 7.4, 0]]) lock(pc, x, y, l, r, FUR, b);
      lock(pc, 36, 8, 9, 5, FUR, -8);
      // The great tusk of ice, with rings of silver and a ribbon
      horn(pc, [[52, 58], [56, 74], [70, 80], [84, 74], [88, 60], [81, 53]], 6.6, 1.6, ICE, 20);
      for (const [x, y] of [[56, 70], [60, 76], [66, 78.5]]) pc.disc(x, y, 1.6, WHITE);
      plate(pc, [[46, 62], [58, 58], [60, 63], [48, 68]], SILVER, { light: 0.7, edge: 1.4, grain: 0 });
      plate(pc, [[74, 73], [79, 82], [83, 79], [78, 71]], [RIBBON, RIBBON, RIBBON, mix(RIBBON, NIGHT, 0.4), NIGHT], { grain: 0, edge: 1 });
      bell(pc, 78, 82, 3.6);
      pc.outline(INK);
      // No line where it goes into the body
      for (let y = 56; y < 90; y++) for (let x = 0; x < 34; x++) if (pc.get(x, y)[0] === INK[0] && pc.get(x, y)[2] === INK[2]) pc.clear(x, y);
    },
  },
  mouth: [64, 62],
  back: {
    w: 130,
    h: 118,
    frames: 1,
    pivot: [65, 112],
    at: [54, 88],
    sway: 3,
    paint: (pc) => {
      // A curtain of aurora that rests on its back
      const [green, teal, pink, violet]: RGBA[] = ['#7dffb0', '#2fe0c8', '#ff7ad0', '#8a4dff'].map((c) => hex(c));
      const curtain = (x0: number, x1: number, base: (u: number) => number, tall: number, seed: number) => {
        for (let x = x0; x < x1; x++) {
          const u = (x - x0) / (x1 - x0);
          const b = base(u);
          const h = tall * (0.3 + 0.7 * Math.sin(u * Math.PI) ** 0.7) * (0.9 + 0.1 * Math.sin(x * 0.5 + seed));
          for (let y = 0; y < h; y++) {
            const v = y / h + (hash2(x >> 1, 1, seed) - 0.5) * 0.1;
            pc.set(x, Math.round(b - y), y < 2 ? WHITE : v < 0.3 ? green : v < 0.52 ? teal : v < 0.8 ? pink : violet);
          }
        }
      };
      curtain(24, 127, (u) => 40 + Math.sin(u * 6.5) * 6 - u * 2, 34, 2);
      curtain(3, 84, (u) => 70 - u * 34 + Math.sin(u * 7) * 5, 36, 5);
      // Tail
      horn(pc, [[30, 74], [16, 78], [9, 92]], 6, 3, LOW, 8);
      lock(pc, 10, 88, 14, 5, FUR, -3);
    },
  },
  whip: {
    from: ['head', [70, 49]],
    links: 9,
    link: {
      w: 28,
      h: 24,
      frames: 1,
      pivot: [14, 12],
      paint: (pc) => {
        limb(pc, [10.6, 12], [17.4, 12], 9, 9, SKIN, { grain: 0 });
        stain(pc, 8, 0, 12, 24, (x, y) => (x === 14 ? SKIN[3] : x === 15 && y < 16 ? SKIN[0] : null));
        pc.outline(INK);
        for (let y = 5; y < 19; y++) for (const x of [0, 1, 2, 3, 4, 5, 22, 23, 24, 25, 26, 27]) if (pc.get(x, y)[0] === INK[0]) pc.clear(x, y);
      },
    },
    tip: {
      w: 44,
      h: 44,
      frames: 2,
      pivot: [8, 26],
      paint: (pc, n) => {
        if (n) {
          // A fist of ice
          horn(pc, [[8, 26], [18, 27], [26, 25]], 6.6, 6, SKIN, 6);
          for (const [x, y, a] of [[24, 12, -1.9], [33, 11, -1.1], [38, 21, -0.3], [37, 32, 0.5], [26, 36, 1.5]]) {
            const [c, s] = [Math.cos(a), Math.sin(a)];
            plate(pc, [[x - s * 4 - c * 5, y + c * 4 - s * 5], [x + s * 4 - c * 5, y - c * 4 - s * 5], [x + c * 7, y + s * 7]], ICE, { light: 0.6, edge: 1.4, grain: 0 });
          }
          lump(pc, 28, 23, 10, 10, ICE, { grain: 0 });
          pc.disc(31, 20, 3.4, WHITE);
        } else {
          // It curls up, with a bell that it found
          horn(pc, [[8, 26], [20, 28], [31, 22], [32, 11], [23, 8]], 6.4, 3.6, SKIN, 14);
          pc.disc(21, 8, 2, PINK[2]);
          bell(pc, 22, 13, 3.4);
        }
        pc.outline(INK);
      },
    },
    rest: [24, -14],
  },
  strikes: 'whip',
  shot: {
    w: 34,
    h: 50,
    frames: 2,
    pivot: [17, 24],
    paint: (pc, n) => {
      // An icicle with a bell in it
      plate(pc, [[3, 4], [12, 2], [24, 3], [30, 7], [27, 22], [22, 34], [17, 47], [12, 33], [6, 20]], ICE, { light: 0.5, edge: 3, grain: 0 });
      plate(pc, [[5, 6], [11, 4], [13, 28], [9, 20]], [WHITE, WHITE, WHITE, WHITE, WHITE], { grain: 0 });
      bell(pc, 19, 10, 5);
      pc.line(16, 26, 18, 42, n ? WHITE : ICE[1]);
      if (n) pc.disc(26, 8, 2.4, WHITE);
      pc.outline(INK);
    },
  },
};
