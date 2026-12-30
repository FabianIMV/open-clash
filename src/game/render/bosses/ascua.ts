// ============================================================================
// The moves of Ascua on screen: mouths that open in the floor, jaws of fire
// around her bite, the nest that burns behind her, and eggs of rock that fall
// from the sky. And the air of her crater, full of ash.
// ============================================================================

import { hash2 } from '../../sprites/pixels';
import { SHOTS } from '../../types';
import { getFx, getPaints } from '../assets';
import { isLastPhase, isPhaseTwo } from '../awakening';
import { fx } from '../awakenedMoves';
import { drawWarning, oval, poly, rect, sprite } from '../draw';
import type { BossMoves } from './index';

const GROUND_Y = 296;
const PX = 2;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
/** 0 to 1 and back to 0 between two frames. */
const swell = (af: number, from: number, to: number, edge = 4) => clamp(Math.min(af - from, to - af) / edge, 0, 1);

/** As in the engine: the first blow of her Super, the frames between two, and how many. */
const RUSH = { first: 10, gap: 8, blows: 4 };

export const ascua: BossMoves = {
  // Ash that comes down in no hurry, and embers that go home
  ambience: (c, t, vw, front, drift) => {
    if (!front) {
      // The light of the lava breathes on the rock
      for (let i = 0; i < 5; i++) {
        const k = 0.5 + 0.5 * Math.sin(t * 0.021 + i * 1.7);
        rect(c, 0, 236 + i * 12, vw, 12, i > 2 ? '#ff7a45' : '#c83a5a', 0.03 + 0.035 * k * (i + 1) * 0.5);
      }
      // Hot air: thin lines that go up and tremble
      for (let i = 0; i < 9; i++) {
        const y = 288 - ((t * 0.55 + i * 41) % 130);
        rect(c, drift(i, 0.06) + Math.sin(t * 0.07 + i * 2 + y * 0.09) * 7, y, 16 + (i % 3) * 8, 2, '#ffb08a', 0.13 * clamp((y - 160) / 60, 0, 1));
      }
    }
    for (let i = 0; i < (front ? 7 : 20); i++) {
      const slow = 0.32 + (i % 4) * 0.13;
      const y = (i * 53 + t * slow * (front ? 1.7 : 1)) % 330;
      const x = drift(i, 0.22 + (i % 3) * 0.12) + Math.sin(t * 0.017 + i * 1.3) * 14;
      const s = front ? 4 : 2 + (i % 3 === 0 ? 1 : 0);
      rect(c, x, y, s + (Math.sin(t * 0.05 + i) > 0 ? 1 : 0), s, i % 3 ? '#b8a4b4' : '#e6d6cc', front ? 0.5 : 0.62);
    }
    for (let i = 0; i < (front ? 5 : 12); i++) {
      const life = (t * (0.75 + (i % 4) * 0.22) + i * 37) % 270;
      const blink = Math.sin(t * 0.23 + i * 2.6) > -0.5;
      const x = drift(i + 30, 0.3) + Math.sin(life * 0.045 + i) * 16;
      if (blink) rect(c, x, 298 - life, front ? 4 : 3, front ? 4 : 3, life < 90 ? '#ffd27a' : i % 2 ? '#ff7a45' : '#e84a3c', clamp((270 - life) / 120, 0, 0.95));
    }
  },

  shot: (c, p, f, t) => {
    if (SHOTS[p.kind] !== 'ember') return false;
    if (p.age < p.delay) {
      drawWarning(c, p, '#ff7a1f', t);
      // The rock cracks before it opens
      const k = p.age / Math.max(1, p.delay);
      for (const s of [-1, 1]) poly(c, [p.x, 297, p.x + s * 30 * k, 294, p.x + s * 38 * k, 298, p.x + s * 18 * k, 301], '#ffd27a', 0.9);
      return true;
    }
    const after = p.age - p.delay;
    // It comes out at once, bites the air, and goes back in
    const open = clamp(after / 5, 0.15, 1) * (1 + 0.16 * Math.sin(clamp(after / 9, 0, 1) * Math.PI));
    const close = clamp(p.life / 6, 0, 1);
    const n = t / 3 + (p.x % 3);
    oval(c, p.x, GROUND_Y + 2, 34 * close, 6, '#6a1220', 0.85);
    oval(c, p.x, GROUND_Y + 2, 24 * close, 4, '#ffb52e', 0.9);
    if (f.power > 0 && !f.inverse) {
      const jaw = after < 5 ? 0 : after < 9 ? 1 : after < 15 ? 2 : after < 19 ? 3 : 0;
      fx(c, f, 'ember', jaw, p.x, GROUND_Y + 5, 0.78 * open * (0.5 + 0.5 * close), 1, p.x % 2 < 1, 0.72 * (0.4 + 0.6 * close));
    } else {
      const { sprite: paint } = getPaints();
      paint.setAlphaf(1);
      sprite(c, getFx(), `ember${Math.floor(n) % 4}`, p.x, GROUND_Y + 5, PX * 0.86 * open * (0.4 + 0.6 * close), p.x % 2 < 1, paint, PX * (0.4 + 0.6 * close));
    }
    // Pieces of the floor, and sparks
    for (let i = 0; i < 9; i++) {
      const k = (after + i * 1.3) / 20;
      if (k > 1) continue;
      const side = hash2(i, 3, 21) - 0.5;
      const y = GROUND_Y - Math.sin(k * Math.PI) * (40 + hash2(i, 5, 21) * 50);
      rect(c, p.x + side * (40 + k * 70), y, i % 3 ? 5 : 7, i % 3 ? 5 : 6, i % 3 ? '#ffc23f' : '#403748', 1 - k * k);
    }
    return true;
  },

  back: (c, m, f) => {
    const af = f.actionFrame;
    const t = m.frame;
    const face = f.facing;
    if (f.action === 'special') {
      fx(c, f, 'nest', t / 4, f.x - face * 14, GROUND_Y + 6, 0.6, 0.9 * swell(af, 4, 30, 5), false, 0.66);
    } else if (f.action === 'skill') {
      // The nest where she waited so long opens around her feet
      const k = swell(af, 3, 38, 7);
      fx(c, f, 'nest', t / 4, f.x - face * 22, GROUND_Y + 6, 1.1 * k, 0.95, false, 0.62 + 0.16 * k);
    } else if (f.action === 'air_power' && af >= 8 && f.y < GROUND_Y - 6) {
      fx(c, f, 'dive', t / 3, f.x + face * 6, f.y - 44, 1.12, 0.95);
    } else if (f.action === 'air_power' && f.y >= GROUND_Y - 6) {
      fx(c, f, 'nest', t / 3, f.x, GROUND_Y + 6, 0.9 * clamp((40 - af) / 16, 0, 1), 0.9, false, 1.2);
    }
    if (f.action !== 'super' || m.superFreeze > 0) return;
    const k = swell(af, 1, f.actionTotal, 7);
    // Her wings as they were, both whole, and the mountain on fire
    fx(c, f, 'crest', t / 6, f.x - face * 18, f.y - 72, 1.15 * (0.5 + 0.5 * k) * (isLastPhase(f) ? 1.3 : isPhaseTwo(f) ? 1.15 : 1), 0.7 * k);
    fx(c, f, 'nest', t / 4, f.x - face * 12, GROUND_Y + 8, 0.92 * k, 0.8, face < 0, 1.05);
  },

  front: (c, m, f) => {
    const af = f.actionFrame;
    const face = f.facing;
    if (f.action === 'special' && af >= 7 && af < 32) {
      // Two bites: the second one higher and bigger
      const second = af >= 15;
      const age = af - (second ? 15 : 7);
      const n = age < 2 ? 0 : age < 3 ? 1 : age < 4 ? 2 : age < 8 ? 3 : 4;
      fx(c, f, 'bite', n, f.x + face * (100 + (second ? 6 : 0)), f.y - (second ? 72 : 60), second ? 0.92 : 0.76, clamp(((second ? 15 : 9) - age) / 5, 0, 1));
    }
    if (f.action === 'skill' && af >= 9 && af < 24) {
      for (const s of [-1, 1]) for (let i = 0; i < 5; i++) {
        const k = (af - 9) / 15;
        rect(c, f.x + face * 40 + s * (10 + i * 12 + k * 26), GROUND_Y - Math.sin(k * Math.PI) * (16 + i * 7) - 6, 6, 6, i % 2 ? '#ffd27a' : '#403748', 1 - k);
      }
    }
    if (f.action !== 'super' || m.superFreeze > 0) return;
    for (let n = 0; n < RUSH.blows; n++) {
      const age = af - RUSH.first - n * RUSH.gap + 1;
      const last = n === RUSH.blows - 1;
      if (age < 0 || age >= (last ? 22 : 9)) continue;
      if (!last) {
        fx(c, f, 'rake', age / 2.2, f.x + face * (58 + n * 5), f.y - 58 + (n % 2 ? -6 : 8), 1.25 + n * 0.1, 1, face < 0);
        continue;
      }
      // The last one: her jaws close, and the floor answers
      fx(c, f, 'bite', age < 2 ? 0 : age < 4 ? 1 : age < 5 ? 2 : age < 11 ? 3 : 4, f.x + face * 104, f.y - 58, 1.25, clamp((20 - age) / 8, 0, 1));
      if (age > 3) for (const [i, away] of [46, 104, 162].entries()) fx(c, f, 'ember', 1 + (age >> 2), f.x + face * away, GROUND_Y + 5, (0.78 + i * 0.1) * clamp((age - 3 - i * 2) / 4, 0, 1), clamp((22 - age) / 6, 0, 1), i === 1, 0.6);
    }
  },

  // The egg breaks, and what was inside goes up
  land: (c, p, f, t, k, big) => {
    fx(c, f, 'nest', t / 3, p.x, GROUND_Y + 6, 0.72 * big * (1 - k * 0.7), 1 - k * 0.6, false, (0.42 + k * 0.5) * big);
    fx(c, f, 'ember', 3 * k, p.x, GROUND_Y + 5, 0.86 * big * clamp(k * 5, 0.2, 1), 1 - k * k, p.x % 2 < 1, 0.62 * big * (1 - k * 0.6));
    for (let i = 0; i < 8; i++) {
      // Pieces of shell
      const a = hash2(i, 1, 33) * Math.PI;
      const r = (16 + k * (50 + hash2(i, 2, 33) * 60)) * big;
      const [x, y] = [p.x + Math.cos(a) * r, GROUND_Y - 14 - Math.sin(a) * r * 0.9 + k * k * 46];
      const s = (6 + (i % 3) * 3) * big;
      const turn = a * 5 + k * 5;
      const at = (d: number, m: number) => [x + Math.cos(turn + d) * s * m, y + Math.sin(turn + d) * s * m];
      poly(c, [...at(0, 1), ...at(1.9, 0.8), ...at(3.5, 1.1), ...at(4.9, 0.6)], i % 3 ? '#403748' : '#ead9b2', 1 - k * k);
    }
  },
};
