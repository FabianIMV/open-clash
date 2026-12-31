// The Anvil That Stood Up: a smith made out of its own forge. An anvil for a head, a furnace
// with a grate in the belly, and a hammer where the right hand would be.

import { hex, mix, type RGBA } from '../pixels';
import { clay, INK, limb, lump, plate, stain, vein, type Clay, type GiantArt, type Pt } from './kit';

const IRON: Clay = clay(hex('#a9b4c8'), hex('#5c6580'), hex('#23273c'));
const STEEL: Clay = clay(hex('#eef4ff'), hex('#94a2c0'), hex('#3c4462'));
const RUST: Clay = clay(hex('#e8a06a'), hex('#9c5238'), hex('#43202a'));
const HOT: RGBA[] = ['#fffbe0', '#ffe07a', '#ffa22e', '#f2541b', '#a11d1d'].map((c) => hex(c));

/** Fire behind a grate, from the bottom up. */
const fire = (x: number, y: number, n = 0): RGBA => {
  const k = Math.sin(x * 0.55 + n) * 2.2 + Math.sin(x * 1.3 + y * 0.3 + n * 2) * 1.4 + y;
  return HOT[k > 9 ? 0 : k > 4 ? 1 : k > -2 ? 2 : k > -8 ? 3 : 4];
};

const mirror = (pts: Pt[], x: number): Pt[] => pts.map(([a, b]): Pt => [2 * x - a, b]).reverse();

export const BRAM: GiantArt = {
  tones: ['#fffbe0', '#ffe07a', '#ffa22e', '#f2541b', '#5a1420'],
  body: {
    w: 116,
    h: 100,
    frames: 1,
    pivot: [58, 98],
    paint: (pc) => {
      // Slag that keeps it on the floor
      lump(pc, 58, 98, 50, 13, IRON, { bumps: 4, size: 9, seed: 5, grain: 0.3 });
      // Hips and belly of riveted plates
      lump(pc, 58, 74, 36, 26, IRON, { grain: 0.18, seed: 2 });
      // Chest: a wide yoke of steel
      lump(pc, 58, 42, 45, 22, STEEL, { grain: 0.1, seed: 4 });
      const flank: Pt[] = [[18, 36], [34, 24], [44, 48], [40, 66], [24, 58]];
      plate(pc, flank, STEEL, { light: 0.62, seed: 7 });
      plate(pc, mirror(flank, 58), STEEL, { light: 0.7, seed: 8 });
      // The furnace
      lump(pc, 62, 68, 25, 21, RUST, { grain: 0.2, seed: 9 });
      for (let y = 50; y < 88; y++) {
        for (let x = 38; x < 88; x++) {
          const d = Math.hypot((x - 62) / 19, (y - 68) / 15.5);
          if (d < 1) pc.set(x, y, d > 0.9 ? hex('#1a0d18') : fire(x - 62, y - 70));
        }
      }
      for (const x of [48, 55, 62, 69, 76]) for (let y = 53; y < 84; y++) if (Math.hypot((x - 62) / 19, (y - 68) / 15.5) < 0.98) {
        pc.set(x, y, hex('#1a1524'));
        pc.set(x + 1, y, hex('#4a4660'));
      }
      // Smokestacks behind the shoulders
      for (const x of [20, 96]) {
        limb(pc, [x, 30], [x + (x < 58 ? -4 : 4), 11], 7, 6, RUST, { grain: 0.24, seed: x });
        lump(pc, x + (x < 58 ? -4 : 4), 12, 7.4, 2.6, IRON);
      }
      for (const [x, y] of [[25, 40], [37, 32], [79, 32], [91, 40], [32, 60], [90, 62], [58, 30], [70, 28], [46, 28]]) {
        pc.disc(x, y, 1.6, STEEL[4]);
        pc.set(x, y - 1, STEEL[0]);
      }
      vein(pc, [[30, 78], [36, 86], [34, 96]], HOT[2], 1.4, HOT[4], 4);
      vein(pc, [[90, 76], [84, 88], [90, 96]], HOT[2], 1.4, HOT[4], 6);
      pc.outline(INK);
    },
  },
  neck: [60, 30],
  head: {
    w: 74,
    h: 48,
    frames: 2,
    pivot: [32, 42],
    paint: (pc, n) => {
      const down = n ? 4 : 0;
      // The anvil: a horn forward, a heel behind, a narrow waist
      plate(pc, [[20, 30], [44, 30], [48, 40], [16, 40]], IRON, { light: 0.45 });
      if (n) {
        // Its mouth opens at the waist of the anvil
        for (let y = 27; y < 35; y++) for (let x = 24; x < 52; x++) pc.set(x, y, fire(x - 36, y - 26, 3));
      }
      plate(pc, [[14, 32 + down], [46, 32 + down], [44, 42 + down], [18, 42 + down]].map(([x, y]): Pt => [x, Math.min(45, y)]), IRON, { light: 0.4, seed: 3 });
      plate(pc, [[4, 8], [50, 6], [70, 15], [56, 24], [48, 28], [12, 28], [4, 20]], STEEL, { light: 0.62, edge: 3, seed: 5 });
      stain(pc, 0, 6, 74, 5, (x, y) => (y < 10 && x > 6 && x < 52 ? STEEL[0] : null));
      // Eyes: two slots of white fire
      for (const [x0, w] of [[30, 6], [43, 8]]) {
        for (let y = 16; y < 21; y++) for (let x = x0 - 1; x < x0 + w + 1; x++) pc.set(x, y, hex('#1a1020'));
        for (let y = 17 + (n ? 0 : 1); y < 20; y++) for (let x = x0; x < x0 + w; x++) pc.set(x, y, y > 18 ? HOT[2] : HOT[0]);
      }
      plate(pc, [[27, 11], [54, 13], [53, 16], [27, 16]], IRON, { light: 0.3, edge: 1 });
      pc.outline(INK);
    },
  },
  mouth: [46, 32],
  arms: {
    near: [94, 42],
    far: [22, 42],
    upper: {
      w: 34,
      h: 48,
      frames: 1,
      pivot: [17, 12],
      tip: [17, 40],
      paint: (pc) => {
        lump(pc, 17, 13, 14, 11, STEEL, { seed: 3 });
        limb(pc, [17, 16], [17, 40], 8, 7, IRON, { grain: 0.2 });
        for (const y of [24, 30, 36]) limb(pc, [10, y], [24, y], 1.6, 1.6, RUST);
        pc.outline(INK);
      },
    },
    fore: {
      w: 36,
      h: 50,
      frames: 1,
      pivot: [18, 8],
      tip: [18, 42],
      paint: (pc) => {
        lump(pc, 18, 8, 7.5, 7, RUST);
        plate(pc, [[8, 12], [28, 12], [32, 40], [26, 46], [10, 46], [4, 40]], STEEL, { light: 0.55, seed: 11 });
        vein(pc, [[18, 14], [15, 26], [20, 34], [17, 44]], HOT[1], 1.6, HOT[3], 8);
        pc.outline(INK);
      },
    },
    hand: {
      w: 56,
      h: 54,
      frames: 2,
      pivot: [28, 14],
      paint: (pc, n) => {
        // A hammer head at the end of the arm. White-hot when it strikes
        limb(pc, [28, 12], [28, 26], 7, 6, IRON);
        plate(pc, [[6, 22], [50, 22], [53, 28], [53, 44], [50, 50], [6, 50], [3, 44], [3, 28]], STEEL, { light: 0.55, edge: 3.4, seed: 12 });
        stain(pc, 0, 38, 56, 16, (x, y) => {
          const k = (y - 38) / 12;
          return n && k > 0.2 ? HOT[k > 0.8 ? 0 : k > 0.5 ? 1 : 2] : k > 0.75 ? mix(RUST[2], HOT[3], 0.4) : null;
        });
        limb(pc, [16, 23], [16, 49], 2, 2, RUST);
        limb(pc, [40, 23], [40, 49], 2, 2, RUST);
        pc.outline(INK);
      },
    },
    rest: [[14, 26], [-8, 24]],
  },
  strikes: 'arm',
  shot: {
    w: 40,
    h: 40,
    frames: 2,
    pivot: [20, 20],
    paint: (pc, n) => {
      plate(pc, [[4, 8], [30, 6], [37, 14], [28, 20], [26, 28], [32, 36], [8, 36], [14, 28], [12, 20], [4, 16]], STEEL, { light: 0.55 });
      stain(pc, 0, 24, 40, 16, (x, y) => ((x + y + n) % 5 < 3 ? HOT[n ? 1 : 2] : HOT[3]));
      pc.outline(INK);
    },
  },
};
