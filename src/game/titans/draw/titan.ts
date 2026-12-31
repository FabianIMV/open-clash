// ============================================================================
// The titan as a puppet: a body that rises and falls, a head that looks for the
// runner, and two arms that find their own way to wherever the hand has to be.
// And its attacks: how each one is announced, and how it lands.
// ============================================================================

import { BlendMode, Skia, type SkCanvas, type SkPaint } from '@shopify/react-native-skia';
import { getPaints, NEAREST, silhouette } from '../../render/assets';
import { oval, poly, rect, sprite } from '../../render/draw';
import { TITAN_PX, type Limb } from '../art/kit';
import type { Attack, World } from '../types';
import { getPieces, type Realm } from './assets';
import type { RunScene, View } from './scene';
import { clamp, INK } from './world';

/** On the way it is a bit smaller than on its skin, so that its face fits in the picture. */
const P = TITAN_PX * 0.83;
const TAU = Math.PI * 2;
const DEG = 180 / Math.PI;
/** Everything that is about to hurt is of this color, in every land. */
export const DANGER = '#ff2f4f';
export const HAND = { open: 0, fist: 1, claw: 2, rise: 3 };

let shade: SkPaint | null = null;
/** For the arm of the other side. */
function dim(): SkPaint {
  if (!shade) {
    shade = Skia.Paint();
    shade.setAntiAlias(false);
    shade.setColorFilter(Skia.ColorFilter.MakeBlend(Skia.Color('#8d83ab'), BlendMode.Modulate));
  }
  return shade;
}

/** A piece turned `deg` degrees around its pivot. `long`: how much it stretches from the pivot to the tip. */
export function piece(c: SkCanvas, r: Realm, name: string, x: number, y: number, deg: number, paint: SkPaint, long = 1, flip = false, scale = P): void {
  const f = r.sheet.frames.get(name);
  if (!f) return;
  c.save();
  c.translate(x, y);
  if (deg) c.rotate(deg, 0, 0);
  c.scale(flip ? -scale : scale, scale * long);
  c.drawImageRectOptions(r.sheet.image, f.src, Skia.XYWHRect(-f.ax, -f.ay, f.w, f.h), NEAREST.filter, NEAREST.mipmap, paint);
  c.restore();
}

const lengthOf = (l: Limb) => Math.hypot(l.tip[0] - l.pivot[0], l.tip[1] - l.pivot[1]) * P;

export interface ArmLook {
  far?: boolean;
  /** Which side the elbow goes to: -1 back, 1 ahead. */
  bend?: number;
  /** Turn of the hand. */
  turn?: number;
  /** The hand flashes. */
  tint?: [string, number];
  flip?: boolean;
}

/** An arm from the shoulder to the wrist. If it does not reach, it stretches. y goes down here. */
export function arm(c: SkCanvas, r: Realm, sx: number, sy: number, wx: number, wy: number, hand: number, o: ArmLook = {}): void {
  const { titan: T } = r.art;
  const paint = o.far ? dim() : getPaints().sprite;
  const [l1, l2] = [lengthOf(T.upper), lengthOf(T.fore)];
  const d = Math.max(1, Math.hypot(wx - sx, wy - sy));
  const base = Math.atan2(wy - sy, wx - sx);
  let [ex, ey] = [0, 0];
  let long = 1;
  if (d >= l1 + l2 - 1) {
    long = d / (l1 + l2);
    ex = sx + Math.cos(base) * l1 * long;
    ey = sy + Math.sin(base) * l1 * long;
  } else {
    const near = Math.max(d, Math.abs(l1 - l2) + 1);
    const k = Math.acos(clamp((l1 * l1 + near * near - l2 * l2) / (2 * l1 * near), -1, 1));
    const a = [base + k, base - k];
    const side = o.bend ?? -1;
    // The elbow that is more to the side it was asked for
    const pick = Math.cos(a[0]) * side > Math.cos(a[1]) * side ? a[0] : a[1];
    ex = sx + Math.cos(pick) * l1;
    ey = sy + Math.sin(pick) * l1;
  }
  piece(c, r, 'upper0', sx, sy, Math.atan2(ey - sy, ex - sx) * DEG - 90, paint, long);
  piece(c, r, 'fore0', ex, ey, Math.atan2(wy - ey, wx - ex) * DEG - 90, paint, long);
  piece(c, r, `hand${hand}`, wx, wy, o.turn ?? 0, paint, 1, o.flip);
  if (o.tint) {
    const p = silhouette(o.tint[0]);
    p.setAlphaf(o.tint[1]);
    piece(c, r, `hand${hand}`, wx, wy, o.turn ?? 0, p, 1, o.flip);
  }
}

/** Where everything of the body is at this moment. y goes down. */
export interface Rig {
  shoulderN: [number, number];
  shoulderF: [number, number];
  neck: [number, number];
  mouth: [number, number];
  pitch: number;
  /** From the wrist to the palm on the ground. */
  palm: number;
}

/** How high the middle of its face is over the ground: it has to be seen under the hearts. */
const FACE = 214;

export function rigOf(r: Realm, w: World): Rig {
  const { titan: T } = r.art;
  const t = w.titan;
  const wave = Math.sin(t.gait * TAU);
  // It falls on each hand, and rises again
  const bob = -Math.abs(Math.sin(t.gait * TAU)) * 20 + (t.stun > 0 ? 26 : 0);
  const pitch = t.stun > 0 ? 5 : wave * 1.6;
  const ahead = (T.head.w - T.head.pivot[0]) * P;
  const neckX = t.x + 84 - ahead;
  const [nx, ny] = [(T.body.tip[0] - T.body.pivot[0]) * P, (T.body.tip[1] - T.body.pivot[1]) * P];
  const sx = neckX - nx;
  const tall = clamp(FACE + ny + (T.head.h / 2 - T.head.pivot[1]) * P, 224, 300);
  const sy = -(tall + t.y) + bob;
  const turn = pitch / DEG;
  const neck: [number, number] = [sx + nx * Math.cos(turn) - ny * Math.sin(turn), sy + ny * Math.cos(turn) + nx * Math.sin(turn)];
  return {
    shoulderN: [sx, sy],
    shoulderF: [sx + 66, sy - 14],
    neck,
    mouth: [neck[0] + ahead * 0.78, neck[1] + (T.head.h * 0.72 - T.head.pivot[1]) * P],
    pitch,
    palm: (T.hand.h - T.hand.pivot[1]) * P - 4,
  };
}

/** Where a hand that runs is: on the ground while it goes back, and in the air on its way ahead. */
function pace(phase: number): { x: number; up: number } {
  const p = ((phase % 1) + 1) % 1;
  if (p < 0.5) return { x: 360 - p * 2 * 300, up: 0 };
  const k = (p - 0.5) * 2;
  return { x: 60 + 300 * (k * k * (3 - 2 * k)), up: Math.sin(k * Math.PI) * 112 };
}

const armed = (a: Attack) => ['slam', 'low', 'high'].includes(a.kind);
/** Its arm: the near one for the odd ones. */
const isFar = (a: Attack) => a.id % 2 === 0;

/** Body, head and the arms that run. The arms that attack are drawn by `drawAttacks`. */
export function drawTitan(c: SkCanvas, r: Realm, v: View, w: World, scene: RunScene): void {
  const t = w.titan;
  const rig = rigOf(r, w);
  if (rig.shoulderN[0] + 900 < v.left) return;
  const { sprite: paint } = getPaints();
  const busy = w.attacks.filter(armed);
  const run = (far: boolean) => {
    if (busy.some((a) => isFar(a) === far)) return;
    const s = far ? rig.shoulderF : rig.shoulderN;
    const h = t.stun > 0 ? { x: far ? 330 : 190, up: 0 } : pace(t.gait + (far ? 0.5 : 0));
    arm(c, r, s[0], s[1], s[0] + h.x, -h.up - rig.palm + 8, h.up > 26 ? HAND.claw : HAND.open, { far, turn: h.up > 26 ? -8 : 0 });
    if (h.up === 0) oval(c, s[0] + h.x, 2, 130, 9, INK, 0.3);
  };
  const shaken = t.mood === 'hurt' && t.moodAt < 14 ? (t.moodAt % 4 < 2 ? 5 : -5) : 0;
  run(true);
  const { titan: T } = r.art;
  c.save();
  c.translate(shaken, 0);
  piece(c, r, 'body0', rig.shoulderN[0], rig.shoulderN[1], rig.pitch, paint);
  const gap = w.runner.x - t.x;
  const angry = t.mood === 'roar' || w.attacks.some((a) => a.age < a.warn && a.age > a.warn - 20) || (gap < 190 && t.stun === 0 && w.phase === 'go');
  const frame = t.mood === 'hurt' || t.mood === 'stuck' ? 2 : angry ? 1 : 0;
  // The head goes a bit late, and looks up at whoever is on the platforms
  const nod = Math.sin(t.gait * TAU - 1.1) * 2.6 - scene.look * 13 + (t.mood === 'roar' ? -9 + Math.sin(w.frame * 0.9) * 1.6 : 0) + (t.stun > 0 ? 12 : 0);
  piece(c, r, `head${frame}`, rig.neck[0], rig.neck[1], nod, paint);
  if (t.mood === 'hurt' && t.moodAt < 8) {
    const p = silhouette('#ffffff');
    p.setAlphaf(0.75 - t.moodAt * 0.09);
    piece(c, r, `head${frame}`, rig.neck[0], rig.neck[1], nod, p);
  }
  c.restore();
  run(false);
  if (t.stun > 0) {
    // Lights that go around its head
    const [hx, hy] = [rig.neck[0] + (T.head.w / 2 - T.head.pivot[0]) * P, rig.neck[1] - T.head.pivot[1] * P * 0.8];
    for (let i = 0; i < 5; i++) {
      const a = w.frame * 0.09 + (i * TAU) / 5;
      sprite(c, getPieces(), `spark${Math.floor(w.frame / 5 + i) % 4}`, hx + Math.cos(a) * 130, hy + 20 + Math.sin(a) * 26, 2.2, false, paint);
    }
  }
}

// ------------------------------------------------------------------ attacks

/** Stripes that walk to the right over the part of the way that is going to hurt. */
export function band(c: SkCanvas, x0: number, x1: number, low: number, high: number, k: number, t: number, dir = 1): void {
  const on = 0.12 + 0.2 * k + (k > 0.6 && t % 8 < 4 ? 0.14 : 0);
  rect(c, x0, -high, x1 - x0, high - low, DANGER, on);
  rect(c, x0, -high, x1 - x0, 3, DANGER, 0.55 + 0.4 * k);
  rect(c, x0, -low - 3, x1 - x0, 3, DANGER, 0.55 + 0.4 * k);
  const h = high - low;
  const step = 120;
  const w = Math.min(34, h * 0.5);
  for (let x = x0 + ((((t * 7 * dir) % step) + step) % step); x < x1 - 30; x += step) {
    const y = -low - h / 2;
    poly(c, [x, y - w * 0.55, x + w * dir, y, x, y + w * 0.55, x + w * 0.4 * dir, y], '#ffffff', 0.35 + 0.5 * k);
  }
}

/** The hole of light under what falls, that closes as it comes. */
export function target(c: SkCanvas, x: number, y: number, half: number, k: number, t: number): void {
  const p = silhouette(k > 0.65 && t % 6 < 3 ? '#ffffff' : DANGER);
  const wide = (half / 26) * (1.75 - k * 0.75);
  oval(c, x, -y + 2, half * (0.35 + k * 0.75), 8 + 5 * k, INK, 0.3 + 0.3 * k);
  p.setAlphaf(0.95);
  sprite(c, getPieces(), `ring${Math.floor(t / 4) % 3}`, x, -y + 2, wide * 0.72, false, p, wide);
  rect(c, x - half * 0.55 * k, -y - 420, half * 1.1 * k, 420, DANGER, 0.07 + 0.08 * k);
  const { sprite: paint } = getPaints();
  const tint = silhouette(DANGER);
  tint.setAlphaf(1);
  const hop = Math.abs(Math.sin(t * 0.2)) * 12;
  sprite(c, getPieces(), 'arrow0', x, -y - 118 - hop, 2.1, false, paint);
  if (t % 10 < 5) sprite(c, getPieces(), 'arrow0', x, -y - 118 - hop, 2.1, false, tint);
}

/** What goes behind the runner: marks on the ground, hands and shocks. */
export function drawAttacks(c: SkCanvas, r: Realm, v: View, w: World, scene: RunScene, accent: string): void {
  const rig = rigOf(r, w);
  const right = v.left + v.vw + 20;
  const { sprite: paint } = getPaints();
  const pieces = getPieces();
  const t = w.frame;
  for (const a of w.attacks) {
    const k = clamp(a.age / Math.max(1, a.warn), 0, 1);
    const coming = a.age < a.warn;
    const since = a.age - a.warn;
    const far = isFar(a);
    const s = far ? rig.shoulderF : rig.shoulderN;
    const x0 = Math.max(v.left - 20, w.titan.x);
    // A hand that can be hurt beats; one that has just been, flashes
    const tint: [string, number] | undefined = a.hurt >= 0 && a.hurt < 8 ? ['#ffffff', 0.8 - a.hurt * 0.09] : a.hp > 0 && since > a.live ? ['#ffffff', 0.14 + 0.14 * Math.sin(t * 0.35)] : undefined;
    const jolt = a.hurt >= 0 && a.hurt < 10 ? (a.hurt % 4 < 2 ? 5 : -5) : 0;
    switch (a.kind) {
      case 'slam': {
        if (coming) target(c, a.x, a.y, 62, k, t);
        const drop = clamp((a.age - a.warn + 9) / 9, 0, 1);
        const up = coming ? (352 + Math.sin(t * 0.13) * 10 + (1 - Math.min(1, a.age / 16)) * 190) * (1 - drop * drop) : 0;
        // From its shoulder if it is there; if not, from the sky
        const wx = a.x + jolt;
        const wy = -a.y - up - rig.palm + 8;
        const far2 = Math.hypot(s[0] - wx, s[1] - wy) > 700;
        arm(c, r, far2 ? wx - 210 : s[0], far2 ? wy - 440 : s[1], wx, wy, HAND.open, { far, tint });
        if (!coming && since < 14) ringOut(c, a.x, a.y, since / 14, 230);
        break;
      }
      case 'low':
      case 'high': {
        const low = a.kind === 'low';
        // From the ground to the knees, or from the waist up
        const half = low ? 31 : 62;
        const y = a.y || (low ? 31 : 112);
        if (coming) band(c, x0, right, y - half, y + half, k, t);
        const [hx, hy] = coming ? [rig.shoulderN[0] + 210 - k * 170 + (k > 0.8 ? (k - 0.8) * 500 : 0), y + (1 - k) * 60] : [a.x, y];
        const turn = low ? -84 : -26;
        const wrist = low ? [-rig.palm * 0.62, 0] : [-rig.palm * 0.34, -rig.palm * 0.45];
        if (!coming) {
          for (let i = 1; i < 5; i++) rect(c, hx - 150 - i * 80, -y - half + i * 14, 150, 5, '#ffffff', 0.5 - i * 0.09);
          oval(c, hx, 3, 110, 9, INK, 0.35);
        }
        arm(c, r, s[0], s[1], hx + wrist[0], -hy + wrist[1], low ? HAND.fist : HAND.claw, { far, turn, tint });
        break;
      }
      case 'wave': {
        if (coming) {
          band(c, x0, right, 0, 42, k, t);
          break;
        }
        const p = silhouette(accent);
        for (let i = 0; i < 4; i++) {
          const x = a.x - i * 46;
          const n = `shock${(Math.floor(t / 3) + i) % 3}`;
          const size = 2.5 - i * 0.45;
          p.setAlphaf(0.95 - i * 0.2);
          sprite(c, pieces, n, x + 5, -a.y + 5, size * 1.12, false, p);
          paint.setAlphaf(0.85 - i * 0.22);
          sprite(c, pieces, n, x, -a.y + 5, size * 0.84, false, paint);
        }
        paint.setAlphaf(1);
        break;
      }
      case 'rocks': {
        if (coming) {
          target(c, a.x, a.y, 44, k, t);
          const fall = clamp((a.age - a.warn + 30) / 30, 0, 1);
          if (fall > 0) {
            const at = [a.x - 190 * (1 - fall), -a.y - 34 - 520 * (1 - fall * fall)];
            c.save();
            c.translate(at[0], at[1]);
            c.rotate(t * 9, 0, 0);
            sprite(c, r.sheet, `shot${Math.floor(t / 5) % 2}`, 0, 0, P, false, paint);
            c.restore();
          }
        } else if (since < 12) ringOut(c, a.x, a.y, since / 12, 120);
        break;
      }
      case 'burst': {
        if (coming) {
          target(c, a.x, a.y, 54, k, t);
          for (let i = 0; i < 6; i++) {
            const hop = Math.abs(Math.sin(t * 0.4 + i * 1.3)) * 26 * k;
            sprite(c, pieces, `stone${i % 3}`, a.x + (i - 2.5) * 19, -a.y - 4 - hop, 1.7, false, paint);
          }
          break;
        }
        const out = clamp(since / 6, 0, 1);
        rise(c, r, a.x + jolt, a.y, out, tint);
        if (since < 14) ringOut(c, a.x, a.y, since / 14, 170);
        break;
      }
      case 'breath': {
        const m = rig.mouth;
        if (coming) {
          band(c, x0, right, 50, 200, k, t);
          for (let i = 0; i < 3; i++) oval(c, m[0], m[1], (18 + i * 22) * k + Math.sin(t * 0.7 + i) * 4, (16 + i * 18) * k, i ? accent : '#ffffff', 0.8 - i * 0.24);
          break;
        }
        fire(c, m[0] - 20, m[1], right, 50, 200, accent, t, clamp(since / 5, 0, 1) * clamp((a.warn + a.live + 6 - a.age) / 6, 0, 1));
        break;
      }
      default:
        break;
    }
  }
  // Hands that go back to where they came from
  for (const { a, age } of scene.leaving) {
    const k = age / 18;
    const far = isFar(a);
    const s = far ? rig.shoulderF : rig.shoulderN;
    if (a.kind === 'slam') arm(c, r, s[0], s[1], a.x - 120 * k, -a.y - 460 * k * k - rig.palm + 8, HAND.claw, { far });
    else if (a.kind === 'burst') rise(c, r, a.x, a.y, 1 - k);
    else if (a.kind === 'low' || a.kind === 'high') {
      const x = a.x + (s[0] + 240 - a.x) * k;
      arm(c, r, s[0], s[1], x, -60 - 150 * Math.sin(k * Math.PI) - rig.palm * 0.5, HAND.claw, { far });
    }
  }
}

/** The hand that comes out of the ground, fingers up. */
function rise(c: SkCanvas, r: Realm, x: number, y: number, out: number, tint?: [string, number]): void {
  const { hand, fore } = r.art.titan;
  const tall = hand.h * P;
  c.save();
  c.clipRect(Skia.XYWHRect(x - 300, -y - 700, 600, 704), 1, false);
  const wrist = -y + (1 - out) * (tall + 30) - 4;
  const { sprite: paint } = getPaints();
  piece(c, r, 'fore0', x, wrist + (fore.tip[1] - fore.pivot[1]) * P, 180, paint);
  piece(c, r, `hand${HAND.rise}`, x, wrist, 0, paint);
  if (tint) {
    const p = silhouette(tint[0]);
    p.setAlphaf(tint[1]);
    piece(c, r, `hand${HAND.rise}`, x, wrist, 0, p);
  }
  c.restore();
}

/** The air that a blow pushes along the ground. */
function ringOut(c: SkCanvas, x: number, y: number, k: number, reach: number): void {
  for (const d of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const at = x + d * (30 + reach * k * (0.55 + i * 0.15));
      const h = (34 - i * 6) * (1 - k);
      poly(c, [at, -y, at + d * 26, -y, at + d * 8, -y - h], i % 2 ? '#ffffff' : '#ffe9a8', 0.85 * (1 - k));
    }
  }
}

/** Its breath: a river that comes out of the mouth and spreads over the way. */
export function fire(c: SkCanvas, x: number, y: number, right: number, low: number, high: number, color: string, t: number, on: number): void {
  if (on <= 0) return;
  const layer = (grow: number, tint: string, alpha: number, speed: number) => {
    const pts: number[] = [];
    const n = 13;
    const mid = -(low + high) / 2;
    const half = ((high - low) / 2) * grow * on;
    for (let i = 0; i <= n; i++) {
      const k = i / n;
      const px = x + (right - x) * k;
      const open = Math.min(1, k * 4.5);
      pts.push(px, y + (mid - y) * open - (14 + (half - 14) * open) + Math.sin(i * 1.7 - t * speed) * 8 * open);
    }
    for (let i = n; i >= 0; i--) {
      const k = i / n;
      const px = x + (right - x) * k;
      const open = Math.min(1, k * 4.5);
      pts.push(px, y + (mid - y) * open + (14 + (half - 14) * open) - Math.abs(Math.sin(i * 1.9 - t * speed)) * 9 * open);
    }
    poly(c, pts, tint, alpha);
  };
  layer(1, color, 0.6, 0.5);
  layer(0.72, '#ffd86a', 0.75, 0.62);
  layer(0.4, '#ffffff', 0.9, 0.8);
  for (let i = 0; i < 12; i++) {
    const px = x + Math.sign(right - x) * ((i * 173 + t * 23) % Math.max(1, Math.abs(right - x)));
    rect(c, px, -low - ((i * 41) % (high - low)), 26, 4, '#ffffff', 0.7 * on);
  }
}
