// ============================================================================
// Alba turned inside out: the Wolf of the First Night. She is the longest day;
// this is the first night that ever was, before anybody hung a moon in it. It
// is not a wolf with dark fur but a piece of the sky with the shape of a wolf:
// no lines inside, only a thin rim of aurora, and stars that stay in their place
// while the body moves over them. The crown of rays is a crown of thorns, and
// where the moon should be there is an empty ring.
// ============================================================================

import { seg, TAU, wrap, type Book, type FxArt, type InverseArt, type Tones } from '../art';
import { along, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, type RGBA } from '../pixels';
import { OUTLINE, ramp, type Bones, type Pose, type Pt, type Ramp, type RigPainter } from '../rig';

const TONES: Tones = ['#f6faff', '#ffb0d2', '#8a7ce6', '#2b3788', '#0b0e2a'];
const sky = TONES.map((t) => hex(t));

/** The steps of the walk come with the foot on the floor: it is lifted onto its toes. */
function lift(b: Bones, near: number, up: number): void {
  const { zoom: z } = b;
  if (b.turn(0) !== 0 || Math.max(b.footN[1], b.footF[1]) < b.ground[1] - near * z) return;
  for (const q of [b.hip, b.neck, b.shoulderN, b.shoulderF, b.elbowN, b.elbowF, b.handN, b.handF, b.hipN, b.hipF, b.kneeN, b.kneeF, b.footN, b.footF]) q[1] -= up * z;
}

/** From the ankle to the floor: the long foot of a wolf, on its toes. */
function paw(p: RigPainter, knee: Pt, ankle: Pt, b: Bones, c: Ramp, nail: Ramp): void {
  const z = b.zoom;
  const shin = Math.atan2(-(ankle[1] - knee[1]), ankle[0] - knee[0]) / RAD;
  const floor = b.ground[1] - 1.6 * z;
  const down = floor - ankle[1];
  // On the floor if it is near; if not, it hangs from the leg
  const stands = down > 2 * z && down < 13 * z && Math.abs(b.turn(0)) < 1;
  const toes: Pt = stands ? [ankle[0] + 2.4 * z, floor] : along(ankle, shin + 24, 8 * z);
  const deg = stands ? 0 : shin + 62;
  p.limb(ankle, toes, 1.9 * z, 1.7 * z, c);
  p.limb(toes, along(toes, deg, 4 * z), 1.9 * z, 1.5 * z, c);
  p.end();
  for (const k of [16, -14]) p.limb(along(toes, deg + k, 4.6 * z), along(toes, deg + k * 0.4 - 6, 7.4 * z), 0.7 * z, 0.3 * z, nail);
  p.end();
}

/** Hair that ends in smoke: a lock, and a wisp that already left it. */
function smoke(p: RigPainter, from: Pt, wind: Pt, long: number, r: number, z: number, c: Ramp, ph: number): void {
  const at = (t: number): Pt => [from[0] - wind[0] * long * t * z, from[1] - (wind[1] * long * t + Math.sin(t * 4.4 + ph) * 3.2 * t) * z];
  for (let i = 0; i < 6; i++) p.limb(at(i / 6), at((i + 1) / 6), r * (1 - (i / 6) ** 2 * 0.8) * z, r * (1 - ((i + 1) / 6) ** 2 * 0.8) * z, c);
  p.limb(at(1.12), at(1.36), r * 0.32 * z, 0.4 * z, c);
}

function talons(p: RigPainter, elbow: Pt, hand: Pt, z: number, c: Ramp): void {
  const a = Math.atan2(-(hand[1] - elbow[1]), hand[0] - elbow[0]) / RAD;
  for (const s of [-30, -8, 16]) {
    const mid = along(hand, a + s, 6 * z);
    p.limb(along(hand, a + s, 2 * z), mid, 0.9 * z, 0.8 * z, c);
    p.limb(mid, along(mid, a + s - 26, 5 * z), 0.8 * z, 0.3 * z, c);
  }
  p.end();
}

function kit(c: Colors): Kit {
  // The light on it is only a bluer night
  const night: Ramp = [mix(hex(c.skin), hex(c.boot), 0.5), hex(c.skin), mix(hex(c.skin), hex(c.hair), 0.55)];
  const far: Ramp = [hex(c.boot), hex(c.boot), night[0]];
  const mane = ramp(c.hair, 0.36, 0.2);
  const low: Ramp = [night[1], mane[0], mane[1]];
  const silver = ramp(c.metal, 0.4, 0.5);
  const star = hex(c.glow);
  const pink = hex(c.accent);
  const seam = mix(hex(c.skin), hex(c.boot), 0.8);
  return {
    body: { legs: [12, 12], arms: [13, 13], legR: [4.8, 2.8, 1.8], armR: [3.2, 2.2, 2], torso: 19, waist: 3.2, chest: 7.8, shoulder: 4.6 },
    upper: night,
    fore: night,
    hand: night,
    handR: 2.6,
    thigh: night,
    shin: night,
    boot: night,
    bootR: 0.8,
    trunk: (u, v) => (u > 0.5 && v > 0.28 ? low : night),
    behind: (p, b, pose, ph) => {
      lift(b, 5, 6);
      const z = b.zoom;
      const [wx, wy] = [0.5 + pose.wind[0] * 0.05, pose.wind[1] * 0.05];
      // The tail, a whole cloud
      smoke(p, [b.hip[0] - 3 * z, b.hip[1]], [wx * 0.95, wy - 0.3], 25, 4.4, z, low, ph + 1);
      smoke(p, [b.hip[0] - 4 * z, b.hip[1] - 1 * z], [wx, wy + 0.1], 28, 3.6, z, mane, ph);
      p.end(seam);
      // The mane goes down the back, all in one piece
      for (const [k, up, long, r] of [[0.5, -0.12, 14, 4.4], [0.7, 0.1, 19, 5], [0.86, 0.24, 17, 4.6], [1.04, 0.42, 24, 5], [1.2, 0.7, 17, 4]]) {
        const at = lerp(b.hip, b.neck, k);
        smoke(p, [at[0] - 2 * z, at[1]], [wx, wy + up], long, r, z, k === 0.7 || k > 1.1 ? low : mane, ph + k * 7);
      }
      p.end(seam);
      paw(p, b.kneeF, b.footF, b, far, silver);
      talons(p, b.elbowF, b.handF, z, silver);
    },
    over: (p, b, _, ph) => {
      const z = b.zoom;
      paw(p, b.kneeN, b.footN, b, night, silver);
      // Neck and ruff
      p.limb(lerp(b.neck, b.hip, 0.12), [b.neck[0] + 5 * z, b.neck[1] - 4 * z], 6.4 * z, 5 * z, night);
      p.end();
      for (let k = 0; k < 6; k++) {
        const a = -176 + k * 26 + b.turn(0);
        const at = along([b.neck[0] + 2 * z, b.neck[1] - 1 * z], a, 4.6 * z);
        p.limb(at, along(at, a - 8, (6.4 + (k % 2) * 2 + Math.sin(ph + k * 2) * 0.8) * z), 3 * z, 0.4 * z, k % 2 ? mane : low);
      }
      p.end();
    },
    weapon: () => undefined,
    front: (p, b) => {
      const z = b.zoom;
      talons(p, b.elbowN, b.handN, z, silver);
      // A tuft at the elbow
      p.limb(b.elbowN, along(b.elbowN, Math.atan2(-(b.elbowN[1] - b.handN[1]), b.elbowN[0] - b.handN[0]) / RAD, 6 * z), 2 * z, 0.4 * z, mane);
      p.end();
      // It is all one sky: the lines inside go dark, and the stars show through wherever there is night
      const { data, w, h } = p.out;
      const deep = new Set([night, mane, low, far].flat().map((n) => (n[0] << 16) | (n[1] << 8) | n[2]));
      const isNight = (x: number, y: number) => {
        const i = (y * w + x) * 4;
        return x > 0 && y > 0 && x < w && y < h && data[i + 3] !== 0 && deep.has((data[i] << 16) | (data[i + 1] << 8) | data[i + 2]);
      };
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] === 0 || data[i] !== OUTLINE[0] || data[i + 1] !== OUTLINE[1] || data[i + 2] !== OUTLINE[2]) continue;
        data[i] = seam[0];
        data[i + 1] = seam[1];
        data[i + 2] = seam[2];
      }
      const cell = 7 * z;
      for (let j = 0; j * cell < h; j++) for (let i = 0; i * cell < w; i++) {
        const s = hash2(i, j, 21);
        if (s > 0.62) continue;
        const x = Math.floor((i + 0.15 + hash2(i, j, 5) * 0.7) * cell);
        const y = Math.floor((j + 0.15 + hash2(i, j, 8) * 0.7) * cell);
        // Not on the face: there, only the eye shines
        if (!isNight(x, y) || Math.hypot(x - b.neck[0] - 10 * z, y - b.neck[1] + 12 * z) < 11 * z) continue;
        const big = s < 0.06;
        for (let e = 0; e < z; e++) for (let q = 0; q < z; q++) {
          p.out.set(x + q, y + e, s < 0.42 ? star : s < 0.5 ? pink : silver[1]);
          if (big) for (const [ox, oy] of [[-z, 0], [z, 0], [0, -z], [0, z]]) if (isNight(x + q + ox, y + e + oy)) p.out.set(x + q + ox, y + e + oy, silver[1]);
        }
      }
    },
  };
}

// ------------------------------------------------------------------ effects

/** Stars that do not move, inside whatever is made of night. */
const stars = (x: number, y: number): boolean => hash2(Math.floor(x) + 90, Math.floor(y) + 90, 17) > 0.965;

const slash: FxArt = {
  frames: 5,
  w: 62,
  h: 62,
  at: (n, x, y) => {
    // Three claws open the day, and the night shows through
    for (let k = 0; k < 3; k++) {
      // Along the cut, from above and behind to below and ahead
      const [dx, dy] = [x - (k - 1) * 13 + 3, y + (k - 1) * 3];
      const u = (dx * 0.42 + dy * 0.91) / (29 - Math.abs(k - 1) * 4);
      const v = dx * 0.91 - dy * 0.42 - 6 * (1 - u * u);
      const to = -1 + (n + 1) * 0.86 - k * 0.12;
      const from = -1 + Math.max(0, n - 1.6) * 0.7;
      if (u < from || u > to || u < -1 || u > 1) continue;
      const w = 4 * (1 - u * u) ** 0.8 * (1 - n * 0.1) + 0.3;
      if (Math.abs(v) > w) continue;
      if (u > to - 0.12) return sky[0];
      return v > w - 1.3 ? sky[0] : v < -w + 1.2 ? sky[1] : stars(x, y) ? sky[0] : v > 0 ? sky[4] : sky[3];
    }
    // A glint where each claw ends
    if (n > 1) for (const [gx, gy] of [[-4, 24], [14, 20], [26, 14]]) {
      const [ax, ay] = [Math.abs(x - gx), Math.abs(y - gy)];
      if (ax * ay < 1.2 && ax + ay < 5.4 - (n - 2) * 1.6) return ax + ay < 2 ? sky[0] : sky[1];
    }
    return null;
  },
};

/** The small muzzle of the star that falls. */
const PUP = [
  '...o....o.............',
  '...oo...oo............',
  '..odno..odo...........',
  '..oddno.oddo..........',
  '..odddoooddoo.........',
  '.odddddddddddoo.......',
  'oddddddddwwdddddoo....',
  'oddddddddwwwdddddddoo.',
  'oddddddddddddddddddnno',
  'oddddddddddddddddddnno',
  'odddddddddooooooooooo.',
  '.oddddddddow.ww.w.w...',
  '.odddddddddo.w.w..wo..',
  '..oddddddddddooooooo..',
  '...oodddddddddddoo....',
  '.....ooooooooooo......',
];
const PUP_INK: Record<string, RGBA> = { o: sky[1], d: sky[4], n: sky[3], w: sky[0] };
const shot: FxArt = {
  frames: 4,
  w: 50,
  h: 32,
  at: (n, x, y) => {
    const c = PUP_INK[PUP[Math.floor(y + 8)]?.[Math.floor(x - 2)] ?? '.'];
    if (c) return c;
    // The star it is, behind its ears
    const [ax, ay] = [Math.abs(x - 4), Math.abs(y + 1)];
    const ray = 15 - (n % 2) * 3;
    if (ax * ay < 5 && ax < ray && ay < ray) return ax * ay < 2 ? sky[0] : sky[1];
    // And its trail, in threads
    const t = (3 - x) / 28;
    if (t < 0 || t > 1) return null;
    for (const [oy, w, len, k] of [[0, 2.6, 1, 1], [-5, 1, 0.8, 2], [5, 1, 0.9, 2], [-9, 0.4, 0.5, 2], [9, 0.4, 0.6, 2]]) {
      if (t < len && Math.abs(y - oy * (1 - t * 0.35)) < w * (1 - t / len) + 0.5 && wrap(x + n * 4 + oy * 3, 12) > 5 * t) return k < 2 && Math.abs(y) < 1 ? sky[0] : sky[k];
    }
    return null;
  },
};

const burst: FxArt = {
  frames: 5,
  w: 50,
  h: 50,
  at: (n, x, y) => {
    const d = Math.hypot(x, y);
    const a = Math.atan2(y, x);
    // The howl: a hole of night with a ring of light, that grows until only the ring is left
    const r = 7 + n * 4;
    if (Math.abs(d - r) < 1.3 - n * 0.12) return n > 2 && wrap(a * 2.6 + n, 1) < (n - 2) * 0.3 ? null : sky[0];
    const lobe = r + 1 + (3.4 - n * 0.4) * (1 + Math.sin(a * 7 + n * 1.3));
    if (d > r && d < lobe && n < 4) return d > lobe - 1.4 ? sky[1] : sky[2];
    const hole = n * 4.6 - 2;
    if (d < r && d > hole + Math.sin(a * 5 + n) * 2) return stars(x, y) ? sky[0] : d > r - 3 ? sky[3] : sky[4];
    // Stars that it wakes up
    for (let k = 0; k < 6; k++) {
      const s = (k / 6) * TAU + 0.5;
      const far = 11 + n * 3.2;
      const [ax, ay] = [Math.abs(x - Math.cos(s) * far), Math.abs(y - Math.sin(s) * far)];
      if (n > 0 && ax * ay < 0.8 && ax + ay < 3.4) return ax + ay < 1.4 ? sky[0] : sky[1];
    }
    return null;
  },
};

const fang: FxArt = {
  frames: 5,
  w: 62,
  h: 70,
  standing: true,
  at: (n, x, y) => {
    // A muzzle that comes up from the floor to bite the sky: the long jaw behind, the short one ahead
    const up = [0.4, 0.96, 1, 0.94, 0.42][n];
    const open = [0.1, 0.2, 0.05, -0.02, 0.04][n];
    for (const s of [-1, 1]) {
      const a = open * s;
      const [dx, dy] = [x - 1 - s * 1.5, 36 - y];
      const u = (dy * Math.cos(a) + dx * Math.sin(a)) / ((s < 0 ? 66 : 52) * up);
      const v = (dx * Math.cos(a) - dy * Math.sin(a)) * s;
      if (u < 0 || u > 1 || v < -1) continue;
      const thick = (s < 0 ? 24 : 18) * Math.sqrt(1 - u) + (s < 0 && u > 0.12 && u < 0.4 ? Math.max(0, 9 - Math.abs(u - 0.2) * 90) : 0);
      const tooth = wrap(u * 5 + (s < 0 ? 0.5 : 0), 1);
      const inner = 7 * (1 - u * 0.5);
      if (v < inner && u > 0.16 && u < 0.95) {
        if (v > inner * (tooth < 0.2 ? tooth * 5 : (tooth - 0.2) * 1.25) || u > 0.9) return v > inner - 1 ? sky[1] : sky[0];
        continue;
      }
      if (v > thick) continue;
      if (v > thick - 1.5 || (u > 0.16 && v < inner + 1)) return sky[1];
      if (s < 0 && Math.abs(v - 14 + (u - 0.4) * 34) < 2.4 - Math.abs(u - 0.4) * 24) return sky[0];
      return stars(x, y) ? sky[0] : v > thick - 4 ? sky[3] : sky[4];
    }
    const pool = Math.hypot(x / 26, (y - 32) / 3.2);
    return pool < 1 ? (pool > 0.8 ? sky[1] : sky[4]) : null;
  },
};

/** The constellation of the wolf, inside the ring. */
const WOLF: Pt[] = [[-15, 12], [-10, -4], [-9, -17], [-3, -8], [3, -16], [6, -6], [17, 3], [15, 8], [4, 9], [-3, 17]];
const crest: FxArt = {
  frames: 4,
  w: 92,
  h: 92,
  at: (n, x, y) => {
    const d = Math.hypot(x, y);
    if (d < 23) {
      for (let i = 0; i < WOLF.length; i++) {
        const [px, py] = WOLF[i];
        const [ax, ay] = [Math.abs(x - px), Math.abs(y - py)];
        const lit = (i + n) % 4 === 0;
        if (ax * ay < 0.9 && ax + ay < (lit ? 4.4 : 2.4)) return ax + ay < 1.6 ? sky[0] : sky[1];
      }
      for (let i = 0; i < WOLF.length; i++) {
        const [q, r] = [WOLF[i], WOLF[(i + 1) % WOLF.length]];
        if (seg(x, y, q[0], q[1], r[0], r[1]) < 0.62) return wrap(x + y, 4) < 2 ? sky[2] : null;
      }
      const [ex, ey] = [Math.abs(x - 4), Math.abs(y - 0)];
      return ex + ey * 1.6 < 2.6 ? sky[0] : null;
    }
    // The moon that is not there: only its edge, thicker below
    const a = Math.atan2(y, x);
    const thick = 2 + 2.6 * Math.max(0, Math.sin(a - 0.5));
    if (d > 31 - thick && d < 31) return d > 29.6 ? sky[0] : sky[1];
    if (d >= 31 && d < 32.6) return sky[3];
    if (d < 32) return null;
    // Thorns where the sun had its rays
    const part = (a / TAU) * 14 + 0.25;
    const k = Math.floor(part);
    const long = (k % 2 ? 8 : 12.4) + Math.sin((n / 4) * TAU + k * 2) * 0.9;
    const t = (d - 32) / long;
    // Each one bends the same way
    const off = Math.abs(wrap(part, 1) - 0.5 - t * t * 0.16) * (TAU / 14) * d;
    const w = 4.4 * (1 - t) ** 1.3;
    if (t < 1 && off < w) return off > w - 1.2 || t > 0.8 ? sky[2] : sky[4];
    return null;
  },
};

// -------------------------------------------------------------------- body

/** It walks on its toes: the ankle is up here, and the hips too. The feet of the poses are where the paws touch. */
const high = ({ hip = [0, 0], footN = [-8, 0], footF = [8, 0], ...rest }: Pose): Pose => ({ ...rest, hip: [hip[0], hip[1] - 5], footN: [footN[0] - 2, footN[1] + 7], footF: [footF[0] - 2, footF[1] + 7] });

const LOW: Pose = { hip: [-3, 12], lean: 40, tilt: -26, footN: [-11, 0], footF: [9, 0], handN: [3, 17], handF: [16, 13] };
const POSES: Book = {
  stand: { hip: [-4, 0], lean: 27, tilt: -14, footN: [-10, 0], footF: [8, 0], handN: [-3, 19], handF: [9, 17], wind: [8, -3] },
  crouch: LOW,
  jump_up: { hip: [-2, -1], lean: 18, tilt: -16, footN: [-9, 0], footF: [3, 9], handN: [-6, 14], handF: [15, -4], wind: [5, -11] },
  jump_top: { hip: [-2, -2], lean: 34, tilt: -20, footN: [-13, 9], footF: [5, 12], handN: [6, 14], handF: [19, 4], wind: [8, 0] },
  jump_fall: { hip: [-2, 0], lean: 20, tilt: -8, footN: [-10, 4], footF: [4, 8], handN: [-11, -10], handF: [16, -12], wind: [5, 10] },
  // On four legs
  dash: { hip: [0, 6], lean: 70, tilt: -50, footN: [-20, 5], footF: [2, 1], handN: [6, 21], handF: [20, 17], wind: [14, 2] },
  backdash: { hip: [-6, 1], lean: 4, tilt: -6, footN: [-9, 2], footF: [9, 5], handN: [2, 16], handF: [14, 2], wind: [-4, 2] },
  block: { hip: [-6, 2], lean: 6, tilt: 12, footN: [-12, 0], footF: [6, 0], handN: [13, -7], handF: [14, -14] },
  block_low: { ...LOW, lean: 22, tilt: 10, handN: [14, -3], handF: [15, -10] },
  parry: { hip: [-3, 1], lean: 14, tilt: -18, footN: [-12, 0], footF: [9, 0], handN: [-14, 4], handF: [21, -10], face: 'shout', wind: [12, 2] },

  light_a: { hip: [-4, 1], lean: 12, tilt: -6, footN: [-10, 0], footF: [7, 0], handN: [0, 17], handF: [2, 0] },
  light_c: { hip: [3, 2], lean: 26, tilt: -16, footN: [-12, 0], footF: [13, 0], handN: [-3, 16], handF: [25, -2], wind: [12, -2], arcs: [{ at: [13, 33], r: 22, from: 105, to: -30, thick: 5 }] },
  light2_c: { hip: [4, 2], lean: 30, tilt: -18, footN: [-13, 0], footF: [14, 0], handN: [24, 3], handF: [6, 10], face: 'shout', wind: [12, -1], arcs: [{ at: [12, 32], r: 23, from: -50, to: 90, thick: 5 }] },
  low_a: { ...LOW, handF: [6, 8] },
  low_c: { ...LOW, hip: [0, 13], lean: 52, tilt: -34, handF: [25, 14], handN: [2, 18], wind: [9, 4], arcs: [{ at: [11, 8], r: 26, from: 200, to: 350, thick: 5, flat: 0.28 }] },
  heavy_a: { hip: [-6, 1], lean: -2, tilt: -4, footN: [-13, 0], footF: [6, 0], handN: [-15, -18], handF: [12, 6], face: 'shout', wind: [4, -5] },
  heavy_c: { hip: [6, 4], lean: 40, tilt: -22, footN: [-15, 0], footF: [17, 0], handN: [24, 8], handF: [-3, 12], face: 'shout', wind: [15, 0], arcs: [{ at: [10, 32], r: 32, from: 140, to: -40, thick: 8 }, { at: [12, 30], r: 26, from: 120, to: -44, thick: 4 }] },
  sweep_a: { ...LOW, hip: [-6, 12], lean: 30, handN: [-16, 8], handF: [10, 14] },
  sweep_c: { ...LOW, hip: [1, 14], lean: 56, tilt: -34, handN: [22, 16], handF: [-6, 12], face: 'shout', wind: [8, 8], arcs: [{ at: [5, 5], r: 36, from: 200, to: 350, thick: 8, flat: 0.24 }] },
  air_light_c: { hip: [1, -1], lean: 40, tilt: -24, footN: [-14, 9], footF: [1, 12], handN: [4, 14], handF: [22, 7], wind: [7, 6] },
  air_heavy_a: { hip: [-2, -1], lean: 10, tilt: -12, footN: [-12, 8], footF: [2, 13], handN: [-14, -18], handF: [7, -21], face: 'shout', wind: [4, 6] },
  air_heavy_c: { hip: [2, 0], lean: 54, tilt: -22, footN: [-15, 12], footF: [-4, 14], handN: [19, 15], handF: [22, 7], face: 'shout', wind: [8, 10], arcs: [{ at: [8, 24], r: 31, from: 112, to: -60, thick: 8 }] },
  sky_a: { hip: [-1, -2], lean: 4, tilt: -20, footN: [-8, 9], footF: [4, 13], handN: [-14, -17], handF: [12, -20], face: 'shout', wind: [4, -10] },
  sky_c: { hip: [2, 0], lean: 70, tilt: -30, footN: [-18, 14], footF: [-10, 16], handN: [17, 18], handF: [23, 11], face: 'shout', wind: [7, 14], arcs: [{ at: [11, 20], r: 28, from: 118, to: -70, thick: 9 }] },

  power_a: { hip: [-4, 10], lean: 52, tilt: 18, footN: [-13, 0], footF: [10, 0], handN: [4, 18], handF: [13, 16], wind: [3, -10] },
  power_b: { hip: [-1, -2], lean: 2, head: [-1, -4], tilt: -58, footN: [-13, 0], footF: [12, 0], handN: [-20, 6], handF: [21, 2], face: 'shout', wind: [2, -17] },

  // First Bite of Dark
  special_a: { hip: [-6, 13], lean: 58, tilt: -44, footN: [-12, 0], footF: [4, 0], handN: [6, 20], handF: [17, 17], wind: [2, 4] },
  special_c: { hip: [1, -2], lean: 72, tilt: -56, footN: [-24, 10], footF: [-15, 15], handN: [20, 10], handF: [24, 0], face: 'shout', wind: [15, 3] },
  special_d: { hip: [1, 11], lean: 56, tilt: -30, footN: [-15, 0], footF: [8, 0], handN: [19, 16], handF: [22, 12], face: 'shout', wind: [8, 8] },
  // Howl With No Moon: the head goes up until it looks for it
  skill_a: { hip: [-4, 8], lean: 46, tilt: 12, footN: [-12, 0], footF: [9, 0], handN: [2, 18], handF: [13, 15], wind: [3, -6] },
  skill_c: { hip: [-1, -2], lean: 4, head: [-1, -4], tilt: -62, footN: [-12, 0], footF: [11, 0], handN: [-11, 18], handF: [12, 18], face: 'shout', wind: [6, -10] },
  skill_d: { hip: [0, -1], lean: 8, head: [-1, -3], tilt: -54, footN: [-12, 0], footF: [11, 0], handN: [-9, 19], handF: [11, 19], face: 'shout', wind: [5, -7] },
  super_a: { hip: [-5, 13], lean: 62, tilt: -44, footN: [-15, 0], footF: [5, 0], handN: [6, 20], handF: [17, 17], wind: [2, -8] },
  super_b: { hip: [3, -1], lean: 62, tilt: -46, footN: [-20, 8], footF: [-10, 13], handN: [22, 7], handF: [24, -3], face: 'shout', wind: [16, 2], arcs: [{ at: [11, 30], r: 32, from: 130, to: -60, thick: 9 }] },
  super_c: { hip: [4, 3], lean: 44, tilt: -28, footN: [-17, 2], footF: [16, 0], handN: [0, 10], handF: [24, 2], face: 'shout', wind: [16, 4], arcs: [{ at: [10, 28], r: 33, from: -60, to: 120, thick: 9 }] },
  super_d: { hip: [6, 7], lean: 56, tilt: -32, footN: [-17, 0], footF: [18, 0], handN: [22, 12], handF: [24, 4], face: 'shout', wind: [17, -2], arcs: [{ at: [8, 26], r: 42, from: 170, to: -70, thick: 13 }] },

  throw_a: { hip: [3, 2], lean: 30, tilt: -16, footN: [-12, 0], footF: [13, 0], handN: [22, 1], handF: [24, -5], face: 'shout' },
  throw_b: { hip: [-3, 2], lean: -8, tilt: -24, footN: [-13, 0], footF: [9, 0], handN: [11, -19], handF: [16, -18], face: 'shout' },
  throw_c: { hip: [4, 5], lean: 48, tilt: -16, footN: [-14, 0], footF: [15, 0], handN: [22, 13], handF: [21, 8], face: 'shout', wind: [12, 4] },

  hit_a: { hip: [-6, 1], lean: -12, tilt: -26, footN: [-12, 0], footF: [7, 0], handN: [-7, 10], handF: [14, 0], face: 'hurt', wind: [-8, -2] },
  hit_b: { hip: [-8, 4], lean: 44, tilt: 18, footN: [-14, 0], footF: [6, 0], handN: [6, 18], handF: [14, 14], face: 'hurt', wind: [-9, 4] },
  hit_low: { ...LOW, lean: 14, tilt: -22, handN: [-6, 12], handF: [14, 4], face: 'hurt' },
  stagger: { hip: [-6, 1], lean: -20, tilt: -24, footN: [-14, 0], footF: [7, 3], handN: [-16, -3], handF: [10, -16], face: 'hurt', wind: [-6, 3] },
  air_a: { hip: [0, 6], spin: -46, lean: -12, tilt: -6, footN: [0, -10], footF: [12, -2], handN: [6, -8], handF: [12, -10], face: 'hurt', wind: [-4, -6] },
  air_b: { hip: [0, 6], spin: -84, lean: -10, tilt: 4, footN: [2, -16], footF: [9, -11], handN: [4, -10], handF: [10, -9], face: 'hurt', wind: [0, -8] },
  down: { hip: [0, 18], spin: -88, lean: 0, tilt: 14, footN: [4, -25], footF: [-2, -24], handN: [-8, 12], handF: [8, 14], face: 'hurt', wind: [2, 6] },
  getup_a: { hip: [-4, 14], lean: 56, tilt: -30, footN: [-12, 0], footF: [7, 0], handN: [6, 20], handF: [15, 16] },

  win_a: { hip: [-3, 4], lean: 36, tilt: 8, footN: [-10, 0], footF: [9, 0], handN: [1, 19], handF: [12, 17], wind: [7, -8] },
  win_b: { hip: [-2, -3], lean: 4, head: [-1, -4], tilt: -60, footN: [-9, 0], footF: [9, 0], handN: [-9, 19], handF: [10, 19], face: 'shout', wind: [8, -4] },
};

export const alba: InverseArt = {
  colors: [
    { skin: '#1b2258', hair: '#343f92', primary: '#8478dc', secondary: '#4c5ab8', accent: '#ff9cc8', metal: '#b9c6f2', boot: '#0b0e2a', glow: '#eef6ff' },
    { skin: '#33124a', hair: '#5f2a80', primary: '#3cbca4', secondary: '#8a45ac', accent: '#8dffe0', metal: '#e6cdf0', boot: '#170722', glow: '#f2fff8' },
  ],
  aura: [['#6a5be0', '#ffb0d2'], ['#2fc8a8', '#e0fff4']],
  line: ['#d9649a', '#2fae98'],
  tones: TONES,
  kit,
  head: {
    calm: [
      '......s.......................',
      '......ss.....s................',
      '.....sls....ss................',
      '.....slls...sls...............',
      '..x..sllls.slls..x............',
      '..xx.sllls.slls.xx............',
      '...xxsllllsxslxxx..x..........',
      '.h..xsllllxxxxxxxxxx..........',
      '..hhhxxxxxxxxxxxxxx...........',
      '.hhhhsssssssssvvvsll..........',
      'h.hhhssssssssvsssvlll.........',
      '.hhhhssssssssvsssvsllll.......',
      '..hhhhsssssssvsssvssllll......',
      'h.hhhhssskkkssvvvssssslllll...',
      '.hhhhhsSskeeekkssssssslllkkk..',
      '..hhhhsSsskeeeeeksssssssskkk..',
      '.h.hhhsSSssskkeeekksssssssskk.',
      '...hhhhsSSssssskkkssssssssssk.',
      '..hhhhhhsSSsssssskkkkkkkkkkk..',
      '.h..hhhhhsSSsssssskwsssssw....',
      '...hhhhhhhsSSsssssSsssssss....',
      '..h..hhhhhhsSSSSSSSSSSSs......',
      '......hhhhhhsss...............',
      '.......hhhhhsss...............',
    ],
    shout: {
      17: '...hhhhsSSsssskkksssssssssskk.',
      18: '..hhhhhhsSSssssskkwkkkkwkkwk..',
      19: '.h..hhhhhsSSsssskrrrrrrrrk....',
      20: '...hhhhhhhsSSssskrrrrrrrk.....',
      21: '..h..hhhhhhsSSsskkrwrrwrk.....',
      22: '......hhhhhhsssSSskkkkkkk.....',
      23: '.......hhhhhsss...SSssssk.....',
    },
    hurt: {
      13: 'h.hhhhssssssssssssssslllll....',
      14: '.hhhhhsSsskkkksssssssslllkkk..',
      15: '..hhhhsSssssskkkkkssssssskkk..',
      16: '.h.hhhsSSssssssssssssssssssskk',
    },
  },
  headAt: [7, -2],
  palette: (c) => ({ e: hex('#d6fbff'), l: mix(hex(c.skin), hex(c.hair), 0.55), x: hex(c.boot), v: mix(hex(c.metal), hex(c.hair), 0.5), s: hex(c.skin), S: hex(c.boot), h: hex(c.hair), r: hex(c.secondary) }),
  face: [24, 16],
  poses: Object.fromEntries(Object.entries(POSES).map(([name, pose]) => [name, high(pose)])),
  fx: { slash, shot, burst, fang, crest },
};
