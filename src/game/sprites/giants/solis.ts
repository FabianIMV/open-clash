// The Giant of Boiling Glass: a figure blown in amber glass over a brass tripod. A small sun boils in
// the flask of its belly, and it breathes it out through the bent spout of its head, an alembic.

import { hex, mix, type PixelCanvas, type RGBA } from '../pixels';
import { chain, clay, INK, limb, lump, plate, stain, type Clay, type GiantArt, type Pt } from './kit';

const BRASS: Clay = clay(hex('#fff0a8'), hex('#d99a2e'), hex('#5e2c1c'));
const TUBE: Clay = clay(hex('#ffe9b0'), hex('#e8752a'), hex('#6a1d3c'));
const COAL: Clay = clay(hex('#7a5a78'), hex('#3a2440'), hex('#180e22'));
const HOT: RGBA[] = ['#fffef0', '#ffec8a', '#ffb52e', '#f2701c', '#b8311f'].map((c) => hex(c));
const SMOKE = hex('#3d1648');
const DEEP = hex('#7c2340');
const RIM = hex('#ffd98a');
const WHITE = hex('#fffdf0');

/** A blown bubble: a bright rim, a dark inner wall, violet air above and boiling glass below `level`. */
function bubble(pc: PixelCanvas, cx: number, cy: number, rx: number, ry: number, level: number, heat = 0): void {
  for (let y = Math.max(0, Math.floor(cy - ry)); y <= cy + ry; y++) {
    for (let x = Math.max(0, Math.floor(cx - rx)); x <= cx + rx; x++) {
      const u = (x + 0.5 - cx) / rx;
      const v = (y + 0.5 - cy) / ry;
      const d = Math.hypot(u, v);
      if (d > 1) continue;
      const wave = level + Math.sin(x * 0.32) * 1.5 + Math.sin(x * 0.75 + 1) * 0.8;
      let c: RGBA;
      if (y < wave) c = d > 0.8 ? DEEP : heat ? mix(DEEP, HOT[3], heat) : SMOKE;
      else if (y < wave + 2) c = HOT[1];
      else {
        const k = (y - wave) / (cy + ry - level);
        c = k + d * 0.3 > 1.02 ? DEEP : k + d * 0.3 > 0.78 ? HOT[4] : k + d * 0.3 > 0.46 ? HOT[3] : mix(HOT[2], HOT[3], 0.45);
      }
      if (d > 0.93) c = u - v > -0.2 ? RIM : hex('#c4602c');
      pc.set(x, y, c);
    }
  }
}

/** The shine of a window on the glass, along its upper left side. */
function shine(pc: PixelCanvas, cx: number, cy: number, rx: number, ry: number, a: number, b: number, thick: number): void {
  for (let t = a; t < b; t += 0.02) {
    const w = thick * Math.sin(((t - a) / (b - a)) * Math.PI);
    for (let k = 0; k < w; k += 0.7) pc.set(Math.round(cx + Math.cos(t) * (rx - k)), Math.round(cy + Math.sin(t) * (ry - k)), WHITE);
  }
}

/** A glass tube that hangs down, as wide as `r(t)`: violet air at the sides, boiling glass that runs inside. */
function tube(pc: PixelCanvas, cx: number, y0: number, y1: number, r: (t: number) => number, full = 0.5): void {
  for (let y = y0; y <= y1; y++) {
    const w = r((y - y0) / (y1 - y0));
    const core = w * full + Math.sin(y * 0.5) * 1.1;
    for (let x = Math.floor(cx - w); x < cx + w; x++) {
      const u = x + 0.5 - cx;
      const a = Math.abs(u - 0.6);
      pc.set(x, y, Math.abs(u) > w - 1.3 ? (u > 0 ? RIM : hex('#c4602c')) : a < core * 0.45 ? HOT[1] : a < core * 0.8 ? HOT[2] : a < core ? HOT[4] : SMOKE);
    }
    if (w > 4.5 && (y - y0) % 40 > 6 && (y - y0) % 40 < 24) pc.rect(cx - w + 2, y, w > 8 ? 2 : 1, 1, WHITE);
  }
}

const flat = (c: RGBA): Clay => [c, c, c, c, c];

/** A bent pipe of glass, with its own line so that it stands out over the rest. */
function pipe(pc: PixelCanvas, pts: Pt[], radii: number[], air: RGBA = SMOKE): void {
  const pass = (c: RGBA, k: number, add: number, dx = 0, dy = 0) => chain(pc, pts.map(([x, y]): Pt => [x + dx, y + dy]), radii.map((r) => r * k + add), flat(c), { grain: 0 });
  pass(INK, 1, 1.2);
  pass(hex('#c4602c'), 1, 0);
  pass(RIM, 1, -0.8, 0.5, -0.5);
  pass(air, 1, -1.5);
  pass(HOT[3], 0.62, 0, 0, 0.4);
  pass(HOT[1], 0.34, 0, 0, 0.4);
}

/** A small sun: rays that curl, and a boiling face with no face. */
function sun(pc: PixelCanvas, cx: number, cy: number, r: number): void {
  const R = r * 1.75;
  for (let y = Math.floor(cy - R); y <= cy + R; y++) {
    for (let x = Math.floor(cx - R); x <= cx + R; x++) {
      const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy) / r;
      const a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx) + d * 0.5;
      const ray = 1.28 + 0.44 * Math.max(0, Math.cos(a * 9)) ** 0.7;
      if (d > ray) continue;
      pc.set(x, y, HOT[d < 0.72 ? 0 : d < 1 ? 1 : d < 1.18 ? 2 : 3]);
    }
  }
}

/** A valve: a wheel of brass. */
function valve(pc: PixelCanvas, x: number, y: number, r: number): void {
  lump(pc, x, y, r, r, BRASS, { grain: 0 });
  pc.disc(x, y, r - 2.6, BRASS[4]);
  pc.rect(x - r + 1, y - 1, r * 2 - 2, 2, BRASS[1]);
  pc.rect(x - 1, y - r + 1, 2, r * 2 - 2, BRASS[1]);
  pc.disc(x, y, 1.6, HOT[0]);
}

const collar = (pc: PixelCanvas, x0: number, x1: number, y: number, r: number): void => limb(pc, [x0, y], [x1, y], r, r, BRASS, { grain: 0 });

export const SOLIS: GiantArt = {
  tones: ['#fffef0', '#ffec8a', '#ffb52e', '#f2701c', '#7c2340'],
  body: {
    w: 116,
    h: 92,
    frames: 1,
    pivot: [58, 90],
    paint: (pc) => {
      // Embers, and the far leg of the tripod
      lump(pc, 58, 91, 46, 9, COAL, { bumps: 3, size: 7, seed: 5, grain: 0.2 });
      stain(pc, 10, 80, 96, 12, (x, y) => ((x * 3 + y * 5) % 17 < 4 ? HOT[2] : (x * 5 + y * 3) % 13 < 3 ? HOT[4] : null));
      // The flask
      bubble(pc, 58, 50, 40, 33, 44);
      sun(pc, 50, 45, 12);
      for (const [x, y, r] of [[26, 56, 2.4], [34, 68, 3], [80, 52, 2], [88, 60, 2.6], [70, 64, 2]]) {
        pc.disc(x, y, r, HOT[1]);
        pc.disc(x, y + 0.6, r - 1.2, HOT[2]);
      }
      shine(pc, 58, 50, 35, 28, 3.35, 4.35, 5);
      shine(pc, 58, 50, 35, 28, 0.1, 0.7, 2.4);
      // The tripod holds it with a ring
      for (const [a, b, c] of [[[24, 66], [14, 78], [20, 89]], [[92, 66], [102, 78], [96, 89]]] as Pt[][]) {
        chain(pc, [a, b, c], [4, 4.4, 3.4], BRASS, { grain: 0 });
        lump(pc, c[0], 88, 7, 3.6, BRASS, { grain: 0 });
      }
      chain(pc, [[22, 65], [38, 76], [58, 80], [78, 76], [94, 65]], [3.6, 3.6, 3.6, 3.6, 3.6], BRASS, { grain: 0 });
      // The shoulders: a yoke of pipes and two sockets
      chain(pc, [[19, 37], [34, 23], [58, 17], [82, 23], [97, 37]], [6, 5.4, 6, 5.4, 6], BRASS, { grain: 0 });
      lump(pc, 19, 37, 10, 10, BRASS, { grain: 0 });
      lump(pc, 97, 37, 10, 10, BRASS, { grain: 0 });
      // The neck of the flask
      plate(pc, [[42, 6], [76, 6], [80, 22], [38, 22]], TUBE, { light: 0.6, grain: 0 });
      collar(pc, 42, 76, 7, 4);
      collar(pc, 38, 80, 21, 4.4);
      valve(pc, 80, 33, 6.4);
      pc.outline(INK);
    },
  },
  neck: [57, 19],
  head: {
    w: 78,
    h: 57,
    frames: 2,
    pivot: [27, 50],
    paint: (pc, n) => {
      // The dome, with its crown of brass
      bubble(pc, 27, 28, 24, 21, n ? 27 : 39);
      if (n) for (const [x, y, r] of [[12, 34, 2.4], [20, 40, 2], [30, 38, 2.6]]) pc.disc(x, y, r, HOT[1]);
      plate(pc, [[12, 14], [19, 7], [35, 7], [42, 14]], BRASS, { light: 0.6, grain: 0 });
      collar(pc, 19, 35, 5.4, 2.6);
      collar(pc, 12, 42, 48, 5.4);
      shine(pc, 27, 28, 20, 17, 2.8, 3.8, 4);
      // Eyes behind the glass, that look forward
      for (const [x, r] of [[20, 6], [38, 6.4]]) {
        pc.disc(x, 24, r + 1.8, hex('#1c0726'));
        pc.disc(x, 24, r, n ? HOT[1] : HOT[2]);
        pc.disc(x + 1.5, 24.5, r - (n ? 1.4 : 2.6), HOT[0]);
      }
      // Lids of brass: half shut, or furious
      const lid = n ? [14, 21] : [17, 19];
      limb(pc, [11, lid[0]], [26, lid[1]], 3, 2.4, BRASS, { grain: 0 });
      limb(pc, [47, lid[0]], [33, lid[1]], 3, 2.4, BRASS, { grain: 0 });
      // The spout: bent and shut, or straight at the enemy with its bell open
      const pts: Pt[] = n ? [[33, 34], [46, 28], [60, 27]] : [[33, 36], [50, 30], [63, 34], [68, 48]];
      pipe(pc, pts, n ? [7.5, 7, 7] : [7.5, 6.6, 5.6, 4.4]);
      limb(pc, [40, n ? 25 : 28], [n ? 52 : 49, n ? 21 : 25], 1, 0.6, flat(WHITE), { grain: 0 });
      lump(pc, 33, n ? 34 : 36, 4.6, 9, BRASS, { grain: 0, deg: 16 });
      if (n) {
        plate(pc, [[56, 20], [70, 10], [75, 26], [70, 43], [56, 35]], BRASS, { light: 0.6, grain: 0 });
        lump(pc, 70, 26.5, 5.6, 14, [HOT[0], HOT[0], HOT[0], HOT[1], HOT[2]], { grain: 0 });
      } else collar(pc, 64, 72, 50, 2.8);
      pc.outline(INK);
    },
  },
  mouth: [70, 27],
  arms: {
    near: [97, 37],
    far: [19, 37],
    upper: {
      w: 26,
      h: 48,
      frames: 1,
      pivot: [13, 11],
      tip: [13, 39],
      paint: (pc) => {
        tube(pc, 13, 12, 44, () => 7.4, 0.55);
        lump(pc, 13, 11, 9.6, 9.6, BRASS, { grain: 0 });
        pc.disc(13, 11, 3, BRASS[4]);
        pc.disc(13, 11, 1.6, HOT[1]);
        pc.outline(INK);
      },
    },
    fore: {
      w: 32,
      h: 52,
      frames: 1,
      pivot: [16, 9],
      tip: [16, 44],
      paint: (pc) => {
        // A second flask, long and narrow
        tube(pc, 16, 10, 45, (t) => 5.5 + 7 * Math.sin(Math.min(1, t * 1.02) * Math.PI) ** 0.8, 0.62);
        lump(pc, 16, 9, 7.6, 7.6, BRASS, { grain: 0 });
        collar(pc, 10, 22, 44, 3.4);
        pc.outline(INK);
      },
    },
    hand: {
      w: 48,
      h: 45,
      frames: 2,
      pivot: [24, 6],
      paint: (pc, n) => {
        const f: Pt[][] = n
          ? [[[16, 17], [8, 26], [9, 35]], [[34, 16], [41, 24], [39, 34]], [[21, 22], [18, 31], [19, 37]], [[29, 22], [31, 31], [30, 37]]]
          : [[[16, 18], [11, 27], [14, 34]], [[33, 17], [38, 25], [34, 32]], [[21, 22], [19, 31], [22, 37]], [[28, 22], [29, 31], [28, 37]]];
        for (const p of f) {
          pipe(pc, p, n ? [4.4, 4, 2.6] : [4.6, 4.4, 3.6], n ? HOT[1] : SMOKE);
          if (n) chain(pc, p, [2.6, 2.4, 1.6], flat(HOT[0]), { grain: 0 });
          else lump(pc, p[1][0], p[1][1], 3.4, 2.2, BRASS, { grain: 0 });
        }
        bubble(pc, 24, 16, 12.5, 9.5, n ? 0 : 14);
        if (n) lump(pc, 24, 17, 9, 6.5, flat(HOT[0]), { grain: 0 });
        collar(pc, 17, 31, 6, 4);
        pc.rect(17, 13, 2, 6, WHITE);
        pc.outline(INK);
      },
    },
    rest: [[13, 50], [-12, 48]],
  },
  strikes: 'arm',
  shot: {
    w: 36,
    h: 40,
    frames: 2,
    pivot: [18, 20],
    paint: (pc, n) => {
      limb(pc, [18, 6], [18, 24], 3, 10, TUBE, { grain: 0 });
      lump(pc, 18, 26, 11, 11, [HOT[0], HOT[0], HOT[1], HOT[2], HOT[3]], { grain: 0 });
      pc.disc(n ? 21 : 15, 26, 3, HOT[2]);
      pc.outline(INK);
    },
  },
};
