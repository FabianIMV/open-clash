// ============================================================================
// The Mute Colossus, inverse form of Tambo: silence. A pale ape as big as a
// wall, with a plate sewn over the mouth and the skin of a drum, cracked, in
// the chest. It cannot shout: when it wants to, the drum opens. The forearms
// are stone and rest on the floor, and moss has grown where nobody dances.
// ============================================================================

import { clamp, TAU, wrap, type Book, type InverseArt, type Tones } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, type RGBA } from '../pixels';
import { ramp, type Bones, type FullPose, type Pose, type Pt, type Ramp, type RigPainter } from '../rig';

const flat = (c: Ramp, i: 0 | 1 | 2): Ramp => [c[i], c[i], c[i]];
const shadow = (c: Ramp): Ramp => [c[0], c[0], c[1]];

/** Locks of fur, or of moss, that hang from `a` to `b`. The wind moves them a little. */
function locks(p: RigPainter, a: Pt, b: Pt, z: number, count: number, long: number, r: number, wind: Pt, c: Ramp): void {
  for (let i = 0; i < count; i++) {
    const at = lerp(a, b, count > 1 ? i / (count - 1) : 0.5);
    const l = long * (0.7 + ((i * 7) % 5) * 0.12) * z;
    p.limb(at, [at[0] - wind[0] * 0.02 * l, at[1] + l - wind[1] * 0.02 * l], r * z, 0.5 * z, i % 2 ? c : shadow(c));
  }
}

const saw = (v: number): number => Math.abs(wrap(v, 1) - 0.5) * 2;

/** A mass of fur: a ball with teeth in its edge and between its tones. `cap`: moss, down to `line` (-1 the top, 1 the bottom). */
function pelt(p: RigPainter, at: Pt, r: number, z: number, c: Ramp, cap?: Ramp, line = -0.2): void {
  const big = r * z;
  const n = r * 0.42;
  for (let y = Math.floor(at[1] - big * 1.2); y <= at[1] + big * 1.2; y++) {
    for (let x = Math.floor(at[0] - big * 1.2); x <= at[0] + big * 1.2; x++) {
      const ox = (x - at[0]) / big;
      const oy = (y - at[1]) / big;
      const tooth = saw(ox * n + oy * 0.8);
      const far = 0.96 + (oy > -0.2 ? tooth * 0.2 : 0);
      if (ox * ox + oy * oy > far * far) continue;
      const lit = ox * 0.42 - oy * 0.9 + (tooth - 0.5) * 0.34;
      const moss = cap && oy + tooth * 0.34 < line;
      p.px(x, y, (moss ? cap : c)[lit > (moss ? 0.86 : 0.5) ? 2 : lit < (moss ? 0.5 : -0.26) ? 0 : 1]);
    }
  }
  p.end();
}

/** A crack with light inside: a broken line. */
function crack(p: RigPainter, pts: Pt[], z: number, c: Ramp): void {
  for (let i = 1; i < pts.length; i++) p.limb(pts[i - 1], pts[i], 0.62 * z, 0.62 * z, c);
}

const HEAD_AT: Pt = [13, 8];

/** The drum of the chest. `open`: the silence comes out. */
function drum(p: RigPainter, b: Bones, pose: FullPose, z: number, open: boolean, wood: Ramp, hide: Ramp, ink: Ramp, light: Ramp): void {
  const up = b.turn(90 - pose.lean);
  const at = along(lerp(b.hip, b.neck, 0.52), up - 90, 10 * z);
  p.ball(at, 9.6 * z, wood);
  p.end();
  p.ball(at, 7.9 * z, hide);
  if (!open) {
    const star = along(at, up + 70, 1.6 * z);
    for (const [deg, long] of [[20, 6], [100, 5], [165, 6.6], [235, 5.4], [300, 6.6]]) {
      const mid = along(star, up + deg, long * 0.5 * z);
      crack(p, [star, along(mid, up + deg + 90, 0.9 * z), along(star, up + deg, long * z)], z, long > 6 ? light : ink);
    }
  } else {
    p.ball(at, 6.9 * z, flat(ink, 0));
    p.ball(at, 4.9 * z, flat(light, 0));
    p.ball(at, 3.2 * z, flat(light, 2));
    // What is left of the skin, torn in flaps
    for (let i = 0; i < 6; i++) p.limb(along(at, up + i * 60 + 12, 7.4 * z), along(at, up + i * 60 + 4, 4.4 * z), 2 * z, 0.4 * z, hide);
  }
  p.end();
  // Pegs
  for (let i = 0; i < 8; i++) p.ball(along(at, up + i * 45 + 20, 8.8 * z), 0.9 * z, flat(ink, i % 2 ? 1 : 0));
  p.end();
}

/** A forearm of stone: a cloth at the wrist, cracks with light, and four knuckles. */
function fist(p: RigPainter, elbow: Pt, hand: Pt, z: number, pose: FullPose, stone: Ramp, cloth: Ramp, light: Ramp, tuft: Ramp): void {
  const a = Math.atan2(elbow[1] - hand[1], hand[0] - elbow[0]) / RAD;
  const on = (d: number, side: number): Pt => along(along(hand, a, d * z), a + 90, side * z);
  locks(p, along(elbow, a + 90, 4 * z), along(elbow, a - 90, 4 * z), z, 3, 8, 2.6, pose.wind, tuft);
  p.end();
  crack(p, [on(-13, 2), on(-10, 0), on(-7.6, 2.6), on(-5.4, 1)], z, light);
  crack(p, [on(-10, 0), on(-8.4, -3)], z, light);
  p.limb(on(-3.6, 6.6), on(-3.6, -6.6), 1.9 * z, 1.9 * z, cloth);
  p.end();
  for (const s of [-5.6, -1.9, 1.9, 5.6]) {
    p.limb(on(1.6, s), on(5.4, s * 0.94), 2.3 * z, 2.5 * z, stone);
    p.end();
  }
}

function kit(c: Colors): Kit {
  const fur = ramp(c.skin);
  const moss = ramp(c.hair);
  const stone = ramp(c.primary);
  const hide = ramp(c.secondary);
  const wood = ramp(c.metal);
  const cloth = ramp(c.boot);
  const ink: Ramp = [hex('#2a1838'), hex('#4a2a50'), hex('#6a3a68')];
  const light: Ramp = [hex(c.accent), hex(c.accent), hex(c.glow)];
  return {
    body: { legs: [11.5, 11], arms: [18, 17.5], legR: [7.4, 5.8, 4.8], armR: [6.6, 6.4, 8], torso: 29, waist: 9.4, chest: 14.5, shoulder: 6 },
    upper: fur,
    fore: stone,
    hand: stone,
    handR: 7.6,
    thigh: fur,
    shin: stone,
    boot: stone,
    bootR: 4,
    // Fur in rows on the back, bare skin on the belly
    trunk: (u, v) => (v > 0 && u < 0.86 ? (u < 0.4 && wrap(u * 9, 1) < 0.2 ? dark(stone) : stone) : fur),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const back = b.turn(180 - pose.lean);
      // The two drumsticks that somebody left stuck in its back
      for (const [t, deg, long] of [[0.94, 116, 19], [0.7, 146, 19]]) {
        const at = along(lerp(b.hip, b.neck, t), back, 9 * z);
        const tip = along(at, b.turn(deg - pose.lean * 0.5), long * z);
        p.limb(at, tip, 1.4 * z, 1.2 * z, wood);
        p.end();
        p.ball(tip, 3.4 * z, dark(light));
        p.ball([tip[0] + 0.4 * z, tip[1] - 0.6 * z], 2.4 * z, light);
        p.end();
      }
      // The far shoulder
      const far: Pt = [b.shoulderF[0] + 3 * z, b.shoulderF[1] - 1 * z];
      pelt(p, far, 9, z, dark(fur));
      // Moss that hangs from the back
      locks(p, along(lerp(b.hip, b.neck, 0.3), back, 9 * z), along(lerp(b.hip, b.neck, 0.86), back, 13 * z), z, 5, 13 + Math.sin(ph), 2.4, pose.wind, dark(moss));
      p.end();
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      const back = b.turn(180 - pose.lean);
      if (b.handF[0] > b.hip[0] + 14 * z || b.handF[1] < b.shoulderF[1] - 8 * z) fist(p, b.elbowF, b.handF, z, pose, dark(stone), dark(cloth), dark(light), dark(fur));
      // Three toes and a crack in the near foot
      const f = b.footN;
      const d = Math.hypot(f[0] - b.kneeN[0], f[1] - b.kneeN[1]) || 1;
      const [ux, uy] = [(f[0] - b.kneeN[0]) / d, (f[1] - b.kneeN[1]) / d];
      for (const k of [-0.6, 1.6, 3.8]) p.ball([f[0] + (uy * 4.6 + ux * k) * z, f[1] + (uy * k - ux * 4.6) * z], 1.7 * z, stone);
      p.end();
      crack(p, [lerp(b.kneeN, f, 0.2), [lerp(b.kneeN, f, 0.5)[0] + 1.6 * z, lerp(b.kneeN, f, 0.5)[1]], lerp(b.kneeN, f, 0.8)], z, light);
      p.end();
      drum(p, b, pose, z, pose.face === 'shout', wood, hide, ink, light);
      // Almost no neck
      p.limb(b.neck, [b.neck[0] + 9 * z, b.neck[1] + 3 * z], 7.4 * z, 7 * z, fur);
      p.end();
      // The hump, all fur, and the garden that grew on top
      pelt(p, along(lerp(b.hip, b.neck, 0.26), back, 4.5 * z), 9.6, z, fur);
      const top = along(lerp(b.hip, b.neck, 0.74), back, 7.4 * z);
      pelt(p, top, 15, z, fur, moss, 0.06);
      for (const i of [0, 1, 2]) p.ball(along(top, back - 56 + i * 40, (12.6 + Math.sin(ph + i * 2) * 0.5) * z), 0.8 * z, light);
      p.end();
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      fist(p, b.elbowN, b.handN, z, pose, stone, cloth, light, fur);
      pelt(p, [b.shoulderN[0] - 1 * z, b.shoulderN[1] + 1.5 * z], 9, z, fur, moss, -0.42);
    },
  };
}

const HEAD = {
  calm: [
    '.......hh.h.........',
    '.....hhihhhh........',
    '....hiihhhhhhh......',
    '...hhihsllllssh.....',
    '...hhsllllllllss....',
    '...hslllllllllls....',
    '.SShssllllllllsS....',
    'SsSSSSSSSSSSSSSSSS..',
    'SkkSSkkkkSSSkkkkSS..',
    'SkkSSkkggkSSkkggkS..',
    'SsSssSkkkSlSSkkkSS..',
    '.SSsssSSSsllsSSSs...',
    '...SssssslkslkssS...',
    '...SnmmmmmmmmmmmmS..',
    '..Smmnnnnnnnnnnnmm..',
    '..Smnkmmmmkmmmmknm..',
    '..SMmmmmmmkmmmmmmM..',
    '..SMmmmmmkmmmmmmmM..',
    '...MmkmmmkmmmmkmM...',
    '...SMMMMMMMMMMMMM...',
    '....SSaSSaSSaSSS....',
    '......SSSSSSSS......',
  ],
  // The mouth stays shut: only the eyes change
  shout: { 8: 'SkkSSkgggkSSkgggkS..', 9: 'SkkSSkgwgkSSkgwgkS..' },
  hurt: { 8: 'SkkSSkkSSSkSSkkSSS..', 9: 'SkkSkSSkkSSkkSSkS...' },
};

const LOW: Pose = { hip: [-9, 9], lean: 46, tilt: -16, head: [-1, 1], footN: [-15, 0], footF: [4, 0], handN: [-9, 27], handF: [23, 26] };
/** Both fists, with all its weight behind them. */
const SLAM: Pose = { hip: [-3, 9], lean: 52, tilt: -10, head: [-3, 1], footN: [-17, 0], footF: [7, 0], handN: [16, 28], handF: [26, 25], wind: [5, -12] };

const poses: Book = {
  stand: { hip: [-9, 2], lean: 31, tilt: -11, footN: [-16, 0], footF: [3, 0], handN: [-15, 35], handF: [22, 32], wind: [5, -2] },
  crouch: LOW,
  jump_up: { hip: [-4, 0], lean: 28, tilt: -14, footN: [-14, 3], footF: [2, 8], handN: [-16, 26], handF: [16, 26], wind: [3, -11] },
  jump_top: { hip: [-4, 0], lean: 30, tilt: -8, footN: [-13, 8], footF: [4, 11], handN: [-28, 10], handF: [28, 8], wind: [6, 0] },
  jump_fall: { hip: [-4, 0], lean: 22, tilt: 4, footN: [-13, 5], footF: [4, 7], handN: [-28, -8], handF: [26, -12], wind: [4, 10] },
  // It runs on its fists
  dash: { hip: [-4, 5], lean: 54, tilt: -22, footN: [-19, 6], footF: [4, 0], handN: [-6, 28], handF: [30, 22], wind: [13, 2] },
  backdash: { hip: [-8, 3], lean: 16, tilt: -6, footN: [-15, 2], footF: [6, 6], handN: [-2, 33], handF: [22, 24], wind: [-4, 2] },
  block: { hip: [-9, 5], lean: 24, tilt: 8, head: [-8, 5], footN: [-16, 0], footF: [4, 0], handN: [16, 2], handF: [25, -3], wind: [3, -2] },
  block_low: { ...LOW, lean: 34, tilt: 6, head: [-8, 5], handN: [15, 10], handF: [25, 5] },
  parry: { hip: [-6, 3], lean: 26, tilt: -16, footN: [-16, 0], footF: [7, 0], handN: [-18, 28], handF: [31, 0], face: 'shout', wind: [12, 2] },

  light_a: { hip: [-8, 3], lean: 20, tilt: -6, footN: [-16, 0], footF: [4, 0], handN: [-14, 32], handF: [10, 14] },
  light_c: { hip: [-3, 5], lean: 36, tilt: -14, head: [-3, 0], footF: [9, 0], footN: [-17, 0], handN: [-14, 30], handF: [32, 8], wind: [11, -2], arcs: [{ at: [18, 30], r: 24, from: 100, to: -30, thick: 6 }] },
  light2_c: { hip: [-3, 4], lean: 34, tilt: -14, head: [-3, 0], footF: [9, 0], footN: [-17, 0], handN: [31, 14], handF: [6, 28], wind: [11, -1], arcs: [{ at: [16, 28], r: 25, from: -50, to: 80, thick: 6 }] },
  low_a: { ...LOW, footF: [2, 1], handF: [12, 22] },
  low_c: { ...LOW, hip: [-5, 11], lean: 50, footF: [8, 0], handF: [31, 25], wind: [9, 4], arcs: [{ at: [13, 8], r: 32, from: 200, to: 350, thick: 7, flat: 0.28 }] },
  heavy_a: { hip: [-9, 2], lean: 10, tilt: -8, footN: [-16, 0], footF: [4, 0], handN: [-22, -16], handF: [16, 28], face: 'shout', wind: [3, -5] },
  heavy_c: { hip: [-1, 6], lean: 42, tilt: -12, head: [-4, 1], footF: [12, 0], footN: [-18, 0], handN: [30, 21], handF: [4, 30], face: 'shout', wind: [14, 0], arcs: [{ at: [6, 32], r: 40, from: 140, to: -38, thick: 11 }, { at: [8, 30], r: 32, from: 120, to: -42, thick: 5 }] },
  sweep_a: { ...LOW, hip: [-10, 10], handN: [-30, 14], handF: [16, 27] },
  sweep_c: { ...LOW, hip: [-4, 12], lean: 52, handN: [28, 27], handF: [-2, 26], face: 'shout', wind: [9, 6], arcs: [{ at: [4, 6], r: 44, from: 200, to: 350, thick: 10, flat: 0.24 }] },
  air_light_c: { hip: [-3, 0], lean: 36, tilt: -10, footN: [-15, 9], footF: [0, 11], handN: [-14, 24], handF: [32, 14], wind: [7, 6] },
  air_heavy_a: { hip: [-4, 0], lean: 14, tilt: -8, footN: [-13, 8], footF: [2, 12], handN: [-18, -18], handF: [12, -20], face: 'shout', wind: [4, 6] },
  air_heavy_c: { hip: [-2, 1], lean: 46, tilt: -6, head: [-4, 2], footN: [-16, 11], footF: [-5, 13], handN: [20, 28], handF: [30, 19], face: 'shout', wind: [8, 10], arcs: [{ at: [6, 26], r: 39, from: 110, to: -60, thick: 10 }] },
  sky_a: { hip: [-4, 0], lean: 8, tilt: -14, footN: [-12, 10], footF: [4, 13], handN: [-14, -20], handF: [10, -21], face: 'shout', wind: [4, -10] },
  sky_c: { hip: [-3, 2], lean: 52, tilt: 6, head: [-6, 4], footN: [-17, 11], footF: [-8, 13], handN: [14, 30], handF: [24, 27], face: 'shout', wind: [6, 14], arcs: [{ at: [8, 22], r: 38, from: 120, to: -70, thick: 11 }] },

  power_a: { hip: [-7, 9], lean: 48, tilt: 12, head: [-7, 5], footN: [-17, 0], footF: [8, 0], handN: [8, 28], handF: [20, 27], wind: [3, -10] },
  power_b: { hip: [-6, 1], lean: 6, tilt: -26, head: [-3, 1], footN: [-17, 0], footF: [9, 0], handN: [-32, 4], handF: [34, 0], face: 'shout', wind: [2, -16] },
  throw_a: { hip: [-3, 4], lean: 34, tilt: -10, head: [-4, 0], footF: [9, 0], footN: [-17, 0], handN: [28, 12], handF: [32, 5] },
  throw_b: { hip: [-8, 3], lean: 0, tilt: -14, head: [-4, 1], footN: [-16, 0], footF: [6, 0], handN: [6, -20], handF: [18, -17], face: 'shout' },
  throw_c: { ...SLAM, wind: [12, 4] },

  hit_a: { hip: [-9, 3], lean: 2, tilt: -18, head: [-5, 1], footN: [-16, 0], footF: [5, 0], handN: [-24, 24], handF: [26, 6], face: 'hurt', wind: [-8, -2] },
  hit_b: { hip: [-11, 6], lean: 46, tilt: 12, head: [-4, 4], footN: [-18, 0], footF: [4, 0], handN: [2, 29], handF: [18, 28], face: 'hurt', wind: [-9, 4] },
  hit_low: { ...LOW, lean: 26, tilt: -14, head: [-4, 0], handN: [-18, 26], handF: [24, 14], face: 'hurt' },
  stagger: { hip: [-9, 3], lean: -6, tilt: -16, head: [-5, 1], footN: [-18, 0], footF: [5, 3], handN: [-30, 8], handF: [24, -14], face: 'hurt', wind: [-6, 3] },
  getup_a: { hip: [-9, 12], lean: 54, tilt: -18, footN: [-16, 0], footF: [4, 0], handN: [4, 25], handF: [23, 23] },
  air_b: { hip: [11, 3], spin: -84, lean: -6, tilt: 8, head: [4, -12], footN: [2, -9], footF: [9, -4], handN: [14, -14], handF: [22, 4], face: 'hurt', wind: [0, -8] },
  down: { hip: [15, 6], spin: -90, lean: 0, tilt: 10, head: [2, -14], footN: [3, -17], footF: [0, -14], handN: [16, 16], handF: [22, -12], face: 'hurt', wind: [2, -4] },

  // One fist falls, and then the other
  special_a: { hip: [-8, 2], lean: 6, tilt: -8, head: [-3, 1], footN: [-16, 0], footF: [5, 0], handN: [-24, -13], handF: [6, -21], face: 'shout', wind: [3, -6] },
  special_c: { hip: [-1, 7], lean: 42, tilt: -12, head: [-4, 1], footF: [12, 0], footN: [-18, 0], handN: [29, 25], handF: [2, -20], face: 'shout', wind: [14, 0], arcs: [{ at: [6, 30], r: 41, from: 135, to: -44, thick: 12 }] },
  special_d: { hip: [0, 7], lean: 40, tilt: -14, head: [-4, 1], footF: [12, 0], footN: [-17, 0], handN: [-28, 2], handF: [31, 23], face: 'shout', wind: [14, -2], arcs: [{ at: [6, 30], r: 42, from: 130, to: -44, thick: 12 }] },

  // It covers the drum, and then lets it open. Nothing is heard
  skill_a: { hip: [-8, 8], lean: 40, tilt: 14, head: [-6, 5], footN: [-17, 0], footF: [6, 0], handN: [19, 15], handF: [22, 13], wind: [3, -6] },
  skill_c: { hip: [-6, 2], lean: 4, tilt: -20, head: [-3, 0], footN: [-18, 0], footF: [9, 0], handN: [-32, 12], handF: [33, 11], face: 'shout', wind: [5, -14] },
  skill_d: { hip: [-5, 3], lean: 9, tilt: -14, head: [-2, 1], footN: [-18, 0], footF: [9, 0], handN: [-31, 16], handF: [33, 15], face: 'shout', wind: [4, -12] },

  super_a: { hip: [-7, 0], lean: 2, tilt: -14, head: [-4, 1], footN: [-16, 0], footF: [7, 0], handN: [-10, -21], handF: [13, -21], face: 'shout', wind: [3, -14] },
  super_b: { ...SLAM, face: 'shout' },
  super_c: { ...SLAM, hip: [-4, 7], lean: 42, tilt: -14, face: 'shout', handN: [15, 26], handF: [27, 22], wind: [5, -15] },
  super_d: { hip: [-6, 1], lean: 0, tilt: -26, head: [-4, 1], footN: [-18, 0], footF: [10, 0], handN: [-30, -10], handF: [31, -12], face: 'shout', wind: [4, -16] },

  win_a: { hip: [-9, 5], lean: 38, tilt: 14, head: [-4, 5], footN: [-16, 0], footF: [4, 0], handN: [-12, 32], handF: [20, 30], wind: [6, -6] },
  // A blow on its own chest
  win_b: { hip: [-7, 1], lean: 8, tilt: -20, head: [-3, 1], footN: [-16, 0], footF: [6, 0], handN: [-31, 8], handF: [18, 14], face: 'shout', wind: [6, -4] },
};

const TONES: Tones = ['#ffffff', '#ffbfe0', '#b3437f', '#7b7694', '#23163a'];
const [W, PINK, WINE, STONE, INK] = TONES.map((t) => hex(t)) as [RGBA, RGBA, RGBA, RGBA, RGBA];
const PALE = hex('#aca7c0');
const DEEP = hex('#4b4566');
const MOSS = hex('#5f7d5c');
const WOOD = hex('#86705f');
const HIDE = hex('#e6d8b8');

/** The four knuckles: how far from the middle, how late, how long. */
const KNUCKLES = [{ side: -19, late: 0.12, long: 21 }, { side: -7, late: 0, long: 28 }, { side: 6, late: 0.05, long: 27 }, { side: 18, late: 0.2, long: 19 }];

/** Pieces of floor: where the foot is, how tall, half its width, and how much it leans. */
const SLABS = [
  { at: 2, tall: 60, half: 9, lean: 5 },
  { at: -15, tall: 46, half: 8, lean: -9 },
  { at: 17, tall: 42, half: 7.5, lean: 12 },
  { at: -23, tall: 24, half: 5, lean: -3 },
  { at: 24, tall: 21, half: 4.4, lean: 2 },
];

/** The line of a crack, at a height. */
const zigzag = (h: number, seed: number): number => (Math.abs(wrap(h / 13 + seed * 0.3, 1) - 0.5) - 0.25) * 9;

const fx: InverseArt['fx'] = {
  // Four knuckles of stone went through here
  slash: {
    frames: 5, w: 62, h: 62,
    at: (n, x, y) => {
      if (x * x + y * y > 1100) return null;
      const u = x * 0.5 + y * 0.866;
      const v0 = x * 0.866 - y * 0.5;
      for (const { side, late, long } of KNUCKLES) {
        const v = v0 - side + u * u * 0.009 - 3;
        if (Math.abs(v) > 4.6) continue;
        const t = (u / long + 1) / 2;
        const head = [0.5, 1, 1, 1, 1][n] - late;
        const tail = [0, 0.05, 0.22, 0.42, 0.66][n];
        if (t < tail || t > head) return null;
        // Thick where the fist is, and cut in blocks as it goes away
        const wide = 4.4 * Math.sqrt((t - tail) / (head - tail)) * (n > 2 ? 0.7 : 1);
        if (Math.abs(v) > wide) return null;
        if (n > 1 && wrap(u + side, 8) < n * 1.3) return null;
        return v < -wide * 0.35 ? (n > 2 ? PINK : W) : v < wide * 0.3 ? PINK : n > 2 ? STONE : WINE;
      }
      return null;
    },
  },
  // One of its drumsticks, end over end
  shot: {
    frames: 4, w: 38, h: 38,
    at: (n, x0, y0) => {
      const a = (n / 4) * TAU + 0.5;
      const x = x0 * Math.cos(a) + y0 * Math.sin(a);
      const y = -x0 * Math.sin(a) + y0 * Math.cos(a);
      const d = Math.hypot(x - 9, y);
      // The light always comes from above
      const lit = (x0 - 9 * Math.cos(a)) * 0.4 - (y0 - 9 * Math.sin(a));
      if (d < 7) return d > 5.8 ? INK : lit > 3 ? W : lit > -1.5 ? PINK : WINE;
      if (x > -17 && x < 4 && Math.abs(y) < 2.8) {
        if (Math.abs(y) > 1.8) return INK;
        return x < -14 + hash2(Math.round(y), 2, 1) * 4 ? null : wrap(x, 7) < 1.4 && x < -5 ? HIDE : WOOD;
      }
      // The trail of the turn
      const r = Math.hypot(x0, y0);
      const back = wrap(Math.atan2(y, x), TAU);
      return r > 14.4 && r < 16.6 && back > TAU - 1.5 && back < TAU - 0.5 ? PINK : null;
    },
  },
  // A hole in the noise: a black mouth, and rings that nobody hears
  burst: {
    frames: 5, w: 56, h: 56,
    at: (n, x, y) => {
      const d = Math.hypot(x, y);
      if (d > 27.5) return null;
      const a = Math.atan2(y, x) / TAU;
      // The skin tears like a star, each point as long as it wants
      const point = Math.floor(a * 6 + 6.3);
      const flap = Math.abs(wrap(a * 6 + 0.3, 1) - 0.5) * 2;
      const torn = [3, 6.5, 7.5, 6, 0][n] + (1 - flap) * [4, 9, 13, 14, 0][n] * (0.45 + hash2(point % 6, 2, 3) * 0.75);
      if (d < torn) return d > torn - 1.4 ? WINE : INK;
      // What was the skin flies away in rags
      if (n < 3 && flap > 0.62 && d < torn + [3, 5, 6][n]) return d < torn + 2 ? HIDE : PINK;
      for (let i = 0; i < 2; i++) {
        const r = [10, 18, 23, 25.4, 26.4][n] - i * (n > 1 ? 6 : 40);
        const thick = [1.6, 2.2, 2, 1.6, 1.1][n];
        if (Math.abs(d - r) > thick) continue;
        // The ring is never whole: it shakes in pieces of any size
        const piece = Math.floor(a * 14 + 20 + i * 0.5);
        if (hash2(piece, i, 9) < 0.34 + n * 0.12) continue;
        return i ? STONE : d < r - thick * 0.2 ? W : n > 2 ? WINE : PINK;
      }
      return null;
    },
  },
  // The floor stands up, in slabs, with moss on top and light underneath
  fang: {
    frames: 5, w: 88, h: 70, standing: true,
    at: (n, x, y) => {
      const h = 35 - y;
      const up = [0.3, 0.86, 1, 0.96, 0.44][n];
      for (const { at, tall, half, lean } of SLABS) {
        const top = tall * up;
        if (h > top) continue;
        const t = h / top;
        const v = x - at - lean * t;
        if (Math.abs(v) > half) continue;
        // The top is cut at an angle, toward where it leans
        const edge = top - (lean > 0 ? half - v : half + v) * 0.55;
        if (h > edge) continue;
        if (Math.abs(v) > half - 1 || h > edge - 1) return INK;
        const moss = 4.4 + hash2(Math.floor(v / 2), at, 4) * 6;
        if (h > edge - moss) return h > edge - 3 ? PALE : MOSS;
        if (Math.abs(v - zigzag(h, at)) < 0.9 && t < 0.72) return t < 0.4 ? PINK : WINE;
        return v > half * 0.45 ? PALE : v > -half * 0.4 ? STONE : DEEP;
      }
      const glow = 9 - Math.abs(x) * 0.24 + hash2(Math.floor(x / 3), n, 5) * 4;
      return h < glow && Math.abs(x) < 29 ? (h < glow - 6 ? PINK : h < glow - 3 ? WINE : INK) : null;
    },
  },
  // A drum with no skin: it breathes, and it makes no sound
  crest: {
    frames: 4, w: 96, h: 92,
    at: (n, x, y0) => {
      const swing = [0, 1, 2, 1][n];
      const y = y0 - swing;
      // The mouth of the drum: a hoop of wood, and rags of hide on it
      const ty = y + 19;
      const e = Math.sqrt((x * x) / 1936 + (ty * ty) / 324);
      const a = Math.atan2(ty * 2.44, x);
      if (e < 1 && e > 0.84) {
        if (e > 0.965 || e < 0.87) return INK;
        return wrap((a / TAU) * 14, 1) < 0.16 ? HIDE : ty < 0 ? DEEP : x > 0 ? PALE : STONE;
      }
      if (e <= 0.84) {
        const rag = 0.62 + Math.abs(wrap((a / TAU) * 7 + 0.2, 1) - 0.5) * 0.7 + hash2(Math.floor((a / TAU) * 7 + 0.2), 3, 2) * 0.12;
        if (e > rag) return e > rag + 0.05 ? HIDE : WINE;
        // Nothing inside, but some light at the bottom
        return ty > 4 && e > 0.5 + n * 0.02 && ty < 11 && wrap(x + n * 2, 6) < 3 ? WINE : null;
      }
      // The body: staves, some of them gone, and the ropes that still hold
      const k = (y + 19) / 52;
      const wide = 43.5 - k * 9 + Math.sin(clamp(k, 0, 1) * Math.PI) * 3;
      if (Math.abs(x) > wide) return null;
      const bend = Math.sqrt(1 - (x / wide) ** 2) * 15;
      const down = (y + 19 - bend) / 37;
      if (down < 0 || down > 1) return null;
      const s = Math.asin(clamp(x / wide, -1, 1)) * 3.4 + 6;
      const stave = Math.floor(s);
      if (down > 0.88) return down > 0.96 ? INK : wrap(s * 1.5, 1) < 0.2 ? HIDE : x > 0 ? PALE : STONE;
      const rope = Math.abs(wrap(s * 0.75, 1) - 0.5) * 2;
      if (Math.abs(rope - down / 0.88) < 0.09) return HIDE;
      if ((stave === 4 && down > 0.2) || (stave === 8 && down < 0.7)) {
        const jag = stave === 4 ? 0.2 + hash2(Math.floor(x / 2), 1, 7) * 0.18 : 0.7 - hash2(Math.floor(x / 2), 1, 7) * 0.2;
        if (stave === 4 ? down > jag : down < jag) return null;
      }
      if (wrap(s, 1) < 0.1) return INK;
      if (stave === 6 && Math.abs(x - 6 - zigzag(y, 3)) < 1.1) return n % 2 ? PINK : WINE;
      return x > wide * 0.5 ? WOOD : x > -wide * 0.2 ? DEEP : INK;
    },
  },
};

export const tambo: InverseArt = {
  colors: [
    { skin: '#cbc6cf', hair: '#5f7d5c', primary: '#77728f', secondary: '#e6d8b8', accent: '#b3437f', metal: '#86705f', boot: '#a88f3e', glow: '#f48fc6' },
    { skin: '#b9a68e', hair: '#8a5a7c', primary: '#5c6f78', secondary: '#dfe4d6', accent: '#2fa89a', metal: '#7a5f4e', boot: '#6a5bb0', glow: '#a4fff0' },
  ],
  aura: [['#6b3f78', '#f48fc6'], ['#1f6f78', '#a4fff0']],
  line: ['#22133a', '#132838'],
  tones: TONES,
  kit,
  head: HEAD,
  headAt: HEAD_AT,
  palette: (c) => ({ k: hex('#1f1430'), l: ramp(c.skin)[2], w: ramp(c.secondary)[2] }),
  face: [40, -8],
  poses,
  fx,
};
