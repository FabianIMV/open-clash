// The Rhino of the First Storm: it stands up out of a thundercloud, with a hide laced
// like a drum, two war drums for shoulders and a lightning bolt for a horn.

import { hex, type PixelCanvas, type RGBA } from '../pixels';
import { chain, clay, INK, limb, lump, plate, stain, vein, type Clay, type GiantArt, type Pt } from './kit';

const HIDE: Clay = clay(hex('#a3b4ff'), hex('#4a4dc0'), hex('#1a1550'));
const FACE: Clay = clay(hex('#d3dcff'), hex('#7f8cf2'), hex('#2e2a86'));
const DEEP: Clay = clay(hex('#5f63cf'), hex('#2c2a80'), hex('#110d38'));
const CLOUD: Clay = clay(hex('#f1efff'), hex('#a49ddc'), hex('#4b4392'));
const GOLD: Clay = clay(hex('#fff6c0'), hex('#ffc02e'), hex('#a8521a'));
const HOTTEST: Clay = clay(hex('#ffffff'), hex('#ffe04a'), hex('#ff8a1e'));
const ROPE: Clay = clay(hex('#ff9c86'), hex('#de2f3c'), hex('#6d1030'));
const SKIN: Clay = clay(hex('#fff8e2'), hex('#f0d8a8'), hex('#a87c5a'));
const DARK = hex('#150d30');
const [W, Y, O]: RGBA[] = [hex('#ffffff'), hex('#ffe56a'), hex('#ff9d2a')];

/** Rope that goes up and down between two hoops, as on a drum. */
function lace(pc: PixelCanvas, pts: Pt[], r = 1.5): void {
  chain(pc, pts.map(([x, y]): Pt => [x + 1, y + 1.4]), pts.map(() => r + 0.5), DEEP, { grain: 0 });
  chain(pc, pts, pts.map(() => r), ROPE, { grain: 0 });
}

/** A drum seen from the front: hoop, pegs, skin and a painted storm. */
function drum(pc: PixelCanvas, cx: number, cy: number, r: number): void {
  lump(pc, cx, cy, r, r, GOLD, { grain: 0 });
  pc.disc(cx, cy, r - 3, DARK);
  lump(pc, cx, cy, r - 4, r - 4, SKIN, { grain: 0 });
  for (let k = 0; k < 9; k++) {
    const a = (k / 9) * Math.PI * 2;
    pc.disc(cx + Math.cos(a) * (r - 1.6), cy + Math.sin(a) * (r - 1.6), 1.3, ROPE[2]);
  }
  // Three arms that turn, like a hurricane
  for (let arm = 0; arm < 3; arm++) {
    for (let k = 0; k <= 22; k++) {
      const a = (arm / 3) * Math.PI * 2 + k * 0.11;
      const q = 2 + (k / 22) * (r - 8.5);
      pc.disc(cx + Math.cos(a) * q, cy + Math.sin(a) * q, k < 16 ? 1.3 : 0.8, arm ? HIDE[3] : ROPE[2]);
    }
  }
  pc.disc(cx, cy, 2.2, ROPE[2]);
}

/** A bolt. The first point is the base on the left; the light falls on its right side. */
const HORN: Pt[] = [[45, 33], [51, 19], [42, 20], [71, 1], [65, 13], [74, 12], [61, 36]];

export const TAMBO: GiantArt = {
  tones: ['#ffffff', '#ffe56a', '#ffab2e', '#6a63e6', '#241a66'],
  body: {
    w: 116,
    h: 92,
    frames: 1,
    pivot: [58, 90],
    paint: (pc) => {
      // Back of the cloud
      for (const [x, y, r] of [[18, 74, 13], [98, 74, 13], [34, 68, 12], [84, 68, 12]]) lump(pc, x, y, r, r * 0.9, CLOUD, { grain: 0 });
      // Hump, belly, chest
      lump(pc, 48, 34, 38, 24, HIDE, { grain: 0.04 });
      lump(pc, 58, 58, 37, 32, HIDE, { grain: 0.06, seed: 3 });
      // Folds of the armor over the hump
      plate(pc, [[10, 40], [15, 22], [32, 11], [36, 26], [30, 46], [16, 50]], HIDE, { light: 0.5, edge: 3, grain: 0, slope: 0.002 });
      plate(pc, [[34, 11], [60, 9], [88, 20], [100, 38], [92, 50], [78, 40], [58, 36], [38, 28]], HIDE, { light: 0.5, edge: 3, grain: 0, slope: 0.002 });
      // The belly is a drum too: a pale skin between two hoops, laced
      lump(pc, 61, 62, 29, 24, DEEP, { grain: 0.04 });
      const top = (x: number) => 45 + ((x - 61) / 29) ** 2 * 6;
      const low = (x: number) => 77 + ((x - 61) / 29) ** 2 * -5;
      const zig: Pt[] = [];
      for (let k = 0; k <= 8; k++) {
        const x = 35 + k * 6.5;
        zig.push([x, k % 2 ? low(x) : top(x)]);
      }
      lace(pc, zig, 1.4);
      const hoop = (f: (x: number) => number) => chain(pc, [34, 43, 52, 61, 70, 79, 88].map((x): Pt => [x, f(x)]), [2.6, 2.6, 2.6, 2.6, 2.6, 2.6, 2.6], GOLD, { grain: 0 });
      hoop(top);
      hoop(low);
      // Front of the cloud, with light inside
      for (const [x, y, r] of [[11, 84, 8], [105, 84, 8], [27, 82, 11], [90, 82, 11], [44, 86, 10], [74, 86, 10], [59, 87, 9]]) lump(pc, x, y, r, Math.min(r, 91 - y + 2), CLOUD, { grain: 0 });
      stain(pc, 0, 88, 116, 4, () => CLOUD[4]);
      vein(pc, [[17, 72], [23, 78], [18, 81], [27, 90]], W, 1.6, O, 2);
      vein(pc, [[98, 70], [92, 77], [98, 80], [90, 90]], W, 1.6, O, 5);
      pc.outline(INK);
    },
  },
  neck: [58, 25],
  head: {
    w: 76,
    h: 60,
    frames: 2,
    pivot: [24, 44],
    paint: (pc, n) => {
      // Ears, the far one first
      plate(pc, [[22, 18], [24, 3], [32, 14]], DEEP, { light: 0.5 });
      lump(pc, 21, 32, 18, 16, FACE, { grain: 0 });
      if (n) {
        // Thunder inside its mouth
        plate(pc, [[28, 34], [66, 34], [62, 54], [34, 56]], HOTTEST, { light: 0.7, grain: 0 });
        stain(pc, 28, 34, 40, 22, (x, y) => (x < 40 || y < 41 ? (x < 36 ? hex('#b3261e') : O) : null));
        chain(pc, [[24, 46], [41, 54], [58, 53]], [8, 4.6, 3.4], FACE, { grain: 0 });
        for (const x of [44, 50, 56]) plate(pc, [[x - 2, 52], [x + 1, 45], [x + 4, 52]], SKIN, { light: 0.8, edge: 1 });
      } else chain(pc, [[26, 42], [42, 48], [56, 47]], [9, 6, 4], DEEP, { grain: 0 });
      const up = n ? -6 : 0;
      // The long face, and a lip like a beak
      chain(pc, [[26, 31], [45, 35 + up * 0.6], [60, 38 + up]], [15, 11, 9], FACE, { grain: 0 });
      lump(pc, 64, 43 + up, 5, 5.5, FACE, { grain: 0 });
      pc.disc(63, 37 + up, 1.8, DARK);
      if (!n) pc.line(44, 46, 62, 47, DARK);
      if (n) for (const x of [47, 53, 59]) plate(pc, [[x - 2, 38], [x + 4, 39], [x + 2, 46]], SKIN, { light: 0.8, edge: 1 });
      // Plate of the cheek and folds
      plate(pc, [[6, 30], [14, 17], [22, 20], [26, 34], [22, 47], [10, 45]], FACE, { light: 0.5, edge: 2.6, slope: 0.002, grain: 0 });
      // Near ear with a ring
      plate(pc, [[8, 22], [5, 5], [13, 9], [19, 20]], FACE, { light: 0.6 });
      plate(pc, [[10, 19], [8, 9], [12, 12], [15, 19]], ROPE, { light: 0.4, edge: 1 });
      // Rope around the snout, and the horns
      lace(pc, [[46, 24], [44, 33], [46, 44 + up]], 1.6);
      plate(pc, [[34, 20], [37, 12], [33, 12], [45, 2], [42, 10], [46, 10], [43, 22]], n ? HOTTEST : GOLD, { light: 0.7, edge: 2, slope: 0.002, grain: 0 });
      plate(pc, HORN.map(([x, y]): Pt => [x, Math.max(1, y + up)]), n ? HOTTEST : GOLD, { light: 0.7, edge: 2.4, slope: 0.002, grain: 0 });
      // A small eye under a very heavy brow
      plate(pc, [[27, 24], [42, 29], [40, 36], [30, 35]], [DARK, DARK, DARK, DARK, DARK], { grain: 0 });
      plate(pc, n ? [[29, 27], [41, 31], [39, 35], [31, 35]] : [[31, 28], [40, 31], [38, 34], [32, 33]], [W, W, Y, Y, O], { light: n ? 0.9 : 0.5, edge: 1, grain: 0 });
      if (!n) pc.rect(36, 30, 2, 4, DARK);
      limb(pc, [25, 22], [43, 29], 3.2, 2.2, FACE, { grain: 0 });
      pc.outline(INK);
    },
  },
  mouth: [60, 47],
  arms: {
    near: [94, 44],
    far: [17, 40],
    upper: {
      w: 48,
      h: 62,
      frames: 1,
      pivot: [24, 22],
      tip: [24, 50],
      paint: (pc) => {
        limb(pc, [24, 26], [24, 50], 14, 11, HIDE, { grain: 0.05 });
        drum(pc, 24, 22, 20);
        pc.outline(INK);
      },
    },
    fore: {
      w: 44,
      h: 56,
      frames: 1,
      pivot: [22, 12],
      tip: [22, 46],
      paint: (pc) => {
        // A leg that is a drum
        lump(pc, 22, 12, 11, 11, HIDE, { grain: 0 });
        plate(pc, [[8, 14], [36, 14], [41, 28], [38, 48], [30, 54], [14, 54], [6, 48], [3, 28]], HIDE, { light: 0.5, edge: 4, grain: 0, slope: 0.002 });
        lace(pc, [[6, 20], [11, 44], [17, 20], [22, 44], [27, 20], [33, 44], [38, 20]], 1.4);
        limb(pc, [7, 17], [37, 17], 2.6, 2.6, GOLD, { grain: 0 });
        limb(pc, [7, 47], [37, 47], 2.6, 2.6, GOLD, { grain: 0 });
        pc.outline(INK);
      },
    },
    hand: {
      w: 56,
      h: 44,
      frames: 2,
      pivot: [28, 8],
      paint: (pc, n) => {
        limb(pc, [28, 13], [28, 24], 12, 18, HIDE, { grain: 0 });
        plate(pc, [[8, 18], [48, 18], [53, 32], [50, 41], [6, 41], [3, 32]], HIDE, { light: 0.5, edge: 3, grain: 0, slope: 0.002 });
        // Three nails of gold, white when it claps the ground
        for (const [x, r] of [[12, 7], [28, 9], [44, 7]]) {
          lump(pc, x, 41.5 - r, r, r, n ? HOTTEST : GOLD, { grain: 0 });
        }
        stain(pc, 0, 41, 56, 2, () => (n ? W : DARK));
        if (n) {
          vein(pc, [[14, 27], [20, 20], [17, 14], [24, 4]], W, 1.6, O, 3);
          vein(pc, [[42, 27], [36, 20], [40, 14], [34, 5]], W, 1.6, O, 4);
        }
        pc.outline(INK);
      },
    },
    rest: [[21, 12], [-8, 18]],
  },
  strikes: 'arm',
  shot: {
    w: 36,
    h: 40,
    frames: 2,
    pivot: [18, 20],
    paint: (pc, n) => {
      plate(pc, [[20, 2], [31, 2], [24, 15], [32, 15], [12, 38], [17, 22], [6, 22]], n ? HOTTEST : GOLD, { light: 0.62, edge: 2.6, grain: 0 });
      pc.outline(INK);
    },
  },
};
