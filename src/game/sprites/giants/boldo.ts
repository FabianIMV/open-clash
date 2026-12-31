// The Tortoise With a Valley: nobody remembers it young. A lake, a village and a mountain ride on its
// shell, and it walks so slowly that the people of the village have not noticed yet.

import { hex, mix, type PixelCanvas, type RGBA } from '../pixels';
import { chain, clay, INK, inside, limb, lump, plate, stain, type Clay, type GiantArt, type Pt } from './kit';

const SKIN: Clay = clay(hex('#dcf2c4'), hex('#739c86'), hex('#28404e'));
const SHELL: Clay = clay(hex('#ffcf7a'), hex('#b8642e'), hex('#4a1e2a'));
const HORN: Clay = clay(hex('#ffe9a8'), hex('#e09a44'), hex('#7a3a2c'));
const MOSS: Clay = clay(hex('#e2ff8a'), hex('#6cc23c'), hex('#1c5a40'));
const PINE: Clay = clay(hex('#6fd07a'), hex('#1f7a52'), hex('#0c3340'));
const ROCK: Clay = clay(hex('#dfe6ff'), hex('#7c86c4'), hex('#33305e'));
const CLOUD: Clay = clay(hex('#ffffff'), hex('#e6f2ff'), hex('#9ab4de'));
const NAIL: Clay = clay(hex('#ffffff'), hex('#f4e4bc'), hex('#a0785a'));
const HOT: Clay = clay(hex('#ffffff'), hex('#f6ff9a'), hex('#7ad23c'));
const DARK = hex('#241a26');
const WHITE = hex('#ffffff');
const [FALL, WATER, DEEP] = [hex('#a8f4ff'), hex('#36b4e6'), hex('#1a64a8')];
const AMBER: RGBA[] = ['#fff2a0', '#ffb52e', '#d8641a'].map((c) => hex(c));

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

/** A lock of moss, that hangs from a point and ends thin. */
function lock(pc: PixelCanvas, x: number, y: number, dx: number, long: number, w: number, tones: Clay, tone: number): void {
  for (let k = 0; k <= long; k++) {
    const t = k / long;
    const cx = x + dx * t ** 1.4;
    const half = (w / 2) * (t < 0.3 ? 0.8 + t * 0.66 : 1 - ((t - 0.3) / 0.7) ** 1.7);
    for (let px = Math.round(cx - half); px <= Math.round(cx + half); px++) {
      const u = (px - cx) / Math.max(1, half);
      pc.set(px, Math.round(y + k), tones[Math.max(0, Math.min(4, tone + (u > 0.3 ? -1 : u < -0.55 ? 1 : 0) + (t > 0.8 ? 1 : 0)))]);
    }
  }
}

const pine = (pc: PixelCanvas, x: number, y: number, h: number) => {
  pc.rect(x - 1, y - 2, 2, 3, SHELL[4]);
  for (let k = 0; k < h; k++) {
    const half = ((k % 5) * 0.45 + (k / h) * 3.6 + 0.4) * (h / 16 + 0.35);
    for (let d = Math.ceil(-half); d <= half; d++) pc.set(x + d, y - 2 - h + k, PINE[k % 5 === 4 ? 3 : d > half * 0.2 ? 1 : d > -half * 0.5 ? 2 : 3]);
  }
};

const house = (pc: PixelCanvas, x: number, y: number, w: number, roof: Clay) => {
  pc.rect(x, y - 5, w, 6, hex('#fff0cc'));
  pc.rect(x, y - 5, 2, 6, hex('#d0a880'));
  for (let k = 0; k < 5; k++) pc.rect(x + w / 2 - 1 - k * (w / 10 + 0.4), y - 10 + k, 2 + k * (w / 5 + 0.8), 1, roof[k > 3 ? 3 : 1]);
  pc.rect(x + (w >> 1), y - 3, 3, 3, AMBER[1]);
  pc.set(x + (w >> 1) + 1, y - 3, AMBER[0]);
};
const RED: Clay = clay(hex('#ff9a72'), hex('#e0402f'), hex('#7a1a30'));

/** A mountain, from its top: [y, left, right]. The snow goes down to `snow`. */
const hill = (pc: PixelCanvas, rows: [number, number, number][], ridge: number, snow: number) => {
  for (let i = 0; i < rows.length - 1; i++) {
    const [[y0, l0, r0], [y1, l1, r1]] = [rows[i], rows[i + 1]];
    for (let y = y0; y < y1; y++) {
      const t = (y - y0) / (y1 - y0);
      const [l, r] = [Math.round(l0 + (l1 - l0) * t), Math.round(r0 + (r1 - r0) * t)];
      const mid = ridge + Math.sin(y * 0.35) * 2.5 - (y - rows[0][0]) * 0.06;
      for (let x = l; x <= r; x++) {
        const lit = x > mid;
        if (y < snow + Math.abs(((x + 2) % 9) - 4.5) * 2.2 * (snow ? 1 : 0)) pc.set(x, y, lit ? WHITE : CLOUD[4]);
        else pc.set(x, y, ROCK[!lit ? 3 : x > r - 2 ? 0 : snow && (x + y) % 2 && x > r - 9 ? 1 : 2]);
      }
    }
  }
};

/** A scute with the rings of its years. */
const scute = (pc: PixelCanvas, x: number, y: number, rx: number, ry: number, light: number) => {
  for (const [k, l] of [[1, 0], [0.68, 0.12], [0.36, 0.26]]) {
    const hexa = ([[-1, 0], [-0.55, -1], [0.55, -1], [1, 0], [0.55, 1], [-0.55, 1]] as Pt[]).map(([u, v]): Pt => [x + u * rx * k, y + v * ry * k]);
    plate(pc, hexa, k < 0.5 ? HORN : SHELL, { light: light + l, edge: k === 1 ? 2.6 : 1.4, grain: 0.03, slope: 0 });
  }
};

/** Skin of old scales. */
const scales = (pc: PixelCanvas, spots: [number, number, number][]) => {
  for (const [x, y, r] of spots) {
    pc.disc(x, y, r + 0.9, SKIN[3]);
    pc.disc(x, y, r, SKIN[2]);
    pc.disc(x + r * 0.3, y - r * 0.35, r * 0.55, SKIN[1]);
  }
};

export const BOLDO: GiantArt = {
  tones: ['#ffffff', '#e2ff8a', '#6cc23c', '#b8642e', '#4a1e2a'],
  body: {
    w: 126,
    h: 97,
    frames: 1,
    pivot: [60, 95],
    paint: (pc) => {
      // Hind leg and tail, and the neck that comes out of the shell
      limb(pc, [12, 82], [5, 89], 5, 2, SKIN, { grain: 0 });
      limb(pc, [26, 74], [22, 88], 15, 13, SKIN, { grain: 0.04 });
      lump(pc, 58, 80, 42, 13, NAIL, { grain: 0.03 });
      stain(pc, 16, 78, 90, 8, (x, y) => (y < 84 - Math.abs(x - 58) * 0.06 ? SKIN[4] : null));
      chain(pc, [[78, 72], [94, 62], [98, 46]], [18, 17, 14], SKIN, { grain: 0.03 });
      for (let k = 0; k < 4; k++) bow(pc, [84 + k * 2, 76 - k * 8], [98 + k * 2, 80 - k * 8], [111, 66 - k * 7], SKIN[3], 0.6);
      // The shell
      for (let y = 42; y < 88; y++) {
        const half = 50 * Math.sqrt(1 - ((y - 74) / 34) ** 2);
        for (let x = Math.round(52 - half); x <= 52 + half; x++) pc.set(x, y, SHELL[x > 60 ? 3 : 4]);
      }
      scute(pc, 17, 64, 12, 14, 0.46);
      scute(pc, 57, 63, 13, 14, 0.56);
      scute(pc, 79, 63, 13, 14, 0.62);
      scute(pc, 96, 68, 6, 11, 0.6);
      // Its rim: a row of shields
      for (let i = 0; i <= 9; i++) {
        const x = 8 + i * 9.8;
        const y = 85 - ((x - 52) / 46) ** 2 * 9;
        lump(pc, x, y, 6.4, 5.6, HORN, { grain: 0, deg: (52 - x) * -0.45 });
      }
      // The meadow, and the moss that hangs from it
      for (let x = 14, i = 0; x < 92; x += 6, i++) lock(pc, x, 43 + Math.sqrt(Math.max(0, 1 - ((x - 52) / 41) ** 2)) * 5, (x - 52) * 0.08, 7 + ((i * 5) % 7), 8, MOSS, x > 60 ? 1 : x > 24 ? 2 : 3);
      lump(pc, 52, 45, 41, 8, MOSS, { grain: 0.1 });
      stain(pc, 4, 36, 96, 12, (x, y) => (y < 45 ? MOSS[(x * 5 + y * 3) % 11 === 0 ? 0 : 1] : null));
      // The lake, that falls over the edge
      for (let y = 40; y < 52; y++) for (let x = 26; x < 66; x++) {
        const d = ((x - 45) / 18) ** 2 + ((y - 45) / 5) ** 2;
        if (d < 1.25) pc.set(x, y, d > 1 ? PINE[2] : y < 43 ? DEEP : (x + y * 9) % 13 < 5 && y % 2 ? WHITE : WATER);
      }
      for (let y = 47; y < 90; y++) {
        const half = 6.5 + (y - 47) * 0.07;
        const mid = 40 - Math.sin(Math.min(1, (y - 47) / 14) * 1.5) * 2;
        for (let x = Math.round(mid - half); x <= mid + half; x++) {
          const u = (x - mid) / half;
          const strand = (x * 7 + 3) % 5;
          pc.set(x, y, Math.abs(u) > 0.86 ? DEEP : strand === 0 ? WATER : strand === 2 && (y + x * 5) % 11 < 7 ? WATER : (y + x * 3) % 9 < 2 ? FALL : WHITE);
        }
      }
      // The village
      house(pc, 64, 43, 9, RED);
      house(pc, 23, 45, 9, RED);
      house(pc, 12, 48, 10, clay(hex('#ffe08a'), hex('#e88a2c'), hex('#8a3a24')));
      pine(pc, 28, 51, 8);
      pine(pc, 60, 50, 9);
      pine(pc, 86, 50, 14);
      // The ground that it brought along
      for (const [x, y, r] of [[10, 93, 4], [66, 93, 6], [82, 92, 7], [100, 92, 6], [113, 93, 4]]) lump(pc, x, y, r + 3, r * 0.75, MOSS, { bumps: 1, size: 3, seed: x, grain: 0.06 });
      for (const x of [13, 22, 31]) lump(pc, x, 91, 5, 4.6, NAIL, { grain: 0 });
      // Mist at the foot of the waterfall
      for (const [x, y, r] of [[32, 90, 5], [49, 90, 6], [40, 88, 6]]) lump(pc, x, y, r + 2, r, CLOUD, { grain: 0 });
      stain(pc, 0, 95, 126, 2, () => PINE[4]);
      pc.outline(INK);
    },
  },
  neck: [97, 47],
  head: {
    w: 80,
    h: 76,
    frames: 2,
    pivot: [22, 60],
    paint: (pc, n) => {
      const up = n ? -5 : 0;
      chain(pc, [[20, 60], [27, 46], [36, 34]], [14, 13, 13], SKIN, { grain: 0.03 });
      for (let k = 0; k < 4; k++) bow(pc, [9 + k * 3, 58 - k * 7], [22 + k * 3, 64 - k * 7], [34 + k * 2, 56 - k * 5], SKIN[3], 0.7);
      // The jaw, with a beard of moss
      const jaw: Pt = n ? [60, 56] : [58, 42];
      chain(pc, [[36, 42], jaw], [11, n ? 6 : 8], SKIN, { grain: 0 });
      const beard: [number, number, number, number][] = n
        ? [[33, 52, -5, 16], [42, 54, -3, 19], [51, 57, 1, 17], [60, 58, 5, 13]]
        : [[34, 46, -4, 17], [42, 48, -2, 22], [50, 48, 0, 25], [58, 46, 2, 20], [65, 43, 3, 13]];
      beard.forEach(([x, y, dx, long], i) => lock(pc, x - 3, y, dx - 1, long - 4, 7, MOSS, i > 2 ? 2 : 3));
      beard.forEach(([x, y, dx, long], i) => lock(pc, x, y - 2, dx, long, 9, MOSS, i > 2 ? 1 : 2));
      if (n) {
        // An old voice, and the light of the forest in it
        const gape: Pt[] = [[32, 40], [48, 32], [72, 28], [70, 52], [58, 54], [40, 50]];
        for (let y = 26; y < 56; y++) for (let x = 30; x < 74; x++) if (inside(gape, x, y)) {
          const d = Math.hypot((x - 44) / 14, (y - 43) / 7);
          pc.set(x, y, d < 0.45 ? HOT[0] : d < 0.8 ? HOT[1] : d < 1.1 ? HOT[3] : mix(hex('#2c0c28'), hex('#7a2434'), (y - 28) / 26));
        }
        lump(pc, 57, 50, 10, 4, clay(hex('#ffc0a4'), hex('#f0707a'), hex('#a0304c')), { grain: 0, deg: -4 });
        bow(pc, [44, 53], [58, 57], [70, 51], SKIN[0], 1);
      }
      // Its head, like a stone of the river
      lump(pc, 41, 27 + up * 0.5, 21, 18, SKIN, { grain: 0.03 });
      lump(pc, 58, 31 + up, 16, 11, SKIN, { grain: 0.02, deg: 8 });
      // The beak
      plate(pc, [[62, 33 + up], [67, 28 + up], [73, 32 + up], [75, 38 + up], [72, 43 + up], [68, 38 + up]], NAIL, { light: 0.62, edge: 2, grain: 0 });
      pc.disc(66, 28 + up, 1.3, DARK);
      if (!n) {
        bow(pc, [36, 38], [50, 51], [70, 40], DARK, 0.9);
        bow(pc, [33, 38], [35, 35], [38, 36], DARK, 0.7);
      }
      scales(pc, [[29, 27 + up * 0.5, 3], [25, 35, 2.4], [32, 35, 2], [35, 20 + up * 0.5, 2.6]]);
      // Eyes of amber
      const [ex, ey] = [50, 24 + up];
      pc.disc(ex, ey + 1, 8.6, SKIN[4]);
      if (n) {
        pc.disc(ex, ey + 1, 7, AMBER[1]);
        pc.disc(ex, ey + 1, 5.4, AMBER[0]);
        pc.disc(ex + 1, ey + 1, 3.4, WHITE);
      } else {
        pc.disc(ex, ey + 1, 6.8, AMBER[2]);
        pc.disc(ex + 0.5, ey + 2, 5.4, AMBER[1]);
        pc.disc(ex + 1, ey + 3.5, 3.6, AMBER[0]);
        pc.disc(ex + 2, ey + 2, 3, DARK);
        pc.rect(ex + 3, ey, 2, 2, WHITE);
        // Heavy lids, and bags of many winters
        for (let y = -8; y < -1; y++) for (let x = -8; x <= 8; x++) if (Math.hypot(x, y) < 8) pc.set(ex + x, ey + 1 + y, SKIN[y > -3 ? 4 : x > 0 ? 0 : 1]);
        bow(pc, [ex - 7, ey + 8], [ex, ey + 13], [ex + 8, ey + 8], SKIN[3], 0.6);
      }
      // Eyebrows of moss
      for (const [x, y, dx, long, w] of n
        ? [[62, 11, 7, 8, 7], [56, 10, 3, 9, 8], [48, 8, -3, 10, 9], [40, 9, -9, 13, 9]]
        : [[65, 16, 7, 9, 7], [59, 14, 5, 10, 8], [51, 12, -1, 8, 9], [43, 12, -8, 17, 9]]) lock(pc, x, y, dx, long, w, MOSS, x > 50 ? 1 : 2);
      // What grows on it
      for (const [x, y, r] of [[25, 17, 8], [35, 11, 9], [46, 10, 7]]) lump(pc, x, y + up * 0.5, r, r * 0.62, MOSS, { bumps: 1.6, size: 3, seed: x, grain: 0 });
      for (const [x, y, r] of [[28, 8, 6], [37, 5.5, 4]]) {
        const yy = y + (n ? -1 : 0);
        pc.rect(x - 1, yy, 3, 6, NAIL[1]);
        for (let k = -Math.ceil(r); k <= 0; k++) for (let d = -Math.ceil(r); d <= r; d++) if ((d / r) ** 2 + (k / (r * 0.8)) ** 2 < 1) pc.set(x + d, Math.round(yy + k + 1), RED[d > 1 ? 1 : 2]);
        pc.disc(x + r * 0.35, yy - r * 0.4, 0.9, WHITE);
        pc.disc(x - r * 0.45, yy - r * 0.1, 0.9, WHITE);
      }
      pc.outline(INK);
      // No line where it goes into the body
      for (let y = 62; y < 76; y++) for (let x = 0; x < 34; x++) if (pc.get(x, y)[0] === INK[0] && pc.get(x, y)[2] === INK[2]) pc.clear(x, y);
    },
  },
  mouth: [66, 42],
  back: {
    w: 104,
    h: 82,
    frames: 2,
    pivot: [52, 78],
    at: [50, 48],
    sway: 0,
    paint: (pc, n) => {
      // The mountain, with its snow
      hill(pc, [[21, 76, 78], [40, 67, 87], [78, 54, 98]], 76, 0);
      hill(pc, [[5, 41, 44], [14, 34, 47], [28, 28, 56], [46, 20, 63], [78, 12, 78]], 42, 25);
      // The woods
      for (const [x, y, h] of [[17, 70, 15], [24, 66, 18], [34, 68, 15], [46, 66, 18], [58, 68, 16], [70, 70, 18], [18, 78, 14], [28, 77, 15], [41, 78, 13], [53, 78, 16], [65, 78, 14], [78, 79, 16]]) pine(pc, x, y, h);
      // A cloud that never leaves it
      const d = n * 2;
      for (const [x, y, r] of [[12 + d, 38, 6], [21 + d, 34, 8], [32 + d, 37, 7], [42 + d, 38, 5], [68 - d, 33, 5], [77 - d, 30, 7], [87 - d, 33, 5]]) lump(pc, x, y, r + 1, r * 0.72, CLOUD, { grain: 0 });
      pc.outline(INK);
    },
  },
  arms: {
    near: [88, 54],
    far: [106, 40],
    upper: {
      w: 44,
      h: 58,
      frames: 1,
      pivot: [22, 18],
      tip: [22, 40],
      paint: (pc) => {
        limb(pc, [22, 18], [22, 40], 14, 13, SKIN, { grain: 0.03 });
        scales(pc, [[14, 28, 3], [21, 34, 3.4], [29, 28, 3], [30, 38, 2.6], [15, 40, 2.6]]);
        for (const [x, y, r] of [[13, 14, 7], [23, 9, 8], [32, 15, 6]]) lump(pc, x, y, r, r * 0.7, MOSS, { bumps: 1.4, size: 3, seed: x, grain: 0 });
        pc.outline(INK);
      },
    },
    fore: {
      w: 44,
      h: 63,
      frames: 1,
      pivot: [22, 15],
      tip: [22, 45],
      paint: (pc) => {
        limb(pc, [22, 15], [22, 45], 12, 14, SKIN, { grain: 0.03 });
        // Shields of its forearm
        for (const [x, y, r] of [[13, 20, 6], [28, 17, 7], [20, 29, 7], [32, 31, 6], [12, 39, 6], [25, 42, 7]]) plate(pc, [[x - r, y - r * 0.6], [x + r * 0.6, y - r * 0.8], [x + r, y + r * 0.3], [x, y + r], [x - r * 0.8, y + r * 0.5]], HORN, { light: 0.4 + x * 0.008, edge: 2, grain: 0 });
        pc.outline(INK);
      },
    },
    hand: {
      w: 58,
      h: 45,
      frames: 2,
      pivot: [29, 11],
      paint: (pc, n) => {
        // A foot like the root of a tree
        limb(pc, [29, 13], [29, 25], 12, 17, SKIN, { grain: 0.03 });
        plate(pc, [[13, 18], [45, 18], [52, 32], [50, 41], [8, 41], [6, 32]], SKIN, { light: 0.52, edge: 3, grain: 0.03, slope: 0.002 });
        scales(pc, [[20, 21, 3.4], [30, 18, 3.6], [39, 22, 3.2]]);
        for (const [x, r] of [[11, 6], [23, 7], [36, 7], [47, 6]]) lump(pc, x, 41.5 - r, r, r + 0.5, n ? HOT : NAIL, { grain: 0 });
        if (n) {
          for (const [x, y, dx] of [[8, 28, -5], [50, 28, 5]]) lock(pc, x, y - 14, dx, 14, 5, HOT, 1);
          stain(pc, 4, 39, 50, 3, () => WHITE);
        }
        pc.outline(INK);
      },
    },
    rest: [[16, 20], [16, 20]],
  },
  strikes: 'arm',
  shot: {
    w: 36,
    h: 40,
    frames: 2,
    pivot: [18, 20],
    paint: (pc, n) => {
      // A piece of the valley: rock below, and a pine on it
      plate(pc, [[4, 20], [32, 20], [29, 31], [18, 38], [8, 32]], ROCK, { light: 0.55, edge: 2.4 });
      lump(pc, 18, 20, 14.5, 4.5, MOSS, { grain: 0 });
      pine(pc, 18 + n, 20, 15);
      pc.outline(INK);
    },
  },
};
