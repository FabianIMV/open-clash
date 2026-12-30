// ============================================================================
// The Ultras of phases 2 and 3 on screen. Three styles, as in `ultra.rs`: a rush of
// blows, things that fall from the sky and a trap around the rival.
// ============================================================================

import { ClipOp, Skia, type SkCanvas } from '@shopify/react-native-skia';
import { PRISM } from '../sprites/awakening';
import { tonesOf } from '../sprites/phaseTwo';
import { hash2 } from '../sprites/pixels';
import { SHOTS, type FighterId, type FighterView, type MatchView, type ProjectileView } from '../types';
import { fx } from './awakenedMoves';
import { BOSS_MOVES } from './bosses';
import { oval, poly, rect } from './draw';

const GROUND_Y = 296;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** As in `ultra.rs`: frame of the first blow, frames between them and how many. */
const FIRST = 12;
const RUSH: Partial<Record<FighterId, [gap: number, blows: number]>> = { kairo: [6, 8], vesper: [7, 7], rumbo: [6, 7], nadir: [8, 6], zarek: [7, 7] };
/** What is as wide as this is the last one that falls. */
const LAST_FALL = 92;

/** The Ultra of whoever goes for the rival, over both. */
export function drawUltra(c: SkCanvas, m: MatchView, f: FighterView): void {
  const rush = RUSH[f.kind];
  if (f.action !== 'ultra' || m.superFreeze > 0 || !rush) return;
  const foe = m.fighters[0] === f ? m.fighters[1] : m.fighters[0];
  const [gap, blows] = rush;
  const tones = tonesOf(f.kind, f.power);
  const t = m.frame;
  const x = foe.x;
  const y = foe.y - 46;
  for (let n = 0; n < blows; n++) {
    const last = n === blows - 1;
    const age = f.actionFrame - FIRST - n * gap + 2;
    const life = last ? 24 : 11;
    if (age < 0 || age > life) continue;
    const k = age / life;
    const a = hash2(n, 3, 8) * 6.28;
    if (f.kind === 'kairo') {
      // Palms from every side; the last one, from the sky
      const near = clamp(age / 3, 0, 1);
      const from = last ? -Math.PI / 2 : n % 2 ? Math.PI + (hash2(n, 1, 1) - 0.5) * 1.6 : (hash2(n, 1, 1) - 0.5) * 1.6;
      const far = (last ? 150 : 84) * (1 - near) + (last ? 34 : 26);
      c.save();
      c.translate(x + Math.cos(from) * far, y + Math.sin(from) * far);
      c.rotate((from * 180) / Math.PI - 90, 0, 0); // The fingers point to where it comes from
      c.scale(1, -1);
      fx(c, f, 'ultra', age / 3, 0, 0, last ? 2.3 : 1.05, 1 - Math.max(0, k - 0.5) * 2, n % 2 === 0);
      c.restore();
      if (last && age > 2) fx(c, f, 'bolt', t / 2, x, GROUND_Y + 4, 2.4, 1 - k);
    } else if (f.kind === 'vesper') {
      fx(c, f, 'ultra', k * 4.9, x + (hash2(n, 2, 2) - 0.5) * 30, y + (hash2(n, 5, 2) - 0.5) * 30, last ? 1.9 : 1 + hash2(n, 7, 2) * 0.35, 1, n % 2 === 0);
      // Long cuts that cross the screen
      const w = (last ? 9 : 4) * (1 - k);
      for (const b of last ? [a, a + 1.5, a - 0.8] : [a]) {
        const [dx, dy] = [Math.cos(b), Math.sin(b) * 0.7];
        poly(c, [x - dx * 700, y - dy * 700, x - dy * w, y + dx * w, x + dx * 700, y + dy * 700, x + dy * w, y - dx * w], last ? '#ffffff' : tones[1 + (n % 2)], 1 - k);
      }
    } else if (f.kind === 'nadir') {
      // Hands made of night close on the rival, one from each side
      const near = clamp(age / 4, 0, 1);
      const side = n % 2 ? 1 : -1;
      const lift = last ? -170 * (1 - near) : (hash2(n, 1, 3) - 0.5) * 50;
      c.save();
      c.translate(x + side * (last ? 0 : 190 * (1 - near) + 22), y + lift);
      c.rotate(last ? 180 : side * -80, 0, 0); // The fingers go first
      fx(c, f, 'ultra', t / 6, 0, 0, last ? 2 : 1.05, 1 - Math.max(0, k - 0.5) * 2, side > 0);
      c.restore();
      if (last && age > 3) {
        fx(c, f, 'crest', t / 2, x, y, 1 + k * 1.6, 1 - k, false);
        fx(c, f, 'star', t / 3, x, GROUND_Y + 4, 1.4, 1 - k, false);
      }
    } else if (f.kind === 'zarek') {
      const side = n % 2 ? 1 : -1;
      if (!last) {
        // Lions jump across the rival, and leave their marks
        const run = (k * 2 - 1) * 150 * side;
        fx(c, f, 'ultra', age < 6 ? 0 : 1, x + run, y - 16 - (hash2(n, 1, 3) - 0.3) * 40 - Math.sin(k * Math.PI) * 24, 0.95, 1 - Math.max(0, k - 0.7) * 3, side < 0);
        if (age > 2) fx(c, f, 'rake', (age - 2) / 2, x, y - (hash2(n, 6, 3) - 0.5) * 30, 1.3, 1, side < 0);
      } else {
        // The biggest one closes its mouth on the rival
        const near = clamp(age / 5, 0, 1);
        const from = f.x <= x ? -1 : 1;
        fx(c, f, 'ultra', age < 4 ? 1 : age < 7 ? 0 : 1, x + from * (230 * (1 - near) + 34), y - 34, 2.5, 1 - Math.max(0, k - 0.55) * 2.2, from > 0);
        if (age > 5) for (const s of [-1, 1]) fx(c, f, 'roar', t / 2, x + s * (50 + age * 6), y - 6, 1.7, 1 - k, s < 0);
        if (age > 4 && age < 15) for (const s of [-1, 1]) fx(c, f, 'rake', (age - 4) / 2.2, x + s * 18, y, 1.9, 1, s < 0);
      }
    } else {
      // Out of one door, into the next
      const open = clamp(Math.min(age / 3, (life - age) / 4), 0, 1);
      for (const s of [-1, 1]) {
        const gx = x + s * (last ? 74 : 62);
        rect(c, gx - 16 * open, y - 60, 32 * open, 120, PRISM[(n + (s > 0 ? 3 : 0)) % 6], 0.35);
        fx(c, f, 'ultra', t / 3 + s, gx, y - 4, 0.62 * (last ? 1.35 : 1), 1, s > 0, 0.62 * open);
      }
      const wide = (1 - k) * 13;
      PRISM.forEach((color, i) => rect(c, x - 62, y - 30 + i * 10 - wide * 0.2, 124, Math.max(1, wide * 0.7), color, 0.8 * (1 - k)));
      if (last) fx(c, f, 'prism', t / 3, x, y, 1.1 + k * 0.9, 1 - k, false);
    }
    if (last && age < 12) ring(c, x, y, 30 + age * 14, tones[1], 1 - age / 12);
  }
}

/** A ring of blocks that opens. */
function ring(c: SkCanvas, x: number, y: number, r: number, color: string, alpha: number): void {
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    rect(c, x + Math.cos(a) * r - 4, y + Math.sin(a) * r * 0.8 - 4, 8, 8, i % 2 ? color : '#ffffff', alpha);
  }
}

/** Behind the fighters: the half of the trap that is on the other side. */
export function drawUltraShotBack(c: SkCanvas, p: ProjectileView, f: FighterView, t: number): void {
  if (SHOTS[p.kind] !== 'rift') return;
  const tones = tonesOf(f.kind, f.power);
  const open = clamp(p.age / Math.max(1, p.delay), 0, 1) * clamp(p.life / 6, 0, 1);
  oval(c, p.x, GROUND_Y + 2, 82 * open, 13 * open, tones[4], 0.9);
  oval(c, p.x, GROUND_Y + 2, 70 * open, 10 * open, tones[2], 0.7);
  oval(c, p.x, GROUND_Y + 2, 54 * open, 7 * open, tones[4], 0.95);
  if (f.kind === 'cora') for (let n = 0; n < 3; n++) fx(c, f, 'whirl', t / 2 + n, p.x, GROUND_Y - 16 - n * 44, 1.05 * open, 0.55, n === 1);
  else if (f.kind === 'oriel') {
    // The mirrors of the back of the gallery
    for (const s of [-1, 0, 1]) fx(c, f, 'ultra', crack(p), p.x + s * 62, GROUND_Y - 2 - Math.abs(s) * 6, 0.62 * open, 0.95, false, 0.5 * open);
  } else fx(c, f, 'crest', t / 3, p.x, GROUND_Y - 84, 1.5 * open, 0.55, false);
}

/** How broken the mirrors of Oriel are, from 0 to 3. */
const crack = (p: ProjectileView) => (p.age < p.delay ? 0 : clamp(1 + Math.floor((p.age - p.delay) / 14), 0, 3));

/** What falls and what traps. False: it is not from an Ultra. */
export function drawUltraShot(c: SkCanvas, p: ProjectileView, f: FighterView, t: number): boolean {
  const kind = SHOTS[p.kind];
  if (kind !== 'rain' && kind !== 'rift') return false;
  const tones = tonesOf(f.kind, f.power);
  const wait = p.age < p.delay;
  const after = p.age - p.delay;
  if (kind === 'rain') {
    const big = p.w >= LAST_FALL ? 1.55 : 1;
    if (wait) {
      // Its shadow grows where it is going to land
      const k = p.age / p.delay;
      oval(c, p.x, GROUND_Y + 1, (p.w / 2 + 8) * (1.5 - k * 0.5), 7, tones[2], 0.25 + 0.4 * k);
      oval(c, p.x, GROUND_Y + 1, (p.w / 2) * k, 5, '#08081a', 0.7);
      const y = GROUND_Y - 420 * (1 - k * k);
      for (let i = 0; i < 5; i++) rect(c, p.x - 26 * big + i * 12 * big, y - 170 - (i % 2) * 40, 4, 120, tones[1 + (i % 2)], 0.5 * k);
      fx(c, f, 'ultra', t / 3, p.x, y, 0.95 * big, 1, false);
      return true;
    }
    const k = clamp(after / 15, 0, 1);
    const land = BOSS_MOVES[f.kind]?.land;
    if (land) land(c, p, f, t, k, big);
    else if (f.kind === 'bram') {
      for (const s of [-1, 1]) fx(c, f, 'geyser', t / 3 + s, p.x + s * (20 + after * 2.4) * big, GROUND_Y + 4, 0.62 * big * (1 - k), 1, s < 0);
      fx(c, f, 'ultra', t / 3, p.x, GROUND_Y + 4, 0.95 * big, 1 - Math.max(0, k - 0.6) * 2.5, false);
    } else if (f.kind === 'niva') {
      // The glacier breaks, and leaves ice standing
      for (const s of [-1, 1]) fx(c, f, 'spire', s + 1, p.x + s * (18 + after * 1.4) * big, GROUND_Y + 4, 0.55 * big * clamp(after / 3, 0.2, 1), 1 - k, s < 0);
      fx(c, f, 'ultra', t / 3, p.x, GROUND_Y + 14, 0.95 * big, 1 - Math.max(0, k - 0.4) * 1.7, false);
      fx(c, f, 'flake', t / 3, p.x, GROUND_Y - 40 * big, (0.6 + k) * big, 1 - k, false);
    } else if (f.kind === 'boldo') {
      // Where the hill lands, the forest starts again
      for (const s of [-1, 1]) fx(c, f, 'bramble', s + 1, p.x + s * (22 + after * 1.8) * big, GROUND_Y + 5, 0.56 * big * clamp(after / 3, 0.2, 1), 1 - k, s < 0);
      fx(c, f, 'ultra', t / 3, p.x, GROUND_Y + 30, 0.95 * big, 1 - Math.max(0, k - 0.5) * 2, false);
      fx(c, f, 'leaves', t / 3, p.x, GROUND_Y - 44 * big, (0.7 + k) * big, 1 - k, false);
    } else if (f.kind === 'alba') {
      fx(c, f, 'sunrise', t / 3, p.x, GROUND_Y + 4, 0.8 * big * (1 + k * 0.3), 1 - k * 0.7, false, 0.8 * big * (1 - k * 0.7));
      fx(c, f, 'halo', t / 3, p.x, GROUND_Y - 36 * big, (0.5 + k * 0.9) * big, 1 - k, false);
    } else {
      fx(c, f, 'beam', t / 3, p.x, GROUND_Y + 4, 0.95 * big, 1 - k * 0.6, false, 0.95 * big * (1 - k));
      fx(c, f, 'nova', t / 3, p.x, GROUND_Y - 34 * big, (0.7 + k * 0.8) * big, 1 - k, false);
    }
    if (after < 10) ring(c, p.x, GROUND_Y - 20, (24 + after * 9) * big, tones[1], 1 - after / 10);
    return true;
  }
  const open = clamp(p.age / Math.max(1, p.delay), 0, 1);
  const close = clamp(p.life / 6, 0, 1);
  if (f.kind === 'cora') {
    // It rises open, and bites with every hit
    const bite = wait ? 0 : p.life < 12 ? 3 : [3, 3, 2, 1, 0, 0, 0, 1, 2, 3][after % 10];
    c.save();
    c.clipRect(Skia.XYWHRect(p.x - 200, GROUND_Y - 300, 400, 312), ClipOp.Intersect, false);
    fx(c, f, 'ultra', bite, p.x, GROUND_Y + 8 + (1 - open) * 190, 1.05, close, false);
    c.restore();
    for (let i = 0; i < 10; i++) {
      const life = (t * (2.4 + (i % 3)) + i * 23) % 110;
      rect(c, p.x + Math.sin(i * 2.3) * 58, GROUND_Y - life, 5, 5, tones[1 + (i % 2)], (1 - life / 110) * open * close);
    }
    return true;
  }
  const whole = p.life > 9;
  if (f.kind === 'tambo' && whole) {
    // Two drums close on the rival; every hit moves their skins
    const beat = wait ? 0 : [3, 3, 2, 2, 1, 1, 0, 0, 0, 0][after % 10];
    const push = wait ? 0 : beat * 3;
    for (const s of [-1, 1]) fx(c, f, 'ultra', beat, p.x + s * (62 + (1 - open) * 190 - push), GROUND_Y - 62, 0.94, 1, s > 0, 0.42);
    if (!wait) for (const s of [-1, 1]) fx(c, f, 'boom', after / 2, p.x + s * (34 - (after % 10) * 3), GROUND_Y - 56, 0.8, 1 - (after % 10) / 10, s > 0);
    if (!wait && after % 10 < 4) fx(c, f, 'bolt', t, p.x, GROUND_Y + 4, 1, 0.9, after % 20 < 10);
    return true;
  }
  if (f.kind === 'oriel' && whole) {
    // Two mirrors turn around the rival, and light goes from one to the other
    for (const s of [-1, 1]) {
      const turn = 0.42 + 0.5 * Math.abs(Math.sin(t * 0.05 + (s > 0 ? 1.5 : 0)));
      fx(c, f, 'ultra', crack(p), p.x + s * (70 + (1 - open) * 120), GROUND_Y + 8, 0.92, open, s > 0, 0.92 * turn);
    }
    for (let n = 0; n < 5 && !wait; n++) {
      const y = GROUND_Y - 24 - n * 26;
      const y2 = y + Math.sin(t * 0.4 + n * 2) * 30;
      poly(c, [p.x - 62, y - 3, p.x + 62, y2 - 1, p.x + 62, y2 + 1, p.x - 62, y + 3], n % 2 ? tones[2] : '#ffffff', 0.55 + 0.45 * Math.sin(t * 0.9 + n * 3));
    }
    return true;
  }
  if (f.kind === 'mirela' && whole && !wait) {
    // The birds of the poem go around the page
    for (let n = 0; n < 3; n++) {
      const a = t * 0.09 + (n / 3) * 6.28;
      fx(c, f, 'bird', t / 3 + n, p.x + Math.cos(a) * 104, GROUND_Y - 84 + Math.sin(a) * 34, 0.42, 0.95, Math.sin(a) > 0);
    }
  }
  // The hourglass comes down, runs out and breaks. So do pages, drums and mirrors
  const sand = wait ? 0 : clamp(1 + Math.floor(after / 14), 0, 3);
  if (whole) fx(c, f, 'ultra', sand, p.x, GROUND_Y + 6 - (1 - open) * 260, 0.98, 1, false);
  else {
    const k = 1 - p.life / 9;
    for (let i = 0; i < 22; i++) {
      const a = hash2(i, 1, 4) * 6.28;
      const r = 20 + k * (60 + hash2(i, 2, 4) * 90);
      const s = 5 + (i % 3) * 3;
      const [px, py] = [p.x + Math.cos(a) * r, GROUND_Y - 100 + Math.sin(a) * r];
      poly(c, [px, py - s, px + s * 0.7, py + s * 0.6, px - s * 0.8, py + s * 0.4], tones[i % 4], 1 - k);
    }
    ring(c, p.x, GROUND_Y - 70, 30 + k * 130, tones[2], 1 - k);
  }
  return true;
}

/** The crest behind the portrait that crosses the screen. */
export function drawCutInCrest(c: SkCanvas, f: FighterView, x: number, y: number, t: number): void {
  fx(c, f, 'crest', t / 4, x, y - 14, 1.15 + t * 0.006, 0.9);
}
