// ============================================================================
// Phase 2 of the awakening: what only it has. Every fighter gets a crest that
// floats behind them and the art of their Ultra; the effects of phase 1 come
// back in the colors of `tones`, from the brightest to the darkest. Phase 3 is
// all of that once more, in the colors of its own light.
// ============================================================================

import type { FighterId } from '../types';
import { INVERSE_FIRST, INVERSE_FORM, isFusion } from '../types';
import { seg, type FusionPiece, type Tones } from './art';
import { AtlasBuilder, type AtlasData } from './atlas';
import { AWAKENED_FX, beastHead, zig, type FxArt } from './awakenedFx';
import { auraOf, lineOf, PRISM } from './awakening';
import { BOSS_ART } from './bosses';
import { paint, steps } from './fxArt';
import { FUSION_ART } from './fusion';
import { INVERSE_ART } from './inverse';
import { hash2, hex, mix, PixelCanvas, type RGBA } from './pixels';

interface PhaseTwo {
  tones: Tones;
  /** Rumbo keeps every color of the prism: only the whites and the blacks trade places. */
  prismatic?: boolean;
  /** Four frames, measured from the chest. */
  crest: FxArt;
  ultra: FxArt;
}

const TAU = Math.PI * 2;
const W = hex('#ffffff');
const wrap = (v: number, n: number) => ((v % n) + n) % n;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const soft = (c: RGBA, a: number): RGBA => [c[0], c[1], c[2], a];
const prism = PRISM.map((c) => hex(c));

const TONES: Record<FighterId, PhaseTwo['tones']> = {
  kairo: ['#ffffff', '#fff2a0', '#ffcc33', '#9a5cff', '#3f1f9c'],
  bram: ['#ffffff', '#ffe27a', '#ff5a1f', '#a3121f', '#2b1420'],
  vesper: ['#ffffff', '#b8ffe6', '#19f5b4', '#0f8f9c', '#101a3a'],
  cora: ['#ffffff', '#c2f4ff', '#4f9dff', '#4b3fe0', '#1a1060'],
  solis: ['#ffffff', '#ffe9c2', '#ff8f4d', '#f0305a', '#7a1250'],
  umbra: ['#ffffff', '#fff0b0', '#f2c14e', '#1fb8a6', '#0c2f3f'],
  rumbo: ['#ffffff', '#fff2b0', '#ffd23f', '#5f8bff', '#1f2470'],
  niva: ['#ffffff', '#d8ffe8', '#5cf0b0', '#a86bff', '#2a1f7a'],
  tambo: ['#ffffff', '#fff9b0', '#8fb4ff', '#4a5cd8', '#171c4a'],
  oriel: ['#ffffff', '#ffe9b8', '#ff7ab8', '#c02f8a', '#3a1048'],
  nadir: ['#ffffff', '#dfe6ff', '#8fa8ff', '#3f5cff', '#101a5c'],
  zarek: ['#ffffff', '#fff0b4', '#ffc02e', '#dc5a1c', '#4a1410'],
  mirela: ['#ffffff', '#fff0b8', '#ffc83d', '#6a4fe0', '#150c3f'],
  boldo: ['#ffffff', '#fff0a8', '#ff9a2e', '#7f95b8', '#1a2136'],
  alba: ['#ffffff', '#fff4b8', '#ffc21f', '#3fa8ff', '#8a4a00'],
  reves: BOSS_ART.reves.tones,
  bruma: BOSS_ART.bruma.tones,
  ascua: BOSS_ART.ascua.tones,
};

const tone = (id: FighterId) => TONES[id].map((c) => hex(c));
const K = tone('kairo');
const B = tone('bram');
const V = tone('vesper');
const C = tone('cora');
const S = tone('solis');
const U = tone('umbra');
const R = tone('rumbo');
const N = tone('niva');
const T = tone('tambo');
const O = tone('oriel');
const D = tone('nadir');
const Z = tone('zarek');
const M = tone('mirela');
const F = tone('boldo');
const A = tone('alba');

export const PHASE_TWO: Record<FighterId, PhaseTwo> = {
  kairo: {
    tones: TONES.kairo,
    // A ring of lightning that ties seven storms together
    crest: {
      frames: 4,
      w: 92,
      h: 92,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = Math.atan2(y, x);
        for (let k = 0; k < 7; k++) {
          const at = (k / 7) * TAU + (n / 4) * (TAU / 7);
          const [ox, oy] = [x - Math.cos(at) * 35, y - Math.sin(at) * 35];
          const e = Math.hypot(ox, oy);
          if (e > 8) continue;
          const swirl = Math.sin(Math.atan2(oy, ox) * 2 + e * 0.9 - (n / 4) * TAU);
          return e > 6.6 ? K[4] : swirl > 0.1 ? K[1] : e < 3 ? W : K[2];
        }
        const jag = (hash2(Math.floor(a * 9), n, 4) - 0.5) * 5;
        const line = Math.abs(d - 35 - jag);
        if (line < 1.1) return W;
        if (line < 2.3) return K[2];
        const inner = Math.abs(d - 27 + jag * 0.6);
        return inner < 0.9 ? K[3] : null;
      },
    },
    // An open palm of wind, fingers up
    ultra: {
      frames: 2,
      w: 62,
      h: 70,
      at: (n, x, y) => {
        const palm = Math.hypot(x / 16, (y - 12) / 17);
        let d = palm < 1 ? (palm - 1) * 14 : 99;
        for (const [x0, y0, x1, y1, r] of [[-11, 4, -14, -17, 4], [-4, 0, -5, -26, 4.3], [4, 0, 5, -25, 4.3], [11, 4, 14, -15, 3.8], [-12, 18, -25, 5, 4.3]]) d = Math.min(d, seg(x, y, x0, y0, x1, y1) - r);
        if (d > 2.4) return null;
        if (d > 0.8) return K[3];
        if (d > -0.8) return W;
        // The wind turns in the middle of the hand
        const e = Math.hypot(x, y - 12);
        if (e < 12) return Math.sin(Math.atan2(y - 12, x) * 2 + e * 0.75 + n * 3) > 0 ? K[1] : K[2];
        return d > -2.2 ? K[1] : K[2];
      },
    },
  },
  bram: {
    tones: TONES.bram,
    // Peaks of black rock on his back, open and full of fire
    crest: {
      frames: 4,
      w: 104,
      h: 86,
      at: (n, x, y) => {
        const s = x < 0 ? -1 : 1;
        const px = Math.abs(x);
        for (const [tx, ty, base] of [[16, -40, 9], [35, -30, 10], [47, -6, 9]]) {
          const [bx, by] = [8, 14];
          const [dx, dy] = [tx - bx, ty - by];
          const long = Math.hypot(dx, dy);
          const u = ((px - bx) * dx + (y - by) * dy) / (long * long);
          const q = Math.abs((px - bx) * dy - (y - by) * dx) / long;
          if (u < 0) continue;
          // Fire comes out of the tip
          if (u > 0.84 && u < 1.3) {
            const w = (1.3 - u) * 13 + Math.sin(u * 22 + n * 1.6 + s) * 1.6;
            if (q < w) return q < w * 0.4 ? B[1] : q < w * 0.75 ? hex('#ff9a2e') : B[2];
          }
          if (u > 1) continue;
          const w = base * (1 - u * 0.72) + (hash2(Math.floor(u * 9), tx, 2) - 0.5) * 3;
          if (q > w) continue;
          if (q > w - 1.4) return hex('#160a12');
          const crack = Math.abs(q - (hash2(Math.floor(u * 11), tx, 7) * w - 1)) < 1.2;
          return crack ? (hash2(Math.floor(u * 11), n, 3) > 0.45 ? B[1] : B[2]) : u > 0.7 ? B[3] : hex('#43242e');
        }
        return null;
      },
    },
    // An anvil just out of the fire
    ultra: {
      frames: 3,
      w: 78,
      h: 52,
      standing: true,
      at: (n, x, y) => {
        // Seen from the side: a long face with its horn, a thin waist and a wide foot
        const half = y < -10 ? 21 : y < 12 ? 7 + Math.pow(Math.abs(y - 1) / 11, 3) * 12 : 21 + (y - 12) * 0.35;
        const horn = x > 21 && x < 38 && y >= -25 && y < -25 + 15 * Math.sqrt(1 - (x - 21) / 17);
        const heel = x < -21 && x > -30 && y >= -25 && y < -16;
        const body = y >= -25 && Math.abs(x) <= half;
        if (!body && !horn && !heel) return null;
        if (y < -22) return W;
        if (y < -19) return B[1];
        const side = body && !horn && !heel && half - Math.abs(x) < 2 && !(y < -10 && x > 0) && !(y < -16 && x < 0);
        if (side || y > 24 || (y > -12 && y < -10 && Math.abs(x) > 9) || (horn && y > -28 + 15 * Math.sqrt(1 - (x - 21) / 17))) return hex('#160a12');
        if (y < -16) return B[2];
        // The fire that is left inside
        const crack = Math.abs(x - Math.sin(y * 0.45 + 1) * 4);
        if (crack < 1.2) return n === 1 ? W : B[1];
        if (crack < 2.6) return B[2];
        return x < 0 ? hex('#9c4650') : hex('#6b3040');
      },
    },
  },
  vesper: {
    tones: TONES.vesper,
    // Six blades of light, open like wings
    crest: {
      frames: 4,
      w: 116,
      h: 86,
      at: (n, x, y) => {
        const px = Math.abs(x);
        for (const [i, deg] of [58, 24, -14].entries()) {
          const a = (-deg * Math.PI) / 180 + Math.sin((n / 4) * TAU + i) * 0.05;
          const u = (px - 9) * Math.cos(a) + (y - 2) * Math.sin(a);
          const q = Math.abs(-(px - 9) * Math.sin(a) + (y - 2) * Math.cos(a));
          const long = 46 - i * 5;
          if (u < 0 || u > long) continue;
          const w = u < 10 ? u * 0.62 : 6.4 * (1 - (u - 10) / (long - 10));
          if (q > w + 0.6) continue;
          if (q > w - 1.1) return V[1];
          return wrap(u - n * 3, 12) < 3 ? W : Math.floor(y) % 2 ? soft(V[2], 210) : soft(V[3], 130);
        }
        return null;
      },
    },
    // A cut like a full moon
    ultra: {
      frames: 5,
      w: 120,
      h: 120,
      at: (n, x, y) => {
        const t = n / 4;
        const d = Math.hypot(x, y);
        const a = wrap(Math.atan2(y, x) + 2.4, TAU) / TAU; // Goes around from above
        if (a > t * 2.6 + 0.3 || a < t * 1.5 - 0.85) return null;
        const thick = 15 * Math.sin(a * Math.PI) * (1 - t * 0.55) + 0.6;
        const k = (57 - d) / thick;
        if (k < 0 || k > 1) return null;
        return k < 0.34 ? W : k < 0.58 ? V[1] : k < 0.8 ? V[2] : V[3];
      },
    },
  },
  cora: {
    tones: TONES.cora,
    // Two great fins of water
    crest: {
      frames: 4,
      w: 118,
      h: 92,
      at: (n, x, y) => {
        const px = Math.abs(x);
        const flap = Math.sin((n / 4) * TAU) * 2.5;
        const u = (px - 5) / 50; // 0 at the back, 1 at the tip
        if (u < 0 || u > 1) return null;
        const top = 6 - Math.sin(u * 2.5) * 42 + Math.pow(u, 5) * 26 + flap * u;
        const low = 16 - u * 20 + Math.pow(u, 6) * 14 + Math.abs(Math.sin(u * 9.4)) * 7 + flap * u;
        if (y < top || y > low) return null;
        if (y < top + 1.6) return W;
        if (y < top + 4.5) return C[1];
        if (y > low - 1.6) return C[1];
        // Ribs that open like a fan
        const rib = wrap(((y - top) / (low - top)) * 5 - u * 1.2, 1);
        if (rib < 0.16) return C[1];
        return wrap(px * 0.7 + y * 0.5 - n * 3, 12) < 3 ? soft(C[2], 235) : soft(C[3], 190);
      },
    },
    // Jaws as big as a boat: 0 wide open, 3 shut
    ultra: {
      frames: 4,
      w: 118,
      h: 96,
      standing: true,
      at: (n, x, y) => {
        const s = x < 0 ? -1 : 1;
        const open = [26, 16, 7, 0][n];
        const px = Math.abs(x) - open * clamp((48 - y) / 96, 0, 1);
        const v = (48 - y) / 92; // 0 ground, 1 tip
        if (v < 0 || v > 1) return null;
        const outer = 33 * Math.sqrt(Math.max(0, 1 - v * v)) + 2;
        const thick = 14 - v * 6;
        const k = (outer - px) / thick;
        if (k < 0 || px < 0) return null;
        if (k < 1) {
          if (k < 0.12) return C[4];
          if (k < 0.3) return C[1];
          // An eye on each side
          const eye = Math.hypot(px - outer + thick * 0.5, y + 14);
          if (eye < 3.4) return eye < 1.6 ? hex('#1a0a2a') : hex('#ffe95c');
          return wrap(y + px * 0.4 + s, 9) < 2 ? C[2] : k > 0.86 ? C[4] : C[3];
        }
        // Teeth
        const tooth = wrap(y + 2, 13) / 13;
        const long = 13 * (1 - Math.abs(tooth - 0.5) * 2) * (1 - v * 0.3);
        const into = outer - thick - px;
        return v > 0.06 && v < 0.9 && into < long ? (into > long - 1.4 ? C[1] : W) : null;
      },
    },
  },
  solis: {
    tones: TONES.solis,
    // The disk of the second sun behind his head
    crest: {
      frames: 4,
      w: 100,
      h: 100,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = Math.atan2(y, x) + (n / 4) * (TAU / 12);
        const k = wrap((a / TAU) * 12, 1);
        const long = Math.floor(wrap((a / TAU) * 12, 12)) % 2 ? 40 : 49;
        const u = Math.abs(k - 0.5) * 2;
        if (d > 30 && d < 30 + (long - 30) * (1 - u)) return d < 34 ? S[1] : d < 40 ? S[2] : S[3];
        if (d > 25 && d < 28.5) return d > 26.2 && d < 27.4 ? W : S[1];
        if (d > 21 && d < 23) return Math.sin(a * 24) > 0 ? S[2] : null;
        return d < 21 ? soft(S[3], 60 + Math.floor(d * 3)) : null;
      },
    },
    // A sun that falls, with its tail up
    ultra: {
      frames: 3,
      w: 56,
      h: 104,
      standing: true,
      at: (n, x, y) => {
        const d = Math.hypot(x, y - 28);
        if (d < 21) return d > 18.5 ? S[2] : steps(Math.hypot(x + 5, y - 23) / 26, [W, W, S[1], hex('#ffc46a'), S[2]]);
        const v = (28 - y) / 80; // Along the tail
        if (v < 0 || v > 1) return null;
        const w = 24 * (1 - v) + Math.sin(y * 0.24 + n * 2.1) * 3 * v + 1;
        const k = Math.abs(x + Math.sin(y * 0.13 + n * 2.1) * 4 * v) / w;
        if (k > 1) return null;
        return k < 0.3 ? S[1] : k < 0.55 ? hex('#ffc46a') : k < 0.8 ? S[2] : S[3];
      },
    },
  },
  umbra: {
    tones: TONES.umbra,
    // The great clock follows him
    crest: {
      frames: 4,
      w: 102,
      h: 102,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = Math.atan2(y, x);
        const tooth = Math.cos((a + (n / 4) * (TAU / 16)) * 16) > 0 ? 50 : 45;
        if (d > tooth) return null;
        if (d > 43) return d > tooth - 1.5 ? U[4] : U[2];
        if (d > 41) return U[1];
        if (d > 39.5) return U[4];
        const hour = wrap((a / TAU) * 12 + 0.5, 1) - 0.5;
        if (d > 30 && Math.abs(hour) < (Math.round((a / TAU) * 12) % 3 === 0 ? 0.13 : 0.06)) return W;
        const hand = (at: number, long: number, thick: number) => {
          const u = x * Math.cos(at) + y * Math.sin(at);
          return u > 0 && u < long && Math.abs(-x * Math.sin(at) + y * Math.cos(at)) < thick * (1 - u / long) + 0.7;
        };
        if (hand((-n / 4) * TAU, 37, 3)) return U[1]; // Backwards
        if (hand((-n / 4) * (TAU / 12) - 1, 26, 3.6)) return U[3];
        return d < 39.5 ? soft(U[4], (Math.floor(d / 3) % 2 ? 120 : 160)) : null;
      },
    },
    // An hourglass big enough for somebody: the sand goes from 0 to 3
    ultra: {
      frames: 4,
      w: 88,
      h: 112,
      standing: true,
      at: (n, x, y) => {
        const v = y / 56; // -1 top, 1 ground
        const px = Math.abs(x);
        if (Math.abs(v) > 0.88) {
          const w = Math.abs(v) > 0.95 ? 41 : 36;
          if (px > w) return null;
          return px > w - 1.6 || Math.abs(v) > 0.985 ? U[4] : wrap(x, 9) < 2 ? U[1] : U[2];
        }
        // Brass posts at the sides
        if (px > 33 && px < 37) return px < 34.2 ? U[1] : U[2];
        const w = 5 + 26 * Math.sqrt(1 - Math.pow(1 - Math.min(1, Math.abs(v) / 0.62), 2));
        const k = w - px;
        if (k < 0) return null;
        if (k < 1.6) return W;
        if (k < 3) return soft(U[3], 220);
        const left = 0.82 * (1 - n / 3);
        if (v < 0 && -v < left) return hash2(x, y, n) > 0.75 ? U[1] : U[2];
        if (px < 1.6 && n < 3 && v < 0.8) return U[1];
        if (v > 0.88 - n * 0.2 + (px / 31) * 0.16) return hash2(x, y, n) > 0.75 ? U[1] : U[2];
        return x < -w * 0.45 && x > -w * 0.62 ? soft(W, 150) : soft(U[3], 60);
      },
    },
  },
  rumbo: {
    tones: TONES.rumbo,
    prismatic: true,
    // The compass of the explorer, with every realm around it
    crest: {
      frames: 4,
      w: 104,
      h: 104,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = Math.atan2(y, x);
        for (let k = 0; k < 6; k++) {
          const at = (k / 6) * TAU + (n / 4) * (TAU / 6);
          const e = Math.hypot(x - Math.cos(at) * 44, y - Math.sin(at) * 44);
          if (e < 6.5) return e > 5.2 ? W : e < 2 ? W : prism[k];
        }
        if (Math.abs(d - 44) < 0.8) return R[2];
        // The rose: four long points and four short ones
        const q = wrap((a / TAU) * 8 + 0.5, 1) - 0.5;
        const long = wrap(Math.round((a / TAU) * 8), 2) ? 25 : 39;
        const w = (1 - d / long) * 0.95;
        if (d < long && Math.abs(q) < w * 0.52) return Math.abs(q) > w * 0.52 - 0.05 - 0.6 / d ? R[1] : q > 0 ? R[2] : R[3];
        return Math.abs(d - 29) < 1 ? R[1] : null;
      },
    },
    // A door to another realm
    ultra: {
      frames: 4,
      w: 54,
      h: 104,
      at: (n, x, y) => {
        const e = Math.hypot(x / 25, y / 50);
        const a = Math.atan2(y / 50, x / 25);
        if (e > 1) return null;
        if (e > 0.93) return W;
        if (e > 0.8) return prism[wrap(Math.floor((a / TAU) * 6 + (n / 4) * 6), 6)];
        if (e > 0.75) return W;
        const swirl = Math.sin(a * 2 + e * 9 - (n / 4) * TAU);
        if (hash2(Math.floor(x / 2) + 40, Math.floor(y / 2) + 60, n) > 0.965) return W;
        return swirl > 0.55 ? R[1] : swirl > 0 ? R[3] : R[4];
      },
    },
  },
  niva: {
    tones: TONES.niva,
    // Curtains of aurora that end in points of ice
    crest: {
      frames: 4,
      w: 112,
      h: 90,
      at: (n, x, y) => {
        const px = Math.abs(x);
        const k = Math.floor(px / 10);
        const u = (px % 10) / 10;
        if (px > 54) return null;
        const wave = Math.sin(px * 0.13 - (n / 4) * TAU) * 5;
        const low = 16 - k * 5 + wave;
        const top = -34 + Math.pow(px / 54, 2) * 26 + wave;
        // Each strip hangs, and ends in an icicle
        const tip = low + 14 * (1 - Math.abs(u - 0.5) * 2);
        if (y < top || y > tip) return null;
        if (y < top + 2) return W;
        if (y > tip - 2) return N[1];
        if (u < 0.12) return N[2];
        const v = (y - top) / (tip - top);
        return v < 0.35 ? soft(N[2], 215) : v < 0.68 ? soft(N[3], 190) : soft(N[4], 150);
      },
    },
    // A piece of glacier that falls point first
    ultra: {
      frames: 3,
      w: 62,
      h: 108,
      standing: true,
      at: (n, x, y) => {
        const v = (y + 54) / 108; // 0 top, 1 tip
        const w = v < 0.2 ? 14 + v * 65 : 27 * Math.pow((1 - v) / 0.8, 0.75);
        const jag = (hash2(Math.floor(y / 9), x < 0 ? 1 : 2, 5) - 0.5) * 5 * (1 - v);
        const q = Math.abs(x) - w - jag;
        if (q > 0) return null;
        if (q > -1.6) return x < 0 ? W : N[4];
        const facet = x + Math.sin(y * 0.09) * 9;
        if (Math.abs(facet) < 1) return W;
        if (wrap(y - x * 0.7 + n * 10, 33) < 4) return W;
        return facet < -9 ? N[1] : facet < 0 ? hex('#9ff7e0') : facet < 10 ? N[2] : N[3];
      },
    },
  },
  tambo: {
    tones: TONES.tambo,
    // Six drums in a ring; every beat another one lights up
    crest: {
      frames: 4,
      w: 112,
      h: 112,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        for (let k = 0; k < 8; k++) {
          const at = (k / 8) * TAU - TAU / 4;
          const e = Math.hypot(x - Math.cos(at) * 43, y - Math.sin(at) * 43);
          if (e > 11.5) continue;
          const lit = k % 4 === n;
          if (e > 10) return T[4];
          if (e > 7.6) return lit ? T[1] : T[3];
          if (e > 6.6) return T[4];
          const swirl = Math.sin(Math.atan2(y - Math.sin(at) * 43, x - Math.cos(at) * 43) * 3 + e * 0.7);
          return swirl > 0.35 ? (lit ? hex('#ff9a2e') : T[2]) : lit ? W : T[1];
        }
        const jag = (hash2(Math.floor(Math.atan2(y, x) * 8), n, 6) - 0.5) * 6;
        const line = Math.abs(d - 31 - jag);
        return line < 1 ? W : line < 2.2 ? T[2] : Math.abs(d - 43) < 1.2 ? T[3] : null;
      },
    },
    // The skin of a drum as big as a house: 0 still, 3 right after the blow
    ultra: {
      frames: 4,
      w: 124,
      h: 124,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = Math.atan2(y, x);
        if (d > 61) return null;
        if (d > 59) return T[4];
        if (d > 49) {
          // Rim with its studs
          const stud = wrap((a / TAU) * 20, 1) - 0.5;
          if (Math.hypot(stud * 15, d - 54) < 2.8) return T[1];
          return d > 57 || d < 51 ? T[3] : hex('#2c3690');
        }
        if (d > 47.4) return T[4];
        // The skin moves in rings
        const ring = n ? Math.sin(d * 0.55 - n * 2.4) : 0;
        if (n && ring > 0.72) return n === 3 ? hex('#ffd23c') : W;
        const swirl = Math.sin(a * 3 + d * 0.13);
        if (d < 30 && d > 6 && swirl > 0.45) return d > 28 ? T[4] : T[3];
        return d < 6 ? T[3] : n === 3 ? W : T[1];
      },
    },
  },
  oriel: {
    tones: TONES.oriel,
    // A great broken mirror, and every piece on its own
    crest: {
      frames: 4,
      w: 108,
      h: 104,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = wrap(Math.atan2(y, x) + 0.2, TAU);
        const k = Math.floor((a / TAU) * 9);
        const u = wrap((a / TAU) * 9, 1);
        const out = 3.5 + 3 * Math.sin((n / 4) * TAU + k * 2.1); // How far it has moved
        const mid = ((k + 0.5) / 9) * TAU - 0.2;
        const e = Math.hypot(x - Math.cos(mid) * out, y - Math.sin(mid) * out);
        const long = 34 + hash2(k, 1, 7) * 15;
        const near = 12 + hash2(k, 2, 7) * 6;
        const gap = Math.min(u, 1 - u) * d * (TAU / 9);
        if (e < near || e > long || gap < 1.6) return d < 7 ? (d < 3 ? W : O[2]) : null;
        if (e > long - 1.8 || gap < 3) return W;
        return wrap(x * 0.8 + y + n * 5 + k * 9, 30) < 5 ? W : k % 3 === 0 ? soft(O[1], 215) : k % 3 === 1 ? soft(O[2], 215) : soft(O[3], 200);
      },
    },
    // One mirror of the gallery: it cracks from 0 to 3
    ultra: {
      frames: 4,
      w: 54,
      h: 122,
      standing: true,
      at: (n, x, y) => {
        const px = Math.abs(x);
        const arch = y < -34 ? 26 * Math.sqrt(Math.max(0, 1 - Math.pow((-34 - y) / 26, 2))) : 26;
        if (px > arch) return null;
        if (px > arch - 1.4 || y > 59.5) return O[4];
        if (px > arch - 5 || y > 55 || (y < -34 && px > arch - 7)) return wrap(y, 11) < 3 ? O[1] : hex('#f0b04a');
        if (px > arch - 6.4) return O[4];
        for (let k = 0; k < n * 3; k++) {
          const at = hash2(k, 4, 2) * TAU;
          const q = Math.abs(-x * Math.sin(at) + (y + 6) * Math.cos(at) + Math.sin((x * Math.cos(at) + y * Math.sin(at)) * 0.35 + k) * 2);
          if (q < 0.8 && x * Math.cos(at) + (y + 6) * Math.sin(at) > 0) return O[4];
        }
        const gleam = wrap(x + y * 0.55 + n * 13, 44);
        return gleam < 6 ? W : gleam < 22 ? O[1] : gleam < 34 ? O[2] : O[3];
      },
    },
  },
  nadir: {
    tones: TONES.nadir,
    // An eclipse with the arms of a galaxy
    crest: {
      frames: 4,
      w: 118,
      h: 112,
      at: (n, x, y) => {
        const d = Math.hypot(x, y * 1.06);
        const a = Math.atan2(y, x);
        if (d < 21) return D[4];
        if (d < 23.4) return W;
        if (d < 26) return D[1];
        if (d > 57) return null;
        const arm = Math.sin(a * 2 - d * 0.115 + (n / 4) * TAU);
        const edge = -0.1 + (d - 26) * 0.026;
        if (hash2(Math.floor(x / 2) + 70, Math.floor(y / 2) + 70, 9) > 0.975 && arm > edge - 0.5) return W;
        if (arm < edge) return null;
        return arm > edge + 0.75 ? D[1] : arm > edge + 0.42 ? D[2] : soft(D[3], 220);
      },
    },
    // A hand made of night that comes down open
    ultra: {
      frames: 2,
      w: 96,
      h: 100,
      at: (n, x, y) => {
        let d = Math.hypot(x / 1.1, y - 14) - 22;
        for (const [x0, y0, x1, y1, r] of [[-18, 4, -34, -22, 6], [-7, -2, -13, -42, 6.4], [7, -2, 11, -43, 6.4], [19, 4, 33, -26, 5.8], [-20, 22, -42, 10, 5.8]]) {
          const [dx, dy] = [x1 - x0, y1 - y0];
          const t = clamp(((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy), 0, 1);
          d = Math.min(d, Math.hypot(x - x0 - dx * t, y - y0 - dy * t) - r * (1 - t * 0.72));
        }
        if (d > 3) return null;
        if (d > 1.2) return D[2];
        if (d > -0.8) return W;
        if (hash2(Math.floor(x / 2) + 50, Math.floor(y / 2) + 50, n) > 0.94) return W;
        const e = Math.hypot(x, y - 14);
        if (e < 8) return e < 4 ? W : D[1];
        return Math.sin(Math.atan2(y - 14, x) * 2 + e * 0.32 + n * 2) > 0.35 ? D[3] : D[4];
      },
    },
  },
  zarek: {
    tones: TONES.zarek,
    // A crown of claws of gold around a sun
    crest: {
      frames: 4,
      w: 112,
      h: 108,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = wrap(Math.atan2(y, x) + (n / 4) * (TAU / 12), TAU);
        const k = Math.floor((a / TAU) * 12);
        const u = wrap((a / TAU) * 12, 1);
        if (d < 25) return null;
        if (d < 28) return W;
        if (d < 31) return Z[2];
        if (d < 33) return Z[4];
        // Each one leans the way it turns, one long and one short
        const long = k % 2 ? 53 : 45;
        const t = (d - 33) / (long - 33);
        if (t > 1) return null;
        const mid = 0.32 + t * 0.42;
        const w = 0.34 * (1 - t);
        const off = (u - mid) / w;
        if (Math.abs(off) > 1) return null;
        return off < -0.45 ? W : off < 0.25 ? Z[1] : off < 0.7 ? Z[2] : Z[3];
      },
    },
    // The lion he has inside: frame 0 with its mouth closed, frame 1 biting
    ultra: {
      frames: 2,
      w: 124,
      h: 126,
      at: (n, x, y) => beastHead(n, (x - 17) / 4.2, y / 4.2, Z),
    },
  },
  mirela: {
    tones: TONES.mirela,
    // A dragon of ink that bites its own tail
    crest: {
      frames: 4,
      w: 112,
      h: 108,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = wrap(Math.atan2(y, x) - (n / 4) * (TAU / 14) + 0.9, TAU);
        const u = a / TAU; // 0 the head, 1 the tip of the tail
        const r = 38 + Math.sin(a * 3) * 2.4;
        const body = 7.4 * (1 - u * 0.72);
        const off = d - r;
        // The head, with whiskers and horns
        const [hx, hy] = [Math.cos(u * TAU) * d - 39, Math.sin(u * TAU) * d];
        if (hx > -12 && hx < 13 && hy > -14 && hy < 6 && u < 0.1 + (u > 0.9 ? 1 : 0)) {
          if (Math.hypot(hx / 9, (hy + 4) / 8.6) < 1) return Math.hypot(hx - 3, hy + 3) < 2.2 ? W : hy < -9 ? M[3] : M[2];
        }
        if (Math.abs(off) < body) {
          const scale = wrap(u * 42 + off * 0.12, 1);
          return Math.abs(off) > body - 1.4 ? M[2] : scale < 0.16 && off > -body * 0.3 ? M[2] : off < -body * 0.35 ? M[1] : off < body * 0.3 ? M[3] : M[4];
        }
        // A mane of fire on the outside
        const spike = 6.4 * (1 - u) * (1 - Math.abs(wrap(u * 26, 1) - 0.5) * 2);
        return off > 0 && off < body + spike ? M[2] : null;
      },
    },
    // A page that comes down: every frame has more written on it
    ultra: {
      frames: 4,
      w: 104,
      h: 128,
      standing: true,
      at: (n, x, y) => {
        const px = Math.abs(x);
        // The rollers
        for (const cy of [-57, 57]) {
          const e = Math.abs(y - cy);
          if (px < 46 && e < 5.4) return e > 4 ? M[4] : y - cy < -1.4 ? hex('#ff7a5c') : hex('#c22f2a');
          if (px >= 46 && px < 51 && e < 4) return M[2];
        }
        if (px > 41 || Math.abs(y) > 53) return null;
        if (px > 38.6) return M[2];
        // Lines of a poem from right to left, in columns
        const col = Math.floor((x + 40) / 13);
        const inCol = wrap(x + 40, 13) - 6.5;
        const row = Math.floor((y + 50) / 12);
        const inRow = wrap(y + 50, 12) - 6;
        const order = (5 - col) * 9 + row;
        const written = [12, 27, 41, 54][n];
        if (order < written && row < 9 && Math.abs(inCol) < 4.6 && Math.abs(inRow) < 4.6) {
          const k = Math.floor(hash2(col, row, 3) * 4);
          const ink =
            Math.abs(inRow + 3) < 1 || Math.abs(inCol - (k - 1.5) * 1.4) < 1.1 || (k % 2 === 0 && Math.abs(inRow - 2.6) < 1) || (k > 1 && Math.abs(inCol + inRow * 0.8) < 1.1);
          if (ink) return M[4];
        }
        if (n === 3 && Math.max(Math.abs(x + 26), Math.abs(y - 38)) < 9) return Math.hypot(x + 26, y - 38) < 4 ? W : hex('#e8432e');
        return soft(M[0], 92);
      },
    },
  },
  boldo: {
    tones: TONES.boldo,
    // Peaks behind him, and the sun that sets between them
    crest: {
      frames: 4,
      w: 120,
      h: 100,
      at: (n, x, y) => {
        for (const [px, top, wide, k] of [[-36, -16, 24, 1], [34, -24, 26, 2], [0, -40, 34, 0]]) {
          const v = (y - top) / (34 - top);
          if (v < 0 || v > 1) continue;
          const jag = (hash2(Math.floor(y / 4), k, 5) - 0.5) * 5;
          const off = x - px - jag * 0.5;
          const w = wide * v;
          if (Math.abs(off) > w) continue;
          // Snow at the top, and fire in the cracks
          if (Math.abs(off) > w - 1.5) return F[4];
          if (v < 0.28 + hash2(Math.floor(off / 4), k, 6) * 0.14) return off < 0 ? W : hex('#c4d2ec');
          const crack = Math.abs(off - Math.sin(v * 9 + k * 2) * w * 0.45);
          if (crack < 1.3 && v > 0.36) return hash2(Math.floor(y / 5), n, k) > 0.3 ? F[1] : F[2];
          return off < -w * 0.1 ? F[3] : hex('#4c5c7c');
        }
        const d = Math.hypot(x, y + 14);
        if (d < 33) return d > 30.6 ? W : wrap(y + n * 1.5, 7) < 2 && y > -20 ? null : d > 24 ? F[2] : F[1];
        const ray = Math.abs(wrap((Math.atan2(y + 14, x) / TAU) * 20 + n / 4, 1) - 0.5) * 2;
        return d < 36 + ray * 12 && ray > 0.5 ? F[2] : null;
      },
    },
    // A whole hill, with its trees still on top
    ultra: {
      frames: 2,
      w: 104,
      h: 116,
      standing: true,
      at: (n, x, y) => {
        // The trees
        for (const [tx, ty, r] of [[-24, -36, 11], [-4, -44, 13], [18, -38, 12], [32, -30, 8]]) {
          const d = Math.hypot(x - tx, y - ty);
          if (d < r) return d > r - 1.4 ? F[4] : x - tx + y - ty < -2 ? hex('#8fe06a') : hex('#3f8a4a');
          if (Math.abs(x - tx) < 2 && y > ty && y < ty + r + 8) return hex('#4a2f22');
        }
        const v = (y + 26) / 82; // 0 the grass, 1 the point below
        if (v < 0 || v > 1) return null;
        const w = 46 * Math.pow(1 - v, 0.62) + (hash2(Math.floor(y / 5), x < 0 ? 1 : 2, 7) - 0.5) * 7;
        const px = Math.abs(x);
        if (px > w) return null;
        if (px > w - 1.8) return F[4];
        if (v < 0.1 + hash2(Math.floor(x / 4), 1, 8) * 0.06) return hex('#7fd05a');
        const crack = Math.abs(x - Math.sin(y * 0.13 + 1) * 13 - (hash2(Math.floor(y / 6), 3, 3) - 0.5) * 9);
        if (crack < 1.7) return n ? F[1] : F[2];
        return wrap(x * 0.7 + y + hash2(Math.floor(x / 9), Math.floor(y / 9), 4) * 9, 21) < 2 ? F[4] : x < -w * 0.2 ? F[3] : hex('#53658a');
      },
    },
  },
  alba: {
    tones: TONES.alba,
    // The sun at its highest: long rays, short ones, and a ring that never closes
    crest: {
      frames: 4,
      w: 128,
      h: 124,
      at: (n, x, y) => {
        const d = Math.hypot(x, y);
        const a = wrap(Math.atan2(y, x) + (n / 4) * (TAU / 16), TAU);
        if (d < 26) return null;
        if (d < 28.4) return W;
        if (d < 32) return Math.floor((a / TAU) * 48) % 2 ? A[2] : A[1];
        if (d < 34) return A[4];
        const k = Math.floor((a / TAU) * 16);
        const u = (wrap((a / TAU) * 16, 1) - 0.5) * 2;
        const long = k % 4 === 0 ? 61 : k % 2 ? 47 : 53;
        const t = (d - 34) / (long - 34);
        if (t < 1 && Math.abs(u) < 0.72 * (1 - t)) return Math.abs(u) < 0.2 * (1 - t) ? W : k % 2 ? A[3] : u < 0 ? A[1] : A[2];
        return Math.abs(d - 50) < 0.9 && wrap(a * 9, 2) < 1.2 ? A[1] : null;
      },
    },
    // A piece of the sun that falls
    ultra: {
      frames: 3,
      w: 88,
      h: 132,
      standing: true,
      at: (n, x, y) => {
        const d = Math.hypot(x, y - 30);
        const a = Math.atan2(y - 30, x);
        if (d < 26) return d < 12 ? W : d < 18 ? A[1] : Math.sin(a * 7 + n * 2 + d) > 0.5 ? A[1] : A[2];
        const flare = 28 + Math.sin(a * 9 + n * 2.1) * 3 + Math.sin(a * 5 - n * 1.6) * 2.4;
        if (d < flare) return hex('#ff8a2e');
        const v = (30 - y) / 94;
        if (v < 0 || v > 1) return null;
        // The sky it takes with it
        const w = 27 * Math.pow(1 - v, 0.7) + Math.sin(y * 0.24 + n * 2.1) * 3 * v;
        const k = Math.abs(x + Math.sin(y * 0.12 + n * 2.1) * 4 * v) / Math.max(0.5, w);
        return k > 1 ? null : k < 0.26 ? W : k < 0.5 ? A[1] : k < 0.78 ? A[2] : v > 0.4 ? A[3] : hex('#ff8a2e');
      },
    },
  },
  reves: { tones: TONES.reves, crest: BOSS_ART.reves.crest, ultra: BOSS_ART.reves.ultra },
  bruma: { tones: TONES.bruma, crest: BOSS_ART.bruma.crest, ultra: BOSS_ART.bruma.ultra },
  ascua: { tones: TONES.ascua, crest: BOSS_ART.ascua.crest, ultra: BOSS_ART.ascua.ultra },
};

/** The two effects that only phase 2 has. */
export const PHASE_TWO_ONLY = ['crest', 'ultra'] as const;

/**
 * An effect by its name, from any form. A fusion has six of its own, and those of
 * the form that commands in other colors.
 */
export function artOf(id: FighterId, name: string, form = 0): FxArt {
  if (isFusion(form)) {
    const own = FUSION_ART[id][form - INVERSE_FIRST].fx[name as FusionPiece];
    return own ?? (form === INVERSE_FIRST && name !== 'ultra' ? artOf(id, name, INVERSE_FORM) : artOf(id, name));
  }
  if (form === INVERSE_FORM) return INVERSE_ART[id].fx[name as keyof (typeof INVERSE_ART)[FighterId]['fx']];
  return AWAKENED_FX[id][name] ?? PHASE_TWO[id][name as (typeof PHASE_TWO_ONLY)[number]];
}

/** The five colors of a phase, from the brightest to the darkest. */
export function tonesOf(id: FighterId, phase: number): Tones {
  if (phase === INVERSE_FORM) return INVERSE_ART[id].tones;
  if (isFusion(phase)) return FUSION_ART[id][phase - INVERSE_FIRST].tones;
  if (phase < 3) return TONES[id];
  let to = THIRD.get(id);
  if (!to) {
    const [glow, line] = [hex(auraOf(id, 0, 3)[0]), hex(lineOf(id, 0, 3))];
    const css = (c: RGBA) => `#${[c[0], c[1], c[2]].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
    to = ['#ffffff', css(mix(glow, W, 0.6)), css(glow), css(mix(glow, line, 0.5)), css(line)];
    THIRD.set(id, to);
  }
  return to;
}

const THIRD = new Map<FighterId, Tones>();

/** The colors of the phase before, turned into those of `phase`. */
export function phaseColor(id: FighterId, phase: number): (c: RGBA) => RGBA {
  const { prismatic } = PHASE_TWO[id];
  const ramp = tonesOf(id, phase).map((c) => hex(c));
  const seen = new Map<number, RGBA>();
  return (c) => {
    const key = (c[0] << 16) | (c[1] << 8) | c[2];
    let to = seen.get(key);
    if (!to) {
      const light = (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11) / 255;
      if (prismatic && !isFusion(phase)) to = phase > 2 ? mix(c, W, 0.34) : light < 0.2 ? W : light > 0.97 ? ramp[2] : mix(c, W, 0.12);
      else {
        const at = clamp((1 - light) * (phase > 2 ? 1.5 : 1.15), 0, 0.999) * (ramp.length - 1);
        to = mix(ramp[Math.floor(at)], ramp[Math.floor(at) + 1], Math.round((at % 1) * 2) / 2);
      }
      seen.set(key, to);
    }
    return [to[0], to[1], to[2], c[3]];
  };
}

/** A zigzag of lightning between two points, as a list of points. */
export function arc(x0: number, y0: number, x1: number, y1: number, seed: number): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  for (let k = 0; k <= 5; k++) {
    const t = k / 5;
    const off = k % 5 === 0 ? 0 : zig(k * 9, seed, 16);
    out.push([x0 + (x1 - x0) * t + off, y0 + (y1 - y0) * t + off * 0.5]);
  }
  return out;
}

/** Paints the effects of a fighter for phase 1, 2 or its inverse form, a frame at a time. Phase 3 is `RecolorJob`. */
export class AwakenedFxJob {
  private ab = new AtlasBuilder();
  private todo: Array<[string, FxArt, number]> = [];
  private total: number;
  private recolor: ((c: RGBA) => RGBA) | null;

  constructor(
    readonly id: FighterId,
    readonly phase: number
  ) {
    const add = (name: string, art: FxArt) => {
      for (let n = 0; n < art.frames; n++) this.todo.push([name, art, n]);
    };
    if (phase === INVERSE_FORM) for (const [name, art] of Object.entries(INVERSE_ART[id].fx)) add(name, art);
    else for (const [name, art] of Object.entries(AWAKENED_FX[id])) add(name, art);
    if (phase === 2) for (const name of PHASE_TWO_ONLY) add(name, PHASE_TWO[id][name]);
    this.total = this.todo.length;
    this.recolor = phase === 2 ? phaseColor(id, 2) : null;
  }

  get progress(): number {
    return 1 - this.todo.length / this.total;
  }

  step(ms: number): AtlasData | null {
    const end = Date.now() + ms;
    do {
      const next = this.todo.pop();
      if (!next) break;
      const [name, art, n] = next;
      const swap = name in AWAKENED_FX[this.id] ? this.recolor : null;
      const pc = paint(art.w, art.h, (x, y) => {
        const c = art.at(n, x, y);
        return c && swap ? swap(c) : c;
      });
      this.ab.add(`${name}${n}`, pc, pc.w / 2, art.standing ? pc.h : pc.h / 2);
    } while (Date.now() < end);
    return this.todo.length ? null : this.ab.build(512);
  }
}

/** What a fusion has to paint: `[name, its drawing, in other colors]`. */
export function fusionPieces(id: FighterId, form: number): Array<[string, FxArt, boolean]> {
  const own = FUSION_ART[id][form - INVERSE_FIRST].fx;
  const lead = form === INVERSE_FIRST ? INVERSE_ART[id].fx : AWAKENED_FX[id];
  const list: Array<[string, FxArt, boolean]> = Object.entries({ ultra: PHASE_TWO[id].ultra, ...lead })
    .filter(([name]) => !(name in own))
    .map(([name, art]) => [name, art, true]);
  return [...list, ...Object.entries(own).map(([name, art]): [string, FxArt, boolean] => [name, art, false])];
}

/** Paints the effects of a fusion a few rows at a time: it happens while the match goes on. */
export class FusionFxJob {
  private ab = new AtlasBuilder();
  private todo: Array<[string, FxArt, number, boolean]> = [];
  private total: number;
  private recolor: (c: RGBA) => RGBA;
  private pc: PixelCanvas | null = null;
  private row = 0;

  constructor(
    readonly id: FighterId,
    readonly form: number
  ) {
    for (const [name, art, swap] of fusionPieces(id, form)) for (let n = 0; n < art.frames; n++) this.todo.push([name, art, n, swap]);
    // The last ones go first. The huge one takes several pictures for each frame of its own: it waits for a good moment
    this.todo.sort((a, b) => Number(b[0] === 'avatar') - Number(a[0] === 'avatar'));
    this.total = this.todo.length;
    this.recolor = phaseColor(id, form);
  }

  get progress(): number {
    return 1 - this.todo.length / this.total;
  }

  /** Only what cannot be painted in parts is left. */
  get waits(): boolean {
    return !this.pc && this.todo[this.todo.length - 1]?.[0] === 'avatar';
  }

  /** `calm`: a picture that takes longer would not be noticed. */
  step(ms: number, calm = true): AtlasData | null {
    const end = Date.now() + ms;
    while (this.todo.length) {
      if (this.waits && !calm) return null;
      const [name, art, n, swap] = this.todo[this.todo.length - 1];
      const pc = (this.pc ??= new PixelCanvas(art.w, art.h));
      // As `paint` in `fxArt.ts`
      for (; this.row < pc.h; this.row++) {
        if (Date.now() >= end) return null;
        for (let x = 0; x < pc.w; x++) {
          const c = art.at(n, x - pc.w / 2 + 0.5, this.row - pc.h / 2 + 0.5);
          if (c) pc.set(x, this.row, swap ? this.recolor(c) : c);
        }
      }
      this.ab.add(`${name}${n}`, pc, pc.w / 2, art.standing ? pc.h : pc.h / 2);
      this.pc = null;
      this.row = 0;
      this.todo.pop();
    }
    return this.ab.build(512);
  }
}

/** The effects of phase 2 in the colors of phase 3: nothing is painted again. */
export class RecolorJob {
  private out: Uint8Array;
  private at = 0;
  private color: (c: RGBA) => RGBA;

  constructor(
    id: FighterId,
    private data: AtlasData
  ) {
    this.out = data.pixels.slice();
    this.color = phaseColor(id, 3);
  }

  get progress(): number {
    return this.at / this.out.length;
  }

  step(ms: number): AtlasData | null {
    const end = Date.now() + ms;
    const px = this.out;
    const row = this.data.width * 4;
    while (this.at < px.length) {
      for (const stop = this.at + row; this.at < stop; this.at += 4) {
        if (px[this.at + 3] === 0) continue;
        const c = this.color([px[this.at], px[this.at + 1], px[this.at + 2], 255]);
        px[this.at] = c[0];
        px[this.at + 1] = c[1];
        px[this.at + 2] = c[2];
      }
      if (Date.now() >= end && this.at < px.length) return null;
    }
    return { ...this.data, pixels: px };
  }
}
