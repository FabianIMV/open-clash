// ============================================================================
// Two of the same fighter in a match: who is who. The colors of the clothes
// change with every form, so these two never do: the rival is a shadow with a
// red edge, and an arrow says which one is the player's.
// ============================================================================

import type { SkCanvas, SkFont } from '@shopify/react-native-skia';
import type { FighterView } from '../types';
import { silhouette, type Sheet } from './assets';
import { poly, rect, sprite, text, textW } from './draw';

export const MINE = '#6af0ff';
export const THEIRS = '#ff2f4a';
/** The same red, to read it. */
export const THEIR_NAME = '#ff8c98';
const DARK = '#1c0614';
const PX = 2;

/** The edge goes behind the body, two painted pixels wide and with a dark line around it: it is seen on any arena. */
export function drawRivalEdge(c: SkCanvas, sheet: Sheet, name: string, x: number, y: number, flip: boolean, alpha: number): void {
  for (const [color, d] of [[DARK, PX * 3], [THEIRS, PX * 2]] as const) {
    const p = silhouette(color);
    p.setAlphaf(alpha);
    const k = d * 0.7;
    for (const [dx, dy] of [[-d, 0], [d, 0], [0, -d], [0, d], [-k, -k], [k, -k], [-k, k], [k, k]]) sprite(c, sheet, name, x + dx, y + dy, PX, flip, p);
  }
}

/** What makes a shadow of the body, over it. */
export function drawRivalShade(c: SkCanvas, sheet: Sheet, name: string, x: number, y: number, flip: boolean, alpha: number): void {
  const p = silhouette(DARK);
  p.setAlphaf(0.42 * alpha);
  sprite(c, sheet, name, x, y, PX, flip, p);
}

/** Over the player's head, in every form. `top` is how tall it is, `highest` where the HUD ends. */
export function drawMine(c: SkCanvas, font: SkFont | null | undefined, f: FighterView, top: number, t: number, left: number, right: number, highest: number): void {
  const half = textW('YOU', 0.65) / 2 + 5;
  const x = Math.max(left + half, Math.min(right - half, f.x));
  // What is said over the head goes under it
  const lift = f.note && f.noteTimer > 0 ? Math.max(0, 134 - top) : 0;
  const y = Math.max(highest + 32, f.y - top - lift - 5 + Math.sin(t * 0.12) * 2);
  poly(c, [x - 11, y - 13, x + 11, y - 13, x, y + 3], '#0a0a18');
  poly(c, [x - 7, y - 11, x + 7, y - 11, x, y - 1], MINE);
  rect(c, x - half, y - 30, half * 2, 17, '#0a0a18', 0.85);
  text(c, font, 'YOU', x, y - 16, MINE, 0.65, 0.5);
}
