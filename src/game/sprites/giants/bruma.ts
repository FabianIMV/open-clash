// The Dog That Guards the Fog: a sheepdog as big as the hill it watches. Nobody has seen its eyes, only
// two lights behind the hair, and an old lantern that swings under its chin so that nobody gets lost.

import { hex, mix, type PixelCanvas, type RGBA } from '../pixels';
import { clay, INK, inside, limb, lump, plate, stain, type Clay, type GiantArt, type Pt } from './kit';

const FUR: Clay = clay(hex('#ffffff'), hex('#cdd6f2'), hex('#666ca6'));
const SHADE: Clay = clay(hex('#b4bce8'), hex('#6870aa'), hex('#2a2958'));
const FOG: Clay = clay(hex('#ffffff'), hex('#dbe4fa'), hex('#8b97cc'));
const RED: Clay = clay(hex('#ff9a8c'), hex('#dc2f48'), hex('#6a1034'));
const GOLD: Clay = clay(hex('#fffbd0'), hex('#ffc23c'), hex('#9a4c1c'));
const IRON: Clay = clay(hex('#a8a4c8'), hex('#4c4870'), hex('#1c1834'));
const TONGUE: Clay = clay(hex('#ffc4cc'), hex('#ff6f8c'), hex('#b02c5c'));
const CLAW: Clay = clay(hex('#ffffff'), hex('#e8e0f0'), hex('#8078a8'));
const HOT: Clay = clay(hex('#ffffff'), hex('#ffe98a'), hex('#ff9a3c'));
const WARM = hex('#ffb04a');
const DARK = hex('#16122a');
const WHITE = hex('#ffffff');
const [GLOW, FLAME] = [hex('#fff4b8'), hex('#ffd04e')];

function bow(pc: PixelCanvas, a: Pt, b: Pt, c: Pt, color: RGBA, r = 0): void {
  const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) + Math.hypot(c[0] - b[0], c[1] - b[1]));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = (1 - t) ** 2 * a[0] + 2 * t * (1 - t) * b[0] + t * t * c[0];
    const y = (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * b[1] + t * t * c[1];
    if (r) pc.disc(x, y, r, color);
    else pc.set(Math.round(x), Math.round(y), color);
  }
}

/** A lock of hair, that goes from a point to another and ends thin. `tone`: 0 the brightest, 4 the darkest. */
function lock(pc: PixelCanvas, x: number, y: number, dx: number, dy: number, w: number, tones: Clay, tone: number): void {
  const tall = Math.abs(dy) >= Math.abs(dx);
  const long = Math.round(Math.max(Math.abs(dx), Math.abs(dy)));
  for (let k = 0; k <= long; k++) {
    const t = k / long;
    const c = tall ? x + dx * t ** 1.5 : y + dy * t ** 1.5;
    const m = Math.round(tall ? y + dy * t : x + dx * t);
    const half = (w / 2) * (t < 0.35 ? 0.85 + t * 0.4 : 1 - ((t - 0.35) / 0.65) ** 2.6);
    for (let p = Math.round(c - half); p <= Math.round(c + half); p++) {
      const u = ((p - c) / Math.max(1, half)) * (tall ? 1 : -1);
      const color = tones[Math.max(0, Math.min(4, tone + (u > 0.25 ? -1 : u < -0.6 ? 1 : 0) + (t > 0.82 ? 1 : 0)))];
      if (tall) pc.set(p, m, color);
      else pc.set(m, p, color);
    }
  }
}

const NIGHT: Clay = [DARK, DARK, DARK, DARK, DARK];
/** An ear: a dark lock with its own line around it. */
function ear(pc: PixelCanvas, x: number, y: number, dx: number, dy: number, w: number, tone: number): void {
  const k = Math.abs(dy) > Math.abs(dx);
  lock(pc, x, y, dx * (k ? 1 : 1.06), dy * (k ? 1.06 : 1), w + 3, NIGHT, 0);
  lock(pc, x, y, dx, dy, w, SHADE, tone);
  lock(pc, x + (k ? 3 : 0), y + (k ? 1 : -3), dx * 0.8, dy * 0.8, w * 0.4, SHADE, tone - 1);
}

/** An egg covered with hair, from its feet to its top. */
function coat(pc: PixelCanvas, cx: number, cy: number, rx: number, ry: number, w: number, long: number, tones: Clay): void {
  lump(pc, cx, cy, rx, ry, tones, { grain: 0 });
  let odd = 0;
  for (let y = cy + ry * 0.8; y > cy - ry; y -= long * 0.52, odd++) {
    const ny = (y - cy) / ry;
    const half = rx * Math.sqrt(Math.max(0.05, 1 - ny * ny));
    const n = Math.max(1, Math.round((half * 2) / (w * 0.82)));
    for (let i = 0; i <= n; i++) {
      const nx = ((i + (odd % 2 ? 0.5 : 0)) / n) * 2 - 1;
      if (nx > 1) continue;
      const lit = 0.5 + 0.42 * (nx * 0.5 - ny * 0.62) + (((i * 7 + odd * 5) % 5) - 2) * 0.03;
      lock(pc, cx + nx * half * 0.94, y - long * 0.4, nx * long * 0.42, long * (0.9 + ((i * 3 + odd) % 4) * 0.08), w, tones, Math.round((1 - lit) * 4.2));
    }
  }
}

/** The light of a flame on what is near it. */
const warm = (pc: PixelCanvas, cx: number, cy: number, r: number, k: number) =>
  stain(pc, cx - r, cy - r, r * 2, r * 2, (x, y) => {
    const d = Math.hypot(x - cx, y - cy) / r;
    return d < 1 ? mix(pc.get(x, y), WARM, k * Math.min(1, 1.35 * (1 - d)) * ((x + y) % 2 ? 1 : 0.8)) : null;
  });

/** An old lantern. */
const lantern = (pc: PixelCanvas, x: number, y: number, s: number, flame = 0) => {
  const at = (pts: Pt[]) => pts.map(([a, b]): Pt => [x + a * s, y + b * s]);
  for (let a = 0; a < 6.3; a += 0.15) pc.disc(x + Math.cos(a) * 3 * s, y - 13 * s + Math.sin(a) * 3 * s, 0.7, IRON[1]);
  plate(pc, at([[-7, -6], [7, -6], [8, 6], [-8, 6]]), HOT, { light: 0.72, edge: 1, grain: 0 });
  for (let k = -5; k <= 5; k++) {
    const half = (3.6 - Math.abs(k + 1) * 0.55) * s * 0.9;
    if (half > 0) pc.rect(x - half, y + k * s, half * 2, Math.ceil(s), k > 1 ? WARM : WHITE);
  }
  pc.disc(x + flame, y - 5 * s, s, WHITE);
  for (const k of [-7.4, 6.4]) pc.rect(x + k * s, y - 6 * s, Math.ceil(1.4 * s), 12 * s, IRON[3]);
  plate(pc, at([[-4, -11], [4, -11], [10, -5], [-10, -5]]), IRON, { light: 0.6, edge: 1.6, grain: 0 });
  plate(pc, at([[-9, 5], [9, 5], [7, 10], [-7, 10]]), IRON, { light: 0.5, edge: 1.6, grain: 0 });
};

export const BRUMA: GiantArt = {
  tones: ['#ffffff', '#fff0a8', '#ffb04a', '#8d98cf', '#2c2c5c'],
  body: {
    w: 118,
    h: 94,
    frames: 1,
    pivot: [58, 92],
    paint: (pc) => {
      for (const [x, y, r] of [[18, 80, 12], [100, 80, 12]]) lump(pc, x, y, r, r * 0.8, FOG, { grain: 0 });
      // It sits: haunch, back and chest
      coat(pc, 48, 56, 35, 38, 12, 18, SHADE);
      coat(pc, 26, 74, 18, 16, 11, 15, SHADE);
      coat(pc, 66, 58, 27, 32, 14, 22, FUR);
      warm(pc, 36, 62, 30, 0.75);
      // Its collar, lost in the hair
      for (let x = 30; x <= 92; x++) {
        const y = 38 + Math.sin(((x - 30) / 62) * Math.PI) * 9;
        for (let k = 0; k < 7; k++) pc.set(x, Math.round(y + k), RED[k === 0 ? 1 : k > 4 ? 3 : x > 60 ? 1 : 2]);
        if (x % 9 === 0) pc.disc(x, y + 3.4, 1.5, GOLD[1]);
      }
      // The bell
      pc.disc(57, 61, 9.4, DARK);
      pc.rect(54, 51, 6, 4, GOLD[3]);
      lump(pc, 57, 61, 8.4, 8.4, GOLD, { grain: 0 });
      pc.rect(49, 61, 16, 2, GOLD[3]);
      pc.disc(57, 65, 1.8, DARK);
      pc.rect(56, 65, 2, 5, DARK);
      // The lantern
      lantern(pc, 36, 62, 1);
      // The fog that it watches
      for (const [x, y, r] of [[14, 86, 9], [104, 86, 9], [30, 87, 11], [89, 87, 11], [47, 89, 10], [72, 89, 10], [59, 90, 9]]) lump(pc, x, y, r, r * 0.7, FOG, { grain: 0 });
      for (const [x, y, w] of [[8, 86, 12], [26, 84, 11], [44, 88, 12], [68, 88, 14], [86, 84, 10], [100, 87, 11]]) pc.rect(x, y, w, 1, FOG[3]);
      warm(pc, 40, 86, 15, 0.4);
      pc.outline(INK);
    },
  },
  neck: [67, 28],
  head: {
    w: 92,
    h: 78,
    frames: 2,
    pivot: [38, 58],
    paint: (pc, n) => {
      const up = n ? -7 : 0;
      // The far ear
      ear(pc, 62, 14, n ? 22 : 12, n ? -6 : 22, 13, 3);
      if (n) {
        ear(pc, 28, 32, -23, 11, 14, 2);
        ear(pc, 28, 24, -25, 0, 14, 2);
      }
      lump(pc, 40, 31, 25, 22, FUR, { grain: 0 });
      for (const [x, y, dx, dy, tone] of [[18, 36, -4, 18, 3], [26, 42, -5, 20, 3], [35, 46, -4, 19, 2], [30, 34, -3, 20, 2]]) lock(pc, x, y, dx, dy, 12, FUR, tone);
      if (n) {
        // A bark that takes the fog away
        const jaw: Pt[] = [[36, 38], [56, 33], [86, 28], [85, 50], [70, 68], [50, 67], [38, 56]];
        for (const [x, y, dx, dy] of [[40, 58, -7, 13], [48, 64, -4, 11], [57, 67, 0, 8], [66, 66, 4, 8], [75, 60, 7, 8]]) lock(pc, x, y - 3, dx, dy, 11, FUR, x > 50 ? 2 : 3);
        limb(pc, [44, 56], [70, 62], 10, 8, FUR, { grain: 0 });
        for (let y = 28; y < 66; y++) for (let x = 36; x < 87; x++) if (inside(jaw, x, y)) pc.set(x, y, mix(hex('#a01c4c'), hex('#24082c'), Math.min(1, Math.hypot(x - 76, (y - 56) * 1.2) / 36)));
        // The tongue, as a blanket in the wind
        limb(pc, [54, 58], [73, 58], 6, 7, TONGUE, { grain: 0 });
        limb(pc, [73, 58], [82, 67], 7, 6, TONGUE, { grain: 0 });
        bow(pc, [56, 57], [76, 54], [83, 68], TONGUE[3], 0.6);
        for (const [x, y, h] of [[47, 41, 9], [79, 38, 9]]) plate(pc, [[x - 4, y], [x + 4, y - 1], [x, y + h]], CLAW, { light: 0.85, edge: 1, grain: 0 });
        plate(pc, [[42, 62], [49, 63], [45, 52]], CLAW, { light: 0.85, edge: 1, grain: 0 });
      } else {
        // Chin, a smile and a tongue that does not fit
        for (const [x, y, dx, dy] of [[44, 52, -4, 11], [52, 54, -1, 12], [60, 54, 1, 11]]) lock(pc, x, y - 4, dx, dy, 12, FUR, 3);
        lump(pc, 65, 47, 17, 8, NIGHT, { grain: 0 });
        lump(pc, 61, 53, 13, 5, FUR, { grain: 0 });
        limb(pc, [74, 45], [78, 57], 7.4, 7, NIGHT, { grain: 0 });
        limb(pc, [74, 45], [78, 56.5], 6, 5.8, TONGUE, { grain: 0 });
        bow(pc, [74, 46], [76, 51], [78, 56], TONGUE[3], 0.6);
      }
      // The muzzle, with its moustache
      lump(pc, 62, 38 + up, 20, 11, FUR, { grain: 0 });
      for (const [x, dx, dy, tone] of [[44, -8, 15, 3], [51, -5, 14, 2], [59, -2, 11, 1], [68, 1, 9, 0], [77, 5, 6, 1]]) lock(pc, x, 38 + up * 1.4, dx, n ? dy * 0.6 : dy, 11, FUR, tone);
      lock(pc, 64, 30 + up, -14, 13, 11, FUR, 1);
      lock(pc, 70, 31 + up, 2, 12, 11, FUR, 0);
      // A big wet nose
      lump(pc, 77, 34 + up, 9, 7, clay(hex('#6c6a96'), hex('#2a2440'), hex('#0c0818')), { grain: 0 });
      pc.rect(77, 30 + up, 6, 2, WHITE);
      // Two lights behind the hair
      const eyes: [number, number, number][] = n ? [[47, 24, 8], [66, 20, 6.8]] : [[47, 30, 7.4], [65, 26, 6]];
      for (const [x, y, r] of eyes) {
        pc.disc(x, y, r + 1.6, SHADE[4]);
        pc.disc(x, y, r, n ? HOT[3] : WARM);
        pc.disc(x, y, r * 0.78, n ? HOT[1] : FLAME);
        pc.disc(x, y, r * 0.5, n ? WHITE : GLOW);
      }
      // The hair that falls over them, or that the bark throws back
      if (n) {
        for (const [x, y, dx, dy, w, tone] of [[36, 33, -17, 7, 11, 3], [36, 26, -19, 1, 11, 2], [38, 20, -24, -7, 12, 1], [42, 15, -22, -11, 11, 1], [50, 13, -14, -11, 11, 0], [58, 12, -4, -10, 11, 0], [65, 12, 5, -8, 9, 1]]) lock(pc, x, y, dx, dy, w, FUR, tone);
        plate(pc, [[35, 13], [52, 17], [56, 23], [37, 19]], FUR, { light: 0.4, edge: 1.4, grain: 0 });
        plate(pc, [[59, 19], [72, 11], [73, 15], [60, 23]], FUR, { light: 0.6, edge: 1.4, grain: 0 });
      } else {
        for (const [x, y, dx, dy, w, tone] of [[27, 14, -5, 30, 12, 2], [34, 11, -2, 31, 12, 2], [41, 10, -1, 20, 11, 1], [49, 9, 1, 20, 11, 1], [57, 9, 1, 26, 8, 0], [63, 11, 4, 13, 10, 1], [69, 14, 5, 15, 6, 1]]) lock(pc, x, y, dx, dy, w, FUR, tone);
        for (const [x, y, dx, dy, w] of [[46, 22, -1, 14, 3]]) lock(pc, x, y, dx, dy, w, FUR, 1);
        // A round head, badly combed
        lump(pc, 45, 14, 23, 10, FUR, { grain: 0 });
        for (const [x, y, dx, dy, w, tone] of [[42, 13, -16, 12, 11, 2], [44, 11, -8, 15, 11, 1], [48, 10, 0, 15, 11, 0], [54, 10, 9, 12, 11, 0], [46, 10, -7, -7, 8, 1], [51, 9, 6, -6, 8, 0]]) lock(pc, x, y, dx, dy, w, FUR, tone);
        ear(pc, 22, 15, -7, 35, 16, 2);
      }
      // The lantern lights it from below
      stain(pc, 8, 50, 34, 26, (x, y) => (pc.get(x, y)[0] > 60 && (y > 54 || (x + y) % 2) ? mix(pc.get(x, y), WARM, 0.32) : null));
      pc.outline(INK);
    },
  },
  mouth: [76, 50],
  back: {
    w: 72,
    h: 86,
    frames: 1,
    pivot: [58, 76],
    at: [34, 82],
    sway: 9,
    paint: (pc) => {
      // A tail that sweeps the clouds, white at its end
      for (const [x, y, r] of [[56, 74, 9], [46, 70, 12], [36, 62, 13], [30, 50, 13], [30, 38, 12]]) pc.disc(x, y, r, SHADE[3]);
      for (const [x, y, dx, dy, w, tone] of [
        [54, 70, -16, 9, 14, 3], [44, 66, -20, 9, 15, 3], [35, 58, -20, 4, 15, 3], [30, 48, -19, -2, 15, 3], [54, 66, -14, -8, 14, 2], [44, 60, -12, -13, 14, 2], [38, 52, -9, -17, 14, 1],
      ]) lock(pc, x, y, dx, dy, w, SHADE, tone);
      for (const [x, y, dx, dy, w, tone] of [[29, 41, -17, -8, 15, 3], [28, 36, -11, -18, 15, 2], [36, 40, -5, -27, 16, 1], [40, 36, 6, -24, 15, 0], [42, 36, 16, -13, 13, 1]]) lock(pc, x, y, dx, dy, w, FUR, tone);
      pc.outline(INK);
    },
  },
  arms: {
    near: [88, 56],
    far: [102, 50],
    upper: {
      w: 50,
      h: 60,
      frames: 1,
      pivot: [25, 19],
      tip: [25, 43],
      paint: (pc) => {
        coat(pc, 25, 29, 14, 20, 10, 15, SHADE);
        lump(pc, 25, 17, 14, 12, SHADE, { grain: 0 });
        for (const [x, dx, tone] of [[17, -5, 3], [25, 0, 2], [32, 4, 1]]) lock(pc, x, 14, dx, 18, 11, SHADE, tone);
        pc.outline(INK);
      },
    },
    fore: {
      w: 50,
      h: 66,
      frames: 1,
      pivot: [25, 18],
      tip: [25, 50],
      paint: (pc) => {
        coat(pc, 25, 33, 13, 23, 10, 15, SHADE);
        // A white sock
        for (const [x, dx, tone] of [[14, -4, 3], [21, -1, 2], [29, 1, 1], [36, 4, 1]]) lock(pc, x, 40, dx, 20, 10, FUR, tone);
        for (const [x, dx, long, tone] of [[14, -2, 14, 3], [21, -1, 19, 2], [29, 1, 15, 2], [36, 2, 18, 1]]) lock(pc, x, 30, dx, long, 10, SHADE, tone);
        lump(pc, 25, 17, 13, 11, SHADE, { grain: 0 });
        for (const [x, dx, tone] of [[18, -4, 3], [25, 0, 2], [32, 3, 1]]) lock(pc, x, 14, dx, 18, 10, SHADE, tone);
        pc.outline(INK);
      },
    },
    hand: {
      w: 60,
      h: 46,
      frames: 2,
      pivot: [30, 11],
      paint: (pc, n) => {
        // Claws first, under the hair
        for (const x of [11, 24, 37, 50]) plate(pc, n ? [[x - 4, 32], [x + 4, 32], [x + 1, 45]] : [[x - 3, 36], [x + 3, 36], [x, 43]], n ? HOT : CLAW, { light: 0.8, edge: 1.2, grain: 0 });
        lump(pc, 30, 24, 23, 14, FUR, { grain: 0 });
        for (const [x, r] of [[11, 8.4], [49, 8.4], [23, 9.4], [37, 9.4]]) {
          lump(pc, x, 30, r, r - 0.6, FUR, { grain: 0 });
          bow(pc, [x - r + 1, 33], [x - r + 0.5, 27], [x - r + 3, 23], FUR[4]);
        }
        for (const [x, dx, tone] of [[16, -7, 3], [23, -3, 2], [30, 0, 1], [37, 3, 1], [43, 7, 1]]) lock(pc, x, 8, dx, 20, 11, FUR, tone);
        if (n) for (const [x, dx] of [[7, -4], [53, 4]]) lock(pc, x, 40, dx, -14, 4, HOT, 1);
        pc.outline(INK);
      },
    },
    rest: [[16, 20], [14, 20]],
  },
  strikes: 'arm',
  shot: {
    w: 36,
    h: 42,
    frames: 2,
    pivot: [18, 22],
    paint: (pc, n) => {
      for (const [dx, long] of [[-7, 9], [0, 12], [7, 9]]) lock(pc, 18 + dx, 14, dx * 0.4, -long, 7, HOT, n ? 1 : 2);
      lantern(pc, 18, 25, 1.35, n);
      pc.outline(INK);
    },
  },
};
