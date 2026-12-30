// ============================================================================
// BRUMA, her two fusions.
//
// "Ram of White Fog" (the inverse form commands): the Black Ram burnt out, and
// the moor came in to fill it. Its fleece is mist that the wind combs, its horns
// grew into two crooks with a lantern hanging from each one, and there is a
// light inside the bell of its throat. Fog follows its hooves.
//
// "Shepherd With Horns" (the awakened form commands): she put the black fleece
// on, and it closed. Horns that turn on themselves, a cloak of black wool down
// to the floor, hooves where there was only fog, and a crook that keeps its
// lantern inside the hook.
// ============================================================================

import { clamp, TAU, wrap, type FusionArt, type FxArt, type Tones } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hex, mix, PixelCanvas, type RGBA } from '../pixels';
import { ramp, type Bones, type FullPose, type Pt, type Ramp, type RigPainter } from '../rig';

const W = hex('#ffffff');
const flat = (c: RGBA): Ramp => [c, c, c];

// ----------------------------------------------------- what both bodies share

/** A point of the head, from the middle of its last row, turned with it. */
const onHead = (b: Bones, pose: FullPose, to: Pt) => {
  const a = (pose.spin + pose.tilt + pose.lean * 0.35) * RAD;
  const [cos, sin] = [Math.cos(a), Math.sin(a)];
  return ([x, y]: Pt): Pt => [b.neck[0] + (to[0] + x * cos - y * sin) * b.zoom, b.neck[1] + (to[1] + x * sin + y * cos) * b.zoom];
};

/** A horn, ring by ring from the tip, so each one covers the next. One ring out of three is light. */
function horn(p: RigPainter, path: (t: number) => Pt, rings: number, r0: number, r1: number, z: number, c: Ramp, band: Ramp, line: RGBA): void {
  for (let i = rings; i >= 0; i--) {
    const t = i / rings;
    p.ball(path(t), (r0 + (r1 - r0) * t) * z, i % 3 === 1 ? band : c);
    p.end(line);
  }
}

/** A cloven hoof: two hard toes. */
function hoof(p: RigPainter, elbow: Pt, hand: Pt, z: number, c: Ramp): void {
  const a = Math.atan2(-(hand[1] - elbow[1]), hand[0] - elbow[0]) / RAD;
  for (const s of [38, -38]) {
    p.limb(along(hand, a + s, 2.6 * z), along(along(hand, a + s, 2.2 * z), a, 4.8 * z), 3 * z, 1.6 * z, c);
    p.end();
  }
}

/** Points of a path, joined by a soft curve. */
function curve(pts: Pt[], open = false, n = 5): Pt[] {
  const out: Pt[] = [];
  const at = (i: number): Pt => (open ? pts[clamp(i, 0, pts.length - 1)] : pts[wrap(i, pts.length)]);
  for (let i = 0; i < pts.length - (open ? 1 : 0); i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const f = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
      out.push([f(0), f(1)]);
    }
  }
  if (open) out.push(pts[pts.length - 1]);
  return out;
}
const on = (line: Pt[], t: number): Pt => {
  const k = clamp(t, 0, 1) * (line.length - 1);
  const i = Math.min(line.length - 2, Math.floor(k));
  return lerp(line[i], line[i + 1], k - i);
};

const cut = (at: Pt, r: number, from: number, to: number, thick: number, flatness?: number) => ({ at, r, from, to, thick, ...(flatness ? { flat: flatness } : {}) });

// ============================================================ RAM OF WHITE FOG

const RAM_HEAD: Pt = [10, 5];
/** The horns, from the forehead: up, and over like the hook of a crook. One goes back, the other one ahead. */
const HOOK_N = curve([[-7, -16], [-12, -25], [-16, -33], [-21, -38], [-27, -37], [-31, -31], [-29, -25]], true);
const HOOK_F = curve([[0, -17], [2, -26], [5, -33], [10, -37], [16, -36], [20, -30], [18, -25]], true);

const fogRam = (c: Colors, lead: Kit): Kit => {
  const hide = ramp(c.skin, 0.5, 0.26);
  const mist: Ramp = [mix(hex(c.hair), hex(c.metal), 0.5), hex(c.hair), W];
  const far: Ramp = [mix(hex(c.hair), hex(c.metal), 0.78), mix(hex(c.hair), hex(c.metal), 0.5), mix(hex(c.hair), hex(c.metal), 0.24)];
  const seam = mix(hex(c.metal), hex(c.skin), 0.35);
  const horns = ramp(c.metal, 0.45, 0.2);
  const band = ramp(c.secondary, 0.3, 0.4);
  const felt = ramp(c.primary);
  const nail = ramp(c.boot, 0.4, 0.3);
  const [glow, spark] = [hex(c.glow), hex(c.accent)];
  const ink = nail[0];

  /** A lock of fog: round where it is born, and the wind takes the rest. */
  const lock = (p: RigPainter, z: number, from: Pt, deg: number, long: number, r: number, bend: number, t: Ramp = mist) => {
    const mid = along(from, deg, long * 0.5 * z);
    p.limb(mid, along(mid, deg + bend, long * 0.56 * z), r * 0.7 * z, 0.4 * z, t);
    p.limb(from, mid, r * z, r * 0.72 * z, t);
    // The turn that every lock begins with
    p.limb([from[0] + 0.5 * r * z, from[1]], [from[0], from[1] + 0.45 * r * z], 0.55 * z, 0.55 * z, flat(t[0]));
    p.limb([from[0], from[1] + 0.45 * r * z], along(from, deg, 0.5 * r * z), 0.55 * z, 0.55 * z, flat(t[0]));
    p.end(seam);
  };

  /** It hangs straight, whatever the horn does. */
  const lantern = (p: RigPainter, z: number, from: Pt, sway: number, floor: number, back: boolean) => {
    const at = (x: number, y: number): Pt => {
      const q = along(from, -90 - sway, y * z);
      return [q[0] + x * z, Math.min(floor, q[1])];
    };
    const iron = back ? dark(nail) : nail;
    p.limb(from, at(0, 3), 0.6 * z, 0.6 * z, band);
    p.limb(at(0, 2.6), at(0, 5), 0.8 * z, 3.6 * z, iron);
    p.end();
    p.limb(at(0, 7.4), at(0, 10), 3.6 * z, 3.4 * z, flat(spark));
    p.limb(at(0.4, 7.2), at(0.4, 9.8), 2.4 * z, 2.2 * z, flat(glow));
    p.limb(at(0.4, 7.6), at(0.4, 9.6), 0.9 * z, 1.4 * z, flat(W));
    p.end(ink);
    p.limb(at(-2.8, 13), at(2.8, 13), 1.1 * z, 1.1 * z, iron);
    p.end();
  };

  /** Fog that follows its hooves. In the air it stays below. */
  const floorFog = (p: RigPainter, b: Bones, pose: FullPose, ph: number, list: Array<[x: number, y: number, r: number, long: number]>, t: Ramp) => {
    if (Math.abs(pose.spin) > 30 || b.ground[1] - Math.max(b.footN[1], b.footF[1]) > 5 * b.zoom) return;
    const z = b.zoom;
    for (const [x, y, r, long] of list) {
      const s = Math.sin(ph * 1.2 + x) * 0.8;
      const q: Pt = [b.ground[0] + (x + s) * z, b.ground[1] + (1.4 - y) * z];
      p.limb(q, [q[0] - long * z, q[1] + 0.6 * z], r * z, 0.8 * z, t);
      p.limb(q, [q[0] + long * 0.5 * z, q[1] + 0.4 * z], r * z, 1 * z, t);
      p.end(seam);
    }
  };

  return {
    ...lead,
    body: { ...lead.body, legR: [6, 4.2, 3], armR: [5, 4.2, 3.6] },
    upper: mist,
    fore: hide,
    hand: hide,
    thigh: mist,
    shin: hide,
    boot: nail,
    trunk: () => mist,
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const [x, y] = b.neck;
      const blow = clamp(pose.wind[1] * 2.4, -40, 40);
      const w = Math.sin(ph) * 5;
      const [hx, hy] = b.hip;
      floorFog(p, b, pose, ph, [[-19, 1.6, 3.4, 9], [17, 1.4, 3, 7]], far);
      // The train it leaves behind
      const turn = pose.spin * 0.8;
      const train = 175 - blow - turn;
      lock(p, z, [hx - 5 * z, hy + 3 * z], train + 22 + w, 21, 5, -30, far);
      lock(p, z, [hx - 7 * z, hy - 4 * z], train + 4 - w, 25, 5.6, -34, mist);
      // The mane, combed back
      const back = 160 - blow - turn - pose.lean * 0.3;
      const at = (dx: number, dy: number): Pt => { const a = pose.spin * RAD; return [x + (dx * Math.cos(a) - dy * Math.sin(a)) * z, y + (dx * Math.sin(a) + dy * Math.cos(a)) * z]; };
      lock(p, z, at(-12, 14), back + 12 - w, 18, 6, -26);
      lock(p, z, at(-13, 5), back - 2 + w, 20, 6.4, -28);
      lock(p, z, at(-8, -4), back - 16 - w, 17, 6, -24);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      const [x, y] = b.neck;
      const [hx, hy] = b.hip;
      const [sin, cos] = [Math.sin(pose.spin * RAD), Math.cos(pose.spin * RAD)];
      const low = (dx: number, dy: number): Pt => [hx + (dx * cos - dy * sin) * z, Math.min(b.ground[1] - z, hy + (dx * sin + dy * cos) * z)];
      // What is left of her robe, and the rope
      for (const [dx, long, k] of [[6.6, 13, 1], [-6, 14, 0], [0.8, 19, 2]]) {
        const tip = low(dx * 1.3 - pose.wind[0] * 0.34 + Math.sin(ph + k) * 0.9, long);
        const knee = lerp(low(dx, 0), tip, 0.62);
        p.limb(knee, tip, 4 * z, 0.6 * z, k === 1 ? dark(felt) : felt);
        p.limb(low(dx, -1), knee, 3.4 * z, 4 * z, k === 1 ? dark(felt) : felt);
        p.end();
      }
      p.limb(low(-7, -2.4), low(7.4, -1.8), 1.5 * z, 1.5 * z, band);
      p.end();
      // Fog of the chest, that falls ahead
      const [fx, fy] = b.shoulderF;
      lock(p, z, [fx + 3 * z, fy + 3 * z], -64 - pose.spin, 10, 5, -30, far);
      lock(p, z, [x + 5 * z, y + 13 * z], -96 - pose.spin, 11, 5, -34);
      lock(p, z, [x - 3 * z, y + 13 * z], -112 - pose.spin, 11, 5, -30);
      lock(p, z, [x + 8 * z, y + 7 * z], -80 - pose.spin, 10, 5, -30);
      // The horn that goes ahead, with its lantern
      const h = onHead(b, pose, RAM_HEAD);
      const sway = clamp(pose.wind[0] - 8, -12, 12) * 2.6;
      lantern(p, z, h(on(HOOK_F, 0.93)), sway, b.ground[1] - z, true);
      horn(p, (t) => h(on(HOOK_F, t)), 16, 3.9, 1.2, z, dark(horns), dark(band), ink);
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      hoof(p, b.elbowF, b.handF, z, dark(nail));
      // The bell, with a light inside
      const at: Pt = [b.neck[0] + 7 * z, b.neck[1] + 9.4 * z];
      const swing = clamp(pose.wind[0] - 8, -8, 8) * 0.25 * z;
      const mouth: Pt = [at[0] - swing, at[1] + 6.4 * z];
      p.limb([at[0], at[1] - 1.4 * z], lerp(at, mouth, 0.55), 2 * z, 4 * z, band);
      p.limb([mouth[0] - 4.2 * z, mouth[1]], [mouth[0] + 4.2 * z, mouth[1]], 1.5 * z, 1.5 * z, band);
      p.end(ink);
      p.limb([at[0] - 0.4 * swing, at[1] + 1 * z], [at[0] - 0.6 * swing, at[1] + 3.8 * z], 0.9 * z, 1.7 * z, flat(glow));
      p.limb([mouth[0] - 2.6 * z, mouth[1] + 1 * z], [mouth[0] + 2.6 * z, mouth[1] + 1 * z], 0.7 * z, 0.7 * z, flat(spark));
      p.ball([mouth[0], mouth[1] + 2.4 * z], 1.3 * z, flat(W));
      p.end(ink);
      const h = onHead(b, pose, RAM_HEAD);
      lantern(p, z, h(on(HOOK_N, 0.93)), clamp(pose.wind[0] - 8, -12, 12) * 2.6, b.ground[1] - z, false);
      horn(p, (t) => h(on(HOOK_N, t)), 19, 4.6, 1.3, z, horns, band, ink);
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      const [x, y] = b.shoulderN;
      const back = 188 - clamp(pose.wind[1] * 2, -30, 30) - pose.spin - pose.lean * 0.2;
      lock(p, z, [x - 3 * z, y + 9 * z], back + 26, 16, 5.6, -30);
      lock(p, z, [x + 2 * z, y + 5 * z], back + 42, 13, 5, -36);
      lock(p, z, [x - 3 * z, y + 0.6 * z], back - 4, 19, 7, -30);
      const cuff = lerp(b.elbowN, b.handN, 0.4);
      lock(p, z, cuff, Math.atan2(-(b.elbowN[1] - b.handN[1]), b.elbowN[0] - b.handN[0]) / RAD - 14, 11, 4.8, -30);
      hoof(p, b.elbowN, b.handN, z, nail);
      floorFog(p, b, pose, pose.wind[1], [[b.footN[0] / z - b.ground[0] / z - 2, 0.4, 2.8, 8], [b.footF[0] / z - b.ground[0] / z + 3, 0.2, 2.6, 7]], mist);
    },
  };
};

const RAM_HEAD_ART: FusionArt['head'] = {
  calm: [
    '.........iiiii..............',
    '.....iiiihhhhhii............',
    '...iihhhhhhhhhhhii..........',
    '..ihhhhhihhhhhhhhhii........',
    '.ihhhhhihhhhihhhhhhhttt.....',
    '.hhhhhhhhhhihhhhhhttttttt...',
    'hhhhHhhhhhhhhhHhhttttttttt..',
    'hhhHhhhhhhhHhhHsssssssssttt.',
    'hhHhhhkkkkhHhsssssssssssssst',
    'hhHhhkkkkkkksssssssssssssstt',
    '.hhHhkgggggkkkssssssssskksst',
    '.hhHHkgwwwgggkkssssssskkksss',
    '..hhHhkgwwggggkssassssSSkSs.',
    '..hhhHhkkgggkkssassasssssSS.',
    '..ihhhHhsssssssssSSkkkkkkkk.',
    '...ihhhHhhsSSSSSSSSsssssss..',
    '....ihhhhhHhhSSSSSSSSSSSS...',
    '.....iihhhhhhhhhhhhSSh......',
    '.......iihhhhhhhHhhhh.......',
    '..........iihhhhHhh.........',
    '.............iihh...........',
  ],
  shout: {
    10: '.hhHhkwwwwwgkkssssssssskksst',
    11: '.hhHHkwwwwwggkkssssssskkksss',
    13: '..hhhHhssskkksssassasssssSS.',
    14: '..ihhhHhssssssssSkkkkkkkkkk.',
    15: '...ihhhHhhssssSkkwkwkwkwkk..',
    16: '....ihhhhhHhSSkgggggggkk....',
    17: '.....iihhhhhSSkaggwggkSS....',
    18: '.......iihhhhSSkkkkkkSSS....',
    19: '..........iihhSSSSSSSS......',
    20: '.............iihhSSSS.......',
  },
  hurt: {
    9: 'hhHhhhhhkkkksssssssssssssstt',
    10: '.hhHhhkkkkkkkkssssssssskksst',
    11: '.hhHHhsskgggkkkssssssskkksss',
    12: '..hhHhssskkkkssssassssSSkSs.',
    14: '..ihhhHhsssssssSSkwkwkwkwkk.',
  },
};

const RAM_POSES: FusionArt['poses'] = {
  stand: { hip: [-2, 3], lean: 22, tilt: -8, footN: [-14, 0], footF: [9, 0], handN: [4, 17], handF: [19, 11], wind: [9, -2] },
  crouch: { hip: [-3, 12], lean: 42, tilt: -18, footN: [-15, 0], footF: [8, 0], handN: [7, 16], handF: [19, 14], wind: [8, -2] },
  // A lantern is a weight at the end of a horn: it swings the head and the light arrives later
  light_c: { hip: [5, 4], lean: 30, tilt: 22, footF: [15, 0], footN: [-12, 0], handN: [-3, 15], handF: [15, 13], wind: [16, 1], arcs: [cut([22, 38], 21, 130, -20, 5)] },
  light2_c: { hip: [6, 2], lean: 12, tilt: -14, footF: [15, 0], footN: [-12, 0], handN: [-6, 14], handF: [22, -4], face: 'shout', wind: [13, -5], arcs: [cut([14, 32], 21, -60, 70, 6)] },
  low_c: { hip: [1, 13], lean: 50, tilt: -14, footN: [-15, 0], footF: [8, 0], handN: [6, 15], handF: [23, 10], wind: [10, 3], arcs: [cut([10, 6], 24, 200, 350, 5, 0.3)] },
  // Up on its hind legs, and all of the weight comes down
  heavy_a: { hip: [-5, -2], lean: -14, tilt: -10, footN: [-10, 0], footF: [3, 0], handN: [5, 2], handF: [22, -1], face: 'shout', wind: [2, -9] },
  heavy_c: { hip: [3, 8], lean: 48, tilt: 14, footF: [15, 0], footN: [-16, 0], handN: [17, 15], handF: [22, 10], face: 'shout', wind: [15, -4], arcs: [cut([12, 30], 36, 128, -40, 10)] },
  sweep_a: { hip: [-5, 12], lean: 34, tilt: 16, footN: [-14, 0], footF: [5, 0], handN: [3, 16], handF: [14, 14], wind: [2, -5] },
  sweep_c: { hip: [-2, 13], lean: 60, tilt: 12, footN: [-21, 2], footF: [9, 0], handN: [2, 16], handF: [18, 15], face: 'shout', wind: [14, 2], arcs: [cut([5, 6], 38, 196, 352, 9, 0.24)] },
  air_light_c: { hip: [2, -1], lean: 22, tilt: 10, footN: [-10, 9], footF: [1, 13], handN: [-4, 11], handF: [21, 4], wind: [9, 5] },
  air_heavy_c: { hip: [-1, 0], lean: 54, tilt: 12, footN: [-15, 12], footF: [-6, 16], handN: [14, 14], handF: [20, 9], face: 'shout', wind: [9, 11], arcs: [cut([8, 24], 32, 110, -64, 9)] },
  // It rings, with the whole body
  special_a: { hip: [-6, 3], lean: -8, tilt: -20, footN: [-14, 0], footF: [4, 2], handN: [-9, 10], handF: [12, 6], wind: [-4, -7] },
  special_c: { hip: [6, 7], lean: 38, tilt: -20, footF: [16, 0], footN: [-16, 0], handN: [-9, 11], handF: [20, 13], face: 'shout', wind: [17, -4], arcs: [cut([18, 26], 23, 80, -80, 7)] },
  special_d: { hip: [5, 5], lean: 30, tilt: -12, footF: [15, 0], footN: [-15, 0], handN: [-7, 13], handF: [20, 12], face: 'shout', wind: [12, 2] },
  // Head down, it leaves a light on the floor
  skill_a: { hip: [-3, 4], lean: 16, tilt: -22, footN: [-13, 0], footF: [7, 0], handN: [1, 14], handF: [15, 8], wind: [3, -7] },
  skill_c: { hip: [-3, 11], lean: 50, tilt: 22, footN: [-19, 0], footF: [12, 0], handN: [1, 16], handF: [14, 17], wind: [6, -12] },
  skill_d: { hip: [1, 9], lean: 42, tilt: 8, footN: [-16, 0], footF: [11, 0], handN: [2, 16], handF: [16, 15], wind: [7, -7] },
  // It breathes the whole moor in, turns it, and lets it fall
  super_a: { hip: [-6, -1], lean: -16, tilt: -16, footN: [-14, 0], footF: [5, 1], handN: [-11, 9], handF: [13, 1], face: 'shout', wind: [-12, -4] },
  super_b: { hip: [-3, 10], lean: 52, tilt: 20, footN: [-21, 2], footF: [13, 0], handN: [-5, 15], handF: [16, 16], face: 'shout', wind: [16, 4], arcs: [cut([6, 14], 42, 190, 356, 10, 0.4)] },
  super_c: { hip: [4, 1], lean: 6, tilt: -24, footN: [-13, 0], footF: [15, 2], handN: [-15, 5], handF: [23, 2], face: 'shout', wind: [4, -14], arcs: [cut([6, 30], 38, -50, 120, 9), cut([6, 14], 40, 10, 170, 5, 0.4)] },
  super_d: { hip: [5, 11], lean: 56, tilt: -16, footF: [15, 0], footN: [-19, 0], handN: [17, 17], handF: [23, 13], face: 'shout', wind: [9, -14], arcs: [cut([6, 6], 47, 188, 352, 12, 0.26)] },
  sky_a: { hip: [0, -2], lean: -10, tilt: -10, footN: [-7, 10], footF: [6, 13], handN: [5, -9], handF: [15, -10], face: 'shout', wind: [3, -12] },
  sky_c: { hip: [-1, 0], lean: 60, tilt: 12, footN: [-15, 13], footF: [-7, 17], handN: [13, 15], handF: [18, 11], face: 'shout', wind: [6, 15], arcs: [cut([12, 18], 26, 120, -70, 9)] },
  power_b: { hip: [0, -2], lean: -8, tilt: -18, footN: [-14, 1], footF: [13, 1], handN: [-18, 4], handF: [23, 1], face: 'shout', wind: [1, -17] },
  air_a: { hip: [8, 3], spin: -46, lean: -4, tilt: 34, footN: [12, -4], footF: [21, 2], handN: [8, 6], handF: [16, -2], face: 'hurt', wind: [-4, -6] },
  air_b: { hip: [8, 0], spin: -80, lean: -4, tilt: 46, footN: [10, -9], footF: [17, -4], handN: [6, -4], handF: [15, 6], face: 'hurt', wind: [0, -6] },
  down: { hip: [9, 11], spin: -76, lean: 4, tilt: 52, footN: [12, -17], footF: [7, -16], handN: [-6, 14], handF: [14, 12], face: 'hurt', wind: [2, 6] },
  // It lies down with its two lights on, and somebody will find the way
  win_b: { hip: [-4, 15], lean: 38, tilt: -30, footN: [-15, 0], footF: [4, 0], handN: [9, 18], handF: [20, 17], wind: [8, -5] },
};

// ========================================================= SHEPHERD WITH HORNS

const HER_HEAD: Pt = [2, 4];
/** Each horn turns around its own middle: this is where, how big, and which way. */
const turnOf = (mid: Pt, size: number, way: 1 | -1) => (t: number): Pt => {
  const w = -Math.PI / 2 + way * (t * 7.2 - 0.9);
  const r = size * (1 - t * 0.64);
  return [mid[0] + Math.cos(w) * r * 1.08, mid[1] + Math.sin(w) * r];
};
const COIL_N = turnOf([-17, -11.5], 11.5, -1);
const COIL_F = turnOf([14, -14], 9.5, 1);

const shepherd = (c: Colors, lead: Kit): Kit => {
  const wool: Ramp = [mix(hex(c.hair), hex('#0a0614'), 0.45), hex(c.hair), mix(hex(c.hair), hex(c.primary), 0.42)];
  const deep: Ramp = [mix(wool[0], hex('#0a0614'), 0.4), wool[0], wool[1]];
  const rim = mix(hex(c.primary), hex(c.hair), 0.35);
  const robe = ramp(c.primary, 0.48, 0.2);
  const lining = ramp(c.secondary);
  const bone = ramp(c.metal);
  const horns = ramp(c.boot, 0.42, 0.36);
  const ring: Ramp = [mix(horns[0], wool[0], 0.4), horns[0], horns[1]];
  const hide = ramp(c.skin, 0.5, 0.22);
  const [glow, fire] = [hex(c.glow), hex(c.accent)];
  const gold = ramp(c.accent, 0.46, 0.3);
  const ink = deep[0];
  const mark = mix(hex(c.hair), hex(c.primary), 0.3);

  /** Black curls, with an edge of the color of the robe. */
  const curls = (p: RigPainter, z: number, list: Array<[x: number, y: number, r: number]>, t: Ramp, line = rim) => {
    for (const [x, y, r] of list) {
      p.ball([x, y], r * z, t);
      p.limb([x + 0.5 * r * z, y - 0.05 * r * z], [x + 0.15 * r * z, y + 0.45 * r * z], 0.6 * z, 0.6 * z, flat(mark));
      p.limb([x + 0.15 * r * z, y + 0.45 * r * z], [x - 0.35 * r * z, y + 0.15 * r * z], 0.6 * z, 0.6 * z, flat(mark));
      p.end(line);
    }
  };

  return {
    ...lead,
    body: { ...lead.body, legR: [4.4, 3.4, 2.2], armR: [3.8, 3.2, 3] },
    upper: wool,
    fore: robe,
    hand: hide,
    handR: 2.6,
    thigh: hide,
    shin: hide,
    boot: hide,
    bootR: 0.001,
    trunk: (u) => (u < 0.2 ? lining : robe),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      // The cloak: rows of curls from the hem up, and the wind lifts it
      const lift = clamp(pose.wind[0] * 1.5 - 3 + pose.wind[1] * (pose.wind[1] > 0 ? 4 : 0.6), -22, 96) + pose.spin + Math.sin(ph) * 2;
      const a = lift * RAD;
      const down: Pt = [-Math.sin(a), Math.cos(a)];
      const side: Pt = [down[1], -down[0]];
      const top: Pt = [b.neck[0] - 3 * z, b.neck[1] + 4 * z];
      const floor = b.ground[1] - (Math.abs(pose.spin) > 40 ? -4 : 1.6) * z;
      const long = Math.max(26 * z, Math.min(46 * z, (floor - top[1]) / Math.max(0.55, down[1])));
      const at = (t: number, u: number, r: number): [number, number, number] => {
        const half = (6 + 10 * Math.pow(t, 0.8)) * z;
        const s = u * half + Math.sin(ph + t * 4) * 1.2 * t * z;
        return [top[0] + down[0] * long * t + side[0] * s, Math.min(floor - (r - 1) * z, top[1] + down[1] * long * t + side[1] * s), r];
      };
      // What joins them
      for (const u of [-0.7, 0.4]) {
        const [x, y] = at(0.9, u, 5);
        p.limb(top, [x, y], 5 * z, 6 * z, deep);
      }
      p.end();
      const rows: Array<[t: number, us: number[], r: number]> = [[0.98, [1, 0.5, 0, -0.5, -1], 4.8], [0.74, [0.85, 0, -0.9], 5.8], [0.5, [0.7, 0, -0.8], 5.8], [0.24, [0.4, -0.7], 6]];
      for (const [t, us, r] of rows) curls(p, z, us.map((u) => at(t, u, r + ((us.length + Math.round(u * 4)) % 2) * 0.5)), t > 0.9 ? wool : deep);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      const [hx, hy] = b.hip;
      const [sin, cos] = [Math.sin(pose.spin * RAD), Math.cos(pose.spin * RAD)];
      const low = (dx: number, dy: number): Pt => [hx + (dx * cos - dy * sin) * z, Math.min(b.ground[1] - z, hy + (dx * sin + dy * cos) * z)];
      const blow = pose.wind[0] * 0.5;
      // Hooves, with wool over them
      const step = (knee: Pt, foot: Pt, t: Ramp, w: Ramp) => {
        const long = Math.hypot(foot[0] - knee[0], foot[1] - knee[1]) || 1;
        const [ux, uy] = [(foot[0] - knee[0]) / long, (foot[1] - knee[1]) / long];
        const q = (f: number, d: number): Pt => [foot[0] + (uy * f + ux * d) * z, foot[1] + (-ux * f + uy * d) * z];
        for (const f of [3.4, 0]) {
          p.limb(q(f - 1.6, -2.4), q(f + 0.8, 0.2), 1.8 * z, 2.6 * z, t);
          p.end(ink);
        }
        p.limb(q(-1.8, -4.6), q(1.6, -4.8), 3 * z, 2.8 * z, w);
        p.end(rim);
      };
      step(b.kneeF, b.footF, dark(horns), deep);
      step(b.kneeN, b.footN, horns, wool);
      // The robe is open now: she has legs that want to run
      const panel = (dx: number, out: number, long: number, r: number, t: Ramp, k: number) => {
        const tip = low(out - blow + Math.sin(ph + k) * 0.8, long);
        p.limb(tip, [tip[0] - 1.6 * z, Math.min(b.ground[1] - z, tip[1] + 6 * z)], (r + 1) * z, 0.8 * z, t);
        p.limb(low(dx, -2), tip, (r - 1.4) * z, (r + 1) * z, t);
        p.end();
      };
      const drop = clamp((b.ground[1] - hy) / z - 13, 7, 18);
      panel(-3.4, -7, drop, 4, dark(robe), 0);
      panel(3.4, 9.6, drop * 0.86, 3.6, robe, 1);
      // A stole of bone color between them, with the marks of the ones she counted
      const [q, e] = [low(1, -1), low(3.4 - blow * 0.8, Math.min(drop * 0.9, 17))];
      p.limb(q, e, 2.2 * z, 2.8 * z, bone);
      p.end();
      for (const t of [0.4, 0.6, 0.8]) p.limb([lerp(q, e, t)[0] - 1.3 * z, lerp(q, e, t)[1]], [lerp(q, e, t)[0] + 1.3 * z, lerp(q, e, t)[1]], 0.6 * z, 0.6 * z, robe);
      p.end(bone[1]);
      p.limb(low(-6, -2.6), low(6.2, -2.2), 1.7 * z, 1.7 * z, gold);
      p.end();
      // The far half of the fleece, and what falls on her chest
      const [x, y] = b.neck;
      const [fx, fy] = b.shoulderF;
      curls(p, z, [[fx + 5 * z, fy + 3 * z, 4.4], [fx + 3 * z, fy - 1.4 * z, 4.4]], deep);
      curls(p, z, [[x - 2 * z, y + 9.6 * z, 4], [x + 5 * z, y + 9 * z, 4.2], [x + 2 * z, y + 4.6 * z, 4.6]], wool);
      const h = onHead(b, pose, HER_HEAD);
      horn(p, (t) => h(COIL_F(t)), 13, 3.8, 1, z, dark(horns), dark(ring), ink);
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      const h = onHead(b, pose, HER_HEAD);
      horn(p, (t) => h(COIL_N(t)), 17, 4.7, 1.2, z, horns, ring, ink);
      if (pose.weapon < -80) return; // In the portraits it would cover her face
      const a = b.turn(pose.weapon);
      const top = along(b.handN, a, 21 * z);
      p.limb(along(b.handN, a, -20 * z), top, 1.2 * z, 1.5 * z, lining);
      p.end();
      for (const k of [6, 17]) p.limb(along(b.handN, a, k * z), along(b.handN, a, (k + 1.6) * z), 1.9 * z, 1.9 * z, gold);
      p.end();
      // The hook goes all around the light
      const mid = along(along(top, a, 6.6 * z), a - 90, 3 * z);
      const loop = Array.from({ length: 11 }, (_, i): Pt => along(mid, a + 205 - i * 29, (7.6 - i * 0.12) * z));
      for (let i = loop.length - 2; i >= 0; i--) p.limb(loop[i], loop[i + 1], (2.1 - i * 0.12) * z, (2 - i * 0.12) * z, i % 3 === 1 ? ring : horns);
      p.end(ink);
      p.limb(along(mid, a, -3.4 * z), along(mid, a, 3 * z), 3.4 * z, 2.2 * z, flat(fire));
      p.limb(along(mid, a, -3 * z), along(mid, a, 2 * z), 2.4 * z, 1 * z, flat(glow));
      p.limb(along(mid, a, -3 * z), along(mid, a, -0.4 * z), 1.4 * z, 0.6 * z, flat(W));
      p.end(ink);
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      p.limb(lerp(b.elbowN, b.handN, 0.56), lerp(b.elbowN, b.handN, 0.78), 3.6 * z, 4.6 * z, wool);
      p.end(rim);
      p.ball(b.handN, 2.6 * z, hide);
      p.end();
      const [x, y] = b.shoulderN;
      const s = clamp(pose.wind[0] - 9, -8, 8) * 0.12 * z;
      curls(p, z, [[x - 7 * z - s, y + 8 * z, 4.8], [x + 1 * z - s, y + 8.4 * z, 4.6]], deep);
      curls(p, z, [[x - 8 * z, y + 1 * z, 5.4], [x + 3 * z, y + 2.6 * z, 4.8], [x - 2.4 * z, y + 0.6 * z, 5.6]], wool);
    },
  };
};

const HER_HEAD_ART: FusionArt['head'] = {
  calm: [
    '........hhhhihhh..........',
    '......hhihhhhhhihhh.......',
    '.....hihhHhhihhhhhihh.....',
    '....hhhHhhhHhhhHhhhhhh....',
    '....hHhhHhnnnnnnHhhHhh....',
    '...hhhhhnnnnnnnnnnhhhh....',
    '...hHhhnnnnnnannnnnhhh....',
    '...hhhhnnmmmmannmmnnh.....',
    '...Hhhhmmmmmaammmmmnh.....',
    '...hhHmkkkkmmammkkkkn.....',
    '...hhhMkkkkkkmakkkkkk.....',
    '...HhhMkkgwwgkakgwwgk.....',
    '...hhHMkkggggkmkggggk.....',
    '...HhhMMkkggkMmmkggkn.....',
    '...hhhhMMkkkMmmmmkknn.....',
    '....hHhhhMMMmmmmmmmnn.....',
    '....hhhHhhhMMmmmmmmnnn....',
    '.....hhhhHhhMMmmmmmmnn....',
    '.....hHhhhhh.MMmmmmmnn....',
    '......hhhHhh.MMmmmmmmn....',
    '......hhhhh...MMmmkmkm....',
    '.......hHh....MMMmkmkm....',
    '........h......MMMmmM.....',
    '................MMMM......',
  ],
  shout: {
    8: '...Hhhhmmkkmaammmkknh.....',
    9: '...hhHmkkkkkmammkkkkk.....',
    10: '...hhhMkkgggkkakkgggk.....',
    11: '...HhhMkgwwwwkakwwwwg.....',
    12: '...hhHMkgwwwgkmkgwwwg.....',
    13: '...HhhMMkggggMmmkgggn.....',
    21: '.......hHh....MMkkkkkk....',
    22: '........h......Mkaaaak....',
    23: '................MMMMM.....',
  },
  hurt: {
    10: '...hhhMkkkkkkmakkkkkk.....',
    11: '...HhhMkkkkkkkakkkkkk.....',
    12: '...hhHMkkagagkmkagagk.....',
    13: '...HhhMMkkkkkMmmkkkkn.....',
  },
};

const HER_POSES: FusionArt['poses'] = {
  // Heavy on her hooves, one ahead of the other
  stand: { hip: [-1, 1], lean: 12, tilt: -4, footN: [-10, 0], footF: [8, 0], handN: [19, 5], handF: [12, 11], weapon: 84, wind: [8, -4] },
  crouch: { hip: [-2, 14], lean: 28, tilt: -10, footN: [-12, 0], footF: [9, 0], wind: [9, -2] },
  // The other end of the crook, and then the horns
  light_c: { hip: [4, 3], lean: 22, tilt: -4, footF: [14, 0], footN: [-10, 0], handN: [15, 3], handF: [6, 9], weapon: 196, wind: [12, -2], arcs: [cut([18, 36], 16, 80, -50, 4)] },
  light2_c: { hip: [6, 5], lean: 36, tilt: 20, footF: [16, 0], footN: [-12, 0], handN: [-6, 10], handF: [14, 14], weapon: 118, face: 'shout', wind: [14, 0], arcs: [cut([14, 36], 22, 110, -30, 6)] },
  low_c: { hip: [1, 15], lean: 30, tilt: -12, footF: [22, 1], footN: [-10, 0], handN: [10, 8], handF: [-6, 11], weapon: 112, wind: [11, 3], arcs: [cut([10, 6], 24, 200, 350, 5, 0.3)] },
  heavy_a: { hip: [-4, 0], lean: -12, tilt: -8, footN: [-11, 0], footF: [7, 9], handN: [-9, -11], handF: [2, -11], weapon: 158, face: 'shout', wind: [3, -7] },
  heavy_c: { hip: [3, 7], lean: 36, tilt: -4, footF: [15, 0], footN: [-14, 0], handN: [15, 9], handF: [8, 13], weapon: -18, face: 'shout', wind: [15, -4], arcs: [cut([10, 32], 41, 132, -22, 11)] },
  sweep_a: { hip: [-4, 14], lean: 10, footN: [-11, 0], footF: [7, 0], handN: [-15, 5], handF: [2, 9], weapon: 176, wind: [2, -4] },
  sweep_c: { hip: [2, 17], lean: 44, tilt: -18, footF: [14, 0], footN: [-15, 0], handN: [19, 12], handF: [-10, 6], weapon: -4, face: 'shout', wind: [15, 6], arcs: [cut([5, 6], 47, 196, 352, 9, 0.24)] },
  air_light_c: { hip: [2, -1], lean: 14, footN: [-9, 11], footF: [15, 9], handN: [14, -2], handF: [-6, 6], weapon: 108, wind: [9, 5] },
  air_heavy_a: { hip: [0, -1], lean: -6, footN: [-5, 7], footF: [6, 13], handN: [-9, -7], handF: [6, -8], weapon: 164, wind: [4, 4] },
  // Both hooves ahead, and the crook behind them
  air_heavy_c: { hip: [2, 0], lean: 40, tilt: 6, footN: [-12, 13], footF: [-4, 17], handN: [18, 11], handF: [12, 14], weapon: -52, face: 'shout', wind: [10, 10], arcs: [cut([6, 30], 38, 112, -60, 10)] },
  // The crook goes around over her head and the lanterns come out of it
  special_a: { hip: [-1, 8], lean: 22, tilt: 10, footN: [-10, 0], footF: [8, 0], handN: [14, 9], handF: [11, 11], weapon: 40, wind: [2, -7] },
  special_c: { hip: [0, -2], lean: -4, tilt: -12, footN: [-8, 0], footF: [8, 0], handN: [8, -15], handF: [-14, -2], weapon: 6, face: 'shout', wind: [6, -14], arcs: [cut([4, 62], 38, 10, 200, 7, 0.34)] },
  special_d: { hip: [0, 1], lean: 6, tilt: -8, footN: [-9, 0], footF: [9, 0], handN: [18, 2], handF: [-13, 4], weapon: 64, face: 'shout', wind: [8, -8] },
  // She opens the cloak: they were in there
  skill_a: { hip: [-3, 5], lean: 20, tilt: 12, footN: [-11, 0], footF: [6, 0], handN: [10, 8], handF: [2, 8], weapon: 96, wind: [-6, -2] },
  skill_c: { hip: [5, 4], lean: 24, tilt: -8, footF: [16, 0], footN: [-11, 0], handN: [-11, 0], handF: [22, 0], weapon: 128, face: 'shout', wind: [17, 2] },
  // One: the crook. Two: the hoof. Three: you
  super_a: { hip: [-2, 1], lean: -6, tilt: 12, footN: [-9, 0], footF: [7, 0], handN: [16, 5], handF: [14, -13], weapon: 88, wind: [2, -12] },
  super_b: { hip: [2, 5], lean: 24, tilt: 14, footN: [-12, 0], footF: [11, 0], handN: [19, 8], handF: [-13, -3], weapon: 80, face: 'shout', wind: [7, -14], arcs: [cut([24, 8], 24, 10, 172, 6, 0.4)] },
  super_c: { hip: [-1, -2], lean: -10, tilt: -14, footN: [-7, 0], footF: [13, 15], handN: [18, 6], handF: [-12, 3], weapon: 76, face: 'shout', wind: [4, -9], arcs: [cut([10, 24], 26, 100, -40, 7)] },
  super_d: { hip: [7, 11], lean: 48, tilt: 22, footF: [19, 0], footN: [-14, 0], handN: [16, 12], handF: [-14, 2], weapon: 62, face: 'shout', wind: [14, -10], arcs: [cut([12, 30], 42, 140, -44, 13)] },
  sky_a: { hip: [0, -3], lean: -10, tilt: -10, footN: [-4, 10], footF: [9, 16], handN: [-9, -9], handF: [13, -8], weapon: 166, face: 'shout', wind: [3, -11] },
  sky_c: { hip: [2, 0], lean: 46, tilt: 14, footN: [-14, 14], footF: [-5, 18], handN: [17, 13], handF: [13, 15], weapon: -66, face: 'shout', wind: [7, 14], arcs: [cut([10, 26], 32, 120, -70, 9)] },
  power_b: { hip: [0, -3], lean: -8, tilt: -10, footN: [-9, 1], footF: [9, 1], handN: [19, 6], handF: [-15, -7], weapon: 70, face: 'shout', wind: [2, -16] },
  air_b: { hip: [2, 8], spin: -84, lean: -8, tilt: 22, footN: [6, -10], footF: [11, -7], handN: [12, 4], handF: [10, -9], weapon: 10, face: 'hurt', wind: [0, -5] },
  down: { hip: [2, 19], spin: -84, lean: 0, tilt: 26, footN: [6, -20], footF: [3, -19], handN: [3, 15], handF: [8, 8], weapon: 86, face: 'hurt', wind: [1, 0] },
  // She leans on the crook and looks for the next one to count
  win_b: { hip: [2, 4], lean: 22, tilt: -10, footN: [-9, 0], footF: [4, 0], handN: [17, 4], handF: [15, 0], weapon: 90, wind: [9, -4] },
};

// ================================================================ the drawings

type Tone3 = [low: RGBA, base: RGBA, high: RGBA];
type Puff = [x: number, y: number, r: number];

/** What the drawings are painted with. With `only`, just where that color is already. */
interface Pen {
  shape: (pts: Pt[], c: RGBA, only?: RGBA) => void;
  /** A line of discs, that can get thinner. */
  tube: (pts: Pt[], r0: number, r1: number, c: RGBA, only?: RGBA) => void;
  /** Round things, one over another, each one with its line and three tones. */
  puffs: (list: Puff[], t: Tone3, line: RGBA) => void;
  /** A lock of fog: round where it is born, a point where it ends. */
  tuft: (from: Pt, deg: number, long: number, r: number, bend: number, t: Tone3, line: RGBA) => void;
}

function pen(pc: PixelCanvas): Pen {
  const put = (x: number, y: number, c: RGBA, only?: RGBA) => {
    if (only) {
      const q = pc.get(x, y);
      if (!q[3] || q[0] !== only[0] || q[1] !== only[1] || q[2] !== only[2]) return;
    }
    pc.set(x, y, c);
  };
  const tube: Pen['tube'] = (pts, r0, r1, c, only) => {
    const n = pts.length - 1;
    for (let i = 0; i < n; i++) {
      const long = Math.ceil(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]) * 1.3) + 1;
      for (let k = 0; k <= long; k++) {
        const [x, y] = lerp(pts[i], pts[i + 1], k / long);
        const r = r0 + ((r1 - r0) * (i + k / long)) / n;
        for (let v = Math.round(y - r); v <= y + r; v++) for (let u = Math.round(x - r); u <= x + r; u++) if ((u - x) ** 2 + (v - y) ** 2 <= r * r + 0.2) put(u, v, c, only);
      }
    }
  };
  return {
    tube,
    shape: (pts, c, only) => {
      const ys = pts.map((q) => q[1]);
      for (let y = Math.round(Math.min(...ys)); y <= Math.max(...ys); y++) {
        const cuts: number[] = [];
        pts.forEach((a, i) => {
          const d = pts[(i + 1) % pts.length];
          if (a[1] <= y !== d[1] <= y) cuts.push(a[0] + ((y - a[1]) * (d[0] - a[0])) / (d[1] - a[1]));
        });
        cuts.sort((m, n) => m - n);
        for (let i = 0; i + 1 < cuts.length; i += 2) for (let x = Math.round(cuts[i]); x <= Math.round(cuts[i + 1]); x++) put(x, y, c, only);
      }
    },
    puffs: (list, t, line) => {
      for (const [x, y, r] of list) {
        for (let v = Math.ceil(y - r); v <= y + r; v++) {
          for (let u = Math.ceil(x - r); u <= x + r; u++) {
            const d = Math.hypot(u - x, v - y);
            if (d > r) continue;
            const lit = ((u - x) * 0.4 - (v - y) * 0.92) / r;
            put(u, v, d > r - 1.05 ? line : lit > 0.36 ? t[2] : lit < -0.38 ? t[0] : t[1]);
          }
        }
      }
    },
    tuft: (from, deg, long, r, bend, t, line) => {
      const pts = curve([from, along(from, deg, long * 0.45), along(along(from, deg, long * 0.45), deg + bend, long * 0.58)], true, 6);
      const up = (k: number): Pt[] => pts.map(([x, y], i): Pt => [x + r * k * 0.3, y - r * k * (1 - i / pts.length)]);
      tube(pts, r + 1, 0.8, line);
      tube(pts, r, 0.4, t[0]);
      tube(up(0.2).slice(0, -1), r * 0.8, 0.3, t[1]);
      tube(up(0.45).slice(0, -4), r * 0.44, 0.3, t[2]);
    },
  };
}

/** An effect that is drawn whole, once for each frame, and then read. */
function drawn(frames: number, w: number, h: number, ink: RGBA, draw: (d: Pen, n: number) => void, standing = false): FxArt {
  const done: PixelCanvas[] = [];
  return {
    frames, w, h, standing,
    at: (n, x, y) => {
      if (!done[n]) {
        done[n] = new PixelCanvas(w, h);
        draw(pen(done[n]), n);
        done[n].outline(ink);
      }
      const c = done[n].get(Math.floor(x + w / 2), Math.floor(y + h / 2));
      return c[3] ? c : null;
    },
  };
}

const spot = (x: number, y: number): Pt[] => [[x, y], [x + 0.6, y]];
const ring = (x: number, y: number, rx: number, ry: number, from: number, to: number, n = 14): Pt[] => Array.from({ length: n + 1 }, (_, i): Pt => { const a = (from + ((to - from) * i) / n) * RAD; return [x + Math.cos(a) * rx, y + Math.sin(a) * ry]; });
/** From a point of its own, turned and moved. */
const moved = ([x, y]: Pt, [dx, dy]: Pt, deg: number, k = 1): Pt => [dx + (x * Math.cos(deg * RAD) - y * Math.sin(deg * RAD)) * k, dy + (x * Math.sin(deg * RAD) + y * Math.cos(deg * RAD)) * k];

/** A horn made of rings, from the tip to the root. */
function ringed(d: Pen, path: (t: number) => Pt, n: number, r0: number, r1: number, t: Tone3, band: Tone3, line: RGBA): void {
  for (let i = n; i >= 0; i--) d.puffs([[...path(i / n), r0 + ((r1 - r0) * i) / n] as Puff], i % 3 === 1 ? band : t, line);
}

/** A lantern that hangs from a point: hook, roof, glass with its flame, and base. */
function hung(d: Pen, from: Pt, deg: number, k: number, n: number, metal: Tone3, [out, mid, core]: RGBA[], ink: RGBA): void {
  const q = (x: number, y: number) => moved([x, y], from, deg, k);
  d.tube([q(0, 0), q(0, 3)], 0.8, 0.8, metal[2]);
  d.shape([q(-4.4, 6), q(-1.6, 2.6), q(1.6, 2.6), q(4.4, 6)], metal[1]);
  d.shape([q(0, 3), q(1.6, 2.6), q(4.4, 6), q(1, 6)], metal[2]);
  d.shape([q(-4, 6.6), q(4, 6.6), q(3.6, 14), q(-3.6, 14)], out);
  d.shape([q(-2.6, 13.6), q(-2.4, 10), q((n % 2) * 1.4 - 0.7, 7), q(2.4, 10), q(2.6, 13.6)], mid);
  d.shape([q(-1.2, 13.4), q(0, 9.6 + (n % 2)), q(1.2, 13.4)], core);
  d.tube([q(-3.8, 6.4), q(3.8, 6.4)], 0.5, 0.5, ink);
  d.shape([q(-4.4, 14.2), q(4.4, 14.2), q(3.6, 16.6), q(-3.6, 16.6)], metal[1]);
}

/** A bell with a light inside, that turns around its top. */
function rung(d: Pen, from: Pt, deg: number, k: number, t: Tone3, light: RGBA[], ink: RGBA): void {
  const q = (x: number, y: number) => moved([x, y], from, deg, k);
  d.tube([q(-deg * 0.05, 15), q(-deg * 0.05, 17.4)], 1.9 * k, 1.9 * k, light[1]);
  d.shape([q(-10, 14), q(10, 14), q(8.6, 16.6), q(-8.6, 16.6)], light[0]);
  const body = curve([q(-2.4, 0), q(2.4, 0), q(5.6, 4), q(6.6, 9), q(10.6, 14), q(-10.6, 14), q(-6.6, 9), q(-5.6, 4)], false, 4);
  d.shape(body, t[1]);
  d.shape([q(-3, 1), q(-5.4, 5), q(-6.4, 9), q(-10, 14), q(-4, 14), q(-3.4, 7)], t[0], t[1]);
  d.shape([q(1.6, 1), q(4.4, 4.4), q(5.6, 9), q(7.4, 12), q(3.6, 11), q(2.6, 5)], t[2], t[1]);
  // A window like an eye that sleeps, and the band
  d.shape([q(-2.2, 9.4), q(0, 4), q(2.2, 9.4)], ink);
  d.shape([q(-1.2, 9), q(0, 5.4), q(1.2, 9)], light[1]);
  d.tube([q(-9, 12.6), q(9, 12.6)], 0.5, 0.5, t[2]);
}

// ------------------------------------------------------------ of the white fog

const MOOR: Tones = ['#ffffff', '#b4ffdc', '#2fe0a8', '#5f4cc0', '#120e38'];
const [, MINT, JADE, VIOLET, NIGHT] = MOOR.map((t) => hex(t)) as [RGBA, RGBA, RGBA, RGBA, RGBA];
const FOG: Tone3 = [hex('#9a9ae0'), hex('#cdeeea'), W];
const FOG_D: Tone3 = [hex('#4c4a9e'), hex('#7f86d2'), hex('#b0c4ec')];
const HORN: Tone3 = [hex('#3c2f8c'), VIOLET, hex('#8f7ce6')];
const BAND: Tone3 = [hex('#6a58c8'), hex('#a08cf4'), hex('#d4c8ff')];
const FACE: Tone3 = [hex('#1b1850'), hex('#2f2c70'), hex('#5450a4')];
const IRON: Tone3 = [NIGHT, hex('#2a2560'), hex('#5450a4')];
const LIGHT = [JADE, MINT, W];
const SEAM = VIOLET;

/** The swing of a lantern: a stroke that turns over like the hook of a crook, and the fog that closes behind it. */
const fogEdge = drawn(5, 66, 66, NIGHT, (d, n) => {
  const path = curve([[9, 14], [24, 7], [42, 10], [54, 23], [56, 39], [47, 52], [34, 53], [29, 45]], true, 6);
  const [a, b] = [[0, 0.42], [0.04, 0.86], [0.3, 1], [0.6, 1], [0.84, 1]][n];
  const part = path.filter((_, i) => i / (path.length - 1) >= a && i / (path.length - 1) <= b);
  const k = [0.9, 1.05, 1, 0.76, 0.45][n];
  for (const [r, c] of [[6.4, SEAM], [5.2, JADE], [3.8, MINT], [2.3, W]] as Array<[number, RGBA]>) d.tube(part, 0.3, r * k, c);
  // Puffs that stay where the light was
  if (n) for (let i = 0; i < 6; i++) {
    const t = i / 7;
    if (t > b || (n < 3 && t > a + 0.12)) continue;
    const r = [0, 4, 5.4, 5, 3.4][n] * (i % 2 ? 1 : 0.72) * (n > 2 && t < 0.2 ? 0.6 : 1);
    const q = on(path, t);
    d.puffs([[q[0] + (i % 2 ? -1 : 1) * n * 0.7, q[1] - n * 0.8 + 3, r]], n > 3 ? FOG_D : FOG, SEAM);
  }
  // And the light itself, that goes ahead
  if (n < 4) {
    const [x, y] = on(path, b);
    d.tube(spot(x, y), 5.6 - n * 0.7, 5.6 - n * 0.7, JADE);
    d.shape([[x - 2, y - 2], [x + 1, y - 10 + n], [x + 5, y - 1]], JADE);
    d.tube(spot(x, y + 0.6), 3.8 - n * 0.6, 3.8 - n * 0.6, MINT);
    d.tube(spot(x, y + 1), 2 - n * 0.3, 2 - n * 0.3, W);
  }
});

/** A bell that rolls on the crest of the fog, and rings each time it comes over. */
const fogBell = drawn(4, 60, 60, NIGHT, (d, n) => {
  const s = Math.sin((n / 4) * TAU);
  const c = Math.cos((n / 4) * TAU);
  // The wave that pushes it, with its tip over the bell
  d.tuft([14, 30], 82, 34 + s * 2, 8, -72, FOG_D, NIGHT);
  d.tuft([10, 40], 98, 30 - c * 2, 7, -62, FOG, SEAM);
  d.puffs([[8, 50, 5], [13, 42 + s, 7.4], [22, 49 - c, 7]], FOG, SEAM);
  // Its voice, ahead
  for (const k of [0, 1]) {
    const r = 16 + k * 5 + (n % 2) * 1.6;
    if (34 + r < 57) d.tube(ring(34, 34, r, r, -34, 26, 8), 0.4 + k * 0.3, 1.3 - k * 0.3, k ? JADE : MINT);
  }
  rung(d, [34 + c * 1.5, 21 - Math.abs(s)], s * 26, 1.3, BAND, LIGHT, NIGHT);
  d.tube(spot(34 + c * 1.5, 19.4 - Math.abs(s)), 2.4, 2.4, VIOLET);
  // Foam of the floor, that runs
  d.puffs([[53, 55, 2.6], [46 + s, 53, 4.6], [36, 52.6 + c, 5.4], [26 + s, 53.6, 5], [16, 54, 4.6]], FOG, SEAM);
}, true);

/** A light that waits on the ground. It looks asleep, but one eye is not. */
const fogLight = drawn(4, 48, 34, NIGHT, (d, n) => {
  const s = Math.sin((n / 4) * TAU);
  d.puffs([[9, 28, 3.6], [39, 28, 3.8], [15, 26, 5], [33, 26 + s * 0.6, 5.2]], FOG_D, SEAM);
  // The flame, taller by turns
  const tip = [4, 6.4, 3, 7][n];
  const lean = [2, -1.5, -3, 1.5][n];
  const flame = (k: number, y: number): Pt[] => curve([[24 - 11 * k, y - 6 * k], [24 - 9 * k, y - 14 * k], [24 - 3 * k + lean * 0.4, y - 16 * k], [24 + lean * k, y - (28 - tip * 0.7) * k], [24 + 5 * k + lean * 0.3, y - 15 * k], [24 + 11 * k, y - 11 * k], [24 + 10 * k, y - 3 * k], [24, y]], false, 4);
  d.shape(flame(1.04, 28), VIOLET);
  d.shape(flame(0.9, 28), JADE);
  d.shape(flame(0.68, 28), MINT);
  d.shape(flame(0.36, 27), W);
  // Eyes: one shut, and the other one opens
  d.tube([[18.4, 19], [20, 20.2], [21.6, 19]], 0.5, 0.5, NIGHT);
  if (n === 0) d.tube([[26, 19], [27.6, 20.2], [29.2, 19]], 0.5, 0.5, NIGHT);
  else d.tube([[27.6, 18.4], [27.6, 19.8]], n === 2 ? 1.9 : 1.2, n === 2 ? 1.9 : 1.2, NIGHT);
  d.puffs([[20 - s, 29.4, 3.4], [28 + s, 29.6, 3.4], [12, 30, 2.6], [36, 30, 2.6], [24, 30.4, 2.6]], FOG, SEAM);
}, true);

/** The whole moor goes around. Three lanterns that were lost are still in there. */
const moorBreathes = drawn(4, 158, 72, NIGHT, (d, n) => {
  const [cx, cy] = [79, 37];
  const at = (deg: number, k: number): Pt => [cx + Math.cos(deg * RAD) * 66 * k, cy + Math.sin(deg * RAD) * 22 * k];
  const lane = (from: number, to: number, k0: number, k1: number) => Array.from({ length: 14 }, (_, i) => at(from + ((to - from) * i) / 13, k0 + ((k1 - k0) * i) / 13));
  // What it is made of: three arms that go in
  const disc = [...ring(cx, cy, 64, 21, 0, 360, 40)];
  const hole = [...ring(cx, cy + 1, 25, 7, 360, 0, 30)];
  d.shape([...disc, ...hole], hex('#3a3590'));
  for (let i = 0; i < 3; i++) {
    const a = i * 120 + n * 30;
    d.tube(lane(a, a - 150, 0.92, 0.46), 4, 1.2, VIOLET);
    d.tube(lane(a + 6, a - 130, 0.9, 0.48), 2.6, 0.8, FOG_D[1]);
    d.tube(lane(a + 58, a - 80, 0.84, 0.44), 2, 0.6, JADE);
    d.tube(lane(a + 64, a - 30, 0.86, 0.6), 1.1, 0.4, MINT);
  }
  d.tube(ring(cx, cy + 1, 26, 7.6, 0, 360, 30), 1.3, 1.3, FOG_D[2]);
  d.tube(ring(cx, cy + 1, 26, 7.6, 20, 160, 16), 1.6, 1.6, W);
  // The bank all around: small and dark behind, big and white in front
  const bank: Array<[deg: number, r: number, lamp: boolean]> = [];
  for (let i = 0; i < 3; i++) for (const [o, r, lamp] of [[0, 8.4, false], [22, 6, false], [42, 7.6, false], [62, 0, true], [82, 6.6, false], [102, 9, false]] as Array<[number, number, boolean]>) bank.push([wrap(i * 120 + o + n * 30, 360), r, lamp]);
  bank.sort((p, q) => Math.sin(p[0] * RAD) - Math.sin(q[0] * RAD));
  for (const [deg, r, lamp] of bank) {
    const near = Math.sin(deg * RAD);
    const [x, y] = at(deg, 0.98);
    const k = 0.76 + near * 0.26;
    if (lamp) hung(d, [x, y - 13 * k], Math.cos(deg * RAD) * 18, k * 0.95, n + Math.floor(deg), near > -0.2 ? BAND : HORN, LIGHT, NIGHT);
    else {
      // Each one pulls its own tail
      const [u, v] = at(deg - 15, 1);
      d.tube([[x, y], [u, v]], r * k * 0.8, 0.8, near > -0.2 ? SEAM : FOG_D[0]);
      d.puffs([[x, y, r * k]], near > -0.2 ? FOG : FOG_D, near > -0.2 ? SEAM : FOG_D[0]);
    }
  }
});

/** The ram, as big as a hill: two lanterns, a bell, and the fog of a whole night. */
const ramAvatar = drawn(4, 126, 114, NIGHT, (d, n) => {
  const s = Math.sin((n / 4) * TAU);
  const c = Math.cos((n / 4) * TAU);
  const up = [0, 0.8, 1.6, 0.8][n];
  // The mane, that the wind of the moor takes
  for (const [x, y, deg, long, r, dark3] of [[54, 48, 150, 44, 9, 1], [48, 60, 172, 42, 9, 1], [50, 74, 190, 45, 9, 1], [58, 40, 136, 36, 8, 0], [48, 54, 160, 40, 8.6, 0], [46, 67, 180, 40, 9, 0], [48, 80, 198, 42, 9, 0]] as Array<[number, number, number, number, number, number]>) d.tuft([x, y - up * 0.6], deg + s * 3 + (y % 3) * c * 2, long - (dark3 ? 0 : 3) + c * 1.5, r, deg < 170 ? 24 : -26, dark3 ? FOG_D : FOG, SEAM);
  // Chest: it ends in points
  for (const [x, y, deg, long, r] of [[28, 88, 236, 22, 8], [96, 90, 292, 20, 7], [42, 90, 250, 21, 9], [84, 90, 282, 21, 8.6], [56, 88, 262, 22, 9.6], [70, 90, 272, 21, 9]] as Array<[number, number, number, number, number]>) d.tuft([x, y - up * 0.3], deg + s * 2, long, r, x < 60 ? -14 : 14, FOG, SEAM);
  // The far horn and its lantern
  const far = curve([[77, 40 - up], [80, 26 - up], [89, 14 - up], [101, 10 - up], [111, 16 - up], [112, 25 - up]], true);
  const near = curve([[62, 44 - up], [57, 29 - up], [47, 16 - up], [34, 10 - up], [21, 13 - up], [15, 23 - up], [17, 31 - up]], true);
  hung(d, on(far, 0.97), -s * 9, 1.05, n + 1, IRON, LIGHT, NIGHT);
  ringed(d, (t) => on(far, t), 17, 6, 2, [NIGHT, HORN[0], VIOLET], [HORN[0], VIOLET, BAND[0]], NIGHT);
  // Jaw, and what shines behind the teeth
  const jaw = up * 1.3;
  const chin = curve([[62, 76], [84, 80 + jaw * 0.4], [100, 79 + jaw], [105, 84 + jaw], [98, 90 + jaw], [80, 92 + jaw * 0.7], [62, 87]]);
  d.tube([...chin, chin[0]], 1.4, 1.4, NIGHT);
  d.shape(chin, FACE[1]);
  d.shape([[60, 84], [80, 87 + jaw * 0.6], [98, 87 + jaw], [108, 82 + jaw], [98, 93 + jaw], [78, 95 + jaw], [60, 90]], FACE[0], FACE[1]);
  d.shape([[78, 76], [109, 72], [103, 81 + jaw], [84, 83 + jaw * 0.5]], NIGHT);
  d.shape([[84, 78], [106, 74], [101, 80 + jaw], [87, 81 + jaw * 0.5]], n === 2 ? MINT : JADE);
  // The face: a long nose with a step in it
  const h = (x: number, y: number): Pt => [x, y - up * 0.7];
  const skull = curve([h(50, 58), h(55, 44), h(66, 36), h(80, 37), h(94, 42), h(106, 51), h(113, 62), h(114, 71), h(108, 76), h(96, 77), h(84, 80), h(66, 82), h(53, 72)]);
  d.tube([...skull, skull[0]], 1.4, 1.4, NIGHT);
  d.shape(skull, FACE[1]);
  d.shape(curve([h(66, 38), h(80, 39), h(94, 44), h(105, 53), h(111, 63), h(103, 60), h(92, 51), h(76, 46)]), FACE[2], FACE[1]);
  d.shape([h(50, 68), h(66, 72), h(84, 73), h(96, 70), h(104, 72), h(115, 71), h(108, 82), h(60, 86)], FACE[0], FACE[1]);
  // Nostril, and the breath that comes out of it
  d.tube(curve([h(105, 64), h(108, 62), h(111, 65), h(109, 67)], true), 1.1, 0.7, NIGHT);
  d.tube([h(111, 70), h(106, 76)], 0.6, 0.6, NIGHT);
  // The eye burns, and the flame goes back over the brow
  d.shape(curve([h(63, 57), h(70, 50), h(80, 51), h(87, 58), h(80, 64), h(69, 64)]), NIGHT);
  d.shape(curve([h(66, 57), h(72, 52.6), h(80, 54), h(84, 58), h(78, 61.6), h(70, 61.6)]), JADE);
  d.shape(curve([h(69, 57), h(73, 54.4), h(79, 55.6), h(81, 58), h(77, 60), h(72, 60)]), MINT);
  // The pupil of a ram lies down
  d.tube([h(72, 57.4), h(79, 57.8)], 1.1, 1.1, NIGHT);
  d.tube(curve([h(63, 53), h(71, 48.6), h(82, 50)], true), 1.5, 0.8, FACE[2]);
  for (const [x, y, k] of [[88, 65, 3], [94, 66.4, 2.4], [99, 67, 1.8]]) d.shape([h(x - k, y), h(x, y - k * 0.9), h(x + k, y), h(x, y + k * 0.9)], JADE);
  // Fringe and beard, over the face
  for (const [x, y, deg, long, r] of [[52, 84, 246, 23, 7, 0], [64, 86, 262, 20, 6.6, 0], [47, 72, 222, 25, 8, 0], [48, 57, 236, 24, 8, 0], [56, 43, 224, 23, 7.6, 0], [66, 38, 330, 17, 6, 0]] as number[][]) d.tuft([x, y - up * 0.6], deg + c * 2, long, r, deg > 300 ? -24 : 22, FOG, SEAM);
  // The ear, that falls to the side
  const ear = curve([h(58, 58), h(50, 54), h(38, 58), h(28 - s, 68 + s), h(40, 68), h(52, 65)]);
  d.tube([...ear, ear[0]], 1.2, 1.2, NIGHT);
  d.shape(ear, FACE[1]);
  d.shape(curve([h(52, 60), h(42, 61), h(33, 66), h(44, 65)]), VIOLET);
  d.tube(curve([h(54, 57), h(47, 56), h(38, 59)], true), 0.9, 0.7, FACE[2]);
  hung(d, on(near, 0.98), s * 10, 1.25, n, IRON, LIGHT, NIGHT);
  ringed(d, (t) => on(near, t), 20, 7.4, 2.2, HORN, BAND, NIGHT);
  rung(d, [83, 90 + up * 0.3], s * 9, 1, BAND, LIGHT, NIGHT);
});

/** Three lights that look for each other, always at the same distance. The fog they drag almost makes a ring. */
const fogCrest = drawn(4, 98, 98, NIGHT, (d, n) => {
  for (let i = 0; i < 3; i++) {
    const a = i * 120 + n * 30 - 90;
    const at = (deg: number, r: number): Pt => [49 + Math.cos(deg * RAD) * r, 48 + Math.sin(deg * RAD) * r];
    const trail = (from: number, to: number, r0: number, r1: number) => Array.from({ length: 12 }, (_, k) => at(a + from + ((to - from) * k) / 11, r0 + ((r1 - r0) * k) / 11));
    d.tube(trail(-10, -92, 37, 35), 4.8, 0.6, SEAM);
    d.tube(trail(-10, -86, 37.6, 35.4), 3.6, 0.4, FOG[1]);
    d.tube(trail(-10, -60, 38.8, 37), 1.6, 0.3, W);
    d.tube(trail(-22, -74, 31, 28), 1.5, 0.3, JADE);
    d.puffs([[...at(a - 26, 38), 4.6], [...at(a - 14, 36), 5.6]] as Puff[], FOG, SEAM);
    const [x, y] = at(a, 37);
    hung(d, [x, y - 9], Math.cos(a * RAD) * 14, 1, n + i, BAND, LIGHT, NIGHT);
  }
});

const MOOR_FX: FusionArt['fx'] = { edge: fogEdge, echo: fogBell, second: fogLight, best: moorBreathes, avatar: ramAvatar, crest: fogCrest };

// --------------------------------------------------------------- of the horned

const WOOL: Tones = ['#ffffff', '#ffe29a', '#ff8a26', '#c8285e', '#1c0620'];
const [, CREAM, EMBER, CRIMSON, SOOT] = WOOL.map((t) => hex(t)) as [RGBA, RGBA, RGBA, RGBA, RGBA];
const CURL: Tone3 = [hex('#241034'), hex('#3e2452'), hex('#744084')];
const CURL_D: Tone3 = [SOOT, hex('#28123a'), hex('#4c2a5e')];
const KERATIN: Tone3 = [hex('#96584e'), hex('#dca478'), hex('#ffdcae')];
const GROOVE: Tone3 = [hex('#5e2e40'), hex('#a4645a'), hex('#d09a78')];
const BONE: Tone3 = [hex('#b89a90'), hex('#f2e0c2'), hex('#fffaea')];
const CLOTH: Tone3 = [hex('#7a1444'), CRIMSON, hex('#f0607c')];
const THREAD = hex('#9c2458');

/** The turn of a horn around a point. */
const coil = (x: number, y: number, size: number, way: number, long = 7.2) => (t: number): Pt => {
  const w = -Math.PI / 2 + way * (t * long - 0.8);
  const r = size * (1 - t * 0.66);
  return [x + Math.cos(w) * r, y + Math.sin(w) * r];
};

/** A blow that ends like the hook that gives it: it goes by, and it turns on itself. */
const hookEdge = drawn(5, 66, 66, SOOT, (d, n) => {
  const path = [...curve([[7, 9], [20, 10], [35, 14], [48, 23]], true, 7), ...Array.from({ length: 26 }, (_, i): Pt => { const a = -0.72 + i * 0.235; const r = 18 * (1 - i / 36); return [37 + Math.cos(a) * r, 37 + Math.sin(a) * r]; })];
  const [a, b] = [[0, 0.4], [0.1, 0.8], [0.34, 1], [0.6, 1], [0.8, 1]][n];
  const m = path.length - 1;
  const part = path.filter((_, i) => i / m >= a && i / m <= b);
  const k = [1, 1.1, 0.95, 0.66, 0.3][n];
  const half = Math.ceil(part.length * 0.5);
  for (const [r, c] of [[4.6, CRIMSON], [3.3, EMBER], [2, CREAM], [1, W]] as Array<[number, RGBA]>) {
    d.tube(part.slice(0, half + 1), 0.3, r * k, c);
    d.tube(part.slice(half), r * k, n < 2 ? r * k * 0.7 : 0.5, c);
  }
  // Black wool that it tears out
  if (n) for (let i = 0; i < 5; i++) {
    const q = on(path, 0.12 + i * 0.13);
    const go = n * 2.2 + (i % 2) * 2;
    const r = [0, 3, 3.6, 3, 2][n] * (i % 2 ? 0.75 : 1);
    const [x, y]: Pt = [q[0] + (i < 2 ? -1 : 3) * go * 0.4, q[1] - go * (i < 3 ? 0.7 : -0.2)];
    d.puffs([[clamp(x, 5, 60), clamp(y, 5, 60), r]], CURL, THREAD);
  }
});

/** Her flock is awake: lanterns with horns, tied by one thread, that run around her. */
const lanternFlock = drawn(4, 98, 86, SOOT, (d, n) => {
  const at = (deg: number, k = 1): Pt => [49 + Math.cos(deg * RAD) * 34 * k, 42 + Math.sin(deg * RAD) * 29 * k];
  d.tube(ring(49, 42, 34, 29, 0, 360, 48), 2, 2, CLOTH[0]);
  d.tube(ring(49, 42, 34, 29, 0, 360, 48), 0.9, 0.9, CLOTH[2]);
  for (let i = 0; i < 4; i++) {
    const a = i * 90 + n * 22.5;
    // The spark between one and the next
    const [u, v] = at(a + 45);
    d.shape([[u - 4, v], [u, v - 6 + (n % 2)], [u + 4, v], [u, v + 5 - (n % 2)]], EMBER);
    d.shape([[u - 2, v], [u, v - 3.4], [u + 2, v], [u, v + 3]], n % 2 ? W : CREAM);
  }
  for (let i = 0; i < 4; i++) {
    const a = i * 90 + n * 22.5;
    const [x, y0] = at(a);
    const y = y0 - 1 + (n % 2 ? -1 : 0.6);
    // The glass is its face
    d.shape([[x - 4.6, y - 4], [x + 4.6, y - 4], [x + 5.4, y + 4], [x + 3.4, y + 8], [x - 3.4, y + 8], [x - 5.4, y + 4]], CURL[0]);
    d.shape([[x - 3.6, y - 3], [x + 3.6, y - 3], [x + 4.2, y + 4], [x + 2.8, y + 6.6], [x - 2.8, y + 6.6], [x - 4.2, y + 4]], EMBER);
    d.shape([[x - 2, y - 2], [x + 2, y - 2], [x + 2.6, y + 4], [x, y + 6], [x - 2.6, y + 4]], n % 2 ? W : CREAM);
    for (const s of [-1, 1]) d.tube([[x + s * 2.6, y + 0.2], [x + s * 1.8, y + 1.6]], 0.8, 0.6, SOOT);
    d.shape([[x - 4, y + 8], [x + 4, y + 8], [x + 3, y + 10.4], [x - 3, y + 10.4]], KERATIN[0]);
    for (const s of [-1, 1]) {
      const turn = coil(x + s * 7.4, y - 0.6, 4.4, s, 6);
      d.tube(Array.from({ length: 12 }, (_, k) => turn(k / 11)), 2.4, 1, GROOVE[0]);
      d.tube(Array.from({ length: 12 }, (_, k) => turn(k / 11)), 1.5, 0.5, KERATIN[1]);
      d.tube([0, 1, 2, 3].map((k) => { const q = turn(k / 11); return [q[0], q[1] - 0.8] as Pt; }), 0.7, 0.6, KERATIN[2]);
    }
    d.puffs([[x - 3.4, y - 5.4, 3], [x + 3.4, y - 5.4, 3], [x, y - 7, 3.6]], CURL, THREAD);
  }
});

/** The one that was never on her side. It runs with its wool on fire. */
const blackSheep = drawn(4, 50, 38, SOOT, (d, n) => {
  const y = [2, 0.6, 0, 1.4][n];
  // Fire that stays behind
  const f = [0, 2, -1, 1][n];
  d.shape(curve([[17, 9 + y], [9, 8 + y - f], [5, 11 + f * 0.6], [9, 13 + y], [5, 17 + y - f * 0.6], [9, 18 + y], [6, 22 + y], [17, 21 + y]], false, 4), CRIMSON);
  d.shape(curve([[17, 11 + y], [10, 11 + y - f * 0.5], [7, 14 + y], [10, 16 + y], [9, 19 + y], [17, 19 + y]], false, 4), EMBER);
  d.shape([[17, 13 + y], [11, 14 + y], [12, 17 + y], [17, 18 + y]], CREAM);
  // Gallop: together under the belly, and wide open
  const [back, fore] = [[26, -14], [4, 14], [-34, 44], [-8, 26]][n];
  const leg = (x: number, deg: number, far: boolean) => {
    const knee = moved([0, 5], [x, 20 + y], deg);
    const foot = moved([0, 5], knee, deg * 1.25 - 8);
    d.tube([[x, 19 + y], knee, foot], 1.7, 1.2, far ? CURL_D[1] : CURL[1]);
    d.tube([lerp(knee, foot, 0.75), foot], 1.4, 1.4, far ? GROOVE[0] : KERATIN[1]);
  };
  leg(17, back * -1 + 14, true);
  leg(29, -fore + 14, true);
  leg(15, -back, false);
  leg(27, -fore, false);
  d.puffs([[14, 14 + y, 5.6], [20, 10.6 + y, 6], [27, 11 + y, 5.8], [17, 18 + y, 5.4], [24, 17.4 + y, 6]], CURL, THREAD);
  // A mask of bone, as hers
  const h = (x: number, v: number): Pt => [x, v + y + (n === 2 ? -0.6 : 0)];
  d.shape(curve([h(30, 8), h(35, 7), h(39, 11), h(42.4, 16), h(41, 19), h(37, 18), h(32, 15)], false, 4), BONE[1]);
  d.shape([h(31, 14), h(36, 16), h(41, 18), h(40, 21), h(33, 18)], BONE[0], BONE[1]);
  d.tube(spot(...h(35.4, 11.6)), 2, 2, SOOT);
  d.tube(spot(...h(35.6, 11.4)), 0.9, 0.9, n % 2 ? CREAM : EMBER);
  d.tube(spot(...h(40.4, 16.4)), 0.5, 0.5, SOOT);
  ringed(d, (t) => h(...coil(28.6, 10, 5.4, -1, 6.2)(t)), 12, 2.5, 0.9, KERATIN, GROOVE, GROOVE[0]);
});

/** One: the hoof of the ram, as big as a door. The floor keeps the count. */
const countingHoof = drawn(3, 82, 98, SOOT, (d, n) => {
  const cx = 41;
  // The floor opens: flames that jump at both sides, by turns
  for (const s of [-1, 1]) {
    for (const [x, tall, w, lean] of [[29, 28, 6.4, 5], [24, 42, 7, 5], [34.5, 16, 4.6, 4]]) {
      const t = tall + [0, 6, -5][(n + x + (s > 0 ? 1 : 0)) % 3 | 0];
      const fire = (k: number, c: RGBA) => d.shape(curve([[cx + s * (x - w * k), 95], [cx + s * (x - w * k * 0.7), 95 - t * 0.4 * k], [cx + s * (x + lean * k), 95 - t * k], [cx + s * (x + w * k * 0.9), 95 - t * 0.42 * k], [cx + s * (x + w * k * 0.8), 95]], false, 4), c);
      fire(1, CRIMSON);
      fire(0.72, EMBER);
      fire(0.42, CREAM);
    }
  }
  // The leg: hair in rows, each row over the next one
  const row = (y: number, xs: number[], long: number, r: number, t: Tone3) => {
    for (const x of xs) d.tuft([cx + x, y], 270 + x * 0.7 + [0, 3, -3][(n + Math.abs(x)) % 3], long, r, x * -0.5, t, THREAD);
  };
  d.puffs([[22, 14, 7], [60, 14, 7], [30, 9.6, 7], [52, 9.6, 7], [41, 8, 7]], CURL_D, THREAD);
  row(36, [-9, 9, 0], 22, 7, CURL_D);
  // The hoof: two toes that open with the weight
  for (const s of [-1, 1]) {
    const q = (x: number, y: number): Pt => [cx + s * x, y];
    const [a, b] = s < 0 ? [KERATIN, GROOVE] : [GROOVE, [SOOT, GROOVE[0], GROOVE[0]] as Tone3];
    const toe = curve([q(0.6, 58), q(14, 56), q(21, 65), q(25, 78), q(28, 90), q(21, 95.4), q(10, 95), q(4.6, 90), q(1.6, 80), q(0.6, 68)]);
    d.tube([...toe, toe[0]], 1.2, 1.2, SOOT);
    d.shape(toe, a[1]);
    d.shape(curve([q(14, 56), q(21, 65), q(25, 78), q(29, 91), q(22, 97), q(20, 84), q(16, 70)]), a[0], a[1]);
    d.shape(curve([q(4, 62), q(9, 62), q(12, 74), q(14, 86), q(10, 88), q(5, 78)]), a[2], a[1]);
    for (const k of [0, 1]) d.tube(curve([q(2 + k * 2, 72 + k * 10), q(12 + k, 72.6 + k * 11), q(22 + k * 4, 68 + k * 11)], true), 0.6, 0.5, b[1]);
  }
  row(27, [-14, 14, -5, 5], 22, 7, CURL);
  row(15, [-18, 18, -10, 10, 0], 24, 7.4, CURL);
  row(48, [-11, 11, -5, 5, 0], 22, 5.6, CURL);
  // A rope with a bell for each one that she counted
  const sway = [0, 1.4, -1.4][n];
  const rope = curve([[24, 45], [32, 48.6], [41, 50], [50, 48.6], [58, 45]], true);
  d.tube(rope, 2.8, 2.8, SOOT);
  d.tube(rope, 1.9, 1.9, CLOTH[1]);
  d.tube(rope.map(([x, y]): Pt => [x, y - 0.8]), 0.6, 0.6, CLOTH[2]);
  for (const [i, x] of [30.5, 41, 51.5].entries()) rung(d, [x, 49 + (i === 1 ? 1.6 : 0)], sway * (i % 2 ? -7 : 7), 0.62, [EMBER, hex('#ffb840'), CREAM], [CRIMSON, CREAM], SOOT);
  // Stones that jump
  for (const [i, x] of [6, 15, 66, 75].entries()) {
    const y = 88 - [5, 13, 9][(n + i) % 3] - (i % 2) * 6;
    d.shape([[x - 3, y], [x - 1, y - 3.4], [x + 3, y - 2], [x + 2.6, y + 2], [x - 1, y + 2.6]], CURL[1]);
    d.shape([[x - 1.6, y - 1.4], [x - 1, y - 3], [x + 2.4, y - 1.6]], CURL[2]);
  }
  d.tube([[10, 94], [30, 93]], 0.6, 1.2, EMBER);
  d.tube([[52, 93], [72, 94]], 1.2, 0.6, EMBER);
}, true);

/** What she put on. The mask is hers, the horns are not, and nobody knows whose the eyes are. */
const hornedAvatar = drawn(4, 128, 116, SOOT, (d, n) => {
  const s = Math.sin((n / 4) * TAU);
  const up = [0, 0.8, 1.6, 0.8][n];
  // Smoke of wool behind her
  d.puffs([[18, 78, 9], [12, 90, 8], [104, 80, 8.4], [30, 70 - up, 11], [92, 70 - up, 10]], CURL_D, THREAD);
  ringed(d, (t) => { const [x, y] = coil(97, 39, 18, 1)(t); return [x, y - up]; }, 24, 7.4, 1.8, [GROOVE[0], hex('#b8796a'), hex('#dca478')], [SOOT, GROOVE[0], GROOVE[1]], SOOT);
  // The fleece that closed around her
  d.puffs([[20, 96, 9.6], [106, 97, 8.6], [34, 84 - up * 0.5, 11], [92, 84 - up * 0.5, 10.4], [32, 101, 9.6], [96, 101, 9], [48, 92, 10.6], [82, 93, 10], [46, 104, 7.6], [84, 104, 7.6]], CURL, THREAD);
  for (const [x, y, r] of [[34, 84, 5], [92, 84, 4.6], [20, 96, 4.4], [48, 92, 5], [82, 93, 4.6], [32, 101, 4.4]]) d.tube(ring(x, y + 1 - up * 0.3, r, r * 0.8, -20, 170, 8), 0.6, 0.6, CURL[2]);
  // Robe, and the stole with the count
  d.shape([[54, 86], [78, 86], [84, 107], [66, 110], [50, 107]], CLOTH[1]);
  d.shape([[54, 86], [61, 86], [59, 108], [50, 107]], CLOTH[0]);
  d.shape([[64, 88], [76, 88], [79, 107], [66, 109]], BONE[1]);
  for (const y of [98, 102, 106]) d.tube([[67, y], [75, y - 0.6]], 0.6, 0.6, CLOTH[0]);
  // Wool of the head, under the mask
  const h = (x: number, y: number): Pt => [x, y - up];
  d.puffs([[44, 62, 8], [94, 58, 6.6], [42, 50, 8], [44, 36, 9], [95, 44, 7], [52, 24, 9], [92, 31, 8.4], [64, 17, 9.4], [82, 20, 9.6], [73, 15, 8.6]].map(([x, y, r]): Puff => [x, y - up, r]), CURL, THREAD);
  // The mask: a long face of a sheep, turned a little
  const skull = curve([h(47, 40), h(54, 27), h(70, 22), h(85, 26), h(93, 38), h(93, 52), h(89, 64), h(88, 78), h(86, 90), h(79, 97), h(69, 95), h(64, 82), h(58, 69), h(49, 57)]);
  d.tube([...skull, skull[0]], 1.6, 1.6, SOOT);
  d.shape(skull, BONE[1]);
  d.shape([h(44, 44), h(52, 54), h(62, 66), h(68, 80), h(74, 98), h(64, 98), h(56, 74), h(44, 60)], BONE[0], BONE[1]);
  d.shape(curve([h(66, 25), h(80, 26), h(88, 35), h(84, 40), h(72, 36), h(60, 38), h(56, 34)]), BONE[2], BONE[1]);
  d.shape(curve([h(77, 58), h(83, 60), h(84, 74), h(82, 86), h(77, 84), h(75, 70)]), BONE[2], BONE[1]);
  // The brow comes down over the eyes
  const socket = (pts: Pt[]) => d.shape(curve(pts), SOOT);
  socket([h(51, 43), h(58, 43), h(69, 49), h(70, 56), h(64, 61), h(55, 58), h(50, 51)]);
  socket([h(78, 49), h(87, 44), h(92, 44), h(92, 53), h(87, 59), h(80, 57)]);
  // Eyes, and the fire that goes up out of them
  const burn = [0, 2.4, 4.4, 1.6][n];
  const eye = (x: number, y: number, k: number, back: number) => {
    d.shape(curve([h(x - 6 * k, y - 1), h(x - 7 * k + back, y - 9 * k - burn), h(x - 1 * k, y - 4 * k), h(x + 5 * k, y), h(x + 2 * k, y + 4.4 * k), h(x - 4 * k, y + 3.6 * k)], false, 4), EMBER);
    d.shape(curve([h(x - 4 * k, y), h(x - 4.4 * k + back * 0.5, y - 4 * k - burn * 0.4), h(x + 3 * k, y), h(x + 1 * k, y + 3 * k), h(x - 3 * k, y + 2.4 * k)], false, 4), CREAM);
    d.tube(spot(h(x - 0.4, y + 0.6)[0], h(x, y + 0.6)[1]), 1.7 * k, 1.7 * k, W);
  };
  eye(61, 53, 1, 1);
  eye(86, 52, 0.8, 2);
  // The crack, that has the same fire
  const crack: Pt[] = [h(71, 22), h(69, 29), h(74, 34), h(71, 41), h(74, 47), h(73, 54)];
  d.tube(crack, 1.8, 0.8, SOOT);
  d.tube(crack, 1, 0.4, n % 2 ? CREAM : EMBER);
  // Nose, and the mouth that hers never had
  d.shape([h(71, 83), h(75, 81), h(75.6, 88), h(73, 89)], SOOT);
  d.shape([h(80, 82), h(84, 83), h(83, 89), h(80.4, 88)], SOOT);
  d.tube(curve([h(66, 86), h(71, 91.6), h(79, 93), h(86, 89)], true), 0.9, 0.9, SOOT);
  for (const x of [71, 75, 79, 83]) d.tube([h(x, 91.4 - Math.abs(x - 77) * 0.2), h(x, 94 - Math.abs(x - 77) * 0.2)], 0.4, 0.4, SOOT);
  // The near horn, that turns twice
  ringed(d, (t) => { const [x, y] = coil(31, 48, 24, -1, 8.4)(t); return [x, y - up]; }, 32, 9.6, 1.8, KERATIN, GROOVE, SOOT);
  // The crook, that she holds as who holds a torch
  const hook = ring(111, 70 - up * 0.5, 9.6, 10.6, 108, 380, 15);
  d.tube([[108, 109], [108, 80 - up * 0.5]], 2.6, 2.4, SOOT);
  d.tube([[108, 109], [108, 80 - up * 0.5]], 1.6, 1.4, hex('#7c2c56'));
  ringed(d, (t) => on(hook, t), 17, 3.6, 1.6, KERATIN, GROOVE, SOOT);
  const flame = (k: number, c: RGBA) => d.shape(curve([[111 - 4.6 * k, 74 - up * 0.5], [111 - 4 * k, 69 - up * 0.5], [111 + s * 1.6, 70 - up * 0.5 - (9 + burn * 0.4) * k], [111 + 4.4 * k, 69 - up * 0.5], [111 + 4.4 * k, 74 - up * 0.5], [111, 74 - up * 0.5 + 3 * k]], false, 4), c);
  flame(1, EMBER);
  flame(0.72, CREAM);
  flame(0.4, W);
  // Her hand on it, and the cuff of wool
  d.puffs([[98, 103, 7.4], [104, 100, 6.4]], CURL, THREAD);
  for (const k of [0, 1, 2]) d.tube([[105, 90 + k * 3.4], [111.4, 91 + k * 3.4]], 2, 1.7, SOOT);
  for (const k of [0, 1, 2]) d.tube([[105.4, 90 + k * 3.4], [110.8, 90.8 + k * 3.4]], 1.1, 1, k ? CURL[2] : hex('#a870a8'));
});

/** One horn, as big as a wheel, and the lights that go up along it. She has not finished counting. */
const hornCrest = drawn(4, 100, 100, SOOT, (d, n) => {
  const at = (t: number, off = 0): Pt => {
    const w = 0.7 - t * 9.2;
    const r = 41 - t * 25 + off;
    return [50 + Math.cos(w) * r, 50 + Math.sin(w) * r];
  };
  // Only its edge and its rings: the rest is air
  const line = (off: (t: number) => number, a = 0, b = 1) => Array.from({ length: 60 }, (_, i) => at(a + ((b - a) * i) / 59, off(a + ((b - a) * i) / 59)));
  const wide = (t: number) => 4.4 * (1 - t * 0.7);
  d.tube(line((t) => wide(t)), 1.5, 0.8, KERATIN[1]);
  d.tube(line((t) => -wide(t)), 1.2, 0.7, GROOVE[1]);
  d.tube([at(0, 5), at(0, -5)], 1.6, 1.6, KERATIN[2]);
  for (let i = 1; i < 21; i++) {
    // Rings that bend, as those of a horn do
    const [t, o] = [i / 21, wide(i / 21)];
    d.tube(curve([at(t - 0.012, o), at(t + 0.016, o * 0.2), at(t - 0.004, -o)], true), 1, 0.7, i % 3 ? GROOVE[1] : KERATIN[2]);
  }
  // Flames, each one a step after the other
  for (let i = 0; i < 4; i++) {
    const t = (i + 1 - n / 4) / 4.4;
    const [x, y] = at(t);
    const k = 1.15 - t * 0.5;
    d.shape(curve([[x - 4.4 * k, y + 2 * k], [x - 3 * k, y - 3 * k], [x + (n % 2 ? 1 : -1) * k, y - 9 * k], [x + 3.6 * k, y - 2 * k], [x + 4.4 * k, y + 2.4 * k], [x, y + 5 * k]], false, 4), CRIMSON);
    d.shape(curve([[x - 3 * k, y + 1.6 * k], [x, y - 6 * k], [x + 3 * k, y + 1.6 * k], [x, y + 3.8 * k]], false, 4), EMBER);
    d.tube(spot(x - 0.3, y + 1), 1.7 * k, 1.7 * k, i % 2 ? CREAM : W);
  }
});

const WOOL_FX: FusionArt['fx'] = { edge: hookEdge, echo: lanternFlock, second: blackSheep, best: countingHoof, avatar: hornedAvatar, crest: hornCrest };

const whiteFog: FusionArt = {
  colors: [
    { skin: '#2f2c70', hair: '#cdeeea', primary: '#1f9c94', secondary: '#a08cf4', accent: '#2fe0a8', metal: '#5f4cc0', boot: '#2a2560', glow: '#b4ffdc' },
    { skin: '#5a2434', hair: '#ffdcc4', primary: '#8a3a78', secondary: '#f0b060', accent: '#ff9a2e', metal: '#b84a5c', boot: '#4a1c30', glow: '#fff09a' },
  ],
  aura: [['#5f4cc0', '#b4ffdc'], ['#d0486a', '#fff09a']],
  line: ['#120e38', '#2c0a1c'],
  tones: MOOR,
  kit: fogRam,
  head: RAM_HEAD_ART,
  headAt: RAM_HEAD,
  face: [37, 60],
  palette: (c) => ({
    t: ramp(c.skin, 0.5, 0.26)[2], s: ramp(c.skin, 0.5, 0.26)[1], S: ramp(c.skin, 0.5, 0.26)[0],
    h: hex(c.hair), i: W, H: mix(hex(c.hair), hex(c.metal), 0.45), k: mix(hex(c.skin), hex('#07040f'), 0.75), a: hex(c.accent),
  }),
  poses: RAM_POSES,
  fx: MOOR_FX,
};

const horned: FusionArt = {
  colors: [
    { skin: '#4a2a4c', hair: '#38204a', primary: '#c8285e', secondary: '#5a1a3e', accent: '#ff8a26', metal: '#f6e6c8', boot: '#e0a878', glow: '#ffd876' },
    { skin: '#2c3c5c', hair: '#1c2a5a', primary: '#2f7ae0', secondary: '#1c3a78', accent: '#9be83a', metal: '#e8f0ff', boot: '#a8b8dc', glow: '#ecffa0' },
  ],
  aura: [['#c8285e', '#ffd876'], ['#2f7ae0', '#d4ff7a']],
  line: ['#1c0620', '#060c2c'],
  tones: WOOL,
  kit: shepherd,
  head: HER_HEAD_ART,
  headAt: HER_HEAD,
  face: [23, 25],
  palette: (c) => ({ h: hex(c.hair), i: mix(hex(c.hair), hex(c.primary), 0.42), H: mix(hex(c.hair), hex('#0a0614'), 0.45), k: mix(hex(c.hair), hex('#07040f'), 0.7), a: hex(c.accent) }),
  poses: HER_POSES,
  fx: WOOL_FX,
};

export const bruma: [FusionArt, FusionArt] = [whiteFog, horned];
