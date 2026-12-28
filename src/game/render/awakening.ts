// ============================================================================
// The awakening on screen: the light that gathers, the shockwave, and the
// aura that burns around the fighter while it lasts.
// ============================================================================

import type { SkCanvas, SkFont } from '@shopify/react-native-skia';
import { auraOf, PRISM } from '../sprites/awakening';
import type { Look } from '../sprites/fightersArt';
import { FX_FRAMES } from '../sprites/fxArt';
import { FIGHTERS, POWER_BURST, type FighterView, type MatchView } from '../types';
import { getFx, silhouette, type Sheet } from './assets';
import { oval, rect, sprite, text, textW } from './draw';

const GROUND_Y = 296;
const PX = 2;
/** Frames the name of the form stays up, and the last ones of the aura. */
const TITLE_FRAMES = 84;
const FADING = 120;

export const isAwake = (f: FighterView) => f.power > 0;
export const isGathering = (f: FighterView) => f.action === 'power' && f.actionFrame < POWER_BURST;
const sinceBurst = (f: FighterView) => (isAwake(f) ? f.powerTotal - f.powerTimer : 999);

function colors(f: FighterView, look: Look, t: number): [string, string] {
  if (f.kind !== 'rumbo') return auraOf(f.kind, look);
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
  const flame = (color: string, alpha: number, frame: number, sy: number, sx: number, flip: boolean) => {
    const p = silhouette(color);
    p.setAlphaf(alpha * on);
    sprite(c, fx, `aura${frame % n}`, x, f.y + 5, PX * sy * flare, flip, p, PX * sx * flare);
  };
  oval(c, x, GROUND_Y + 1, 42, 7, outer, 0.35 * on);
  const [sy, sx] = lying ? [0.42, 1.45] : f.low ? [0.78, 1.08] : [1, 1];
  flame(outer, 0.55, beat, sy, sx, false);
  flame(outer, 0.6, beat + 2, sy * 0.92, sx * 0.92, true);
  flame(inner, 0.75, beat + 1, sy * 0.8, sx * 0.72, false);
  // A rim of light, one painted pixel wide
  const rim = silhouette(inner);
  rim.setAlphaf(0.95 * on);
  const flip = f.facing < 0;
  for (const [dx, dy] of [[-PX, 0], [PX, 0], [0, -PX]]) sprite(c, sheet, name, x + dx, f.y + dy, PX, flip, rim);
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
  // High Tide: a crest of water goes on where the lance ends
  const up = f.kind === 'cora' ? CORA_BLOWS[f.action] : undefined;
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
}

/** The name of the form, over the head of whoever just woke up. */
export function drawFormName(c: SkCanvas, font: SkFont | null | undefined, f: FighterView, look: Look, t: number, left: number, right: number): void {
  const age = sinceBurst(f);
  if (age > TITLE_FRAMES) return;
  const meta = FIGHTERS.find((x) => x.id === f.kind) ?? FIGHTERS[0];
  const [outer] = colors(f, look, t);
  const size = 0.8 * (age < 8 ? 1 + (8 - age) * 0.1 : 1);
  const half = textW(meta.powerName, size) / 2 + 6;
  const x = Math.max(left + half, Math.min(right - half, f.x));
  text(c, font, meta.powerName, x, Math.max(96, f.y - 122), '#ffffff', size, 0.5, outer, Math.min(1, (TITLE_FRAMES - age) / 14));
}
