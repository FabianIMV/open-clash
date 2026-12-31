// ============================================================================
// Draws a match: arena with parallax, fighters, effects and the HUD.
// Everything is laid out on a stage 360 units tall that scales evenly to the
// screen; wider screens see more of the arena, taller ones more sky.
// ============================================================================

import type { SkCanvas, SkFont } from '@shopify/react-native-skia';
import { tr } from '../../i18n';
import { fusionOf } from '../fusions';
import { acting, fighterAt, lookAlike, metaOf as metaById, partsOf, pieceOf, summoners, type PureMatch } from '../mix';
import { auraOf } from '../sprites/awakening';
import { FOOT, frameOf, isGone } from '../sprites/fightersArt';
import { FX_FRAMES } from '../sprites/fxArt';
import { FLOOR_H, FLOOR_W, SKY_W, STAGE_H, STAGE_W } from '../sprites/stageArt';
import { formOf, INVERSE_FORM, isBeast, isFusion, LAST_PHASE, NOTES, SHOTS, STAGES, type FighterView, type MatchView, type ProjectileView, type PureView, type SparkView, type StageId } from '../types';
import { drawAura, drawAuraSparks, drawBurst, drawColumn, drawFormName, gloom, isAwake, isFused, isInverse, isLastPhase } from './awakening';
import { aimed, drawAirTrail, drawAwakenedShot, drawMoveBack, drawMoveFront, drawSuperSky, drawFall } from './awakenedMoves';
import { cometLift, drawFusedShotBack } from './fusionMoves';
import { drawCutInCrest, drawUltra, drawUltraShot, drawUltraShotBack } from './ultraMoves';
import { AMBIENCE } from './bosses';
import { drawDuel, drawGiantBars, drawGiantFace, drawGiants, drawGiantsFront, drawGiantShot, giantLabel, isOut } from './giants';
import { getFace, getFx, getPaints, getPortrait, getPose, getSheet, getStage, paintLater, silhouette } from './assets';
import { clipPoly, drawWarning, oval, picture, poly, rect, sprite, text, textW } from './draw';
import { WORLD_W, type MatchScene } from './scene';
import { drawMine, drawRivalEdge, drawRivalShade, MINE, THEIR_NAME, THEIRS } from './twins';

const VIEW_H = 360;
const MIN_VIEW_W = 660;
const GROUND_Y = 296;
const PX = 2; // one painted pixel

export interface HudInfo {
  /** Over the timer: "STAGE 2/6", "WIN STREAK: 3"... */
  label: string;
  /** Screen pixels covered by notches. */
  insetLeft: number;
  insetRight: number;
  insetTop: number;
  training: boolean;
}

const metaOf = (f: FighterView) => metaById(f.kind);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Scale and visible size of the arena for a screen. */
export function viewport(viewW: number, viewH: number): { s: number; vw: number; vh: number } {
  const s = Math.max(Math.min(viewH / VIEW_H, viewW / MIN_VIEW_W), viewW / 1010);
  return { s, vw: viewW / s, vh: viewH / s };
}

// ------------------------------------------------------------------- arena

/** Drifting details, `front` ones go over the fighters. */
function ambience(c: SkCanvas, id: string, t: number, vw: number, cam: number, front: boolean): void {
  const drift = (i: number, speed: number, width: number) => {
    const x = (i * 97.3 + t * speed - cam * (front ? 1.15 : 0.5)) % width;
    return (x < 0 ? x + width : x) - 20;
  };
  const w = vw + 40;
  const own = AMBIENCE[id as StageId];
  if (own) return own(c, t, vw, front, (i, speed) => drift(i, speed, w));
  switch (id) {
    case 'sky_pagoda':
    case 'root_village':
      for (let i = 0; i < (front ? 5 : 9); i++) {
        const y = ((i * 61 + t * (0.5 + (i % 3) * 0.16)) % 300) + Math.sin(t * 0.03 + i) * 8;
        const petal = id === 'sky_pagoda' ? (i % 2 ? '#ffc2d6' : '#ff9dbd') : i % 2 ? '#d3f57f' : '#8ed46a';
        const flip = Math.sin(t * 0.09 + i * 2) > 0;
        rect(c, drift(i, -0.9 - (i % 3) * 0.3, w), y, flip ? 5 : 3, flip ? 3 : 5, petal, 0.9);
      }
      break;
    case 'molten_anvil':
      for (let i = 0; i < (front ? 8 : 16); i++) {
        const life = (t * (0.9 + (i % 4) * 0.3) + i * 43) % 260;
        rect(c, drift(i, Math.sin(i) * 0.4, w) + Math.sin(t * 0.05 + i) * 10, GROUND_Y - life, i % 3 ? 2 : 4, i % 3 ? 2 : 4, life < 90 ? '#fff0a0' : life < 170 ? '#ffb52e' : '#f2541b', 1 - life / 270);
      }
      break;
    case 'cyber_rooftop':
      for (let i = 0; i < (front ? 12 : 26); i++) {
        const y = ((i * 71 + t * (front ? 15 : 10)) % (VIEW_H + 40)) - 30;
        rect(c, drift(i, -2, w), y, front ? 2 : 1, front ? 18 : 11, '#9fdcff', front ? 0.28 : 0.35);
      }
      break;
    case 'coral_harbor':
      if (front) break;
      for (let i = 0; i < 4; i++) {
        const x = drift(i * 3, 0.7, w + 60);
        const y = 70 + i * 17 + Math.sin(t * 0.03 + i) * 7;
        const up = Math.sin(t * 0.16 + i * 2) * 4;
        rect(c, x - 7, y - up, 6, 2, '#ffffff');
        rect(c, x - 2, y, 4, 3, '#ffffff');
        rect(c, x + 1, y - up, 6, 2, '#ffffff');
      }
      break;
    case 'amber_observatory':
      for (let i = 0; i < (front ? 6 : 12); i++) {
        const glow = 0.35 + 0.45 * Math.sin(t * 0.05 + i * 1.7);
        if (glow > 0) rect(c, drift(i, 0.25, w), 60 + ((i * 47) % 210) + Math.sin(t * 0.02 + i) * 12, 2, 2, '#ffe9a8', glow);
      }
      break;
    case 'frozen_carillon':
      for (let i = 0; i < (front ? 12 : 22); i++) {
        const y = ((i * 53 + t * (front ? 1.3 : 0.8) * (1 + (i % 3) * 0.25)) % 330) - 20;
        const s = front && i % 4 === 0 ? 4 : i % 3 ? 2 : 3;
        rect(c, drift(i, -0.7 - (i % 4) * 0.25, w) + Math.sin(t * 0.04 + i) * 9, y, s, s, '#ffffff', front ? 0.85 : 0.7);
      }
      break;
    case 'storm_festival':
      if (!front && t % 380 < 7) rect(c, -20, -200, vw + 40, 700, '#fff6c0', 0.24 * (1 - (t % 380) / 7));
      for (let i = 0; i < (front ? 7 : 10); i++) {
        // Paper that falls from the stalls
        const y = ((i * 67 + t * (0.8 + (i % 3) * 0.2)) % 320) - 10;
        const turn = Math.abs(Math.sin(t * 0.08 + i * 2));
        rect(c, drift(i, Math.sin(i * 5) * 0.8, w), y, 2 + turn * 4, 3, ['#ff5a4a', '#ffd23c', '#4ad0a0', '#ff8ac0'][i % 4], 0.95);
      }
      break;
    case 'mirror_palace':
      for (let i = 0; i < (front ? 7 : 12); i++) {
        const k = Math.sin(t * 0.06 + i * 1.9);
        if (k <= 0) continue;
        const [x, y] = [drift(i, 0.15, w), 46 + ((i * 59) % 220)];
        rect(c, x - 4 * k, y - 0.5, 8 * k + 1, 1, '#ffffff', k);
        rect(c, x - 0.5, y - 4 * k, 1, 8 * k + 1, i % 2 ? '#9ff0e4' : '#ffc0e4', k);
      }
      break;
    case 'moonlit_savanna':
      for (let i = 0; i < (front ? 7 : 13); i++) {
        // Fireflies over the grass
        const k = Math.sin(t * 0.045 + i * 1.9);
        if (k > 0) rect(c, drift(i, Math.sin(i * 3) * 0.3, w) + Math.sin(t * 0.02 + i) * 14, 170 + ((i * 31) % 110) + Math.sin(t * 0.03 + i * 2) * 9, front ? 3 : 2, front ? 3 : 2, i % 3 ? '#fff2a8' : '#c8ff9a', k * 0.9);
      }
      break;
    case 'paper_garden':
      for (let i = 0; i < (front ? 6 : 11); i++) {
        // Petals of paper, and a few that somebody wrote on
        const y = ((i * 59 + t * (0.45 + (i % 3) * 0.14)) % 310) - 6;
        const turn = Math.abs(Math.sin(t * 0.05 + i * 1.7));
        const x = drift(i, -0.6 - (i % 3) * 0.2, w) + Math.sin(t * 0.025 + i) * 16;
        rect(c, x, y, 3 + turn * 5, 4, i % 4 ? '#fff8ea' : '#ff7a5c', 0.92);
        if (i % 4 && turn > 0.5) rect(c, x + 2, y + 1, turn * 3, 1, '#38305f', 0.9);
      }
      break;
    case 'elder_forest':
      for (let i = 0; i < (front ? 6 : 14); i++) {
        const y = ((i * 47 + t * (0.32 + (i % 3) * 0.1)) % 300) + Math.sin(t * 0.03 + i) * 6;
        if (i % 3) rect(c, drift(i, -0.35, w), y, 2, 2, '#ffe9a8', 0.35 + 0.35 * Math.sin(t * 0.05 + i));
        else rect(c, drift(i, -0.7, w) + Math.sin(t * 0.04 + i) * 12, y, 5, 3, i % 2 ? '#ffb347' : '#a8d25a', 0.9);
      }
      break;
    case 'crown_of_noon':
      for (let i = 0; i < (front ? 8 : 16); i++) {
        const life = (t * (0.5 + (i % 4) * 0.16) + i * 37) % 280;
        const s = i % 3 ? 2 : 4;
        rect(c, drift(i, Math.sin(i * 4) * 0.3, w), GROUND_Y - life, s, s, ['#ffffff', '#fff0b0', '#ffc3d4'][i % 3], 0.95 * (1 - life / 290));
      }
      if (!front) {
        // Slow rays that go from one side to the other
        for (let i = 0; i < 3; i++) {
          const x = ((t * 0.35 + i * 330) % (vw + 260)) - 130;
          poly(c, [x, -60, x + 46, -60, x - 60, GROUND_Y, x - 170, GROUND_Y], '#fffbe0', 0.13);
        }
      }
      break;
    case 'edge_of_night':
      for (let i = 0; i < (front ? 8 : 15); i++) {
        // What is left of the day goes up and goes out
        const life = (t * (0.5 + (i % 4) * 0.22) + i * 41) % 290;
        rect(c, drift(i, Math.sin(i * 3) * 0.35, w), GROUND_Y - life, i % 3 ? 2 : 4, i % 3 ? 2 : 4, i % 4 ? '#8d97ea' : '#ffb545', 0.9 * (1 - life / 300));
      }
      if (!front && t % 210 < 26) {
        const k = (t % 210) / 26;
        const x = ((Math.floor(t / 210) * 173) % vw) + k * 150;
        poly(c, [x, 20 + k * 60, x - 46, 4 + k * 60, x, 23 + k * 60], '#ffffff', 1 - k);
      }
      break;
    default:
      for (let i = 0; i < (front ? 7 : 13); i++) {
        const y = GROUND_Y - ((t * 0.6 + i * 37) % 280);
        rect(c, drift(i, Math.sin(i * 3) * 0.3, w), y, 3, 3, i % 3 ? '#b69cff' : '#ff5f86', 0.25 + 0.4 * Math.abs(Math.sin(t * 0.04 + i)));
      }
  }
}

function drawStage(c: SkCanvas, m: MatchView, vw: number, up: number, down: number, cam: number): void {
  const st = getStage(m.stage);
  rect(c, -20, -up - 20, vw + 40, up + 22, st.top);
  for (let x = -20; x < vw + 20; x += SKY_W * PX) picture(c, st.sky, x, 0, SKY_W * PX, STAGE_H * PX);
  const layer = (parallax: number, w: number) => vw / 2 - w + (WORLD_W / 2 - cam) * parallax;
  picture(c, st.far, layer(0.22, STAGE_W), 0, STAGE_W * PX, STAGE_H * PX);
  ambience(c, m.stage, m.frame, vw, cam, false);
  picture(c, st.mid, layer(0.55, STAGE_W), 0, STAGE_W * PX, STAGE_H * PX);
  const y = GROUND_Y - 2;
  picture(c, st.floor, layer(1, FLOOR_W), y, FLOOR_W * PX, FLOOR_H * PX);
  if (down > 0) rect(c, -20, y + FLOOR_H * PX - 1, vw + 40, down + 30, st.bottom);
}

// ---------------------------------------------------------------- fighters

/** `am`: the same match, with each fighter as the part of it that is acting. */
function drawFighter(c: SkCanvas, m: MatchView, am: PureMatch, scene: MatchScene, i: number): void {
  let f = m.fighters[i];
  let actor = am.fighters[i];
  if (isGone(f)) return;
  // The engine has it on the floor; here it still has a bit to fall
  const lift = cometLift(actor);
  if (lift > 0) {
    f = { ...f, y: f.y - lift };
    actor = { ...actor, y: f.y };
  }
  const sheet = getSheet(f.kind, scene.looks[i], formOf(f));
  if (!sheet) {
    // Still being painted: standing still will do
    const p = getPose(f.kind, scene.looks[i], 'idle0', 1);
    const x = f.facing < 0 ? f.x - (p.w - FOOT[0]) * PX : f.x - FOOT[0] * PX;
    picture(c, p, x, f.y - FOOT[1] * PX, p.w * PX, p.h * PX, 1, f.facing < 0);
    return;
  }
  const { sprite: paint } = getPaints();
  const name = frameOf(f, m.frame);
  const flip = f.facing < 0;

  let x = f.x;
  if (m.hitstop > 0 && (f.action === 'hitstun' || f.action === 'knockdown' || f.action === 'block')) x += m.hitstop % 2 ? 3 : -3;

  // Vesper melts into the air halfway through her step
  const melting = actor.kind === 'vesper' && f.action === 'skill' && f.actionFrame > 5 && f.actionFrame < 16;
  const blink = f.invuln > 0 && f.action !== 'super' && f.action !== 'ultra' && f.action !== 'fused' && f.action !== 'skill' && !f.action.startsWith('feral') && f.action !== 'dash' && f.action !== 'power' && f.action !== 'call' && m.frame % 4 < 2;
  drawMoveBack(c, am, actor);
  const [glow, light] = isAwake(f) ? auraOf(f.kind, scene.looks[i], formOf(f)) : [metaOf(f).accent, '#ffffff'];
  drawAirTrail(c, actor, glow, light);
  // Before a giant, a light around says where each one is
  if (m.giants.some(isOut) && !isAwake(f) && !melting) {
    const rim = silhouette('#fff6d8');
    rim.setAlphaf(0.85);
    for (const [dx, dy] of [[-PX, 0], [PX, 0], [0, -PX]]) sprite(c, sheet, name, x + dx, f.y + dy, PX, flip, rim);
  }
  if (!melting) drawAura(c, sheet, name, f, scene.looks[i], x, m.frame);
  const twin = scene.twins && i === 1 && !melting;
  if (twin) drawRivalEdge(c, sheet, name, x, f.y, flip, blink ? 0.55 : 1);
  paint.setAlphaf(melting ? 0.35 : blink ? 0.55 : 1);
  sprite(c, sheet, name, x, f.y, PX, flip, paint);
  paint.setAlphaf(1);
  if (twin) drawRivalShade(c, sheet, name, x, f.y, flip, blink ? 0.55 : 1);

  const tint = (color: string, alpha: number) => {
    const p = silhouette(color);
    p.setAlphaf(alpha);
    sprite(c, sheet, name, x, f.y, PX, flip, p);
  };
  if (f.action === 'power' && f.actionFrame > 11) tint('#ffffff', f.power > 0 ? Math.max(0, 0.9 - (f.actionFrame - 20) * 0.09) : (f.actionFrame - 11) * 0.1);
  else if (f.flash > 0) tint('#ffffff', Math.min(0.9, f.flash * 0.16));
  else if (f.venom > 0 && m.frame % 20 < 9) tint('#7dff5a', 0.34);
  else if (f.armor > 0) tint('#ffb52e', 0.3 + 0.2 * Math.sin(m.frame * 0.9));
  else if (f.action === 'parry' && f.actionFrame <= 10) tint('#8ff2ff', 0.42);
  else if ((f.action === 'super' || f.action === 'ultra' || f.action === 'feral_super' || f.action === 'fused') && m.superFreeze > 0) tint('#fff6b8', 0.25 + 0.2 * Math.sin(m.frame * 0.8));
  else if (melting) tint(metaOf(f).accent, 0.6);
}

function drawShadow(c: SkCanvas, f: FighterView): void {
  if (isGone(f)) return;
  const k = clamp(1 - (GROUND_Y - f.y) / 240, 0.35, 1);
  const wide = f.down ? 44 : 30;
  oval(c, f.x, GROUND_Y + 1, wide * k, 6 * k, '#08081a', 0.42 * k);
}

function drawGhosts(c: SkCanvas, scene: MatchScene): void {
  for (const g of scene.ghosts) {
    // Only the silhouette: the phases have the body of always
    const form = formOf(g.frameOf);
    const sheet = getSheet(g.frameOf.kind, scene.looks[g.who], isBeast(form) || isFusion(form) ? form : 0);
    if (!sheet) continue;
    const p = silhouette(isAwake(g.frameOf) ? auraOf(g.frameOf.kind, scene.looks[g.who], formOf(g.frameOf))[0] : metaOf(g.frameOf).accent);
    p.setAlphaf(0.42 * (1 - g.age / 12));
    sprite(c, sheet, frameOf(g.frameOf, g.clock), g.frameOf.x, g.frameOf.y, PX, g.frameOf.facing < 0, p);
  }
}

// ----------------------------------------------------------------- effects

/** Who threw something: the head, in a Super; if not, the power. */
const thrower = (m: MatchView, p: ProjectileView): PureView => pieceOf(m.fighters[p.owner === 1 ? 1 : 0], p.super ? 'head' : 'power');

function drawProjectile(c: SkCanvas, m: MatchView, p: ProjectileView): void {
  const t = m.frame;
  const by = thrower(m, p);
  if (drawGiantShot(c, summoners(m), p) || drawUltraShot(c, p, by, t)) return;
  let own = false;
  aimed(c, p, () => (own = drawAwakenedShot(c, p, by, t)));
  if (own) return;
  const fx = getFx();
  const { sprite: paint } = getPaints();
  const kind = SHOTS[p.kind] ?? 'orb';
  const n = FX_FRAMES[kind];
  const name = `${kind}${Math.floor(t / 3) % n}`;
  const flip = p.vx < 0;
  if (kind === 'pillar' || kind === 'lava' || kind === 'well') {
    const color = kind === 'pillar' ? '#ffd83d' : kind === 'lava' ? '#ff8a1f' : '#b07bff';
    if (p.age < p.delay) {
      drawWarning(c, p, color, t);
      if (kind !== 'well') return;
    }
    const open = clamp((p.age - (kind === 'well' ? 0 : p.delay)) / (kind === 'well' ? p.delay || 1 : 4), 0.1, 1);
    const close = clamp(p.life / 5, 0, 1);
    if (kind === 'well') {
      paint.setAlphaf(p.age < p.delay ? 0.75 : 1);
      sprite(c, fx, name, p.x, p.y, PX * (0.3 + 0.7 * open) * close, false, paint);
      paint.setAlphaf(1);
    } else sprite(c, fx, name, p.x, GROUND_Y + 4, PX, false, paint, PX * open * close);
    return;
  }
  if (kind === 'shock') {
    sprite(c, fx, name, p.x, GROUND_Y + 4, PX, flip, paint, PX);
    return;
  }
  if (kind === 'blot') {
    // It spreads, waits, and dries at the end
    const open = clamp(p.age / Math.max(1, p.delay), 0.15, 1) * clamp(p.life / 10, 0, 1);
    paint.setAlphaf(p.age < p.delay ? 0.65 : 1);
    sprite(c, fx, `blot${Math.floor(t / 9) % n}`, p.x, GROUND_Y + 9, PX * (0.6 + 0.4 * open), false, paint, PX * 0.86 * open);
    paint.setAlphaf(1);
    return;
  }
  if (kind === 'ice' || kind === 'thunder' || kind === 'mirror' || kind === 'thorn' || kind === 'dawn') {
    const color = kind === 'ice' ? '#8fdcf5' : kind === 'thunder' ? '#fff27a' : kind === 'thorn' ? '#b6ea62' : kind === 'dawn' ? '#ffb02e' : '#d2f2f7';
    if (p.age < p.delay) drawWarning(c, p, color, t);
    if (p.age < p.delay && kind !== 'mirror') return;
    const open = clamp((p.age - (kind === 'mirror' ? 0 : p.delay)) / (kind === 'mirror' ? p.delay || 1 : 3), 0.2, 1);
    const close = clamp(p.life / 5, 0, 1);
    paint.setAlphaf(p.age < p.delay ? 0.6 : 1);
    if (kind === 'ice') sprite(c, fx, name, p.x, GROUND_Y + 4, PX * open, false, paint, PX * close);
    else if (kind === 'thorn') sprite(c, fx, name, p.x, GROUND_Y + 5, ((p.h + 14) / 58) * open, false, paint, ((p.h + 30) / 58) * close);
    else if (kind === 'dawn') sprite(c, fx, name, p.x, GROUND_Y + 4, PX * open, false, paint, PX * 0.86 * close);
    else sprite(c, fx, name, p.x, GROUND_Y + 4, PX, false, paint, PX * open * close);
    paint.setAlphaf(1);
    return;
  }
  if (kind === 'meteor') {
    drawFall(
      c,
      p,
      (y, k, alpha) => {
        paint.setAlphaf(alpha);
        sprite(c, fx, name, p.x, y, PX * k, false, paint);
        paint.setAlphaf(1);
      },
      '#ffb545'
    );
    return;
  }
  if (kind === 'tide') {
    // A big wave with a smaller one behind it
    const dir = flip ? -1 : 1;
    paint.setAlphaf(0.6);
    sprite(c, fx, `tide${(Math.floor(t / 3) + 1) % n}`, p.x - dir * 38, GROUND_Y + 4, PX * 0.7, flip, paint);
    paint.setAlphaf(1);
    sprite(c, fx, name, p.x, GROUND_Y + 4, PX, flip, paint);
    return;
  }
  oval(c, p.x, GROUND_Y + 1, p.w * 0.6, 4, '#08081a', 0.3);
  // The sun of an awakened Solis is a bigger one
  const big = kind === 'orb' ? p.w / 24 : 1;
  if (kind === 'pulse' || kind === 'orb' || kind === 'gear' || kind === 'shard' || kind === 'prism' || kind === 'wave' || kind === 'ray' || kind === 'aurora') {
    paint.setAlphaf(0.3);
    aimed(c, p, () => sprite(c, fx, name, p.x - Math.sign(p.vx) * 13 * big, p.y, PX * 0.8 * big, flip, paint));
    paint.setAlphaf(1);
  }
  aimed(c, p, () => sprite(c, fx, name, p.x, p.y, PX * big, flip, paint));
}

const SPARKS = ['hit', 'heavy', 'block', 'parry', 'dust', 'super', 'counter'];

function drawSpark(c: SkCanvas, m: MatchView, s: SparkView, looks: MatchScene['looks']): void {
  const kind = SPARKS[s.kind] ?? 'hit';
  const n = FX_FRAMES[kind];
  const t = 1 - s.life / Math.max(1, s.maxLife);
  const [a, b] = m.fighters;
  const near = Math.abs(a.x - s.x) < Math.abs(b.x - s.x) ? a : b;
  // The rings of an awakened Super are of its own color, and let the blows be seen
  const by = kind === 'super' ? m.fighters.findIndex((f) => isAwake(f) && (f.action === 'super' || f.action === 'ultra' || f.action === 'feral_super' || f.action === 'fused')) : -1;
  const paint = by < 0 ? getPaints().sprite : silhouette(auraOf(m.fighters[by].kind, looks[by], formOf(m.fighters[by]))[1]);
  paint.setAlphaf(by < 0 ? 1 : 0.6);
  sprite(c, getFx(), `${kind}${Math.min(n - 1, Math.floor(t * n))}`, s.x, kind === 'dust' ? GROUND_Y + 5 : s.y, PX, s.x < near.x, paint);
}

/** "COUNTER", "PARRY!"... over the head of whoever did it. */
function drawNote(c: SkCanvas, font: SkFont | null | undefined, f: FighterView, left: number, right: number): void {
  if (!f.note || f.noteTimer <= 0) return;
  const label = NOTES[f.note] ?? '';
  const color = ['', '#ff8fa8', '#a8f6ff', '#d3f57f', '#ffb347', '#ffd84a', '#ffffff'][f.note] ?? '#ffffff';
  const half = textW(label, 0.5) / 2 + 4;
  const up = f.low || f.down ? 84 : 112;
  text(c, font, label, clamp(f.x, left + half, right - half), f.y - up - Math.min(10, (50 - Math.min(50, f.noteTimer)) * 0.6), color, 0.5, 0.5, '#0a0a18', clamp(f.noteTimer / 10, 0, 1));
}

// -------------------------------------------------------------------- HUD

function drawBars(c: SkCanvas, m: MatchView, scene: MatchScene, font: SkFont | null | undefined, vw: number, left: number, right: number, top: number): void {
  const mid = vw / 2;
  const P = 46; // Portrait
  for (const i of [0, 1]) {
    const f = m.fighters[i];
    const meta = metaOf(f);
    const s = i === 0 ? 1 : -1; // Direction from the edge to the middle
    const edge = i === 0 ? left : vw - right;
    const at = (x: number, w: number) => (i === 0 ? edge + x : edge - x - w);
    const shake = f.flash > 0 ? (m.frame % 2 ? 2 : -2) : 0;

    rect(c, at(0, P) - 2, top - 2, P + 4, P + 4, '#0a0a18');
    rect(c, at(0, P) - 1, top - 1, P + 2, P + 2, scene.twins ? (i ? THEIRS : MINE) : meta.accent);
    picture(c, getFace(f.kind, scene.looks[i], false, formOf(f)), at(0, P) + shake, top, P, P, 1, i === 1);
    if (f.hp <= 0) rect(c, at(0, P), top, P, P, '#0a0a18', 0.55);

    // Life: full next to the timer, empties toward it
    const x = P + 6;
    const w = Math.max(60, (i === 0 ? mid - left : vw - right - mid) - x - 34);
    const hp = clamp(f.hp / f.maxHp, 0, 1);
    const trail = clamp(scene.trail[i] / f.maxHp, 0, 1);
    const low = hp < 0.25;
    const slant = 7;
    const strip = (from: number, to: number, y: number, h: number, color: string, alpha = 1) => {
      if (to - from < 0.2) return;
      const k0 = (slant * (y - top)) / 15;
      const k1 = (slant * (y + h - top)) / 15;
      const X = (v: number) => (i === 0 ? edge + v : edge - v);
      poly(c, [X(from - k0), y, X(to - k0), y, X(to - k1), y + h, X(from - k1), y + h], color, alpha);
    };
    const x0 = x + slant;
    const x1 = x0 + w - slant;
    strip(x0 - 2, x1 + 2, top - 2, 19, '#0a0a18');
    strip(x0, x1, top, 15, '#3a1626');
    const span = x1 - x0;
    strip(x1 - span * trail, x1, top, 15, '#ffe9a8');
    const main = low ? (m.frame % 16 < 8 ? '#ff4d4d' : '#ff8a5c') : hp < 0.5 ? '#ffb52e' : '#3ddc84';
    strip(x1 - span * hp, x1, top, 15, main);
    strip(x1 - span * hp, x1, top, 5, '#ffffff', 0.42);
    strip(x1 - span * hp, x1, top + 11, 4, '#0a0a18', 0.22);

    // Super meter under it, in quarters
    const my = top + 21;
    const mw = Math.min(w * 0.72, 210);
    const full = f.meter >= 100;
    rect(c, at(x - 2, mw + 4), my - 2, mw + 4, 11, '#0a0a18');
    rect(c, at(x, mw), my, mw, 7, '#232a4a');
    const mf = (mw * f.meter) / 100;
    rect(c, at(x, mf), my, mf, 7, full ? (m.frame % 12 < 6 ? '#ffd83d' : '#ff9a2e') : '#4fb4ff');
    rect(c, at(x, mf), my, mf, 2, '#ffffff', 0.5);
    for (let q = 1; q < 4; q++) rect(c, at(x + (mw * q) / 4, 1), my, 1, 7, '#0a0a18', 0.6);
    if (full) text(c, font, 'MAX', at(x, 0) + s * (mw + 8), my + 5, m.frame % 12 < 6 ? '#ffd83d' : '#ffffff', 0.5, i);

    // Spirit gauge, that fills for the next phase; at the last one, the time that is left
    const sy = my + 10;
    const awake = isAwake(f);
    const lasts = f.powerTimer / Math.max(1, f.powerTotal);
    const last = isLastPhase(f);
    const share = last ? lasts : (f.spirit || 0) / 100;
    const ready = !last && share >= 1;
    const sf = mw * clamp(share, 0, 1);
    const [flame, light] = auraOf(f.kind, scene.looks[i], isInverse(f) || isFused(f) ? formOf(f) : last ? LAST_PHASE : f.power + 1);
    rect(c, at(x - 2, mw + 4), sy - 1, mw + 4, 7, '#0a0a18');
    rect(c, at(x, mw), sy, mw, 4, '#232a4a');
    rect(c, at(x, sf), sy, sf, 4, (ready || (last && f.powerTimer < 120)) && m.frame % 12 < 6 ? '#ffffff' : flame);
    rect(c, at(x, sf), sy, sf, 1, light, 0.8);
    if (awake && !last) {
      // The others also show their time, on a line of its own
      const tf = mw * lasts;
      rect(c, at(x - 2, mw + 4), sy + 5, mw + 4, 4, '#0a0a18');
      rect(c, at(x, tf), sy + 6, tf, 2, f.powerTimer < 120 && m.frame % 12 < 6 ? '#ffffff' : auraOf(f.kind, scene.looks[i], formOf(f))[0]);
    }
    if (awake || ready) text(c, font, ready ? 'READY' : isFused(f) ? 'FUSION' : `LV ${f.power}`, at(x, 0) + s * (mw + 8), sy + (full ? 9 : 5), ready && m.frame % 12 < 6 ? '#ffffff' : light, isFused(f) && !ready ? 0.42 : 0.5, i);

    // A rival that came as a beast is called what it is
    text(c, font, scene.wild && i === 1 ? tr(meta.inverseName).toUpperCase() : meta.name, at(x, 0), my + (awake && !last ? 29 : 26), scene.twins ? (i ? THEIR_NAME : MINE) : '#ffffff', 0.5, i);
    // Rounds won
    for (let r = 0; r < 2; r++) {
      const px = at(x + w - 12 - r * 15, 10);
      rect(c, px - 1, my - 1, 12, 12, '#0a0a18');
      rect(c, px + 1, my + 1, 8, 8, f.wins > r ? '#ffd83d' : '#39406a');
      if (f.wins > r) rect(c, px + 1, my + 1, 8, 3, '#fff6b8');
    }
  }
}

function drawCombo(c: SkCanvas, scene: MatchScene, font: SkFont | null | undefined, vw: number, left: number, right: number, top: number): void {
  // The combo of a side is what the other one is taking
  for (const i of [0, 1]) {
    const k = scene.combo[1 - i];
    if (k.hits < 2 || k.age > 60) continue;
    const alpha = clamp((60 - k.age) / 14, 0, 1);
    const pop = k.age < 6 ? 1 + (6 - k.age) * 0.09 : 1;
    const x = i === 0 ? left + 4 : vw - right - 4;
    const color = k.hits >= 8 ? '#ff5f86' : k.hits >= 5 ? '#ff9a2e' : '#ffd83d';
    text(c, font, `${k.hits} HITS`, x, top + 84, color, pop, i, '#0a0a18', alpha);
    text(c, font, `${k.dmg} DMG`, x, top + 98, '#ffffff', 0.5, i, '#0a0a18', alpha);
  }
}

function drawBanner(c: SkCanvas, m: MatchView, scene: MatchScene, font: SkFont | null | undefined, vw: number): void {
  if (!m.banner) return;
  const age = scene.bannerAge;
  const big = m.banner.length <= 7 ? 2.5 : m.banner.length <= 13 ? 1.75 : 1.25;
  const size = Math.min(big, (vw - 60) / textW(m.banner, 1));
  const pop = age < 7 ? 1 + (7 - age) * 0.13 : 1;
  const y = 122;
  const hot = m.banner.includes('K.O.');
  const half = (size * 11 + 13) * clamp(age / 5, 0.1, 1);
  poly(c, [-10, y - half + 7, vw + 10, y - half - 7, vw + 10, y + half - 7, -10, y + half + 7], '#0a0a18', 0.78);
  poly(c, [-10, y - half + 7, vw + 10, y - half - 7, vw + 10, y - half - 3, -10, y - half + 11], hot ? '#ff4d4d' : '#ffd83d');
  poly(c, [-10, y + half + 3, vw + 10, y + half - 11, vw + 10, y + half - 7, -10, y + half + 7], hot ? '#ff4d4d' : '#ffd83d');
  text(c, font, m.banner, vw / 2, y + size * pop * 8, hot ? '#ffe9a8' : '#ffffff', size * pop, 0.5, hot ? '#a11d1d' : '#c4431f');
}

const slideOf = (inn: number) => (1 - inn) * 260;

/** The band with the portrait that crosses the screen before a super. */
function drawCutIn(c: SkCanvas, m: MatchView, scene: MatchScene, font: SkFont | null | undefined, vw: number): void {
  const i = m.superOwner === 1 ? 1 : 0;
  const f = m.fighters[i];
  const meta = metaOf(f);
  const awake = isAwake(f);
  const [outer, inner] = awake ? auraOf(f.kind, scene.looks[i], formOf(f)) : [meta.accent, '#ffffff'];
  const t = scene.superAge;
  const inn = 1 - Math.pow(1 - clamp(t / 9, 0, 1), 3);
  const out = clamp((m.superFreeze - 1) / 5, 0, 1);
  const h = 58 * inn * out;
  if (h < 1) return;
  const y = 128;
  const band = [-10, y - h + 12, vw + 10, y - h - 12, vw + 10, y + h - 12, -10, y + h + 12];
  c.save();
  clipPoly(c, band);
  rect(c, 0, 0, vw, 300, '#0d0a24');
  if (awake) rect(c, 0, 0, vw, 300, outer, 0.45);
  const giant = giantLabel(summoners(m));
  if (f.action === 'ultra' || f.action === 'feral_super' || f.action === 'fused') drawCutInCrest(c, pieceOf(f, 'head'), i === 0 ? 109 : vw - 109, y, t);
  for (let k = 0; k < 16; k++) {
    const x = ((k * 137 + t * (34 + (k % 4) * 9)) % (vw + 260)) - 130;
    rect(c, i === 0 ? x : vw - x - 130, y - 62 + k * 8, 130, awake ? 5 : 3, k % 3 ? outer : inner, awake ? 0.9 : 0.6);
  }
  if (giant) drawGiantFace(c, partsOf(f.kind).power, i === 0 ? vw - 120 + slideOf(inn) : 120 - slideOf(inn), y, i === 0, t);
  const size = 150;
  const slide = (1 - inn) * 260 - t * 0.8;
  const px = i === 0 ? 34 - slide : vw - 34 - size + slide;
  picture(c, getFace(f.kind, scene.looks[i], true, formOf(f)), px, y - 84, size, size, 1, i === 1);
  const ultra = f.action === 'ultra';
  const label = tr(giant ?? (f.action === 'fused' ? fusionOf(partsOf(f.kind).head, formOf(f)).best : f.action === 'feral_super' ? meta.inverseSuper : ultra ? meta.ultraName : awake ? meta.powerSuper : meta.superName)).toUpperCase();
  const room = vw - size - (giant ? 290 : ultra || f.action === 'fused' ? 118 : 70);
  const scale = Math.min(1.5, room / textW(label, 1));
  const tx = i === 0 ? size + (f.action === 'fused' && !giant ? 72 : 48) + room / 2 : (giant ? 242 : 22) + room / 2;
  text(c, font, label, tx + (i === 0 ? 1 : -1) * (1 - inn) * 200, y + scale * 8, '#ffe9a8', scale, 0.5, awake ? '#0d0a24' : '#a11d1d', out);
  c.restore();
  poly(c, [band[0], band[1], band[2], band[3], band[2], band[3] + 4, band[0], band[1] + 4], '#ffffff');
  poly(c, [band[6], band[7], band[4], band[5], band[4], band[5] - 4, band[6], band[7] - 4], '#ffffff');
}

function drawHud(c: SkCanvas, m: MatchView, scene: MatchScene, font: SkFont | null | undefined, vw: number, vh: number, info: HudInfo, s: number): void {
  const left = 12 + info.insetLeft / s;
  const right = 12 + info.insetRight / s;
  const top = 12 + info.insetTop / s;
  drawBars(c, m, scene, font, vw, left, right, top);

  // Timer
  const mid = vw / 2;
  rect(c, mid - 26, top - 5, 52, 34, '#0a0a18');
  rect(c, mid - 24, top - 3, 48, 30, '#2a2f55');
  rect(c, mid - 24, top - 3, 48, 3, '#6a74b8');
  const urgent = m.timerSec <= 10 && !info.training;
  text(c, font, info.training ? '--' : String(m.timerSec).padStart(2, '0'), mid + 1, top + 24, urgent && m.frame % 30 < 15 ? '#ff6b6b' : '#ffe9a8', 1.25, 0.5);
  if (info.label) text(c, font, info.label, mid, top + 41, '#ffffff', 0.5, 0.5);

  drawCombo(c, scene, font, vw, left, right, top);
  drawDuel(c, summoners(m), font, vw, vh, top, true);
}

// ------------------------------------------------------------------- match

export function drawMatch(c: SkCanvas, m: MatchView, scene: MatchScene, viewW: number, viewH: number, font: SkFont | null | undefined, info: HudInfo | null): void {
  paintLater(m, scene.looks, info !== null, scene.wild);
  const { s, vw, vh } = viewport(viewW, viewH);
  const extra = vh - VIEW_H;
  const up = Math.max(0, extra * 0.55);
  const down = Math.max(0, extra - up);
  const half = vw / 2;
  const cam = vw >= WORLD_W ? WORLD_W / 2 : clamp(scene.camX, half, WORLD_W - half);

  c.save();
  c.scale(s, s);
  c.save();
  c.translate(0, up);
  if (scene.zoom > 1.002) {
    // Get closer without showing what is past the walls
    const zx = clamp(scene.zoomX - cam + half, 0, vw);
    c.translate(zx, 316);
    c.scale(scene.zoom, scene.zoom);
    c.translate(-zx, -316);
  }
  if (m.shake > 0) c.translate(Math.sin(m.frame * 2.1) * m.shake * 0.8, Math.cos(m.frame * 2.7) * m.shake * 0.5);

  drawStage(c, m, vw, up, down, cam);
  if (m.superFreeze > 0) rect(c, -60, -up - 60, vw + 120, vh + 120, '#07051a', 0.62 * clamp(scene.superAge / 5, 0, 1));

  const dim = gloom(m);
  if (dim > 0) rect(c, -60, -up - 60, vw + 120, vh + 120, '#07051a', dim);

  c.save();
  c.translate(half - cam, 0);
  const am = acting(m);
  const gm = summoners(m);
  drawSuperSky(c, am, scene.looks, cam - half - 60, cam + half + 60, -up - 60);
  m.fighters.forEach((f, i) => drawColumn(c, f, scene.looks[i], m.frame, -up - 60));
  drawGiants(c, gm, scene.giants);
  for (const f of m.fighters) drawShadow(c, f);
  drawGhosts(c, scene);
  const wells = m.projectiles.filter((p) => SHOTS[p.kind] === 'well');
  m.projectiles.forEach((p) => {
    const by = thrower(m, p);
    drawUltraShotBack(c, p, by, m.frame);
    drawFusedShotBack(c, p, by, m.frame);
  });
  for (const p of wells) drawProjectile(c, m, p);
  // Whoever attacks goes in front
  const passive = ['hitstun', 'knockdown', 'thrown', 'block', 'defeat', 'idle', 'crouch', 'stagger'];
  const first = passive.includes(m.fighters[0].action) && !passive.includes(m.fighters[1].action) ? 0 : 1;
  drawFighter(c, m, am, scene, first);
  drawFighter(c, m, am, scene, 1 - first);
  for (const f of am.fighters) {
    drawMoveFront(c, am, f);
    drawUltra(c, am, f);
  }
  m.fighters.forEach((f, i) => {
    drawAuraSparks(c, f, scene.looks[i], m.frame);
    drawBurst(c, f, scene.looks[i], m.frame);
  });
  drawGiantsFront(c, gm, scene.giants);
  for (const p of m.projectiles) if (!wells.includes(p)) drawProjectile(c, m, p);
  for (const sp of m.sparks) drawSpark(c, m, sp, scene.looks);
  // What the zoom leaves on screen
  const at = clamp(scene.zoomX - cam + half, 0, vw);
  const seenL = cam - half + at - at / scene.zoom;
  const seenR = cam - half + at + (vw - at) / scene.zoom;
  if (info) drawGiantBars(c, gm);
  for (const f of m.fighters) drawNote(c, font, f, seenL, seenR);
  m.fighters.forEach((f, i) => drawFormName(c, font, f, scene.looks[i], m.frame, seenL, seenR));
  if (scene.twins && info && m.superFreeze === 0 && m.phase !== 'match_end') {
    const mine = m.fighters[0];
    // The head of each form is at its own height, and what the zoom leaves on screen ends under the bars
    const tall = getSheet(mine.kind, scene.looks[0], formOf(mine))?.frames.get('idle0')?.ay ?? FOOT[1];
    const under = (62 + info.insetTop / s - up - 316) / scene.zoom + 316;
    drawMine(c, font, mine, tall * PX * (mine.down ? 0.5 : mine.low ? 0.8 : 1), m.frame, seenL, seenR, under);
  }
  c.restore();
  ambience(c, m.stage, m.frame, vw, cam, true);
  c.restore();

  if (scene.flash > 0) rect(c, 0, 0, vw, vh, '#ffffff', scene.flash / 11);
  if (info) {
    c.save();
    c.translate(0, up * 0.8);
    if (m.superFreeze > 0) drawCutIn(c, m, scene, font, vw);
    drawBanner(c, m, scene, font, vw);
    c.restore();
    drawHud(c, m, scene, font, vw, vh, info, s);
  }
  c.restore();
}

// ------------------------------------------------------------------ versus

/** Both fighters face to face while their sprites are painted. */
export function drawVersus(
  c: SkCanvas,
  a: number,
  b: number,
  stage: number,
  label: string,
  viewW: number,
  viewH: number,
  font: SkFont | null | undefined,
  t: number,
  progress: number,
  /** The rival comes in its inverse form. */
  wild = false
): void {
  const { s, vw, vh } = viewport(viewW, viewH);
  const [fa, fb, st] = [fighterAt(a), fighterAt(b), STAGES[stage]];
  const same = lookAlike(fa.id, fb.id);
  const inn = 1 - Math.pow(1 - clamp(t / 16, 0, 1), 3);
  const lean = 46;
  const mid = vw / 2;
  c.save();
  c.scale(s, s);
  rect(c, 0, 0, vw, vh, '#0a0a18');
  for (const i of [0, 1]) {
    const meta = i === 0 ? fa : fb;
    // The same fighter twice: each side says whose it is
    const tone = a !== b ? meta.accent : i ? THEIRS : MINE;
    const slide = (1 - inn) * vw * 0.6 * (i === 0 ? -1 : 1);
    c.save();
    c.translate(slide, 0);
    const side = i === 0 ? [0, 0, mid + lean - 4, 0, mid - lean - 4, vh, 0, vh] : [mid + lean + 4, 0, vw, 0, vw, vh, mid - lean + 4, vh];
    clipPoly(c, side);
    rect(c, 0, 0, vw, vh, '#14122e');
    rect(c, 0, 0, vw, vh, tone, 0.42);
    for (let k = 0; k < 22; k++) {
      const x = ((k * 173 + t * (9 + (k % 5) * 4)) % (vw + 300)) - 150;
      rect(c, i === 0 ? x : vw - x, (k * 53) % vh, 150, k % 3 ? 2 : 4, k % 4 ? tone : '#ffffff', 0.4);
    }
    const size = Math.min(vh * 0.72, mid * 0.86);
    const cx = i === 0 ? mid * 0.44 : vw - mid * 0.44;
    picture(c, getPortrait(meta.id, i === 1 && same ? 1 : 0, true, i === 1 && wild ? INVERSE_FORM : 0), cx - size / 2, vh * 0.5 - size * 0.56, size, size, 1, i === 1);
    rect(c, 0, vh - 84, vw, 84, '#0a0a18', 0.72);
    text(c, font, meta.name, cx, vh - 48, '#ffffff', 1.5, 0.5, tone);
    text(c, font, i === 1 && wild ? meta.inverseName : meta.title, cx, vh - 28, tone, 0.5, 0.5);
    if (same) text(c, font, i ? 'RIVAL' : 'YOU', cx, vh - 76, i ? THEIR_NAME : MINE, 0.5, 0.5);
    c.restore();
  }
  const pop = t < 22 ? clamp((t - 10) / 6, 0, 1) * (1 + Math.max(0, 22 - t) * 0.08) : 1;
  if (pop > 0) text(c, font, 'VS', mid + 2, vh * 0.5 + 20 * pop, '#ffd83d', 2.75 * pop, 0.5, '#c4431f');
  if (label) text(c, font, label, mid, 30, '#ffffff', 0.75, 0.5);
  text(c, font, st.name, mid, vh - 12, '#ffe9a8', 0.5, 0.5);
  rect(c, 0, vh - 4, vw * clamp(progress, 0, 1), 4, '#ffd83d');
  c.restore();
}
