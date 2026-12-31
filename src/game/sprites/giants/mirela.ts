// Tiger of Seven Brushstrokes: torn paper, a wash of persimmon and seven strokes of black ink. It
// comes out of a scroll before the ink is dry, and its tail is the brush that painted it.

import { hash2, hex, type PixelCanvas, type RGBA } from '../pixels';
import { noise1 } from '../stageKit';
import { clay, INK, inside, noise2, plate, type GiantArt, type Pt } from './kit';

const PAPER = hex('#fff6de');
const FIBER = hex('#ffffff');
const FOLD = hex('#e2c79a');
const WASH = [hex('#ffc46e'), hex('#fb9a38'), hex('#e0701e'), hex('#b24a18')];
const BLACK = hex('#15101f');
const WET = hex('#4a4468');
const RED = hex('#e8281e');
const BLOOD = hex('#8e1020');
const EMBER = [hex('#fff3a0'), hex('#ff8a1e'), hex('#ff2e12')];

/** A strip of paper from one point to another, with a radius at each end. */
type Strip = [a: Pt, b: Pt, ra: number, rb: number];

/** Flat paper with torn edges. `wash`: how much color it took, from 0 to 1. */
function paper(pc: PixelCanvas, strips: Strip[], wash: (x: number, y: number) => number, seed = 1): void {
  let [x0, y0, x1, y1] = [pc.w, pc.h, 0, 0];
  for (const [a, b, ra, rb] of strips) {
    const r = Math.max(ra, rb) + 2;
    x0 = Math.min(x0, a[0] - r, b[0] - r);
    y0 = Math.min(y0, a[1] - r, b[1] - r);
    x1 = Math.max(x1, a[0] + r, b[0] + r);
    y1 = Math.max(y1, a[1] + r, b[1] + r);
  }
  [x0, y0] = [Math.max(0, x0 | 0), Math.max(0, y0 | 0)];
  /** How deep in the paper, in pixels. */
  const deep = (x: number, y: number): number => {
    let best = -9;
    for (const [a, b, ra, rb] of strips) {
      const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
      const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1)));
      const d = ra + (rb - ra) * t - Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t);
      if (d > best) best = d;
    }
    return best;
  };
  for (let y = y0; y < Math.min(pc.h, y1); y++) {
    for (let x = x0; x < Math.min(pc.w, x1); x++) {
      const d = deep(x + 0.5, y + 0.5) - noise1((x + y * 1.7) * 0.33 + (x > (x0 + x1) / 2 ? 50 : 0), seed) * 1.8;
      if (d < 0) continue;
      if (d < 1.5) pc.set(x, y, FIBER);
      else {
        const k = wash(x, y) + (noise2(x * 0.16, y * 0.16, seed) - 0.5) * 0.34;
        // The lower left loses the light
        const dark = d < 5 && deep(x - 3, y + 4) < 0;
        pc.set(x, y, k < 0.3 ? (dark ? FOLD : PAPER) : WASH[Math.min(3, (k < 0.45 ? 0 : k < 0.95 ? 1 : 2) + (dark ? 1 : 0))]);
      }
    }
  }
}

/** A stroke of ink: it lands fat, and leaves dry. It only takes on paper, unless it is `free`. */
function stroke(pc: PixelCanvas, a: Pt, b: Pt, c: Pt, r: number, seed = 1, free = false, color = BLACK): void {
  const n = Math.ceil((Math.hypot(b[0] - a[0], b[1] - a[1]) + Math.hypot(c[0] - b[0], c[1] - b[1])) * 1.4);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = (1 - t) ** 2 * a[0] + 2 * t * (1 - t) * b[0] + t * t * c[0];
    const y = (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * b[1] + t * t * c[1];
    const tx = 2 * (1 - t) * (b[0] - a[0]) + 2 * t * (c[0] - b[0]);
    const ty = 2 * (1 - t) * (b[1] - a[1]) + 2 * t * (c[1] - b[1]);
    const l = Math.hypot(tx, ty) || 1;
    const w = r * (t < 0.12 ? 0.75 + t * 2 : 1.05 - t * t * 0.8);
    for (let k = -w; k <= w; k += 0.7) {
      // The hairs of the brush part at the end
      if (t > 0.62 && hash2(Math.round(k + 20), seed, 4) < (t - 0.62) * 2.1) continue;
      const [px, py] = [Math.round(x - (ty / l) * k), Math.round(y + (tx / l) * k)];
      if (free || pc.alpha(px, py) > 0) pc.set(px, py, r > 2.4 && t < 0.5 && t > 0.1 && k > -w * 0.6 && k < -w * 0.25 && color === BLACK ? WET : color);
    }
  }
}

/** Its red seal: the print of a paw. */
function seal(pc: PixelCanvas, x: number, y: number, s: number): void {
  for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) {
    const edge = i === 0 || j === 0 || i === s - 1 || j === s - 1;
    if (edge && hash2(x + i, y + j, 7) < 0.25) continue;
    pc.set(x + i, y + j, i < 1 || j > s - 2 ? BLOOD : RED);
  }
  const m = s / 2;
  pc.disc(x + m, y + s * 0.64, s * 0.19, PAPER);
  for (const [dx, dy] of [[-0.26, -0.08], [0, -0.22], [0.26, -0.08]]) pc.disc(x + m + dx * s, y + m + dy * s, Math.max(0.8, s * 0.075), PAPER);
}

/** Ink that runs down. */
const drip = (pc: PixelCanvas, x: number, y: number, h: number) => {
  pc.rect(x, y, 2, h, BLACK);
  pc.disc(x + 0.8, y + h, 1.7, BLACK);
};

const fang = (pc: PixelCanvas, x: number, y: number, h: number, w = 3) => {
  const d = Math.sign(h);
  for (let k = 0; k < Math.abs(h); k++) {
    const half = w * (1 - k / Math.abs(h));
    for (let i = Math.ceil(-half); i <= half; i++) pc.set(x + i, y + k * d, i < 0 ? FOLD : FIBER);
  }
};

export const MIRELA: GiantArt = {
  tones: ['#ffffff', '#ffe2a8', '#ff5a36', '#c01a24', '#15101f'],
  body: {
    w: 126,
    h: 94,
    frames: 1,
    pivot: [62, 91],
    paint: (pc) => {
      // Its scroll, open on the floor
      plate(pc, [[14, 82], [112, 82], [119, 93], [7, 93]], [FIBER, PAPER, PAPER, FOLD, FOLD], { light: 0.5, edge: 1, grain: 0 });
      // Haunch, back and chest
      paper(pc, [[[36, 64], [34, 72], 30, 24], [[36, 58], [60, 32], 28, 24], [[66, 34], [66, 82], 25, 22]], (x, y) => 1.05 - Math.max(0, x - 66 + (y - 40) * 0.08) / 17, 3);
      // Six of its strokes, and more ink than it needed
      stroke(pc, [30, 24], [48, 36], [50, 58], 4.6, 1);
      stroke(pc, [16, 34], [36, 46], [40, 66], 4.8, 2);
      stroke(pc, [5, 52], [24, 56], [30, 74], 4.4, 3);
      stroke(pc, [48, 14], [66, 28], [66, 44], 4, 4);
      stroke(pc, [92, 46], [80, 50], [72, 60], 3.6, 5);
      stroke(pc, [93, 60], [82, 63], [76, 72], 3.4, 6);
      seal(pc, 22, 36, 14);
      // The ink that it comes from
      for (let x = 20; x < 108; x++) {
        const k = 1 - ((x - 64) / 45) ** 2;
        const top = 88 - Math.round(k * 5 + noise1(x * 0.16, 8) * 4 * Math.sqrt(k));
        for (let y = top; y < Math.min(94, 90 + k * 4); y++) pc.set(x, y, y === top + 1 && x % 13 > 3 ? WET : BLACK);
      }
      for (const [x, y, r] of [[20, 80, 2], [108, 81, 2.4], [102, 77, 1.4], [13, 85, 1.4]]) pc.disc(x, y, r, BLACK);
      // The rods of the scroll
      for (const x of [2, 117]) {
        pc.rect(x, 79, 7, 14, RED);
        pc.rect(x, 79, 2, 14, BLOOD);
        pc.rect(x + 1, 76, 5, 3, hex('#ffd05a'));
      }
      pc.outline(INK);
    },
  },
  neck: [66, 34],
  head: {
    w: 92,
    h: 84,
    frames: 2,
    pivot: [38, 64],
    paint: (pc, n) => {
      const open = n === 1;
      const y0 = open ? -3 : 0;
      const wash = (x: number, y: number) => 1.1 - Math.max(0, Math.hypot((x - 40) / 1.35, y - 20 - y0) - 13) / 21;
      // Ears
      paper(pc, [[[20, 20], [16, 11], 9, 6.5], [[56, 16], [62, 8], 8, 5.5]], () => 1, 5);
      stroke(pc, [15, 10], [18, 14], [22, 20], 3.4, 9);
      stroke(pc, [63, 9], [60, 12], [57, 17], 2.8, 9);
      if (open) {
        // The jaw falls
        paper(pc, [[[36, 58], [60, 70], 15, 9]], () => 0, 6);
        const gape: Pt[] = [[36, 44], [82, 34], [80, 50], [68, 70], [52, 70], [38, 60]];
        for (let y = 32; y < 72; y++) for (let x = 34; x < 84; x++) if (inside(gape, x, y)) pc.set(x, y, y > 62 - (x - 44) * 0.1 && x > 42 ? hex('#ff5a4a') : x < 46 ? BLACK : BLOOD);
        stroke(pc, [48, 67], [56, 63], [68, 66], 1.4, 2, true, hex('#ffb0a0'));
      }
      // Tufts of torn paper at its cheek, skull, and muzzle
      paper(pc, [[[24, 44 + y0], [8, 52 + y0], 13, 3], [[28, 50 + y0], [14, 64 + y0], 13, 3], [[34, 34 + y0], [46, 32 + y0], 25, 24], [[36, 48], [38, 62], 18, 16]], wash, 2);
      paper(pc, open ? [[[60, 36], [74, 33], 13, 11]] : [[[54, 48], [70, 47], 15, 12], [[52, 58], [64, 58], 8, 7]], () => 0, 4);
      // Nose and mouth
      const [nx, ny] = open ? [78, 23] : [76, 38];
      plate(pc, [[nx - 7, ny - 3], [nx + 5, ny - 3], [nx + 4, ny + 3], [nx - 1, ny + 6]], [hex('#ff8a70'), RED, RED, BLOOD, BLOOD], { light: 0.6, edge: 1.2, grain: 0 });
      if (open) {
        stroke(pc, [84, 38], [66, 50], [44, 46], 1.8, 3, true);
        for (const [x, y, h, w] of [[79, 40, 14, 3.4], [62, 46, 11, 3], [71, 44, 5, 2], [54, 47, 5, 2], [73, 66, -12, 3], [58, 71, -10, 3]]) fang(pc, x, y, h, w);
        for (const [x, y] of [[66, 32], [71, 34], [65, 37]]) pc.rect(x, y, 2, 2, BLACK);
      } else {
        stroke(pc, [76, 44], [77, 52], [68, 55], 1.4, 3);
        stroke(pc, [69, 55], [58, 60], [46, 53], 1.7, 3);
        fang(pc, 70, 55, 7, 2.4);
        fang(pc, 56, 57, 6, 2.2);
        for (const [x, y] of [[62, 46], [67, 48], [61, 51]]) pc.rect(x, y, 2, 2, BLACK);
      }
      // Whiskers, in one breath
      const wy = open ? 34 : 48;
      stroke(pc, [58, wy], [46, wy + 2], [30, wy + 12], 1, 5, true);
      stroke(pc, [58, wy + 4], [48, wy + 9], [36, wy + 20], 1, 6, true);
      // Eyes of vermilion, between two lines of ink
      for (const [x, y, r, far] of [[46, 34 + y0, 7, 0], [67, 31 + y0, 5, 1]]) {
        pc.disc(x, y, r + 1.6, BLACK);
        pc.disc(x, y, r, open ? EMBER[1] : PAPER);
        pc.disc(x + 1, y, r * (open ? 0.66 : 0.72), open ? EMBER[0] : RED);
        if (open) pc.disc(x + 1, y, r * 0.3, FIBER);
        else {
          pc.disc(x + 1.5, y + 0.5, r * 0.34, BLACK);
          pc.rect(x + 2, y - 2, 2, 2, FIBER);
        }
        // The brow cuts it
        if (far) stroke(pc, [x - 6, y - 3], [x + 2, y - 7], [x + 9, y - 10], 2.4, 7);
        else stroke(pc, [x + 10, y - 1], [x - 2, y - 7], [x - 14, y - 12], 3, 8);
      }
      // The strokes of its forehead and its cheek
      stroke(pc, [40, 7 + y0], [42, 12 + y0], [48, 18 + y0], 2.8, 1);
      stroke(pc, [28, 10 + y0], [32, 18 + y0], [38, 22 + y0], 3, 2);
      stroke(pc, [8, 32 + y0], [20, 32 + y0], [30, 38 + y0], 3.6, 3);
      stroke(pc, [9, 45 + y0], [20, 43 + y0], [32, 50 + y0], 3.4, 4);
      stroke(pc, [15, 61 + y0], [24, 55 + y0], [34, 60 + y0], 3, 5);
      seal(pc, 50, 10 + y0, 12);
      if (open) {
        for (const [x, y, r] of [[87, 48, 2], [84, 58, 1.4], [79, 72, 2.2], [88, 28, 1.4]]) pc.disc(x, y, r, BLACK);
      } else drip(pc, 22, 63, 5);
      pc.outline(INK);
      for (let y = 70; y < 84; y++) for (let x = 0; x < 52; x++) if (pc.get(x, y)[0] === INK[0] && pc.get(x, y)[2] === INK[2]) pc.clear(x, y);
    },
  },
  mouth: [74, 54],
  back: {
    w: 66,
    h: 122,
    frames: 1,
    pivot: [52, 112],
    at: [26, 89],
    sway: 6,
    paint: (pc) => {
      // Its tail is a brush: a sleeve of brass, and hair full of ink
      paper(pc, [[[53, 110], [32, 104], 9, 9], [[32, 104], [17, 86], 9, 8.5], [[17, 86], [16, 66], 8.5, 8], [[16, 66], [25, 50], 8, 7.5]], () => 1, 4);
      stroke(pc, [38, 93], [36, 103], [34, 114], 3, 1);
      stroke(pc, [29, 90], [21, 95], [13, 101], 3, 2);
      stroke(pc, [27, 76], [18, 78], [7, 80], 3, 3);
      stroke(pc, [27, 65], [18, 64], [7, 62], 2.8, 4);
      plate(pc, [[16, 44], [33, 52], [28, 60], [12, 51]], [hex('#fff0a0'), hex('#ffd05a'), hex('#ffd05a'), hex('#c07a20'), hex('#c07a20')], { light: 0.55, edge: 1.5, grain: 0 });
      plate(pc, [[16, 45], [33, 53], [42, 38], [42, 26], [48, 4], [34, 13], [23, 24], [16, 36]], [WET, WET, BLACK, BLACK, BLACK], { light: 0.5, edge: 2.4, grain: 0 });
      for (const [x0, y0, x1, y1] of [[25, 42, 33, 22], [32, 43, 39, 20]]) pc.line(x0, y0, x1, y1, WET);
      drip(pc, 17, 38, 4);
      for (const [x, y, q] of [[52, 12, 1.6], [28, 12, 1.4]]) pc.disc(x, y, q, BLACK);
      pc.outline(INK);
    },
  },
  arms: {
    near: [78, 48],
    far: [38, 46],
    upper: {
      w: 40,
      h: 58,
      frames: 1,
      pivot: [20, 16],
      tip: [20, 43],
      paint: (pc) => {
        paper(pc, [[[20, 17], [20, 43], 15, 12]], () => 1, 2);
        stroke(pc, [34, 10], [22, 14], [8, 12], 3.2, 1);
        stroke(pc, [34, 24], [22, 28], [8, 26], 3.2, 2);
        stroke(pc, [7, 38], [18, 40], [30, 36], 3, 3);
        pc.outline(INK);
      },
    },
    fore: {
      w: 36,
      h: 56,
      frames: 1,
      pivot: [18, 14],
      tip: [18, 43],
      paint: (pc) => {
        paper(pc, [[[18, 14], [18, 42], 12.5, 11]], (_, y) => 1.4 - y / 50, 7);
        stroke(pc, [29, 18], [18, 21], [7, 18], 2.8, 1);
        stroke(pc, [7, 30], [18, 33], [29, 29], 2.8, 2);
        pc.outline(INK);
      },
    },
    hand: {
      w: 54,
      h: 56,
      frames: 2,
      pivot: [25, 14],
      paint: (pc, n) => {
        const toes: Pt[] = n ? [[9, 27], [19, 32], [31, 32], [42, 26]] : [[12, 25], [21, 28], [31, 28], [40, 24]];
        // Claws: ink, or fire when it cuts
        for (const [i, [x, y]] of toes.entries()) {
          const lean = (i - 1.5) * (n ? 2.4 : 0.8);
          const long = n ? 16 : 7;
          plate(pc, [[x - 4, y + 2], [x + 4, y + 2], [x + lean, y + 4 + long]], n ? clay(FIBER, EMBER[1], EMBER[2]) : clay(WET, BLACK, BLACK), { light: 0.75, edge: 1.3, grain: 0 });
        }
        paper(pc, [[[25, 17], [26, 20], 13, 15], ...toes.map(([x, y]): Strip => [[x, y - 3], [x, y], 7, 7])], () => 0, 5);
        for (const x of [16, 26, 36]) pc.rect(x, 25, 1, 8, BLACK);
        stroke(pc, [12, 12], [25, 16], [39, 11], 2.6, 1);
        if (n) seal(pc, 20, 16, 11);
        pc.outline(INK);
      },
    },
    rest: [[43, 14], [-36, 20]],
  },
  strikes: 'arm',
  shot: {
    w: 36,
    h: 42,
    frames: 2,
    pivot: [18, 21],
    paint: (pc, n) => {
      // A drop of ink that is already a seal
      plate(pc, [[17, 2], [22, 12], [31, 22], [30, 34], [18, 40], [6, 34], [5, 22], [13, 12]], [WET, WET, BLACK, BLACK, BLACK], { light: 0.5, edge: 2.4, grain: 0 });
      pc.disc(18, 27, 12, BLACK);
      seal(pc, 10, 19, 16);
      if (n) {
        pc.disc(6, 10, 1.6, BLACK);
        pc.disc(29, 7, 2, BLACK);
      }
      pc.outline(INK);
    },
  },
};
