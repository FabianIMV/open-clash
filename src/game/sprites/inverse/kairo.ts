// ============================================================================
// The Hollow Vulture, inverse form of Kairo: the wind that takes. A gaunt bird
// of carrion on two legs, with a long bare neck, arms that are half wings, and
// his headband, now a rag. Its legs and its wings are painted here, over a rig
// with bare bones: they bend the way a bird does.
// ============================================================================

import { clamp, TAU, wrap, type Book, type InverseArt, type Tones } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, type RGBA } from '../pixels';
import { ramp, type Bones, type FullPose, type Pose, type Pt, type Ramp, type RigPainter } from '../rig';

const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;

/** A feather: a blade with its shaft in the light, and a bite missing near the tip. */
function feather(p: RigPainter, root: Pt, deg: number, long: number, r: number, z: number, c: Ramp, torn = false): void {
  const mid = along(root, deg, long * 0.6 * z);
  const tip = along(root, deg - 7, long * z);
  p.limb(root, mid, r * 0.7 * z, r * z, c);
  p.limb(mid, tip, r * z, 0.5 * z, c);
  if (torn) p.limb(mid, along(root, deg + 16, long * 0.86 * z), r * 0.8 * z, 0.4 * z, [c[0], c[0], c[1]]);
}

/** Three joints: a thigh of torn cloth, a thin shank, and the long foot of a bird. `flat`: it is on the floor. */
function leg(p: RigPainter, hip: Pt, knee: Pt, foot: Pt, z: number, flat: boolean, cloth: Ramp, skin: Ramp, nail: Ramp): void {
  const d = Math.hypot(foot[0] - knee[0], foot[1] - knee[1]) || 1;
  const [ux, uy] = flat ? [0, 1] : [(foot[0] - knee[0]) / d, (foot[1] - knee[1]) / d];
  const at = (down: number, ahead: number): Pt => [foot[0] + (ux * down + uy * ahead) * z, foot[1] + (uy * down - ux * ahead) * z];
  const hock = at(-10, -4);
  p.limb(knee, hock, 1.9 * z, 1.4 * z, skin);
  p.limb(hock, foot, 1.6 * z, 1.4 * z, skin);
  p.end();
  // Toes, each one with its talon
  for (const [down, ahead] of [[0.8, -2.6], [-0.4, 4.4], [1.2, 3.4]]) {
    p.limb(at(-0.6, 0), at(down, ahead), 1.4 * z, 1.1 * z, skin);
    p.limb(at(down, ahead), at(down + 0.8, ahead + (ahead < 0 ? -3 : 4)), 1.2 * z, 0.4 * z, nail);
  }
  p.end();
  // What is left of the trousers
  p.limb(hip, lerp(hip, knee, 0.86), 4.4 * z, 2.9 * z, cloth);
  const a = angle(hip, knee);
  for (const s of [-34, 4, 40]) p.limb(lerp(hip, knee, 0.8), along(lerp(hip, knee, 0.8), a + s, 6.4 * z), 2 * z, 0.4 * z, cloth);
  p.end();
}

/** A thin arm with the primaries hanging from it, and the hand of a thief. */
function wing(p: RigPainter, s: Pt, e: Pt, h: Pt, z: number, floor: number, pose: FullPose, plume: Ramp, ash: Ramp, skin: Ramp, nail: Ramp): void {
  const a = angle(e, h);
  // They hang from the side that looks down and back, or out when the hand is up and ahead
  const out = h[0] > s[0] + 5 * z && h[1] < s[1] - 6 * z ? -1.6 : 0.6;
  const low = (deg: number) => Math.sin(deg * RAD) + Math.cos(deg * RAD) * out;
  const side = low(a - 90) < low(a + 90) ? -1 : 1;
  const drift = clamp(pose.wind[1] * 0.5, -8, 8);
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    const root = lerp(e, h, t * 0.88);
    const deg = a + side * (120 - t * 62) + drift;
    // Those that touch the floor bend no further
    const room = (floor - root[1]) / Math.max(0.01, -Math.sin(deg * RAD)) / z;
    const long = 14 + t * 6 - (i % 2) * 3;
    feather(p, root, deg, room > 0 && Math.sin(deg * RAD) < 0 ? clamp(room, 5, long) : long, 2.8, z, plume, i % 3 === 0);
    p.end();
  }
  // The coverts: a shorter row, of ash, over the black one
  for (let i = 0; i < 5; i++) feather(p, lerp(s, h, 0.18 + i * 0.17), a + side * (104 - i * 13), 7.6, 2.4, z, i % 2 ? ash : [ash[0], ash[0], ash[1]]);
  p.end();
  p.limb(s, e, 3.3 * z, 2.2 * z, ash);
  p.end();
  p.limb(e, h, 1.9 * z, 1.5 * z, skin);
  p.end();
  for (const k of [-38, -6, 26]) {
    const knuckle = along(h, a + k, 3.4 * z);
    p.limb(h, knuckle, 1.5 * z, 1.1 * z, skin);
    p.limb(knuckle, along(knuckle, a + k * 0.3 + side * 16, 5 * z), 1.1 * z, 0.4 * z, nail);
  }
  p.end();
}

/** Where the middle of the shoulders is, wherever the head goes. */
const nape = (b: Bones): Pt => lerp(b.shoulderN, b.shoulderF, 0.5);

/** A point of the head, that turns with it. */
function onHead(b: Bones, pose: FullPose, x: number, y: number): Pt {
  const a = (pose.spin + pose.tilt + pose.lean * 0.35) * RAD;
  const [cos, sin] = [Math.cos(a), Math.sin(a)];
  return [b.neck[0] + (HEAD_AT[0] + x * cos - y * sin) * b.zoom, b.neck[1] + (HEAD_AT[1] + x * sin + y * cos) * b.zoom];
}

const HEAD_AT: Pt = [17, -9];

function kit(c: Colors): Kit {
  const skin = ramp(c.skin);
  const plume = ramp(c.hair);
  const cloth = ramp(c.primary);
  const down = ramp(c.secondary);
  // The small feathers: half way to bone
  const ash = plume.map((k, i) => mix(k, down[i], 0.42)) as Ramp;
  const rag = ramp(c.accent);
  const nail = ramp(c.metal);
  const shank = ramp(c.boot);
  const gap = dark(skin);
  return {
    // The rig puts the joints; what is seen is painted below
    body: { legs: [13, 14], arms: [12.5, 12.5], legR: [0, 0, 0], armR: [0, 0, 0], torso: 18, waist: 3.6, chest: 6.4, shoulder: 4 },
    upper: plume,
    fore: skin,
    hand: skin,
    handR: 0,
    thigh: cloth,
    shin: shank,
    boot: shank,
    bootR: 0,
    // Ribs that can be counted
    trunk: (u, v) => (v < -0.12 - u * 0.1 ? plume : u < 0.3 ? gap : Math.floor(u * 11 + v * 1.4) % 2 ? gap : skin),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const knot = onHead(b, pose, -9.5, -11);
      p.ribbon(knot, [pose.wind[0], pose.wind[1] - 4], z, 15, 1.4, dark(rag), ph + 2);
      p.end();
      p.ribbon(knot, [pose.wind[0] * 1.05, pose.wind[1] + 1], z, 21, 1.7, rag, ph);
      p.end();
      // A tail with half of its feathers
      for (const [k, deg] of [[0, 196], [1, 214], [2, 232]]) {
        feather(p, [b.hip[0] - 1 * z, b.hip[1] - 1 * z], b.turn(deg - pose.lean * 0.3) + Math.sin(ph + k) * 3, 19 - k * 3, 2.7, z, k % 2 ? plume : dark(plume), k !== 1);
        p.end();
      }
      wing(p, b.shoulderF, b.elbowF, b.handF, z, b.ground[1], pose, dark(plume), dark(ash), dark(skin), dark(nail));
      leg(p, b.hipF, b.kneeF, b.footF, z, pose.footF[1] < 3, dark(cloth), dark(shank), dark(nail));
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      leg(p, b.hipN, b.kneeN, b.footN, z, pose.footN[1] < 3, cloth, shank, nail);
      // The hump: feathers that stand up on the back
      const top = nape(b);
      for (let i = 0; i < 5; i++) {
        const at = lerp(top, b.hip, 0.08 + i * 0.17);
        feather(p, along(at, b.turn(180 - pose.lean), 3.4 * z), b.turn(176 - pose.lean + i * 7), 9.5 - i * 0.8 + Math.sin(ph + i * 2), 2.4, z, i % 2 ? plume : ash);
        p.end();
      }
      // The neck: bare, long, bent like a hook
      const chin = onHead(b, pose, -4, -4);
      const bend: Pt = [top[0] + (chin[0] - top[0]) * 0.72 + 2 * z, top[1] + (chin[1] - top[1]) * 0.12 - 1 * z];
      let last = top;
      for (let i = 1; i <= 8; i++) {
        const t = i / 8;
        const at = lerp(lerp(top, bend, t), lerp(bend, chin, t), t);
        p.limb(last, at, (3.7 - t * 0.7) * z, (3.6 - t * 0.7) * z, i % 2 ? skin : [skin[0], skin[0], skin[1]]);
        last = at;
      }
      p.end();
      // The ruff, the only thing it keeps clean
      for (let i = 0; i < 9; i++) {
        const deg = b.turn(-128 + i * 36 - pose.lean);
        feather(p, along(top, deg, 2 * z), deg + (i % 2) * 8, 5.4 + (i % 3) * 1.3 + Math.sin(ph + i) * 0.6, 2.1, z, i % 2 ? down : [down[0], down[0], down[1]]);
      }
      p.end();
    },
    front: (p, b, pose) => wing(p, b.shoulderN, b.elbowN, b.handN, b.zoom, b.ground[1], pose, plume, ash, skin, nail),
  };
}

const HEAD = {
  calm: [
    '...h....................',
    '.h.hh.sssss.............',
    '..hhssiissssss..........',
    '..hsiisssssssss.........',
    '.hssissssssssSss........',
    '..aaaaaaaaaaaaaaa.......',
    '.aaaaaaaaaaaaaaaaa......',
    '..AAAAaaaaaaaaaaAA......',
    '..Sssskkkkkkssnnmm......',
    '..SsskkwggkksnnmmmmmM...',
    '..SSsskkkkkssmmkmmnnmM..',
    '...SsssssssSmmmmmmmnmmM.',
    '...SSssSssSmmmmmmmmmmmM.',
    '....SssssSkkkkkkkkmmmmM.',
    '....SSsssSMmmmmmMkkMmmM.',
    '.....SSsssSMMMMMk...MmM.',
    '......SSssssSk......Mm..',
    '........Ssss........M...',
    '........................',
    '........................',
  ],
  shout: {
    12: '...SSssSssSmmmmmmmmmmmM.',
    13: '....SssssSkkkkkkkkmmmmM.',
    14: '....SSsssSkrrrrrrkkMmmM.',
    15: '.....SSssSkrggrrrk..MmM.',
    16: '......SSsSkkrrrrk...Mm..',
    17: '.......SssSMmkrrkm..M...',
    18: '........SssSMmmmmmM.....',
    19: '..........SSMMMMM.......',
  },
  hurt: {
    8: '..SssskksssSssnnmm......',
    9: '..SsssskkkkSsnnmmmmmM...',
    10: '..SSsskksssssmmkmmnnmM..',
    14: '....SSsssSkrrrrrMkkMmmM.',
    15: '.....SSsssSMmmmmmk..MmM.',
    16: '......SSssssMMMMk...Mm..',
  },
};

const LOW: Pose = { hip: [-3, 13], lean: 50, tilt: -18, head: [0, 2], footN: [-9, 0], footF: [9, 0], handN: [-18, 0], handF: [14, 13], wind: [9, -4] };

const poses: Book = {
  stand: { hip: [-4, -1], lean: 33, tilt: -12, footN: [-10, 0], footF: [8, 0], handN: [-19, 1], handF: [15, 5], wind: [9, -4] },
  crouch: LOW,
  jump_up: { hip: [0, 0], lean: 26, tilt: -14, footN: [-7, 4], footF: [3, 8], handN: [-14, 12], handF: [12, 14], wind: [4, -11] },
  jump_top: { hip: [0, -1], lean: 30, tilt: -10, footN: [-8, 9], footF: [5, 11], handN: [-18, -8], handF: [15, -10], wind: [7, 1] },
  jump_fall: { hip: [0, 0], lean: 18, tilt: 2, footN: [-5, 5], footF: [8, 6], handN: [-13, -17], handF: [9, -18], wind: [5, 10] },
  dash: { hip: [4, 5], lean: 64, tilt: -24, head: [3, 6], footN: [-16, 5], footF: [6, 0], handN: [-20, 0], handF: [-12, 8], wind: [15, 1] },
  backdash: { hip: [-4, 3], lean: 10, tilt: -4, head: [-3, 2], footN: [-8, 2], footF: [11, 6], handN: [12, -6], handF: [16, -10], wind: [-4, 3] },
  // The wing is a wall
  block: { hip: [-4, 4], lean: 16, tilt: 8, head: [-9, 9], footN: [-11, 0], footF: [7, 0], handN: [15, -13], handF: [12, -15], wind: [6, -2] },
  block_low: { ...LOW, lean: 26, tilt: 6, head: [-7, 8], handN: [16, -10], handF: [13, -12] },
  parry: { hip: [0, 3], lean: 24, tilt: -14, footN: [-11, 0], footF: [10, 0], handN: [-14, 4], handF: [19, -12], face: 'shout', wind: [12, 2] },

  // The beak first: the neck shoots out
  light_a: { hip: [-1, 3], lean: 22, tilt: 0, head: [-7, 3], footN: [-11, 0], footF: [8, 0], handN: [-12, 12], handF: [12, 12] },
  light_c: { hip: [5, 5], lean: 48, tilt: -12, head: [9, 9], footF: [14, 0], footN: [-11, 0], handN: [-16, 6], handF: [10, 16], face: 'shout', wind: [14, -1] },
  light2_c: { hip: [6, 3], lean: 42, tilt: -20, head: [2, 0], footF: [15, 0], footN: [-11, 0], handN: [23, 2], handF: [-6, 8], face: 'shout', wind: [12, -1], arcs: [{ at: [15, 28], r: 21, from: -60, to: 80, thick: 5 }] },
  low_a: { ...LOW, footF: [5, 1], head: [-5, 5], handF: [12, 12] },
  low_c: { ...LOW, hip: [1, 14], lean: 62, tilt: -12, head: [9, 13], footF: [12, 0], handN: [-16, 2], handF: [8, 14], face: 'shout', wind: [12, 3] },
  heavy_a: { hip: [-4, 2], lean: 8, tilt: -10, head: [-4, 2], footN: [-12, 0], footF: [7, 0], handN: [-15, -18], handF: [12, 9], face: 'shout', wind: [4, -5] },
  heavy_c: { hip: [8, 6], lean: 50, tilt: -18, footF: [17, 0], footN: [-13, 0], handN: [22, 8], handF: [-10, 6], face: 'shout', wind: [15, 0], arcs: [{ at: [9, 30], r: 32, from: 140, to: -40, thick: 8 }, { at: [11, 28], r: 26, from: 120, to: -44, thick: 4 }] },
  sweep_a: { ...LOW, hip: [-4, 12], head: [-4, 3], handN: [-20, 2], handF: [10, 12] },
  sweep_c: { ...LOW, hip: [3, 14], lean: 58, handN: [22, 14], handF: [-10, 6], face: 'shout', wind: [10, 6], arcs: [{ at: [3, 5], r: 36, from: 200, to: 350, thick: 8, flat: 0.26 }] },
  // Talons first
  air_light_c: { hip: [2, -1], lean: 20, tilt: 4, footN: [-6, 8], footF: [17, 9], handN: [-18, -8], handF: [8, -18], wind: [7, 6] },
  air_heavy_a: { hip: [0, -1], lean: 12, tilt: -10, footN: [-5, 10], footF: [7, 13], handN: [-14, -18], handF: [6, -20], face: 'shout', wind: [4, 6] },
  air_heavy_c: { hip: [3, 0], lean: 54, tilt: -14, footN: [-12, 11], footF: [-3, 13], handN: [20, 13], handF: [22, 4], face: 'shout', wind: [8, 10], arcs: [{ at: [6, 23], r: 31, from: 110, to: -60, thick: 8 }] },
  sky_a: { hip: [0, -2], lean: 6, tilt: -12, footN: [-6, 10], footF: [6, 13], handN: [-16, -17], handF: [11, -20], face: 'shout', wind: [4, -10] },
  sky_c: { hip: [3, 1], lean: 10, tilt: 22, footN: [6, 2], footF: [13, 5], handN: [-17, -16], handF: [4, -22], face: 'shout', wind: [4, 14] },

  power_a: { hip: [-2, 10], lean: 48, tilt: 10, head: [-5, 9], footN: [-12, 0], footF: [9, 0], handN: [9, 14], handF: [14, 12], wind: [3, -10] },
  power_b: { hip: [0, 0], lean: 4, tilt: -30, head: [-6, 5], footN: [-12, 0], footF: [12, 0], handN: [-19, -14], handF: [19, -15], face: 'shout', wind: [2, -17] },

  throw_a: { hip: [5, 4], lean: 34, tilt: -14, footF: [14, 0], footN: [-11, 0], handN: [21, 3], handF: [23, -3], face: 'shout' },
  throw_b: { hip: [-1, 3], lean: 4, tilt: -22, head: [-5, 5], footN: [-12, 0], footF: [10, 0], handN: [10, -19], handF: [15, -17], face: 'shout' },

  hit_a: { hip: [-4, 3], lean: -4, tilt: -20, head: [-9, 5], footN: [-11, 0], footF: [8, 0], handN: [-15, 4], handF: [13, -8], face: 'hurt', wind: [-8, -2] },
  hit_b: { hip: [-6, 5], lean: 46, tilt: 18, head: [-4, 10], footN: [-13, 0], footF: [7, 0], handN: [6, 17], handF: [14, 13], face: 'hurt', wind: [-9, 4] },
  hit_low: { ...LOW, lean: 14, tilt: -16, head: [-8, 4], handN: [-13, 8], handF: [13, 2], face: 'hurt' },
  stagger: { hip: [-4, 3], lean: -10, tilt: -22, head: [-10, 6], footN: [-13, 0], footF: [8, 3], handN: [-18, -6], handF: [10, -16], face: 'hurt', wind: [-6, 3] },

  // Folds up, and then falls on the rival with the talons ahead and the wings open
  special_a: { hip: [-5, 14], lean: 40, tilt: 0, head: [-6, 6], footN: [-10, 0], footF: [5, 0], handN: [-20, 0], handF: [-14, -8], wind: [2, 5] },
  special_c: { hip: [1, 0], lean: 26, tilt: 2, head: [-2, 4], footN: [13, 5], footF: [19, 10], handN: [-19, -12], handF: [2, -22], face: 'shout', wind: [15, 4] },
  special_d: { hip: [2, 12], lean: 60, tilt: -16, head: [4, 9], footN: [-12, 0], footF: [9, 0], handN: [-21, -7], handF: [-6, -20], face: 'shout', wind: [9, 10] },

  // The wings open like bellows; the air goes in; the beak closes
  skill_a: { hip: [-5, 4], lean: 6, tilt: -14, head: [-8, 6], footN: [-12, 0], footF: [7, 0], handN: [15, 7], handF: [17, 3], wind: [-3, -4] },
  skill_d: { hip: [0, 5], lean: 40, tilt: -18, head: [4, 5], footN: [-15, 0], footF: [10, 0], handN: [-21, -6], handF: [-9, -21], face: 'shout', wind: [-13, 1] },
  skill_c: { hip: [10, 7], lean: 60, tilt: -24, head: [7, 6], footF: [17, 0], footN: [-13, 0], handN: [-20, 4], handF: [-12, 10], wind: [17, 0], arcs: [{ at: [26, 28], r: 17, from: 110, to: -80, thick: 7 }] },

  super_a: { hip: [-4, 12], lean: 46, tilt: -10, head: [-4, 4], footN: [-13, 0], footF: [6, 0], handN: [-20, -9], handF: [4, -22], face: 'shout', wind: [3, -12] },
  super_b: { hip: [8, 5], lean: 50, tilt: -22, footF: [17, 0], footN: [-15, 2], handN: [23, 5], handF: [-10, -14], face: 'shout', wind: [16, 0], arcs: [{ at: [8, 28], r: 38, from: 150, to: -50, thick: 9 }, { at: [6, 26], r: 31, from: 120, to: -60, thick: 5 }] },
  super_c: { hip: [8, 4], lean: 42, tilt: -18, head: [3, 4], footF: [16, 0], footN: [-14, 0], handN: [-16, -13], handF: [24, -5], face: 'shout', wind: [16, 3], arcs: [{ at: [8, 28], r: 38, from: -70, to: 120, thick: 9 }, { at: [6, 26], r: 31, from: -80, to: 90, thick: 5 }] },
  super_d: { hip: [8, 8], lean: 62, tilt: -26, head: [3, 6], footF: [18, 0], footN: [-14, 0], handN: [20, 12], handF: [24, 2], face: 'shout', wind: [17, -3], arcs: [{ at: [6, 27], r: 44, from: 180, to: -60, thick: 14 }] },

  // On its back, with the neck along the floor
  down: { hip: [2, 17], spin: -90, lean: 0, tilt: 12, head: [-5, -19], footN: [3, -18], footF: [-1, -17], handN: [4, 14], handF: [12, 3], face: 'hurt', wind: [6, -4] },
  air_b: { hip: [0, 5], spin: -84, lean: -6, tilt: 8, head: [4, -12], footN: [2, -9], footF: [9, -4], handN: [8, -12], handF: [14, -4], face: 'hurt', wind: [0, -8] },

  win_a: { hip: [-2, 6], lean: 44, tilt: 16, head: [-1, 12], footN: [-11, 0], footF: [8, 0], handN: [-13, 12], handF: [13, 15], wind: [7, -8] },
  win_b: { hip: [0, 0], lean: 8, tilt: -26, head: [-6, 4], footN: [-9, 0], footF: [8, 0], handN: [-20, -11], handF: [19, -13], face: 'shout', wind: [8, -5] },
};

const TONES: Tones = ['#ffffff', '#b8ffea', '#4fd0c0', '#5a4a96', '#1c1636'];
const [W, MINT, TEAL, DUSK, INK] = TONES.map((t) => hex(t)) as [RGBA, RGBA, RGBA, RGBA, RGBA];

/** A feather that lies along x, from the quill (0) to the tip (1): how wide it is there. The tears are in it. */
const vane = (t: number, k: number): number => (t < 0 || t > 1 ? 0 : t < 0.2 ? 0.16 : Math.sqrt(1 - t) * Math.min(1, (t - 0.12) * 4) * (Math.abs(t - 0.52 - k * 0.12) < 0.04 ? 0.35 : 1));

/** A pixel of a black feather, with the light on its upper edge. */
function plume(t: number, v: number, half: number, k: number): RGBA | null {
  if (t < 0 || t > 1 || Math.abs(v) > half) return null;
  const wide = vane(t, (k % 3) * 0.6) * half;
  if (Math.abs(v) > wide) return null;
  if (Math.abs(v) < 0.6 && t < 0.86) return DUSK;
  if (v < 1.4 - wide) return t > 0.62 ? MINT : TEAL;
  return Math.floor(t * 11 + Math.abs(v) * 0.4) % 4 || v > 0 ? INK : DUSK;
}

/** The toes that come out of the floor: where, how tall, how bent, how thick. */
const TOES = [{ at: -3, tall: 64, bend: 11, base: 7 }, { at: -17, tall: 46, bend: 10, base: 5.6 }, { at: 14, tall: 50, bend: -13, base: 5.8 }];

const fx: InverseArt['fx'] = {
  // Three talons, with the barbs of a feather along each cut
  slash: {
    frames: 5, w: 62, h: 60,
    at: (n, x, y) => {
      const u = x * 0.62 + y * 0.78;
      const v0 = x * 0.78 - y * 0.62;
      for (let i = -1; i < 2; i++) {
        const long = (i ? 24 : 30) * (n === 0 ? 0.6 : 1);
        const at = u + (n === 0 ? 9 : 0);
        if (Math.abs(at) > long) continue;
        const v = v0 - i * 12 + at * at * 0.013 - 5;
        const barb = wrap(at * 0.21 + i * 0.3, 1);
        const wide = (n > 2 ? 2.2 : 3.4) * (1 - (at / long) ** 2) * (v < 0 ? 0.6 + barb * 1.5 : 1);
        if (Math.abs(v) > wide) continue;
        if (n > 2 && barb < (n - 2) * 0.32) continue;
        return Math.abs(v) < wide * 0.42 && n < 4 ? W : v < 0 ? (n > 2 ? DUSK : TEAL) : MINT;
      }
      return null;
    },
  },
  // A black feather with the edge of a knife. It turns on itself as it flies
  shot: {
    frames: 4, w: 38, h: 26,
    at: (n, x, y) => {
      const t = (x + 17) / 34;
      const v = y - Math.sin(t * 3 + 0.4) * -3 - 2;
      const half = [11, 7.5, 3.6, 7.5][n];
      const wide = vane(t, 0) * half;
      if (Math.abs(v) < wide) {
        if (Math.abs(v) < 0.8) return t > 0.7 ? W : MINT;
        const edge = n < 2 ? v < 0 : v > 0;
        if (Math.abs(v) > wide - 2 && edge) return t > 0.45 ? W : TEAL;
        return Math.floor(t * 12 + Math.abs(v) * 0.5) % 3 ? INK : DUSK;
      }
      // The air it leaves behind
      return x < 4 && Math.abs(Math.abs(y) - 9 - Math.sin(x * 0.3 + n) * 1.4) < 0.8 && wrap(x + n * 5, 20) < 9 ? TEAL : null;
    },
  },
  // Air that somebody was about to breathe: a whirl that opens and falls apart
  burst: {
    frames: 5, w: 52, h: 52,
    at: (n, x, y) => {
      const d = Math.hypot(x, y * 1.12);
      const far = [9, 17, 23, 25, 26][n];
      const near = [0, 0, 5, 11, 17][n];
      if (d > far || d < near) return null;
      const a = Math.atan2(y, x);
      const arm = wrap((a / TAU) * 3 - d * 0.055 + n * 0.22, 1);
      const thick = 0.62 * (1 - (n / 5) * 0.6) * (1 - (d / far) * 0.35);
      if (arm > thick) return n === 0 && d < 5 ? W : null;
      if (n > 2 && hash2(Math.floor(a * 5), Math.floor(d / 4), n) < 0.3) return null;
      const k = arm / thick;
      return k < 0.24 ? W : k < 0.5 ? MINT : k < 0.78 ? TEAL : DUSK;
    },
  },
  // Its own foot, coming out of the ground
  fang: {
    frames: 5, w: 54, h: 70, standing: true,
    at: (n, x, y) => {
      const up = [0.34, 0.86, 1, 0.94, 0.46][n];
      const h = 35 - y;
      for (const { at, tall, bend, base } of TOES) {
        if (h > tall * up || Math.abs(x - at) > 14) continue;
        const t = h / (tall * up);
        const wide = t < 0.42 ? base * (1 + Math.sin(t * 22) * 0.1) : base * 1.05 * Math.pow((1 - t) / 0.58, 0.8);
        const v = x - at - bend * Math.pow(t, 2.4) - Math.sin(t * 3) * (bend > 0 ? -3 : 3);
        if (Math.abs(v) > wide) continue;
        if (Math.abs(v) > wide - 1.1) return INK;
        // Scales on the toe, and the talon over them
        if (t < 0.42) return Math.floor(h * 0.28) % 2 && v < wide * 0.3 ? DUSK : v > wide * 0.3 ? TEAL : INK;
        return v > wide * 0.2 ? W : v > -wide * 0.4 ? MINT : TEAL;
      }
      const chip = Math.abs(x) < 25 && h < 7 - Math.abs(x) * 0.18 + hash2(Math.floor(x / 3), n, 3) * 5;
      return chip ? (h > 4 ? DUSK : INK) : null;
    },
  },
  // A ring of black feathers. Some are missing, and one is falling
  crest: {
    frames: 4, w: 94, h: 94,
    at: (n, x, y) => {
      const turn = (n / 4) * TAU;
      if (x > 12 && y > 14) {
        const px = x - 27 - Math.sin(turn) * 2;
        const py = y - 30 - Math.cos(turn) * 2;
        const lost = plume((px * 0.5 + py * 0.86 + 12) / 24, px * 0.86 - py * 0.5, 6, 0);
        if (lost) return lost;
      }
      const d2 = x * x + y * y;
      if (d2 < 200 || d2 > 2116) return null;
      const step = TAU / 13;
      const k0 = Math.round(Math.atan2(y, x) / step);
      for (let k = k0; k > k0 - 2; k--) {
        const id = wrap(k, 13);
        if (id === 2 || id === 1 || id === 6 || id === 10) continue;
        const a = k * step;
        const out = x * Math.cos(a) + y * Math.sin(a);
        const long = 23 + (id % 3) * 2.4 + Math.sin(turn + id * 1.7) * 1.6;
        const c = plume((out - 18) / long, -x * Math.sin(a) + y * Math.cos(a) - (out - 18) * 0.34, 8, id);
        if (c) return c;
      }
      // What held them together, in three pieces
      if (d2 > 306 || d2 < 218 || hash2(k0, 4, 1) < 0.34) return null;
      return d2 < 240 ? DUSK : TEAL;
    },
  },
};

export const kairo: InverseArt = {
  colors: [
    { skin: '#c79ac0', hair: '#433b6e', primary: '#2f7480', secondary: '#efe6d2', accent: '#e8bd3c', metal: '#f0dca6', boot: '#a59a86', glow: '#7dffe0' },
    { skin: '#e0a27c', hair: '#6e2f3a', primary: '#8a6a2c', secondary: '#f6e6c4', accent: '#35b6cf', metal: '#f4e2b8', boot: '#a58d7a', glow: '#ffd98a' },
  ],
  aura: [['#5b3f9e', '#7dffe0'], ['#a33a2e', '#ffd98a']],
  line: ['#1c1440', '#3a0d1c'],
  tones: TONES,
  kit,
  head: HEAD,
  headAt: HEAD_AT,
  palette: () => ({ r: hex('#3d2358'), k: hex('#17102e') }),
  face: [68, -19],
  poses,
  fx,
};
