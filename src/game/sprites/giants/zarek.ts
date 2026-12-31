// Crocodile of the Moon River: it rises out of dark water full of pieces of moon, with a crown of
// silver ridges, old scars, and jaws that close like a door. A crane sleeps on its shoulder.

import { hex, type PixelCanvas, type RGBA } from '../pixels';
import { clay, chain, INK, inside, limb, lump, plate, stain, type Clay, type GiantArt, type Pt } from './kit';

const HIDE: Clay = clay(hex('#c4f5c6'), hex('#2f9470'), hex('#0c3048'));
const PALE: Clay = clay(hex('#ffffff'), hex('#dbe6da'), hex('#7d9cae'));
const SILVER: Clay = clay(hex('#ffffff'), hex('#c3d4ee'), hex('#5a6da8'));
const WATER: Clay = clay(hex('#7fb4f0'), hex('#1f4a94'), hex('#0b1638'));
const MAW: Clay = clay(hex('#ff6a6a'), hex('#a8183c'), hex('#2c0620'));
const TONGUE: Clay = clay(hex('#ffc0b8'), hex('#f0607a'), hex('#8a1c48'));
const GOLD: Clay = clay(hex('#fff7c0'), hex('#f6b92e'), hex('#8a4a1c'));
const TOOTH: Clay = clay(hex('#ffffff'), hex('#fff8dc'), hex('#c8b890'));
const WHITE = hex('#ffffff');
const SCAR = hex('#eaffe0');

/** A row of ridges along a line, that lean backwards. Each one: x, y, size, and where it points in degrees. */
const ridges = (pc: PixelCanvas, list: Array<[number, number, number, number]>, tones: Clay = SILVER) => {
  for (const [x, y, s, deg] of list) {
    const a = (deg * Math.PI) / 180;
    const [ux, uy] = [Math.cos(a), Math.sin(a)];
    const w = s * 0.62;
    plate(pc, [[x - uy * w - ux * 3, y + ux * w - uy * 3], [x + ux * s, y + uy * s], [x + uy * w - ux * 3, y - ux * w - uy * 3]], tones, { light: 0.6, edge: 1.6, grain: 0 });
  }
};

/** Big scales: bumps with light above and shadow below. */
const scales = (pc: PixelCanvas, list: Array<[number, number, number]>) => {
  for (const [x, y, r] of list) {
    for (let k = -r; k <= r; k++) {
      const h = Math.round(Math.sqrt(Math.max(0, r * r - k * k)) * 0.7);
      if (pc.alpha(Math.round(x + k), Math.round(y + h)) > 0) pc.set(Math.round(x + k), Math.round(y + h), HIDE[4]);
      if (k > -r + 1 && k < r && pc.alpha(Math.round(x + k), Math.round(y - h)) > 0) pc.set(Math.round(x + k), Math.round(y - h), HIDE[k > 0 ? 0 : 1]);
    }
  }
};

/** What is held by the hinge of its jaws, turned `deg` degrees. */
const hinge = (hx: number, hy: number, deg: number) => {
  const [c, s] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
  return (x: number, y: number): Pt => [hx + x * c - y * s, hy + x * s + y * c];
};

const eye = (pc: PixelCanvas, x: number, y: number, r: number, open: boolean, tones: RGBA[]) => {
  pc.disc(x, y, r + 1.6, HIDE[4]);
  pc.disc(x, y, r, tones[1]);
  pc.disc(x + 1, y - 1, r * 0.55, tones[0]);
  if (open) pc.disc(x + 1, y, r * 0.5, WHITE);
  else {
    pc.rect(x + 1, y - r + 1, 2, r * 2 - 1, hex('#1a0c20'));
    pc.rect(x + 3, y - 2, 1, 2, WHITE);
  }
  // A heavy brow that goes down to the snout
  for (let k = -r - 3; k <= r + 2; k++) {
    const top = Math.round(y - r - 2 + (k + r) * 0.28);
    pc.rect(x + k, top - 1, 1, 3, HIDE[k > 0 ? 0 : 1]);
    pc.set(x + k, top + 2, HIDE[4]);
  }
};

const claws = (pc: PixelCanvas, n: number) => {
  const c = n ? clay(WHITE, hex('#fff2a0'), hex('#ffb03a')) : TOOTH;
  for (const [x, y, s] of [[8, 24, -3], [17, 27, 0], [26, 27, 2], [34, 22, 5]]) {
    limb(pc, [20, 13], [x, y - 3], 7, 4.6, HIDE, { grain: 0 });
    plate(pc, [[x - 3.4, y - 2], [x + 3.4, y - 2], [x + s, y + 10]], c, { light: 0.85, edge: 1, grain: 0 });
  }
};

export const ZAREK: GiantArt = {
  tones: ['#ffffff', '#d6f0ff', '#8fc4f0', '#2f9470', '#0c3048'],
  body: {
    w: 124,
    h: 94,
    frames: 1,
    pivot: [60, 91],
    paint: (pc) => {
      // Ridges of its back, behind it
      ridges(pc, [[41, 14, 10, 215], [32, 28, 12, 205], [23, 43, 13, 195], [18, 60, 13, 185], [17, 75, 10, 180]]);
      // It stands up out of the river
      chain(pc, [[58, 96], [52, 62], [60, 26]], [40, 33, 21], HIDE, { grain: 0.03 });
      scales(pc, [[38, 26, 5], [32, 38, 6], [44, 38, 6], [27, 52, 6], [39, 52, 6], [32, 66, 6], [45, 66, 5], [24, 66, 4], [48, 26, 4]]);
      // Its pale front, in bands
      const front: Pt[] = [[66, 4], [84, 14], [92, 60], [100, 94], [58, 94], [52, 66], [56, 36]];
      stain(pc, 50, 4, 52, 90, (x, y) => {
        if (!inside(front, x, y)) return null;
        const row = (y + Math.round(((x - 74) / 16) ** 2 * 2.4) + 40) % 9;
        const k = (x - 54) / 40;
        return row === 0 ? PALE[4] : row === 1 ? PALE[0] : k < 0.12 ? PALE[3] : k > 0.92 ? PALE[3] : k < 0.35 ? PALE[2] : PALE[1];
      });
      // A crane that has seen worse
      const [cx, cy] = [25, 27];
      const DOWN = clay(WHITE, hex('#f4f4ff'), hex('#a8b4dc'));
      const night = hex('#26264a');
      for (const x of [cx - 1, cx + 3]) pc.rect(x, cy + 5, 2, 13, night);
      lump(pc, cx, cy, 11, 7, DOWN, { grain: 0, deg: -18 });
      plate(pc, [[cx - 15, cy + 9], [cx - 10, cy], [cx - 4, cy + 1], [cx - 5, cy + 7]], [night, night, night, night, night], { grain: 0 });
      chain(pc, [[cx + 7, cy - 3], [cx + 10, cy - 10], [cx + 4, cy - 17]], [3.4, 2.4, 2.4], DOWN, { grain: 0 });
      lump(pc, cx + 4, cy - 19, 4.4, 4, DOWN, { grain: 0 });
      pc.rect(cx + 1, cy - 24, 6, 3, hex('#f03a3a'));
      pc.rect(cx + 2, cy - 19, 4, 1, night);
      plate(pc, [[cx, cy - 20], [cx - 11, cy - 16], [cx, cy - 16]], GOLD, { light: 0.8, edge: 0, grain: 0 });
      // The river, that comes up with it
      for (const [x, y, rx, ry] of [[16, 86, 14, 6], [104, 86, 16, 6], [60, 88, 52, 7]]) lump(pc, x, y, rx, ry, WATER, { grain: 0 });
      for (let y = 87; y < 94; y++) for (let x = 3 + (y - 87) * 2; x < 121 - (y - 87) * 2; x++) pc.set(x, y, WATER[y < 89 ? 2 : 3]);
      for (const [x, y, h] of [[12, 78, 9], [27, 79, 7], [92, 79, 8], [110, 77, 10]]) plate(pc, [[x - 6, 87], [x - 1, y - h * 0.3], [x + 3, y - 2], [x + 7, 87]], WATER, { light: 0.75, edge: 2, grain: 0 });
      // The moon, broken by the waves
      for (const [x, y, w] of [[40, 83, 26], [46, 86, 20], [38, 89, 30], [48, 91, 16], [84, 85, 12], [92, 90, 18], [12, 88, 12], [18, 91, 10], [106, 87, 8]]) {
        pc.rect(x, y, w, 1, hex('#e8f4ff'));
        pc.rect(x + 3, y + 1, w - 6, 1, WATER[0]);
      }
      pc.outline(INK);
    },
  },
  neck: [58, 36],
  head: {
    w: 106,
    h: 86,
    frames: 2,
    pivot: [25, 66],
    paint: (pc, n) => {
      const open = n === 1;
      const [hx, hy] = open ? [32, 52] : [31, 48];
      const up = hinge(hx, hy, open ? -27 : -3);
      const low = hinge(hx, hy, open ? 21 : 1);
      // Ridges of its crown
      ridges(pc, open ? [[12, 57, 9, 175], [13, 45, 10, 190], [15, 32, 12, 212], [22, 23, 12, 235]] : [[12, 58, 9, 175], [13, 45, 10, 190], [15, 31, 12, 212], [22, 23, 12, 240]]);
      chain(pc, [[25, 68], [23, 44]], [17, 18], HIDE, { grain: 0.03 });
      // The lower jaw
      chain(pc, [low(-4, 6), low(28, 9), low(62, 5)], [10, 8, 5], PALE, { grain: 0 });
      for (const [x, h] of [[24, 9], [36, 7], [48, 9], [60, 11]]) {
        const [p, q, r] = [low(x - 3.6, 3), low(x + 3.6, 3), low(x + 1, 3 - h)];
        if (open || x > 55) plate(pc, [p, q, r], TOOTH, { light: 0.95, edge: 0.8, grain: 0 });
      }
      if (open) {
        // As a cave
        const gape: Pt[] = [low(-6, 1), up(-4, 0), up(20, 2), up(63, 2), up(44, 9), [hx + 33, hy - 1], low(40, -5), low(58, 3), low(24, 5)];
        
        for (let y = 8; y < 86; y++) for (let x = 24; x < 100; x++) if (inside(gape, x + 0.5, y + 0.5)) {
          const d = Math.hypot(x - hx, (y - hy) * 1.2);
          if (d < 64) pc.set(x, y, MAW[d < 19 ? 4 : d < 28 ? 3 : d < 36 ? 2 : 1]);
        }
        chain(pc, [low(8, 0), low(30, -1), low(50, -5)], [6, 6, 4], TONGUE, { grain: 0 });
        for (const [x, h] of [[18, 7], [30, 9], [42, 8], [54, 10]]) plate(pc, [low(x - 4, 5), low(x + 4, 5), low(x + 1, 5 - h)], TOOTH, { light: 0.95, edge: 0.8, grain: 0 });
      }
      // The upper jaw: a long snout with a wave in its lip
      chain(pc, [up(-6, -10), up(20, -9), up(44, -5), up(62, -6)], [15, 11, 7, 7.5], HIDE, { grain: 0.03 });
      lump(pc, ...up(63, -11), 6, 4.6, HIDE, { grain: 0 });
      pc.disc(...up(65, -11), 1.8, INK);
      const lip: Pt[] = [up(-10, 3), up(4, 3), up(16, 0), up(28, 2), up(42, -1), up(55, 2), up(69, -1)];
      for (let i = 0; i < 6; i++) limb(pc, lip[i], lip[i + 1], 1.2, 1.2, [HIDE[4], HIDE[4], HIDE[4], HIDE[4], HIDE[4]], { grain: 0 });
      // Teeth, one of them with rings of gold
      for (const [x, y, h] of [[8, 3, 7], [17, 1, 6], [27, 3, 11], [38, 1, 7], [47, 1, 7], [56, 3, 12], [65, 1, 7]]) plate(pc, [up(x - 4, y - 2), up(x + 4, y - 2), up(x + 0.5, y + h)], TOOTH, { light: 0.95, edge: 0.8, grain: 0 });
      for (const k of [2, 6]) limb(pc, up(53, k), up(59, k), 1, 1, GOLD, { grain: 0 });
      // Scales and scars
      scales(pc, [[...up(20, -11), 4], [...up(30, -9), 3.4], [...up(40, -7), 3], [16, 54, 5], [27, 62, 5], [14, 66, 5]] as Array<[number, number, number]>);
      for (const [a, b] of [[up(26, -17), up(34, -3)], [up(32, -15), up(39, -3)]]) {
        limb(pc, a, b, 0.9, 0.9, [SCAR, SCAR, SCAR, SCAR, SCAR], { grain: 0 });
      }
      // An eye of moon behind, and one of gold
      const [mx, my] = up(17, -20).map(Math.round);
      lump(pc, mx, my, 8, 7, HIDE, { grain: 0 });
      eye(pc, mx + 1, my, 4, open, [WHITE, hex('#a8d8ff')]);
      const [gx, gy] = up(0, -19).map(Math.round);
      lump(pc, gx, gy, 12, 11, HIDE, { grain: 0 });
      eye(pc, gx + 2, gy, open ? 7 : 6, open, open ? [hex('#fff6a0'), hex('#ffb01e')] : [hex('#ffe97a'), hex('#f0a01c')]);
      pc.outline(INK);
      // No line where it goes into the body
      for (let y = 72; y < 86; y++) for (let x = 0; x < 46; x++) if (pc.get(x, y)[0] === INK[0] && pc.get(x, y)[2] === INK[2]) pc.clear(x, y);
    },
  },
  mouth: [84, 50],
  back: {
    w: 78,
    h: 98,
    frames: 1,
    pivot: [66, 92],
    at: [20, 90],
    sway: 5,
    paint: (pc) => {
      // Its tail, that comes out of the water far behind
      ridges(pc, [[44, 82, 11, 215], [31, 73, 12, 210], [22, 60, 12, 195], [19, 46, 11, 180], [20, 32, 10, 175], [27, 20, 9, 200]]);
      chain(pc, [[62, 94], [46, 84], [32, 64], [29, 42], [35, 24], [32, 8]], [13, 13, 11, 8, 5, 2], HIDE, { grain: 0.03 });
      for (const [x, y, rx] of [[61, 91, 14], [46, 92, 14]]) lump(pc, x, y, rx, 5, WATER, { grain: 0 });
      for (let y = 94; y < 98; y++) for (let x = 0; x < 78; x++) pc.clear(x, y);
      for (const [x, y, w] of [[40, 90, 12], [54, 92, 14]]) pc.rect(x, y, w, 1, hex('#e8f4ff'));
      scales(pc, [[47, 81, 5], [37, 71, 5], [32, 58, 5], [31, 46, 4], [34, 34, 3]]);
      pc.outline(INK);
    },
  },
  arms: {
    near: [82, 48],
    far: [34, 52],
    upper: {
      w: 32,
      h: 44,
      frames: 1,
      pivot: [16, 13],
      tip: [16, 34],
      paint: (pc) => {
        limb(pc, [16, 13], [16, 33], 12, 9.5, HIDE, { grain: 0.03 });
        scales(pc, [[14, 13, 5], [17, 23, 5]]);
        pc.outline(INK);
      },
    },
    fore: {
      w: 32,
      h: 42,
      frames: 1,
      pivot: [16, 11],
      tip: [16, 32],
      paint: (pc) => {
        ridges(pc, [[8, 13, 7, 170], [8, 23, 7, 170]]);
        limb(pc, [16, 11], [16, 32], 9.5, 8, HIDE, { grain: 0.03 });
        plate(pc, [[7, 24], [25, 24], [25, 29], [7, 29]], GOLD, { light: 0.7, edge: 1.4, grain: 0 });
        pc.outline(INK);
      },
    },
    hand: {
      w: 42,
      h: 40,
      frames: 2,
      pivot: [20, 9],
      paint: (pc, n) => {
        claws(pc, n);
        lump(pc, 20, 13, 12, 9, HIDE, { grain: 0 });
        pc.outline(INK);
      },
    },
    rest: [[32, 20], [-26, 20]],
  },
  whip: {
    from: ['body', [58, 36]],
    links: 6,
    link: {
      w: 28,
      h: 40,
      frames: 1,
      pivot: [14, 22],
      paint: (pc) => {
        ridges(pc, [[14, 7, 7, 255]]);
        lump(pc, 14, 22, 12, 16, HIDE, { grain: 0.03 });
        stain(pc, 0, 29, 28, 10, (x, y) => PALE[y > 34 ? 3 : x % 7 === 0 ? 4 : 2]);
        pc.outline(INK);
      },
    },
  },
  strikes: 'head',
  shot: {
    w: 36,
    h: 40,
    frames: 2,
    pivot: [18, 20],
    paint: (pc, n) => {
      // One of its teeth, with its ring
      plate(pc, [[8, 5], [28, 5], [24, 22], [17, 36], [10, 22]], TOOTH, { light: n ? 0.98 : 0.86, edge: 2, grain: 0 });
      plate(pc, [[7, 9], [29, 9], [28, 14], [8, 14]], GOLD, { light: 0.7, edge: 1.4, grain: 0 });
      pc.outline(INK);
    },
  },
};
