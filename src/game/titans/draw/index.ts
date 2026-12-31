// ============================================================================
// The whole picture: the race, the climb or the last battle, and what is
// written over it.
// ============================================================================

import type { SkCanvas, SkFont } from '@shopify/react-native-skia';
import { fighterAt } from '../../mix';
import { drawFormName, gloom } from '../../render/awakening';
import { paintLater } from '../../render/assets';
import { rect, text, picture } from '../../render/draw';
import { getPortrait } from '../../render/assets';
import { type MatchView } from '../../types';
import { realmOf } from '../realms';
import type { TitanId, World } from '../types';
import { getHead, getRealm, paintRunLater } from './assets';
import { drawClimb, drawClimbBlows } from './climb';
import { drawDuel, duelView } from './duel';
import { drawHud, hudScale, type Margins } from './hud';
import { drawBolt, drawRunner, viewOf } from './runner';
import type { RunScene } from './scene';
import { drawAttacks, drawTitan } from './titan';
import { clamp, drawAir, drawBits, drawBursts, drawDeco, drawGround, drawLand, drawThings, INK } from './world';

export { getHead, prepareRace, prepareRealm } from './assets';
export { RunScene } from './scene';
export type { Margins } from './hud';

/** The body of its fusion, a few milliseconds of each picture, once it is in one of the two halves. */
function paintAhead(w: World): void {
  const r = w.runner;
  if (!r.form) return;
  const f = viewOf(w, 0);
  const other = { ...f, power: 0, inverse: 0, fused: 0, spirit: 0 };
  const m = { phase: 'fight', superFreeze: 0, hitstop: 0, fighters: [f, other] } as unknown as MatchView;
  if (paintLater(m, [0, 0], false, false) === 0) paintRunLater(f.kind, r.form, 3);
}

/** `margins` null: only the picture, with nothing written on it. */
export function drawRace(c: SkCanvas, w: World, scene: RunScene, viewW: number, viewH: number, font: SkFont | null | undefined, margins: Margins | null): void {
  const r = getRealm(w.titanId);
  if (!r) return;
  if (margins) paintAhead(w);
  const accent = realmOf(w.titanId).accent;
  const t = w.frame;
  c.save();
  if (w.act === 'duel') {
    const v = duelView(viewW, viewH);
    c.scale(v.s, v.s);
    drawDuel(c, r, v, w, scene, font, accent);
    drawAir(c, r, v, t, true);
    if (scene.flash > 0) rect(c, 0, 0, v.vw, v.vh, '#ffffff', scene.flash / 11);
  } else {
    const v = scene.view(viewW, viewH, w);
    const climbs = w.act === 'climb';
    c.scale(v.s, v.s);
    if (w.shake > 0) c.translate(Math.sin(t * 2.1) * w.shake * 0.7, Math.cos(t * 2.7) * w.shake * 0.5);
    drawLand(c, r, v, climbs ? 0 : scene.y, climbs ? scene.y * 0.8 : 0);
    drawAir(c, r, v, t, false);
    // Whoever changes turns off the rest of the world
    const dim = gloom({ fighters: [viewOf(w, scene.floor)] } as unknown as MatchView) || (w.runner.action === 'best' && w.runner.at < 30 ? 0.42 : 0);

    c.save();
    c.translate(-v.left, v.base);
    if (climbs) drawClimb(c, r, v, w, scene);
    else {
      drawDeco(c, r, v, w);
      drawGround(c, r, v, w);
      drawTitan(c, r, v, w, scene);
    }
    drawThings(c, r, v, w);
    if (dim > 0) rect(c, v.left - 60, -v.base - 60, v.vw + 120, v.vh + 120, '#07051a', dim);
    if (climbs) drawClimbBlows(c, r, v, w, scene, font);
    else drawAttacks(c, r, v, w, scene, accent);
    drawBits(c, r, scene);
    drawRunner(c, w, scene);
    for (const b of w.bolts) drawBolt(c, w, b);
    drawBursts(c, font, r, w.bursts, accent);
    if (w.runner.form) {
      c.save();
      c.translate(0, -scene.floor - 296);
      drawFormName(c, font, viewOf(w, scene.floor), 0, t, v.left, v.left + v.vw);
      c.restore();
    }
    c.restore();
    drawAir(c, r, v, t, true);
    if (scene.flash > 0) rect(c, -20, -20, v.vw + 40, v.vh + 40, '#ffffff', scene.flash / 12);
  }
  c.restore();
  if (margins) drawHud(c, w, scene, font, viewW, viewH, margins);
}

/** The map while a land is painted: the face of whoever lives there, coming out of the dark. */
export function drawVeil(c: SkCanvas, titan: TitanId, viewW: number, viewH: number, t: number, progress: number): void {
  const accent = realmOf(titan).accent;
  const head = getHead(titan);
  const breath = 1 + Math.sin(t * 0.04) * 0.012;
  const h = viewH * 1.1 * breath;
  const w = (h * head.w) / head.h;
  rect(c, 0, 0, viewW, viewH, '#0d0a1e');
  rect(c, 0, 0, viewW, viewH, accent, 0.16);
  for (let k = 0; k < 12; k++) rect(c, ((k * 173 + t * (1 + (k % 4))) % (viewW + 200)) - 100, (k * 47) % viewH, 90, 2, accent, 0.22);
  picture(c, head, viewW * 0.3 - w / 2, (viewH - h) / 2 + 10, w, h, clamp(t / 20, 0, 1));
  rect(c, 0, viewH - 4, viewW, 4, INK);
  rect(c, 0, viewH - 4, viewW * clamp(progress, 0, 1), 4, accent);
}

/** While everything is painted: who runs, and from whom. */
export function drawIntro(c: SkCanvas, titan: TitanId, fighter: number, viewW: number, viewH: number, font: SkFont | null | undefined, t: number, progress: number, endless: boolean): void {
  const s = hudScale(viewW, viewH);
  const [vw, vh] = [viewW / s, viewH / s];
  const realm = realmOf(titan);
  const meta = fighterAt(fighter);
  const inn = 1 - Math.pow(1 - clamp(t / 18, 0, 1), 3);
  c.save();
  c.scale(s, s);
  rect(c, 0, 0, vw, vh, '#0d0a1e');
  rect(c, 0, 0, vw, vh, realm.accent, 0.2);
  for (let k = 0; k < 24; k++) rect(c, vw - (((k * 173 + t * (9 + (k % 5) * 4)) % (vw + 300)) - 150) - 150, (k * 53) % vh, 150, k % 3 ? 2 : 4, k % 4 ? realm.accent : '#ffffff', 0.25);
  // Its face does not fit
  const head = getHead(titan);
  const big = (vh * 1.16) / head.h;
  const near = 1 + Math.sin(t * 0.05) * 0.012 + Math.min(1, t / 160) * 0.05;
  picture(c, head, -vw * 0.07 - (1 - inn) * 320 - head.w * big * (near - 1) * 0.5, vh * 0.5 - (head.h * big * near) / 2 + 8, head.w * big * near, head.h * big * near);
  const size = vh * 0.56;
  picture(c, getPortrait(meta.id, 0, true), vw - size - 26 + (1 - inn) * 300, vh - 76 - size, size, size, 1, true);
  rect(c, 0, vh - 78, vw, 78, INK, 0.8);
  text(c, font, realm.name, 26, vh - 44, '#ffffff', 1.7, 0, realm.accent);
  text(c, font, realm.title, 26, vh - 22, realm.accent, 0.5, 0);
  text(c, font, meta.name, vw - 26, vh - 48, '#ffffff', 1, 1, meta.accent);
  text(c, font, endless ? 'ENDLESS' : realm.land, vw - 26, vh - 22, '#ffe9a8', 0.5, 1);
  const pop = 1 + Math.max(0, 14 - t) * 0.06;
  text(c, font, 'RUN!', vw * 0.62, vh * 0.3, '#ffd83d', 2.2 * pop, 0.5, '#c4431f');
  rect(c, 0, vh - 4, vw * clamp(progress, 0, 1), 4, '#ffd83d');
  c.restore();
}
