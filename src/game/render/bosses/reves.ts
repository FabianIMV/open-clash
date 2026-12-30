// ============================================================================
// Reves on screen: his other half that runs ahead, the floor that turns over,
// the coin and the seam behind his moves, and what drifts in the Overturned Lake.
// ============================================================================

import type { SkCanvas } from '@shopify/react-native-skia';
import { tonesOf } from '../../sprites/phaseTwo';
import { hash2 } from '../../sprites/pixels';
import { SHOTS, type FighterView, type MatchView, type ProjectileView } from '../../types';
import { getFx, getPaints, silhouette } from '../assets';
import { fx } from '../awakenedMoves';
import { drawWarning, oval, poly, rect, sprite } from '../draw';
import type { BossMoves } from './index';

const GROUND_Y = 296;
const PX = 2;
const TAU = Math.PI * 2;
const VIOLET = '#a04dff';
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
/** 0 to 1 and back to 0 between two frames. */
const swell = (af: number, from: number, to: number, edge = 4) => clamp(Math.min(af - from, to - af) / edge, 0, 1);

/** A ring on the water, in dashes. */
function ring(c: SkCanvas, x: number, y: number, r: number, color: string, alpha: number): void {
  if (alpha <= 0) return;
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * TAU;
    const w = 3 + Math.abs(Math.sin(a)) * r * 0.24;
    rect(c, x + Math.cos(a) * r - w / 2, y + Math.sin(a) * r * 0.2 - 1, w, 2, color, alpha);
  }
}

/** A tile of the floor that goes over: `k` is half a turn. */
function tile(c: SkCanvas, x: number, y: number, half: number, k: number): void {
  const cos = Math.cos(k * Math.PI);
  const tilt = Math.sin(k * Math.PI) * half * 0.9;
  const pts = (dy: number) => [x - half, y - tilt + dy, x + half * 0.72, y - tilt * 0.4 - 7 + dy, x + half, y + tilt + dy, x - half * 0.72, y + tilt * 0.4 + 7 + dy];
  poly(c, pts(5), '#4a2a90');
  poly(c, pts(0), cos > 0 ? '#1c1330' : '#f3ecdc');
}

function drawShade(c: SkCanvas, p: ProjectileView, f: FighterView, t: number): void {
  const flip = p.vx < 0;
  const dir = flip ? -1 : 1;
  const n = Math.floor(t / 3);
  oval(c, p.x, GROUND_Y + 1, 22, 4, '#08081a', 0.32);
  if (f.power > 0) {
    // Each step stays behind for a moment, once in each color
    for (let k = 4; k >= 1; k--) fx(c, f, 'shade', n + 8 - k, p.x - dir * k * 17, p.y - 4, 0.95 - k * 0.06, 0.46 - k * 0.09, flip);
    fx(c, f, 'shade', n, p.x, p.y - 4, 0.95, 1, flip);
    ring(c, p.x - dir * 12, GROUND_Y + 4, 16 + (t % 9) * 3, tonesOf(f.kind, f.power)[1], 0.8 - (t % 9) * 0.08);
    return;
  }
  const { sprite: paint } = getPaints();
  for (let k = 3; k >= 1; k--) {
    const ghost = silhouette(k % 2 ? VIOLET : '#f3ecdc');
    ghost.setAlphaf(0.42 - k * 0.1);
    sprite(c, getFx(), `shade${(n + 4 - k) % 4}`, p.x - dir * k * 13, p.y - 4, PX * 0.94, flip, ghost);
  }
  sprite(c, getFx(), `shade${n % 4}`, p.x, p.y - 4, PX, flip, paint);
}

function drawRipple(c: SkCanvas, p: ProjectileView, f: FighterView, t: number): void {
  const awake = f.power > 0;
  const tones = tonesOf(f.kind, Math.max(1, f.power));
  if (p.age < p.delay) {
    const k = clamp(p.age / Math.max(1, p.delay), 0, 1);
    drawWarning(c, p, awake ? tones[2] : VIOLET, t);
    tile(c, p.x, GROUND_Y + 5, p.w * 0.46, k * k);
    return;
  }
  const after = p.age - p.delay;
  const open = clamp(after / 5, 0.2, 1);
  const close = clamp(p.life / 6, 0, 1);
  for (const lag of [0, 7]) {
    const k = ((after + lag) % 14) / 14;
    ring(c, p.x, GROUND_Y + 6, 24 + k * 46, awake ? tones[1] : '#f3ecdc', (1 - k) * 0.9 * close);
  }
  if (awake) {
    // The water goes on until it is out of sight
    rect(c, p.x - 9 * open * close, -400, 18 * open * close, 400 + GROUND_Y - 150, tones[2], 0.4);
    rect(c, p.x - 4 * open * close, -400, 8 * open * close, 400 + GROUND_Y - 150, tones[0], 0.6);
    fx(c, f, 'ripple', t / 3, p.x, GROUND_Y + 8, 0.84 * open, 1, false, 0.84 * close);
  } else {
    const { sprite: paint } = getPaints();
    sprite(c, getFx(), `ripple${Math.floor(t / 3) % 4}`, p.x, GROUND_Y + 8, PX * 0.94 * open, false, paint, PX * 0.94 * close);
  }
  for (let i = 0; i < 6; i++) {
    const up = (after * (4 + (i % 3)) + i * 31) % 150;
    rect(c, p.x + (hash2(i, 2, 6) - 0.5) * 58, GROUND_Y - up - 8, 3, 7, i % 2 ? '#ffffff' : tones[1], (1 - up / 150) * close);
  }
}

/** The blows of his Super, as in the engine: the first one, and the frames between them. */
const [FIRST, GAP, BLOWS] = [9, 6, 5];

function back(c: SkCanvas, m: MatchView, f: FighterView): void {
  const af = f.actionFrame;
  const t = m.frame;
  const face = f.facing;
  if (f.action === 'special') {
    const k = swell(af, 3, 28, 6);
    fx(c, f, 'seam', t / 4, f.x + face * 12, f.y - 58, 0.8 * (0.5 + 0.5 * k), k, face < 0, 1.05 * k);
  } else if (f.action === 'skill') {
    // His reflection does the same, under the floor
    const k = swell(af, 5, 34, 6);
    fx(c, f, 'coin', t / 4, f.x - face * 8, f.y - 62, 1.35 * (0.6 + 0.4 * k), 0.85 * k, false);
    for (let i = 0; i < 3; i++) {
      const w = ((af + i * 9) % 27) / 27;
      ring(c, f.x, GROUND_Y + 5, 20 + w * 120, tonesOf(f.kind, f.power)[1], (1 - w) * k);
    }
  } else if (f.action === 'air_power' && f.y < 290) fx(c, f, 'coin', t / 2, f.x, f.y - 44, 1.75, 0.8 * swell(af, 4, 90, 6), false);
  else if (f.action === 'super' && m.superFreeze === 0) {
    const k = swell(af, 1, f.actionTotal, 7);
    fx(c, f, 'seam', t / 4, f.x + face * 74, f.y - 84, 1.8 * (0.6 + 0.4 * k), 0.95 * k, face < 0, 1.9 * k);
    for (const s of [-1, 1]) fx(c, f, 'coin', t / 3 + (s > 0 ? 3 : 0), f.x + face * 74 + s * (104 + Math.sin(t * 0.1) * 6), f.y - 96 + s * 14, 0.85, 0.9 * k, false);
  }
}

function front(c: SkCanvas, m: MatchView, f: FighterView): void {
  const af = f.actionFrame;
  const face = f.facing;
  if (f.action === 'special' && af >= 10 && af < 22) fx(c, f, 'cut', (af - 10) / 2.4, f.x + face * 30, f.y - 50, 1);
  else if (f.action === 'air_power' && af >= 8 && f.y < 290) fx(c, f, 'cut', 1 + ((af / 2) % 3), f.x, f.y - 44, 1.25, 0.9, Math.floor(af / 3) % 2 === 0);
  if (f.action !== 'super' || m.superFreeze > 0) return;
  for (let n = 0; n < BLOWS; n++) {
    const age = af - FIRST - n * GAP + 1;
    const last = n === BLOWS - 1;
    if (age < 0 || age > (last ? 17 : 11)) continue;
    const step = age / (last ? 3.5 : 2.4);
    const [x, y] = [f.x + face * (58 + hash2(n, 5, 2) * 30), f.y - 42 - (hash2(n, 8, 2) - 0.3) * 34];
    fx(c, f, 'cut', Math.min(4, step), x, y, last ? 1.6 : 1, 1, (n % 2 === 0) === face < 0);
    // The last one is the coin, that lands on both sides
    if (last) fx(c, f, 'coin', age / 1.5, x + face * 16, y - 6, 1 + age * 0.09, clamp((17 - age) / 8, 0, 1), false);
  }
}

/** A bird that flies on its back. */
function bird(c: SkCanvas, x: number, y: number, t: number, size: number, color: string): void {
  const flap = Math.sin(t) * 5 * size;
  for (const s of [-1, 1]) poly(c, [x, y - 1.6 * size, x + s * 8 * size, y + flap + 2 * size, x + s * 15 * size, y + flap * 0.4 - 1 * size, x + s * 7 * size, y + flap + 4.5 * size, x, y + 2.4 * size], color, 0.9);
}

export const reves: BossMoves = {
  ambience: (c, t, vw, inFront, drift) => {
    if (inFront) {
      // Drops that leave the lake, and the ring that each one opens
      for (let i = 0; i < 9; i++) {
        const long = 190 + (i % 3) * 30;
        const up = (t * (0.9 + (i % 4) * 0.22) + i * 53) % long;
        const x = drift(i * 3 + 1, 0);
        if (up < 34) ring(c, x, 340 - (i % 4) * 9, 4 + up * 0.8, '#ffffff', 0.55 * (1 - up / 34));
        const y = 338 - (i % 4) * 9 - up;
        rect(c, x - 1, y, 2, 7, '#e6d2ff', 0.8 * (1 - up / long));
        rect(c, x - 1.5, y - 2, 3, 3, '#ffffff', 0.9 * (1 - up / long));
      }
      return;
    }
    for (let i = 0; i < 4; i++) {
      // Clouds that go by very slowly, flat side up
      const [x, y] = [drift(i * 2, 0.1 + (i % 2) * 0.05), 62 + ((i * 37) % 90)];
      for (const [dx, w, dy] of [[0, 76, 0], [6, 58, 4], [-4, 34, 8], [12, 16, 12]]) {
        rect(c, x + dx - w / 2, y + dy, w, 4, '#b27ccf', 0.5);
        rect(c, x + dx - w / 2 + 4, y + dy + 4, w - 8, 2, '#e8b4e0', 0.5);
      }
    }
    for (let i = 0; i < 5; i++) {
      const x = drift(i, 0.55) + ((i * 41) % 60);
      bird(c, vw - x, 96 + ((i * 29) % 62) + Math.sin(t * 0.03 + i * 2) * 7, t * 0.17 + i * 1.7, 0.62 + (i % 3) * 0.14, '#2a1650');
    }
  },
  shot: (c, p, f, t) => {
    const kind = SHOTS[p.kind];
    if (kind === 'shade') drawShade(c, p, f, t);
    else if (kind === 'ripple') drawRipple(c, p, f, t);
    else return false;
    return true;
  },
  back,
  front,
};
