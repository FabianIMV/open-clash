// ============================================================================
// Zarek turned inside out: the Laughing Hyena. The king shares his table; this
// one eats alone. High shoulders and low hips, a long neck with a crest of hair
// that never lies down, spots, a grin from ear to ear, and on top of it all what
// it took from others: a bent crown, a shoulder guard, and chewed bones on a string.
// ============================================================================

import { TAU, wrap, type Book, type FxArt, type InverseArt, type Tones } from '../art';
import { along, claws, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hex, type RGBA } from '../pixels';
import { ramp, type Bones, type Pose, type Pt, type Ramp, type RigPainter } from '../rig';

const W = hex('#fffff0');
const TONES: Tones = ['#fbffdc', '#d9f53a', '#b06ae0', '#5a2a80', '#1b0d2a'];
const laugh = TONES.map((t) => hex(t));

const HEAD_AT: Pt = [12, -4];

/** Dark spots along a limb: `[how far along, how far across]`. They only fall on what is painted. */
function spots(p: RigPainter, a: Pt, b: Pt, r: number, list: Pt[], z: number, c: RGBA): void {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [ux, uy] = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  for (const [t, q] of list) {
    const x = a[0] + (b[0] - a[0]) * t - uy * q * r * z;
    const y = a[1] + (b[1] - a[1]) * t + ux * q * r * z;
    for (let j = 0; j < 2 * z; j++) for (let i = 0; i < (r > 3 ? 3 : 2) * z; i++) {
      const [px, py] = [Math.round(x + i - z), Math.round(y + j - z)];
      if (p.out.alpha(px, py) > 0) p.out.set(px, py, c);
    }
  }
}

/** A chewed bone, hanging from its middle. */
function bone(p: RigPainter, at: Pt, deg: number, long: number, z: number, c: Ramp): void {
  const [a, b] = [along(at, deg, long * z), along(at, deg + 180, long * z)];
  p.limb(a, b, 0.7 * z, 0.7 * z, c);
  for (const [e, s] of [[a, deg], [b, deg + 180]] as Array<[Pt, number]>) for (const k of [-50, 50]) p.ball(along(e, s + k, 1.1 * z), 0.9 * z, c);
  p.end();
}

/** Torn cloth: strips that end in a point. */
function rag(p: RigPainter, at: Pt, step: Pt, count: number, wind: Pt, long: number, z: number, c: Ramp, ph: number): void {
  for (let i = 0; i < count; i++) {
    const a: Pt = [at[0] + step[0] * i * z, at[1] + step[1] * i * z];
    const l = long * (1 - (i % 2) * 0.3);
    const w = Math.sin(ph + i * 1.3) * 1.4;
    const mid: Pt = [a[0] - wind[0] * l * 0.5 * z, a[1] - (wind[1] * l * 0.5 + w) * z];
    const end: Pt = [a[0] - wind[0] * l * z, a[1] - (wind[1] * l - w) * z];
    p.limb(a, mid, 2.6 * z, 2.2 * z, i % 2 ? [c[0], c[0], c[1]] : c);
    p.limb(mid, end, 2.2 * z, 0.4 * z, i % 2 ? [c[0], c[0], c[1]] : c);
  }
  p.end();
}

function kit(c: Colors): Kit {
  const fur = ramp(c.skin);
  const mane = ramp(c.hair, 0.4, 0.3);
  const paw = ramp(c.secondary);
  const loot = ramp(c.primary);
  const gold = ramp(c.metal);
  const nail = ramp('#efe8cf');
  const spot = hex(c.boot);
  const headOf = (b: Bones): Pt => [b.neck[0] + (HEAD_AT[0] - 2) * b.zoom, b.neck[1] + (HEAD_AT[1] - 5) * b.zoom];
  return {
    body: { legs: [12, 12], arms: [13, 13], legR: [4.6, 2.5, 1.7], armR: [3.8, 2.4, 2.2], torso: 19, waist: 3.8, chest: 8, shoulder: 5 },
    upper: fur,
    fore: fur,
    hand: paw,
    handR: 2.7,
    thigh: fur,
    shin: paw,
    boot: paw,
    bootR: 1.9,
    trunk: () => fur,
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      claws(p, b.elbowF, b.handF, z, 7.4, dark(nail));
      // What is left of a red cape, and the tail, that hides
      rag(p, [b.neck[0] - 7 * z, b.neck[1] + 4 * z], [-1.6, 3], 4, [0.35 + pose.wind[0] * 0.05, pose.wind[1] * 0.05 - 0.6], 19, z, loot, ph);
      const from: Pt = [b.hip[0] - 4 * z, b.hip[1] - 1 * z];
      const mid = along(from, b.turn(208) + Math.sin(ph) * 5, 8 * z);
      const tip = along(mid, b.turn(258) + Math.sin(ph * 0.8) * 9, 7 * z);
      p.limb(from, mid, 1.8 * z, 1.4 * z, fur);
      p.end();
      p.limb(mid, tip, 2.2 * z, 0.5 * z, mane);
      p.end();
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      const top = headOf(b);
      const root: Pt = [b.neck[0] - 1 * z, b.neck[1] + 3 * z];
      // The hump between the shoulders, and the neck
      p.limb(root, lerp(root, b.hip, 0.24), 7.4 * z, 6.6 * z, fur);
      p.limb(root, top, 5.8 * z, 4.2 * z, fur);
      p.end();
      // The crest of hair, from the nape to the middle of the back: stiff, one lock dark and one light
      const spine: Pt[] = [];
      for (let i = 0; i < 8; i++) {
        const t = i / 7;
        const [q, r] = t < 0.42 ? [lerp(top, root, t / 0.42), 3.6] : [lerp(root, b.hip, ((t - 0.42) / 0.58) * 0.8), 6.6 - t * 2];
        const a = t < 0.42 ? Math.atan2(-(top[1] - root[1]), top[0] - root[0]) / RAD : Math.atan2(-(b.neck[1] - b.hip[1]), b.neck[0] - b.hip[0]) / RAD;
        spine.push(along(q, a + 90, r * z), [a + (t < 0.42 ? 112 : 84) + (i % 2) * 8 + Math.sin(ph + i) * 3, 12 - t * 3.5 + (i % 2) * 2]);
      }
      for (let i = 14; i >= 0; i -= 2) {
        const [deg, long] = spine[i + 1];
        p.limb(along(spine[i], deg + 180, 2 * z), along(spine[i], deg, long * z), 2.9 * z, 0.4 * z, i % 4 ? mane : [mane[0], mane[0], mane[1]]);
        p.end();
      }
      spots(p, b.hip, b.neck, 7, [[0.12, 0.1], [0.3, -0.35], [0.36, 0.42], [0.54, 0.02], [0.7, -0.45], [0.76, 0.4], [0.94, -0.1]], z, spot);
      spots(p, b.hipN, b.kneeN, 4, [[0.25, 0.5], [0.45, -0.45], [0.7, 0.3]], z, spot);
      spots(p, root, top, 5, [[0.5, 0.3], [0.8, -0.3]], z, spot);
      // Bones on a string, from the neck to under the arm
      const [s0, s1]: [Pt, Pt] = [[b.neck[0] + 5 * z, b.neck[1] + 1 * z], lerp(b.hip, b.neck, 0.42)];
      const low: Pt = [Math.max(s0[0], s1[0]) + 1 * z, Math.max(s0[1], s1[1]) + 1 * z];
      const str = (t: number): Pt => lerp(lerp(s0, low, t), lerp(low, s1, t), t);
      for (let i = 0; i < 12; i++) p.limb(str(i / 12), str((i + 1) / 12), 0.5 * z, 0.5 * z, gold);
      p.end();
      for (const [t, d, l] of [[0.24, 80, 2.4], [0.5, 100, 3], [0.76, 76, 2.4]]) bone(p, [str(t)[0], str(t)[1] + 2.4 * z], d + Math.sin(ph + t * 9) * 12, l, z, nail);
      // A belt with cloth that was somebody's
      rag(p, along(b.hip, b.turn(170), 4 * z), [2.7, 0.2], 4, [pose.wind[0] * 0.03, -0.95], 8, z, loot, ph + 2);
      p.limb(along(b.hip, b.turn(172), 4.2 * z), along(b.hip, b.turn(8), 4.4 * z), 0.9 * z, 0.9 * z, gold);
      p.end();
    },
    weapon: (p, b) => {
      const z = b.zoom;
      // On the other arm, a cuff too big for it
      p.limb(lerp(b.elbowF, b.handF, 0.62), lerp(b.elbowF, b.handF, 0.68), 3.1 * z, 3.3 * z, gold);
      p.end();
    },
    front: (p, b) => {
      const z = b.zoom;
      claws(p, b.elbowN, b.handN, z, 8, nail);
      spots(p, b.elbowN, b.handN, 3, [[0.2, 0.3], [0.42, -0.4], [0.62, 0.3]], z, spot);
      // The shoulder guard of a king, on crooked, tied with a rope
      const s: Pt = [b.shoulderN[0] - 1 * z, b.shoulderN[1] + 1 * z];
      const deg = Math.atan2(-(b.elbowN[1] - s[1]), b.elbowN[0] - s[0]) / RAD;
      const end = along(s, deg, 6 * z);
      p.limb(s, end, 5.8 * z, 4.4 * z, gold);
      p.limb([s[0] + 0.4 * z, s[1] - 0.4 * z], along(s, deg, 5 * z), 4.4 * z, 3 * z, loot);
      p.end();
      p.limb(along(s, deg + 128, 4.6 * z), along(s, deg + 128, 9.4 * z), 1.9 * z, 0.4 * z, gold);
      p.end();
      p.limb(along(end, deg + 90, 3.4 * z), along(end, deg - 90, 3.4 * z), 0.8 * z, 0.8 * z, nail);
      p.end();
    },
  };
}

// ------------------------------------------------------------------ effects

/** A grin: teeth in a curve, and two eyes over it. `open` from 0 to 1. */
function grin(x: number, y: number, w: number, open: number, eyes: number): RGBA | null {
  const k = (x / w) ** 2;
  if (k < 1) {
    const mid = 4 - k * 9;
    // The canines are longer
    const half = (1.6 + open * 3.4) * (1 - k * 0.72) + (Math.abs(Math.abs(x) - w * 0.52) < 1.4 && y > mid === open < 0.4 ? 2 : 0);
    const d = Math.abs(y - mid);
    if (d < half) {
      if (open > 0.3 && d < half * 0.36) return laugh[4];
      return wrap(x + w, 3.4) < 0.9 ? laugh[4] : d > half * 0.7 ? laugh[1] : laugh[0];
    }
    if (d < half + 1.1) return laugh[3];
  }
  // Eyes that slant down to the middle
  const ex = Math.abs(x) - w * 0.5;
  const ey = y + w * 0.62 + ex * 0.45;
  const e = Math.hypot(ex / (w * 0.3), ey / Math.max(0.6, eyes * 2.6));
  return e < 1 ? (Math.abs(ex) < 0.8 && eyes > 0.5 ? laugh[4] : e < 0.7 ? laugh[1] : laugh[2]) : null;
}

const slash: FxArt = {
  frames: 5,
  w: 60,
  h: 60,
  at: (n, x, y) => {
    // Three gouges that shake like a laugh, cut in pieces like teeth
    const t = (y + 28) / 56;
    if (t < 0 || t > 1) return null;
    if (t < Math.max(0, n - 1.6) * 0.3 || t > (n + 1) * 0.42) return null;
    const bow = Math.sin(t * Math.PI) * 13 - 7;
    for (let k = 0; k < 3; k++) {
      const u = t + (k - 1) * 0.06;
      const cx = (k - 1) * 15 + bow - (t - 0.5) * 14;
      const w = 6 * Math.sin(Math.max(0, Math.min(1, u)) * Math.PI) ** 0.7 * (1 - n * 0.12);
      const off = (x - cx) / Math.max(0.3, w);
      // Each piece is a tooth: straight at the back, and it ends in a point
      const tooth = wrap(u * 4.5, 1);
      if (off > 1 || off < -1 + tooth * 1.5 - (tooth < 0.12 ? -1 : 0)) continue;
      return off > 0.45 ? laugh[0] : off > 0 ? laugh[1] : off > -0.5 ? laugh[2] : laugh[3];
    }
    return null;
  },
};

const shot: FxArt = {
  frames: 4,
  w: 40,
  h: 32,
  at: (n, x, y) => {
    // Only a jaw: it opens, opens more, and closes
    const open = [0.5, 1, 0.55, 0][n];
    for (const s of [-1, 1]) {
      // Turned around the joint, at the back
      const a = s * open * 0.5;
      const [dx, dy] = [x + 13, y - 1];
      const u = dx * Math.cos(a) + dy * Math.sin(a);
      const v = (-dx * Math.sin(a) + dy * Math.cos(a)) * s;
      if (u < -3 || u > 28 || v < -1) continue;
      const thick = (s < 0 ? 9 - Math.abs(u - 8) * 0.16 : 6) * Math.sqrt(Math.max(0, 1 - ((u - 11) / 17) ** 2));
      const tooth = 4.4 - Math.abs(wrap(u, 5) - 2.5) * 1.7;
      if (v < 3.4 && u > 3 && u < 26) {
        if (v < 3.4 - tooth) { if (open > 0.2) continue; return laugh[4]; }
        return v > 1.8 ? laugh[1] : laugh[0];
      }
      if (v > thick) continue;
      if (s < 0 && Math.hypot(u - 9, v - 6) < 2) return laugh[1];
      return v > thick - 1.4 ? laugh[2] : v < 4.4 ? laugh[4] : laugh[3];
    }
    // What is left of the laugh behind it
    for (let k = 0; k < 3; k++) {
      const r = 6 + k * 3.4;
      if (x < -11 && Math.abs(Math.hypot(x + 9, y) - r - (n % 2)) < 0.8 && Math.abs(y) < 7 - k) return laugh[2 + (k > 1 ? 1 : 0)];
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
    // The laugh breaks in teeth that fly
    const r = 5 + n * 3.7;
    const part = (a / TAU) * 10 + n * 0.12;
    const q = (wrap(part, 1) - 0.5) * 2 * (TAU / 20) * d;
    const l = (d - r) / (9 - n * 0.6);
    const wide = (4 - n * 0.25) * (1 - Math.max(0, l));
    if (l > 0 && l < 1 && Math.abs(q) < wide) return l > 0.7 ? laugh[0] : q > 0 ? laugh[1] : laugh[0];
    if (l > -0.2 && l < 1.1 && Math.abs(q) < wide + 1.2) return laugh[3];
    // And the breath behind them
    if (n < 4 && d < r && d > r - 4.6 + n * 0.9) return wrap(a * 3 + n, 1) < 0.24 * n ? null : d > r - 1.8 ? laugh[2] : laugh[3];
    return n === 0 && d < 3 ? W : null;
  },
};

const fang: FxArt = {
  frames: 5,
  w: 56,
  h: 70,
  standing: true,
  at: (n, x, y) => {
    // Two jaws out of the floor: they open, and they close over whoever is there
    const up = [0.42, 0.94, 1, 0.96, 0.4][n];
    const open = [9, 15, 3, 0, 5][n];
    const m = Math.abs(x);
    const t = (34 - y) / (62 * up);
    if (t > 0 && t < 1) {
      const cx = 3 + 11 * Math.sin((t * 0.86 + 0.14) * Math.PI) + open * t * (1.3 - t * 0.5);
      const w = 6.6 * (1 - t) ** 0.6 + 0.5;
      const off = m - cx;
      if (Math.abs(off) < w) {
        if (t > 0.86) return laugh[0];
        return off > w - 1.6 ? laugh[2] : off < -w + 1.4 ? laugh[4] : wrap(t * 8, 1) < 0.22 && off > 0 ? laugh[4] : laugh[3];
      }
      // Teeth to the inside, those of one side between those of the other
      const tooth = wrap(t * 62 * up + (x < 0 ? 5 : 0), 10) / 10;
      const long = (9.4 - t * 4) * (1 - tooth);
      if (off < 0 && off > -w - long && t < 0.84 && t > 0.08) return tooth > 0.55 && off < -w - long + 2 ? laugh[1] : laugh[0];
    }
    const hole = Math.hypot(x / 27, (y - 32) / 3.2);
    return hole < 1 ? (hole > 0.8 ? laugh[2] : laugh[4]) : null;
  },
};

const crest: FxArt = {
  frames: 4,
  w: 92,
  h: 92,
  at: (n, x, y) => {
    // The pack: a ring of grins in the dark, that open one after another
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * TAU - Math.PI / 2;
      const [cx, cy] = [Math.cos(a) * 32, Math.sin(a) * 31];
      const [dx, dy] = [x - cx, y - cy];
      if (Math.abs(dx) > 13.5 || Math.abs(dy) > 13) continue;
      const step = wrap(n + k, 4);
      const c = grin(dx, dy, k % 2 ? 11 : 13, [0.1, 0.55, 1, 0.55][step], step === 0 ? 0.3 : 1);
      if (c) return c;
    }
    return null;
  },
};

// -------------------------------------------------------------------- body

const LOW: Pose = { hip: [-4, 10], lean: 46, tilt: -20, footN: [-12, 0], footF: [7, 0], handN: [2, 17], handF: [15, 16] };
const POSES: Book = {
  stand: { hip: [-6, 5], lean: 38, tilt: -16, footN: [-13, 0], footF: [5, 0], handN: [-2, 18], handF: [14, 15], wind: [8, -3] },
  crouch: LOW,
  jump_up: { hip: [-2, 0], lean: 30, tilt: -16, footN: [-10, 3], footF: [3, 10], handN: [-6, 12], handF: [17, 0], wind: [5, -11] },
  jump_top: { hip: [-2, -2], lean: 44, tilt: -24, footN: [-12, 11], footF: [4, 13], handN: [8, 14], handF: [19, 8], wind: [8, 0] },
  jump_fall: { hip: [-2, 0], lean: 34, tilt: -14, footN: [-10, 6], footF: [4, 8], handN: [-10, -8], handF: [17, -10], wind: [5, 10] },
  // It runs with its hands too
  dash: { hip: [0, 3], lean: 68, tilt: -40, footN: [-19, 6], footF: [2, 1], handN: [8, 21], handF: [20, 15], wind: [14, 2] },
  backdash: { hip: [-7, 2], lean: 22, tilt: -8, footN: [-12, 3], footF: [6, 5], handN: [4, 16], handF: [15, 6], wind: [-4, 2] },
  block: { hip: [-8, 5], lean: 20, tilt: 16, footN: [-14, 0], footF: [3, 0], handN: [14, -4], handF: [15, -12] },
  block_low: { ...LOW, lean: 28, tilt: 12, handN: [15, -1], handF: [16, -9] },
  parry: { hip: [-5, 3], lean: 30, tilt: -20, footN: [-14, 0], footF: [7, 0], handN: [-12, 2], handF: [22, -8], face: 'shout', wind: [12, 2] },

  light_a: { hip: [-6, 4], lean: 30, tilt: -10, footN: [-13, 0], footF: [5, 0], handN: [0, 16], handF: [2, 2] },
  light_c: { hip: [1, 5], lean: 40, tilt: -20, footN: [-14, 0], footF: [11, 0], handN: [-4, 16], handF: [26, 2], wind: [12, -2], arcs: [{ at: [15, 27], r: 20, from: 105, to: -30, thick: 5 }] },
  light2_c: { hip: [2, 5], lean: 42, tilt: -22, footN: [-15, 0], footF: [12, 0], handN: [24, 5], handF: [8, 12], face: 'shout', wind: [12, -1], arcs: [{ at: [14, 26], r: 21, from: -50, to: 90, thick: 5 }] },
  low_c: { ...LOW, hip: [0, 11], lean: 56, tilt: -28, handF: [25, 17], handN: [2, 17], wind: [9, 4], arcs: [{ at: [12, 7], r: 25, from: 200, to: 350, thick: 5, flat: 0.28 }] },
  heavy_a: { hip: [-8, 4], lean: 16, tilt: -8, footN: [-15, 0], footF: [4, 0], handN: [-17, -13], handF: [12, 9], face: 'shout', wind: [4, -5] },
  heavy_c: { hip: [3, 6], lean: 50, tilt: -24, footN: [-16, 0], footF: [15, 0], handN: [23, 10], handF: [-4, 13], face: 'shout', wind: [15, 0], arcs: [{ at: [12, 28], r: 30, from: 135, to: -40, thick: 8 }, { at: [14, 26], r: 24, from: 118, to: -44, thick: 4 }] },
  sweep_a: { ...LOW, hip: [-7, 10], lean: 38, handN: [-16, 10], handF: [10, 17] },
  sweep_c: { ...LOW, hip: [-1, 12], lean: 60, tilt: -30, handN: [22, 18], handF: [-6, 14], face: 'shout', wind: [8, 8], arcs: [{ at: [6, 5], r: 35, from: 200, to: 350, thick: 8, flat: 0.24 }] },
  air_light_c: { hip: [0, -1], lean: 50, tilt: -28, footN: [-14, 11], footF: [0, 13], handN: [4, 14], handF: [22, 9], wind: [7, 6] },
  air_heavy_a: { hip: [-3, -1], lean: 24, tilt: -14, footN: [-12, 9], footF: [2, 13], handN: [-15, -15], handF: [6, -19], face: 'shout', wind: [4, 6] },
  air_heavy_c: { hip: [0, 0], lean: 60, tilt: -26, footN: [-14, 13], footF: [-4, 14], handN: [20, 16], handF: [22, 8], face: 'shout', wind: [8, 10], arcs: [{ at: [9, 21], r: 29, from: 112, to: -60, thick: 8 }] },
  sky_a: { hip: [-2, -2], lean: 18, tilt: -22, footN: [-10, 10], footF: [4, 14], handN: [-15, -14], handF: [11, -19], face: 'shout', wind: [4, -10] },
  sky_c: { hip: [0, 0], lean: 74, tilt: -32, footN: [-16, 13], footF: [-9, 15], handN: [17, 20], handF: [23, 13], face: 'shout', wind: [7, 14], arcs: [{ at: [12, 18], r: 27, from: 118, to: -70, thick: 9 }] },

  power_a: { hip: [-5, 9], lean: 56, tilt: 16, footN: [-14, 0], footF: [8, 0], handN: [6, 18], handF: [14, 16], wind: [3, -10] },
  power_b: { hip: [-4, 1], lean: 8, tilt: -46, footN: [-15, 0], footF: [9, 0], handN: [-19, 6], handF: [20, 2], face: 'shout', wind: [2, -17] },

  // Borrowed Laugh: a claw, a laugh with the head back, another claw
  special_a: { hip: [-8, 5], lean: 20, tilt: -30, footN: [-14, 0], footF: [4, 0], handN: [-12, 4], handF: [12, 10], face: 'shout', wind: [4, -5] },
  special_c: { hip: [3, 7], lean: 48, tilt: -20, footN: [-16, 0], footF: [15, 0], handN: [24, 8], handF: [-6, 10], face: 'shout', wind: [15, 0], arcs: [{ at: [13, 28], r: 31, from: 130, to: -46, thick: 8, color: '#b06ae0' }] },
  special_d: { hip: [3, 4], lean: 26, tilt: -38, footN: [-15, 0], footF: [14, 0], handN: [-8, 14], handF: [24, -10], face: 'shout', wind: [15, -2], arcs: [{ at: [13, 26], r: 31, from: -56, to: 108, thick: 8, color: '#b06ae0' }] },
  // At the Throat: low as the grass, and then only teeth
  skill_a: { hip: [-7, 12], lean: 62, tilt: -34, footN: [-14, 0], footF: [1, 0], handN: [8, 19], handF: [17, 17], wind: [2, 4] },
  skill_c: { hip: [0, -1], lean: 70, tilt: -50, footN: [-20, 9], footF: [-13, 14], handN: [21, 9], handF: [24, 0], face: 'shout', wind: [15, 3] },
  skill_d: { hip: [0, 10], lean: 60, tilt: -20, footN: [-15, 0], footF: [6, 0], handN: [18, 18], handF: [22, 14], face: 'shout', wind: [8, 8] },
  super_a: { hip: [-7, 9], lean: 44, tilt: -34, footN: [-15, 0], footF: [4, 0], handN: [0, 18], handF: [15, 15], face: 'shout', wind: [3, -10] },
  super_b: { hip: [3, 6], lean: 54, tilt: -28, footN: [-18, 2], footF: [15, 0], handN: [24, 8], handF: [-10, 0], face: 'shout', wind: [16, 0], arcs: [{ at: [10, 26], r: 35, from: 150, to: -50, thick: 9, color: '#b06ae0' }, { at: [8, 24], r: 29, from: 120, to: -60, thick: 5, color: '#b06ae0' }] },
  super_c: { hip: [3, 5], lean: 38, tilt: -24, footN: [-17, 0], footF: [14, 0], handN: [-10, 8], handF: [24, -10], face: 'shout', wind: [16, 3], arcs: [{ at: [10, 26], r: 35, from: -70, to: 120, thick: 9, color: '#b06ae0' }, { at: [8, 24], r: 29, from: -80, to: 90, thick: 5, color: '#b06ae0' }] },
  super_d: { hip: [3, 9], lean: 64, tilt: -30, footN: [-17, 0], footF: [16, 0], handN: [21, 14], handF: [24, 6], face: 'shout', wind: [17, -3], arcs: [{ at: [8, 25], r: 42, from: 180, to: -60, thick: 14, color: '#b06ae0' }] },

  throw_a: { hip: [0, 5], lean: 42, tilt: -18, footN: [-14, 0], footF: [12, 0], handN: [22, 4], handF: [24, -3], face: 'shout' },
  throw_b: { hip: [-5, 4], lean: 6, tilt: -26, footN: [-14, 0], footF: [7, 0], handN: [12, -18], handF: [17, -17], face: 'shout' },
  throw_c: { hip: [1, 7], lean: 56, tilt: -14, footN: [-15, 0], footF: [13, 0], handN: [22, 15], handF: [21, 10], face: 'shout', wind: [12, 4] },

  hit_a: { hip: [-8, 3], lean: 4, tilt: -30, footN: [-14, 0], footF: [4, 0], handN: [-8, 12], handF: [15, 2], face: 'hurt', wind: [-8, -2] },
  hit_b: { hip: [-9, 6], lean: 56, tilt: 20, footN: [-15, 0], footF: [4, 0], handN: [6, 19], handF: [14, 16], face: 'hurt', wind: [-9, 4] },
  hit_low: { ...LOW, lean: 24, tilt: -26, handN: [-6, 14], handF: [14, 6], face: 'hurt' },
  stagger: { hip: [-7, 3], lean: -6, tilt: -34, footN: [-15, 0], footF: [5, 4], handN: [-17, 0], handF: [12, -14], face: 'hurt', wind: [-6, 3] },
  air_b: { hip: [0, 2], spin: -84, lean: -10, tilt: 10, footN: [2, -9], footF: [9, -4], handN: [4, -10], handF: [10, -9], face: 'hurt', wind: [0, -8] },
  down: { hip: [-2, 13], spin: -86, lean: 0, tilt: 20, footN: [3, -18], footF: [-3, -16], handN: [-8, 10], handF: [8, 15], face: 'hurt', wind: [2, 6] },
  getup_a: { hip: [-5, 13], lean: 60, tilt: -30, footN: [-13, 0], footF: [4, 0], handN: [6, 20], handF: [16, 17] },

  // A hand on the belly, and it laughs at whoever is on the floor
  win_a: { hip: [-5, 5], lean: 44, tilt: 6, footN: [-13, 0], footF: [6, 0], handN: [2, 12], handF: [12, 17], wind: [7, -8] },
  win_b: { hip: [-4, 2], lean: 10, tilt: -48, footN: [-12, 0], footF: [7, 0], handN: [6, 12], handF: [20, -6], face: 'shout', wind: [8, -4] },
};

export const zarek: InverseArt = {
  colors: [
    { skin: '#b89c68', hair: '#7b4fa8', primary: '#a3243c', secondary: '#5c4460', accent: '#e4ff2e', metal: '#d8a63a', boot: '#3a2142', glow: '#eaff7a' },
    { skin: '#7fa39c', hair: '#e2622c', primary: '#2f4f9c', secondary: '#3f5563', accent: '#ff4d94', metal: '#c9d3e0', boot: '#2a4450', glow: '#ffb3d4' },
  ],
  aura: [['#9a4fe0', '#e4ff5a'], ['#ff7a2e', '#ffd6e6']],
  line: ['#33104f', '#0a3a48'],
  tones: TONES,
  kit,
  head: {
    calm: [
      '........h...................',
      '...h....hh..kk..............',
      '...hh..hhh.kssk...m.........',
      '....hhhhhhksSSsk..mm...m....',
      '.h..hhhhhhksddskmMmmm.mm....',
      '.hhhhhhhhhksddskmmmmmmmm....',
      '..hhhhhhhhkssssssMMMMMMk....',
      '...hhhhhHsssdssttttttsk.....',
      'hh.hhhhHsssdsstttttttsk.....',
      '.hhhhhHssssssttkkkktttkk....',
      '..hhhHsdsskssskeekktttddk...',
      '...hhHssskkkssskeektdddddk..',
      '..hhHssdskwkkssskkttdddddkk.',
      '.hhhHssssskwwkssstttdddddkkk',
      '...hHssdsskkwwkkssttdddddkk.',
      '....HssssssskwwkwkkkkkkkkkwK',
      '....HSsdssssSkkwwkwwkwwkwwk.',
      '.....HSssssssSkkwkwwkwwkwk..',
      '......HSsssssSSkkkkkkkkkk...',
      '.......HSssssssStttttttS....',
      '........HSssssSSSSSSSS......',
      '.........HSssss.............',
    ],
    shout: {
      15: '....HssssssskwwkwwkwwkwwkwwK',
      16: '....HSsdssssSkrrwrrwrrwrrwk.',
      17: '.....HSssssssSkrrrrrrrrrrk..',
      18: '......HSsssssSSkrrrrrrrrk...',
      19: '.......HSssssssSkwrrwrrwk...',
      20: '........HSssssSSkwwkwwkwk...',
      21: '.........HSssss..Skkkkkk....',
    },
    hurt: { 10: '..hhhHsdsskssskkkkktttddk...', 11: '...hhHssskkksssssstdddddk...' },
  },
  headAt: HEAD_AT,
  palette: (c) => ({ e: hex(c.accent), t: ramp(c.skin)[2], d: hex(c.secondary), K: hex('#0c0a14') }),
  face: [44, 16],
  poses: POSES,
  fx: { slash, shot, burst, fang, crest },
};
