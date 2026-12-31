// ============================================================================
// The moves of the inverse forms on screen. The styles are the ones of
// `inverse.rs`, and each fighter puts its own five drawings (`fx` in
// `sprites/inverse/`) and its own colors in them. Only scenery: it reads the
// action and its frame.
// ============================================================================

import type { SkCanvas } from '@shopify/react-native-skia';
import { isGone } from '../sprites/fightersArt';
import { artOf, tonesOf } from '../sprites/phaseTwo';
import { hash2 } from '../sprites/pixels';
import type { PureMatch as MatchView } from '../mix';
import { BURROW, FERALS, formOf, HUNT, INVERSE_FIRST, INVERSE_FORM, SHOTS, type PureView as FighterView, type ProjectileView } from '../types';
import { getAwakenedFx, getPaints } from './assets';
import { effectOf } from './awakening';
import { oval, poly, rect, sprite } from './draw';

const GROUND_Y = 296;
const PX = 2;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
/** 0 to 1 and back to 0 between two frames. */
const swell = (af: number, from: number, to: number, edge = 4) => clamp(Math.min(af - from, to - af) / edge, 0, 1);
/** Every phase does it all bigger. */
const grow = (f: FighterView) => 1 + 0.12 * Math.max(0, f.power - 1);
/** What it threw can outlive the form, and keeps its colors. */
const isLead = (f: FighterView) => formOf(f) === INVERSE_FIRST;
const tones = (f: FighterView) => tonesOf(f.kind, isLead(f) ? INVERSE_FIRST : INVERSE_FORM);

type Piece = 'slash' | 'shot' | 'burst' | 'fang' | 'crest';

/** One of its drawings, at any frame: it goes around. */
function draw(c: SkCanvas, f: FighterView, name: Piece, n: number, x: number, y: number, scale: number, alpha = 1, flip = f.facing < 0, scaleX = scale): void {
  const sheet = isLead(f) ? effectOf(f, name)?.[0] : getAwakenedFx(f.kind, INVERSE_FORM);
  if (!sheet || alpha <= 0) return;
  const { frames } = artOf(f.kind, name, INVERSE_FORM);
  const { sprite: paint } = getPaints();
  paint.setAlphaf(clamp(alpha, 0, 1));
  sprite(c, sheet, `${name}${((Math.floor(n) % frames) + frames) % frames}`, x, y, PX * scale, flip, paint, PX * scaleX);
  paint.setAlphaf(1);
}

/** From its first frame to the last, between 0 and 1. Nothing before or after. */
function play(c: SkCanvas, f: FighterView, name: Piece, k: number, x: number, y: number, scale: number, flip = f.facing < 0, scaleX = scale): void {
  if (k < 0 || k >= 1) return;
  draw(c, f, name, k * artOf(f.kind, name, INVERSE_FORM).frames, x, y, scale, k > 0.7 ? (1 - k) / 0.3 : 1, flip, scaleX);
}

/** Pieces of the floor that jump. `k` from 0 to 1. */
function rubble(c: SkCanvas, f: FighterView, x: number, k: number, wide: number, tall: number): void {
  if (k < 0 || k >= 1) return;
  const t = tones(f);
  for (let i = 0; i < 10; i++) {
    const a = hash2(i, 3, 7) - 0.5;
    const s = 4 + (i % 3) * 3;
    const up = Math.sin(k * Math.PI) * tall * (0.4 + hash2(i, 5, 7) * 0.7);
    rect(c, x + a * wide * (0.6 + k) - s / 2, GROUND_Y - up - s, s, s, i % 3 ? t[4] : t[2], 1 - k * k);
  }
}

/** The mound of whoever goes under the floor. */
function mound(c: SkCanvas, f: FighterView, t: number): void {
  const pal = tones(f);
  oval(c, f.x, GROUND_Y + 1, 36, 9, pal[4], 0.95);
  oval(c, f.x, GROUND_Y - 1, 26, 7, pal[3], 0.95);
  oval(c, f.x - 3, GROUND_Y - 4, 13, 3, pal[2], 0.9);
  for (let i = 0; i < 7; i++) {
    const k = ((t * 0.09 + i * 0.37) % 1) * 1;
    rect(c, f.x + (hash2(i, 1, 2) - 0.5) * 62, GROUND_Y - 4 - Math.sin(k * Math.PI) * (12 + i * 3), 4, 4, i % 2 ? pal[1] : pal[3], 1 - k);
  }
}

/** Two eyes that wait in the dark. */
function eyes(c: SkCanvas, f: FighterView, x: number, y: number, alpha: number): void {
  const t = tones(f);
  for (const s of [-1, 1]) {
    poly(c, [x + s * 4, y, x + s * 15, y - 6, x + s * 13, y + 2], t[1], alpha);
    rect(c, x + s * 9 - 1, y - 3, 3, 3, '#ffffff', alpha);
  }
}

// ----------------------------------------------------------- of the fighter

const isFeral = (f: FighterView) => f.action === 'feral' || f.action === 'feral_skill';

/** What goes behind the fighter. */
export function drawInverseBack(c: SkCanvas, m: MatchView, f: FighterView): void {
  if (isGone(f)) return;
  const af = f.actionFrame;
  const t = m.frame;
  const g = grow(f);
  if (f.power > 1 && (isFeral(f) || f.action === 'feral_super') && m.superFreeze === 0) {
    const k = clamp((af - 2) / 20, 0, 1);
    if (k < 1) draw(c, f, 'crest', t / 3, f.x, f.y - 60, 0.9 + 1.4 * k, 0.7 * (1 - k));
  }
  if (f.action === 'feral_super' && m.superFreeze === 0) {
    // Its other side stands behind it, huge, while the Super lasts
    draw(c, f, 'crest', t / 4, f.x - f.facing * 10, f.y - 74, 2.1 + Math.sin(t * 0.12) * 0.1, 0.5 * swell(af, 2, f.actionTotal, 8));
    return;
  }
  if (!isFeral(f)) return;
  const style = FERALS[f.feral];
  if (style === 'roar') {
    // Three rings, one after another
    for (let i = 0; i < 3; i++) {
      const k = (af - 12 - i * 4) / 15;
      if (k < 0 || k > 1) continue;
      const pal = tones(f);
      for (let n = 0; n < 30; n++) {
        const a = (n / 30) * Math.PI * 2;
        const r = (24 + k * 104) * g;
        rect(c, f.x + Math.cos(a) * r - 4, f.y - 50 + Math.sin(a) * r * 0.62 - 4, 8, 8, n % 2 ? pal[2] : pal[1], (1 - k) * 0.85);
      }
    }
  } else if (style === 'inhale' && af > 5 && af < 24) {
    // The air of the arena goes into its mouth
    const pal = tones(f);
    const [x, y] = [f.x + f.facing * 30, f.y - 58];
    for (let i = 0; i < 22; i++) {
      const k = 1 - ((t * 0.045 + i * 0.137) % 1);
      const far = 26 + k * 280;
      const long = 10 + k * 26;
      rect(c, x + f.facing * far - (f.facing < 0 ? long : 0), y + (hash2(i, 2, 9) - 0.5) * 150 * k + 4, long, 3, pal[1 + (i % 3)], 0.85 * (1 - k * 0.6));
    }
  } else if (style === 'charge' && af > 7 && af < 32) {
    for (let i = 1; i < 5; i++) draw(c, f, 'burst', i, f.x - f.facing * (20 + i * 22), GROUND_Y - 16 - (i % 2) * 8, 0.5 * g, 0.6 - i * 0.12);
  }
}

/** And what goes in front. */
export function drawInverseFront(c: SkCanvas, m: MatchView, f: FighterView): void {
  const af = f.actionFrame;
  const t = m.frame;
  const face = f.facing;
  const g = grow(f);
  const style = FERALS[f.feral];
  if (isGone(f)) {
    if (style === 'burrow') mound(c, f, t);
    else {
      // Vanished: a stain on the floor, and two eyes
      const foe = m.fighters[0] === f ? m.fighters[1] : m.fighters[0];
      const k = ((af - HUNT.first + HUNT.gap * 2) % HUNT.gap) / HUNT.gap;
      oval(c, foe.x, GROUND_Y + 1, 60 - k * 24, 8, tones(f)[4], 0.35 + k * 0.4);
      eyes(c, f, foe.x + (Math.floor(af / HUNT.gap) % 2 ? 92 : -92), foe.y - 66, k * 0.95);
    }
    return;
  }
  const claw = (k: number, x: number, y: number, scale: number, flip = face < 0) => play(c, f, 'slash', k, x, y, scale * g, flip);
  if (f.action === 'air_power' && af >= 8 && f.y < 290) draw(c, f, 'slash', t / 3, f.x + face * 26, f.y - 22, 0.85 * g, 0.9);

  if (f.action === 'feral_super' && m.superFreeze === 0) {
    if (style === 'frenzy') {
      const foe = m.fighters[0] === f ? m.fighters[1] : m.fighters[0];
      const gap = f.kind === 'bruma' ? 7 : 6;
      const blows = Math.round((f.actionTotal - 30) / gap);
      for (let n = 0; n < blows; n++) {
        const last = n === blows - 1;
        const k = (af - HUNT.first + 1 - n * gap) / (last ? 20 : 11);
        if (k < 0 || k >= 1) continue;
        play(c, f, 'slash', k, foe.x + (hash2(n, 2, 5) - 0.5) * 44, foe.y - 46 + (hash2(n, 4, 5) - 0.5) * 46, (last ? 2 : 1.05) * g, n % 2 ? face > 0 : face < 0);
        if (last) {
          play(c, f, 'burst', k, foe.x, foe.y - 44, 1.9 * g);
          rubble(c, f, foe.x, k, 170, 90);
        }
      }
    } else if (style === 'hunt' && af >= HUNT.first) {
      const k = (af - HUNT.first) % HUNT.gap;
      claw(k / 9, f.x + face * 44, f.y - 46, 1.35);
      play(c, f, 'burst', k / 12, f.x + face * 40, f.y - 40, 0.9 * g);
    } else if (style === 'eruption') {
      const k = ((af - 9) % 8) / 8;
      if (af > 8 && f.actionTotal - af > 15) for (const s of [-1, 1]) play(c, f, 'burst', k, f.x + s * 34, GROUND_Y - 14, 0.7 * g, s < 0);
    } else if (style === 'beam' && af < 15) {
      // It gathers in the mouth what it is about to let go
      const pal = tones(f);
      const [x, y] = [f.x + face * 34, f.y - 52];
      for (let i = 0; i < 14; i++) {
        const near = 1 - ((af / 15 + i * 0.137) % 1);
        const a = i * 2.4;
        rect(c, x + Math.cos(a) * 70 * near - 2, y + Math.sin(a) * 60 * near - 2, 4, 4, pal[i % 3], 1 - near * 0.6);
      }
      oval(c, x, y, af * 1.1, af * 1.1, pal[2], 0.8);
      oval(c, x, y, af * 0.7, af * 0.7, pal[0]);
    }
    return;
  }
  if (!isFeral(f)) return;
  switch (style) {
    case 'pounce':
      if (af > 12 && af < 34) claw((af - 12) / 20, f.x + face * 34, f.y - 34, 1);
      rubble(c, f, f.x, (af - 33) / 11, 80, 26);
      break;
    case 'charge':
      if (af > 7 && af < 30) draw(c, f, 'slash', t / 3, f.x + face * 40, f.y - 42, 0.95 * g, 0.9 * swell(af, 7, 30));
      break;
    case 'rend':
      for (let n = 0; n < 4; n++) {
        const k = (af - 7 - n * 7) / 10;
        if (f.actionTotal - 23 > n * 7) claw(k, f.x + face * 50, f.y - 48 + (n % 2 ? -12 : 8), 1, n % 2 ? face > 0 : face < 0);
      }
      break;
    case 'roar':
      play(c, f, 'burst', (af - 12) / 14, f.x + face * 34, f.y - 58, 1.15 * g);
      for (const s of [-1, 1]) rubble(c, f, f.x + s * 60, (af - 13) / 16, 70, 34);
      break;
    case 'inhale':
      claw((af - 23) / 10, f.x + face * 56, f.y - 48, 1.15);
      break;
    case 'burrow':
      // Its jaws open the floor, and it comes out with them
      play(c, f, 'fang', (af - BURROW.out) / 18, f.x, GROUND_Y + 4, 1.1 * g);
      rubble(c, f, f.x, (af - BURROW.out) / 18, 130, 100);
      if (af < BURROW.under) rubble(c, f, f.x, af / BURROW.under, 70, 30);
      break;
    case 'swarm':
      play(c, f, 'burst', ((af - 9) % 6) / 6, f.x + face * 30, f.y - 54, af > 9 && f.actionTotal - af > 12 ? 0.6 * g : 0);
      break;
    case 'tail':
      claw((af - 11) / 10, f.x + face * 106, GROUND_Y - 14, 0.75);
      break;
    case 'sting':
      claw((af - 11) / 10, f.x + face * 106, f.y - 56, 0.95);
      break;
  }
}

// ---------------------------------------------------------------- its shots

/** False: it is not from an inverse form. */
export function drawInverseShot(c: SkCanvas, p: ProjectileView, f: FighterView, t: number): boolean {
  const kind = SHOTS[p.kind];
  const pal = tones(f);
  const dir = p.vx < 0 ? -1 : p.vx > 0 ? 1 : f.facing;
  switch (kind) {
    case 'swarm': {
      oval(c, p.x, GROUND_Y + 1, 12, 3, '#08081a', 0.28);
      for (let i = 1; i < 4; i++) rect(c, p.x - dir * (12 + i * 8), p.y - 2 + Math.sin(t * 0.4 + i) * 4, 5, 4, pal[1 + (i % 3)], 0.7 - i * 0.18);
      draw(c, f, 'shot', t / 3 + p.x / 90, p.x, p.y + Math.sin(t * 0.25 + p.w) * 3, 0.85, 1, dir < 0);
      return true;
    }
    case 'breath': {
      // Puffs that leave the mouth, bigger as they go
      const x0 = p.x - f.facing * (p.w / 2 + 8);
      const close = clamp(p.life / 6, 0, 1);
      for (let i = 0; i < 7; i++) {
        const k = (t * 0.07 + i / 7) % 1;
        const born = clamp(p.age / 10 - k * 0.8 + 0.3, 0, 1);
        draw(c, f, 'burst', k * artOf(f.kind, 'burst', INVERSE_FORM).frames, x0 + f.facing * k * (p.w + 26), p.y + (hash2(i, 1, 6) - 0.5) * 40 * k + 4, (0.4 + k * 0.85) * close, (1 - k * k) * born, f.facing < 0);
      }
      for (let i = 0; i < 8; i++) {
        const k = (t * 0.1 + i * 0.173) % 1;
        rect(c, x0 + f.facing * k * (p.w + 40), p.y + (hash2(i, 7, 6) - 0.5) * 66 * k, 4, 4, pal[i % 3], (1 - k) * close);
      }
      return true;
    }
    case 'beam': {
      const open = clamp(p.age / 5, 0, 1) * clamp(p.life / 8, 0, 1);
      const x0 = p.x - (f.facing * p.w) / 2;
      const x1 = x0 + f.facing * 900;
      const half = (p.h / 2) * open * (1 + Math.sin(t * 0.9) * 0.07) * grow(f);
      for (const [k, color, a] of [[1.25, pal[3], 0.45], [1, pal[2], 0.85], [0.68, pal[1], 0.95], [0.36, pal[0], 1]] as Array<[number, string, number]>) {
        poly(c, [x0, p.y - half * k * 0.42, x0 + f.facing * 44, p.y - half * k, x1, p.y - half * k * 1.12, x1, p.y + half * k * 1.12, x0 + f.facing * 44, p.y + half * k, x0, p.y + half * k * 0.42], color, a);
      }
      // What it is made of flies inside
      for (let i = 0; i < 7; i++) {
        const k = (t * 0.045 + i / 7) % 1;
        draw(c, f, i % 2 ? 'shot' : 'burst', t / 3 + i, x0 + f.facing * (40 + k * 560), p.y + Math.sin(i * 2.2 + t * 0.12) * half * 0.8, (i % 2 ? 1.05 : 0.85) * open, 0.95, f.facing < 0);
      }
      draw(c, f, 'burst', t / 3, x0 + f.facing * 6, p.y, 1.15 * open, 1, f.facing < 0);
      for (let i = 0; i < 9; i++) rect(c, x0 + f.facing * ((t * 13 + i * 97) % 640), GROUND_Y - 6 - (i % 4) * 8, 7, 5, pal[2 + (i % 3)], 0.8 * open);
      return true;
    }
    case 'fang': {
      if (p.age < p.delay) {
        const k = clamp(p.age / Math.max(1, p.delay), 0, 1);
        oval(c, p.x, GROUND_Y + 1, (p.w / 2 + 6) * (1.5 - k * 0.5), 7, pal[2], 0.3 + 0.4 * k);
        oval(c, p.x, GROUND_Y + 1, (p.w / 2) * k, 5, pal[4], 0.9);
        for (let i = 0; i < 4; i++) rect(c, p.x + (i - 1.5) * (p.w / 4) - 2, GROUND_Y - ((t * 3 + i * 19) % 46) * k - 6, 4, 6, pal[1 + (i % 3)], 0.75);
        return true;
      }
      const after = p.age - p.delay;
      const life = after + p.life;
      const wide = p.w / 64;
      play(c, f, 'fang', Math.min(0.999, after / Math.max(1, life)), p.x, GROUND_Y + 5, 0.86 * wide, p.x % 2 < 1, 0.86 * wide);
      rubble(c, f, p.x, after / 16, 100 * wide, 80);
      return true;
    }
    default:
      return false;
  }
}
