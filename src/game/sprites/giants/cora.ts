// Octopus of the Drowned Lighthouse: the sea took the tower, she kept it, and she still lights
// the lamp every night. Buoys for a necklace, eyes of gold, and an arm for each ship she misses.

import { hex, mix, type PixelCanvas, type RGBA } from '../pixels';
import { chain, clay, INK, limb, lump, plate, stain, type Clay, type GiantArt, type Pt } from './kit';

const CORAL: Clay = clay(hex('#ffd9c2'), hex('#ff6a72'), hex('#8c1c5e'));
const FAR: Clay = clay(hex('#ff9a94'), hex('#d8456c'), hex('#5e1552'));
const PALE: Clay = clay(hex('#fffbe8'), hex('#ffd3b4'), hex('#c4607e'));
const SEA: Clay = clay(hex('#a6fbf4'), hex('#1f9fd6'), hex('#12347e'));
const ROCK: Clay = clay(hex('#f2ecff'), hex('#a99cc8'), hex('#4b3a72'));
const IRON: Clay = clay(hex('#d6ecf2'), hex('#5c7f98'), hex('#1e2c4e'));
const GOLD: Clay = clay(hex('#fff9c8'), hex('#ffc230'), hex('#a2481c'));
const RED = hex('#e8283c');
const LAMP = hex('#ffe45c');
const WHITE = hex('#ffffff');
const DEEP = hex('#3a0c3c');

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

/** A tentacle, thinner to its end, with suckers on one side (1 its right as it goes, -1 its left). */
function tentacle(pc: PixelCanvas, pts: Pt[], r0: number, r1: number, side: number, tones: Clay, n = 16, lit = false): void {
  const p = way(pts, n);
  const r = p.map((_, i) => r0 + (r1 - r0) * (i / n) ** 0.85);
  chain(pc, p, r, tones, { grain: 0 });
  for (let i = 1; i < n; i++) {
    const [dx, dy] = [p[i + 1][0] - p[i - 1][0], p[i + 1][1] - p[i - 1][1]];
    const l = Math.hypot(dx, dy) || 1;
    const k = r[i] * 0.62 * side;
    const [x, y] = [p[i][0] - (dy / l) * k, p[i][1] + (dx / l) * k];
    const s = Math.max(1, r[i] * 0.36);
    pc.disc(x, y, s, lit ? GOLD[0] : PALE[1]);
    if (s > 1.6) pc.disc(x, y, s * 0.4, lit ? WHITE : CORAL[3]);
  }
}

/** A roll of sea with its foam. */
function wave(pc: PixelCanvas, x: number, y: number, r: number, face: number): void {
  lump(pc, x, y, r, r * 0.9, SEA, { grain: 0 });
  // Foam on the crest, that falls to one side in fingers
  for (let a = -2.9; a < 0.5; a += 0.05) {
    const w = 2.2 + Math.sin(a * 7) * 0.9;
    for (let k = 0; k < w; k += 0.8) pc.set(Math.round(x + face * Math.cos(a) * (r - k)), Math.round(y + Math.sin(a) * (r - k) * 0.9), WHITE);
  }
  for (let a = 0; a < 5; a += 0.12) {
    const k = r * 0.56 * (1 - a / 6.5);
    pc.set(Math.round(x + face * Math.cos(a - 1.2) * k), Math.round(y + 1 + Math.sin(a - 1.2) * k), SEA[0]);
  }
}

const barnacle = (pc: PixelCanvas, x: number, y: number, r: number) => {
  lump(pc, x, y, r, r * 0.85, ROCK, { grain: 0 });
  pc.disc(x + 0.4, y - r * 0.2, r * 0.42, DEEP);
};

const buoy = (pc: PixelCanvas, x: number, y: number, r: number, c: RGBA) => {
  lump(pc, x, y, r, r, [WHITE, c, c, mix(c, DEEP, 0.4), mix(c, DEEP, 0.7)], { grain: 0 });
  pc.rect(Math.round(x - r), Math.round(y) - 1, Math.round(r * 2), 2, WHITE);
  pc.rect(Math.round(x) - 1, Math.round(y - r) - 2, 2, 2, IRON[3]);
};

/** The light of the lamp, that opens to one side. */
const beam = (pc: PixelCanvas, x0: number, x1: number, y0: number) => {
  const s = Math.sign(x1 - x0);
  for (let x = x0; x !== x1; x += s) {
    const h = 1 + Math.abs(x - x0) * 0.2;
    for (let y = Math.round(y0 - h * 0.6); y <= y0 + h; y++) if (pc.alpha(x, y) === 0 && ((x + y) & 1 || Math.abs(x - x0) < 18)) pc.set(x, y, Math.abs(y - y0) < h * 0.45 ? WHITE : LAMP);
  }
};

export const CORA: GiantArt = {
  tones: ['#ffffff', '#ffe27a', '#ff7d7e', '#28a4d8', '#12347e'],
  body: {
    w: 118,
    h: 92,
    frames: 1,
    pivot: [58, 90],
    paint: (pc) => {
      // Arms that come out at the sides, behind
      tentacle(pc, [[34, 60], [16, 70], [8, 56], [16, 45], [23, 52], [17, 57]], 10, 2, 1, FAR, 18);
      tentacle(pc, [[84, 62], [102, 70], [111, 58], [105, 48], [98, 53], [102, 59]], 9, 2, -1, FAR, 18);
      // Her body: a skirt that opens in arms
      lump(pc, 56, 54, 30, 30, CORAL, { grain: 0.02 });
      for (const [a, b, r, s] of [[[38, 58], [22, 86], 12, 1], [[80, 60], [94, 86], 12, -1], [[48, 60], [40, 90], 13, 1], [[70, 62], [77, 90], 13, -1]] as [Pt, Pt, number, number][]) {
        limb(pc, a, b, r, r * 0.86, CORAL, { grain: 0 });
        for (let k = 0.45; k < 1; k += 0.2) {
          const [x, y] = [a[0] + (b[0] - a[0]) * k - s * r * 0.5, a[1] + (b[1] - a[1]) * k];
          pc.disc(x, y, 2.6, PALE[1]);
          pc.disc(x, y, 1, CORAL[3]);
        }
      }
      lump(pc, 58, 66, 17, 26, CORAL, { grain: 0 });
      for (const [x, y, r] of [[30, 42, 2], [36, 36, 1.4], [84, 46, 1.8]]) pc.disc(x, y, r, CORAL[0]);
      // Necklace: a rope, and the buoys of the harbor
      const rope = way([[25, 48], [36, 63], [56, 68], [75, 62], [87, 48]], 40);
      for (const [x, y] of rope) pc.disc(x, y, 1.1, GOLD[3]);
      rope.forEach(([x, y], i) => i % 8 === 4 && buoy(pc, x, y + 3, 5.4, i % 16 === 4 ? RED : hex('#ff9a1f')));
      // The sea that she brings
      for (const [x, y, r, f] of [[14, 85, 11, -1], [102, 85, 11, 1], [32, 88, 11, -1], [86, 88, 11, 1], [50, 90, 11, -1], [68, 90, 11, 1]]) wave(pc, x, y, r, f);
      for (const [x, y] of [[4, 72], [9, 68], [112, 71], [107, 67]]) pc.disc(x, y, 1.3, WHITE);
      pc.outline(INK);
    },
  },
  neck: [56, 47],
  head: {
    w: 98,
    h: 88,
    frames: 2,
    pivot: [44, 78],
    paint: (pc, n) => {
      const open = n === 1;
      // Mantle: soft and heavy, it falls to the back
      lump(pc, 33, 51, 31, 25, CORAL, { deg: -14, grain: 0.02 });
      lump(pc, 46, 44, 27, 23, CORAL, { deg: 10, grain: 0.02 });
      lump(pc, 58, 61, 28, 18, CORAL, { grain: 0 });
      for (const [x, y, r] of [[20, 42, 3.2], [29, 35, 2.2], [14, 52, 2.2], [26, 50, 1.8], [38, 32, 1.6]]) {
        pc.disc(x, y, r + 1, CORAL[1]);
        pc.disc(x, y, r, CORAL[0]);
      }
      for (const [x, y, r] of [[13, 63, 3.6], [20, 67, 4.4], [28, 70, 3.4], [9, 57, 2.4]]) barnacle(pc, x, y, r);
      // The lighthouse, on its rock
      plate(pc, [[33, 30], [38, 23], [46, 20], [58, 21], [66, 29], [57, 33], [42, 33]], ROCK, { light: 0.5, edge: 2, grain: 0.05 });
      for (let y = 11; y < 26; y++) {
        const half = 5.4 + (y - 11) * 0.2;
        for (let x = Math.ceil(50 - half); x <= 50 + half; x++) {
          const c = ((y - 11) >> 2) % 2 ? RED : WHITE;
          pc.set(x, y, (x - 50) / half < -0.4 ? mix(c, DEEP, 0.4) : c);
        }
      }
      pc.rect(49, 21, 3, 5, DEEP);
      pc.rect(42, 10, 17, 2, IRON[3]);
      pc.rect(45, 5, 11, 5, open ? WHITE : LAMP);
      pc.rect(49, 5, 3, 5, WHITE);
      plate(pc, [[43, 6], [50.5, 0], [58, 6]], [RED, RED, RED, mix(RED, DEEP, 0.4), DEEP], { grain: 0, edge: 1 });
      const eye = (x: number, y: number, r: number, s: number) => {
        lump(pc, x, y, r + 4, r + 3.4, CORAL, { grain: 0 });
        pc.disc(x + 0.5, y, r + 1, DEEP);
        if (open) {
          pc.disc(x + 0.5, y, r, hex('#ffb21f'));
          pc.disc(x + 1, y, r * 0.78, hex('#fff27a'));
          pc.disc(x + 1.5, y, r * 0.5, WHITE);
          pc.rect(Math.round(x - r * 0.5), Math.round(y) - 1, Math.round(r * 1.3), 2, DEEP);
          // A brow that falls to the middle
          limb(pc, [x - s * (r + 3), y - r - 2], [x + s * (r + 1), y - r * 0.42], 2.6, 2.2, [CORAL[2], CORAL[3], CORAL[3], CORAL[4], CORAL[4]], { grain: 0 });
        } else {
          pc.disc(x + 0.5, y, r, GOLD[2]);
          pc.disc(x + 1, y + 1, r * 0.72, GOLD[1]);
          // Flat pupil, and a calm lid
          pc.rect(Math.round(x - r * 0.55), Math.round(y), Math.round(r * 1.4), 3, DEEP);
          pc.rect(Math.round(x + r * 0.35), Math.round(y - r * 0.4), 2, 2, WHITE);
          stain(pc, x - r - 2, y - r - 2, r * 2 + 5, r * 0.9 + 2, (px, py) => (Math.hypot(px - x, py - y) < r + 1.6 ? (py > y - r * 0.42 ? CORAL[4] : CORAL[1]) : null));
        }
      };
      eye(80, 52, 7.5, -1);
      eye(55, 53, 10, 1);
      if (open) {
        // Beak, and the dark of the sea behind it
        lump(pc, 74, 71, 14.5, 11.5, CORAL, { grain: 0 });
        lump(pc, 74, 71, 11.6, 9.4, [DEEP, DEEP, DEEP, DEEP, DEEP], { grain: 0 });
        lump(pc, 74, 77, 7.4, 3.6, FAR, { grain: 0 });
        plate(pc, [[65, 64], [84, 63], [77, 73]], PALE, { light: 0.8, edge: 1.4, grain: 0 });
        plate(pc, [[69, 80], [81, 79], [77, 74]], PALE, { light: 0.6, edge: 1, grain: 0 });
      } else {
        // Half a smile: she knows something
        for (const [x, y] of way([[62, 66], [70, 71.5], [80, 69], [85, 63]], 26)) pc.disc(x, y, 0.9, DEEP);
      }
      pc.outline(INK);
      if (open) {
        beam(pc, 57, 97, 9);
        beam(pc, 43, 0, 9);
      }
      // No line where it goes into the body
      for (let y = 76; y < 88; y++) for (let x = 24; x < 62; x++) if (pc.get(x, y)[0] === INK[0] && pc.get(x, y)[2] === INK[2]) pc.clear(x, y);
    },
  },
  mouth: [76, 71],
  back: {
    w: 130,
    h: 108,
    frames: 1,
    pivot: [64, 100],
    at: [56, 88],
    sway: 3,
    paint: (pc) => {
      // Two great arms that rise behind her
      tentacle(pc, [[46, 88], [22, 78], [12, 52], [24, 28], [18, 9], [7, 14], [12, 22]], 12, 2.4, -1, FAR, 24);
      tentacle(pc, [[82, 88], [106, 74], [104, 48], [114, 28], [124, 34], [117, 42]], 11, 2.4, 1, FAR, 22);
      // A lifebelt that nobody asked her to give back
      for (let a = 0; a < 6.3; a += 0.04) {
        const c = Math.floor((a / 6.3) * 8) % 2 ? RED : WHITE;
        for (let r = 9; r < 13; r += 0.7) pc.set(Math.round(17 + Math.cos(a) * r), Math.round(43 + Math.sin(a) * r * 0.62), c);
      }
      pc.outline(INK);
    },
  },
  whip: {
    from: ['body', [84, 66]],
    links: 10,
    link: {
      w: 22,
      h: 20,
      frames: 1,
      pivot: [11, 10],
      paint: (pc) => {
        limb(pc, [8.5, 10], [13.5, 10], 7.6, 7.6, CORAL, { grain: 0 });
        pc.disc(11, 14.6, 2.7, PALE[1]);
        pc.disc(11, 14.6, 1.1, CORAL[3]);
        pc.outline(INK);
        // Only the edges have a line: the arm is one
        for (let y = 5; y < 16; y++) for (const x of [0, 1, 2, 3, 4, 5, 16, 17, 18, 19, 20, 21]) if (pc.get(x, y)[0] === INK[0]) pc.clear(x, y);
      },
    },
    tip: {
      w: 46,
      h: 38,
      frames: 2,
      pivot: [8, 22],
      paint: (pc, n) => {
        if (n) {
          // It hits with a wave on it
          tentacle(pc, [[8, 22], [22, 25], [34, 20], [40, 11]], 6.4, 3, 1, CORAL, 9, true);
          wave(pc, 33, 28, 8, 1);
          for (const [x, y] of [[43, 20], [41, 4], [30, 9], [22, 14]]) pc.disc(x, y, 1.6, WHITE);
        } else tentacle(pc, [[8, 22], [21, 25], [32, 20], [33, 9], [24, 7], [22, 14]], 6, 1.8, -1, CORAL, 14);
        pc.outline(INK);
      },
    },
    rest: [36, -16],
  },
  strikes: 'whip',
  shot: {
    w: 40,
    h: 46,
    frames: 2,
    pivot: [20, 24],
    paint: (pc, n) => {
      // An anchor with what grew on it
      const rope = way(n ? [[20, 5], [27, 2], [34, 6]] : [[20, 5], [13, 2], [6, 6]], 14);
      for (const [x, y] of rope) pc.disc(x, y, 1.2, GOLD[2]);
      for (let a = 0; a < 6.3; a += 0.1) pc.disc(20 + Math.cos(a) * 4, 7 + Math.sin(a) * 4, 1.2, IRON[1]);
      limb(pc, [10, 14], [30, 14], 2, 2, IRON, { grain: 0 });
      limb(pc, [20, 11], [20, 38], 2.8, 3.2, IRON, { grain: 0 });
      chain(pc, way([[6, 26], [9, 35], [20, 41], [31, 35], [34, 26]], 10), Array(11).fill(3.2), IRON, { grain: 0 });
      plate(pc, [[1, 30], [6, 19], [13, 28]], IRON, { light: 0.7, edge: 1.4, grain: 0 });
      plate(pc, [[27, 28], [34, 19], [39, 30]], IRON, { light: 0.7, edge: 1.4, grain: 0 });
      barnacle(pc, 24, 34, 3);
      barnacle(pc, 17, 21, 2.2);
      pc.outline(INK);
    },
  },
};
