// The Chameleon of a Thousand Signs: it sleeps on the rooftops, dressed in dark tiles that
// light up like advertisements in a language nobody reads. One eye is a camera lens.

import { hash2, hex, mix, type PixelCanvas, type RGBA } from '../pixels';
import { chain, clay, INK, limb, lump, plate, stain, type Clay, type GiantArt, type Pt } from './kit';

const HIDE: Clay = clay(hex('#8ff5dc'), hex('#1c8f96'), hex('#0b2c50'));
const PALE: Clay = clay(hex('#f4ffd8'), hex('#8fdcae'), hex('#236a78'));
const METAL: Clay = clay(hex('#cfe0f0'), hex('#66789a'), hex('#232a48'));
const PINK: Clay = clay(hex('#ffd0ec'), hex('#ff3fa4'), hex('#8a1463'));
const NEON: RGBA[] = ['#ff3fa8', '#7ffcff', '#ffe14a'].map((c) => hex(c));
const WHITE = hex('#fffdf0');
const NIGHT = hex('#0f0a2c');

/** Tiles on the hide. `band` says which ones are lit: 0 to 2 the color, -1 none. */
function tiles(pc: PixelCanvas, x0: number, y0: number, w: number, h: number, seed: number, band: (x: number, y: number) => number): void {
  stain(pc, x0, y0, w, h, (x, y) => {
    const row = Math.floor(y / 5);
    const xx = x + (row & 1) * 3;
    const col = Math.floor(xx / 6);
    const c = pc.get(x, y);
    if (y % 5 === 0 || xx % 6 === 0) return mix(c, NIGHT, 0.26);
    const lit = band(col * 6 + 3 - (row & 1) * 3, row * 5 + 3);
    if (lit < 0 || hash2(col, row, seed) < 0.16) return null;
    // The light keeps the volume of what is below
    const k = (c[0] + c[1] + c[2]) / 520;
    return y % 5 === 1 && k > 0.4 ? mix(NEON[lit], WHITE, 0.55) : mix(mix(NEON[lit], NIGHT, 0.5), NEON[lit], Math.min(1, k * 1.5));
  });
}

/** A line of neon tube, with its glow. */
function tube(pc: PixelCanvas, pts: Pt[], c: RGBA): void {
  for (const pass of [1, 0]) for (let i = 1; i < pts.length; i++) {
    const [a, b] = [pts[i - 1], pts[i]];
    if (pass) limb(pc, a, b, 1.7, 1.7, [c, c, c, c, c].map((t) => mix(t, NIGHT, 0.35)) as Clay, { grain: 0 });
    else pc.line(a[0], a[1], b[0], b[1], mix(c, WHITE, 0.6));
  }
}

/** A thin mast with bars: the crest, and what it sits on. */
function mast(pc: PixelCanvas, a: Pt, b: Pt, tip: RGBA, bars = 0): void {
  limb(pc, a, b, 1.6, 1, METAL, { grain: 0 });
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const l = Math.hypot(dx, dy);
  for (let i = 0; i < bars; i++) {
    const k = 0.5 + i * 0.2;
    const s = 6 - i * 1.4;
    const [x, y] = [a[0] + dx * k, a[1] + dy * k];
    pc.line(x - (dy / l) * s, y + (dx / l) * s, x + (dy / l) * s, y - (dx / l) * s, METAL[1]);
  }
  pc.disc(b[0], b[1], 1.8, tip);
  pc.set(Math.round(b[0]), Math.round(b[1]), WHITE);
}

export const VESPER: GiantArt = {
  tones: ['#fffdf0', '#ffe14a', '#ff4fb0', '#35c8f0', '#2a1a70'],
  body: {
    w: 116,
    h: 92,
    frames: 1,
    pivot: [58, 90],
    paint: (pc) => {
      // Rooftop junk: masts, a dish, boxes with cables
      mast(pc, [103, 84], [108, 52], NEON[0], 2);
      // Its back, bent like a hill
      lump(pc, 54, 50, 40, 29, HIDE, { deg: -52, grain: 0.05 });
      lump(pc, 68, 30, 21, 21, HIDE, { grain: 0.05 });
      lump(pc, 38, 68, 26, 19, HIDE, { grain: 0.05 });
      tiles(pc, 6, 6, 92, 80, 4, (x, y) => {
        const s = (x - 90) * 0.5 + (y - 96) * 0.86;
        const b = Math.floor(-s / 17);
        const u = -s / 17 - b;
        return u > 0.36 && u < 0.36 + 0.42 * Math.min(1, Math.max(0.1, (74 - x) / 34)) ? (b + 3) % 3 : -1;
      });
      // Belly, calm: the fighter is in front
      lump(pc, 72, 58, 17, 28, PALE, { deg: -14, grain: 0.03 });
      for (let i = 0; i < 6; i++) stain(pc, 54, 36 + i * 8, 38, 2, (x, y) => (Math.hypot((x - 72) / 16, (y - 58) / 26) < 1 && (y & 1) === (i & 1) ? PALE[3] : null));
      // The haunch, and a foot that holds a pipe
      lump(pc, 38, 70, 21, 17, HIDE, { deg: 18, grain: 0.05 });
      tube(pc, [[30, 66], [38, 60], [47, 66], [44, 75], [35, 76], [36, 69], [41, 69]], NEON[0]);
      limb(pc, [52, 76], [60, 81], 7, 6, HIDE);
      // The roof
      plate(pc, [[8, 82], [108, 82], [112, 91], [4, 91]], METAL, { light: 0.4, grain: 0.06 });
      plate(pc, [[6, 72], [27, 72], [27, 91], [6, 91]], METAL, { light: 0.5, grain: 0.06 });
      plate(pc, [[82, 70], [108, 70], [108, 91], [82, 91]], METAL, { light: 0.55, grain: 0.06 });
      for (let x = 9; x < 25; x += 4) pc.rect(x, 76, 2, 11, METAL[4]);
      pc.rect(85, 74, 20, 12, NIGHT);
      tube(pc, [[88, 83], [92, 77], [96, 83], [101, 77]], NEON[2]);
      limb(pc, [54, 83], [63, 83], 3.6, 3.6, HIDE);
      limb(pc, [54, 88], [62, 87], 3, 3, HIDE);
      // Crest of small antennas along the back
      for (const [x, y, dx, dy, c] of [[53, 11, -4, -9, 1], [40, 17, -7, -8, 0], [29, 28, -9, -6, 2], [20, 41, -10, -4, 1], [15, 54, -10, -1, 0]] as const) mast(pc, [x, y], [x + dx, y + dy], NEON[c]);
      pc.outline(INK);
    },
  },
  neck: [68, 28],
  head: {
    w: 84,
    h: 70,
    frames: 2,
    pivot: [30, 50],
    paint: (pc, n) => {
      const eye: Pt = [44, 34];
      // Crest
      mast(pc, [12, 22], [5, 8], NEON[n ? 2 : 0], 2);
      mast(pc, [20, 15], [17, 3], NEON[n ? 0 : 1], 2);
      mast(pc, [30, 14], [31, 3], NEON[n ? 1 : 2]);
      if (n) {
        // Jaw down, and a throat full of light
        limb(pc, [34, 50], [62, 61], 9, 4.5, PALE, { grain: 0.03 });
        plate(pc, [[36, 40], [77, 40], [66, 58], [40, 54]], PINK, { light: 0.2, edge: 1, grain: 0 });
        lump(pc, 50, 50, 11, 5.5, PINK, { grain: 0, deg: 14 });
        lump(pc, 45, 46, 6, 4, [WHITE, WHITE, NEON[2], NEON[2], PINK[1]], { grain: 0 });
      } else limb(pc, [32, 48], [64, 48], 9, 5, PALE, { grain: 0.03 });
      // The casque, and a snout like a visor
      lump(pc, 30, 38, 21, 18, HIDE, { grain: 0.04 });
      plate(pc, [[8, 20], [22, 12], [36, 13], [50, 21], [70, 31], [79, 38], [77, 43], [60, 45], [32, 47], [16, 42]], HIDE, { light: 0.6, edge: 3, grain: 0.03 });
      tiles(pc, 4, 8, 40, 42, 9, (x, y) => {
        const s = (x + y * 0.55) / 11;
        return s - Math.floor(s) < 0.5 && x < 36 ? Math.floor(s) % 3 : -1;
      });
      // Lit edges of the casque, and the line of its smile
      tube(pc, [[10, 21], [22, 14], [36, 15], [50, 23], [70, 33]], NEON[n ? 2 : 1]);
      if (!n) {
        pc.line(34, 47, 60, 46, INK);
        pc.line(60, 46, 76, 44, INK);
        pc.line(34, 47, 30, 43, INK);
        for (const y of [0, 1]) {
          pc.line(35, 48 + y, 60, 47 + y, NEON[0]);
          pc.line(60, 47 + y, 74, 45 + y, NEON[0]);
        }
      }
      pc.disc(73, 37, 1.2, NIGHT);
      // The eye: a turret with the lens of a camera
      lump(pc, eye[0], eye[1], 14, 13.5, PALE, { grain: 0 });
      lump(pc, eye[0] + 1.5, eye[1] - 0.5, 10.5, 10, HIDE, { grain: 0 });
      pc.disc(eye[0] + 3, eye[1] - 1, 8.4, INK);
      pc.disc(eye[0] + 3, eye[1] - 1, 7.4, n ? NEON[0] : METAL[1]);
      pc.disc(eye[0] + 3, eye[1] - 1, 6, n ? NEON[2] : hex('#0c3a78'));
      pc.disc(eye[0] + 4, eye[1] - 1, n ? 4 : 4.4, n ? WHITE : NEON[1]);
      pc.disc(eye[0] + 5, eye[1] - 1, n ? 1.2 : 2.4, NIGHT);
      if (!n) pc.rect(eye[0] + 5, eye[1] - 5, 2, 2, WHITE);
      // Heavy lid: it is not impressed
      if (!n) stain(pc, eye[0] - 7, eye[1] - 11, 20, 7, (x, y) => (Math.hypot(x - eye[0] - 3, y - eye[1] + 1) < 8.6 ? (y > eye[1] - 6 ? INK : PALE[1]) : null));
      pc.outline(INK);
    },
  },
  mouth: [62, 48],
  back: {
    w: 88,
    h: 99,
    frames: 1,
    pivot: [70, 84],
    at: [30, 78],
    sway: 2.5,
    paint: (pc) => {
      // The tail: a spiral, thinner as it goes in
      const pts: Pt[] = [[75, 82], [58, 85]];
      const radii = [11, 11];
      for (let i = 0; i <= 26; i++) {
        const a = 1.45 + i * 0.4;
        const r = 32 * (1 - i / 32) ** 1.25;
        pts.push([42 + Math.cos(a) * r, 46 + Math.sin(a) * r * 1.02]);
        radii.push(10.4 - i * 0.29);
      }
      chain(pc, pts, radii, HIDE, { grain: 0.03 });
      tiles(pc, 0, 0, 88, 99, 6, (x, y) => {
        const s = Math.atan2(y - 46, x - 42) / 0.63;
        const b = Math.floor(s) + 9;
        return b % 2 ? -1 : (b >> 1) % 3;
      });
      pc.outline(INK);
    },
  },
  arms: {
    near: [76, 40],
    far: [58, 40],
    upper: {
      w: 26,
      h: 40,
      frames: 1,
      pivot: [13, 9],
      tip: [13, 33],
      paint: (pc) => {
        limb(pc, [13, 10], [13, 32], 8.6, 5.6, HIDE, { grain: 0.03 });
        tiles(pc, 0, 0, 26, 40, 3, (_, y) => (y > 12 && y < 22 ? 0 : -1));
        pc.outline(INK);
      },
    },
    fore: {
      w: 22,
      h: 40,
      frames: 1,
      pivot: [11, 7],
      tip: [11, 32],
      paint: (pc) => {
        limb(pc, [11, 7], [11, 32], 5.6, 5, HIDE, { grain: 0.03 });
        tiles(pc, 0, 0, 22, 40, 5, (_, y) => (y > 14 && y < 24 ? 1 : -1));
        pc.outline(INK);
      },
    },
    hand: {
      w: 40,
      h: 34,
      frames: 2,
      pivot: [20, 6],
      paint: (pc, n) => {
        // Pincers of two fingers, as all of its family
        const open = n ? 5 : 0;
        lump(pc, 20, 9, 7.6, 7, HIDE, { grain: 0 });
        chain(pc, [[16, 10], [11 - open * 0.6, 18], [14 - open, 26]], [5.4, 5, 3.4], PALE, { grain: 0 });
        chain(pc, [[24, 10], [29 + open * 0.6, 18], [26 + open, 26]], [5.4, 5, 3.4], PALE, { grain: 0 });
        pc.disc(14 - open, 27, 2, NEON[n ? 2 : 0]);
        pc.disc(26 + open, 27, 2, NEON[n ? 2 : 0]);
        pc.outline(INK);
      },
    },
    rest: [[20, 28], [30, 22]],
  },
  whip: {
    from: ['head', [58, 47]],
    links: 9,
    link: {
      w: 22,
      h: 20,
      frames: 1,
      pivot: [11, 10],
      paint: (pc) => {
        limb(pc, [8.5, 10], [13.5, 10], 7, 7, PINK, { grain: 0 });
        stain(pc, 0, 0, 22, 20, (x, y) => (y === 6 || y === 7 ? WHITE : (x === 10 || x === 11) && y > 8 ? NEON[2] : null));
        pc.outline(INK);
      },
    },
    tip: {
      w: 34,
      h: 34,
      frames: 2,
      pivot: [8, 17],
      paint: (pc, n) => {
        // A sticky club that lights when it catches
        lump(pc, 17, 17, n ? 14 : 12, n ? 13 : 10, PINK, { grain: 0 });
        lump(pc, 22, 17, n ? 9 : 6, n ? 10 : 7, n ? [WHITE, WHITE, NEON[2], NEON[2], NEON[0]] : [WHITE, NEON[0], NEON[0], PINK[3], PINK[4]], { grain: 0 });
        pc.outline(INK);
      },
    },
  },
  strikes: 'whip',
  shot: {
    w: 38,
    h: 42,
    frames: 2,
    pivot: [19, 21],
    paint: (pc, n) => {
      // A sign torn off its wall, with the glass broken
      pc.line(12, 1, 14, 8, METAL[2]);
      pc.line(26, 1, 24, 8, METAL[2]);
      plate(pc, [[4, 7], [34, 5], [35, 28], [27, 31], [21, 40], [16, 31], [4, 30]], METAL, { light: 0.4, edge: 2.6, grain: 0 });
      plate(pc, [[8, 11], [31, 9], [31, 26], [24, 28], [20, 34], [17, 28], [8, 27]], [NIGHT, NIGHT, NIGHT, NIGHT, NIGHT], { grain: 0 });
      tube(pc, [[13, 25], [13, 15], [26, 15], [26, 22], [19, 22]], NEON[n ? 0 : 2]);
      tube(pc, [[19, 26], [21, 30]], NEON[n ? 2 : 1]);
      pc.outline(INK);
    },
  },
};
