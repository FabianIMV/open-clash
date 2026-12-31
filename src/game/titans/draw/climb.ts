// ============================================================================
// The climb: the skin of the titan as a wall that goes up to its head, its
// ledges, its weak points, and its other hand, that comes up behind.
// ============================================================================

import type { SkCanvas, SkFont } from '@shopify/react-native-skia';
import { getPaints, silhouette } from '../../render/assets';
import { clipPoly, oval, poly, rect, sprite, text } from '../../render/draw';
import { hash2 } from '../../sprites/pixels';
import { TITAN_PX } from '../art/kit';
import { CELL, type World } from '../types';
import type { Realm } from './assets';
import type { RunScene, View } from './scene';
import { arm, band, DANGER, HAND, piece } from './titan';
import { clamp, INK, strip } from './world';

const P = TITAN_PX;
/** How far the skin goes past the last ledge, on each side. */
const EDGE = 58;

/** The outline of the body between two heights: never straight. */
function outline(x0: number, x1: number, low: number, high: number, grow: number): number[] {
  const step = 60;
  const a = Math.floor(low / step) - 1;
  const b = Math.ceil(high / step) + 1;
  const bump = (i: number, side: number) => (hash2(i, side, 41) - 0.5) * 34 + Math.sin(i * 0.5 + side) * 16;
  const pts: number[] = [];
  for (let i = a; i <= b; i++) pts.push(x0 - grow + bump(i, 1), -i * step);
  for (let i = b; i >= a; i--) pts.push(x1 + grow + bump(i, 2), -i * step);
  return pts;
}

export function drawClimb(c: SkCanvas, r: Realm, v: View, w: World, scene: RunScene): void {
  const { sprite: paint } = getPaints();
  const t = w.frame;
  const shake = w.attacks.find((a) => a.kind === 'shake');
  const moving = shake ? (shake.age >= shake.warn && shake.age < shake.warn + shake.live ? 9 : clamp(shake.age / shake.warn, 0, 1) * 2) : 0;
  const dx = moving ? Math.sin(t * 1.9) * moving : 0;
  const low = v.base - v.vh - 60;
  const high = Math.min(v.base + 60, w.height + 90);
  const [x0, x1] = [-EDGE, w.length + EDGE];

  // Its head, up there
  const top = w.height + 40;
  if (v.base > top - 200) {
    const { head } = r.art.titan;
    const f = w.phase === 'turn' || w.coresLeft === 0 ? 2 : shake ? 1 : 0;
    piece(c, r, `head${f}`, w.length / 2 - (head.w / 2 - head.pivot[0]) * P * 1.5 + dx, -top - 4 + Math.sin(t * 0.03) * 5, -8, paint, 1, false, P * 1.5);
  }

  c.save();
  c.translate(dx, 0);
  poly(c, outline(x0, x1, low, high, 6), INK);
  c.save();
  clipPoly(c, outline(x0, x1, low, high, 0));
  const tall = r.hide.h * P;
  for (let i = Math.floor(low / tall); i <= Math.floor(high / tall); i++) strip(c, r.hide, Math.max(x0 - 50, v.left - 10), Math.min(x1 + 50, v.left + v.vw + 10), -(i + 1) * tall, Math.max(x0 - 50, v.left - 10) + 2000, P);
  // It is round: the light stays in the middle
  for (let i = 0; i < 4; i++) {
    rect(c, x0 - 60, -high, 60 + 26 + i * 26, high - low, INK, 0.16);
    rect(c, x1 - 14 - i * 18, -high, 90, high - low, INK, 0.13);
  }
  rect(c, x0, -high, x1 - x0, high - low, INK, 0.16);
  c.restore();

  for (const s of w.solids) {
    const y = -s.y;
    if (s.after > w.cores || s.y < low - 60 || s.y > high + 60) continue;
    if (s.kind === 'ground') {
      // Where the climb begins: its arm, that is stuck
      rect(c, s.x0, y, s.x1 - s.x0, 200, INK, 0.35);
      for (let x = s.x0; x < s.x1; x += r.sheet.frames.get('ledge0')!.w * P) sprite(c, r.sheet, 'ledge0', x + 72, y + r.art.titan.ledge.h * P - 12, P, false, paint);
      continue;
    }
    const n = Math.max(1, Math.round((s.x1 - s.x0) / (r.art.titan.ledge.w * P)));
    const wide = (s.x1 - s.x0) / (n * r.art.titan.ledge.w);
    const drop = s.kind === 'weak' && s.at > 0 ? (s.at < 34 ? 0 : (s.at - 34) ** 2 * 0.35) : 0;
    const jig = s.kind === 'weak' && s.at > 0 && s.at < 34 ? (s.at % 4 < 2 ? 3 : -3) : 0;
    if (drop > 700) continue;
    // Row 4 of the drawing is the floor
    for (let i = 0; i < n; i++) sprite(c, r.sheet, 'ledge0', s.x0 + wide * r.art.titan.ledge.w * (i + 0.5) + jig, y + (r.art.titan.ledge.h - 4) * P + drop, P, false, paint, wide);
    if (s.kind === 'weak') for (let x = s.x0 + 14; x < s.x1 - 8; x += CELL / 2) rect(c, x + jig, y + 6 + drop, 4, 14, INK, 0.75);
    rect(c, s.x0 + 4, y - 2 + drop, s.x1 - s.x0 - 8, 3, '#ffffff', 0.5);
  }
  c.restore();
}

/** What comes after the player, over the skin. */
export function drawClimbBlows(c: SkCanvas, r: Realm, v: View, w: World, scene: RunScene, font: SkFont | null | undefined): void {
  const t = w.frame;
  for (const a of w.attacks) {
    const k = clamp(a.age / Math.max(1, a.warn), 0, 1);
    const coming = a.age < a.warn;
    if (a.kind === 'swat') {
      const y = a.y + 46;
      if (coming) band(c, Math.max(v.left - 10, -EDGE), Math.min(v.left + v.vw + 10, w.length + EDGE), a.y, a.y + 86, k, t, a.dir);
      const from = a.dir > 0 ? -EDGE - 420 : w.length + EDGE + 420;
      const x = coming ? from + a.dir * (120 + k * 150) : a.x;
      const tint: [string, number] | undefined = a.hurt >= 0 && a.hurt < 8 ? ['#ffffff', 0.7] : undefined;
      const { hand } = r.art.titan;
      const wrist = ((hand.h - hand.pivot[1]) * P) * 0.42;
      if (!coming) for (let i = 1; i < 5; i++) rect(c, a.dir > 0 ? x - 160 - i * 80 : x + 10 + i * 80, -y - 36 + i * 15, 150, 5, '#ffffff', 0.5 - i * 0.09);
      arm(c, r, from - a.dir * 80, -y - 210, x - a.dir * wrist, -y, HAND.open, { turn: a.dir > 0 ? -90 : 90, bend: -a.dir, tint });
    } else if (a.kind === 'shake' && coming) {
      const pop = 0.9 + 0.12 * Math.sin(t * 0.5);
      text(c, font, 'HOLD ON!', w.runner.x, -w.runner.y - 128, '#ffffff', pop, 0.5, DANGER);
      text(c, font, '▼', w.runner.x, -w.runner.y - 100 + (t % 16 < 8 ? 5 : 0), '#ffe9a8', 1, 0.5, DANGER);
    }
  }
  drawChaser(c, r, v, w, scene);
}

/** Its hand, fingers up, right under the player. */
function drawChaser(c: SkCanvas, r: Realm, v: View, w: World, scene: RunScene): void {
  const y = -w.chaser;
  const bottom = -(v.base - v.vh) + 30;
  if (y > bottom + 40) return;
  const { hand, fore } = r.art.titan;
  const { sprite: paint } = getPaints();
  const t = w.frame;
  const size = P * 1.35;
  const x = scene.x + (w.runner.x - scene.x) * 0.55 + Math.sin(t * 0.05) * 16;
  for (let i = 0; i < 4; i++) rect(c, v.left - 10, y + 10 + i * 34, v.vw + 20, Math.max(0, bottom - y - i * 34), i ? INK : DANGER, i ? 0.24 : 0.1);
  const crawl = Math.abs(Math.sin(t * 0.07)) * 12;
  const wrist = y + hand.h * size - 26 - crawl;
  piece(c, r, 'fore0', x, wrist + (fore.tip[1] - fore.pivot[1]) * size, 180, paint, 1, false, size);
  piece(c, r, `hand${HAND.rise}`, x, wrist, Math.sin(t * 0.05) * 5, paint, 1, false, size);
  const near = clamp(1 - (w.runner.y - w.chaser) / 170, 0, 1);
  if (near > 0) {
    const p = silhouette(DANGER);
    p.setAlphaf(near * (0.2 + 0.2 * Math.sin(t * 0.4)));
    piece(c, r, `hand${HAND.rise}`, x, wrist, Math.sin(t * 0.05) * 5, p, 1, false, size);
    oval(c, x, y + 20, 160, 30, DANGER, 0.2 * near);
  }
}
