// ============================================================================
// The Black Ram, the other side of Bruma: the flock turns around and leads the
// shepherd. Horns bigger than its head, a fleece of black smoke that burns
// inside like coal, the bell of the flock, cracked, and what is left of the
// robe. The skull she wore was of this one.
// ============================================================================

import { TAU, wrap, type FxArt, type InverseArt } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hex, type RGBA } from '../pixels';
import { ramp, type Bones, type FullPose, type Pt, type Ramp, type RigPainter } from '../rig';

const HEAD_AT: Pt = [10, 2];

/** Heavy curls: every one has its line, and the line is on fire. */
function curls(p: RigPainter, z: number, list: Array<[x: number, y: number, r: number]>, c: Ramp, ember: RGBA): void {
  for (const [x, y, r] of list) {
    p.ball([x, y], r * z, c);
    p.limb([x + 0.45 * r * z, y - 0.05 * r * z], [x + 0.1 * r * z, y + 0.45 * r * z], 0.6 * z, 0.6 * z, [c[0], c[0], c[0]]);
    p.limb([x + 0.1 * r * z, y + 0.45 * r * z], [x - 0.3 * r * z, y + 0.25 * r * z], 0.6 * z, 0.6 * z, [c[0], c[0], c[0]]);
    p.end(ember);
  }
}

/**
 * A horn that goes up, out and around. `at`, the middle of its spiral, is measured from the base
 * of the head and turns with it. `way` is -1 for the one that turns back, 1 for the far one.
 */
function horn(p: RigPainter, b: Bones, pose: FullPose, at: Pt, size: number, way: 1 | -1, c: Ramp, line: RGBA): void {
  const z = b.zoom;
  const a = (pose.spin + pose.tilt + pose.lean * 0.35) * RAD;
  const [cos, sin] = [Math.cos(a), Math.sin(a)];
  const N = 17;
  // From the tip to the root, so each ring covers the next one
  for (let i = N; i >= 0; i--) {
    const t = i / N;
    const w = -Math.PI / 2 + way * (t * 7.6 - 0.75);
    const r = size * (1 - t * 0.68);
    const [x, y] = [at[0] + Math.cos(w) * r, at[1] + Math.sin(w) * r];
    p.ball([b.neck[0] + (HEAD_AT[0] + x * cos - y * sin) * z, b.neck[1] + (HEAD_AT[1] + x * sin + y * cos) * z], size * 0.35 * (1 - t * 0.74) * z, c);
    p.end(line);
  }
}

/** Two toes, hard as stone. */
function hoof(p: RigPainter, elbow: Pt, hand: Pt, z: number, c: Ramp): void {
  const a = Math.atan2(-(hand[1] - elbow[1]), hand[0] - elbow[0]) / RAD;
  for (const s of [38, -38]) {
    p.limb(along(hand, a + s, 2.6 * z), along(along(hand, a + s, 2.4 * z), a, 4.6 * z), 3 * z, 1.7 * z, c);
    p.end();
  }
}

function kit(c: Colors): Kit {
  const hide = ramp(c.skin);
  const fleece = ramp(c.hair, 0.5, 0.26);
  const rag = ramp(c.primary);
  const coal = ramp(c.accent);
  const bone = ramp(c.metal);
  const brass = ramp(c.secondary);
  const nail = ramp(c.boot);
  const deep: Ramp = [fleece[0], fleece[0], fleece[1]];
  const ember = coal[0];
  return {
    body: { legs: [11, 11.5], arms: [12, 11.5], legR: [6.4, 4.4, 3.2], armR: [5.2, 4.4, 4], torso: 20, waist: 7.4, chest: 11.6, shoulder: 8.6 },
    upper: fleece,
    fore: hide,
    hand: hide,
    handR: 3.8,
    thigh: fleece,
    shin: hide,
    boot: nail,
    bootR: 3.6,
    trunk: (u, v) => (u > 0.3 && Math.abs(v - 0.3) < 0.16 && Math.floor(u * 9) % 2 ? coal : fleece),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const [x, y] = b.neck;
      // Smoke that never leaves
      for (const [k, len] of [[0, 20], [1, 26], [2, 19]]) {
        p.ribbon([x - (7 + k * 2) * z, y + (1 + k * 7) * z], [pose.wind[0] * (0.62 + k * 0.1), pose.wind[1] - 9 + k * 4], z, len, 5 - k * 0.5, deep, ph + k * 2);
        p.end(ember);
      }
      curls(p, z, [[x - 11 * z, y + 16 * z, 5.4], [x - 16 * z, y + 10 * z, 6], [x - 8 * z, y - 5 * z, 6], [x - 15 * z, y + 1 * z, 6.8]], fleece, ember);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      const [x, y] = b.neck;
      const [hx, hy] = b.hip;
      // What is left of the robe: it hangs from the hips, whichever way they are
      const [sin, cos] = [Math.sin(pose.spin * RAD), Math.cos(pose.spin * RAD)];
      const at = (dx: number, dy: number): Pt => [hx + (dx * cos - dy * sin) * z, Math.min(b.ground[1] - z, hy + (dx * sin + dy * cos) * z)];
      for (const [dx, long, k] of [[7.6, 9, 3], [-7, 15, 0], [4.4, 16, 2], [-3.4, 11, 1], [0.6, 18, 4]]) {
        const low = at(dx * 1.25 - pose.wind[0] * 0.3 + Math.sin(ph + k) * 0.8, long);
        p.limb(at(dx, -1), lerp(at(dx, 0), low, 0.6), 3.4 * z, 3.3 * z, k % 2 ? dark(rag) : rag);
        p.limb(lerp(at(dx, 0), low, 0.6), low, 3.3 * z, 0.6 * z, k % 2 ? dark(rag) : rag);
        p.end();
      }
      p.limb(at(-7, -2.4), at(7.4, -1.8), 1.5 * z, 1.5 * z, brass);
      p.end();
      // The far shoulder, and the chest
      const [fx, fy] = b.shoulderF;
      curls(p, z, [[fx + 4 * z, fy + 3 * z, 5.2], [fx + 2.6 * z, fy - 2.6 * z, 5]], deep, ember);
      curls(p, z, [[x - 4 * z, y + 13.6 * z, 4.6], [x + 4 * z, y + 13 * z, 4.8], [x + 9 * z, y + 8.6 * z, 4.8], [x + 1 * z, y + 7 * z, 5.4]], fleece, ember);
      horn(p, b, pose, [6, -18], 9.5, 1, dark(bone), dark(nail)[0]);
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      hoof(p, b.elbowF, b.handF, z, dark(nail));
      // The bell of the flock, cracked, at its throat
      const at: Pt = [b.neck[0] + 6.4 * z, b.neck[1] + 7 * z];
      p.limb(at, [at[0], at[1] + 3 * z], 1.8 * z, 3.4 * z, brass);
      p.limb([at[0] - 3 * z, at[1] + 5.2 * z], [at[0] + 3 * z, at[1] + 5.2 * z], 1.2 * z, 1.2 * z, brass);
      p.end();
      p.limb([at[0] + 0.8 * z, at[1] + 0.6 * z], [at[0] - 0.4 * z, at[1] + 2.6 * z], 0.5 * z, 0.5 * z, coal);
      p.limb([at[0] - 0.4 * z, at[1] + 2.6 * z], [at[0] + 1 * z, at[1] + 5 * z], 0.5 * z, 0.5 * z, coal);
      p.end(brass[0]);
      horn(p, b, pose, [-13, -9.5], 13.5, -1, bone, nail[0]);
    },
    front: (p, b) => {
      const z = b.zoom;
      const [x, y] = b.shoulderN;
      curls(p, z, [[x - 7 * z, y + 8 * z, 5.6], [x + 2 * z, y + 8 * z, 5.2], [x - 8 * z, y - 0.8 * z, 6.6], [x + 1 * z, y + 0.2 * z, 6]], fleece, ember);
      // A cuff of wool, and the hoof
      const cuff = lerp(b.elbowN, b.handN, 0.42);
      curls(p, z, [[cuff[0], cuff[1], 5]], fleece, ember);
      hoof(p, b.elbowN, b.handN, z, nail);
    },
  };
}

const HEAD: InverseArt['head'] = {
  calm: [
    '......hhhhhhh...........',
    '....hhihhiihhh..........',
    '...hihhihhhhhhhh........',
    '..hihhhhhhhhhhttttt.....',
    '..hhhhhhhhhttttttttttt..',
    '.hhhhhhhhssstttttttttttt',
    '.hhhhhhkkkksssssssssssst',
    '.hhhhhhskkkkksssssssssss',
    '.hhhhhhskgwgksssssssSkkS',
    '.hhhhhhsskggksssssssSkkS',
    '..hhhhhssskksssssssssSSs',
    '..hhhhhSsssssssssssssSss',
    '...hhhhSSssssSSSSkkkkkk.',
    '...hhhhhSSSsssssssssssS.',
    '....hhhhhSSSSssssssssS..',
    '.....hhhhhhSSSSSSSSS....',
    '......hhhhhhhh..........',
  ],
  shout: {
    8: '.hhhhhhsgwwwgsssssssSkkS',
    11: '..hhhhhSssssssSSkkkkkkks',
    12: '...hhhhSSssssSkwawawaw..',
    13: '...hhhhhSSSsskggaaaak...',
    14: '....hhhhhSSSSskaaaakw...',
    15: '.....hhhhhhSSSSskkksss..',
    16: '......hhhhhhhh..SSSSS...',
  },
  hurt: {
    8: '.hhhhhhskkkkksssssssSkkS',
    9: '.hhhhhhssaaakssssssssskS',
    12: '...hhhhSSssssSSkwkwkwkw.',
  },
};

const palette = (c: Colors): Record<string, RGBA> => {
  const fleece = ramp(c.hair, 0.5, 0.26);
  return { t: ramp(c.skin)[2], h: fleece[1], i: fleece[2], H: fleece[0], k: hex('#0d0a12') };
};

// ------------------------------------------------------------- its effects

const TONES: InverseArt['tones'] = ['#fff2c4', '#ffb03c', '#ff5a24', '#8c2018', '#1d1522'];
const [CORE, GOLD, FIRE, BLOOD, NIGHT] = TONES.map((k) => hex(k));
const SMOKE = hex('#463a4c');
const BONE = [hex('#f3e2b8'), hex('#c9b084'), hex('#8a7058')];
const far = (x: number, y: number) => Math.sqrt(x * x + y * y);

/** Two furrows, one from each horn. */
const slash: FxArt = {
  frames: 5,
  w: 64,
  h: 88,
  at: (n, x, y) => {
    const a = Math.atan2(y, x + 27);
    const p = (a + 1.12) / 2.24;
    const head = (n + 1.7) / 4;
    const tail = Math.max(0, (n - 1.4) / 3);
    if (p < tail || p > Math.min(1, head)) return null;
    const d = far(x + 27, y);
    for (const [r, w] of [[48, 4.4], [34, 3.2]]) {
      // Thick where the horn is now, and nothing where it began
      const thick = w * Math.sin(Math.PI * Math.min(1, p * 0.9 + 0.06)) * (1 - n * 0.09);
      const off = Math.abs(d - r - Math.sin(p * 9) * 1.2);
      if (off < thick) return off < thick * 0.3 ? CORE : off < thick * 0.58 ? GOLD : off < thick * 0.82 ? FIRE : BLOOD;
    }
    // Sparks that jump out of it
    return Math.abs(d - 41 - n * 2) < 1.2 && wrap(a * 9 + n, 1) < 0.16 ? GOLD : null;
  },
};

/** A light of the bog. It has a face, and it is not happy to have been woken up. */
const shot: FxArt = {
  frames: 4,
  w: 40,
  h: 32,
  at: (n, x, y) => {
    const t = (n / 4) * TAU;
    const [hx, hy] = [x - 8, y - 2];
    for (const ex of [-1.6, 4.2]) {
      const e = far((hx - ex) * 1.1, hy + 1);
      if (e < 2.1) return e < 0.8 ? FIRE : NIGHT;
    }
    if (far(hx - 1.6, (hy - 4.4) * 0.9) < 1.7) return NIGHT;
    const a = Math.atan2(hy, hx);
    // Round ahead; behind and above, tongues that move
    const back = Math.max(0, -Math.cos(a + 0.5));
    const edge = 9.6 + back * (4 + Math.sin(a * 7 + t) * 3.4) + Math.sin(a * 4 - t) * 0.5;
    const d = far(hx, hy) / edge;
    if (d < 1) return d < 0.6 ? CORE : d < 0.78 ? GOLD : d < 0.92 ? FIRE : BLOOD;
    // The drops it loses
    for (const [k, r] of [[0, 2.8], [1, 2], [2, 1.3]]) {
      const e = far(x + 8 + k * 5 + (n % 2), y - 1 - Math.sin(t + k * 1.7) * 3.4);
      if (e < r) return e < r * 0.5 ? GOLD : FIRE;
    }
    return null;
  },
};

/** Round pieces of coal, the first one in front, with the fire between them. */
function coals(x: number, y: number, list: Array<[number, number, number]>, seam: RGBA, edge: RGBA): RGBA | null {
  for (let i = 0; i < list.length; i++) {
    const q = list[i];
    const r = q[2];
    const dx = x - q[0];
    if (dx > r || dx < -r) continue;
    const dy = y - q[1];
    const d = dx * dx + dy * dy;
    if (d > r * r) continue;
    if (d > (r - 1.2) * (r - 1.2)) {
      for (let k = i + 1; k < list.length; k++) if (far(x - list[k][0], y - list[k][1]) < list[k][2] - 0.6) return seam;
      return edge;
    }
    return dx * 0.45 - dy * 0.9 > r * 0.32 ? SMOKE : NIGHT;
  }
  return null;
}

/** Black smoke, with the fire still inside. Worked out once for every frame. */
const PUFFS = [0, 1, 2, 3, 4].map((n) =>
  Array.from({ length: 11 }, (_, i): [number, number, number] => {
    const a = i * 2.4 + n * 0.14;
    const r = (3 + n * 3.5) * (i % 3 === 2 ? 0.45 : 1);
    return [Math.cos(a) * r, Math.sin(a) * r - n, [8, 8.6, 8, 6, 3.6][n] * (i % 2 ? 1 : 0.76)];
  })
);
const burst: FxArt = {
  frames: 5,
  w: 50,
  h: 50,
  at: (n, x, y) => {
    const d = far(x, y);
    if (n < 2 && d < 7.5 - n * 2.5) return d < 5 - n * 2 ? CORE : GOLD;
    return coals(x, y, PUFFS[n], n < 2 ? GOLD : FIRE, n < 3 ? FIRE : BLOOD);
  },
};

/** Two horns that come out of the bog and close. */
const fang: FxArt = {
  frames: 5,
  w: 52,
  h: 70,
  standing: true,
  at: (n, x, y) => {
    const v = (35 - y) / 66 + [0.62, 0.2, 0, 0.03, 0.5][n];
    const u = Math.abs(x);
    if (v < 1) {
      const middle = 9 + Math.sin(v * 2.9) * 10 - v * v * 9;
      const w = 7.4 * Math.pow(1 - v, 0.7);
      const k = (u - middle) / w;
      if (Math.abs(k) < 1) {
        if (Math.abs(k) > 1 - 1.3 / w) return NIGHT;
        const ring = wrap(v * 11 + k * k * 0.5, 1);
        return ring < 0.2 ? BONE[2] : k * Math.sign(x) > 0.25 ? BONE[0] : k * Math.sign(x) < -0.4 ? BONE[2] : BONE[1];
      }
    }
    // Mud and coals around the hole
    const floor = 35 - y;
    const jump = 5 + Math.sin(x * 0.9 + n * 1.7) * 3 - u * 0.12;
    return u < 24 && floor < jump ? (floor > jump - 1.6 ? FIRE : floor > jump - 3 ? BLOOD : NIGHT) : null;
  },
};

/** The horns of the clouds of Bruma, burnt, and the other way around: these ones go up. */
const HORNS = [0, 1, 2, 3].map((n) =>
  Array.from({ length: 15 }, (_, i): [number, number, number] => {
    const t = (i + n / 4) / 15;
    const a = 2.5 - t * 6.7;
    const r = 25 * (1 - t * 0.62);
    return [26 + Math.cos(a) * r, 1 + Math.sin(a) * r * 1.06, 10.4 * (1 - t * 0.74)];
  }).reverse()
);
const crest: FxArt = {
  frames: 4,
  w: 118,
  h: 96,
  at: (n, x, y) => {
    const u = Math.abs(x);
    const own = coals(u, y, HORNS[n], GOLD, BLOOD);
    if (own) return own;
    // The bell that cracked, between them, and its fire
    const v = (y + 38) / 22;
    if (u < 15 && v > 0 && v < 1) {
      const w = 12 * (Math.sqrt(Math.min(1, v * 2.6)) * 0.66 + v * v * 0.34);
      if (u < w) {
        const crack = Math.abs(x - Math.sin(y * 0.9) * 2) < 1.4 - v * 0.4 + (n % 2) * 0.5;
        return u > w - 1.3 || v > 0.93 ? BLOOD : crack ? CORE : v > 0.76 ? FIRE : x > 1 ? GOLD : FIRE;
      }
    }
    return null;
  },
};

export const bruma: InverseArt = {
  colors: [
    { skin: '#5a4a58', hair: '#2f2b3a', primary: '#7d90ac', secondary: '#c8923c', accent: '#ff5a24', metal: '#dcc69a', boot: '#8d7b68', glow: '#ffc04a' },
    { skin: '#5d5a44', hair: '#33402f', primary: '#8a6442', secondary: '#a8a878', accent: '#35e88a', metal: '#e9e6d2', boot: '#75806a', glow: '#c0ffc8' },
  ],
  aura: [['#ff5a24', '#ffd27a'], ['#22d888', '#d8ffd0']],
  line: ['#7a1c12', '#0b5e40'],
  tones: TONES,
  kit,
  head: HEAD,
  headAt: HEAD_AT,
  palette,
  face: [36, 40],
  poses: {
    stand: { hip: [-3, 2], lean: 15, tilt: -4, footN: [-13, 0], footF: [9, 0], handN: [3, 17], handF: [17, 12], wind: [8, -3] },
    crouch: { hip: [-3, 11], lean: 30, tilt: -10, footN: [-14, 0], footF: [9, 0], handN: [5, 16], handF: [18, 13] },
    block: { hip: [-5, 4], lean: 14, tilt: 26, footN: [-14, 0], footF: [7, 0], handN: [12, 6], handF: [16, 2] },
    block_low: { hip: [-4, 11], lean: 24, tilt: 22, footN: [-14, 0], footF: [8, 0], handN: [12, 10], handF: [17, 6] },
    // It gives with the horns before it gives with the hands
    light_c: { hip: [5, 4], lean: 34, tilt: 16, footF: [14, 0], footN: [-12, 0], handN: [0, 14], handF: [12, 13], wind: [12, -2], arcs: [{ at: [18, 34], r: 20, from: 110, to: -30, thick: 5 }] },
    light2_c: { hip: [6, 3], lean: 24, tilt: -28, footF: [14, 0], footN: [-12, 0], handN: [2, 15], handF: [14, 12], face: 'shout', wind: [12, 1], arcs: [{ at: [16, 36], r: 22, from: -40, to: 100, thick: 6 }] },
    heavy_a: { hip: [-6, 1], lean: -6, tilt: -20, footN: [-15, 0], footF: [6, 4], handN: [-12, -4], handF: [12, -8], face: 'shout', wind: [3, -6] },
    heavy_c: { hip: [7, 7], lean: 46, tilt: 8, footF: [16, 0], footN: [-15, 0], handN: [19, 12], handF: [19, 8], face: 'shout', wind: [15, 0], arcs: [{ at: [10, 32], r: 34, from: 128, to: -46, thick: 10 }] },
    // Scrapes the floor, and goes head first
    special_a: { hip: [-7, 6], lean: 36, tilt: 24, footN: [-13, 3], footF: [4, 0], handN: [2, 16], handF: [12, 15], wind: [2, -4] },
    special_c: { hip: [6, 7], lean: 58, tilt: 16, footN: [-19, 5], footF: [14, 0], handN: [-6, 13], handF: [6, 15], wind: [16, 0], arcs: [{ at: [22, 28], r: 23, from: 96, to: -70, thick: 7 }] },
    special_d: { hip: [6, 5], lean: 54, tilt: 18, footN: [9, 2], footF: [-15, 7], handN: [8, 15], handF: [-4, 13], wind: [16, 2], arcs: [{ at: [22, 28], r: 25, from: 96, to: -70, thick: 7 }] },
    skill_a: { hip: [-4, 6], lean: 32, tilt: 20, footN: [-14, 0], footF: [7, 0], handN: [6, 14], handF: [16, 12], wind: [2, -6] },
    skill_c: { hip: [1, 2], lean: 6, tilt: -26, footF: [12, 0], footN: [-14, 0], handN: [-14, 2], handF: [20, -2], face: 'shout', wind: [12, -5] },
    skill_d: { hip: [1, 3], lean: 9, tilt: -20, footF: [12, 0], footN: [-14, 0], handN: [-13, 6], handF: [20, 4], face: 'shout', wind: [12, -1] },
    super_b: { hip: [8, 6], lean: 46, tilt: 18, footF: [17, 0], footN: [-17, 2], handN: [19, 11], handF: [-4, 8], face: 'shout', wind: [16, 0], arcs: [{ at: [12, 30], r: 34, from: 150, to: -50, thick: 9 }, { at: [10, 28], r: 27, from: 120, to: -60, thick: 5 }] },
    super_c: { hip: [8, 3], lean: 22, tilt: -26, footF: [16, 0], footN: [-15, 0], handN: [-6, 8], handF: [20, 0], face: 'shout', wind: [16, 3], arcs: [{ at: [12, 30], r: 34, from: -70, to: 118, thick: 9 }, { at: [10, 28], r: 27, from: -80, to: 90, thick: 5 }] },
    super_d: { hip: [9, 8], lean: 58, tilt: 14, footF: [18, 0], footN: [-16, 0], handN: [16, 15], handF: [18, 12], face: 'shout', wind: [17, -3], arcs: [{ at: [10, 28], r: 41, from: 170, to: -58, thick: 14 }] },
    air_a: { hip: [0, 6], spin: -46, lean: -4, footN: [2, -6], footF: [12, 0], handN: [8, 4], handF: [14, -6], face: 'hurt', wind: [-4, -6] },
    air_b: { hip: [0, 1], spin: -84, lean: -4, footN: [2, -9], footF: [9, -4], handN: [6, -8], handF: [13, 4], face: 'hurt', wind: [0, -8] },
    down: { hip: [2, 11.5], spin: -78, lean: 6, tilt: 24, footN: [4, -18], footF: [0, -16], handN: [-6, 14], handF: [12, 12], face: 'hurt', wind: [2, 6] },
    // It rings the bell of a throat that nobody holds any more
    win_b: { hip: [-2, 0], lean: -2, tilt: -34, footN: [-13, 0], footF: [11, 0], handN: [-13, 9], handF: [17, 9], face: 'shout', wind: [8, -6] },
  },
  fx: { slash, shot, burst, fang, crest },
};
