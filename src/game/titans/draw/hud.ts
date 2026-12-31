// ============================================================================
// What is written over the race: hearts, the two bars, the way that is left
// with the titan on it, and the big words.
// ============================================================================

import type { SkCanvas, SkFont } from '@shopify/react-native-skia';
import { fusionsOf } from '../../fusions';
import { fighterAt } from '../../mix';
import { getFace, getPaints } from '../../render/assets';
import { clipPoly, picture, poly, rect, sprite, text, textW } from '../../render/draw';
import { auraOf } from '../../sprites/awakening';
import { INVERSE_FIRST, INVERSE_FORM, isFusion } from '../../types';
import { realmOf } from '../realms';
import type { World } from '../types';
import { getHead, getPieces } from './assets';
import type { RunScene } from './scene';
import { DANGER } from './titan';
import { clamp, INK } from './world';

/** Screen pixels covered by the notch. */
export interface Margins {
  left: number;
  right: number;
  top: number;
}

/** The HUD is as big as that of a match, whatever the zoom of the way. */
export function hudScale(viewW: number, viewH: number): number {
  return Math.max(Math.min(viewH / 360, viewW / 660), viewW / 1010);
}

function bar(c: SkCanvas, x: number, y: number, w: number, h: number, share: number, color: string, light: string): void {
  rect(c, x - 2, y - 2, w + 4, h + 4, INK);
  rect(c, x, y, w, h, '#232a4a');
  rect(c, x, y, w * clamp(share, 0, 1), h, color);
  rect(c, x, y, w * clamp(share, 0, 1), Math.max(1, h * 0.3), light, 0.7);
}

export function drawHud(c: SkCanvas, w: World, scene: RunScene, font: SkFont | null | undefined, viewW: number, viewH: number, m: Margins): void {
  const s = hudScale(viewW, viewH);
  const vw = viewW / s;
  const vh = viewH / s;
  const [left, right, top] = [12 + m.left / s, 12 + m.right / s, 12 + m.top / s];
  const r = w.runner;
  const t = w.frame;
  const meta = fighterAt(w.fighter);
  const realm = realmOf(w.titanId);
  const { sprite: paint } = getPaints();
  const pieces = getPieces();
  c.save();
  c.scale(s, s);

  if (scene.hurt > 0) {
    // The edges of the picture bleed
    const k = scene.hurt / 16;
    rect(c, 0, 0, vw, vh, DANGER, 0.12 * k);
    for (let i = 0; i < 3; i++) for (const [x, y, a, b] of [[0, 0, 12 + i * 14, vh], [vw - 12 - i * 14, 0, 12 + i * 14, vh], [0, 0, vw, 6 + i * 8], [0, vh - 6 - i * 8, vw, 6 + i * 8]]) rect(c, x, y, a, b, DANGER, 0.2 * k);
  }

  // Who runs
  const P = 40;
  const shake = scene.hurt > 6 ? (t % 4 < 2 ? 2 : -2) : 0;
  rect(c, left - 2, top - 2, P + 4, P + 4, INK);
  rect(c, left - 1, top - 1, P + 2, P + 2, meta.accent);
  picture(c, getFace(meta.id, 0, false, r.form), left + shake, top, P, P);
  for (let i = 0; i < r.maxHearts; i++) {
    const on = i < r.hearts;
    const last = on && r.hearts === 1;
    paint.setAlphaf(on ? 1 : 0.26);
    sprite(c, pieces, 'heart0', left + P + 16 + i * 21, top + 8, last && t % 20 < 10 ? 2.1 : 1.75, false, paint);
  }
  paint.setAlphaf(1);
  const bx = left + P + 7;
  const full = r.meter >= 100;
  bar(c, bx, top + 21, 112, 7, scene.meter / 100, full ? (t % 12 < 6 ? '#ffd83d' : '#ff9a2e') : '#4fb4ff', '#ffffff');
  text(c, font, '★', bx + 118, top + 29, full && t % 12 < 6 ? '#ffffff' : '#ffd83d', 0.5);
  const [flame, light] = auraOf(meta.id, 0, r.form || 1);
  const ready = r.spirit >= 100;
  bar(c, bx, top + 34, 112, 5, r.form ? r.formLeft / Math.max(1, r.formTotal) : scene.spirit / 100, (ready && t % 12 < 6) || (r.form && r.formLeft < 100 && t % 10 < 5) ? '#ffffff' : flame, light);
  if (r.form && r.form !== 0) bar(c, bx, top + 43, 112, 2, scene.spirit / 100, light, '#ffffff');
  if (ready) text(c, font, 'READY', bx + 118, top + 41, t % 12 < 6 ? '#ffffff' : light, 0.5);
  else if (isFusion(r.form)) text(c, font, 'FUSION', bx + 118, top + 41, light, 0.42);

  // The way
  const wide = Math.min(260, vw - left - right - 2 * 190);
  const x0 = vw / 2 - wide / 2;
  const y = top + 12;
  if (w.act === 'duel' && w.duel) {
    const d = w.duel;
    const long = Math.min(330, vw * 0.42);
    const xr = vw - right - 46;
    const share = clamp(d.hp / d.maxHp, 0, 1);
    text(c, font, realm.name, xr, top + 28, '#ffffff', 0.62, 1, INK);
    rect(c, xr - long - 3, top - 1, long + 6, 17, INK);
    rect(c, xr - long, top + 2, long, 11, '#3a1626');
    rect(c, xr - long * share, top + 2, long * share, 11, share < 0.3 ? '#ff4d4d' : realm.accent);
    rect(c, xr - long * share, top + 2, long * share, 4, '#ffffff', 0.4);
  } else if (w.endless) {
    text(c, font, `${Math.floor(w.metres)} M`, vw / 2, top + 20, '#ffffff', 1.1, 0.5, INK);
  } else if (w.act === 'climb') {
    // The cores that are left, and how close the hand is
    const all = w.cores + w.coresLeft;
    for (let i = 0; i < all; i++) {
      const cx = vw / 2 + (i - (all - 1) / 2) * 30;
      const gone = i < w.cores;
      poly(c, [cx, y - 13, cx + 13, y, cx, y + 13, cx - 13, y], INK);
      poly(c, [cx, y - 9, cx + 9, y, cx, y + 9, cx - 9, y], gone ? '#39406a' : realm.accent);
      if (!gone) poly(c, [cx, y - 5, cx + 5, y, cx, y + 5, cx - 5, y], '#ffffff', 0.6 + 0.4 * Math.sin(t * 0.2 + i));
    }
  } else {
    const at = (x: number) => x0 + wide * clamp(x / Math.max(1, w.length), 0, 1);
    rect(c, x0 - 3, y - 3, wide + 6, 9, INK);
    rect(c, x0, y, wide, 3, '#3b4272');
    rect(c, x0, y, at(w.titan.x) - x0, 3, DANGER);
    for (const th of w.things) if (th.kind === 'beacon') rect(c, at(th.x) - 2, y - 5, 4, 13, th.done ? '#ffe9a8' : '#7a82b4');
    rect(c, x0 + wide - 2, y - 7, 5, 17, '#ffd83d');
    const head = getHead(w.titanId);
    const hw = 30;
    picture(c, head, at(w.titan.x) - hw + 6, y - 17, hw, (hw * head.h) / head.w);
    const face = getFace(meta.id, 0, false, r.form);
    rect(c, at(r.x) - 9, y - 8, 18, 18, INK);
    picture(c, face, at(r.x) - 8, y - 7, 16, 16);
  }

  // Sparks: what is left of the pause button
  const sx = vw - right - 52;
  if (w.act !== 'duel') {
    const pop = scene.took < 8 ? 1 + (8 - scene.took) * 0.05 : 1;
    const label = w.endless ? `${w.sparks}` : `${w.sparks}/${w.sparksTotal}`;
    text(c, font, label, sx, top + 17, '#fff2b0', 0.62 * pop, 1, INK);
    sprite(c, pieces, `spark${Math.floor(t / 7) % 4}`, sx - textW(label, 0.62) - 14, top + 11, 1.25, false, paint);
  }

  // The titan, when it is out of the picture
  if (w.act === 'run' && w.phase === 'go') {
    const gap = r.x - w.titan.x;
    if (gap > 560) {
      const ay = vh * 0.44;
      const lx = left + 6 + Math.sin(t * 0.12) * 3;
      poly(c, [lx, ay, lx + 14, ay - 11, lx + 14, ay + 11], '#ffffff');
      const head = getHead(w.titanId);
      picture(c, head, lx + 18, ay - 20, 40, (40 * head.h) / head.w);
      text(c, font, `${Math.round((gap - 60) / 48)} M`, lx + 20, ay + 32, '#ffffff', 0.5, 0, INK);
    } else if (gap < 250) {
      const k = clamp((250 - gap) / 190, 0, 1) * (0.6 + 0.4 * Math.sin(t * 0.35));
      for (let i = 0; i < 5; i++) rect(c, 0, 0, 14 + i * 16, vh, DANGER, 0.09 * k);
    }
  }
  drawCut(c, w, scene, font, vw);
  drawBanner(c, w, font, vw);
  c.restore();
}

function drawBanner(c: SkCanvas, w: World, font: SkFont | null | undefined, vw: number): void {
  if (w.phase === 'ready') {
    // Three, two, one, only the first time
    if (w.falls > 0 || w.act !== 'run' || w.clock > 0) return;
    const at = w.phaseAt % 33.4;
    text(c, font, `${3 - Math.floor(w.phaseAt / 33.4)}`, vw / 2, 170, '#ffffff', 3.4 * (at < 8 ? 1 + (8 - at) * 0.1 : 1), 0.5, '#c4431f', clamp((33 - at) / 8, 0, 1));
    return;
  }
  if (!w.banner) return;
  const age = w.bannerAt;
  // It leaves by itself once the race goes on
  const out = clamp((66 - age) / 8, 0, 1);
  if (out <= 0) return;
  const size = Math.min(w.banner.length <= 6 ? 2.6 : w.banner.length <= 14 ? 1.6 : 1.1, (vw - 60) / textW(w.banner, 1));
  const pop = age < 7 ? 1 + (7 - age) * 0.13 : 1;
  const y = 118;
  const half = (size * 11 + 12) * clamp(age / 5, 0.1, 1) * out;
  poly(c, [-10, y - half + 7, vw + 10, y - half - 7, vw + 10, y + half - 7, -10, y + half + 7], INK, 0.74);
  poly(c, [-10, y - half + 7, vw + 10, y - half - 7, vw + 10, y - half - 3, -10, y - half + 11], '#ffd83d');
  poly(c, [-10, y + half + 3, vw + 10, y + half - 11, vw + 10, y + half - 7, -10, y + half + 7], '#ffd83d');
  text(c, font, w.banner, vw / 2, y + size * pop * 8, '#ffffff', size * pop, 0.5, '#c4431f', out);
}

const CUT = 30;

/** The band with the face of whoever is about to throw everything, or has just changed. */
function drawCut(c: SkCanvas, w: World, scene: RunScene, font: SkFont | null | undefined, vw: number): void {
  const r = w.runner;
  if (r.action !== 'best' || r.at >= CUT) return;
  const meta = fighterAt(w.fighter);
  const [outer, inner] = r.form ? auraOf(meta.id, 0, r.form) : [meta.accent, '#ffffff'];
  const inn = 1 - Math.pow(1 - clamp(r.at / 8, 0, 1), 3);
  const out = clamp((CUT - r.at) / 5, 0, 1);
  const h = 44 * inn * out;
  if (h < 1) return;
  const y = 104;
  const edge = [-10, y - h + 10, vw + 10, y - h - 10, vw + 10, y + h - 10, -10, y + h + 10];
  c.save();
  clipPoly(c, edge);
  rect(c, 0, 0, vw, 300, '#0d0a24');
  rect(c, 0, 0, vw, 300, outer, 0.4);
  for (let k = 0; k < 13; k++) rect(c, ((k * 137 + r.at * (34 + (k % 4) * 9)) % (vw + 260)) - 130, y - 52 + k * 8, 130, 4, k % 3 ? outer : inner, 0.75);
  picture(c, getFace(meta.id, 0, true, r.form), 30 - (1 - inn) * 260 + r.at, y - 66, 118, 118);
  const label = isFusion(r.form) ? fusionsOf(meta.id)[r.form - INVERSE_FIRST].best : r.form === INVERSE_FORM ? meta.inverseSuper : r.form ? meta.powerSuper : meta.superName;
  const scale = Math.min(1.35, (vw - 200) / textW(label, 1));
  text(c, font, label, 150 + (vw - 180) / 2 + (1 - inn) * 200, y + scale * 8, '#ffe9a8', scale, 0.5, '#a11d1d', out);
  c.restore();
}
