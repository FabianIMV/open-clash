// ============================================================================
// Small drawing helpers shared by the arena, the HUD and the splash screens.
// ============================================================================

import { ClipOp, Skia, type SkCanvas, type SkFont, type SkPaint } from '@shopify/react-native-skia';
import { tr } from '../../i18n';
import type { ProjectileView } from '../types';
import { getPaints, NEAREST, type Picture2D, type Sheet } from './assets';

const GROUND_Y = 296;

const colorCache = new Map<string, Float32Array>();
export function col(hexStr: string): Float32Array {
  let c = colorCache.get(hexStr);
  if (!c) {
    c = Skia.Color(hexStr);
    colorCache.set(hexStr, c);
  }
  return c;
}

export function rect(c: SkCanvas, x: number, y: number, w: number, h: number, color: string, alpha = 1): void {
  const { fill } = getPaints();
  fill.setColor(col(color));
  fill.setAlphaf(alpha);
  c.drawRect(Skia.XYWHRect(x, y, w, h), fill);
  fill.setAlphaf(1);
}

export function oval(c: SkCanvas, x: number, y: number, rx: number, ry: number, color: string, alpha = 1): void {
  const { fill } = getPaints();
  fill.setColor(col(color));
  fill.setAlphaf(alpha);
  c.drawOval(Skia.XYWHRect(x - rx, y - ry, rx * 2, ry * 2), fill);
  fill.setAlphaf(1);
}

/** Filled polygon: x0, y0, x1, y1... */
export function poly(c: SkCanvas, pts: number[], color: string, alpha = 1): void {
  const { fill } = getPaints();
  const p = Skia.PathBuilder.Make();
  p.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) p.lineTo(pts[i], pts[i + 1]);
  p.close();
  fill.setColor(col(color));
  fill.setAlphaf(alpha);
  fill.setAntiAlias(true);
  c.drawPath(p.build(), fill);
  fill.setAntiAlias(false);
  fill.setAlphaf(1);
}

export function clipPoly(c: SkCanvas, pts: number[]): void {
  const p = Skia.PathBuilder.Make();
  p.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) p.lineTo(pts[i], pts[i + 1]);
  p.close();
  c.clipPath(p.build(), ClipOp.Intersect, true);
}

export function picture(c: SkCanvas, p: Picture2D, x: number, y: number, w: number, h: number, alpha = 1, flip = false): void {
  const { sprite } = getPaints();
  sprite.setAlphaf(alpha);
  c.save();
  c.translate(flip ? x + w : x, y);
  if (flip) c.scale(-1, 1);
  c.drawImageRectOptions(p.image, p.src, Skia.XYWHRect(0, 0, w, h), NEAREST.filter, NEAREST.mipmap, sprite);
  c.restore();
  sprite.setAlphaf(1);
}

/** Draws a frame of a sheet with its anchor on (x, y). */
export function sprite(
  c: SkCanvas,
  sheet: Sheet,
  name: string,
  x: number,
  y: number,
  scale: number,
  flip: boolean,
  paint: SkPaint,
  scaleX = scale
): void {
  const f = sheet.frames.get(name);
  if (!f) return;
  c.save();
  c.translate(x, y);
  c.scale(flip ? -scaleX : scaleX, scale);
  c.drawImageRectOptions(sheet.image, f.src, Skia.XYWHRect(-f.ax, -f.ay, f.w, f.h), NEAREST.filter, NEAREST.mipmap, paint);
  c.restore();
}

// -------------------------------------------------------------------- text

/** Width of a text. Every glyph of the pixel font is 16 px wide at 16 px. */
export function textW(txt: string, scale: number): number {
  const n = tr(txt).length;
  return n ? (n * 16 - 2) * scale : 0;
}

/** `align` 0 left, 0.5 centered, 1 right. `y` is the baseline. */
export function text(
  c: SkCanvas,
  font: SkFont | null | undefined,
  txt: string,
  x: number,
  y: number,
  color: string,
  scale = 0.5,
  align = 0,
  shadow = '#0a0a18',
  alpha = 1
): void {
  if (!font || !txt) return;
  const { fill } = getPaints();
  const s = tr(txt);
  c.save();
  c.translate(x - (align ? textW(txt, scale) * align : 0), y);
  c.scale(scale, scale);
  if (shadow) {
    fill.setColor(col(shadow));
    fill.setAlphaf(alpha);
    c.drawText(s, 2, 0, fill, font);
    c.drawText(s, 0, 2, fill, font);
    c.drawText(s, 2, 3, fill, font);
  }
  fill.setColor(col(color));
  fill.setAlphaf(alpha);
  c.drawText(s, 0, 0, fill, font);
  fill.setAlphaf(1);
  c.restore();
}

/** Marks the ground where something is about to rise. */
export function drawWarning(c: SkCanvas, p: ProjectileView, color: string, t: number): void {
  const k = Math.max(0, Math.min(1, p.age / Math.max(1, p.delay)));
  const w = (p.w / 2 + 6) * (1.5 - k * 0.5);
  oval(c, p.x, GROUND_Y + 1, w, 6, color, 0.25 + 0.35 * k);
  oval(c, p.x, GROUND_Y + 1, w * k, 4, '#ffffff', 0.65);
  for (let i = 0; i < 4; i++) {
    const y = ((t * 3 + i * 19) % 64) * k;
    rect(c, p.x + (i - 1.5) * (p.w / 4), GROUND_Y - y - 8, 2, 8, color, 0.7 * (1 - y / 70));
  }
}
