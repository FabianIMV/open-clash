// The Peacock of Mirrors: silver and teal, on a heap of the mirrors that it did not like. Every feather of
// its fan ends in another one, and in all of them it is the most beautiful thing in the world.

import { hex, mix, type PixelCanvas, type RGBA } from '../pixels';
import { chain, clay, INK, inside, limb, lump, plate, type Clay, type GiantArt, type Pt } from './kit';

const TEAL: Clay = clay(hex('#c2fff2'), hex('#17b3b4'), hex('#0b2c62'));
const DEEP: Clay = clay(hex('#46b4d8'), hex('#175a96'), hex('#0b1a4a'));
const SILVER: Clay = clay(hex('#ffffff'), hex('#c2cdee'), hex('#535a9c'));
const PINK: Clay = clay(hex('#ffe0f3'), hex('#ff5fb2'), hex('#7a1770'));
const BEAK: Clay = clay(hex('#fff4d0'), hex('#ffc062'), hex('#a03c62'));
const FIRE: Clay = [hex('#ffffff'), hex('#ffffff'), hex('#ffd0ec'), hex('#ff7cc4'), hex('#ff4fa8')];
const BLACK: Clay = [INK, INK, INK, INK, INK];
const WHITE = hex('#ffffff');
const NIGHT = hex('#1a1040');

const along = (a: Pt, b: Pt, c: Pt, d: Pt, t: number): Pt => {
  const k = 1 - t;
  const f = (n: 0 | 1) => k ** 3 * a[n] + 3 * k * k * t * b[n] + 3 * k * t * t * c[n] + t ** 3 * d[n];
  return [f(0), f(1)];
};

/** A small round feather over what is painted: a bright edge, and dark under it. */
function scale(pc: PixelCanvas, cx: number, cy: number, r: number, c: Clay): void {
  for (let y = Math.floor(cy - r * 0.6); y <= cy + r + 1; y++) {
    for (let x = Math.floor(cx - r); x <= cx + r; x++) {
      if (pc.alpha(x, y) === 0) continue;
      const d = Math.hypot(x + 0.5 - cx, (y + 0.5 - cy) * (y < cy ? 1.6 : 0.92));
      if (d > r) continue;
      pc.set(x, y, d > r - 1 && y > cy ? c[4] : d > r - 2.3 && y > cy ? c[0] : y < cy ? c[3] : c[2]);
    }
  }
}

/** A feather as a blade of glass: one face in the light, and the other in the dark. */
function blade(pc: PixelCanvas, a: Pt, b: Pt, w: number, c: Clay, tip?: Clay): void {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [ux, uy] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  const up = -uy * 0.5 - ux * 0.8 > 0 ? 1 : -1;
  for (let i = 0; i <= l * 1.5; i++) {
    const t = i / (l * 1.5);
    const r = w * (t < 0.7 ? 0.5 + 0.5 * (t / 0.7) : 1 - ((t - 0.7) / 0.3) ** 1.6);
    const k = tip && t > 0.74 ? tip : c;
    for (let s = -r; s <= r; s += 0.6) {
      pc.set(Math.round(a[0] + ux * l * t - uy * s), Math.round(a[1] + uy * l * t + ux * s), Math.abs(s) < 0.7 ? k[0] : Math.abs(s) > r - 1 ? k[4] : s * up > 0 ? k[1] : k[2]);
    }
  }
}

/** An oval mirror, turned `deg`, with a slanted shine. */
function mirror(pc: PixelCanvas, cx: number, cy: number, rx: number, ry: number, deg: number, c: Clay): void {
  const [ca, sa] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
  const R = Math.max(rx, ry) + 2;
  for (let y = Math.floor(cy - R); y <= cy + R; y++) {
    for (let x = Math.floor(cx - R); x <= cx + R; x++) {
      const [dx, dy] = [x + 0.5 - cx, y + 0.5 - cy];
      const d = Math.hypot((dx * ca + dy * sa) / rx, (-dx * sa + dy * ca) / ry);
      const px = (d - 1) * Math.min(rx, ry);
      if (px > 1.2) continue;
      const s = dx + dy;
      pc.set(x, y, px > 0 ? INK : px > -1.9 ? SILVER[dx - dy > 0 ? 0 : 2] : px > -2.7 ? c[4] : Math.abs(s + 1.5) < 1.6 || Math.abs(s - 3.5) < 0.8 ? WHITE : s < 0 ? c[1] : c[2]);
    }
  }
}

/** A piece of a broken mirror. */
const shard = (pc: PixelCanvas, pts: Pt[], c: Clay, light: number) => {
  plate(pc, pts, c, { light, edge: 1.3, grain: 0 });
  const [a, b] = [pts[0], pts[Math.floor(pts.length / 2)]];
  for (let k = 0.25; k < 0.75; k += 0.03) pc.set(Math.round(a[0] + (b[0] - a[0]) * k + 3), Math.round(a[1] + (b[1] - a[1]) * k), WHITE);
};

export const ORIEL: GiantArt = {
  tones: ['#ffffff', '#ffd0ec', '#ff7cc4', '#35c8c8', '#16306e'],
  body: {
    w: 116,
    h: 82,
    frames: 1,
    pivot: [58, 80],
    paint: (pc) => {
      // The tallest pieces of the heap are behind
      shard(pc, [[14, 48], [28, 62], [30, 82], [10, 82]], DEEP, 0.6);
      shard(pc, [[102, 44], [108, 60], [106, 82], [84, 82], [88, 62]], PINK, 0.5);
      // Rump and chest
      lump(pc, 44, 46, 27, 23, DEEP, { deg: 20, grain: 0 });
      lump(pc, 62, 38, 28, 31, TEAL, { deg: -14, grain: 0 });
      for (let row = 5; row >= 0; row--) {
        for (let x = 22 + (row & 1) * 5; x < 92; x += 10) {
          const y = 12 + row * 8;
          scale(pc, x, y, 7, x < 40 ? DEEP : row < 1 ? SILVER : TEAL);
        }
      }
      // A jewel that it gave itself
      for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        pc.disc(42 + t * 44, 24 + Math.sin(t * 3.14) * 11, 2.8, INK);
        pc.disc(42 + t * 44, 24 + Math.sin(t * 3.14) * 11, 1.9, SILVER[i & 1 ? 0 : 1]);
      }
      mirror(pc, 65, 41, 7, 8.5, 0, PINK);
      // Legs, and claws that hold the glass
      for (const x of [44, 72]) {
        limb(pc, [x, 60], [x, 70], 3.4, 2.6, BEAK, { grain: 0 });
        for (const d of [-7, 1, 8]) limb(pc, [x, 69], [x + d, 74], 2.4, 1.4, BEAK, { grain: 0 });
      }
      // The heap
      shard(pc, [[2, 82], [8, 64], [24, 70], [34, 82]], SILVER, 0.62);
      shard(pc, [[24, 82], [30, 72], [54, 73], [60, 82]], TEAL, 0.66);
      shard(pc, [[52, 82], [56, 74], [82, 72], [90, 82]], SILVER, 0.7);
      shard(pc, [[80, 82], [92, 66], [110, 70], [114, 82]], TEAL, 0.6);
      shard(pc, [[40, 82], [46, 76], [52, 82]], PINK, 0.6);
      pc.outline(INK);
    },
  },
  neck: [64, 26],
  head: {
    w: 90,
    h: 84,
    frames: 2,
    pivot: [28, 72],
    paint: (pc, n) => {
      const [hx, hy] = n ? [44, 34] : [40, 32];
      // Crown: needles of glass, each one with its bead
      for (let i = 0; i < 7; i++) {
        const a = ((n ? -196 : -178) + i * (n ? 21 : 17)) * (Math.PI / 180);
        const l = (n ? 30 : 27) - Math.abs(i - 3) * 1.4;
        const e: Pt = [hx - 3 + Math.cos(a) * l, hy - 3 + Math.sin(a) * l];
        limb(pc, [hx - 3 + Math.cos(a) * 9, hy - 3 + Math.sin(a) * 9], e, 2.2, 1, i & 1 ? PINK : SILVER, { grain: 0 });
        pc.disc(e[0], e[1], 3.2, INK);
        pc.disc(e[0], e[1], 2.4, i & 1 ? PINK[1] : TEAL[1]);
        pc.set(Math.round(e[0]), Math.round(e[1]) - 1, WHITE);
      }
      // The neck: an S
      const s: [Pt, Pt, Pt, Pt] = n ? [[24, 67], [54, 66], [14, 54], [hx - 3, hy + 4]] : [[24, 67], [60, 60], [8, 52], [hx, hy + 2]];
      const pts = Array.from({ length: 11 }, (_, i) => along(...s, i / 10));
      const radii = pts.map((_, i) => 15 - i * 0.62);
      chain(pc, pts, radii, TEAL, { grain: 0 });
      for (let i = 0; i < 10; i++) {
        const [x, y] = pts[i];
        for (const d of i & 1 ? [-9, 0, 9] : [-5, 5]) scale(pc, x + d, y, 6, i > 7 ? SILVER : i & 1 ? TEAL : DEEP);
      }
      lump(pc, hx, hy, 13, 12, TEAL, { grain: 0 });
      // The beak: a dagger, or the door of a furnace
      if (n) {
        const hole: Pt[] = [[hx + 4, hy - 2], [hx + 34, hy - 12], [hx + 32, hy + 22], [hx + 4, hy + 13]];
        for (let y = hy - 14; y < hy + 24; y++) for (let x = hx + 2; x < hx + 36; x++) if (inside(hole, x, y)) {
          const d = Math.hypot((x - hx - 18) / 15, (y - hy - 5) / 12);
          pc.set(x, y, d < 0.5 ? WHITE : d < 0.75 ? FIRE[2] : d < 1 ? FIRE[3] : hex('#8a1470'));
        }
        plate(pc, [[hx + 4, hy - 13], [hx + 20, hy - 19], [hx + 34, hy - 18], [hx + 41, hy - 8], [hx + 38, hy + 1], [hx + 31, hy - 7], [hx + 18, hy - 5], [hx + 4, hy + 2]], BEAK, { light: 0.66, edge: 2.2, grain: 0 });
        plate(pc, [[hx + 2, hy + 8], [hx + 16, hy + 16], [hx + 34, hy + 19], [hx + 24, hy + 25], [hx + 8, hy + 21]], BEAK, { light: 0.5, edge: 1.8, grain: 0 });
      } else {
        plate(pc, [[hx + 6, hy + 5], [hx + 27, hy + 9], [hx + 18, hy + 14], [hx + 6, hy + 13]], BEAK, { light: 0.38, edge: 1.6, grain: 0 });
        plate(pc, [[hx + 5, hy - 7], [hx + 20, hy - 6], [hx + 32, hy + 3], [hx + 38, hy + 15], [hx + 27, hy + 9], [hx + 5, hy + 7]], BEAK, { light: 0.68, edge: 2.2, grain: 0 });
        pc.line(hx + 8, hy + 7, hx + 28, hy + 9, BEAK[4]);
      }
      // A mask of porcelain, that ends in points
      const mask: Pt[] = [[hx - 20, hy - 12], [hx - 6, hy - 10], [hx + 5, hy - 15], [hx + 15, hy - 8], [hx + 12, hy + 3], [hx + 6, hy + 11], [hx + 2, hy + 21], [hx - 5, hy + 10], [hx - 12, hy + 2]];
      plate(pc, mask, SILVER, { light: 0.95, edge: 2, grain: 0 });
      // Its eye does not look at you: it looks at itself in you
      const eye: Pt[] = n
        ? [[hx - 11, hy - 8], [hx + 2, hy - 6], [hx + 11, hy], [hx + 5, hy + 6], [hx - 4, hy + 5]]
        : [[hx - 12, hy - 7], [hx, hy - 6], [hx + 10, hy + 1], [hx + 3, hy + 5], [hx - 5, hy + 3]];
      plate(pc, eye.map(([x, y]): Pt => [hx + (x - hx) * 1.2, hy + (y - hy) * 1.25]), BLACK, { grain: 0 });
      plate(pc, eye, n ? [PINK[2], PINK[2], PINK[2], PINK[2], PINK[3]] : [PINK[1], PINK[2], PINK[2], PINK[3], PINK[3]], { light: 0.6, edge: 1.4, grain: 0 });
      if (n) {
        pc.disc(hx + 1, hy, 4.2, PINK[0]);
        pc.disc(hx + 1, hy, 3, WHITE);
      } else {
        pc.disc(hx + 2, hy - 0.4, 3, NIGHT);
        pc.rect(hx + 2, hy - 3, 2, 2, WHITE);
        // A lid that is tired of everybody
        plate(pc, [[hx - 14, hy - 9], [hx, hy - 9], [hx + 12, hy], [hx - 1, hy - 3]], TEAL, { light: 0.6, edge: 1, grain: 0 });
      }
      pc.disc(hx + 2, hy + 14, 1.8, PINK[2]);
      pc.outline(INK);
    },
  },
  mouth: [66, 40],
  // The fan: a mirror at the end of every feather
  back: {
    w: 134,
    h: 116,
    frames: 1,
    pivot: [67, 104],
    at: [56, 57],
    sway: 2,
    paint: (pc) => {
      const ring = (count: number, rx: number, ry: number, from: number, r: number) => {
        const list = Array.from({ length: count }, (_, i) => i).sort((a, b) => Math.abs(b - (count - 1) / 2) - Math.abs(a - (count - 1) / 2));
        for (const i of list) {
          const a = (from + (i * (-180 - 2 * from)) / (count - 1)) * (Math.PI / 180);
          const p: Pt = [67 + Math.cos(a) * rx, 100 + Math.sin(a) * ry];
          const deg = (Math.atan2(p[1] - 104, p[0] - 67) * 180) / Math.PI + 90;
          limb(pc, [67, 104], p, 2, r + 4.4, BLACK, { grain: 0 });
          limb(pc, [67, 104], p, 1.4, r + 3.4, i & 1 ? DEEP : TEAL, { grain: 0 });
          pc.line(67, 104, p[0], p[1], SILVER[0]);
          mirror(pc, p[0], p[1], r, r * 1.3, deg, i & 1 ? PINK : TEAL);
        }
      };
      ring(11, 52, 84, 0, 7.6);
      ring(8, 32, 55, -6, 5.6);
      pc.outline(INK);
    },
  },
  arms: {
    near: [42, 34],
    far: [84, 32],
    upper: {
      w: 34,
      h: 46,
      frames: 1,
      pivot: [18, 13],
      tip: [18, 35],
      paint: (pc) => {
        limb(pc, [18, 13], [18, 34], 11.6, 8.6, SILVER, { grain: 0 });
        for (const [x, y] of [[11, 31], [19, 33], [26, 30], [14, 22], [23, 22], [10, 13], [18, 13], [26, 13]]) scale(pc, x, y, 6.4, y > 28 ? TEAL : SILVER);
        pc.outline(INK);
      },
    },
    fore: {
      w: 46,
      h: 56,
      frames: 1,
      pivot: [31, 10],
      tip: [31, 40],
      paint: (pc) => {
        for (let i = 0; i < 4; i++) blade(pc, [31, 11 + i * 8], [7 + i * 3, 27 + i * 8], 4.6, i & 1 ? DEEP : TEAL, SILVER);
        limb(pc, [31, 10], [31, 41], 8, 6.6, SILVER, { grain: 0 });
        for (let i = 0; i < 4; i++) scale(pc, 31, 11 + i * 8.4, 6.8, i & 1 ? SILVER : TEAL);
        pc.outline(INK);
      },
    },
    hand: {
      w: 62,
      h: 56,
      frames: 2,
      pivot: [32, 10],
      paint: (pc, n) => {
        // Five long blades
        for (const i of [0, 4, 1, 3, 2]) {
          const a = (92 + (i - 1.5) * (n ? 20 : 13)) * (Math.PI / 180);
          const l = 42 - Math.abs(i - 1.6) * 3;
          blade(pc, [32, 11], [32 + Math.cos(a) * l, 11 + Math.sin(a) * l], 5.2, n ? SILVER : i & 1 ? DEEP : TEAL, n ? FIRE : PINK);
        }
        lump(pc, 32, 11, 8, 8, SILVER, { grain: 0 });
        mirror(pc, 32, 12, 4.6, 5.4, 0, PINK);
        pc.outline(INK);
      },
    },
    rest: [[-34, 24], [26, 14]],
  },
  strikes: 'arm',
  shot: {
    w: 36,
    h: 40,
    frames: 2,
    pivot: [18, 20],
    paint: (pc, n) => {
      blade(pc, [18, 4], [18, 24], 4, TEAL);
      mirror(pc, 18, 25, 9, 11, 0, n ? PINK : TEAL);
      pc.outline(mix(INK, NIGHT, 0.5) as RGBA);
    },
  },
};
