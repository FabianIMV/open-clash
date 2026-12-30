// ============================================================================
// The two fusions of Reves, the one with two sides.
//
// Beast of Two Truths (inverse first): the two heads of the beast grew into one,
// a stag of bone on one side and a fish on the other. It has four hands now, two
// of each side, and a mouth in the belly that says the opposite of the first.
//
// The Torn Mask (awakened first): the masked one, with the mask torn in half and
// the beast looking out of the hole. The hand of the other side, as big as he is,
// comes out from behind his back and does what he only points at.
// ============================================================================

import { clamp, TAU, wrap, type FusionArt, type FxArt } from '../art';
import { along, lerp, RAD, type Colors, type Kit } from '../kit';
import { hex, mix, type RGBA } from '../pixels';
import { RigPainter, type Bones, type FullPose, type Pt, type Ramp } from '../rig';

// ------------------------------------------------------------------ tools

const WHITE = hex('#ffffff');
const flat = (c: RGBA): Ramp => [c, c, c];
const tone = (color: string, shade: string, k: number, sun = 0.5): Ramp => [mix(hex(color), hex(shade), k), hex(color), mix(hex(color), hex('#fffdf0'), sun)];
const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;
const add = (a: Pt, x: number, y: number): Pt => [a[0] + x, a[1] + y];
const dist = (a: Pt, b: Pt): number => Math.hypot(b[0] - a[0], b[1] - a[1]);

type Place = (x: number, y: number) => Pt;

/** A place of its own for a drawing: turned `deg` (clockwise), `s` times bigger, and looking left when `side` is -1. */
function place(o: Pt, deg = 0, s = 1, side = 1): Place {
  const [cos, sin] = [Math.cos(deg * RAD), Math.sin(deg * RAD)];
  return (x, y) => [o[0] + (x * side * cos - y * sin) * s, o[1] + (x * side * sin + y * cos) * s];
}

/** A flat shape between some points. */
function patch(p: RigPainter, pts: Pt[], c: RGBA): void {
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

/** The same shape with its corners rounded. */
function round(pts: Pt[], k = 4): Pt[] {
  const n = pts.length;
  return pts.flatMap((b, i) => {
    const [a, c, d] = [pts[wrap(i - 1, n)], pts[(i + 1) % n], pts[(i + 2) % n]];
    return Array.from({ length: k }, (_, j): Pt => {
      const t = j / k;
      const f = (q: 0 | 1) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t);
      return [f(0), f(1)];
    });
  });
}

const soft = (p: RigPainter, at: Place, pts: Pt[], c: RGBA) => patch(p, round(pts.map(([x, y]) => at(x, y))), c);
const hard = (p: RigPainter, at: Place, pts: Pt[], c: RGBA) => patch(p, pts.map(([x, y]) => at(x, y)), c);

/** A line that goes through some points. */
function path(p: RigPainter, pts: Pt[], r0: number, r1: number, c: Ramp): void {
  const n = pts.length - 1;
  for (let i = 0; i < n; i++) p.limb(pts[i], pts[i + 1], r0 + ((r1 - r0) * i) / n, r0 + ((r1 - r0) * (i + 1)) / n, c);
}

/** A hand with claws. It points to `deg`; the thumb is under it when `side` is 1, and the fingers close to that side. */
function hand(p: RigPainter, at: Pt, deg: number, s: number, curl: number, side: number, c: Ramp, nail: Ramp, line?: RGBA): void {
  const root = (i: number): Pt => along(along(at, deg, 3 * s), deg + 90 * side, (1.5 - i) * 2.7 * s);
  const thumb = along(at, deg - 82 * side, 3.4 * s);
  const knuckle = along(thumb, deg - 58 * side, 4.4 * s);
  p.limb(knuckle, along(knuckle, deg - (8 - curl * 0.3) * side, 6 * s), 1.6 * s, 0.4 * s, nail);
  p.limb(thumb, knuckle, 2.2 * s, 1.8 * s, c);
  p.end(line);
  for (const i of [3, 2, 1, 0]) {
    const go = deg + (1.5 - i) * 15 * side;
    const long = [5.2, 6.4, 6.4, 5][i] * s;
    const a = root(i);
    const b = along(a, go + 8 * side, long);
    const d = along(b, go - curl * side, long * 0.8);
    p.limb(d, along(d, go - curl * 1.7 * side, 5.4 * s), 1.4 * s, 0.35 * s, nail);
    p.limb(a, b, 1.9 * s, 1.7 * s, c);
    p.limb(b, d, 1.7 * s, 1.4 * s, c);
    p.end(line);
  }
  p.ball(at, 4.7 * s, c);
  p.end(line);
}

/** An antler: the beam goes back and up, and the points come out ahead. */
function antler(p: RigPainter, at: Pt, deg: number, side: number, s: number, r: number, c: Ramp): void {
  const [a, b] = [along(at, deg + 24 * side, 9 * s), along(along(at, deg + 24 * side, 9 * s), deg - 2 * side, 9 * s)];
  const tip = along(b, deg - 34 * side, 8 * s);
  p.limb(lerp(at, a, 0.45), along(lerp(at, a, 0.45), deg - 48 * side, 6.5 * s), r * 0.7, 0.4, c);
  p.limb(a, along(a, deg - 56 * side, 8 * s), r * 0.7, 0.4, c);
  p.limb(a, along(a, deg + 74 * side, 5 * s), r * 0.6, 0.4, c);
  p.limb(b, along(b, deg + 46 * side, 6.5 * s), r * 0.65, 0.4, c);
  path(p, [at, a, b, tip], r, 0.5, c);
}

/** A coin with an eye, at any moment of its turn: one side of each color. */
function coin(p: RigPainter, at: Pt, r: number, turn: number, rim: Ramp, heads: Ramp, tails: Ramp, line?: RGBA): void {
  const cos = Math.cos(turn);
  const k = Math.max(0.16, Math.abs(cos));
  const [face, mark] = cos > 0 ? [heads, tails] : [tails, heads];
  const oval = (rr: number, dx = 0, w = 1): Pt[] => Array.from({ length: 20 }, (_, i) => [at[0] + dx + Math.cos((i / 20) * TAU) * rr * k * w, at[1] - Math.sin((i / 20) * TAU) * rr]);
  patch(p, oval(r, Math.sin(turn) * r * 0.16), rim[0]);
  patch(p, oval(r), rim[1]);
  p.end(line);
  if (k > 0.3) {
    patch(p, oval(r * 0.76), face[1]);
    patch(p, oval(r * 0.76).filter(([x, y]) => x - at[0] > (y - at[1]) * k), face[2]);
    patch(p, [add(at, 0, -r * 0.55), add(at, r * 0.32 * k, 0), add(at, 0, r * 0.55), add(at, -r * 0.32 * k, 0)], mark[1]);
  }
  p.end(rim[0]);
}

/** A tail of the coat, that falls upwards. */
function coatTail(p: RigPainter, from: Pt, wind: Pt, z: number, tall: number, back: number, ph: number, cloth: Ramp, lining: Ramp): void {
  const at = (t: number): Pt => add(from, -(Math.sin(t * 2.2) * back + wind[0] * 0.5 * t + Math.sin(t * 4.5 + ph) * 2 * t) * z, (Math.sin(t * Math.PI) * 6 * (1 - t) - Math.pow(t, 1.35) * tall - wind[1] * 0.35 * t) * z);
  const wide = (t: number) => ((2.4 + Math.sin(Math.min(1, t * 1.5) * Math.PI * 0.5) * 3.6) * Math.pow(1 - t, 0.6) + 0.4) * z;
  // Flat colors: with the light of each piece it would look like a chain
  const run = (dx: number, dy: number, k: number, c: RGBA, to = 9) => {
    for (let i = 0; i < to; i++) p.limb(add(at(i / 9), dx * wide(i / 9), dy * wide(i / 9)), add(at((i + 1) / 9), dx * wide((i + 1) / 9), dy * wide((i + 1) / 9)), wide(i / 9) * k, wide((i + 1) / 9) * k, flat(c));
  };
  run(0.5, -0.45, 0.8, lining[1]);
  p.end();
  run(-0.1, 0.1, 0.85, cloth[0]);
  run(-0.2, -0.1, 0.62, cloth[1]);
  run(-0.3, -0.35, 0.2, cloth[2], 7);
  p.end();
}

/** An effect painted with the tools of the bodies, once for each frame. `keep` says what is left of it. */
function drawn(frames: number, w: number, h: number, draw: (p: RigPainter, n: number) => void, line: RGBA, standing = false, keep?: (n: number, x: number, y: number) => boolean): FxArt {
  const done: RigPainter[] = [];
  return {
    frames, w: w + 2, h: h + 2, standing,
    at: (n, x, y) => {
      if (!done[n]) {
        const p = (done[n] = new RigPainter(w, h));
        draw(p, n);
        if (keep) for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) if (!keep(n, xx, yy)) p.out.clear(xx, yy);
        p.out.outline(line);
      }
      const c = done[n].out.get(Math.floor(x + w / 2), Math.floor(y + h / 2 + (standing ? -1 : 0)));
      return c[3] ? c : null;
    },
  };
}

// ------------------------------------------------- 1. Beast of Two Truths

interface Halves {
  bone: Ramp;
  fish: Ramp;
  fin: Ramp;
  horn: Ramp;
  /** The light of the seam, and of the eyes. */
  light: RGBA;
  /** Bone and horn of the far side. */
  shin: Ramp;
  hoof: Ramp;
  gum: RGBA;
  tongue: Ramp;
  ink: RGBA;
}

/** Its own color in the shade, that `dark` would turn into grey. */
const shadow = (c: Ramp, to: RGBA): Ramp => [mix(c[0], to, 0.5), mix(c[1], to, 0.42), mix(c[1], to, 0.18)];

const halvesOf = (c: Colors): Halves => ({
  bone: tone(c.primary, c.skin, 0.62, 0.7),
  fish: tone(c.secondary, '#12041f', 0.5, 0.2),
  fin: tone(c.boot, c.secondary, 0.6, 0.3),
  horn: tone(c.metal, c.secondary, 0.42, 0.6),
  light: hex(c.glow),
  shin: shadow(tone(c.primary, c.skin, 0.62, 0.7), hex(c.skin)),
  hoof: shadow(tone(c.metal, c.secondary, 0.42, 0.6), hex(c.secondary)),
  gum: mix(hex(c.accent), hex('#12041f'), 0.66),
  tongue: tone(c.accent, c.secondary, 0.5, 0.35),
  ink: mix(hex(c.secondary), hex('#000000'), 0.72),
});

/** The mouth of the belly: a grin with the teeth of both sides, and a tongue when it opens. */
function maw(p: RigPainter, at: Pt, deg: number, s: number, open: number, m: Halves, ph: number): void {
  const q = place(at, deg, s);
  const [top, low] = [-1.6 - open * 1.6, 3 + open * 3.4];
  soft(p, q, [[-11, -3.4], [-5, top - 2], [3, top - 2.4], [10, -4.6], [11.4, -2.6], [7, low + 0.4], [0, low + 2.4], [-7, low]], m.tongue[1]);
  p.end();
  soft(p, q, [[-9.6, -2.6], [-4, top], [3, top - 0.4], [9.6, -3], [6, low - 1], [0, low + 0.6], [-6, low - 1.6]], m.gum);
  for (let i = 0; i < 5; i++) p.limb(q(-6.6 + i * 3.3, top + 0.2 + Math.abs(i - 2) * 0.5), q(-6.2 + i * 3.1, top + 3.6 + open * 0.8), 1.3 * s, 0.4 * s, flat(WHITE));
  for (let i = 0; i < 4; i++) p.limb(q(-4.8 + i * 3.2, low - 0.4 - Math.abs(i - 1.5) * 0.7), q(-4.6 + i * 3, low - 3 - open), 1.2 * s, 0.4 * s, flat(m.bone[1]));
  p.end(m.ink);
  if (open > 0.5) {
    const sway = Math.sin(ph * 1.6) * 1.6;
    path(p, [q(1, 2), q(4.6, low + 1), q(6 + sway, low + 6), q(9.4 + sway, low + 7.6)], 2.4 * s, 1 * s, m.tongue);
    p.end();
  }
}

/** An arm of the beast, with its hand open or closed. */
function limbOf(p: RigPainter, s: Pt, h: Pt, z: number, bend: number, c: Ramp, nail: Ramp, fin?: Ramp): void {
  const far = dist(s, h) || 1;
  const off = Math.sqrt(Math.max(0, 132 * z * z - (far * far) / 4)) * bend;
  const e: Pt = [(s[0] + h[0]) / 2 + ((s[1] - h[1]) / far) * off, (s[1] + h[1]) / 2 + ((h[0] - s[0]) / far) * off];
  const a = angle(e, h);
  if (fin) {
    for (const k of [0, 1]) p.limb(lerp(e, h, k * 0.4), along(lerp(e, h, k * 0.4), a + 140 * (bend > 0 ? -1 : 1), (8 - k * 2) * z), 2.4 * z, 0.4 * z, fin);
    p.end();
  }
  p.limb(s, e, 4.2 * z, 3.4 * z, c);
  p.end();
  p.limb(e, h, 3.3 * z, 2.7 * z, c);
  p.end();
  paw(p, h, a, z, c, nail);
}

function paw(p: RigPainter, h: Pt, a: number, z: number, c: Ramp, nail: Ramp): void {
  for (const k of [-38, -12, 14, 40]) p.limb(along(h, a + k, 2 * z), along(h, a + k * 0.7, 9 * z), 1.5 * z, 0.4 * z, nail);
  p.end();
  p.ball(h, 3.9 * z, c);
  p.end();
}

/** Where the other two hands are: from the shoulders, or as many degrees over the first ones. */
const OTHERS: Record<string, { near?: Pt; far?: Pt; turn?: number }> = {
  '': { near: [-19, -9], far: [19, -13] },
  open: { near: [-15, -17], far: [18, -16] },
  blow: { turn: 34 },
  under: { turn: -34 },
  clap: { near: [15, -15], far: [22, -11] },
  hug: { near: [10, 14], far: [17, 14] },
};

function twoKit(c: Colors, lead: Kit): Kit {
  const m = halvesOf(c);
  const other = (b: Bones, pose: FullPose, near: boolean): Pt => {
    const how = OTHERS[pose.prop] ?? OTHERS[''];
    const [s, h] = near ? [b.shoulderN, b.handN] : [b.shoulderF, b.handF];
    if (how.turn) return along(s, angle(s, h) + how.turn, Math.max(15 * b.zoom, dist(s, h)));
    const [x, y] = (near ? how.near : how.far) as Pt;
    return along(s, b.turn(angle([0, 0], [x, y])), Math.hypot(x, y) * b.zoom);
  };
  return {
    ...lead,
    body: { ...lead.body, torso: 19, waist: 9.6, chest: 11, shoulder: 7.4, armR: [4.4, 3.5, 2.9] },
    upper: m.fish,
    fore: m.fish,
    hand: m.fish,
    handR: 3.6,
    // Each half of the body is of the color that its half of the head is not
    trunk: (u, v) => (v > 0.02 ? (u > 0.52 && wrap(u * 7 - v, 1) < 0.3 ? m.fish : m.bone) : wrap(u * 5 + Math.abs(v) * 2, 1) < 0.26 ? m.fin : m.fish),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      limbOf(p, add(b.shoulderF, z, -z), other(b, pose, false), z, 1, m.shin, m.fin);
      lead.behind?.(p, b, pose, ph);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      // The far leg is of the stag, with its hoof; the near one, of the fish
      const [k, f] = [b.kneeF, b.footF];
      const heel = add(lerp(k, f, 0.45), -4 * z, 0);
      path(p, [b.hipF, k, heel], 6 * z, 2.6 * z, m.shin);
      p.end();
      p.limb(heel, add(f, 0, -1.4 * z), 2.4 * z, 2.1 * z, m.shin);
      p.end();
      p.limb(add(f, -0.6 * z, -0.8 * z), add(f, 3 * z, z), 2.7 * z, 1.9 * z, m.hoof);
      p.end();
      p.limb(b.hipN, b.kneeN, 7 * z, 4.8 * z, m.fish);
      p.end();
      p.limb(b.kneeN, b.footN, 4.4 * z, 2.9 * z, m.fish);
      for (let i = 0; i < 3; i++) p.ball(lerp(b.kneeN, b.footN, 0.15 + i * 0.28), (1.8 - i * 0.3) * z, m.fin);
      p.end();
      for (const [dx, dy] of [[8, 0.6], [5.4, 2], [-4.4, 1.6]]) p.limb(b.footN, add(b.footN, dx * z, dy * z), 2.4 * z, 0.6 * z, m.fin);
      p.end();
      const up = angle(b.hip, b.neck);
      maw(p, along(lerp(b.hip, b.neck, 0.24), up - 90, 2.4 * z), 90 - up - 4, z, pose.face === 'calm' ? 0.35 + Math.sin(ph) * 0.2 : 1.1, m, ph);
      limbOf(p, add(b.shoulderN, -z, -2 * z), other(b, pose, true), z, -1, m.fish, m.horn, m.fin);

      // What grows out of the head, of each side its own
      const deg = pose.spin + pose.tilt + pose.lean * 0.35;
      const q = place(add(b.neck, 5 * z, 5 * z), deg, z);
      const beat = Math.sin(ph) * 2;
      for (let i = 0; i < 5; i++) p.limb(q(4 + i * 2.6, -20 + i * 2.2), along(q(4 + i * 2.6, -20 + i * 2.2), 84 - i * 17 - deg + beat, (14 + [0, 4, 4, 1, -3][i]) * z), 3.2 * z, 0.4 * z, i % 2 ? m.fish : m.fin);
      p.end();
      antler(p, q(-3, -21), 92 - deg, 1, 0.82 * z, 1.7 * z, m.hoof);
      p.end();
      antler(p, q(-9, -19), 112 - deg, 1, 1.02 * z, 2.1 * z, m.horn);
      p.end();
    },
    weapon: undefined,
    front: (p, b) => {
      const z = b.zoom;
      const [s, e, h] = [b.shoulderN, b.elbowN, b.handN];
      // The near arm is the one of bone, and the biggest
      p.limb(s, e, 5.6 * z, 4.2 * z, m.bone);
      p.end();
      p.limb(e, h, 4.2 * z, 3.6 * z, m.bone);
      p.end();
      paw(p, h, angle(e, h), 1.12 * z, m.bone, m.fin);
      for (const [deg, r] of [[122, 9], [152, 10.5], [182, 9]]) p.limb(s, along(s, deg, r * z), 3.6 * z, 0.5 * z, m.bone);
      p.end();
      // The coin, split
      p.ball(add(s, 0, 0.6 * z), 3.8 * z, m.horn);
      p.limb(add(s, 0, -1.8 * z), add(s, 0, 3 * z), 0.8 * z, 0.8 * z, flat(m.ink));
      p.end();
    },
  };
}

// p P L bone   q Q e fish   s seam   k ink   g G light of the eyes   w W teeth   t T tongue   n nose
const TWO_HEAD = [
  '..........LLLLs.eeee..........',
  '.......LLLpppps.qqqqee........',
  '.....LLppppppps.qqqqqqee......',
  '....Lpppppppppsqqqqqqqqqee....',
  '...Lppppppppppsqqqqqqqqqqqe...',
  '..Lpppppppppppsqqqqkkkkkqqqe..',
  '..LpppkkkkpppPsqqqkwwwwwkqqq..',
  '..LppkkkkkkppPsqqkwwwgggwkqqq.',
  '.LppkkkkkkkkpPsqqkwwggkggkqqq.',
  '.LppkkkGGkkkpPsqqkwwggkggkqqq.',
  '.LppkkGggGkkpPsqqkwwwgggwkqqQ.',
  '.PppkkkGGkkkpPsqqqkwwwwwkqqqQ.',
  '.PpppkkkkkkppPsQqqqkkkkkqqqqQ.',
  '..PpppkkkkppkPsQqqqqqqqqqqqqqQ',
  '..PPpppppppkkPsqqqqqqqqqqqqqqQ',
  '...PPpppppppkkskqqqqqqqqqqqqqQ',
  '...PkkkkkkkkkkkkkkkkkkkkkkkkqQ',
  '...PkwwkwwkwwkwkkwwkkkwkkkwkkQ',
  '...PkwwkwwkwwkwkkwwkkwwkkwwkkQ',
  '....PkkkkkkkkkkkkwkkkwkkkwkkqQ',
  '....PkwwkwwkwwkkwkkkwkkkwkkkqQ',
  '....PPwwpwwpwwskwwkkwwkkwwkqqQ',
  '.....PPpppppppsqwwqqwwqqwwqqQ.',
  '......PPppppppsqqqqqqqqqqqqQ..',
  '........PPPpppsQqqqqqqqqqQQ...',
  '...........PPPsQQQQQQQQQ......',
];

const TWO: FusionArt['tones'] = ['#ffffff', '#c9ffe4', '#ff3d94', '#8a1562', '#1c0424'];

// ------------------------------------------------- 2. The Torn Mask

interface Torn {
  day: Ramp;
  lake: Ramp;
  deep: Ramp;
  /** The hand of the other side. */
  pale: Ramp;
  nail: Ramp;
  gold: Ramp;
  mask: Ramp;
  glow: RGBA;
  ink: RGBA;
}

const tornOf = (c: Colors): Torn => ({
  day: tone(c.primary, c.secondary, 0.45, 0.45),
  lake: tone(c.secondary, '#050818', 0.45, 0.2),
  deep: tone(c.boot, c.secondary, 0.6, 0.3),
  pale: tone(c.skin, c.boot, 0.6, 0.7),
  nail: tone(c.accent, c.boot, 0.5, 0.6),
  gold: tone(c.metal, c.secondary, 0.45, 0.6),
  mask: tone(c.hair, c.primary, 0.5, 0.8),
  glow: hex(c.accent),
  ink: mix(hex(c.secondary), hex('#000000'), 0.7),
});

/** Where the great hand is, from the neck: its wrist, the elbow, where it points, and how closed it is. */
const REACH: Record<string, { wrist: Pt; elbow: Pt; deg: number; curl: number }> = {
  '': { wrist: [-23, -17], elbow: [-28, 1], deg: 42, curl: 44 },
  high: { wrist: [-23, -13], elbow: [-28, 6], deg: 84, curl: 16 },
  grab: { wrist: [23, -13], elbow: [2, -25], deg: -18, curl: 40 },
  cut: { wrist: [24, 2], elbow: [4, -22], deg: -42, curl: 26 },
  slam: { wrist: [23, 15], elbow: [8, -17], deg: -62, curl: 14 },
  back: { wrist: [-29, -14], elbow: [-22, 6], deg: 128, curl: 26 },
  // He sits on it
  seat: { wrist: [-14, 31], elbow: [-31, 21], deg: 4, curl: -22 },
};

/** `palm+high`: what he does with the coin, and what the great hand does. */
const words = (pose: FullPose): [string, string] => {
  const [own, big = ''] = pose.prop.split('+');
  return [own, big];
};

function tornKit(c: Colors, lead: Kit): Kit {
  const m = tornOf(c);
  const plain = (pose: FullPose): FullPose => ({ ...pose, prop: 'none' });
  let turn = 0;
  const ahead = (pose: FullPose) => ['grab', 'cut', 'slam'].includes(words(pose)[1]);
  const own = (p: RigPainter, at: Pt, r: number, t: number) => coin(p, at, r, t, m.gold, m.mask, m.lake);
  const big = (p: RigPainter, b: Bones, pose: FullPose, ph: number) => {
    const z = b.zoom;
    const how = REACH[words(pose)[1]] ?? REACH[''];
    const lift = Math.sin(ph) * 1.6;
    const at = ([x, y]: Pt, k: number): Pt => {
      const q = along(b.neck, b.turn(angle([0, 0], [x, y])), Math.hypot(x, y) * z);
      return [clamp(q[0], 9 * z, 104 * z), clamp(q[1] + lift * k * z, (9 + k * 17 * Math.max(0, Math.sin(how.deg * RAD))) * z, b.ground[1] - 4 * z)];
    };
    const [e, w] = [at(how.elbow, 0.5), at(how.wrist, 1)];
    const root = lerp(b.neck, b.hip, 0.35);
    p.limb(root, e, 3.4 * z, 4.6 * z, m.pale);
    p.end();
    p.limb(e, w, 4.6 * z, 3.4 * z, m.pale);
    // The bones show through
    p.limb(lerp(e, w, 0.1), lerp(e, w, 0.75), 0.8 * z, 0.6 * z, flat(m.pale[0]));
    p.end();
    if (ahead(pose)) return;
    p.limb(e, along(e, angle(root, e) + 6, 8 * z), 3.2 * z, 0.4 * z, m.nail);
    p.end();
    hand(p, w, b.turn(how.deg) + lift * 2, 1.12 * z, how.curl + lift * 3, 1, m.pale, m.nail);
  };
  return {
    ...lead,
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      turn = (ph * TAU) / 6;
      coatTail(p, add(b.hip, z, -z), [pose.wind[0] * 0.7, pose.wind[1]], z, 27, 14, ph + 2, m.day, m.lake);
      coatTail(p, add(b.hip, -2 * z, 0), [pose.wind[0], pose.wind[1] * 0.5], z, 15, 27, ph, m.lake, m.nail);
      big(p, b, pose, ph);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      lead.over?.(p, b, plain(pose), ph);
      // The antler that was under the mask
      const deg = pose.spin + pose.tilt + pose.lean * 0.35;
      antler(p, place(add(b.neck, 0, 2 * z), deg, z)(-6, -17), 122 - deg, 1, 0.92 * z, 1.9 * z, m.gold);
      p.end();
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      lead.weapon?.(p, b, plain(pose));
      const what = words(pose)[0];
      if (what === 'palm') own(p, add(b.handF, 2 * z, -10 * z), 7 * z, turn);
      else if (what === 'under') own(p, add(b.handF, 2 * z, 10 * z), 7 * z, turn + 0.5);
      else if (what === 'shield') own(p, add(b.handF, 3 * z, 2 * z), 12 * z, 0.72);
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      if (words(pose)[0] === 'disc') own(p, along(b.handN, b.turn(pose.weapon), 8 * z), 9 * z, 0.5);
      lead.front?.(p, b, plain(pose));
      // Only the fingers come over him: the arm stays behind
      if (ahead(pose)) {
        const how = REACH[words(pose)[1]];
        const w = along(b.neck, b.turn(angle([0, 0], how.wrist)), Math.hypot(...how.wrist) * z);
        hand(p, [Math.min(w[0], 104 * z), clamp(w[1], 8 * z, b.ground[1] - 4 * z)], b.turn(how.deg), 1.2 * z, how.curl, 1, m.pale, m.nail);
      }
    },
  };
}

// h H y hair of the day   d D hair of the lake   v w W mask   c the tear   q Q e beast   k ink   g G light   t teeth   r paint
const TORN_HEAD = [
  '..........h....D..........',
  '.....h....hh...DD....D....',
  '.....hh..hhh..DDD...DD....',
  '..h...hh.yhhh.dDDD.DDD....',
  '..hh..hhhyhhhDdDDDDDD..D..',
  '...hh.hyhhyhhDDdDDDdDDDD..',
  '...hhhhyhhhhDDDDdDDDDDD...',
  '....hhhhhhhcvvvvvvvvDDD...',
  '...hhhqqqqcwvvvvvvvvvvD...',
  '..hhqqqqqqqcwvvvvvvvvvvv..',
  '..hqqqqqqqqqcwwvvvvvvvvv..',
  '.qqqqkkkkkqcwwwwwwwwwwwv..',
  '.qqqkgGGGgkcwwwkkkkkkwww..',
  '.qqkgGGkGGgkcwkkgggkkkww..',
  '.qqkgGGkGGgkcwwwkggkkwww..',
  '.qqkkgGGGgkcwwwwwwwwwwww..',
  '.Qqqkkkkkkqcwwwwwwrwwwwww.',
  '.QqqqqqqqqcwwwwwwwrwwwWww.',
  '.Qqqkkkkkkkkcwwwwwrwwwww..',
  '.QqkktkktkktkcwwwkkkkkW...',
  '..QkktkkttkttkcwwwwwwWW...',
  '..QkttkttkttktkcwwwwWW....',
  '..QqkkkkkkkkkkkkcwwWW.....',
  '...QkttkttkttktkQcWW......',
  '...QQktkktkktkkqQQ........',
  '....QQqkkkkkkqqQQ.........',
  '......QQQqqqQQQ...........',
  '........QQQQQ.............',
];

const TORN: FusionArt['tones'] = ['#ffffff', '#8ff8ff', '#ff9a2e', '#0f5f86', '#04162a'];

// ------------------------------------------------- Effects: what they share

/** A cut: a crescent from one angle to another, in layers from the edge to the core. */
function cut(p: RigPainter, c: Pt, r: number, from: number, to: number, wide: number, layers: RGBA[], line: RGBA): void {
  for (const [k, col] of layers.entries()) {
    const w = (t: number) => Math.max(0.5, wide * Math.sin(Math.PI * Math.pow(t, 1.4)) * (1 - k * 0.32));
    const at = (t: number) => along(c, from + (to - from) * t, r - k * 0.4);
    for (let i = k; i < 16 - k; i++) p.limb(at(i / 16), at((i + 1) / 16), w(i / 16), w((i + 1) / 16), flat(col));
  }
  p.end(line);
}

/** A scrap with three corners, that spins. */
function scrap(p: RigPainter, at: Pt, r: number, deg: number, c: RGBA, line: RGBA): void {
  patch(p, [along(at, deg, r), along(at, deg + 130, r * 0.8), along(at, deg + 220, r * 0.7)], c);
  p.end(line);
}

/** A crack that goes from `a` to `b`. */
function crack(p: RigPainter, a: Pt, b: Pt, n: number, wide: number, r: number, c: RGBA): void {
  const deg = angle(a, b) + 90;
  path(p, Array.from({ length: n + 1 }, (_, i) => along(lerp(a, b, i / n), deg, i % n ? (i % 2 ? wide : -wide) : 0)), r, r, flat(c));
}

/** A tongue of hair, or of water, in two pieces. */
function lock(p: RigPainter, at: Pt, deg: number, long: number, r: number, bend: number, c: Ramp): void {
  const mid = along(at, deg, long * 0.55);
  p.limb(at, mid, r, r * 0.75, c);
  p.limb(mid, along(mid, deg + bend, long * 0.55), r * 0.75, 0.4, c);
}

// ------------------------------------------------- Effects of the first one

const H = halvesOf({ skin: '#0f7f78', hair: '#fff3b0', primary: '#c9ffe4', secondary: '#7a1258', accent: '#ff3d94', metal: '#ffc94f', boot: '#d12c86', glow: '#fff08a' });
const SIDE = [H.bone, H.fish];
const NAIL = [H.fin, H.horn];

/** Four hands from four sides: each one rakes with two claws, and nobody touches the middle. */
const twoEdge = drawn(5, 64, 64, (p, n) => {
  for (let i = 0; i < 4; i++) {
    const deg = i * 90 + 20;
    const o = along([32, 32], deg + 200, [3, 1, 0, 0, 0][n]);
    const [from, to] = [[deg, deg + 44], [deg, deg + 88], [deg + 20, deg + 104], [deg + 62, deg + 108], [0, 0]][n];
    const colors = i % 2 ? [H.fin[0], H.fin[1], H.tongue[2]] : [H.bone[0], H.bone[1], WHITE];
    if (n < 4) {
      cut(p, o, 26, from, to, [2.6, 3.8, 3.2, 1.8][n], colors, H.ink);
      cut(p, o, 18.5, from + 16, to - 4, [1.6, 2.6, 2.2, 1.2][n], colors, H.ink);
    }
    if (n > 1) {
      for (const k of [0, 1]) {
        const at = along([32, 32], deg + 104 + k * 26, 21 + n * 1.6 + k * 3);
        p.limb(at, along(at, deg + 104 + k * 40, [0, 0, 5, 6, 3.4][n]), n > 3 ? 1.2 : 1.7, 0.4, k ? flat(H.light) : flat(colors[1]));
        p.end(H.ink);
      }
    }
  }
}, H.ink);

/** Four hands that hold on to the same coin, and spin. */
const fourHands = drawn(4, 42, 42, (p, n) => {
  for (let i = 0; i < 4; i++) {
    const deg = i * 90 - n * 45;
    const at = along([21, 21], deg, 7.6);
    p.limb([21, 21], at, 3, 2.2, SIDE[i % 2]);
    p.end(H.ink);
    hand(p, at, deg + 6, 0.62, 38, 1, SIDE[i % 2], NAIL[i % 2], H.ink);
  }
  coin(p, [21, 21], 6, (n / 4) * TAU + 0.4, H.horn, H.bone, H.fish, H.ink);
}, H.ink);

/** The mouth of the belly, under the floor: two jaws that open like a door, and a tongue with a hand. */
const mouthBelow = drawn(5, 56, 76, (p, n) => {
  const up = [0.45, 0.95, 1, 1.02, 0.42][n];
  const open = [6, 15, 17, 2, 4][n];
  const tall = [0, 42, 54, 24, 0][n];
  const jaw = (s: number) => {
    const c = s < 0 ? H.bone : H.fish;
    const q = place([28, 75], s * open * 1.1, 1, s);
    soft(p, q, [[2, 2], [4, -16 * up], [5, -34 * up], [3, -50 * up], [12, -43 * up], [18, -28 * up], [18, -12 * up], [16, 2]], c[0]);
    soft(p, q, [[4, 2], [6, -16 * up], [7.4, -34 * up], [6, -46 * up], [12, -38 * up], [14.6, -25 * up], [14.6, -10 * up], [13, 2]], c[1]);
    soft(p, q, [[11.6, -38 * up], [14, -26 * up], [13.4, -14 * up], [11.4, -26 * up]], c[2]);
    p.end(H.ink);
    // The gum, and the teeth of each side
    for (let i = 0; i < 5; i++) p.limb(q(5.4 + Math.sin(i * 0.8) * 1.6, (-5 - i * 9) * up), q(s < 0 ? -2.6 : -4.4, (-7.6 - i * 9) * up), s < 0 ? 2.6 : 2.2, s < 0 ? 1.2 : 0.3, flat(i % 2 ? WHITE : s < 0 ? H.bone[2] : H.horn[2]));
    p.end(H.ink);
    path(p, [q(5, 0), q(6.4, -16 * up), q(7.4, -33 * up), q(4.6, -48 * up)], 1.7, 0.8, H.tongue);
    p.end(H.ink);
    for (let i = 0; i < 3; i++) p.limb(q(15 - i * 1.2, (-10 - i * 12) * up), q(23 - i * 1.6, (-17 - i * 12) * up), 2.6, 0.4, s < 0 ? H.horn : H.fin);
    p.end(H.ink);
  };
  if (n !== 3) {
    // The throat
    soft(p, place([28, 75]), [[-15, 2], [-9, -9 * up], [9, -9 * up], [15, 2]], H.gum);
    p.end(H.ink);
  }
  if (n < 3) {
    jaw(-1);
    jaw(1);
  }
  if (tall) {
    const sway = [0, 4, -3, 2][n];
    const top: Pt = [28 + sway * 0.6, 75 - tall];
    path(p, [[28, 76], [28 - sway, 75 - tall * 0.3], [28 + sway * 1.4, 75 - tall * 0.66], top], 4.4, 3, H.tongue);
    p.end(H.ink);
    if (n < 3) hand(p, top, 88 - sway * 3, 0.78, n === 2 ? 44 : 12, n === 2 ? 1 : -1, H.tongue, H.horn, H.ink);
  }
  if (n >= 3) {
    jaw(-1);
    jaw(1);
  }
  // The floor that it broke
  for (const [x, deg, r] of [[8, 128, 9], [17, 104, 7], [39, 76, 7], [48, 52, 9]]) p.limb([x, 76], along([x, 76], deg, r * (0.6 + up * 0.5)), 3.4, 0.6, H.fish);
  p.end(H.ink);
}, H.ink, true);

/** One of the two sides: a neck as tall as a wall, that bites to the right, and its hands. */
const sideThatCloses = drawn(4, 60, 104, (p, n) => {
  const bite = [14, 8, 0, 7][n];
  const lean = [0, 1.6, 3.4, 1.6][n];
  const spine: Pt[] = [[24, 104], [16, 84], [14, 64], [18, 47], [27 + lean, 34]];
  for (let i = 0; i < 6; i++) {
    const at = lerp(spine[Math.min(3, Math.floor(i * 0.7))], spine[Math.min(4, Math.floor(i * 0.7) + 1)], wrap(i * 0.7, 1));
    p.limb(add(at, -3, -2), along(add(at, -4, -2), 158 - i * 5 + bite, i % 2 ? 9 : 11), 5, 0.4, i % 2 ? H.fish : H.fin);
  }
  p.end(H.ink);
  path(p, spine, 10.5, 9, flat(H.fish[1]));
  p.end(H.ink);
  // The half of bone, with its ribs
  path(p, spine.map(([x, y]) => add([x, y], 5, 0)), 6, 5, flat(H.bone[1]));
  p.end(H.light);
  for (let i = 0; i < 7; i++) {
    const at = add(lerp(spine[Math.floor(i / 2)], spine[Math.floor(i / 2) + 1], (i % 2) * 0.5 + 0.2), 2, 0);
    p.limb(at, add(at, 8.6, -2.6), 1.3, 0.7, flat(H.bone[0]));
  }
  p.end(H.bone[0]);
  for (const [i, y] of [90, 68].entries()) {
    const w: Pt = [35 + lean, y + (i ? -bite * 0.3 : bite * 0.3)];
    path(p, [[16, y + 2], [25, y + 7], w], 4.6, 3.4, SIDE[1 - i]);
    p.end(H.ink);
    hand(p, w, (i ? -4 : 10) + bite, 0.92, 34 - bite, 1, SIDE[1 - i], NAIL[1 - i], H.ink);
  }
  const q = place([27 + lean, 34], 2 - bite * 0.7, 1.12);
  const jaw = place([27 + lean, 35], 2 + bite * 1.1, 1.12);
  antler(p, q(-3, -12), 104, 1, 0.9, 2, shadow(H.horn, H.fish[0]));
  p.end(H.ink);
  antler(p, q(-8, -9), 122, 1, 1.02, 2.5, H.horn);
  p.end(H.ink);
  // The jaw of the fish, with all its teeth, and over it the skull of the stag
  soft(p, q, [[-6, 2], [12, 2], [20, 6], [12, 12 + bite * 0.6], [-4, 12]], H.gum);
  p.end(H.ink);
  soft(p, jaw, [[-12, 2], [-2, 7], [12, 8], [25, 3], [26, 8], [14, 16], [-2, 17], [-12, 11]], H.fish[0]);
  soft(p, jaw, [[-10, 4], [-2, 9], [12, 9.6], [24, 5], [23, 8], [12, 13], [-2, 14]], H.fish[1]);
  p.end(H.ink);
  for (let i = 0; i < 5; i++) p.limb(jaw(3 + i * 5, 8.6 - i * i * 0.2), jaw(4 + i * 5.2, [2, 0, 2, -1, -1][i]), 2, 0.4, flat(WHITE));
  p.end(H.ink);
  soft(p, q, [[-13, 6], [-14, -6], [-5, -14], [6, -14], [13, -8], [24, -6], [29, -1], [27, 4], [18, 3], [7, 4], [-3, 9]], H.bone[0]);
  soft(p, q, [[-10, 2], [-11, -6], [-4, -12], [6, -12], [12, -6.6], [24, -4.4], [27, -1], [14, 0], [0, 4]], H.bone[1]);
  soft(p, q, [[-4, -10.6], [5, -10.8], [10, -6.4], [2, -7.6]], H.bone[2]);
  p.end(H.ink);
  for (let i = 0; i < 5; i++) p.limb(q(5 + i * 5, 3), q(5 + i * 5.2, [10, 8, 10, 8, 10][i]), 2, 0.4, flat(i % 2 ? H.bone[2] : WHITE));
  p.end(H.ink);
  soft(p, q, [[-3, -7], [3, -5], [10, -2], [6, 2], [-1, 1]], H.ink);
  p.limb(q(2, -2), q(5, -1), 1.3, 1, flat(H.light));
  p.ball(q(25, -3), 0.9, flat(H.ink));
  p.end(H.bone[0]);
}, H.ink, true);

/** What it is now: a face with two owners, that laughs with both, and all its hands. */
const twoAvatar = drawn(4, 122, 112, (p, n) => {
  const beat = [0, 1, 2, 1][n];
  // The hands behind
  const far = (s: number, c: Ramp, nail: Ramp) => {
    const [e, w]: Pt[] = [[61 + s * 47, 70 - beat], [61 + s * 45, 40 - beat * 1.6]];
    path(p, [[61 + s * 30, 92], e, w], 7, 5, c);
    p.end(H.ink);
    hand(p, w, 90 - s * 6, 1.18, 12 + beat * 7, s < 0 ? 1 : -1, c, nail, H.ink);
  };
  far(-1, H.fish, H.horn);
  far(1, H.bone, H.fin);
  // A crest of fins on one side, and the antlers on the other
  for (let i = 0; i < 5; i++) {
    const root: Pt = [68 + i * 6, 30 + i * i * 1.3 - beat * 0.5];
    p.limb(root, along(root, 84 - i * 17 + beat * 1.6, [25, 28, 24, 17, 12][i]), 6, 0.5, i % 2 ? H.fish : H.fin);
  }
  p.end(H.ink);
  antler(p, [52, 32 - beat * 0.5], 94 + beat, 1, 1.28, 3, shadow(H.horn, H.fish[0]));
  p.end(H.ink);
  antler(p, [42, 36 - beat * 0.5], 112 + beat, 1, 1.5, 3.8, H.horn);
  p.end(H.ink);
  // Shoulders, each of the wrong color
  const low = place([61, 112]);
  soft(p, low, [[-46, 2], [-42, -18], [-24, -26], [0, -20], [0, 2]], H.fish[1]);
  soft(p, low, [[-40, -14], [-26, -23], [-10, -20], [-24, -17]], H.fin[1]);
  p.end(H.ink);
  soft(p, low, [[0, 2], [0, -20], [24, -26], [42, -18], [46, 2]], H.bone[1]);
  soft(p, low, [[30, 2], [34, -14], [42, -17], [46, 2]], H.bone[2]);
  for (let i = 0; i < 3; i++) p.limb(low(8, -3 - i * 6), low(30 - i * 3, -6 - i * 6), 1.3, 0.8, flat(H.bone[0]));
  p.end(H.ink);

  const q = place([61, 62 - beat * 0.7]);
  const drop = 3 + beat * 1.5;
  // The jaws
  soft(p, q, [[0, 12], [-25, 10], [-28, 18], [-22, 29 + drop], [-10, 34 + drop], [0, 35 + drop]], H.bone[0]);
  soft(p, q, [[0, 20], [-22, 16], [-23, 22], [-17, 29 + drop], [-8, 32 + drop], [0, 32 + drop]], H.bone[1]);
  p.end(H.ink);
  soft(p, q, [[0, 12], [28, 8], [34, 14], [31, 28 + drop], [17, 37 + drop], [0, 36 + drop]], H.fish[0]);
  soft(p, q, [[0, 20], [28, 14], [31, 19], [28, 27 + drop], [15, 33 + drop], [0, 33 + drop]], H.fish[1]);
  p.end(H.ink);
  // What is inside
  soft(p, q, [[-24, 9], [0, 11], [30, 7], [27, 20 + drop], [12, 28 + drop], [-8, 28 + drop], [-20, 21 + drop]], H.gum);
  p.end(H.ink);
  soft(p, q, [[-10, 26 + drop], [-6, 19 + drop], [4, 17 + drop], [14, 19 + drop], [17, 26 + drop], [4, 29 + drop]], H.tongue[1]);
  soft(p, q, [[-3, 20 + drop], [5, 18.6 + drop], [11, 20.6 + drop], [4, 22 + drop]], H.tongue[2]);
  p.end(H.ink);
  for (let i = 0; i < 4; i++) p.limb(q(-19 + i * 5.4, 24 + drop + i * 1.4), q(-18.6 + i * 5.4, 18 + drop + i * 1.2), 2.7, 2, flat(i % 2 ? H.bone[1] : WHITE));
  for (let i = 0; i < 4; i++) p.limb(q(5 + i * 6.4, 29 + drop - i * 2.4), q(6 + i * 6.8, [18, 13, 18, 11][i] + drop - i), 3, 0.4, flat(WHITE));
  p.end(H.ink);
  // The skull of bone
  soft(p, q, [[1, -34], [-14, -33], [-27, -24], [-32, -8], [-29, 6], [-25, 13], [-12, 14], [1, 15]], H.bone[0]);
  soft(p, q, [[1, -33], [-13, -31], [-24, -22], [-28, -7], [-25, 5], [-14, 9], [-3, 8], [1, 4]], H.bone[1]);
  soft(p, q, [[-2, -31], [-13, -29], [-22, -20], [-24, -10], [-15, -20], [-3, -23]], H.bone[2]);
  soft(p, q, [[-27, 0], [-20, 6], [-12, 7], [-14, 11], [-24, 9]], H.bone[0]);
  p.end(H.ink);
  soft(p, q, [[-23, -8], [-18, -16], [-9, -15], [-5, -7], [-8, 1], [-17, 3], [-23, -1]], H.ink);
  p.end(H.bone[0]);
  hard(p, q, [[-14, -12 + beat * 0.4], [-10, -6], [-14, 0 - beat * 0.4], [-18, -6]], H.light);
  p.ball(q(-14, -6), 1.6, flat(H.tongue[1]));
  p.end(H.ink);
  soft(p, q, [[-4, 1], [-1, -2], [0, 7], [-5, 7]], H.ink);
  p.end(H.bone[0]);
  // The half of the fish
  soft(p, q, [[-1, -34], [14, -33], [28, -23], [35, -8], [35, 6], [30, 13], [14, 13], [-1, 15]], H.fish[0]);
  soft(p, q, [[-1, -33], [13, -31], [25, -21], [31, -7], [31, 5], [16, 9], [-1, 9]], H.fish[1]);
  soft(p, q, [[4, -30], [14, -29], [24, -20], [27, -12], [17, -22], [5, -25]], H.fin[1]);
  for (const [x, y] of [[29, 0], [24, 4], [30, 6]]) p.ball(q(x, y), 1.5, flat(H.fin[1]));
  p.end(H.ink);
  p.ball(q(15, -7), 11.4, flat(H.ink));
  p.ball(q(15, -7), 9.8, flat(WHITE));
  p.ball(q(16.4 + beat * 0.4, -6.6), 6, H.fin);
  p.ball(q(16.8 + beat * 0.4, -6.4), 2.8, flat(H.ink));
  p.ball(q(13.6, -10), 1.6, flat(WHITE));
  p.end(H.ink);
  p.limb(q(4, -20), q(26, -17), 2, 3, flat(H.fish[0]));
  p.end(H.ink);
  // Teeth from above: flat ones, and fangs
  for (let i = 0; i < 5; i++) p.limb(q(-22 + i * 5, 12.4 + (i > 0 ? 0.8 : 0)), q(-21.6 + i * 5, 18 + (i % 2)), 2.6, 1.9, flat(i % 2 ? WHITE : H.bone[2]));
  for (let i = 0; i < 5; i++) p.limb(q(4 + i * 5.8, 12.6 - i * 0.3), q(4.4 + i * 5.8, [21, 24, 20, 24, 19][i]), 2.8, 0.4, flat(WHITE));
  p.end(H.ink);
  // The seam, and its thread
  crack(p, q(0, -34), q(0, 15), 8, 1.5, 1.9, H.horn[1]);
  crack(p, q(0, -34), q(0, 15), 8, 1.5, 0.9, H.light);
  p.end(H.ink);
  for (let i = 0; i < 4; i++) p.limb(q(-4.6, -26 + i * 10), q(4.6, -24 + i * 10), 0.9, 0.9, flat(WHITE));
  p.end(H.ink);
  // The hands ahead, that hold the mouth open
  for (const s of [-1, 1]) {
    const w: Pt = [61 + s * 41, 101 - beat * 0.5];
    path(p, [[61 + s * 52, 116], w], 6, 5, s < 0 ? H.bone : H.fish);
    p.end(H.ink);
    hand(p, w, 90 + s * 44, 1.06, 24 - beat * 6, s, s < 0 ? H.bone : H.fish, s < 0 ? H.fin : H.horn, H.ink);
  }
}, H.ink);

/** Two jaws that chase each other around it, and never agree. */
const twoCrest = drawn(4, 98, 98, (p, n) => {
  const breath = [0, 1, 1.6, 1][n];
  for (const s of [-1, 1]) {
    const c = s < 0 ? H.bone : H.fin;
    const o: Pt = [49 + s * (1 + breath), 49];
    const mid = s < 0 ? 180 : 0;
    for (let i = -4; i <= 4; i++) {
      const deg = mid + i * 17 + n * 4.25 - 6;
      if (Math.abs(deg - mid) > 68) continue;
      const root = along(o, deg, 41);
      p.limb(root, along(o, deg, s < 0 ? 33.5 : i % 2 ? 34 : 29), 2.6, s < 0 ? 1.6 : 0.4, flat(s < 0 ? H.bone[2] : WHITE));
      p.end(H.ink);
    }
    cut(p, o, 42, mid - 82, mid + 82, 3.8, [c[0], c[1], c[2]], H.ink);
  }
  // The light between them
  for (const s of [-1, 1]) {
    const y = 49 + s * (40 + breath * 0.6);
    crack(p, [49 - s * 2, y - 6], [49 + s * 2, y + 6], 3, n % 2 ? 2.4 : -2.4, 1, H.light);
    p.end(H.ink);
  }
}, H.ink);

const TWO_FX: FusionArt['fx'] = { edge: twoEdge, echo: fourHands, second: mouthBelow, best: sideThatCloses, avatar: twoAvatar, crest: twoCrest };

// ------------------------------------------------- Effects of the second one

const T = tornOf({ skin: '#d6f7ff', hair: '#fff2dc', primary: '#ff9a2e', secondary: '#0e4263', accent: '#35e6ff', metal: '#ffd25e', boot: '#1f7fa6', glow: '#a8f8ff' });

/** Four nails that tear the air as if it was paper: the light of the lake comes through. */
const tornEdge = drawn(5, 66, 66, (p, n) => {
  for (const [i, off] of [-20, -10, 10, 20].entries()) {
    const long = [16, 27, 28, 24, 0][n] * (Math.abs(off) > 15 ? 0.78 : 1);
    if (!long) continue;
    const mid = along([33, 33], -45, off);
    const slide = [-10, -1, 1, 5][n];
    const wide = [1.6, 3.6, 3, 1.3][n];
    const at = (t: number, w: number): Pt => along(along(mid, 225, t * long + slide), 135, w - (1 - t * t) * 4);
    // Both lips of the tear, with their teeth
    const lip = (k: number, s: number): Pt[] => Array.from({ length: 9 }, (_, j) => at((j / 8) * 2 - 1, s * k * Math.sin((j / 8) * Math.PI) * (j % 2 ? 1.35 : 0.8)));
    patch(p, [...lip(wide + 1.4, 1), ...lip(wide + 1.4, -1).reverse()], (i % 2 ? T.day : T.deep)[1]);
    p.end(T.ink);
    patch(p, [...lip(wide * 0.62, 1), ...lip(wide * 0.62, -1).reverse()], n === 3 ? T.glow : WHITE);
    p.end(T.glow);
  }
  for (let i = 0; i < 7; i++) {
    if (n < 1 || (n === 4 && i % 2)) continue;
    const at = along([33, 33], i * 51 + 14, 12 + n * 3.4 + (i % 3) * 3);
    scrap(p, at, [0, 2.4, 3.4, 3.2, 2.6][n], i * 70 + n * 50, [T.mask[1], T.day[1], T.glow][i % 3], T.ink);
  }
}, T.ink);

/** Half a mask that floats, with its eye. The tear is on its left. */
function halfMask(p: RigPainter, at: Pt, s: number, deg: number, line: RGBA): void {
  const q = place(at, deg, s);
  hard(p, q, [[-2, -11], [4, -11], [9, -6], [10, 1], [7, 8], [2, 12], [-1, 8], [1, 4], [-3, 1], [0, -3], [-4, -7]], T.mask[1]);
  hard(p, q, [[6, -9], [9, -5], [10, 1], [7, 8], [3, 11], [6, 4]], T.mask[0]);
  p.end(line);
  // At this size an eye is a line, and a light in it
  const [x, y] = q(5, -3).map(Math.round);
  for (let i = -2; i < 3; i++) p.px(x + i, y - (i > 0 ? 1 : 0), T.ink);
  p.px(x, y + 1, T.deep[1]);
  p.px(x + 1, y, T.nail[1]);
  for (let i = 3; i < 6; i++) p.px(x + 1, y + i - 1, T.day[1]);
  for (let i = 0; i < 3; i++) p.px(x - 1 + i, Math.round(q(3, 7)[1]) - (i > 1 ? 1 : 0), T.ink);
  p.end(T.mask[0]);
}

/** The other half of him: it comes out through the tear, strikes, and goes away in strips. */
const otherHalf = drawn(5, 60, 76, (p, n) => {
  const x = [13, 18, 24, 25, 25][n];
  // The door
  const door = [22, 30, 22, 12, 0][n];
  if (door) {
    hard(p, place([10, 42]), [[0, -door], [3.4, -door * 0.5], [2, -door * 0.2], [5, door * 0.2], [2, door * 0.6], [0, door], [-4, door * 0.5], [-2, door * 0.1], [-5, -door * 0.3]], T.glow);
    p.end(T.ink);
  }
  if (n === 0) {
    hand(p, [17, 36], 6, 0.8, 34, 1, T.pale, T.nail, T.ink);
    halfMask(p, [15, 21], 0.7, -8, T.ink);
    return;
  }
  const hit = n > 1;
  const hip: Pt = [x - 2, 51];
  const neck: Pt = [x + (hit ? 6 : -1), 32];
  // The tail of its coat, and its legs
  path(p, [hip, add(hip, -9, 3), add(hip, -14, -5), add(hip, -13, -15)], 4.4, 0.6, T.day);
  p.end(T.ink);
  path(p, [hip, add(hip, hit ? 10 : 5, 9), add(hip, hit ? 10 : 6, 22)], 4, 2.4, T.deep);
  p.limb(add(hip, hit ? 10 : 6, 23), add(hip, hit ? 15 : 11, 23.4), 2.2, 1.4, T.day);
  p.end(T.ink);
  path(p, [hip, add(hip, -3, 11), add(hip, hit ? -11 : -6, 22)], 4.2, 2.6, T.lake);
  p.limb(add(hip, hit ? -11 : -6, 23), add(hip, hit ? -6 : -1, 23.4), 2.2, 1.4, T.day);
  p.end(T.ink);
  p.limb(hip, neck, 4.6, 6.4, T.lake);
  crack(p, add(hip, 1, 0), add(neck, 1, 0), 5, 1, 0.8, T.glow);
  p.end(T.ink);
  // The head: hair that falls upwards, and only its half of the mask
  for (const [dx, deg, long] of [[-4, 108, 10], [0, 94, 14], [4, 76, 10]]) lock(p, add(neck, dx, -11), deg, long, 3, 14, dx ? T.lake : T.deep);
  p.end(T.ink);
  p.ball(add(neck, 1, -8), 7, T.deep);
  p.end(T.ink);
  halfMask(p, add(neck, 0, -9), 0.86, 6, T.ink);
  // The arm that he never had
  const s = add(neck, 1, 5);
  const [e, w]: Pt[] = n === 1 ? [add(s, -9, -1), add(s, -10, -14)] : [add(s, 7, 4), add(s, 11, 3)];
  path(p, [s, e, w], 3.8, 3, T.pale);
  p.end(T.ink);
  hand(p, w, n === 1 ? 96 : [0, 0, 4, -8, -12][n], n === 1 ? 0.8 : 0.96, n === 1 ? 40 : [0, 0, 16, 34, 40][n], 1, T.pale, T.nail, T.ink);
}, T.ink, true, (n, x, y) => n < 3 || wrap(y + Math.floor(x / 7) * 3, n === 3 ? 9 : 5) >= (n === 3 ? 2 : 3));

/** Coins in a circle, each one at another moment of the same throw. */
const neverFalls = drawn(4, 90, 80, (p, n) => {
  const o: Pt = [45, 40];
  const at = (deg: number): Pt => [o[0] + Math.cos(deg * RAD) * 35.5, o[1] - Math.sin(deg * RAD) * 30.5];
  for (let i = 0; i < 8; i++) {
    // What each one leaves behind
    const pts = Array.from({ length: 6 }, (_, k) => at(i * 45 + 8 + k * 6.4 + n * 2));
    path(p, pts, 1.7, 0.5, flat(i % 2 ? T.day[1] : T.nail[1]));
    p.end(T.ink);
  }
  for (let i = 0; i < 8; i++) coin(p, at(i * 45), 7.6, ((n / 4 + i / 8) * TAU), T.gold, T.mask, T.deep, T.ink);
}, T.ink);

/** The lake, turned over: a ring of water that drips upwards, and those who live under it. */
const lakeInsideOut = drawn(4, 152, 66, (p, n) => {
  const o: Pt = [76, 40];
  const ring = [T.lake[0], T.lake[1], T.deep[0], T.deep[1], T.nail[1], WHITE];
  // Drops and spikes of water, from the far side first
  const spike = (deg: number, long: number, k: number) => {
    const at: Pt = [o[0] + Math.cos(deg * RAD) * 58, o[1] - Math.sin(deg * RAD) * 16];
    lock(p, at, 92 + Math.cos(deg * RAD) * 12, long, 4.6, k % 2 ? 16 : -16, k % 2 ? T.nail : T.deep);
    p.end(T.ink);
    p.limb(add(at, Math.cos(deg * RAD) * long * -0.2, -long - 4 - ((n + k) % 4) * 1.4), add(at, Math.cos(deg * RAD) * long * -0.2, -long - 7 - ((n + k) % 4) * 1.4), 1.5, 0.5, flat(T.glow));
    p.end(T.ink);
  };
  for (let i = 0; i < 7; i++) spike(24 + i * 22, 14 + ((i * 3 + n) % 4) * 1.8, i);
  for (let y = 14; y < 64; y++) {
    for (let x = 4; x < 148; x++) {
      const [u, v] = [(x - o[0]) / 70, (y - o[1]) / 21];
      const d = Math.hypot(u, v);
      if (d > 1 || d < 0.44) continue;
      // Three arms that turn, wider outside
      const a = Math.atan2(v, u) / TAU;
      const t = wrap(a * 3 - n / 4 + Math.log(d) * 1.5, 1);
      const band = d < 0.5 ? 0 : t < 0.1 ? 5 : t < 0.22 ? 4 : t < 0.5 ? 3 : t < 0.76 ? 2 : 1;
      p.px(x, y, ring[d > 0.94 ? Math.max(0, band - 1) : band]);
    }
  }
  p.end(T.ink);
  // Hands and masks go around: those of the far side are smaller
  const guests = Array.from({ length: 6 }, (_, i) => ({ i, deg: i * 60 - n * 30 + 20 })).sort((a, b) => Math.sin(b.deg * RAD) - Math.sin(a.deg * RAD));
  for (const { i, deg } of guests) {
    const near = -Math.sin(deg * RAD);
    const at: Pt = [o[0] + Math.cos(deg * RAD) * 50, o[1] + near * 14];
    const s = 0.72 + near * 0.16;
    if (i % 2) halfMask(p, add(at, 0, -4), s, -Math.cos(deg * RAD) * 20, T.ink);
    else {
      p.limb(add(at, 0, 3), add(at, 0, -4), 3.4 * s, 3 * s, T.pale);
      p.end(T.ink);
      hand(p, add(at, 0, -5), 84 - Math.cos(deg * RAD) * 24, s * 0.86, 26 + near * 10, Math.cos(deg * RAD) > 0 ? -1 : 1, T.pale, T.nail, T.ink);
    }
    // The foam that each one opens
    path(p, [add(at, -8 * s, 3), add(at, 0, 5), add(at, 8 * s, 3)], 1.6, 1.2, flat(WHITE));
    p.end(T.nail[1]);
  }
}, T.ink);

/** Behind the mask: the hand of the other side takes it off, and the one who was there smiles. */
const tornAvatar = drawn(4, 124, 114, (p, n) => {
  const beat = [0, 1, 2, 1][n];
  // Hair that falls upwards, one half of each color
  for (const [i, [x, y, deg, long, r]] of [[30, 48, 132, 22, 7], [38, 34, 116, 28, 8], [50, 27, 102, 28, 8], [62, 25, 90, 31, 8], [74, 27, 78, 27, 8], [85, 34, 62, 26, 7.4], [93, 46, 44, 20, 6.4]].entries()) {
    const sway = Math.sin((n / 4) * TAU + i * 1.3) * 5;
    lock(p, [x, y], deg + sway * 0.4, Math.min(long, (y - 4) * 0.98 + (i % 6 ? 0 : 9)), r, (i % 2 ? 26 : -20) + sway * 2, i < 3 ? (i % 2 ? T.day : shadow(T.day, T.day[0])) : i % 2 ? T.lake : T.deep);
    p.end(T.ink);
  }
  antler(p, [36, 38 - beat * 0.6], 122 + beat, 1, 1.38, 3.6, T.gold);
  p.end(T.ink);
  // The arm of the other one, from behind the shoulder
  path(p, [[106, 114], [114, 78], [108, 38 - beat]], 8, 6, T.pale);
  for (const s of [-1, 1]) p.limb([112 + s * 2, 74], [109 + s * 1.4, 48], 0.8, 0.6, flat(T.pale[0]));
  p.end(T.ink);
  // Shoulders, and a collar that stands on its own
  const low = place([62, 114]);
  soft(p, low, [[-52, 2], [-48, -14], [-28, -24], [0, -18], [0, 2]], T.day[0]);
  soft(p, low, [[-46, 2], [-43, -12], [-27, -20], [-6, -14], [-6, 2]], T.day[1]);
  p.end(T.ink);
  soft(p, low, [[0, 2], [0, -18], [28, -24], [44, -14], [48, 2]], T.lake[1]);
  soft(p, low, [[14, -17], [28, -22], [42, -13], [27, -16]], T.deep[1]);
  p.end(T.ink);
  for (const s of [-1, 1]) {
    hard(p, place([62, 114], 0, 1, s), [[4, -4], [10, -20], [36, -44 - beat * 0.5], [34, -24], [20, -2]], (s < 0 ? T.lake : T.day)[1]);
    hard(p, place([62, 114], 0, 1, s), [[14, -14], [34, -40 - beat * 0.5], [33, -28], [20, -8]], (s < 0 ? T.deep : T.day)[s < 0 ? 1 : 2]);
    p.end(T.ink);
  }
  crack(p, [62, 97], [62, 114], 4, 1.4, 1.4, T.glow);
  p.end(T.ink);

  // The one behind
  const q = place([60, 60 - beat * 0.5]);
  const drop = 2 + beat * 1.6;
  soft(p, q, [[-30, 6], [-27, 24 + drop], [-14, 35 + drop], [4, 37 + drop], [18, 30 + drop], [20, 8]], T.lake[0]);
  soft(p, q, [[-27, 10], [-24, 23 + drop], [-12, 32 + drop], [4, 33 + drop], [14, 28 + drop], [16, 10]], T.lake[1]);
  p.end(T.ink);
  soft(p, q, [[-25, 6], [-22, 20 + drop], [-9, 28 + drop], [6, 29 + drop], [18, 22 + drop], [22, 6]], hex('#0a1c3c'));
  p.end(T.ink);
  for (let i = 0; i < 6; i++) p.limb(q(-19 + i * 6, [22, 26, 28, 29, 28, 25][i] + drop), q(-17.6 + i * 6, [13, 19, 15, 20, 15, 18][i] + drop), 2.9, 0.4, flat(i % 2 ? T.pale[2] : WHITE));
  p.end(T.ink);
  soft(p, q, [[14, -36], [-6, -37], [-24, -28], [-34, -10], [-32, 8], [-22, 12], [0, 12], [20, 10], [26, -20]], T.lake[1]);
  soft(p, q, [[10, -34], [-6, -34], [-22, -26], [-30, -10], [-28, 3], [-14, 7], [10, 6], [20, -20]], T.deep[1]);
  soft(p, q, [[-4, -32], [-19, -25], [-27, -11], [-19, -18], [-5, -25]], T.deep[2]);
  p.end(T.ink);
  // An eye that never closes
  p.ball(q(-13, -9), 12, flat(T.ink));
  p.ball(q(-13, -9), 10.2, flat(T.glow));
  p.ball(q(-13, -9), 7, flat(WHITE));
  p.limb(q(-12 + beat * 0.6, -14), q(-12 + beat * 0.6, -4), 1.6, 1.6, flat(T.ink));
  p.end(T.ink);
  p.limb(q(-26, -22), q(-3, -17), 3, 1.8, flat(T.lake[1]));
  p.end(T.ink);
  for (let i = 0; i < 7; i++) p.limb(q(-23 + i * 6, 8.6 + Math.sin(i * 0.5) * 2), q(-22 + i * 6, [18, 23, 18, 25, 19, 24, 18][i]), 3, 0.4, flat(i % 2 ? WHITE : T.pale[2]));
  p.end(T.ink);

  // Its half of the mask, already loose
  const m = place([64 + beat * 0.8, 60 - beat * 0.6], 3 + beat * 1.2);
  const tear: Pt[] = [[-6, -39], [-1, -32], [-7, -26], [3, -19], [-3, -11], [5, -5], [-1, 3], [7, 9], [2, 16], [9, 22], [7, 31]];
  const rim: Pt[] = [[14, 33], [22, 26], [28, 15], [33, 6], [31, 0], [32, -14], [27, -28], [15, -37], [4, -40]];
  hard(p, m, [...tear.map(([x, y]): Pt => [x - 3, y]), ...rim], T.nail[1]);
  p.end(T.ink);
  hard(p, m, [...tear, ...rim], T.mask[1]);
  soft(p, m, [[24, -26], [29, -14], [28, 0], [31, 6], [26, 14], [20, 25], [12, 31], [18, 18], [24, 4], [25, -10]], T.mask[0]);
  soft(p, m, [[2, -35], [14, -33], [20, -26], [10, -28], [3, -27]], T.mask[2]);
  p.end(T.glow);
  // An eye that sleeps, the paint under it, and a mouth that knows
  soft(p, m, [[6, -9], [14, -14], [25, -12], [28, -8], [20, -4], [11, -5]], T.ink);
  soft(p, m, [[13, -9.6], [18, -10.6], [22, -8.4], [17, -6.4]], T.glow);
  p.limb(m(6, -18), m(25, -20), 1.4, 0.8, flat(T.ink));
  p.limb(m(17, -1), m(16, 12), 1.7, 0.5, flat(T.day[1]));
  p.end(T.mask[0]);
  path(p, [m(10, 21), m(16, 22), m(22, 18)], 1.5, 0.7, flat(T.ink));
  p.end(T.mask[0]);
  // The fingers over its edge
  hand(p, [107, 33 - beat], 190 + beat * 2, 1.2, 24 - beat * 3, -1, T.pale, T.nail, T.ink);
  // What was between both halves
  for (const [i, [x, y, r]] of [[10, 38, 3], [16, 70, 4], [22, 86, 3.2], [14, 54, 2.8]].entries()) scrap(p, [x, y - ((n + i) % 4) * 1.6], r, i * 80 + n * 24, i % 2 ? T.mask[1] : T.glow, T.ink);
}, T.ink);

/** The great coin, broken: its halves slide, and water falls upwards through the crack. */
const tornCrest = drawn(4, 98, 98, (p, n) => {
  const slip = [-1.5, 0, 1.5, 0][n];
  for (const s of [-1, 1]) {
    const c = s < 0 ? T.day : T.deep;
    const o: Pt = [49 + s * 2.4, 49 + s * slip];
    const mid = s < 0 ? 180 : 0;
    const arc = (r: number, w: number, wide: number, col: RGBA) => path(p, Array.from({ length: 15 }, (_, i) => along(o, mid + (i - 7) * (w / 7), r)), wide, wide, flat(col));
    arc(41, 80, 3.4, T.gold[0]);
    arc(41.6, 80, 2.2, T.gold[1]);
    arc(42.4, 60, 0.7, T.gold[2]);
    p.end(T.ink);
    arc(34.6, 72, 1.3, c[1]);
    p.end(T.ink);
    // Notches that go around
    for (let i = -3; i <= 3; i++) {
      const deg = mid + i * 21 + n * 5.25 - 8;
      p.limb(along(o, deg, 40), along(o, deg, 43), 0.9, 0.9, flat(T.ink));
    }
    p.end(T.gold[0]);
    // The broken ends
    for (const k of [-1, 1]) scrap(p, along(o, mid + k * 82, 41), 5, mid - k * 90 * s + (s < 0 ? 180 : 0), T.gold[2], T.ink);
  }
  for (let i = 0; i < 4; i++) {
    const y = [93, 82, 20, 10][i] - ((n + i * 2) % 4) * 1.8;
    p.ball([49 + (i % 2 ? 2 : -2), y], 1.9 - (i % 2) * 0.5, flat(T.nail[1]));
    p.limb([49 + (i % 2 ? 2 : -2), y], [49 + (i % 2 ? 2 : -2), y - 4], 1.4, 0.4, flat(T.glow));
    p.end(T.ink);
  }
}, T.ink);

const TORN_FX: FusionArt['fx'] = { edge: tornEdge, echo: otherHalf, second: neverFalls, best: lakeInsideOut, avatar: tornAvatar, crest: tornCrest };

export const reves: [FusionArt, FusionArt] = [
  {
    colors: [
      { skin: '#0f7f78', hair: '#fff3b0', primary: '#c9ffe4', secondary: '#7a1258', accent: '#ff3d94', metal: '#ffc94f', boot: '#d12c86', glow: '#fff08a' },
      { skin: '#2b57c8', hair: '#fff6c8', primary: '#a6e6ff', secondary: '#a3141c', accent: '#ff7a2a', metal: '#fff0c0', boot: '#ee4a2c', glow: '#ffe75a' },
    ],
    aura: [['#ff3d94', '#c9ffe4'], ['#ff5a2a', '#c4f0ff']],
    line: ['#3a0630', '#3d0610'],
    tones: TWO,
    kit: twoKit,
    head: {
      calm: TWO_HEAD,
      shout: {
        15: '...PPpppppkkkkskkqqqqqqqqqqqqQ',
        16: '...PkkkkkkkkkkkkkkkkkkkkkkkkqQ',
        17: '...PkwwkwwkwwkwkkwwkkwwkkwwkkQ',
        18: '...PkwwkwwkwwkkkkkwkkkwkkkwkkQ',
        19: '...PkkkkkkTTTTTTkkkkkkkkkkkkkQ',
        20: '...PkkkkkTTTTTTTTTkkkkkkkkkkqQ',
        21: '....PkkkTTTTtTTTTTkkkwkkkwkkqQ',
        22: '....PkwwkwwkwwkkwkkkwwkkwwkkqQ',
        23: '.....PpwwpwwpwskwwkkwwkqwwqqQ.',
        24: '......PPppppppsqwwqqwwqqqqQQ..',
        25: '.........PPPPPsQQQQQQQQQQQ....',
      },
      hurt: {
        8: '.LppppkkkkkppPsqqkkkkkkkkkqqq.',
        9: '.LppkkGGGGkkpPsqqkwwwwwwwkqqq.',
        10: '.LpppkkkkkppPPsqqqkkkkkkkqqqQ.',
      },
    },
    headAt: [5, 5],
    palette: (c) => {
      const m = halvesOf(c);
      return { p: m.bone[1], P: m.bone[0], L: m.bone[2], q: m.fish[1], Q: m.fish[0], e: m.fin[1], s: m.light, k: m.ink, g: m.fin[1], G: m.light, w: WHITE, t: m.tongue[2], T: m.tongue[1] };
    },
    face: [6, 74],
    poses: {
      stand: { hip: [-3, 3], lean: 13, tilt: -8, footN: [-13, 0], footF: [10, 0], handN: [-13, 13], handF: [20, 7], wind: [7, 2] },
      crouch: { hip: [-2, 11], lean: 24, tilt: -12, footN: [-14, 0], footF: [11, 0], handN: [-9, 13], handF: [19, 9], wind: [6, 5] },
      jump_up: { hip: [0, 0], lean: 14, tilt: -8, footN: [-9, 3], footF: [6, 9], handN: [-15, 9], handF: [19, -4], wind: [5, -9], prop: 'open' },
      jump_top: { hip: [0, -1], lean: 20, tilt: -12, footN: [-9, 9], footF: [8, 12], handN: [-13, 7], handF: [20, 2], wind: [8, 2] },
      jump_fall: { hip: [0, 0], lean: 12, tilt: -6, footN: [-9, 5], footF: [7, 8], handN: [-18, 0], handF: [20, -2], wind: [5, 10], prop: 'open' },
      dash: { hip: [5, 7], lean: 52, tilt: -30, footN: [-16, 5], footF: [8, 1], handN: [-12, 8], handF: [18, 12], wind: [14, 0], prop: 'under' },
      block: { hip: [-4, 5], lean: 6, tilt: 2, footN: [-13, 0], footF: [9, 0], handN: [15, 2], handF: [19, 5], prop: 'clap', wind: [6, 2] },
      block_low: { hip: [-3, 12], lean: 14, tilt: 2, footN: [-14, 0], footF: [10, 0], handN: [14, 5], handF: [18, 8], prop: 'clap', wind: [5, 5] },

      light_a: { hip: [-1, 4], lean: 10, tilt: -6, footN: [-13, 0], footF: [9, 0], handN: [-14, 4], handF: [8, 4] },
      // Two hands of the same side for each one
      light_c: { hip: [6, 4], lean: 24, tilt: -14, footF: [17, 0], footN: [-12, 0], handN: [-16, 8], handF: [23, 0], prop: 'blow', wind: [12, -1], arcs: [{ at: [18, 30], r: 21, from: 96, to: -36, thick: 5 }] },
      light2_c: { hip: [7, 5], lean: 28, tilt: -16, footF: [18, 0], footN: [-13, 0], handN: [23, 3], handF: [9, 14], prop: 'blow', face: 'shout', wind: [13, 0], arcs: [{ at: [16, 28], r: 23, from: -50, to: 82, thick: 5, color: '#ff3d94' }] },
      low_c: { hip: [2, 13], lean: 36, tilt: -20, footN: [-15, 0], footF: [12, 0], handN: [-10, 10], handF: [23, 12], prop: 'under', wind: [9, 5], arcs: [{ at: [11, 7], r: 30, from: 200, to: 350, thick: 5, flat: 0.3 }] },
      heavy_a: { hip: [-6, 3], lean: -8, tilt: -4, footN: [-14, 0], footF: [8, 2], handN: [-21, -6], handF: [15, -15], prop: 'open', face: 'shout', wind: [3, -5] },
      // The four of them, from above and from below, and they meet
      heavy_c: { hip: [9, 6], lean: 38, tilt: -20, footF: [20, 0], footN: [-15, 0], handN: [22, 8], handF: [21, 14], prop: 'blow', face: 'shout', wind: [16, 0], arcs: [{ at: [12, 28], r: 36, from: 130, to: -10, thick: 8 }, { at: [12, 28], r: 36, from: -96, to: -12, thick: 7, color: '#ff3d94' }] },
      sweep_a: { hip: [-4, 12], lean: 20, tilt: -10, footN: [-14, 0], footF: [8, 0], handN: [-19, 9], handF: [10, 13], prop: 'open' },
      sweep_c: { hip: [4, 14], lean: 46, tilt: -26, footN: [-16, 0], footF: [15, 0], handN: [21, 13], handF: [23, 9], prop: 'under', face: 'shout', wind: [9, 8], arcs: [{ at: [4, 5], r: 44, from: 200, to: 350, thick: 8, flat: 0.22 }] },
      air_light_c: { hip: [2, -1], lean: 26, tilt: -14, footN: [-11, 9], footF: [4, 12], handN: [-15, 3], handF: [22, 8], prop: 'blow', wind: [7, 6] },
      air_heavy_a: { hip: [0, -1], lean: 0, tilt: -6, footN: [-9, 8], footF: [5, 12], handN: [-19, -8], handF: [13, -14], prop: 'open', face: 'shout', wind: [4, 6] },
      air_heavy_c: { hip: [3, 0], lean: 44, tilt: -20, footN: [-13, 11], footF: [-1, 14], handN: [17, 14], handF: [21, 9], prop: 'blow', face: 'shout', wind: [8, 10], arcs: [{ at: [8, 24], r: 35, from: 112, to: -58, thick: 8 }] },

      // It throws the knot of hands with the four of them
      special_a: { hip: [-6, 6], lean: -4, tilt: 4, footN: [-14, 0], footF: [7, 0], handN: [-19, 6], handF: [6, 11], wind: [2, -4], prop: 'under' },
      special_c: { hip: [8, 4], lean: 30, tilt: -18, footF: [19, 0], footN: [-14, 0], handN: [22, 2], handF: [23, 6], prop: 'blow', face: 'shout', wind: [16, 0], arcs: [{ at: [14, 28], r: 29, from: 150, to: -20, thick: 7 }] },
      // The belly speaks: it holds it open with its hands, over the floor
      skill_a: { hip: [-3, 9], lean: -6, tilt: 18, footN: [-14, 0], footF: [11, 0], handN: [2, 14], handF: [6, 13], prop: 'open', wind: [3, -4] },
      skill_c: { hip: [2, 3], lean: -14, tilt: -22, footN: [-14, 0], footF: [14, 0], handN: [-19, 11], handF: [21, 9], prop: 'open', face: 'shout', wind: [6, 13] },
      skill_d: { hip: [2, 5], lean: -8, tilt: -16, footN: [-14, 0], footF: [14, 0], handN: [-18, 13], handF: [20, 12], prop: 'open', face: 'shout', wind: [5, 10] },

      // Arms wide, as wide as they go, and it closes them
      super_a: { hip: [-4, 0], lean: -12, tilt: -14, footN: [-15, 0], footF: [12, 0], handN: [-22, 3], handF: [22, -1], prop: 'open', face: 'shout', wind: [2, -13] },
      super_b: { hip: [6, 7], lean: 34, tilt: -24, footF: [18, 0], footN: [-16, 0], handN: [16, 12], handF: [22, 6], prop: 'clap', face: 'shout', wind: [14, 3], arcs: [{ at: [14, 28], r: 38, from: 170, to: 24, thick: 9 }, { at: [14, 28], r: 38, from: -130, to: 8, thick: 7, color: '#ff3d94' }] },
      super_c: { hip: [4, 3], lean: -4, tilt: -20, footF: [17, 0], footN: [-15, 0], handN: [-20, 8], handF: [21, 8], prop: 'open', face: 'shout', wind: [-6, 9], arcs: [{ at: [6, 28], r: 41, from: 20, to: 118, thick: 6, color: '#ff3d94' }, { at: [6, 28], r: 41, from: 200, to: 122, thick: 6 }] },
      super_d: { hip: [9, 8], lean: 44, tilt: -28, footF: [21, 0], footN: [-17, 0], handN: [19, 13], handF: [23, 4], prop: 'blow', face: 'shout', wind: [18, -4], arcs: [{ at: [8, 26], r: 46, from: 184, to: -6, thick: 13 }, { at: [8, 26], r: 46, from: -120, to: -8, thick: 8, color: '#ff3d94' }] },
      sky_a: { hip: [0, -2], lean: -6, tilt: -10, footN: [-8, 10], footF: [7, 13], handN: [-18, -11], handF: [15, -16], prop: 'open', face: 'shout', wind: [4, -10] },
      sky_c: { hip: [3, 1], lean: 58, tilt: -34, footN: [-15, 12], footF: [-5, 15], handN: [16, 16], handF: [21, 11], prop: 'blow', face: 'shout', wind: [7, 14], arcs: [{ at: [11, 20], r: 36, from: 122, to: -66, thick: 9 }] },
      power_a: { hip: [0, 11], lean: 30, tilt: 12, footN: [-14, 0], footF: [12, 0], handN: [12, 12], handF: [18, 11], prop: 'hug', wind: [3, -8] },
      power_b: { hip: [0, 0], lean: -6, tilt: -16, footN: [-15, 0], footF: [15, 0], handN: [-22, 7], handF: [22, 5], prop: 'open', face: 'shout', wind: [2, -15] },
      win_a: { hip: [-2, 4], lean: 12, tilt: 4, footN: [-13, 0], footF: [10, 0], handN: [10, 11], handF: [16, 13], prop: 'hug', wind: [7, -4] },
      // Both mouths laugh, and it jumps with all it has
      win_b: { hip: [0, -5], lean: 2, tilt: -14, footN: [-13, 6], footF: [12, 8], handN: [-21, 1], handF: [22, -3], prop: 'open', face: 'shout', wind: [4, 6] },
      down: { hip: [-1, 11], lean: 54, tilt: -38, footN: [-17, 1], footF: [10, 0], handN: [-9, 8], handF: [20, 8], prop: 'under', face: 'hurt', wind: [6, -14] },
    },
    fx: TWO_FX,
  },
  {
    colors: [
      { skin: '#d6f7ff', hair: '#fff2dc', primary: '#ff9a2e', secondary: '#0e4263', accent: '#35e6ff', metal: '#ffd25e', boot: '#1f7fa6', glow: '#a8f8ff' },
      { skin: '#fff3d6', hair: '#ffffff', primary: '#ff7fb0', secondary: '#0d4a3c', accent: '#a8f03a', metal: '#f2e6a8', boot: '#2a8f62', glow: '#e2ff8a' },
    ],
    aura: [['#35e6ff', '#ffd9a0'], ['#a8f03a', '#ffd3e4']],
    line: ['#04233a', '#04281f'],
    tones: TORN,
    kit: tornKit,
    head: {
      calm: TORN_HEAD,
      shout: {
        16: '.Qqqkkkkkkqcwwwwwwrwwwwww.',
        17: '.QqkkkkkkkkcwwwwwwrwwwWww.',
        18: '.QqkttkttkttcwwwwwrkkwWw..',
        19: '.QqkktkktkktkcwwwkkkkkW...',
        20: '..Qkkkkkkkkkkkcwwwkkkww...',
        21: '..QkkGGGkkkkkkkcwwwwwW....',
        22: '..QkkkGGGGkkkkkkcwwWW.....',
        23: '..Qkktkktkktkktkkcwww.....',
        24: '...QkttkttkttkttkQccc.....',
        25: '...QQqkkkkkkkkkkqQQ.......',
        26: '.....QQqqqqqqqqQQ.........',
      },
      hurt: {
        12: '.qqqkkkkkkkcwwwkkwwkkwww..',
        13: '.qqkGGGGGGkcwwwwkkkkwwww..',
        14: '.qqqkkkkkkqcwwwkkwwkkwww..',
      },
    },
    headAt: [1, 4],
    palette: (c) => {
      const m = tornOf(c);
      return { h: m.day[1], H: m.day[0], y: m.day[2], d: m.deep[1], D: m.lake[1], v: m.mask[2], w: m.mask[1], W: m.mask[0], c: m.glow, q: m.deep[1], Q: m.lake[1], e: m.deep[2], k: m.ink, g: m.glow, G: mix(m.glow, WHITE, 0.6), t: WHITE, r: m.day[1] };
    },
    face: [0, 40],
    poses: {
      stand: { hip: [0, -3], lean: 0, tilt: -2, footN: [-7, 0], footF: [8, 0], handN: [-8, 9], handF: [19, 7], prop: 'palm', wind: [7, 6] },
      crouch: { hip: [-1, 9], lean: 12, footN: [-11, 0], footF: [10, 0], prop: 'palm', wind: [6, 9] },
      jump_up: { hip: [0, -3], lean: 4, footN: [-5, 1], footF: [4, 7], handN: [-10, 6], handF: [12, -6], prop: '+high', wind: [5, -4] },
      jump_fall: { hip: [0, -3], lean: 2, footN: [-5, 3], footF: [5, 9], handN: [-13, -6], handF: [15, -7], prop: '+high', wind: [4, 12] },
      dash: { hip: [4, 1], lean: 34, tilt: -10, footN: [-17, 6], footF: [8, 1], handN: [-12, 6], handF: [-4, 9], prop: '+back', wind: [16, 2] },

      light_a: { hip: [1, -2], lean: 2, footF: [8, 0], handN: [-9, 9], handF: [6, 2], prop: '+back' },
      // He only snaps his fingers. It is the other one that hits
      light_c: { hip: [2, -2], lean: 6, tilt: -4, footF: [11, 0], footN: [-8, 0], handN: [-9, 8], handF: [15, -5], prop: '+grab', wind: [10, 5], arcs: [{ at: [24, 40], r: 20, from: 110, to: -40, thick: 5 }] },
      light2_c: { hip: [5, -1], lean: 14, tilt: -4, footF: [14, 0], footN: [-9, 0], handN: [18, 6], handF: [-4, 8], prop: '+cut', face: 'shout', wind: [13, 5], arcs: [{ at: [20, 38], r: 25, from: 124, to: -34, thick: 6, color: '#ff9a2e' }] },
      low_c: { hip: [-4, 9], lean: -8, footN: [-10, 0], footF: [22, 2], handN: [-14, 5], handF: [12, 4], prop: '+slam', wind: [8, 10] },
      heavy_a: { hip: [-4, -2], lean: -14, tilt: -6, footN: [-10, 0], footF: [8, 1], handN: [-13, -9], handF: [12, -8], prop: '+high', face: 'shout', wind: [4, 8] },
      heavy_c: { hip: [6, 2], lean: 26, tilt: -4, footF: [17, 0], footN: [-12, 0], handN: [12, 12], handF: [19, 7], prop: '+slam', face: 'shout', wind: [16, 3], arcs: [{ at: [9, 32], r: 38, from: 142, to: -24, thick: 9 }, { at: [9, 32], r: 27, from: 128, to: -20, thick: 5, color: '#ff9a2e' }] },
      sweep_a: { hip: [-4, 8], lean: 12, footN: [-11, 0], footF: [5, 2], handN: [-14, 3], handF: [9, 5], prop: '+back' },
      sweep_c: { hip: [1, 11], lean: 26, tilt: -8, footN: [-14, 0], footF: [12, 0], handN: [15, 10], handF: [-9, 4], prop: '+cut', face: 'shout', wind: [10, 10], arcs: [{ at: [5, 6], r: 44, from: 200, to: 350, thick: 9, flat: 0.22 }] },
      air_light_c: { hip: [2, -3], lean: 2, footN: [-5, 12], footF: [12, 9], handN: [-13, -2], handF: [14, -3], prop: '+grab', wind: [9, 9] },
      air_heavy_a: { hip: [0, -4], lean: -10, footN: [-7, 9], footF: [6, 14], handN: [-11, -12], handF: [13, -6], prop: '+high', wind: [5, 8] },
      air_heavy_c: { hip: [3, -3], lean: 34, tilt: -8, footN: [-12, 10], footF: [1, 14], handN: [10, 13], handF: [17, 9], prop: '+slam', face: 'shout', wind: [10, 13], arcs: [{ at: [8, 28], r: 37, from: 118, to: -58, thick: 9 }, { at: [8, 28], r: 27, from: 100, to: -52, thick: 4, color: '#ff9a2e' }] },

      // He pulls the mask, and who was behind comes out
      special_a: { hip: [-3, -1], lean: -10, tilt: 8, footN: [-10, 0], footF: [7, 0], handN: [7, -7], handF: [10, -9], prop: '+back', wind: [3, 12] },
      special_c: { hip: [6, 0], lean: 18, tilt: -8, footF: [17, 0], footN: [-12, 0], handN: [-15, -7], handF: [21, 4], prop: '+grab', face: 'shout', wind: [16, 6], arcs: [{ at: [14, 36], r: 30, from: 120, to: -20, thick: 7 }] },
      skill_a: { hip: [0, -5], lean: -8, tilt: -8, footN: [-6, 0], footF: [6, 0], handN: [-12, 4], handF: [15, -11], prop: 'palm+back', wind: [3, 13] },
      skill_c: { hip: [0, -6], lean: -4, tilt: -14, footN: [-6, 2], footF: [7, 4], handN: [-16, -7], handF: [17, -8], prop: 'palm+high', face: 'shout', wind: [3, 18] },

      // Sitting on the hand of the other side, he turns the lake over
      super_a: { hip: [0, -3], lean: -10, tilt: -12, footN: [-9, 0], footF: [9, 0], handN: [-13, 6], handF: [13, -13], prop: 'palm+high', wind: [3, 14] },
      super_b: { hip: [0, -13], lean: -12, tilt: -8, footN: [0, 9], footF: [15, 12], handN: [-14, -9], handF: [15, -11], prop: '+seat', face: 'shout', wind: [8, 16] },
      super_c: { hip: [2, -12], lean: 10, tilt: -2, footN: [4, 7], footF: [17, 10], handN: [13, -10], handF: [19, 5], prop: '+seat', face: 'shout', wind: [-5, 17] },
      super_d: { hip: [8, 3], lean: 34, tilt: -10, footF: [20, 0], footN: [-15, 0], handN: [15, 12], handF: [21, 3], prop: '+slam', face: 'shout', wind: [19, 0], arcs: [{ at: [5, 31], r: 46, from: 186, to: -30, thick: 13 }, { at: [5, 31], r: 33, from: 160, to: -26, thick: 6, color: '#ff9a2e' }] },
      sky_a: { hip: [0, -5], lean: -12, tilt: -6, footN: [-4, 12], footF: [7, 16], handN: [-13, -9], handF: [13, -10], prop: '+high', face: 'shout', wind: [6, 12] },
      sky_c: { hip: [2, -3], lean: 46, tilt: -14, footN: [-14, 12], footF: [-4, 16], handN: [11, 14], handF: [17, 10], prop: '+slam', face: 'shout', wind: [9, 14], arcs: [{ at: [10, 24], r: 39, from: 122, to: -66, thick: 9 }, { at: [10, 24], r: 28, from: 104, to: -60, thick: 5, color: '#ff9a2e' }] },
      sky_d: { hip: [2, -3], lean: 40, tilt: -10, footN: [-12, 13], footF: [-3, 17], handN: [13, 11], handF: [14, 13], prop: '+cut', face: 'shout', wind: [9, 14], arcs: [{ at: [10, 24], r: 39, from: 122, to: -66, thick: 9, color: '#ff9a2e' }] },
      power_a: { hip: [0, 4], lean: 16, tilt: 16, footN: [-9, 0], footF: [9, 0], handN: [8, -4], handF: [10, -5], prop: '+back', wind: [3, 9] },
      power_b: { hip: [0, -8], lean: -10, tilt: -14, footN: [-5, 4], footF: [6, 8], handN: [-17, 2], handF: [18, 0], prop: '+high', face: 'shout', wind: [4, 18] },
      // Legs crossed, on the palm of it, with the coin over his
      win_b: { hip: [0, -9], lean: -10, tilt: -4, footN: [15, 6], footF: [12, 11], handN: [-9, 8], handF: [16, -6], prop: 'palm+seat', wind: [6, 12] },
    },
    fx: TORN_FX,
  },
];
