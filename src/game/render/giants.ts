// ============================================================================
// The giants on screen. Each one is a puppet of a few pieces (`sprites/giants/`)
// that is moved here: how it comes up, stands, strikes, leaves, breaks, and
// fights another one. Hitboxes and timing are those of `giant.rs`; this only
// takes the hand, the trunk or the head to where the blow lands.
// ============================================================================

import { ClipOp, Skia, type SkCanvas, type SkFont, type SkPaint } from '@shopify/react-native-skia';
import { DUEL_FRAMES, DUEL_LOCK, GIANTS, RECOVER, STANDS, type BlowStyle, type GiantView } from '../giants';
import { GIANT_ART } from '../sprites/giants';
import type { GiantArt, Pt } from '../sprites/giants/kit';
import { hash2 } from '../sprites/pixels';
import { tr } from '../../i18n';
import { SHOTS, type FighterId, type ProjectileView } from '../types';
import type { PureMatch as MatchView } from '../mix';
import { getGiant, getPaints, NEAREST, silhouette, type Sheet } from './assets';
import { oval, poly, rect, text, textW } from './draw';
import { ring, rubble } from './fusionMoves';
import { MINE, THEIRS } from './twins';

const GROUND_Y = 296;
const PX = 2;
const RAD = Math.PI / 180;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const between = (a: Pt, b: Pt, k: number): Pt => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
const out = (k: number) => 1 - Math.pow(1 - clamp(k, 0, 1), 3);
const into = (k: number) => clamp(k, 0, 1) ** 2;

/** The player on the left and the one on the right: the rim of a giant says whose it is. */
export const SIDES = [MINE, THEIRS] as const;

const standOf = (g: GiantView) => STANDS[g.stand] ?? 'gone';
export const isOut = (g: GiantView) => g.stand > 0;
/** Frame at which its blow lands. */
const landsAt = (g: GiantView, style: BlowStyle) => g.total - RECOVER - (style === 'breath' ? 14 : 0);

/** From the middle of a duel to each giant. */
const LOCKED = 146;

/** Where each giant is, that follows its fighter from behind. One step per step of the match. */
export class GiantScene {
  x: [number, number] = [0, 0];
  /** 1 looks right, -1 left, and what is between them while it turns. */
  turn: [number, number] = [1, -1];

  update(m: MatchView): void {
    m.giants.forEach((g, i) => {
      if (!isOut(g)) return;
      const f = m.fighters[i];
      const stand = standOf(g);
      const side = m.duel || stand === 'striking' || stand === 'wrath' ? g.side || 1 : f.facing;
      let to = f.x - side * 36;
      let speed = 0.12;
      if (m.duel) {
        // They run into each other, and then one gives way
        const mid = (m.fighters[0].x + m.fighters[1].x) / 2 + (m.duel > DUEL_LOCK ? (m.fighters[0].x < m.fighters[1].x ? 1 : -1) * m.duelPush * 0.7 : 0);
        to = mid - side * (m.duel < DUEL_LOCK ? mix(220, LOCKED, into(m.duel / DUEL_LOCK)) : LOCKED);
        speed = 0.3;
      } else if (GIANTS[f.kind].wrath === 'crush' && (stand === 'wrath' && g.frame > 26)) {
        to = g.at;
        speed = 0.26;
      } else if (stand === 'leaving' || stand === 'broken') return;
      if (stand === 'rising' && g.frame <= 1) {
        this.x[i] = to;
        this.turn[i] = side;
      }
      this.x[i] += (to - this.x[i]) * speed;
      this.turn[i] += clamp(side - this.turn[i], -0.2, 0.2);
    });
  }
}

// ------------------------------------------------------------------ the pose

interface Reach {
  to: Pt;
  /** Frame of the hand: 1 striking. */
  n: number;
}

interface Pose {
  /** Down, in pixels, and the size of the whole body. */
  dy: number;
  sx: number;
  sy: number;
  lean: number;
  roar: boolean;
  headTurn: number;
  /** Where the head goes from its place. */
  head: Pt;
  near: Reach | null;
  far: Reach | null;
  whip: Reach | null;
  /** What strikes goes over the fighters. */
  over: boolean;
  alpha: number;
  /** 0 whole, 1 in pieces all over the place. */
  broken: number;
}

/** From the canvas of a piece to the middle of its base. */
const from = (p: Pt, pivot: Pt): Pt => [p[0] - pivot[0], p[1] - pivot[1]];

function armOf(art: GiantArt): number {
  if (!art.arms) return 0;
  const { upper, fore, hand } = art.arms;
  return upper.tip[1] - upper.pivot[1] + fore.tip[1] - fore.pivot[1] + hand.h - hand.pivot[1];
}

/** The way of what strikes: from its rest `r`, around `s` (its shoulder), to `t`, all in pixels. `d`: frame of the blow. */
function way(style: BlowStyle, f: number, d: number, s: Pt, r: Pt, t: Pt, long: number, tall: number): Reach {
  const back = (p: Pt, at: number, n = 1): Reach => ({ to: between(p, r, out((f - at) / (RECOVER - 8))), n: f - at > 8 ? 0 : n });
  switch (style) {
    case 'slam': {
      const up: Pt = [s[0] - long * 0.34, s[1] - long * 0.66];
      const down: Pt = [t[0], -tall];
      if (f < d - 6) return { to: between(r, up, out(f / (d - 10))), n: 0 };
      if (f < d) return { to: between(up, down, into((f - d + 6) / 6)), n: 1 };
      if (f < d + 9) return { to: down, n: 1 };
      return back(down, d + 9);
    }
    case 'sweep': {
      const [a, b]: [Pt, Pt] = [[s[0] - long * 0.45, -tall - 8], [t[0] + 66, -tall * 0.8]];
      if (f < d - 5) return { to: between(r, a, out(f / (d - 9))), n: 0 };
      if (f < d + 8) return { to: between([t[0] - 56, -tall * 0.8], b, clamp((f - d + 5) / 12, 0, 1)), n: 1 };
      return back(b, d + 8);
    }
    case 'cut': {
      const at = (deg: number, k: number): Pt => [s[0] + Math.cos(deg * RAD) * long * k, s[1] + Math.sin(deg * RAD) * long * k];
      // A head does not go over the life bars
      const flat = (q: Pt): Pt => [q[0], Math.max(q[1], -118)];
      const a = flat(at(-150, 0.78));
      const reach = Math.hypot(t[0] + 44 - s[0], t[1] - s[1]) / long;
      if (f < d - 5) return { to: between(r, a, out(f / (d - 9))), n: 0 };
      if (f < d + 6) {
        // Across the rival at the moment it lands, and a bit past it
        const k = clamp((f - d + 6) / 6, 0, 1.12);
        const end = Math.atan2(t[1] - s[1], t[0] + 44 - s[0]) / RAD;
        return { to: flat(at(mix(-150, end, k), mix(0.78, reach, out(k * 1.5)))), n: 1 };
      }
      const end = Math.atan2(t[1] - s[1], t[0] + 44 - s[0]) / RAD;
      return back(at(mix(-150, end, 1.12), reach), d + 6);
    }
    case 'grasp': {
      const a: Pt = [s[0] - long * 0.2, s[1] + long * 0.2];
      const g: Pt = [t[0] - 8, -30];
      if (f < d - 8) return { to: between(r, a, out(f / (d - 12))), n: 0 };
      if (f < d) return { to: between(a, g, into((f - d + 8) / 8)), n: 0 };
      if (f < d + 17) return { to: between(g, [s[0] + long * 0.42, -30], out((f - d - 2) / 15)), n: 1 };
      return back([s[0] + long * 0.42, -30], d + 17);
    }
    default:
      return { to: r, n: 0 };
  }
}

function poseOf(art: GiantArt, m: MatchView, i: number, gx: number, turn: number): Pose {
  const g = m.giants[i];
  const f = m.fighters[i];
  const meta = GIANTS[f.kind];
  const t = m.frame + i * 40;
  const stand = standOf(g);
  const af = g.frame;
  const breath = Math.sin(t * 0.055);
  const p: Pose = { dy: -breath * 0.8, sx: 1, sy: 1 + breath * 0.012, lean: 0, roar: false, headTurn: Math.sin(t * 0.04 + 1) * 2.5, head: [0, breath], near: null, far: null, whip: null, over: false, alpha: 1, broken: 0 };
  const facing = turn < 0 ? -1 : 1;
  /** From the arena to the pixels of the puppet. */
  const local = (x: number, y: number): Pt => [((x - gx) * facing) / PX, (y - GROUND_Y) / PX];

  const long = armOf(art);
  const tall = art.arms ? (art.arms.hand.h - art.arms.hand.pivot[1]) * 0.86 : 0;
  const [sn, sf]: [Pt, Pt] = art.arms ? [from(art.arms.near, art.body.pivot), from(art.arms.far, art.body.pivot)] : [[0, 0], [0, 0]];
  const rest = art.arms?.rest ?? [[14, long * 0.62], [-6, long * 0.6]];
  const [rn, rf]: [Pt, Pt] = [[sn[0] + rest[0][0] + Math.sin(t * 0.05) * 2, sn[1] + rest[0][1] + breath * 2], [sf[0] + rest[1][0] - Math.sin(t * 0.05 + 1) * 2, sf[1] + rest[1][1] - breath * 2]];
  // They rest on the floor, not under it
  for (const r of [rn, rf]) r[1] = Math.min(r[1], -tall - 1);
  if (art.arms) {
    p.near = { to: rn, n: 0 };
    p.far = { to: rf, n: 0 };
  }
  const neck = from(art.neck, art.body.pivot);
  const root: Pt = art.whip ? (art.whip.from[0] === 'head' ? [neck[0] + art.whip.from[1][0] - art.head.pivot[0], neck[1] + art.whip.from[1][1] - art.head.pivot[1]] : from(art.whip.from[1], art.body.pivot)) : [0, 0];
  const hang: Pt | null = art.whip?.rest ? [root[0] + art.whip.rest[0] + Math.sin(t * 0.045) * 4, root[1] + art.whip.rest[1] + breath * 2] : null;
  if (hang) p.whip = { to: hang, n: 0 };
  const raise = (k: number) => {
    if (!art.arms) return;
    p.near = { to: between(rn, [sn[0] + long * 0.5, sn[1] - long * 0.6], k), n: 0 };
    p.far = { to: between(rf, [sf[0] - long * 0.42, sf[1] - long * 0.62], k), n: 0 };
  };

  if (m.duel > 0) {
    // Hand against hand, or head against head
    const lock = m.duel >= DUEL_LOCK;
    const mid = local(gx + facing * LOCKED, GROUND_Y - 150);
    const k = lock ? 1 : into(m.duel / DUEL_LOCK);
    const shiver = lock ? Math.sin(t * 1.9) * 1.6 : 0;
    p.lean = 7 * k + shiver * 0.4;
    p.roar = m.duel > 8;
    if (art.arms) {
      p.near = { to: between(rn, [mid[0] - 6 + shiver, mid[1] + 22], k), n: 1 };
      p.far = { to: between(rf, [mid[0] - 4 - shiver, mid[1] - 8], k), n: 1 };
    }
    if (art.strikes === 'whip') p.whip = { to: between(hang ?? root, [mid[0] - 10, mid[1] + 34], k), n: 1 };
    if (!art.arms || art.strikes === 'head') p.head = [14 * k + shiver, 6 * k];
    p.over = true;
    return p;
  }

  switch (stand) {
    case 'rising': {
      const k = clamp((af - 2) / 20, 0, 1);
      // It comes out faster than it stops
      p.dy = 150 * (1 - out(k)) + (k >= 1 ? -Math.sin(clamp((af - 22) / 10, 0, 1) * Math.PI) * 4 : 0);
      p.roar = af > 9;
      raise(Math.sin(clamp((af - 6) / 28, 0, 1) * Math.PI));
      break;
    }
    case 'striking': {
      const d = landsAt(g, meta.blow);
      const target = local(g.at, meta.blow === 'cut' ? GROUND_Y - 62 : GROUND_Y);
      const wind = af < d - 6 ? out(af / (d - 10)) : 1 - out((af - d + 6) / 9);
      p.lean = af < d - 6 ? -7 * wind : 11 * (1 - wind) * (1 - out((af - d - 10) / 14));
      p.roar = af > 6 && af < d + 14;
      if (meta.blow === 'breath') {
        p.head = [-6 * wind + (af >= d ? 5 : 0), -5 * wind + (af >= d ? 5 : 0)];
        p.headTurn = -14 * wind + (af >= d ? 13 : 0);
        p.roar = af > d - 9 && af < d + 36;
        if (art.arms) p.far = { to: between(rf, [rf[0] - 10, rf[1] - long * 0.3], wind), n: 0 };
        break;
      }
      p.over = true;
      const strike = (s: Pt, r: Pt, reach: number, height: number) => way(meta.blow, af, d, s, r, target, reach, height);
      if (art.strikes === 'arm') p.near = strike(sn, rn, long, tall);
      else if (art.strikes === 'whip') p.whip = strike(root, hang ?? root, Math.max(60, Math.hypot(...(art.whip?.rest ?? [0, 70]))), 9);
      else {
        // The head itself: `way` gives the place of its mouth
        const mouth: Pt = [neck[0] + art.mouth[0] - art.head.pivot[0], neck[1] + art.mouth[1] - art.head.pivot[1]];
        const r = strike(mouth, mouth, 58, 12);
        p.head = [r.to[0] - mouth[0], r.to[1] - mouth[1]];
        p.headTurn = clamp(Math.atan2(p.head[1], Math.abs(p.head[0]) + 40) / RAD, -40, 46) * 0.7;
        p.roar = af > 4 && af < d;
      }
      break;
    }
    case 'wrath':
      p.roar = true;
      if (meta.wrath === 'crush') {
        // It jumps, and comes down with all its weight
        const jump = clamp((af - 12) / 14, 0, 1);
        const fall = clamp((af - 34) / 10, 0, 1);
        p.sy = af < 12 ? 1 - 0.14 * out(af / 12) : af < 44 ? 1.08 : 1 - 0.2 * Math.sin(clamp((af - 44) / 12, 0, 1) * Math.PI);
        p.sx = 2 - p.sy;
        p.dy = af < 34 ? -190 * out(jump) : -190 * (1 - into(fall));
        raise(af < 44 ? out(af / 14) : 1 - out((af - 44) / 10));
        p.over = af > 30;
      } else if (meta.wrath === 'ray') {
        const k = out(af / 14);
        p.head = [6 * k, -4 * k];
        p.headTurn = af < 28 ? -14 * k : 8 + Math.sin(t * 1.4) * 1.5;
        p.lean = af < 28 ? -6 * k : 6;
        raise(0.5 * k);
      } else raise(out(af / 12) * (0.85 + Math.sin(t * 0.4) * 0.12));
      break;
    case 'leaving': {
      const k = af / Math.max(1, g.total);
      p.dy = 130 * into(k);
      p.alpha = 1 - into(k);
      break;
    }
    case 'broken':
      p.broken = af / Math.max(1, g.total);
      p.alpha = 1 - into(p.broken);
      p.roar = true;
      break;
    default:
  }
  // It feels the blows that it takes
  if (g.flash > 0) p.lean -= g.flash * 0.6;
  return p;
}

// --------------------------------------------------------------- the puppet

type Put = (name: string, at: Pt, deg: number, sx?: number, sy?: number, shade?: number) => void;

/** Puts every piece in its place. `part`: what goes behind the fighters, or what strikes over them. */
function assemble(art: GiantArt, p: Pose, t: number, part: 'back' | 'front', put: Put): void {
  const cos = Math.cos(p.lean * RAD);
  const sin = Math.sin(p.lean * RAD);
  /** A point of the body, that leans from its base. */
  const lean = ([x, y]: Pt): Pt => [x * cos - y * sin, x * sin + y * cos];
  const joint = (q: Pt) => lean(from(q, art.body.pivot));

  const arm = (shoulder: Pt, r: Reach, shade: number, bend: number) => {
    const a = art.arms!;
    const s = joint(shoulder);
    const [l1, l2] = [a.upper.tip[1] - a.upper.pivot[1], a.fore.tip[1] - a.fore.pivot[1]];
    const [dx, dy] = [r.to[0] - s[0], r.to[1] - s[1]];
    const far = Math.max(4, Math.hypot(dx, dy));
    const stretch = Math.max(1, far / (l1 + l2 - 1));
    const [u, v] = [l1 * stretch, l2 * stretch];
    const base = Math.atan2(dy, dx);
    const bent = Math.acos(clamp((u * u + far * far - v * v) / (2 * u * far), -1, 1)) * bend;
    const e: Pt = [s[0] + Math.cos(base + bent) * u, s[1] + Math.sin(base + bent) * u];
    const wrist = Math.atan2(r.to[1] - e[1], r.to[0] - e[0]);
    const down = (rad: number) => rad / RAD - 90;
    put('upper0', s, down(base + bent), 1, stretch, shade);
    // Flat on the floor when it strikes from above
    const hand = down(wrist);
    put(`hand${r.n % a.hand.frames}`, r.to, r.n ? clamp(hand, -88, 30) * 0.75 : hand * 0.6, 1, 1, shade);
    put('fore0', e, down(wrist), 1, stretch, shade);
  };

  const neck = joint(art.neck);
  const headAt: Pt = [neck[0] + p.head[0], neck[1] + p.head[1]];
  const chain = (a: Pt, b: Pt, sag: number, n: number, grow = 0) => {
    const c: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag];
    const at = (k: number): Pt => [(1 - k) ** 2 * a[0] + 2 * k * (1 - k) * c[0] + k * k * b[0], (1 - k) ** 2 * a[1] + 2 * k * (1 - k) * c[1] + k * k * b[1]];
    const step = Math.hypot(b[0] - a[0], b[1] - a[1]) + Math.abs(sag) * 0.7;
    const wide = Math.max(0.5, (step / n / art.whip!.link.w) * 1.5);
    for (let i = 0; i < n; i++) {
      const [q, w] = [at((i + 0.5) / n), at((i + 0.9) / n)];
      put('link0', q, Math.atan2(w[1] - q[1], w[0] - q[0]) / RAD, wide, 1 - (grow * i) / n);
    }
    const [y, z] = [at(0.94), at(1)];
    return Math.atan2(z[1] - y[1], z[0] - y[0]) / RAD;
  };
  const whip = () => {
    if (!p.whip || !art.whip || art.strikes === 'head') return;
    const root: Pt = art.whip.from[0] === 'head' ? [headAt[0] + art.whip.from[1][0] - art.head.pivot[0], headAt[1] + art.whip.from[1][1] - art.head.pivot[1]] : joint(art.whip.from[1]);
    if (Math.hypot(p.whip.to[0] - root[0], p.whip.to[1] - root[1]) < 6) return;
    const deg = chain(root, p.whip.to, p.whip.n ? -8 : 6, art.whip.links, 0.35);
    if (art.whip.tip) put(`tip${p.whip.n % art.whip.tip.frames}`, p.whip.to, deg);
  };
  const head = () => {
    if (art.strikes === 'head' && art.whip && Math.hypot(...p.head) > 9) chain(neck, headAt, -10, art.whip.links);
    put(`head${p.roar ? 1 : 0}`, headAt, p.lean + p.headTurn);
  };

  const headOver = p.over && art.strikes === 'head';
  if (part === 'front') {
    if (!p.over) return;
    if (headOver) head();
    if (art.strikes === 'whip') whip();
    if (art.arms && p.near && art.strikes === 'arm') arm(art.arms.near, p.near, 0, -1);
    return;
  }
  if (art.back) put(`back${Math.floor(t / 8) % art.back.frames}`, joint(art.back.at), p.lean + Math.sin(t * 0.05) * (art.back.sway ?? 2));
  if (art.arms && p.far) arm(art.arms.far, p.far, 0.34, 1);
  if (art.headBehind && !headOver) head();
  put('body0', [0, 0], p.lean);
  if (!art.headBehind && !headOver) head();
  if (!(p.over && art.strikes === 'whip')) whip();
  if (art.arms && p.near && !(p.over && art.strikes === 'arm')) arm(art.arms.near, p.near, 0, -1);
}

const twins = (m: MatchView) => m.fighters[0].kind === m.fighters[1].kind;

function drawPuppet(c: SkCanvas, m: MatchView, scene: GiantScene, i: number, part: 'back' | 'front'): void {
  const g = m.giants[i];
  const f = m.fighters[i];
  const sheet = getGiant(f.kind);
  if (!isOut(g) || !sheet || (m.superFreeze > 0 && standOf(g) === 'rising')) return;
  const art = GIANT_ART[f.kind];
  const turn = scene.turn[i];
  const p = poseOf(art, m, i, scene.x[i], turn);
  if (p.alpha <= 0.02) return;
  // A Super of its fighter has the stage for itself
  const own = ['super', 'ultra', 'fused', 'feral_super'].includes(f.action);
  const alpha = p.alpha * (own ? 0.45 : 1);
  const { sprite: paint } = getPaints();

  c.save();
  const rising = standOf(g) === 'rising' || standOf(g) === 'leaving';
  if (rising) c.clipRect(Skia.XYWHRect(scene.x[i] - 600, -900, 1200, 900 + GROUND_Y + 8), ClipOp.Intersect, false);
  c.translate(scene.x[i], GROUND_Y + 6 + p.dy * PX);
  const wide = (turn < 0 ? -1 : 1) * Math.max(0.25, Math.abs(turn));
  c.scale(wide * PX * p.sx, PX * p.sy);

  const pass = (use: SkPaint, a: number, dx = 0, dy = 0, shaded = false) => {
    let k = 0;
    assemble(art, p, m.frame, part, (name, at, deg, sx = 1, sy = 1, shade = 0) => {
      const fr = sheet.frames.get(name);
      if (!fr) return;
      k++;
      const b = p.broken;
      const [bx, by, bt] = b ? [(hash2(k, 1, 5) - 0.5) * 190 * out(b), -Math.sin(b * Math.PI * 0.8) * (20 + hash2(k, 2, 5) * 60) + b * b * 70, (hash2(k, 3, 5) - 0.5) * 300 * b] : [0, 0, 0];
      c.save();
      c.translate(at[0] + dx + bx, at[1] + dy + by);
      if (deg + bt) c.rotate(deg + bt, 0, 0);
      if (sx !== 1 || sy !== 1) c.scale(sx, sy);
      const to = Skia.XYWHRect(-fr.ax, -fr.ay, fr.w, fr.h);
      use.setAlphaf(a);
      c.drawImageRectOptions(sheet.image, fr.src, to, NEAREST.filter, NEAREST.mipmap, use);
      if (shaded && shade) {
        const dark = silhouette('#0d0a24');
        dark.setAlphaf(shade * a);
        c.drawImageRectOptions(sheet.image, fr.src, to, NEAREST.filter, NEAREST.mipmap, dark);
      }
      c.restore();
    });
  };
  // Whose it is, all around it
  const rim = silhouette(SIDES[i]);
  const side = 0.8 * alpha;
  if (!p.broken) for (const [dx, dy] of [[-1.5, -1], [1.5, -1]]) pass(rim, side, dx, dy);
  pass(paint, alpha, 0, 0, true);
  paint.setAlphaf(1);
  if (twins(m) && i === 1) pass(silhouette('#b3123f'), 0.3 * alpha);
  if (g.flash > 4) pass(silhouette('#ffffff'), 0.5 * alpha);
  c.restore();
}

// ----------------------------------------------------------------- the scene

/** Before the fighters: the giants, and the floor that they break. */
export function drawGiants(c: SkCanvas, m: MatchView, scene: GiantScene): void {
  // Whoever strikes goes over the other one
  const order = standOf(m.giants[0]) === 'striking' || standOf(m.giants[0]) === 'wrath' ? [1, 0] : [0, 1];
  for (const i of order) {
    const g = m.giants[i];
    if (!isOut(g) || (m.superFreeze > 0 && standOf(g) === 'rising')) continue;
    const tones = GIANT_ART[m.fighters[i].kind].tones;
    const x = scene.x[i];
    const stand = standOf(g);
    if (stand !== 'broken') {
      oval(c, x, GROUND_Y + 5, 112, 11, '#08081a', 0.4);
      oval(c, x, GROUND_Y + 5, 118 + Math.sin(m.frame * 0.1) * 5, 12, SIDES[i], 0.22);
    }
    drawPuppet(c, m, scene, i, 'back');
    if (stand === 'rising') {
      const k = g.frame / 24;
      rubble(c, tones, x, k, 260, 190);
      rubble(c, tones, x + 30, k * 1.2 - 0.1, 200, 130);
      ring(c, x, GROUND_Y, 50 + k * 170, 0.16, tones[1], 1 - k);
    } else if (stand === 'standing' || stand === 'striking') {
      // Something of it is always in the air
      for (let n = 0; n < 6; n++) {
        const life = (m.frame * (0.6 + (n % 3) * 0.2) + n * 37) % 150;
        const s = n % 3 ? 3 : 5;
        rect(c, x + Math.sin(n * 2.3) * 92 + Math.sin(m.frame * 0.05 + n) * 6, GROUND_Y - life, s, s, tones[1 + (n % 3)], (1 - life / 150) * 0.8);
      }
    } else if (stand === 'broken') {
      const k = g.frame / Math.max(1, g.total);
      ring(c, x, GROUND_Y - 110, 30 + out(k) * 170, 0.9, tones[1], 1 - k);
      rubble(c, tones, x, k, 340, 200);
    } else if (stand === 'wrath' && GIANTS[m.fighters[i].kind].wrath === 'crush' && g.frame > 42) {
      const k = (g.frame - 43) / 26;
      ring(c, g.at, GROUND_Y - 4, 50 + out(k) * 230, 0.2, tones[1], 1 - k);
      rubble(c, tones, g.at, k, 380, 170);
    }
  }
}

/** Over the fighters: the hand that strikes, its trail, and the breath. */
export function drawGiantsFront(c: SkCanvas, m: MatchView, scene: GiantScene): void {
  m.giants.forEach((g, i) => {
    if (!isOut(g)) return;
    drawPuppet(c, m, scene, i, 'front');
    if (m.superFreeze > 0 || m.duel) return;
    const f = m.fighters[i];
    const meta = GIANTS[f.kind];
    const art = GIANT_ART[f.kind];
    const face = g.side || 1;
    if (standOf(g) === 'striking') {
      const d = landsAt(g, meta.blow);
      if (meta.blow === 'cut') cutTrail(c, art, g.at, face, g.frame - d + 4);
      if (meta.blow === 'sweep' && g.frame > d - 5 && g.frame < d + 10) sweepTrail(c, art, g.at, face, (g.frame - d + 5) / 15, m.frame);
      if (meta.blow === 'breath' && g.frame >= d - 7 && g.frame < d + 34) stream(c, art, mouthOf(art, m, scene, i), [g.at + face * 118, GROUND_Y - 40], 40, (g.frame - d + 7) / 41, m.frame, 7);
      // It gathers in its mouth before it comes out
      if (meta.blow === 'breath' && g.frame < d) gather(c, art, mouthOf(art, m, scene, i), g.frame / d, m.frame);
    } else if (standOf(g) === 'wrath' && meta.wrath === 'ray') {
      const mouth = mouthOf(art, m, scene, i);
      if (g.frame < 30) gather(c, art, mouth, g.frame / 30, m.frame, 2);
      else if (g.frame < 80) ray(c, art, mouth, face, f.x + face * 640, (g.frame - 30) / 50, m.frame);
    }
  });
  if (m.duel >= DUEL_LOCK) drawClash(c, m, scene);
}

/** Where its mouth is, in the arena. */
function mouthOf(art: GiantArt, m: MatchView, scene: GiantScene, i: number): Pt {
  const p = poseOf(art, m, i, scene.x[i], scene.turn[i]);
  const neck = from(art.neck, art.body.pivot);
  const [lx, ly] = [neck[0] + p.head[0], neck[1] + p.head[1]];
  const [cos, sin] = [Math.cos(p.lean * RAD), Math.sin(p.lean * RAD)];
  const turn = (p.lean + p.headTurn) * RAD;
  const [mx, my] = from(art.mouth, art.head.pivot);
  const x = lx * cos - ly * sin + mx * Math.cos(turn) - my * Math.sin(turn);
  const y = lx * sin + ly * cos + mx * Math.sin(turn) + my * Math.cos(turn);
  return [scene.x[i] + (scene.turn[i] < 0 ? -1 : 1) * x * PX, GROUND_Y + 6 + (y + p.dy) * PX];
}

function gather(c: SkCanvas, art: GiantArt, [x, y]: Pt, k: number, t: number, big = 1): void {
  for (let n = 0; n < 12; n++) {
    const near = 1 - ((k * 1.6 + n * 0.137) % 1);
    const a = n * 2.4 + t * 0.05;
    rect(c, x + Math.cos(a) * 74 * near - 3, y + Math.sin(a) * 60 * near - 3, 6, 6, art.tones[n % 4], 1 - near * 0.6);
  }
  const r = (5 + 13 * k + Math.sin(t * 0.9) * 2) * big;
  oval(c, x, y, r, r, art.tones[2], 0.7);
  oval(c, x, y, r * 0.55, r * 0.55, art.tones[0], 0.95);
}

/** What comes out of its mouth, wider as it goes. */
function stream(c: SkCanvas, art: GiantArt, [x0, y0]: Pt, [x1, y1]: Pt, wide: number, k: number, t: number, puffs: number): void {
  const go = clamp(k * 5, 0, 1);
  const fade = clamp((1 - k) * 5, 0, 1);
  const [ex, ey] = [mix(x0, x1, go), mix(y0, y1, go)];
  const len = Math.hypot(x1 - x0, y1 - y0) || 1;
  const [nx, ny] = [-(y1 - y0) / len, (x1 - x0) / len];
  [[1, 3, 0.5], [0.72, 2, 0.75], [0.42, 1, 0.85], [0.18, 0, 1]].forEach(([w, tone, a], n) => {
    const r = wide * w * go * (0.4 + 0.6 * fade) + Math.sin(t * 0.8 + n) * 3;
    const s = 7 * w + 2;
    poly(c, [x0 + nx * s, y0 + ny * s, ex + nx * r, ey + ny * r, ex - nx * r, ey - ny * r, x0 - nx * s, y0 - ny * s], art.tones[tone], a * fade);
  });
  for (let n = 0; n < puffs * 2; n++) {
    const q = (t * 0.05 + n * 0.618) % 1;
    if (q > go) continue;
    const r = (6 + q * wide * 0.52) * (0.8 + hash2(n, 1, 3) * 0.5);
    const off = Math.sin(t * 0.3 + n * 2) * wide * q * 0.7;
    oval(c, mix(x0, x1, q) + nx * off, mix(y0, y1, q) + ny * off, r, r * 0.86, art.tones[n % 3 ? 2 : 1], 0.55 * fade);
  }
  oval(c, x1, GROUND_Y + 2, 110 * go, 12, art.tones[1], 0.5 * fade);
}

/** From its mouth to the floor in front of it, and then all along the arena. */
function ray(c: SkCanvas, art: GiantArt, [x0, y0]: Pt, face: number, x1: number, k: number, t: number): void {
  const go = clamp(k * 6, 0, 1);
  const fade = clamp((1 - k) * 5, 0, 1);
  const bend = x0 + face * 96;
  const y = GROUND_Y - 50;
  const end = mix(bend, x1, go);
  [[1, 3, 0.55], [0.76, 2, 0.8], [0.48, 1, 0.9], [0.22, 0, 1]].forEach(([w, tone, a], n) => {
    const r = 46 * w * (0.25 + 0.75 * fade) + Math.sin(t * 0.9 + n * 2) * 3;
    poly(c, [x0, y0 - 12 * w, bend, y - r, end, y - r, end + face * r * 0.8, y, end, y + r, bend, y + r, x0, y0 + 14 * w], art.tones[tone], a * fade);
  });
  for (let n = 0; n < 16; n++) {
    const q = (t * 0.07 + n * 0.618) % 1;
    const s = 5 + (n % 3) * 4;
    rect(c, mix(bend, end, q), y + (hash2(n, 2, 4) - 0.5) * 100, s * 2.4, s * 0.7, art.tones[n % 2], fade);
  }
  for (let n = 0; n < 7; n++) oval(c, mix(bend, end, (n + 0.5) / 7), GROUND_Y + 2, 40 + Math.sin(t * 0.5 + n) * 8, 7, art.tones[2], 0.6 * fade);
}

function cutTrail(c: SkCanvas, art: GiantArt, at: number, face: number, age: number): void {
  if (age < 0 || age > 13) return;
  const k = age / 13;
  const [x0, x1] = [at - face * 124, at + face * 118];
  const y = GROUND_Y - 88;
  // Three marks, one over another, that close from the back
  for (let n = 0; n < 3; n++) {
    const dy = (n - 1) * 19;
    const a = mix(x0, x1, into(k) * 0.8);
    const b = mix(x0, x1, clamp(age / 5, 0, 1));
    const w = (8 - Math.abs(n - 1) * 2) * (1 - k);
    poly(c, [a, y + dy - 10, (a + b) / 2, y + dy - w, b, y + dy + 7, (a + b) / 2, y + dy + w], art.tones[n === 1 ? 0 : 2], 0.95 * (1 - k * 0.5));
  }
}

function sweepTrail(c: SkCanvas, art: GiantArt, at: number, face: number, k: number, t: number): void {
  const x = mix(at - face * 118, at + face * 130, clamp(k * 1.2, 0, 1));
  for (let n = 0; n < 14; n++) {
    const q = n / 14;
    const s = 11 - q * 7;
    rect(c, x - face * q * 170 - s / 2, GROUND_Y - 4 - Math.abs(Math.sin(t * 0.4 + n * 1.7)) * (22 - q * 12) - s, s, s, art.tones[1 + (n % 3)], (1 - q) * (1 - k * 0.4));
  }
  oval(c, x, GROUND_Y + 2, 60, 7, art.tones[1], 0.6 * (1 - k));
}

/** Where they push: light that breaks out between them. */
function drawClash(c: SkCanvas, m: MatchView, scene: GiantScene): void {
  const x = (scene.x[0] + scene.x[1]) / 2;
  const y = GROUND_Y - 138;
  const t = m.frame;
  const tones = [0, 1].map((i) => GIANT_ART[m.fighters[i].kind].tones);
  const born = clamp((m.duel - DUEL_LOCK) / 10, 0, 1);
  const left = m.fighters[0].x <= m.fighters[1].x ? 0 : 1;
  for (let n = 0; n < 14; n++) {
    const a = (n / 14) * Math.PI * 2 + (t % 3) * 0.2;
    const long = (34 + hash2(n, t >> 2, 3) * 74) * born;
    const [ca, sa] = [Math.cos(a), Math.sin(a)];
    const side = ca < 0 ? left : 1 - left;
    poly(c, [x - sa * 5, y + ca * 5, x + ca * long, y + sa * long, x + sa * 5, y - ca * 5], n % 3 ? tones[side][1] : '#ffffff', 0.85);
  }
  oval(c, x, y, 24 + Math.sin(t * 0.9) * 5, 26, tones[left][2], 0.6);
  oval(c, x, y, 13, 15, '#ffffff', 0.95);
  if (m.duel < DUEL_LOCK + 16) ring(c, x, y, 30 + (m.duel - DUEL_LOCK) * 14, 0.85, '#ffffff', 1 - (m.duel - DUEL_LOCK) / 16);
  // The floor gives way under both
  for (const i of [0, 1]) for (let n = 0; n < 4; n++) {
    const q = (t * 0.05 + n * 0.25) % 1;
    rect(c, scene.x[i] + (n - 1.5) * 44, GROUND_Y - Math.sin(q * Math.PI) * 44, 7, 7, tones[i][3], 1 - q);
  }
}

/** Its blows as shots: the warning on the floor, and what its wrath throws. False: it is another one. */
export function drawGiantShot(c: SkCanvas, m: MatchView, p: ProjectileView): boolean {
  const kind = SHOTS[p.kind];
  if (kind !== 'blow' && kind !== 'wrath') return false;
  const f = m.fighters[p.owner === 1 ? 1 : 0];
  const art = GIANT_ART[f.kind];
  const meta = GIANTS[f.kind];
  const wait = p.age < p.delay;
  const after = p.age - p.delay;
  const t = m.frame;
  const k = clamp(p.age / Math.max(1, p.delay), 0, 1);
  if (kind === 'blow') {
    if (wait) {
      // Where it will hurt, and at what height
      const y = p.y;
      const [x0, w] = [p.x - p.w / 2, p.w];
      oval(c, p.x, GROUND_Y + 2, (w / 2) * (1.3 - 0.3 * k), 7, art.tones[2], 0.25 + 0.4 * k);
      oval(c, p.x, GROUND_Y + 2, (w / 2) * k, 5, art.tones[0], 0.7);
      if (meta.blow === 'cut' || meta.blow === 'sweep') for (let n = 0; n < 9; n++) if ((n + (t >> 2)) % 3) rect(c, x0 + (n / 9) * w, y - 1.5, w / 13, 3, art.tones[1], 0.3 + 0.5 * k);
      return true;
    }
    const q = after / 8;
    if (meta.blow === 'slam' || meta.blow === 'grasp') {
      ring(c, p.x, GROUND_Y - 2, 30 + q * 90, 0.2, art.tones[1], 1 - q);
      rubble(c, art.tones, p.x, q, 170, 90);
    }
    return true;
  }
  if (meta.wrath === 'crush') {
    if (wait) {
      oval(c, p.x, GROUND_Y + 2, 40 + 60 * k, 12, '#08081a', 0.3 + 0.35 * k);
      oval(c, p.x, GROUND_Y + 2, 96 * k, 8, art.tones[1], 0.4);
    }
    return true;
  }
  if (meta.wrath === 'ray') {
    if (wait) for (let n = 0; n < 12; n++) if ((n + (t >> 1)) % 3) rect(c, p.x - p.w / 2 + (n / 12) * p.w, GROUND_Y - 2, p.w / 16, 4, art.tones[1], 0.3 + 0.5 * k);
    return true;
  }
  // Rain
  const last = p.w > 90;
  const size = last ? 1.9 : 1;
  const sheet = getGiant(f.kind);
  if (!sheet) return true;
  if (wait) {
    oval(c, p.x, GROUND_Y + 2, (p.w / 2 + 8) * (1.5 - k * 0.5), 7, art.tones[2], 0.3 + 0.4 * k);
    drawShot(c, sheet, Math.floor(t / 3) % art.shot.frames, p.x, GROUND_Y - 34 * size - 330 * (1 - k * k), size, 1);
    return true;
  }
  const q = after / 15;
  if (q < 0.5) drawShot(c, sheet, 1 % art.shot.frames, p.x, GROUND_Y - 24 * size, size, 1 - q * 2);
  ring(c, p.x, GROUND_Y - 2, 24 * size + q * 80 * size, 0.2, art.tones[1], 1 - q);
  rubble(c, art.tones, p.x, q, 110 * size, 70 * size);
  return true;
}

function drawShot(c: SkCanvas, sheet: Sheet, n: number, x: number, y: number, size: number, alpha: number): void {
  const fr = sheet.frames.get(`shot${n}`);
  if (!fr) return;
  const { sprite: paint } = getPaints();
  paint.setAlphaf(alpha);
  c.save();
  c.translate(x, y);
  c.scale(PX * size, PX * size);
  c.drawImageRectOptions(sheet.image, fr.src, Skia.XYWHRect(-fr.ax, -fr.ay, fr.w, fr.h), NEAREST.filter, NEAREST.mipmap, paint);
  c.restore();
  paint.setAlphaf(1);
}

// ---------------------------------------------------------------- the words

/** Its head, huge, in the band of the call and of its wrath. */
export function drawGiantFace(c: SkCanvas, id: FighterId, x: number, y: number, flip: boolean, t: number): void {
  const sheet = getGiant(id);
  const fr = sheet?.frames.get(t > 12 ? 'head1' : 'head0');
  if (!sheet || !fr) return;
  const { sprite: paint } = getPaints();
  const s = Math.min(3.4, 170 / fr.h);
  c.save();
  c.translate(x + Math.sin(t * 1.3) * 1.5, y);
  c.scale(flip ? -s : s, s);
  c.drawImageRectOptions(sheet.image, fr.src, Skia.XYWHRect(-fr.w / 2, -fr.h / 2, fr.w, fr.h), NEAREST.filter, NEAREST.mipmap, paint);
  c.restore();
}

/** What the band of a call says, or nothing when it belongs to a Super. */
export function giantLabel(m: MatchView): string | null {
  const i = m.superOwner === 1 ? 1 : 0;
  const stand = standOf(m.giants[i]);
  const meta = GIANTS[m.fighters[i].kind];
  if (m.fighters[i].action === 'call' && stand === 'rising') return meta.name;
  return stand === 'wrath' && m.giants[i].frame === 0 ? meta.wrathName : null;
}

/** Under its fighter: what is left of its life, and of its time. */
export function drawGiantBars(c: SkCanvas, m: MatchView): void {
  m.giants.forEach((g, i) => {
    const stand = standOf(g);
    if ((stand !== 'standing' && stand !== 'striking') || m.duel) return;
    const x = m.fighters[i].x - 40;
    const y = GROUND_Y + 12 + (Math.abs(m.fighters[0].x - m.fighters[1].x) < 90 ? i * 12 : 0);
    rect(c, x - 2, y - 2, 84, 10, '#0a0a18', 0.9);
    rect(c, x, y, 80 * clamp(g.hp / Math.max(1, g.maxHp), 0, 1), 4, g.flash > 4 ? '#ffffff' : SIDES[i]);
    rect(c, x, y + 5, 80 * clamp(g.timer / 600, 0, 1), 1.5, '#ffe9a8');
  });
}

/** The duel: who is winning, and what has to be done. */
export function drawDuel(c: SkCanvas, m: MatchView, font: SkFont | null | undefined, vw: number, vh: number, top: number, playing: boolean): void {
  if (!m.duel) return;
  const mid = vw / 2;
  const y = top + (m.duel < DUEL_LOCK ? 62 : 40);
  const w = Math.min(280, vw * 0.4);
  const go = m.duel >= DUEL_LOCK;
  const pop = m.duel < 8 ? 1 + (8 - m.duel) * 0.12 : 1;
  if (!go) text(c, font, tr('GIANT DUEL'), mid, y, '#ffe9a8', Math.min(1.1, (vw - 60) / textW(tr('GIANT DUEL'), 1)) * pop, 0.5, '#c4431f');
  const k = clamp(0.5 + m.duelPush / 200, 0.02, 0.98);
  const x = mid - w / 2;
  rect(c, x - 3, y + 9, w + 6, 18, '#0a0a18');
  rect(c, x, y + 12, w * k, 12, SIDES[0]);
  rect(c, x + w * k, y + 12, w * (1 - k), 12, SIDES[1]);
  rect(c, x, y + 12, w, 4, '#ffffff', 0.35);
  rect(c, x + w * k - 3, y + 6, 6, 24, '#ffffff');
  rect(c, mid - 1, y + 9, 2, 18, '#0a0a18', 0.7);
  rect(c, x, y + 29, w * clamp((DUEL_FRAMES - m.duel) / (DUEL_FRAMES - DUEL_LOCK), 0, 1), 3, '#ffe9a8');
  if (go && playing) text(c, font, tr('MASH THE BUTTONS!'), mid, vh - 22, m.frame % 10 < 5 ? '#ffffff' : '#ffd83d', 0.8 + (m.frame % 10 < 5 ? 0.06 : 0), 0.5, '#a11d1d');
}

/** Whether the player can call theirs right now: half a bar, or a quarter to answer another one. */
export const callable = (m: MatchView): boolean => m.giants[0].ready > 0;
