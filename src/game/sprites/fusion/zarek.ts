// ============================================================================
// The two fusions of Zarek, the king of the beasts.
//
// Crowned Hyena (inverse first): the hyena took everything the king had. His
// mane, half silver and half gold, a crown that falls over its brow, and a
// mantle that it drags on the floor. The king left his claws on its hide, and
// those scars never stopped burning.
//
// The Lion That Laughs (awakened first): the lion heard the laugh too many
// times, and now it is his. Pale fur with spots, a black mane that stands on
// end, a grin from ear to ear, and what is left of the pack as an armor of bone.
// ============================================================================

import { clamp, TAU, wrap, type FusionArt, type FxArt } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hex, mix, type RGBA } from '../pixels';
import { RigPainter, solve, STAND, type Body, type Bones, type FullPose, type Pose, type Pt, type Ramp } from '../rig';

// ------------------------------------------------------------------ tools

const flat = (c: RGBA): Ramp => [c, c, c];
const tone = (color: string, shade: string, k: number, sun = 0.45): Ramp => [mix(hex(color), hex(shade), k), hex(color), mix(hex(color), hex('#fffbe8'), sun)];
const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;
const add = (a: Pt, x: number, y: number): Pt => [a[0] + x, a[1] + y];

/** A line as wide as the zoom. */
function thread(p: RigPainter, a: Pt, b: Pt, z: number, c: RGBA): void {
  const n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])));
  for (let i = 0; i <= n; i++) {
    const [x, y] = lerp(a, b, i / (n || 1));
    for (let k = 0; k < z; k++) for (let j = 0; j < z; j++) p.px(x + k, y + j, c);
  }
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
function round(pts: Pt[], k = 5): Pt[] {
  const out: Pt[] = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [pts[wrap(i - 1, n)], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]];
    for (let j = 0; j < k; j++) {
      const t = j / k;
      const f = (q: 0 | 1) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t);
      out.push([f(0), f(1)]);
    }
  }
  return out;
}

/** A lock of hair: thick at the root, it bends, and it ends in a point. */
function lock(p: RigPainter, at: Pt, deg: number, long: number, r: number, bend: number, c: Ramp): void {
  const mid = along(at, deg, long * 0.5);
  p.limb(at, mid, r, r * 0.74, c);
  p.limb(mid, along(mid, deg + bend, long * 0.54), r * 0.74, 0.4, c);
}

/** Teeth in a row, from `a` to `b`. `deg` is where they point. */
function fangs(p: RigPainter, a: Pt, b: Pt, count: number, deg: number, long: number, r: number, c: Ramp): void {
  for (let i = 0; i < count; i++) {
    const at = lerp(a, b, count > 1 ? i / (count - 1) : 0.5);
    p.limb(at, along(at, deg, long * (i % 2 ? 0.7 : 1)), r, r * 0.25, c);
  }
}

/** Claws at the end of an arm, longer than those of the lead. */
function talons(p: RigPainter, elbow: Pt, hand: Pt, z: number, long: number, r: number, c: Ramp): void {
  const a = angle(elbow, hand);
  for (const s of [-36, -2, 32]) lock(p, along(hand, a + s, 2 * z), a + s * 0.7 - 4, long * z, r * z, -16, c);
  p.end();
}

/** Spots along a limb: `[how far along, how far across]`. They only fall on what is painted. */
function spots(p: RigPainter, a: Pt, b: Pt, r: number, list: Pt[], z: number, c: RGBA, big = 2): void {
  const deg = angle(a, b);
  for (const [t, q] of list) {
    const [x, y] = along(lerp(a, b, t), deg - 90, q * r * z);
    for (let j = 0; j < big * z; j++) for (let i = 0; i < (big + 1) * z; i++) {
      // Without two of its corners
      if ((i < z && j < z) || (i >= big * z && j >= (big - 1) * z)) continue;
      const [px, py] = [Math.round(x + i - z), Math.round(y + j - z)];
      if (p.out.alpha(px, py) > 0) p.out.set(px, py, c);
    }
  }
}

/** Three scars side by side, with the light that comes out of them. */
function scars(p: RigPainter, at: Pt, deg: number, long: number, z: number, c: Ramp): void {
  for (const k of [-1, 0, 1]) {
    const from = along(at, deg - 90, k * 3.4 * z);
    const to = along(from, deg, long * (k ? 0.8 : 1) * z);
    p.limb(from, lerp(from, to, 0.5), 0.5 * z, 1.1 * z, flat(c[1]));
    p.limb(lerp(from, to, 0.5), to, 1.1 * z, 0.4 * z, flat(c[1]));
    thread(p, lerp(from, to, 0.3), lerp(from, to, 0.7), z, c[2]);
  }
  p.end(c[0]);
}

/** Something on a head: each column goes down a bit more than the one before. */
function wear(head: string[], hat: string[], x: number, y: number, slope: number): string[] {
  const out = head.map((r) => [...r]);
  hat.forEach((row, j) => [...row].forEach((ch, i) => {
    const [at, line] = [x + i, out[y + j + Math.round(i * slope)]];
    if (ch !== '.' && line && at >= 0 && at < line.length) line[at] = ch;
  }));
  return out.map((r) => r.join(''));
}

/** An effect painted with the tools of the bodies, once for each frame. The canvas has an empty pixel around it. */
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

// ------------------------------------------------------ 1. Crowned Hyena

interface Loot {
  hide: Ramp;
  paw: Ramp;
  silver: Ramp;
  gold: Ramp;
  cloth: Ramp;
  scar: Ramp;
  claw: Ramp;
  spot: RGBA;
  ink: RGBA;
}

const lootOf = (c: Colors): Loot => ({
  hide: tone(c.skin, c.boot, 0.5, 0.24),
  paw: tone(c.secondary, c.boot, 0.55, 0.2),
  silver: tone(c.hair, c.secondary, 0.42, 0.75),
  gold: tone(c.metal, c.primary, 0.46, 0.55),
  cloth: tone(c.primary, c.boot, 0.5, 0.22),
  scar: [mix(hex(c.accent), hex(c.boot), 0.55), hex(c.accent), hex(c.glow)],
  claw: tone('#fff6dc', c.secondary, 0.35),
  spot: mix(hex(c.boot), hex(c.skin), 0.12),
  ink: mix(hex(c.boot), hex('#000000'), 0.45),
});

const HYENA_AT: Pt = [14, -3];

function crownedKit(c: Colors, lead: Kit): Kit {
  const m = lootOf(c);
  return {
    ...lead,
    body: { ...lead.body, legR: [5, 2.8, 2], armR: [4.2, 2.8, 2.6], chest: 8.6 },
    upper: m.hide,
    fore: m.hide,
    hand: m.paw,
    handR: 3.1,
    thigh: m.hide,
    shin: m.paw,
    boot: m.paw,
    bootR: 2.2,
    trunk: () => m.hide,
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      talons(p, b.elbowF, b.handF, z, 8.5, 1.3, dark(m.claw));
      // The mantle, too long for it: it falls from the back and drags
      const top = add(b.neck, -4 * z, 5 * z);
      const low = b.ground[1] - 1.5 * z;
      const fly = clamp(pose.wind[1], -18, 14);
      const hem = (k: number): Pt => [
        Math.max(5 * z, Math.min(top[0], b.hip[0]) - (27 - k * 9 + pose.wind[0] * (0.75 - k * 0.12) + Math.sin(ph + k) * 1.2) * z),
        clamp(b.hip[1] + (6 + k * 5.5 - fly * 1.3 + Math.sin(ph + k * 1.7) * 1.4) * z, 7 * z, low - (2 - k) * z),
      ];
      const [h0, h1, h2] = [hem(0), hem(1), hem(2)];
      const waist = add(b.hip, -5 * z, -2 * z);
      patch(p, round([add(top, 1 * z, -3 * z), lerp(add(top, -7 * z, 0), h0, 0.4), h0, h1, h2, add(b.hip, 1 * z, 4 * z)]), m.cloth[1]);
      patch(p, [add(top, 0, 2 * z), lerp(waist, h1, 0.5), h1, h2, add(b.hip, 0, 4 * z)], m.cloth[0]);
      p.limb(add(top, -5 * z, 0), lerp(add(top, -8 * z, 0), h0, 0.72), 1.2 * z, 0.8 * z, flat(m.cloth[2]));
      p.end();
      // White fur on the hem, with the black tips that kings pay for
      for (const [a, q] of [[h0, h1], [h1, h2]]) p.limb(a, q, 2.6 * z, 2.6 * z, m.silver);
      p.end();
      for (const [a, q, t] of [[h0, h1, 0.12], [h0, h1, 0.66], [h1, h2, 0.24], [h1, h2, 0.8]] as Array<[Pt, Pt, number]>) p.limb(add(lerp(a, q, t), 0, -0.6 * z), add(lerp(a, q, t), 0.4 * z, 1.4 * z), 0.9 * z, 0.4 * z, flat(m.ink));
      p.end(m.silver[0]);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      const top = add(b.neck, (HYENA_AT[0] - 3) * z, (HYENA_AT[1] - 5) * z);
      const root = add(b.neck, -1 * z, 3 * z);
      p.limb(lerp(b.elbowF, b.handF, 0.5), lerp(b.elbowF, b.handF, 0.7), 3.6 * z, 3.8 * z, dark(m.gold));
      p.end();
      // The hump and the neck
      p.limb(root, lerp(root, b.hip, 0.26), 8 * z, 6.8 * z, m.hide);
      p.limb(root, top, 6.4 * z, 5 * z, m.hide);
      p.end();
      spots(p, b.hip, b.neck, 7, [[0.1, 0.1], [0.24, -0.5], [0.3, 0.5], [0.46, -0.1]], z, m.spot);
      spots(p, b.hipN, b.kneeN, 4, [[0.2, 0.4], [0.5, -0.45], [0.72, 0.3]], z, m.spot);
      scars(p, along(lerp(b.hip, b.neck, 0.62), b.turn(-20), 6 * z), b.turn(-112), 11, z, m.scar);
      // Two manes at once: the gold one behind, longer, and the silver one over it
      const neck = angle(root, top);
      const back = angle(b.hip, b.neck);
      const lift = clamp(-pose.wind[1] * 1.1, -14, 16);
      for (const gold of [true, false]) {
        const many = gold ? 7 : 6;
        for (let i = many - 1; i >= 0; i--) {
          const t = i / (many - 1);
          const up = t < 0.5;
          const q = up ? lerp(top, root, t * 2) : lerp(root, b.hip, (t - 0.5) * (gold ? 1.5 : 1.1));
          const a = up ? neck : back;
          const at = along(q, a + 90, (gold ? 4 : 2.6) * z);
          const long = (gold ? 21 - t * 6 : 14.5 - t * 3) + (i % 2) * 2.4;
          lock(p, at, a + (up ? 116 - t * 40 : 88) - (gold ? 6 : -8) - lift * 0.6 + Math.sin(ph + i * 1.3) * 3, long * z, (gold ? 3.3 : 3.6) * z, 24, i % 2 ? (gold ? m.gold : m.silver) : gold ? [m.gold[0], m.gold[1], m.gold[1]] : [m.silver[0], m.silver[1], m.silver[1]]);
          p.end();
        }
      }
      // The beard of the king, under the jaw
      for (let i = 0; i < 4; i++) lock(p, lerp(add(root, 5 * z, 3 * z), add(top, 1 * z, 5 * z), i / 3), -72 - (3 - i) * 13 + Math.sin(ph + i) * 4, (10 - i) * z, 3 * z, -14, i % 2 ? m.gold : m.silver);
      p.end();
      // A belt of plates
      p.limb(along(b.hip, b.turn(172), 4.6 * z), along(b.hip, b.turn(8), 5 * z), 1.6 * z, 1.6 * z, m.gold);
      p.end();
    },
    weapon: undefined,
    front: (p, b) => {
      const z = b.zoom;
      talons(p, b.elbowN, b.handN, z, 9.5, 1.5, m.claw);
      // A cuff of gold, and the king's three marks before it
      p.limb(lerp(b.elbowN, b.handN, 0.62), lerp(b.elbowN, b.handN, 0.78), 3.8 * z, 4 * z, m.gold);
      p.end();
      const deg = angle(b.shoulderN, b.elbowN);
      scars(p, along(lerp(b.shoulderN, b.elbowN, 0.62), deg + 90, 3 * z), deg - 110, 7, z * 0.9, m.scar);
      // The mantle is held by white fur, and by a plate that was made for a wider shoulder
      const s = add(b.shoulderN, -2 * z, -1 * z);
      for (const [x, y, a] of [[-5, 4, 214], [-1, 5.4, 248], [3.6, 3.6, 290]]) lock(p, add(s, x * 0.4 * z, y * 0.4 * z), a, 9 * z, 3.4 * z, 14, m.silver);
      p.end();
      p.limb(add(s, -3.4 * z, 2 * z), add(s, 3 * z, -1.6 * z), 4.6 * z, 4 * z, m.gold);
      p.limb(add(s, -2 * z, -2 * z), add(s, -6.6 * z, -8 * z), 2.4 * z, 0.4 * z, m.gold);
      p.end();
      p.limb(add(s, -2.4 * z, 1.4 * z), add(s, 2.2 * z, -1.2 * z), 2.2 * z, 2 * z, [m.cloth[0], m.cloth[1], m.cloth[2]]);
      p.end(m.gold[0]);
    },
  };
}

// s S fur   d D muzzle   j J q Q mane, silver and gold   x y scars   n m M gold   p P stones   e eye   u tongue
const CROWN = [
  '....n............n....',
  '....nm....n.....nm....',
  'n...nmm...nm....nmm..n',
  'nm..nmmm.nmmm..nmmm.nm',
  'nmm.nmmm.nmmmm.nmmmmmM',
  'nmmmmmmmmmmmmmmmmmmmmM',
  '.nmmmppmmmmppmmmmppmM.',
  '.nmmmpPmmmmpPmmmmpPmM.',
  '.nmmmmmmmmmmmmmmmmmmM.',
  '.kknnnnnnnnnnnnnnnnMk.',
  '..kMMMMMMMMMMMMMMMMk..',
];
const HYENA_FACE = [
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '.....kkk......................',
  '....kSssk.....................',
  '.j.kSdDssk....................',
  '.jjkSdDDsk.kkk................',
  '..jkSsdDDskSsk................',
  'q.jjkSsdDsssssssss............',
  '.qqjjkSsssssssssssskk.........',
  '..qqjJSsssssxsssstttssk.......',
  'jjqqjJSssdsssxystttttddkk.....',
  '.jjqjJSsdsskkkkkkktttdddKKk...',
  '..jjqJSsssskkeeeekkttdddKKk...',
  '.qjjqJSsdskkkkkeeekkddddddk...',
  'qqjjjJSssskwkkkkkkxyddddddddk.',
  '.qqjjJSsdskwwkkkkkkxyddddddddk',
  '..qqjJSsssskkwwkkkkkkkddddkkkk',
  '.jjqqJSsdsssdkkwkwwkwwkwwkwwkk',
  'jjjqqJSSssssssdkkkwwkwwkwwkwwk',
  '..jjqqJSSssdsssdSkkkkkkkkkkkkk',
  '...jjqqJSSssssssdDDDDDDDDDDD..',
  '....jjqqJJSSsssssddddddddD....',
  '.....jjjqqJJSSsssSDDDDDD......',
  '.......jjjqqJJSSSS............',
];
const HYENA_HEAD = wear(HYENA_FACE, CROWN, 7, 0, 0.2);

const CROWNED: FusionArt['tones'] = ['#fff6d2', '#ffb52e', '#c3cdea', '#a01c44', '#1d1233'];

// ----------------------------------------------- 2. The Lion That Laughs

interface Pale {
  fur: Ramp;
  belly: Ramp;
  mane: Ramp;
  tip: Ramp;
  bone: Ramp;
  cloth: Ramp;
  paw: Ramp;
  spot: RGBA;
  eye: RGBA;
  ink: RGBA;
}

const paleOf = (c: Colors): Pale => ({
  fur: tone(c.secondary, c.boot, 0.42),
  belly: tone(c.skin, c.boot, 0.3),
  mane: tone(c.hair, '#0a0416', 0.5, 0.16),
  tip: tone(c.primary, c.hair, 0.5),
  bone: tone(c.metal, c.boot, 0.42, 0.7),
  cloth: tone(c.primary, c.hair, 0.55, 0.3),
  paw: tone(c.boot, '#0a0416', 0.4, 0.2),
  spot: hex(c.boot),
  eye: hex(c.accent),
  ink: mix(hex(c.hair), hex('#000000'), 0.55),
});

/** The skull of one of the pack: snout along `deg`, `up` is the side of its brow. The jaw hangs from it. */
function relic(p: RigPainter, at: Pt, deg: number, s: number, up: 1 | -1, jaw: number, c: Ramp, hole: RGBA): void {
  const q = (x: number, y: number): Pt => along(along(at, deg, x * s), deg + 90 * up, y * s);
  p.limb(q(1, -3.4), along(q(1, -3.4), deg - (14 + jaw) * up, 10 * s), 1.6 * s, 0.9 * s, [c[0], c[0], c[1]]);
  p.end();
  fangs(p, q(4, -1), q(11, -1), 3, deg - 90 * up, 3.4 * s, 1.1 * s, c);
  p.limb(q(-1, 0.6), q(4, 0.4), 5.2 * s, 3.8 * s, c);
  p.limb(q(4, 0.4), q(12, -0.4), 3.6 * s, 2 * s, c);
  p.end();
  p.limb(q(3.4, 0.8), q(5, 0.4), 1.7 * s, 1.2 * s, flat(hole));
  p.ball(q(12.4, 0.2), 0.8 * s, flat(hole));
  p.limb(q(-3, -1.6), q(-1.2, -2), 0.9 * s, 0.9 * s, flat(hole));
  p.end(c[0]);
}

/** Ribs tied around a forearm. */
function ribs(p: RigPainter, elbow: Pt, hand: Pt, z: number, c: Ramp): void {
  const a = angle(elbow, hand);
  for (const t of [0.34, 0.68]) {
    const q = lerp(elbow, hand, t);
    p.limb(along(q, a + 96, 4.4 * z), along(q, a - 84, 4.4 * z), 1.5 * z, 1.5 * z, c);
    p.end();
  }
}

function laughingKit(c: Colors, lead: Kit): Kit {
  const m = paleOf(c);
  return {
    ...lead,
    body: { ...lead.body, legR: [5.6, 3.8, 3], armR: [4.8, 3.8, 4], waist: 5.4, chest: 11 },
    upper: m.fur,
    fore: m.fur,
    hand: m.paw,
    thigh: m.fur,
    shin: m.fur,
    boot: m.paw,
    trunk: (u, v) => (v > 0.2 && u < 0.9 ? m.belly : m.fur),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      talons(p, b.elbowF, b.handF, z, 8.5, 1.5, dark(m.bone));
      // The tail is a spine that ends in a tuft on end
      const from = add(b.hip, -4 * z, 1 * z);
      const mid = add(from, -(10 + pose.wind[0] * 0.3) * z, (2 + Math.sin(ph) * 2) * z);
      const tip = add(mid, -(6 + Math.sin(ph * 0.7) * 2) * z, -(10 + pose.wind[1] * 0.3) * z);
      p.limb(from, mid, 2.2 * z, 1.8 * z, m.fur);
      p.limb(mid, tip, 1.8 * z, 1.5 * z, m.fur);
      p.end();
      for (const k of [58, 146, 100]) lock(p, tip, k, (k === 100 ? 11 : 8) * z, 2.6 * z, 16, k === 100 ? m.mane : m.tip);
      p.end();
      // The mane on end: long locks that go down the back, with the points lit
      const deg = angle(b.hip, b.neck);
      const lift = clamp(-pose.wind[1], -14, 16) * 0.8;
      const nape = add(b.neck, 0, -9 * z);
      for (let i = 6; i >= 0; i--) {
        const at = lerp(nape, lerp(b.neck, b.hip, 0.78), i / 6);
        const a = deg + 62 + i * 7 - lift + Math.sin(ph + i * 1.4) * 3;
        const long = (25 - i * 1.4 + (i % 2) * 3) * z;
        lock(p, at, a, long, 4.4 * z, 20, i % 2 ? m.tip : flat(m.tip[0]));
        lock(p, at, a + 1, long * 0.74, 4.8 * z, 16, m.mane);
        p.end();
      }
      relic(p, add(b.shoulderF, 3 * z, -3 * z), 38, z * 0.95, 1, 16, dark(m.bone), m.ink);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      ribs(p, b.elbowF, b.handF, z, dark(m.bone));
      spots(p, b.hip, b.neck, 8, [[0.12, -0.5], [0.3, -0.15], [0.42, -0.72], [0.58, -0.3]], z, m.spot, 3);
      spots(p, b.hipN, b.kneeN, 4, [[0.24, 0.35], [0.5, -0.4], [0.8, 0.2]], z, m.spot, 3);
      spots(p, b.hipF, b.kneeF, 4, [[0.4, 0.2], [0.8, -0.3]], z, m.spot, 2);
      // Torn cloth and a belt
      for (const [x, long] of [[-3, 11], [0, 15], [3, 12]]) lock(p, add(b.hip, x * z, 0), -92 + x * 4 - pose.wind[0] * 2.4 + Math.sin(ph + x) * 4, long * z, 2.9 * z, -10, x ? [m.cloth[0], m.cloth[0], m.cloth[1]] : m.cloth);
      p.end();
      p.limb(along(b.hip, b.turn(174), 5.6 * z), along(b.hip, b.turn(2), 6 * z), 2 * z, 2 * z, m.paw);
      p.end();
      // The mane on the chest, and over it the collar: teeth of all of them
      for (let k = 0; k < 6; k++) lock(p, along(add(b.neck, z, -z), -166 + k * 30, 5 * z), -166 + k * 30, (12 + Math.sin(ph + k * 2) + (k % 2) * 2) * z, 4.4 * z, 14, k % 2 ? m.mane : flat(m.mane[0]));
      p.end();
      const at = (t: number): Pt => add(b.neck, (-9 + t * 21) * z, (2.4 + Math.sin(t * Math.PI) * 5) * z);
      for (let i = 0; i < 5; i++) {
        const t = (i + 0.7) / 5.4;
        p.limb(at(t), along(at(t), -118 + t * 62, (i % 2 ? 6 : 8.4) * z), 1.9 * z, 0.4 * z, m.bone);
      }
      p.end();
      for (let i = 0; i < 6; i++) p.limb(at(i / 6), at((i + 1) / 6), 1.7 * z, 1.7 * z, m.bone);
      p.end();
    },
    weapon: undefined,
    front: (p, b) => {
      const z = b.zoom;
      talons(p, b.elbowN, b.handN, z, 10, 1.7, m.bone);
      spots(p, b.shoulderN, b.elbowN, 4, [[0.7, 0.3], [0.94, -0.3]], z, m.spot, 3);
      ribs(p, b.elbowN, b.handN, z, m.bone);
      // One of the pack bites his shoulder forever
      relic(p, add(b.shoulderN, -5 * z, 0.4 * z), 148, z * 1.02, -1, 20, m.bone, m.ink);
    },
  };
}

// h H i mane   j points of the mane   s S t fur and muzzle   d spots   e eye   b bone of the teeth
const LION_HEAD = {
  calm: [
    '.....j....j.....j....j........',
    '..j..hj..hhj...hhj..hj..j.....',
    '..hj.hhj.hhhj.hhhhj.hhj.hj....',
    '...hhhihhhihhhhhhihhhhhhhh....',
    'j..hihhihhhihhhhhihhhihhhh..j.',
    'hhhhhihhhhhhkkkhhhhhkkkhhhhhh.',
    '.hhhhhhhhhhkssdkhhhksdskhhhh..',
    '..hihhhhhhHksddskssskddskhhh..',
    'jhhhihhhhHHkssssssssssssHhhhh.',
    '.hhhhhhhhHsssdssssssdssssHhj..',
    '..hhihhhHsskkkssssssskkksHhhj.',
    'jhhhhhhHHsskkkkkssskkkksssHh..',
    '.hhhihhHssskeekkksskkeekssH...',
    '..hhhhhHssskkeeekskeeekkssH...',
    'jhhihhHsdssskkkssttskkkkssdsk.',
    '.hhhhhHsssssstttkkkkktssssssk.',
    'hhhihHssssstttttkdkkkttttsssk.',
    '.hhhhHskbksttttttkkkttttttkbk.',
    'jhihhHskbbkkttttttktttttkkbbk.',
    '.hhhhHskbbkbbkbbkbbkbbkbbkbk..',
    'hhhihHskkbkbbkbbkbbkbbkbbkkk..',
    '.hhhhHsskkkkkkkkkkkkkkkkkkk...',
    'jhihhhHsskkbbkbbkbbkbbkkkt....',
    '.hhhhhhHtskkkkkkkkkkkkkkt.....',
    '..hhihhhHHHttttttttttttt......',
    '...jhhhhhhHHHhhhhhhhhhh.......',
    '....jh.jhhhhhhihh.jhhj........',
    '.......j..jhh...j..j..........',
  ],
  shout: {
    17: '.hhhhHskbksttttttkkkttttttkbk.',
    18: 'jhihhHskbbkkkkkkkkkkkkkkkkbbk.',
    19: '.hhhhHskbbkbbkbbkbbkbbkbbkbk..',
    20: 'hhhihHskkbkrbkrbkrbkrbkrbkkk..',
    21: '.hhhhHsskrrrrrrrrrrrrrrrrrk...',
    22: 'jhihhhHsskrrruuuuuuuurrrrk....',
    23: '.hhhhhhHtskrbrrrbrrrbrrrbk....',
    24: '..hhihhhHHtkbbbkbbbkbbbkkt....',
    25: '...jhhhhhhHHtkkkkkkkkkkt......',
  },
  hurt: {
    12: '.hhhihhHssskkkssssssskkkssH...',
    13: '..hhhhhHssssskkkskkkksssssH...',
  },
};

const LAUGHING: FusionArt['tones'] = ['#fdf6df', '#d4ff3a', '#ec4a86', '#6a2450', '#1a0b24'];
// ------------------------------------------------- Effects of the first one

const A = lootOf({ skin: '#6f6386', hair: '#dfe6f8', primary: '#b81d43', secondary: '#33284d', accent: '#ff8a1e', metal: '#f5b62c', boot: '#1d1233', glow: '#ffe88a' });
const WHITE = hex('#fffdf2');

/** The crown, that never sits straight. `lit` is the stone that shines. */
function crown(p: RigPainter, at: Pt, s: number, tilt: number, lit = -1): void {
  const q = (x: number, y: number): Pt => along(along(at, -tilt, x * s), 90 - tilt, -y * s);
  const poly = (pts: Pt[], c: RGBA) => patch(p, pts.map(([x, y]) => q(x, y)), c);
  // The far side, that is seen between the points
  poly([[-19, -8], [-9, -17], [-3, -8], [4, -18], [11, -8], [19, -14], [20, 0], [-19, 0]], A.gold[0]);
  p.end(A.ink);
  poly([[-20, 3], [-26, -19], [-14, -8], [-13, -26], [-4, -9], [2, -29], [8, -9], [17, -25], [17, -8], [28, -17], [22, 3], [10, 7], [-8, 7]], A.gold[1]);
  poly([[8, -8], [17, -25], [17, -8], [28, -17], [22, 3], [10, 7], [6, 7]], A.gold[0]);
  for (const [x, y, u, v] of [[-22, -12, -17, 2], [-11, -18, -9, -4], [2, -20, 2, -5]]) p.limb(q(x, y), q(u, v), 0.6 * s, 1.5 * s, flat(A.gold[2]));
  p.end(A.ink);
  for (const [i, [x, y]] of ([[-26, -20], [-13, -27], [2, -30], [17, -26], [28, -18]] as Pt[]).entries()) p.ball(q(x, y), 2.7 * s, i === lit ? flat(WHITE) : A.gold);
  p.end(A.ink);
  p.limb(q(-20, 3), q(-8, 7), 2.8 * s, 3 * s, A.gold);
  p.limb(q(-8, 7), q(10, 7), 3 * s, 3 * s, A.gold);
  p.limb(q(10, 7), q(22, 3), 3 * s, 2.8 * s, A.gold);
  p.end(A.ink);
  for (const [i, [x, y]] of ([[-13, -2], [1, 0], [14, -2]] as Pt[]).entries()) {
    poly([[x - 3.4, y], [x, y - 4.4], [x + 3.4, y], [x, y + 4]], A.cloth[lit === i + 1 ? 2 : 1]);
    p.limb(q(x - 0.8, y - 1.4), q(x + 0.4, y - 2), 0.8 * s, 0.6 * s, flat(lit === i + 1 ? WHITE : A.cloth[2]));
  }
  p.end(A.gold[0]);
}

interface Muzzle {
  hide: Ramp;
  dark: Ramp;
  eye: RGBA;
  tooth: RGBA;
  tongue: Ramp;
  ink: RGBA;
}

/** The head of a hyena that laughs to the right, some 66 pixels long. `open`: the degrees of its jaw. */
function hyena(p: RigPainter, o: Pt, s: number, tilt: number, open: number, k: Muzzle): void {
  const q = (x: number, y: number): Pt => along(along(o, -tilt, x * s), 90 - tilt, -y * s);
  const poly = (pts: Pt[], c: RGBA) => patch(p, round(pts.map(([x, y]) => q(x, y))), c);
  // The jaw turns around the corner of the mouth
  const [cos, sin] = [Math.cos(open * RAD), Math.sin(open * RAD)];
  const j = (x: number, y: number): Pt => [-8 + (x + 8) * cos - (y - 6) * sin, 6 + (x + 8) * sin + (y - 6) * cos];
  // Far ear
  p.limb(q(3, -20), q(6, -30), 6 * s, 5 * s, [k.hide[0], k.hide[0], k.hide[1]]);
  p.end(k.ink);
  poly([[-14, 2], j(-4, 9), j(12, 12), j(27, 10), j(33, 6), j(36, 9), j(33, 16), j(20, 21), j(2, 20), [-14, 18], [-20, 10]], k.hide[0]);
  poly([j(10, 14), j(27, 11), j(34, 8), j(33, 15), j(20, 19), j(8, 18)], k.dark[1]);
  p.end(k.ink);
  // The mouth, and the tongue
  poly([[-12, 1], [10, 4], [34, 3], j(33, 8), j(12, 13), j(-4, 11)], k.ink);
  if (open > 8) {
    poly([j(-2, 9), [4, 9], j(16, 5), j(26, 6), j(25, 11), j(8, 13)], k.tongue[1]);
    p.limb(q(...j(4, 8)), q(...j(18, 7)), 1.6 * s, 1.1 * s, flat(k.tongue[2]));
  }
  for (let i = 0; i < 6; i++) p.limb(q(...j(3 + i * 5.4, 11.6 - Math.max(0, i - 3))), q(...j(4 + i * 5.4, (i === 5 ? 1.5 : 5.5) - Math.max(0, i - 3))), 2 * s, 0.5 * s, flat(k.tooth));
  p.end(k.ink);
  // The skull
  poly([[-26, 12], [-30, -4], [-24, -18], [-10, -27], [6, -25], [15, -16], [26, -11], [36, -9], [41, -4], [39, 3], [28, 6], [12, 6], [-2, 1], [-9, 4], [-12, 13], [-18, 20]], k.hide[1]);
  poly([[-26, 12], [-30, -4], [-24, -14], [-20, -2], [-16, 6], [-13, 12], [-18, 20]], k.hide[0]);
  poly([[-8, -23], [4, -22], [12, -15], [22, -11], [14, -9], [2, -15]], k.hide[2]);
  poly([[16, -8], [26, -11], [36, -9], [41, -4], [39, 3], [28, 6], [12, 6], [8, 3], [16, 0]], k.dark[1]);
  poly([[22, -8], [33, -8], [35, -5], [25, -5]], k.dark[2]);
  p.end(k.ink);
  poly([[34, -11], [42, -8], [43, -3], [38, -2], [34, -6]], k.ink);
  // The grin goes up the cheek
  for (const [x, y] of [[-9.6, -2], [-6, 1.4], [-1.6, 4]]) p.limb(q(x, y - 1), q(x + 0.6, y + 3), 1.7 * s, 1 * s, flat(k.tooth));
  p.limb(q(-13, -5), q(-10, -2), 0.9 * s, 1.2 * s, flat(k.ink));
  for (const [x, long] of [[4, 5], [9, 6], [14, 5], [19, 6], [25, 5], [32, 10], [37, 5]]) p.limb(q(x, 5 - (x > 30 ? 1.6 : 0)), q(x + 0.6, 5 + long), 2 * s, 0.5 * s, flat(k.tooth));
  p.end(k.ink);
  // A mean eye under a heavy brow
  poly([[0, -12], [6, -14], [17, -8], [15, -3], [7, -3], [1, -7]], k.ink);
  poly([[4, -9.4], [8, -10], [14.6, -6.6], [12, -4.8], [7, -5.2]], k.eye);
  if (s > 0.8) p.limb(q(10.4, -8.4), q(10, -5.4), 0.9 * s, 0.7 * s, flat(k.ink));
  p.end(k.hide[0]);
  for (const [x, y, r] of [[-19, -9, 2.2], [-14, 3, 1.7], [-11, -15, 2], [-22, 3, 1.7]]) p.ball(q(x, y), r * s, flat(k.dark[1]));
  p.end(k.hide[0]);
  // Near ear, with a bite missing
  p.limb(q(-15, -20), q(-19, -31), 7.4 * s, 6.4 * s, k.hide);
  p.end(k.ink);
  p.limb(q(-14, -22), q(-17.6, -30), 3.6 * s, 3.4 * s, flat(k.dark[1]));
  p.end(k.hide[0]);
}

const KING: Muzzle = { hide: A.hide, dark: A.paw, eye: A.scar[2], tooth: WHITE, tongue: A.cloth, ink: A.ink };

/** Four claws of silver, with the gold of the king in the wound, and the sparks fly like small crowns. */
const crownedEdge = drawn(5, 66, 66, (p, n) => {
  const [from, to, fat] = [[0, 0.46, 0.8], [0, 0.92, 1], [0.14, 1, 0.85], [0.44, 1, 0.55], [0.78, 1, 0.34]][n];
  for (let k = 0; k < 4; k++) {
    const at = (t: number): Pt => [8 + k * 9.5 + t * 27 - Math.sin(t * Math.PI) * 8, 14 - k * 3.4 + t * (51 - Math.abs(k - 1.5) * 6)];
    for (const [layer, c] of [A.silver[1], A.gold[1], WHITE].entries()) {
      for (let i = 0; i <= 88; i++) {
        const t = from + ((to - from) * i) / 88;
        const w = [3.3, 4.6, 4.4, 3.1][k] * fat * Math.sin(Math.PI * clamp(Math.pow(i / 88, 1.4), 0.02, 0.98)) * (1 - layer * 0.34);
        if (w > 0.6) p.ball(at(t), w, flat(c));
      }
    }
    p.end(A.ink);
  }
  if (n < 1) return;
  for (let i = 0; i < 5; i++) {
    const c = along([35, 32], 112 - i * 48, 11 + n * 4 + (i % 2) * 3);
    const r = [0, 3, 3.8, 3.2, 2.4][n] * (i % 2 ? 0.8 : 1);
    patch(p, [add(c, -r, r * 0.8), add(c, -r * 1.2, -r), add(c, -r * 0.4, 0), add(c, 0, -r * 1.4), add(c, r * 0.4, 0), add(c, r * 1.2, -r), add(c, r, r * 0.8)], i % 2 ? A.silver[2] : A.gold[n > 2 ? 1 : 2]);
    p.end(A.ink);
  }
}, A.ink);

const MOUTH = [
  '..ggggggggggggg..',
  '.gkkkkkkkkkkkkkg.',
  'gkwwkwwkwwkwwkwkg',
  'gkwwkwwkwwkwwkwkg',
  'gkkwkkwkkwkkwkkkg',
  'Gkrrrrrrrrrrrrrkg',
  '.Gkrrruuuuuurrkg.',
  '.GkkrkruuurkrkkG.',
  '..GkkwkkwkkwkkG..',
  '...GGkkkkkkkGG...',
  '.....GGGGGGG.....',
];
const MOUTH_SHUT = [...MOUTH.slice(0, 5), 'GkwkkwkkwkkwkkkkG', '.GkkkkkkkkkkkkkG.', '..GGkkkkkkkkkGG..', '....GGGGGGGGG....'];
const MOUTH_COLORS: Record<string, RGBA> = { g: A.gold[1], G: A.gold[0], k: A.ink, w: WHITE, r: A.cloth[0], u: A.cloth[2] };

/** A laugh that somebody could touch: only the mouth, with three claws ahead of it. */
const clawLaugh = drawn(4, 44, 32, (p, n) => {
  const open = [0, 1, 1, 0][n];
  for (const [i, y] of [10, 21, 15].entries()) lock(p, [14, y], 172 + i * 6 + Math.sin(n * 1.6 + i * 2) * 9, 12 - (i % 2) * 2, 3, i % 2 ? 24 : -24, i % 2 ? A.silver : A.gold);
  p.end(A.ink);
  // They close when the mouth opens
  for (const [y, deg, long, bend] of [[8, 24, 18, -40], [24, -22, 17, 40], [15.5, 0, 17, -10]]) {
    lock(p, [23, y], deg * (open ? 0.7 : 1.15), long, 3.6, bend, A.silver);
    p.end(A.ink);
  }
  p.head(open ? MOUTH : MOUTH_SHUT, MOUTH_COLORS, [19, open ? 21 : 20], [-8, -14, -6, 0][n], 1);
  p.end(A.ink);
}, A.ink);

/** The king roars from the throat of who ate him: his ghost runs on the floor, all mouth and mane. */
const kingThroat = drawn(4, 68, 60, (p, n) => {
  const beat = [0, 1, 2, 1][n];
  // The mane is the crest of the wave
  for (const [layer, c] of [A.gold, A.silver].entries()) {
    for (let i = 0; i < 7; i++) {
      const deg = 100 + i * 17 + Math.sin((n / 4) * TAU + i * 1.7) * 7;
      const at = along([39, 29], deg, 12 - layer * 3);
      lock(p, at, deg + 6, Math.min((layer ? 13 : 19) + (i % 2) * 3, (at[0] - 3) / Math.max(0.1, -Math.cos((deg + 22) * RAD))), 4.6, 24, i % 2 ? c : [c[0], c[1], c[1]]);
      p.end(A.ink);
    }
  }
  // It drags dust, and a hand
  for (let i = 0; i < 4; i++) lock(p, [18 + i * 7, 57], 168 - i * 14, 8 + wrap(n + i, 4) * 1.4, 3.6, -24, i % 2 ? A.silver : A.gold);
  p.end(A.ink);
  // Lower jaw, on the floor
  patch(p, round([[26, 34], [34, 40 + beat], [46, 46 + beat], [58, 44 + beat], [63, 48 + beat], [59, 56], [38, 58], [24, 54], [20, 44]]), A.gold[0]);
  patch(p, round([[32, 46], [44, 50 + beat * 0.5], [59, 48 + beat], [57, 55], [38, 56]]), A.gold[1]);
  p.end(A.ink);
  // The throat: the roar goes out in rings
  patch(p, [[28, 28], [44, 22], [62, 24], [60, 46 + beat], [46, 48 + beat], [34, 42]], A.ink);
  for (const [r, c] of [[6, A.cloth[0]], [11, A.cloth[1]], [16, A.scar[1]]] as Array<[number, RGBA]>) for (let i = -3; i < 3; i++) p.limb(along([33, 34], i * 15 - 4, r + beat), along([33, 34], i * 15 + 11, r + beat), 1.4, 1.4, flat(c));
  p.end(A.ink);
  for (let i = 0; i < 4; i++) p.limb([40 + i * 6, 49 + beat - (i > 2 ? 2 : 0)], [40.6 + i * 6, (i === 3 ? 35 : 42) + beat], 2.4, 0.5, A.claw);
  p.end(A.ink);
  // The face
  const y = -beat;
  patch(p, round([[22, 34], [20, 20 + y], [28, 9 + y], [39, 7 + y], [46, 12 + y], [56, 14 + y], [63, 19 + y], [63, 26 + y], [56, 29 + y], [44, 26 + y], [36, 30], [32, 38]]), A.gold[1]);
  patch(p, round([[22, 34], [20, 20 + y], [26, 14 + y], [28, 26], [32, 38]]), A.gold[0]);
  patch(p, round([[32, 10 + y], [40, 9 + y], [48, 14 + y], [56, 17 + y], [46, 18 + y], [38, 14 + y]]), A.gold[2]);
  patch(p, round([[50, 20 + y], [62, 20 + y], [62, 26 + y], [55, 28 + y], [48, 25 + y]]), A.silver[1]);
  p.end(A.ink);
  patch(p, [[55, 13 + y], [64, 16 + y], [64, 21 + y], [59, 21 + y]], A.ink);
  patch(p, [[34, 16 + y], [46, 19 + y], [44, 24 + y], [37, 23 + y]], A.ink);
  p.limb([39, 20.4 + y], [43, 21.6 + y], 1.3, 0.9, flat(WHITE));
  for (const [x, long] of [[42, 6], [48, 6], [55, 11], [61, 6]]) p.limb([x, 26 + y], [x + 0.4, 26 + long + y], 2.3, 0.5, A.claw);
  p.end(A.ink);
  // And the mane falls over the cheek
  for (const [i, [x, h, deg, long]] of [[37, 12, 146, 13], [29, 49, 206, 21], [31, 16, 153, 20], [27, 43, 194, 20], [27, 18, 162, 20], [25, 35, 182, 19], [25, 26, 172, 20]].entries()) {
    lock(p, [x, h + y], deg + Math.sin((n / 4) * TAU + i * 1.7) * 6, long, 4.8, 18, i % 2 ? A.silver : A.gold);
    p.end(A.ink);
  }
}, A.ink, true);

const PUP = [
  '...n..n..n.......',
  '...nm.nm.nm......',
  '.kknmmmmmmm......',
  'ksdkmMMMMMM......',
  'ksdssstttk.......',
  'jssssskkttkk.....',
  'jjssskeektddkkk..',
  'jqjsssskkkdddddk.',
  'jqqssskwkkkkkkkkk',
  'qjjsSskkwkwkwkwk.',
  '.qjsSSskrrrrrrk..',
  '..jqsSSkkwkwkwk..',
  '...jqSSSkkkkkk...',
];
const PUP_SHUT = PUP.map((r, i) => ({ 9: 'qjjsSsskwkwkwkwk.', 10: '.qjsSSssddddddk..', 11: '..jqsSSSkkkkkk...', 12: '...jqSSS.........' })[i] ?? r);
const PUP_COLORS: Record<string, RGBA> = { k: A.ink, s: A.hide[1], S: A.hide[0], t: A.hide[2], d: A.paw[1], e: A.scar[2], w: WHITE, r: A.cloth[1], j: A.silver[1], q: A.gold[1], n: A.gold[2], m: A.gold[1], M: A.gold[0] };

/** One of the pack at full speed. All of them think that the crown is theirs. */
const pack = drawn(4, 50, 36, (p, n) => {
  // Gathered, pushing, stretched, falling
  const [reach, tuck, up] = [[2, 0, 0], [7, -5, -1], [10, -9, -2], [6, -3, -1]][n];
  const [rump, chest]: [Pt, Pt] = [[15 + (n ? 0 : 1), 20 + up], [27, 18 + up]];
  const leg = (from: Pt, x: number, y: number, bend: number, c: Ramp) => {
    const knee = add(lerp(from, [x, y], 0.5), bend, 0);
    p.limb(from, knee, 2.6, 1.7, c);
    p.limb(knee, [x, y], 1.7, 1.2, A.paw);
    p.end(A.ink);
  };
  leg(rump, 12 + tuck + 3, 31 + (n === 2 ? -4 : 0), -2, dark(A.hide));
  leg(chest, 30 + reach, 30 + (n === 2 ? -5 : 0), 2, dark(A.hide));
  // What it leaves in the air
  for (const [i, c] of [A.gold, A.silver, A.gold].entries()) lock(p, [17 + i * 3, 14 + up], 176 - i * 10 + Math.sin(n * 1.6 + i) * 8, 13 - i * 1.5, 2.6, -14 + i * 12, c);
  p.end(A.ink);
  p.limb(rump, chest, 5, 6.2, A.hide);
  p.end(A.ink);
  for (const [x, y] of [[14, 19], [18, 22], [21, 17]]) p.limb([x, y + up], [x + 1, y + up], 0.9, 0.7, flat(A.paw[1]));
  p.end(A.hide[0]);
  leg(add(rump, -1, 2), 10 + tuck + 3, 32 + (n === 2 ? -6 : 0), -3, A.hide);
  leg(add(chest, 1, 3), 33 + reach, 31 + (n === 2 ? -9 : n === 1 ? -5 : 0), 1, A.hide);
  p.head(n % 2 ? PUP_SHUT : PUP, PUP_COLORS, [33 + (n ? 1 : 0), 22 + up], [6, 0, -8, -2][n], 1);
  p.end(A.ink);
}, A.ink);

/** It has everything: the mane, the mantle and the crown. And it still laughs at him. */
const crownedAvatar = drawn(4, 124, 114, (p, n) => {
  const beat = [0, 1, 2, 1][n];
  const sway = (i: number) => Math.sin((n / 4) * TAU + i * 1.4) * 4;
  // The mane, in two turns: the gold one behind
  for (let i = 0; i < 10; i++) {
    const deg = 76 + i * 17;
    const at = along([50, 60], deg, 24);
    const far = [23, 25, 27, 27, 24, 25, 23, 25, 24, 22][i] + (i % 2) * 2;
    lock(p, at, deg + 4 + sway(i) * 0.7, far, 8, 20, i % 2 ? A.gold : [A.gold[0], A.gold[1], A.gold[1]]);
    p.end(A.ink);
  }
  for (let i = 0; i < 9; i++) {
    const deg = 96 + i * 17;
    lock(p, along([52, 60], deg, 18), deg + 6 + sway(i + 2) * 0.6, 21 + (i % 2) * 4, 7.6, 22, i % 2 ? A.silver : [A.silver[0], A.silver[1], A.silver[1]]);
    p.end(A.ink);
  }
  // The mantle over the shoulders
  patch(p, round([[10, 111], [14, 98], [28, 88], [52, 84], [80, 90], [94, 100], [98, 111], [54, 112]]), A.cloth[1]);
  patch(p, round([[58, 92], [80, 91], [94, 100], [98, 111], [60, 111]]), A.cloth[0]);
  p.limb([18, 99], [30, 91], 1, 1.4, flat(A.cloth[2]));
  p.end(A.ink);
  // The neck and the beard
  p.limb([48, 66], [54, 92], 17, 16, A.hide);
  p.end(A.ink);
  for (const [x, y, deg, c] of [[36, 84, 254, A.gold], [68, 88, 292, A.gold], [44, 86, 262, A.silver], [60, 88, 282, A.silver], [52, 88, 270, A.gold]] as Array<[number, number, number, Ramp]>) {
    lock(p, [x, y], deg + sway(x) * 0.5, 17, 7, x > 52 ? -10 : 10, c);
    p.end(A.ink);
  }
  // White fur, with its black tips
  const fur: Pt[] = [[12, 107], [22, 98], [34, 94], [46, 99], [54, 106], [64, 101], [76, 97], [88, 102], [95, 108]];
  for (let i = 0; i < 8; i++) p.limb(fur[i], fur[i + 1], 5, 5, A.silver);
  p.end(A.ink);
  for (const i of [0, 1, 2, 3, 5, 6, 7]) p.limb(add(lerp(fur[i], fur[i + 1], 0.5), 0, -2), add(lerp(fur[i], fur[i + 1], 0.5), 0.6, 2), 1.5, 0.5, flat(A.ink));
  p.end(A.silver[0]);
  const o: Pt = [64, 61 - beat];
  hyena(p, o, 1.18, -7, 16 + beat * 4, KING);
  // What the king left on its face, still burning
  for (const [k, [x, y]] of ([[0, -21], [-6, -17], [-12, -12]] as Pt[]).entries()) {
    const a = add(o, x - 6, y + 2);
    const z = add(a, 7 - k, 25 - k * 3);
    p.limb(a, lerp(a, z, 0.5), 0.6, 2, flat(A.scar[1]));
    p.limb(lerp(a, z, 0.5), z, 2, 0.5, flat(A.scar[1]));
    p.limb(lerp(a, z, 0.24), lerp(a, z, 0.76), 0.5, 0.9 + (n % 2) * 0.3, flat(A.scar[2]));
  }
  p.end(A.scar[0]);
  crown(p, add(o, 9, -27.6), 0.94, 12 - beat, n);
}, A.ink);

/** The crown is so big that it fits a whole beast inside: only its edge, and stones that light up in turns. */
const crownedCrest = drawn(4, 98, 98, (p, n) => {
  const pts: Pt[] = [[14, 76], [6, 32], [24, 50], [27, 13], [41, 42], [49, 6], [57, 42], [71, 13], [74, 50], [92, 32], [84, 76]];
  for (let i = 0; i < 10; i++) {
    const run = wrap(i - n * 2.5, 10) < 2.5;
    p.limb(pts[i], pts[i + 1], i % 2 ? 1.1 : 1.9, i % 2 ? 1.9 : 1.1, run ? flat(WHITE) : i % 2 ? A.silver : A.gold);
  }
  p.end(A.ink);
  // The band, seen from a bit above
  for (const [y, k, c] of [[76, 7, A.gold], [86, 7, A.silver]] as Array<[number, number, Ramp]>) for (let i = 0; i < 12; i++) p.limb([14 + i * 5.83, y + Math.sin((i / 12) * Math.PI) * k], [14 + (i + 1) * 5.83, y + Math.sin(((i + 1) / 12) * Math.PI) * k], 1.6, 1.6, c);
  p.end(A.ink);
  for (let i = 0; i < 5; i++) {
    const [tip, on] = [pts[1 + i * 2], wrap(n + i, 4) === 0];
    patch(p, [add(tip, 0, -5 + (i === 2 ? 1 : 0)), add(tip, 4, 0), add(tip, 0, 5), add(tip, -4, 0)], on ? WHITE : A.cloth[1]);
    p.end(A.ink);
    const low: Pt = [20 + i * 14.5, 81 + Math.sin(((i + 0.5) / 5) * Math.PI) * 6.6];
    p.ball(low, on ? 3 : 2.2, on ? flat(A.scar[2]) : A.cloth);
    p.end(A.ink);
  }
}, A.ink);

const CROWNED_FX: FusionArt['fx'] = { edge: crownedEdge, echo: clawLaugh, second: kingThroat, best: pack, avatar: crownedAvatar, crest: crownedCrest };

// ------------------------------------------------ Effects of the second one

const B = paleOf({ skin: '#fff3d4', hair: '#3a1c42', primary: '#e0407c', secondary: '#dcbf8e', accent: '#d4ff3a', metal: '#f3ead0', boot: '#4f2b52', glow: '#e9ff9a' });
const LIME: Ramp = [hex('#5c8a1e'), B.eye, hex('#f6ffc4')];
/** The pack that he carries inside: all shadow, with the eyes and the teeth lit. */
const SHADE: Ramp = [hex('#36143a'), hex('#6a2450'), B.tip[1]];
const GHOST: Muzzle = { hide: SHADE, dark: [B.ink, hex('#36143a'), hex('#6a2450')], eye: B.eye, tooth: LIME[2], tongue: LIME, ink: B.ink };

/** The lion opens from one side, and the hyena from the other. */
const laughingEdge = drawn(5, 68, 68, (p, n) => {
  const cut = (side: 1 | -1, age: number, ramp: RGBA[]) => {
    if (age < 0) return;
    const [from, to, fat] = [[0, 0.5, 0.8], [0, 1, 1], [0.2, 1, 0.8], [0.55, 1, 0.5], [0.82, 1, 0.3]][age];
    for (const k of [-1, 0, 1]) {
      const at = (t: number): Pt => [34 + side * (23 - t * 40 + k * 10 + Math.sin(t * Math.PI) * 6), 7 + (k * side > 0 ? 5 : 1) + t * (50 - Math.abs(k) * 7)];
      for (const [layer, c] of ramp.entries()) {
        for (let i = 0; i <= 40; i++) {
          const t = from + ((to - from) * i) / 40;
          const w = (k ? 3.4 : 4.4) * fat * Math.sin(Math.PI * clamp(Math.pow(i / 40, 1.3), 0.02, 0.98)) * (1 - layer * 0.34);
          if (w > 0.45) p.ball(at(t), w, flat(c));
        }
      }
      p.end(B.ink);
    }
  };
  cut(1, n, [B.tip[0], B.tip[1], B.bone[2]]);
  cut(-1, n - 1, [LIME[0], LIME[1], WHITE]);
  // Teeth that somebody lost
  for (let i = 0; i < 5 && n > 0; i++) {
    const at = along([34, 33], 20 + i * 72, 10 + n * 4.6);
    p.limb(at, along(at, 20 + i * 72 + n * 50, 5), 1.9 - n * 0.2, 0.5, B.bone);
    p.end(B.ink);
  }
}, B.ink);

const SHADOW_BODY: Body = { legs: [11, 11], arms: [12, 12], legR: [4.6, 2.6, 2], armR: [3.6, 2.6, 2.4], torso: 18, waist: 4, chest: 8, shoulder: 5 };
const SHADOW_POSES: Pose[] = [
  { hip: [-6, 11], lean: 58, tilt: 6, footN: [-12, 0], footF: [4, 0], handN: [2, 18], handF: [12, 16] },
  { hip: [-8, 3], lean: 8, tilt: -20, footN: [-14, 0], footF: [4, 2], handN: [-14, -16], handF: [11, -14] },
  { hip: [0, 7], lean: 46, tilt: -6, footN: [-15, 0], footF: [10, 0], handN: [17, 13], handF: [21, 3] },
  { hip: [1, 8], lean: 52, tilt: -14, footN: [-15, 0], footF: [11, 0], handN: [9, 19], handF: [19, 12] },
  { hip: [-2, 11], lean: 40, tilt: -24, footN: [-13, 0], footF: [8, 0], handN: [4, 15], handF: [14, 13] },
];

/** The other king: a hyena of shadow that stands up behind the rival, and claws at the same time. */
const twoKings = drawn(5, 74, 78, (p, n) => {
  const b = solve({ ...STAND, ...SHADOW_POSES[n] } as FullPose, SHADOW_BODY, [26, 75], 1);
  const k = SHADOW_BODY;
  const fading = n === 0 || n === 4;
  const arm = (s: Pt, e: Pt, h: Pt, c: Ramp) => {
    p.limb(s, e, k.armR[0], k.armR[1], c);
    p.limb(e, h, k.armR[1], k.armR[2], c);
    p.end(B.ink);
    talons(p, e, h, 1, 9.5, 1.6, LIME);
  };
  const leg = (h: Pt, q: Pt, f: Pt, c: Ramp) => {
    p.limb(h, q, k.legR[0], k.legR[1], c);
    p.limb(q, f, k.legR[1], k.legR[2], c);
    p.limb(f, add(f, 4, 0.6), 2.2, 1.8, c);
    p.end(B.ink);
  };
  // It comes out of the smoke, and goes back to it
  const crest = angle(b.hip, b.neck);
  for (let i = 5; i >= 0; i--) {
    const at = lerp(add(b.neck, 6, -7), b.hip, i / 5);
    lock(p, at, crest + 84 + (i % 2) * 10, 15 + (i % 2) * 3 - i, 4, 22, i % 2 ? B.tip : [SHADE[0], SHADE[1], SHADE[1]]);
    p.end(B.ink);
  }
  arm(b.shoulderF, b.elbowF, b.handF, [SHADE[0], SHADE[0], SHADE[1]]);
  if (!fading) leg(b.hipF, b.kneeF, b.footF, [SHADE[0], SHADE[0], SHADE[1]]);
  if (!fading) leg(b.hipN, b.kneeN, b.footN, SHADE);
  p.trunk(b, k, () => SHADE);
  p.limb(b.neck, add(b.neck, 7, -4), 6.6, 5.4, SHADE);
  p.end(B.ink);
  if (fading) {
    for (let i = 0; i < 6; i++) lock(p, [8 + i * 7, 75], 90 + (i - 2.5) * (n ? 14 : -8), [15, 22, 27, 24, 19, 12][i] * (n ? 0.8 : 1), 4.8, i % 2 ? 26 : -26, i % 2 ? SHADE : [SHADE[0], SHADE[0], SHADE[1]]);
    p.end(B.ink);
  }
  hyena(p, add(b.neck, 13, -8), 0.43, SHADOW_POSES[n].tilt! + 6, [4, 24, 14, 8, 22][n], GHOST);
  arm(b.shoulderN, b.elbowN, b.handN, SHADE);
  if (n === 2) {
    for (const [r, c] of [[2.4, B.eye], [1.1, WHITE]] as Array<[number, RGBA]>) for (let i = 0; i < 14; i++) p.limb(along([30, 42], 100 - i * 9.4, 34), along([30, 42], 100 - (i + 1) * 9.4, 34), (r * i) / 14, (r * (i + 1)) / 14, flat(c));
    p.end(B.ink);
  }
}, B.ink, true);

/** Three of the pack jump out of the floor, one over the other, with the mouth first. */
const packLeap = drawn(5, 58, 78, (p, n) => {
  const up = [0.36, 0.86, 1, 0.94, 0.42][n];
  const open = [6, 30, 34, 8, 14][n];
  // The hole
  patch(p, Array.from({ length: 24 }, (_, i): Pt => [29 + Math.cos((i / 12) * Math.PI) * 25, 73 + Math.sin((i / 12) * Math.PI) * 3.4]), B.ink);
  p.end(B.tip[1]);
  for (const [x, high, lean, s, far] of [[15, 33, 97, 0.32, true], [41, 44, 90, 0.33, true], [27, 52, 94, 0.5, false]] as Array<[number, number, number, number, boolean]>) {
    const c = far ? ([SHADE[0], SHADE[0], SHADE[1]] as Ramp) : SHADE;
    const root: Pt = [x, 76];
    const nape = along(root, lean, high * up);
    for (let i = 3; i >= 0; i--) {
      lock(p, lerp(nape, root, i * 0.26), lean + 66 + (i % 2) * 14, (far ? 9 : 13) - i, far ? 3 : 4, 26, i % 2 ? B.tip : c);
      p.end(B.ink);
    }
    p.limb(root, nape, s * 17, s * 13, c);
    p.end(B.ink);
    hyena(p, add(nape, 1, -2), s, -lean + (far ? 26 : 16), open, GHOST);
    if (!far && n > 0 && n < 4) {
      const paw = along(lerp(root, nape, 0.52), 24, 15);
      p.limb(lerp(root, nape, 0.5), paw, 4, 2.6, c);
      p.end(B.ink);
      talons(p, lerp(root, nape, 0.4), paw, 0.9, 8.5, 1.7, LIME);
    }
  }
  // Pieces of the floor
  for (let i = 0; i < 6; i++) {
    const at = add([6 + i * 9.4, 73], 0, -Math.sin(((n + 0.6) / 5) * Math.PI) * (6 + (i % 3) * 6));
    p.limb(at, along(at, i * 50 + n * 30, 3.4), 2.4, 0.8, i % 2 ? B.bone : B.paw);
    p.end(B.ink);
  }
}, B.ink, true);

/** What falls is a laugh: a mane on fire, two eyes, and all the teeth, pointing down. */
const laughsLast = drawn(3, 66, 90, (p, n) => {
  const x = (s: number, v: number) => 33 + s * v;
  const beat = (i: number) => Math.sin((n / 3) * TAU + i * 1.9);
  for (const [k, c] of [B.mane[1], B.tip[0], B.tip[1]].entries()) {
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
      const at: Pt = [x(s, 19.6 - i * 4.2 - k * 0.6), 40 + i * 11];
      const deg = 90 - s * (4 + i * 5);
      lock(p, at, deg + beat(i + s) * 5, ([31, 38, 40, 34][i] + beat(i * 2 + s) * 3) * (1 - k * 0.27), 7 - k * 1.9, s * (i % 2 ? 14 : -10), flat(c));
    }
    // The point
    patch(p, round([[x(-1, 25 - k * 3), 46], [x(-1, 20 - k * 2.6), 64 - k], [x(-1, 9 - k * 2), 78 - k * 3], [33 + beat(1), 88 - k * 6], [x(1, 9 - k * 2), 78 - k * 3], [x(1, 20 - k * 2.6), 64 - k], [x(1, 25 - k * 3), 46], [x(1, 13), 50 + k * 2], [33, 55 + k * 2], [x(-1, 13), 50 + k * 2]]), c);
    p.end(k ? [B.mane[1], B.tip[0]][k - 1] : B.ink);
  }
  // The face
  for (const s of [-1, 1]) {
    patch(p, [[x(s, 3), 63], [x(s, 17), 53], [x(s, 16), 60], [x(s, 9), 65]], B.ink);
    patch(p, [[x(s, 6), 62], [x(s, 15), 55.6], [x(s, 14), 59.6], [x(s, 9), 63]], B.eye);
  }
  p.end(B.tip[0]);
  const open = [0, 2, 1][n];
  patch(p, round([[14, 62], [20, 69], [33, 71], [46, 69], [52, 62], [47, 73 + open], [39, 80 + open], [33, 82 + open], [27, 80 + open], [19, 73 + open]]), B.ink);
  for (let i = 0; i < 7; i++) {
    const at = 18.6 + i * 4.8;
    const mid = 1 - Math.abs(i - 3) / 3.6;
    p.limb([at, 67.4 + mid * 4], [at, 70 + mid * 5], 2, 0.5, flat(B.bone[2]));
    if (i < 6 && i > 0) p.limb([at + (i < 3 ? 2 : i > 3 ? -2 : 0), 73.5 + mid * 6 + open], [at + (i < 3 ? 2 : i > 3 ? -2 : 0), 71 + mid * 5 + open], 1.6, 0.5, flat(B.bone[1]));
  }
  p.end(B.ink);
}, B.ink);

/** The lion with the face of somebody else's joke. */
const laughingAvatar = drawn(4, 124, 114, (p, n) => {
  const beat = [0, 1, 2, 1][n];
  const sway = (i: number) => Math.sin((n / 4) * TAU + i * 1.6) * 4;
  // The mane on end, all around
  const c: Pt = [60, 56];
  for (const turn of [0, 1]) {
    const many = turn ? 15 : 17;
    for (let i = 0; i < many; i++) {
      const deg = -40 + ((i + turn * 0.5) * 260) / (many - 1);
      const [rx, ry] = turn ? [30, 28] : [35, 31];
      const at: Pt = [c[0] + Math.cos(deg * RAD) * rx, c[1] - Math.sin(deg * RAD) * ry];
      // As long as the canvas lets it
      const room = Math.min(Math.cos(deg * RAD) > 0 ? (119 - at[0]) / Math.cos(deg * RAD) : (at[0] - 4) / Math.max(0.01, -Math.cos(deg * RAD)), Math.sin(deg * RAD) > 0 ? (at[1] - 4) / Math.sin(deg * RAD) : 99);
      const long = Math.min(room, (turn ? 17 : 25) + (i % 2) * 4);
      lock(p, at, deg + sway(i), long, turn ? 7 : 7.6, deg > 90 ? 12 : -12, turn ? B.mane : i % 2 ? B.tip : [B.tip[0], B.tip[1], B.tip[1]]);
      p.end(B.ink);
    }
  }
  // Shoulders
  patch(p, round([[8, 111], [14, 97], [32, 90], [62, 92], [92, 90], [110, 98], [115, 111], [62, 112]]), B.fur[0]);
  patch(p, round([[54, 96], [92, 92], [108, 99], [112, 110], [60, 111]]), B.fur[1]);
  p.end(B.ink);
  for (let i = 0; i < 9; i++) {
    lock(p, [24 + i * 9.4, 88 + Math.sin((i / 8) * Math.PI) * 5], 236 + i * 8.5 + sway(i) * 0.4, 18, 7, 0, i % 2 ? B.mane : [B.mane[0], B.mane[1], B.mane[1]]);
    p.end(B.ink);
  }
  // Ears: round, those of the hyena
  for (const [x, y, r] of [[36, 24, 9.4], [82, 20, 8.2]]) {
    p.ball([x, y - beat * 0.5], r, B.fur);
    p.end(B.ink);
    p.ball([x + 1, y + 2 - beat * 0.5], r * 0.56, flat(B.spot));
    p.end(B.fur[0]);
  }
  const y = -beat * 0.6;
  const f = (pts: Pt[], col: RGBA) => patch(p, round(pts.map(([a, b]): Pt => [a, b + y])), col);
  // The jaw hangs under the face: he laughs with all of it
  const j = 4 + beat * 2.4;
  f([[32, 58], [38, 76 + j], [52, 88 + j], [72, 91 + j], [88, 86 + j], [98, 72 + j], [99, 58]], B.fur[0]);
  f([[50, 80 + j], [66, 83 + j], [84, 80 + j], [93, 72 + j], [86, 85 + j], [72, 90 + j], [56, 87 + j]], B.belly[1]);
  p.end(B.ink);
  f([[30, 40], [36, 26], [50, 17], [66, 15], [82, 19], [93, 29], [97, 44], [101, 56], [96, 66], [80, 72], [60, 74], [44, 70], [33, 58]], B.fur[1]);
  f([[30, 40], [36, 26], [44, 20], [41, 36], [40, 54], [46, 70], [33, 58]], B.fur[0]);
  f([[58, 19], [72, 18], [84, 24], [82, 30], [70, 26], [60, 27]], B.fur[2]);
  p.end(B.ink);
  // The mouth, from ear to ear
  f([[31, 48], [38, 60], [52, 68], [70, 70], [87, 67], [98, 58], [102, 48], [101, 62 + j * 0.5], [94, 74 + j], [82, 81 + j], [68, 83 + j], [52, 80 + j], [40, 71 + j], [33, 59 + j * 0.4]], B.ink);
  f([[52, 76 + j * 0.6], [68, 72 + j * 0.4], [84, 75 + j * 0.6], [78, 80 + j], [66, 81 + j], [56, 79 + j]], B.tip[0]);
  p.end(B.ink);
  // On top the teeth of a lion, and below those of a hyena
  const smile = (t: number): Pt => [33.5 + t * 67, 51 + Math.sin(t * Math.PI) * 18 + y];
  const under = (t: number): Pt => [37 + t * 60, 61 + Math.sin(t * Math.PI) * 18.6 + j * (0.5 + Math.sin(t * Math.PI) * 0.5) + y];
  for (let i = 0; i < 9; i++) {
    const t = (i + 1) / 10;
    const mid = Math.sin(t * Math.PI);
    const b = under((i + 0.9) / 9.8);
    p.limb(b, add(b, (4 - i) * 0.5, -3 - mid * 5), 2.4 + mid * 0.6, 0.6, flat(B.bone[1]));
    p.end(B.ink);
  }
  for (let i = 0; i < 10; i++) {
    const t = (i + 0.6) / 10.2;
    const mid = Math.sin(t * Math.PI);
    const big = i === 2 || i === 7;
    const a = add(smile(t), 0, 1);
    const tip = add(a, (4.5 - i) * 0.6, big ? 14 : 3 + mid * 4.5);
    patch(p, [add(a, -3.4, -2), add(a, 3.2, -2), add(tip, 0.8, 0), add(tip, -0.6, 0)], B.bone[2]);
    patch(p, [add(a, -3.4, -2), add(a, -1.2, -2), add(tip, -0.6, 0)], B.bone[0]);
    p.end(B.ink);
  }
  // Muzzle and nose
  f([[50, 56], [56, 47], [68, 44], [84, 44], [95, 49], [99, 57], [92, 64], [80, 66], [74, 62], [66, 68], [54, 65]], B.belly[1]);
  f([[50, 56], [55, 50], [58, 60], [66, 68], [54, 65]], B.belly[0]);
  p.end(B.fur[0]);
  f([[66, 45], [78, 41], [90, 44], [89, 50], [80, 56], [76, 56], [68, 51]], B.ink);
  p.limb([72, 45.6 + y], [79, 44 + y], 1.3, 1, flat(B.spot));
  p.limb([78, 55 + y], [76, 63 + y], 1, 0.8, flat(B.ink));
  p.end(B.belly[0]);
  for (const [a, b] of [[56, 58], [60, 62], [62, 56], [90, 57], [87, 61]]) p.ball([a, b + y], 0.8, flat(B.spot));
  p.end(B.belly[1]);
  // Eyes
  f([[42, 34], [52, 31], [64, 40], [62, 46], [52, 47], [44, 42]], B.ink);
  f([[76, 40], [87, 30], [95, 32], [95, 40], [88, 45], [79, 45]], B.ink);
  f([[47, 38], [53, 36.4], [60.6, 41], [57, 44], [51, 43.6]], B.eye);
  f([[80, 41], [87, 35.6], [93, 36], [91, 40.4], [86, 43]], B.eye);
  p.limb([54.6, 38.6 + y], [54.6, 42.4 + y], 1.2, 1, flat(B.ink));
  p.limb([87, 37 + y], [86.6, 41 + y], 1.1, 0.9, flat(B.ink));
  p.end(B.fur[0]);
  p.limb([39, 32 + y], [63, 38 + y], 2.8, 2.2, B.mane);
  p.limb([75, 38 + y], [95, 27 + y], 2, 2.6, B.mane);
  p.end(B.ink);
  for (const [a, b, r] of [[50, 24, 2.4], [58, 28, 1.7], [66, 22, 2.2], [76, 26, 1.8], [84, 23, 1.6], [37, 44, 2], [40, 53, 1.6], [71, 32, 1.4]]) p.limb([a, b + y], [a + 1.4, b + 0.8 + y], r, r * 0.8, flat(B.spot));
  p.end(B.fur[0]);
  // The collar, and one of the pack on each shoulder
  const ring = (t: number): Pt => [26 + t * 74, 96 + Math.sin(t * Math.PI) * 6];
  for (let i = 0; i < 7; i++) {
    const at = ring((i + 0.5) / 7);
    p.limb(at, add(at, (i - 3) * 1.2, i % 2 ? 8 : 9.6), 3.4, 0.6, B.bone);
    p.end(B.ink);
  }
  for (let i = 0; i < 7; i++) p.limb(ring(i / 7), ring((i + 1) / 7), 3, 3, B.bone);
  p.end(B.ink);
  relic(p, [101, 103], 32, 1.15, 1, 8 + beat * 5, dark(B.bone), B.ink);
  relic(p, [25, 104], 140, 1.6, -1, 8 + beat * 6, B.bone, B.ink);
}, B.ink);

/** Whoever stands before him is already inside: two jaws around his back, that close when he laughs. */
const laughingCrest = drawn(4, 98, 98, (p, n) => {
  const open = [0, 2, 4, 2][n];
  const c: Pt = [49, 49];
  for (const s of [1, -1]) {
    const at = (deg: number, r: number): Pt => [c[0] + Math.cos(deg * RAD) * r, c[1] - s * (Math.sin(deg * RAD) * (r - 5) + open)];
    for (let i = 0; i < 12; i++) {
      const [a, b] = [8 + i * 13.67, 8 + (i + 1) * 13.67];
      const wide = (d: number) => 1.6 + Math.sin(d * RAD) * 1.8;
      p.limb(at(a, 44), at(b, 44), wide(a), wide(b), s > 0 ? B.bone : [B.bone[0], B.bone[0], B.bone[1]]);
    }
    p.end(B.ink);
    for (let i = 0; i < 12; i++) p.limb(at(14 + i * 12.7, 40.6), at(14 + (i + 1) * 12.7, 40.6), 1.1, 1.1, flat(B.tip[i % 2 ? 0 : 1]));
    p.end(B.ink);
    for (let i = 0; i < 9; i++) {
      const deg = 18 + i * 18;
      const big = i === 2 || i === 6;
      p.limb(at(deg, 39), at(deg + (90 - deg) * 0.08, big ? 25 : 32), big ? 3 : 2.3, 0.5, wrap(i + n, 4) === 0 ? flat(LIME[1]) : B.bone);
      p.end(B.ink);
    }
  }
  // The joints
  for (const s of [-1, 1]) {
    p.ball(add(c, s * 43, 0), 3.4, B.bone);
    p.ball(add(c, s * 43, 0), 1.4, flat(B.tip[1]));
    p.end(B.ink);
  }
}, B.ink);

const LAUGHING_FX: FusionArt['fx'] = { edge: laughingEdge, echo: twoKings, second: packLeap, best: laughsLast, avatar: laughingAvatar, crest: laughingCrest };

export const zarek: [FusionArt, FusionArt] = [
  {
    colors: [
      { skin: '#6f6386', hair: '#dfe6f8', primary: '#b81d43', secondary: '#33284d', accent: '#ff8a1e', metal: '#f5b62c', boot: '#1d1233', glow: '#ffe88a' },
      { skin: '#c9b8a0', hair: '#2d3b52', primary: '#0f8f86', secondary: '#5a3a30', accent: '#23e0ff', metal: '#d9753a', boot: '#2b1620', glow: '#d8fdff' },
    ],
    aura: [['#c3cdea', '#ffb52e'], ['#d9753a', '#5cf0ff']],
    line: ['#1d1233', '#2b1620'],
    tones: CROWNED,
    kit: crownedKit,
    head: {
      calm: HYENA_HEAD,
      shout: {
        22: '..qqjJSssssskkwwwkwwkddddddkkk',
        23: '.jjqqJSsdsssdkkwwwkwwwkwwwkwwk',
        24: 'jjjqqJSSsssssskkrwkrwkrwkrwkrk',
        25: '..jjqqJSSssdssskkrrrrrrrrrrrk.',
        26: '...jjqqJSSssssssdkkruuuuuurk..',
        27: '....jjqqJJSSsssssddkwrrwrrwk..',
        28: '.....jjjqqJJSSsssSDDkkwwkwwk..',
        29: '.......jjjqqJJSSSS..DDkkkkkk..',
      },
      hurt: {
        17: '.jjqjJSsdsssssstttttddddKKk...',
        18: '..jjqJSsssskkkkkkktttdddKKk...',
        19: '.qjjqJSsdskwwkkkkksdddddddk...',
      },
    },
    headAt: HYENA_AT,
    palette: (c) => {
      const m = lootOf(c);
      return { s: m.hide[1], S: m.hide[0], t: m.hide[2], d: m.paw[1], D: m.paw[0], K: m.ink, k: m.ink, j: m.silver[1], J: m.silver[0], q: m.gold[1], Q: m.gold[0], x: m.scar[1], y: m.scar[2], n: m.gold[2], m: m.gold[1], M: m.gold[0], p: m.cloth[2], P: m.cloth[0], e: m.scar[2], w: m.claw[2], u: m.cloth[1], r: mix(m.cloth[0], m.ink, 0.5) };
    },
    face: [54, 20],
    poses: {
      // It walks with its chest out, as if anybody had ever bowed
      stand: { hip: [-6, 4], lean: 34, tilt: -14, footN: [-14, 0], footF: [6, 0], handN: [0, 18], handF: [17, 8], wind: [8, -3] },
      light_a: { hip: [-7, 4], lean: 24, tilt: -6, footN: [-14, 0], footF: [5, 0], handN: [2, 16], handF: [-2, -4], wind: [6, -3] },
      light_c: { hip: [2, 6], lean: 44, tilt: -26, footN: [-17, 0], footF: [12, 0], handN: [-12, 11], handF: [26, 6], wind: [13, -1], arcs: [{ at: [14, 28], r: 25, from: 112, to: -26, thick: 5 }] },
      light2_c: { hip: [3, 4], lean: 34, tilt: -30, footN: [-16, 0], footF: [13, 0], handN: [24, -7], handF: [4, 13], face: 'shout', wind: [13, 2], arcs: [{ at: [13, 26], r: 27, from: -58, to: 84, thick: 6, color: '#ffb52e' }] },
      low_c: { hip: [0, 12], lean: 64, tilt: -38, footN: [-15, 0], footF: [9, 0], handN: [24, 18], handF: [12, 18], wind: [10, 3], arcs: [{ at: [13, 6], r: 27, from: 196, to: 350, thick: 5, flat: 0.28 }] },
      heavy_a: { hip: [-9, 1], lean: 4, tilt: -22, footN: [-16, 0], footF: [5, 3], handN: [-19, -12], handF: [14, 2], face: 'shout', wind: [2, -8] },
      heavy_c: { hip: [5, 8], lean: 60, tilt: -34, footN: [-18, 0], footF: [18, 0], handN: [22, 15], handF: [-16, 4], face: 'shout', wind: [16, -3], arcs: [{ at: [11, 26], r: 37, from: 142, to: -36, thick: 8 }, { at: [12, 25], r: 28, from: 126, to: -40, thick: 4, color: '#ffb52e' }] },
      sweep_c: { hip: [-2, 13], lean: 66, tilt: -36, footN: [-17, 0], footF: [8, 0], handN: [25, 16], handF: [-14, 13], face: 'shout', wind: [9, 7], arcs: [{ at: [6, 5], r: 40, from: 196, to: 352, thick: 8, flat: 0.22 }] },
      air_light_c: { hip: [0, -1], lean: 46, tilt: -26, footN: [-15, 8], footF: [2, 14], handN: [-10, 9], handF: [24, 11], wind: [8, 6] },
      air_heavy_c: { hip: [0, -1], lean: 66, tilt: -34, footN: [-17, 14], footF: [-6, 17], handN: [18, 19], handF: [25, 9], face: 'shout', wind: [9, 9], arcs: [{ at: [10, 20], r: 33, from: 116, to: -50, thick: 8 }] },
      // It holds its belly, and throws the laugh with the back of the hand
      special_a: { hip: [-9, 5], lean: 34, tilt: 6, footN: [-15, 0], footF: [4, 0], handN: [6, 12], handF: [3, 13], wind: [3, -6] },
      special_c: { hip: [3, 4], lean: 26, tilt: -34, footN: [-17, 0], footF: [15, 0], handN: [-16, 6], handF: [25, -7], face: 'shout', wind: [15, -3], arcs: [{ at: [13, 29], r: 31, from: -40, to: 88, thick: 8, color: '#ffb52e' }] },
      special_d: { hip: [4, 6], lean: 46, tilt: -26, footN: [-17, 0], footF: [16, 0], handN: [25, 6], handF: [-8, 2], face: 'shout', wind: [15, 0], arcs: [{ at: [13, 28], r: 32, from: 126, to: -40, thick: 8 }] },
      // The voice is not its own: it has to hold the floor to let it out
      skill_a: { hip: [-9, 8], lean: 28, tilt: -34, footN: [-16, 0], footF: [3, 0], handN: [-10, 14], handF: [14, 13], wind: [2, -6] },
      skill_c: { hip: [2, 11], lean: 66, tilt: -48, footN: [-18, 0], footF: [11, 0], handN: [13, 13], handF: [24, 9], face: 'shout', wind: [17, 4] },
      // It counts the rival, whistles, and the pack comes
      super_a: { hip: [-8, 2], lean: 6, tilt: -38, footN: [-15, 0], footF: [7, 0], handN: [4, 10], handF: [10, 9], face: 'shout', wind: [2, -13] },
      super_b: { hip: [2, 4], lean: 30, tilt: -24, footN: [-17, 0], footF: [14, 0], handN: [-19, -5], handF: [26, -2], face: 'shout', wind: [15, -4], arcs: [{ at: [10, 30], r: 34, from: 118, to: -12, thick: 8 }] },
      super_c: { hip: [4, 7], lean: 46, tilt: -32, footN: [-17, 0], footF: [16, 0], handN: [26, 2], handF: [-14, 7], face: 'shout', wind: [16, 3], arcs: [{ at: [10, 26], r: 34, from: -52, to: 78, thick: 8, color: '#ffb52e' }] },
      super_d: { hip: [5, 9], lean: 70, tilt: -50, footN: [-21, 4], footF: [17, 0], handN: [25, 8], handF: [23, 18], face: 'shout', wind: [18, -4], arcs: [{ at: [8, 26], r: 44, from: 172, to: -46, thick: 12 }, { at: [8, 26], r: 32, from: 150, to: -40, thick: 5, color: '#ffb52e' }] },
      sky_a: { hip: [-2, -2], lean: 14, tilt: -30, footN: [-12, 9], footF: [5, 15], handN: [-19, -10], handF: [17, -14], face: 'shout', wind: [3, -10] },
      sky_c: { hip: [0, 0], lean: 80, tilt: -40, footN: [-18, 15], footF: [-11, 19], handN: [16, 22], handF: [25, 14], face: 'shout', wind: [7, 12], arcs: [{ at: [12, 18], r: 33, from: 116, to: -48, thick: 9 }] },
      power_b: { hip: [-6, 2], lean: 2, tilt: -40, footN: [-17, 0], footF: [11, 0], handN: [-22, 0], handF: [22, -8], face: 'shout', wind: [0, -17] },
      // It straightens the crown, that will fall again
      win_b: { hip: [-7, 2], lean: 12, tilt: -10, footN: [-14, 0], footF: [5, 0], handN: [13, -19], handF: [19, 7], wind: [5, -3] },
    },
    fx: CROWNED_FX,
  },
  {
    colors: [
      { skin: '#fff3d4', hair: '#3a1c42', primary: '#e0407c', secondary: '#dcbf8e', accent: '#d4ff3a', metal: '#f3ead0', boot: '#4f2b52', glow: '#e9ff9a' },
      { skin: '#e6f4ff', hair: '#7a1428', primary: '#ff5a2e', secondary: '#7fa3b8', accent: '#ffe14d', metal: '#fff1dc', boot: '#263a5c', glow: '#fff0a0' },
    ],
    aura: [['#e0407c', '#d4ff3a'], ['#ff5a2e', '#ffe98a']],
    line: ['#1a0b24', '#2a0814'],
    tones: LAUGHING,
    kit: laughingKit,
    head: LION_HEAD,
    headAt: [5, 3],
    palette: (c) => {
      const m = paleOf(c);
      return { s: m.fur[1], S: m.fur[0], t: m.belly[1], d: m.spot, h: m.mane[1], H: m.mane[0], i: m.mane[2], j: m.tip[1], k: m.ink, e: m.eye, b: m.bone[2], u: m.tip[1], r: mix(m.tip[0], m.ink, 0.45) };
    },
    face: [18, 32],
    poses: {
      // The shoulders never stay still: he is about to laugh
      stand: { hip: [-1, 2], lean: 14, tilt: -4, footN: [-12, 0], footF: [10, 0], handN: [-7, 13], handF: [17, 7], wind: [8, -5] },
      light_c: { hip: [5, 4], lean: 26, tilt: -10, footF: [16, 0], footN: [-13, 0], handN: [-9, 9], handF: [20, 0], wind: [12, -2], arcs: [{ at: [13, 28], r: 21, from: 112, to: -40, thick: 5 }] },
      light2_c: { hip: [7, 4], lean: 30, tilt: -18, footF: [17, 0], footN: [-13, 0], handN: [19, -1], handF: [4, 11], face: 'shout', wind: [13, -1], arcs: [{ at: [13, 28], r: 23, from: -72, to: 74, thick: 6, color: '#ff5a96' }] },
      low_c: { hip: [2, 12], lean: 44, tilt: -20, footF: [14, 0], footN: [-13, 0], handN: [2, 10], handF: [20, 9], wind: [9, 4], arcs: [{ at: [10, 7], r: 27, from: 198, to: 350, thick: 5, flat: 0.28 }] },
      heavy_a: { hip: [-6, 2], lean: -14, tilt: -14, footN: [-14, 0], footF: [8, 3], handN: [-16, -11], handF: [12, 5], face: 'shout', wind: [2, -9] },
      heavy_c: { hip: [9, 7], lean: 44, tilt: -20, footF: [19, 0], footN: [-15, 0], handN: [18, 12], handF: [-13, 6], face: 'shout', wind: [16, -2], arcs: [{ at: [9, 28], r: 37, from: 136, to: -44, thick: 8 }, { at: [9, 28], r: 27, from: 126, to: -44, thick: 5, color: '#ff5a96' }] },
      sweep_c: { hip: [2, 13], lean: 50, tilt: -26, footF: [14, 0], footN: [-15, 0], handN: [19, 13], handF: [-12, 10], face: 'shout', wind: [8, 7], arcs: [{ at: [4, 6], r: 40, from: 198, to: 352, thick: 8, flat: 0.23 }] },
      air_light_c: { hip: [2, -1], lean: 26, tilt: -12, footN: [-10, 9], footF: [4, 13], handN: [-10, 7], handF: [20, 7], wind: [7, 7] },
      air_heavy_c: { hip: [3, 0], lean: 46, tilt: -20, footN: [-13, 12], footF: [-1, 15], handN: [15, 14], handF: [19, 5], face: 'shout', wind: [8, 11], arcs: [{ at: [8, 22], r: 35, from: 112, to: -50, thick: 9 }] },
      // Both arms open, and both close: from the other side somebody does the same
      special_a: { hip: [-6, 5], lean: 6, tilt: -22, footN: [-15, 0], footF: [7, 0], handN: [-18, -4], handF: [18, -8], face: 'shout', wind: [3, -9] },
      special_c: { hip: [8, 8], lean: 48, tilt: -26, footF: [19, 0], footN: [-16, 0], handN: [19, 11], handF: [17, -2], face: 'shout', wind: [16, 1], arcs: [{ at: [11, 28], r: 35, from: 132, to: -44, thick: 8 }, { at: [11, 24], r: 28, from: -80, to: 60, thick: 6, color: '#ff5a96' }] },
      // Down on all fours: he calls those that are under the floor
      skill_a: { hip: [-5, 7], lean: 18, tilt: -26, footN: [-14, 0], footF: [6, 0], handN: [-12, -9], handF: [9, -13], face: 'shout', wind: [3, -8] },
      skill_c: { hip: [2, 13], lean: 62, tilt: -46, footF: [12, 0], footN: [-17, 0], handN: [11, 10], handF: [19, 6], face: 'shout', wind: [6, -13] },
      // He laughs at the sky, comes down upon the rival, and stands up laughing
      super_a: { hip: [-3, 12], lean: 34, tilt: -52, footN: [-14, 0], footF: [9, 0], handN: [-8, 9], handF: [16, 6], face: 'shout', wind: [2, -12] },
      super_b: { hip: [2, -14], lean: 74, tilt: -20, footN: [-17, 26], footF: [-9, 33], handN: [12, 18], handF: [19, 11], face: 'shout', wind: [8, 14] },
      super_c: { hip: [3, 13], lean: 58, tilt: -32, footN: [-17, 0], footF: [15, 0], handN: [18, 9], handF: [-17, 1], face: 'shout', wind: [5, -14], arcs: [{ at: [8, 20], r: 36, from: 118, to: -44, thick: 9 }] },
      super_d: { hip: [4, 5], lean: 2, tilt: -46, footN: [-16, 0], footF: [17, 0], handN: [-19, -3], handF: [19, -7], face: 'shout', wind: [4, -17], arcs: [{ at: [2, 14], r: 48, from: 192, to: 356, thick: 9, flat: 0.26 }, { at: [2, 30], r: 46, from: 20, to: 160, thick: 8, color: '#ff5a96' }] },
      sky_a: { hip: [0, -3], lean: 6, tilt: -16, footN: [-9, 12], footF: [5, 17], handN: [-16, -10], handF: [14, -15], face: 'shout', wind: [4, -10] },
      sky_c: { hip: [2, -4], lean: 76, tilt: -44, footN: [-18, 19], footF: [-11, 25], handN: [12, 19], handF: [20, 10], face: 'shout', wind: [9, 13], arcs: [{ at: [12, 16], r: 31, from: 112, to: -48, thick: 9 }] },
      power_b: { hip: [-1, 0], lean: -10, tilt: -30, footN: [-15, 0], footF: [13, 0], handN: [-20, 1], handF: [20, -6], face: 'shout', wind: [1, -17] },
      // A hand on the belly, and the other one points at who is on the floor
      win_b: { hip: [-3, 3], lean: 2, tilt: -28, footN: [-13, 0], footF: [9, 0], handN: [5, 13], handF: [21, 5], face: 'shout', wind: [7, -9] },
    },
    fx: LAUGHING_FX,
  },
];
