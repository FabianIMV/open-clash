// The Inn on the Snail: a stubborn snail as big as a hill, with a whole inn for a shell. There is
// light in the windows, the chimney smokes, and it knocks with its own head.

import { hex, type PixelCanvas, type RGBA } from '../pixels';
import { chain, clay, INK, limb, lump, plate, stain, type Clay, type GiantArt, type Pt } from './kit';

const MOSS: Clay = clay(hex('#c9ec7a'), hex('#5fa044'), hex('#1d4a38'));
const LEAF: Clay = clay(hex('#e4f78e'), hex('#86bf3e'), hex('#2f6a38'));
const CREAM: Clay = clay(hex('#fffbe2'), hex('#f0d9a2'), hex('#a8794e'));
const TIMBER: Clay = clay(hex('#c98a50'), hex('#7c4628'), hex('#38191c'));
const TILE: Clay = clay(hex('#ffab72'), hex('#d9502f'), hex('#701d2c'));
const STONE: Clay = clay(hex('#d8d2dc'), hex('#8f86a0'), hex('#443c5c'));
const SMOKE: Clay = clay(hex('#ffffff'), hex('#dfe6f2'), hex('#96a4c4'));
const LAMP: RGBA[] = ['#fffbd0', '#ffdc62', '#ff9f2a'].map((c) => hex(c));
const DARK = hex('#2a1418');

/** The shell: its middle and its radius. */
const [SX, SY, SR] = [52, 51, 41];

/** A lit window with an arch, a cross and a sill. */
const windowAt = (pc: PixelCanvas, x: number, y: number, w: number, h: number) => {
  for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++) {
    const cut = j < 2 && (i < 2 - j || i > w - 3 + j);
    if (cut) continue;
    const frame = i < 0 || j < 0 || i >= w || j >= h || i === (w >> 1) || j === ((h * 0.5) | 0);
    pc.set(x + i, y + j, frame ? DARK : LAMP[j < h * 0.4 ? 0 : j < h * 0.75 ? 1 : 2]);
  }
  for (let i = -2; i <= w + 1; i++) {
    pc.set(x + i, y + h + 1, TIMBER[0]);
    pc.set(x + i, y + h + 2, TIMBER[3]);
  }
};

const shell = (pc: PixelCanvas) => {
  for (let y = SY - SR; y <= SY + SR; y++) {
    for (let x = SX - SR; x <= SX + SR; x++) {
      const [dx, dy] = [x + 0.5 - SX, y + 0.5 - SY];
      const r = Math.hypot(dx, dy);
      if (r > SR) continue;
      const a = Math.atan2(dy, dx) / (Math.PI * 2);
      // Turns of the spiral from the outside: `v` goes across the wall, 0 at its outer beam
      const s = Math.log(SR / Math.max(1.5, r)) / Math.log(2.05) + a + 0.9;
      const v = s - Math.floor(s);
      const round = Math.sin(Math.min(1, v * 1.08) * Math.PI);
      const lit = 0.34 + 0.3 * round + 0.26 * ((dx * 0.45 - dy * 0.62) / SR) + (v < 0.4 ? 0.06 : -0.05);
      const thick = r * 0.7;
      const beam = v * thick < 3 || r < 4;
      // Posts across the wall, closer as it gets smaller
      const k = (a - v * 0.05 + 1) * 11;
      const post = Math.abs(k - Math.round(k)) * ((r * Math.PI * 2) / 11) < 1.3 && r > 9;
      const tones = beam || post ? TIMBER : CREAM;
      const n = Math.max(0, Math.min(4, Math.floor((1 - lit) * 5 + 0.1 - (beam ? 0.6 : 0))));
      pc.set(x, y, v * thick >= 3 && v * thick < 4.4 && !post ? CREAM[4] : tones[n]);
    }
  }
};

export const RUMBO: GiantArt = {
  tones: ['#fffbd0', '#ffdc62', '#f0d9a2', '#5fa044', '#38191c'],
  body: {
    w: 124,
    h: 100,
    frames: 1,
    pivot: [58, 97],
    paint: (pc) => {
      // Its foot, that goes along the floor, and the neck that comes out of the shell
      chain(pc, [[6, 96], [30, 88], [80, 86], [108, 92]], [3, 9, 12, 7], MOSS, { grain: 0.06 });
      chain(pc, [[76, 84], [92, 72], [94, 54]], [14, 15, 12], MOSS, { grain: 0.06 });
      stain(pc, 76, 48, 40, 48, (x, y) => (x + (y - 64) * 0.12 > 98 && y < 88 ? CREAM[y % 7 === 4 ? 3 : x > 103 ? 1 : 2] : null));
      for (let x = 5; x < 114; x++) {
        const y = 94 + Math.round(Math.sin(x * 0.45) * 1.2) + (x > 109 ? x - 109 : 0);
        for (let j = y; j < 99; j++) pc.set(x, j, CREAM[j === y ? 0 : j > 97 ? 3 : 2]);
      }
      shell(pc);
      // The roof goes round with the wall
      for (const [off, n, from, to] of [[-3, 20, 172, 352], [1, 21, 168, 356]] as const) {
        for (let i = 0; i <= n; i++) {
          const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
          lump(pc, SX + Math.cos(a) * (SR + off), SY + Math.sin(a) * (SR + off), 4.6, 4, TILE, { grain: 0, deg: (a * 180) / Math.PI + 90 });
        }
      }
      windowAt(pc, 17, 40, 11, 13);
      windowAt(pc, 31, 19, 11, 13);
      windowAt(pc, 54, 16, 11, 13);
      windowAt(pc, 73, 31, 10, 12);
      // Moss on the roof, and a flower pot
      for (const [x, y, r] of [[20, 21, 5], [26, 16, 4], [84, 28, 4]]) lump(pc, x, y, r, r * 0.6, LEAF, { bumps: 1.4, size: 3, seed: x, grain: 0 });
      for (const [x, y] of [[17, 54], [21, 53], [25, 54], [55, 30], [59, 29], [63, 30]]) {
        pc.disc(x, y, 1.4, LEAF[2]);
        pc.set(x, y - 1, hex('#ff6a8a'));
      }
      pc.outline(INK);
    },
  },
  neck: [94, 58],
  head: {
    w: 74,
    h: 67,
    frames: 2,
    pivot: [22, 56],
    paint: (pc, n) => {
      const up = n ? -2 : 0;
      // Stalks
      const eyes: Pt[] = n ? [[23, 13], [50, 13]] : [[21, 15], [46, 14]];
      chain(pc, [[28, 38], [25, 26], eyes[0]], [5.5, 4, 4], MOSS, { grain: 0 });
      chain(pc, [[42, 36], [46, 25], eyes[1]], [5.5, 4, 4], MOSS, { grain: 0 });
      // Head, and a cream muzzle
      limb(pc, [22, 56], [34, 44], 11, 15, MOSS, { grain: 0.05 });
      if (n) {
        lump(pc, 44, 53, 19, 11, CREAM, { grain: 0 });
        lump(pc, 44, 35, 20, 10, MOSS, { grain: 0.04, deg: -8 });
        lump(pc, 53, 36, 14, 8, CREAM, { grain: 0, deg: -8 });
        lump(pc, 47, 47, 16.5, 11, clay(hex('#b02a48'), hex('#6e1632'), hex('#2c0818')), { grain: 0 });
        lump(pc, 47, 53, 11, 5, clay(hex('#ffc0b4'), hex('#ff7f88'), hex('#c23a5a')), { grain: 0 });
        plate(pc, [[52, 37], [60, 38], [58, 44], [53, 44]], CREAM, { light: 0.98, edge: 0, grain: 0 });
      } else {
        lump(pc, 44, 44, 19, 14, MOSS, { grain: 0.05 });
        lump(pc, 52, 48, 15, 10.5, CREAM, { grain: 0 });
        // A stubborn smile
        for (const [x, y] of [[40, 47], [41, 49], [42, 50], [44, 51], [46, 52], [48, 52], [50, 52], [52, 52], [54, 52], [56, 51], [58, 50], [60, 49], [61, 48]]) pc.rect(x, y, 2, 2, DARK);
        lump(pc, 41, 45, 4, 2.6, clay(hex('#ffc2a0'), hex('#ff8f7a'), hex('#d8605c')), { grain: 0 });
      }
      // Moss of many winters over its forehead
      for (const [x, y, r] of [[18, 42, 7], [27, 33, 7], [36, 30, 6]]) lump(pc, x, y + up, r, r * 0.7, LEAF, { bumps: 1.8, size: 3, seed: x, grain: 0 });
      // Eyes, with heavy lids
      eyes.forEach(([x, y], i) => {
        const r = 9 + i;
        lump(pc, x, y, r, r, n ? clay(LAMP[0], LAMP[1], LAMP[2]) : clay(hex('#ffffff'), hex('#fff6dc'), hex('#d0a880')), { grain: 0 });
        if (n) {
          pc.disc(x + 3, y + 1, 4.4, hex('#d9502f'));
          pc.disc(x + 3, y + 1, 2.4, DARK);
          for (let k = -9; k <= 9; k++) for (let j = -9; j <= 9; j++) if (k * k + j * j < 88 && j < -7 + (k + 10) * 0.42 && pc.alpha(x + k, y + j)) pc.set(x + k, y + j, MOSS[j > -9 + (k + 10) * 0.42 ? 4 : j < -5 ? 0 : 2]);
        } else {
          pc.disc(x + 3, y + 2, 4.6, hex('#8a4a22'));
          pc.disc(x + 4, y + 2, 3, DARK);
          pc.rect(x + 4, y - 1, 2, 2, hex('#ffffff'));
          for (let k = -11; k <= 11; k++) for (let j = -11; j <= 0; j++) if (k * k + j * j < r * r + 1 && j < -2 + k * 0.1) pc.set(x + k, y + j, MOSS[j > -4 + k * 0.1 ? 4 : j < -6 && k > -2 ? 0 : 1]);
        }
      });
      pc.outline(INK);
      // No line where it goes into the body
      for (let x = 0; x < 74; x++) pc.clear(x, 66);
    },
  },
  mouth: [58, 50],
  back: {
    w: 116,
    h: 92,
    frames: 2,
    pivot: [62, 88],
    at: [52, 51],
    sway: 0.4,
    paint: (pc, n) => {
      const d = n * 2;
      for (const [x, y, r] of [[37, 14 - d, 5.5], [28, 10 - n, 6.5], [17 - d, 10 + n, 6], [8 - n, 14, 4]]) lump(pc, x, y, r, r * 0.8, SMOKE, { bumps: 1, seed: x, grain: 0 });
      // A crooked chimney
      chain(pc, [[46, 66], [40, 40], [43, 27]], [7, 6.5, 6], STONE, { grain: 0.24, size: 4 });
      limb(pc, [35, 24], [50, 22], 3, 3, TILE, { grain: 0 });
      // The washing of the guests, from the chimney to a pole
      limb(pc, [84, 66], [87, 22], 1.6, 1.4, TIMBER, { grain: 0 });
      const rope = (x: number) => 28 + Math.round(Math.sin(((x - 46) / 41) * Math.PI) * 3) - ((x - 46) * 3) / 41;
      for (let x = 46; x < 87; x++) pc.rect(x, rope(x), 1, 1, INK);
      const cloth = (x: number, w: number, h: number, c: string, dark: string, cut = 0) => {
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
          if (cut && j > h * 0.45 && Math.abs(i - (w - 1) / 2) < cut) continue;
          pc.set(x + i + (n && j > h / 2 ? 1 : 0), Math.round(rope(x)) + 1 + j, hex(i < 2 ? dark : c));
        }
      };
      cloth(50, 9, 10, '#ff5a6e', '#b02a50');
      cloth(62, 8, 13, '#4cb8f0', '#2468b0', 1);
      cloth(73, 9, 8, '#fff6dc', '#c8b0a0');
      // Its sign: a boot, on an arm of wood
      limb(pc, [6, 54], [38, 51], 1.6, 2, TIMBER, { grain: 0 });
      pc.rect(8, 54, 1, 6, INK);
      pc.rect(18, 54, 1, 6, INK);
      plate(pc, [[3, 59], [24, 59], [24, 78], [3, 78]], TIMBER, { light: 0.5, edge: 2, grain: 0 });
      pc.rect(9, 63, 5, 8, LAMP[0]);
      pc.rect(9, 69, 10, 4, LAMP[1]);
      pc.rect(9, 73, 10, 1, LAMP[2]);
      pc.outline(INK);
    },
  },
  whip: {
    from: ['body', [94, 58]],
    links: 7,
    link: {
      w: 26,
      h: 30,
      frames: 1,
      pivot: [13, 15],
      paint: (pc) => {
        lump(pc, 13, 14, 11, 12.5, MOSS, { grain: 0.04 });
        stain(pc, 0, 20, 26, 10, (x, y) => CREAM[y > 23 ? 3 : 2]);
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
      // Its sign, that comes off
      plate(pc, [[5, 6], [31, 6], [31, 34], [5, 34]], TIMBER, { light: 0.6 });
      plate(pc, [[13, 12], [21, 12], [21, 22], [27, 25], [27, 29], [13, 29]], CREAM, { light: n ? 0.95 : 0.8, edge: 1 });
      pc.outline(INK);
    },
  },
};
