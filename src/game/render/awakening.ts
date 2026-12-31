// ============================================================================
// The awakening on screen: the light that gathers, the shockwave, and the
// aura that burns around the fighter while it lasts.
// ============================================================================

import type { SkCanvas, SkFont } from '@shopify/react-native-skia';
import { auraOf, PRISM } from '../sprites/awakening';
import type { Look } from '../sprites/fightersArt';
import { FX_FRAMES } from '../sprites/fxArt';
import { fusionOf } from '../fusions';
import { metaOf, partsOf, pieceOf } from '../mix';
import { AWAKE_FIRST, formOf, INVERSE_FIRST, INVERSE_FORM, isBeast, isFusion, LAST_PHASE, POWER_BURST, ULTRA_PHASE, type FighterView, type MatchView, type PureView } from '../types';
import type { Tones } from '../sprites/art';
import { arc, artOf, tonesOf } from '../sprites/phaseTwo';
import { getAwakenedFx, getFx, getPaints, silhouette, type Form, type Sheet } from './assets';
import { oval, poly, rect, sprite, text, textW } from './draw';

const GROUND_Y = 296;
const PX = 2;
/** Frames the name of the form stays up, and the last ones of the aura. */
const TITLE_FRAMES = 84;
const FADING = 120;

export const isAwake = (f: FighterView) => f.power > 0;
/** At phase 2 or above, those with the crest and the Ultra. */
export const isPhaseTwo = (f: FighterView) => f.power >= ULTRA_PHASE;
export const isLastPhase = (f: FighterView) => f.power >= LAST_PHASE;
/** A beast: the inverse form, or the fusion that it commands. */
export const isInverse = (f: FighterView) => isBeast(formOf(f));
export const isFused = (f: FighterView) => isFusion(formOf(f));
/** The phase it is at, whatever the form. */
export const sheetPhase = (f: FighterView): Form => Math.max(1, Math.min(LAST_PHASE, f.power)) as Form;

/**
 * Where the drawing of an effect is, and in the colors of which form: its fusion, the
 * form that commands it or, for what only the awakening has, its phase.
 */
export function effectOf(f: PureView, name: string): [sheet: Sheet, form: Form] | null {
  const form = formOf(f);
  if (isFusion(form)) {
    const own = getAwakenedFx(f.kind, form as Form);
    if (own?.frames.has(`${name}0`)) return [own, form as Form];
  }
  // Phase 1 has no Ultra, but what was thrown can outlive the phase
  const phase: Form = isBeast(form) && artOf(f.kind, name, INVERSE_FORM) ? INVERSE_FORM : (name === 'ultra' || name === 'crest') && f.power < ULTRA_PHASE ? ULTRA_PHASE : sheetPhase(f);
  const sheet = getAwakenedFx(f.kind, phase);
  return sheet?.frames.has(`${name}0`) ? [sheet, phase] : null;
}

/** The five colors of the form it is in. */
export const tonesIn = (f: PureView): Tones => tonesOf(f.kind, Math.max(1, formOf(f)));
/** Only the usual awakening of Rumbo has every color. */
export const isPrism = (f: FighterView) => partsOf(f.kind).power === 'rumbo' && !isInverse(f) && !isFused(f);
/** The fusion it is turning into. */
const comingFusion = (f: FighterView) => (f.inverse ? INVERSE_FIRST : AWAKE_FIRST);
/** Colors of the form that joined a fusion, or that is about to. */
export const otherAura = (f: FighterView, look: Look): [string, string] => auraOf(f.kind, look, f.inverse ? Math.max(1, Math.min(LAST_PHASE, f.power)) : INVERSE_FORM);
export const isGathering = (f: FighterView) => f.action === 'power' && f.actionFrame < POWER_BURST;
const sinceBurst = (f: FighterView) => (isAwake(f) && !isGathering(f) ? f.powerTotal - f.powerTimer : 999);

function colors(f: FighterView, look: Look, t: number): [string, string] {
  if (isGathering(f) && f.fusing) return auraOf(f.kind, look, comingFusion(f));
  if (isGathering(f) && f.turning) return auraOf(f.kind, look, INVERSE_FORM);
  if (!isPrism(f)) return auraOf(f.kind, look, formOf(f));
  const n = Math.floor(t / 7);
  return [PRISM[n % PRISM.length], PRISM[(n + 2) % PRISM.length]];
}

/** Near the end the aura flickers: it is about to go out. */
function strength(f: FighterView, t: number): number {
  if (f.powerTimer > FADING) return 1;
  return Math.floor(t / (f.powerTimer > FADING / 2 ? 6 : 3)) % 2 ? 0.85 : 0.35;
}

/** Everything that goes behind the fighter. `name` is its current frame. */
export function drawAura(c: SkCanvas, sheet: Sheet, name: string, f: FighterView, look: Look, x: number, t: number): void {
  const fx = getFx();
  const [outer, inner] = colors(f, look, t);
  if (isGathering(f)) {
    // Light comes in from all around
    const k = f.actionFrame / POWER_BURST;
    oval(c, x, GROUND_Y + 1, 20 + k * 40, 4 + k * 5, inner, 0.2 + 0.4 * k);
    if (f.fusing) drawMeeting(c, f, look, x, k);
    for (let i = 0; i < 18; i++) {
      const a = i * 2.4;
      const near = 1 - ((k * 1.5 + i * 0.137) % 1);
      const s = i % 3 ? 2 : 4;
      rect(c, x + Math.cos(a) * 92 * near - s / 2, f.y - 42 + Math.sin(a) * 70 * near - s / 2, s, s, i % 2 ? outer : inner, 1 - near * 0.7);
    }
    return;
  }
  if (!isAwake(f)) return;
  const on = strength(f, t);
  const born = sinceBurst(f);
  const flare = born < 26 ? 1 + (26 - born) * 0.022 : 1;
  const lying = f.down > 0;
  const n = FX_FRAMES.aura;
  const beat = Math.floor(t / 4);
  const two = isPhaseTwo(f);
  const three = isLastPhase(f);
  if (isFused(f) && !lying) {
    drawAvatarFlash(c, f, x, born);
    drawBraid(c, f, look, x, t, on, false);
  }
  if (three && !lying) drawCrown(c, f, x, t, on * Math.min(1, born / 14));
  if (two && !lying) drawCrest(c, f, x, t, on * Math.min(1, born / 14), flare);
  const flame = (color: string, alpha: number, frame: number, sy: number, sx: number, flip: boolean) => {
    const p = silhouette(color);
    p.setAlphaf(alpha * on);
    sprite(c, fx, `aura${frame % n}`, x, f.y + 5, PX * sy * flare, flip, p, PX * sx * flare);
  };
  oval(c, x, GROUND_Y + 1, 42, 7, outer, 0.35 * on);
  const [sy, sx] = lying ? [0.42, 1.45] : f.low ? [0.78, 1.08] : [1, 1];
  if (two) {
    // Taller, and the ground glows and comes apart
    if (three) flame(inner, 0.4, beat + 4, sy * 1.55, sx * 1.34, false);
    flame(outer, 0.45, beat + 3, sy * 1.32, sx * 1.22, true);
    oval(c, x, GROUND_Y + 2, 62 + Math.sin(t * 0.2) * 5, 9, inner, 0.35 * on);
    for (let i = 0; i < 6; i++) {
      const rise = (t * (0.7 + (i % 3) * 0.2) + i * 31) % 74;
      const s = 3 + (i % 3) * 2;
      rect(c, x - 58 + i * 22 + Math.sin(t * 0.06 + i) * 3, GROUND_Y - rise - s, s, s, i % 2 ? (three ? '#ffffff' : '#1a1626') : outer, (1 - rise / 74) * on);
    }
  }
  flame(outer, 0.55, beat, sy, sx, false);
  flame(outer, 0.6, beat + 2, sy * 0.92, sx * 0.92, true);
  flame(inner, 0.75, beat + 1, sy * 0.8, sx * 0.72, false);
  // A rim of light, one painted pixel wide
  const rim = silhouette(inner);
  rim.setAlphaf(0.95 * on);
  const flip = f.facing < 0;
  for (const [dx, dy] of [[-PX, 0], [PX, 0], [0, -PX]]) sprite(c, sheet, name, x + dx, f.y + dy, PX, flip, rim);
}

/** The two forms come from both sides and go around each other until they meet. */
function drawMeeting(c: SkCanvas, f: FighterView, look: Look, x: number, k: number): void {
  const sides: Array<[string, string]> = [auraOf(f.kind, look, formOf(f)), otherAura(f, look)];
  sides.forEach(([flame, light], s) => {
    for (let i = 0; i < 9; i++) {
      const back = k - i * 0.035;
      if (back < 0) break;
      const a = back * 9 + s * Math.PI;
      const r = 104 * (1 - back) + 6;
      const size = 16 - i * 1.5;
      rect(c, x + Math.cos(a) * r - size / 2, f.y - 46 + Math.sin(a) * r * 0.5 - size / 2, size, size, i ? flame : light, 1 - i * 0.1);
    }
  });
}

/** What it has become shows up behind it, huge, for a moment. */
function drawAvatarFlash(c: SkCanvas, f: FighterView, x: number, born: number): void {
  const life = 66;
  if (born > life) return;
  // Of a forged fighter, what its head was: the one that knows how to fuse
  const own = pieceOf(f, 'head');
  const found = effectOf(own, 'avatar');
  if (!found) return;
  const k = born / life;
  const { sprite: paint } = getPaints();
  paint.setAlphaf(0.85 * Math.min(1, born / 6) * (1 - k * k));
  sprite(c, found[0], `avatar${Math.floor(born / 7) % artOf(own.kind, 'avatar', found[1]).frames}`, x - f.facing * 14, f.y - 78 - k * 14, PX * (0.95 + 0.25 * k), f.facing < 0, paint);
  paint.setAlphaf(1);
}

/** Two strands, one of each form, that go around the body. `front`: the half that is seen before it. */
function drawBraid(c: SkCanvas, f: FighterView, look: Look, x: number, t: number, on: number, front: boolean): void {
  const strands = [auraOf(f.kind, look, formOf(f))[0], otherAura(f, look)[0]];
  const tall = f.low ? 66 : 96;
  for (let s = 0; s < 2; s++) {
    for (let i = 0; i < 12; i++) {
      const a = t * 0.13 + i * 0.52 + s * Math.PI;
      if (Math.sin(a) > 0 !== front) continue;
      const up = (i / 11) * tall;
      const size = 7 - Math.abs(i - 5.5) * 0.6;
      rect(c, x + Math.cos(a) * (38 - i * 1.1) - size / 2, f.y - 4 - up - size / 2, size, size, i % 4 ? strands[s] : '#ffffff', (front ? 0.95 : 0.6) * on);
    }
  }
}

/** The crest floats behind the chest. */
function drawCrest(c: SkCanvas, f: FighterView, x: number, t: number, alpha: number, grow: number): void {
  const own = pieceOf(f, 'power');
  const sheet = effectOf(own, 'crest')?.[0];
  if (!sheet || alpha <= 0) return;
  const { sprite: paint } = getPaints();
  paint.setAlphaf(0.92 * alpha);
  const lift = f.low ? 40 : 62;
  const beat = isInverse(f) || isFused(f) || own.kind === 'vesper' || own.kind === 'cora' ? 7 : 5;
  sprite(c, sheet, `crest${Math.floor(t / beat) % 4}`, x - f.facing * 5, f.y - lift + Math.sin(t * 0.09) * 2, PX * 0.86 * grow, f.facing < 0, paint);
  paint.setAlphaf(1);
}

/** Phase 3: splinters of light that turn around, and a pillar that never goes out. */
function drawCrown(c: SkCanvas, f: FighterView, x: number, t: number, alpha: number): void {
  if (alpha <= 0) return;
  const prism = isPrism(f);
  const tones = prism ? PRISM : tonesIn(pieceOf(f, 'power'));
  const y = f.y - (f.low ? 40 : 60);
  const wide = 30 + Math.sin(t * 0.11) * 4;
  for (const [k, a] of [[1, 0.1], [0.55, 0.14], [0.2, 0.2]]) rect(c, x - wide * k, -300, wide * k * 2, GROUND_Y + 302, tones[k > 0.6 ? 2 : 1], a * alpha);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + t * 0.03 * (i % 2 ? 1 : -1.4);
    const r = i % 2 ? 84 : 96;
    const [ca, sa] = [Math.cos(a), Math.sin(a)];
    const long = i % 2 ? 9 : 14;
    const at = (d: number, w: number) => [x + ca * d - sa * w, y + sa * d + ca * w];
    poly(c, [...at(r - long, 0), ...at(r, 3.4), ...at(r + long, 0), ...at(r, -3.4)], i % 3 ? tones[prism ? i % 6 : 2] : '#ffffff', 0.9 * alpha);
  }
}

/** Lightning that jumps around whoever is at phase 2 or 3. */
function drawArcs(c: SkCanvas, f: FighterView, inner: string, t: number, on: number): void {
  const beat = Math.floor(t / 4);
  for (let i = 0; i < 3; i++) {
    if ((beat + i * 3) % 7 > 2) continue;
    const a = (beat * 2.4 + i * 2.1) % 6.28;
    const pts = arc(f.x + Math.cos(a) * 20, f.y - 46 + Math.sin(a) * 34, f.x + Math.cos(a) * 58, f.y - 46 + Math.sin(a) * 58, beat + i * 7);
    for (let k = 0; k < pts.length - 1; k++) {
      const [[x0, y0], [x1, y1]] = [pts[k], pts[k + 1]];
      poly(c, [x0 - 1, y0 - 1, x1 - 1, y1 - 1, x1 + 1, y1 + 1, x0 + 1, y0 + 1], k % 2 ? '#ffffff' : inner, 0.95 * on);
    }
  }
}

const CORA_BLOWS: Record<string, number> = { light: 46, heavy: 46, low: 12, sweep: 10, special: 48 };

/** Sparks that rise in front of the fighter. */
export function drawAuraSparks(c: SkCanvas, f: FighterView, look: Look, t: number): void {
  if (!isAwake(f)) return;
  const [outer, inner] = colors(f, look, t);
  const on = strength(f, t);
  for (let i = 0; i < 7; i++) {
    const life = (t * (1 + (i % 3) * 0.35) + i * 29) % 92;
    const s = i % 3 ? 2 : 4;
    rect(c, f.x + Math.sin(i * 2.6) * 34 + Math.sin(t * 0.08 + i) * 5, f.y - life, s, s, i % 2 ? inner : outer, (1 - life / 92) * on);
  }
  if (isPhaseTwo(f) && !f.down) drawArcs(c, f, inner, t, on);
  if (isFused(f) && !f.down && !isGathering(f)) drawBraid(c, f, look, f.x, t, on, true);
  // High Tide: a crest of water goes on where the lance ends
  const { head, power } = partsOf(f.kind);
  const up = head === 'cora' && !isInverse(f) && (power === 'cora' || f.action !== 'special') ? CORA_BLOWS[f.action] : undefined;
  if (up !== undefined && f.actionFrame >= 5 && f.actionFrame <= 14) {
    const p = silhouette(inner);
    p.setAlphaf(0.9 - (f.actionFrame - 5) * 0.06);
    const reach = f.action === 'light' || f.action === 'low' ? 72 : 100;
    sprite(c, getFx(), `pulse${t % 2}`, f.x + f.facing * reach, f.y - up, PX * 1.4, f.facing < 0, p);
  }
}

/** The arena goes dark around whoever is waking up. */
export function gloom(m: MatchView): number {
  let k = 0;
  for (const f of m.fighters) {
    if (isGathering(f)) k = Math.max(k, Math.min(1, f.actionFrame / 12));
    else if (sinceBurst(f) < 16) k = Math.max(k, 1 - sinceBurst(f) / 16);
  }
  return k * 0.55;
}

/** Column of light, behind the fighters. */
export function drawColumn(c: SkCanvas, f: FighterView, look: Look, t: number, top: number): void {
  const born = sinceBurst(f);
  if (born > 24 || f.action !== 'power') return;
  const [outer, inner] = colors(f, look, t);
  const k = born / 24;
  const w = 46 * (1 - k * k);
  rect(c, f.x - w, top, w * 2, GROUND_Y + 4 - top, outer, 0.7 * (1 - k));
  rect(c, f.x - w * 0.6, top, w * 1.2, GROUND_Y + 4 - top, inner, 0.9 * (1 - k));
}

/** Shockwave along the ground, over the fighters. */
export function drawBurst(c: SkCanvas, f: FighterView, look: Look, t: number): void {
  const born = sinceBurst(f);
  if (born > 18 || f.action !== 'power') return;
  const [outer, inner] = colors(f, look, t);
  const k = born / 18;
  const r = 20 + 150 * k;
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    rect(c, f.x + Math.cos(a) * r - 3, GROUND_Y - 4 + Math.sin(a) * r * 0.16 - 2, 6, 4, i % 2 ? outer : inner, 1 - k);
  }
  if (!isFused(f)) return;
  // The other form leaves in a ring of its own, that stands up
  const [flame, light] = otherAura(f, look);
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2 + k;
    rect(c, f.x + Math.cos(a) * r * 0.8 - 5, f.y - 46 + Math.sin(a) * r * 0.7 - 5, 10, 10, i % 2 ? flame : light, 1 - k);
  }
}

/** The name of the form, over the head of whoever just woke up. */
export function drawFormName(c: SkCanvas, font: SkFont | null | undefined, f: FighterView, look: Look, t: number, left: number, right: number): void {
  const age = sinceBurst(f);
  if (age > TITLE_FRAMES) return;
  const meta = metaOf(f.kind);
  const [outer] = colors(f, look, t);
  const size = 0.8 * (age < 8 ? 1 + (8 - age) * 0.1 : 1);
  const name = isFused(f) ? fusionOf(partsOf(f.kind).head, formOf(f)).name : isInverse(f) ? meta.inverseName : isLastPhase(f) ? meta.phaseThreeName : isPhaseTwo(f) ? meta.phaseTwoName : meta.powerName;
  const half = textW(name, size) / 2 + 6;
  const x = Math.max(left + half, Math.min(right - half, f.x));
  text(c, font, name, x, Math.max(96, f.y - 122), '#ffffff', size, 0.5, outer, Math.min(1, (TITLE_FRAMES - age) / 14));
}
