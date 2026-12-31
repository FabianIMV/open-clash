// Whale of the High Winds: it jumps out of a sea of clouds with a long smile, a small temple roof
// tied to its head, wind bells that never agree, and fins like the sails of a junk.

import { hex, mix, type PixelCanvas, type RGBA } from '../pixels';
import { chain, clay, INK, inside, limb, lump, plate, stain, type Clay, type GiantArt, type Pt } from './kit';

const JADE: Clay = clay(hex('#b4fff0'), hex('#1fa9a6'), hex('#0c3a66'));
const CREAM: Clay = clay(hex('#ffffff'), hex('#f1ecd6'), hex('#8fb0bf'));
const CLOUD: Clay = clay(hex('#ffffff'), hex('#d9effb'), hex('#7ea6d6'));
const RED: Clay = clay(hex('#ff9d7c'), hex('#dc2f3c'), hex('#6d1034'));
const GOLD: Clay = clay(hex('#fff7c0'), hex('#f2b632'), hex('#8a4a1c'));
const FOLD = hex('#7fa9b8');
const DEEP = hex('#0a2c50');
const WHITE = hex('#ffffff');

/** A curve through three points, one pixel or more wide. */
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

/** A curl of cloud drawn on a cloud. */
const curl = (pc: PixelCanvas, x: number, y: number, r: number, color: RGBA) => {
  for (let a = 0; a < 7.6; a += 0.12) {
    const k = r * (1 - a / 9.5);
    pc.set(Math.round(x + Math.cos(a + 2.6) * k), Math.round(y + Math.sin(a + 2.6) * k), color);
  }
};

const ribbon = (pc: PixelCanvas, pts: Pt[], r: number) => {
  for (let i = 0; i + 2 < pts.length; i += 2) {
    bow(pc, pts[i], pts[i + 1], pts[i + 2], RED[3], r);
    bow(pc, [pts[i][0], pts[i][1] - 1], [pts[i + 1][0], pts[i + 1][1] - 1], [pts[i + 2][0], pts[i + 2][1] - 1], RED[1], r * 0.5);
  }
};

/** The middle of a fin is flat, not a tube. */
const flat = (pc: PixelCanvas, x0: number, x1: number, y0: number, y1: number) =>
  stain(pc, x0, y0, x1 - x0, y1 - y0, (x) => (x < x0 + 3 ? JADE[3] : JADE[2]));

const bell = (pc: PixelCanvas, x: number, y: number) => {
  pc.line(x, y - 4, x, y, GOLD[4]);
  plate(pc, [[x - 2, y], [x + 3, y], [x + 4, y + 6], [x - 3, y + 6]], GOLD, { edge: 1, light: 0.7, grain: 0 });
  pc.rect(x, y + 6, 1, 3, RED[2]);
};

export const KAIRO: GiantArt = {
  tones: ['#ffffff', '#b4fff0', '#46d8cc', '#1f8fb0', '#0c3a66'],
  body: {
    w: 118,
    h: 92,
    frames: 1,
    pivot: [58, 90],
    paint: (pc) => {
      // Clouds behind
      for (const [x, y, r] of [[17, 80, 12], [101, 80, 13], [32, 74, 12]]) lump(pc, x, y, r, r * 0.9, CLOUD, { grain: 0 });
      // The whole of it, upright, with its back to the left
      chain(pc, [[56, 92], [54, 58], [58, 27]], [37, 36, 25], JADE, { grain: 0.04 });
      // The throat, pale and folded
      const front: Pt[] = [[58, 2], [84, 6], [92, 40], [96, 92], [52, 92], [46, 60], [50, 30]];
      for (let y = 0; y < 92; y++) for (let x = 44; x < 96; x++) {
        if (pc.alpha(x, y) === 0 || !inside(front, x, y)) continue;
        const k = (x - 46) / 46;
        pc.set(x, y, CREAM[k > 0.86 ? 2 : k > 0.42 ? 0 : k > 0.18 ? 1 : 2]);
      }
      for (let n = 0; n < 6; n++) bow(pc, [58 + n * 5, 8], [49 + n * 8, 48], [57 + n * 7.5, 92], n > 4 ? CREAM[3] : FOLD, 0.6);
      // Spots of light on its back, as a map of stars
      for (const [x, y, r] of [[30, 48, 2.6], [36, 38, 1.7], [27, 60, 1.6], [37, 56, 1.2], [42, 28, 1.4], [30, 70, 2]]) {
        pc.disc(x, y, r + 0.8, JADE[1]);
        pc.disc(x, y, r, WHITE);
      }
      // The sea of clouds
      for (const [x, y, r] of [[60, 86, 15], [38, 86, 14], [83, 86, 15], [13, 88, 10], [105, 88, 10], [24, 89, 12], [96, 90, 11], [70, 91, 13], [49, 91, 12]]) lump(pc, x, y, r, r * 0.82, CLOUD, { grain: 0 });
      for (const [x, y, r] of [[61, 84, 7], [36, 85, 6], [84, 85, 7], [14, 82, 6], [103, 80, 6]]) curl(pc, x, y, r, CLOUD[3]);
      pc.outline(INK);
    },
  },
  neck: [55, 30],
  head: {
    w: 92,
    h: 76,
    frames: 2,
    pivot: [34, 58],
    paint: (pc, n) => {
      const open = n === 1;
      // Its lower jaw is a pouch, that drops when it roars
      if (open) {
        chain(pc, [[30, 52], [54, 61], [76, 59]], [18, 13, 7], CREAM, { grain: 0 });
        for (let k = 0; k < 4; k++) bow(pc, [28 + k * 2, 58 + k * 3], [52, 68 + k * 2.4], [80 - k * 6, 60 + k * 3], FOLD);
        const gape: Pt[] = [[24, 45], [44, 34], [84, 22], [83, 52], [62, 58], [40, 56]];
        for (let y = 20; y < 60; y++) for (let x = 24; x < 86; x++) if (inside(gape, x, y)) {
          // The wind that it keeps in there
          const d = Math.hypot((x - 54) / 20, (y - 49) / 8);
          pc.set(x, y, d < 0.45 ? WHITE : d < 0.75 ? JADE[0] : d < 1 ? hex('#3fc4d8') : mix(hex('#160a30'), hex('#5a1450'), (y - 22) / 34));
        }
      } else {
        chain(pc, [[28, 50], [56, 52], [77, 43]], [18, 15, 9], CREAM, { grain: 0 });
        for (let k = 0; k < 4; k++) bow(pc, [22 + k * 2, 55 + k * 4], [54, 62 + k * 4], [84 - k * 7, 46 + k * 4], FOLD);
      }
      // The great head
      chain(pc, open ? [[29, 40], [48, 29], [76, 18]] : [[28, 41], [48, 32], [76, 31]], [21, 18, 11], JADE, { grain: 0.03 });
      if (open) {
        // Whalebone: a comb, as a white curtain
        for (let x = 45; x < 86; x++) {
          const top = Math.round(48 - (x - 45) * 0.5);
          for (let y = 0; y < 10 - (x > 80 ? x - 80 : 0); y++) pc.set(x, top + y, x % 3 === 0 ? CREAM[4] : y < 2 ? CREAM[3] : WHITE);
        }
        bow(pc, [23, 46], [46, 50], [86, 27], DEEP, 1);
      } else {
        // The long smile
        for (let x = 22; x < 87; x++) for (let y = 40; y < 62; y++) {
          const t = (x - 22) / 64;
          const line = 44 + 42 * t * (1 - t) - 8 * t;
          if (y > line && pc.alpha(x, y) && y < line + 6) pc.set(x, y, WHITE);
        }
        bow(pc, [21, 43], [52, 66], [87, 36], DEEP, 1.1);
      }
      bow(pc, [18, open ? 43 : 40], [19, open ? 46 : 43], [24, open ? 47 : 46], DEEP, 1.2);
      // Bumps along its snout
      for (const [x, y, r] of open ? [[60, 11, 2.4], [69, 9, 2], [78, 9.5, 1.7]] : [[58, 18, 2.4], [68, 21.5, 2], [77, 23, 1.7]]) {
        pc.disc(x, y, r, JADE[0]);
        pc.line(x - 1, y + 2, x + 2, y + 2, JADE[3]);
      }
      // The eye, that has seen it all
      const [ex, ey] = open ? [40, 36] : [37, 39];
      if (open) {
        pc.disc(ex, ey, 7.6, DEEP);
        pc.disc(ex, ey, 5.8, hex('#ffd93b'));
        pc.disc(ex + 1, ey, 3.6, WHITE);
        plate(pc, [[27, 25], [50, 30], [50, 34], [28, 30]], JADE, { light: 0.2, edge: 1 });
      } else {
        lump(pc, ex, ey, 8.6, 7.4, JADE, { grain: 0 });
        pc.disc(ex, ey, 6, DEEP);
        pc.disc(ex, ey + 0.5, 4.8, hex('#fff3c4'));
        pc.disc(ex + 1, ey + 1, 3.2, hex('#123a5c'));
        pc.rect(ex + 1, ey - 1, 2, 2, WHITE);
        // A heavy lid
        for (let x = ex - 7; x <= ex + 7; x++) for (let y = ey - 7; y < ey - 1; y++) if (Math.hypot(x - ex, y - ey) < 7) pc.set(x, y, JADE[y > ey - 3 ? 4 : 1]);
        bow(pc, [ex - 5, ey + 8], [ex, ey + 10], [ex + 5, ey + 8], JADE[3]);
      }
      // The roof of a temple that it took without noticing
      bow(pc, [16, 23], [14, 46], [22, 62], RED[3], 1.2);
      bow(pc, [17, 23], [15, 46], [23, 62], RED[1]);
      const roof = (x: number, y: number, w: number, h: number) => {
        for (let r = 0; r <= h; r++) {
          const half = w * (0.34 + 0.66 * (r / h) ** 1.7);
          for (let d = Math.ceil(-half); d <= half; d++) {
            const lift = Math.round((Math.abs(d) / w) ** 3 * 4);
            pc.set(Math.round(x + d), y + r - lift, r === h ? GOLD[1] : r === h - 1 ? RED[4] : RED[(Math.round(d) + 40) % 4 === 0 ? 3 : d > w * 0.2 ? 1 : 2]);
          }
        }
      };
      pc.rect(18, 15, 18, 8, hex('#f7ead0'));
      for (const x of [18, 23, 30, 35]) pc.rect(x, 15, 1, 8, RED[3]);
      pc.rect(25, 16, 4, 7, hex('#ffd34f'));
      roof(27, 9, 18, 7);
      pc.rect(22, 5, 10, 5, hex('#f7ead0'));
      roof(27, 2, 11, 5);
      pc.rect(26, 1, 2, 3, GOLD[1]);
      bell(pc, 46, 16);
      bell(pc, 8, 16);
      pc.outline(INK);
      // No line where it goes into the body
      for (let y = 52; y < 76; y++) for (let x = 0; x < 46; x++) if (pc.get(x, y)[0] === INK[0] && pc.get(x, y)[2] === INK[2]) pc.clear(x, y);
    },
  },
  mouth: [74, 42],
  back: {
    w: 92,
    h: 108,
    frames: 1,
    pivot: [70, 98],
    at: [40, 88],
    sway: 4,
    paint: (pc) => {
      // Its tail comes out of the clouds behind
      chain(pc, [[66, 92], [48, 80], [36, 56], [40, 34]], [14, 14, 10, 6], JADE, { grain: 0.03 });
      const left: Pt[] = [[40, 36], [28, 34], [14, 24], [6, 9], [20, 13], [34, 16], [42, 26]];
      const right: Pt[] = [[39, 36], [52, 37], [68, 30], [80, 15], [64, 16], [50, 17], [41, 26]];
      plate(pc, left, JADE, { light: 0.5, grain: 0, edge: 3 });
      plate(pc, right, JADE, { light: 0.62, grain: 0, edge: 3 });
      stain(pc, 0, 0, 92, 34, (x, y) => (x < 16 - y * 0.2 || x > 72 + y * 0.1 ? CREAM[x > 60 ? 0 : 1] : null));
      for (const [x, y, r] of [[38, 62, 1.6], [46, 77, 2.2], [39, 48, 1.2]]) pc.disc(x, y, r, WHITE);
      pc.outline(INK);
    },
  },
  arms: {
    near: [88, 52],
    far: [32, 44],
    upper: {
      w: 40,
      h: 52,
      frames: 1,
      pivot: [21, 14],
      tip: [21, 41],
      paint: (pc) => {
        limb(pc, [21, 14], [21, 38], 12, 11, JADE, { grain: 0 });
        flat(pc, 10, 30, 12, 40);
        for (const y of [17, 29]) pc.disc(22, y, 1.8, WHITE);
        pc.outline(INK);
      },
    },
    fore: {
      w: 50,
      h: 62,
      frames: 1,
      pivot: [33, 13],
      tip: [33, 50],
      paint: (pc) => {
        // The sail: cloth between battens of red wood
        plate(pc, [[32, 8], [22, 9], [15, 14], [18, 20], [9, 26], [13, 33], [4, 41], [9, 49], [7, 57], [32, 58]], CREAM, { light: 0.86, edge: 1.4, grain: 0 });
        for (const [y0, x1, y1] of [[14, 16, 14.5], [25, 10, 27], [38, 5, 42], [52, 8, 56]]) limb(pc, [30, y0], [x1, y1], 1, 1, RED, { grain: 0 });
        limb(pc, [33, 13], [33, 50], 11, 10, JADE, { grain: 0 });
        flat(pc, 24, 41, 16, 48);
        for (const y of [17, 28, 39]) pc.disc(41, y, 2, JADE[0]);
        for (const y of [22, 35]) pc.disc(31, y, 1.8, WHITE);
        pc.outline(INK);
      },
    },
    hand: {
      w: 62,
      h: 56,
      frames: 2,
      pivot: [33, 11],
      paint: (pc, n) => {
        // The tip of the fin, and ribbons tied to it
        ribbon(pc, n ? [[26, 12], [14, 4], [3, 10]] : [[26, 12], [15, 18], [8, 12], [5, 8], [3, 14]], 2);
        ribbon(pc, n ? [[26, 16], [12, 12], [3, 22]] : [[26, 16], [16, 28], [9, 24], [5, 22], [4, 32]], 2);
        const fin: Pt[] = [[22, 8], [44, 8], [47, 24], [46, 40], [38, 53], [30, 50], [27, 43], [19, 40], [21, 32], [13, 27], [20, 20]];
        plate(pc, fin, JADE, { light: 0.52, edge: 4, grain: 0.02 });
        stain(pc, 10, 24, 50, 32, (x, y) => (y > 41 + (x - 30) * 0.2 ? CREAM[y > 47 ? 0 : 1] : null));
        for (const [x, y] of [[21, 38], [22, 24]]) pc.line(36, y - 14, x, y, JADE[3]);
        for (const [x, y] of [[43, 18], [43.5, 27], [42.5, 36]]) pc.disc(x, y, 1.9, JADE[0]);
        plate(pc, [[21, 11], [45, 11], [46, 17], [21, 17]], RED, { light: 0.6, edge: 1.4, grain: 0 });
        pc.rect(31, 12, 4, 4, GOLD[1]);
        if (n) {
          // The wind that it brings
          bow(pc, [46, 20], [58, 34], [42, 54], WHITE, 1.4);
          bow(pc, [47, 13], [63, 30], [52, 48], hex('#b4fff0'), 0.8);
        }
        pc.outline(INK);
      },
    },
    rest: [[44, 2], [-42, 16]],
  },
  strikes: 'arm',
  shot: {
    w: 38,
    h: 36,
    frames: 2,
    pivot: [19, 18],
    paint: (pc, n) => {
      for (const [x, y, r] of [[12, 21, 9], [25, 21, 10], [19, 13, 10]]) lump(pc, x, y, r, r * 0.86, CLOUD, { grain: 0 });
      curl(pc, 19 + n, 16, 6, CLOUD[3]);
      pc.outline(INK);
    },
  },
};
