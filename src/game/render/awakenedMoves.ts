// ============================================================================
// Specials and Supers of the awakened fighters. Everything here is scenery:
// it reads the action and its frame, and the engine never knows about it.
// ============================================================================

import { ClipOp, Skia, type SkCanvas } from '@shopify/react-native-skia';
import { auraOf, PRISM } from '../sprites/awakening';
import { artOf } from '../sprites/phaseTwo';
import type { Look } from '../sprites/fightersArt';
import { hash2 } from '../sprites/pixels';
import type { PureMatch as MatchView } from '../mix';
import { formOf, SHOTS, type PureView as FighterView, type ProjectileView } from '../types';
import { getAwakenedFx, getFx, getPaints, silhouette } from './assets';
import { effectOf, isAwake, isFused, isInverse, isLastPhase, isPhaseTwo, isPrism, sheetPhase, tonesIn } from './awakening';
import { BOSS_MOVES } from './bosses';
import { oval, poly, rect, sprite } from './draw';
import { drawBlow, drawFusedBack, drawFusedFront, drawFusedShot, drawFusedSky } from './fusionMoves';
import { drawInverseBack, drawInverseFront, drawInverseShot } from './inverseMoves';

const GROUND_Y = 296;
const PX = 2;
const TAU = Math.PI * 2;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Each phase does everything bigger. */
const grow = (f: FighterView) => (isLastPhase(f) ? 1.34 : isPhaseTwo(f) ? 1.2 : 1);
/** One color in phase 1 and another, by its number, above it. */
const either = (f: FighterView, one: string, two: number) => (isPhaseTwo(f) ? tonesIn(f)[two] : one);

/** Draws an awakened effect. `n` can be any number: it goes around. */
export function fx(c: SkCanvas, f: FighterView, name: string, n: number, x: number, y: number, scale: number, alpha = 1, flip = f.facing < 0, scaleX = scale): void {
  const own = name === 'ultra' || name === 'crest' || name === 'avatar';
  const found = effectOf(f, name);
  if (!found || alpha <= 0) return;
  const [sheet, form] = found;
  if (!own) {
    scale *= grow(f);
    scaleX *= grow(f);
  }
  const { sprite: paint } = getPaints();
  const { frames } = artOf(f.kind, name, form);
  paint.setAlphaf(clamp(alpha, 0, 1));
  sprite(c, sheet, `${name}${Math.floor(n) % frames}`, x, y, PX * scale, flip, paint, PX * scaleX);
  paint.setAlphaf(1);
}

/** 0 to 1 and back to 0 between two frames. */
const swell = (af: number, from: number, to: number, edge = 4) => clamp(Math.min(af - from, to - af) / edge, 0, 1);

// ------------------------------------------------------------------ Supers

/** Behind everybody: the sky of an awakened Super. */
export function drawSuperSky(c: SkCanvas, m: MatchView, looks: [Look, Look], x0: number, x1: number, top: number): void {
  m.fighters.forEach((f, i) => {
    const ultra = f.action === 'ultra' || f.action === 'feral_super' || f.action === 'fused';
    if ((f.action !== 'super' && !ultra) || !isAwake(f)) return;
    const frozen = m.superFreeze > 0;
    const k = frozen ? clamp((34 - m.superFreeze) / 8, 0, 1) : clamp((f.actionTotal - f.actionFrame) / 14, 0, 1);
    if (k <= 0) return;
    const [outer, inner] = auraOf(f.kind, looks[i], formOf(f));
    const t = m.frame;
    const height = GROUND_Y + 80 - top;
    if (!frozen) rect(c, x0, top, x1 - x0, height, '#07051a', (ultra ? 0.86 : 0.5) * k);
    if (f.action === 'fused') drawFusedSky(c, m, f, k);
    else if (ultra) fx(c, f, 'crest', t / 4, f.x, f.y - 90, 3.4 + Math.sin(t * 0.1) * 0.12, 0.3 * k);
    // Rays that turn around the fighter
    const cx = f.x;
    const cy = f.y - 46;
    for (let r = 0; r < 12; r++) {
      const a = (r / 12) * TAU + t * 0.012;
      const color = isPrism(f) ? PRISM[r % 6] : r % 2 ? outer : inner;
      poly(c, [cx, cy, cx + Math.cos(a) * 900, cy + Math.sin(a) * 900, cx + Math.cos(a + 0.2) * 900, cy + Math.sin(a + 0.2) * 900], color, (r % 2 ? 0.26 : 0.16) * k);
    }
    // And lines of speed that go to it
    for (let s = 0; s < 14; s++) {
      const a = hash2(s, 3, 1) * TAU;
      const far = 330 - ((t * 9 + s * 47) % 300);
      rect(c, cx + Math.cos(a) * far, cy + Math.sin(a) * far, 6, 2, s % 2 ? inner : outer, 0.8 * k);
    }
  });
}

/** Two big hands of a clock. */
function hands(c: SkCanvas, x: number, y: number, t: number, alpha: number, second: string): void {
  for (const [a, long, w, color] of [[t * 0.35, 84, 4, '#ffffff'], [t * 0.06, 56, 6, second]] as Array<[number, number, number, string]>) {
    const [dx, dy] = [Math.cos(a), Math.sin(a)];
    poly(c, [x - dy * w, y + dx * w, x + dx * long, y + dy * long, x + dy * w, y - dx * w], color, alpha);
  }
}

// ----------------------------------------------------- moves of the fighter

/** What goes behind the fighter. */
export function drawMoveBack(c: SkCanvas, m: MatchView, f: FighterView): void {
  if (!isAwake(f)) return;
  if (isFused(f)) drawFusedBack(c, m, f);
  if (f.action === 'fused') return;
  if (isInverse(f)) return drawInverseBack(c, m, f);
  BOSS_MOVES[f.kind]?.back?.(c, m, f);
  const af = f.actionFrame;
  const t = m.frame;
  const face = f.facing;
  if (isPhaseTwo(f) && (f.action === 'special' || f.action === 'skill' || f.action === 'super') && m.superFreeze === 0) {
    // The crest opens up with every power
    const k = clamp((af - 2) / 20, 0, 1);
    if (k < 1) fx(c, f, 'crest', t / 3, f.x, f.y - 60, 0.9 + 1.5 * k, 0.75 * (1 - k));
  }
  if (f.action === 'skill') {
    if (f.kind === 'kairo') {
      const k = swell(af, 2, 36, 6);
      fx(c, f, 'twister', t / 2, f.x, GROUND_Y + 4, 1.35 * (0.4 + 0.6 * k), k * 0.95, false, 1.1 * k);
    } else if (f.kind === 'cora') {
      const k = swell(af, 2, 28);
      for (const [n, up] of [[0, 14], [1, 46], [2, 78]]) fx(c, f, 'whirl', t / 2 + n, f.x, f.y - up - 6, 1 + n * 0.1, k * 0.6, n === 1);
    } else if (f.kind === 'rumbo' && af >= 13) {
      // The colors he leaves in the air
      const k = swell(af, 13, 46, 3);
      PRISM.forEach((color, i) => rect(c, f.x - 15 + i * 5 - face * 6, f.y - 120, 5, 100, color, 0.5 * k));
    } else if (f.kind === 'boldo') fx(c, f, 'leaves', t / 4, f.x, f.y - 56, 1.1, 0.9 * swell(af, 3, 36, 6), false);
    else if (f.kind === 'alba') fx(c, f, 'halo', t / 4, f.x - face * 6, f.y - 62, 0.45 + 0.4 * clamp(af / 20, 0, 1), 0.8 * swell(af, 2, 34, 6), false);
  }
  if (f.action !== 'super' || m.superFreeze > 0) return;
  const k = swell(af, 1, f.actionTotal, 7);
  switch (f.kind) {
    case 'kairo':
      fx(c, f, 'twister', t / 2, f.x, GROUND_Y + 6, 2.1, 0.95 * k, false, 2.3 * k);
      break;
    case 'umbra': {
      const [x, y] = [f.x + face * 46, GROUND_Y - 96];
      fx(c, f, 'clock', 0, x, y, 2.4 * (0.5 + 0.5 * k), 0.92 * k, false);
      hands(c, x, y, t * 1.6, k, either(f, '#ff5f86', 2));
      break;
    }
    case 'rumbo': {
      // A rainbow behind the run
      const long = 150 + af * 5;
      PRISM.forEach((color, i) => {
        for (let s = 0; s < 8; s++) {
          const y = f.y - 74 + i * 9 + Math.sin(t * 0.35 + s * 0.8) * 4;
          rect(c, f.x - face * ((long / 8) * (s + 1)) - (face < 0 ? long / 8 : 0), y, long / 8 + 1, 9, color, 0.9 * k * (1 - s / 9));
        }
      });
      fx(c, f, 'prism', t / 3, f.x, f.y - 46, 1.25 * (0.6 + 0.4 * k), 0.95 * k, false);
      break;
    }
    case 'niva':
      // A snowflake turns behind the waltz
      fx(c, f, 'flake', t / 3, f.x + face * 20, f.y - 50, 2 * (0.5 + 0.5 * k), 0.85 * k, false);
      break;
    case 'nadir':
      fx(c, f, 'chart', t / 5, f.x + face * 40, f.y - 76, 1.9 * (0.6 + 0.4 * k), 0.95 * k);
      break;
    case 'tambo':
      // The sound comes out of him with every beat
      for (let n = 0; n < 3; n++) {
        const age = (af + n * 7) % 21;
        for (const s of [-1, 1]) fx(c, f, 'boom', n + 1, f.x + s * (24 + age * 5), f.y - 46, 1 + age * 0.03, k * (1 - age / 21), s < 0);
      }
      break;
    case 'zarek':
      // The pride runs with him: lions of light, each one further back
      for (let n = 2; n >= 0; n--) fx(c, f, 'maw', t / 4 + n, f.x - face * (46 + n * 58 - Math.min(af, 12) * 3), f.y - 52 - (n % 2) * 22 + Math.sin(t * 0.3 + n) * 4, 1.15 - n * 0.16, (0.85 - n * 0.2) * k);
      break;
    case 'mirela':
      // A flock comes out of every stroke
      for (let n = 0; n < 4; n++) {
        const age = af - 6 - n * 6;
        if (age < 0 || age > 30) continue;
        fx(c, f, 'bird', t / 3 + n, f.x - face * (70 - age * 7), f.y - 60 - n * 16 - age * 1.6, 0.7 + n * 0.08, 0.9 * k * (1 - age / 32));
      }
      break;
    case 'boldo':
      for (const [n, s] of [[0, 1.5], [1, 2.3]]) fx(c, f, 'leaves', t / 4 + n * 2, f.x, f.y - 60, s * (0.5 + 0.5 * k), (0.95 - n * 0.35) * k, n === 1);
      break;
    case 'alba': {
      // The dawn opens behind her, from side to side
      const wide = clamp(af / 14, 0, 1) * k;
      for (let n = -4; n <= 4; n++) {
        const h = (190 - Math.abs(n) * 18) * wide;
        rect(c, f.x + n * 34 - 13, GROUND_Y + 4 - h, 26, h, n % 2 ? either(f, '#ff8c7a', 3) : either(f, '#ffc93f', 2), 0.34 * k);
      }
      fx(c, f, 'halo', t / 4, f.x, f.y - 60, 1.15 * (0.5 + 0.5 * k), 0.9 * k, false);
      break;
    }
    default:
  }
}

/** What goes over the fighter. */
export function drawMoveFront(c: SkCanvas, m: MatchView, f: FighterView): void {
  if (!isAwake(f)) return;
  drawBlow(c, m, f);
  if (f.action === 'fused') return drawFusedFront(c, m, f);
  if (isInverse(f)) return drawInverseFront(c, m, f);
  BOSS_MOVES[f.kind]?.front?.(c, m, f);
  const af = f.actionFrame;
  const t = m.frame;
  const face = f.facing;
  if (f.action === 'special') {
    if (f.kind === 'kairo') {
      const k = swell(af, 6, 27);
      fx(c, f, 'twister', t / 2, f.x + face * 34, f.y + 6, 1.05, 0.62 * k, false, 0.95 * k);
      if (af >= 15 && af <= 22) fx(c, f, 'bolt', t / 2, f.x + face * 56, GROUND_Y + 4, 1.4, 1);
    } else if (f.kind === 'bram') {
      const k = clamp((af - 8) / 4, 0, 1) * clamp((30 - af) / 6, 0, 1);
      if (k > 0) fx(c, f, 'geyser', t / 3, f.x + face * 64, GROUND_Y + 4, 0.95 * k, 1, false, 0.9);
    } else if (f.kind === 'cora') {
      const k = swell(af, 6, 27);
      fx(c, f, 'serpent', t / 4, f.x + face * (44 + Math.min(af, 20) * 3), f.y - 48, 0.95 * (0.5 + 0.5 * k), k);
    } else if (f.kind === 'niva') {
      const k = swell(af, 5, 25);
      fx(c, f, 'flake', t / 1.5, f.x + face * 34, f.y - 42, 1.1 * (0.4 + 0.6 * k), 0.92 * k);
    } else if (f.kind === 'nadir') {
      const k = swell(af, 7, 27);
      fx(c, f, 'comet', t / 2, f.x + face * 26, f.y - 50, 1.15 * (0.5 + 0.5 * k), k);
    } else if (f.kind === 'zarek') {
      // One set of marks with each hand
      if (af >= 9 && af < 18) fx(c, f, 'rake', (af - 9) / 1.8, f.x + face * 50, f.y - 48, 1.1);
      if (af >= 16 && af < 27) fx(c, f, 'rake', (af - 16) / 2.2, f.x + face * 60, f.y - 56, 1.35, 1, face > 0);
    } else if (f.kind === 'mirela' && af >= 9 && af < 21) fx(c, f, 'stroke', (af - 9) / 2.4, f.x + face * 30, f.y - 48, 0.8);
    else if (f.kind === 'boldo') {
      // Roots come out of the ground and close around the rival
      const k = swell(af, 7, 33, 5);
      for (const [n, away, size] of [[0, 34, 0.62], [1, 66, 0.44], [2, 96, 0.6]]) fx(c, f, 'bramble', n, f.x + face * away, GROUND_Y + 5, size * k, 1, n === 1, size * 0.8);
      if (af >= 17) fx(c, f, 'leaves', t / 4, f.x + face * 30, f.y - 60, 0.6 + (af - 17) * 0.05, clamp((38 - af) / 12, 0, 1), false);
    } else if (f.kind === 'alba' && af >= 8 && af < 24) fx(c, f, 'halo', t / 3, f.x + face * 40, f.y - 46, 0.2 + (af - 8) * 0.03, clamp((24 - af) / 8, 0, 1), false);
  }
  if (f.action === 'skill') {
    if (f.kind === 'kairo' && af >= 4 && af <= 18) fx(c, f, 'bolt', t / 2, f.x + face * (af < 11 ? 30 : -26), GROUND_Y + 4, 1.4, 1);
    else if (f.kind === 'bram') fx(c, f, 'comet', t / 2, f.x + face * 4, f.y - 42, 1.15, swell(af, 2, 24, 3));
    else if (f.kind === 'vesper' && af >= 15 && af < 27) fx(c, f, 'slash', (af - 15) / 2.4, f.x + face * 40, f.y - 48, 1.2);
    else if (f.kind === 'cora') {
      // Only the half of each ring that goes in front of her
      const k = swell(af, 2, 28);
      for (const [n, up] of [[0, 14], [1, 46], [2, 78]]) {
        const [y, s] = [f.y - up - 6, 1 + n * 0.1];
        c.save();
        c.clipRect(Skia.XYWHRect(f.x - 130, y, 260, 60), ClipOp.Intersect, false);
        fx(c, f, 'whirl', t / 2 + n, f.x, y, s, k, n === 1);
        c.restore();
      }
    } else if (f.kind === 'rumbo' && af >= 13) fx(c, f, 'drill', t / 2, f.x + face * 4, f.y - 2, 1.05, swell(af, 12, 46, 3));
    else if (f.kind === 'tambo' && af >= 17 && af < 30) fx(c, f, 'quake', (af - 17) / 3.3, f.x, GROUND_Y + 6, 0.95, clamp((30 - af) / 5, 0, 1), false);
    else if (f.kind === 'zarek' && af >= 9 && af < 36) fx(c, f, 'maw', t / 4, f.x + face * 22, f.y - 48, 0.8, 0.62 * swell(af, 8, 36));
    else if (f.kind === 'mirela' && af >= 9 && af < 22) fx(c, f, 'stroke', (af - 9) / 2.6, f.x + face * 36, f.y - 34, 1);
  }
  if (f.action !== 'super' || m.superFreeze > 0) return;
  const k = swell(af, 1, f.actionTotal, 7);
  switch (f.kind) {
    case 'kairo':
      fx(c, f, 'twister', t / 2 + 2, f.x, GROUND_Y + 6, 2.1, 0.3 * k, true, 2.5 * k);
      // One bolt with every blow
      if (af >= 9 && af < 42) {
        const n = Math.floor((af - 9) / 6);
        const age = (af - 9) % 6;
        if (age < 5) fx(c, f, 'bolt', n + age / 2, f.x + (hash2(n, 5, 2) - 0.5) * 230, GROUND_Y + 4, 2.2, 1 - age * 0.12);
      }
      break;
    case 'bram': {
      // The ground splits from the hammer on
      const long = clamp((af - 12) * 14, 0, 300);
      if (long <= 0) break;
      for (let s = 0; s * 20 < long; s++) {
        const y = GROUND_Y + 6 + (s % 2 ? 5 : -2);
        const x = f.x + face * (40 + s * 20);
        poly(c, [x, y - 4, x + face * 22, y + (s % 2 ? -8 : 4), x + face * 22, y + (s % 2 ? -2 : 10), x, y + 4], s % 3 ? either(f, '#ffd84a', 2) : '#ffffff', k);
      }
      break;
    }
    case 'vesper':
      // The whole street full of cuts
      for (let s = 0; s < 5; s++) {
        const age = af - 6 - s * 5;
        const n = Math.floor(age / 25);
        if (age < 0 || af > 42) continue;
        const step = (age % 25) / 2.4;
        if (step < 5) fx(c, f, 'slash', step, f.x + face * (10 + hash2(s, n, 4) * 100), f.y - 14 - hash2(s, n, 9) * 90, 1.1 + hash2(s, n, 6) * 0.8, 1, s % 2 === 0);
      }
      for (let s = 0; s < 6; s++) rect(c, f.x - 420 + ((t * 41 + s * 173) % 840), f.y - 104 + s * 18, 120, 2, s % 2 ? either(f, '#ff6bf2', 2) : either(f, '#4fe9ff', 1), 0.8 * k);
      break;
    case 'umbra':
      if (af >= 9 && af < 38) {
        const n = Math.floor((af - 9) / 9);
        fx(c, f, 'claw', ((af - 9) % 9) / 1.8, f.x + face * (52 + n * 8), f.y - 50, 1.25 + n * 0.25, 1, (n % 2 === 0) === face > 0);
      }
      break;
    case 'niva':
      // Ice comes up wherever the blades go by
      for (let n = 0; n < 6; n++) {
        const age = af - 9 - n * 5;
        if (age < 0 || age > 13 || af > 46) continue;
        fx(c, f, 'spire', n, f.x + face * (26 + ((n * 37) % 96)), GROUND_Y + 5, 0.62 * clamp(age / 3, 0.2, 1), 1 - Math.max(0, age - 8) / 6, n % 2 === 0);
      }
      break;
    case 'nadir':
      // A star comes down with every blow
      if (af >= 8 && af < 44) {
        const n = Math.floor((af - 8) / 8);
        const age = (af - 8) % 8;
        const x = f.x + face * (40 + hash2(n, 5, 2) * 80);
        fx(c, f, 'star', age / 2, x, GROUND_Y + 4 - (1 - age / 7) * 210, 0.85, 1);
      }
      break;
    case 'zarek':
      // Claws everywhere, and a roar with the last blow
      for (let n = 0; n < 5; n++) {
        const age = af - 8 - n * 6;
        if (age < 0 || age > 9) continue;
        fx(c, f, 'rake', age / 2, f.x + face * (44 + hash2(n, 5, 2) * 44), f.y - 34 - hash2(n, 8, 2) * 36, 1.15 + (n === 4 ? 0.7 : 0), 1, (n % 2 === 0) === face > 0);
      }
      if (af >= 33 && af < 50) fx(c, f, 'roar', t / 2, f.x + face * (70 + (af - 33) * 4), f.y - 52, 1.5, clamp((50 - af) / 8, 0, 1));
      break;
    case 'mirela':
      // Every blow is a stroke, and the last one is her signature
      for (let n = 0; n < 5; n++) {
        const age = af - 8 - n * 6;
        if (age < 0 || age > 11) continue;
        fx(c, f, 'stroke', age / 2.4, f.x + face * (46 + hash2(n, 5, 2) * 30), f.y - 40 - (hash2(n, 8, 2) - 0.3) * 30, 1.05 + (n === 4 ? 0.6 : 0), 1, (n % 2 === 0) === face < 0);
      }
      if (af >= 34 && af < 54) fx(c, f, 'seal', 0, f.x + face * 66, f.y - 52, af < 38 ? 2.4 - (af - 34) * 0.3 : 1.2, clamp((54 - af) / 8, 0, 1), false);
      break;
    default:
  }
}

// ------------------------------------------------------------- projectiles

/** Copies of a shot that stay behind, each fainter than the last. */
function trail(c: SkCanvas, f: FighterView, p: ProjectileView, name: string, n: number, scale: number, colors: string[]): void {
  const two = isPhaseTwo(f);
  const sheet = effectOf(f, name)?.[0];
  if (!sheet) return;
  const tones = tonesIn(f);
  if (two && f.kind !== 'rumbo') colors = [tones[2], tones[3]];
  const long = isLastPhase(f) ? 7 : two ? 5 : 3;
  scale *= grow(f);
  const frames = artOf(f.kind, name).frames;
  const dir = Math.sign(p.vx) || 1;
  for (let k = long; k >= 1; k--) {
    const paint = silhouette(colors[k % colors.length]);
    paint.setAlphaf(0.5 - (k * 0.36) / long);
    sprite(c, sheet, `${name}${(Math.floor(n) + 6 * frames - k) % frames}`, p.x - dir * k * 15 * Math.min(1, scale), p.y - k * 15 * (p.vy / Math.max(1, Math.abs(p.vx))) * Math.min(1, scale), PX * scale * (1 - (k * 0.42) / long), dir < 0, paint);
  }
  if (!two) return;
  // Four lights that go around it
  for (let k = 0; k < 4; k++) {
    const a = p.age * 0.32 + (k / 4) * TAU;
    rect(c, p.x + Math.cos(a) * 34 - 3, p.y + Math.sin(a) * 26 - 3, 6, 6, f.kind === 'rumbo' ? PRISM[(k + Math.floor(p.age / 4)) % 6] : tones[k % 2 ? 1 : 2]);
  }
}

/** A star that falls on a mark: it lands when the wait is over, and bursts. */
export function drawFall(c: SkCanvas, p: ProjectileView, star: (y: number, scale: number, alpha: number) => void, color: string): void {
  const k = clamp(p.age / Math.max(1, p.delay), 0, 1);
  if (p.age < p.delay) {
    oval(c, p.x, GROUND_Y + 1, (p.w / 2 + 8) * (1.6 - k * 0.6), 7, color, 0.3 + 0.4 * k);
    oval(c, p.x, GROUND_Y + 1, (p.w / 2) * k, 5, '#08081a', 0.7);
    star(GROUND_Y + 4 - 330 * (1 - k * k), 1, 1);
    return;
  }
  const after = p.age - p.delay;
  const fade = clamp(1 - after / 14, 0, 1);
  star(GROUND_Y + 4, 1, fade);
  for (let i = 0; i < 12; i++) {
    const a = Math.PI + (i / 11) * Math.PI;
    const r = 18 + after * 6;
    rect(c, p.x + Math.cos(a) * r - 4, GROUND_Y - 4 + Math.sin(a) * r, 8, 8, i % 2 ? color : '#ffffff', fade);
  }
}

/** What falls points to where it goes. Draws `paint` turned around the shot. */
export function aimed(c: SkCanvas, p: ProjectileView, paint: () => void): void {
  if (!p.vy) return paint();
  c.save();
  c.rotate((Math.atan2(p.vy, Math.abs(p.vx)) * 180 * (p.vx < 0 ? -1 : 1)) / Math.PI, p.x, p.y);
  paint();
  c.restore();
}

/** Lines that a fighter leaves behind when it falls with its air power. */
export function drawAirTrail(c: SkCanvas, f: FighterView, color: string, light: string): void {
  if (f.action !== 'air_power' || f.actionFrame < 8 || f.y > GROUND_Y - 4 || f.vy < 2) return;
  const long = clamp(f.vy * 7, 20, 90);
  const lean = f.vx / f.vy;
  for (let i = 0; i < 7; i++) {
    const [x, y] = [f.x - 21 + i * 7, f.y - 22 - ((i * 37) % 40)];
    const h = long * (0.6 + ((i * 13) % 7) / 14);
    poly(c, [x - 1.5, y, x + 1.5, y, x + 1 - lean * h, y - h, x - 1 - lean * h, y - h], i % 2 ? light : color, 0.7);
  }
}

/** Draws the shot of an awakened fighter. False: it has no version of its own. */
export function drawAwakenedShot(c: SkCanvas, p: ProjectileView, f: FighterView, t: number): boolean {
  if (drawFusedShot(c, p, f, t) || drawInverseShot(c, p, f, t) || BOSS_MOVES[f.kind]?.shot(c, p, f, t)) return true;
  // What it threw before it went inverse stays as it was
  if (!isAwake(f) || isInverse(f) || !getAwakenedFx(f.kind, sheetPhase(f))) return false;
  const kind = SHOTS[p.kind];
  const flip = p.vx < 0;
  const dir = flip ? -1 : 1;
  const close = clamp(p.life / 5, 0, 1);
  const wait = p.age < p.delay;
  // What comes down from the air turns, and its shadow would turn with it
  const shadow = () => p.vy || oval(c, p.x, GROUND_Y + 1, p.w * 0.7, 5, '#08081a', 0.3);
  switch (kind) {
    case 'pulse':
      shadow();
      trail(c, f, p, 'star', t / 2, 0.95, ['#ff6bf2', '#4fe9ff']);
      fx(c, f, 'star', t / 2, p.x, p.y, 0.95, 1, flip);
      return true;
    case 'orb':
      shadow();
      trail(c, f, p, 'nova', t / 3, 0.95, ['#ff8a1f', '#ffdc4a']);
      fx(c, f, 'nova', t / 3, p.x, p.y, 0.95, 1, flip);
      return true;
    case 'gear':
      shadow();
      trail(c, f, p, 'clock', t / 2, 0.85, ['#e0204f', '#a35cff']);
      fx(c, f, 'clock', t / 2, p.x, p.y, 0.85, 1, flip);
      return true;
    case 'boomerang':
      shadow();
      trail(c, f, p, 'tri', t / 2, 0.95, [0, 2, 4].map((k) => PRISM[(k + Math.floor(t / 3)) % 6]));
      fx(c, f, 'tri', t / 2, p.x, p.y, 0.95, 1, flip);
      return true;
    case 'pillar': {
      if (p.age < p.delay) return false; // The warning stays the same: it has to be read
      const open = clamp((p.age - p.delay) / 4, 0.1, 1) * close;
      rect(c, p.x - 11 * open, -400, 22 * open, 400 + GROUND_Y - 190, either(f, '#fff6b8', 1), 0.85);
      fx(c, f, 'beam', t / 3, p.x, GROUND_Y + 4, 1.05, 1, false, 1.05 * open);
      return true;
    }
    case 'lava': {
      if (p.age < p.delay) return false;
      const open = clamp((p.age - p.delay) / 4, 0.2, 1);
      fx(c, f, 'geyser', t / 3, p.x, GROUND_Y + 4, 1.45 * open, 1, false, 1.2 * close);
      return true;
    }
    case 'well': {
      const open = clamp(p.age / Math.max(1, p.delay), 0.15, 1);
      fx(c, f, 'hole', t / 3, p.x, p.y, 1.15 * open * close, p.age < p.delay ? 0.75 : 1, false);
      return true;
    }
    case 'tide': {
      // A serpent rides the wave
      const paint = getPaints().sprite;
      const sheet = getFx();
      const n = Math.floor(t / 3);
      paint.setAlphaf(0.7);
      sprite(c, sheet, `tide${(n + 1) % 3}`, p.x - dir * 62, GROUND_Y + 4, PX * 0.8, flip, paint);
      paint.setAlphaf(1);
      sprite(c, sheet, `tide${n % 3}`, p.x - dir * 24, GROUND_Y + 4, PX * 1.15, flip, paint);
      fx(c, f, 'serpent', t / 4, p.x + dir * 8, GROUND_Y - 74 + Math.sin(t * 0.18) * 7, 1.5, 1, flip);
      return true;
    }
    case 'wave':
      shadow();
      trail(c, f, p, 'boom', t / 3, 0.95, ['#ffe93c', '#ff8a1f']);
      fx(c, f, 'boom', t / 3, p.x, p.y - 8, 1.1, 1, flip);
      fx(c, f, 'quake', t / 3, p.x - dir * 6, GROUND_Y + 5, 0.42, 1, flip);
      return true;
    case 'shard':
      shadow();
      trail(c, f, p, 'splinter', t / 3, 0.95, ['#8ff5e6', '#ff9fd8']);
      fx(c, f, 'splinter', t / 3, p.x, p.y, 0.95, 1, flip);
      return true;
    case 'prism':
      shadow();
      trail(c, f, p, 'gem', t / 3, 1.1, PRISM.map((_, i) => PRISM[(i + Math.floor(t / 3)) % 6]));
      fx(c, f, 'gem', t / 3, p.x, p.y, 1.1, 1, flip);
      return true;
    case 'ice':
      if (wait) return false;
      fx(c, f, 'spire', p.x / 46, p.x, GROUND_Y + 5, 0.72 * clamp((p.age - p.delay) / 3, 0.25, 1), 1, false, 0.72 * close);
      return true;
    case 'thunder': {
      if (wait) return false;
      const k = clamp(p.life / 8, 0, 1);
      rect(c, p.x - 14 * k, -400, 28 * k, 400 + GROUND_Y - 200, either(f, '#fffbc0', 1), 0.9 * k);
      fx(c, f, 'bolt', t / 2, p.x, GROUND_Y + 4, 1.05, 1, false, 1.05 * k);
      return true;
    }
    case 'mirror': {
      const open = clamp(p.age / Math.max(1, p.delay), 0.1, 1);
      fx(c, f, 'mirror', t / 5, p.x, GROUND_Y + 4, 0.72, wait ? 0.6 : 1, false, 0.72 * open * close);
      return true;
    }
    case 'meteor':
      drawFall(c, p, (y, k, alpha) => fx(c, f, 'star', t / 3, p.x, y, 0.82 * k, alpha, false), either(f, '#ffb03c', 2));
      return true;
    case 'ink':
      shadow();
      trail(c, f, p, 'bird', t / 3, 0.8, ['#ff5038', '#241a45']);
      fx(c, f, 'bird', t / 3, p.x, p.y, 0.8, 1, flip);
      return true;
    case 'blot': {
      const open = clamp(p.age / Math.max(1, p.delay), 0.15, 1);
      fx(c, f, 'pool', t / 7, p.x, GROUND_Y + 9, 0.76 * (0.5 + 0.5 * open), wait ? 0.6 : 1, false, 0.76 * open * close);
      return true;
    }
    case 'thorn': {
      if (wait) return false;
      const open = clamp((p.age - p.delay) / 3, 0.2, 1);
      const k = p.h / 104;
      fx(c, f, 'bramble', t / 5, p.x, GROUND_Y + 5, 0.68 * k * open, 1, p.x % 2 < 1, 0.68 * k * close);
      return true;
    }
    case 'ray':
      shadow();
      trail(c, f, p, 'lance', t / 3, 0.72, ['#ff8c7a', '#ffc93f']);
      fx(c, f, 'lance', t / 3, p.x, p.y, 0.72, 1, flip);
      return true;
    case 'dawn': {
      if (wait) return false;
      const open = clamp((p.age - p.delay) / 4, 0.2, 1);
      rect(c, p.x - 10 * open * close, -400, 20 * open * close, 400 + GROUND_Y - 190, either(f, '#fff6c2', 1), 0.7);
      fx(c, f, 'sunrise', t / 3, p.x, GROUND_Y + 4, 0.76 * open, 1, false, 0.56 * close);
      return true;
    }
    case 'aurora':
      shadow();
      trail(c, f, p, 'halo', t / 3, 0.72, PRISM.map((_, i) => PRISM[(i + Math.floor(t / 3)) % 6]));
      fx(c, f, 'halo', t / 3, p.x, p.y, 0.76 * close, 1, flip);
      return true;
    case 'eclipse': {
      // The sun explodes behind the moon
      const paint = getPaints().sprite;
      for (let r = 0; r < 8; r++) {
        const a = (r / 8) * TAU + t * 0.05;
        const long = 88 + Math.sin(t * 0.4 + r * 2) * 16;
        poly(c, [p.x + Math.cos(a - 0.14) * 30, p.y + Math.sin(a - 0.14) * 30, p.x + Math.cos(a) * long, p.y + Math.sin(a) * long, p.x + Math.cos(a + 0.14) * 30, p.y + Math.sin(a + 0.14) * 30], r % 2 ? either(f, '#fff6b8', 1) : either(f, '#ffa51f', 3), 0.75 * close);
      }
      fx(c, f, 'nova', t / 3, p.x, p.y, 1.4 * close, 1, flip);
      paint.setAlphaf(1);
      sprite(c, getFx(), `eclipse${Math.floor(t / 3) % 3}`, p.x, p.y, PX * 0.7 * close, flip, paint);
      return true;
    }
    default:
      return false;
  }
}
