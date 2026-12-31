// The Puppet Without Strings: a marionette of lacquered wood and ivory on its own piece of stage. Somebody
// cut its strings, and it did not fall. One half of its face laughs about it, and the other one does not.

import { hex, type PixelCanvas, type RGBA } from '../pixels';
import { clay, INK, limb, lump, plate, type Clay, type GiantArt, type Pt } from './kit';

const RED: Clay = clay(hex('#ff9c86'), hex('#d8233f'), hex('#4c082c'));
const TEAL: Clay = clay(hex('#b0fff0'), hex('#1fa89e'), hex('#0a3048'));
const IVORY: Clay = clay(hex('#ffffff'), hex('#f3e6d2'), hex('#9a7ea6'));
const NIGHT: Clay = clay(hex('#8a7ae0'), hex('#3d2f7c'), hex('#150e34'));
const WOOD: Clay = clay(hex('#d58a86'), hex('#6b2a48'), hex('#220a24'));
const GOLD: Clay = clay(hex('#fff6b8'), hex('#f0b034'), hex('#83401c'));
const BLACK: Clay = [INK, INK, INK, INK, INK];
const HOT: Clay = [hex('#ffffff'), hex('#ffffff'), hex('#ffd6ea'), hex('#ff4f8f'), hex('#ff4f8f')];
const WHITE = hex('#ffffff');
const TEAR = hex('#6cf0ff');
const ROSE = hex('#ff4f8f');
const THREAD = hex('#f4e6ff');

const tone = (c: Clay, light: number, x: number, y: number): RGBA =>
  c[Math.max(0, Math.min(4, Math.floor((1 - light) * 5 - 0.5 + ((x + y) & 1 ? 0.7 : 0.3))))];

/** A curve through three points. */
function bow(pc: PixelCanvas, a: Pt, b: Pt, c: Pt, color: RGBA, r = 0.8): void {
  const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) + Math.hypot(c[0] - b[0], c[1] - b[1]));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pc.disc((1 - t) ** 2 * a[0] + 2 * t * (1 - t) * b[0] + t * t * c[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * b[1] + t * t * c[1], r, color);
  }
}

/** A cut string that floats up, and opens at its end. */
function thread(pc: PixelCanvas, a: Pt, b: Pt, c: Pt, r = 1): void {
  bow(pc, a, b, c, THREAD, r);
  const [dx, dy] = [Math.sign(c[0] - b[0]) || 1, Math.sign(c[1] - b[1]) || -1];
  for (const [x, y] of [[4, 0], [3, 3], [0, 4]]) pc.line(c[0], c[1], c[0] + x * dx, c[1] + y * dy, THREAD);
}

/** Cloth that hangs between two sides, with folds. `at(t)`: its two sides at a height. */
function drape(pc: PixelCanvas, y0: number, y1: number, at: (t: number) => Pt, tones: (x: number, y: number) => Clay, folds: number, deep: (t: number) => number): void {
  for (let y = y0; y <= y1; y++) {
    const t = (y - y0) / (y1 - y0);
    const [l, r] = at(t);
    for (let x = Math.round(l); x <= r; x++) {
      const u = ((x - l) / Math.max(1, r - l)) * 2 - 1;
      const light = 0.5 + u * 0.16 - Math.max(0, Math.abs(u) - 0.8) * 1.2 + Math.sin(u * folds + 0.6) * deep(t);
      pc.set(x, y, tone(tones(x, y), light, x, y));
    }
  }
}

/** A ball where two pieces of it join. */
const ball = (pc: PixelCanvas, x: number, y: number, r: number) => {
  pc.disc(x, y, r + 1, INK);
  lump(pc, x, y, r, r, GOLD, { grain: 0 });
};

export const REVES: GiantArt = {
  tones: ['#ffffff', '#ffd6f0', '#ff4f8f', '#23b8ae', '#2a1a5c'],
  body: {
    w: 118,
    h: 86,
    frames: 1,
    pivot: [59, 84],
    paint: (pc) => {
      // The boards of its stage
      plate(pc, [[8, 72], [110, 72], [116, 80], [116, 86], [2, 86], [2, 80]], WOOD, { light: 0.5, edge: 1.4, grain: 0 });
      for (let x = 14; x < 110; x += 13) pc.line(x, 73, x + (x - 59) * 0.1, 80, WOOD[4]);
      pc.rect(3, 80, 112, 1, WOOD[4]);
      // The coat: teal on one side and red on the other
      const wide = (t: number): Pt => {
        const w = t < 0.32 ? 31 - t * 16 : 26 + ((t - 0.32) / 0.68) ** 1.7 * 23;
        return [59 - w, 59 + w];
      };
      drape(pc, 14, 78, wide, (x, y) => (x < 59 + Math.sin(y * 0.07) * 2 ? TEAL : RED), 11, (t) => Math.max(0, t - 0.25) * 0.36);
      // Its hem of gold, in waves
      for (let x = 11; x < 108; x++) {
        const y = 78 + Math.round(Math.sin(x * 0.36) * 1.6);
        pc.rect(x, y - 2, 1, 3, GOLD[x % 7 < 3 ? 1 : 2]);
        pc.set(x, y + 1, GOLD[4]);
      }
      // Lapels, and buttons as two rows of moons
      plate(pc, [[33, 14], [58, 18], [57, 48], [44, 36]], TEAL, { light: 0.78, edge: 1.8, grain: 0 });
      plate(pc, [[85, 14], [60, 18], [60, 48], [74, 36]], RED, { light: 0.82, edge: 1.8, grain: 0 });
      for (let y = 18; y < 77; y++) pc.set(Math.round(59 + Math.sin(y * 0.07) * 2), y, INK);
      for (const [x, y] of [[50, 47], [69, 47], [49, 57], [71, 57], [48, 67], [72, 67]]) {
        pc.disc(x, y, 3, INK);
        pc.disc(x, y, 2.2, GOLD[1]);
        pc.set(x, y - 1, WHITE);
      }
      // A sash at its waist
      plate(pc, [[33, 37], [85, 37], [85, 42], [33, 42]], GOLD, { light: 0.62, edge: 1.2, grain: 0 });
      // Shoulders, with their fringe
      for (const [x, k] of [[28, -1], [90, 1]]) {
        for (let i = -11; i <= 11; i += 2) pc.rect(x + i, 24, 1, 9 - Math.abs(i) * 0.25, GOLD[i & 4 ? 1 : 2]);
        lump(pc, x, 20, 14, 8, GOLD, { grain: 0, deg: k * 14 });
      }
      // The lights at the edge of the stage
      for (const x of [12, 32, 86, 106]) {
        pc.disc(x, 82, 5, INK);
        pc.disc(x, 82, 4, GOLD[1]);
        pc.disc(x, 80, 2.4, WHITE);
      }
      // A small curtain for a collar
      for (let i = 0; i < 6; i++) lump(pc, 34 + i * 10, 14 + Math.sin((i / 5) * 3.14) * 5, 6.6, 7.4, i & 1 ? IVORY : RED, { grain: 0 });
      bow(pc, [30, 9], [59, 17], [88, 9], GOLD[1], 1.6);
      pc.outline(INK);
    },
  },
  neck: [59, 21],
  head: {
    w: 82,
    h: 80,
    frames: 2,
    pivot: [40, 64],
    paint: (pc, n) => {
      // The hat, upside down: whatever was in it has left
      drape(pc, 11, 24, (t) => [22 + t * 5 - (1 - t) * 3, 57 - t * 4], () => NIGHT, 5, () => 0.1);
      plate(pc, [[25, 17], [55, 17], [54, 23], [27, 23]], RED, { light: 0.6, edge: 1, grain: 0 });
      lump(pc, 38, 11, 32, 6, GOLD, { grain: 0, deg: 4 });
      lump(pc, 38, 10, 31, 5.2, NIGHT, { grain: 0, deg: 4 });
      lump(pc, 38, 9.4, 23, 2.8, BLACK, { grain: 0, deg: 4 });
      const [cx, cy, rx, ry] = [41, 41, 23, 22];
      const jaw = n ? 13 : 0;
      const seam = (y: number) => cx - 3 + Math.sin(y * 0.16) * 1.4;
      /** Where its mouth cuts it, higher at the side that laughs. */
      const cut = (x: number) => cy + 7 - (x - cx) * 0.12;
      for (let y = 18; y < 79; y++) for (let x = 16; x < 66; x++) {
        const low = n && y > cut(x) + jaw;
        const up = !n || y < cut(x);
        const v = (y - (low ? jaw : 0) + 0.5 - cy) / ry;
        const u = (x + 0.5 - cx) / rx;
        const d = u * u + v * v;
        if (d > 1) continue;
        if (!up && !low) {
          // The voice of an empty theater
          const e = Math.hypot((x - cx) / 19, (y - cut(x) - jaw / 2) / 8);
          pc.set(x, y, e < 0.4 ? WHITE : e < 0.62 ? hex('#ffc4e4') : e < 0.86 ? ROSE : hex('#3a0a3c'));
          continue;
        }
        const light = 0.6 + u * 0.26 - v * 0.3 - (d > 0.8 ? 0.22 : 0);
        pc.set(x, y, tone(x < seam(y) ? NIGHT : IVORY, x < seam(y) ? light - 0.06 : light + 0.16, x, y));
      }
      if (n) {
        // Teeth, as the keys of a piano
        for (let x = 22; x < 61; x++) for (let k = 0; k < 4; k++) {
          const c = x % 5 === 0 ? INK : WHITE;
          pc.set(x, Math.round(cut(x)) + k, c);
          if (x > 24 && x < 58) pc.set(x, Math.round(cut(x) + jaw) - k, c);
        }
        for (const x of [21, 61]) pc.rect(x, cut(x), 2, jaw + 5, INK);
      }
      // The seam of its two faces
      for (let y = 19; y < (n ? 76 : 63); y++) if (!n || y < cut(cx) || y > cut(cx) + jaw) {
        pc.set(Math.round(seam(y)), y, GOLD[2]);
        if (n) pc.set(Math.round(seam(y)) + 1, y, WHITE);
      }
      if (n) {
        // Both eyes wide open
        pc.disc(52, 36, 7.6, INK);
        pc.disc(52, 36, 6, ROSE);
        pc.disc(52, 36, 3.4, WHITE);
        bow(pc, [42, 31], [52, 22], [62, 27], INK, 1.3);
        pc.disc(28, 37, 7.6, INK);
        pc.disc(28, 37, 6, TEAR);
        pc.disc(28, 37, 3.4, WHITE);
        bow(pc, [20, 31], [28, 26], [36, 25], IVORY[1], 1.2);
      } else {
        // One laughs
        bow(pc, [44, 39], [52, 27], [60, 37], INK, 1.7);
        bow(pc, [45, 28], [52, 22], [60, 25], INK, 0.7);
        pc.disc(58, 45, 3, hex('#ff8fb0'));
        bow(pc, [39, 51], [52, 62], [61, 44], INK, 1.5);
        // The other one cries
        pc.disc(28, 38, 6.6, INK);
        pc.disc(28, 38.6, 5, IVORY[0]);
        pc.disc(29, 40, 2.6, INK);
        plate(pc, [[19, 38], [35, 29], [36, 34], [21, 41]], NIGHT, { light: 0.6, edge: 1, grain: 0 });
        bow(pc, [20, 34], [28, 30], [35, 26], IVORY[1], 1);
        bow(pc, [38, 51], [31, 48], [25, 56], IVORY[0], 1.3);
      }
      // Its tears
      const drop = n ? 5 : 0;
      for (const [x, y, h] of [[24, 45, 9 - drop], [31, 46, 4]]) {
        pc.rect(x, y, 2, h, TEAR);
        pc.disc(x + 0.5, y + h, 1.7, TEAR);
        pc.set(x, y + h - 1, WHITE);
      }
      pc.outline(INK);
    },
  },
  mouth: [44, 54],
  // A high collar of stage curtains, and the strings that nobody holds
  back: {
    w: 130,
    h: 112,
    frames: 1,
    pivot: [65, 106],
    at: [59, 60],
    sway: 2,
    paint: (pc) => {
      thread(pc, [34, 66], [8, 52], [16, 20], 1.2);
      thread(pc, [40, 60], [30, 40], [38, 7], 1.2);
      thread(pc, [96, 66], [124, 50], [112, 24], 1.2);
      thread(pc, [90, 60], [98, 36], [90, 10], 1.2);
      for (const k of [-1, 1]) {
        const c = k < 0 ? RED : TEAL;
        // From the shoulder to a tip that looks outside
        for (let i = 0; i < 5; i++) {
          const x = 65 + k * (12 + i * 7);
          limb(pc, [65 + k * (10 + i * 5), 100], [x + k * 4, 38 + Math.abs(i - 3) * 6], 9, 5, c, { grain: 0 });
        }
        for (let i = 0; i < 5; i++) pc.disc(65 + k * (16 + i * 7), 36 + Math.abs(i - 3) * 6, 3, GOLD[1]);
      }
      pc.outline(INK);
    },
  },
  arms: {
    near: [89, 24],
    far: [29, 24],
    upper: {
      w: 38,
      h: 48,
      frames: 1,
      pivot: [19, 14],
      tip: [19, 38],
      paint: (pc) => {
        // A sleeve with slashes of the other color
        lump(pc, 19, 19, 15, 16, RED, { grain: 0 });
        for (const x of [10, 19, 28]) lump(pc, x, 19, 2.8, 12, TEAL, { grain: 0, deg: (19 - x) * -1.4 });
        plate(pc, [[9, 30], [29, 30], [28, 35], [10, 35]], GOLD, { light: 0.62, edge: 1.2, grain: 0 });
        ball(pc, 19, 38, 6.4);
        pc.outline(INK);
      },
    },
    fore: {
      w: 32,
      h: 58,
      frames: 1,
      pivot: [16, 9],
      tip: [16, 46],
      paint: (pc) => {
        limb(pc, [16, 12], [16, 44], 7.4, 10, WOOD, { grain: 0 });
        for (const [y, r] of [[18, 8], [30, 9.4]]) plate(pc, [[16 - r, y], [16 + r, y], [16 + r, y + 4], [16 - r, y + 4]], IVORY, { light: 0.7, edge: 1, grain: 0 });
        ball(pc, 16, 9, 6.4);
        // The lace of its cuff
        for (const x of [7, 13, 19, 25]) lump(pc, x, 45, 5, 6, IVORY, { grain: 0 });
        plate(pc, [[4, 37], [28, 37], [29, 42], [3, 42]], GOLD, { light: 0.62, edge: 1.2, grain: 0 });
        pc.outline(INK);
      },
    },
    hand: {
      w: 72,
      h: 62,
      frames: 2,
      pivot: [35, 9],
      paint: (pc, n) => {
        // Fingers of ivory: open as a spider, or shut around whoever it wants
        const f: Pt[][] = n
          ? [[[23, 22], [10, 30], [15, 44], [27, 48]], [[47, 22], [60, 30], [57, 44], [46, 49]], [[31, 27], [24, 38], [31, 50]], [[40, 27], [47, 38], [41, 50]]]
          : [[[24, 20], [9, 24], [4, 38]], [[47, 20], [61, 26], [66, 40]], [[29, 26], [22, 41], [20, 56]], [[36, 27], [37, 43], [37, 57]], [[43, 26], [51, 41], [54, 55]]];
        ball(pc, 35, 9, 6.6);
        thread(pc, [31, 9], [16, 12], [12, 3]);
        for (const p of f) {
          for (let i = 0; i < p.length - 1; i++) {
            const last = i === p.length - 2;
            limb(pc, p[i], p[i + 1], 6 - i * 0.6, last ? 2 : 5, BLACK, { grain: 0 });
            limb(pc, p[i], p[i + 1], 4.8 - i * 0.6, last ? 1 : 3.8, n && last ? HOT : IVORY, { grain: 0 });
          }
          for (let i = 1; i < p.length - 1; i++) ball(pc, p[i][0], p[i][1], 2.6);
        }
        lump(pc, 35.5, 21, 15, 10, BLACK, { grain: 0 });
        lump(pc, 35.5, 21, 14, 9, IVORY, { grain: 0 });
        // A moon in the back of its hand, half and half
        pc.disc(35.5, 21, 5, RED[2]);
        for (let y = 16; y < 27; y++) for (let x = 30; x < 36; x++) if (Math.hypot(x - 35.5, y - 21) <= 5) pc.set(x, y, TEAL[2]);
        pc.disc(35.5, 21, 1.6, n ? WHITE : GOLD[0]);
        pc.outline(INK);
      },
    },
    rest: [[26, 20], [-26, 18]],
  },
  strikes: 'arm',
  shot: {
    w: 36,
    h: 40,
    frames: 2,
    pivot: [18, 20],
    paint: (pc, n) => {
      // A mask that falls, on one side and on the other
      lump(pc, 18, 20, 13, 16, n ? NIGHT : IVORY, { grain: 0 });
      const c = n ? IVORY[0] : INK;
      for (const x of [12, 24]) bow(pc, [x - 3, 18], [x, n ? 21 : 13], [x + 3, 18], c, 1);
      bow(pc, [11, n ? 29 : 25], [18, n ? 21 : 33], [25, n ? 29 : 25], c, 1);
      pc.outline(INK);
    },
  },
};
