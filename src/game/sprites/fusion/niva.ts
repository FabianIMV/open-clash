// ============================================================================
// The two fusions of Niva: a swan and a dancer, each one with the fire or the
// ice of the other.
//
// Swan of Blue Fire (inverse first): the swan was cinder, now it is ice that
// burns. Pale feathers with a blue flame at the tip, wings held up like sails, a
// crown of icicles and flames down the nape. From the dancer it keeps the crystal
// blades and the ribbon. The only warm thing in it is the eye.
//
// Dancer of Ash (awakened first): the skater with a swan on her back, one wing of
// ice and one on fire, a stiff skirt of ash that still glows at the hem, and the
// black mask of a swan with one eye for each wing.
// ============================================================================

import { clamp, TAU, wrap, type Book, type FusionArt, type FxArt, type Tones } from '../art';
import { along, dark, lerp, RAD, type Colors } from '../kit';
import { hash2, hex, mix, type RGBA } from '../pixels';
import { ramp, type Bones, type FullPose, type Pt, type Ramp, type RigPainter } from '../rig';

// ------------------------------------------------------ feathers of a body

/** Cloth of a wing: the long feathers, the short ones over them, their tips, the line between them, and the flame that comes off. */
interface Plumage { vane: Ramp; down: Ramp; tip: Ramp; line: RGBA; lick?: Ramp }

/** The far side: it goes to the color of its own line, not to grey. */
const shaded = (f: Plumage): Plumage => ({ ...f, vane: f.vane.map((v) => mix(v, f.line, 0.36)) as Ramp, down: f.down.map((v) => mix(v, f.line, 0.4)) as Ramp, tip: [f.line, f.tip[0], f.tip[1]], lick: f.lick && [f.tip[1], f.tip[1], f.tip[2]] });

function feather(p: RigPainter, from: Pt, deg: number, long: number, r: number, z: number, f: Plumage): void {
  const mid = along(from, deg, long * 0.6 * z);
  const tip = along(from, deg, long * z);
  p.limb(from, mid, r * 0.55 * z, r * z, f.vane);
  p.limb(mid, tip, r * z, 0.4 * z, f.vane);
  p.limb(along(from, deg, long * 0.7 * z), tip, r * 0.86 * z, 0.4 * z, f.tip);
  if (f.lick) p.limb(along(from, deg, long * 0.8 * z), along(from, deg + 5, long * 1.12 * z), r * 0.5 * z, 0.3 * z, f.lick);
  p.end(f.line);
}

/** A wing held up: an arm from the back, at `a` degrees, and the feathers that open from it to the side `dir`. */
function sail(p: RigPainter, root: Pt, a: number, dir: number, size: number, z: number, f: Plumage, ph: number, n = 7): void {
  const wrist = along(root, a, 12 * size * z);
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    feather(p, lerp(root, wrist, 0.2 + 0.8 * t), a + dir * (104 * (1 - t) - 10) + Math.sin(ph + i * 0.8) * 2.4, (11 + 14 * t ** 0.8) * size, 2.5 * size, z, f);
  }
  p.limb(root, along(wrist, a, 2 * z), 2.2 * size * z, 1.4 * size * z, f.down);
  p.end(f.line);
  for (let i = 3; i >= 0; i--) {
    const t = i / 3;
    const at = lerp(root, wrist, 0.15 + 0.85 * t);
    p.limb(at, along(at, a + dir * (92 - 66 * t), (7 + 3 * t) * size * z), 2.5 * size * z, 0.7 * z, f.down);
    p.end(f.line);
  }
}

/** A wing that goes where the hand says. */
function wing(p: RigPainter, s: Pt, e: Pt, h: Pt, z: number, f: Plumage, ph: number): void {
  const deg = Math.atan2(-(h[1] - e[1]), h[0] - e[0]) / RAD;
  const side = Math.abs(wrap(deg + 180, 360) - 180) < 90 ? -1 : 1;
  const on = (t: number) => (t < 0.45 ? lerp(s, e, t / 0.45) : lerp(e, h, (t - 0.45) / 0.55));
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    feather(p, on(t), deg + side * (92 * (1 - t) - 8) + Math.sin(ph + i) * 2, 11 + 15 * t ** 0.8, 2.6, z, f);
  }
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    p.limb(on(t), along(on(t), deg + side * (78 - 44 * t), 8 * z), 2.6 * z, 0.7 * z, f.down);
    p.end(f.line);
  }
}

/** Feathers around the hips, longer to the sides than to the front. */
function plate(p: RigPainter, b: Bones, degs: number[], long: number, front: number, r: number, f: Plumage, ph: number): void {
  const z = b.zoom;
  for (const d of degs) {
    const c = Math.cos(d * RAD);
    const at = b.turn(d);
    feather(p, along(b.hip, b.turn(90), 1.5 * z).map((v, i) => v + (i ? 0 : c * 2.4 * z)) as Pt, at + Math.sin(ph + d) * 2.4, long * (front + (1 - front) * Math.abs(c)), r, z, f);
  }
}

/** What trails behind: a wave that ends in a point. */
function trail(p: RigPainter, from: Pt, wind: Pt, long: number, r: number, z: number, c: Ramp, line: RGBA, ph: number): void {
  const n = 6;
  const at = (i: number): Pt => {
    const t = i / n;
    return [from[0] - wind[0] * t * (long / 10) * z, from[1] - (wind[1] * t + Math.sin(t * 6 + ph) * 2.6 * t) * z];
  };
  for (let i = 0; i < n; i++) p.limb(at(i), at(i + 1), Math.max(0.5, r * (1 - (i / n) ** 1.6)) * z, Math.max(0.4, r * (1 - ((i + 1) / n) ** 1.6)) * z, c);
  p.end(line);
}

/** A crystal blade under a foot, with the tip curled up. */
function blade(p: RigPainter, k: Pt, f: Pt, z: number, c: Ramp, line: RGBA): void {
  const d = Math.hypot(f[0] - k[0], f[1] - k[1]) || 1;
  const [ux, uy] = [(f[0] - k[0]) / d, (f[1] - k[1]) / d];
  const on = (down: number, fwd: number): Pt => [f[0] + (ux * down + uy * fwd) * z, f[1] + (uy * down - ux * fwd) * z];
  p.limb(on(-1, 0), on(1, 2.6), 1.9 * z, 1.5 * z, c);
  p.limb(on(3, -3.4), on(3, 4.4), 0.9 * z, 0.9 * z, c);
  p.limb(on(3, 4.4), on(0.6, 8), 0.9 * z, 0.4 * z, c);
  p.end(line);
}

// ------------------------------------------------------- Swan of Blue Fire

/** Where the neck is born, and a point of its S: the closer the head, the more it bends. */
const breast = (b: Bones): Pt => {
  const m = lerp(b.shoulderN, b.shoulderF, 0.5);
  return [m[0] + 1.5 * b.zoom, m[1]];
};
function bend(a: Pt, c: Pt, z: number, t: number): Pt {
  const k = clamp(1.85 - Math.hypot(c[0] - a[0], c[1] - a[1]) / (26 * z), 0.25, 1.15) * z;
  const [q1, q2]: [Pt, Pt] = [[a[0] + 19 * k, a[1] - 4 * k], [c[0] - 21 * k, c[1] + 2 * k]];
  const u = 1 - t;
  const f = (i: 0 | 1) => u * u * u * a[i] + 3 * u * u * t * q1[i] + 3 * u * t * t * q2[i] + t * t * t * c[i];
  return [f(0), f(1)];
}

/** The steps of the walk come with the foot on the floor: the blades need their room. */
function lift(b: Bones): void {
  const { zoom: z } = b;
  if (b.turn(0) !== 0 || Math.max(b.footN[1], b.footF[1]) < b.ground[1] - 3.5 * z) return;
  for (const q of [b.hip, b.neck, b.shoulderN, b.shoulderF, b.elbowN, b.elbowF, b.handN, b.handF, b.hipN, b.hipF, b.kneeN, b.kneeF, b.footN, b.footF]) q[1] -= 2 * z;
}

/** White that goes blue in the shade, never grey. */
const cool = (c: Colors): Ramp => [mix(hex(c.hair), hex(c.primary), 0.8), hex(c.hair), hex('#ffffff')];

const swanKit: FusionArt['kit'] = (c, lead) => {
  const line = hex(c.boot);
  const ice = ramp(c.primary, 0.3, 0.6);
  const white = cool(c);
  const fire: Ramp = [hex(c.secondary), mix(hex(c.secondary), hex(c.glow), 0.55), hex(c.glow)];
  const crystal: Ramp = [hex(c.secondary), hex(c.metal), hex('#ffffff')];
  const sash = ramp(c.accent);
  const near: Plumage = { vane: [mix(ice[1], hex(c.secondary), 0.5), ice[1], ice[2]], down: white, tip: [fire[0], fire[0], mix(fire[0], fire[2], 0.4)], line, lick: [fire[2], fire[2], hex('#ffffff')] };
  const far = shaded(near);
  const leg = ramp(c.boot, 0.4, 0.24);
  const isOpen = (pose: FullPose) => pose.prop === 'open';
  const root = (b: Bones, k: number): Pt => along(lerp(b.shoulderN, b.hip, 0.2), b.turn(180), k * b.zoom);
  return {
    ...lead,
    upper: ice,
    fore: ice,
    hand: ice,
    thigh: ice,
    shin: leg,
    boot: leg,
    behind: (p, b, pose, ph) => {
      lift(b);
      const z = b.zoom;
      const up = pose.wind[1] * 0.5;
      if (isOpen(pose)) wing(p, b.shoulderF, b.elbowF, b.handF, z, far, ph + 2);
      else sail(p, root(b, 0), b.turn(98 - up), 1, 0.98, z, far, ph + 2);
      // A train of blue fire, as long as the ribbons of the dancer
      const tail = along(b.hip, b.turn(170), 3 * z);
      trail(p, tail, [pose.wind[0] * 0.9 + 3, pose.wind[1] - 9], 19, 2.8, z, [line, fire[0], fire[1]], line, ph + 2);
      trail(p, tail, [pose.wind[0] * 0.8 + 3, pose.wind[1] - 2], 21, 2.4, z, fire, line, ph);
      blade(p, b.kneeF, b.footF, z, dark(crystal), line);
      plate(p, b, isOpen(pose) ? [190, 340] : [176, 200, 336, 358], 15, 0.5, 2.7, far, ph);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      const at = breast(b);
      blade(p, b.kneeN, b.footN, z, crystal, line);
      p.limb(b.hip, at, 4 * z, 5.4 * z, ice);
      p.limb(at, [at[0] + 1.6 * z, at[1] + 1 * z], 5.6 * z, 4.8 * z, white);
      p.end(line);
      // Flames down the nape, and the neck over them
      const n = 14;
      const pts = Array.from({ length: n + 1 }, (_, i) => bend(at, b.neck, z, i / n));
      for (let i = 4; i < n; i += 2) {
        const a = Math.atan2(-(pts[i + 1][1] - pts[i][1]), pts[i + 1][0] - pts[i][0]) / RAD;
        p.limb(pts[i], along(pts[i], a + 118 + Math.sin(ph + i) * 8, (6.4 - i * 0.1) * z), 2 * z, 0.4 * z, fire);
      }
      p.end(line);
      const r = (i: number) => (4 - 2 * (i / n) ** 0.6) * z;
      for (let i = 0; i < n; i++) p.limb(pts[i], pts[i + 1], r(i), r(i + 1), i < 4 ? white : i % 4 < 2 ? ice : white);
      p.end(line);
      plate(p, b, isOpen(pose) ? [206, 236, 268, 300, 326] : [192, 216, 242, 268, 294, 320, 344], isOpen(pose) ? 11 : 16, 0.52, 2.7, near, ph);
      // The ribbon of the dancer around the neck, with its bow
      const [q, w] = [pts[2], pts[3]];
      const a = Math.atan2(-(w[1] - q[1]), w[0] - q[0]) / RAD;
      const back = along(q, a + 90, 3.4 * z);
      trail(p, back, [pose.wind[0] * 0.8, pose.wind[1] - 5], 15, 1.5, z, sash, line, ph + 1);
      p.limb(back, along(q, a - 90, 3.6 * z), 1.3 * z, 1.3 * z, sash);
      for (const s of [40, 150]) p.limb(back, along(back, a + s, 4.6 * z), 0.7 * z, 1.7 * z, sash);
      p.end(line);
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      const ph = pose.wind[0];
      if (isOpen(pose)) wing(p, b.shoulderN, b.elbowN, b.handN, z, near, ph);
      else sail(p, root(b, 1), b.turn(132 - pose.wind[1] * 0.8), 1, 1.06, z, near, ph);
    },
  };
};

/** Same width in every row, so that the maps can be written without the empty end. */
const pad = (rows: string[], w: number): string[] => rows.map((r) => r.padEnd(w, '.'));
const padAt = (rows: Record<number, string>, w: number): Record<number, string> => Object.fromEntries(Object.entries(rows).map(([k, r]) => [k, r.padEnd(w, '.')]));

const swanHead: FusionArt['head'] = {
  calm: pad([
    '.......n.....n',
    '...n...nm...nm...n',
    '...nm.nnm...nmM.nm',
    '...nmMnmMn.nnmMnmM',
    '....nmmMnmmnmMmmM',
    '.....MmmMmmmmMmM',
    '......hhiiiihhh',
    '....hhiiiiiihhkkk',
    '...hhiiiiiihkkkkkkk',
    '...hhiiiiiikkeekkbbkk',
    '...Hhhiiiihkkewkbbbbbbkk',
    '...HhhhiihhkkkqqbbbbbbbbK',
    '....HhhhhhhhkbbqqgqqqbbKK',
    '......HhhhhhHkbbbbbbqqqK',
    '.......HhhhhH.kkkkkbbbk',
    '........HhhhH......kkk',
    '.........HhhH',
    '.........HhhH',
  ], 26),
  shout: padAt({
    9: '...hhiiiiiikkeekkbbkkkk',
    10: '...Hhhiiiihkkewkbbbbbbbbkk',
    11: '...HhhhiihhkkkqqqggqqkkKK',
    12: '....Hhhhhhhhkkqggwwgq',
    13: '......HhhhhhHkkqqggqqqk',
    14: '.......HhhhhH.kkbbbbqqqqK',
    15: '........HhhhH...kkkkbbbk',
  }, 26),
  hurt: padAt({ 9: '...hhiiiiiikkkkkkbbkk', 10: '...Hhhiiiihkwwkkbbbbbbkk' }, 26),
};

const SWAN_LOW = { hip: [-2, 12], lean: 14, head: [9, -10], tilt: 4, footN: [-10, 2], footF: [9, 2], handN: [-7, 8], handF: [4, 9] } satisfies Book[string];
const swanPoses: Book = {
  stand: { hip: [-1, -1], lean: 4, head: [8, -20], tilt: 4, footN: [-7, 3], footF: [7, 3], handN: [-4, 8], handF: [4, 9], wind: [8, -3] },
  crouch: SWAN_LOW,
  // A kick with the blade, the beak behind it
  light_c: { hip: [4, 0], lean: -6, head: [10, -14], tilt: 2, footN: [-3, 3], footF: [24, 14], handN: [-6, 7], handF: [2, 9], wind: [13, -2], face: 'shout' },
  light2_c: { hip: [7, 4], lean: 30, head: [15, -10], tilt: 2, footN: [-14, 3], footF: [14, 2], handN: [19, -5], handF: [-10, 4], prop: 'open', wind: [13, 0], face: 'shout', arcs: [{ at: [12, 28], r: 26, from: -60, to: 60, thick: 5 }] },
  low_c: { ...SWAN_LOW, hip: [-4, 13], lean: -10, head: [9, -11], footF: [23, 1], footN: [-9, 2], wind: [11, 3], arcs: [{ at: [4, 4], r: 27, from: 200, to: 350, thick: 4, flat: 0.2 }] },
  // Both wings go up, and come down with all the winter
  heavy_a: { hip: [-4, 1], lean: -16, head: [6, -15], tilt: -8, footN: [-9, 3], footF: [5, 9], handN: [-12, -14], handF: [6, -17], prop: 'open', face: 'shout', wind: [4, -9] },
  heavy_c: { hip: [7, 6], lean: 40, head: [16, -4], tilt: 8, footN: [-16, 3], footF: [15, 2], handN: [18, 8], handF: [19, -2], prop: 'open', face: 'shout', wind: [16, 3], arcs: [{ at: [7, 28], r: 36, from: 128, to: -30, thick: 10 }] },
  sweep_c: { ...SWAN_LOW, hip: [-3, 13], lean: 26, head: [14, -8], footN: [-19, 2], footF: [8, 2], handN: [16, 9], handF: [-12, 2], prop: 'open', face: 'shout', wind: [12, 6], arcs: [{ at: [3, 5], r: 37, from: 190, to: 350, thick: 8, flat: 0.22 }] },
  air_light_c: { hip: [2, -2], lean: -10, head: [10, -12], tilt: 10, footN: [-6, 13], footF: [22, 9], handN: [-15, -5], handF: [2, -12], prop: 'open', face: 'shout', wind: [9, 6] },
  // A turn in the air with a blade on each side
  air_heavy_c: { hip: [2, -2], lean: 38, head: [15, -9], tilt: 6, footN: [-20, 26], footF: [10, 2], handN: [4, 15], handF: [-6, -13], prop: 'open', face: 'shout', wind: [12, 10], arcs: [{ at: [2, 24], r: 32, from: 150, to: -60, thick: 9 }] },

  power_b: { hip: [0, -3], lean: -14, head: [9, -16], tilt: -26, footN: [-5, 2], footF: [4, 9], handN: [-17, -6], handF: [14, -13], prop: 'open', face: 'shout', wind: [4, -17] },
  special_c: { hip: [1, 0], lean: -16, head: [8, -15], tilt: -30, footN: [-9, 3], footF: [9, 3], handN: [-10, -15], handF: [12, -14], prop: 'open', face: 'shout', wind: [5, -15] },
  special_d: { hip: [2, 3], lean: 20, head: [15, -11], tilt: -4, footN: [-12, 3], footF: [12, 2], handN: [-17, 1], handF: [15, 0], prop: 'open', face: 'shout', wind: [9, 5] },
  skill_c: { hip: [3, -2], lean: 6, head: [11, -13], tilt: 0, footN: [-3, 2], footF: [21, 22], handN: [-16, -5], handF: [-3, -15], prop: 'open', face: 'shout', wind: [14, 5], arcs: [{ at: [4, 22], r: 30, from: -80, to: 60, thick: 8 }] },

  sky_a: { hip: [0, -5], lean: -14, head: [8, -15], tilt: 8, footN: [-6, 10], footF: [4, 16], handN: [-11, -15], handF: [8, -17], prop: 'open', face: 'shout', wind: [3, -12] },
  sky_c: { hip: [0, -4], lean: 104, head: [15, -8], tilt: -8, footN: [-23, 32], footF: [-19, 40], handN: [-13, -4], handF: [-10, -13], prop: 'open', face: 'shout', wind: [8, 15], arcs: [{ at: [6, 22], r: 27, from: 96, to: -80, thick: 8 }] },

  // The Super: it opens like a gate, and each clap of its wings closes a wall
  super_a: { hip: [-4, 5], lean: -20, head: [5, -13], tilt: 12, footN: [-13, 3], footF: [10, 3], handN: [-18, 2], handF: [16, -4], prop: 'open', wind: [-5, -8] },
  super_b: { hip: [5, 3], lean: 22, head: [13, -13], tilt: -12, footN: [-14, 3], footF: [14, 2], handN: [18, 5], handF: [18, -10], prop: 'open', face: 'shout', wind: [16, -4], arcs: [{ at: [6, 28], r: 37, from: 190, to: 20, thick: 7 }] },
  super_c: { hip: [-1, 1], lean: -10, head: [9, -15], tilt: -20, footN: [-10, 3], footF: [10, 4], handN: [-17, -7], handF: [16, -9], prop: 'open', face: 'shout', wind: [-10, -6] },
  super_d: { hip: [5, 10], lean: 46, head: [17, -6], tilt: -6, footN: [-20, 2], footF: [14, 2], handN: [-13, -13], handF: [-3, -17], prop: 'open', face: 'shout', wind: [14, -12], arcs: [{ at: [6, 24], r: 42, from: 160, to: -30, thick: 13 }] },

  down: { hip: [0, 11], spin: -90, lean: 4, head: [-3, -15], tilt: 8, footN: [4, -21], footF: [-1, -20], handN: [12, 4], handF: [14, -6], prop: 'open', face: 'hurt', wind: [2, 6] },
  // An arabesque of swan: a blade behind, the wings open, the beak to the sky
  win_b: { hip: [1, -2], lean: 20, head: [8, -17], tilt: -20, footN: [1, 2], footF: [-23, 25], handN: [-15, -9], handF: [14, -11], prop: 'open', face: 'shout', wind: [9, -9] },
};

// ----------------------------------------------------------- Dancer of Ash

/** Where each wing points, by the word of the pose: near (ice) and far (fire). */
const WINGS: Record<string, [near: number, far: number, size: number]> = {
  '': [140, 58, 1.18],
  up: [112, 70, 1.2],
  wide: [164, 26, 1.2],
  back: [182, 150, 1.16],
  high: [128, 98, 1.2],
  fall: [262, 244, 1.1],
  floor: [58, 34, 1],
};

/** Forward they open one way, back the other; folded, over the legs. */
const side = (a: number): number => (a > 90 && a < 200 ? 1 : -1);

const dancerKit: FusionArt['kit'] = (c, lead) => {
  const line = hex(c.boot);
  const ice = ramp(c.metal, 0.34, 0.6);
  const hot = hex(c.accent);
  const glow = hex(c.glow);
  const ash = ramp(c.primary, 0.4, 0.2);
  const hair = ramp(c.hair);
  const flame: Ramp = [mix(hot, line, 0.4), hot, glow];
  const frost: Plumage = { vane: ice, down: ramp('#f4fbff', 0.22), tip: [mix(ice[0], hex('#2f6fe0'), 0.5), hex('#ffffff'), hex('#ffffff')], line: mix(line, hex('#1f4f9a'), 0.6) };
  const blaze: Plumage = { vane: [mix(hot, line, 0.55), mix(hot, line, 0.12), mix(hot, glow, 0.45)], down: [mix(hot, line, 0.3), mix(hot, glow, 0.45), glow], tip: [mix(hot, glow, 0.5), glow, hex('#ffffff')], line: mix(line, hot, 0.22) };
  const cinder: Plumage = { vane: ash, down: ash, tip: flame, line };
  return {
    ...lead,
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const [near, far, size] = WINGS[pose.prop] ?? WINGS[''];
      const blow = pose.wind[1] * 0.7;
      const back = lerp(b.neck, b.hip, 0.26);
      sail(p, along(back, b.turn(20), 1.5 * z), b.turn(far - blow * 0.5), side(far), size * 0.98, z, blaze, ph + 2);
      sail(p, along(back, b.turn(180), 2.5 * z), b.turn(near - blow), side(near), size, z, frost, ph);
      // A trail of fire from the waist, and her hair, that is already smoke
      const knot = along(b.hip, b.turn(150), 3.6 * z);
      trail(p, knot, [pose.wind[0] * 0.95, pose.wind[1] - 9], 23, 2.2, z, flame, line, ph);
      trail(p, along(b.neck, b.turn(150) - pose.tilt, 7 * z), [pose.wind[0] * 0.7, pose.wind[1] - 7], 19, 2.6, z, hair, line, ph + 1);
      plate(p, b, [172, 188, 350, 6], 19, 0.5, 2.6, shaded(cinder), ph);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      lead.over?.(p, b, pose, ph);
      plate(p, b, [180, 200, 220, 244, 270, 296, 320, 340, 0], 18, 0.5, 2.7, cinder, ph);
      // The waist, with a buckle of ember
      const [l, r] = [along(b.hip, b.turn(155), 4.4 * z), along(b.hip, b.turn(25), 4.4 * z)];
      p.limb(l, r, 1.6 * z, 1.6 * z, hair);
      p.end(line);
      p.ball(along(b.hip, b.turn(60), 2.4 * z), 1.5 * z, flame);
      p.end(line);
    },
    front: (p, b, pose) => {
      lead.front?.(p, b, pose);
      // A small guard of ice feathers on the shoulder
      const z = b.zoom;
      const s = along(b.shoulderN, b.turn(90), 1.2 * z);
      for (const d of [214, 184, 156]) {
        p.limb(s, along(s, b.turn(d), 7.4 * z), 2.1 * z, 0.5 * z, d === 184 ? frost.down : ice);
        p.end(frost.line);
      }
    },
  };
};

const dancerHead: FusionArt['head'] = {
  calm: pad([
    '...n..............f',
    '..nm....n....f...fF',
    '..nm...nm...fF..fgF.f',
    '..nmM..nmM..fF.fgF.fF',
    '...nmM.nmM.fgF.fgFfgF',
    '...nnmMnnmMfgFfggFgF',
    '....nmmMnmMfgFfgFgF',
    '....HmmMmmMogffFfFH',
    '...hhHHhMMhhFFhHHhhH',
    '..hihhhhihHiihhhhhhhH',
    '.hiihhhiihhHiihhHhhhH',
    '.hihhhhihhhhHihhhHhhhH',
    'hhihhhhihhhHhHhhhHHhhH',
    'hhhhHhhhhhHHsshhHsshhH',
    'hhhhHhhhHkssssskssshhH',
    'hhhHHhhHskkssskkksskhH',
    'HhhHhhhHskkkkkkkkkkkhH',
    'HhhHhhHsskcwkkkkkwokhH',
    '.HhHhhHssskkkskkkkkshH',
    '.HhHhHHSssskssskksshH',
    '.FHhHhHSsssssssSsshHF',
    '..FHhHF.SSsssaassSHF',
    '..fF.FF..SSsssssS.fF',
    '...f..f...SSSsss..f',
    '...........SSss',
  ], 22),
  shout: padAt({ 20: '.FHhHhHSssssaaaSsshHF', 21: '..FHhHF.SSssrrrssSHF', 22: '..fF.FF..SSssaasS.fF' }, 22),
  hurt: padAt({ 17: 'HhhHhhHssskkkkkkkksshH', 18: '.HhHhhHsskcksskkokshH', 21: '..FHhHF.SSssaraasSHF' }, 22),
};

const DANCE_LOW = { hip: [-2, 11], lean: 10, footN: [-10, 0], footF: [10, 0], handN: [-9, 6], handF: [12, 2] } satisfies Book[string];
const dancerPoses: Book = {
  stand: { hip: [0, 0], lean: 0, tilt: 2, footN: [-4, 0], footF: [7, 3], handN: [-9, 7], handF: [11, 5], wind: [9, -3] },
  crouch: DANCE_LOW,
  jump_up: { hip: [0, -2], lean: 4, footN: [-2, 1], footF: [2, 11], handN: [-6, -13], handF: [7, -14], prop: 'up', wind: [4, -9] },
  jump_top: { hip: [0, -4], lean: 6, footN: [-20, 16], footF: [20, 17], handN: [-13, -3], handF: [13, -6], prop: 'wide', wind: [8, 0] },
  jump_fall: { hip: [0, -1], lean: 2, footN: [-2, 3], footF: [5, 11], handN: [-12, -8], handF: [11, -9], prop: 'up', wind: [5, 8] },
  dash: { hip: [4, 4], lean: 44, tilt: -10, footN: [-20, 10], footF: [8, 0], handN: [-14, 0], handF: [13, 3], prop: 'back', wind: [15, 2] },

  light_c: { hip: [5, 0], lean: -8, footN: [-1, 0], footF: [23, 13], handN: [-12, -4], handF: [8, -9], prop: 'up', wind: [12, -1] },
  light2_c: { hip: [7, 3], lean: 28, tilt: -8, footN: [-16, 3], footF: [13, 0], handN: [17, -4], handF: [-9, 0], prop: 'back', face: 'shout', wind: [14, 0], arcs: [{ at: [12, 28], r: 23, from: 90, to: -40, thick: 5 }] },
  low_c: { ...DANCE_LOW, hip: [-3, 12], lean: -6, footF: [22, 1], footN: [-7, 0], handN: [-12, 0], handF: [9, -6], prop: 'up', wind: [9, 3], arcs: [{ at: [4, 4], r: 25, from: 200, to: 350, thick: 4, flat: 0.22 }] },
  // She winds up like a top, and the leg goes all the way to the sky
  heavy_a: { hip: [-2, 4], lean: 16, tilt: 10, footN: [-5, 0], footF: [0, 7], handN: [7, 1], handF: [2, 4], prop: 'back', wind: [-8, 2] },
  heavy_c: { hip: [3, -1], lean: -20, tilt: 8, footN: [0, 0], footF: [17, 37], handN: [-14, 2], handF: [9, 3], prop: 'wide', face: 'shout', wind: [11, 5], arcs: [{ at: [2, 24], r: 36, from: -70, to: 76, thick: 9 }] },
  sweep_c: { hip: [-4, 13], lean: -26, tilt: 10, footN: [-5, 0], footF: [21, 0], handN: [-15, 8], handF: [7, -9], prop: 'wide', face: 'shout', wind: [9, 8], arcs: [{ at: [2, 4], r: 35, from: 190, to: 350, thick: 7, flat: 0.24 }] },
  air_light_c: { hip: [2, -2], lean: 12, footN: [-17, 15], footF: [16, 8], handN: [-12, -4], handF: [12, -8], prop: 'back', wind: [10, 4] },
  air_heavy_c: { hip: [2, -3], lean: -30, tilt: 12, footN: [-1, 13], footF: [22, 6], handN: [-14, 0], handF: [3, -11], prop: 'high', face: 'shout', wind: [8, 11], arcs: [{ at: [4, 20], r: 30, from: 100, to: -50, thick: 9 }] },

  power_a: { hip: [-2, 11], lean: 52, tilt: 16, footN: [-9, 0], footF: [12, 0], handN: [9, 12], handF: [15, 9], prop: 'back', wind: [3, -10] },
  // On her toes, as tall as she can be, and both wings at once
  power_b: { hip: [0, -4], lean: -8, tilt: -18, footN: [-1, 1], footF: [2, 6], handN: [-13, -9], handF: [13, -11], prop: 'wide', face: 'shout', wind: [3, -14] },
  special_a: { hip: [0, 5], lean: 12, tilt: 10, footN: [-6, 0], footF: [4, 5], handN: [6, 5], handF: [9, 3], prop: 'back', wind: [-6, 3] },
  special_c: { hip: [1, -3], lean: 2, tilt: -6, footN: [0, 0], footF: [-9, 14], handN: [-15, -3], handF: [15, -5], prop: 'wide', face: 'shout', wind: [13, 3], arcs: [{ at: [0, 27], r: 34, from: 190, to: 350, thick: 7, flat: 0.34 }] },
  special_d: { hip: [1, -3], lean: -2, tilt: -4, footN: [0, 0], footF: [11, 15], handN: [-4, -15], handF: [6, -15], prop: 'up', face: 'shout', wind: [-13, 3], arcs: [{ at: [0, 27], r: 34, from: 10, to: 170, thick: 7, flat: 0.34 }] },
  skill_a: { hip: [-4, 1], lean: -16, footN: [-9, 0], footF: [9, 14], handN: [-13, -7], handF: [6, -13], prop: 'high', wind: [3, -10] },
  // The blade cuts the floor, and the winter comes out of it
  skill_c: { hip: [5, 9], lean: 36, tilt: -14, footN: [-22, 3], footF: [13, 0], handN: [16, 9], handF: [17, 2], prop: 'back', face: 'shout', wind: [16, -2], arcs: [{ at: [8, 5], r: 32, from: 200, to: 350, thick: 7, flat: 0.24 }] },
  skill_d: { hip: [4, 8], lean: 26, tilt: -10, footN: [-20, 2], footF: [13, 0], handN: [-13, 0], handF: [16, -3], prop: 'high', face: 'shout', wind: [12, -4] },

  sky_a: { hip: [0, -5], lean: -10, tilt: -12, footN: [-2, 8], footF: [3, 14], handN: [-6, -14], handF: [8, -15], prop: 'up', face: 'shout', wind: [3, -11] },
  // Head first with the wings closed, like a swan that lets itself fall
  sky_c: { hip: [-6, -14], lean: 0, spin: 142, tilt: -12, footN: [-2, -2], footF: [3, 4], handN: [-3, -15], handF: [5, -15], prop: 'fall', face: 'shout', wind: [6, -4] },
  sky_d: { hip: [-6, -14], lean: 0, spin: 142, tilt: -12, footN: [3, -2], footF: [-3, 5], handN: [5, -15], handF: [-3, -15], prop: 'fall', face: 'shout', wind: [6, 2] },

  // The Super: every landing is a step of the last dance, and the end is the bow of the swan
  super_a: { hip: [0, 6], lean: 20, tilt: 14, footN: [-9, 0], footF: [7, 0], handN: [-13, 4], handF: [-6, 7], prop: 'back', wind: [2, -8] },
  super_b: { hip: [2, 9], lean: 18, tilt: -8, footN: [-20, 1], footF: [12, 0], handN: [-14, -6], handF: [15, -7], prop: 'high', face: 'shout', wind: [10, -12], arcs: [{ at: [2, 5], r: 40, from: 190, to: 350, thick: 8, flat: 0.22 }] },
  super_c: { hip: [2, -2], lean: 26, tilt: -20, footN: [1, 0], footF: [-22, 28], handN: [-12, -8], handF: [16, -6], prop: 'wide', face: 'shout', wind: [12, 4], arcs: [{ at: [2, 24], r: 36, from: 160, to: -30, thick: 8 }] },
  super_d: { hip: [-6, 12], lean: 48, tilt: 12, footN: [-14, 0], footF: [19, 0], handN: [-6, 10], handF: [18, 9], prop: 'up', wind: [12, 5], arcs: [{ at: [0, 4], r: 46, from: 180, to: 360, thick: 9, flat: 0.2 }] },

  win_a: { hip: [0, 4], lean: 34, tilt: 12, footN: [-4, 0], footF: [10, 0], handN: [-13, 2], handF: [8, 9], prop: 'back', wind: [7, -6] },
  down: { hip: [0, 10], spin: -90, lean: 0, footN: [3, -18], footF: [-1, -17], handN: [-6, 5], handF: [6, 9], prop: 'floor', face: 'hurt', wind: [2, 6] },
  // Fifth position on one blade
  win_b: { hip: [0, -3], lean: -4, tilt: -10, footN: [0, 0], footF: [5, 13], handN: [-5, -15], handF: [7, -15], prop: 'wide', wind: [9, -8] },
};

// ------------------------------------------------------------------ effects
//
// A drawing is a list of pieces, the nearest first, each one with its own dark
// edge. A frame is put together once and then asked pixel by pixel.

type Ink = [edge: RGBA, dark: RGBA, base: RGBA, light: RGBA, hot: RGBA];
interface Piece { box: [x0: number, y0: number, x1: number, y1: number]; at: (x: number, y: number) => RGBA | null }
type Rod = [x0: number, y0: number, x1: number, y1: number, r0: number, r1: number];

const ink = (...c: string[]): Ink => c.map((v) => hex(v)) as Ink;
const ICE = ink('#16206c', '#4d8df0', '#8fd2ff', '#d6f4ff', '#ffffff');
const DEEP = ink('#0c1450', '#2338b4', '#3f6fe8', '#7db8ff', '#c4ecff');
const FAR = ink('#101a5c', '#1b2f9c', '#2450e8', '#2f7cf4', '#4fb4ff');
const COLD = ink('#141f78', '#2450e8', '#3fa4ff', '#8ff2ff', '#ffffff');
const HEAT = ink('#4a0f22', '#c42a1c', '#ff6a24', '#ffc04a', '#fff4cc');
const COAL = ink('#140c18', '#2c2030', '#46364c', '#6c5870', '#ff7a2c');
const WATER = ink('#122466', '#2458c8', '#3f9cf0', '#8fe0ff', '#ffffff');
const GOLD = ink('#4a0f22', '#e0481c', '#ffa030', '#ffdc7a', '#fffbe6');

function drawing(w: number, h: number, frames: number, build: (n: number) => Piece[], standing = false): FxArt {
  const done: Piece[][] = [];
  return {
    frames, w, h, standing,
    at: (n, x, y) => {
      if (Math.abs(x) > w / 2 - 1.6 || Math.abs(y) > h / 2 - 1.6) return null;
      for (const { box: b, at } of (done[n] ??= build(n))) {
        if (x < b[0] || y < b[1] || x > b[2] || y > b[3]) continue;
        const c = at(x, y);
        if (c) return c;
      }
      return null;
    },
  };
}

const reachOf = (pts: Pt[], m: number): Piece['box'] => {
  const [xs, ys] = [pts.map((q) => q[0]), pts.map((q) => q[1])];
  return [Math.min(...xs) - m, Math.min(...ys) - m, Math.max(...xs) + m, Math.max(...ys) + m];
};

/** Several rods as one body: a single edge around them all, lit from above and ahead. `plumes` draws rows of small feathers. */
function flesh(rods: Rod[], c: Ink, rim = 1.3, plumes = false): Piece {
  return {
    box: reachOf(rods.flatMap((r): Pt[] => [[r[0], r[1]], [r[2], r[3]]]), Math.max(...rods.flatMap((r) => [r[4], r[5]]))),
    at: (x, y) => {
      let [best, lit] = [1e9, 0];
      for (const [x0, y0, x1, y1, r0, r1] of rods) {
        const [dx, dy] = [x1 - x0, y1 - y0];
        const t = clamp(((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy || 1), 0, 1);
        const [ox, oy] = [x - x0 - dx * t, y - y0 - dy * t];
        const r = r0 + (r1 - r0) * t;
        const q = Math.sqrt(ox * ox + oy * oy) - r;
        if (q < best) [best, lit] = [q, (ox * 0.45 - oy * 0.9) / Math.max(1, r)];
      }
      if (best > 0) return null;
      if (best > -rim) return c[0];
      if (plumes && best < -2.4) {
        const row = Math.floor(y / 6);
        const u = wrap(x + row * 4.5, 9) - 4.5;
        const v = wrap(y, 6) - 5 + u * u * 0.24;
        if (v > -0.9 && v < 0.5) return lit > 0.26 ? c[2] : c[1];
      }
      return lit > 0.62 ? c[4] : lit > 0.26 ? c[3] : lit < -0.3 ? c[1] : c[2];
    },
  };
}

/** A line of points as rods that get thinner. */
const chain = (pts: Pt[], r: (t: number) => number): Rod[] => pts.slice(1).map((q, i) => [...pts[i], ...q, r(i / (pts.length - 1)), r((i + 1) / (pts.length - 1))] as Rod);

/** A feather: vane with a quill and open barbs; from `burn` on, it is a flame of the colors `f`. */
function quill(x0: number, y0: number, deg: number, long: number, wide: number, c: Ink, f: Ink, burn = 0.7, curl = 0): Piece {
  const [ux, uy] = [Math.cos(deg * RAD), -Math.sin(deg * RAD)];
  return {
    box: reachOf([[x0, y0], [x0 + ux * long, y0 + uy * long]], wide + Math.abs(curl) + 1),
    at: (x, y) => {
      const u = ((x - x0) * ux + (y - y0) * uy) / long;
      if (u <= 0 || u >= 1) return null;
      const off = (y - y0) * ux - (x - x0) * uy - curl * Math.sin(u * 3.1);
      const half = wide * Math.sqrt(Math.sin(Math.min(1, u * 0.66 + 0.16) * Math.PI)) * (u > 0.72 ? (1 - u) / 0.28 : 1);
      const e = Math.abs(off);
      if (e > half) return null;
      if (e > half - 1.15) return u > burn + 0.04 ? f[1] : c[0];
      // The flame starts in points, not in a straight line
      const v = u + (wrap(off + 40, 3.4) - 1.7) * 0.045;
      if (v > burn) return v < burn + 0.07 ? f[1] : e < half * 0.34 ? f[4] : v > burn + 0.17 ? f[3] : f[2];
      if (e < 0.7) return c[4];
      if (u > 0.3 && wrap(u * long - e * 1.3, 8) < 1) return c[1];
      return off < 0 ? c[3] : c[2];
    },
  };
}

/** An icicle: two faces, a line of light and a glint that moves. */
function shard(x0: number, y0: number, deg: number, long: number, wide: number, c: Ink, glint = 0): Piece {
  const [ux, uy] = [Math.cos(deg * RAD), -Math.sin(deg * RAD)];
  return {
    box: reachOf([[x0, y0], [x0 + ux * long, y0 + uy * long]], wide + 1),
    at: (x, y) => {
      const u = ((x - x0) * ux + (y - y0) * uy) / long;
      if (u < 0 || u > 1) return null;
      const off = (y - y0) * ux - (x - x0) * uy;
      const half = wide * (u < 0.24 ? 0.55 + (u / 0.24) * 0.45 : (1 - u) / 0.76);
      if (Math.abs(off) > half) return null;
      if (Math.abs(off) > half - (wide < 3.4 ? 0.7 : 1.1) || u < 1.1 / long) return u > 0.74 ? c[1] : c[0];
      const ridge = Math.sin(u * 5) * wide * 0.16;
      if (Math.abs(off - ridge) < 0.6) return c[4];
      if (wrap(u + off * 0.03 - glint, 1) < 0.09) return c[4];
      return off < ridge ? c[3] : u > 0.6 ? c[2] : c[1];
    },
  };
}

/** A tongue of fire that waves. */
function flame(x0: number, y0: number, deg: number, long: number, wide: number, ph: number, c: Ink): Piece {
  const [ux, uy] = [Math.cos(deg * RAD), -Math.sin(deg * RAD)];
  return {
    box: reachOf([[x0 - ux * wide, y0 - uy * wide], [x0 + ux * long, y0 + uy * long]], wide * 1.7 + 1),
    at: (x, y) => {
      const u = ((x - x0) * ux + (y - y0) * uy) / long;
      const low = wide / long;
      if (u < -low || u > 1) return null;
      const off = (y - y0) * ux - (x - x0) * uy - Math.sin(u * 5.2 - ph) * wide * 0.62 * Math.max(0, u);
      const half = u < 0 ? wide * Math.sqrt(1 - (u / low) ** 2) : wide * (1 - u) ** 0.8;
      const e = Math.abs(off) / Math.max(0.3, half);
      if (e > 1) return null;
      const k = e + Math.max(0, u) * 0.42;
      return e > 1 - 1.1 / Math.max(1.2, half) ? c[1] : k < 0.4 ? c[4] : k < 0.68 ? c[3] : k < 1 ? c[2] : c[1];
    },
  };
}

/** A flat shape between points. `tone` picks the color from how far inside the edge it is. */
function plane(pts: Pt[], tone: (x: number, y: number, deep: number) => RGBA): Piece {
  return {
    box: reachOf(pts, 0),
    at: (x, y) => {
      let [inside, deep] = [false, 1e9];
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const [a, b] = [pts[i], pts[j]];
        if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) inside = !inside;
        const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
        const t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1);
        deep = Math.min(deep, Math.sqrt((x - a[0] - dx * t) ** 2 + (y - a[1] - dy * t) ** 2));
      }
      return inside ? tone(x, y, deep) : null;
    },
  };
}

const spark = (x: number, y: number, r: number, c: RGBA, edge: RGBA): Piece => ({
  box: [x - r - 1, y - r - 1, x + r + 1, y + r + 1],
  at: (px, py) => {
    const d = Math.abs(px - x) + Math.abs(py - y);
    return d < r * 0.62 ? c : d < r ? edge : null;
  },
});

/** The cut of a blade: a crescent from `from` to `to`, thickest near the end. */
function cut(cx: number, cy: number, r: number, from: number, to: number, thick: number, c: Ink, flat = 1): Piece {
  return {
    box: [cx - r - 1, cy - r * flat - 1, cx + r + 1, cy + r * flat + 1],
    at: (x, y) => {
      const [px, py] = [x - cx, (cy - y) / flat];
      const d = Math.hypot(px, py);
      if (d > r || d < r - thick) return null;
      const t = wrap((Math.atan2(py, px) / RAD - from) * Math.sign(to - from), 360) / Math.abs(to - from);
      if (t > 1) return null;
      const w = thick * Math.sin(Math.min(1, t * 0.8 + 0.04) * Math.PI) ** 0.7;
      const e = (r - d) / Math.max(0.1, w);
      return e > 1 ? null : e < 0.2 ? c[1] : e < 0.42 ? c[3] : e < 0.8 ? c[4] : c[2];
    },
  };
}

const beat = (n: number, of = 4) => (n / of) * TAU;
const pick5 = (n: number, v: number[]) => v[n];
const polar = (x: number, y: number, deg: number, r: number, flat = 1): Pt => [x + Math.cos(deg * RAD) * r, y - Math.sin(deg * RAD) * r * flat];

/**
 * A wing of the great figures, to the left with `s` 1 and to the right with -1. The
 * shoulder is at x, y; it breathes with `ph`. From the front: short feathers, arm, long ones.
 */
function greatWing(x: number, y: number, s: number, size: number, c: Ink, down: Ink, f: Ink, ph: number, n: number): Piece[] {
  const on = (deg: number) => (s > 0 ? 180 - deg : deg);
  const open = Math.sin(ph) * 2.2;
  const elbow = polar(x, y, on(48 + open), 17 * size);
  const wrist = polar(...elbow, on(84 + open), 15 * size);
  const arm = (t: number): Pt => (t < 0.5 ? lerp([x, y], elbow, t * 2) : lerp(elbow, wrist, t * 2 - 1));
  const out: Piece[] = [];
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    out.push(quill(...arm(0.12 + 0.88 * t), on(-30 + 92 * t + open), (13 + 5 * t) * size, 4.2 * size, down, down, 1.1));
  }
  out.push(flesh(chain([[x, y], elbow, wrist], (t) => (4 - 1.6 * t) * size), down));
  for (let i = n - 1; i >= 0; i--) {
    const t = i / (n - 1);
    out.push(quill(...arm(0.1 + 0.9 * t), on(-36 + 128 * t + open * (1 + t) + Math.sin(ph + i) * 1.4), (22 + 15 * t) * size, 4.6 * size, c, f, 0.66 + Math.sin(ph * 1 + i * 2.1) * 0.05));
  }
  return out;
}

// ---- Swan of Blue Fire

const swanFx: FusionArt['fx'] = {
  // The blade cuts, ice grows out of the cut, and what is left of it burns
  edge: drawing(66, 66, 5, (n) => {
    const list: Piece[] = [];
    const grow = pick5(n, [0, 0.55, 1, 0.92, 0.5]);
    const away = pick5(n, [0, 0, 1, 5, 9]);
    if (n < 4) list.push(cut(-12, 0, 25 + n, 66 - n * 4, pick5(n, [0, -62, -66, -40]), pick5(n, [6, 8, 6, 3]), COLD));
    for (let k = 0; k < 6; k++) {
      const a = 58 - k * 23;
      if (!grow || (n === 1 && k > 4)) continue;
      const p = polar(-12, 0, a, 21 + away + (k % 2) * 2);
      const long = (k % 2 ? 12 : 19) * grow;
      list.push(k % 2 ? flame(...p, a + 8, long + 3, 3.4 * grow + 0.6, n * 2 + k, COLD) : shard(...p, a, long, 4.8 * grow + 0.4, ICE, n * 0.3));
    }
    for (let k = 0; k < 5; k++) if (n > 1) list.push(spark(...polar(-12, 0, 70 - k * 34, 14 + n * 4.4 + hash2(k, 1, 7) * 5), 2.4, COLD[4], COLD[2]));
    return list;
  }),

  // Burning Hail: a knot of ice that falls point first, with the fire behind it
  echo: drawing(36, 50, 4, (n) => [
    shard(0, -3, -90, 25, 7.6, ICE, n / 4),
    shard(-4, -4, -112, 15, 4.6, ICE, n / 4 + 0.4),
    shard(4, -4, -68, 15, 4.6, DEEP, n / 4 + 0.6),
    shard(-3, -1, 150, 10, 3.6, ICE),
    shard(3, -1, 30, 10, 3.6, DEEP),
    flame(0, -4, 90 + Math.sin(beat(n)) * 5, 19, 5.4, beat(n), COLD),
    flame(-6, -3, 100, 15 + (n % 2) * 2, 4, beat(n) + 2, DEEP),
    flame(6, -3, 80, 17 - (n % 2) * 2, 4, beat(n) + 4, DEEP),
  ]),

  // Frozen Blaze: the dancer that was, made of fire that froze, kicks from the other side
  second: drawing(58, 76, 5, (n) => {
    const base = (h: number): Piece[] => [-14, -5, 5, 13].map((x, k) => flame(x - 5, 34, 90, h * (k % 2 ? 1 : 0.72), 4, n * 1.9 + k * 1.7, k % 2 ? COLD : DEEP));
    if (n === 0) return [shard(-5, 36, 90, 34, 6, ICE, 0.2), shard(-13, 36, 104, 20, 4.4, ICE), shard(4, 36, 76, 22, 4.4, DEEP), ...base(30)];
    if (n === 4) {
      // It breaks, and the pieces go on with the kick
      const bits: Piece[] = [[-8, -20, 100, 9], [-2, -6, 40, 10], [10, -12, 20, 11], [19, -4, -10, 8], [-12, 4, 170, 9], [2, 10, -40, 9], [-7, 20, 250, 9]].map(([x, y, a, l]) => shard(x, y, a, l, 3, ICE));
      return [...bits, spark(14, -24, 2.6, COLD[4], COLD[2]), spark(-18, -10, 2.6, COLD[4], COLD[2]), spark(8, 2, 2.6, COLD[4], COLD[2]), ...base(15)];
    }
    const foot: Pt = n === 1 ? [8, 7] : n === 2 ? [21, -15] : [21, -8];
    const knee: Pt = n === 1 ? [10, -5] : [9, -4];
    const lean = n === 1 ? 2 : -4;
    const neck: Pt = [-3 + lean, -15];
    const list: Piece[] = [];
    if (n === 2) list.push(cut(-2, 4, 29, -58, 50, 6, COLD));
    list.push(
      shard(neck[0] - 2, neck[1] - 8, 118, 8, 2, ICE),
      shard(neck[0] + 1, neck[1] - 9, 88, 9, 2, ICE),
      shard(neck[0] + 4, neck[1] - 8, 60, 8, 2, ICE),
      spark(neck[0] + 4, neck[1] - 4, 2, hex('#ffb04a'), hex('#ff7a2a')),
      flesh([[neck[0], neck[1] - 4.6, neck[0] + 1, neck[1] - 4.4, 5, 4.8]], ICE),
      flame(neck[0] - 4, neck[1] - 5, 200 + n * 6, 14, 3.8, n * 2, COLD),
      flesh([[neck[0], neck[1] + 3, neck[0] + 9, neck[1] - 2, 2, 1.7], [neck[0] + 9, neck[1] - 2, neck[0] + 14, neck[1] - 10, 1.7, 1.4]], ICE),
      flesh([[...neck, -4, -2, 5, 3.8]], ICE),
      ...[200, 232, 262, 292, 322, 350].map((a, i) => quill(-4, 0, a + n * 3, i === 0 || i === 5 ? 17 : 14, 4, ICE, COLD, 0.6)),
      flesh([[-3, 2, ...knee, 4, 3.4], [...knee, ...foot, 3.4, 2.4]], ICE),
      shard(foot[0] - 3, foot[1] + 3, n === 1 ? -40 : 24, 11, 2.2, COLD),
      flesh([[-5, 2, -3, 18, 4, 3.2], [-3, 18, -6, 32, 3.2, 2.4]], DEEP),
      flesh([[neck[0] - 1, neck[1] + 3, neck[0] - 11, neck[1] - 3, 2.2, 1.6]], DEEP),
      quill(neck[0] - 3, neck[1] + 4, 140, 19, 4.4, DEEP, COLD, 0.6),
      quill(neck[0] - 3, neck[1] + 5, 164, 16, 4.4, DEEP, COLD, 0.6),
      ...base(n === 3 ? 15 : 20)
    );
    return list;
  }, true),

  // Winter Against Summer: the neck of a swan of ice comes out of the floor, burns behind and bites ahead
  best: drawing(50, 104, 4, (n) => {
    const s = Math.sin(beat(n));
    const spine: Pt[] = [[-4, 54], [1, 40], [0, 26], [-7, 11], [-11, -5], [-9, -19 + s], [-4, -28 + s]];
    const bite = 7 + s * 3;
    const [hx, hy] = [-1, -32 + s];
    // The two halves of the beak, `up` 1 and -1
    const beak = (up: number, c: Ink): Piece => plane([[hx + 2, hy - 6 * up], [hx + 12, hy - (3 + bite * 0.8) * up], [hx + 23, hy - bite * up], [hx + 13, hy - bite * 0.32 * up], [hx + 3, hy + 1]], (_, y, d) => (d < 1.1 ? c[0] : (y - hy) * up < -bite * 0.6 ? c[3] : c[1]));
    return [
      spark(hx + 3, hy - 3, 3.2, hex('#ffd070'), hex('#ff7a2a')),
      beak(1, DEEP),
      beak(-1, DEEP),
      flame(hx + 6, hy + 0.5, 0, 16, 3.4, beat(n), COLD),
      ...[136, 110, 84, 60].map((a, i) => shard(hx - 5 + i * 3, hy - 5, a, 15 - Math.abs(i - 1) * 2, 3.4, ICE, n / 4)),
      flesh([[hx - 1, hy, hx + 4, hy, 8.4, 6.6]], ICE),
      // Icicles ahead of the breast, like the teeth of a trap
      ...[[-5, -9, 14, 21], [-2, 3, 2, 23], [4, 16, 8, 20], [5, 29, -2, 19], [4, 41, 6, 20], [2, 50, 2, 20]].map(([x, y, a, l], i) => shard(x, y, a + Math.sin(beat(n) + i) * 2, l, 5.4, i % 2 ? DEEP : ICE, n / 4 + i * 0.2)),
      flesh(chain(spine, (t) => 13 - 6 * t ** 0.7), ICE, 1.4, true),
      ...[[-12, -24, 132], [-14, -12, 142], [-12, 1, 144], [-7, 14, 140], [-6, 27, 132], [-7, 40, 124], [-9, 50, 112]].map(([x, y, a], i) => flame(x, y, a - 12, 17 + ((n + i) % 2) * 3, 5.6, beat(n) + i * 1.8, i % 2 ? COLD : DEEP)),
    ];
  }, true),

  // The swan itself, crowned, with both wings up
  avatar: drawing(124, 114, 4, (n) => {
    const ph = beat(n);
    const s = Math.sin(ph);
    const [hx, hy] = [12, -29 + s * 0.8];
    const spine: Pt[] = [[8, 36], [10, 30], [10, 22], [3, 11], [-5, 0], [-8, -11], [-5, -22], [2, -29 + s * 0.8], [hx - 2, hy]];
    const crown: Piece[] = [[-9, 2, 140, 13], [-6, -4, 118, 18], [0, -7, 97, 22], [6, -7, 74, 18], [10, -5, 52, 12]].map(([x, y, a, l], i) => shard(hx + x, hy + y, a, l, 3.6, i % 2 ? DEEP : ICE, n / 4 + i * 0.17));
    const mouth = [1.5, 2.2, 3, 2.2][n];
    return [
      // The eye, the only ember, in the black of the mask
      spark(hx + 7.5, hy - 1, 3.4, hex('#fff0a8'), hex('#ff8a2a')),
      plane([[hx + 2, hy - 1], [hx + 7, hy - 5], [hx + 14, hy - 5], [hx + 18, hy - 1], [hx + 14, hy + 5], [hx + 7, hy + 4]], (_, y) => (y < hy - 3 ? DEEP[1] : DEEP[0])),
      // Beak: two halves with the blue fire between them
      plane([[hx + 11, hy - 6], [hx + 18, hy - 7], [hx + 28, hy - 2], [hx + 38, hy + 2], [hx + 40, hy + 5], [hx + 28, hy + 4], [hx + 13, hy + 3]], (x, y, d) => (d < 1.2 ? DEEP[0] : y < hy - 3 + (x - hx - 11) * 0.22 ? DEEP[3] : DEEP[1])),
      plane([[hx + 10, hy + 5 + mouth], [hx + 26, hy + 6 + mouth], [hx + 36, hy + 6 + mouth], [hx + 27, hy + 10 + mouth], [hx + 13, hy + 9 + mouth]], (_, y, d) => (d < 1.2 ? DEEP[0] : y < hy + 7 + mouth ? DEEP[2] : DEEP[1])),
      flame(hx + 13, hy + 5 + mouth * 0.4, -2, 26, 3.4, ph, COLD),
      ...crown,
      flesh([[hx - 2, hy, hx + 5, hy, 10, 7.6], [hx - 1, hy + 3, hx + 7, hy + 5, 7, 5]], ICE),
      // The ribbon of the dancer, tied where the neck begins
      flesh([[-3, 24, 21, 27, 2.6, 2.6]], ink('#5c1450', '#c03a94', '#ff7fc4', '#ffb8e0', '#ffe4f4')),
      flesh([[-3, 24, -13, 17, 1.6, 4], [-3, 24, -14, 30, 1.6, 3.6], [-3, 24, -8, 40 + s * 2, 1.8, 1.4]], ink('#5c1450', '#c03a94', '#ff7fc4', '#ffb8e0', '#ffe4f4')),
      // Breast, in rows of short feathers that begin under the ribbon
      ...[[1, 27, 260], [10, 28, 268], [18, 28, 278], [-5, 33, 250], [4, 34, 262], [14, 35, 272], [23, 34, 288], [-9, 38, 240], [-2, 40, 256], [9, 41, 269], [19, 40, 280], [26, 38, 298]].map(([x, y, a]) => quill(x, y, a, 15, 6.2, ICE, ICE, 1.1)),
      flesh(chain(spine, (t) => 13.4 - 6.6 * t ** 0.6), ICE, 1.4, true),
      flesh([[-3, 36, 18, 36, 11, 10]], ICE),
      // Flames down the nape
      ...[[-13, -25, 160], [-15, -14, 166], [-14, -3, 172], [-9, 8, 178], [-4, 18, 176]].map(([x, y, a], i) => flame(x + 5, y, a - 18, 17 + ((n + i) % 2) * 3, 4.8, ph + i * 1.7, i % 2 ? DEEP : COLD)),
      ...greatWing(-9, 40, 1, 1.12, ICE, ink('#16206c', '#8fc4ff', '#cfeaff', '#ffffff', '#ffffff'), COLD, ph, 8),
      ...greatWing(22, 40, -1, 0.95, DEEP, ink('#0c1450', '#3f6fe8', '#6fa8ff', '#a8d8ff', '#d6f4ff'), COLD, ph + 1, 7),
      // The fire that it carries, taller than its wings
      ...[[-38, 34, 48, 104], [-25, 26, 56, 100], [20, 34, 44, 84], [32, 34, 56, 80], [46, 32, 36, 72]].map(([x, y, l, a], i) => flame(x, y, a, l + ((n + i) % 2) * 5, 8, ph + i * 1.9, FAR)),
    ];
  }),

  // A rose of frost: icicles and flames that take turns around an empty middle
  crest: drawing(98, 98, 4, (n) => {
    const list: Piece[] = [];
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * 360 + 90;
      const tall = 0.74 + 0.26 * Math.sin(a * RAD);
      list.push(k % 2
        ? flame(...polar(0, 0, a, 28), a, 17 * tall + ((n + (k >> 1)) % 2) * 3, 4.4, beat(n) + k, COLD)
        : shard(...polar(0, 0, a, 24), a, 23 * tall, 4.6, ICE, n / 4 + k * 0.1));
    }
    // Short arcs that go around between them
    for (let k = 0; k < 7; k++) list.push(cut(0, 0, 26, (k + n / 4) * 51.4, (k + n / 4) * 51.4 + 36, 3, COLD));
    return list;
  }),
};

// ---- Dancer of Ash

const dancerFx: FusionArt['fx'] = {
  // Two cuts of a skate that cross, one of frost and one of fire, and the ash that is left
  edge: drawing(66, 66, 5, (n) => {
    const list: Piece[] = [];
    const [r, t] = [30, pick5(n, [7, 7.5, 6, 3.6, 0])];
    if (n < 4) list.push(cut(-23, 14, r + 6, 84 - n * 6, pick5(n, [30, -22, -26, -10]), t, ICE));
    if (n > 0 && n < 4) list.push(cut(-23, -14, r + 6, -84 + n * 4, pick5(n, [0, -8, 26, 14]), t, HEAT));
    for (let k = 0; k < 8; k++) {
      if (n < 1) break;
      const up = k % 2 === 0;
      const a = (up ? 74 - k * 11 : -74 + k * 10);
      const p = polar(-23, up ? 14 : -14, a, 33 + n * 2 + hash2(k, 5, 3) * 4);
      const size = pick5(n, [0, 7, 11, 13, 10]);
      if (Math.abs(p[0]) > 21 || Math.abs(p[1]) > 22) continue;
      list.push(n > 2 && !up ? quill(...p, a - 60, size + 2, 3.8, COAL, HEAT, 0.6) : up ? shard(...p, a, size, 3.2, ICE) : flame(...p, a, size, 3, n + k, HEAT));
    }
    return list;
  }),

  // Ring of Embers: feathers of ash that burn, one behind the other, around her
  echo: drawing(90, 80, 4, (n) => {
    const list: Piece[] = [];
    const N = 11;
    for (let k = 0; k < N; k++) {
      const a = ((k + n / 4) / N) * 360;
      const p: Pt = [Math.cos(a * RAD) * 32, -Math.sin(a * RAD) * 27.5];
      const go = Math.atan2(Math.cos(a * RAD) * 30, -Math.sin(a * RAD) * 35) / RAD;
      list.push(quill(p[0], p[1], go - 6, 23, 5.4, COAL, HEAT, 0.5, -2.4));
      list.push(flame(...polar(p[0], p[1], a, 1), a + 34, 11 + ((n + k) % 2) * 2, 3, beat(n) + k, GOLD));
    }
    return list;
  }),

  // The Thaw: a wave of melted ice, with floes on its back and the fire that pushes it from below
  second: drawing(56, 60, 4, (n) => {
    const s = Math.sin(beat(n));
    const lip: Pt[] = [[-16, 4], [-8, -7], [2, -13 + s], [12, -14 + s], [19, -8 + s], [20, 0 + s]];
    const body: Pt[] = [[-26, 28.6], [-23, 16], [-16, 3], [-8, -8], [2, -14 + s], [12, -15 + s], [19, -10 + s], [21, 0 + s], [16, -3 + s], [10, -4], [5, 1], [4, 9], [8, 18], [16, 24], [25, 28.6]];
    return [
      // Foam on the lip, and drops that leave it
      ...lip.slice(2).map(([x, y], i) => flesh([[x, y, x + 1, y, 3.4 + ((i + n) % 2) * 0.8, 3]], ink('#2458c8', '#8fe0ff', '#d6f4ff', '#ffffff', '#ffffff'))),
      ...[0, 1, 2].map((k) => spark(13 + k * 4, 5 + wrap(k * 6 + n * 3, 12), 2.4, WATER[4], WATER[3])),
      ...[-21, -12, -3, 6, 15].map((x, k) => flame(x, 25, 74, 11 + ((n + k) % 2) * 3, 3.6, beat(n) + k * 2, k % 2 ? GOLD : HEAT)),
      plane(body, (x, y, d) => {
        if (d < 1.2) return WATER[0];
        // Stripes that go up the wave and over it
        const turn = Math.atan2(y - 8, x - 13);
        const far = Math.hypot(x - 13, y - 8);
        const band = wrap(far - turn * 2, 8.4);
        return wrap(turn * 5 - n * 1.57 + far * 0.1, TAU) < 0.7 && band > 3 ? WATER[4] : band < 1.5 ? WATER[3] : band < 5 ? WATER[2] : WATER[1];
      }),
      // Floes that the wave carries on its back
      shard(-9, 0, 112 + s * 3, 24, 5.4, ICE, n / 4),
      shard(-15, 8, 132 - s * 3, 19, 5, ICE, n / 4 + 0.5),
      shard(-1, -8, 92 + s * 2, 17, 4.6, DEEP, n / 4 + 0.3),
      shard(-20, 18, 150 + s * 2, 9, 4, DEEP, n / 4 + 0.7),
    ];
  }, true),

  // Last Dance of the Swan: two wings closed around her, a beak of white fire at the point
  best: drawing(64, 88, 3, (n) => {
    const ph = beat(n, 3);
    // The head from above: the black mask, an eye for each wing, and the beak
    const list: Piece[] = [
      spark(-3.6, 21, 2.2, ICE[4], ICE[2]),
      spark(3.6, 21, 2.2, GOLD[4], HEAT[2]),
      plane([[-3.6, 26], [3.6, 26], [2.6, 34], [0, 41.6], [-2.6, 34]], (x, _, d) => (d < 0.9 ? HEAT[1] : x < 0 ? GOLD[4] : GOLD[3])),
      plane([[-7, 17], [0, 11], [7, 17], [6.4, 24], [3, 29], [0, 27], [-3, 29], [-6.4, 24]], (x, y, d) => (d < 1.1 ? COAL[0] : y < 16 ? COAL[3] : x < 0 ? COAL[2] : COAL[1])),
    ];
    for (const s of [-1, 1]) {
      const [c, f] = s < 0 ? [ICE, COLD] : [HEAT, GOLD];
      const wave = Math.sin(ph + (s > 0 ? 1 : 0)) * 1.6;
      for (const [i, [a, long]] of [[58, 25], [46, 34], [35, 45], [25, 56]].entries()) {
        list.push(quill(s * (4 + i * 0.6), 22 - i, 90 - s * (a + wave * (1 - i * 0.12)), long + ((n + i) % 3), 6.8, c, f, 0.6 + ((n + i) % 3) * 0.05, -s * 5));
      }
      for (const [x, y, l] of [[20, 0, 26], [11, 18, 22]]) list.push(flame(s * x, y, 90 - s * 14, l + ((n + x) % 3) * 3, 5, ph + x, s < 0 ? DEEP : GOLD));
    }
    return list;
  }),

  // What she has become: the mask, the crown of two fires, a wing of winter and one of summer
  avatar: drawing(124, 114, 4, (n) => {
    const ph = beat(n);
    const s = Math.sin(ph);
    const y0 = -12 + s * 0.7;
    const skin = ink('#4a2438', '#d8a0a4', '#ffd8cc', '#fff0e6', '#fff8f2');
    const ash = ink('#2a1c34', '#8a7c98', '#c4b8d0', '#e8e0ee', '#ffffff');
    const eye = (x: number, w: number, c: Ink): Piece => plane([[x - w, y0 + 1.6], [x - 1, y0 - 1.6], [x + w, y0 - 2.6], [x + w - 1, y0 + 1.4], [x, y0 + 2.4]], (px) => (Math.abs(px - x - 1) < 1.7 ? c[2] : c[4]));
    const lock = (pts: Pt[], r: number): Piece => flesh(chain(pts, (t) => r * (1 - 0.8 * t)), ash);
    return [
      plane([[6, y0 + 14.6], [8.6, y0 + 13.4], [10, y0 + 14], [11.4, y0 + 13.4], [13.6, y0 + 14.6], [10, y0 + 17]], (_, y) => (y < y0 + 15 ? hex('#a81c38') : hex('#ea4a50'))),
      eye(3, 4.4, ICE),
      eye(16.4, 3.8, HEAT),
      // The mask of a swan: two wings of black, and the ember of the beak at its point
      plane([[7.4, y0 + 2.6], [10.4, y0 + 1], [13.4, y0 + 2.6], [12, y0 + 7], [10.4, y0 + 9.4], [8.8, y0 + 7]], (x) => (x < 10.4 ? HEAT[3] : HEAT[2])),
      plane([[-10, y0 - 9.6], [-3, y0 - 7], [3, y0 - 6.4], [7.4, y0 - 4.4], [10.4, y0 - 8.4], [13, y0 - 4.6], [18, y0 - 7], [25.6, y0 - 10], [24, y0 - 1], [21, y0 + 5.4], [17, y0 + 7.4], [13, y0 + 4.4], [7.6, y0 + 4.4], [2, y0 + 8.4], [-4, y0 + 5.4], [-7, y0 - 1]], (_, y, d) => (d < 1 ? COAL[0] : y < y0 - 4 ? COAL[2] : COAL[1])),
      // Fringe over the forehead, and a lock at each cheek
      lock([[11, y0 - 18], [5, y0 - 15], [-1, y0 - 9.5]], 4.6),
      lock([[9, y0 - 19], [1, y0 - 18], [-7, y0 - 12], [-11, y0 - 2], [-9, y0 + 11]], 6),
      lock([[9, y0 - 19], [17, y0 - 17], [23, y0 - 10], [26, y0], [24, y0 + 12]], 5.6),
      flesh([[6, y0 - 3, 10, y0 - 3, 15, 14], [8, y0 + 7, 10, y0 + 10, 12, 9.4]], skin),
      // Crown: feathers of ice on one side and of fire on the other
      ...[[-12, 158, 19], [-7, 136, 22], [0, 114, 25]].map(([x, a, l], i) => quill(x, y0 - 14 - i * 3, a + s * 1.5, l, 5, ICE, COLD, 0.68)),
      ...[[8, 92, 27], [14, 70, 25], [20, 46, 20]].map(([x, a, l], i) => flame(x, y0 - 19 + i * 3, a, l + ((n + i) % 2) * 2.4, 5.6, ph + i * 1.6, i === 1 ? GOLD : HEAT)),
      // Her hair, down to the shoulders
      lock([[-10, y0 + 2], [-15, y0 + 14], [-14, y0 + 26], [-22 - s, y0 + 38]], 9),
      lock([[-4, y0 + 8], [-8, y0 + 20], [-6, y0 + 32]], 7),
      lock([[22, y0 + 4], [25, y0 + 15], [23, y0 + 24], [29 + s, y0 + 33]], 6.4),
      flesh([[0, y0 - 6, 9, y0 - 6, 19, 18]], ash),
      // Neck, a collar with a buckle, and the coat with the fur of the skater turned to ash
      flesh([[9, y0 + 28, 9.1, y0 + 28, 4.2, 4.2]], HEAT),
      flesh([[2, y0 + 27, 15, y0 + 27, 3.4, 3.4]], COAL),
      flesh([[8.6, y0 + 16, 8, y0 + 32, 6.4, 7]], skin),
      // The skirt begins, with its hem still on fire
      ...[[-3, 252], [6, 269], [15, 287], [-9, 232], [1, 259], [11, 280], [21, 306]].map(([x, a], i) => quill(x, i < 3 ? 40 : 37, a, i < 3 ? 15 : 17, 5.4, COAL, HEAT, 0.6)),
      plane([[-2, 24], [6, 34], [14, 24], [17, 28], [8, 46], [5, 46], [-6, 29]], (x, y, d) => (d < 1.2 ? ash[0] : wrap(y * 0.8 + Math.abs(x - 6), 6) < 1.4 ? ash[1] : x < 6 ? ash[3] : ash[2])),
      ...[[-16, 28, 205], [-19, 30, 182], [-17, 27, 158]].map(([x, y, a]) => quill(x + 5, y, a, 15, 4.6, ink('#16206c', '#8fc4ff', '#cfeaff', '#ffffff', '#ffffff'), ICE, 1.1)),
      ...[[24, 28, -25], [27, 29, -2], [25, 27, 22]].map(([x, y, a], i) => flame(x - 3, y, a, 14 + ((n + i) % 2) * 2, 4.4, ph + i * 2, i === 1 ? GOLD : HEAT)),
      flesh([[-11, 32, 22, 32, 8, 8], [-1, 38, 13, 38, 11, 11]], COAL, 1.4),
      ...greatWing(-12, 40, 1, 1.1, ICE, ink('#16206c', '#8fc4ff', '#cfeaff', '#ffffff', '#ffffff'), COLD, ph, 8),
      ...greatWing(25, 40, -1, 0.94, HEAT, ink('#4a0f22', '#f0641c', '#ffa030', '#ffd87a', '#fff4cc'), GOLD, ph + 1, 8),
    ];
  }),

  // Half a snowflake and half a sun, that never touch
  crest: drawing(98, 98, 4, (n) => {
    const list: Piece[] = [];
    for (const a of [105, 142, 180, 218, 255]) {
      const tilt = a + Math.sin(beat(n)) * 1.5;
      list.push(shard(...polar(-3, 0, tilt, 25), tilt, 22, 4.4, ICE, n / 4 + a * 0.01));
      for (const s of [-1, 1]) list.push(shard(...polar(-3, 0, tilt + s * 2, 33), tilt + s * 50, 12, 3, ICE));
    }
    for (let k = 0; k < 7; k++) {
      const a = 75 - k * 25;
      list.push(flame(...polar(3, 0, a, 28), a, (k % 2 ? 13 : 18) + ((n + k) % 2) * 2, k % 2 ? 3.6 : 5, beat(n) + k * 1.4, k % 2 ? GOLD : HEAT));
    }
    list.push(cut(-3, 0, 27, 96, 264, 3, COLD), cut(3, 0, 27, -84, 84, 3.4, HEAT));
    return list;
  }),
};

// -------------------------------------------------------------- the fusions

const BLUE: Tones = ['#ffffff', '#b8f4ff', '#3fb4ff', '#2a4fe0', '#101a5c'];
const ASH: Tones = ['#fff6dc', '#ffc35a', '#ff5a2a', '#8a2440', '#20141f'];

const swan: FusionArt = {
  colors: [
    { skin: '#a8d8f8', hair: '#dcf1ff', primary: '#7cc4f8', secondary: '#1f48e4', accent: '#ff7fc4', metal: '#bff3ff', boot: '#141c5e', glow: '#7ff6ff' },
    { skin: '#6a58c8', hair: '#d8ccff', primary: '#5a4cc4', secondary: '#c22fe0', accent: '#5cf0c8', metal: '#e4dcff', boot: '#1c1048', glow: '#ff9cf4' },
  ],
  aura: [['#2f6bff', '#a8f6ff'], ['#a030f0', '#ffc0fa']],
  line: ['#0c1450', '#1a0c40'],
  tones: BLUE,
  kit: swanKit,
  head: swanHead,
  headAt: [0, 4],
  palette: (c) => ({ e: hex('#ff8a2a'), w: hex('#fff0b0'), b: hex(c.boot), B: hex(c.glow), q: mix(hex(c.secondary), hex(c.glow), 0.4), K: hex(c.secondary), H: cool(c)[0], h: cool(c)[1], i: cool(c)[2], M: mix(hex(c.primary), hex(c.secondary), 0.35), m: hex(c.metal), n: hex('#ffffff') }),
  face: [36, 10],
  poses: swanPoses,
  fx: swanFx,
};

const dancer: FusionArt = {
  colors: [
    { skin: '#ffe4d8', hair: '#d9cfe0', primary: '#43324a', secondary: '#a797aa', accent: '#ff5a24', metal: '#8fdcff', boot: '#22182c', glow: '#ffd460' },
    { skin: '#ffe4d8', hair: '#8c1f3c', primary: '#d8ccd4', secondary: '#fff4ee', accent: '#e83a8c', metal: '#7ff0d8', boot: '#34142c', glow: '#ffc0a0' },
  ],
  aura: [['#ff6a2a', '#a8e8ff'], ['#ff4a9a', '#a0ffe8']],
  line: ['#2a1020', '#4a1030'],
  tones: ASH,
  kit: dancerKit,
  head: dancerHead,
  headAt: [0, 1],
  palette: (c) => ({ f: hex(c.accent), F: mix(hex(c.accent), hex(c.boot), 0.4), c: hex(c.metal), o: hex(c.accent), k: hex(c.boot), a: hex('#d8324a') }),
  face: [0, 14],
  poses: dancerPoses,
  fx: dancerFx,
};

export const niva: [FusionArt, FusionArt] = [swan, dancer];
