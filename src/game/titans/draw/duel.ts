// ============================================================================
// The last battle, over the clouds: the fighter has grown as big as the titan,
// and what is at their feet are mountains.
// ============================================================================

import type { SkCanvas, SkFont } from '@shopify/react-native-skia';
import { getPaints, silhouette } from '../../render/assets';
import { oval, rect, sprite, text } from '../../render/draw';
import type { World } from '../types';
import { getPieces, type Realm } from './assets';
import { drawBolt, drawRunner } from './runner';
import type { RunScene, View } from './scene';
import { band, DANGER, fire, piece } from './titan';
import { clamp, drawBursts, INK, strip } from './world';

/** How much bigger the fighter is. */
const GROWN = 2.25;
/** Units for each pixel of the titan here. */
const G = 2.55;
const DEG = 180 / Math.PI;
/** Where its body is, as in `duel.ts` of the rules. */
const PLACE = 610;

/** Heights over the clouds: those of the fighter grow with it. */
const up = (y: number) => y * GROWN;

export function duelView(viewW: number, viewH: number): View {
  const s = Math.max(Math.min(viewH / 440, viewW / 790), viewW / 1100);
  return { s, vw: viewW / s, vh: viewH / s, left: 385 - viewW / s / 2, base: viewH / s - 74 };
}

function clouds(c: SkCanvas, v: View, y: number, t: number, speed: number, size: number, color: string, alpha: number): void {
  const step = size * 1.25;
  const move = (t * speed) % step;
  for (let i = -1; i <= v.vw / step + 2; i++) {
    const x = v.left + i * step + move;
    const k = Math.abs(Math.sin(i * 2.3 + size));
    oval(c, x, y + Math.sin(t * 0.02 + i) * 3, size * (0.8 + k * 0.3), size * (0.3 + k * 0.16), color, alpha);
  }
}

export function drawDuel(c: SkCanvas, r: Realm, v: View, w: World, scene: RunScene, font: SkFont | null | undefined, accent: string): void {
  const d = w.duel;
  if (!d) return;
  const { sprite: paint } = getPaints();
  const t = w.frame;
  const { land, giant } = r.art;

  // The land from very high: everything is tiny
  rect(c, 0, 0, v.vw, v.vh, land.top);
  strip(c, r.sky, 0, v.vw, v.base - r.sky.h * 2 + 6, t * 0.05, 2);
  strip(c, r.far, 0, v.vw, v.base - r.far.h * 1.15 + 6, 200 + t * 0.03, 1.15);
  strip(c, r.mid, 0, v.vw, v.base - r.mid.h * 0.7 + 26, 340 + t * 0.06, 0.7);

  c.save();
  c.translate(-v.left, v.base);
  if (w.shake > 0) c.translate(Math.sin(t * 2.1) * w.shake * 0.8, Math.cos(t * 2.7) * w.shake * 0.5);
  clouds(c, v, 14, t, 0.25, 90, '#f4b8d8', 0.85);

  const coming = d.at < d.warn;
  const k = clamp(d.at / Math.max(1, d.warn), 0, 1);
  const since = d.at - d.warn;
  const out = clamp((d.at - d.warn - d.live) / 14, 0, 1);
  const hitting = !coming && since < d.live;
  const right = v.left + v.vw;

  if (coming && (d.move === 'high' || d.move === 'beam')) band(c, v.left, PLACE - 90, up(50), up(50) + 150, k, t, -1);
  if (coming && d.move === 'low') band(c, v.left, PLACE - 60, 0, up(48), k, t, -1);

  if (giant) {
    const sink = d.move === 'fall' ? clamp(d.at / 150, 0, 1) ** 2 * 420 : 0;
    const shaken = d.move === 'hurt' || d.move === 'fall' ? (t % 4 < 2 ? 4 : -4) : 0;
    const breathe = Math.sin(t * 0.045) * 4;
    const { bust, upper, fore, hand } = giant;
    const bx = PLACE + 118 - d.lean * 0.62 + shaken;
    const by = 46 + sink;
    const tilt = -d.lean * 0.1 + (d.move === 'hurt' ? 6 : 0);
    const turn = tilt / DEG;
    // From the middle of its waist, that is in the clouds
    const at = (px: number, py: number): [number, number] => {
      const [x, y] = [(px - bust.w / 2) * G, (py - bust.h) * G];
      return [bx + x * Math.cos(turn) - y * Math.sin(turn), by + x * Math.sin(turn) + y * Math.cos(turn) + breathe];
    };
    const near = at(bust.pivot[0], bust.pivot[1]);
    const far = at(bust.tip[0], bust.tip[1]);
    const [l1, l2] = [Math.hypot(upper.tip[0] - upper.pivot[0], upper.tip[1] - upper.pivot[1]) * G, Math.hypot(fore.tip[0] - fore.pivot[0], fore.tip[1] - fore.pivot[1]) * G];
    const armTo = (s: [number, number], x: number, y: number, n: number, deg: number, tint = 0) => {
      const dist = Math.max(1, Math.hypot(x - s[0], y - s[1]));
      const long = Math.max(1, dist / (l1 + l2 - 1));
      const base = Math.atan2(y - s[1], x - s[0]);
      const bend = long > 1 ? 0 : Math.acos(clamp((l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist), -1, 1));
      // The elbow goes out and down
      const a = [base + bend, base - bend].sort((p, q) => Math.sin(q) - Math.sin(p))[0];
      const [ex, ey] = [s[0] + Math.cos(a) * l1 * long, s[1] + Math.sin(a) * l1 * long];
      piece(c, r, 'giant_upper0', s[0], s[1], a * DEG - 90, paint, long, false, G);
      piece(c, r, 'giant_fore0', ex, ey, Math.atan2(y - ey, x - ex) * DEG - 90, paint, long, false, G);
      piece(c, r, `giant_hand${n}`, x, y, deg, paint, 1, false, G);
      if (tint > 0) {
        const p = silhouette(DANGER);
        p.setAlphaf(tint);
        piece(c, r, `giant_hand${n}`, x, y, deg, p, 1, false, G);
      }
    };
    const hw = hand.w * G * 0.7;
    const glow = coming ? k * (0.3 + 0.25 * Math.sin(t * 0.5)) : 0;
    const swing = clamp(since / Math.max(1, d.live), 0, 1);
    const rest: [number, number] = [near[0] - 118, near[1] + 128 + Math.sin(t * 0.05) * 6];
    const restF: [number, number] = [far[0] - 60, far[1] + 120 - Math.sin(t * 0.05) * 6];
    const mix = (a: number, b: number, m: number) => a + (b - a) * m;
    let n: [number, number, number, number] = [rest[0], rest[1], 0, 0];
    let f: [number, number, number, number] = [restF[0], restF[1], 0, 0];
    if (d.move === 'high' || d.move === 'low') {
      const y = d.move === 'high' ? -up(50) - 62 : -up(24);
      const back: [number, number] = d.move === 'high' ? [near[0] + 90, near[1] - 100] : [near[0] + 110, -30];
      const e = k * k * (3 - 2 * k);
      if (coming) n = [mix(rest[0], back[0], e), mix(rest[1], back[1], e), 1, 0];
      else if (hitting) n = [mix(back[0], v.left + hw * 0.5, 1 - (1 - swing) ** 2), mix(back[1], y, Math.min(1, swing * 3.4)), 1, 0];
      else n = [mix(v.left + hw * 0.5, rest[0], out), mix(y, rest[1], out), 1, 0];
    } else if (d.move === 'slam') {
      const top = -390;
      const e = Math.min(1, k * 1.6);
      const x = d.x + hand.h * G * 0.1;
      const ground = -hand.w * G * 0.72;
      for (const [who, dx] of [['n', 36], ['f', -36]] as const) {
        const s = who === 'n' ? rest : restF;
        const drop = clamp((since + 6) / 6, 0, 1);
        const y = coming ? mix(top, ground, drop * drop) : ground;
        const p: [number, number, number, number] = since < d.live + 2 ? [mix(s[0], x + dx, e), mix(s[1], y, e), 1, -90 * e] : [mix(x + dx, s[0], out), mix(ground, s[1], out), 1, -90 * (1 - out)];
        if (who === 'n') n = p;
        else f = p;
      }
      if (coming) {
        const p = silhouette(k > 0.65 && t % 6 < 3 ? '#ffffff' : DANGER);
        oval(c, d.x, 4, 88 * k, 14, INK, 0.45);
        p.setAlphaf(1);
        sprite(c, getPieces(), `ring${Math.floor(t / 4) % 3}`, d.x, 4, 2.4, false, p, 5.4 - k * 2);
        rect(c, d.x - 80 * k, -480, 160 * k, 480, DANGER, 0.1 + 0.08 * k);
      }
    } else if (d.move === 'tired') {
      n = [rest[0] + 10, -34, 0, 24];
      f = [restF[0] - 20, -26, 0, 20];
    }
    armTo(far, f[0], f[1] + sink, f[2], f[3], d.move === 'slam' ? glow : 0);
    const mood = d.move === 'tired' || d.move === 'hurt' || d.move === 'fall' ? 2 : coming && d.warn ? 1 : hitting ? 1 : 0;
    piece(c, r, `giant_bust${mood}`, near[0], near[1], tilt, paint, 1, false, G);
    if (w.events.includes('duel_hit') || (d.move === 'hurt' && d.at < 8)) {
      const p = silhouette('#ffffff');
      p.setAlphaf(0.65);
      piece(c, r, `giant_bust${mood}`, near[0], near[1], tilt, p, 1, false, G);
    }
    armTo(near, n[0], n[1] + sink, n[2], n[3], d.move === 'high' || d.move === 'low' || d.move === 'slam' ? glow : 0);
    if (hitting && (d.move === 'high' || d.move === 'low')) for (let i = 1; i < 5; i++) rect(c, n[0] + 40 + i * 60, n[1] - 50 + i * 22, 170, 7, '#ffffff', 0.55 - i * 0.1);
    // Its beam comes out of the crack of the mask
    const face = at(bust.w * 0.3, bust.h * 0.24);
    if (d.move === 'beam') {
      if (coming) for (let i = 0; i < 3; i++) oval(c, face[0], face[1], (20 + i * 24) * k, (20 + i * 22) * k, i ? accent : '#ffffff', 0.8 - i * 0.24);
      else if (hitting) fire(c, face[0], face[1], v.left - 20, up(50), up(50) + 130, accent, t, clamp(since / 5, 0, 1) * clamp((d.live - since) / 6, 0, 1));
    }
    if (d.move === 'tired') {
      for (let i = 0; i < 5; i++) {
        const a = t * 0.09 + (i * Math.PI * 2) / 5;
        sprite(c, getPieces(), `spark${Math.floor(t / 5 + i) % 4}`, face[0] + 20 + Math.cos(a) * 100, face[1] - 74 + Math.sin(a) * 20, 2, false, paint);
      }
      text(c, font, 'NOW!', face[0] - 40, face[1] - 116 - Math.abs(Math.sin(t * 0.14)) * 8, '#ffffff', 1.4, 0.5, DANGER);
    }
  }

  // Whoever grew
  c.save();
  c.translate(w.runner.x * (1 - GROWN), 0);
  c.scale(GROWN, GROWN);
  drawRunner(c, w, scene);
  c.restore();

  const rise = (y: number) => up(Math.min(50, y)) + (Math.max(50, y) - 50) * 1.3;
  for (const b of w.bolts) drawBolt(c, w, { ...b, y: rise(b.y) });
  drawBursts(c, font, r, w.bursts.map((b) => ({ ...b, y: rise(b.y), size: b.size * (b.kind === 'text' ? 1.3 : 1.7) })), accent);
  if (d.move === 'slam' && !coming && since < 18) {
    const q = since / 18;
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) oval(c, d.x + s * (40 + 210 * q * (0.6 + i * 0.12)), -10 - 34 * (1 - q) + i * 5, 46 * (1 - q * 0.6), 30 * (1 - q), i % 2 ? '#ffffff' : '#ffd0e4', 0.9 * (1 - q));
  }
  clouds(c, v, 46, t, 0.6, 78, '#ffd4e6', 0.95);
  clouds(c, v, 74, t, -0.5, 96, '#fff2f8', 1);
  rect(c, v.left - 10, 78, right - v.left + 20, 80, '#fff2f8');
  c.restore();
}
