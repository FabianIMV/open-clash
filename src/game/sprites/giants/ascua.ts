// Mother of Ash: the last dragon had a mother. The fire made her again out of what it left, ash and
// black glass, with one eye that still looks and another that only burns. Behind her ribs, still
// warm, she keeps the shape of the egg.

import { hash2, hex, mix, type PixelCanvas, type RGBA } from '../pixels';
import { chain, clay, INK, limb, lump, noise2, plate, stain, type Clay, type GiantArt, type Pt } from './kit';

const ASH: Clay = clay(hex('#fff3ee'), hex('#ae9cb4'), hex('#3d2b54'));
const DARK: Clay = clay(hex('#b8a2c4'), hex('#5e4c76'), hex('#1f1434'));
const GLASS: Clay = clay(hex('#c9b8ff'), hex('#3a2c5c'), hex('#100a20'));
const BONE: Clay = clay(hex('#fff6e0'), hex('#d9bfa8'), hex('#6c4a58'));
const SMOKE: Clay = clay(hex('#b59ac0'), hex('#6d5588'), hex('#33224e'));
const FIRE: Clay = clay(hex('#fff9d0'), hex('#ff9a2e'), hex('#b0202c'));
const HOT = hex('#fff3b0');
const EMBER = hex('#ff8a26');
const COAL = hex('#c22a2a');
const NIGHT = hex('#150c20');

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

/** Thinner to its end. */
const horn = (pc: PixelCanvas, pts: Pt[], r0: number, r1: number, tones: Clay, n = 12) => {
  chain(pc, way(pts, n), Array.from({ length: n + 1 }, (_, i) => r0 + (r1 - r0) * (i / n)), tones, { grain: 0 });
};

/** A crack with fire below. */
const crack = (pc: PixelCanvas, pts: Pt[], wide = false) => {
  for (const [d, c] of (wide ? [[-1, COAL], [2, COAL], [0, EMBER], [1, HOT]] : [[1, COAL], [0, EMBER]]) as [number, RGBA][]) {
    for (let i = 1; i < pts.length; i++) pc.line(pts[i - 1][0] + d, pts[i - 1][1], pts[i][0] + d, pts[i][1], c);
  }
};

/** A flame that rises from a point. */
function flame(pc: PixelCanvas, x: number, y: number, w: number, h: number, bend: number): void {
  for (const [k, c] of [[1, FIRE[3]], [0.76, FIRE[2]], [0.48, FIRE[1]], [0.26, FIRE[0]]] as [number, RGBA][]) {
    const [a, b] = [w * k, h * k];
    plate(pc, [[x - a, y], [x - a * 0.8, y - b * 0.4], [x + bend * k * 0.4, y - b * 0.6], [x + bend * k, y - b], [x + a * 0.7, y - b * 0.55], [x + a, y - b * 0.2], [x + a * 0.6, y + a * 0.5], [x - a * 0.5, y + a * 0.5]], [c, c, c, c, c], { grain: 0, edge: 0 });
  }
}

export const ASCUA: GiantArt = {
  tones: ['#fff9d0', '#ffc24a', '#ff7a2a', '#b0202c', '#2c2140'],
  body: {
    w: 126,
    h: 94,
    frames: 1,
    pivot: [68, 92],
    paint: (pc) => {
      // Haunches, and the back
      lump(pc, 24, 73, 20, 19, DARK, { deg: 20, grain: 0.03 });
      lump(pc, 80, 60, 27, 28, ASH, { grain: 0.03 });
      lump(pc, 50, 58, 32, 31, ASH, { deg: -20, grain: 0.03 });
      // The long neck: it goes back, and then forward
      const neck = way([[50, 46], [41, 31], [49, 18], [70, 13]], 14);
      const wide = neck.map((_, i) => 21 - i * 0.7);
      // Plates of black glass along the nape
      for (const [x, y, dx, dy, s] of [[54, 7, -6, -5, 5], [42, 10, -9, -7, 6], [31, 19, -12, -5, 6.4], [25, 32, -13, -3, 7], [20, 46, -13, -5, 7], [13, 60, -10, -7, 6]]) {
        const l = Math.hypot(dx, dy);
        const [ux, uy] = [-dy / l, dx / l];
        plate(pc, [[x + ux * s - dx * 0.5, y + uy * s - dy * 0.5], [x + dx, y + dy], [x - ux * s - dx * 0.5, y - uy * s - dy * 0.5]], GLASS, { light: 0.6, edge: 2, grain: 0 });
      }
      chain(pc, neck, wide, ASH, { grain: 0.02 });
      // Throat: rings of bone, with light between them
      for (let i = 4; i < 14; i++) {
        const [x, y] = neck[i];
        const [dx, dy] = [neck[i + 1][0] - neck[i - 1][0], neck[i + 1][1] - neck[i - 1][1]];
        const l = Math.hypot(dx, dy) || 1;
        const [nx, ny] = [-dy / l, dx / l];
        const [p, q] = [wide[i] * 0.3, wide[i] * 0.84];
        limb(pc, [x + nx * p, y + ny * p], [x + nx * q, y + ny * q], 2.8, 2.2, i % 2 ? BONE : [EMBER, EMBER, EMBER, COAL, COAL], { grain: 0 });
      }
      // The chest: open, with ribs, and what she keeps there
      const [ex, ey] = [43, 53];
      lump(pc, ex, ey, 21, 23, ASH, { grain: 0 });
      lump(pc, ex, ey, 17, 19, [COAL, COAL, mix(COAL, NIGHT, 0.5), NIGHT, NIGHT], { grain: 0 });
      for (const [r, c] of [[14, COAL], [12, EMBER], [10, hex('#ffc24a')], [7.4, HOT]] as [number, RGBA][]) {
        for (let y = ey - 19; y < ey + 16; y++) for (let x = ex - 14; x < ex + 15; x++) {
          const v = (y - ey - 1) / (r * (y < ey + 1 ? 1.3 : 1));
          if (((x + 0.5 - ex) / (r * 0.84)) ** 2 + v * v < 1) pc.set(x, y, c);
        }
      }
      pc.disc(ex + 3, ey - 5, 1.8, hex('#ffffff'));
      for (const [y, d] of [[38, 5], [48, 7], [58, 7], [67, 5]]) {
        for (const s of [-1, 1]) {
          const p = way([[ex + s * 20, y - 4], [ex + s * 15, y + 1], [ex + s * (14 - d), y + d * 0.4]], 6);
          chain(pc, p, p.map((_, i) => 2.8 - i * 0.24), BONE, { grain: 0 });
        }
      }
      // Cracks
      crack(pc, [[22, 62], [26, 70], [20, 76], [25, 84]], true);
      crack(pc, [[26, 70], [34, 77]]);
      crack(pc, [[34, 22], [38, 30], [33, 36]]);
      crack(pc, [[96, 46], [90, 58], [97, 66], [92, 78]], true);
      // The heap of ash where she lies, with embers in it
      for (const [x, y, rx, ry] of [[20, 88, 17, 9], [110, 89, 14, 8], [44, 90, 17, 8], [92, 90, 17, 9], [68, 92, 18, 8]]) lump(pc, x, y, rx, ry, SMOKE, { bumps: 1.6, size: 5, seed: x, grain: 0 });
      for (const [x, y] of [[9, 88], [17, 85], [29, 89], [40, 86], [52, 89], [98, 86], [108, 85], [117, 89]]) {
        pc.rect(x, y, 4, 2, COAL);
        pc.rect(x + 1, y, 2, 1, HOT);
      }
      pc.outline(INK);
    },
  },
  neck: [71, 18],
  head: {
    w: 96,
    h: 78,
    frames: 2,
    pivot: [30, 52],
    paint: (pc, n) => {
      const open = n === 1;
      // Crown of broken horns
      horn(pc, [[30, 30], [18, 22], [10, 10]], 5.4, 2.6, GLASS);
      horn(pc, [[24, 38], [11, 34], [3, 25]], 5, 1.4, GLASS);
      horn(pc, [[36, 26], [32, 17], [35, 9]], 5.4, 3.6, GLASS);
      horn(pc, [[23, 46], [10, 47], [3, 42]], 4.4, 1.2, GLASS);
      // Where they broke, they still burn
      pc.disc(35, 8, 3, EMBER);
      pc.disc(35.5, 7.4, 1.6, HOT);
      pc.disc(9.6, 9.4, 2, EMBER);
      if (open) {
        // Jaw down, and the furnace
        limb(pc, [36, 54], [70, 69], 9, 4.6, DARK, { grain: 0 });
        plate(pc, [[34, 42], [80, 38], [74, 64], [40, 58]], [COAL, COAL, COAL, COAL, NIGHT], { grain: 0, light: 0.2 });
        lump(pc, 54, 53, 15, 7, [HOT, HOT, hex('#ffc24a'), EMBER, EMBER], { grain: 0, deg: 14 });
        lump(pc, 51, 52, 8, 4, [hex('#ffffff'), hex('#ffffff'), HOT, HOT, HOT], { grain: 0, deg: 14 });
        for (const [x, y] of [[54, 60], [61, 63], [68, 66], [73, 68]]) plate(pc, [[x - 2.5, y + 2], [x + 2.5, y + 3], [x + 1, y - 7]], BONE, { light: 0.8, edge: 1, grain: 0 });
      } else {
        limb(pc, [36, 52], [70, 54], 8, 5, DARK, { grain: 0 });
      }
      // Skull and a long snout, a little down when she is calm
      lump(pc, 36, 40, 18, 16, ASH, { grain: 0.03 });
      const up = open ? -5 : 0;
      limb(pc, [46, 40], [78, 43 + up], 12, 7.4, ASH, { grain: 0.03 });
      lump(pc, 80, 39 + up, 6, 5.4, ASH, { grain: 0 });
      // Ridge of glass on the snout
      for (const [x, y] of [[58, 29], [66, 31.5], [73, 33.5]]) plate(pc, [[x - 5, y + 3 + up * 0.7], [x - 2, y - 4 + up * 0.7], [x + 4, y + 3 + up * 0.7]], GLASS, { light: 0.7, edge: 1.4, grain: 0 });
      pc.disc(81, 38 + up, 1.8, open ? HOT : NIGHT);
      // Teeth of the upper jaw
      for (let i = 0; i < 6; i++) {
        const [x, y] = [48 + i * 6.4, 50 + up * (0.3 + i * 0.14)];
        const l = open ? (i % 2 ? 6 : 9) : 4;
        plate(pc, [[x - 2.4, y - 1], [x + 2.4, y - 1], [x + 0.6, y + l]], BONE, { light: 0.85, edge: 1, grain: 0 });
      }
      if (!open) for (const [x, y] of way([[38, 53], [48, 50.5], [66, 51], [84, 47]], 50)) pc.disc(x, y, 0.8, NIGHT);
      // Cheek: a frill of plates
      for (const [x, y, dx, dy] of [[26, 48, -9, 7], [30, 54, -5, 11]]) plate(pc, [[x - 4, y - 5], [x + 7, y - 2], [x + dx, y + dy]], DARK, { light: 0.6, edge: 2, grain: 0 });
      // The gentle eye is far, and the empty one burns, near: here both are seen
      crack(pc, [[30, 30], [34, 37], [29, 43], [33, 49]], true);
      const [ex, ey] = [47, 37];
      pc.disc(ex, ey, 7, NIGHT);
      if (open) {
        flame(pc, ex, ey + 2, 6.4, 27, -13);
        pc.disc(ex + 1, ey + 1.4, 3.6, HOT);
        pc.disc(ex + 1.5, ey + 1.4, 1.8, hex('#ffffff'));
        limb(pc, [ex + 2, ey - 8], [ex + 10, ey - 1], 2.4, 2, DARK, { grain: 0 });
      } else {
        flame(pc, ex, ey + 2.4, 4.6, 15, -7);
        pc.disc(ex + 0.5, ey + 2, 2.2, HOT);
      }
      // The other one, on the far side of the snout
      const [fx, fy] = [64, 33 + up * 0.6];
      lump(pc, fx, fy, 7.4, 6.8, ASH, { grain: 0 });
      pc.disc(fx, fy, 5.6, NIGHT);
      pc.disc(fx + 0.4, fy + 0.4, 4.6, open ? HOT : hex('#8ff0e0'));
      pc.rect(fx, Math.round(fy) - 2, 2, 5, NIGHT);
      if (!open) {
        pc.rect(fx + 2, Math.round(fy) - 2, 1, 2, hex('#ffffff'));
        // A lid that is tired, and a tear of light
        limb(pc, [fx - 5, fy - 1], [fx + 5, fy - 4], 1.8, 1.8, DARK, { grain: 0 });
        limb(pc, [fx + 1, fy + 6], [fx + 2, fy + 12], 1, 1.8, [HOT, HOT, EMBER, EMBER, EMBER], { grain: 0 });
      } else limb(pc, [fx - 4, fy - 6], [fx + 6, fy - 2], 2, 1.6, DARK, { grain: 0 });
      pc.outline(INK);
      for (let y = 46; y < 78; y++) for (let x = 14; x < 42; x++) if (y > 54 && pc.get(x, y)[0] === INK[0] && pc.get(x, y)[2] === INK[2]) pc.clear(x, y);
    },
  },
  mouth: [68, 54],
  back: {
    w: 130,
    h: 116,
    frames: 1,
    pivot: [66, 100],
    at: [54, 80],
    sway: 3,
    paint: (pc) => {
      const wing = (root: Pt, tips: Pt[], hollow: Pt[], tones: Clay, seed: number) => {
        // The skin, that is smoke and has holes with a burning border
        const edge: Pt[] = [root];
        tips.forEach((p, i) => { edge.push(p); if (hollow[i]) edge.push(hollow[i]); });
        plate(pc, edge, tones, { light: 0.36, edge: 2, grain: 0 });
        const xs = edge.map((p) => p[0]);
        const ys = edge.map((p) => p[1]);
        const [x0, y0] = [Math.min(...xs), Math.min(...ys)];
        const [w, h] = [Math.max(...xs) - x0 + 1, Math.max(...ys) - y0 + 1];
        const gone: Pt[] = [];
        stain(pc, x0, y0, w, h, (x, y) => {
          const far = Math.hypot(x - root[0], y - root[1]) / 74;
          const v = noise2(x / 9, y / 9, seed) + far * 0.26;
          if (v > 1.03) gone.push([x, y]);
          return v > 1.03 ? null : v > 0.98 ? HOT : v > 0.93 ? EMBER : v > 0.88 ? COAL : v < 0.42 ? tones[4] : null;
        });
        for (const [x, y] of gone) pc.clear(x, y);
        tips.forEach((p, i) => horn(pc, [root, [(root[0] + p[0]) / 2 + (i ? 0 : 5), (root[1] + p[1]) / 2 - 5], p], i ? 2.6 : 4.4, 1.3, DARK, 8));
      };
      wing([84, 72], [[112, 14], [127, 40], [124, 66]], [[114, 36], [114, 58], [98, 80]], SMOKE, 8);
      wing([56, 66], [[32, 3], [7, 16], [2, 44], [10, 72]], [[23, 19], [13, 38], [16, 60], [40, 82]], SMOKE, 5);
      // Tail
      horn(pc, [[40, 92], [20, 98], [8, 90], [6, 78]], 9, 1.6, DARK, 14);
      crack(pc, [[34, 94], [22, 98], [12, 92]]);
      pc.outline(INK);
      for (let i = 0; i < 9; i++) pc.disc(4 + hash2(i, 1, 2) * 18 + (i % 3 === 0 ? 40 : 0), 4 + hash2(i, 2, 2) * 9, 1.2, i % 2 ? EMBER : HOT);
    },
  },
  arms: {
    near: [100, 50],
    far: [40, 50],
    upper: {
      w: 32,
      h: 48,
      frames: 1,
      pivot: [16, 12],
      tip: [16, 37],
      paint: (pc) => {
        limb(pc, [16, 12], [16, 37], 10.4, 7.6, ASH, { grain: 0.03 });
        plate(pc, [[6, 6], [16, 2], [26, 7], [24, 20], [15, 25], [7, 18]], GLASS, { light: 0.55, edge: 2.4, grain: 0 });
        crack(pc, [[13, 27], [18, 32], [14, 39]], true);
        pc.outline(INK);
      },
    },
    fore: {
      w: 30,
      h: 48,
      frames: 1,
      pivot: [16, 10],
      tip: [16, 37],
      paint: (pc) => {
        plate(pc, [[10, 4], [1, 2], [8, 16]], GLASS, { light: 0.6, edge: 1.4, grain: 0 });
        limb(pc, [16, 10], [16, 37], 7.8, 6.4, ASH, { grain: 0.03 });
        crack(pc, [[17, 13], [13, 20], [18, 27], [14, 35]], true);
        pc.outline(INK);
      },
    },
    hand: {
      w: 46,
      h: 38,
      frames: 2,
      pivot: [22, 9],
      paint: (pc, n) => {
        lump(pc, 22, 11, 9.4, 8, ASH, { grain: 0 });
        for (const [x0, x1, x2, y] of [[15, 9, 7, 30], [22, 21, 21, 34], [29, 33, 36, 30]]) {
          limb(pc, [x0, 13], [x1, 22], 4.6, 3.8, ASH, { grain: 0 });
          horn(pc, [[x1, 21], [x2, y - 4], [x2 + 1.5, y]], 3.4, 0.8, n ? FIRE : GLASS, 6);
        }
        crack(pc, [[18, 8], [23, 13], [21, 18]], n === 1);
        pc.outline(INK);
      },
    },
    rest: [[18, 40], [-26, 34]],
  },
  strikes: 'arm',
  shot: {
    w: 36,
    h: 38,
    frames: 2,
    pivot: [18, 20],
    paint: (pc, n) => {
      flame(pc, 18, 24, 12, 22, n ? 5 : -5);
      lump(pc, 18, 25, 9, 9, DARK, { bumps: 1.4, size: 4 });
      crack(pc, [[13, 21], [18, 25 + n], [15, 31]], true);
      pc.outline(INK);
    },
  },
};
