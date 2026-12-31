// ============================================================================
// The land: its layers, the ground, what is on it and what floats over it.
// Inside the way, the canvas is moved so that x is that of the world and
// height 0 is 0: heights go up, so they are drawn at minus their value.
// ============================================================================

import { Skia, type SkCanvas, type SkFont } from '@shopify/react-native-skia';
import { getPaints, NEAREST, silhouette, type Picture2D } from '../../render/assets';
import { oval, poly, rect, sprite, text } from '../../render/draw';
import { hash2 } from '../../sprites/pixels';
import { LAND_PX, TITAN_PX } from '../art/kit';
import { CELL, WEAK_FRAMES, type Burst, type Solid, type Thing, type World } from '../types';
import { getPieces, type Realm } from './assets';
import { UNDER, type RunScene, type View } from './scene';

export const INK = '#120c1c';
const mod = (v: number, n: number) => ((v % n) + n) % n;
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** A picture that repeats to both sides, from `x0` to `x1`. `u` is where it starts inside the picture, in units. */
export function strip(c: SkCanvas, p: Picture2D, x0: number, x1: number, y: number, u: number, px: number, alpha = 1): void {
  const { sprite: paint } = getPaints();
  const w = p.w * px;
  paint.setAlphaf(alpha);
  let x = x0;
  let at = mod(u, w);
  while (x < x1 - 0.01) {
    const n = Math.min(w - at, x1 - x);
    c.drawImageRectOptions(p.image, Skia.XYWHRect(at / px, 0, n / px, p.h), Skia.XYWHRect(x, y, n + 0.3, p.h * px), NEAREST.filter, NEAREST.mipmap, paint);
    x += n;
    at = 0;
  }
  paint.setAlphaf(1);
}

/** Sky, mountains and trees. `y` is how high the camera is, `sink` how much the land goes down (in the climb). */
export function drawLand(c: SkCanvas, r: Realm, v: View, y: number, sink = 0): void {
  const { land } = r.art;
  const floor = v.vh - UNDER;
  const skyY = floor + y * 0.12 + sink * 0.12;
  rect(c, -20, -20, v.vw + 40, skyY - r.sky.h * LAND_PX + 24, land.top);
  strip(c, r.sky, 0, v.vw, skyY - r.sky.h * LAND_PX, v.left * 0.04, LAND_PX);
  const farY = floor + y * 0.55 + sink * 0.4;
  if (farY - r.far.h * LAND_PX < v.vh) strip(c, r.far, 0, v.vw, farY - r.far.h * LAND_PX + 6, v.left * 0.16 + 3000, LAND_PX);
  const midY = floor + y + sink;
  if (midY - r.mid.h * LAND_PX < v.vh) strip(c, r.mid, 0, v.vw, midY - r.mid.h * LAND_PX + 6, v.left * 0.46 + 5000, LAND_PX);
  if (midY < v.vh) {
    // What a hole shows: darker and darker
    rect(c, -20, midY + 4, v.vw + 40, v.vh - midY + 30, land.bottom);
    for (let i = 0; i < 4; i++) rect(c, -20, midY + 4 + i * 20, v.vw + 40, v.vh - midY + 30, INK, i ? 0.34 : 0.4);
  }
}

/** What drifts in the air. `front` goes over everybody. */
export function drawAir(c: SkCanvas, r: Realm, v: View, t: number, front: boolean): void {
  const { air } = r.art.land;
  const n = front ? 9 : 16;
  const [w, h] = [v.vw + 60, v.vh + 40];
  for (let i = 0; i < n; i++) {
    const deep = front ? 1.25 : 0.5 + (i % 3) * 0.15;
    const x = mod(i * 137.5 + t * air.vx * (0.7 + (i % 4) * 0.25) - v.left * deep + Math.sin(t * 0.03 + i) * 12, w) - 30;
    const y = mod(i * 71.3 + t * air.vy * (0.7 + (i % 3) * 0.3) + Math.sin(t * 0.041 + i * 2) * 9, h) - 20;
    const s = air.size * (front ? 1.7 : 1) * (i % 3 ? 1 : 1.5);
    const k = air.glow ? 0.45 + 0.5 * Math.abs(Math.sin(t * 0.06 + i * 1.7)) : front ? 0.85 : 0.7;
    rect(c, x, y, s, air.glow || i % 2 ? s : s * 0.5, air.colors[i % air.colors.length], k);
  }
}

const seen = (v: View, x: number, half: number) => x + half > v.left - 20 && x - half < v.left + v.vw + 20;

/** The ground, cut from the side. */
export function drawGround(c: SkCanvas, r: Realm, v: View, w: World): void {
  const { land } = r.art;
  const tall = r.ground.h * LAND_PX;
  for (const s of w.solids) {
    if (s.kind !== 'ground' || s.x1 < v.left - 10 || s.x0 > v.left + v.vw + 10) continue;
    const [x0, x1] = [Math.max(s.x0, v.left - 10), Math.min(s.x1, v.left + v.vw + 10)];
    strip(c, r.ground, x0, x1, -s.y, x0, LAND_PX);
    const rest = v.vh - v.base + s.y - tall;
    if (rest > -2) rect(c, x0, -s.y + tall - 1, x1 - x0, rest + 30, land.bottom);
    // Its sides, only where the next piece leaves them in the air
    const beside = (x: number) => w.solids.some((o) => o !== s && o.kind === 'ground' && o.y >= s.y && o.x0 <= x && o.x1 >= x);
    if (s.x0 > v.left - 10 && !beside(s.x0)) {
      rect(c, s.x0, -s.y + 2, 4, 400, INK);
      rect(c, s.x0 + 4, -s.y + 10, 8, 400, INK, 0.28);
    }
    if (s.x1 < v.left + v.vw + 10 && !beside(s.x1)) {
      rect(c, s.x1 - 4, -s.y + 2, 4, 400, INK);
      rect(c, s.x1 - 9, -s.y + 10, 5, 400, '#ffffff', 0.14);
    }
  }
}

/** Trees and ruins along the way, always the same ones at the same place. */
export function drawDeco(c: SkCanvas, r: Realm, v: View, w: World): void {
  const { sprite: paint } = getPaints();
  const step = 236;
  const n = r.art.land.deco.frames;
  for (let i = Math.floor((v.left - 80) / step); i <= (v.left + v.vw + 80) / step; i++) {
    const x = i * step + hash2(i, 3, 17) * 130;
    if (hash2(i, 5, 17) < 0.2) continue;
    const s = w.solids.find((o) => o.kind === 'ground' && o.x0 < x - 46 && o.x1 > x + 46);
    if (s) sprite(c, r.sheet, `deco${Math.floor(hash2(i, 9, 17) * n) % n}`, x, -s.y + 2, LAND_PX, hash2(i, 7, 17) > 0.5, paint);
  }
}

function drawSolid(c: SkCanvas, r: Realm, s: Solid, t: number): void {
  const { sprite: paint } = getPaints();
  const n = Math.max(1, Math.round((s.x1 - s.x0) / CELL));
  let [dx, dy] = [0, 0];
  if (s.kind === 'weak' && s.at > 0) {
    if (s.at < WEAK_FRAMES) dx = s.at % 4 < 2 ? 2 : -2;
    else dy = (s.at - WEAK_FRAMES) ** 2 * 0.35;
  }
  if (dy > 700) return;
  const name = s.kind === 'weak' ? 'weak0' : 'plat0';
  const f = r.sheet.frames.get(name);
  // The top of the drawing is where they stand
  if (f) for (let i = 0; i < n; i++) sprite(c, r.sheet, name, s.x0 + CELL * (i + 0.5) + dx * (i % 2 ? 1 : -1), -s.y + f.h * LAND_PX + dy + (s.kind === 'weak' && dy > 0 ? (i % 2) * dy * 0.2 : 0), LAND_PX, false, paint);
  if (s.kind === 'weak' && s.at > 0 && dy === 0) for (let i = 0; i < 3; i++) rect(c, s.x0 + mod(i * 41 + t * 3, s.x1 - s.x0), -s.y + 20 + mod(t * 3 + i * 17, 40), 3, 5, '#ffffff', 0.5);
}

function drawThing(c: SkCanvas, r: Realm, v: View, th: Thing, t: number): void {
  const { sprite: paint } = getPaints();
  const pieces = getPieces();
  const shake = th.at < 9 ? (th.at % 4 < 2 ? 3 : -3) : 0;
  const cracked = th.hp < th.maxHp ? 1 : 0;
  const x = th.x;
  const y = -th.y;
  switch (th.kind) {
    case 'rock':
    case 'wall':
      if (th.done) return;
      return sprite(c, r.sheet, `${th.kind}${cracked}`, x + shake, y + 2, LAND_PX, false, paint);
    case 'beam': {
      if (th.done) return;
      const n = Math.max(1, Math.round(th.w / CELL));
      const x0 = x - th.w / 2 + shake;
      for (const k of [x0 + 10, x0 + th.w - 14]) {
        rect(c, k, -v.base - 40, 5, v.base + 40 + y - th.h + 6, INK);
        rect(c, k + 1.5, -v.base - 40, 2, v.base + 40 + y - th.h + 6, '#8a7a86');
      }
      for (let i = 0; i < n; i++) sprite(c, r.sheet, 'beam0', x0 + CELL * (i + 0.5), y, LAND_PX, false, paint);
      return;
    }
    case 'spring':
      return sprite(c, r.sheet, `spring${th.at < 14 ? 1 : 0}`, x, y + 2, LAND_PX, false, paint);
    case 'critter': {
      if (th.done && th.at > 50) return;
      const fly = th.done ? th.at : 0;
      c.save();
      c.translate(x + fly * 5, y + 2 - fly * 9 + fly * fly * 0.42);
      if (fly) c.rotate(fly * 16, 0, -20);
      sprite(c, r.sheet, th.done ? 'critter2' : `critter${Math.floor(t / 9) % 2}`, 0, 0, LAND_PX, th.dir === 1, paint);
      c.restore();
      return;
    }
    case 'spark': {
      if (th.done) return;
      const n = Math.floor(t / 6 + th.x / CELL) % 4;
      return sprite(c, pieces, `spark${n}`, x, y - 12 + Math.sin(t * 0.09 + th.x * 0.02) * 3, 1.9, false, paint);
    }
    case 'heart': {
      if (th.done) return;
      const k = 2.6 + Math.sin(t * 0.12) * 0.25;
      oval(c, x, y - 18, 25, 25, '#ff8fa8', 0.22);
      return sprite(c, pieces, 'heart0', x, y - 18 + Math.sin(t * 0.07) * 4, k, false, paint);
    }
    case 'beacon':
      if (th.done) {
        const k = clamp(th.at / 20, 0, 1);
        rect(c, x - 20, -v.base - 40, 40, v.base + 40 + y - 50, '#fff6c8', 0.16 + 0.3 * (1 - k));
        oval(c, x, y - 74, 46 + Math.sin(t * 0.1) * 5, 46, '#fff2b0', 0.2);
      }
      return sprite(c, r.sheet, `beacon${th.done ? 1 : 0}`, x, y + 2, LAND_PX, false, paint);
    case 'trap':
      if (!th.done) oval(c, x, y - 90, 120, 110, '#fff2b0', 0.1 + 0.06 * Math.sin(t * 0.1));
      return sprite(c, r.sheet, `trap${th.done ? 1 : 0}`, x + shake, y + 2, LAND_PX, false, paint);
    case 'core': {
      const n = th.done ? 3 : cracked && th.hp <= th.maxHp / 2 ? 2 : Math.floor(t / 13) % 2;
      if (!th.done) {
        const k = 1 + Math.sin(t * 0.24) * 0.08;
        oval(c, x, y - 62, 92 * k, 86 * k, r.art.land.air.colors[0], 0.2);
        oval(c, x, y - 62, 66 * k, 62 * k, '#ffffff', 0.2);
      }
      return sprite(c, r.sheet, `core${n}`, x + shake, y + 4, TITAN_PX, false, paint);
    }
  }
}

/** Platforms and everything that stands on the way. */
export function drawThings(c: SkCanvas, r: Realm, v: View, w: World): void {
  for (const s of w.solids) if ((s.kind === 'plat' || s.kind === 'weak') && s.x1 > v.left - 20 && s.x0 < v.left + v.vw + 20) drawSolid(c, r, s, w.frame);
  for (const th of w.things) if (seen(v, th.x, th.w / 2 + 110) && th.after <= w.cores) drawThing(c, r, v, th, w.frame);
}

/** The dust that the scene throws. */
export function drawBits(c: SkCanvas, r: Realm, scene: RunScene): void {
  const pieces = getPieces();
  const { sprite: paint } = getPaints();
  for (const b of scene.bits) {
    const k = b.age / b.life;
    if (b.kind === 'stone') sprite(c, pieces, `stone${Math.floor(b.age / 5) % 3}`, b.x, -b.y, 1.6 * b.size, false, paint);
    else {
      paint.setAlphaf(0.85 * (1 - k * k));
      sprite(c, pieces, `puff${Math.min(4, Math.floor(k * 5))}`, b.x, -b.y, 1.9 * b.size, false, paint);
      paint.setAlphaf(1);
    }
  }
}

/** A big one: a ball of light that opens, needles of light and what it throws. */
function blast(c: SkCanvas, x: number, y: number, size: number, k: number, accent: string): void {
  const r = 78 * size * (1 - (1 - k) ** 3);
  const left = 1 - k;
  oval(c, x, y, r * 1.3, r * 1.3, accent, 0.4 * left);
  if (k < 0.55) oval(c, x, y, r * 0.8 * (1 - k), r * 0.8 * (1 - k), '#ffffff', 0.95);
  for (let i = 0; i < 12; i++) {
    const a = i * 0.524 + size;
    const [ca, sa] = [Math.cos(a), Math.sin(a)];
    const [from, to] = [r * (0.45 + k * 0.6), r * (0.9 + (i % 3) * 0.28)];
    const w = (i % 2 ? 9 : 5) * size * left;
    if (to > from) poly(c, [x + ca * from - sa * w, y + sa * from + ca * w, x + ca * to, y + sa * to, x + ca * from + sa * w, y + sa * from - ca * w], i % 2 ? '#fff2b0' : accent, 0.95 * left);
    const d = r * (1 + (i % 4) * 0.16);
    const s = (i % 3 ? 5 : 8) * Math.min(1.6, size);
    rect(c, x + ca * d - s / 2, y + sa * d * 0.9 + 40 * k * k - s / 2, s, s, i % 2 ? '#ffffff' : accent, left);
  }
}

/** What the race says that happened. */
export function drawBursts(c: SkCanvas, font: SkFont | null | undefined, r: Realm, bursts: Burst[], accent: string): void {
  const pieces = getPieces();
  const { sprite: paint } = getPaints();
  for (const b of bursts) {
    const k = clamp(b.age / Math.max(1, b.life), 0, 1);
    const y = -b.y;
    switch (b.kind) {
      case 'dust':
      case 'splash':
        paint.setAlphaf(1 - k * k);
        sprite(c, pieces, `puff${Math.min(4, Math.floor(k * 5))}`, b.x, y - 6, 2.2 * b.size, false, paint);
        paint.setAlphaf(1);
        break;
      case 'smash':
        for (let i = 0; i < 7; i++) {
          const a = i * 0.9 + 0.3;
          sprite(c, pieces, `stone${i % 3}`, b.x + Math.cos(a) * 70 * k * b.size, y - Math.sin(a) * 46 * k + 90 * k * k, 2 * b.size * (1 - k * 0.5), i % 2 === 0, paint);
        }
        if (b.size > 1.7) blast(c, b.x, y, b.size * 0.6, k, accent);
        else if (k < 0.6) sprite(c, pieces, `crash${Math.min(3, Math.floor(k * 6.6))}`, b.x, y, 1.9 * b.size, false, paint);
        break;
      case 'spark':
      case 'heal':
        for (let i = 0; i < 6; i++) {
          const a = i * 1.05;
          const s = b.kind === 'heal' ? 5 : 4;
          rect(c, b.x + Math.cos(a) * 26 * k * b.size - s / 2, y - 14 - Math.sin(a) * 26 * k * b.size - s / 2, s, s, b.kind === 'heal' ? '#ff8fa8' : i % 2 ? '#fff2b0' : '#ffd23f', 1 - k);
        }
        break;
      case 'hit':
      case 'bang':
        if (b.kind === 'bang') blast(c, b.x, y, b.size, k, accent);
        else sprite(c, pieces, `crash${Math.min(3, Math.floor(k * 4))}`, b.x, y, 1.9 * b.size, false, paint);
        break;
      case 'ring': {
        const p = silhouette(accent);
        p.setAlphaf(1 - k);
        sprite(c, pieces, 'ring0', b.x, y, (1.5 + k * 4) * b.size, false, p);
        break;
      }
      case 'text':
        text(c, font, b.text ?? '', b.x, y - 26 * Math.min(1, k * 2.4), '#ffffff', 0.62 * b.size, 0.5, INK, Math.min(1, (1 - k) * 3));
        break;
    }
  }
}
