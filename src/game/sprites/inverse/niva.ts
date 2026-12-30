// ============================================================================
// Niva turned inside out: the Cinder Swan. She danced on ice; this one is the
// last summer, a swan of burnt feathers with the fire still inside. A long neck
// that every pose bends in its own way, wings that fold around the hips like a
// tutu (and open with the word `open`), and dancer legs on black webbed points.
// The only cold thing left in her is the eye.
// ============================================================================

import { clamp, seg, TAU, wrap, type Book, type FxArt, type InverseArt, type Tones } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, type RGBA } from '../pixels';
import { ramp, type Bones, type FullPose, type Pose, type Pt, type Ramp, type RigPainter } from '../rig';

const W = hex('#fffbe6');
const TONES: Tones = ['#fff3c4', '#ffb13d', '#f4561c', '#8c1c22', '#1d1218'];
const fire = TONES.map((t) => hex(t));

/** A burnt feather: black vane with a grey lit side, an ember along its middle, and the tip still red. */
function feather(p: RigPainter, from: Pt, deg: number, long: number, r: number, z: number, vane: Ramp, ember: [RGBA, RGBA]): void {
  const mid = along(from, deg, long * 0.62 * z);
  const tip = along(from, deg, long * z);
  p.limb(from, mid, r * 0.55 * z, r * z, vane);
  p.limb(mid, tip, r * z, 0.3 * z, vane);
  p.limb(along(from, deg, (long - 2) * z), tip, 0.55 * z, 0.3 * z, [ember[0], ember[1], ember[1]]);
  const n = Math.ceil(long * z * 0.66);
  for (let i = Math.ceil(n * 0.4); i < n; i++) {
    const at = along(from, deg, i);
    p.px(at[0], at[1], ember[0]);
  }
  p.end();
}

/** From the shoulder to the hand: long feathers at the end, short ones near the body. */
function wing(p: RigPainter, s: Pt, e: Pt, h: Pt, z: number, vane: Ramp, down: Ramp, ember: [RGBA, RGBA], ph: number): void {
  const deg = Math.atan2(-(h[1] - e[1]), h[0] - e[0]) / RAD;
  const side = Math.abs(wrap(deg + 180, 360) - 180) < 90 ? -1 : 1;
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    const base = t < 0.45 ? lerp(s, e, t / 0.45) : lerp(e, h, (t - 0.45) / 0.55);
    feather(p, base, deg + side * (88 * (1 - t) - 8 + Math.sin(ph + i) * 2), 9 + 15 * t ** 0.8, 2, z, vane, ember);
  }
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    const base = t < 0.5 ? lerp(s, e, t * 2) : lerp(e, h, t * 2 - 1);
    p.limb(base, along(base, deg + side * (78 - 40 * t), 7 * z), 2.3 * z, 0.6 * z, down);
    p.end();
  }
}

/** The folded wings: a plate of feathers around the hips, longer to the sides than to the front. */
function tutu(p: RigPainter, b: Bones, z: number, degs: number[], long: number, vane: Ramp, ember: [RGBA, RGBA], ph: number): void {
  const lift = b.turn(0);
  for (const d of degs) {
    const c = Math.cos(d * RAD);
    feather(p, [b.hip[0] + c * 2.5 * z, b.hip[1] - 1.5 * z], d + lift + Math.sin(ph + d) * 2.5, long * (0.42 + 0.58 * Math.abs(c)), 2.5, z, vane, ember);
  }
}

/** The near wing at rest: rows of feathers from the shoulder that end where the tutu begins. */
function mantle(p: RigPainter, b: Bones, z: number, vane: Ramp, down: Ramp, ember: [RGBA, RGBA], ph: number): void {
  const s: Pt = [b.shoulderN[0] + 1 * z, b.shoulderN[1] + 1 * z];
  const a = Math.atan2(-(b.hip[1] - s[1]), b.hip[0] - s[0]) / RAD - 14;
  for (const [d, long] of [[-34, 15], [-18, 16], [-2, 14], [14, 11]]) feather(p, s, a + d + Math.sin(ph + d) * 1.5, long, 2.3, z, vane, ember);
  for (const [d, long] of [[-30, 8.6], [-6, 9], [20, 7.4]]) {
    p.limb(s, along(s, a + d, long * z), 2.7 * z, 0.7 * z, down);
    p.end();
  }
}

/** Where the neck is born, and a point of its S. */
const breast = (b: Bones): Pt => {
  const m = lerp(b.shoulderN, b.shoulderF, 0.5);
  return [m[0] + 1.5 * b.zoom, m[1]];
};
function bend(a: Pt, c: Pt, z: number, t: number): Pt {
  // The closer the head, the more it bends
  const k = clamp(1.85 - Math.hypot(c[0] - a[0], c[1] - a[1]) / (26 * z), 0.25, 1.15) * z;
  const [q1, q2]: [Pt, Pt] = [[a[0] + 19 * k, a[1] - 4 * k], [c[0] - 21 * k, c[1] + 2 * k]];
  const u = 1 - t;
  const f = (i: 0 | 1) => u * u * u * a[i] + 3 * u * u * t * q1[i] + 3 * u * t * t * q2[i] + t * t * t * c[i];
  return [f(0), f(1)];
}

/** The steps of the walk come with the foot on the floor: she is lifted onto her points. */
function lift(b: Bones, near: number, up: number): void {
  const { zoom: z } = b;
  if (b.turn(0) !== 0 || Math.max(b.footN[1], b.footF[1]) < b.ground[1] - near * z) return;
  for (const q of [b.hip, b.neck, b.shoulderN, b.shoulderF, b.elbowN, b.elbowF, b.handN, b.handF, b.hipN, b.hipF, b.kneeN, b.kneeF, b.footN, b.footF]) q[1] -= up * z;
}

/** A foot on its point: two long toes and the black skin between them. */
function web(p: RigPainter, f: Pt, k: Pt, z: number, c: Ramp, rim: RGBA): void {
  const a = Math.atan2(-(f[1] - k[1]), f[0] - k[0]) / RAD;
  const [heel, toe] = [along(f, a - 6, 5 * z), along(f, a + 46, 5.6 * z)];
  p.limb(f, heel, 1.2 * z, 0.4 * z, c);
  p.limb(f, toe, 1.2 * z, 0.4 * z, c);
  p.limb(f, along(f, a + 20, 3 * z), 1.2 * z, 0.8 * z, c);
  p.px(...heel, rim);
  p.px(...toe, rim);
  p.end();
}

function kit(c: Colors): Kit {
  const char = ramp(c.primary, 0.5, 0.26);
  const ash = ramp(c.hair);
  const smoke = ramp(c.skin, 0.4, 0.26);
  const black = ramp(c.boot, 0.4, 0.22);
  const ember: [RGBA, RGBA] = [hex(c.secondary), hex(c.accent)];
  const dim: [RGBA, RGBA] = [mix(ember[0], hex(c.boot), 0.5), ember[0]];
  const hot = hex(c.glow);
  const isOpen = (pose: FullPose) => pose.prop === 'open';
  return {
    // The trunk of the rig is a thread: the breast is painted in `over`, and the head goes where the neck takes it
    body: { legs: [12, 13], arms: [9, 10], legR: [2.9, 1.8, 1.2], armR: [1.8, 1.4, 1], torso: 12, waist: 0.0001, chest: 0.0001, shoulder: 3 },
    upper: char,
    fore: char,
    hand: char,
    handR: 1.2,
    thigh: char,
    shin: black,
    boot: black,
    bootR: 0.7,
    trunk: () => char,
    behind: (p, b, pose, ph) => {
      lift(b, 3.5, 3);
      const z = b.zoom;
      web(p, b.footF, b.kneeF, z, dark(black), ember[0]);
      if (isOpen(pose)) wing(p, b.shoulderF, b.elbowF, b.handF, z, dark(char), dark(ash), dim, ph + 2);
      // A short tail that points up
      for (const d of [150, 168]) feather(p, [b.hip[0] - 3 * z, b.hip[1]], d + b.turn(0) + Math.sin(ph) * 3, 12, 1.8, z, dark(char), dim);
      tutu(p, b, z, isOpen(pose) ? [185, 210, 330, 355] : [170, 196, 344, 10], isOpen(pose) ? 10 : 19, dark(char), dim, ph);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      web(p, b.footN, b.kneeN, z, black, ember[1]);
      const at = breast(b);
      // Ribbons of the dancing shoes, still burning
      for (const t of [0.35, 0.55, 0.75, 0.95]) {
        const q = lerp(b.kneeN, b.footN, t);
        for (let i = -1.6 * z; i <= 1.6 * z; i++) if (p.out.alpha(Math.round(q[0] + i), Math.round(q[1] + i * 0.6)) > 0) p.out.set(Math.round(q[0] + i), Math.round(q[1] + i * 0.6), ember[0]);
      }
      // Hips and breast
      p.limb(b.hip, at, 3.8 * z, 5.2 * z, char);
      p.limb(at, [at[0] + 1.5 * z, at[1] + 1 * z], 5.4 * z, 4.6 * z, char);
      p.end();
      // The neck, with the fire between its scales
      const n = 16;
      const pts = Array.from({ length: n + 1 }, (_, i) => bend(at, b.neck, z, i / n));
      for (let i = 0; i < n; i++) p.limb(pts[i], pts[i + 1], (3.7 - 2 * (i / n) ** 0.6) * z, (3.7 - 2 * ((i + 1) / n) ** 0.6) * z, i < 3 ? char : i < 7 ? smoke : ash);
      p.end();
      for (let i = 3; i < n - 1; i += 2) {
        const q = pts[i];
        const v: Pt = [pts[i + 1][0] - q[0], pts[i + 1][1] - q[1]];
        const len = Math.hypot(v[0], v[1]) || 1;
        for (let k = -0.4 * z; k <= 1.8 * z; k++) {
          const [x, y] = [Math.round(q[0] + (v[1] / len) * k), Math.round(q[1] - (v[0] / len) * k)];
          if (p.out.alpha(x, y) > 0) p.out.set(x, y, i % 4 === 3 ? ember[1] : ember[0]);
        }
      }
      // A crack in the breast where the last ember is
      const crack: Array<[number, number, RGBA]> = [[0, -3, ember[0]], [1, -2, ember[1]], [2, -1, hot], [1, 0, hot], [2, 1, hot], [3, 2, ember[1]], [1, 2, ember[1]], [0, 3, ember[0]], [3, 3, ember[0]]];
      for (const [x, y, col] of crack) for (let i = 0; i < z * z; i++) p.out.set(Math.round(at[0] + (x + 0.5) * z) + (i % z), Math.round(at[1] + (y + 2) * z) + Math.floor(i / z), col);
      tutu(p, b, z, isOpen(pose) ? [225, 262, 300] : [189, 210, 330, 351, 236, 304, 270], isOpen(pose) ? 9 : 18, char, ember, ph);
      // Sparks that leave her
      for (let k = 0; k < 4; k++) {
        const t = wrap(ph * 0.31 + k * 0.27, 1);
        p.out.set(Math.round(b.hip[0] + (hash2(k, 3, 9) * 34 - 24 - t * 8) * z), Math.round(b.hip[1] - (4 + t * 30) * z), t > 0.6 ? ember[0] : hot);
      }
    },
    front: (p, b, pose) => {
      if (isOpen(pose)) wing(p, b.shoulderN, b.elbowN, b.handN, b.zoom, char, ash, ember, pose.wind[0]);
      else mantle(p, b, b.zoom, char, ash, ember, pose.wind[0]);
    },
  };
}

// ------------------------------------------------------------------ effects

/** A feather in a drawing: where it is born, its direction, its length and its width. */
interface Plume { x: number; y: number; c: number; s: number; long: number; wide: number }
const plume = (x: number, y: number, deg: number, long: number, wide: number): Plume => ({ x, y, c: Math.cos(deg * RAD), s: -Math.sin(deg * RAD), long, wide });

/** Flat colors of a burning feather at a point. `cut` opens it in barbs. */
function burnt(f: Plume, x: number, y: number, cut: number): RGBA | null {
  const dx = x - f.x;
  const dy = y - f.y;
  const u = (dx * f.c + dy * f.s) / f.long;
  if (u <= 0 || u >= 1) return null;
  const off = dy * f.c - dx * f.s;
  if (Math.abs(off) > f.wide) return null;
  const e = Math.abs(off) / Math.max(0.2, f.wide * Math.sqrt(Math.sin(Math.min(1, u * 0.72 + 0.12) * Math.PI)) * (u > 0.8 ? (1 - u) / 0.2 : 1));
  if (e > 1 || (e > 0.45 && hash2(Math.floor(u * 9), off > 0 ? 1 : 2, 5) < cut)) return null;
  if (u > 0.84) return e < 0.5 ? fire[0] : fire[1];
  return e < 0.17 ? fire[1] : e > 0.74 ? fire[2] : u > 0.68 ? fire[3] : fire[4];
}

const slash: FxArt = {
  frames: 5,
  w: 62,
  h: 72,
  at: (n, x, y) => {
    // Three feathers sweep from above to below, each one behind the other
    const a = -Math.atan2(y, x + 12) / RAD;
    const d = Math.hypot(x + 12, y);
    for (let k = 0; k < 3; k++) {
      const head = 74 - (n + 1) * 34 + k * 9;
      const tail = 74 - Math.max(0, n - 1.4) * 40 + k * 4;
      const t = (tail - a) / Math.max(1, tail - head);
      if (t < 0 || t > 1) continue;
      const r = 31 - k * 7.5;
      const w = 4 * Math.sin(Math.min(1, t * 0.9 + 0.06) * Math.PI) ** 0.7 * (1 - n * 0.1);
      const q = (d - r) / w;
      if (Math.abs(q) > 1) {
        // Barbs torn from the back edge
        if (d < r && d > r - w - 3.4 && wrap(a, 11) < 3 && t > 0.15 && t < 0.8) return fire[3];
        continue;
      }
      return q > 0.35 ? W : q > -0.1 ? fire[1] : q > -0.6 ? fire[2] : fire[3];
    }
    // Sparks
    for (let k = 0; k < 7; k++) {
      const s = (60 - k * 21) * RAD;
      const r = 20 + n * 2 + hash2(k, 2, 3) * 6;
      if (n > 1 && Math.abs(x + 12 - Math.cos(s) * r) < 1.1 && Math.abs(y + Math.sin(s) * r) < 1.1) return fire[1];
    }
    return null;
  },
};

const QUILL = plume(-7, 0, 0, 27, 6.6);
const shot: FxArt = {
  frames: 4,
  w: 44,
  h: 28,
  at: (n, x, y) => {
    const by = Math.sin((n / 4) * TAU) * 1.2;
    const c = burnt(QUILL, x, y - x * x * 0.006 - by + 1, 0.24);
    if (c) return c;
    // The flame it drags, in three tongues
    const t = (2 - x) / 24;
    if (t < 0 || t > 1) return null;
    for (const [o, w, ph] of [[0, 4.6, 0], [-6, 3, 2], [5.4, 3, 4]]) {
      const e = Math.abs(y - o * (0.6 + t * 0.7) + Math.sin(x * 0.4 + n * 1.57 + ph) * 2.6 * t) / (w * (1 - t) + 0.01);
      if (e < 1) return e < 0.3 ? fire[0] : e < 0.62 ? fire[1] : fire[2];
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
    if (n === 0 && d < 6) return d < 3.5 ? W : fire[1];
    // Petals of fire that open; the middle is already empty
    const lobe = Math.abs(Math.cos(a * 3.5 + n * 0.16));
    const out = 9 + n * 2.7 + lobe * (5 - n * 0.2);
    const inn = n < 1 ? 0 : (n - 0.4) * 4.4 + (1 - lobe) * 4;
    if (d < out && d > inn) {
      if (n > 2 && hash2(Math.floor((x + 40) / 2), Math.floor((y + 40) / 2), n) < (n - 2) * 0.27) return null;
      const t = (d - inn) / (out - inn);
      return t < 0.24 ? fire[0] : t < 0.5 ? fire[1] : t < 0.78 ? fire[2] : fire[3];
    }
    // Cinders ahead of the fire
    for (let k = 0; k < 9; k++) {
      const s = (k / 9) * TAU + 0.35;
      const r = 13 + n * 3 + hash2(k, 1, 4) * 3;
      const m = Math.abs(x - Math.cos(s) * r) + Math.abs(y - Math.sin(s) * r);
      if (m < 2.3 - n * 0.2) return m < 1 ? fire[1] : fire[4];
    }
    return null;
  },
};

// Wings that come out of a lake on fire: how tall in each frame
const SPINES = [0.34, 0.86, 1, 0.94, 0.4].map((up) =>
  [[0, 90, 60, 6], [-5, 106, 52, 5.4], [5, 74, 52, 5.4], [-9, 122, 33, 5], [9, 58, 33, 5], [-13, 142, 16, 4], [13, 38, 16, 4]].map(([x, deg, long, wide]) => plume(x, 34, deg, long * up, wide))
);
const fang: FxArt = {
  frames: 5,
  w: 54,
  h: 70,
  standing: true,
  at: (n, x, y) => {
    for (const f of SPINES[n]) {
      const c = burnt(f, x, y, 0.12 + n * 0.04);
      if (c) return c;
    }
    const lake = Math.hypot(x / 26, (y - 31.5) / 3.6);
    return lake < 1 ? (lake > 0.8 ? fire[2] : Math.abs(y - 31.5 - Math.sin(x * 0.5 + n * 1.5)) < 0.8 ? fire[1] : fire[3]) : null;
  },
};

// The arm of the wing goes out and up, and the feathers hang from it: where each one is born, its angle and its length
const PLUMES = [0, 1, 0, -1].map((beat) =>
  Array.from({ length: 9 }, (_, i) => {
    const t = 1 - i / 8;
    return plume(6 + t * 18, 24 - 26 * t ** 1.3, -26 + 96 * t + beat * 2.5, 15 + 25 * t ** 0.7, 3.7);
  })
);
const crest: FxArt = {
  frames: 4,
  w: 92,
  h: 92,
  at: (n, x, y) => {
    const m = Math.abs(x);
    // Two wings open like a V, burning at the edge
    const bone = seg(m, y, 6, 24, 24, -2);
    if (bone < 2.4) return bone < 1 ? fire[0] : fire[2];
    for (const f of PLUMES[n]) {
      const c = burnt(f, m, y, 0.16);
      if (c) return c;
    }
    // Between them, the sun of the last summer goes down on the lake
    const d = Math.hypot(x, y - 32);
    if (y < 32 && d < 12) return d > 10.6 ? fire[2] : d > 7 ? fire[1] : W;
    for (const [ly, w] of [[34.5, 19], [38, 13], [41.5, 7]]) if (Math.abs(y - ly) < 1.1 && Math.abs(x + Math.sin(ly + n * 1.57) * 3) < w) return ly < 36 ? fire[1] : fire[2];
    return null;
  },
};

// -------------------------------------------------------------------- body

// She does not crouch like a beast: she dances. The head goes at the end of the
// neck, so every pose says where, and the words are for the wings.
const LOW: Pose = { hip: [-2, 11], lean: 20, head: [7, -11], tilt: 4, footN: [-10, 3], footF: [8, 3], handN: [-7, 8], handF: [4, 9] };
const POSES: Book = {
  stand: { hip: [-1, -2], lean: 9, head: [6, -21], tilt: 4, footN: [-7, 3], footF: [6, 3], handN: [-5, 9], handF: [4, 10], wind: [8, -3] },
  crouch: LOW,
  jump_up: { hip: [0, -1], lean: 6, head: [5, -19], tilt: -6, footN: [-5, 1], footF: [3, 11], handN: [-15, 3], handF: [14, 2], prop: 'open', wind: [5, -11] },
  // The great leap, legs in a line
  jump_top: { hip: [0, -4], lean: 10, head: [8, -17], tilt: 4, footN: [-19, 15], footF: [18, 17], handN: [-14, -9], handF: [13, -10], prop: 'open', wind: [8, 0] },
  jump_fall: { hip: [0, -1], lean: 6, head: [6, -17], tilt: 10, footN: [-4, 3], footF: [5, 10], handN: [-12, -12], handF: [11, -13], prop: 'open', wind: [5, 10] },
  dash: { hip: [4, 3], lean: 42, head: [17, -7], tilt: -6, footN: [-18, 8], footF: [8, 3], handN: [-16, -2], handF: [-8, 6], prop: 'open', wind: [14, 2] },
  backdash: { hip: [-3, 0], lean: -4, head: [4, -18], tilt: 10, footN: [-5, 4], footF: [13, 8], handN: [-4, 9], handF: [6, 9], wind: [-4, 2] },
  // The wings close in front of her
  block: { hip: [-3, 3], lean: -4, head: [0, -12], tilt: 20, footN: [-9, 3], footF: [5, 3], handN: [12, -8], handF: [13, -11], prop: 'open' },
  block_low: { ...LOW, lean: 4, head: [0, -9], tilt: 22, handN: [12, -7], handF: [13, -10], prop: 'open' },
  parry: { hip: [0, 1], lean: 4, head: [6, -18], tilt: -8, footN: [-8, 3], footF: [7, 3], handN: [-14, -4], handF: [16, -7], prop: 'open', face: 'shout', wind: [12, 2] },

  // The beak is what she hits with
  light_a: { hip: [-1, 2], lean: 2, head: [-3, -16], tilt: 8, handN: [-6, 8], handF: [3, 10], footN: [-7, 3], footF: [6, 3] },
  light_c: { hip: [5, 3], lean: 24, head: [19, -9], tilt: -4, footN: [-10, 3], footF: [13, 2], handN: [-7, 7], handF: [2, 10], wind: [12, -2], face: 'shout' },
  light2_c: { hip: [6, 3], lean: 18, head: [10, -14], tilt: -4, footN: [-11, 3], footF: [13, 2], handN: [18, -2], handF: [-4, 9], prop: 'open', wind: [12, -1], arcs: [{ at: [11, 32], r: 24, from: -50, to: 70, thick: 5 }] },
  low_a: { ...LOW, footF: [4, 4] },
  low_c: { ...LOW, hip: [-3, 12], lean: 0, head: [6, -14], footF: [22, 3], footN: [-9, 3], wind: [9, 4], arcs: [{ at: [4, 6], r: 24, from: 220, to: 350, thick: 4, flat: 0.25 }] },
  heavy_a: { hip: [-3, 2], lean: -8, head: [2, -17], tilt: 4, footN: [-9, 3], footF: [6, 3], handN: [-15, -10], handF: [8, 6], prop: 'open', face: 'shout', wind: [4, -5] },
  heavy_c: { hip: [7, 4], lean: 26, head: [8, -13], tilt: 2, footN: [-14, 3], footF: [15, 2], handN: [18, 4], handF: [-10, -9], prop: 'open', face: 'shout', wind: [15, 0], arcs: [{ at: [9, 30], r: 33, from: 130, to: -34, thick: 8 }] },
  sweep_a: { ...LOW, hip: [-3, 12], lean: 6, head: [2, -13], handN: [-12, 2], prop: 'open' },
  sweep_c: { ...LOW, hip: [-5, 14], lean: -16, head: [6, -13], footN: [-7, 3], footF: [20, 2], handN: [-13, 3], handF: [9, -8], prop: 'open', face: 'shout', wind: [8, 8], arcs: [{ at: [3, 5], r: 34, from: 200, to: 350, thick: 7, flat: 0.24 }] },
  air_light_c: { hip: [1, -2], lean: 20, head: [18, -7], tilt: 14, footN: [-14, 14], footF: [2, 11], handN: [-14, -6], handF: [6, 8], prop: 'open', face: 'shout', wind: [7, 6] },
  air_heavy_a: { hip: [0, -3], lean: -8, head: [4, -16], tilt: 6, footN: [-9, 11], footF: [6, 14], handN: [-12, -13], handF: [9, -14], prop: 'open', face: 'shout', wind: [4, 6] },
  // The heel comes down like an axe
  air_heavy_c: { hip: [2, -3], lean: -22, head: [8, -14], tilt: 10, footN: [-6, 14], footF: [21, 4], handN: [-15, -6], handF: [6, -14], prop: 'open', face: 'shout', wind: [8, 10], arcs: [{ at: [4, 20], r: 28, from: 90, to: -50, thick: 7 }] },

  sky_a: { hip: [0, -4], lean: -6, head: [5, -18], tilt: -10, footN: [-3, 9], footF: [3, 14], handN: [-12, -13], handF: [11, -14], prop: 'open', face: 'shout', wind: [4, -10] },
  sky_c: { hip: [0, -4], lean: 118, head: [6, -19], tilt: -36, footN: [-22, 36], footF: [-15, 38], handN: [-10, -8], handF: [-3, -12], prop: 'open', face: 'shout', wind: [7, 14], arcs: [{ at: [6, 22], r: 24, from: 80, to: -80, thick: 7 }] },

  // Bows down to the floor, and then opens everything
  power_a: { hip: [-4, 9], lean: 58, head: [12, 6], tilt: 20, footN: [-13, 3], footF: [13, 2], handN: [-16, -4], handF: [-10, -9], prop: 'open', wind: [3, -10] },
  power_b: { hip: [0, -3], lean: -10, head: [6, -19], tilt: -34, footN: [-3, 2], footF: [3, 7], handN: [-16, -9], handF: [15, -11], prop: 'open', face: 'shout', wind: [2, -17] },

  // Song of Embers
  special_a: { hip: [-4, 3], lean: -12, head: [-4, -15], tilt: 2, footN: [-10, 3], footF: [6, 3], handN: [-13, 5], handF: [8, 7], prop: 'open', wind: [-3, -6] },
  special_c: { hip: [3, 4], lean: 28, head: [19, -5], tilt: -8, footN: [-13, 3], footF: [12, 2], handN: [-15, -7], handF: [-7, -11], prop: 'open', face: 'shout', wind: [14, -2] },
  special_d: { hip: [3, 4], lean: 26, head: [19, -3], tilt: -4, footN: [-13, 3], footF: [12, 2], handN: [-16, -3], handF: [-9, -8], prop: 'open', face: 'shout', wind: [12, -3] },
  // Burning Lake: a leap that falls with both feet
  skill_a: { hip: [-3, 11], lean: 24, head: [2, -13], tilt: 12, footN: [-9, 3], footF: [6, 3], handN: [-15, 3], handF: [-7, 8], prop: 'open', wind: [2, 4] },
  skill_c: { hip: [4, -3], lean: 40, head: [17, -9], tilt: -10, footN: [-20, 16], footF: [14, 4], handN: [-12, -13], handF: [0, -17], prop: 'open', face: 'shout', wind: [15, 3] },
  skill_d: { hip: [2, 10], lean: 30, head: [13, -9], tilt: -2, footN: [-14, 3], footF: [11, 3], handN: [-17, 0], handF: [15, 4], prop: 'open', face: 'shout', wind: [8, 8] },
  super_a: { hip: [-3, 0], lean: -14, head: [0, -18], tilt: -20, footN: [-6, 3], footF: [4, 8], handN: [-14, -10], handF: [10, -13], prop: 'open', wind: [-6, -10] },
  super_b: { hip: [3, 5], lean: 24, head: [18, -10], tilt: -14, footN: [-15, 3], footF: [13, 2], handN: [-15, -9], handF: [-6, -14], prop: 'open', face: 'shout', wind: [15, -5] },
  super_c: { hip: [2, 5], lean: 22, head: [18, -9], tilt: -12, footN: [-15, 3], footF: [13, 2], handN: [-17, -4], handF: [-9, -11], prop: 'open', face: 'shout', wind: [16, -2] },
  super_d: { hip: [1, 4], lean: 14, head: [14, -13], tilt: -6, footN: [-14, 3], footF: [12, 2], handN: [-17, 2], handF: [15, -3], prop: 'open', face: 'shout', wind: [10, -4] },

  throw_a: { hip: [5, 3], lean: 22, head: [15, -9], tilt: -4, footN: [-10, 3], footF: [13, 2], handN: [17, 0], handF: [18, -5], prop: 'open', face: 'shout' },
  throw_b: { hip: [-1, 2], lean: -10, head: [8, -18], tilt: -20, footN: [-10, 3], footF: [8, 3], handN: [8, -15], handF: [12, -14], prop: 'open', face: 'shout' },
  throw_c: { hip: [6, 5], lean: 40, head: [15, -4], tilt: 4, footN: [-13, 3], footF: [14, 2], handN: [17, 9], handF: [16, 4], prop: 'open', face: 'shout', wind: [12, 4] },

  hit_a: { hip: [-4, 2], lean: -16, head: [-9, -14], tilt: -30, footN: [-9, 3], footF: [8, 3], handN: [-8, 6], handF: [12, 0], face: 'hurt', wind: [-8, -2] },
  hit_b: { hip: [-6, 4], lean: 30, head: [12, -2], tilt: 30, footN: [-12, 3], footF: [6, 3], handN: [4, 10], handF: [12, 7], face: 'hurt', wind: [-9, 4] },
  hit_low: { ...LOW, lean: -2, head: [-7, -12], tilt: -26, face: 'hurt' },
  stagger: { hip: [-4, 3], lean: -22, head: [-11, -11], tilt: -34, footN: [-12, 3], footF: [9, 7], handN: [-13, -4], handF: [8, -11], prop: 'open', face: 'hurt', wind: [-6, 3] },
  air_a: { hip: [0, 4], spin: -46, lean: -12, head: [-5, -16], tilt: -20, footN: [2, -6], footF: [12, 2], handN: [6, -6], handF: [11, -8], prop: 'open', face: 'hurt', wind: [-4, -6] },
  air_b: { hip: [0, 2], spin: -80, lean: -10, head: [-2, -16], tilt: -10, footN: [2, -9], footF: [9, -4], handN: [4, -10], handF: [10, -9], prop: 'open', face: 'hurt', wind: [0, -8] },
  down: { hip: [0, 13], spin: -90, lean: 4, head: [-4, -15], tilt: 8, footN: [4, -21], footF: [-1, -20], handN: [-4, 9], handF: [5, 9], face: 'hurt', wind: [2, 6] },
  getup_a: { hip: [-3, 13], lean: 40, head: [13, -4], tilt: 10, footN: [-11, 3], footF: [7, 3], handN: [-6, 9], handF: [9, 9] },

  // Asleep, with the neck over the back; and awake, on one foot
  win_a: { hip: [-1, 1], lean: 6, head: [-2, -13], tilt: 34, footN: [-5, 3], footF: [5, 3], handN: [-5, 9], handF: [4, 10], wind: [7, -8] },
  win_b: { hip: [0, -3], lean: 4, head: [7, -19], tilt: -24, footN: [0, 1], footF: [-19, 24], handN: [-14, -11], handF: [15, -10], prop: 'open', face: 'shout', wind: [8, -4] },
};

export const niva: InverseArt = {
  colors: [
    { skin: '#6d636b', hair: '#b9b0b4', primary: '#463b44', secondary: '#d83a1a', accent: '#ff8a26', metal: '#d8d0d2', boot: '#1f1a20', glow: '#ffe08a' },
    { skin: '#3f3a5a', hair: '#fff4e2', primary: '#c9c2d6', secondary: '#2f62e0', accent: '#4fc3ff', metal: '#ffffff', boot: '#2b2a4a', glow: '#d8fbff' },
  ],
  aura: [['#ff5a1a', '#ffd27a'], ['#2f7bff', '#c8f4ff']],
  line: ['#5c0f14', '#132a7a'],
  tones: TONES,
  kit,
  head: {
    calm: [
      '..a.......................',
      '..ha......................',
      '...hha..a.................',
      'a...hhh.hha...............',
      '.ha..hhhhhhhhh............',
      '..hhhhhhhhiiihh...........',
      '...aahhhiiiiiihkk.........',
      '....Hhhhiiiiiikkkk........',
      '.....Hhhhiiikkkkbbkk......',
      '......Hhhhiikeekbbbbkk....',
      '......Hhhhiihkkaabbbbbkk..',
      '.......Hhhhiihkbbaagaabbkk',
      '.......HhhhhhhkbbbbbbbaaaB',
      '........Hhhhhh.kkbbbbbbbk.',
      '.........Hhhh....kkkkkkk..',
    ],
    shout: {
      9: '......Hhhhiikeekbbbbbbbbkk',
      10: '......Hhhhiihkkbaagaaabbk.',
      11: '.......Hhhhiihkagwgakkk...',
      12: '.......Hhhhhhhkagwggaak...',
      13: '........Hhhhhh.kbbbbaaaak.',
      14: '.........Hhhh...kkbbbbbbbk',
    },
    hurt: {
      8: '.....Hhhhiihhhhkbbkk......',
      9: '......Hhhhiikkkkbbbbkk....',
    },
  },
  headAt: [0, 4],
  palette: (c) => ({ e: hex('#8fe6ff'), b: hex(c.boot), B: hex(c.accent) }),
  face: [31, 8],
  poses: POSES,
  fx: { slash, shot, burst, fang, crest },
};
