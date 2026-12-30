// ============================================================================
// The two fusions of Nadir, the giant of the stars.
//
// Stag of the Last Sun (inverse first): the stag, but the day is over. Its fur
// is the night with its stars, the antlers are coal in flames, and between them
// it carries a small sun that is about to go out.
//
// Antlered Night (awakened first): the giant walks on hooves, under a mantle of
// starry fur. The antlers are not on his head: they are a constellation, dots
// joined with lines, that goes with him wherever he looks.
// ============================================================================

import { TAU, wrap, type FusionArt, type FxArt } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, type RGBA } from '../pixels';
import { RigPainter, type Bones, type FullPose, type Pt, type Ramp } from '../rig';

// ------------------------------------------------------------------ tools

/** The rig does not paint a limb this thin: the stag has its own. */
const NONE = 0.01;
const WHITE = hex('#ffffff');

const flat = (c: RGBA): Ramp => [c, c, c];
const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;
const add = (a: Pt, x: number, y: number): Pt => [a[0] + x, a[1] + y];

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
function round(pts: Pt[], k = 5): Pt[] {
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

/** A line through several points, thinner to the tip. */
function branch(p: RigPainter, pts: Pt[], r: number, tip: number, c: Ramp): void {
  const n = pts.length - 1;
  const at = (i: number) => r + (tip - r) * (i / n);
  for (let i = 0; i < n; i++) p.limb(pts[i], pts[i + 1], at(i), at(i + 1), c);
}

/** A tongue of fire, or a lock of fur, that bends on its way. */
function tongue(p: RigPainter, at: Pt, deg: number, long: number, r: number, bend: number, c: Ramp): void {
  const mid = along(at, deg, long * 0.5);
  p.limb(at, mid, r, r * 0.74, c);
  p.limb(mid, along(mid, deg + bend, long * 0.55), r * 0.74, 0.4, c);
}

/** A star of four points. */
function star(p: RigPainter, at: Pt, r: number, z: number, c: RGBA, core: RGBA): void {
  p.limb([at[0] - r * z, at[1]], [at[0] + r * z, at[1]], 0.6 * z, 0.6 * z, flat(c));
  p.limb([at[0], at[1] - r * z], [at[0], at[1] + r * z], 0.6 * z, 0.6 * z, flat(c));
  p.ball(at, Math.max(0.6, r * 0.45) * z, flat(core));
}

/** An effect painted with the tools of the bodies, once for each frame, with an empty pixel around it. */
function drawn(frames: number, w: number, h: number, draw: (p: RigPainter, n: number) => void, line: RGBA, standing = false): FxArt {
  const done: RigPainter[] = [];
  return {
    frames, w: w + 2, h: h + 2, standing,
    at: (n, x, y) => {
      if (!done[n]) {
        done[n] = new RigPainter(w, h);
        draw(done[n], n);
        done[n].out.outline(line);
      }
      const c = done[n].out.get(Math.floor(x + w / 2), Math.floor(y + h / 2 + (standing ? -1 : 0)));
      return c[3] ? c : null;
    },
  };
}

/** A point of the head, from its neck: x forward, y up. It turns with it. */
function onHead(b: Bones, pose: FullPose, at: Pt, x: number, y: number): Pt {
  const a = (pose.spin + pose.tilt + pose.lean * 0.35) * RAD;
  const [cos, sin] = [Math.cos(a), Math.sin(a)];
  return [b.neck[0] + (at[0] + x * cos + y * sin) * b.zoom, b.neck[1] + (at[1] + x * sin - y * cos) * b.zoom];
}

// --------------------------------------------- 1. Stag of the Last Sun

interface Dusk {
  fur: Ramp;
  /** The deepest night: its mantle. */
  night: Ramp;
  coal: Ramp;
  /** Deep, middle and bright. */
  fire: [RGBA, RGBA, RGBA];
  star: RGBA;
  ink: RGBA;
}

const duskOf = (c: Colors): Dusk => ({
  fur: [mix(hex(c.skin), hex(c.secondary), 0.6), hex(c.skin), mix(hex(c.skin), hex('#bfeaff'), 0.42)],
  night: [mix(hex(c.secondary), hex('#000000'), 0.3), hex(c.secondary), mix(hex(c.secondary), hex(c.skin), 0.6)],
  coal: [hex(c.boot), hex(c.metal), mix(hex(c.metal), hex(c.hair), 0.55)],
  fire: [hex(c.accent), hex(c.hair), hex(c.glow)],
  star: mix(hex(c.glow), WHITE, 0.6),
  ink: mix(hex(c.secondary), hex('#000000'), 0.5),
});

const STAG_AT: Pt = [6, -1];
/** The antlers close like two hands around the sun. */
const NEAR_HORN: number[][] = [[-10, 21, -17, 21, -23, 26], [-13, 28, -20, 30, -23, 36], [-3, 15, -10, 20, -14, 28, -11, 35, -5, 38]];
const FAR_HORN: number[][] = [[11, 20, 18, 20, 24, 24], [15, 28, 21, 29, 25, 35], [2, 15, 10, 19, 15, 27, 13, 34, 8, 38]];
const SUN: Pt = [0.5, 28];

/** Fire always goes up, wherever the head looks. */
function hornFire(p: RigPainter, b: Bones, pose: FullPose, horn: number[][], ph: number, d: Dusk): void {
  const z = b.zoom;
  const blow = pose.wind[0] * 1.6;
  const roots = horn.flatMap((q, i) => (i < 2 ? [[q[2], q[3]], [q[4], q[5]]] : [[q[2], q[3]], [q[4], q[5]], [q[6], q[7]]])).map(([x, y]) => onHead(b, pose, STAG_AT, x, y));
  for (const [k, c] of [[1, d.fire[0]], [0.62, d.fire[1]]] as Array<[number, RGBA]>) {
    roots.forEach((at, i) => {
      if (k < 1 && i % 3 === 1) return;
      const long = Math.min((9 + (i % 3) * 2.4 + Math.sin(ph * 2.1 + i * 1.9) * 2) * k * z, at[1] - 4 * z);
      if (long > z) tongue(p, add(at, 0, z), 90 + blow + Math.sin(ph + i) * 8, long, 3.4 * k * z, i % 2 ? 26 : -22, flat(c));
    });
    p.end(k === 1 ? d.ink : d.fire[0]);
  }
}

function hornCoal(p: RigPainter, b: Bones, pose: FullPose, horn: number[][], d: Dusk, c: Ramp): void {
  const z = b.zoom;
  const pts = (q: number[]): Pt[] => Array.from({ length: q.length / 2 }, (_, i) => onHead(b, pose, STAG_AT, q[i * 2], q[i * 2 + 1]));
  for (const q of horn) branch(p, pts(q), (q.length > 6 ? 2.5 : 1.8) * z, 0.7 * z, c);
  // The tips are still red-hot
  for (const q of horn) {
    const t = pts(q);
    p.limb(lerp(t[t.length - 2], t[t.length - 1], 0.45), t[t.length - 1], 1 * z, 0.7 * z, [d.fire[1], d.fire[1], d.fire[2]]);
  }
  p.end(d.ink);
}

/** A sun that is going out: the light is low, and the crust closes over it. */
function lastSun(p: RigPainter, at: Pt, r: number, ph: number, d: Dusk, line: RGBA): void {
  for (let y = Math.floor(at[1] - r); y <= at[1] + r; y++) {
    for (let x = Math.floor(at[0] - r); x <= at[0] + r; x++) {
      const [dx, dy] = [(x - at[0]) / r, (y - at[1]) / r];
      if (dx * dx + dy * dy > 1) continue;
      const t = Math.hypot(dx - 0.12, dy - 0.3);
      const crust = dy + Math.sin(dx * 5 + ph) * 0.13 < -0.36 || Math.abs(dy + 0.06 + Math.sin(dx * 4 + 1 + ph * 0.5) * 0.2) < 0.08;
      p.px(x, y, crust ? (dy < -0.62 ? d.coal[0] : d.fire[0]) : t < 0.36 ? WHITE : t < 0.68 ? d.fire[2] : d.fire[1]);
    }
  }
  p.end(line);
}

/** The leg of a deer, with fur over a hoof of coal that keeps the fire inside. */
function stagLeg(p: RigPainter, h: Pt, k: Pt, f: Pt, z: number, fur: Ramp, coal: Ramp, ember: RGBA): void {
  const heel = along(lerp(k, f, 0.46), angle(k, f) - 90, 4 * z);
  p.limb(h, k, 6.4 * z, 3.6 * z, fur);
  p.end();
  p.limb(k, heel, 3.2 * z, 2 * z, fur);
  p.limb(heel, add(f, 0, -3 * z), 2 * z, 1.9 * z, fur);
  p.end();
  for (const s of [2, -1.2]) p.limb(add(f, (s - 0.8) * z, -1.4 * z), add(f, (s + 1) * z, 1 * z), 1.5 * z, 1.8 * z, coal);
  p.end();
  // Tufts over the hoof
  for (const s of [-2.6, 0, 2.6]) p.limb(add(f, s * 0.6 * z, -4.4 * z), add(f, s * 1.3 * z, -0.8 * z), 1.7 * z, 0.4 * z, flat(ember));
  p.end();
}

function stagArm(p: RigPainter, s: Pt, e: Pt, h: Pt, z: number, fur: Ramp, coal: Ramp, ember: RGBA): void {
  p.limb(s, e, 4.4 * z, 2.9 * z, fur);
  p.end();
  p.limb(e, h, 2.9 * z, 3.2 * z, fur);
  p.end();
  const deg = angle(e, h);
  for (const k of [28, -20]) {
    const mid = along(h, deg + k, 4.6 * z);
    p.limb(along(h, deg + k, 1 * z), mid, 2.4 * z, 2 * z, coal);
    p.limb(mid, along(mid, deg + k * 0.2 - 16, 6 * z), 2 * z, 0.4 * z, [coal[1], coal[2], ember]);
    p.end();
  }
  for (const k of [-44, 0, 44]) p.limb(along(h, deg, -2.6 * z), along(add(h, 0, 0), deg + k, 3.2 * z), 2 * z, 0.4 * z, flat(ember));
  p.end();
}

function stagKit(c: Colors, _lead: Kit): Kit {
  const d = duskOf(c);
  const [farFur, farCoal] = [dark(d.fur), dark(d.coal)];
  const spots: Pt[] = [[0.2, -0.3], [0.5, -0.55], [0.44, 0.1], [0.72, -0.1], [0.9, -0.5], [0.12, 0.4]];
  return {
    body: { legs: [12, 13], arms: [10.5, 10.5], torso: 16, waist: 5, chest: 11.5, shoulder: 6, legR: [NONE, NONE, NONE], armR: [NONE, NONE, NONE] },
    upper: d.fur,
    fore: d.fur,
    hand: d.fur,
    handR: NONE,
    thigh: d.fur,
    shin: d.fur,
    boot: d.coal,
    bootR: NONE,
    trunk: (u, v) => (spots.some(([a, q]) => Math.abs(u - a) * 16 + Math.abs(v - q) * 10 < 0.8) ? flat(d.star) : d.fur),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      // The night of the giant follows it, and burns at the end
      for (const k of [1, 0]) {
        const from = add(b.neck, (-5 - k) * z, (5 + k * 4) * z);
        const wind: Pt = [-pose.wind[0] * (1.05 - k * 0.12) - 3, 1 + k * 4 - pose.wind[1] * 1.05 + Math.sin(ph + k * 2) * 1.2];
        const mid = add(from, wind[0] * 0.8 * z, wind[1] * 0.8 * z);
        const deg = angle(from, mid);
        for (const [i, col] of (k ? [d.fire[0]] : [d.fire[0], d.fire[1]]).entries()) {
          for (const s of [-44, 2, 46]) tongue(p, mid, deg + s, (24 - i * 5 - Math.abs(s) * 0.08 + Math.sin(ph * 2 + s) * 1.6) * z, (6 - i * 1.6) * z, s > 0 ? -22 : 22, flat(col));
          p.end(i ? d.fire[0] : d.ink);
        }
        p.limb(from, mid, 5 * z, 7 * z, d.night);
        for (const s of [-40, 2, 42]) p.limb(mid, along(mid, deg + s, 17 * z), 5.4 * z, 0.5 * z, d.night);
        for (const [x, y] of [[-0.3, 2], [0.3, -2.4], [0.8, 1.6]]) p.ball(add(lerp(from, mid, 0.6 + x * 0.5), 0, y * z), 0.6 * z, flat(d.star));
        p.end(d.ink);
      }
      hornFire(p, b, pose, FAR_HORN, ph + 2, d);
      hornCoal(p, b, pose, FAR_HORN, d, farCoal);
      stagArm(p, b.shoulderF, b.elbowF, b.handF, z, farFur, farCoal, d.fire[0]);
      stagLeg(p, b.hipF, b.kneeF, b.footF, z, farFur, farCoal, d.fire[0]);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      stagLeg(p, b.hipN, b.kneeN, b.footN, z, d.fur, d.coal, d.fire[1]);
      const up = angle(b.hip, b.neck);
      const crown = onHead(b, pose, STAG_AT, -2, 5);
      p.limb(along(b.neck, up + 180, 3 * z), crown, 6.6 * z, 5.4 * z, d.fur);
      p.end();
      hornFire(p, b, pose, NEAR_HORN, ph, d);
      lastSun(p, onHead(b, pose, STAG_AT, SUN[0], SUN[1]), (6.8 + Math.sin(ph * 1.7) * 0.3) * z, ph, d, d.ink);
      hornCoal(p, b, pose, NEAR_HORN, d, d.coal);
      // The mane: locks of night from the nape to the back, then the ruff of the chest
      const [top, low] = [onHead(b, pose, STAG_AT, -6, 11), along(b.neck, up + 140, 12 * z)];
      for (const t of [1, 0.75, 0.5, 0.25, 0]) {
        const at = lerp(top, low, t);
        tongue(p, at, 176 + pose.wind[1] * -1.4 + t * 26 + Math.sin(ph + t * 5) * 5, (10 + Math.sin(t * 3) * 3) * z, 4 * z, 20, d.night);
        p.end(d.fur[1]);
      }
      const chest = along(lerp(b.hip, b.neck, 0.86), up - 90, 4 * z);
      for (const [x, y, deg, long] of [[-6, 0, 236, 11], [5, -2, 304, 12], [-2, 1, 256, 13], [2, 0, 280, 14]]) {
        tongue(p, add(chest, x * z, y * z), deg + up - 90, long * z, 3.8 * z, 10, d.fur);
        p.end();
      }
    },
    front: (p, b) => {
      const z = b.zoom;
      stagArm(p, b.shoulderN, b.elbowN, b.handN, z, d.fur, d.coal, d.fire[1]);
      const deg = angle(b.shoulderN, b.elbowN);
      for (const s of [38, -34, 4]) {
        p.limb(add(b.shoulderN, -1 * z, 0), along(b.shoulderN, deg + s, 10.5 * z), 4.6 * z, 0.5 * z, d.night);
        p.end(d.fur[1]);
      }
      star(p, add(b.shoulderN, -1 * z, 1 * z), 1.6, z, d.star, WHITE);
      p.end(d.night[1]);
    },
  };
}

// F f d D fur, from the light to the dark   o y W fire   r inner ear   k line   s star
const STAG_HEAD = [
  '........o...................',
  '.......oyo..o...............',
  '.dd....oyyooyo..............',
  'dfFd..oyWyoyyoFF............',
  'dfrFd.oyWFFoyFFFF...........',
  '.dfrFdFFFfffFFFfFF..........',
  '..dfrFFfffffffffFFF.........',
  '...ddfffffkkkkkffFFF........',
  '.o.o.dffkkkooookkfFFF.......',
  '..oyoooookooyWWokkfFFF......',
  '...ooyyyyookoyWokkfffFFF....',
  '.....dooookkkkkkfffffffFFF..',
  '......ddffokkkfffffffffFFkk.',
  '......dddffoffffffsffffkkkkk',
  '......ddddffooffffffffffkkkk',
  '.......ddddffoffffkkkkkkkkk.',
  '.......dddddddddkkddfffff...',
  '........dddddddddddffffd....',
  '........DDdddddddddddd......',
  '.........DDDDdddd...........',
];

const LAST: FusionArt['tones'] = ['#fff6d8', '#ffc04a', '#ff6a1c', '#cc1f35', '#10123c'];

// ------------------------------------------------- 2. Antlered Night

interface Sky {
  skin: Ramp;
  /** The mantle. */
  pelt: Ramp;
  gold: Ramp;
  line: RGBA;
  star: RGBA;
  ink: RGBA;
}

const skyOf = (c: Colors): Sky => ({
  skin: [mix(hex(c.skin), hex(c.secondary), 0.6), hex(c.skin), mix(hex(c.skin), hex(c.hair), 0.45)],
  pelt: [mix(hex(c.primary), hex(c.secondary), 0.52), hex(c.primary), mix(hex(c.primary), hex(c.hair), 0.62)],
  gold: [mix(hex(c.metal), hex(c.primary), 0.55), hex(c.metal), mix(hex(c.metal), WHITE, 0.62)],
  line: hex(c.accent),
  star: hex(c.glow),
  ink: mix(hex(c.secondary), hex('#000000'), 0.45),
});

const NIGHT_AT: Pt = [2, 1];
/** Stars of the antlers, and which ones are joined. */
const SKY_STARS: Array<[x: number, y: number, r: number]> = [
  [-4, 15, 1], [-11, 20, 1.6], [-21, 17, 1.4], [-17, 27, 2], [-28, 27, 1.4], [-14, 36, 1.6], [-23, 37, 1.2],
  [5, 15, 1], [12, 20, 1.6], [22, 18, 1.4], [18, 27, 2], [29, 28, 1.4], [15, 36, 1.6], [24, 37, 1.2],
];
const SKY_LINES: Array<[number, number]> = [[0, 1], [1, 2], [1, 3], [3, 4], [3, 5], [3, 6]].flatMap(([a, b]) => [[a, b], [a + 7, b + 7]] as Array<[number, number]>);

function skyAntlers(p: RigPainter, b: Bones, pose: FullPose, ph: number, m: Sky): void {
  const z = b.zoom;
  const at = SKY_STARS.map(([x, y], i) => onHead(b, pose, NIGHT_AT, x, y + Math.sin(ph + i * 1.7) * 0.7));
  for (const [i, j] of SKY_LINES) p.limb(at[i], at[j], 0.75 * z, 0.75 * z, flat(m.line));
  p.end(m.ink);
  at.forEach((q, i) => star(p, q, SKY_STARS[i][2] + ((i + Math.round(ph * 1.3)) % 4 === 0 ? 1.2 : 0.2), z, m.star, WHITE));
  p.end(m.ink);
}

function hoof(p: RigPainter, k: Pt, f: Pt, z: number, pelt: Ramp, gold: Ramp): void {
  const deg = angle(k, f);
  for (const s of [3, -1.8]) {
    p.limb(add(f, (s - 1.2) * z, -3.4 * z), add(f, (s + 1.4) * z, 0.8 * z), 2.3 * z, 2.7 * z, gold);
    p.end();
  }
  const cuff = lerp(k, f, 0.36);
  for (const s of [40, -36, 2]) p.limb(cuff, along(cuff, deg + s, 6.6 * z), 3.4 * z, 0.5 * z, pelt);
  p.end();
}

function nightKit(c: Colors, lead: Kit): Kit {
  const m = skyOf(c);
  return {
    ...lead,
    body: { ...lead.body, legR: [5.6, 4, 2.8], armR: [4.4, 3.8, 4.2], chest: 10.5, waist: 6 },
    upper: m.skin,
    fore: m.skin,
    hand: m.skin,
    handR: 4.4,
    thigh: m.skin,
    shin: m.skin,
    boot: m.gold,
    bootR: NONE,
    trunk: (u, v) => {
      // Where the sun was there is only the mark of a star
      const [y, x] = [Math.abs(u - 0.48) * 8.5, Math.abs(v - 0.2) * 5];
      if (x * y < 0.28 && x + y < 2.6) return flat(x + y < 1 ? WHITE : m.star);
      return u < 0.12 ? m.gold : (Math.floor(u * 9) * 7 + Math.floor((v + 1) * 6) * 13) % 19 === 0 ? flat(m.line) : m.skin;
    },
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      // The mantle: long locks from the shoulders to the heels, that the wind opens
      const back = 262 - pose.wind[0] * 4.2 - pose.wind[1] * 3;
      for (const [i, [x, y, s, long, r]] of [[4, 3, 30, 28, 8], [-1, 1, 13, 35, 9], [-4, 0, -5, 38, 9.4], [-6, -1, -24, 34, 9], [-6, -2, -44, 26, 7.4]].entries()) {
        const from = add(b.neck, x * z, (y + 4) * z);
        const deg = back + s + Math.sin(ph + i * 1.4) * 3;
        const reach = deg > 225 && deg < 315 ? Math.min(long * z, (b.ground[1] - from[1]) / -Math.sin(deg * RAD)) : long * z;
        tongue(p, from, deg, reach, r * z, -14, m.pelt);
        const fork = along(from, deg, reach * 0.55);
        p.limb(fork, along(fork, deg + 20, reach * 0.4), 5.4 * z, 0.5 * z, m.pelt);
        p.end(i ? m.pelt[0] : m.ink);
        const spot = along(from, deg, reach * 0.64);
        if (i % 2) star(p, spot, 1.4, z, m.star, WHITE);
        else p.ball(spot, 0.8 * z, flat(m.star));
        p.end(m.pelt[0]);
      }
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      hoof(p, b.kneeF, b.footF, z, dark(m.pelt), dark(m.gold));
      hoof(p, b.kneeN, b.footN, z, m.pelt, m.gold);
      // Fur around the hips
      const down = angle(b.neck, b.hip);
      for (const [x, s] of [[-5, -26], [4.6, 26]]) p.limb(add(b.hip, x * z, -2 * z), along(add(b.hip, x * z, 0), down + s, 8 * z), 3.4 * z, 0.5 * z, m.pelt);
      p.end();
      skyAntlers(p, b, pose, ph, m);
      // The collar of the mantle, over the two shoulders
      for (const [q, s, long] of [[b.shoulderF, 40, 11], [b.shoulderF, 6, 12]] as Array<[Pt, number, number]>) {
        p.limb(add(q, -1 * z, -1 * z), along(q, down + s, long * z), 5 * z, 0.5 * z, dark(m.pelt));
        p.end();
      }
      for (const [x, s, long] of [[-6, -34, 10], [7, 26, 10], [-2, -10, 11], [3, 8, 11]]) {
        p.limb(add(b.neck, x * 0.8 * z, 0), along(add(b.neck, x * z, 0), down + s, long * z), 4.4 * z, 0.5 * z, m.pelt);
        p.end(m.pelt[0]);
      }
    },
    front: (p, b) => {
      const z = b.zoom;
      const deg = angle(b.shoulderN, b.elbowN);
      for (const s of [50, -44, 20, -14]) {
        p.limb(add(b.shoulderN, -1 * z, -1 * z), along(b.shoulderN, deg + s, 11 * z), 5 * z, 0.5 * z, m.pelt);
        p.end();
      }
      star(p, add(b.shoulderN, -1 * z, 0), 1.8, z, m.star, WHITE);
      p.end(m.pelt[0]);
      knuckles(p, b.elbowN, b.handN, z, m.gold, m.star);
    },
    weapon: (p, b) => knuckles(p, b.elbowF, b.handF, b.zoom, dark(m.gold), m.line),
  };
}

/** A ring of gold on the wrist, and a small constellation over the fist. */
function knuckles(p: RigPainter, e: Pt, h: Pt, z: number, gold: Ramp, c: RGBA): void {
  const a = angle(e, h);
  const wrist = along(h, a, -4.4 * z);
  p.limb(along(wrist, a + 90, 2.6 * z), along(wrist, a - 90, 2.6 * z), 1.9 * z, 1.9 * z, gold);
  p.end();
  const dots = [52, 4, -44].map((s) => along(h, a + s, 3.6 * z));
  p.limb(dots[0], dots[1], 0.5 * z, 0.5 * z, flat(c));
  p.limb(dots[1], dots[2], 0.5 * z, 0.5 * z, flat(c));
  for (const q of dots) p.ball(q, 0.8 * z, flat(WHITE));
  p.end();
}

// L s S skin   H m M mantle   p inner ear   g G gold   w white   k line
const NIGHT_HEAD = [
  '............g...............',
  '...........gwg..............',
  '.......HH..gwg..HH..........',
  '.....HHmmHHwwwHHmmHH........',
  'MMM.HmmmmmmgwgmmmmmmH...MMM.',
  'MHpMMmmmLLLLgLLLLLmmMMMMppM.',
  '.MHppMmLLssssssssLLmMpppHM..',
  '..MHpMLsssssssssssLMppHMM...',
  '...MMMLkksssssssskkLMMM.....',
  '.....MLskkkssssskkkLM.......',
  '.....MLskwwkkskkwwkLM.......',
  '.....MSsskwwwkwwwksSM.......',
  '......SssskkkskkkssS........',
  '......MSssssLLssssSM........',
  '.......SssssLLLsssS.........',
  '.......MSsssLLLssSM.........',
  '........SssskkkssS..........',
  '........MSssskssSM..........',
  '.........SskkkksS...........',
  '.........MSsssSSM...........',
  '...........MMMM.............',
];

const NIGHT: FusionArt['tones'] = ['#ffffff', '#ffe58a', '#ff86c4', '#8c2a8f', '#1a0d3c'];

// ------------------------------------------------- Effects of the first one

const LAST_COLORS: [Colors, Colors] = [
  { skin: '#33489c', hair: '#ff7a1e', primary: '#b03a3a', secondary: '#141a4e', accent: '#d3202f', metal: '#57233a', boot: '#260f24', glow: '#ffdf80' },
  { skin: '#1f6a62', hair: '#d95cff', primary: '#7a3aa0', secondary: '#0b2b34', accent: '#7a22c0', metal: '#2f2a52', boot: '#141230', glow: '#ffd0fa' },
];
const NIGHT_COLORS: [Colors, Colors] = [
  { skin: '#33206a', hair: '#ff9ad2', primary: '#a83a94', secondary: '#1a0d3c', accent: '#ffc95a', metal: '#f0a83a', boot: '#5a2468', glow: '#fff3b8' },
  { skin: '#5a1a2a', hair: '#ffd9a0', primary: '#c8602c', secondary: '#260a18', accent: '#4fe0e8', metal: '#58b8c8', boot: '#7a2c20', glow: '#d8ffff' },
];

const D = duskOf(LAST_COLORS[0]);
const FIRES = [D.fire[0], D.fire[1], D.fire[2]];
const HEAT: Ramp = [D.fire[0], D.fire[1], D.fire[2]];

/** Fire in layers, from the edge to the core: `[x, y, degrees, long, wide]`. */
function blaze(p: RigPainter, tongues: Array<[number, number, number, number, number]>, n: number, line: RGBA, colors: RGBA[] = FIRES, frames = 4): void {
  for (const [k, c] of colors.entries()) {
    const s = 1 - k * 0.27;
    tongues.forEach(([x, y, deg, long, r], i) => {
      const beat = Math.sin((n / frames) * TAU + i * 2.2);
      tongue(p, [x, y], deg + beat * 5, long * s * (1 + beat * 0.13), r * s, (i % 2 ? 24 : -24) + beat * 14, flat(c));
    });
    p.end(k ? colors[k - 1] : line);
  }
}

/** The rake of an antler: a long cut that goes up, with its tines, on fire. */
const stagEdge = drawn(5, 66, 66, (p, n) => {
  const [from, to] = [[-70, -20], [-66, 34], [-40, 72], [0, 78], [44, 80]][n];
  for (const [r, wide, turn] of [[28, 3, 10], [46, 4.6, 0]]) {
    const on = (deg: number, out = 0): Pt => [6 + Math.cos(deg * RAD) * (r + out), 34 - Math.sin(deg * RAD) * (r + out) * 0.64];
    const thick = (deg: number) => wide * Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (deg - from) / (to - from))))), 0.7);
    for (const [k, c] of [[1, D.fire[0]], [0.7, D.fire[1]], [0.4, D.star]] as Array<[number, RGBA]>) {
      for (let deg = from; deg < to; deg += 2) p.ball(on(deg, (1 - k) * -1.6), Math.max(0.5, thick(deg) * k), flat(c));
      for (let i = 0; i < 5; i++) {
        const deg = -52 + i * 27 + turn;
        if (thick(deg) > wide * 0.45) p.limb(on(deg), on(deg + 17, -13 * k), wide * 0.72 * k, 0.4, flat(c));
      }
      p.end(k === 1 ? D.ink : c);
    }
  }
  // Pieces of coal that go up
  for (let i = 0; i < 6 && n > 0; i++) {
    const at: Pt = [24 + hash2(i, 1, 3) * 32, 50 - hash2(i, 2, 3) * 30 - n * 3];
    p.limb(at, add(at, -1.5, -2.5 + (i % 2)), i % 3 ? 1.2 : 1.8, 0.5, i % 2 ? HEAT : D.coal);
    p.end(D.ink);
  }
}, D.ink);

/** A pair of antlers of coal that runs along the floor inside its own fire. */
const stagSurge = drawn(4, 60, 60, (p, n) => {
  const hop = [0, 1, 2, 1][n];
  blaze(p, [[11, 54, 150, 8, 5], [14, 46, 142, 13, 6], [18, 37, 124, 22, 7], [27, 28, 104, 18, 6], [38, 20, 92, 13, 5], [46, 32, 84, 10, 4]], n, D.ink);
  const horn = (o: Pt, c: Ramp) => {
    const q = (x: number, y: number): Pt => [o[0] + x, o[1] - y - hop];
    const tines = [[q(5, 11), q(1, 20), q(4, 27)], [q(13, 17), q(12, 25), q(16, 31)], [q(9, 14), q(19, 11), q(26, 14)]];
    for (const t of tines) branch(p, t, 2.2, 0.7, c);
    branch(p, [q(0, 0), q(5, 11), q(13, 17), q(23, 20), q(30, 26)], 3, 0.8, c);
    p.end(D.ink);
    for (const t of [...tines, [q(23, 20), q(30, 26)]]) p.limb(lerp(t[t.length - 2], t[t.length - 1], 0.6), t[t.length - 1], 0.9, 0.7, HEAT);
    p.end(D.fire[1]);
  };
  horn([15, 40], dark(D.coal));
  // A brow of night that pushes, with the nose to the floor
  const q = (pts: number[][]): Pt[] => round(pts.map(([x, y]) => [x, y - hop] as Pt));
  patch(p, q([[8, 60], [10, 48], [18, 41], [28, 40], [36, 46], [44, 53], [50, 57], [49, 61], [36, 62], [20, 64]]), D.fur[1]);
  patch(p, q([[19, 42], [28, 41], [36, 47], [44, 54], [34, 50], [26, 46]]), D.fur[2]);
  p.end(D.ink);
  patch(p, q([[24, 48], [31, 48], [37, 53], [30, 54]]), D.ink);
  p.limb([22, 50 - hop], [32, 51.4 - hop], 0.6, 1.4, flat(D.fire[1]));
  p.ball([32, 51 - hop], 1, flat(WHITE));
  p.ball([48, 57 - hop], 1.8, flat(D.ink));
  p.end(D.ink);
  horn([22, 44], D.coal);
  blaze(p, [[10, 60, 142, 8, 4], [16, 60, 122, 11, 4.6], [25, 61, 100, 7, 4], [37, 61, 66, 6, 3.6], [47, 60, 36, 9, 3.6]], n + 1, D.ink);
}, D.ink, true);

/** A piece of the sun that falls with the colors of the dawn behind it. */
const dawnComet = drawn(4, 34, 48, (p, n) => {
  const c: Pt = [17, 34];
  const pink = mix(D.fire[0], WHITE, 0.35);
  for (const [k, cols] of [[1, D.fur[1]], [0.78, pink], [0.56, D.fire[1]], [0.34, D.fire[2]]] as Array<[number, RGBA]>) {
    for (const [i, [x, long]] of [[-7, 19], [0, 29], [7, 21]].entries()) {
      const beat = Math.sin((n / 4) * TAU + i * 2.1);
      tongue(p, add(c, x * k, -2), 90 - x * 0.8 + beat * 4, long * (0.35 + k * 0.65) * (1 + beat * 0.08), 6 * k, (i % 2 ? 18 : -18) * (beat > 0 ? 1 : -1), flat(cols));
    }
    p.end(k === 1 ? D.ink : cols);
  }
  // Two tines that open the way
  for (const s of [-1, 1]) {
    branch(p, [add(c, s * 6, -5), add(c, s * 12, -3), add(c, s * 13.5, 3), add(c, s * 9, 9)], 2.2, 0.6, D.coal);
    branch(p, [add(c, s * 12, -3), add(c, s * 14.5, -10)], 1.5, 0.5, D.coal);
    p.end(D.ink);
  }
  lastSun(p, c, 8, n * (TAU / 4), D, D.ink);
  p.limb(add(c, -2, 8), add(c, 0, 12), 1.6, 0.5, flat(D.fire[2]));
  p.limb(add(c, 2, 8), add(c, 0, 12), 1.6, 0.5, flat(D.fire[2]));
  p.end(D.fire[1]);
}, D.ink);

/** The fire around it when it falls: the sun goes first, held by the antlers. */
const sunFalls = drawn(3, 64, 88, (p, n) => {
  const c: Pt = [32, 60];
  const side = (s: number): Array<[number, number, number, number, number]> => [
    [32 + s * 10, 64, 90 - s * 22, 38, 9], [32 + s * 16, 54, 90 - s * 4, 42, 8], [32 + s * 21, 43, 90 + s * 6, 32, 5.6], [32 + s * 12, 48, 90 - s * 2, 28, 5],
  ];
  blaze(p, [...side(-1), ...side(1)], n, D.ink, FIRES, 3);
  // The bow of the fall
  for (const [k, col] of [[1, D.fire[0]], [0.8, D.fire[1]], [0.6, D.fire[2]]] as Array<[number, RGBA]>) {
    p.ball(c, 17 * k, flat(col));
    p.limb(add(c, 0, 6), [32, 60 + 26 * k], 13 * k, 0.6, flat(col));
    p.end(k === 1 ? D.fire[0] : col);
  }
  for (const s of [-1, 1]) {
    const q = (x: number, y: number): Pt => [32 + s * x, y + (n % 2)];
    branch(p, [q(19, 50), q(26, 54), q(28, 63)], 2.2, 0.6, D.coal);
    branch(p, [q(18, 62), q(23, 68), q(21, 77)], 2.2, 0.6, D.coal);
    branch(p, [q(15, 32), q(20, 44), q(19, 60), q(13, 70), q(8, 79)], 3.2, 0.8, D.coal);
    p.end(D.ink);
    for (const [x, y] of [[28, 63], [21, 77], [8, 79]]) p.ball(q(x, y), 1.1, flat(D.fire[2]));
    p.end(D.fire[1]);
  }
  lastSun(p, c, 12, n * (TAU / 3), D, D.ink);
}, D.ink);

/** The stag of the last evening, with the sun in its antlers. */
const stagAvatar = drawn(4, 124, 114, (p, n) => {
  const beat = [0, 1, 2, 1][n];
  const up = -beat * 0.7;
  const q = (pts: number[][]): Pt[] => pts.map(([x, y]) => [x, y + up]);
  blaze(p, [[19, 40, 110, 22, 7], [16, 24, 100, 17, 6], [31, 42, 102, 26, 8], [33, 22, 98, 16, 6.4], [104, 40, 76, 22, 7], [108, 22, 84, 16, 6], [93, 40, 82, 26, 8], [91, 20, 82, 14, 6.4]].map(([x, y, a, l, r]) => [x, y + up, a, l, r] as [number, number, number, number, number]), n, D.ink);
  const antler = (main: number[][], tines: number[][][], c: Ramp) => {
    for (const t of tines) branch(p, q(t), 3.2, 0.8, c);
    branch(p, q(main), 5, 1.2, c);
    p.end(D.ink);
    // Fire in the cracks
    for (const t of [...tines, main.slice(-3)]) {
      const [a, b] = q(t).slice(-2);
      p.limb(lerp(a, b, 0.3), b, 0.9, 0.7, flat(D.fire[1]));
      p.ball(b, 1.2, flat(D.fire[2]));
    }
    branch(p, q(main.slice(0, 3)).map((a) => add(a, 1, 0.5)), 1, 0.5, flat(D.fire[0]));
    p.end(c[0]);
  };
  antler([[68, 48], [82, 41], [92, 30], [92, 17], [84, 8]], [[[80, 42], [97, 41], [110, 34]], [[92, 30], [104, 25], [110, 14]]], dark(D.coal));
  // The night behind it: locks that burn at the tip
  for (const [x, y, deg, long, r] of [[28, 99, 200, 21, 7], [28, 92, 190, 25, 8], [32, 80, 176, 24, 8], [38, 70, 164, 20, 7]]) {
    tongue(p, [x, y + up], deg + Math.sin((n / 4) * TAU + y) * 4, long, r, 18, flat(D.fire[0]));
    tongue(p, [x, y + up], deg + Math.sin((n / 4) * TAU + y) * 4, long - 4, r - 1.6, 18, flat(D.fire[1]));
    p.end(D.ink);
    tongue(p, [x + 2, y + up], deg + Math.sin((n / 4) * TAU + y) * 4, long - 6, r - 0.6, 18, D.night);
    p.end(D.fire[0]);
  }
  // The neck and the chest
  patch(p, round(q([[46, 56], [34, 72], [26, 90], [24, 104], [32, 109], [40, 104], [48, 111], [57, 105], [66, 111], [74, 103], [84, 107], [88, 98], [80, 86], [70, 70]])), D.fur[0]);
  patch(p, round(q([[52, 66], [46, 80], [48, 96], [56, 103], [66, 106], [74, 100], [82, 102], [84, 97], [76, 84]])), D.fur[1]);
  p.end(D.ink);
  for (const [x, y, deg, long] of [[50, 90, 250, 17], [76, 88, 296, 16], [58, 92, 262, 18], [68, 92, 280, 18]]) {
    tongue(p, [x, y + up], deg, long, 6.4, 12, D.fur);
    p.end(D.ink);
  }
  // Ear, jaw and head
  patch(p, round(q([[50, 62], [38, 60], [26, 52], [19, 50], [24, 60], [34, 68], [48, 72]])), D.fur[1]);
  patch(p, round(q([[46, 64], [36, 62], [26, 55], [34, 64], [44, 69]])), D.fire[0]);
  p.end(D.ink);
  const j = beat * 0.8;
  patch(p, round(q([[60, 84], [74, 86], [90, 87 + j], [102, 88 + j], [103, 92 + j], [96, 97 + j], [82, 97 + j], [68, 94]])), D.fur[0]);
  p.limb([78, 92 + up + j], [98, 92 + up + j], 2.4, 2, flat(D.fur[1]));
  p.end(D.ink);
  patch(p, round(q([[70, 84], [88, 82], [106, 82], [104, 89 + j], [90, 89 + j], [76, 90]])), D.fire[0]);
  p.limb([80, 87 + up], [98, 86 + up], 1.4, 1, flat(D.fire[2]));
  p.end(D.ink);
  patch(p, round(q([[48, 60], [54, 50], [64, 46], [75, 49], [84, 58], [96, 66], [109, 73], [113, 79], [110, 85], [100, 86], [88, 84], [78, 88], [66, 90], [55, 84], [48, 73]])), D.fur[0]);
  patch(p, round(q([[53, 60], [57, 51], [65, 47], [74, 50], [83, 59], [95, 67], [108, 74], [111, 79], [106, 82], [92, 80], [80, 80], [70, 84], [60, 80], [53, 70]])), D.fur[1]);
  patch(p, round(q([[60, 51], [66, 48], [73, 51], [82, 60], [94, 68], [106, 75], [96, 73], [82, 67], [72, 57]])), D.fur[2]);
  p.end(D.ink);
  // The nose, and stars where others have freckles
  patch(p, round(q([[105, 73], [112, 76], [114, 80], [110, 84], [106, 80]])), D.ink);
  p.limb([107, 75.4 + up], [110, 76.6 + up], 0.8, 0.6, flat(D.fur[2]));
  p.end(D.ink);
  for (const [x, y] of [[92, 75], [86, 78], [98, 78], [62, 60]]) p.ball([x, y + up], 0.7, flat(D.star));
  // Fire comes out of the eye and goes back
  blaze(p, [[68, 66 + up, 168, 17, 4], [68, 69 + up, 196, 15, 3.4]], n, D.ink, [D.fire[0], D.fire[1]]);
  patch(p, round(q([[63, 65], [70, 60], [79, 62], [86, 69], [78, 72], [69, 71]])), D.ink);
  p.end(D.ink);
  patch(p, q([[68, 66], [73, 63], [80, 66], [82, 69], [74, 70]]), D.fire[1]);
  patch(p, q([[72, 66], [75, 64], [80, 67], [80, 69], [75, 69]]), D.fire[2]);
  p.ball([77, 67 + up], 1.4, flat(WHITE));
  p.end(D.fire[0]);
  // The sun between both, and the antler in front
  for (let i = 0; i < 10; i++) {
    const a = i * 36 + n * 9;
    p.limb(along([63, 25 + up], a, 14), along([63, 25 + up], a, i % 2 ? 18 : 21), i % 2 ? 2 : 3, 0.5, flat(D.fire[1]));
  }
  p.end(D.fire[0]);
  lastSun(p, [63, 25 + up], 15, n * (TAU / 4), D, D.ink);
  antler([[57, 50], [44, 43], [34, 31], [34, 18], [42, 8]], [[[46, 44], [29, 43], [16, 36]], [[34, 31], [22, 26], [15, 15]]], D.coal);
  blaze(p, [[54, 50 + up, 128, 12, 4], [60, 48 + up, 100, 13, 4.6], [67, 48 + up, 74, 11, 4]], n + 2, D.ink);
}, D.ink);

/** What is left of a day: a broken ring of fire that turns, with thorns of coal. */
const stagCrest = drawn(4, 98, 98, (p, n) => {
  const c: Pt = [49, 49];
  for (let i = 0; i < 8; i++) {
    const a = i * 45 + n * 11.25;
    const at = along(c, a, 36);
    for (const [k, col] of [[1, D.fire[0]], [0.62, D.fire[1]], [0.32, D.fire[2]]] as Array<[number, RGBA]>) {
      const mid = along(c, a + 13 * k + 2, 36 + 1.5 * k);
      p.limb(at, mid, 4.4 * k, 4 * k, flat(col));
      p.limb(mid, along(c, a + 33 * k, 36 + 8 * k), 4 * k, 0.5, flat(col));
    }
    p.end(D.ink);
    branch(p, [along(c, a - 12, 33), along(c, a - 2, 32), along(c, a + 9, 28)], 1.8, 0.5, D.coal);
    p.end(D.ink);
  }
}, D.ink);

// ------------------------------------------------- Effects of the second one

const K = skyOf(NIGHT_COLORS[0]);

/** Dots joined with lines, as somebody would draw them in a map of the sky. */
function chart(p: RigPainter, dots: Array<[number, number, number]>, lines: Array<[number, number]>, n: number, wide = 0.75): void {
  for (const [i, j] of lines) p.limb([dots[i][0], dots[i][1]], [dots[j][0], dots[j][1]], wide, wide, flat(K.line));
  p.end(K.ink);
  dots.forEach(([x, y, r], i) => star(p, [x, y], r + ((i + n) % 4 ? 0 : 1), 1, K.star, WHITE));
  p.end(K.ink);
}

/** A blow that leaves a constellation in the air, and then breaks it. */
const nightEdge = drawn(5, 68, 66, (p, n) => {
  const c: Pt = [13, 34];
  const [from, to] = [[84, 14], [88, -40], [60, -76], [-10, -86], [0, 0]][n];
  for (const [k, col] of [[1, K.pelt[1]], [0.72, K.pelt[2]], [0.4, WHITE]] as Array<[number, RGBA]>) {
    for (let i = 0; i <= 30 && from !== to; i++) {
      const w = [4, 7, 6, 3, 0][n] * k * Math.sin(Math.PI * Math.pow(i / 30, 0.8));
      if (w > 0.45) p.ball(along(c, from + (to - from) * (i / 30), 31 - w), w, flat(col));
    }
    p.end(k === 1 ? K.ink : col);
  }
  const out = [0, 0, 1, 3, 5][n];
  const dots = [[58, 33, 1.4], [42, 40, 2], [28, 36, 1.4], [10, 44, 2.4], [-12, 37, 1.6], [-33, 43, 2], [-50, 35, 1.2]].map(([a, r, s]) => [...along(c, a, r + out), n === 4 ? s * 0.6 : s] as [number, number, number]);
  const seen = [2, 5, 7, 7, 7][n];
  chart(p, dots.slice(0, seen), ([[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]] as Array<[number, number]>).filter(([i, j]) => n < 3 && i < seen && j < seen), n);
}, K.ink);

/** A closed fist, seen from the side of the fingers, with the size of `s`. */
function fist(p: RigPainter, at: Pt, s: number, m: Sky, lines: number): void {
  const q = (x: number, y: number): Pt => [at[0] + x * s, at[1] + y * s];
  const lit: Ramp = [m.skin[1], mix(m.skin[1], m.skin[2], 0.45), mix(m.skin[2], WHITE, 0.15)];
  patch(p, round([q(-15, -2), q(-13, -13), q(-4, -17), q(8, -16), q(15, -10), q(16, 3), q(12, 14), q(-9, 15), q(-14, 8)]), m.skin[0]);
  p.end(m.ink);
  for (let i = 0; i < 4; i++) {
    p.limb(q(-10.5 + i * 7, -11 + Math.abs(i - 1.3) * 1.4), q(-10 + i * 6.8, 1), 4 * s, 3.6 * s, lit);
    p.end(m.ink);
  }
  p.limb(q(-12, 7), q(4, 6), 4.4 * s, 4 * s, lit);
  p.end(m.ink);
  const dots = [0, 1, 2, 3].map((i) => q(-10 + i * 7, -10 + Math.abs(i - 1.3) * 1.4));
  for (let i = 0; i < 3; i++) p.limb(dots[i], dots[i + 1], 0.7, 0.7, flat(m.line));
  dots.forEach((d, i) => star(p, d, (i + lines) % 4 ? 1.2 : 2.2, 1, m.star, WHITE));
  p.end(m.ink);
}

/** An arm of night that comes out of the floor, tied to the stars. */
const nightRise = drawn(5, 54, 76, (p, n) => {
  const y = [58, 24, 19, 22, 50][n];
  const c: Pt = [27, y];
  p.limb([27, 84], [27, y + 14], 11, 8.4, K.skin);
  p.end(K.ink);
  for (const [x, up] of [[21, 62], [32, 52], [25, 44]]) if (up > y + 18) p.ball([x, up], 0.8, flat(K.star));
  for (const [x, long] of [[-9, 15], [9, 14], [-3, 18], [4, 17]]) p.limb([27 + x * 0.6, y + 17], [27 + x * 1.5, y + 17 + long], 4.6, 0.6, K.pelt);
  p.end(K.ink);
  p.limb([18, y + 16], [36, y + 16], 3, 3, K.gold);
  p.end(K.ink);
  fist(p, c, 1, K, n);
  if (n > 0 && n < 4) {
    const o = [0, 0, 1.5, 3][n];
    for (const s of [-1, 1]) chart(p, [[27 + s * 19, 68, 1.2], [27 + s * (20 + o), 50, 1.6], [27 + s * 17, 38, 1.2], [27 + s * (22 + o * 0.6), 26 - o, 1.8]], n === 3 ? [[0, 1]] : [[0, 1], [1, 2], [2, 3]], n + (s > 0 ? 2 : 0));
  }
  // The floor opens in tufts
  for (const [x, deg, long] of [[13, 128, 13], [41, 52, 13], [21, 106, 8], [34, 76, 8]]) tongue(p, [x, 77], deg, long * [0.8, 1.2, 1, 0.9, 0.6][n], 4.4, x < 27 ? 16 : -16, K.pelt);
  p.end(K.ink);
}, K.ink, true);

// One of the herd. w body   g gold   p tail of light   k eye
const DEER = [
  '............g...g...',
  '............gg.gg...',
  '.............ggg....',
  '.............www....',
  '............wwkwww..',
  '............wwwww...',
  'p..........www......',
  'pwwwwwwwwwwwww......',
  '.wwwwwwwwwwww.......',
  '.pwwwwwwwwww........',
];
const RUN = [
  ['.pw.......wwp.......', 'pw..........wp......', 'g............g......'],
  ['..pww....wwp........', '....pw..wp..........', '....g....g..........'],
  ['..ww......ww........', '..pw......pw........', '...g.......g........'],
  ['.ww.......www.......', '.pw.........pw......', '..g..........g......'],
];

/** The herd goes around: at the top to the right, below to the left. */
const herd = drawn(4, 92, 84, (p, n) => {
  const c: Pt = [46, 43];
  for (let i = 0; i < 36; i++) {
    const a = i * 10 + (n % 2) * 5;
    p.ball([c[0] + Math.cos(a * RAD) * 33, c[1] - Math.sin(a * RAD) * 32], i % 3 ? 0.6 : 1.1, flat(i % 3 ? K.line : K.star));
  }
  p.end(K.ink);
  const look: Record<string, RGBA> = { w: WHITE, g: K.line, p: K.pelt[2], k: K.ink };
  for (let i = 0; i < 6; i++) {
    const a = 60 + i * 60 - n * 15;
    const at: Pt = [c[0] + Math.cos(a * RAD) * 33, c[1] - Math.sin(a * RAD) * 32];
    const flip = Math.sin(a * RAD) < 0;
    [...DEER, ...RUN[(n + i) % 4]].forEach((row, y) => [...row].forEach((ch, x) => {
      const col = look[ch];
      if (col) p.px(at[0] + (flip ? 9 - x : x - 10), at[1] + y - 8, ch === 'w' && (y > 9 || (y === 8 && x < 9)) ? K.star : col);
    }));
    p.end(K.ink);
  }
}, K.ink);

/** The hoof of the giant on the floor: one half of the first day, the other of the last night. */
const lastHoof = drawn(3, 74, 94, (p, n) => {
  const hit = [2, 0, 1][n];
  // What jumps when it hits
  for (const [x, deg, long, r] of [[10, 118, 27, 5], [64, 62, 27, 5], [5, 146, 14, 4], [69, 34, 14, 4], [17, 104, 38, 5], [57, 76, 38, 5]]) tongue(p, [x < 37 ? 14 + x * 0.3 : 38 + x * 0.3, 92], deg, long * [0.72, 1, 0.88][n], r, x < 37 ? 16 : -16, K.pelt);
  p.end(K.ink);
  // Over the ankle there is no leg, only sky that comes undone
  for (const [x, deg, long, r] of [[27, 112, 25, 6], [46, 66, 23, 6], [33, 98, 30, 7], [41, 82, 26, 7]]) tongue(p, [x, 31 - hit], deg + (n - 1) * 5, long, r, (x < 37 ? -22 : 24) + n * 6, flat(K.pelt[0]));
  p.end(K.ink);
  for (const [x, deg, long, r] of [[30, 106, 17, 5], [43, 72, 16, 5], [36, 92, 21, 6]]) tongue(p, [x, 33 - hit], deg + (n - 1) * 5, long, r, x < 37 ? -20 : 20, K.skin);
  p.limb([37, 32 - hit], [37, 52 - hit], 10.6, 9.4, K.skin);
  p.end(K.ink);
  chart(p, [[37, 14, 1.4], [32, 24, 1.8], [41, 31, 1.6], [34, 40, 1.4]], [[0, 1], [1, 2], [2, 3]], n);
  const day: Ramp = [K.gold[1], K.star, WHITE];
  for (const [s, c] of [[-1, K.gold], [1, [K.ink, K.skin[0], K.skin[1]] as Ramp]] as Array<[number, Ramp]>) {
    const q = (x: number, y: number): Pt => [37 + s * x, y - hit];
    patch(p, round([q(1, 62), q(12, 60), q(18, 70), q(23, 86), q(21, 92), q(3, 92), q(1, 80)]), c[1]);
    patch(p, round([q(14, 66), q(18, 71), q(22, 86), q(20, 91), q(15, 91), q(16, 78)]), s < 0 ? c[0] : c[2]);
    patch(p, [q(4, 66), q(8, 65), q(8, 86), q(5, 88)], s < 0 ? day[1] : c[0]);
    p.end(K.ink);
  }
  star(p, [48, 78 - hit], 2 + (n % 2), 1, K.star, WHITE);
  p.ball([54, 86 - hit], 0.8, flat(K.star));
  p.end(K.skin[0]);
  for (const [x, long] of [[-13, 21], [13, 21], [-7, 25], [8, 25], [0, 28]]) {
    p.limb([36 + x, 47 - hit], [37 + x * 1.5, 47 - hit + long], 7.4, 0.7, K.pelt);
    p.end(K.ink);
  }
  // Cracks of light at the floor
  for (const s of [-1, 1]) for (const [x, up] of [[20, 3], [29, 7]]) p.limb([37 + s * x, 93], [37 + s * (x + 4), 93 - up * [0.6, 1.4, 1][n]], 1.8, 0.5, flat(K.star));
  p.end(K.ink);
}, K.ink, true);

/** The night with antlers: the whole sky over its forehead. */
const nightAvatar = drawn(4, 124, 114, (p, n) => {
  const beat = [0, 1, 2, 1][n];
  const u = -beat * 0.6;
  const q = (pts: number[][]): Pt[] => pts.map(([x, y]) => [x, y + u]);
  // The antlers: the lines between the stars, with a glow of night behind
  const half: Array<[number, number, number]> = [[8, 40, 1.4], [18, 33, 2.2], [35, 37, 1.8], [28, 21, 2.8], [47, 22, 2], [22, 8, 2], [38, 9, 1.6], [53, 33, 1.4]];
  const joins: Array<[number, number]> = [[0, 1], [1, 2], [1, 3], [3, 4], [3, 5], [3, 6], [2, 7]];
  for (const s of [-1, 1]) {
    const dots = half.map(([x, y, r], i) => [60 + s * x + (s > 0 ? 2 : 0), y + u + Math.sin((n / 4) * TAU + i) * 0.8, r] as [number, number, number]);
    for (const [i, j] of joins) p.limb([dots[i][0], dots[i][1]], [dots[j][0], dots[j][1]], 3 - j * 0.15, 2.6 - j * 0.15, flat(K.pelt[0]));
    p.end(K.ink);
    chart(p, dots, joins, n + (s > 0 ? 2 : 0), 0.9);
  }
  // The mantle: rows of fur, the far ones first
  for (const [y, wide, long, r, k] of [[82, 43, 26, 9, 0], [82, 35, 31, 10, 1], [86, 19, 26, 9, 1]]) {
    for (const s of [-1, 1]) {
      for (const t of [1, 0.6, 0.2]) {
        tongue(p, [60 + s * wide * t, y + u - (1 - t) * 6 + ((t * 5 + k) % 2) * 2], 270 + s * (t * 34 + 4), long - ((t * 5) % 2) * 3, r, s * 10, k ? K.pelt : [K.ink, K.pelt[0], K.pelt[1]]);
        p.end(k && t < 1 ? K.pelt[0] : K.ink);
      }
    }
  }
  [[27, 94], [40, 99], [49, 91], [77, 95], [20, 84], [34, 84]].forEach(([x, y], i) => star(p, [x, y + u], (i + n) % 4 ? 0.6 : 2, 1, K.star, WHITE));
  p.end(K.pelt[0]);
  // Ears
  for (const s of [-1, 1]) {
    const e = (pts: number[][]) => round(pts.map(([x, y]) => [60 + s * x, y + u] as Pt));
    patch(p, e([[14, 54], [26, 48], [40, 49], [45, 53], [36, 60], [18, 62]]), K.pelt[s < 0 ? 1 : 0]);
    patch(p, e([[18, 56], [28, 52], [39, 52], [32, 57], [20, 60]]), K.pelt[2]);
    p.end(K.ink);
  }
  // The face, long as the one of a deer, lit from the right
  patch(p, round(q([[40, 50], [46, 42], [60, 39], [74, 42], [80, 50], [79, 62], [74, 74], [70, 88], [62, 95], [55, 93], [48, 84], [44, 72], [40, 62]])), K.skin[0]);
  patch(p, round(q([[48, 50], [54, 43], [64, 41], [74, 44], [78, 52], [77, 62], [72, 74], [68, 87], [62, 92], [56, 87], [53, 74], [50, 62]])), K.skin[1]);
  patch(p, round(q([[70, 45], [76, 51], [75, 60], [70, 68], [72, 58]])), K.skin[2]);
  patch(p, round(q([[58, 58], [62, 56], [66, 58], [67, 74], [70, 80], [62, 84], [57, 79], [60, 73]])), K.skin[2]);
  p.end(K.ink);
  // Eyes without a bottom, with all the light at the back
  for (const e of [[[43, 56], [50, 58], [58, 65], [55, 69], [47, 66]], [[80, 54], [73, 57], [66, 65], [69, 69], [76, 65]]]) {
    patch(p, round(q(e)), K.ink);
    p.end(K.ink);
  }
  patch(p, q([[46, 60], [51, 61], [56, 66], [51, 66]]), WHITE);
  patch(p, q([[77, 59], [73, 61], [68, 66], [73, 65]]), WHITE);
  p.limb([47, 65 + u], [54, 67.4 + u], 0.7, 0.5, flat(K.line));
  p.limb([70, 67 + u], [75, 64.6 + u], 0.7, 0.5, flat(K.line));
  p.end(K.ink);
  // Nose and mouth
  patch(p, round(q([[57, 79], [63, 77], [69, 79], [66, 83], [63, 85], [59, 83]])), K.ink);
  p.limb([63, 84 + u], [63, 88 + u], 0.6, 0.6, flat(K.ink));
  p.limb([57, 89 + u], [68, 88 + u], 0.8, 0.8, flat(K.ink));
  p.end(K.ink);
  // The star on the forehead
  p.limb([62, 42 + u], [62, 56 + u], 1.4, 0.5, flat(K.star));
  star(p, [62, 47 + u], 5 + (n % 2), 1, K.line, WHITE);
  p.end(K.ink);
  // Locks that fall over it
  for (const [x, deg, long] of [[44, 246, 17], [79, 294, 15], [50, 224, 14], [74, 316, 12]]) {
    tongue(p, [x, 44 + u], deg, long, 4.4, x < 60 ? 16 : -16, K.pelt);
    p.end(K.ink);
  }
  // A fist ahead
  p.limb([84, 108], [96, 100 - beat], 8, 7.6, K.skin);
  p.end(K.ink);
  p.limb([84, 97 - beat], [94, 108 - beat], 3.4, 3.4, K.gold);
  p.end(K.ink);
  fist(p, [100, 91 - beat * 1.4], 1, K, n);
}, K.ink);

/** The moon in all its hours, joined in a circle. The light goes around. */
const nightCrest = drawn(4, 98, 98, (p, n) => {
  const c: Pt = [49, 49];
  const at = Array.from({ length: 8 }, (_, i) => along(c, 90 - i * 45, i % 2 ? 36 : 40));
  at.forEach((a, i) => {
    const b = at[(i + 1) % 8];
    p.limb(lerp(a, b, 0.24), lerp(a, b, 0.76), 0.7, 0.7, flat(K.line));
    p.ball(lerp(a, b, 0.5), 1.4, flat(K.star));
  });
  p.end(K.ink);
  at.forEach((a, i) => {
    const lit = i % 4 === n;
    const r = lit ? 7 : 5.6;
    // From new to full, and back
    const k = i <= 4 ? 1 - i / 2 : (i - 4) / 2 - 1;
    for (let y = -r; y <= r; y++) {
      const w = Math.sqrt(Math.max(0, r * r - y * y));
      for (let x = -Math.floor(w); x <= w; x++) {
        const on = i <= 4 ? x > w * k : x < -w * k;
        p.px(a[0] + x, a[1] + y, on ? (lit ? WHITE : K.star) : w - Math.abs(x) < 1.2 ? K.pelt[1] : K.pelt[0]);
      }
    }
    p.end(K.ink);
  });
}, K.ink);

// ------------------------------------------------------------- The two

export const nadir: [FusionArt, FusionArt] = [
  {
    colors: LAST_COLORS,
    aura: [['#ff5a1c', '#ffe7a0'], ['#b040ff', '#ffe0fc']],
    line: ['#0a0c30', '#061c24'],
    tones: LAST,
    kit: stagKit,
    head: {
      calm: STAG_HEAD,
      shout: {
        14: '......ddddffooffffffffffFkkk',
        15: '.......ddddffofffkkkkkkkkkk.',
        16: '.......ddddddddkoyyyWyyok...',
        17: '........ddddddddkooyyookk...',
        18: '........DDddddddddkkkkfF....',
        19: '.........DDDDddddddffff.....',
      },
      hurt: {
        8: '.....dfffffffffkkfFFF.......',
        9: '.....dffkkkkkkkkfffFFF......',
        10: '.....ddffffkookffffffFFF....',
        16: '.......ddddddddkkookkff.....',
      },
    },
    headAt: STAG_AT,
    palette: (c) => {
      const d = duskOf(c);
      return { F: d.fur[2], f: d.fur[1], d: d.fur[0], D: d.night[1], o: d.fire[1], y: d.fire[2], W: WHITE, r: d.fire[0], k: d.ink, s: d.star };
    },
    face: [22, 90],
    poses: {
      // Heavy, with the head low so the sun does not fall
      stand: { hip: [-5, 5], lean: 24, tilt: -8, footN: [-12, 0], footF: [7, 0], handN: [-8, 15], handF: [16, 5], wind: [9, -1] },
      dash: { hip: [-2, 6], lean: 52, tilt: 6, footN: [-19, 5], footF: [6, 1], handN: [-10, 13], handF: [14, 8], wind: [15, 1] },
      light_a: { hip: [-5, 5], lean: 20, tilt: -4, footN: [-12, 0], footF: [6, 0], handN: [-12, 8], handF: [4, 3] },
      light_c: { hip: [2, 6], lean: 34, tilt: -14, footN: [-12, 0], footF: [14, 0], handN: [-12, 11], handF: [21, 1], wind: [13, -2], arcs: [{ at: [14, 28], r: 18, from: 120, to: -34, thick: 5 }] },
      light2_c: { hip: [3, 5], lean: 30, tilt: 14, footN: [-13, 0], footF: [14, 0], handN: [21, 0], handF: [1, 9], face: 'shout', wind: [13, 0], arcs: [{ at: [14, 28], r: 20, from: -56, to: 96, thick: 5 }] },
      low_c: { hip: [-6, 12], lean: 12, tilt: 0, footN: [-11, 0], footF: [19, 1], handN: [-13, 11], handF: [12, 9], wind: [9, 4], arcs: [{ at: [6, 6], r: 26, from: 200, to: 350, thick: 5, flat: 0.28 }] },
      // It digs with the antlers, and takes out whatever was in the ground
      heavy_a: { hip: [-9, 9], lean: 44, tilt: 48, head: [-2, 1], footN: [-17, 0], footF: [2, 0], handN: [-15, 6], handF: [9, 12], wind: [4, 5] },
      heavy_c: { hip: [1, 4], lean: 12, tilt: -20, footN: [-13, 0], footF: [12, 3], handN: [-18, 3], handF: [17, 8], face: 'shout', wind: [9, 9], arcs: [{ at: [4, 32], r: 42, from: -44, to: 88, thick: 9 }, { at: [4, 32], r: 32, from: -40, to: 70, thick: 4, color: '#ffffff' }] },
      sweep_c: { hip: [-5, 12], lean: 42, tilt: 40, head: [-2, 0], footN: [-17, 0], footF: [9, 0], handN: [-14, 7], handF: [10, 12], face: 'shout', wind: [11, 5], arcs: [{ at: [4, 6], r: 46, from: 200, to: 352, thick: 8, flat: 0.22 }] },
      air_light_c: { hip: [-2, 0], lean: 30, tilt: -10, footN: [-12, 9], footF: [15, 7], handN: [-13, 8], handF: [15, 6], wind: [8, 6] },
      air_heavy_c: { hip: [-3, -1], lean: 52, tilt: 50, footN: [-16, 13], footF: [-6, 16], handN: [-13, 6], handF: [12, 13], face: 'shout', wind: [7, 11], arcs: [{ at: [6, 24], r: 37, from: 110, to: -56, thick: 8 }] },
      special_a: { hip: [-10, 7], lean: 32, tilt: 30, footN: [-18, 0], footF: [0, 5], handN: [-14, 8], handF: [8, 11], wind: [4, 4] },
      special_c: { hip: [-4, 8], lean: 62, tilt: 38, head: [-4, 1], footN: [-22, 3], footF: [8, 0], handN: [-13, 6], handF: [10, 14], face: 'shout', wind: [16, 2], arcs: [{ at: [12, 20], r: 34, from: 50, to: -36, thick: 6 }] },
      // It throws the head back, and the sky answers
      skill_c: { hip: [-2, 6], lean: -2, tilt: -32, footN: [-12, 0], footF: [9, 0], handN: [-17, 7], handF: [16, 2], face: 'shout', wind: [9, 6] },
      power_b: { hip: [-4, 6], lean: 8, tilt: -22, footN: [-14, 0], footF: [9, 0], handN: [-19, -3], handF: [18, -7], face: 'shout', wind: [10, 14] },
      super_a: { hip: [-6, 10], lean: 40, tilt: 26, footN: [-15, 0], footF: [6, 0], handN: [-14, 5], handF: [11, 11], wind: [8, 11] },
      // It falls behind the sun, and climbs again to get another one
      super_b: { hip: [-5, -3], lean: 62, tilt: 74, footN: [-17, 16], footF: [-9, 21], handN: [-15, 3], handF: [9, 14], face: 'shout', wind: [3, 16], arcs: [{ at: [8, 18], r: 32, from: 130, to: -76, thick: 9 }] },
      super_c: { hip: [-6, 4], lean: 6, tilt: -20, footN: [-10, 3], footF: [6, 13], handN: [-16, 8], handF: [15, 6], face: 'shout', wind: [7, -7], arcs: [{ at: [2, 30], r: 38, from: -70, to: 84, thick: 7 }] },
      super_d: { hip: [-4, 13], lean: 58, tilt: 40, head: [-3, 1], footN: [-19, 0], footF: [10, 0], handN: [-17, -3], handF: [13, 14], face: 'shout', wind: [7, 16], arcs: [{ at: [6, 14], r: 50, from: 176, to: -10, thick: 11 }] },
      sky_a: { hip: [-4, 0], lean: 2, tilt: -20, footN: [-9, 9], footF: [4, 15], handN: [-17, -6], handF: [14, -9], face: 'shout', wind: [3, -12] },
      sky_c: { hip: [-4, -3], lean: 64, tilt: 68, footN: [-17, 15], footF: [-10, 20], handN: [-14, 4], handF: [10, 14], face: 'shout', wind: [4, 15], arcs: [{ at: [8, 20], r: 32, from: 124, to: -74, thick: 9 }] },
      down: { hip: [-12, 16], lean: 80, tilt: 12, head: [0, -2], footN: [-24, 0], footF: [-14, 0], handN: [9, 7], handF: [16, 5], face: 'hurt', wind: [8, 2] },
      win_a: { hip: [-4, 5], lean: 28, tilt: 14, footN: [-11, 0], footF: [7, 0], handN: [-9, 15], handF: [12, 11], wind: [8, -4] },
      // A bow: it puts the sun to sleep
      win_b: { hip: [-7, 11], lean: 46, tilt: 18, head: [-2, 0], footN: [-17, 0], footF: [8, 0], handN: [-15, 5], handF: [14, 13], wind: [8, 2] },
    },
    fx: { edge: stagEdge, echo: stagSurge, second: dawnComet, best: sunFalls, avatar: stagAvatar, crest: stagCrest },
  },
  {
    colors: NIGHT_COLORS,
    aura: [['#e04fb0', '#fff0c0'], ['#2fc4d8', '#f0ffff']],
    line: ['#120628', '#1c0610'],
    tones: NIGHT,
    kit: nightKit,
    head: {
      calm: NIGHT_HEAD,
      shout: {
        16: '........SssskkkssS..........',
        17: '........Skwkkkkwks..........',
        18: '........Skkkppkkks..........',
        19: '.........SkpppkkS...........',
        20: '..........MSkkSM............',
      },
      hurt: {
        9: '.....MLsssssssssssLM........',
        10: '.....MLkkksssssskkkLM.......',
        11: '.....MSssskkskkksssSM.......',
        12: '......SsssssssssssS.........',
        18: '.........SkkkkkkS...........',
      },
    },
    headAt: NIGHT_AT,
    palette: (c) => {
      const m = skyOf(c);
      return { L: m.skin[2], s: m.skin[1], S: m.skin[0], H: m.pelt[2], m: m.pelt[1], M: m.pelt[0], p: hex(c.hair), g: m.line, w: WHITE, k: m.ink };
    },
    face: [2, 24],
    poses: {
      // It opens its shoulders under the mantle, with a fist ahead
      stand: { hip: [-2, 3], lean: 10, tilt: -2, footN: [-12, 0], footF: [10, 0], handN: [-9, 13], handF: [16, 2], wind: [6, -3] },
      light_c: { hip: [4, 3], lean: 22, footN: [-12, 0], footF: [14, 0], handN: [-11, 6], handF: [21, -3], wind: [11, -2], arcs: [{ at: [14, 32], r: 19, from: 120, to: -20, thick: 5 }] },
      light2_c: { hip: [6, 5], lean: 28, tilt: -6, footN: [-13, 0], footF: [15, 0], handN: [21, 4], handF: [-4, 2], face: 'shout', wind: [12, 0], arcs: [{ at: [13, 28], r: 20, from: -70, to: 70, thick: 5 }] },
      // It steps on what is in front
      low_c: { hip: [-3, 9], lean: 8, footN: [-10, 0], footF: [19, 3], handN: [-12, 7], handF: [12, 2], wind: [6, 3], arcs: [{ at: [5, 6], r: 27, from: 200, to: 350, thick: 5, flat: 0.3 }] },
      heavy_a: { hip: [-5, 1], lean: -16, tilt: 4, footN: [-13, 0], footF: [7, 3], handN: [-9, -18], handF: [13, 1], face: 'shout', wind: [3, -5] },
      heavy_c: { hip: [6, 8], lean: 40, tilt: -12, footN: [-15, 0], footF: [16, 0], handN: [17, 16], handF: [-9, -4], face: 'shout', wind: [12, 7], arcs: [{ at: [6, 27], r: 41, from: 142, to: -48, thick: 9 }, { at: [6, 27], r: 31, from: 120, to: -40, thick: 4, color: '#ffffff' }] },
      sweep_c: { hip: [-4, 10], lean: 2, footN: [-10, 0], footF: [22, 1], handN: [-15, 3], handF: [11, -4], face: 'shout', wind: [9, 5], arcs: [{ at: [2, 5], r: 38, from: 200, to: 350, thick: 8, flat: 0.26 }] },
      air_light_c: { hip: [1, 0], lean: 18, footN: [-10, 8], footF: [16, 10], handN: [-12, 4], handF: [14, 0], wind: [6, 7] },
      air_heavy_c: { hip: [0, -1], lean: 38, tilt: -8, footN: [-13, 12], footF: [2, 16], handN: [12, 17], handF: [17, 12], face: 'shout', wind: [5, 12], arcs: [{ at: [6, 22], r: 35, from: 110, to: -66, thick: 10 }] },
      special_a: { hip: [-4, 8], lean: 26, tilt: 4, footN: [-14, 0], footF: [9, 0], handN: [-9, 13], handF: [14, 5], wind: [4, -5] },
      // The fist goes up, and another one comes out of the ground
      special_c: { hip: [4, 3], lean: -2, tilt: -10, footN: [-11, 0], footF: [13, 3], handN: [13, -18], handF: [-7, 7], face: 'shout', wind: [6, 10], arcs: [{ at: [6, 26], r: 40, from: -64, to: 80, thick: 10 }] },
      special_d: { hip: [5, 4], lean: 16, tilt: -8, footN: [-13, 0], footF: [14, 0], handN: [8, 9], handF: [19, -10], face: 'shout', wind: [8, 4], arcs: [{ at: [8, 26], r: 36, from: -60, to: 76, thick: 8 }] },
      // It opens the mantle, and the herd comes out
      skill_a: { hip: [-1, 7], lean: 22, tilt: 10, footN: [-12, 0], footF: [10, 0], handN: [10, 5], handF: [5, 7], wind: [3, 0] },
      skill_c: { hip: [0, 1], lean: -8, tilt: -10, footN: [-14, 0], footF: [13, 0], handN: [-20, -3], handF: [20, -5], face: 'shout', wind: [13, 8] },
      power_b: { hip: [-1, 6], lean: -8, tilt: -12, footN: [-15, 0], footF: [13, 0], handN: [-19, -8], handF: [19, -10], face: 'shout', wind: [11, 13] },
      super_a: { hip: [-1, 7], lean: -12, tilt: -10, footN: [-13, 0], footF: [11, 0], handN: [-8, -19], handF: [11, -20], face: 'shout', wind: [6, -8] },
      // What it does, the one behind does too: down with everything, and up again
      super_b: { hip: [5, 12], lean: 46, tilt: -20, footN: [-17, 0], footF: [15, 0], handN: [12, 18], handF: [18, 15], face: 'shout', wind: [9, 13], arcs: [{ at: [6, 22], r: 44, from: 130, to: -50, thick: 12 }] },
      super_c: { hip: [-2, 7], lean: -12, tilt: -4, footN: [-11, 0], footF: [13, 10], handN: [-10, -18], handF: [15, -15], face: 'shout', wind: [6, 6] },
      super_d: { hip: [6, 14], lean: 52, tilt: -26, footN: [-19, 0], footF: [17, 0], handN: [17, 17], handF: [-13, -10], face: 'shout', wind: [12, 14], arcs: [{ at: [6, 20], r: 52, from: 176, to: -40, thick: 15 }] },
      sky_a: { hip: [-1, 4], lean: -14, tilt: -4, footN: [-8, 9], footF: [7, 14], handN: [-6, -19], handF: [9, -20], face: 'shout', wind: [4, -10] },
      // With both hooves
      sky_c: { hip: [-4, 6], lean: 18, tilt: 6, footN: [5, 3], footF: [13, 5], handN: [-15, -10], handF: [14, -13], face: 'shout', wind: [3, 16], arcs: [{ at: [6, 16], r: 30, from: 150, to: -70, thick: 9 }] },
      down: { hip: [7, 13.5], spin: -90, lean: 0, footN: [10, -16], footF: [6, -15], handN: [-6, 5], handF: [6, 9], face: 'hurt', tilt: 0, wind: [2, 6] },
      win_a: { hip: [-1, 3], lean: 8, footN: [-12, 0], footF: [11, 0], handN: [-9, 13], handF: [13, 9], wind: [5, -2] },
      // It takes one star from the sky, with care
      win_b: { hip: [-1, 1], lean: -4, tilt: -18, footN: [-11, 0], footF: [10, 0], handN: [-10, 13], handF: [15, -17], wind: [9, -5] },
    },
    fx: { edge: nightEdge, echo: nightRise, second: herd, best: lastHoof, avatar: nightAvatar, crest: nightCrest },
  },
];
