// ============================================================================
// 60 FPS Skia fighting arena renderer: parallax stages, pixel-art fighters,
// projectiles, impact sparks, super freeze spotlight, and arcade fighting HUD.
// Logical viewport is 780x360 scaled cleanly to any landscape screen.
// ============================================================================

import { PaintStyle, Skia, type SkCanvas, type SkFont, type SkPaint } from '@shopify/react-native-skia';
import { tr } from '../../i18n';
import { FIGHTERS, STAGES, type FighterView, type MatchView, type StageMeta } from '../types';
import { getRenderAssets } from './assets';
import type { PoseName } from '../sprites/fightersArt';

export const LOGICAL_W = 780;
export const LOGICAL_H = 360;
const GROUND_Y = 296;

let fill: SkPaint;
let stroke: SkPaint;
let ready = false;

function initPaints(): void {
  if (ready) return;
  fill = Skia.Paint();
  fill.setStyle(PaintStyle.Fill);
  fill.setAntiAlias(false);
  stroke = Skia.Paint();
  stroke.setStyle(PaintStyle.Stroke);
  stroke.setAntiAlias(true);
  ready = true;
}

const colorCache = new Map<string, Float32Array>();
function col(hexStr: string): Float32Array {
  let c = colorCache.get(hexStr);
  if (!c) {
    c = Skia.Color(hexStr);
    colorCache.set(hexStr, c);
  }
  return c;
}

function rect(c: SkCanvas, x: number, y: number, w: number, h: number, hexStr: string, alpha = 1): void {
  fill.setColor(col(hexStr));
  fill.setAlphaf(alpha);
  c.drawRect(Skia.XYWHRect(x, y, w, h), fill);
  fill.setAlphaf(1);
}

function circle(c: SkCanvas, x: number, y: number, r: number, hexStr: string, alpha = 1): void {
  fill.setColor(col(hexStr));
  fill.setAlphaf(alpha);
  c.drawCircle(x, y, r, fill);
  fill.setAlphaf(1);
}

function drawText(
  c: SkCanvas,
  font: SkFont | null | undefined,
  txt: string,
  x: number,
  y: number,
  hexStr: string,
  scale = 0.7,
  shadow = true
): void {
  if (!font || !txt) return;
  const s = tr(txt);
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  if (shadow) {
    fill.setColor(col('#06070f'));
    c.drawText(s, 2, 2, fill, font);
  }
  fill.setColor(col(hexStr));
  c.drawText(s, 0, 0, fill, font);
  c.restore();
}

function textW(font: SkFont | null | undefined, txt: string, scale = 0.7): number {
  if (!font || !txt) return 0;
  return font.measureText(tr(txt)).width * scale;
}

function poseForFighter(f: FighterView, frame: number): PoseName {
  switch (f.action) {
    case 'walk':
      return Math.floor(frame / 8) % 2 === 0 ? 'walk0' : 'walk1';
    case 'crouch':
      return 'crouch';
    case 'jump':
    case 'dash':
      return 'jump';
    case 'block':
    case 'parry':
      return 'block';
    case 'light':
      return 'light';
    case 'heavy':
      return 'heavy';
    case 'special':
      return 'special';
    case 'super':
      return 'super';
    case 'hitstun':
      return 'hit';
    case 'knockdown':
    case 'defeat':
      return 'ko';
    case 'victory':
      return 'win';
    default:
      return Math.floor(frame / 18) % 2 === 0 ? 'idle0' : 'idle1';
  }
}

function drawStage(c: SkCanvas, stage: StageMeta, frame: number, camX: number): void {
  const a = getRenderAssets();
  const bands = stage.sky;
  const bandH = Math.ceil((GROUND_Y + 4) / bands.length);
  for (let i = 0; i < bands.length; i++) {
    rect(c, 0, i * bandH, LOGICAL_W, bandH + 1, bands[i]);
  }

  // Signature celestial / atmospheric centerpiece per stage
  if (stage.id === 'sky_pagoda') {
    circle(c, 580 - camX * 0.05, 86, 44, '#fef9c3', 0.25);
    circle(c, 580 - camX * 0.05, 86, 26, '#fffbeb');
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 220 + frame * 0.22 - camX * 0.1) % (LOGICAL_W + 120)) - 60;
      rect(c, cx, 56 + (i % 2) * 34, 72, 14, '#ffffff', 0.55);
      rect(c, cx + 14, 48 + (i % 2) * 34, 42, 10, '#ffffff', 0.65);
    }
  } else if (stage.id === 'molten_anvil') {
    // Rising furnace embers
    for (let i = 0; i < 18; i++) {
      const ex = (i * 47 + Math.sin(frame * 0.04 + i) * 16) % LOGICAL_W;
      const ey = GROUND_Y - ((frame * (1 + (i % 3) * 0.4) + i * 33) % 220);
      rect(c, ex, ey, 3, 3, i % 2 === 0 ? '#fde047' : '#fb923c', 0.85);
    }
  } else if (stage.id === 'cyber_rooftop') {
    // Giant neon moon + rain streaks
    circle(c, 390 - camX * 0.06, 94, 48, '#e879f9', 0.22);
    circle(c, 390 - camX * 0.06, 94, 32, '#f5d0fe', 0.85);
    for (let i = 0; i < 24; i++) {
      const rx = (i * 37 + frame * 2) % LOGICAL_W;
      const ry = (i * 53 + frame * 9) % GROUND_Y;
      rect(c, rx, ry, 1.5, 11, '#22d3ee', 0.35);
    }
  } else if (stage.id === 'coral_harbor') {
    circle(c, 190 - camX * 0.05, 82, 34, '#fef08a');
    for (let i = 0; i < 3; i++) {
      const gx = ((i * 260 + frame * 0.4) % (LOGICAL_W + 80)) - 40;
      rect(c, gx, 64 + i * 18, 12, 2, '#ffffff');
    }
  } else if (stage.id === 'amber_observatory') {
    // Rotating golden astrolabe ring
    const ox = 390 - camX * 0.08;
    const oy = 112;
    stroke.setColor(col('#facc15'));
    stroke.setStrokeWidth(2);
    stroke.setAlphaf(0.45);
    c.drawCircle(ox, oy, 64, stroke);
    c.drawCircle(ox, oy, 44, stroke);
    const a1 = frame * 0.012;
    circle(c, ox + Math.cos(a1) * 64, oy + Math.sin(a1) * 64, 5, '#fef08a');
    circle(c, ox + Math.cos(-a1 * 1.6) * 44, oy + Math.sin(-a1 * 1.6) * 44, 4, '#38bdf8');
    stroke.setAlphaf(1);
  } else {
    // Clockwork Sanctum pulsing arcane halo
    const cx = 390 - camX * 0.06;
    circle(c, cx, 128, 72 + Math.sin(frame * 0.06) * 5, '#7c3aed', 0.18);
    stroke.setColor(col('#f43f5e'));
    stroke.setStrokeWidth(2);
    stroke.setAlphaf(0.45);
    c.drawCircle(cx, 128, 56, stroke);
    stroke.setAlphaf(1);
  }

  // Pixel-art midground backdrop scaled 2x with subtle parallax
  const layer = a.bg.get(`bg_${stage.id}`);
  if (layer) {
    const scale = 2;
    const drawW = layer.w * scale;
    const drawH = layer.h * scale;
    const offX = -(((camX * 0.25) % drawW) + drawW) % drawW;
    for (let x = offX - drawW; x < LOGICAL_W + drawW; x += drawW) {
      c.drawImageRectOptions(
        layer.image,
        Skia.XYWHRect(0, 0, layer.w, layer.h),
        Skia.XYWHRect(Math.round(x), GROUND_Y - drawH, drawW, drawH),
        a.sampling.filter,
        a.sampling.mipmap,
        a.spritePaint
      );
    }
  }

  // Arena floor with perspective pixel tiles
  rect(c, 0, GROUND_Y, LOGICAL_W, 5, stage.floorTrim);
  rect(c, 0, GROUND_Y + 5, LOGICAL_W, 10, stage.floorTop);
  rect(c, 0, GROUND_Y + 15, LOGICAL_W, LOGICAL_H - GROUND_Y - 15, stage.floorBody);
  for (let i = -2; i < 20; i++) {
    const tx = i * 48 - ((camX * 0.6) % 48);
    rect(c, tx, GROUND_Y + 5, 2, 10, stage.floorBody, 0.45);
    rect(c, tx - 6, GROUND_Y + 15, 2, 50, '#000000', 0.2);
  }
}

function drawFighter(c: SkCanvas, f: FighterView, frame: number): void {
  const a = getRenderAssets();
  const pose = poseForFighter(f, frame);
  const mirror = f.facing < 0 ? '_l' : '';
  const fr = a.frames.get(`f_${f.kind}_${pose}${mirror}`) ?? a.frames.get(`f_${f.kind}_idle0${mirror}`);
  if (!fr) return;

  // Ground contact shadow
  const airRatio = Math.max(0.35, 1 - (GROUND_Y - f.y) / 220);
  fill.setColor(col('#000000'));
  fill.setAlphaf(0.42 * airRatio);
  c.drawOval(Skia.XYWHRect(f.x - 28 * airRatio, GROUND_Y - 3, 56 * airRatio, 10), fill);
  fill.setAlphaf(1);

  // Parry / Invuln / Super aura ring
  if (f.action === 'parry') {
    stroke.setColor(col('#38bdf8'));
    stroke.setStrokeWidth(3);
    c.drawCircle(f.x, f.y - 44, 42, stroke);
  } else if (f.action === 'super') {
    circle(c, f.x, f.y - 44, 48, '#fde047', 0.25);
  }

  const scale = 3;
  const dw = fr.w * scale;
  const dh = fr.h * scale;
  // Center horizontally around fighter torso (sprite center x=17..26 depending on facing)
  const dx = Math.round(f.x - (f.facing > 0 ? 17 * scale : (fr.w - 17) * scale));
  const dy = Math.round(f.y - 31 * scale);

  if (f.invuln > 0 && Math.floor(frame / 2) % 2 === 0 && f.action !== 'super') {
    a.spritePaint.setAlphaf(0.6);
  } else {
    a.spritePaint.setAlphaf(1);
  }
  c.drawImageRectOptions(
    a.atlas,
    fr.src,
    Skia.XYWHRect(dx, dy, dw, dh),
    a.sampling.filter,
    a.sampling.mipmap,
    a.spritePaint
  );
  a.spritePaint.setAlphaf(1);

  // Bright white hit-flash silhouette overlay
  if (f.flash > 0 && f.flash % 2 === 0) {
    circle(c, f.x, f.y - 44, 24, '#ffffff', 0.45);
  }
}

function drawHud(c: SkCanvas, m: MatchView, font: SkFont | null | undefined, trailHp: [number, number]): void {
  const f0 = m.fighters[0];
  const f1 = m.fighters[1];
  const meta0 = FIGHTERS.find((x) => x.id === f0.kind) ?? FIGHTERS[0];
  const meta1 = FIGHTERS.find((x) => x.id === f1.kind) ?? FIGHTERS[1];
  const a = getRenderAssets();

  // Top bar frame
  const barW = 286;
  const barH = 18;
  const topY = 18;

  // Portraits
  const p0 = a.frames.get(`portrait_${f0.kind}`);
  if (p0) {
    c.drawImageRectOptions(a.atlas, p0.src, Skia.XYWHRect(14, 12, 42, 42), a.sampling.filter, a.sampling.mipmap, a.spritePaint);
  }
  const p1 = a.frames.get(`portrait_${f1.kind}`);
  if (p1) {
    c.drawImageRectOptions(a.atlas, p1.src, Skia.XYWHRect(LOGICAL_W - 56, 12, 42, 42), a.sampling.filter, a.sampling.mipmap, a.spritePaint);
  }

  // P1 HP bar (drains right-to-left toward center? Standard arcade drains toward center!)
  const p1X = 62;
  rect(c, p1X - 2, topY - 2, barW + 4, barH + 4, '#090b16');
  rect(c, p1X, topY, barW, barH, '#2a121b');
  const t0Ratio = Math.max(0, Math.min(1, trailHp[0] / Math.max(1, f0.maxHp)));
  const h0Ratio = Math.max(0, Math.min(1, f0.hp / Math.max(1, f0.maxHp)));
  rect(c, p1X + barW * (1 - t0Ratio), topY, barW * t0Ratio, barH, '#ef4444');
  rect(c, p1X + barW * (1 - h0Ratio), topY, barW * h0Ratio, barH, h0Ratio < 0.25 ? '#f97316' : '#22c55e');
  rect(c, p1X + barW * (1 - h0Ratio), topY, barW * h0Ratio, 4, '#bbf7d0', 0.55);

  // P2 HP bar (drains toward center)
  const p2X = LOGICAL_W - 62 - barW;
  rect(c, p2X - 2, topY - 2, barW + 4, barH + 4, '#090b16');
  rect(c, p2X, topY, barW, barH, '#2a121b');
  const t1Ratio = Math.max(0, Math.min(1, trailHp[1] / Math.max(1, f1.maxHp)));
  const h1Ratio = Math.max(0, Math.min(1, f1.hp / Math.max(1, f1.maxHp)));
  rect(c, p2X, topY, barW * t1Ratio, barH, '#ef4444');
  rect(c, p2X, topY, barW * h1Ratio, barH, h1Ratio < 0.25 ? '#f97316' : '#38bdf8');
  rect(c, p2X, topY, barW * h1Ratio, 4, '#e0f2fe', 0.55);

  // Center timer box
  rect(c, LOGICAL_W / 2 - 30, 10, 60, 38, '#0b1024');
  stroke.setColor(col('#facc15'));
  stroke.setStrokeWidth(2);
  c.drawRect(Skia.XYWHRect(LOGICAL_W / 2 - 30, 10, 60, 38), stroke);
  const timerStr = m.mode === 3 ? 'INF' : String(m.timerSec).padStart(2, '0');
  const tw = textW(font, timerStr, 0.85);
  drawText(c, font, timerStr, LOGICAL_W / 2 - tw / 2, 36, m.timerSec <= 15 && m.mode !== 3 ? '#f87171' : '#fef08a', 0.85);

  // Fighter names & Round Win Stars
  drawText(c, font, meta0.name, p1X, topY + barH + 15, meta0.accent, 0.52);
  for (let i = 0; i < 2; i++) {
    circle(c, p1X + barW - 10 - i * 16, topY + barH + 10, 5, f0.wins > i ? '#facc15' : '#334155');
  }
  const n1w = textW(font, meta1.name, 0.52);
  drawText(c, font, meta1.name, p2X + barW - n1w, topY + barH + 15, meta1.accent, 0.52);
  for (let i = 0; i < 2; i++) {
    circle(c, p2X + 10 + i * 16, topY + barH + 10, 5, f1.wins > i ? '#facc15' : '#334155');
  }

  // Bottom Super Gauges
  const mW = 186;
  const mY = LOGICAL_H - 22;
  // P1 meter
  rect(c, 16, mY - 2, mW + 4, 14, '#090b16');
  rect(c, 18, mY, mW, 10, '#1e293b');
  const p1Max = f0.meter >= 100;
  rect(c, 18, mY, (mW * f0.meter) / 100, 10, p1Max ? (Math.floor(m.frame / 5) % 2 === 0 ? '#fde047' : '#f97316') : '#38bdf8');
  drawText(c, font, p1Max ? 'SUPER READY!' : `SUPER ${f0.meter}%`, 18, mY - 6, p1Max ? '#fde047' : '#94a3b8', 0.42);

  // P2 meter
  const m2X = LOGICAL_W - 18 - mW;
  rect(c, m2X - 2, mY - 2, mW + 4, 14, '#090b16');
  rect(c, m2X, mY, mW, 10, '#1e293b');
  const p2Max = f1.meter >= 100;
  const fill2 = (mW * f1.meter) / 100;
  rect(c, m2X + mW - fill2, mY, fill2, 10, p2Max ? '#f43f5e' : '#a78bfa');

  // Combo Counters!
  if (f1.comboHits >= 2 && f1.comboTimer > 0) {
    drawText(c, font, `${f1.comboHits} HITS!`, 28, 102, '#fde047', 0.85);
    drawText(c, font, 'COMBO', 28, 118, '#fb923c', 0.45);
  }
  if (f0.comboHits >= 2 && f0.comboTimer > 0) {
    const cw = textW(font, `${f0.comboHits} HITS!`, 0.85);
    drawText(c, font, `${f0.comboHits} HITS!`, LOGICAL_W - 28 - cw, 102, '#f43f5e', 0.85);
  }

  // Training mode hint
  if (m.mode === 3) {
    const txt = 'TRAINING • HOLD BACK: BLOCK • Y: PARRY/DASH';
    const w = textW(font, txt, 0.36);
    drawText(c, font, txt, LOGICAL_W / 2 - w / 2, LOGICAL_H - 12, '#cbd5e1', 0.36);
  }

  // Center dramatic round/KO banner
  if (m.banner) {
    rect(c, 0, LOGICAL_H / 2 - 34, LOGICAL_W, 64, '#06070f', 0.72);
    rect(c, 0, LOGICAL_H / 2 - 34, LOGICAL_W, 3, '#facc15');
    rect(c, 0, LOGICAL_H / 2 + 27, LOGICAL_W, 3, '#facc15');
    const bw = textW(font, m.banner, 1.25);
    drawText(c, font, m.banner, LOGICAL_W / 2 - bw / 2, LOGICAL_H / 2 + 10, '#fef08a', 1.25);
  }
}

export function drawMatch(
  c: SkCanvas,
  m: MatchView,
  viewW: number,
  viewH: number,
  font: SkFont | null | undefined,
  trailHp: [number, number]
): void {
  initPaints();
  const stage = STAGES.find((s) => s.id === m.stage) ?? STAGES[0];
  const scaleX = viewW / LOGICAL_W;
  const scaleY = viewH / LOGICAL_H;

  c.save();
  c.scale(scaleX, scaleY);

  // Screen shake
  if (m.shake > 0) {
    const amp = m.shake * 0.9;
    c.translate(Math.sin(m.frame * 2.1) * amp, Math.cos(m.frame * 2.7) * amp * 0.6);
  }

  const camX = (m.fighters[0].x + m.fighters[1].x) * 0.5 - LOGICAL_W * 0.5;
  drawStage(c, stage, m.frame, camX);

  // Super Freeze cinematic darken + spotlight speedlines!
  if (m.superFreeze > 0) {
    rect(c, 0, 0, LOGICAL_W, LOGICAL_H, '#050314', 0.68);
    const owner = m.fighters[m.superOwner] ?? m.fighters[0];
    const meta = FIGHTERS.find((x) => x.id === owner.kind) ?? FIGHTERS[0];
    circle(c, owner.x, owner.y - 44, 68, meta.accent, 0.35);
    for (let i = 0; i < 10; i++) {
      const sy = 36 + i * 32;
      rect(c, (m.frame * 28 + i * 97) % LOGICAL_W, sy, 120, 2, meta.accent, 0.45);
    }
    const label = meta.superName.toUpperCase() + '!';
    const lw = textW(font, label, 0.95);
    drawText(c, font, label, LOGICAL_W / 2 - lw / 2, 114, '#fde047', 0.95);
  }

  // Fighters
  drawFighter(c, m.fighters[1], m.frame);
  drawFighter(c, m.fighters[0], m.frame);

  // Projectiles
  for (const pr of m.projectiles) {
    const colOuter =
      pr.kind === 0
        ? '#22d3ee'
        : pr.kind === 1
          ? '#facc15'
          : pr.kind === 2
            ? '#c084fc'
            : pr.kind === 3
              ? '#2dd4bf'
              : '#fde047';
    circle(c, pr.x, pr.y, pr.w * 0.65, colOuter, 0.35);
    circle(c, pr.x, pr.y, pr.w * 0.42, colOuter);
    circle(c, pr.x, pr.y, pr.w * 0.2, '#ffffff');
  }

  // Hit / Block / Parry / Dust Sparks
  for (const sp of m.sparks) {
    const t = 1 - sp.life / Math.max(1, sp.maxLife);
    const rad = 8 + t * (sp.kind === 5 ? 44 : sp.kind === 3 ? 34 : 24);
    const hexStr =
      sp.kind === 0
        ? '#fde047'
        : sp.kind === 1
          ? '#fb923c'
          : sp.kind === 2
            ? '#38bdf8'
            : sp.kind === 3
              ? '#a5f3fc'
              : sp.kind === 4
                ? '#e2e8f0'
                : '#f43f5e';
    stroke.setColor(col(hexStr));
    stroke.setStrokeWidth(sp.kind === 3 || sp.kind === 5 ? 4 : 2.5);
    stroke.setAlphaf(1 - t);
    c.drawCircle(sp.x, sp.y, rad, stroke);
    if (sp.kind === 1 || sp.kind === 3 || sp.kind === 5) {
      for (let k = 0; k < 4; k++) {
        const ang = k * (Math.PI / 2) + t * 0.7;
        c.drawLine(
          sp.x + Math.cos(ang) * (rad * 0.4),
          sp.y + Math.sin(ang) * (rad * 0.4),
          sp.x + Math.cos(ang) * (rad * 1.3),
          sp.y + Math.sin(ang) * (rad * 1.3),
          stroke
        );
      }
    }
    stroke.setAlphaf(1);
  }

  drawHud(c, m, font, trailHp);
  c.restore();
}
