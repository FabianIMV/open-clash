// ============================================================================
// Bruma on screen: her lantern, her sheep of fog and the wave they make, before
// and after awakening; the bells and the banks of fog around her moves; and
// what falls when everybody is asleep. Also the fog of the moor she lives in.
// ============================================================================

import type { SkCanvas } from '@shopify/react-native-skia';
import { tonesOf } from '../../sprites/phaseTwo';
import { hash2 } from '../../sprites/pixels';
import { SHOTS, type FighterView, type ProjectileView } from '../../types';
import { getFx, getPaints } from '../assets';
import { fx } from '../awakenedMoves';
import { drawWarning, oval, rect, sprite } from '../draw';
import type { BossMoves } from './index';

const GROUND_Y = 296;
const PX = 2;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
/** 0 to 1 and back to 0 between two frames. */
const swell = (af: number, from: number, to: number, edge = 5) => clamp(Math.min(af - from, to - af) / edge, 0, 1);
const isAwake = (f: FighterView) => f.power > 0;
/** The light of the lantern: amber, and what each phase makes of it. */
const lamp = (f: FighterView) => (f.power > 2 ? '#eaf6ff' : '#ffd27a');

/** Her shots before awakening, from the sheet of everybody. */
function plain(c: SkCanvas, name: string, n: number, x: number, y: number, scale: number, flip: boolean, alpha = 1): void {
  const { sprite: paint } = getPaints();
  paint.setAlphaf(clamp(alpha, 0, 1));
  sprite(c, getFx(), `${name}${Math.floor(n) % 4}`, x, y, PX * scale, flip, paint);
  paint.setAlphaf(1);
}

/** A letter of somebody who sleeps, made of three strokes. */
function zed(c: SkCanvas, x: number, y: number, s: number, color: string, alpha: number): void {
  rect(c, x, y, s * 4, s, color, alpha);
  for (let i = 0; i < 3; i++) rect(c, x + s * (2.4 - i * 1.1), y + s * (1 + i), s * 1.4, s, color, alpha);
  rect(c, x, y + s * 4, s * 4, s, color, alpha);
}

function shot(c: SkCanvas, p: ProjectileView, f: FighterView, t: number): boolean {
  const kind = SHOTS[p.kind];
  const awake = isAwake(f) && !f.inverse;
  const flip = p.vx < 0;
  const dir = flip ? -1 : 1;
  const close = clamp(p.life / 6, 0, 1);
  if (kind === 'wisp') {
    // It floats, and what is around gets some of its light
    const y = p.y + Math.sin(p.age * 0.16) * 5;
    if (!p.vy) oval(c, p.x + dir * 10, GROUND_Y + 1, 30, 5, lamp(f), 0.3 * close);
    const r = (awake ? 42 : 28) + Math.sin(t * 0.3) * 3;
    oval(c, p.x + dir * 8, y, r, r, lamp(f), 0.13 * close);
    oval(c, p.x + dir * 8, y, r * 0.66, r * 0.66, lamp(f), 0.2 * close);
    if (!awake) {
      plain(c, 'wisp', t / 6, p.x - dir * 10, y, 1, flip, close);
      return true;
    }
    for (let k = 3; k >= 1; k--) fx(c, f, 'wisp', t / 6 - k + 8, p.x - dir * (6 + k * 20), y + Math.sin(p.age * 0.16 - k) * 6, 0.86 - k * 0.16, (0.5 - k * 0.12) * close, flip);
    fx(c, f, 'wisp', t / 6, p.x - dir * 8, y, 0.92, close, flip);
    return true;
  }
  if (kind === 'flock') {
    if (p.age < p.delay) {
      drawWarning(c, p, '#dfeaf4', t);
      return true;
    }
    const after = p.age - p.delay;
    const n = after < 2 ? 0 : after < 6 ? 1 : after < 11 ? 2 : 3;
    // The fog that it moves when it comes out
    for (const s of [-1, 1]) oval(c, p.x + s * (12 + after * 2.6), GROUND_Y - 2, 18 - after * 0.6, 7, '#ffffff', 0.4 * (1 - after / 17));
    if (awake) fx(c, f, 'flock', n, p.x, GROUND_Y + 5, 0.72, close, f.facing < 0);
    else plain(c, 'flock', n, p.x, GROUND_Y + 5, 0.94, f.facing < 0, close);
    return true;
  }
  if (kind === 'stampede') {
    // The dust of a flock is more fog
    for (let k = 0; k < 6; k++) {
      const back = 40 + ((p.age * 5 + k * 31) % 170);
      oval(c, p.x - dir * back, GROUND_Y - 6 - (k % 3) * 9, 30 - back * 0.1, 12 - back * 0.04, '#ffffff', 0.3 * (1 - back / 215) * close);
    }
    if (awake) {
      fx(c, f, 'bank', t / 5, p.x - dir * 90, GROUND_Y + 6, 0.66, 0.7 * close, flip);
      fx(c, f, 'stampede', t / 4 + 2, p.x - dir * 54, GROUND_Y + 4, 0.52, 0.55 * close, flip);
      fx(c, f, 'stampede', t / 4, p.x - dir * 12, GROUND_Y + 6, 0.7, close, flip);
    } else {
      plain(c, 'stampede', t / 4 + 2, p.x - dir * 48, GROUND_Y + 4, 0.7, flip, 0.55 * close);
      plain(c, 'stampede', t / 4, p.x - dir * 10, GROUND_Y + 6, 0.9, flip, close);
    }
    return true;
  }
  return false;
}

export const bruma: BossMoves = {
  shot,

  back: (c, m, f) => {
    if (m.superFreeze > 0) return;
    const [af, t, face] = [f.actionFrame, m.frame, f.facing];
    if (f.action === 'special') {
      // A bell answers every light that she lets go
      const k = swell(af, 5, 28);
      fx(c, f, 'bank', t / 6, f.x - face * (24 + af), GROUND_Y + 6, 0.74, 0.85 * k);
      fx(c, f, 'bell', t / 5, f.x - face * 30, f.y - 108, 0.62 * (0.6 + 0.4 * k), 0.9 * k, false);
    } else if (f.action === 'skill') {
      const k = swell(af, 3, 34, 6);
      for (const s of [-1, 1]) fx(c, f, 'bank', t / 6 + s, f.x + s * (18 + af * 1.5), GROUND_Y + 6, 0.9, 0.9 * k, s < 0);
      for (const s of [-1, 1]) fx(c, f, 'bell', t / 5 + s + 1, f.x + s * 62, f.y - 92 - k * 12, 0.5, 0.9 * k, s < 0);
    } else if (f.action === 'super') {
      // The whole moor runs behind her
      const k = swell(af, 1, f.actionTotal, 7);
      for (let n = 0; n < 5; n++) {
        const x = f.x + face * (((af * (5 + (n % 3)) + n * 130) % 620) - 300);
        fx(c, f, 'stampede', t / 4 + n, x, GROUND_Y - 34 - (n % 3) * 22, 0.42, 0.42 * k);
      }
      for (let n = -2; n <= 2; n++) fx(c, f, 'bell', t / 5 + n + 2, f.x + n * 74, f.y - 128 + Math.abs(n) * 16, 0.5, 0.9 * k, n < 0);
      for (const s of [-1, 1]) fx(c, f, 'bank', t / 6 + s, f.x + s * 70, GROUND_Y + 6, 1.1, 0.9 * k, s < 0);
    } else if (f.action === 'air_power' && f.y < GROUND_Y - 4) {
      const k = swell(af, 4, 40, 4);
      fx(c, f, 'bank', t / 5, f.x, f.y + 14, 0.8, 0.9 * k);
      fx(c, f, 'bell', t / 5, f.x - face * 14, f.y - 112, 0.55, 0.85 * k, false);
    } else if (f.action === 'ultra') {
      const k = swell(af, 2, f.actionTotal, 8);
      for (const s of [-1, 1]) fx(c, f, 'bank', t / 7 + s, f.x + s * 58, GROUND_Y + 6, 1.05, 0.9 * k, s < 0);
      for (let n = 0; n < 4; n++) {
        const age = (af + n * 17) % 68;
        zed(c, f.x + face * (18 + age * 0.7) + Math.sin(age * 0.12) * 8, f.y - 100 - age * 1.3, 2 + age * 0.05, lamp(f), k * (1 - age / 68));
      }
    }
  },

  front: (c, m, f) => {
    if (m.superFreeze > 0 || (f.action !== 'special' && f.action !== 'skill' && f.action !== 'super')) return;
    // Low fog over the hem of her robe
    const k = swell(f.actionFrame, 2, Math.min(f.actionTotal, 46), 6);
    fx(c, f, 'bank', m.frame / 6 + 2, f.x + f.facing * 26, GROUND_Y + 8, 0.52, 0.9 * k, f.facing > 0);
  },

  land: (c, p, f, t, k, big) => {
    // It lands, gives a little, and does not even wake up
    const give = Math.sin(Math.min(1, k * 2.4) * Math.PI) * 0.26;
    for (const s of [-1, 1]) fx(c, f, 'bank', t / 5 + s, p.x + s * (22 + k * 74) * big, GROUND_Y + 6, (0.5 + k * 0.3) * big, 1 - k, s < 0);
    fx(c, f, 'ultra', t / 6, p.x, GROUND_Y + 8, 0.95 * big * (1 - give), 1 - Math.max(0, k - 0.6) * 2.5, false, 0.95 * big * (1 + give));
    const tones = tonesOf(f.kind, f.power);
    for (let i = 0; i < 3; i++) zed(c, p.x + (14 + i * 15 + k * 22) * big, GROUND_Y - (96 + i * 20 + k * 46) * big, (1.6 + i * 0.6) * big, tones[i % 2 ? 0 : 1], 1 - k * k);
  },

  ambience: (c, t, vw, front, drift) => {
    // Banks of fog, by steps: wide and low ones in front, long ones behind
    for (let i = 0; i < (front ? 4 : 7); i++) {
      const long = front ? 210 + (i % 3) * 60 : 150 + (i % 4) * 46;
      const x = drift(i * 2 + (front ? 1 : 0), (front ? 0.5 : 0.22) * (i % 2 ? 1 : -1) * (1 + (i % 3) * 0.3)) - long / 2;
      const y = (front ? 268 + i * 15 : 96 + i * 24) + Math.sin(t * 0.012 + i * 2) * 5;
      const a = front ? 0.1 : 0.12;
      for (const [k, w, h] of [[0, 0.46, 5], [1, 0.78, 7], [2, 1, 9], [3, 0.66, 5]]) rect(c, x + (long * (1 - w)) / 2 + (k - 1.5) * 9, y + [0, 5, 12, 21][k], long * w, h, '#f1f6f8', a);
    }
    // Lanterns that somebody lost: they go out, and are lit again somewhere else
    for (let i = 0; i < (front ? 2 : 6); i++) {
      const beat = t * 0.013 + i * 1.37;
      const on = Math.sin((beat % 1) * Math.PI);
      const x = ((hash2(i, Math.floor(beat), front ? 5 : 3) * (vw + 80) - 40 + Math.sin(t * 0.02 + i) * 5) | 0) + 0.5;
      const y = front ? 286 + i * 20 : 168 + hash2(i, Math.floor(beat), 8) * 88;
      rect(c, x - 6, y - 2, 14, 6, '#ffcf7a', 0.2 * on);
      rect(c, x - 2, y - 6, 6, 14, '#ffcf7a', 0.2 * on);
      rect(c, x, y, 2, 2, '#fff3cf', on);
    }
    if (front) return;
    // From time to time one sheep jumps, and nobody counts it
    const run = (t % 520) / 150;
    if (run > 1) return;
    const [x, y] = [((Math.floor(t / 520) * 211) % (vw - 200)) + 60 + run * 130, 214 - Math.sin(run * Math.PI) * 42];
    const a = Math.min(1, run * 6, (1 - run) * 6) * 0.9;
    rect(c, x - 9, y - 8, 16, 9, '#ffffff', a);
    rect(c, x - 7, y - 10, 11, 13, '#ffffff', a);
    rect(c, x + 6, y - 9, 5, 6, '#46536e', a);
    for (const [dx, up] of [[-7, 2], [-4, 0], [3, 0], [6, 3]]) rect(c, x + dx, y + 2, 2, 5 - up, '#46536e', a);
  },
};
