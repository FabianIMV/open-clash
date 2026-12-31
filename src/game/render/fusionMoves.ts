// ============================================================================
// The fusions on screen: the echoes of their powers, their five Supers and,
// for every form, how its ordinary blows are. The styles are those of
// `fusion.rs`, and each fusion puts its own six drawings in them (`fx` in
// `sprites/fusion/`). Only scenery: it reads the action and its frame.
// ============================================================================

import { ClipOp, Skia, type SkCanvas } from '@shopify/react-native-skia';
import { fusionOf, type FusedStyle } from '../fusions';
import { blowFrame, isGone } from '../sprites/fightersArt';
import type { FusionPiece } from '../sprites/art';
import { artOf, tonesOf } from '../sprites/phaseTwo';
import { hash2 } from '../sprites/pixels';
import type { PureMatch as MatchView } from '../mix';
import { COMET, FERALS, formOf, INVERSE_FIRST, INVERSE_FORM, isFusion, SHOTS, TOUCHES, type PureView as FighterView, type ProjectileView } from '../types';
import { getAwakenedFx, getPaints, silhouette, type Form } from './assets';
import { isAwake, tonesIn } from './awakening';
import { oval, poly, rect, sprite } from './draw';

const GROUND_Y = 296;
const PX = 2;
const TAU = Math.PI * 2;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
/** 0 to 1 and back to 0 between two frames. */
const swell = (af: number, from: number, to: number, edge = 4) => clamp(Math.min(af - from, to - af) / edge, 0, 1);

/** The fusion it is in, or the last one: what it threw stays as it was. */
const fusionIn = (f: FighterView): Form => (isFusion(formOf(f)) ? formOf(f) : f.lastFusion || INVERSE_FIRST) as Form;
const styleOf = (f: FighterView): FusedStyle => fusionOf(f.kind, fusionIn(f)).styles[2];
const tones = (f: FighterView) => tonesOf(f.kind, fusionIn(f));
/** The last phase does it all bigger. */
const grow = (f: FighterView) => (f.power > 2 ? 1.12 : 1);

const framesOf = (f: FighterView, name: FusionPiece) => artOf(f.kind, name, fusionIn(f)).frames;

/** One of the six drawings, at any frame: it goes around. */
function piece(c: SkCanvas, f: FighterView, name: FusionPiece, n: number, x: number, y: number, scale: number, alpha = 1, flip = f.facing < 0, scaleX = scale): void {
  if (alpha <= 0 || scale <= 0 || scaleX <= 0) return;
  const form = fusionIn(f);
  const art = artOf(f.kind, name, form);
  const sheet = getAwakenedFx(f.kind, form);
  if (!sheet) {
    // Still being painted. What hits has to be seen all the same
    if (name === 'avatar' || name === 'crest') return;
    const pal = tones(f);
    const [rx, ry] = [(art.w / 2) * PX * scaleX, (art.h / 2) * PX * scale];
    [[1, 4], [0.86, 3], [0.62, 2], [0.36, 0]].forEach(([k, tone]) => oval(c, x, art.standing ? y - ry * k : y, rx * k * 0.9, ry * k, pal[tone], alpha));
    return;
  }
  const { sprite: paint } = getPaints();
  paint.setAlphaf(clamp(alpha, 0, 1));
  sprite(c, sheet, `${name}${((Math.floor(n) % art.frames) + art.frames) % art.frames}`, x, y, PX * scale, flip, paint, PX * scaleX);
  paint.setAlphaf(1);
}

/** From its first frame to the last, between 0 and 1. Nothing before or after. */
function play(c: SkCanvas, f: FighterView, name: FusionPiece, k: number, x: number, y: number, scale: number, flip = f.facing < 0, scaleX = scale): void {
  if (k < 0 || k >= 1) return;
  piece(c, f, name, k * framesOf(f, name), x, y, scale, k > 0.75 ? (1 - k) / 0.25 : 1, flip, scaleX);
}

/** Copies that stay behind something that travels. */
function wake(c: SkCanvas, f: FighterView, p: ProjectileView, name: FusionPiece, n: number, y: number, scale: number, flip: boolean, step: number, many: number): void {
  const sheet = getAwakenedFx(f.kind, fusionIn(f));
  if (!sheet) return;
  const pal = tones(f);
  const frames = framesOf(f, name);
  const speed = Math.max(1, Math.hypot(p.vx, p.vy));
  const dir = p.vx < 0 ? -1 : 1;
  for (let k = many; k >= 1; k--) {
    const paint = silhouette(pal[k % 2 ? 2 : 3]);
    paint.setAlphaf(0.46 - (k * 0.34) / many);
    // `aimed` already turned the canvas to where it goes
    const back = name === 'best' || name === 'echo' ? k * step * Math.min(1, speed / 4) : k * step;
    sprite(c, sheet, `${name}${(Math.floor(n) + 8 * frames - k) % frames}`, p.x - dir * back, y, PX * scale * (1 - (k * 0.3) / many), flip, paint);
  }
}

/** Pieces of the floor that jump. `k` from 0 to 1. */
export function rubble(c: SkCanvas, pal: readonly string[], x: number, k: number, wide: number, tall: number): void {
  if (k < 0 || k >= 1) return;
  for (let i = 0; i < 10; i++) {
    const s = 4 + (i % 3) * 3;
    const up = Math.sin(k * Math.PI) * tall * (0.4 + hash2(i, 5, 7) * 0.7);
    rect(c, x + (hash2(i, 3, 7) - 0.5) * wide * (0.6 + k) - s / 2, GROUND_Y - up - s, s, s, pal[i % 3 ? 4 : 2], 1 - k * k);
  }
}

/** A ring of blocks that opens. */
export function ring(c: SkCanvas, x: number, y: number, r: number, tall: number, color: string, alpha: number): void {
  if (alpha <= 0) return;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TAU;
    rect(c, x + Math.cos(a) * r - 4, y + Math.sin(a) * r * tall - 4, 8, 8, i % 2 ? color : '#ffffff', alpha);
  }
}

/** Where something is about to land or to come out. */
function mark(c: SkCanvas, p: ProjectileView, pal: readonly string[], t: number): void {
  const k = clamp(p.age / Math.max(1, p.delay), 0, 1);
  oval(c, p.x, GROUND_Y + 1, (p.w / 2 + 8) * (1.5 - k * 0.5), 7, pal[2], 0.3 + 0.4 * k);
  oval(c, p.x, GROUND_Y + 1, (p.w / 2) * k, 5, pal[4], 0.9);
  for (let i = 0; i < 4; i++) rect(c, p.x + (i - 1.5) * (p.w / 4) - 2, GROUND_Y - ((t * 3 + i * 19) % 50) * k - 6, 4, 6, pal[1 + (i % 3)], 0.8);
}

// ----------------------------------------------------------- ordinary blows

const START: Record<string, [frame: number, x: number, y: number]> = {
  light: [4, 40, -52], low: [5, 42, -12], heavy: [8, 48, -48], sweep: [9, 52, -12], air_light: [4, 32, -30], air_heavy: [7, 36, -26],
};

/** The mark of the claws of a beast, or of whatever a fusion hits with. */
function edgeMark(c: SkCanvas, f: FighterView, k: number, x: number, y: number, scale: number, flip: boolean): void {
  if (isFusion(formOf(f))) return play(c, f, 'edge', k, x, y, scale, flip);
  if (formOf(f) !== INVERSE_FORM || k < 0 || k >= 1) return;
  const sheet = getAwakenedFx(f.kind, INVERSE_FORM);
  if (!sheet) return;
  const { sprite: paint } = getPaints();
  paint.setAlphaf(k > 0.7 ? (1 - k) / 0.3 : 1);
  sprite(c, sheet, `slash${Math.floor(k * artOf(f.kind, 'slash', INVERSE_FORM).frames)}`, x, y, PX * scale, flip, paint);
  paint.setAlphaf(1);
}

/** What the touch of each form leaves in the air: every form hits in its own way. */
export function drawBlow(c: SkCanvas, m: MatchView, f: FighterView): void {
  const style = TOUCHES[f.touch];
  const start = START[f.action];
  if (!style || !start || !isAwake(f)) return;
  const [from, ahead, up] = start;
  const age = blowFrame(f) - from + 1;
  if (age < 0) return;
  const heavy = f.action === 'heavy' || f.action === 'sweep' || f.action === 'air_heavy';
  const low = f.action === 'low' || f.action === 'sweep';
  const pal = tonesIn(f);
  const face = f.facing;
  const life = heavy ? 13 : 9;
  const k = age / life;
  const [x, y] = [f.x + face * ahead, f.y + up];
  // The awakened ones have no drawing of their own for this: what is painted here says it all
  const more = isFusion(formOf(f)) || formOf(f) === INVERSE_FORM ? 1 : 1.4;
  const big = (heavy ? 1 : 0.62) * more;
  const flip = face < 0 !== Boolean(f.lightHand);
  const mark = (at: number, dx = 0, dy = 0, size = 1, other = false) => edgeMark(c, f, at, x + face * dx, y + dy, (heavy ? 0.84 : 0.52) * size, flip !== other);

  if (style === 'double') {
    // The second one crosses the first
    const late = age - (heavy ? 7 : 6);
    mark(k);
    mark(late / life, heavy ? 12 : 8, heavy ? -8 : -4, 1.12, true);
    for (const [at, s] of [[age, 1], [late, -1]] as Array<[number, number]>) {
      const q = at / 8;
      if (q < 0 || q >= 1) continue;
      const [long, tall] = [(34 + q * 14) * big, (low ? 6 : 26) * big];
      const w = 7 * (1 - q) * big;
      poly(c, [x - face * long, y - s * tall, x, y - w, x + face * long, y + s * tall, x, y + w], at === late ? pal[1] : pal[2], 1 - q);
    }
    return;
  }
  if (k >= 1.3) return;
  const fade = clamp(1.3 - k, 0, 1);
  switch (style) {
    case 'edge': {
      // It goes on past the hand: a blade of its own color
      mark(k, 16);
      const out = clamp(age / 4, 0, 1);
      const [x0, long] = [x - face * 6 + face * k * 16, (heavy ? 78 : 48) * out];
      const tall = (low ? 5 : 11) * big * fade;
      poly(c, [x0, y - tall, x0 + face * long, y, x0, y + tall, x0 + face * long * 0.24, y], pal[3], 0.85 * fade);
      poly(c, [x0, y - tall * 0.6, x0 + face * long * 0.86, y, x0, y + tall * 0.6, x0 + face * long * 0.3, y], pal[1], fade);
      break;
    }
    case 'quake': {
      mark(k);
      const g = GROUND_Y;
      if (f.y < g - 30) break;
      rubble(c, pal, x, k, heavy ? 110 : 60, heavy ? 58 : 26);
      if (heavy) rubble(c, pal, f.x - face * 46, k, 80, 38);
      const r = (heavy ? 96 : 50) * (0.3 + 0.7 * clamp(k, 0, 1));
      oval(c, f.x + face * 16, g + 2, r, 7 * big, pal[2], 0.55 * fade);
      oval(c, f.x + face * 16, g + 2, r * 0.7, 4 * big, pal[4], 0.7 * fade);
      break;
    }
    case 'rising':
      mark(k, 0, -k * 26);
      for (let i = 0; i < 6; i++) {
        const q = k * 1.5 - i * 0.08;
        if (q < 0 || q > 1) continue;
        const long = (heavy ? 46 : 24) * more * (1 - q * 0.5);
        const px = x + (i - 2.5) * (heavy ? 11 : 8) * more;
        const py = y + 26 * big - q * (heavy ? 96 : 46) - hash2(i, 4, 3) * 12;
        poly(c, [px - 5 * big, py + 2, px, py - long - 6, px + 5 * big, py + 2, px, py + 10], pal[3], (1 - q) * 0.8);
        poly(c, [px - 3 * big, py, px, py - long, px + 3 * big, py, px, py + 6], pal[i % 2 ? 1 : 2], (1 - q) * 0.95);
      }
      break;
    case 'swift':
      mark(k, 6, 0, 0.94);
      for (let i = 0; i < 6; i++) {
        const long = (heavy ? 74 : 46) * (1 - Math.abs(k - 0.3)) * (0.6 + hash2(i, 2, 8) * 0.6);
        const py = y + (i - 2.5) * (low ? 3 : 8) * big;
        rect(c, face > 0 ? x + 18 - long - i * 3 : x - 18 + i * 3, py, Math.max(2, long), i % 3 ? 2 : 4, pal[i % 3], 0.9 * fade);
      }
      break;
    case 'hook': {
      // It goes out in an arc and comes back with whatever it finds
      mark(k, 8, 0, 1, true);
      const far = heavy ? 58 : 30;
      for (let i = 0; i < 9; i++) {
        const q = k * 1.25 - i * 0.045;
        if (q < 0 || q > 1) continue;
        const a = -1.1 + q * 3.1;
        const s = (heavy ? 11 : 7) - i * 0.8;
        rect(c, x - face * 14 + face * Math.cos(a) * far - s / 2, y + Math.sin(a) * far * (low ? 0.16 : 0.52) - s / 2, s, s, pal[i < 2 ? 0 : i < 5 ? 1 : 2], (1 - i / 10) * fade);
      }
      break;
    }
    case 'breaker': {
      mark(k, 0, 0, 1.12);
      const open = clamp(age / 3, 0.2, 1);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * TAU + 0.4;
        const long = (heavy ? 48 : 26) * more * open * (0.7 + hash2(i, 6, 2) * 0.5);
        const [ca, sa] = [Math.cos(a), Math.sin(a) * (low ? 0.5 : 0.9)];
        const w = (heavy ? 6 : 4) * more * fade;
        poly(c, [x + ca * 7 - sa * (w + 3), y + sa * 7 + ca * (w + 3), x + ca * (long + 7), y + sa * (long + 7), x + ca * 7 + sa * (w + 3), y + sa * 7 - ca * (w + 3)], pal[4], fade * 0.8);
        poly(c, [x + ca * 7 - sa * w, y + sa * 7 + ca * w, x + ca * long, y + sa * long, x + ca * 7 + sa * w, y + sa * 7 - ca * w], pal[i % 2 ? 0 : 2], fade);
      }
      if (heavy) for (let i = 0; i < 6; i++) rect(c, x + (hash2(i, 1, 3) - 0.3) * 70 * k * face, y + (hash2(i, 2, 3) - 0.5) * 60 * k + k * k * 34, 7, 7, pal[4 - (i % 2)], fade);
      break;
    }
  }
}

// ----------------------------------------------------------- of the fighter

/** Behind everybody while its Super goes on: what it has become. */
export function drawFusedSky(c: SkCanvas, m: MatchView, f: FighterView, k: number): void {
  const t = m.frame;
  const avatar = styleOf(f) === 'avatar';
  const frozen = m.superFreeze > 0;
  piece(c, f, 'crest', t / 4, f.x, GROUND_Y - 150, 3.2 + Math.sin(t * 0.1) * 0.12, 0.26 * k);
  const rise = frozen ? 1 - Math.pow(1 - k, 3) : 1;
  // It leans over the rival with every blow of its own
  const strike = avatar && !frozen && f.actionFrame > 12 ? Math.max(0, Math.sin(((f.actionFrame - 12) / 12) * TAU)) : 0;
  const alpha = (frozen ? 0.95 : avatar ? 0.95 : 0.4) * k;
  piece(c, f, 'avatar', t / 7, f.x - f.facing * (44 - strike * 26), GROUND_Y - 128 + (1 - rise) * 90 + Math.sin(t * 0.08) * 3, 1.32, alpha);
}

export function drawFusedBack(c: SkCanvas, m: MatchView, f: FighterView): void {
  if (m.superFreeze > 0 || isGone(f)) return;
  const af = f.actionFrame;
  const t = m.frame;
  if (['special', 'skill', 'feral', 'feral_skill', 'air_power'].includes(f.action)) {
    // The form that joined answers at the time of the echo
    const at = f.action === 'air_power' ? 13 : Math.floor((f.actionTotal * 5) / 9);
    const k = (af - at + 8) / 24;
    if (k > 0 && k < 1) piece(c, f, 'avatar', t / 6, f.x - f.facing * (26 + k * 10), f.y - 74 - k * 16, 0.62 + k * 0.16, 0.75 * Math.sin(k * Math.PI));
    return;
  }
  if (f.action !== 'fused') return;
  const k = swell(af, 1, f.actionTotal, 6);
  oval(c, f.x, GROUND_Y + 2, 70 * k, 11 * k, tones(f)[2], 0.45 * k);
}

/** How high whoever comes down like a comet still is. */
export function cometLift(f: FighterView): number {
  if (f.action !== 'fused' || FERALS[f.feral] !== 'comet') return 0;
  const falls = Math.round((f.actionTotal - COMET.first - 16) / COMET.gap);
  const at = f.actionFrame - COMET.first + COMET.gap;
  if (at < COMET.gap - COMET.fall || at >= falls * COMET.gap) return 0;
  const left = COMET.gap - (at % COMET.gap);
  return left <= COMET.fall ? left * 46 : 0;
}

/** Its Super, over the fighter. */
export function drawFusedFront(c: SkCanvas, m: MatchView, f: FighterView): void {
  if (m.superFreeze > 0) return;
  const af = f.actionFrame;
  const t = m.frame;
  const pal = tones(f);
  const foe = m.fighters[0] === f ? m.fighters[1] : m.fighters[0];
  const style = FERALS[f.feral];
  if (style === 'comet') {
    const falls = Math.round((f.actionTotal - COMET.first - 16) / COMET.gap);
    const at = (af - COMET.first + COMET.gap) % COMET.gap;
    const n = Math.floor((af - COMET.first) / COMET.gap);
    if (af < COMET.first - COMET.fall) {
      // It leaves a column when it goes up
      const k = af / COMET.first;
      for (let i = -2; i <= 2; i++) rect(c, f.x + i * 13 - 4, -400, 8, 400 + GROUND_Y - Math.abs(i) * 14, pal[Math.abs(i) + 1], 0.75 * Math.sin(k * Math.PI));
      return;
    }
    if (n < falls && at >= COMET.up && at < COMET.gap - COMET.fall && n < falls - 1) {
      // High above. A light over the rival says where
      const k = (at - COMET.up) / (COMET.gap - COMET.fall - COMET.up);
      oval(c, foe.x, GROUND_Y + 1, 74 - k * 26, 9, pal[2], 0.35 + k * 0.4);
      oval(c, foe.x, GROUND_Y + 1, 44 * k, 6, pal[4], 0.8);
      return;
    }
    if (at >= COMET.gap - COMET.fall && n < falls - 1) {
      const y = GROUND_Y - 6 - cometLift(f);
      for (let i = 0; i < 5; i++) rect(c, f.x - 22 + i * 11, y - 210 - (i % 2) * 40, 4, 150, pal[1 + (i % 3)], 0.8);
      piece(c, f, 'best', t / 2, f.x, y - 40, 1.15 * grow(f), 1);
      return;
    }
    if (n < 0 || n >= falls) return;
    const since = af - COMET.first - n * COMET.gap;
    const last = n === falls - 1;
    const k = since / (last ? 22 : 11);
    if (k >= 1) return;
    const size = (last ? 1.9 : 1.15) * grow(f);
    if (since < 5) piece(c, f, 'best', t / 2, f.x, GROUND_Y - 52 * size, size, 1 - since / 5);
    play(c, f, 'edge', k, f.x, GROUND_Y - 34 * size, 1.15 * size, n % 2 === 0);
    ring(c, f.x, GROUND_Y - 6, 26 + k * (last ? 190 : 96), 0.24, pal[1], 1 - k);
    if (last) ring(c, f.x, GROUND_Y - 40, 20 + k * 150, 0.9, pal[2], 1 - k);
    rubble(c, pal, f.x, k, last ? 220 : 120, last ? 130 : 70);
    return;
  }
  // The others gather what they are about to let go
  if (af < 14) {
    const [x, y] = [f.x, f.y - 56];
    for (let i = 0; i < 16; i++) {
      const near = 1 - ((af / 14 + i * 0.137) % 1);
      const a = i * 2.4;
      rect(c, x + Math.cos(a) * 110 * near - 3, y + Math.sin(a) * 84 * near - 3, 6, 6, pal[i % 4], 1 - near * 0.6);
    }
  }
  if (style === 'barrage' && af >= 12 && f.actionTotal - af > 22) {
    // The doors they come out of
    for (let i = 0; i < 3; i++) {
      const [x, y] = [f.x - f.facing * (46 + i * 18), f.y - 70 - i * 32];
      const r = 13 + ((af + i * 2) % 5) * 3;
      oval(c, x, y, r, r * 1.2, pal[3], 0.55);
      oval(c, x, y, r * 0.6, r * 0.8, pal[1], 0.8);
    }
  }
}

// ---------------------------------------------------------------- its shots

/** What goes around the back of everybody: half of a whirl, and most of a ring. */
export function drawFusedShotBack(c: SkCanvas, p: ProjectileView, f: FighterView, t: number): void {
  if (SHOTS[p.kind] === 'vortex') vortex(c, p, f, t, false);
  else if (SHOTS[p.kind] === 'halo') halo(c, p, f, t, false);
}

/** It goes around the body: its upper part is behind, and the lower one, before it. Some of them are a web, or a crown. */
function halo(c: SkCanvas, p: ProjectileView, f: FighterView, t: number, front: boolean): void {
  const open = clamp(p.age / 8, 0.2, 1);
  if (front) {
    c.save();
    c.clipRect(Skia.XYWHRect(p.x - 300, p.y + 6, 600, 300), ClipOp.Intersect, false);
  }
  piece(c, f, p.second ? 'second' : 'echo', t / 4, p.x, p.y, 0.98 * open * grow(f), clamp(p.life / 6, 0, 1), f.facing < 0);
  if (front) c.restore();
}

function vortex(c: SkCanvas, p: ProjectileView, f: FighterView, t: number, front: boolean): void {
  const open = clamp(p.age / 9, 0, 1) * clamp(p.life / 8, 0, 1);
  const pal = tones(f);
  if (!front) {
    oval(c, p.x, GROUND_Y + 3, 172 * open, 20 * open, pal[4], 0.6);
    oval(c, p.x, GROUND_Y + 3, 130 * open, 14 * open, pal[2], 0.5);
  }
  for (let n = 0; n < 4; n++) {
    // Narrow below, wide above
    const y = GROUND_Y - 20 - n * 44;
    const wide = (0.62 + n * 0.2) * open * grow(f);
    c.save();
    // Each half has its side of the fighters
    c.clipRect(Skia.XYWHRect(p.x - 460, front ? y : y - 160, 920, 160), ClipOp.Intersect, false);
    piece(c, f, 'best', t / 2.5 + n * 1.3, p.x + Math.sin(t * 0.2 + n) * 7, y, 0.78 * open, front ? (n ? 0.5 : 0.95) : 0.9, n % 2 === 1, wide);
    c.restore();
  }
  if (!front) return;
  for (let i = 0; i < 18; i++) {
    // What it drags goes to the middle, and up
    const q = (t * 0.026 + i * 0.137) % 1;
    const a = i * 2.4 + t * 0.22;
    const r = 190 * (1 - q) * open + 16;
    const s = i % 3 ? 5 : 8;
    rect(c, p.x + Math.cos(a) * r, GROUND_Y - 8 - q * 170 + Math.sin(a) * r * 0.2, s, s, pal[i % 4], 0.9 * open * (1 - q * q));
  }
}

/** The shots that only a fusion throws. False: it is another one. */
export function drawFusedShot(c: SkCanvas, p: ProjectileView, f: FighterView, t: number): boolean {
  const kind = SHOTS[p.kind];
  const name: FusionPiece = p.second ? 'second' : 'echo';
  const wait = p.age < p.delay;
  const after = p.age - p.delay;
  const flip = p.vx < 0;
  const dir = flip ? -1 : 1;
  const close = clamp(p.life / 6, 0, 1);
  switch (kind) {
    case 'rise': {
      const pal = tones(f);
      if (wait) {
        mark(c, p, pal, t);
        return true;
      }
      play(c, f, name, Math.min(0.999, after / Math.max(1, after + p.life)), p.x, GROUND_Y + 5, 0.9 * grow(f));
      rubble(c, pal, p.x, after / 14, 80, 54);
      return true;
    }
    case 'fly':
      if (!p.vy) oval(c, p.x, GROUND_Y + 1, 14, 4, '#08081a', 0.26);
      wake(c, f, p, name, t / 3, p.y, 0.76, flip, 12, 3);
      piece(c, f, name, t / 3 + p.y / 9, p.x, p.y, 0.8 * grow(f), 1, flip);
      return true;
    case 'surge': {
      const pal = tones(f);
      const rise = clamp(p.age / 6, 0.25, 1);
      oval(c, p.x, GROUND_Y + 2, 44, 6, pal[4], 0.5 * close);
      wake(c, f, p, name, t / 4, GROUND_Y + 5, 0.84 * rise, flip, 22, 2);
      piece(c, f, name, t / 4, p.x, GROUND_Y + 5, 0.88 * rise * grow(f), close, flip, 0.88 * grow(f));
      for (let i = 0; i < 6; i++) {
        const q = (t * 0.06 + i * 0.17) % 1;
        rect(c, p.x - dir * (20 + q * 60), GROUND_Y - 4 - Math.sin(q * Math.PI) * (14 + i * 3), 5, 5, pal[1 + (i % 3)], (1 - q) * close);
      }
      return true;
    }
    case 'drop': {
      const pal = tones(f);
      if (wait) {
        mark(c, p, pal, t);
        const k = p.age / Math.max(1, p.delay);
        const y = GROUND_Y - 44 - 340 * (1 - k * k);
        for (let i = -1; i <= 1; i++) rect(c, p.x + i * 10 - 2, y - 120, 4, 90, pal[2], 0.5 * k);
        piece(c, f, name, t / 3, p.x, y, 0.86 * grow(f), 1, p.x % 2 < 1);
        return true;
      }
      const k = after / 15;
      if (k < 0.4) piece(c, f, name, t / 3, p.x, GROUND_Y - 40, 0.86 * grow(f), 1 - k * 2.5, p.x % 2 < 1);
      play(c, f, 'edge', k, p.x, GROUND_Y - 26, 0.62, p.x % 2 < 1);
      rubble(c, pal, p.x, k, 80, 46);
      return true;
    }
    case 'halo':
      halo(c, p, f, t, true);
      return true;
    case 'mine': {
      const pal = tones(f);
      if (p.life <= 8 && after > 0) {
        // Somebody stepped on it, or its time is over
        const k = 1 - p.life / 9;
        play(c, f, 'edge', k, p.x, GROUND_Y - 34, 1.05);
        ring(c, p.x, GROUND_Y - 6, 20 + k * 60, 0.3, pal[1], 1 - k);
        rubble(c, pal, p.x, k, 110, 70);
        return true;
      }
      const born = clamp(p.age / Math.max(1, p.delay), 0.2, 1);
      // It beats, faster when somebody is near
      const beat = 0.5 + 0.5 * Math.sin(t * 0.2);
      oval(c, p.x, GROUND_Y + 1, 30 + beat * 12, 6, pal[2], (wait ? 0.25 : 0.35) + beat * 0.25);
      piece(c, f, name, t / 6, p.x, GROUND_Y + 5, 0.86 * born * grow(f), wait ? 0.65 : 1, f.facing < 0, 0.86);
      return true;
    }
    case 'return':
      oval(c, p.x, GROUND_Y + 1, 20, 4, '#08081a', 0.28);
      wake(c, f, p, name, t / 2, p.y, 0.8, flip, 13, 4);
      piece(c, f, name, t / 2, p.x, p.y, 0.88 * grow(f), 1, flip);
      return true;
    case 'vortex':
      vortex(c, p, f, t, true);
      return true;
    case 'missile': {
      const size = p.w / 44;
      wake(c, f, p, 'best', t / 3, p.y, 0.9 * size, flip, 14 * Math.max(1, size * 0.7), 4);
      piece(c, f, 'best', t / 3, p.x, p.y, 0.95 * size, 1, flip);
      return true;
    }
    case 'wall': {
      const pal = tones(f);
      const rise = clamp(p.age / 7, 0.1, 1);
      const shut = p.age >= 30;
      const shiver = shut ? 0 : Math.sin(t * 1.7) * 2;
      oval(c, p.x, GROUND_Y + 2, 46, 7, pal[4], 0.6 * close);
      if (!shut) for (let i = 1; i < 3; i++) piece(c, f, 'best', t / 4 + i, p.x - dir * i * 26, GROUND_Y + 6, 0.98 * rise, 0.34 / i, flip, 0.98);
      piece(c, f, 'best', t / 4, p.x + shiver, GROUND_Y + 6, 1.02 * rise * grow(f), close, flip, 1.02 * grow(f));
      for (let i = 0; i < 5; i++) {
        const q = (t * 0.07 + i * 0.21) % 1;
        rect(c, p.x - dir * (10 + q * 46), GROUND_Y - 4 - Math.sin(q * Math.PI) * (20 + i * 6), 7, 7, pal[2 + (i % 3)], (1 - q) * close);
      }
      return true;
    }
    case 'fist':
      drawFist(c, p, f, t);
      return true;
    default:
      return false;
  }
}

/** The hand of the huge one; and, when two walls close, the burst they leave. */
function drawFist(c: SkCanvas, p: ProjectileView, f: FighterView, t: number): void {
  const pal = tones(f);
  const after = p.age - p.delay;
  const last = p.w > 100;
  const pincer = styleOf(f) === 'pincer';
  const size = (last ? 1.5 : 1) * grow(f);
  if (after < 0) {
    if (pincer) {
      const k = p.age / p.delay;
      for (let n = 0; n < 3; n++) oval(c, p.x, GROUND_Y - 60, (90 - n * 22) * (1.2 - k), (110 - n * 26) * (1.2 - k), pal[2 - (n % 2)], 0.2 + 0.2 * k);
      return;
    }
    mark(c, p, pal, t);
    const falls = 6;
    const left = -after;
    if (left > falls) return;
    piece(c, f, 'best', 0, p.x, GROUND_Y + 6 - (left / falls) * 300, size, 1);
    return;
  }
  const k = after / 16;
  if (pincer) {
    const out = 1 - Math.pow(1 - clamp(k, 0, 1), 2);
    play(c, f, 'edge', k, p.x, GROUND_Y - 66, 2.3);
    ring(c, p.x, GROUND_Y - 62, 30 + out * 170, 0.85, pal[1], 1 - k);
    ring(c, p.x, GROUND_Y - 4, 40 + out * 200, 0.2, pal[2], 1 - k);
    rect(c, p.x - 40 * (1 - k), -400, 80 * (1 - k), 400 + GROUND_Y, pal[1], 0.6 * (1 - k));
    rubble(c, pal, p.x, k, 240, 150);
    return;
  }
  // It sinks a little when it lands, and goes up again
  const press = Math.sin(clamp(after / 5, 0, 1) * Math.PI) * 0.12;
  const lift = clamp((after - 9) / 7, 0, 1);
  piece(c, f, 'best', 1 + after / 4, p.x, GROUND_Y + 6 - lift * lift * 120, size * (1 - press), 1 - lift, f.facing < 0, size * (1 + press));
  for (const s of [-1, 1]) play(c, f, 'edge', k, p.x + s * 40 * size, GROUND_Y - 24 * size, 0.7 * size, s < 0);
  ring(c, p.x, GROUND_Y - 2, (34 + k * 120) * size, 0.18, pal[1], 1 - k);
  rubble(c, pal, p.x, k, 150 * size, 90 * size);
}
