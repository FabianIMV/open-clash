// ============================================================================
// The two fusions of Oriel.
//   Silver Mantis (the inverse form commands): the mantis polished until it is a
//   mirror. In the middle of its head hangs the porcelain face of the lady, and
//   behind its back works a second pair of scythes, made only of light.
//   Queen of Black Glass (the awakened form commands): the lady with half of her
//   face eaten by the mantis, a crown of black spires, a gown of splinters, and two
//   forearms of a mantis folded on her back.
// ============================================================================

import { type Book, type FusionArt, type FxArt } from '../art';
import { along, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, type RGBA } from '../pixels';
import { ramp, RigPainter, solve, STAND, type Body, type Bones, type FullPose, type Pt, type Ramp } from '../rig';

// ------------------------------------------------------------- shared tools

/** What a splinter is made of, from its line to its light. `tooth`: the color of its thorns. */
interface Glass {
  ink: RGBA;
  deep: RGBA;
  mid: RGBA;
  pale: RGBA;
  white: RGBA;
  tooth: RGBA;
}

const flat = (c: RGBA): Ramp => [c, c, c];
const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;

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

/** A splinter from `a` to `b`: one side in the light, the other in the dark, and its edge. */
function shard(p: RigPainter, a: Pt, b: Pt, w: number, up: RGBA, low: RGBA, line: RGBA, edge?: RGBA, belly = 0.35): void {
  const deg = angle(a, b);
  const mid = lerp(a, b, belly);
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

/** The scythe of a mantis, 30 pixels long for `s` 1. `side` -1 turns its hook to the other side, and `fat` makes it wider. */
function blade(p: RigPainter, at: Pt, deg: number, s: number, g: Glass, side = 1, gleam = 7, fat = 1): void {
  const go = (x: number, y: number): Pt => along(along(at, deg, x * s), deg - 90 * side, y * s * fat);
  const back: Pt[] = [go(-3, -1.8), go(3, -5.2), go(11, -6.6), go(19, -4.2), go(27, 5)];
  const edge: Pt[] = [go(20, 1.8), go(11, -0.4), go(3, 1.5), go(-2, 2.4)];
  facet(p, [...back, ...edge], g.deep);
  facet(p, [back[1], back[2], go(11, -4), go(2.5, -2.6)], g.pale);
  facet(p, [back[2], back[3], back[4], go(19, -1.6), go(11, -4)], g.mid);
  // The world goes by in the mirror
  facet(p, [go(gleam, -5.6), go(gleam + 3, -5.8), go(gleam + 1.4, -0.8), go(gleam - 1, -0.6)], g.white);
  const way = [edge[3], edge[2], edge[1], edge[0], back[4]];
  for (let i = 0; i < 4; i++) p.limb(way[i], way[i + 1], 0.75 * s, 0.7 * s, flat(g.white));
  for (const x of [5, 9.5, 14]) p.limb(go(x, 0.8), go(x + 1.8, 4), 0.9 * s, 0.4 * s, flat(g.tooth));
  p.end(g.ink);
}

/** Directions of the elbow, of the forearm and of the scythe, and the side of the hook. */
type Arm = [elbow: number, fore: number, blade: number, side: number];

/** An arm of a mantis that comes out of a back. */
function raptor(p: RigPainter, b: Bones, root: Pt, arm: Arm, long: Pt, s: number, g: Glass, gleam?: number): void {
  const z = b.zoom;
  const elbow = along(root, b.turn(arm[0]), long[0] * z);
  const wrist = along(elbow, b.turn(arm[1]), long[1] * z);
  p.limb(root, elbow, 1.4 * z, 1.9 * z, [g.ink, g.deep, g.pale]);
  p.end(g.ink);
  for (const t of [0.35, 0.7]) {
    const q = lerp(elbow, wrist, t);
    p.limb(q, along(q, b.turn(arm[1] - 60 * arm[3]), 5 * z), 1.1 * z, 0.4 * z, flat(g.tooth));
  }
  p.limb(elbow, wrist, 2.5 * z, 1.7 * z, [g.deep, g.mid, g.pale]);
  p.end(g.ink);
  blade(p, wrist, b.turn(arm[2]), s * z, g, arm[3], gleam);
}

/** The prop of a pose brings two words: what the body does, and what the arms of the back do. */
const words = (pose: FullPose): [string, string] => {
  const [own, back = ''] = pose.prop.split('+');
  return [own, back];
};

/** An effect painted with the tools of the bodies, once for each frame. */
function drawn(frames: number, w: number, h: number, draw: (p: RigPainter, n: number) => void, standing = false): FxArt {
  const done: RigPainter[] = [];
  return {
    frames,
    w,
    h,
    standing,
    at: (n, x, y) => {
      if (!done[n]) draw((done[n] = new RigPainter(w, h)), n);
      const c = done[n].out.get(Math.floor(x + w / 2), Math.floor(y + h / 2));
      return c[3] ? c : null;
    },
  };
}

// ------------------------------------------------------------ Silver Mantis

const silverOf = (c: Colors): Glass => ({ ink: hex(c.secondary), deep: hex(c.primary), mid: hex(c.skin), pale: hex(c.hair), white: hex(c.metal), tooth: hex(c.accent) });
const lightOf = (c: Colors): Glass => {
  const [sun, ember, white] = [hex(c.glow), hex(c.accent), hex(c.metal)];
  return { ink: mix(ember, hex(c.secondary), 0.45), deep: ember, mid: sun, pale: mix(sun, white, 0.6), white, tooth: sun };
};

/** The arms of light: [far, near]. Without a blow, they are open like wings. */
const LIGHT: Record<string, [Arm, Arm]> = {
  '': [[128, 100, 168, -1], [158, 118, 192, -1]],
  cut: [[70, 24, 2, 1], [150, 100, 176, -1]],
  back: [[130, 100, 168, -1], [8, 18, -10, 1]],
  both: [[62, 30, 14, 1], [0, 6, -26, 1]],
  high: [[140, 112, 150, -1], [168, 140, 166, -1]],
  low: [[150, 108, 176, -1], [-10, -30, -8, 1]],
  star: [[42, 40, 8, 1], [146, 124, 160, -1]],
  dive: [[30, -6, -40, 1], [-4, -40, -66, 1]],
};

const FOLDED = -164;

function silverKit(c: Colors, lead: Kit): Kit {
  const g = silverOf(c);
  const sun = lightOf(c);
  const dim: Glass = { ...g, white: g.pale, pale: g.mid, mid: g.deep, deep: mix(g.deep, g.ink, 0.5) };
  const root = (b: Bones): Pt => lerp(b.hip, b.neck, 0.8);
  const own = (pose: FullPose): FullPose => ({ ...pose, prop: words(pose)[0] });
  const strikes = (pose: FullPose) => /back|both|low|dive/.test(words(pose)[1]);
  const light = (p: RigPainter, b: Bones, pose: FullPose, k: 0 | 1, ph = 0) => {
    if (Math.abs(pose.spin) > 60) return; // It goes out when the beast falls
    const [e, f, d, s] = (LIGHT[words(pose)[1]] ?? LIGHT[''])[k];
    const sway = Math.sin(ph + k) * 4;
    raptor(p, b, root(b), [e + sway * 0.5, f + sway, d + sway, s], [12, 11], k ? 0.92 : 0.84, sun);
  };
  return {
    ...lead,
    body: { ...lead.body, armR: [2.2, 2.5, 1.8], chest: 5.4 },
    behind: (p, b, pose, ph) => {
      lead.behind?.(p, b, own(pose), ph);
      light(p, b, pose, 0, ph);
      if (!strikes(pose)) light(p, b, pose, 1, ph);
    },
    over: (p, b, pose, ph) => lead.over?.(p, b, own(pose), ph),
    weapon: (p, b, pose) => blade(p, b.handF, angle(b.elbowF, b.handF) + (/near|guard/.test(words(pose)[0]) ? FOLDED : pose.weapon > 60 ? -12 : pose.weapon), b.zoom * 0.94, dim),
    front: (p, b, pose) => {
      blade(p, b.handN, angle(b.elbowN, b.handN) + (words(pose)[0] === 'far' ? FOLDED : pose.weapon + (words(pose)[0] === 'guard' ? 170 : 0)), b.zoom * 1.06, g);
      if (strikes(pose)) light(p, b, pose, 1);
    },
  };
}

/** Two mirrors for eyes, and the face of the lady hanging between them. */
const SILVER_HEAD = [
  '............w.............',
  '............wq............',
  '.w.........wqO.........w..',
  '.wq....w...wqo...w....wq..',
  '..wq...wq..wqo..wq...wqo..',
  '..wqO..wqO.wqo.wqO..wqo...',
  '...wqO..wqOwqoOwqo.wqo....',
  '.YY.wqO.wqOOYoOwqowqo.YY..',
  'YwwYkkqOOqkYyYkOqqOokYwwY.',
  'YwyyYYkkqqqkYkqqqOkkYYwyyY',
  'YyyyyyYYkmmmkmmmmokYyyyyyY',
  '.YykkyyyYkmmmmmmMkYyykkyT.',
  '.TyykkyyykmmmmmmMkyyykkyT.',
  '..TyyyyyykmkkmkkMkyyyyyT..',
  '...TTyyyTkmmkmmkMkTyyTTe..',
  '....eTTTekmymmymMkeTTee...',
  '......eeekmymmymMk.ee.....',
  '.........kmmmmmmMk........',
  '..........kmrrmMk.........',
  '..........qkmmMkO.........',
  '.........wq.kkk.qO........',
  '.........q..kok..O........',
  '............kok...........',
];

const SILVER: [Colors, Colors] = [
  { skin: '#9db6dc', hair: '#dbe8fa', primary: '#5a75a8', secondary: '#1b2547', accent: '#ff9a2e', metal: '#ffffff', boot: '#46608f', glow: '#ffd84a' },
  { skin: '#e2ae48', hair: '#ffeeb0', primary: '#9c6428', secondary: '#2e1622', accent: '#b43ce0', metal: '#ffffff', boot: '#7a4a24', glow: '#ff9af0' },
];

const silverPoses: Book = {
  // Low and wide, with one scythe already out
  stand: { hip: [-5, 9], lean: 15, tilt: 0, footN: [-18, 0], footF: [11, 0], handN: [15, 7], handF: [20, -5], weapon: FOLDED, prop: 'guard', wind: [9, -3] },
  light_a: { hip: [-5, 8], lean: 4, tilt: 4, footN: [-16, 0], footF: [9, 0], handN: [13, 6], handF: [6, -12], weapon: 50, prop: 'far+high' },
  light_c: { hip: [1, 8], lean: 22, tilt: -4, footN: [-15, 0], footF: [16, 0], handN: [12, 5], handF: [24, 1], weapon: -10, prop: 'far+cut', wind: [13, -2] },
  light2_c: { hip: [1, 9], lean: 22, tilt: -8, footN: [-15, 0], footF: [17, 0], handN: [23, 5], handF: [16, -5], weapon: 10, prop: 'near+back', face: 'shout', wind: [13, -1] },
  low_c: { hip: [0, 18], lean: 32, tilt: -12, footN: [-17, 0], footF: [13, 0], handN: [13, 2], handF: [22, 11], weapon: -8, prop: 'far+low', wind: [9, 4] },
  heavy_a: { hip: [-3, 9], lean: -10, tilt: 6, footN: [-17, 0], footF: [7, 0], handN: [-13, -13], handF: [17, 0], weapon: 88, prop: 'near+high', face: 'shout', wind: [3, -6] },
  heavy_c: { hip: [4, 11], lean: 32, tilt: -16, footN: [-16, 0], footF: [20, 0], handN: [20, 13], handF: [15, -4], weapon: -4, prop: 'near+both', face: 'shout', wind: [16, 0], arcs: [{ at: [12, 32], r: 42, from: 140, to: -14, thick: 6 }, { at: [12, 32], r: 34, from: 128, to: 0, thick: 3, color: '#ffffff' }] },
  sweep_c: { hip: [-4, 19], lean: 44, tilt: -22, footN: [-19, 0], footF: [12, 0], handN: [21, 14], handF: [13, -3], weapon: 2, prop: 'near+low', face: 'shout', wind: [9, 6], arcs: [{ at: [6, 5], r: 50, from: 205, to: 350, thick: 6, flat: 0.2 }] },
  air_light_c: { hip: [0, 1], lean: 30, tilt: -10, footN: [-12, 9], footF: [2, 12], handN: [14, 3], handF: [23, 8], weapon: -10, prop: 'far+cut', wind: [8, 7] },
  air_heavy_c: { hip: [-2, 3], lean: 46, tilt: -18, footN: [-15, 12], footF: [-4, 14], handN: [17, 16], handF: [22, 8], weapon: -14, prop: 'open+dive', face: 'shout', wind: [9, 11], arcs: [{ at: [8, 24], r: 38, from: 116, to: -44, thick: 6 }] },
  jump_fall: { hip: [-1, 4], lean: 4, tilt: 2, footN: [-12, 5], footF: [6, 9], handN: [-13, -4], handF: [18, -4], weapon: 70, wind: [5, 10], prop: 'open+star' },
  dash: { hip: [1, 11], lean: 48, tilt: -26, footN: [-20, 5], footF: [6, 1], handN: [14, 10], handF: [18, 4], weapon: FOLDED, wind: [15, 1] },
  throw_c: { hip: [0, 9], lean: 24, tilt: -6, footN: [-15, 0], footF: [14, 0], handN: [19, 3], handF: [20, -5], weapon: -10, prop: '+cut', face: 'shout', wind: [13, 0] },
  // It throws the double scythe with the whole body
  special_a: { hip: [-2, 10], lean: -8, tilt: 8, footN: [-18, 0], footF: [6, 0], handN: [-14, -10], handF: [14, -11], weapon: 84, face: 'shout', wind: [3, -6], prop: 'open+high' },
  special_c: { hip: [-1, 10], lean: 26, tilt: -12, footN: [-17, 1], footF: [19, 0], handN: [23, 3], handF: [2, -15], weapon: 26, prop: '+back', face: 'shout', wind: [16, 1], arcs: [{ at: [12, 32], r: 40, from: -30, to: 96, thick: 6 }] },
  special_d: { hip: [1, 9], lean: 20, tilt: -6, footN: [-16, 0], footF: [18, 0], handN: [20, -5], handF: [19, 3], weapon: 6, prop: 'near+star', wind: [14, -2] },
  skill_a: { hip: [-6, 14], lean: 20, tilt: -6, footN: [-18, 0], footF: [8, 0], handN: [15, 0], handF: [19, -5], weapon: FOLDED, prop: '+high', wind: [4, -7] },
  skill_c: { hip: [-1, 13], lean: 24, tilt: -14, footN: [-18, 0], footF: [16, 0], handN: [22, 8], handF: [23, -6], weapon: 2, prop: 'open+both', face: 'shout', wind: [15, 3] },
  sky_a: { hip: [0, 5], lean: -12, tilt: 2, footN: [-9, 8], footF: [6, 14], handN: [-14, -11], handF: [17, -8], weapon: 80, face: 'shout', wind: [3, -11], prop: 'open+high' },
  sky_c: { hip: [-4, 4], lean: 50, tilt: -28, footN: [-18, 14], footF: [-9, 17], handN: [16, 18], handF: [21, 12], weapon: -8, face: 'shout', wind: [6, 15], prop: 'open+dive', arcs: [{ at: [8, 22], r: 38, from: 120, to: -38, thick: 7 }] },
  // The four scythes open; then two and two; and the last one, with everything
  super_a: { hip: [-3, 10], lean: -6, tilt: 2, footN: [-19, 0], footF: [12, 0], handN: [-14, -9], handF: [18, -6], weapon: 70, face: 'shout', wind: [2, -13], prop: 'open+star' },
  super_b: { hip: [1, 10], lean: 26, tilt: -14, footN: [-18, 1], footF: [19, 0], handN: [22, 8], handF: [-2, -16], weapon: 0, face: 'shout', wind: [16, 1], prop: '+cut', arcs: [{ at: [10, 34], r: 44, from: 140, to: -16, thick: 6 }] },
  super_c: { hip: [0, 8], lean: 20, tilt: -6, footN: [-16, 0], footF: [18, 0], handN: [-8, -13], handF: [22, 0], weapon: 4, face: 'shout', wind: [16, 4], prop: '+back', arcs: [{ at: [10, 34], r: 44, from: -24, to: 128, thick: 6, color: '#ffffff' }] },
  super_d: { hip: [0, 14], lean: 40, tilt: -26, footN: [-20, 0], footF: [20, 0], handN: [19, 16], handF: [23, 5], weapon: 4, face: 'shout', wind: [17, -4], prop: 'open+both', arcs: [{ at: [8, 30], r: 50, from: 168, to: -22, thick: 10 }, { at: [8, 30], r: 38, from: 150, to: -10, thick: 4, color: '#ffffff' }] },
  power_b: { hip: [1, 7], lean: -8, tilt: -10, footN: [-16, 1], footF: [14, 1], handN: [-15, -8], handF: [18, -7], weapon: 70, face: 'shout', wind: [1, -18], prop: 'open+star' },
  // It looks at itself in its own scythe
  win_b: { hip: [-4, 5], lean: 2, tilt: 12, footN: [-15, 0], footF: [10, 0], handN: [23, 1], handF: [18, 4], weapon: 92, wind: [8, -5], prop: 'near' },
};

// ----------------------------------------------------- Queen of Black Glass

const blackOf = (c: Colors): Glass => ({ ink: hex(c.secondary), deep: hex(c.primary), mid: hex(c.boot), pale: hex(c.metal), white: hex(c.glow), tooth: hex(c.accent) });

/** The two forearms on her back: [far, near]. Without a blow they are folded, one at each side of the crown. */
const HOOKS: Record<string, [Arm, Arm]> = {
  '': [[20, 78, -66, 1], [163, 88, -116, -1]],
  jab: [[24, 20, -4, 1], [163, 92, -122, -1]],
  hook: [[24, 80, -62, 1], [14, 22, -16, 1]],
  low: [[24, 80, -62, 1], [10, -34, -12, 1]],
  lift: [[36, 74, 24, 1], [150, 108, 160, -1]],
  bite: [[40, 26, -30, 1], [-8, -10, 24, -1]],
  open: [[24, 58, 14, 1], [156, 116, 166, -1]],
  dive: [[10, -26, -62, 1], [150, 60, -30, 1]],
  fallen: [[-10, -74, -88, 1], [14, -84, -96, 1]],
};

function queenKit(c: Colors, lead: Kit): Kit {
  const g = blackOf(c);
  const dim: Glass = { ...g, pale: mix(g.pale, g.deep, 0.35), white: mix(g.white, g.pale, 0.4), tooth: mix(g.tooth, g.deep, 0.35) };
  const back = (b: Bones): Pt => lerp(b.hip, b.neck, 0.78);
  const claw = (p: RigPainter, b: Bones, pose: FullPose, k: 0 | 1, ph = 0) => {
    const [e, f, d, s] = (HOOKS[Math.abs(pose.spin) > 60 ? 'fallen' : words(pose)[1]] ?? HOOKS[''])[k];
    const sway = Math.sin(ph + k * 2) * 3;
    raptor(p, b, back(b), [e, f + sway * 0.6, d + sway, s], [18, 15], k ? 0.98 : 0.92, k ? g : dim);
  };
  const glass: Ramp = [g.ink, g.deep, g.pale];
  return {
    ...lead,
    body: { legs: [13, 13.5], arms: [9, 9.5], legR: [3.2, 2.4, 1.7], armR: [2.1, 1.9, 1.5], torso: 15.5, waist: 2.9, chest: 5.4, shoulder: 4 },
    upper: glass,
    fore: glass,
    thigh: glass,
    shin: glass,
    boot: [g.ink, g.mid, g.tooth],
    handR: 1.8,
    bootR: 1.8,
    // A corset of facets that meet in a line of light
    trunk: (u, v) => {
      if (Math.abs(v - 0.2) < 0.13) return flat(u > 0.3 ? g.tooth : g.deep);
      const k = Math.floor(u * 5 + Math.abs(v - 0.2) * 1.8);
      return flat(k % 3 === 0 ? g.mid : k % 3 === 1 ? g.deep : v > 0.2 ? g.pale : g.ink);
    },
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      claw(p, b, pose, 0, ph);
      lead.behind?.(p, b, pose, ph);
      // The train of the gown, that scratches the floor
      const low = Math.min(b.ground[1] - 2 * z, Math.max(b.footN[1], b.footF[1]) + 1 * z);
      for (const k of [1, 0]) {
        const to: Pt = [b.hip[0] - (14 + k * 14 + pose.wind[0] * 0.5) * z, low - (k * 8 + Math.sin(ph + k) * 1.2) * z];
        shard(p, [b.hip[0] - 1 * z, b.hip[1]], to, 5 * z, k % 2 ? g.pale : g.mid, k % 2 ? g.deep : g.ink, g.ink, k % 2 ? undefined : g.tooth, 0.6);
      }
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      // Panels of black glass, one over another, down to the ankles
      for (const [k, t, up] of [[0, 0, 0.8], [3, 1, 0.8], [1, 0.3, 1], [2, 0.7, 0.92]]) {
        const [knee, foot] = [lerp(b.kneeN, b.kneeF, t), lerp(b.footN, b.footF, t)];
        const to = lerp(knee, foot, up * 0.86);
        to[0] -= (pose.wind[0] * 0.2 - Math.sin(ph + k) * 0.6) * z;
        shard(p, [b.hip[0] + (k - 1.5) * 1.5 * z, b.hip[1] - 1 * z], to, (4.6 - k * 0.2) * z, k % 2 ? g.pale : g.mid, k % 2 ? g.mid : g.deep, g.ink, k % 2 ? g.tooth : undefined, 0.62);
      }
      const up = angle(b.hip, b.neck);
      p.limb(along(b.hip, up + 90, 3.6 * z), along(b.hip, up - 90, 4.2 * z), 1.5 * z, 1.5 * z, [g.mid, g.tooth, g.white]);
      p.end(g.ink);
      // A collar as high as the face
      const neck = lerp(b.hip, b.neck, 0.92);
      for (const [d, long] of [[76, 13], [50, 14], [-52, 12], [-80, 10]]) shard(p, neck, along(neck, up + d, long * z), 2.8 * z, d > 0 ? g.pale : g.mid, g.deep, g.ink, d === 50 ? g.tooth : undefined, 0.5);
    },
    weapon: undefined,
    front: (p, b, pose) => {
      const z = b.zoom;
      shard(p, along(b.shoulderN, 20, 3 * z), along(b.shoulderN, b.turn(150), 9 * z), 3 * z, g.pale, g.deep, g.ink, undefined, 0.3);
      claw(p, b, pose, 1);
    },
  };
}

/** Half of the lady, half of the mantis, under a crown of spires. */
const QUEEN_HEAD = [
  '...........q............',
  '...........qO...........',
  '..q.......qOo......q....',
  '..qO......qOo.....qO....',
  '..qOo..q..qOok.q..qOo...',
  '...qOo.qO.qOok.qO.qOk...',
  '...qOokqOoqOtkoqOoqOok..',
  '....qOoqOoqtTtoqOoqOk...',
  '....qOooqOooteoqOoOok...',
  '....kqOOOoooooooOOOok...',
  '.....ktkktkktkktkktk....',
  '....hhhhhhhhhhhhhhhhh...',
  '...hhihhhhhhhhhhhhhhhh..',
  '..hhihhhhqqOohhhsshhhh..',
  '..hihhhhqqOookSssssshh..',
  '..hhhhHqqOooookssssssh..',
  '.hhhhHhOkTTTkokkkkskkk..',
  '.hhhhHhkTwTTTekkwksswk..',
  '.hhhHHhkTTTTeeksssssss..',
  '.hhhH.HkeTTeekksssssss..',
  '.HhhH..okeekookssssss...',
  '.HhhH...oooookSsrrrs....',
  '..HhH....ooookSssrss....',
  '..HhH.....oooksssss.....',
  '...HH......kkSsss.......',
  '...........kSSss........',
];

const QUEEN: [Colors, Colors] = [
  { skin: '#d9cfe0', hair: '#c9e8c4', primary: '#1b3036', secondary: '#0b1519', accent: '#9cf02a', metal: '#7fb8a8', boot: '#33565a', glow: '#eaffb0' },
  { skin: '#e8cdb4', hair: '#f0b04a', primary: '#2c2450', secondary: '#120c26', accent: '#ff5a3a', metal: '#9a8ee0', boot: '#4a3f86', glow: '#ffe2b0' },
];

const queenPoses: Book = {
  stand: { hip: [0, 0], lean: -4, tilt: 4, footN: [-6, 0], footF: [6, 0], handN: [-8, 9], handF: [11, 3], wind: [9, -8] },
  light_a: { hip: [1, 0], lean: -6, footN: [-7, 0], footF: [7, 0], handN: [-7, 9], handF: [7, -6], prop: '+lift' },
  // She points, and the claw goes
  light_c: { hip: [3, 1], lean: 8, footN: [-9, 0], footF: [11, 0], handN: [-8, 8], handF: [18, 1], prop: '+jab', wind: [13, -5] },
  light2_c: { hip: [2, 1], lean: 14, footN: [-10, 0], footF: [12, 0], handN: [16, 5], handF: [-3, 7], prop: '+hook', wind: [14, -4], arcs: [{ at: [10, 32], r: 32, from: 96, to: -20, thick: 5 }] },
  low_c: { hip: [0, 13], lean: 16, footN: [-11, 0], footF: [12, 0], handN: [13, 8], handF: [12, 1], prop: '+low', wind: [10, 1] },
  heavy_a: { hip: [-1, 1], lean: -16, tilt: 6, footN: [-11, 0], footF: [7, 0], handN: [-13, -7], handF: [8, -12], prop: '+lift', wind: [3, -10] },
  heavy_c: { hip: [1, 5], lean: 24, tilt: -6, footN: [-13, 0], footF: [17, 0], handN: [15, 8], handF: [17, -2], prop: '+bite', face: 'shout', wind: [16, -1], arcs: [{ at: [10, 32], r: 42, from: 128, to: 0, thick: 7 }, { at: [10, 26], r: 40, from: -44, to: 6, thick: 5 }] },
  sweep_c: { hip: [-2, 14], lean: 24, tilt: -8, footN: [-13, 0], footF: [12, 0], handN: [15, 10], handF: [-9, 4], prop: '+low', face: 'shout', wind: [12, 2], arcs: [{ at: [5, 5], r: 46, from: 200, to: 350, thick: 6, flat: 0.2 }] },
  air_light_c: { hip: [1, -1], lean: 16, footN: [-9, 8], footF: [3, 11], handN: [-8, 5], handF: [17, 5], prop: '+jab', wind: [7, 6] },
  air_heavy_c: { hip: [2, -1], lean: 30, tilt: -8, footN: [-11, 9], footF: [0, 13], handN: [14, 11], handF: [16, 4], prop: '+dive', face: 'shout', wind: [8, 11], arcs: [{ at: [6, 26], r: 40, from: 96, to: -42, thick: 7 }] },
  special_a: { hip: [1, 0], lean: -12, tilt: 4, footN: [-9, 0], footF: [7, 0], handN: [-12, -5], handF: [-5, -10], prop: '+open', wind: [4, -10] },
  special_c: { hip: [1, 2], lean: 18, footN: [-11, 0], footF: [14, 0], handN: [15, -4], handF: [18, 3], prop: '+jab', face: 'shout', wind: [16, -1], arcs: [{ at: [12, 34], r: 24, from: 130, to: -40, thick: 6 }] },
  // She lets the mirror fall
  skill_a: { hip: [1, 0], lean: -6, tilt: -4, footN: [-7, 0], footF: [7, 0], handN: [6, -9], handF: [12, -11], prop: '+lift', wind: [4, -12] },
  skill_c: { hip: [2, 6], lean: 22, tilt: 10, footN: [-11, 0], footF: [11, 0], handN: [12, 11], handF: [16, 9], wind: [8, -9], prop: '' },
  sky_a: { hip: [2, -4], lean: -12, footN: [-5, 8], footF: [5, 13], handN: [-12, -9], handF: [11, -12], prop: '+lift', face: 'shout', wind: [3, -13] },
  sky_c: { hip: [2, -1], lean: 34, tilt: -14, footN: [-13, 12], footF: [-4, 16], handN: [13, 13], handF: [17, 7], prop: '+dive', face: 'shout', wind: [4, 15], arcs: [{ at: [8, 24], r: 40, from: 104, to: -40, thick: 8 }] },
  // Arms open as wide as the two mirrors; and they close
  super_a: { hip: [2, -4], lean: -10, tilt: -4, footN: [-5, 3], footF: [6, 6], handN: [-17, -3], handF: [17, -6], prop: '+open', face: 'shout', wind: [2, -15] },
  super_b: { hip: [2, 0], lean: 4, footN: [-10, 0], footF: [11, 0], handN: [-14, -9], handF: [18, -3], prop: '+hook', face: 'shout', wind: [12, -9], arcs: [{ at: [6, 34], r: 42, from: 120, to: -10, thick: 7 }] },
  super_c: { hip: [2, 2], lean: 10, footN: [-10, 0], footF: [12, 0], handN: [17, 1], handF: [-4, -13], prop: '+bite', face: 'shout', wind: [14, -4], arcs: [{ at: [8, 30], r: 42, from: -50, to: 40, thick: 7 }] },
  super_d: { hip: [-1, 8], lean: 20, tilt: -10, footN: [-14, 0], footF: [14, 0], handN: [8, 2], handF: [12, 0], prop: '+bite', face: 'shout', wind: [7, -16], arcs: [{ at: [12, 32], r: 40, from: 100, to: 2, thick: 9 }, { at: [12, 32], r: 40, from: -100, to: -2, thick: 9 }] },
  power_b: { hip: [2, -4], lean: -8, tilt: -10, footN: [-6, 2], footF: [6, 4], handN: [-15, -8], handF: [15, -10], prop: '+open', face: 'shout', wind: [1, -18] },
  win_b: { hip: [0, 0], lean: -6, tilt: -6, footN: [-6, 0], footF: [6, 0], handN: [-8, 9], handF: [8, -9], wind: [10, -8], prop: '+lift'},
};

// ------------------------------------------------------------- the drawings

const S: Glass = silverOf(SILVER[0]);
const L: Glass = lightOf(SILVER[0]);
const B: Glass = blackOf(QUEEN[0]);
const MASK: [RGBA, RGBA, RGBA] = [hex('#fff3ec'), hex('#d8b4c0'), hex('#c8285a')];
const spin = (c: Pt, deg: number, x: number, y: number): Pt => along(along(c, deg, x), deg + 90, y);

/** A cut as a crescent, from `from` to `to` degrees around `at`. */
function crescent(p: RigPainter, at: Pt, r: number, from: number, to: number, thick: number, g: Glass): void {
  const n = 14;
  const out: Pt[] = [];
  const mid: Pt[] = [];
  const inn: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const deg = from + ((to - from) * i) / n;
    const w = thick * Math.sin(Math.PI * Math.pow(i / n, 1.3));
    out.push(along(at, deg, r));
    mid.push(along(at, deg, r - w * 0.4));
    inn.push(along(at, deg, r - w));
  }
  facet(p, [...out, ...inn.reverse()], g.white);
  facet(p, [...out, ...mid.reverse()], g.mid);
  for (const q of out) p.px(...q, g.deep);
  p.end(g.ink);
}

/** Splinters that leave a curve, smaller and farther in each frame. */
function crumbs(p: RigPainter, points: Pt[], from: Pt, far: number, long: number, g: Glass): void {
  points.forEach((q, i) => {
    const deg = angle(from, q);
    const at = along(q, deg, far * (0.5 + hash2(i, 3, 5)));
    shard(p, at, along(at, deg + (hash2(i, 7, 5) - 0.5) * 120, long * (0.6 + hash2(i, 9, 5) * 0.7)), long * 0.24, g.white, i % 2 ? g.mid : g.deep, g.ink);
  });
}

/** Silver: the cut and its reflection, one on each side of a mirror that is not there. */
const twoSides = drawn(5, 66, 66, (p, n) => {
  const c: Pt = [33, 33];
  if (n < 3) {
    const [a, b] = [[60, 176], [44, 196], [22, 178]][n];
    crescent(p, [36, 34], 29, 258 - b + 0, 258 - a + 0, [6, 10, 6][n], S);
    crescent(p, [30, 32], 29, 78 - b, 78 - a, [5, 9, 6][n], L);
  }
  if (n > 1) {
    const ring = (at: Pt, first: number) => [0, 1, 2, 3, 4].map((i) => along(at, first + i * 32, 22));
    crumbs(p, ring(c, 100), c, (n - 2) * 2, [6, 10, 6][n - 2], S);
    crumbs(p, ring(c, -80), c, (n - 2) * 2, [6, 10, 6][n - 2], L);
  }
});

/** A scythe and its reflection, joined by the handle. */
const doubleScythe = drawn(4, 46, 46, (p, n) => {
  const c: Pt = [22.5, 22.5];
  const deg = 20 - n * 90;
  for (const [k, g] of [[180, L], [0, S]] as Array<[number, Glass]>) blade(p, along(c, deg + k, 1), deg + k, 0.68, g, 1, 5 + n * 2, 1.45);
  p.ball(c, 3.2, [S.deep, S.pale, S.white]);
  p.end(S.ink);
  p.px(...c, L.mid);
});

const SMALL: Body = { legs: [10, 10.5], arms: [8.5, 9], legR: [2.4, 1.8, 1.2], armR: [1.8, 1.8, 1.4], torso: 15, waist: 2, chest: 4, shoulder: 2.4 };
const REFLECTED: FullPose[] = [
  { hip: [-3, 4], lean: -4, footN: [-10, 0], footF: [6, 0], handN: [-8, -9], handF: [9, -10], weapon: 50 },
  { hip: [-3, 4], lean: -8, footN: [-10, 0], footF: [6, 0], handN: [-9, -11], handF: [7, -13], weapon: 34 },
  { hip: [1, 6], lean: 26, footN: [-12, 0], footF: [11, 0], handN: [11, 6], handF: [12, -5], weapon: 4 },
  { hip: [1, 8], lean: 34, footN: [-12, 0], footF: [11, 0], handN: [11, 8], handF: [12, -1], weapon: 4 },
].map((q) => ({ ...STAND, ...q }) as FullPose);

/** The one on the other side of the mirror: the same beast, all of light, that strikes too. */
const reflection = drawn(5, 74, 76, (p, n) => {
  const b = solve(REFLECTED[Math.min(n, 3)], SMALL, [28, 74], 1);
  if (n === 4) {
    // It breaks where it stood
    for (const [i, [x, y]] of ([[20, 66], [31, 58], [26, 46], [38, 40], [29, 30], [42, 22], [50, 48], [56, 34], [16, 40], [40, 64]] as Pt[]).entries()) {
      shard(p, [x, y], along([x, y], 70 + hash2(i, 2, 8) * 220, 6 + hash2(i, 4, 8) * 6), 2.4, L.white, i % 2 ? L.mid : L.deep, L.ink);
    }
    return;
  }
  const tone: Ramp = n ? [L.deep, L.mid, L.white] : [L.deep, L.deep, L.mid];
  const g: Glass = n ? L : { ...L, white: L.pale, pale: L.mid, mid: L.deep };
  shard(p, b.hip, [b.hip[0] - 20, 70], 4.6, tone[1], tone[0], L.ink, tone[2], 0.55);
  for (const d of [196, 172]) shard(p, lerp(b.hip, b.neck, 0.7), along(lerp(b.hip, b.neck, 0.7), d, 19), 2.8, tone[2], tone[0], L.ink, undefined, 0.6);
  blade(p, b.handF, angle(b.elbowF, b.handF) + REFLECTED[n].weapon, 0.72, g);
  for (const [a, k, q, r] of [[b.hipF, b.kneeF, b.footF, 2.2], [b.hipN, b.kneeN, b.footN, 2.4], [b.shoulderF, b.elbowF, b.handF, 1.8]] as Array<[Pt, Pt, Pt, number]>) {
    p.limb(a, k, r, r * 0.8, tone);
    p.limb(k, q, r * 0.8, r * 0.5, tone);
    p.end(L.ink);
  }
  p.trunk(b, SMALL, () => tone);
  p.end(L.ink);
  // The same crown and the same eyes, with no face between them
  const top = along(b.neck, 90, 3);
  for (const [d, long] of [[128, 15], [108, 17], [90, 19], [72, 17], [52, 15]]) shard(p, along(top, 90, 3), along(along(top, 90, 3), d, long), 1.8, tone[2], tone[1], L.ink);
  facet(p, [along(top, 160, 8), along(top, 122, 10), along(top, 58, 10), along(top, 20, 8), along(top, -90, 6)], tone[1]);
  facet(p, [along(top, 58, 10), along(top, 20, 8), along(top, -90, 6), along(top, 90, 6)], tone[0]);
  p.end(L.ink);
  for (const s of [-1, 1]) p.limb([top[0] + s * 4, top[1] - 2], [top[0] + s * 7, top[1] - 5], 1.6, 2.4, flat(S.ink));
  p.end(L.ink);
  p.limb(b.shoulderN, b.elbowN, 1.9, 1.8, tone);
  p.limb(b.elbowN, b.handN, 1.8, 1.4, tone);
  p.end(L.ink);
  blade(p, b.handN, angle(b.elbowN, b.handN) + REFLECTED[n].weapon, 0.82, g);
}, true);

/** One of the thousand: the edge of a scythe that flies, and behind it the light of where it was. */
const flying = drawn(4, 54, 50, (p, n) => {
  const turn = [6, 0, -6, 0][n];
  crescent(p, [8 - (n % 2) * 2, 24.5], 16, -66 - turn, 66 - turn, 5, { ...L, white: L.mid, mid: L.deep });
  crescent(p, [17 - (n % 2), 24.5], 19, -72 - turn * 0.5, 72 - turn * 0.5, 7, L);
  const at: Pt = [28, 24.5];
  const ring = (r: number, thick: number, a: number, b: number): Pt[] =>
    Array.from({ length: 13 }, (_, i) => a + ((b - a) * i) / 12).map((d) => along(at, d + turn, r - thick * Math.pow(Math.cos((d / 84) * (Math.PI / 2)), 0.8)));
  const slab = (r: number, t0: number, t1: number, a: number, b: number, c: RGBA) => facet(p, [...ring(r, t0, a, b), ...ring(r, t1, a, b).reverse()], c);
  slab(21, 0, 12, -83, 83, S.deep);
  slab(21, 0, 12, 4, 83, S.mid);
  slab(21, 1, 6, 4, 83, S.pale);
  slab(21, 1, 5, -83, 0, S.mid);
  // The world goes by in it, from the top to the bottom
  const gleam = 48 - n * 28;
  slab(21, 0, 12, gleam, gleam + 13, S.white);
  const rim = ring(21, 0, -83, 83);
  for (let i = 0; i < 12; i++) p.limb(rim[i], rim[i + 1], 0.9, 0.9, flat(S.white));
  p.end(S.ink);
});

/** The bust ends as what broke it: in points. */
function broken(p: RigPainter, w: number, h: number, n: number, line: RGBA): void {
  for (let x = 0; x < w; x++) {
    const k = Math.floor(x / 9);
    const t = Math.abs((x / 9 - k) * 2 - 1);
    const y = Math.round(h - 4 - (1 - t) * (3 + hash2(k, 1, 13) * 7) - ((k + n) % 2));
    for (let v = y; v < h; v++) p.out.clear(x, v);
    for (const v of [y - 1, y - 2]) if (p.out.alpha(x, v)) p.out.set(x, v, line);
  }
}

/** An eye of a mantis, made of cells: a drop with its point towards `deg`. The light walks over it. */
function eye(p: RigPainter, at: Pt, deg: number, long: number, wide: number, n: number, g: Glass, look: Pt, rim = g.ink): void {
  const oval = (k: number): Pt[] => Array.from({ length: 12 }, (_, i) => spin(at, deg, Math.cos((i * Math.PI) / 6) * long * k, Math.sin((i * Math.PI) / 6) * wide * k * (1 - 0.42 * Math.cos((i * Math.PI) / 6))));
  facet(p, oval(1.14), rim);
  facet(p, oval(1), g.deep);
  facet(p, oval(0.86).map(([x, y]): Pt => [x, y - wide * 0.12]), g.mid);
  for (let i = -3; i <= 3; i++) {
    for (let j = -2; j <= 2; j++) {
      const q = spin(at, deg, (i + (j & 1) * 0.5) * long * 0.27, j * wide * 0.36);
      const u = Math.hypot(((i + (j & 1) * 0.5) * 0.27) / 0.8, (j * 0.36) / 0.8);
      if (u > 0.95 || Math.abs(j) > 2.2 - i * 0.5) continue;
      p.ball(q, 1, flat((i * 2 + j + n * 2 + 20) % 8 < 2 && j > 0 ? g.white : g.pale));
    }
  }
  // The sky, in the upper side
  facet(p, [spin(at, deg, long * 0.72, -wide * 0.18), spin(at, deg, long * 0.3, -wide * 0.52), spin(at, deg, -long * 0.2, -wide * 0.74), spin(at, deg, long * 0.1, -wide * 0.36)], g.white);
  p.limb([at[0] + look[0] - 1.5, at[1] + look[1] + 1], [at[0] + look[0] + 1.5, at[1] + look[1] - 1], 2.8, 2.6, flat(rim));
  p.ball([at[0] + look[0] + 2.6, at[1] + look[1] - 2.4], 1, flat(g.white));
  p.end(rim);
}

/** An arm of the big ones, with its thorns. */
function limb(p: RigPainter, way: [Pt, Pt, Pt], deg: number, s: number, side: number, g: Glass, gleam: number, fat = 1): void {
  const [root, elbow, wrist] = way;
  p.limb(root, elbow, 3.4, 4.6, [g.ink, g.deep, g.pale]);
  p.end(g.ink);
  for (const t of [0.25, 0.5, 0.75]) p.limb(lerp(elbow, wrist, t), along(lerp(elbow, wrist, t), angle(elbow, wrist) - side * 62, 11), 2, 0.5, flat(g.tooth));
  p.limb(elbow, wrist, 5.6, 3.6, [g.deep, g.mid, g.pale]);
  p.end(g.ink);
  blade(p, wrist, deg, s, g, side, gleam, fat);
}

/** Silver: the beast as big as a house, with the lady asleep in the middle of its head. */
const silverAvatar = drawn(4, 128, 116, (p, n) => {
  const breath = [0, 1, 2, 1][n];
  const up = (x: number, y: number, k = 1): Pt => [x, y - breath * k];
  // The scythes of light rise behind it, both with the hook forward
  limb(p, [[50, 100], [16, 88], up(12, 52, 2)], 80 - breath * 2, 1.55, 1, L, 3 + n * 4, 1.1);
  limb(p, [[74, 100], [106, 90], up(114, 56, 2)], 98 - breath * 2, 1.5, 1, L, 3 + n * 4, 1.1);
  // Shoulders of splinters, and the stalk of the body
  for (const [d, long] of [[190, 48], [168, 44], [-8, 46], [14, 42]]) shard(p, [62, 108], along([62, 108], d + (d > 90 ? -breath : breath), long), 9, d > 90 ? S.pale : S.mid, S.deep, S.ink, S.white, 0.45);
  facet(p, [[46, 115], up(54, 80), up(74, 80), [80, 115]], S.deep);
  facet(p, [[46, 115], up(54, 80), up(60, 80), [56, 115]], S.pale);
  facet(p, [[66, 115], up(66, 80), up(71, 80), [73, 115]], S.white);
  p.end(S.ink);
  for (const [d, long] of [[158, 28], [28, 30]]) shard(p, up(64, 90), along(up(64, 90), d, long), 6, S.white, S.mid, S.ink, L.mid, 0.5);
  // Antennas of light
  for (const [x0, x1, y1, x2, y2] of [[56, 44, 12, 30, 5], [74, 86, 8, 101, 6]]) {
    p.limb(up(x0, 32), up(x1, y1), 1.3, 1.1, flat(L.mid));
    p.limb(up(x1, y1), [x2, y2 + (n % 2) * 2], 1.1, 0.7, flat(L.white));
    p.end(L.ink);
  }
  // Crown: blades that lean back, and the tallest one in front
  const brow = up(66, 36);
  for (const [d, long, w] of [[160, 50, 5.4], [143, 47, 5.8], [24, 40, 5], [42, 38, 5.4], [125, 40, 6], [62, 34, 6], [105, 33, 6.4], [84, 33, 7]]) {
    shard(p, along(brow, d, 5), along(brow, d, long), w, S.white, (d + n * 40) % 80 < 30 ? S.pale : S.mid, S.ink, undefined, 0.42);
  }
  // The skull, that holds both eyes. It looks forward: the far one is narrower
  const skull: Pt[] = [up(28, 32), up(46, 27), up(66, 25), up(84, 29), up(94, 34), up(90, 52), up(82, 74), up(72, 86), up(58, 78), up(42, 60)];
  facet(p, skull, S.deep);
  facet(p, [skull[0], skull[1], skull[2], up(68, 40), up(46, 44)], S.pale);
  facet(p, [skull[2], skull[3], skull[4], up(84, 44), up(68, 40)], S.mid);
  facet(p, [skull[9], up(50, 58), up(66, 82), skull[8]], S.mid);
  p.end(S.ink);
  const cells: Glass = { ...L, pale: mix(L.mid, L.deep, 0.42) };
  for (const [x, y, deg, long, wide] of [[38, 49, 122, 20, 13], [93, 47, 60, 16, 9]]) {
    const socket = Array.from({ length: 10 }, (_, i) => spin(up(x, y), deg, Math.cos((i * Math.PI) / 5) * (long + 6), Math.sin((i * Math.PI) / 5) * (wide + 4) * (1 - 0.3 * Math.cos((i * Math.PI) / 5))));
    facet(p, socket, S.mid);
    facet(p, [socket[0], ...socket.slice(5)], S.pale);
    p.end(S.ink);
    eye(p, up(x, y), deg, long, wide, n, cells, [2, 3], S.ink);
  }
  // The face of the lady, of porcelain
  const face: Pt[] = [up(51, 42), up(60, 36), up(80, 37), up(85, 46), up(84, 53), up(89, 61), up(84, 64), up(83, 73), up(75, 82), up(67, 82), up(56, 72), up(51, 57)];
  facet(p, face, MASK[0]);
  facet(p, [face[2], face[3], face[4], face[5], face[6], up(80, 60), up(77, 46)], mix(MASK[0], MASK[1], 0.5));
  facet(p, [up(51, 57), up(56, 72), up(67, 82), up(75, 82), up(83, 73), up(74, 77), up(64, 72), up(56, 60)], MASK[1]);
  p.end(S.ink);
  // Closed eyes, and what comes out of them
  for (const [i, x, wide] of [[0, 63, 5.5], [1, 79, 3.6]]) {
    const lid: Pt[] = [up(x - wide, 52), up(x - wide * 0.4, 55), up(x + wide * 0.5, 55), up(x + wide, 52.6)];
    for (let k = 0; k < 3; k++) p.limb(lid[k], lid[k + 1], 0.9, 0.9, flat(S.ink));
    p.limb(up(x - wide, 47), up(x + wide * 0.8, 45.6), 0.9, 0.5, flat(S.mid));
    p.limb(up(x, 57), up(x - 0.6, 70 - i * 3), 0.6, 1, flat(L.mid));
    const drop = up(x - 0.4, 58 + ((n * 3 + i * 6) % 12));
    p.limb(drop, [drop[0], drop[1] + 2], 1.1, 1.5, flat(L.deep));
  }
  facet(p, [up(71, 72), up(75, 69.5), up(77, 70.4), up(79, 69.5), up(83, 71.4), up(77, 75.4)], MASK[2]);
  p.limb(up(72, 72), up(82, 71.6), 0.5, 0.5, flat(hex('#7a1030')));
  // Two cracks, with the light of the beast behind
  for (const [a, b, c, d] of [[56, 40, 60, 47], [60, 47, 57, 52], [67, 80, 69, 75]]) p.limb(up(a, b), up(c, d), 0.6, 0.6, flat(L.deep));
  facet(p, [up(68, 25), up(73, 32), up(69, 41), up(64, 32)], L.mid);
  facet(p, [up(68, 25), up(68, 34), up(64, 32)], n % 2 ? L.white : L.pale);
  p.end(S.ink);
  // Jaws, that open and close under the mask
  for (const s of [-1, 1]) {
    p.limb(up(73 + s * 11, 77), up(74 + s * (10 + breath), 87), 2.6, 2.2, [S.deep, S.pale, S.white]);
    p.limb(up(74 + s * (10 + breath), 87), up(74 + s * (3 + breath), 93), 2.2, 0.7, [S.deep, S.pale, S.white]);
    p.end(S.ink);
  }
  // And the mirror itself: the great scythe, across the chest
  limb(p, [[30, 116], [14, 106], [38, 99 - breath]], 8 + breath * 2, 2.36, 1, S, 2 + n * 4, 0.95);
  broken(p, 128, 116, n, S.ink);
});

/** A wheel of blades with nothing in the middle, half silver and half light. */
const silverCrest = drawn(4, 96, 96, (p, n) => {
  const c: Pt = [47.5, 47.5];
  for (let i = 0; i < 12; i++) {
    const deg = i * 30 + n * 15 * 1;
    const g = i % 2 ? L : S;
    const [a, b] = [along(c, deg, 27), along(c, deg + 26, i % 2 ? 38 : 45)];
    const belly = along(c, deg + 20, 31);
    const spine = along(c, deg + 6, 36);
    facet(p, [a, belly, b, spine], g.mid);
    facet(p, [a, lerp(belly, spine, 0.5), b, spine], g.white);
    p.end(g.ink);
  }
  for (let d = 0; d < 360; d += 4) if (d % 60 < 44) p.ball(along(c, d + n * 15, 26), 0.8, flat(d % 60 < 20 ? S.white : S.pale));
  p.end(S.ink);
});

const silverFx: FusionArt['fx'] = { edge: twoSides, echo: doubleScythe, second: reflection, best: flying, avatar: silverAvatar, crest: silverCrest };

/** Black glass: two hooks that close from above and from below, and leave splinters. */
const pinch = drawn(5, 66, 66, (p, n) => {
  if (n < 3) {
    const [a, b] = [[0.35, 0.7], [0, 1], [0.4, 1]][n];
    for (const s of [-1, 1]) {
      const Y = (y: number): number => 33 + s * y;
      const way = (t: number, off: number): Pt => [6 + t * 50 + off * 0.3, Y(26 * Math.cos(t * 1.36) - off - 2)];
      const N = 12;
      const out: Pt[] = Array.from({ length: N + 1 }, (_, i) => way(a + ((b - a) * i) / N, 0));
      const inn: Pt[] = Array.from({ length: N + 1 }, (_, i) => way(a + ((b - a) * i) / N, [6, 10, 6][n] * Math.sin(Math.PI * Math.pow(i / N, 1.5))));
      const mid = out.map((q, i) => lerp(q, inn[i], 0.62));
      facet(p, [...out, ...[...inn].reverse()], B.tooth);
      facet(p, [...out, ...[...mid].reverse()], B.deep);
      for (let i = 0; i < N; i++) p.limb(inn[i], inn[i + 1], 0.7, 0.7, flat(B.white));
      if (n === 1) for (const i of [4, 6, 8]) p.limb(inn[i], [inn[i][0] + 3, inn[i][1] - s * 5], 1.5, 0.4, flat(B.tooth));
      p.end(B.ink);
    }
  }
  if (n > 1) {
    const from: Pt = [44, 33];
    const spots = ([[11, 13], [23, 14], [35, 18], [47, 23], [11, 51], [23, 51], [35, 48], [47, 43], [54, 33]] as Pt[]);
    crumbs(p, spots, from, (n - 2) * 1.2, [7, 11, 6][n - 2], { ...B, white: B.pale, mid: B.tooth });
  }
});

/** A splinter of black glass that turns on itself while it flies. */
const splinter = drawn(4, 42, 28, (p, n) => {
  const w = [8, 5, 2.6, 5.4][n];
  const y = 13.5;
  const [tail, tip]: [Pt, Pt] = [[6, y], [38, y]];
  const [top, low]: [Pt, Pt] = [[20, y - w], [16, y + w * 0.8]];
  facet(p, [tail, top, tip, low], B.deep);
  facet(p, [tail, top, [24, y]], n < 2 ? B.pale : B.mid);
  facet(p, [top, tip, [24, y]], n % 3 ? B.mid : B.pale);
  facet(p, [low, tip, [24, y]], B.ink);
  p.limb(n === 2 ? tail : top, tip, 0.7, 0.7, flat(B.white));
  p.limb(low, tip, 0.6, 0.6, flat(B.tooth));
  p.end(B.ink);
  p.out.outline(B.tooth);
  for (const [x, v] of [[7, -8], [12, 8]]) shard(p, [x - (n % 2) * 3, y + v], [x + 7 - (n % 2) * 3, y + v * 0.8], 1.6, B.tooth, B.mid, B.ink);
});

/** A mirror that lies on the floor with its mouth open. In the middle, something looks up. */
const hungry = drawn(4, 56, 36, (p, n) => {
  const open = [0, 2, 4, 2][n];
  const rim = (deg: number, k = 1): Pt => [27.5 + Math.cos(deg * RAD) * 23 * k, 25 - Math.sin(deg * RAD) * 8 * k];
  const ring = (k: number): Pt[] => Array.from({ length: 24 }, (_, i) => rim(i * 15, k));
  // Teeth of the far side
  for (const d of [164, 128, 90, 52, 16]) shard(p, rim(d), [rim(d)[0] * 0.8 + 5.5, rim(d)[1] - 11 - open], 3.6, B.pale, B.deep, B.ink, B.white, 0.12);
  facet(p, ring(1.06), B.pale);
  facet(p, ring(0.95), B.ink);
  p.end(B.ink);
  facet(p, ring(0.8), B.deep);
  // The eye at the bottom, that follows whoever comes
  const wide = 2.4 + open;
  facet(p, [[15, 24], [22, 24 - wide], [33, 24 - wide], [40, 24], [33, 24 + wide * 0.8], [22, 24 + wide * 0.8]], B.tooth);
  facet(p, [[18, 24], [23, 24 - wide], [32, 24 - wide], [37, 24]], B.white);
  p.limb([27 + (n % 3), 24 - wide + 1], [27 + (n % 3), 24 + wide * 0.6], 1.7, 1.5, flat(B.ink));
  p.end(B.ink);
  // And those of the near one
  for (const d of [192, 232, 270, 308, 348]) shard(p, rim(d, 1.02), [rim(d)[0] * 0.86 + 3.8, rim(d)[1] - 7 - open * 0.8], 3.4, B.pale, B.mid, B.ink, B.tooth, 0.12);
}, true);

/** One of the two mirrors: as tall as a door, leaning, with scythes for teeth. */
const jawMirror = drawn(4, 70, 106, (p, n) => {
  const lean = [0, 1.5, 3, 1.5][n];
  const at = (x: number, y: number): Pt => [4 + x + (1 - y / 100) * (12 + lean), 4 + y];
  // Scythes that come out of the glass
  for (const [y, s, d] of [[27, 0.95, 6], [52, 1.05, -2], [78, 0.95, -10]]) blade(p, at(26, y), d - lean * 2, s, B, 1, 5 + n * 3, 1.4);
  const frame: Pt[] = [at(0, 101), at(0, 26), at(5, 12), at(14, 5), at(23, 12), at(28, 26), at(28, 101)];
  facet(p, frame, B.mid);
  facet(p, [frame[0], frame[1], frame[2], frame[3], at(14, 9), at(4, 26), at(4, 101)], B.pale);
  p.end(B.ink);
  const glass: Pt[] = [at(5, 96), at(5, 28), at(9, 17), at(14, 12), at(19, 17), at(23, 28), at(23, 96)];
  facet(p, glass, B.ink);
  facet(p, [glass[0], glass[1], glass[2], at(14, 40), at(11, 96)], B.deep);
  // The light goes down the mirror
  const y = 24 + n * 18;
  facet(p, [at(5, y + 10), at(23, y - 6), at(23, y), at(5, y + 16)], B.pale);
  facet(p, [at(5, y + 19), at(23, y + 3), at(23, y + 5), at(5, y + 21)], B.white);
  // Two eyes on the other side, that stay
  for (const x of [10.5, 18]) p.limb(at(x - 1.6, 33), at(x + 1.4, 35), 1.2, 1.5, flat(B.tooth));
  // Cracks
  for (const [a, b, c, d] of [[5, 62, 13, 70], [13, 70, 11, 82], [13, 70, 23, 74], [11, 82, 17, 96]]) p.limb(at(a, b), at(c, d), 0.5, 0.5, flat(B.tooth));
  p.end(B.ink);
  // A crown on top of it, like that of its owner
  for (const [x, d, long] of [[5, 128, 11], [23, 40, 11], [14, 88, 11]]) shard(p, at(x, 12), [along(at(x, 12), d, long)[0], Math.max(4, along(at(x, 12), d, long)[1])], 2.8, B.pale, B.deep, B.ink, B.tooth);
}, true);

/** Black glass: the queen as tall as a tower. One half looks; the other one hunts. */
const queenAvatar = drawn(4, 128, 116, (p, n) => {
  const breath = [0, 1, 2, 1][n];
  const up = (x: number, y: number, k = 1): Pt => [x, y - breath * k];
  const skin = ramp(QUEEN[0].skin);
  const hair = ramp(QUEEN[0].hair);
  // Hair, down to the shoulders
  facet(p, [up(40, 38), up(50, 30), up(82, 30), up(93, 38), up(100, 72), up(34, 78), up(30, 62)], hair[1]);
  for (const [x0, x1, x2, r] of [[46, 32, 26, 9], [84, 94, 96, 7]]) {
    p.limb(up(x0, 44), up(x1, 66), r, r * 0.9, hair);
    p.limb(up(x1, 66), [x2 + (n % 2), 100], r * 0.9, 2, hair);
  }
  p.end(B.ink);
  // Shoulders and collar
  for (const [d, long] of [[188, 48], [170, 40], [-8, 48], [10, 40]]) shard(p, [64, 112], along([64, 112], d, long), 10, B.mid, B.deep, B.ink, d % 4 ? B.pale : B.tooth, 0.4);
  facet(p, [[44, 115], up(56, 78), up(74, 78), [88, 115]], B.deep);
  facet(p, [[60, 115], up(62, 78), up(74, 78), [76, 115]], skin[1]);
  facet(p, [[60, 115], up(62, 78), up(66, 86), [68, 115]], skin[0]);
  p.end(B.ink);
  for (const [d, long, w] of [[152, 42, 6], [28, 42, 6], [172, 34, 6], [8, 34, 6]]) shard(p, [d > 90 ? 58 : 76, 108], along([d > 90 ? 58 : 76, 108], d - (d > 90 ? breath : -breath), long), w, B.pale, B.deep, B.ink, B.tooth, 0.5);
  // Crown
  const seat = up(66, 44);
  for (const [d, long, w] of [[146, 38, 4.4], [34, 38, 4.4], [124, 40, 4.8], [56, 40, 4.8], [107, 37, 5], [73, 37, 5], [90, 41, 6]]) {
    shard(p, along(seat, d, 10), along(seat, d, long - 1), w, (d + n * 30) % 60 < 20 ? B.white : B.pale, d % 2 ? B.deep : B.mid, B.ink, d === 90 ? B.tooth : undefined, 0.35);
  }
  // Head: the living side first
  const face: Pt[] = [up(48, 42), up(60, 36), up(82, 38), up(87, 48), up(85, 54), up(90, 61), up(85, 64), up(84, 74), up(74, 84), up(66, 84), up(52, 72), up(47, 56)];
  facet(p, face, skin[1]);
  facet(p, [up(82, 38), up(87, 48), up(85, 54), up(90, 61), up(82, 62), up(80, 48)], skin[2]);
  facet(p, [up(66, 84), up(74, 84), up(84, 74), up(78, 76), up(68, 78)], skin[0]);
  p.end(B.ink);
  // The side that the glass ate, with the border broken
  facet(p, [up(45, 42), up(58, 34), up(68, 36), up(64, 44), up(70, 50), up(65, 58), up(70, 66), up(64, 74), up(68, 86), up(58, 80), up(48, 70), up(43, 56)], B.deep);
  facet(p, [up(45, 42), up(58, 34), up(68, 36), up(64, 44), up(54, 44)], B.pale);
  facet(p, [up(48, 70), up(58, 80), up(68, 86), up(64, 74), up(56, 70)], B.mid);
  p.end(B.ink);
  for (const [a, b] of [[up(70, 50), up(75, 52)], [up(70, 66), up(76, 69)], [up(64, 44), up(71, 41)]]) p.limb(a, b, 0.7, 0.5, flat(B.ink));
  p.end(B.ink);
  eye(p, up(54, 56), 118, 14, 10, n, { ...B, deep: mix(B.tooth, B.mid, 0.55), mid: B.tooth, pale: mix(B.tooth, B.mid, 0.3) }, [3, 1]);
  // Her own eye, half closed
  p.limb(up(73, 48), up(83, 46), 1.2, 0.8, flat(B.deep));
  facet(p, [up(73, 56), up(76, 53), up(83, 53), up(84, 56), up(78, 58)], hex('#ffffff'));
  p.limb(up(80, 54.6), up(80, 56), 1.5, 1.5, flat(mix(B.tooth, B.deep, 0.35)));
  p.limb(up(72, 55), up(76, 52), 1.2, 1.2, flat(B.ink));
  p.limb(up(76, 52), up(85, 53), 1.2, 1, flat(B.ink));
  facet(p, [up(72, 74), up(77, 71), up(79, 72), up(81, 71), up(84, 73), up(79, 78)], hex('#c01848'));
  p.limb(up(73, 74), up(83, 73.4), 0.5, 0.5, flat(hex('#5a0c2a')));
  p.end(B.ink);
  // Jewels of the crown
  for (const [i, x] of [46, 56, 66, 76, 86].entries()) {
    const y = 35 - (2 - Math.abs(i - 2)) * 1.4;
    p.limb(up(x - 5, y + 1), up(x + 5, y + 1), 2.4, 2.4, [B.ink, B.deep, B.mid]);
    facet(p, [up(x, y - 3), up(x + 2.6, y + 1), up(x, y + 4), up(x - 2.6, y + 1)], (i + n) % 4 ? B.tooth : B.white);
  }
  p.end(B.ink);
  // The arms of the mantis, folded at both sides
  limb(p, [[48, 115], [22, 106], up(15, 62, 2)], 72 - breath * 3, 1.5, 1, B, 4 + n * 3);
  limb(p, [[88, 115], [108, 108], up(114, 66, 2)], 108 + breath * 3, 1.5, -1, B, 4 + n * 3);
  broken(p, 128, 116, n, B.ink);
});

/** A pane broken by one blow: the cracks are what floats, not the glass. */
const brokenPane = drawn(4, 98, 98, (p, n) => {
  const hit: Pt = [48.5, 48.5];
  const rays = [8, 47, 83, 121, 160, 201, 238, 282, 325];
  const wild = (i: number, k: number) => (hash2(i, k, 21) - 0.5) * 9;
  const knot = (i: number, k: number): Pt => along(hit, rays[i % 9] + wild(i % 9, k), [15, 27, 38, 45][k]);
  rays.forEach((_, i) => {
    // Some pieces are still there, and move out and in
    if (i % 2 === 0) {
      const k = i % 4 ? 0 : 1;
      const push = along([0, 0], (rays[i] + (rays[(i + 1) % 9] || 360)) / 2, 1 + ((n + i) % 4 === 1 ? 1 : 0));
      const go = (q: Pt): Pt => [q[0] + push[0], q[1] + push[1]];
      const [a, b, c, d] = [knot(i, k), knot(i, k + 1), knot(i + 1, k + 1), knot(i + 1, k)].map(go);
      const inset = (q: Pt): Pt => lerp(q, lerp(lerp(a, c, 0.5), lerp(b, d, 0.5), 0.5), 0.2);
      facet(p, [a, b, c, d].map(inset), B.deep);
      facet(p, [a, b, d].map(inset), (i / 2 + n) % 4 ? B.mid : B.pale);
      p.end(B.ink);
    }
  });
  rays.forEach((_, i) => {
    const lit = (i + n * 2) % 9 < 2;
    for (let k = 0; k < 3; k++) p.limb(knot(i, k), knot(i, k + 1), 1.1 - k * 0.2, 0.5, flat(lit ? B.white : k < 1 ? B.tooth : B.pale));
    for (const k of [0, 1]) if ((i + k) % 3) p.limb(knot(i, k), knot(i + 1, k), 0.6, 0.6, flat(lit ? B.white : k ? B.pale : B.tooth));
  });
  p.end(B.ink);
  p.out.outline(B.ink);
});

const queenFx: FusionArt['fx'] = { edge: pinch, echo: splinter, second: hungry, best: jawMirror, avatar: queenAvatar, crest: brokenPane };

export const oriel: [FusionArt, FusionArt] = [
  {
    colors: SILVER,
    aura: [['#ffb52e', '#ffffff'], ['#c04cf0', '#fff0c8']],
    line: ['#26356b', '#4a1430'],
    tones: ['#ffffff', '#dbe8fa', '#ffd84a', '#5a75a8', '#1b2547'],
    kit: silverKit,
    head: {
      calm: SILVER_HEAD,
      // The mask opens, and behind it there is no lady
      shout: {
        17: '.........kmmkkkmMk........',
        18: '.........qkkrrkkMO........',
        19: '........wq.krrrk.qO.......',
        20: '........q..kkrkk..O.......',
        21: '........q...kkk...O.......',
      },
      hurt: {
        10: 'YTTTTTYYkmmmkmmmmokYTTTTTY',
        11: '.YTTTTTTYkmmmmmmMkYTTTTTT.',
        12: '.TkkkkkkykmmmmmmMkykkkkkT.',
        18: '..........kmkkmMk.........',
      },
    },
    headAt: [3, 4],
    palette: (c) => {
      const [g, l] = [silverOf(c), lightOf(c)];
      return { k: g.ink, o: g.deep, O: g.mid, q: g.pale, w: g.white, y: l.mid, Y: l.pale, T: l.deep, e: l.ink, m: hex('#fff3ec'), M: hex('#d8b4c0'), r: hex('#c8285a') };
    },
    poses: silverPoses,
    fx: silverFx,
  },
  {
    colors: QUEEN,
    aura: [['#6fd02a', '#f2ffc8'], ['#ff5a3a', '#ffe2b0']],
    line: ['#a8e0b0', '#c4b8ff'],
    tones: ['#eaffb0', '#9cf02a', '#7fb8a8', '#33565a', '#0b1519'],
    kit: queenKit,
    head: {
      calm: QUEEN_HEAD,
      shout: { 21: '.HhhH...oooookSskkks....', 22: '..HhH....ooookSkrrks....', 23: '..HhH.....ooksskrks.....' },
      hurt: { 16: '.hhhhHhOkeeekokksssskk..', 17: '.hhhhHhkeeeeeekskkskkk..', 21: '.HhhH...oooookSskkks....' },
    },
    face: [4, 38],
    palette: (c) => {
      const g = blackOf(c);
      return { k: g.ink, o: g.deep, O: g.mid, q: g.pale, w: hex('#ffffff'), t: g.tooth, T: g.tooth, e: mix(g.tooth, g.deep, 0.5), r: hex('#c01848') };
    },
    poses: queenPoses,
    fx: queenFx,
  },
];
