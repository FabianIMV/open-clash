// ============================================================================
// Oriel turned inside out: the Obsidian Mantis. The glass that gives nothing
// back. Her wings of mirror are now a train of black shards, her collar cuts,
// and what is left of her pale lilac is only the line around her.
// ============================================================================

import type { FxArt, InverseArt } from '../art';
import { along, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, type RGBA } from '../pixels';
import { RigPainter, type Bones, type FullPose, type Pt, type Ramp } from '../rig';

/** Volcanic glass: from the deepest black to the light that slides on it. */
interface Glass {
  ink: RGBA;
  deep: RGBA;
  mid: RGBA;
  pale: RGBA;
  white: RGBA;
  /** The two colors that it steals from whoever looks. */
  cold: RGBA;
  warm: RGBA;
}

const glassOf = (c: Colors): Glass => ({ ink: hex(c.secondary), deep: hex(c.primary), mid: hex(c.skin), pale: hex(c.hair), white: hex(c.metal), cold: hex(c.glow), warm: hex(c.accent) });

/** A flat piece with corners, of one color. */
function facet(p: RigPainter, pts: Pt[], c: RGBA): void {
  const ys = pts.map((q) => q[1]);
  for (let y = Math.ceil(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const cuts: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      const [a, b] = [pts[i], pts[(i + 1) % pts.length]];
      if (a[1] <= y !== b[1] <= y) cuts.push(a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1]));
    }
    cuts.sort((a, b) => a - b);
    for (let i = 0; i + 1 < cuts.length; i += 2) for (let x = Math.round(cuts[i]); x <= Math.round(cuts[i + 1]); x++) p.px(x, y, c);
  }
}

const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;

/** A splinter from `a` to `b`: one side in the light, the other in the dark, and its edge. */
function shard(p: RigPainter, a: Pt, b: Pt, w: number, up: RGBA, low: RGBA, edge?: RGBA, line?: RGBA, belly = 0.35): void {
  const deg = angle(a, b);
  const mid = lerp(a, b, belly);
  // The lit side is the one that looks up
  const s = Math.cos(deg * RAD) >= -0.05 ? 90 : -90;
  const [top, bottom] = [along(mid, deg + s, w), along(mid, deg - s, w)];
  facet(p, [a, bottom, b], low);
  facet(p, [a, top, b], up);
  if (edge) {
    const n = Math.ceil(Math.hypot(b[0] - top[0], b[1] - top[1]));
    for (let i = 0; i <= n; i++) p.px(...lerp(top, b, i / n), edge);
  }
  p.end(line);
}

/** Smooth line through some points: `n` + 1 of them. */
function curve(knots: Pt[], n: number): Pt[] {
  const last = knots.length - 1;
  return Array.from({ length: n + 1 }, (_, k): Pt => {
    const at = (k / n) * last;
    const i = Math.min(last - 1, Math.floor(at));
    const t = at - i;
    const [a, b, c, d] = [knots[Math.max(0, i - 1)], knots[i], knots[i + 1], knots[Math.min(last, i + 2)]];
    const mix4 = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
    return [mix4(0), mix4(1)];
  });
}

/** The abdomen: long, in rings of glass, like the train of a dress. */
function train(p: RigPainter, b: Bones, pose: FullPose, ph: number, g: Glass): void {
  const z = b.zoom;
  const at = (x: number, y: number): Pt => {
    const q = along(along(b.hip, b.turn(0), x * z), b.turn(90), y * z);
    return [q[0], Math.min(q[1], b.ground[1] - 3 * z)];
  };
  const floor = (x: number, y: number): Pt => [b.ground[0] + x * z, b.ground[1] - y * z];
  const [wx, wy] = [pose.wind[0] - 8, pose.wind[1] + 3];
  const sway = Math.sin(ph) * 1.4;
  const knots: Pt[] =
    Math.abs(pose.spin) > 60
      ? [at(0, 0), floor(16, 6), floor(32, 5), floor(48, 3)]
      : pose.prop === 'lash'
        ? [at(-1, 1), at(-13, -4), floor(-2, 6), floor(28, 7), floor(58, 5)]
        : pose.prop === 'coil'
          ? [at(-1, 1), at(-16, 5), at(-32, 14), at(-34, 30), at(-22, 36)]
          : [at(-1, 1), at(-14 - wx * 0.3, 1), at(-29 - wx * 0.6, -6 + wy * 0.4 + sway * 0.5), at(-40 - wx * 0.5, -14 + wy * 0.9 + sway)];
  const n = 7;
  const pts = curve(knots, n);
  const wide = [3.4, 5.6, 7, 7.2, 6.2, 4.8, 3.2];
  shard(p, lerp(pts[n - 1], pts[n], 0.4), along(pts[n], angle(pts[n - 1], pts[n]), 6 * z), 2.2 * z, g.white, g.cold, undefined, g.ink);
  for (let i = n - 1; i >= 0; i--) {
    const [a, c] = [pts[i], pts[i + 1]];
    const deg = angle(a, c);
    const s = Math.cos(deg * RAD) >= -0.05 ? 90 : -90;
    const r = wide[i] * z;
    const [front, back] = [along(a, deg, -1.5 * z), along(c, deg, 2.6 * z)];
    const mid = lerp(a, c, 0.62);
    const [top, low] = [along(mid, deg + s, r), along(mid, deg - s, r)];
    const [topA, lowA] = [along(a, deg + s, r * 0.66), along(a, deg - s, r * 0.66)];
    facet(p, [front, lowA, low, back], g.ink);
    facet(p, [front, topA, top, back], g.deep);
    facet(p, [topA, top, lerp(top, back, 0.4), lerp(front, back, 0.35)], g.mid);
    // The light goes from one ring to the next
    const lit = (i + Math.floor(ph * 0.5)) % 3;
    facet(p, [lerp(topA, top, 0.35), top, lerp(front, back, 0.6)], lit === 0 ? g.white : lit === 1 ? g.pale : g.mid);
    facet(p, [low, lerp(lowA, low, 0.4), lerp(low, back, 0.45)], i % 2 ? g.warm : g.cold);
    p.end(g.ink);
  }
}

/** The wings, closed over the train or open like a fan of knives. */
function wings(p: RigPainter, b: Bones, pose: FullPose, ph: number, g: Glass): void {
  const z = b.zoom;
  if (Math.abs(pose.spin) > 60) return;
  const root = lerp(b.hip, b.neck, 0.66);
  const open = pose.prop === 'open';
  const lift = Math.max(-12, Math.min(26, -pose.wind[1] * 1.6)) + Math.sin(ph) * 2;
  const count = open ? 5 : 3;
  for (let i = 0; i < count; i++) {
    const deg = b.turn(open ? 196 - i * 23 : 206 - lift * 0.4 - i * (12 + lift * 0.14));
    const long = open ? 33 - Math.abs(i - 2) * 2.5 : 36 - i * 5;
    const from = along(root, deg, 3 * z);
    shard(p, from, along(from, deg, long * z), (open ? 4 : 3.4) * z, i % 2 ? g.mid : g.pale, i % 2 ? g.ink : g.deep, i % 2 ? g.cold : g.white, g.ink, 0.6);
  }
}

/** Two more pairs of legs, as thin as a crack. */
function legs(p: RigPainter, b: Bones, pose: FullPose, ph: number, far: boolean, g: Glass): void {
  const z = b.zoom;
  if (Math.abs(pose.spin) > 60) return;
  const air = Math.min(pose.footN[1], pose.footF[1]);
  const c: Ramp = far ? [g.ink, g.ink, g.deep] : [g.ink, g.deep, g.pale];
  for (const [i, x, up] of far ? [[0, -14, 13], [1, 19, 12]] : [[0, -23, 11], [1, 24, 15]]) {
    const from: Pt = [b.hip[0] + (i ? 2 : -2) * z, b.hip[1] - 3 * z];
    const step = Math.max(0, Math.sin(ph * 1.05 + i * 2.6 + (far ? 1.4 : 0))) * 2;
    const foot: Pt = [b.hip[0] + x * (air > 1 ? 0.7 : 1) * z, b.ground[1] - (air > 1 ? air * 0.6 + 2 : far ? 2 : 0.6) * z - step * z];
    const knee: Pt = [from[0] + (foot[0] - from[0]) * 0.62, Math.min(from[1], foot[1]) - (up - 6 - step * 0.5) * z];
    p.limb(knee, foot, 1.3 * z, 0.4 * z, c);
    p.end(g.ink);
    p.limb(from, knee, 1.7 * z, 1.2 * z, c);
    p.end(g.ink);
    p.px(...knee, i ? g.cold : g.warm);
  }
}

/** The scythe: folded against the arm, or open. `rel`, from the direction of the forearm. */
function scythe(p: RigPainter, elbow: Pt, hand: Pt, z: number, rel: number, g: Glass, far: boolean): void {
  const deg = angle(elbow, hand) + rel;
  const go = (x: number, y: number): Pt => along(along(hand, deg, x * z), deg - 90, y * z);
  const shade = (c: RGBA) => (far ? mix(c, g.ink, 0.4) : c);
  // Thorns of the arm
  const arm = angle(elbow, hand);
  for (const t of [0.35, 0.6, 0.85]) p.limb(along(lerp(elbow, hand, t), arm - 90, 1.2 * z), along(lerp(elbow, hand, t), arm - 62, 5 * z), 1 * z, 0.4 * z, [shade(g.cold), shade(g.cold), shade(g.white)]);
  p.end(g.ink);
  // The back of the blade, its flat, and the edge that shines
  const back: Pt[] = [go(-3, -1.5), go(2, -4.4), go(10, -5), go(18, -2.6), go(25, 4.5)];
  const edge: Pt[] = [go(19, 2.4), go(11, 0.6), go(3, 1.4), go(-2, 2)];
  facet(p, [...back, ...edge], shade(g.deep));
  facet(p, [back[1], back[2], go(12, -2), go(3, -2)], shade(g.pale));
  facet(p, [back[2], back[3], go(19, 0), go(12, -2)], shade(g.mid));
  for (const [a, c] of [[edge[3], edge[2]], [edge[2], edge[1]], [edge[1], edge[0]], [edge[0], back[4]]]) p.limb(a, c, 0.75 * z, 0.75 * z, [shade(g.white), shade(g.white), shade(g.white)]);
  for (const x of [5, 9, 13]) p.limb(go(x, 1), go(x + 1.6, 3.6), 0.8 * z, 0.4 * z, [shade(g.cold), shade(g.cold), shade(g.cold)]);
  p.end(g.ink);
}

const FOLDED = -164;

function kit(c: Colors): Kit {
  const g = glassOf(c);
  const black: Ramp = [g.ink, g.deep, g.mid];
  const shine: Ramp = [g.ink, g.deep, g.pale];
  // Closed, one of the two, unless the pose says otherwise
  const near = (pose: FullPose) => (pose.prop === 'far' ? FOLDED : pose.weapon);
  const far = (pose: FullPose) => (pose.prop === 'near' ? FOLDED : pose.weapon);
  return {
    body: { legs: [15, 15.5], arms: [11.5, 12.5], legR: [3, 1.9, 1.1], armR: [2, 2.3, 1.6], torso: 24, waist: 2.1, chest: 5, shoulder: 3 },
    upper: black,
    fore: shine,
    hand: black,
    handR: 1.8,
    thigh: shine,
    shin: black,
    boot: [g.ink, g.deep, g.cold],
    bootR: 1.3,
    // The thin stalk of a mantis, cut in facets
    trunk: (u, v) => {
      const cut = Math.floor(u * 6 + v * 0.9);
      if (v > 0.3) return cut % 3 === 1 ? [g.white, g.white, g.white] : [g.pale, g.pale, g.pale];
      return v > -0.35 ? (cut % 2 ? [g.mid, g.mid, g.mid] : [g.deep, g.deep, g.deep]) : [g.ink, g.ink, g.ink];
    },
    behind: (p, b, pose, ph) => {
      if (pose.prop !== 'lash') train(p, b, pose, ph, g);
      wings(p, b, pose, ph, g);
      legs(p, b, pose, ph, true, g);
      // Antennas
      const tilt = b.turn(90 - pose.tilt - pose.lean * 0.35);
      const top = along(along(b.neck, tilt, 15 * b.zoom), tilt - 90, 4 * b.zoom);
      for (const [k, d] of [[0, 46], [1, 14]]) {
        const mid = along(top, tilt + d + Math.sin(ph + k) * 4, 9 * b.zoom);
        const end = along(mid, tilt + d + 52 + Math.sin(ph + k) * 6, 11 * b.zoom);
        p.limb(top, mid, 0.8 * b.zoom, 0.7 * b.zoom, [g.mid, g.mid, g.pale]);
        p.limb(mid, end, 0.7 * b.zoom, 0.5 * b.zoom, [g.mid, g.pale, g.cold]);
        p.end(g.ink);
      }
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      legs(p, b, pose, ph + 0.5, false, g);
      if (pose.prop === 'lash') train(p, b, pose, ph, g);
      // The belt, that is still hers
      const up = angle(b.hip, b.neck);
      p.limb(along(b.hip, up + 90, 3 * z), along(b.hip, up - 90, 3.4 * z), 1.9 * z, 1.9 * z, [mix(g.cold, g.ink, 0.5), g.cold, g.white]);
      p.end(g.ink);
      // The collar, now of knives
      const root = lerp(b.hip, b.neck, 0.93);
      for (const [k, d, long] of [[0, 118, 15], [1, 92, 19], [2, 66, 21], [3, -100, 13], [4, -74, 17]]) {
        shard(p, along(root, up + d, 1 * z), along(root, up + d * 0.96, long * z), 3.2 * z, k % 2 ? g.pale : g.white, k % 2 ? g.deep : g.mid, k % 2 ? g.warm : undefined, g.ink, 0.5);
      }
    },
    weapon: (p, b, pose) => scythe(p, b.elbowF, b.handF, b.zoom, far(pose), g, true),
    front: (p, b, pose) => scythe(p, b.elbowN, b.handN, b.zoom * 1.1, near(pose), g, false),
  };
}

const HEAD = [
  '..........w.....w.........',
  '....w.....w.....w....w....',
  '....ww...qww...qww..ww....',
  '....qwo..qwo...qwo..wo....',
  '.....qOo.qOo..qOo..qOo....',
  '.....qOokqOokkqOokkOok....',
  '...kkOOOOOOOqqooooookk....',
  '.wtkkkkOOOOOqqqooookkk.t..',
  'wwTtTkkkOOOOqqqooookkTTtt.',
  'wtTtTtkkkOOOqqqoookkTtTtT.',
  'tTtTtTTkkOOOqqqoookTtTtTTT',
  'tTTtTtTTkOOOqqoookkTtTtTTT',
  'TTtTtTTtekkOOqoookeTTtTTTe',
  '.TTtTTtTTekOOqoookeTtTTTe.',
  '.eTTTtTTeEkOOqoookEeTTTeE.',
  '..eeTTTeeEkkOOqookEEeeeE..',
  '...EeeeEEk.kOOqook.kEEE...',
  '.....EEkk...kOOook..kk....',
  '............kOOqok........',
  '............kkOook........',
  '...........tkkOokkt.......',
  '...........TttkkttT.......',
  '............kT..Tk........',
];

const T: InverseArt['tones'] = ['#ffffff', '#9ff5ee', '#ff4fb0', '#54419c', '#120d26'];
const G: Glass = { ink: hex('#0e0a1e'), deep: hex('#241c44'), mid: hex('#463a80'), pale: hex('#9288d0'), white: hex('#ffffff'), cold: hex('#4df5e2'), warm: hex('#ff4fb0') };
const LILAC = hex('#c9b4ff');

/** An effect painted with the tools of the bodies, once for each frame. */
function drawn(frames: number, w: number, h: number, draw: (p: RigPainter, n: number) => void, standing = false): FxArt {
  const done: RigPainter[] = [];
  return {
    frames,
    w,
    h,
    standing,
    at: (n, x, y) => {
      if (!done[n]) {
        done[n] = new RigPainter(w, h);
        draw(done[n], n);
      }
      const c = done[n].out.get(Math.floor(x + w / 2), Math.floor(y + h / 2));
      return c[3] ? c : null;
    },
  };
}

/** Three cuts as straight as a ruler, that later remember they were glass. */
const slash = drawn(5, 62, 60, (p, n) => {
  for (let i = 0; i < 3; i++) {
    const from: Pt = [21 + i * 17, 3 + i * 3];
    const to: Pt = [2 + i * 18, 50 + i * 3];
    const deg = angle(from, to);
    if (n < 3) {
      const [a, b] = n === 0 ? [0, 0.55 - i * 0.12] : [n === 2 ? 0.12 : 0, 1];
      shard(p, lerp(from, to, a), lerp(from, to, b), [2.2, 4, 3][n], G.white, i % 2 ? G.warm : G.cold, undefined, G.ink);
      continue;
    }
    for (let k = 0; k < 4; k++) {
      const at = along(lerp(from, to, 0.14 + k * 0.24), deg + 90, (hash2(i, k, 3) - 0.4) * (n - 2) * 9);
      const turn = deg + hash2(k, i, 4) * 90 * (n - 2);
      const long = (n === 3 ? 7 : 4) * (0.7 + hash2(k, i, 9) * 0.6);
      shard(p, at, along(at, turn, long), n === 3 ? 1.9 : 1.3, k % 2 ? G.white : G.pale, k % 2 ? G.cold : G.warm, undefined, G.ink);
    }
  }
});

/** A moth made of four splinters. */
const shot = drawn(4, 36, 30, (p, n) => {
  const flap = [62, 24, -20, 22][n];
  const body: Pt = [19, 16];
  const wing = (deg: number, long: number, far: boolean) => shard(p, body, along(body, deg, long), 3.8, far ? G.mid : G.white, far ? G.deep : G.pale, far ? G.warm : G.cold, G.ink, 0.62);
  wing(100 + flap * 0.5, 13, true);
  wing(152 + flap * 0.4, 12, true);
  shard(p, [23, 15], [6, 20], 2.4, G.mid, G.ink, G.warm, G.ink, 0.3);
  wing(122 + flap, 15, false);
  wing(170 + flap * 0.7, 14, false);
  p.ball([24, 14.6], 3, [G.deep, G.deep, G.mid]);
  p.end(G.ink);
  p.px(25, 14, G.cold);
  p.px(26, 14, G.white);
  p.limb([26, 12], [31, 7 + (n % 2)], 0.6, 0.5, [G.pale, G.pale, G.white]);
  p.end(G.ink);
  p.out.outline(LILAC);
});

/** A mirror that breaks in the air. */
const burst = drawn(5, 50, 50, (p, n) => {
  const far = [2, 5, 10, 15, 19][n];
  const long = [14, 19, 15, 10, 6][n];
  for (let i = 0; i < 11; i++) {
    const deg = i * 32.7 + 8;
    const r = far * (0.8 + hash2(i, 1, 6) * 0.35);
    const from = along([25, 25], deg, r);
    const turn = deg + (n > 1 ? (hash2(i, 2, 6) - 0.5) * 50 * (n - 1) : 0);
    const tone = i % 3;
    shard(p, from, along(from, turn, long * (0.6 + hash2(i, 5, 6) * 0.5)), [3, 4.4, 4, 3, 2][n], tone === 0 ? G.white : tone === 1 ? G.pale : G.mid, tone === 0 ? G.cold : tone === 1 ? G.warm : G.deep, undefined, G.ink);
  }
  if (n < 2) {
    p.ball([25, 25], n ? 3 : 6, [G.cold, G.white, G.white]);
    p.end(G.ink);
  }
  p.out.outline(LILAC);
});

/** Two scythes that come out of the floor and join, as if they prayed. */
const fang = drawn(5, 54, 72, (p, n) => {
  const up = [0.4, 0.86, 1, 1, 0.5][n];
  const open = [15, 15, 7, 1, 2][n];
  const base = 71 + (1 - up) * 50;
  const scy = (s: number) => {
    const X = (x: number) => 27 + s * x;
    const top: Pt = [X(open * 0.5 - 1), base - 66];
    const out: Pt[] = [[X(9), base], [X(15 + open * 0.3), base - 20], [X(14 + open * 0.6), base - 40], [X(8 + open * 0.7), base - 56], top];
    const inn: Pt[] = [[X(5 + open * 0.55), base - 48], [X(7 + open * 0.5), base - 36], [X(6 + open * 0.3), base - 18], [X(2), base]];
    facet(p, [...out, ...inn], s > 0 ? G.deep : G.mid);
    facet(p, [out[1], out[2], inn[1], inn[2]], s > 0 ? G.ink : G.deep);
    facet(p, [out[2], out[3], inn[0]], s > 0 ? G.mid : G.pale);
    facet(p, [out[0], out[1], inn[2]], s > 0 ? G.mid : G.pale);
    const edge = [top, ...inn];
    for (let i = 0; i < 4; i++) p.limb(edge[i], edge[i + 1], 0.9, 0.9, [G.white, G.white, G.white]);
    for (const t of [0.15, 0.5, 0.85]) {
      const a = lerp(inn[1], inn[2], t);
      p.limb(a, [a[0] - s * 4, a[1] - 3], 1.2, 0.4, [G.cold, G.cold, G.cold]);
    }
    p.end(G.ink);
  };
  scy(1);
  scy(-1);
  // Splinters of the floor
  for (const [i, x, tall, lean] of [[0, 5, 16, -5], [1, 14, 11, -2], [2, 40, 12, 3], [3, 49, 18, 5], [4, 27, 13, 0]]) {
    shard(p, [x, 71], [x + lean, 71 - tall * (n === 0 || n === 4 ? 0.55 : 1)], 4, i % 2 ? G.pale : G.white, i % 2 ? G.deep : G.warm, undefined, G.ink, 0.1);
  }
  p.out.outline(LILAC);
}, true);

/** The black mirror, broken from one point: it is missing pieces, and the light crosses it. */
const crest = drawn(4, 92, 92, (p, n) => {
  const hit: Pt = [40, 40];
  const rim = (deg: number, k = 1): Pt => [46 + Math.cos(deg * RAD) * 29 * k, 46 - Math.sin(deg * RAD) * 37 * k];
  // Points of the frame
  for (let i = 0; i < 12; i++) {
    const deg = i * 30 + 15;
    shard(p, rim(deg, 1.02), rim(deg, i % 3 === 1 ? 1.24 : 1.14), 3, i % 2 ? G.pale : G.white, G.mid, undefined, G.ink, 0.2);
  }
  const cuts = [4, 38, 63, 96, 130, 158, 196, 222, 251, 290, 325, 364];
  for (let i = 0; i < cuts.length - 1; i++) {
    const [a, b] = [cuts[i] + 2, cuts[i + 1] - 2];
    // Three pieces fell, and one floats a bit away
    if (i === 2 || i === 6) continue;
    const loose = i === 9 ? 3 + (n % 2) : 0;
    const off = along([0, 0], (a + b) / 2, loose);
    const go = (q: Pt): Pt => [q[0] + off[0], q[1] + off[1]];
    const near = (d: number, k: number) => go(lerp(hit, rim(d, 0.93), k));
    const lit = (i + n * 3) % 11;
    facet(p, [near(a, 0.5), rim(a, 0.93), rim((a + b) / 2, 0.96), rim(b, 0.93), near(b, 0.42)].map((q, k) => (k % 4 ? go(q) : q)), i % 2 ? G.deep : G.ink);
    facet(p, [near(a, 0.62), go(rim(a, 0.93)), go(rim((a + b) / 2, 0.96)), near((a + b) / 2, 0.75)], lit < 2 ? G.white : lit < 4 ? G.pale : i % 2 ? G.mid : G.deep);
    p.end(LILAC);
    if (i % 3 === 0) continue;
    facet(p, [near(a, 0.08), near(a, 0.42), near(b, 0.34)], lit < 3 ? G.cold : i % 2 ? G.mid : G.deep);
    p.end(LILAC);
  }
  // The frame, open where the mirror gave way
  for (let d = 0; d < 360; d += 3) {
    if ((d > 66 && d < 92) || (d > 199 && d < 219)) continue;
    p.ball(rim(d), 1.7, d % 36 < 18 ? [G.mid, G.pale, G.white] : [G.deep, G.mid, G.pale]);
  }
  p.end(G.ink);
  p.out.outline(LILAC);
});

export const oriel: InverseArt = {
  colors: [
    { skin: '#463a80', hair: '#9288d0', primary: '#241c44', secondary: '#0e0a1e', accent: '#ff4fb0', metal: '#ffffff', boot: '#1a1433', glow: '#4df5e2' },
    { skin: '#7a2030', hair: '#e0705a', primary: '#430f22', secondary: '#1c0610', accent: '#4fc8ff', metal: '#fff4dc', boot: '#2a0914', glow: '#ffc83d' },
  ],
  aura: [['#7a4fff', '#ffc4f0'], ['#ff5a3a', '#ffe9a0']],
  line: ['#c9b4ff', '#ffb38a'],
  tones: T,
  kit,
  head: { calm: HEAD, shout: {
      18: '............kOOqok........',
      19: '..........ttkkOokktt......',
      20: '.........tt.keEEek.tt.....',
      21: '.........T..kkEEkk..T.....',
      22: '..........T..kkkk..T......',
    },
    hurt: {
      8: 'kkkkkkkkOOOOqqqookkkkkkkk.',
      9: 'eTkkkkkkkOOOqqqookkkkkkTe.',
      10: 'EeeTTkkkkOOOqqqookkkTTeeE.',
    },
  },
  headAt: [3, 4],
  palette: (c) => {
    const g = glassOf(c);
    return { k: g.ink, o: g.deep, O: g.mid, q: g.pale, w: g.white, t: mix(g.cold, g.white, 0.45), T: g.cold, e: g.warm, E: mix(g.warm, g.ink, 0.45) };
  },
  face: [-4, 44],
  poses: {
    // It prays: the hands high, and the scythes closed under them
    stand: { hip: [-3, 5], lean: 5, tilt: 5, footN: [-14, 0], footF: [9, 0], handN: [16, 0], handF: [21, -5], weapon: FOLDED, wind: [8, -3] },
    crouch: { hip: [-4, 17], lean: 20, tilt: 0, footN: [-14, 0], footF: [9, 0], handN: [16, 1], handF: [21, -3] },
    block: { hip: [-5, 7], lean: -2, tilt: 10, footN: [-14, 0], footF: [7, 0], handN: [13, 5], handF: [16, 9], weapon: 34 },
    block_low: { hip: [-5, 17], lean: 10, tilt: 8, footN: [-14, 0], footF: [8, 0], handN: [13, 5], handF: [16, 8], weapon: 34 },
    dash: { hip: [5, 9], lean: 48, tilt: -26, footN: [-18, 5], footF: [8, 1], handN: [15, 9], handF: [20, 3], wind: [15, 1] },
    light_a: { hip: [-2, 5], lean: 2, tilt: 0, footN: [-13, 0], footF: [9, 0], handN: [14, 2], handF: [12, -9], weapon: -60, prop: 'far' },
    light_c: { hip: [5, 6], lean: 18, tilt: -4, footF: [15, 0], footN: [-12, 0], handN: [14, 3], handF: [24, -2], weapon: -8, prop: 'far', wind: [12, -2] },
    light2_c: { hip: [6, 6], lean: 22, tilt: -6, footF: [16, 0], footN: [-12, 0], handN: [23, 2], handF: [18, -6], weapon: 14, prop: 'near', face: 'shout', wind: [12, -1] },
    low_c: { hip: [2, 18], lean: 36, tilt: -14, footF: [12, 0], footN: [-14, 0], handN: [13, 2], handF: [23, 10], weapon: -20, prop: 'far', wind: [9, 4] },
    heavy_a: { hip: [-5, 4], lean: -6, tilt: 2, footN: [-14, 0], footF: [7, 0], handN: [-11, -14], handF: [18, -2], weapon: -30, prop: 'near', face: 'shout', wind: [4, -5] },
    heavy_c: { hip: [8, 9], lean: 34, tilt: -14, footF: [19, 0], footN: [-14, 0], handN: [22, 9], handF: [16, -4], weapon: -16, prop: 'near', face: 'shout', wind: [15, 0], arcs: [{ at: [15, 30], r: 38, from: 132, to: -14, thick: 5 }] },
    sweep_c: { hip: [2, 18], lean: 40, tilt: -18, footF: [13, 0], footN: [-15, 0], handN: [22, 13], handF: [14, -3], weapon: -6, prop: 'near', face: 'shout', wind: [9, 5], arcs: [{ at: [6, 5], r: 48, from: 210, to: 350, thick: 5, flat: 0.2 }] },
    jump_up: { hip: [-1, 0], lean: 10, tilt: 0, footN: [-10, 2], footF: [5, 8], handN: [16, 2], handF: [21, -2], wind: [5, -9] },
    jump_fall: { hip: [-1, 0], lean: 2, tilt: 2, footN: [-10, 5], footF: [6, 8], handN: [-13, -7], handF: [21, -9], weapon: -34, wind: [5, 10], prop: 'open' },
    air_light_c: { hip: [2, 0], lean: 24, tilt: -8, footN: [-10, 9], footF: [3, 11], handN: [14, 3], handF: [24, 3], weapon: -10, prop: 'far', wind: [7, 6] },
    sky_a: { hip: [-1, -1], lean: -6, tilt: -2, footN: [-8, 9], footF: [5, 13], handN: [-12, -12], handF: [21, -12], weapon: -38, face: 'shout', wind: [4, -10], prop: 'open' },
    sky_c: { hip: [2, 3], lean: 50, tilt: -22, footN: [-15, 11], footF: [-5, 13], handN: [17, 16], handF: [22, 10], weapon: -14, face: 'shout', wind: [7, 14], prop: 'open', arcs: [{ at: [10, 22], r: 36, from: 116, to: -50, thick: 5 }] },
    air_heavy_c: { hip: [3, 2], lean: 40, tilt: -14, footN: [-12, 11], footF: [-1, 13], handN: [19, 13], handF: [22, 6], weapon: -20, prop: 'open', face: 'shout', wind: [8, 10], arcs: [{ at: [8, 24], r: 36, from: 110, to: -40, thick: 5 }] },
    // One scythe, the other, and both
    special_a: { hip: [-5, 5], lean: -4, tilt: 2, footN: [-14, 0], footF: [7, 0], handN: [-9, -13], handF: [20, -13], weapon: -34, face: 'shout', wind: [4, -5], prop: 'open' },
    special_c: { hip: [8, 8], lean: 30, tilt: -12, footF: [18, 0], footN: [-14, 0], handN: [22, 8], handF: [13, -12], weapon: -14, prop: 'near', face: 'shout', wind: [15, 0], arcs: [{ at: [15, 32], r: 40, from: 130, to: -12, thick: 5 }] },
    special_d: { hip: [9, 7], lean: 26, tilt: -8, footF: [18, 0], footN: [-13, 0], handN: [14, 4], handF: [25, -7], weapon: 12, prop: 'far', face: 'shout', wind: [15, -2], arcs: [{ at: [15, 32], r: 40, from: -20, to: 116, thick: 5 }] },
    // The train goes under it, and cuts at the height of the ankles
    skill_a: { hip: [-4, 13], lean: 14, tilt: -4, footN: [-14, 0], footF: [7, 0], handN: [15, 0], handF: [20, -4], wind: [-6, -2], prop: 'coil' },
    skill_c: { hip: [-3, 13], lean: 26, tilt: -14, footN: [-15, 0], footF: [8, 0], handN: [13, -8], handF: [19, -12], weapon: 30, face: 'shout', wind: [12, 6], prop: 'lash', arcs: [{ at: [10, 3], r: 52, from: 200, to: 350, thick: 4, flat: 0.16 }] },
    skill_d: { hip: [-3, 12], lean: 20, tilt: -8, footN: [-15, 0], footF: [8, 0], handN: [14, -4], handF: [19, -8], wind: [8, 4], prop: 'lash' },
    super_a: { hip: [-4, 8], lean: 4, tilt: -10, footN: [-15, 0], footF: [9, 0], handN: [-13, -11], handF: [22, -12], weapon: -24, face: 'shout', wind: [3, -10], prop: 'open' },
    super_b: { hip: [8, 7], lean: 32, tilt: -14, footF: [18, 0], footN: [-15, 1], handN: [22, 7], handF: [6, -17], weapon: -10, face: 'shout', wind: [16, 0], arcs: [{ at: [13, 32], r: 44, from: 150, to: -20, thick: 6 }] },
    super_c: { hip: [8, 6], lean: 26, tilt: -8, footF: [17, 0], footN: [-14, 0], handN: [-5, -14], handF: [25, -5], weapon: 8, face: 'shout', wind: [16, 3], arcs: [{ at: [13, 32], r: 44, from: -20, to: 140, thick: 6 }] },
    super_d: { hip: [8, 10], lean: 42, tilt: -20, footF: [19, 0], footN: [-15, 0], handN: [21, 12], handF: [24, 4], weapon: -12, face: 'shout', wind: [17, -3], prop: 'open', arcs: [{ at: [10, 28], r: 48, from: 165, to: -24, thick: 9 }] },
    power_b: { hip: [0, 1], lean: -4, tilt: -14, footN: [-14, 1], footF: [13, 1], handN: [-15, -9], handF: [22, -11], weapon: -34, face: 'shout', wind: [2, -17], prop: 'open' },
    win_a: { hip: [-3, 8], lean: 18, tilt: 16, footN: [-13, 0], footF: [9, 0], handN: [15, -1], handF: [19, -4], wind: [7, -4] },
    win_b: { hip: [-3, 3], lean: -2, tilt: -8, footN: [-14, 0], footF: [10, 0], handN: [-15, -9], handF: [22, -11], weapon: -34, face: 'shout', wind: [8, -4], prop: 'open' },
  },
  fx: { slash, shot, burst, fang, crest },
};
