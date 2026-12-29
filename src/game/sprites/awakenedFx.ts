// ============================================================================
// Effects of the awakened fighters: their specials and Supers do not only
// change color, they become something else. Each fighter has its own little
// sheet, painted a frame at a time while the versus screen shows.
// ============================================================================

import type { FighterId } from '../types';
import { PRISM } from './awakening';
import { steps } from './fxArt';
import { LION } from './heads';
import { hash2, hex, type RGBA } from './pixels';

export interface FxArt {
  frames: number;
  w: number;
  h: number;
  /** Anchored by its base instead of its middle. */
  standing?: boolean;
  /** Color of a pixel, measured from the middle. Things that travel look right. */
  at: (n: number, x: number, y: number) => RGBA | null;
}

const TAU = Math.PI * 2;
const W = hex('#ffffff');
const INK = hex('#15102a');
const wrap = (v: number, n: number) => ((v % n) + n) % n;

const storm = [W, hex('#d8f6ff'), hex('#7fdcff'), hex('#38a8f0'), hex('#2566b8')];
const forge = [W, W, hex('#fff6c8'), hex('#ffd84a'), hex('#ff8a1f'), hex('#d8321b')];
const neon = [W, hex('#ffd8ff'), hex('#ff6bf2'), hex('#b02cff')];
const ice = [W, hex('#c9fbff'), hex('#4fe9ff')];
const deep = [hex('#f2fffb'), hex('#a8fff0'), hex('#3fe0d0'), hex('#1599b0'), hex('#0d5a86')];
const sun = [W, W, hex('#fff6b8'), hex('#ffdc4a'), hex('#ffa51f'), hex('#f2601b')];
const blood = [W, hex('#ffd0da'), hex('#ff5f86'), hex('#e0204f'), hex('#7a1040')];
const night = [hex('#0a0616'), hex('#251650'), hex('#5a2ab8'), hex('#a35cff')];
const frost = [W, hex('#e2fbff'), hex('#9febff'), hex('#4fbdea'), hex('#2a6fb8')];
const volt = [W, hex('#fffbc0'), hex('#ffe93c'), hex('#9fd82f'), hex('#2f8f4a')];
const glass = [W, hex('#e4fffb'), hex('#8ff5e6'), hex('#ff9fd8'), hex('#5a3f8a')];
const dusk = [W, hex('#fff0b0'), hex('#ffb03c'), hex('#f2581f'), hex('#5a1f7a')];
const silver = [W, hex('#eef1ff'), hex('#b4bfee'), hex('#e8315a'), hex('#57123a')];
const verse = [hex('#fff8ea'), hex('#ffc9b0'), hex('#ff5038'), hex('#9c1f3c'), hex('#241a45')];
const sap = [W, hex('#f3ffb8'), hex('#b6ea4e'), hex('#4f9a35'), hex('#3b2a1a')];
const morning = [W, hex('#fff6c2'), hex('#ffc93f'), hex('#ff8c7a'), hex('#c23a78')];
const prism = PRISM.map((c) => hex(c));

/** What each letter of a head turns into, from the lightest color to the darkest. */
const LIT: Record<string, number> = { w: 0, g: 0, i: 0, m: 1, s: 1, h: 2, S: 3, H: 3, r: 3, k: 4 };

/**
 * The lion of Zarek, drawn with five colors. Its mane burns to the left and it
 * roars, except in frame 0. `x` and `y` are pixels of the head, from its middle.
 */
export function beastHead(n: number, x: number, y: number, tones: RGBA[]): RGBA | null {
  const row = Math.floor(y + 11);
  const col = Math.floor(x + 11);
  const letters = (n && (LION.shout as Record<number, string>)[row]) || LION.calm[row];
  const tone = LIT[letters?.[col] ?? '.'];
  if (tone !== undefined) return tones[tone];
  // Tongues of fire around the mane
  const [fx, fy] = [x + 3, y];
  const d = Math.hypot(fx, fy);
  const a = Math.atan2(fy, fx);
  if (Math.abs(a) < 0.9) return null;
  // Sharp ones, that bend as they go out
  const u = Math.abs(wrap((a + d * 0.05) * 1.75 + n / 3, 1) - 0.5) * 2;
  const long = 9.5 + Math.pow(u, 1.4) * 6.8 - Math.cos(a) * 1.5;
  return d < long ? tones[d < long - 2.4 ? 2 : 3] : null;
}

/** Zigzag of a lightning bolt at a height. */
export const zig = (y: number, n: number, width: number) => {
  const k = Math.floor(y / 9);
  const t = y / 9 - k;
  const p = (i: number) => (hash2(i, n, 11) - 0.5) * width;
  return p(k) + (p(k + 1) - p(k)) * t;
};

export const AWAKENED_FX: Record<FighterId, Record<string, FxArt>> = {
  kairo: {
    // A tornado: rings that turn, wider as they climb
    twister: {
      frames: 4,
      w: 58,
      h: 84,
      standing: true,
      at: (n, x, y) => {
        const v = (42 - y) / 84;
        const turn = (n / 4) * TAU;
        const cx = Math.sin(v * 7 + turn) * 3 * v;
        const w = 6 + Math.pow(v, 0.8) * 20;
        const d = (x - cx) / w;
        if (Math.abs(d) > 1) return hash2(Math.floor(x / 2), Math.floor((y + n * 6) / 2), 3) > 0.965 && Math.abs(d) < 1.35 ? storm[1] : null;
        // Each ring is an arc seen from a little above
        const band = wrap(y + Math.sqrt(1 - d * d) * 4 - n * 2.5 + d * 3, 10);
        if (band < 2) return storm[0];
        if (band < 4) return storm[1];
        if (band < 6.5) return storm[2];
        if (Math.abs(d) > 0.82) return storm[3];
        return band < 8 ? storm[3] : null;
      },
    },
    bolt: {
      frames: 3,
      w: 44,
      h: 110,
      standing: true,
      at: (n, x, y) => {
        const v = y + 55;
        const d = Math.abs(x - zig(v, n, 20) * Math.min(1, (110 - v) / 20));
        if (d < 2) return W;
        if (d < 3.4) return hex('#fff3a8');
        if (d < 4.8) return storm[2];
        // A branch that goes off to the side
        const b = Math.abs(x - zig(v, n, 20) - (v - 40) * (n % 2 ? 0.55 : -0.55));
        if (v > 40 && v < 74 && b < 1.4) return storm[1];
        return v > 104 && Math.abs(x) < 16 - (110 - v) ? storm[1] : null;
      },
    },
  },
  bram: {
    // The ground opens: metal so hot that it is white
    geyser: {
      frames: 3,
      w: 62,
      h: 92,
      standing: true,
      at: (n, x, y) => {
        const v = (46 - y) / 92;
        const sway = Math.sin(y * 0.14 + n * 2.1) * 2;
        const w = 13 + Math.pow(1 - v, 3) * 14 + Math.sin(y * 0.42 + n * 2.1) * 1.6 + (v > 0.72 ? (v - 0.72) * 34 : 0);
        const ragged = v > 0.8 ? (v - 0.8) * 4.4 * hash2(Math.floor(x / 3), n, 5) : 0;
        const d = Math.abs(x + sway) / w;
        if (d < 1 && v < 1 - ragged * 0.5) return steps(Math.min(0.99, d * 0.95 + v * 0.1), forge);
        // Drops of metal
        const q = hash2(Math.floor(x / 3) + 30, Math.floor((y + n * 9) / 3), 8);
        return q > 0.93 && d < 2.1 && v > 0.12 ? (q > 0.97 ? W : forge[3]) : null;
      },
    },
    // He becomes a falling star
    comet: {
      frames: 3,
      w: 86,
      h: 54,
      at: (n, x, y) => {
        const nose = Math.hypot((x - 18) * 0.95, y);
        if (x > 18 && nose < 23) return nose > 21 ? forge[0] : nose > 18 ? forge[3] : nose > 15.5 ? forge[4] : null;
        const u = (18 - x) / 60; // 0 nose, 1 tail
        if (u < 0 || u > 1) return null;
        const lick = Math.sin(x * 0.28 + n * 2.1) * 3 + Math.sin(x * 0.63 - n * 2.1) * 2;
        const w = 23 * (1 - u * 0.75) + lick * u * 1.6;
        const d = Math.abs(y) / w;
        if (d > 1) return null;
        if (d > 0.86) return forge[u < 0.3 ? 0 : 4];
        if (d > 0.66) return forge[u < 0.45 ? 3 : 5];
        return wrap(x + n * 7 + Math.abs(y) * 0.6, 17) < 3 && d > 0.2 ? forge[2] : null;
      },
    },
  },
  vesper: {
    // The blade becomes a spinning star of two lights
    star: {
      frames: 4,
      w: 44,
      h: 44,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = Math.atan2(y, x) - (n / 4) * (TAU / 4) + d * 0.055;
        const k = wrap(a / (TAU / 4), 1);
        const edge = 5 + 16 * Math.pow(1 - k, 2.4);
        if (d < 3) return INK;
        if (d < 5) return W;
        if (d < edge) return d > edge - 2 ? W : Math.floor(wrap(a, TAU) / (TAU / 4)) % 2 ? neon[d < 11 ? 2 : 1] : ice[d < 11 ? 2 : 1];
        return Math.abs(d - 19) < 0.7 && wrap(a * 5, TAU) < 3.6 ? neon[3] : null;
      },
    },
    // Two cuts that cross
    slash: {
      frames: 5,
      w: 96,
      h: 64,
      at: (n, x, y) => {
        const t = n / 4;
        const cut = (px: number, py: number, open: number) => {
          const u = (px * 0.88 + py * 0.48) / 46; // along
          const q = -px * 0.48 + py * 0.88 + u * u * 7; // across
          if (Math.abs(u) > 1 || u > open * 2 - 1 || u < t * 1.7 - 1.3) return 9;
          return Math.abs(q) / ((1 - u * u) * 5.4 * (1 - t * 0.6) + 0.3);
        };
        const p = cut(x, y, Math.min(1, t * 2.4 + 0.35));
        if (p < 1) return p < 0.45 ? W : p < 0.75 ? neon[1] : neon[2];
        const q = cut(x, -y, Math.min(1, t * 2.4));
        return q < 1 ? (q < 0.45 ? W : q < 0.75 ? ice[1] : ice[2]) : null;
      },
    },
  },
  cora: {
    // A sea serpent made of water, jaws open
    serpent: {
      frames: 3,
      w: 122,
      h: 70,
      at: (n, x, y) => {
        const gape = n === 1 ? 5 : 2;
        // Head: skull, upper jaw and lower jaw, 0 at the hinge and 1 at the nose
        const u = (x - 26) / 31;
        if (Math.hypot(x - 27, y + 9) < 3.2) return Math.hypot(x - 28, y + 9) < 1.5 ? INK : hex('#ffe95c');
        if (u >= 0 && u <= 1) {
          const top = -17 + u * 8 + Math.pow(u, 6) * 7;
          const roof = -3 - u * 2;
          if (y >= top && y <= roof) return y < top + 2 ? deep[0] : y > roof - 1.6 ? deep[4] : y < top + 6 ? deep[1] : deep[2];
          const tongue = 5 + u * (8 + gape);
          const chin = tongue + 8 * (1 - u * 0.8);
          if (u < 0.84 && y >= tongue && y <= chin) return y < tongue + 1.4 ? deep[1] : y > chin - 1.6 ? deep[4] : deep[3];
          // Teeth, and the dark of the mouth
          const tooth = wrap(x - 26, 7);
          if (u > 0.3 && y > roof && y < roof + 5 - tooth) return W;
          if (u > 0.3 && u < 0.8 && y < tongue && y > tongue - 4 + tooth) return W;
          return u < 0.42 && y > roof && y < tongue ? hex('#0b2c4a') : null;
        }
        // Two horns that point back
        const h = (18 - x) / 30;
        if (h > 0 && h < 1 && (Math.abs(y + 15 + h * 14 - h * h * 5) < 2.6 * (1 - h) + 0.5 || Math.abs(y + 11 + h * 8 - h * h * 6) < 2 * (1 - h * 1.3) + 0.3)) return W;
        // The body waves and gets thinner until the tail
        const k = (x + 60) / 86;
        if (k < 0 || k > 1.02) return null;
        const mid = -2 + Math.sin(x * 0.1 - n * 2.1) * 11 * (1 - k);
        const thick = 1.5 + 12 * Math.pow(k, 0.8);
        const d = (y - mid) / thick;
        if (Math.abs(d) < 1) {
          if (d < -0.8) return deep[0];
          if (d > 0.78) return deep[4];
          const scale = wrap(x * 0.9 + Math.abs(d) * 4 + n * 3, 8);
          return scale < 1.6 ? deep[1] : d < -0.1 ? deep[2] : deep[3];
        }
        // Crest
        if (d < 0 && k > 0.12 && y > mid - thick - 7 * Math.abs(Math.sin(x * 0.3 + n * 0.7))) return deep[1];
        return hash2(Math.floor(x / 2) + 50, Math.floor(y / 2) + 40, n + 2) > 0.982 ? deep[0] : null;
      },
    },
    // A ring of water that goes around her
    whirl: {
      frames: 4,
      w: 98,
      h: 34,
      at: (n, x, y) => {
        const a = Math.atan2(y * 3.4, x);
        const d = Math.hypot(x, y * 3.4);
        const r = 41 + Math.sin(a * 5 - (n / 4) * TAU) * 3;
        const thick = 8 + 4 * Math.sin(a * 2 - (n / 4) * TAU);
        if (d > r || d < r - thick) return hash2(Math.floor(x / 2) + 60, Math.floor(y / 2) + 20, n) > 0.985 && d < 48 ? deep[0] : null;
        const k = (r - d) / thick;
        return k < 0.25 ? deep[0] : k < 0.5 ? deep[1] : k < 0.78 ? deep[2] : deep[3];
      },
    },
  },
  solis: {
    // A sun with its flares and a ring
    nova: {
      frames: 4,
      w: 66,
      h: 66,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = Math.atan2(y, x);
        const turn = (n / 4) * (TAU / 6);
        // The ring crosses in front below and hides behind above
        const ring = Math.abs(Math.hypot(x * 0.72 + y * 0.2, (y - x * 0.28) * 2.6) - 22);
        if (ring < 1.7 && (y - x * 0.28 > 0 || d > 17)) return ring < 0.8 ? W : sun[3];
        if (d < 15) {
          const spot = Math.sin(x * 0.55 + n) * Math.cos(y * 0.6 - n);
          return spot > 0.72 ? sun[3] : steps(Math.hypot(x + 4, y + 4) / 21, [W, W, sun[2], sun[3], sun[4]]);
        }
        const flare = 18 + 13 * Math.pow(Math.abs(Math.cos((a + turn) * 3 + Math.sin(d * 0.2) * 0.4)), 5) + 4 * Math.pow(Math.abs(Math.sin((a - turn) * 6)), 3);
        return d < flare ? (d < 18 ? sun[3] : d < 23 ? sun[4] : sun[5]) : null;
      },
    },
    // Not a pillar: the whole noon falls down
    beam: {
      frames: 3,
      w: 66,
      h: 100,
      standing: true,
      at: (n, x, y) => {
        const v = (50 - y) / 100;
        // Halos that come down around the light
        for (let k = 0; k < 3; k++) {
          const hy = -34 + k * 33 + n * 11;
          const e = Math.hypot(x / 29, (y - hy) / 6);
          if (Math.abs(e - 0.9) < 0.12 && (y > hy || Math.abs(x) > 15)) return Math.abs(e - 0.9) < 0.05 ? W : sun[3];
        }
        const foot = Math.max(0, 0.14 - v) * 95;
        const w = 14 + Math.sin(y * 0.3 + n * 2.1) + foot;
        const d = Math.abs(x) / w;
        if (d < 1) return steps(d, [W, W, W, sun[2], sun[3], sun[4]]);
        const ray = Math.abs(x) - 18 - foot;
        return ray > 0 && ray < 2 && wrap(y + n * 8, 24) < 14 ? sun[2] : null;
      },
    },
  },
  umbra: {
    // A clock whose hands run
    clock: {
      frames: 4,
      w: 48,
      h: 48,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = Math.atan2(y, x);
        const tooth = Math.cos((a + n * 0.13) * 12) > 0 ? 23 : 20;
        if (d > tooth) return null;
        if (d > 19) return d > tooth - 1.3 ? INK : blood[2];
        if (d > 17) return blood[4];
        const hand = (at: number, long: number, thick: number) => {
          const u = x * Math.cos(at) + y * Math.sin(at);
          const q = -x * Math.sin(at) + y * Math.cos(at);
          return u > -2 && u < long && Math.abs(q) < thick;
        };
        if (d < 2.6) return W;
        if (hand((n / 4) * TAU - 1.2, 14, 1.3)) return W;
        if (hand((n / 4) * (TAU / 4) + 0.9, 9, 1.7)) return blood[2];
        const tick = wrap((a / TAU) * 12 + 0.5, 1);
        if (d > 13.5 && d < 16.5 && Math.abs(tick - 0.5) < 0.13) return blood[1];
        return d < 8 ? night[1] : night[0];
      },
    },
    // A hole in the night and the disk that falls into it
    hole: {
      frames: 4,
      w: 80,
      h: 62,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const disk = Math.hypot(x, (y - x * 0.12) * 3.1);
        const a = Math.atan2((y - x * 0.12) * 3.1, x);
        const front = y - x * 0.12 > 0;
        const swirl = Math.sin(a * 3 + disk * 0.3 - (n / 4) * TAU);
        if (disk < 38 && disk > 15 && (front || d > 15) && swirl > -0.35 + (disk - 15) * 0.03) return disk < 20 ? W : disk < 26 ? blood[1] : disk < 32 ? blood[2] : blood[3];
        if (d < 14) return night[0];
        if (d < 15.6) return W;
        if (d < 17.4) return night[3];
        // What it pulls in from above and below
        const s = Math.sin(Math.atan2(y, x) * 4 + d * 0.36 + (n / 4) * TAU);
        return d < 29 && s > 0.62 + (d - 17) * 0.02 ? (d < 23 ? night[3] : night[2]) : null;
      },
    },
    claw: {
      frames: 5,
      w: 92,
      h: 72,
      at: (n, x, y) => {
        const t = n / 4;
        for (let k = -1; k <= 1; k++) {
          const u = (y + 2 * k) / 34;
          const q = x - k * 19 + y * 0.42 - (1 - u * u) * 9;
          if (Math.abs(u) > 1 || u > t * 3 - 0.55 || u < t * 1.9 - 1.6) continue;
          const d = Math.abs(q) / ((1 - u * u) * 5.6 * (1 - t * 0.55) + 0.3);
          if (d < 1) return d < 0.4 ? W : d < 0.66 ? blood[1] : d < 0.86 ? blood[2] : blood[3];
        }
        return null;
      },
    },
  },
  rumbo: {
    // Three arms, every one of another color
    tri: {
      frames: 4,
      w: 42,
      h: 42,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = wrap(Math.atan2(y, x) - (n / 4) * (TAU / 3), TAU);
        const k = Math.floor(a / (TAU / 3));
        const u = wrap(a, TAU / 3) - TAU / 6;
        const bend = u + Math.max(0, d - 8) * 0.028;
        const wide = d * Math.abs(Math.sin(bend));
        if (d < 3.4) return W;
        if (d < 19.5 && Math.abs(bend) < 1.2 && wide < 4.6 - d * 0.1) {
          if (wide > 3.2 - d * 0.1 || d > 18.2) return INK;
          return d > 14.5 ? W : prism[(k * 2 + (d > 8.5 ? 1 : 0)) % 6];
        }
        return d < 5.4 ? INK : null;
      },
    },
    // A drill of light, tip down
    drill: {
      frames: 3,
      w: 46,
      h: 56,
      at: (n, x, y) => {
        const v = (y + 28) / 56; // 0 base, 1 tip
        const w = 20 * (1 - v) + 1;
        const d = Math.abs(x) / w;
        if (d > 1) return null;
        const groove = wrap(y - x * 0.5 - n * 4 + 40, 12);
        if (groove < 1.6 || d > 0.9) return groove < 1.6 ? W : INK;
        return prism[wrap(Math.floor((y - x * 0.5 - n * 4 + 40) / 12), 6)];
      },
    },
    // The Prism Star, open like a flower
    prism: {
      frames: 4,
      w: 88,
      h: 88,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = Math.atan2(y, x) + (n / 4) * (TAU / 12);
        const k = Math.floor(wrap((a / TAU) * 12, 12));
        const u = Math.abs(wrap((a / TAU) * 12, 1) - 0.5) * 2;
        const edge = 14 + (k % 2 ? 18 : 29) * (1 - u);
        if (d > edge) return null;
        if (d > edge - 2.2) return W;
        return d < 11 ? W : d < 15 ? hex('#fff6c8') : prism[(Math.floor(k / 2) + (d > 28 ? 1 : 0)) % 6];
      },
    },
  },
  niva: {
    // A snowflake as big as she is
    flake: {
      frames: 4,
      w: 64,
      h: 64,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = wrap(Math.atan2(y, x) + (n / 4) * (TAU / 6) + TAU / 12, TAU / 6) - TAU / 12;
        const [u, q] = [d * Math.cos(a), Math.abs(d * Math.sin(a))];
        if (d < 5) return d < 3 ? W : frost[2];
        if (u < 30 && q < 1.7) return W;
        for (const [at, long] of [[11, 7], [19, 8], [25, 4]]) {
          const branch = Math.abs(u - at - q * 0.62);
          if (q < long && branch < 1.5) return q < long * 0.5 ? frost[1] : frost[2];
        }
        return u < 31 && q < 3 ? frost[3] : null;
      },
    },
    // Ice that grows out of the ground in three points
    spire: {
      frames: 3,
      w: 52,
      h: 88,
      standing: true,
      at: (n, x, y) => {
        for (const [cx, wide, top, lean] of [[0, 11, -42, 0.03], [-13, 8, -8, -0.22], [13, 8, 2, 0.24]]) {
          const v = (44 - y) / (44 - top);
          if (v < 0 || v > 1) continue;
          const q = x - cx - lean * (44 - y);
          const w = wide * (v > 0.72 ? (1 - v) / 0.28 : 0.8 + v * 0.28);
          if (Math.abs(q) > w) continue;
          if (Math.abs(q) > w - 1.2) return q < 0 ? frost[1] : frost[4];
          if (wrap(y + q * 1.6 + n * 9, 27) < 3) return W;
          return q < -w * 0.2 ? frost[1] : q < w * 0.35 ? frost[2] : frost[3];
        }
        return hash2(Math.floor(x / 2) + 30, Math.floor((y + n * 5) / 2) + 40, 6) > 0.975 ? W : null;
      },
    },
  },
  tambo: {
    // The sound itself: rings that open as they go
    boom: {
      frames: 4,
      w: 66,
      h: 58,
      at: (n, x, y) => {
        for (let k = 0; k < 4; k++) {
          const r = 9 + k * 6.5 + n * 1.6;
          const cx = -22 + k * 9 + n * 2.2;
          const d = Math.hypot((x - cx) * 1.35, y);
          const a = Math.abs(Math.atan2(y, x - cx));
          const jag = (hash2(Math.floor(a * 7), k + n, 2) - 0.5) * 2.4;
          const off = Math.abs(d - r - jag);
          if (a < 1.3 && off < 3.6 - a * 1.6) return off > 2.6 - a * 1.4 ? volt[4] : k > 2 ? W : off < 1 ? volt[1] : volt[k > 1 ? 2 : 3];
        }
        return null;
      },
    },
    // Thunder as wide as a tree
    bolt: {
      frames: 3,
      w: 60,
      h: 112,
      standing: true,
      at: (n, x, y) => {
        const v = y + 56;
        const mid = zig(v, n, 26) * Math.min(1, (112 - v) / 18);
        const d = Math.abs(x - mid);
        if (d < 3.6) return W;
        if (d < 5.6) return volt[1];
        if (d < 7.4) return volt[2];
        for (const s of [-1, 1]) {
          const from = s > 0 ? 26 : 50;
          const b = Math.abs(x - zig(from, n, 26) - (v - from) * 0.7 * s + zig(v, n + 3, 7));
          if (v > from && v < from + 34 && b < 2 - (v - from) / 24) return b < 0.8 ? W : volt[2];
        }
        const foot = 112 - v;
        return foot < 9 && Math.abs(x) < 27 - foot * 2 ? volt[foot < 3 ? 0 : 2] : null;
      },
    },
    // The ground jumps
    quake: {
      frames: 4,
      w: 126,
      h: 46,
      standing: true,
      at: (n, x, y) => {
        const px = Math.abs(x);
        const up = 23 - y;
        for (let k = 0; k < 6; k++) {
          const at = 8 + k * 10 + n * 1.5;
          const tall = (30 - k * 3) * [0.6, 1, 0.8, 0.45][n] * (0.8 + hash2(k, x < 0 ? 1 : 2, 3) * 0.4);
          const w = 6.4 * (1 - up / tall);
          const q = px - at - up * 0.22;
          if (up < tall && Math.abs(q) < w) return Math.abs(q) > w - 1.2 ? hex('#33200f') : q > 0 ? hex('#7a4f2a') : hex('#b98348');
        }
        const ring = Math.abs(px - 48 - n * 3 + up * 1.4);
        return up < 14 && ring < 2.4 ? (ring < 1 ? W : volt[2]) : null;
      },
    },
  },
  oriel: {
    // A long splinter of mirror
    splinter: {
      frames: 4,
      w: 62,
      h: 26,
      at: (n, x, y) => {
        const u = (x + 30) / 60;
        const w = u > 0.62 ? 10 * (1 - u) / 0.38 : 10 * Math.pow(u / 0.62, 1.4);
        const d = Math.abs(y) / w;
        if (u < 0 || u > 1 || d > 1) return null;
        if (d > 0.82) return W;
        const face = y + (x - 6) * 0.22 < 0;
        if (wrap(x - y * 0.8 - n * 6, 24) < 4) return W;
        return face ? glass[1] : u < 0.4 ? glass[4] : glass[u > 0.7 ? 2 : 3];
      },
    },
    // A mirror taller than anybody
    mirror: {
      frames: 4,
      w: 46,
      h: 92,
      standing: true,
      at: (n, x, y) => {
        const e = Math.hypot(x / 21, (y + 6) / 38);
        if (e < 1) {
          if (e > 0.94) return glass[4];
          if (e > 0.82) return Math.sin(Math.atan2(y + 6, x) * 12) > 0 ? hex('#ffe9a8') : hex('#e0a83c');
          if (e > 0.77) return glass[4];
          const gleam = wrap(x + y * 0.7 + n * 7, 28);
          if (gleam < 3) return W;
          // Somebody looks from the other side
          if (Math.hypot(x, y + 14) < 6 || (y > -8 && Math.abs(x) < 8 + (y + 8) * 0.08 && y < 26)) return glass[4];
          return gleam < 12 ? glass[1] : glass[2];
        }
        // Feet
        return y > 30 && Math.abs(Math.abs(x) - (y - 26) * 0.9) < 2.4 ? hex('#e0a83c') : y < -42 && Math.hypot(x, y + 45) < 3.4 ? glass[3] : null;
      },
    },
    // A cut gem that breaks the light in seven
    gem: {
      frames: 4,
      w: 76,
      h: 76,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = Math.atan2(y, x) + (n / 4) * (TAU / 8);
        const k = Math.floor(wrap((a / TAU) * 8, 8));
        const u = wrap((a / TAU) * 8, 1) - 0.5;
        const edge = 26 / Math.cos((u * TAU) / 8);
        if (d < edge) {
          if (d > edge - 1.8 || Math.abs(d * Math.sin(((Math.abs(u) - 0.5) * TAU) / 8)) < 0.7) return W;
          if (d < 11) return d > 9.6 ? W : glass[1];
          return prism[k % 6];
        }
        return Math.abs(u) < 0.2 && d < 37 ? prism[k % 6] : null;
      },
    },
  },
  nadir: {
    // A star that falls with its tail on fire
    star: {
      frames: 3,
      w: 64,
      h: 96,
      standing: true,
      at: (n, x, y) => {
        const d = Math.hypot(x, y - 24);
        if (d < 22) {
          const crack = Math.abs(Math.sin(x * 0.42 + n) * 6 + (y - 24) * 0.8 - x * 0.3);
          if (d > 19.6) return dusk[2];
          return crack < 2 ? dusk[0] : crack < 4 ? dusk[2] : d > 14 ? dusk[4] : hex('#331246');
        }
        const v = (24 - y) / 72;
        if (v < 0 || v > 1) return null;
        const w = 23 * Math.pow(1 - v, 0.8) + Math.sin(y * 0.3 + n * 2.1) * 3 * v;
        if (w < 0.5) return null;
        const k = Math.abs(x + Math.sin(y * 0.15 + n * 2.1) * 5 * v) / w;
        return k > 1 ? null : k < 0.25 ? dusk[1] : k < 0.55 ? dusk[2] : k < 0.82 ? dusk[3] : dusk[4];
      },
    },
    // A fist inside a comet, that goes to the right
    comet: {
      frames: 3,
      w: 96,
      h: 60,
      at: (n, x, y) => {
        const nose = Math.hypot(x - 20, y);
        if (nose < 24 && x > 14) return nose > 21.5 ? W : nose > 18.5 ? dusk[1] : nose > 15 ? dusk[2] : null;
        const u = (20 - x) / 66;
        if (u < 0 || u > 1) return null;
        const w = 24 * (1 - u * 0.8) + Math.sin(x * 0.3 + n * 2.1) * 4 * u;
        const d = Math.abs(y + Math.sin(x * 0.12 + n) * 4 * u) / w;
        if (d > 1) return null;
        if (d > 0.84) return u < 0.35 ? dusk[2] : dusk[4];
        if (d > 0.6) return u < 0.5 ? dusk[3] : dusk[4];
        return hash2(Math.floor((x + n * 6) / 2) + 60, Math.floor(y / 2) + 30, 5) > 0.93 ? W : wrap(x + n * 8, 19) < 3 ? dusk[1] : null;
      },
    },
    // Stars joined by lines that break when it hits
    chart: {
      frames: 4,
      w: 110,
      h: 80,
      at: (n, x, y) => {
        const pts = [[-48, 20], [-30, -18], [-8, 4], [12, -30], [30, -4], [48, -22], [38, 26]];
        for (const [i, [px, py]] of pts.entries()) {
          const [dx, dy] = [Math.abs(x - px), Math.abs(y - py)];
          const big = (i + n) % 3 === 0 ? 9 : 6;
          if (dx + dy < big * 0.55 || (dx < 1.1 && dy < big) || (dy < 1.1 && dx < big)) return i % 2 ? dusk[1] : W;
        }
        for (let i = 0; i < pts.length - 1; i++) {
          const [[ax, ay], [bx, by]] = [pts[i], pts[i + 1]];
          const [dx, dy] = [bx - ax, by - ay];
          const t = ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy);
          if (t < 0 || t > 1 || Math.abs((x - ax) * dy - (y - ay) * dx) / Math.hypot(dx, dy) > 1) continue;
          return wrap(t * 7 - n * 0.5, 1) < 0.66 ? dusk[2] : null;
        }
        return null;
      },
    },
  },
  zarek: {
    // Four claws tear the air, from above to below
    rake: {
      frames: 5,
      w: 76,
      h: 76,
      at: (n, x, y) => {
        const from = -36 + Math.max(0, n - 1) * 15; // Where the marks begin and end
        const to = -10 + n * 18;
        if (y < from || y > to) return null;
        const t = (y - from) / Math.max(1, Math.min(37, to) - from);
        for (let k = 0; k < 4; k++) {
          const cx = -21 + k * 14 - y * 0.36 + Math.sin((y + 38) * 0.05) * 5;
          const w = (k === 0 || k === 3 ? 3.4 : 5) * Math.sin(Math.min(1, t) * Math.PI) * (n > 3 ? 0.6 : 1) + 0.4;
          const d = Math.abs(x - cx) / w;
          if (d < 1) return d < 0.45 ? W : d < 0.75 ? silver[1] : silver[3];
        }
        return null;
      },
    },
    // The head of a lion made of light, that goes to the right with its mouth open
    maw: {
      frames: 3,
      w: 96,
      h: 96,
      at: (n, x, y) => beastHead(n, (x - 13) / 3.2, y / 3.2, silver),
    },
    // A roar: rings that open to the right
    roar: {
      frames: 4,
      w: 72,
      h: 92,
      at: (n, x, y) => {
        const d = Math.hypot(x + 40, y * 0.86);
        const a = Math.atan2(y * 0.86, x + 40);
        if (Math.abs(a) > 1) return null;
        const band = wrap(d - n * 5 + Math.sin(a * 14) * 1.6, 20);
        const w = 7 * (1 - Math.abs(a)) * Math.min(1, d / 40);
        return d < 10 || d > 72 || band > w ? null : band < w * 0.35 ? W : band < w * 0.7 ? silver[1] : silver[d > 50 ? 3 : 2];
      },
    },
  },
  mirela: {
    // A crane of ink with fire in its feathers, that flies to the right
    bird: {
      frames: 4,
      w: 84,
      h: 72,
      at: (n, x, y) => {
        const beat = [1, 0.25, -0.75, 0.25][n];
        // Head and beak
        if (Math.hypot(x - 27, y + 5) < 4.6) return Math.hypot(x - 28.6, y + 6) < 1.4 ? verse[0] : y < -6.6 ? verse[2] : verse[4];
        if (x > 30 && x < 41 && Math.abs(y + 4.4) < (41 - x) * 0.2) return verse[2];
        // A long neck
        const neck = (x - 8) / 17;
        if (neck > 0 && neck < 1 && Math.abs(y - (2 - neck * 6.6 + Math.sin(neck * 3.1) * -2)) < 2.6) return verse[0];
        if (Math.hypot(x / 13, (y - 2) / 5.6) < 1) return y < 0 ? verse[0] : verse[1];
        // Wings with long feathers
        for (const s of [1, 0.72]) {
          const u = (10 - x) / (40 * s);
          if (u < 0 || u > 1) continue;
          const lift = 2 - beat * Math.sin(u * 2.1) * 30 * s;
          const wide = (s === 1 ? 10 : 7) * Math.sin(Math.min(1, u * 1.5 + 0.35) * Math.PI * 0.5) * (1 - u * u * 0.7);
          const off = (y - lift) * (beat < -0.2 ? -1 : 1);
          if (off < -2.6 || off > wide) continue;
          const plume = wrap(x + off * 0.5, 5);
          if (off < -0.6) return verse[4];
          return off > wide * 0.62 ? (plume < 2 ? null : verse[4]) : plume < 1 ? verse[3] : u > 0.6 ? verse[2] : verse[0];
        }
        // And a tail that writes
        const t = (-8 - x) / 32;
        if (t > 0 && t < 1) for (const k of [-1, 0, 1]) if (Math.abs(y - 3 - k * t * 9 - Math.sin(t * 6 + n * 1.57 + k) * 2.4) < 2.4 * (1 - t)) return k ? verse[2] : verse[4];
        return null;
      },
    },
    // The blot stands up, and it has words inside
    pool: {
      frames: 4,
      w: 76,
      h: 60,
      standing: true,
      at: (n, x, y) => {
        const d = Math.hypot(x / 36, (y - 22) / 7.4);
        if (d < 1) return d > 0.9 ? verse[2] : d > 0.78 ? verse[3] : Math.hypot((x + 10 - n * 3) / 9, (y - 19.6) / 1.6) < 1 ? verse[0] : verse[4];
        // Strokes that go up and come undone
        for (const [cx, k, w] of [[-20, 0, 5], [-4, 2, 7], [13, 1, 6], [25, 3, 4]]) {
          const age = wrap(n + k, 4);
          const cy = 14 - age * 9;
          const [dx, dy] = [x - cx, y - cy];
          if (Math.abs(dx) > w || Math.abs(dy) > 5) continue;
          if (hash2(Math.floor(x) + 50, Math.floor(y) + 50, 4) < age * 0.17) continue;
          const bar = Math.abs(dy + 3) < 1 || Math.abs(dx - Math.sin(dy + k) * 0.6) < 1.1 || (Math.abs(dy - 2.6) < 1 && dx * (k % 2 ? 1 : -1) > -1);
          if (bar) return age > 2 ? verse[2] : verse[4];
        }
        return null;
      },
    },
    // One stroke of the brush, wet at the beginning and dry at the end
    stroke: {
      frames: 5,
      w: 92,
      h: 84,
      at: (n, x, y) => {
        const d = Math.hypot(x + 14, y);
        const a = Math.atan2(y, x + 14); // From above to below
        const head = -1.75 + Math.min(1, (n + 1) / 3) * 3.2;
        const tail = -1.75 + Math.max(0, n - 1) * 0.72;
        if (a > head || a < tail) return null;
        const t = (a - tail) / Math.max(0.2, head - tail);
        const w = 12 * Math.sin(Math.min(1, 0.18 + t * 0.85) * Math.PI * 0.82);
        const off = (d - 40) / w;
        if (Math.abs(off) > 1) return null;
        // The hairs of the brush leave paper between them
        if (hash2(Math.floor((off + 1) * 7), 3, 5) > 0.62 && t < 0.5 - n * 0.03) return null;
        return off > 0.72 ? verse[0] : off > 0.45 ? verse[2] : off < -0.6 ? verse[3] : verse[4];
      },
    },
    // Her signature
    seal: {
      frames: 2,
      w: 62,
      h: 62,
      at: (n, x, y) => {
        const e = Math.max(Math.abs(x), Math.abs(y));
        if (e > 29 || hash2(Math.floor(x / 2) + 40, Math.floor(y / 2) + 40, n) > (e > 24 ? 0.86 : 0.975)) return null;
        if (e > 24) return verse[2];
        if (e > 21) return verse[0];
        // An eye that is also a sun over the water
        const eye = Math.hypot(x / 15, (y + 4) / 8);
        if (eye < 1) return Math.hypot(x, y + 4) < 5 ? verse[0] : eye > 0.74 ? verse[0] : verse[2];
        for (const k of [9, 15]) if (Math.abs(y - k - Math.sin(x * 0.5) * 1.5) < 1.2) return verse[0];
        return verse[2];
      },
    },
  },
  boldo: {
    // The bramble of a whole century, in flower
    bramble: {
      frames: 3,
      w: 72,
      h: 96,
      standing: true,
      at: (n, x, y) => {
        const v = (48 - y) / 96;
        let hit: RGBA | null = null;
        for (const [side, thick, top, ph] of [[1, 8, 0.8, 0.4], [-1, 9, 0.98, 2.6], [1, 5.6, 0.66, 4.4]]) {
          if (v > top) continue;
          const u = v / top;
          const cx = side * Math.sin(u * 4.6 + ph) * 14 * (1 - u * 0.3) + side * (1 - u) * 5;
          const r = thick * (1 - u * 0.84);
          const off = x - cx;
          const spike = 9 - Math.abs(wrap(y, 11) - 5.5) * 2.8;
          const out = Math.floor((y + 48) / 11) % 2 ? 1 : -1;
          if (Math.abs(off) < r) {
            // The sap runs inside
            const vein = Math.abs(off - Math.sin(y * 0.3 + n * 2.1) * r * 0.4);
            hit = off < -r + 2 ? sap[2] : vein < 1.1 ? sap[1] : off > r - 2 ? hex('#21150b') : sap[4];
          } else if (!hit && off * out > 0 && Math.abs(off) < r + Math.max(0, spike) && u < 0.94) hit = Math.abs(off) > r + spike - 2.6 ? W : sap[2];
          // A flower at the point
          const [fx, fy] = [x - side * Math.sin(4.6 + ph) * 9.8, y - (48 - top * 96) - 4];
          const f = Math.hypot(fx, fy);
          if (f < 8.4 && f < 5 + 3.4 * Math.abs(Math.cos(Math.atan2(fy, fx) * 2.5 + n * 0.3))) return f < 2.4 ? hex('#ffb347') : f < 4.4 ? W : hex('#ffd6ee');
        }
        return hit;
      },
    },
    // Leaves that turn around him
    leaves: {
      frames: 4,
      w: 104,
      h: 100,
      at: (n, x, y) => {
        for (let k = 0; k < 16; k++) {
          const a = (k / 16) * TAU * 2.4 + (n / 4) * (TAU / 6);
          const far = 20 + (k % 5) * 7.4;
          const [px, py] = [Math.cos(a) * far, Math.sin(a) * far * 0.9];
          const turn = a + 1.5 + (k % 3) * 0.4;
          const [dx, dy] = [x - px, y - py];
          const u = (dx * Math.cos(turn) + dy * Math.sin(turn)) / 8;
          const q = (-dx * Math.sin(turn) + dy * Math.cos(turn)) / 3.8;
          if (Math.abs(u) > 1 || Math.abs(q) > 1 - u * u) continue;
          return Math.abs(q) < 0.2 ? sap[1] : q < 0 ? sap[2] : k % 4 ? sap[3] : hex('#ffb347');
        }
        return null;
      },
    },
  },
  alba: {
    // Not one ray but the whole horizon, that goes to the right
    lance: {
      frames: 3,
      w: 112,
      h: 40,
      at: (n, x, y) => {
        const u = (x + 56) / 112;
        const w = (u > 0.78 ? 15 * ((1 - u) / 0.22) : 1.5 + 13.5 * Math.pow(u / 0.78, 1.7)) + Math.sin(x * 0.4 + n * 2.1) * (1 - u);
        const d = Math.abs(y) / w;
        if (d < 1) return d < 0.36 ? W : d < 0.6 ? morning[1] : d < 0.82 ? morning[2] : morning[3];
        // Rings of light around it
        for (const cx of [-14, 8, 26]) {
          const e = Math.hypot((x - cx - n * 3) / 4, y / (11 + (cx + 14) * 0.18));
          if (Math.abs(e - 1) < 0.16) return morning[1];
        }
        return null;
      },
    },
    sunrise: {
      frames: 3,
      w: 88,
      h: 104,
      standing: true,
      at: (n, x, y) => {
        const v = (52 - y) / 104;
        const d = Math.hypot(x, y - 52);
        const a = Math.atan2(y - 52, x);
        if (d < 26) return d > 23.6 ? morning[4] : d > 18 ? morning[3] : d > 11 ? morning[2] : d > 5 ? morning[1] : W;
        const ray = Math.abs(wrap((a / TAU) * 22 + n / 3, 1) - 0.5) * 2;
        if (d < 28 + ray * 14 && ray > 0.3) return ray > 0.72 ? morning[2] : morning[3];
        const w = 17 * (1 - v * 0.4) + Math.sin(y * 0.22 + n * 2.1) * 2;
        const k = Math.abs(x) / w;
        if (k > 1 || v > 0.98 - k * 0.1) return null;
        return k < 0.34 ? W : k < 0.6 ? morning[1] : k < 0.84 ? morning[2] : morning[3];
      },
    },
    // A sun with veils of every color
    halo: {
      frames: 4,
      w: 100,
      h: 100,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = Math.atan2(y, x);
        if (d < 14) return d < 11 ? W : morning[1];
        const ray = Math.abs(wrap((a / TAU) * 12 + n / 4, 1) - 0.5) * 2;
        if (d < 22) return ray > 0.4 ? morning[2] : d < 18 ? morning[1] : null;
        // Three veils that wave
        for (let k = 0; k < 3; k++) {
          const r = 27 + k * 8 + Math.sin(a * (3 + k) + (n / 4) * TAU + k) * 2.6;
          const off = Math.abs(d - r);
          if (off < 2.9) return off < 0.9 ? W : prism[wrap(Math.floor((a / TAU) * 6 + k * 2), 6)];
        }
        return null;
      },
    },
  },
};
