// ============================================================================
// Small drawings that every land shares: sparks, hearts, dust, stones, the
// shock that runs on the ground and the marks that announce a blow.
// ============================================================================

import { hash2, hex, type PixelCanvas, type RGBA } from '../../sprites/pixels';
import type { Drawing } from '../art/kit';

const TAU = Math.PI * 2;
const INK = hex('#1a1022');
const [W, CREAM, GOLD, AMBER, BROWN] = ['#ffffff', '#fff2b0', '#ffd23f', '#f29a1f', '#a8501a'].map((k) => hex(k));

const draw = (w: number, h: number, frames: number, at: (n: number, x: number, y: number) => RGBA | null, line = false): Drawing => ({
  w,
  h,
  frames,
  paint: (pc: PixelCanvas, n: number) => {
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const c = at(n, x + 0.5 - w / 2, y + 0.5 - h / 2);
        if (c) pc.set(x, y, c);
      }
    }
    if (line) pc.outline(INK);
  },
});

const HEART = ['.11..11.', '12211331', '12111131', '11111131', '.111131.', '..1131..', '...11...'];

export const PIECES: Record<string, Drawing> = {
  /** A drop of light that turns: wide, narrow, a line, narrow. */
  spark: draw(16, 18, 4, (n, x, y) => {
    const wide = [1, 0.66, 0.26, 0.66][n];
    const d = Math.abs(x) / (5.6 * wide) + Math.abs(y) / 7.4;
    if (d > 1) return null;
    if (n === 2) return y < 0 ? CREAM : GOLD;
    const left = n === 3 ? -x : x;
    return d > 0.72 ? (left - y > 0 ? GOLD : BROWN) : left - y > 1 ? CREAM : d < 0.3 ? W : left < -1 ? AMBER : GOLD;
  }, true),
  heart: {
    w: 12,
    h: 11,
    frames: 1,
    paint: (pc) => {
      const c = [null, hex('#ff3d5e'), hex('#ffd0d8'), hex('#b0183c')];
      HEART.forEach((row, y) => [...row].forEach((k, x) => k !== '.' && pc.set(x + 2, y + 2, c[Number(k)]!)));
      pc.outline(INK);
    },
  },
  /** White, the scene gives it the color of the ground. */
  puff: draw(30, 26, 5, (n, x, y) => {
    const t = n / 5;
    let best = 9;
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * TAU + 0.5;
      const r = 6.4 - t * 3.6 + hash2(k, n, 5) * 1.6;
      best = Math.min(best, Math.hypot(x - Math.cos(a) * (3 + t * 8), y - Math.sin(a) * (2 + t * 5) + t * 3) / r);
    }
    return best < 1 ? (best < 0.62 && y < 2 ? W : [226, 222, 236, 255]) : null;
  }),
  stone: draw(14, 14, 3, (n, x, y) => {
    const a = Math.atan2(y, x);
    const r = 4.2 + hash2(Math.floor(((a + 3.2) / TAU) * 6), n, 7) * 2;
    const d = Math.hypot(x, y);
    return d > r ? null : x - y > 2 ? W : x - y > -3 ? [196, 190, 204, 255] : [130, 122, 146, 255];
  }, true),
  /** What runs on the ground: a crest that breaks forward, to the right. Anchored by its base. */
  shock: draw(58, 40, 3, (n, x, y) => {
    const v = (20 - y) / 40; // 0 floor, 1 top
    const lean = x - v * v * 20 + 4;
    const tooth = Math.abs(((lean / 9 + n / 3 + 20) % 1) - 0.5) * 2;
    const top = (0.92 - Math.abs(lean - 6) * 0.034) * (0.62 + tooth * 0.38);
    if (v > top || lean < -24) return null;
    return v > top - 0.12 ? W : v > top * 0.55 ? [214, 214, 226, 255] : [164, 160, 184, 255];
  }),
  /** The hole of light that opens where something is about to fall. */
  ring: draw(52, 16, 3, (n, x, y) => {
    const d = Math.hypot(x / 25, y / 7);
    if (d > 1) return null;
    if (d > 0.84) return W;
    const a = ((Math.atan2(y * 3, x) / TAU) * 8 + n / 3 + 8) % 1;
    return d > 0.6 && a > 0.5 ? W : [255, 255, 255, 60];
  }),
  /** Points down. */
  arrow: draw(18, 20, 1, (_n, x, y) => {
    if (y < 0 ? Math.abs(x) < 3 : Math.abs(x) < 8 - y) return y < 0 ? W : [255, 236, 236, 255];
    return null;
  }, true),
  /** A burst of a blow. */
  crash: draw(56, 56, 4, (n, x, y) => {
    const a = Math.atan2(y, x);
    const d = Math.hypot(x, y);
    const k = Math.floor(((a + TAU) / TAU) * 14);
    const f = Math.abs((((a + TAU) / TAU) * 14) % 1 - 0.5) * 2;
    const long = (9 + n * 5) * (0.6 + hash2(k % 14, n, 3) * 0.7);
    const r = n < 2 ? long * (1.35 - f * 0.8) : long;
    if (d > r || d > 27) return null;
    if (n >= 2) return d > r * (0.5 + (n - 2) * 0.24) && f < 0.55 ? (n === 3 ? GOLD : CREAM) : null;
    return d < r * 0.5 ? W : d < r * 0.76 ? CREAM : GOLD;
  }),
};
