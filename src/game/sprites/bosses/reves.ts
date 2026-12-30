// ============================================================================
// Reves, The Other Side: half of him is white and half is black, each one with
// the cut of the other, and gravity is turned around for his coat and his hair.
// ============================================================================

import { type BossArt, clamp, type FxArt, TAU, wrap } from '../art';
import { along, dark, lerp, RAD, type Colors } from '../kit';
import { hash2, hex, type RGBA } from '../pixels';
import { ramp, type Body, type Pt, type Ramp, type RigPainter } from '../rig';

const WHITE = hex('#ffffff');
const IVORY = hex('#f3ecdc');
const LILAC = hex('#dcb8ff');
const VIOLET = hex('#9a4dff');
const DEEP = hex('#4a2a90');
const INK = hex('#1c1330');

const long = (x: number, y: number) => Math.sqrt(x * x + y * y);

/** A flat ball. `limb` finds its light at every pixel, and a tail has too many of them for that. */
function dot(p: RigPainter, x: number, y: number, r: number, c: RGBA): void {
  for (let yy = Math.ceil(y - r); yy <= y + r; yy++) {
    const half = Math.sqrt(r * r - (yy - y) * (yy - y));
    for (let xx = Math.ceil(x - half); xx <= x + half; xx++) p.px(xx, yy, c);
  }
}

/** A coat tail that falls upwards: wide in the middle, with its lining in the other color. */
function coatTail(p: RigPainter, from: Pt, wind: Pt, z: number, tall: number, back: number, ph: number, cloth: Ramp, lining: Ramp): void {
  const n = Math.round(26 * Math.sqrt(z));
  const pts: Array<[x: number, y: number, r: number, bow: number]> = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push([
      from[0] - (Math.sin(t * 2.1) * back + wind[0] * 0.55 * t + Math.sin(t * 4.2 + ph) * 1.6 * t) * z,
      from[1] + (Math.sin(t * Math.PI) * 5 * (1 - t) - Math.pow(t, 1.35) * tall - wind[1] * 0.35 * t) * z,
      ((2.2 + Math.sin(Math.min(1, t * 1.5) * Math.PI * 0.5) * 3.8) * Math.pow(1 - t, 0.6) + 0.3) * z,
      Math.sin(t * Math.PI),
    ]);
  }
  const strip = (dx: number, dy: number, k: number, c: RGBA, to = 1) => {
    for (const [x, y, r, bow] of pts.slice(0, Math.ceil(pts.length * to))) dot(p, x + dx * r * bow, y + dy * r * bow, r * k, c);
  };
  // The lining shows on the side that looks at the body
  strip(0.62, 0.18, 0.86, lining[1]);
  strip(0.86, 0.1, 0.5, lining[2]);
  p.end();
  strip(0, 0, 0.9, cloth[0]);
  strip(-0.2, 0.05, 0.68, cloth[1]);
  strip(-0.52, 0.1, 0.2, cloth[2], 0.8);
  p.end();
}

/** The big coin, at any moment of its turn. One side is ivory and the other ink. */
function coin(p: RigPainter, at: Pt, r: number, turn: number, z: number, c: { light: Ramp; night: Ramp; rim: Ramp; mark: Ramp }): void {
  const cos = Math.cos(turn);
  const half = Math.max(1.3, Math.abs(cos) * r) * z;
  const R = r * z;
  const [face, sign] = cos > 0 ? [c.light, c.night] : [c.night, c.light];
  const thick = Math.sin(turn) * 1.6 * z;
  for (let y = -R; y <= R; y++) {
    for (let x = -half - Math.abs(thick); x <= half + Math.abs(thick); x++) {
      const d = long(x / half, y / R);
      if (d > 1) {
        if (long((x - thick) / half, y / R) <= 1) p.px(at[0] + x, at[1] + y, c.rim[0]);
        continue;
      }
      const u = x / half;
      const v = y / R;
      const ring = d > 1 - 1.5 / r;
      const eye = Math.abs(u) < 0.34 * (1 - (v / 0.62) ** 2) && Math.abs(v) < 0.62;
      const tone = ring ? c.rim[v < -0.35 ? 2 : v > 0.45 ? 0 : 1] : eye ? (Math.abs(u) < 0.12 && Math.abs(v) < 0.3 ? c.mark[2] : sign[1]) : face[u - v > 0.5 ? 2 : u - v < -0.7 ? 0 : 1];
      p.px(at[0] + x, at[1] + y, tone);
    }
  }
  p.end();
}

const kit: BossArt['kit'] = (c: Colors) => {
  // Where the coin is in its turn, for the hooks that are not told
  let turn = 0;
  const light = ramp(c.primary);
  const night = ramp(c.secondary);
  const violet = ramp(c.accent);
  const pale = ramp(c.hair);
  const money = { light, night, rim: ramp(c.metal), mark: pale };
  const body: Body = { legs: [12.5, 13], arms: [9, 9], legR: [0, 0, 0], armR: [3, 2.5, 2.2], torso: 15, waist: 4.2, chest: 6.6, shoulder: 5 };

  // The rig paints both sides with the same cloth, and his are different: it only does
  // the far arm, and the rest is painted here, over what it leaves
  const arm = (p: RigPainter, s: Pt, e: Pt, h: Pt, z: number, cloth: Ramp, cuff: Ramp, hand: Ramp) => {
    p.limb(s, e, 3 * z, 2.5 * z, cloth);
    p.end();
    p.limb(e, h, 2.5 * z, 2.2 * z, cloth);
    p.end();
    glove(p, e, h, z, cuff, hand);
  };
  const glove = (p: RigPainter, e: Pt, h: Pt, z: number, cuff: Ramp, hand: Ramp) => {
    p.limb(lerp(e, h, 0.5), lerp(e, h, 0.82), 2.8 * z, 3.4 * z, cuff);
    p.end();
    // Long fingers
    const a = Math.atan2(-(h[1] - e[1]), h[0] - e[0]) / RAD;
    p.ball(h, 2.3 * z, hand);
    for (const f of [-24, 8, 40]) p.limb(along(h, a + f, 1.4 * z), along(h, a + f * 0.7, 4.6 * z), 1.1 * z, 0.6 * z, hand);
    p.end();
  };
  const leg = (p: RigPainter, h: Pt, k: Pt, f: Pt, z: number, cloth: Ramp, shoe: Ramp, stripe: Ramp) => {
    p.limb(h, k, 3.9 * z, 3 * z, cloth);
    p.limb(k, f, 3 * z, 2.1 * z, cloth);
    p.limb(lerp(h, k, 0.25), k, 0.7 * z, 0.7 * z, stripe);
    p.limb(k, lerp(k, f, 0.8), 0.7 * z, 0.6 * z, stripe);
    p.end();
    const d = Math.hypot(f[0] - k[0], f[1] - k[1]) || 1;
    const [ux, uy] = [(f[0] - k[0]) / d, (f[1] - k[1]) / d];
    p.limb([f[0] - uy * 1.4 * z, f[1] + ux * 1.4 * z - z * 0.2], [f[0] + uy * 5 * z, f[1] - ux * 5 * z + 0.4 * z], 2.2 * z, 1.3 * z, shoe);
    p.end();
  };

  return {
    body,
    upper: night,
    fore: night,
    hand: night,
    handR: 2,
    thigh: light,
    shin: light,
    boot: light,
    bootR: 0,
    // Two halves, and a lapel where each one wears the other
    trunk: (u, v) => {
      const s = v - 0.12;
      if (u < 0.1) return violet;
      if (Math.abs(s) < 0.1 && u < 0.62) return pale;
      const lapel = u > 0.5 && Math.abs(s) < (u - 0.5) * 1.7;
      const button = Math.abs(Math.abs(s) - 0.4) < 0.13 && u < 0.56 && wrap(u * 6.4, 1) < 0.42;
      return s > 0 !== (lapel || button) ? light : night;
    },
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      turn = (ph * TAU) / 6;
      if (!pose.prop) coin(p, [b.neck[0] - 13 * z, b.neck[1] - 8 * z], 9, turn, z, money);
      const from: Pt = [b.hip[0] - 3 * z, b.hip[1] - 1 * z];
      coatTail(p, [from[0] + 3 * z, from[1]], [pose.wind[0] * 0.7, pose.wind[1]], z, 33, 16, ph + 2, light, night);
      coatTail(p, from, pose.wind, z, 22, 25, ph, night, violet);
    },
    over: (p, b) => {
      const z = b.zoom;
      leg(p, b.hipF, b.kneeF, b.footF, z, dark(light), dark(night), dark(night));
      leg(p, b.hipN, b.kneeN, b.footN, z, night, light, violet);
      // The skirt of the coat opens from the belt
      p.limb([b.hip[0] + 2.4 * z, b.hip[1]], lerp(b.hipF, b.kneeF, 0.5), 3.4 * z, 1.8 * z, light);
      p.end();
      p.limb([b.hip[0] - 2.2 * z, b.hip[1]], lerp(b.hipN, b.kneeN, 0.62), 3.8 * z, 2 * z, night);
      p.end();
      p.limb([b.hip[0] - 4 * z, b.hip[1] - 1.6 * z], [b.hip[0] + 4.6 * z, b.hip[1] - 1.6 * z], 1.3 * z, 1.3 * z, violet);
      p.end();
      // A collar that stands on its own
      p.limb([b.neck[0] - 3 * z, b.neck[1] + 2.4 * z], [b.neck[0] - 8.4 * z, b.neck[1] - 5 * z], 3 * z, 0.8 * z, light);
      p.end();
      p.limb([b.neck[0] + 3.4 * z, b.neck[1] + 2.4 * z], [b.neck[0] + 8 * z, b.neck[1] - 3 * z], 2.6 * z, 0.8 * z, night);
      p.end();
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      const [x, y] = b.handF;
      glove(p, b.elbowF, b.handF, z, light, light);
      if (pose.prop === 'palm') coin(p, [x + 2 * z, y - 10 * z], 7.4, turn, z, money);
      else if (pose.prop === 'under') coin(p, [x + 2 * z, y + 10 * z], 7.4, turn + 0.5, z, money);
      else if (pose.prop === 'shield') coin(p, [x + 3 * z, y + 2 * z], 12, 0.72, z, money);
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      if (pose.prop === 'disc') coin(p, along(b.handN, b.turn(pose.weapon), 8 * z), 9.4, turn % 2 ? 0.4 : 2.7, z, money);
      arm(p, b.shoulderN, b.elbowN, b.handN, z, light, night, night);
      p.ball([b.shoulderN[0] - 0.6 * z, b.shoulderN[1] - 0.2 * z], 3.1 * z, light);
      p.end();
      p.limb(lerp(b.shoulderN, b.elbowN, 0.5), lerp(b.shoulderN, b.elbowN, 0.72), 1.4 * z, 1.4 * z, violet);
      p.end();
    },
  };
};

const HEAD: BossArt['head'] = {
  calm: [
    '...........q..........',
    '..........pq..........',
    '.........ppqq.........',
    '.........ppqqq........',
    '........pppaqqq.......',
    '.......ppppaqqqq......',
    '......pPpppaqqqqq.....',
    '.....ppPppaqqeqqq.....',
    '....ppPpppaqeqqqqq....',
    '...qppPppqawqqqqqqq...',
    '..qqqqqqqqawwqqwqqqq..',
    '..qqwwwqqqawwwwwwwqq..',
    '..qwwqwwqqawwkkkkkww..',
    '.qqwqqqwqqawwwkjjkww..',
    '.qqqqqqqqqawwwwawwwww.',
    'qwwqqqqqwwaPwwwawwwwww',
    '.qwwqqqwwqaPwwwwawwP..',
    '..qwwwwwqqaPwwwwwwww..',
    '..qqwwwqqqaPPwwkkkw...',
    '...qqqqqqqaPPPwwww....',
    '....qqqqqQaPPPPPP.....',
    '......qqQQaPPPP.......',
    '.......qQQaPPP........',
  ],
  // When the one ahead opens its mouth, the one behind stops smiling
  shout: { 12: '..qwwwwwqqawwkkkkkww..', 13: '.qqwjjjwqqawwkjjjkww..', 14: '.qqqwwwqqqawwwwawwwww.', 15: 'qqqqqqqqqqaPwwwawwwwww', 16: '.qqqqqqqqqaPwwwwawwP..', 17: '..qwwwwwqqaPwwkkkkkw..', 18: '..qqqqqqqqaPPwkrrrk...', 19: '...qqqqqqqaPPPkkkk....' },
  hurt: { 12: '..qwwqwwqqawwkwwwkww..', 13: '.qqwqqqwqqawwwkkkwww..', 15: 'wwwwwwwwwwaPwwwawwwwww', 16: '.wkkkkkkwqaPwwwwawwP..', 17: '..wkkkkwqqaPwwkwkwkw..', 18: '..qwwwwqqqaPPwwkwkw...' },
};

// ---------------------------------------------------------------- effects

/** Distance to a thick line, below 0 inside it. */
const bar = (x: number, y: number, x0: number, y0: number, x1: number, y1: number, r: number, to = r) => {
  const [dx, dy] = [x1 - x0, y1 - y0];
  const t = clamp(((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return long(x - x0 - dx * t, y - y0 - dy * t) - r - (to - r) * t;
};

/** Himself, flat, running to the right. Below 0 is inside; the feet are at `y` 17. */
function runnerAt(n: number, x: number, y: number): number {
  const a = (n / 4) * TAU;
  let d = Math.min(bar(x, y, -2, 4, 4, -5, 3.4), long((x - 6.5) / 0.92, y + 11) - 5);
  if (y < -10) d = Math.min(d, bar(x, y, 4, -14, 1, -21, 2.4 + (y + 12) * 0.2)); // Hair, upwards
  if (x > 0) d = Math.min(d, bar(x, y, 4, -3, 10, 1 - Math.sin(a), 1.7), bar(x, y, 10, 1 - Math.sin(a), 17, -4 + Math.sin(a) * 2, 1.4));
  if (x < 2) {
    // The two tails of the coat, that float
    const flap = Math.sin(a) * 1.5;
    d = Math.min(d, bar(x, y, -2, 3, -13, 3 + flap, 3.2, 3), bar(x, y, -13, 3 + flap, -21, -9 + flap, 3, 0.2));
    d = Math.min(d, bar(x, y, -1, 1, -7, -5 - flap, 2.6), bar(x, y, -7, -5 - flap, -9, -19 - flap, 2.6, 0.2));
  }
  if (y > 0) {
    for (const s of [0, Math.PI]) {
      const [fx, fy] = [Math.cos(a + s) * 9 - 1, 17 - Math.max(0, -Math.sin(a + s)) * 6];
      const [kx, ky] = [(fx - 2) / 2 + 3.4, (fy + 4) / 2 - 1];
      d = Math.min(d, bar(x, y, -2, 4, kx, ky, 2.2), bar(x, y, kx, ky, fx, fy, 1.6));
    }
  }
  return d;
}

const RUN = 52;
const runs: Array<Float32Array | undefined> = [];
/** The same, painted once and read many times. */
function runner(n: number, x: number, y: number): number {
  const [ix, iy] = [Math.floor(x + RUN / 2), Math.floor(y + RUN / 2)];
  if (ix < 0 || iy < 0 || ix >= RUN || iy >= RUN) return 9;
  n %= 4;
  let run = runs[n];
  if (!run) {
    run = runs[n] = new Float32Array(RUN * RUN);
    for (let k = 0; k < run.length; k++) run[k] = runnerAt(n, (k % RUN) - RUN / 2 + 0.5, Math.floor(k / RUN) - RUN / 2 + 0.5);
  }
  return run[iy * RUN + ix];
}

/** What is painted on the flat ones: one eye that smiles, and the mouth. */
const grin = (x: number, y: number) => y < -6 && x > 2 && ((Math.abs(long(x - 7.5, y + 11.5) - 1.8) < 0.7 && y < -11) || (Math.abs(long(x - 6.5, y + 11) - 3) < 0.7 && y > -10));

const shadeShot: FxArt = {
  frames: 4,
  w: 46,
  h: 50,
  at: (n, x, y) => {
    const d = runner(n, x, y);
    if (d < 0) return grin(x, y) ? IVORY : x < -4 && wrap(Math.floor(y) + n, 4) === 0 ? VIOLET : INK;
    if (d < 1.3) return LILAC;
    // It comes unstitched behind
    return x < -8 && y > -8 && y < 14 && hash2(Math.floor((x + n * 5) / 5), Math.floor(y / 2), 6) > 0.86 ? VIOLET : null;
  },
};

/** Drops over the stream: `[x, height, radius]`. */
const DROPS = [[-6, 45, 3.6], [6, 47, 3.4], [-9, 53, 2.6], [1, 53, 3.6], [9, 57, 2.2], [-5, 62, 1.8]];

/** Water that falls upwards: a stream that turns, and lets go of its drops at the top. */
const rippleShot: FxArt = {
  frames: 4,
  w: 44,
  h: 66,
  standing: true,
  at: (n, x, y) => {
    const up = 33 - y;
    // The rings that it opens in the floor
    if (up < 8) {
      const ring = long(x / 21, (y - 29) / 3.8);
      if (ring < 1 && ring > 0.62) return ring > 0.86 ? VIOLET : ring > 0.74 ? IVORY : INK;
    }
    if (up < 2) return null;
    const mid = Math.sin(up * 0.13 - (n / 4) * TAU) * 2.4;
    const half = (9 + Math.sin(up * 0.26 - (n / 4) * TAU) * 1.4) * (up > 34 ? Math.sqrt(Math.max(0, 47 - up) / 13) : 1) + (up < 10 ? (10 - up) * 0.5 : 0);
    let d = up < 47 ? Math.abs(x - mid) - half : 9;
    for (const [k, [dx, at, r]] of DROPS.entries()) d = Math.min(d, long(x - dx - mid, (up - at - ((n + k) % 4) * 1.3) * 0.85) - r);
    if (d > 0) return null;
    if (d > -1.3) return VIOLET;
    if (d > -2.6) return LILAC;
    // Bands that climb around it
    const band = wrap(up * 0.8 - (x - mid) * 0.9 - n * 6, 24);
    return band < 3 ? VIOLET : band < 9 ? LILAC : band < 17 ? IVORY : WHITE;
  },
};

/** A coin that turns: ivory on one side, ink on the other. */
const coinFx: FxArt = {
  frames: 6,
  w: 58,
  h: 58,
  at: (n, x, y) => {
    const turn = (n / 6) * TAU + 0.26;
    const cos = Math.cos(turn);
    const half = Math.max(3, Math.abs(cos) * 26);
    const [u, v] = [x / half, y / 26];
    const d = long(u, v);
    if (d > 1) return long((x - Math.sin(turn) * 3) / half, v) < 1 ? VIOLET : null;
    const [face, sign] = cos > 0 ? [IVORY, INK] : [INK, IVORY];
    if (d > 0.93) return WHITE;
    if (d > 0.84) return VIOLET;
    if (d > 0.76) return Math.sin(Math.atan2(v, u) * 16) > 0 ? sign : face;
    const lens = 0.42 * (1 - (v / 0.62) ** 2);
    if (Math.abs(v) < 0.62 && Math.abs(u) < lens) return Math.abs(u) < 0.13 && Math.abs(v) < 0.36 ? LILAC : sign;
    return u - v > 0.62 ? (cos > 0 ? WHITE : DEEP) : face;
  },
};

/** The air opens like a seam. */
const seamFx: FxArt = {
  frames: 4,
  w: 40,
  h: 96,
  at: (n, x, y) => {
    const v = y / 46;
    if (Math.abs(v) > 1) return null;
    const mid = Math.sin(v * 5) * 3 + (hash2(Math.floor((y + 60) / 5), 1, 9) - 0.5) * 3;
    const half = (1 - v * v) * (12 + Math.sin((n / 4) * TAU + v * 3) * 1.6);
    const d = Math.abs(x - mid);
    if (d < half) {
      if (d > half - 1.4) return WHITE;
      if (d > half - 3.2) return LILAC;
      if (d > half - 5) return VIOLET;
      return hash2(Math.floor(x + 60), Math.floor(y + n * 9 + 200), 4) > 0.97 ? WHITE : INK;
    }
    // Stitches that broke
    return wrap(y + 50, 11) < 2 && d < half + 5 + hash2(Math.floor((y + 50) / 11), n, 2) * 3 ? LILAC : null;
  },
};

/** Two cuts of opposite colors that cross. */
const cutFx: FxArt = {
  frames: 5,
  w: 84,
  h: 80,
  at: (n, x, y) => {
    for (const s of [1, -1]) {
      // The second one starts later
      const k = [0.5, 0.85, 1.1, 1.25, 1.4][n] - (s < 0 ? 0.2 : 0);
      const [px, py] = [x + 18, y * s * 1.12 + 7];
      const d = 47 - long(px, py);
      if (d < 0 || d > 11 || px < 0) continue;
      const u = (Math.atan2(py, px) + 1.05) / 2.2;
      if (u < k - 0.85 || u > k || u > 1 || u < 0) continue;
      const wide = [9, 11, 10, 6, 3][n] * Math.sin(clamp((u - Math.max(0, k - 0.85)) / 0.85, 0, 1) * Math.PI) ** 0.8;
      if (d > wide) continue;
      const t = d / wide;
      return s > 0 ? (t < 0.25 ? LILAC : t < 0.8 ? WHITE : IVORY) : t < 0.3 ? VIOLET : t < 0.8 ? INK : LILAC;
    }
    return null;
  },
};

/** The one that runs ahead brings its reflection with it, and the coin for a sun. */
const shadeFx: FxArt = {
  frames: 4,
  w: 66,
  h: 58,
  at: (n, x, y) => {
    const front = runner(n, x - 6, y + 2);
    if (front < 0) return grin(x - 6, y + 2) ? WHITE : x < 0 && wrap(Math.floor(y) + n, 4) === 0 ? VIOLET : INK;
    if (front < 1.5) return WHITE;
    if (front < 2.6) return VIOLET;
    const back = runner(n + 2, x + 9, y - 1);
    if (back < 0) return grin(x + 9, y - 1) ? INK : IVORY;
    if (back < 1.3) return VIOLET;
    if (x < -4) {
      const v = y / (4 + (x + 33) * 0.55);
      const run = hash2(Math.floor((x + n * 7 + 90) / 7), Math.floor((y + 60) / 2), 3);
      if (Math.abs(v) < 1 && run > 0.68) return run > 0.86 ? LILAC : VIOLET;
    }
    return null;
  },
};

/** Two streams, one of each color, that climb around each other and carry a piece of the floor. */
const rippleFx: FxArt = {
  frames: 4,
  w: 60,
  h: 86,
  standing: true,
  at: (n, x, y) => {
    const v = (43 - y) / 86;
    const ring = long(x / 28, (y - 38) / 4.4);
    if (y > 33 && ring < 1 && ring > 0.6) return ring > 0.86 ? VIOLET : ring > 0.72 ? WHITE : INK;
    // The slab, turned over, with its splash around it
    const slab = y + 30 + x * 0.16;
    if (Math.abs(slab) < 4.6 && Math.abs(x) < 22 - Math.abs(slab) * 0.8) return slab < -3 ? WHITE : slab > 3 ? VIOLET : wrap(x + Math.floor(slab / 3) * 6, 11) < 1.4 ? VIOLET : slab < 0 ? IVORY : LILAC;
    if (v > 0.02 && v < 0.84) {
      const a = v * 8.5 - (n / 4) * TAU;
      const wide = 9 + v * 7;
      const cos = Math.cos(a);
      for (const s of cos > 0 ? [1, -1] : [-1, 1]) {
        const mid = Math.sin(a) * wide * s;
        const r = 6.4 + v * 2.4;
        const off = Math.abs(x - mid);
        if (off > r) continue;
        if (off > r - 1.3) return s > 0 ? VIOLET : LILAC;
        const run = wrap(x * 1.3 + y + n * 5, 9) < 2;
        return s > 0 ? (run ? LILAC : x - mid > 2 ? WHITE : IVORY) : run ? VIOLET : x - mid > 3 ? DEEP : INK;
      }
      if (Math.abs(x) < wide * 0.7) return hash2(Math.floor(x / 2) + 40, Math.floor((y + n * 8) / 6), 5) > 0.5 ? LILAC : VIOLET;
    }
    const [ox, oy] = [wrap(x + 60, 7) - 3.5, wrap(y + 60 + n * 3.5, 9) - 4.5];
    const cell = hash2(Math.floor((x + 60) / 7), Math.floor((y + 60 + n * 3.5) / 9), 5);
    return v > 0.45 && Math.abs(x) < 28 && cell > 0.66 && long(ox, oy * 0.7) < 1 + cell ? (cell > 0.83 ? WHITE : LILAC) : null;
  },
};

/** Two halves of a ring that do not meet, with a city on each: one looks out and the other in. */
const crest: FxArt = {
  frames: 4,
  w: 112,
  h: 112,
  at: (n, x, y) => {
    const side = x < 0 ? -1 : 1;
    const [px, py] = [Math.abs(x) - 4, y + side * (5 + Math.sin((n / 4) * TAU) * 1.4)];
    if (px < 0) return null;
    const d = long(px, py);
    if (d < 14 || d > 51) return null;
    const a = Math.atan2(py, px) / (TAU / 20) + n / 2;
    if (d > 30 && d < 38) {
      if (px < 1.4 || d > 36.6) return VIOLET;
      if (d < 31.4) return LILAC;
      // Each half has a thread of the color of the other
      return Math.abs(d - 34) < 0.8 && wrap(a * 2, 1) < 0.6 ? (side < 0 ? INK : IVORY) : side < 0 ? IVORY : INK;
    }
    const tower = Math.floor(a);
    const high = wrap(tower, 2) ? 8 : 13;
    const over = side < 0 ? d - 38 : 30 - d;
    if (over < 0 || over > high) return null;
    const u = Math.abs(a - tower - 0.5) * d * 0.314;
    const half = over > high - 5 ? (high - over) * 0.75 : 3.6;
    if (u > half) return null;
    if (u > half - 1.1) return side < 0 ? LILAC : VIOLET;
    return over < high - 5 && u < 1.2 && wrap(over, 4) > 1.6 ? VIOLET : side < 0 ? WHITE : INK;
  },
};

/** Towers of the lake that hang over the rival: `[middle, half width, length]`. */
const TOWERS: Array<[x: number, half: number, long: number]> = [[-66, 7, 84], [-50, 8, 62], [-33, 7, 74], [-17, 7, 36], [0, 9, 27], [17, 7, 40], [34, 8, 70], [51, 7, 58], [66, 7, 88]];

/** What there is at a point of the slab while it is whole. */
function slab(x: number, y: number): RGBA | null {
  if (y < -66) return null;
  if (y < -28) {
    const half = 76 - Math.max(0, -44 - y) * 0.9;
    if (Math.abs(x) > half) return null;
    // The water is the flat side, that looks down
    if (y > -31) return WHITE;
    if (y > -33) return VIOLET;
    if (y > -45) {
      const wave = Math.abs(wrap(x * 0.055 + Math.floor((y + 50) / 3) * 0.37, 1) - 0.5);
      return wave < 0.16 ? WHITE : wave < 0.27 ? IVORY : LILAC;
    }
    const stone = wrap(x + (Math.floor((y + 80) / 7) % 2) * 9, 18);
    return y < -63 || Math.abs(x) > half - 2 ? VIOLET : stone < 1.2 || wrap(y + 80, 7) < 1 ? INK : hash2(Math.floor(x / 18), Math.floor((y + 80) / 7), 2) > 0.6 ? VIOLET : DEEP;
  }
  const v = y + 28;
  const k = Math.round((x + 67) / 16.7);
  if (k < 0 || k >= TOWERS.length) return null;
  const [mid, wide, tall] = TOWERS[k];
  if (v > tall) return null;
  const px = x - mid;
  const needle = 13 + (k % 3) * 6;
  const point = tall - needle;
  // Two steps, a cornice, and a needle that looks down
  const r = v > point ? (wide - 2) * (1 - (v - point) / needle) ** 1.15 + 0.6 : v > point - 3 ? wide : v > point * 0.5 ? wide - 1.8 : wide;
  if (Math.abs(px) > r) return null;
  if (Math.abs(px) > r - 1 || Math.abs(v - point) < 1) return v > point ? LILAC : VIOLET;
  const white = px < 0 === mid < 0;
  const floor = wrap(v, 9);
  if (v < point - 3 && floor > 3 && floor < 7 && Math.abs(Math.abs(px) - 3) < 1.1) return white ? INK : v % 18 < 9 ? LILAC : IVORY;
  return white ? (px > 0 ? WHITE : IVORY) : px > 2 ? DEEP : INK;
}

/** How far up or down each piece goes with every hit. */
const FALLS = [[0, 0, 0, 0], [1, -1, 2, 0], [4, -3, 5, -2], [9, -5, 8, -7]];

/** A slab of the lake upside down with its city under it, more broken every time. */
const ultra: FxArt = {
  frames: 4,
  w: 156,
  h: 136,
  standing: true,
  at: (n, x, y) => {
    if (n === 0) return slab(x, y);
    const jag = (hash2(Math.floor((y + 70) / 7), 3, 7) - 0.5) * 9 + y * 0.12;
    const cuts = [-41 + jag, 6 - jag, 44 + jag * 0.8];
    let piece = 0;
    let near = 99;
    for (const at of cuts) {
      near = Math.min(near, Math.abs(x - at));
      if (x > at) piece++;
    }
    y -= FALLS[n][piece];
    const c = slab(x, y);
    if (!c) return null;
    const split = Math.abs(y + 50 + x * 0.1 - Math.sin(x * 0.3) * 3) + 1;
    if (near < n || (n > 1 && split < n)) return n < 3 ? WHITE : null;
    if (n === 3 && hash2(Math.floor((x + 90) / 9), Math.floor((y + 90) / 9), 4) > 0.86) return null;
    return near < n + 1.4 || (n > 1 && split < n + 1) ? LILAC : c;
  },
};

const look0: Colors = { skin: '#f3ecdc', hair: '#dcb8ff', primary: '#f3ecdc', secondary: '#2b2145', accent: '#9a4dff', metal: '#c8b4f0', boot: '#4a2a90', glow: '#c98bff' };
const look1: Colors = { skin: '#f5cf6a', hair: '#ffe9b8', primary: '#f5cf6a', secondary: '#5a1230', accent: '#e8486a', metal: '#ffb45c', boot: '#8a1f3c', glow: '#ffc24d' };

export const reves: BossArt = {
  kit,
  head: HEAD,
  headAt: [0, 1],
  face: [-6, 26],
  palette: (c) => {
    const [light, night, pale] = [ramp(c.primary), ramp(c.secondary), ramp(c.hair)];
    return { w: light[1], p: light[1], P: light[0], q: night[1], Q: night[0], e: night[2], j: pale[1] };
  },
  colors: [look0, look1],
  poses: {
    // Upright, one hand behind his back, and the coin that never stops over the other
    stand: { hip: [0, -4], lean: -1, footN: [-6, 0], footF: [7, 0], handN: [-9, 10], handF: [19, 7], prop: 'palm', wind: [7, 8] },
    crouch: { hip: [-1, 8], lean: 10, footN: [-11, 0], footF: [10, 0], prop: 'palm', wind: [6, 12] },
    jump_up: { hip: [0, -3], lean: 4, footN: [-5, 1], footF: [4, 7], handN: [-10, 6], handF: [12, -6], wind: [5, -4] },
    jump_top: { hip: [0, -4], lean: 6, footN: [-6, 7], footF: [6, 13], handN: [-12, 0], handF: [15, -2], wind: [9, 4] },
    jump_fall: { hip: [0, -3], lean: 2, footN: [-5, 3], footF: [5, 9], handN: [-13, -6], handF: [15, -7], wind: [4, 14] },
    dash: { hip: [4, 0], lean: 30, tilt: -8, footN: [-17, 6], footF: [8, 1], handN: [-12, 6], handF: [-4, 9], wind: [18, 2] },
    backdash: { hip: [-4, -2], lean: -14, tilt: 6, footN: [-8, 1], footF: [13, 5], handN: [-3, 9], handF: [17, 1], prop: 'palm', wind: [-3, 8] },
    // The coin is a shield too
    block: { hip: [-3, -1], lean: -6, footN: [-9, 0], footF: [7, 0], handN: [-7, 10], handF: [15, -1], prop: 'shield', wind: [5, 8] },
    block_low: { hip: [-2, 8], lean: 2, footN: [-11, 0], footF: [9, 0], handN: [-6, 9], handF: [15, 1], prop: 'shield', wind: [5, 11] },
    parry: { hip: [0, -3], lean: -2, footN: [-8, 0], footF: [9, 0], handN: [-10, 7], handF: [17, -6], prop: 'shield', face: 'shout', wind: [12, 10] },

    light_a: { hip: [1, -2], lean: 2, footF: [8, 0], handN: [-9, 9], handF: [6, 2] },
    light_c: { hip: [5, -2], lean: 12, footF: [14, 0], footN: [-7, 0], handN: [-12, 5], handF: [23, -2], wind: [12, 6], arcs: [{ at: [17, 37], r: 13, from: 130, to: -30, thick: 4 }] },
    light2_c: { hip: [6, -2], lean: 16, footF: [14, 0], footN: [-9, 0], handN: [21, 1], handF: [-2, 8], face: 'shout', wind: [13, 6], arcs: [{ at: [15, 35], r: 15, from: -70, to: 70, thick: 4 }] },
    low_a: { hip: [-1, 8], lean: 12, footN: [-11, 0], footF: [6, 3], handN: [-9, 6], handF: [10, 4] },
    low_c: { hip: [-4, 9], lean: -12, footN: [-10, 0], footF: [23, 2], handN: [-14, 5], handF: [10, 2], wind: [8, 12] },
    // The edge of the coin cuts
    heavy_a: { hip: [-4, -2], lean: -14, footN: [-10, 0], footF: [8, 1], handN: [-15, -7], handF: [13, 0], prop: 'disc', weapon: 130, wind: [4, 8] },
    heavy_c: { hip: [8, 1], lean: 26, footF: [18, 0], footN: [-12, 0], handN: [18, 4], handF: [-8, 2], prop: 'disc', weapon: -12, face: 'shout', wind: [17, 4], arcs: [{ at: [9, 34], r: 34, from: 145, to: -34, thick: 9 }, { at: [9, 34], r: 23, from: 128, to: -30, thick: 5, color: '#5a2bd0' }] },
    sweep_a: { hip: [-4, 8], lean: 16, footN: [-11, 0], footF: [3, 2], handN: [-14, 3], handF: [9, 5], prop: 'disc', weapon: 200 },
    sweep_c: { hip: [3, 10], lean: 30, footN: [-13, 0], footF: [13, 0], handN: [17, 12], handF: [-7, 1], prop: 'disc', weapon: -10, face: 'shout', wind: [10, 12], arcs: [{ at: [3, 6], r: 42, from: 200, to: 350, thick: 9, flat: 0.22 }] },
    air_light_c: { hip: [2, -3], lean: -8, footN: [-3, 13], footF: [20, 6], handN: [-13, -2], handF: [10, -5], wind: [9, 10] },
    air_heavy_a: { hip: [0, -4], lean: -10, footN: [-7, 9], footF: [6, 14], handN: [-11, -12], handF: [13, -3], prop: 'disc', weapon: 120, wind: [5, 8] },
    air_heavy_c: { hip: [3, -3], lean: 30, footN: [-12, 10], footF: [3, 14], handN: [15, 10], handF: [-10, -4], prop: 'disc', weapon: -40, face: 'shout', wind: [10, 13], arcs: [{ at: [6, 27], r: 34, from: 118, to: -58, thick: 9 }, { at: [6, 27], r: 24, from: 100, to: -52, thick: 4, color: '#5a2bd0' }] },

    // The Other Half: he opens like a door, and someone comes out of him
    special_a: { hip: [-3, -2], lean: -12, tilt: 4, footN: [-10, 0], footF: [7, 0], handN: [3, 1], handF: [2, 5], wind: [3, 13] },
    special_c: { hip: [5, 0], lean: 16, footF: [16, 0], footN: [-11, 0], handN: [-16, -3], handF: [22, -3], face: 'shout', wind: [17, 6], arcs: [{ at: [12, 34], r: 27, from: 96, to: -8, thick: 7 }, { at: [12, 34], r: 27, from: -96, to: 8, thick: 7, color: '#5a2bd0' }] },
    // Underfoot: the palm goes over, and so does the floor
    skill_a: { hip: [0, -5], lean: -8, tilt: -8, footN: [-6, 0], footF: [6, 0], handN: [-12, 4], handF: [15, -11], prop: 'palm', wind: [3, 14] },
    skill_c: { hip: [3, 3], lean: 16, tilt: 8, footN: [-11, 0], footF: [12, 0], handN: [-14, -5], handF: [21, 9], prop: 'under', face: 'shout', wind: [4, 19], arcs: [{ at: [17, 26], r: 19, from: 120, to: -80, thick: 6 }] },

    sky_a: { hip: [0, -5], lean: 22, footN: [-2, 13], footF: [6, 17], handN: [5, 5], handF: [11, 4], prop: 'palm', wind: [6, 14] },
    sky_c: { hip: [0, -6], spin: 62, lean: 14, footN: [-9, 7], footF: [7, 13], handN: [16, 3], handF: [-14, 0], prop: 'disc', weapon: 10, face: 'shout', wind: [12, 8], arcs: [{ at: [0, 28], r: 38, from: 170, to: 10, thick: 9 }, { at: [0, 28], r: 38, from: 350, to: 190, thick: 9, color: '#5a2bd0' }] },
    sky_d: { hip: [0, -6], spin: -118, lean: 14, footN: [-9, 7], footF: [7, 13], handN: [16, 3], handF: [-14, 0], prop: 'disc', weapon: 10, face: 'shout', wind: [12, 8], arcs: [{ at: [0, 28], r: 38, from: 80, to: -80, thick: 9, color: '#5a2bd0' }, { at: [0, 28], r: 38, from: 260, to: 100, thick: 9 }] },

    power_a: { hip: [0, 3], lean: 14, tilt: 16, footN: [-9, 0], footF: [9, 0], handN: [6, 3], handF: [8, 5], wind: [3, 10] },
    power_b: { hip: [0, -8], lean: -8, tilt: -12, footN: [-4, 5], footF: [5, 9], handN: [-17, -2], handF: [18, -4], face: 'shout', wind: [4, 20] },
    super_a: { hip: [0, -4], lean: -8, tilt: -14, footN: [-8, 0], footF: [8, 0], handN: [-12, 6], handF: [13, -13], prop: 'palm', wind: [3, 16] },
    super_b: { hip: [8, 0], lean: 26, footF: [18, 0], footN: [-15, 3], handN: [20, 2], handF: [-12, -2], prop: 'disc', weapon: 4, face: 'shout', wind: [19, 4], arcs: [{ at: [6, 32], r: 38, from: 152, to: -32, thick: 9 }, { at: [4, 30], r: 30, from: 20, to: -130, thick: 5, color: '#5a2bd0' }] },
    super_c: { hip: [8, -2], lean: 8, footF: [18, 6], footN: [-12, 0], handN: [-15, -4], handF: [22, -7], face: 'shout', wind: [16, 10], arcs: [{ at: [6, 28], r: 38, from: -78, to: 100, thick: 9, color: '#5a2bd0' }, { at: [6, 32], r: 29, from: 190, to: 20, thick: 5 }] },
    super_d: { hip: [9, 1], lean: 32, footF: [20, 0], footN: [-15, 0], handN: [19, 7], handF: [21, -3], prop: 'disc', weapon: -10, face: 'shout', wind: [20, 0], arcs: [{ at: [5, 31], r: 45, from: 190, to: -52, thick: 14 }, { at: [5, 31], r: 32, from: 160, to: -50, thick: 6, color: '#5a2bd0' }] },

    // He does not touch who he throws: he turns the floor around
    throw_a: { hip: [4, -1], lean: 14, footF: [13, 0], handN: [-10, 6], handF: [22, -1] },
    throw_b: { hip: [0, -4], lean: -10, tilt: -10, footN: [-8, 0], footF: [9, 0], handN: [-13, 0], handF: [14, -13], face: 'shout', wind: [4, 16] },
    throw_c: { hip: [5, 2], lean: 24, footF: [15, 0], footN: [-10, 0], handN: [-13, -4], handF: [21, 9], face: 'shout', wind: [12, 12] },

    win_a: { hip: [0, -4], lean: -2, footN: [-5, 0], footF: [6, 0], handN: [-9, 10], handF: [6, 10], wind: [7, 10] },
    // Heads or tails: he does not look
    win_b: { hip: [0, -5], lean: -5, tilt: -10, footN: [-5, 0], footF: [6, 0], handN: [-9, 10], handF: [16, -9], prop: 'palm', wind: [6, 14] },
  },
  phases: [
    // Open Seam: light comes out from where he is sewn
    [
      { colors: { hair: '#fff0ff', primary: '#ffffff', secondary: '#38187c', accent: '#ea4dff', metal: '#eab8ff', boot: '#7a2fe0' }, aura: ['#a94dff', '#f6e2ff'], line: '#220a50' },
      { colors: { hair: '#fff8d0', primary: '#ffe07a', secondary: '#8c1040', accent: '#ff4f6e', metal: '#ffd08a', boot: '#c22f4a' }, aura: ['#ff9a2e', '#fff0b8'], line: '#48061c' },
    ],
    // Face Up: the black side eats the white one
    [
      { colors: { hair: '#ffffff', primary: '#a06af8', secondary: '#12081f', accent: '#ffc2ff', metal: '#f0dcff', boot: '#a94dff' }, aura: ['#8f3dff', '#ffc9ff'], line: '#2b0a6e' },
      { colors: { hair: '#fff4c0', primary: '#c22a50', secondary: '#1f030d', accent: '#ffb52e', metal: '#ffdc86', boot: '#ff7a3d' }, aura: ['#e02f5a', '#ffd98a'], line: '#5c0a1c' },
    ],
    // No Side at All: nothing is left but the light of the seam
    [
      { colors: { hair: '#ffffff', primary: '#ffffff', secondary: '#dcc2ff', accent: '#8a2fff', metal: '#f6eaff', boot: '#b98aff' }, aura: ['#b06bff', '#ffffff'], line: '#5414d6' },
      { colors: { hair: '#ffffff', primary: '#fffbe8', secondary: '#ffd45c', accent: '#e02f55', metal: '#fff2c4', boot: '#ffb03c' }, aura: ['#ffb52e', '#fffbe0'], line: '#c2203f' },
    ],
  ],
  tones: ['#ffffff', '#ecd6ff', '#b56bff', '#5a2bd0', '#150a30'],
  crest,
  ultra,
  fx: { shade: shadeFx, ripple: rippleFx, coin: coinFx, seam: seamFx, cut: cutFx },
  shots: { shade: shadeShot, ripple: rippleShot },
  special: [[8, 'special_a'], [10, 'special_b'], [20, 'special_c'], [99, 'special_e']],
  skill: [[8, 'skill_a'], [28, 'skill_c'], [99, 'skill_e']],
};
