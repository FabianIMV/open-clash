// ============================================================================
// The Rust Bull, inverse form of Bram: his forge, gone cold. Plates of rusted
// iron riveted over muscle the color of frost, horns that end in ice, the head
// of his hammer hanging from the nose, and a beard of icicles. Almost all of
// him is shoulders. The legs are painted here: they end in hooves.
// ============================================================================

import { clamp, TAU, wrap, type Book, type InverseArt, type Tones } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, type RGBA } from '../pixels';
import { ramp, type Bones, type FullPose, type Pose, type Pt, type Ramp, type RigPainter } from '../rig';

const flat = (c: Ramp, i: 0 | 1 | 2): Ramp => [c[i], c[i], c[i]];

/** A round plate with a bright rim and its rivets. */
function plate(p: RigPainter, at: Pt, r: number, z: number, iron: Ramp, rim: Ramp, rivet: Ramp, from: number, count: number): void {
  p.ball(at, r * z, rim);
  p.ball([at[0], at[1] + 0.2 * z], (r - 1.3) * z, iron);
  for (let i = 0; i < count; i++) p.ball(along(at, from + i * 38, (r - 2.9) * z), 0.7 * z, flat(rivet, 2));
  p.end();
}

/** Half a dome of iron, open on the side of `deg`: a rim, its rivets, and the stains of rust that run from it. */
function dome(p: RigPainter, at: Pt, r: number, deg: number, z: number, iron: Ramp, rust: Ramp, rim: Ramp, rivet: Ramp): void {
  const [ux, uy] = [Math.cos(deg * RAD), -Math.sin(deg * RAD)];
  const big = r * z;
  for (let y = Math.floor(at[1] - big); y <= at[1] + big; y++) {
    for (let x = Math.floor(at[0] - big); x <= at[0] + big; x++) {
      const ox = (x - at[0]) / big;
      const oy = (y - at[1]) / big;
      const low = ox * ux + oy * uy;
      const d2 = ox * ox + oy * oy;
      if (d2 > 1 || low > 0.3) continue;
      const side = ox * -uy + oy * ux;
      const lit = ox * 0.45 - oy * 0.9;
      const tone = lit > 0.5 ? 2 : lit < -0.12 ? 0 : 1;
      if (low > 0.06) p.px(x, y, rim[lit > 0.1 ? 2 : lit < -0.4 ? 0 : 1]);
      else if (low > -0.3 && low < -0.14 && Math.abs(wrap(side * 3 + 0.5, 1) - 0.5) < 0.2) p.px(x, y, rivet[2]);
      else p.px(x, y, (low > -0.62 - Math.sin(side * 9) * 0.2 ? rust : iron)[tone]);
    }
  }
  p.end();
}

/** Icicles in a row, from `a` to `b`. They always hang straight down. */
function icicles(p: RigPainter, a: Pt, b: Pt, z: number, count: number, long: number, ice: Ramp): void {
  for (let i = 0; i < count; i++) {
    const at = lerp(a, b, count > 1 ? i / (count - 1) : 0.5);
    p.limb(at, [at[0], at[1] + long * (0.6 + ((i * 7) % 5) * 0.13) * z], 1.4 * z, 0.4 * z, i % 2 ? ice : [ice[0], ice[0], ice[1]]);
  }
  p.end();
}

/** A leg of a bull: all thigh, then almost nothing, then a hoof. */
function leg(p: RigPainter, hip: Pt, knee: Pt, foot: Pt, z: number, down: boolean, flesh: Ramp, iron: Ramp, rivet: Ramp, hoof: Ramp): void {
  const d = Math.hypot(foot[0] - knee[0], foot[1] - knee[1]) || 1;
  const [ux, uy] = down ? [0, 1] : [(foot[0] - knee[0]) / d, (foot[1] - knee[1]) / d];
  const at = (low: number, ahead: number): Pt => [foot[0] + (ux * low + uy * ahead) * z, foot[1] + (uy * low - ux * ahead) * z];
  const hock = at(-7.6, -3.4);
  p.limb(knee, hock, 4.2 * z, 3 * z, flesh);
  p.limb(hock, at(-1, 0), 2.9 * z, 2.7 * z, flesh);
  p.end();
  p.limb(at(-1.6, 0.4), at(0, 2.4), 3 * z, 3.8 * z, hoof);
  p.end();
  p.limb(hip, lerp(hip, knee, 0.9), 7.2 * z, 5 * z, flesh);
  p.end();
  const cap = lerp(hip, knee, 0.8);
  p.ball(cap, 3.9 * z, iron);
  p.ball([cap[0] + 0.8 * z, cap[1] - 0.8 * z], 0.7 * z, flat(rivet, 2));
  p.end();
}

/** What closes an arm: a hot iron band, now cold, and the knuckles of an anvil. */
function cuff(p: RigPainter, elbow: Pt, hand: Pt, z: number, iron: Ramp, rim: Ramp): void {
  const a = Math.atan2(elbow[1] - hand[1], hand[0] - elbow[0]) / RAD;
  const at = along(hand, a, -4.6 * z);
  p.limb(along(at, a + 90, 5.6 * z), along(at, a - 90, 5.6 * z), 1.7 * z, 1.7 * z, rim);
  p.end();
  for (const k of [-48, -8, 32]) p.ball(along(hand, a + k, 4.4 * z), 2.2 * z, iron);
  p.end();
}

const HEAD_AT: Pt = [14, 7];

/** A point of the head, in pixels of its drawing. It turns with it. */
function onHead(b: Bones, pose: FullPose, col: number, row: number): Pt {
  const a = (pose.spin + pose.tilt + pose.lean * 0.35) * RAD;
  const [cos, sin] = [Math.cos(a), Math.sin(a)];
  const [x, y] = [col - 12.5, row - 24];
  return [b.neck[0] + (HEAD_AT[0] + x * cos - y * sin) * b.zoom, b.neck[1] + (HEAD_AT[1] + x * sin + y * cos) * b.zoom];
}

/** A horn along a curve of four points: iron in rings, and ice where it kills. */
function horn(p: RigPainter, pts: Pt[], z: number, r: number, bone: Ramp, ice: Ramp): void {
  const at = (t: number): Pt => {
    const [a, b, c] = [lerp(pts[0], pts[1], t), lerp(pts[1], pts[2], t), lerp(pts[2], pts[3], t)];
    return lerp(lerp(a, b, t), lerp(b, c, t), t);
  };
  for (let i = 0; i < 10; i++) {
    const t = i / 10;
    const c = t > 0.62 ? ice : i % 3 === 2 ? flat(bone, 0) : bone;
    p.limb(at(t), at(t + 0.1), r * (1 - t * 0.8) * z, r * (0.92 - t * 0.8) * z, c);
  }
  p.end();
}

function kit(c: Colors): Kit {
  const flesh = ramp(c.skin);
  const ice = ramp(c.hair);
  const rust = ramp(c.primary);
  const iron = ramp(c.secondary);
  const edge = ramp(c.accent);
  const bone = ramp(c.metal);
  const hoof = ramp(c.boot);
  const cold: Ramp = [hex(c.glow), hex(c.glow), hex('#ffffff')];
  const night = flat(hoof, 0);
  return {
    body: { legs: [12, 11], arms: [14, 12], legR: [0, 0, 0], armR: [6.4, 5.4, 6.6], torso: 22, waist: 7.6, chest: 15, shoulder: 10.5 },
    upper: flesh,
    fore: rust,
    hand: iron,
    handR: 5.8,
    thigh: flesh,
    shin: flesh,
    boot: hoof,
    bootR: 0,
    // Bands of iron around the chest, and in the middle the door of a forge with no fire
    trunk: (u, v) => {
      const d = Math.hypot((u - 0.42) * 1.5, v - 0.42);
      if (d < 0.27) return Math.abs(wrap((v + 1) * 5.4, 1) - 0.5) < 0.2 ? night : cold;
      if (d < 0.37) return edge;
      if (u < 0.16) return iron;
      if (u < 0.34) return Math.abs(v - 0.3) < 0.07 || Math.abs(u - 0.25) < 0.025 ? dark(flesh) : flesh;
      const band = wrap(u * 4.4 + v * 0.12, 1);
      return band < 0.14 ? night : band > 0.4 && band < 0.64 && wrap(v * 4.5, 1) < 0.24 ? bone : rust;
    },
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      // The tail: a chain with a lump of ice
      let at: Pt = [b.hip[0] - 5 * z, b.hip[1] - 2 * z];
      const sway = Math.sin(ph) * 5 + pose.wind[1] * 1.4;
      for (let i = 0; i < 6; i++) {
        const next = along(at, b.turn(206 + i * 11 + sway), 3.4 * z);
        p.limb(at, next, (i % 2 ? 1.1 : 1.9) * z, (i % 2 ? 1.1 : 1.6) * z, i % 2 ? iron : bone);
        at = next;
      }
      p.end();
      p.limb(at, along(at, b.turn(262 + sway), 6 * z), 2.7 * z, 0.5 * z, ice);
      p.end();
      leg(p, b.hipF, b.kneeF, b.footF, z, pose.footF[1] < 3, dark(flesh), dark(rust), dark(bone), dark(hoof));
      plate(p, [b.shoulderF[0] + 2 * z, b.shoulderF[1] - 1 * z], 9, z, dark(rust), dark(edge), dark(bone), 40, 3);
    },
    over: (p, b, pose) => {
      const z = b.zoom;
      leg(p, b.hipN, b.kneeN, b.footN, z, pose.footN[1] < 3, flesh, rust, bone, hoof);
      // The hump: plates one over another, from the hips to the neck
      const lean = b.turn(180 - pose.lean);
      for (let i = 0; i < 4; i++) {
        const t = 0.2 + i * 0.24;
        const at = along(lerp(b.hip, b.neck, t), lean, (6.5 + i * 2.2) * z);
        // A bolt that never went all the way in
        const out = along(at, lean - 12, (8.4 + i * 1.4) * z);
        p.limb(at, out, 1.3 * z, 1.3 * z, bone);
        p.ball(out, 1.9 * z, iron);
        p.end();
        plate(p, at, 6 + i * 1.4, z, i % 2 ? iron : rust, edge, bone, lean - 40, 3);
      }
      // The far fist, when the body does not hide it
      if (b.handF[0] > b.hip[0] + 14 * z || b.handF[1] < b.shoulderF[1] - 8 * z) cuff(p, b.elbowF, b.handF, z, dark(iron), dark(edge));
      horn(p, [onHead(b, pose, 15, 3), onHead(b, pose, 19, -2), onHead(b, pose, 20, -10), onHead(b, pose, 29, -12)], z, 2.8, dark(bone), dark(ice));
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      const nose = onHead(b, pose, 21.5, 13.5);
      icicles(p, onHead(b, pose, 8, pose.face === 'shout' ? 18 : 17), onHead(b, pose, 18, pose.face === 'shout' ? 21 : 18), z, 6, 8, ice);
      // The ring, and what is left of the hammer. It swings against the wind
      const swing = clamp(pose.wind[0] * 1.6 - 14, -36, 30);
      const low = along(nose, -90 - swing, 6 * z);
      p.limb(along(nose, -90 - swing + 60, 1.6 * z), low, 0.8 * z, 0.8 * z, bone);
      p.limb(along(nose, -90 - swing - 60, 1.6 * z), low, 0.8 * z, 0.8 * z, bone);
      p.end();
      const head = along(low, -90 - swing, 2.6 * z);
      p.limb(along(head, -swing, -2.4 * z), along(head, -swing, 2.4 * z), 2.7 * z, 2.7 * z, iron);
      for (const s of [-1, 1]) p.limb(along(head, -swing, s * 3.6 * z), along(head, -swing, s * 4.2 * z), 2.7 * z, 2.7 * z, edge);
      p.end();
      horn(p, [onHead(b, pose, 7, 2), onHead(b, pose, -3, 0), onHead(b, pose, -3, -13), onHead(b, pose, 13, -13)], z, 3.5, bone, ice);
    },
    front: (p, b) => {
      const z = b.zoom;
      cuff(p, b.elbowN, b.handN, z, iron, edge);
      // The shoulder: a dome of iron that sits on the arm, with frost on its lower side
      const at: Pt = [b.shoulderN[0] - 1.5 * z, b.shoulderN[1] - 1 * z];
      const down = Math.atan2(b.shoulderN[1] - b.elbowN[1], b.elbowN[0] - b.shoulderN[0]) / RAD;
      const open = down + clamp(wrap(-62 - down + 180, 360) - 180, -26, 26);
      const top = along(at, open, -2.4 * z);
      icicles(p, along(along(at, down, 0.5 * z), down - 90, 8 * z), along(along(at, down, 0.5 * z), down - 90, 3.4 * z), z, 3, 7, ice);
      p.limb(top, along(top, open + 180, 14 * z), 3 * z, 0.5 * z, bone);
      p.end();
      dome(p, top, 10, open, z, iron, rust, edge, bone);
    },
  };
}

const HEAD = {
  calm: [
    '......ppppppp.............',
    '....ppnpppppppp...........',
    '...ppppppppppppnp.........',
    '..ppppppppppppppppp.......',
    '..paaaaaaaaaapppppppp.....',
    '..PPPPPPPPPPPaaappppppp...',
    '..sssSkkkkkkPPPPaapppppp..',
    '..ssssSkwgggkkSsPPaappnpp.',
    '..SssssskkggkkssllPaapppp.',
    '..PSSssssskkkssslllPPpplll',
    '..ppPSssssssssssssssslllll',
    '..pnppPSssssssssssssskkkss',
    '..ppppppPSSsssssssssskkkss',
    '..PpppppppPSSssssssssskkss',
    '...PpppnpppPSSssssssssssss',
    '....PPpppppPSSkkkkkkkkkks.',
    '......PPPPPPPSSsssssssSS..',
    '........ihhihSSSSSSSSSS...',
    '........hihhihhihihhih....',
    '.........hihHhihHihHi.....',
    '.........Hi.H.hi.h.hH.....',
    '..........h....i.H..h.....',
    '...............h....H.....',
    '..........................',
    '..........................',
  ],
  shout: {
    14: '....PPpppppPSkkkkkkkkkkss.',
    15: '......PPPPPPSkwkkwkkwkks..',
    16: '........ihhPSkrrrrrrrrk...',
    17: '........hihPSkrrggrrrk....',
    18: '.........hiPSSkwrrwrwk....',
    19: '.........HihPSSsssssSS....',
    20: '..........h.ihSSSSSSS.....',
    21: '............hihhihhih.....',
    22: '............Hi.hiHhi......',
    23: '.............h..i.hH......',
    24: '................h..H......',
  },
  hurt: {
    7: '..ssssSkkkkkkkSsPPaappnpp.',
    8: '..SssssskskskkssssPaapppp.',
    15: '....PPpppppPSkwkkwkkwkkss.',
  },
};

const LOW: Pose = { hip: [-5, 11], lean: 48, tilt: -14, head: [-2, 2], footN: [-14, 0], footF: [9, 0], handN: [-12, 18], handF: [20, 14] };
/** What happens when all that iron falls on the floor. */
const SLAM: Pose = { hip: [0, 11], lean: 54, tilt: -6, head: [-4, 3], footN: [-17, 0], footF: [9, 0], handN: [15, 21], handF: [21, 17], face: 'shout', wind: [6, -12] };

const poses: Book = {
  stand: { hip: [-6, 3], lean: 34, tilt: -12, footN: [-15, 0], footF: [7, 0], handN: [-15, 23], handF: [22, 14], wind: [6, -3] },
  crouch: LOW,
  jump_up: { hip: [-2, 1], lean: 30, tilt: -14, footN: [-13, 3], footF: [3, 8], handN: [-14, 20], handF: [18, 14], wind: [4, -11] },
  jump_top: { hip: [-2, 0], lean: 34, tilt: -8, footN: [-12, 8], footF: [6, 11], handN: [-20, 10], handF: [22, 8], wind: [7, 0] },
  jump_fall: { hip: [-2, 0], lean: 28, tilt: 4, footN: [-12, 5], footF: [6, 7], handN: [-20, -4], handF: [22, -4], wind: [4, 10] },
  dash: { hip: [0, 6], lean: 50, tilt: 0, head: [-3, 5], footN: [-19, 5], footF: [6, 0], handN: [-21, 12], handF: [14, 20], wind: [15, 2] },
  backdash: { hip: [-6, 4], lean: 16, tilt: -6, footN: [-12, 2], footF: [10, 6], handN: [-6, 22], handF: [20, 6], wind: [-4, 2] },
  // It hides behind its own shoulder and its two bracers
  block: { hip: [-6, 6], lean: 26, tilt: 8, head: [-9, 6], footN: [-15, 0], footF: [7, 0], handN: [15, -4], handF: [21, -8], wind: [3, -2] },
  block_low: { ...LOW, lean: 36, tilt: 6, head: [-9, 6], handN: [15, 2], handF: [21, -3] },
  parry: { hip: [-2, 4], lean: 30, tilt: -20, footN: [-15, 0], footF: [10, 0], handN: [-16, 18], handF: [24, -3], face: 'shout', wind: [12, 2] },

  light_a: { hip: [-6, 4], lean: 22, tilt: -6, footN: [-15, 0], footF: [8, 0], handN: [-14, 20], handF: [10, 6] },
  light_c: { hip: [2, 5], lean: 38, tilt: -12, head: [-5, 0], footF: [13, 0], footN: [-15, 0], handN: [-15, 18], handF: [26, 4], wind: [12, -2], arcs: [{ at: [17, 30], r: 21, from: 100, to: -30, thick: 5 }] },
  light2_c: { hip: [2, 4], lean: 36, tilt: -14, head: [-5, 0], footF: [13, 0], footN: [-15, 0], handN: [26, 6], handF: [2, 14], face: 'shout', wind: [12, -1], arcs: [{ at: [16, 30], r: 22, from: -50, to: 90, thick: 6 }] },
  low_a: { ...LOW, footF: [5, 1], handF: [12, 12] },
  low_c: { ...LOW, hip: [-1, 12], lean: 54, footF: [12, 0], handF: [25, 17], wind: [9, 4], arcs: [{ at: [11, 8], r: 27, from: 200, to: 350, thick: 6, flat: 0.3 }] },
  heavy_a: { hip: [-7, 3], lean: 10, tilt: -8, footN: [-15, 0], footF: [7, 0], handN: [-17, -15], handF: [18, 8], face: 'shout', wind: [3, -5] },
  heavy_c: { hip: [4, 7], lean: 46, tilt: -10, head: [-6, 2], footF: [16, 0], footN: [-16, 0], handN: [25, 13], handF: [6, 18], face: 'shout', wind: [15, 0], arcs: [{ at: [8, 31], r: 34, from: 140, to: -40, thick: 10 }, { at: [10, 29], r: 27, from: 120, to: -44, thick: 4 }] },
  sweep_a: { ...LOW, hip: [-7, 11], handN: [-22, 9], handF: [14, 16] },
  sweep_c: { ...LOW, hip: [0, 13], lean: 54, handN: [24, 19], handF: [-2, 16], face: 'shout', wind: [10, 6], arcs: [{ at: [4, 6], r: 38, from: 200, to: 350, thick: 9, flat: 0.26 }] },
  air_light_c: { hip: [0, 0], lean: 40, tilt: -8, head: [-4, 0], footN: [-14, 9], footF: [2, 11], handN: [-16, 14], handF: [25, 8], wind: [7, 6] },
  air_heavy_a: { hip: [-3, 0], lean: 14, tilt: -8, footN: [-12, 8], footF: [4, 12], handN: [-14, -18], handF: [10, -20], face: 'shout', wind: [4, 6] },
  air_heavy_c: { hip: [1, 1], lean: 48, tilt: -4, head: [-5, 2], footN: [-15, 11], footF: [-3, 13], handN: [20, 17], handF: [25, 10], face: 'shout', wind: [8, 10], arcs: [{ at: [6, 24], r: 33, from: 110, to: -60, thick: 9 }] },
  sky_a: { hip: [-3, -1], lean: 10, tilt: -14, footN: [-11, 10], footF: [6, 13], handN: [-12, -20], handF: [10, -22], face: 'shout', wind: [4, -10] },
  sky_c: { hip: [0, 2], lean: 54, tilt: 12, head: [-8, 5], footN: [-16, 11], footF: [-6, 13], handN: [14, 21], handF: [21, 17], face: 'shout', wind: [7, 14], arcs: [{ at: [8, 20], r: 32, from: 120, to: -70, thick: 10 }] },

  power_a: { hip: [-3, 10], lean: 48, tilt: 12, head: [-8, 5], footN: [-16, 0], footF: [11, 0], handN: [4, 20], handF: [16, 18], wind: [3, -10] },
  power_b: { hip: [-3, 1], lean: 12, tilt: -30, head: [-5, 2], footN: [-16, 0], footF: [13, 0], handN: [-24, 3], handF: [26, 0], face: 'shout', wind: [2, -17] },
  throw_a: { hip: [0, 5], lean: 34, tilt: -10, head: [-6, 0], footF: [13, 0], footN: [-15, 0], handN: [24, 5], handF: [26, 0], face: 'shout' },
  throw_b: { hip: [-5, 4], lean: 4, tilt: -16, head: [-6, 1], footN: [-15, 0], footF: [10, 0], handN: [8, -22], handF: [18, -18], face: 'shout' },
  throw_c: { ...SLAM, wind: [12, 4] },

  hit_a: { hip: [-7, 4], lean: 4, tilt: -20, head: [-5, 2], footN: [-15, 0], footF: [8, 0], handN: [-19, 12], handF: [20, -2], face: 'hurt', wind: [-8, -2] },
  hit_b: { hip: [-8, 7], lean: 46, tilt: 12, head: [-6, 5], footN: [-17, 0], footF: [7, 0], handN: [4, 21], handF: [16, 17], face: 'hurt', wind: [-9, 4] },
  hit_low: { ...LOW, lean: 26, tilt: -16, head: [-5, 0], handN: [-16, 16], handF: [20, 6], face: 'hurt' },
  stagger: { hip: [-7, 4], lean: -4, tilt: -18, head: [-6, 2], footN: [-17, 0], footF: [8, 3], handN: [-23, 2], handF: [16, -14], face: 'hurt', wind: [-6, 3] },
  getup_a: { hip: [-6, 13], lean: 56, tilt: -14, head: [-3, 2], footN: [-15, 0], footF: [7, 0], handN: [6, 20], handF: [19, 16] },
  air_b: { hip: [0, 6], spin: -84, lean: -6, tilt: 8, head: [6, -16], footN: [2, -9], footF: [9, -4], handN: [8, -12], handF: [16, -4], face: 'hurt', wind: [0, -8] },
  down: { hip: [9, 6], spin: -90, lean: 0, tilt: 16, head: [4, -16], footN: [3, -17], footF: [0, -14], handN: [14, 12], handF: [20, -6], face: 'hurt', wind: [2, -4] },

  // The hoof scratches the floor. Then it is all horns
  special_a: { hip: [-8, 5], lean: 22, tilt: 10, head: [-9, 5], footN: [-19, 2], footF: [5, 0], handN: [-19, 15], handF: [15, 18], wind: [2, -4] },
  special_c: { hip: [-1, 8], lean: 50, tilt: 38, head: [-11, 7], footN: [-20, 5], footF: [13, 0], handN: [-22, 6], handF: [6, 22], face: 'shout', wind: [17, 1] },
  special_d: { hip: [0, 6], lean: 46, tilt: 30, head: [-10, 5], footN: [11, 0], footF: [-15, 6], handN: [-12, 19], handF: [22, 13], face: 'shout', wind: [17, 3] },

  // It opens the arms, and the door of the forge, and there is no fire in it
  skill_a: { hip: [-5, 9], lean: 44, tilt: 12, head: [-8, 5], footN: [-16, 0], footF: [9, 0], handN: [6, 18], handF: [15, 15], wind: [3, -6] },
  skill_c: { hip: [-3, 3], lean: 14, tilt: -28, head: [-4, 1], footN: [-17, 0], footF: [12, 0], handN: [-24, 8], handF: [25, 6], face: 'shout', wind: [5, -14] },
  skill_d: { hip: [-2, 4], lean: 18, tilt: -20, head: [-3, 2], footN: [-17, 0], footF: [12, 0], handN: [-23, 11], handF: [25, 9], face: 'shout', wind: [4, -12] },

  super_a: { hip: [-4, 0], lean: 4, tilt: -20, head: [-6, 1], footN: [-15, 0], footF: [11, 0], handN: [-9, -23], handF: [12, -23], face: 'shout', wind: [3, -14] },
  super_b: SLAM,
  super_c: { ...SLAM, hip: [-1, 8], lean: 44, tilt: -12, head: [-5, 1], handN: [12, 16], handF: [22, 13], wind: [5, -15] },
  super_d: { hip: [-3, 2], lean: 10, tilt: -34, head: [-5, 2], footN: [-17, 0], footF: [13, 0], handN: [-22, -10], handF: [24, -12], face: 'shout', wind: [4, -16] },

  win_a: { hip: [-6, 5], lean: 38, tilt: 12, head: [-6, 4], footN: [-15, 0], footF: [8, 0], handN: [-14, 22], handF: [18, 18], wind: [6, -6] },
  win_b: { hip: [-4, 1], lean: 6, tilt: -26, head: [-5, 1], footN: [-15, 0], footF: [10, 0], handN: [-22, 9], handF: [10, -24], face: 'shout', wind: [7, -4] },
};

const TONES: Tones = ['#ffffff', '#c4efff', '#64b2e6', '#b3562f', '#241a3a'];
const [W, ICE, BLUE, RUST, INK] = TONES.map((t) => hex(t)) as [RGBA, RGBA, RGBA, RGBA, RGBA];
const IRON = hex('#6b6a8a');
const DUST = hex('#6e3324');

/** A spike of ice seen from the front: two faces, and a third that shines. */
const facet = (v: number, wide: number): RGBA => (v > wide * 0.36 ? BLUE : v > -wide * 0.2 ? ICE : W);

/** Where each spike comes out, how tall, how much it leans, how thick, and if it is a nail of iron. */
const SPIKES = [
  { at: 1, tall: 62, lean: 2, base: 5, nail: true },
  { at: -13, tall: 46, lean: -7, base: 5.4, nail: false },
  { at: 14, tall: 50, lean: 8, base: 5.4, nail: false },
  { at: -21, tall: 26, lean: -5, base: 3.8, nail: true },
  { at: 22, tall: 28, lean: 5, base: 3.8, nail: false },
];

/** The lumps of a puff: direction, how far, how big. */
const LUMPS = [[0.2, 1, 1], [1.3, 0.8, 0.8], [2.3, 1, 0.9], [3.4, 0.85, 1.05], [4.3, 1, 0.8], [5.4, 0.8, 0.95]].map(([a, far, r]) => ({ x: Math.cos(a) * far, y: Math.sin(a) * far, r }));

const fx: InverseArt['fx'] = {
  // What a pair of horns leaves: two furrows, full of ice
  slash: {
    frames: 5, w: 64, h: 60,
    at: (n, x, y) => {
      for (let i = 0; i < 2; i++) {
        const dx = i ? x + 20 : x + 24;
        const dy = i ? y - 19 : y - 14;
        const d = Math.sqrt(dx * dx + dy * dy) - (i ? 28 : 47);
        if (d > 7 || d < -6) continue;
        const t = (Math.atan2(-dy, dx) + 0.24) / (i ? 1.75 : 1.35);
        const seen = n === 0 ? 0.55 : 1;
        if (t < 0 || t > seen) continue;
        const bite = wrap(t * (i ? 6 : 8), 1);
        const wide = (n > 2 ? 2.6 : 4.6) * Math.sin(Math.min(1, t / seen + 0.04) * Math.PI) * (d > 0 ? 0.45 + bite * 0.9 : 0.6);
        if (Math.abs(d) > wide) continue;
        if (n > 2 && bite < 0.3 * (n - 2)) continue;
        if (d > wide - 1.3) return n < 3 ? BLUE : RUST;
        return d < 0 ? (n < 4 ? W : BLUE) : ICE;
      }
      // Splinters
      if (n === 0 || x < 2) return null;
      for (let k = 0; k < 5; k++) {
        const px = 6 + k * 4.4 + n * (k - 1);
        const py = -18 + k * 10 + n * (k - 2);
        const s = 2.8 - n * 0.4 + (k % 2) * 0.8;
        if (Math.abs(x - px) + Math.abs(y - py) * 0.6 < s) return x < px ? W : BLUE;
      }
      return null;
    },
  },
  // A nail as long as an arm
  shot: {
    frames: 3, w: 40, h: 26,
    at: (n, x, y) => {
      const t = (x + 13) / 32;
      if (t > -0.14 && t < 0.02 && Math.abs(y) < 7) return x < -16 ? INK : y < -3 ? IRON : y > 4 ? DUST : RUST;
      const wide = t < 0.55 ? 3.4 : (1 - t) * 7.6;
      if (t >= 0.02 && t < 1 && Math.abs(y) < wide) {
        if (t > 0.5 + Math.abs(y) * 0.02) return y < -wide * 0.3 ? W : y < wide * 0.3 ? ICE : BLUE;
        return wrap(Math.floor(x / 3) + n, 3) === 0 && y < 0 ? ICE : y < -1 ? IRON : y < 1.6 ? RUST : INK;
      }
      // Frost that comes off
      const row = Math.round(y / 5);
      const at = wrap(x + n * 6 + row * 9, 18);
      return x < 2 && Math.abs(row) < 3 && row !== 0 && Math.abs(y - row * 5) + Math.abs(at - 4) * 0.4 < 1.6 ? (row % 2 ? ICE : BLUE) : null;
    },
  },
  // The bellows of a cold forge: smoke of ice, and flakes of rust in it
  burst: {
    frames: 5, w: 54, h: 54,
    at: (n, x, y) => {
      const far = [3, 10, 15, 18, 20][n];
      const big = [7, 9.5, 9, 7.6, 5][n];
      let best = 1;
      let lit = 0;
      if (x * x + y * y > (far + 11) ** 2) return null;
      for (const lump of LUMPS) {
        const dx = (x - lump.x * far) / (big * lump.r);
        const dy = (y - lump.y * far + n) / (big * lump.r);
        const d = dx * dx + dy * dy;
        if (d >= best) continue;
        best = d;
        lit = dx * 0.4 - dy;
      }
      if (best < 1) {
        // It goes out from below, and what is left are crescents
        const gone = lit + 1.25 - n * 0.42;
        if (gone < 0) return null;
        return lit > 0.5 ? W : gone < 0.18 && n > 1 ? BLUE : lit > -0.25 ? ICE : best > 0.75 ? INK : BLUE;
      }
      if (n === 0) return null;
      const k = Math.round((Math.atan2(y, x) / TAU) * 8);
      const a = (k / 8) * TAU + 0.2;
      return Math.abs(x - Math.cos(a) * (far + 6)) + Math.abs(y - Math.sin(a) * (far + 6)) < 2.6 - n * 0.3 ? (k % 2 ? RUST : W) : null;
    },
  },
  // Nails that nobody hammered: they come from below, between spikes of ice
  fang: {
    frames: 5, w: 56, h: 70, standing: true,
    at: (n, x, y) => {
      const h = 35 - y;
      const up = [0.3, 0.84, 1, 0.95, 0.42][n];
      for (const { at, tall, lean, base, nail } of SPIKES) {
        if (h > tall * up || Math.abs(x - at) > 15) continue;
        const t = h / (tall * up);
        const v = x - at - lean * t * 1.2;
        const wide = nail ? (t < 0.66 ? base : base * (1 - t) * 2.94) : base * (1 - t) * 1.25;
        if (Math.abs(v) > wide) continue;
        if (Math.abs(v) > wide - 1) return INK;
        if (!nail) return facet(v, wide);
        // Square iron, rusted from the floor up, with ice on the point
        if (t > 0.74) return facet(v, wide);
        if (Math.abs(t - 0.7) < 0.02) return INK;
        const stain = 0.34 + hash2(Math.floor(v / 2), 3, 8) * 0.34;
        return v > wide * 0.4 ? (t < stain ? DUST : INK) : t < stain ? RUST : v < -wide * 0.5 ? BLUE : IRON;
      }
      const lump = 7 - Math.abs(x) * 0.2 + hash2(Math.floor(x / 4), n, 5) * 5;
      return Math.abs(x) < 27 && h < lump ? (h > lump - 2 ? ICE : h > lump - 4 ? BLUE : INK) : null;
    },
  },
  // The wheel of the bellows. It tries to turn, and it is frozen
  crest: {
    frames: 4, w: 96, h: 96,
    at: (n, x, y) => {
      const d2 = x * x + y * y;
      if (d2 < 1800) {
        const d = Math.sqrt(d2);
        const a = Math.atan2(y, x) + [0, 0.035, 0.05, 0.02][n];
        const tooth = wrap((a / TAU) * 10, 1);
        const k = Math.floor(wrap((a / TAU) * 10, 10));
        // Two teeth broke long ago
        const rim = k === 7 || k === 2 ? 33 : 41;
        if (d < (tooth > 0.24 && tooth < 0.76 ? rim : 34) && d > 24) {
          if (k === 7 && tooth > 0.3 && tooth < 0.48 + hash2(Math.floor(d / 3), 1, 1) * 0.16) return null;
          const top = -Math.sin(a) + Math.cos(a) * 0.4;
          if (d > 32.6 && (tooth < 0.3 || tooth > 0.7) || d > rim - 1.5 || d < 25.6) return top > 0.2 ? ICE : BLUE;
          if (Math.abs(d - 29) < 1.3 && tooth > 0.42 && tooth < 0.58) return W;
          return hash2(Math.floor(x / 3), Math.floor(y / 3), 6) < 0.3 ? IRON : top > -0.1 ? RUST : DUST;
        }
        if (d < 24 && d > 8) {
          const spoke = Math.abs(wrap((a / TAU) * 5, 1) - 0.5) * TAU * d * 0.2;
          if (spoke < 2.7) return spoke > 1.7 ? BLUE : RUST;
        }
        if (d < 9) return d < 3.4 ? null : d > 7.6 ? ICE : d > 5.4 ? RUST : INK;
      }
      // Icicles from the rim
      if (y < 8) return null;
      const col = Math.round(x / 7);
      const v = x - col * 7;
      const s = 1369 - col * col * 49;
      if (s < 40) return null;
      const long = 7 + (((col + 9) * 5) % 8) + (n === (col + 8) % 4 ? 1 : 0);
      const t = (y - Math.sqrt(s)) / long;
      return t < 0 || Math.abs(v) > 2.8 * (1 - t) ? null : v < 0 ? W : ICE;
    },
  },
};

export const bram: InverseArt = {
  colors: [
    { skin: '#6c9cc6', hair: '#bdeaff', primary: '#a94f2c', secondary: '#6f6f90', accent: '#e58a45', metal: '#b9b3b8', boot: '#37304a', glow: '#8fe9ff' },
    { skin: '#a98fce', hair: '#e2d4ff', primary: '#2f8273', secondary: '#54606e', accent: '#7fd0a8', metal: '#d4b876', boot: '#2c2c46', glow: '#e3c0ff' },
  ],
  aura: [['#3d7fc0', '#d8f6ff'], ['#6b4fc0', '#eadcff']],
  line: ['#1a1238', '#0d2438'],
  tones: TONES,
  kit,
  head: HEAD,
  headAt: HEAD_AT,
  palette: (c) => ({ r: hex('#2b2148'), k: hex('#191430'), l: ramp(c.skin)[2] }),
  face: [56, 56],
  poses,
  fx,
};
