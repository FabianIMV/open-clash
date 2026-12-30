// ============================================================================
// The Rot Bear: Boldo when the forest eats instead of growing. A bear made of a
// fallen trunk, hollow, with ribs of wood and something that glows inside. Shelf
// mushrooms climb its back, wet moss hangs from it, and its claws are roots.
// ============================================================================

import type { FxArt, InverseArt, Tones } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, type PixelCanvas, type RGBA } from '../pixels';
import { ramp, RigPainter, type Bones, type Pt, type Ramp } from '../rig';

/** The rig does not paint a limb this thin: the ones of this beast are below. */
const NONE = 0.01;

interface Rot {
  bark: Ramp;
  /** Wood without bark. */
  wood: Ramp;
  moss: Ramp;
  shelf: Ramp;
  pale: Ramp;
  hole: RGBA;
  glow: RGBA;
  /** The mushrooms that give light. */
  lamp: Ramp;
  /** On the far side, with less to see. */
  far: boolean;
}

const rotOf = (c: Colors): Rot => ({
  bark: ramp(c.primary),
  wood: ramp(c.skin),
  moss: ramp(c.hair),
  shelf: ramp(c.accent),
  pale: ramp(c.metal),
  hole: hex(c.boot),
  glow: hex(c.glow),
  lamp: ramp(c.glow, 0.45, 0.7),
  far: false,
});

const farRot = (r: Rot): Rot => ({ ...r, far: true, bark: dark(r.bark), wood: dark(r.wood), moss: dark(r.moss), shelf: dark(r.shelf), pale: dark(r.pale) });

const degOf = (a: Pt, b: Pt): number => Math.atan2(-(b[1] - a[1]), b[0] - a[0]) / RAD;

/** A piece of trunk: a limb with cracks along it, and splinters where the bark ends. */
function branch(p: RigPainter, a: Pt, b: Pt, ra: number, rb: number, z: number, rot: Rot, seed: number): void {
  const c = rot.bark;
  p.limb(a, b, ra * z, rb * z, c);
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [ux, uy] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long];
  for (let i = 0; i < 5; i += rot.far ? 2 : 1) {
    const side = -0.7 + i * 0.36;
    const from = hash2(i, seed, 3) * 0.35 - 0.12;
    const color = i === 0 || i === 3 ? c[2] : c[0];
    const dot: Ramp = [color, color, color];
    for (let d = from * long; d < (from + 0.75) * long; d += Math.max(1, z * 0.7)) {
      const t = d / long;
      if (hash2(Math.floor(t * 6), i, seed) < 0.18) continue;
      const off = -(side * (ra + (rb - ra) * t) + Math.sin(t * 9 + i * 2) * 0.6) * z;
      const x = a[0] + ux * d - uy * off;
      const y = a[1] + uy * d + ux * off;
      if (z === 1) p.px(x, y, color);
      else p.ball([x, y], 0.5 * z, dot);
    }
  }
  p.end();
}

/** A shelf mushroom, always level, that comes out of the bark to the left. Rings on top, pale below. */
function shelf(p: RigPainter, at: Pt, r: number, z: number, c: Ramp, pale: Ramp): void {
  const [rx, ry] = [r * z, r * 0.62 * z];
  for (let y = Math.floor(at[1] - ry); y <= at[1] + 1.6 * z; y++) {
    for (let x = Math.floor(at[0] - rx); x <= at[0] + rx * 0.8; x++) {
      const dx = (x - at[0]) / rx;
      const dy = (y - at[1]) / ry;
      if (dy > 0) {
        if (Math.abs(dx + 0.06) < 0.9 - dy * 0.9) p.px(x, y, dy > 0.24 ? pale[0] : pale[1]);
        continue;
      }
      const d = Math.hypot(dx, dy);
      if (d > 1) continue;
      p.px(x, y, d > 0.84 ? (dy < -0.3 || dx < -0.5 ? pale[1] : pale[0]) : d > 0.6 ? c[2] : d > 0.36 ? c[1] : c[0]);
    }
  }
  p.end();
}

/** A pale mushroom that glows. */
function cap(p: RigPainter, at: Pt, deg: number, long: number, r: number, z: number, rot: Rot): void {
  const top = along(at, deg, long * z);
  p.limb(at, top, 1.1 * z, 0.9 * z, rot.pale);
  p.end();
  for (let y = Math.floor(top[1] - r * z); y <= top[1] + 0.6 * z; y++) {
    for (let x = Math.floor(top[0] - r * z); x <= top[0] + r * z; x++) {
      const d = Math.hypot(x - top[0], (y - top[1]) * 1.1) / (r * z);
      if (d <= 1) p.px(x, y, y > top[1] - 0.6 * z ? rot.lamp[0] : d > 0.5 && y < top[1] - r * 0.3 * z ? rot.lamp[2] : rot.lamp[1]);
    }
  }
  p.end();
}

/** Wet moss that hangs between two points. */
function drip(p: RigPainter, a: Pt, b: Pt, n: number, long: number, z: number, c: Ramp, sway: number): void {
  p.limb(a, b, 1.9 * z, 1.9 * z, c);
  for (let i = 0; i <= n; i++) {
    const at = lerp(a, b, i / n);
    const l = long * (0.35 + hash2(i, n, 5) * 0.75);
    p.limb(at, [at[0] - sway * l * z, at[1] + l * z], 1.5 * z, 0.5 * z, i % 3 === 1 ? [c[0], c[0], c[1]] : c);
  }
  p.end();
}

/** Claws like roots: they bend where they want. */
function roots(p: RigPainter, hand: Pt, deg: number, long: number, z: number, c: Ramp): void {
  for (const [k, bow, l] of [[46, -28, 0.8], [16, 14, 1], [-14, -20, 1.05], [-46, 22, 0.85]]) {
    const root = along(hand, deg + k, 4.6 * z);
    const mid = along(root, deg + k * 0.5 + bow, long * 0.5 * l * z);
    p.limb(root, mid, 2.1 * z, 1.5 * z, c);
    p.limb(mid, along(mid, deg + k * 0.3 - bow - 14, long * 0.55 * l * z), 1.5 * z, 0.4 * z, c);
  }
  p.end();
}

function arm(p: RigPainter, s: Pt, e: Pt, h: Pt, z: number, rot: Rot, sway: number): void {
  branch(p, s, e, 6.8, 5.4, z, rot, 1);
  branch(p, e, h, 5.4, 6.8, z, rot, 2);
  const deg = degOf(e, h);
  roots(p, h, deg, 11, z, rot.wood);
  branch(p, along(h, deg, -4 * z), along(h, deg, 2.4 * z), 6.6, 5.4, z, rot, 5);
  drip(p, along(e, 180, 5 * z), along(lerp(e, h, 0.7), 180, 5.4 * z), 4, 8, z, rot.moss, sway);
}

function leg(p: RigPainter, h: Pt, k: Pt, f: Pt, z: number, rot: Rot): void {
  branch(p, h, k, 7.8, 5.6, z, rot, 3);
  branch(p, k, [f[0], f[1] - 1 * z], 5.4, 4, z, rot, 4);
  roots(p, [f[0] - 1 * z, f[1] - 1.4 * z], -8, 7, z, rot.wood);
  branch(p, [f[0] - 2.4 * z, f[1] - 1.2 * z], [f[0] + 2.6 * z, f[1] - 0.8 * z], 3.4, 2.8, z, rot, 6);
}

/** The trunk that it is: bark outside, a hole in the side, and ribs over the hole. */
function log(p: RigPainter, b: Bones, rot: Rot, phase: number): void {
  const z = b.zoom;
  const axis = degOf(b.hip, b.neck);
  const [ux, uy] = [Math.cos(axis * RAD), -Math.sin(axis * RAD)];
  const a = along(b.hip, axis, -5 * z);
  const len = Math.hypot(b.neck[0] - a[0], b.neck[1] - a[1]);
  const m = 17 * z;
  const { bark } = rot;
  const beat = 0.74 + Math.sin(phase * 1.05) * 0.08;
  for (let y = Math.floor(Math.min(a[1], b.neck[1]) - m); y <= Math.max(a[1], b.neck[1]) + m; y++) {
    for (let x = Math.floor(Math.min(a[0], b.neck[0]) - m); x <= Math.max(a[0], b.neck[0]) + m; x++) {
      const dx = x - a[0];
      const dy = y - a[1];
      const u = (dx * ux + dy * uy) / len;
      if (u < -0.16 || u > 1.14) continue;
      // Narrow at the hips, and a hump over the shoulders. `v` goes from the back to the belly
      const side = (dy * ux - dx * uy) / z;
      if (side < -15.8 || side > 12) continue;
      const bulge = Math.sin(Math.min(1, Math.max(0, u)) * 2.5);
      const round = u < 0.1 ? Math.sqrt(1 - ((0.1 - u) / 0.26) ** 2) : u > 0.84 ? Math.sqrt(1 - ((u - 0.84) / 0.3) ** 2) : 1;
      const v = side / ((side < 0 ? 10.4 + bulge * 5.4 : 10 + bulge * 2) * round);
      if (v < -1 || v > 1) continue;
      const hole = v < -0.5 ? 2 : Math.hypot((u - 0.42) / 0.33, (v - 0.26) / 0.62);
      if (hole < 1) {
        const deep = Math.hypot((u - 0.42) / 0.2, (v - 0.3) / 0.4);
        p.px(x, y, deep < beat * 0.5 ? rot.pale[2] : deep < beat ? rot.glow : hole > 0.88 && v < 0.2 ? rot.wood[0] : rot.hole);
        continue;
      }
      // Ridges that go along it, broken here and there
      const ridge = v * 5.2 + Math.sin(u * 7 + v * 3) * 0.5 + 20;
      const crack = ridge - Math.floor(ridge) < 0.24 && hash2(Math.floor(ridge), Math.floor(u * 7), 6) > 0.22;
      p.px(x, y, hole < 1.14 ? rot.wood[1] : crack ? bark[0] : v < -0.5 ? bark[2] : v > 0.52 ? bark[0] : bark[1]);
    }
  }
  p.end();
  // The ribs
  const at = (u: number, side: number): Pt => along([a[0] + ux * len * u, a[1] + uy * len * u], axis - 90, side * z);
  for (const u of [0.24, 0.43, 0.61]) {
    p.limb(at(u, -2.5), at(u - 0.05, 4), 1.4 * z, 1.1 * z, rot.wood);
    p.limb(at(u - 0.05, 4), at(u + 0.03, 9.6), 1.1 * z, 0.6 * z, rot.wood);
    p.end();
  }
}

/** What grows on its back. */
function garden(p: RigPainter, b: Bones, rot: Rot, phase: number): void {
  const z = b.zoom;
  const axis = degOf(b.hip, b.neck);
  const on = (u: number, out: number): Pt => along(lerp(b.hip, b.neck, u), axis + 90, out * z);
  // The moss first, like a wet blanket
  for (const [u0, u1, out] of [[-0.1, 0.22, 8.6], [0.36, 0.62, 12], [0.74, 1.04, 11.4]]) p.limb(on(u0, out), on(u1, out + 0.8), 3 * z, 3.4 * z, rot.moss);
  p.end();
  for (const [u, out, r] of [[-0.06, 9, 5.4], [0.16, 11.4, 7], [0.42, 14, 9], [0.72, 15, 8.4], [1, 13.4, 6]]) shelf(p, on(u, out), r, z, rot.shelf, rot.pale);
  const sway = Math.sin(phase * 0.8) * 5;
  cap(p, on(0.3, 11), 100 + sway, 9, 2.8, z, rot);
  cap(p, on(0.94, 14), 82 + sway, 9, 3.8, z, rot);
  cap(p, on(0.86, 13), 116 - sway, 7, 2.6, z, rot);
}

function kit(c: Colors): Kit {
  const rot = rotOf(c);
  const far = farRot(rot);
  return {
    body: { legs: [9.5, 9.5], arms: [13, 13], legR: [NONE, NONE, NONE], armR: [NONE, NONE, NONE], torso: 27, waist: NONE, chest: NONE, shoulder: 6 },
    upper: rot.bark,
    fore: rot.bark,
    hand: rot.bark,
    handR: NONE,
    thigh: rot.bark,
    shin: rot.bark,
    boot: rot.bark,
    bootR: NONE,
    trunk: () => rot.bark,
    behind: (p, b, pose) => {
      arm(p, b.shoulderF, b.elbowF, b.handF, b.zoom, far, pose.wind[0] * 0.03);
      leg(p, [b.hipF[0] + 3 * b.zoom, b.hipF[1]], b.kneeF, b.footF, b.zoom, far);
    },
    over: (p, b, pose, phase) => {
      const z = b.zoom;
      log(p, b, rot, phase);
      garden(p, b, rot, phase);
      leg(p, [b.hipN[0] - 1 * z, b.hipN[1]], b.kneeN, b.footN, z, rot);
      // A beard of moss under the neck
      drip(p, along(b.neck, degOf(b.hip, b.neck) - 90, 9 * z), along(b.neck, 0, 8 * z), 5, 11, z, rot.moss, pose.wind[0] * 0.03);
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      arm(p, b.shoulderN, b.elbowN, b.handN, z, rot, pose.wind[0] * 0.03);
      // And two shelves on the shoulder
      shelf(p, [b.shoulderN[0] - 4 * z, b.shoulderN[1] + 0.5 * z], 6.4, z, rot.shelf, rot.pale);
      shelf(p, [b.shoulderN[0] - 2 * z, b.shoulderN[1] - 5 * z], 5, z, rot.shelf, rot.pale);
    },
  };
}

// --------------------------------------------------------------- the effects

const TONES: Tones = ['#fbffd8', '#d8f04a', '#8fa83a', '#7a4560', '#1f0f1e'];
const [PALE, SICK, OLIVE, PLUM, NIGHT] = TONES.map((t) => hex(t));
const ROT = rotOf({ skin: '#b98a68', hair: '#4c6b3a', primary: TONES[3], secondary: TONES[4], accent: '#b85c48', metal: '#ead9b0', boot: TONES[4], glow: TONES[1] });

/** An effect made with the brushes of the body, once for each frame. */
function drawn(frames: number, w: number, h: number, draw: (p: RigPainter, n: number) => void, line: RGBA | null = NIGHT, standing = false): FxArt {
  const made: PixelCanvas[] = [];
  return {
    frames, w, h, standing,
    at: (n, x, y) => {
      if (!made[n]) {
        const p = new RigPainter(w, h);
        draw(p, n);
        p.end();
        if (line) p.out.outline(line);
        made[n] = p.out;
      }
      const [px, py] = [Math.floor(x + w / 2), Math.floor(y + h / 2)];
      return made[n].alpha(px, py) ? made[n].get(px, py) : null;
    },
  };
}

/** Four roots that scratch: none of them goes straight. */
const slash: FxArt = {
  frames: 5,
  w: 60,
  h: 60,
  at: (n, x, y) => {
    const [from, to] = [[0, 0.42], [0, 0.86], [0.18, 1], [0.5, 1], [0.76, 1]][n];
    // Down and forward: `t` goes along the cut
    const t = (y + 27 - x * 0.12) / 54;
    if (t > from && t < to) {
      const k = (t - from) / (to - from);
      for (let i = 0; i < 4; i++) {
        const mid = -25 + i * 10 + Math.sin(t * 2.7) * 17 + (Math.abs(((t * 4 + i * 0.4) % 1) - 0.5) - 0.25) * 3.6 - i * i * 0.5;
        const th = (i === 1 || i === 2 ? 3 : 2) * Math.sin(Math.PI * Math.pow(k, 1.4));
        const off = x - mid;
        if (off < -th - 0.8 || off > th) continue;
        return off < -th ? NIGHT : off < -th * 0.3 ? OLIVE : off < th * 0.5 ? PALE : SICK;
      }
    }
    // Spores that stay in the air
    for (let i = 0; i < 9 && n > 0; i++) {
      const [sx, sy] = [-22 + hash2(i, 1, 8) * 46 + n * 1.2, -24 + hash2(i, 2, 8) * 44 + n * 2];
      const r = 1.7 - n * 0.22;
      if (Math.abs(x - sx) < r && Math.abs(y - sy) < r) return i % 3 ? SICK : PALE;
    }
    return null;
  },
};

/** A beetle with mushrooms on its back. */
const BEETLE = [
  '.......LLL................',
  '......LlllL...LL..........',
  '......ooooo..LlllL........',
  '....SSSoppo..ooooo........',
  '..SSrrrSpoSSSSop...o....o.',
  '.SrrrrRRooSrrrSSSo..o...oo',
  '.oooooooorrrrRRRRSo.oo..bo',
  '..obBbbjjobbBbjjbbSooboobo',
  '.obbbBbbbbobbbBbbbbojjbbo.',
  '.oBbbbBbbbobbbbBbbbobgkbo.',
  '..oBBbbbBbbobbbbBbobbkkbbo',
  '...ooBBBBBBBoBBBBBooobbboo',
  '.....oooooooooooooo..ooo..',
];
const LEGS = [
  ['....oo.o...oo....oo.......', '...oo..oo...oo....oo......', '...o....o....o.....oo.....'],
  ['.....oo.....oo..oo........', '....oo......o..oo.........', '....o......oo..oo.........'],
  ['....o.oo...o.....oo.......', '...oo..oo.oo......o.......', '..oo....o.o.......oo......'],
];
const BUG: Record<string, RGBA> = {
  o: NIGHT, L: PALE, l: SICK, p: hex('#ead9b0'), S: hex('#ead9b0'), r: ROT.shelf[1], R: ROT.shelf[0],
  b: PLUM, B: ROT.bark[0], j: ROT.bark[2], g: PALE, k: SICK,
};
const shot: FxArt = {
  frames: 3,
  w: 34,
  h: 28,
  at: (n, x, y) => {
    const [px, py] = [Math.floor(x + 13), Math.floor(y + 9) - (n === 1 ? 1 : 0)];
    const legs = py - BEETLE.length;
    return (legs < 0 ? BUG[BEETLE[py]?.[px]] : LEGS[n][legs]?.[px] === 'o' && ROT.wood[1]) || null;
  },
};

/** A cloud of spores: it swells, it opens in lumps, and the lumps go away. */
const burst = drawn(5, 48, 48, (p, n) => {
  const r = [8, 13.5, 17.5, 19.5, 20][n];
  const lumps = Array.from({ length: 10 }, (_, i) => {
    const at = along([24, 24], i * 137.5, r * Math.sqrt((i + 0.4) / 10) * 0.86);
    return { at, r: r * (0.3 + hash2(i, 1, 7) * 0.2) * [1.25, 1.1, 0.92, 0.66, 0.42][n] };
  });
  const layers: Array<[number, RGBA]> = [[1, NIGHT], [0.84, PLUM], [0.68, OLIVE], [0.44, SICK], [0.2, PALE]];
  layers.slice(0, n > 3 ? 3 : 5).forEach(([k, c], j) => {
    lumps.forEach((l, i) => (j < 4 || (i + n) % 3) && p.ball([l.at[0] + (1 - k) * l.r * 0.2, l.at[1] - (1 - k) * l.r * 0.45], l.r * k, [c, c, c]));
  });
  p.end();
  // Spores, each with its light
  for (let i = 0; i < 9; i++) {
    const at = along([24, 24], i * 40 + 15 + n * 7, Math.min(22, r * (0.8 + hash2(i, 3, 7) * 0.45)));
    p.px(at[0], at[1], n > 3 ? OLIVE : PALE);
    if (n < 4) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) p.px(at[0] + dx, at[1] + dy, i % 2 ? SICK : OLIVE);
    p.end(PLUM);
  }
}, null);

/** A root that comes out of the floor, by points, thinner each time. */
function root(p: RigPainter, points: Pt[], r: number, c: Ramp): void {
  const n = points.length - 1;
  for (let i = 0; i < n; i++) p.limb(points[i], points[i + 1], r * (1 - (i / n) * 0.72), i === n - 1 ? 0.5 : r * (1 - ((i + 1) / n) * 0.72), c);
  p.end();
}

/** Roots that close like a jaw, and the mushrooms that were waiting under them. */
const fang = drawn(5, 50, 70, (p, n) => {
  const up = [0.34, 0.86, 1, 0.92, 0.48][n];
  const y = (v: number) => 73 - v * up;
  const shut = [0, 1, 4, 4, 2][n];
  root(p, [[27, 74], [23, y(18)], [28, y(32)], [23, y(46)], [26, y(58)]], 4.4, dark(ROT.bark));
  for (const s of [-1, 1]) {
    const x = (d: number) => 25 + s * d;
    root(p, [[x(13), 74], [x(20), y(17)], [x(19 - shut * 0.3), y(36)], [x(12 - shut * 0.8), y(52)], [x(5 - shut * 0.7), y(s > 0 ? 64 : 60)]], 5.6, ROT.bark);
    // Thorns to the inside, of bare wood
    for (const [d, v] of [[17.5, 22], [16.5 - shut * 0.3, 33], [13.5 - shut * 0.5, 44]]) {
      p.limb([x(d), y(v)], [x(d - 10), y(v + 7)], 2.6, 0.3, ROT.wood);
      p.end();
    }
    if (n > 0) shelf(p, [x(20) + (s > 0 ? 3 : 0), y(s > 0 ? 27 : 20)], 5.6, 1, ROT.shelf, ROT.pale);
    root(p, [[x(6), 74], [x(9), y(12)], [x(5), y(24)], [x(8), y(33)]], 3.2, ROT.wood);
  }
  if (n > 0) {
    cap(p, [17, y(4)], 96, 14 * up, 4.4, 1, ROT);
    cap(p, [31, y(2)], 84, 21 * up, 5.4, 1, ROT);
    cap(p, [39, y(2)], 78, 9 * up, 3.4, 1, ROT);
  }
}, NIGHT, true);

/** Dead branches like antlers, and what hangs from them. */
const crest = drawn(4, 92, 92, (p, n) => {
  const sway = Math.sin((n / 4) * Math.PI * 2);
  for (const s of [-1, 1]) {
    const q = (x: number, y: number): Pt => [46 + s * x, y];
    // Points to the sky first, then the big branch over them
    for (const [x0, y0, x1, y1, x2, y2] of [[20, 57, 15, 42, 17, 30], [32, 48, 27, 30, 30, 15], [39, 33, 36, 17, 40, 4], [26, 54, 40, 56, 44, 47], [15, 60, 7, 48, 7, 38]]) root(p, [q(x0, y0), q(x1, y1), q(x2, y2)], 2.6, ROT.wood);
    root(p, [q(3, 80), q(12, 63), q(27, 54), q(37, 38), q(43, 22), q(42, 13)], 5, ROT.bark);
    // What hangs swings
    for (const [i, [x, y, long, r]] of [[28, 55, 13, 5], [38, 40, 17, 4.4], [17, 61, 9, 3.6]].entries()) {
      const at = q(x, y);
      const end: Pt = [at[0] + (i % 2 ? -sway : sway) * 2, at[1] + long];
      p.limb(at, end, 0.6, 0.6, [ROT.moss[1], ROT.moss[1], ROT.moss[2]]);
      p.end();
      // A cap upside up, with a drop of light under it
      cap(p, [end[0], end[1] + 1], 90, 1, r, 1, ROT);
      p.ball([end[0], end[1] + 3.2], 1.4, [SICK, PALE, PALE]);
      p.end();
    }
    drip(p, q(24, 57), q(12, 65), 4, 9, 1, ROT.moss, sway * 0.12);
    shelf(p, [46 + s * 34 + (s > 0 ? 2 : -1), 45], 6, 1, ROT.shelf, ROT.pale);
    shelf(p, [46 + s * 41 + (s > 0 ? 1 : -1), 28], 4.6, 1, ROT.shelf, ROT.pale);
  }
});

export const boldo: InverseArt = {
  colors: [
    { skin: '#b98a68', hair: '#4c6b3a', primary: '#664152', secondary: '#3a2434', accent: '#b85c48', metal: '#ead9b0', boot: '#1f0f1e', glow: '#d8f04a' },
    { skin: '#9fb0a8', hair: '#8a3f6a', primary: '#3f5a62', secondary: '#20343c', accent: '#8f6bd0', metal: '#e6e0f4', boot: '#0c1a26', glow: '#5cf0e0' },
  ],
  aura: [['#a8c02a', '#f4ffb0'], ['#2fc0b8', '#e0fff8']],
  line: ['#22081f', '#06182c'],
  tones: TONES,
  kit,
  // Broken bark with the shape of a bear, and the sapling of its head, dead
  head: {
    calm: [
      '.......d.....d............',
      '...d...dd...dd..d.........',
      '...dd...dd..d..dd.........',
      '....dd..Dd.dd.dd..........',
      '.....Dd..dddddd...........',
      '..jjj.Dd.Ddd.....jjj......',
      '.jbbbj.DdDd.eee.jbbbj.....',
      '.jbkbbeeeddeeeeebbkbb.....',
      '.bbkkbeieeeeieeeebkbb.....',
      '..bbbeeeeieeeeeieeeb......',
      '..bbeeEeeeEeeEeeeeEbb.....',
      '.bbbejjjbBEkkkEBbEbbbb....',
      '.bbBbbjjBkkkkkkkBjjkkbb...',
      '.bbBbbbBkkkGGkkkkBbkGkbjjj',
      '.bBbbbbbkkGggGkkkBbbkbbjkk',
      '.bBbbBbbkkGggGkkBbbbbbbkkk',
      '.BBbbBbbbkkGGkkBbbbbbbbbkk',
      '..BbbbBbbbkkkkBbbbbbbbbbb.',
      '..BBbbbBbbbbBbbkkkkkkkkkk.',
      '...BBbbbbBbbbkttktkttktk..',
      '....BBBbbbbBbbktkkkktkkk..',
      '.....BBBBBbbbbbkkkkkkkbb..',
      '.......BBBBBBBBbbbbbbB....',
    ],
    shout: {
      17: '..BbbbBbbbkkkkBbkkkkkkkkk.',
      18: '..BBbbbBbbbbBbkttktkttktk.',
      19: '...BBbbbbBbbbbktkkkktkkk..',
      20: '....BBBbbbbBbbkkGGggGkkk..',
      21: '.....BBBBBbbbbkkGGGGktkb..',
      22: '.......BBBBBBBbktkkttbb...',
    },
    hurt: {
      12: '.bbBbbjjBBkkkkkBBjjbbbb...',
      13: '.bbBbbbBkkkkkkkkkBkkkkbjjj',
      14: '.bBbbbbbkkkGGkkkkBbbbbbjkk',
      15: '.bBbbBbbBkkkkkkkBbbbbbbkkk',
      20: '....BBBbbbbBbbktkkkktktk..',
    },
  },
  headAt: [11, 13],
  palette: (c) => {
    const [B, bb, j] = ramp(c.primary);
    const [E, e, i] = ramp(c.hair);
    const [G] = ramp(c.glow, 0.5);
    const [D, d] = ramp(c.skin);
    return { D, d, B, b: bb, j, E, e, i, G, k: hex(c.boot), t: hex(c.metal) };
  },
  face: [30, 24],
  poses: {
    // On four legs, and it lifts the front ones only to strike
    stand: { hip: [-11, 0], lean: 50, tilt: -19, footN: [-17, 0], footF: [-1, 0], handN: [6, 25], handF: [17, 23], wind: [6, -3] },
    crouch: { hip: [-11, 6], lean: 62, tilt: -22, footN: [-18, 0], footF: [-2, 0], handN: [7, 20], handF: [17, 18], wind: [6, 0] },
    jump_up: { hip: [-6, -3], lean: 30, tilt: -14, footN: [-14, 3], footF: [0, 8], handN: [2, 20], handF: [16, 8], wind: [4, -10] },
    jump_top: { hip: [-6, -3], lean: 42, tilt: -18, footN: [-14, 8], footF: [2, 10], handN: [8, 18], handF: [20, 10], wind: [7, 0] },
    jump_fall: { hip: [-6, -2], lean: 34, tilt: -14, footN: [-14, 5], footF: [2, 7], handN: [2, 14], handF: [20, 3], wind: [5, 10] },
    dash: { hip: [-6, 2], lean: 66, tilt: -30, footN: [-22, 4], footF: [-4, 2], handN: [14, 19], handF: [23, 13], wind: [13, 1] },
    backdash: { hip: [-10, -1], lean: 32, tilt: -10, footN: [-14, 1], footF: [3, 3], handN: [10, 18], handF: [18, 10], wind: [-3, 1] },
    block: { hip: [-10, 1], lean: 34, tilt: 4, head: [-5, 2], footN: [-17, 0], footF: [0, 0], handN: [17, 8], handF: [19, 2] },
    block_low: { hip: [-10, 6], lean: 46, tilt: 4, head: [-5, 2], footN: [-17, 0], footF: [0, 0], handN: [16, 10], handF: [18, 4] },
    parry: { hip: [-8, 0], lean: 38, tilt: -18, footN: [-17, 0], footF: [2, 0], handN: [10, 14], handF: [24, -2], face: 'shout', wind: [10, 2] },
    light_a: { hip: [-10, 0], lean: 40, tilt: -12, footN: [-17, 0], footF: [0, 0], handN: [2, 22], handF: [8, 4] },
    light_c: { hip: [-4, 1], lean: 50, tilt: -20, footN: [-16, 0], footF: [6, 0], handN: [4, 24], handF: [26, 4], wind: [10, -2], arcs: [{ at: [16, 28], r: 20, from: 110, to: -30, thick: 6 }] },
    light2_c: { hip: [-3, 1], lean: 52, tilt: -22, footN: [-16, 0], footF: [7, 0], handN: [26, 6], handF: [12, 20], face: 'shout', wind: [10, -1], arcs: [{ at: [15, 28], r: 22, from: -50, to: 90, thick: 6 }] },
    low_a: { hip: [-10, 6], lean: 58, tilt: -20, footN: [-18, 0], footF: [-2, 0], handN: [6, 20], handF: [10, 12] },
    low_c: { hip: [-6, 7], lean: 66, tilt: -26, footN: [-18, 0], footF: [2, 0], handN: [6, 18], handF: [25, 15], wind: [8, 3], arcs: [{ at: [11, 7], r: 27, from: 200, to: 350, thick: 6, flat: 0.3 }] },
    // Up on two legs, and the whole trunk comes down
    heavy_a: { hip: [-8, -2], lean: 6, tilt: -14, footN: [-15, 0], footF: [2, 0], handN: [-10, -18], handF: [12, -19], face: 'shout', wind: [3, 4] },
    heavy_c: { hip: [-1, 3], lean: 58, tilt: -24, footN: [-18, 0], footF: [9, 0], handN: [23, 15], handF: [26, 8], face: 'shout', wind: [13, -6], arcs: [{ at: [9, 30], r: 35, from: 130, to: -46, thick: 12 }] },
    sweep_a: { hip: [-11, 6], lean: 52, tilt: -18, footN: [-18, 0], footF: [-2, 0], handN: [-14, 10], handF: [12, 18] },
    sweep_c: { hip: [-5, 7], lean: 68, tilt: -28, footN: [-19, 0], footF: [3, 0], handN: [24, 16], handF: [10, 18], face: 'shout', wind: [8, 6], arcs: [{ at: [6, 6], r: 38, from: 200, to: 350, thick: 10, flat: 0.26 }] },
    air_light_c: { hip: [-4, -2], lean: 46, tilt: -20, footN: [-14, 8], footF: [2, 10], handN: [6, 18], handF: [25, 9], wind: [7, 6] },
    air_heavy_a: { hip: [-5, -3], lean: 10, tilt: -14, footN: [-13, 7], footF: [3, 9], handN: [-8, -18], handF: [10, -19], face: 'shout', wind: [3, 6] },
    air_heavy_c: { hip: [-2, -1], lean: 60, tilt: -24, footN: [-17, 10], footF: [-3, 12], handN: [20, 17], handF: [25, 10], face: 'shout', wind: [8, 10], arcs: [{ at: [6, 24], r: 34, from: 110, to: -60, thick: 11 }] },
    sky_a: { hip: [-5, -5], lean: 4, tilt: -18, footN: [-12, 9], footF: [4, 12], handN: [-14, -16], handF: [16, -18], face: 'shout', wind: [3, -10] },
    sky_c: { hip: [-4, 0], lean: 74, tilt: -28, footN: [-22, 10], footF: [-12, 14], handN: [14, 21], handF: [22, 16], face: 'shout', wind: [3, 16], arcs: [{ at: [6, 12], r: 34, from: 20, to: -170, thick: 12, flat: 0.6 }] },
    power_a: { hip: [-10, 6], lean: 64, tilt: 8, head: [-3, 3], footN: [-18, 0], footF: [-1, 0], handN: [6, 20], handF: [16, 18], wind: [3, -10] },
    power_b: { hip: [-6, -2], lean: 4, tilt: -34, footN: [-16, 0], footF: [5, 0], handN: [-20, 4], handF: [22, 0], face: 'shout', wind: [2, -14] },
    throw_a: { hip: [-3, 1], lean: 44, tilt: -18, footN: [-16, 0], footF: [7, 0], handN: [22, 6], handF: [25, 0], face: 'shout' },
    throw_b: { hip: [-7, -1], lean: 6, tilt: -20, footN: [-16, 0], footF: [4, 0], handN: [12, -20], handF: [18, -18], face: 'shout' },
    throw_c: { hip: [-1, 3], lean: 60, tilt: -20, footN: [-18, 0], footF: [9, 0], handN: [22, 17], handF: [25, 11], face: 'shout', wind: [12, 4] },

    // Cloud of Spores: it fills the trunk, and opens the mouth
    special_a: { hip: [-10, -1], lean: 20, tilt: -30, footN: [-16, 0], footF: [1, 0], handN: [-6, 20], handF: [16, 16], wind: [-3, -6] },
    special_c: { hip: [-6, 1], lean: 54, tilt: -22, footN: [-18, 0], footF: [4, 0], handN: [4, 24], handF: [17, 22], face: 'shout', wind: [13, -2] },
    special_d: { hip: [-7, 1], lean: 50, tilt: -18, footN: [-18, 0], footF: [4, 0], handN: [4, 24], handF: [17, 23], face: 'shout', wind: [11, -3] },
    // Fallen Trunk: it lies down on the way, and does not stop
    skill_a: { hip: [-13, 1], lean: 40, tilt: 16, head: [-3, 2], footN: [-20, 0], footF: [-4, 1], handN: [4, 22], handF: [14, 20], wind: [3, -3] },
    skill_c: { hip: [-8, 1], lean: 82, tilt: -6, head: [-2, -3], footN: [-26, 6], footF: [-6, 0], handN: [16, 14], handF: [22, 16], face: 'shout', wind: [15, 0], arcs: [{ at: [20, 24], r: 21, from: 90, to: -70, thick: 7 }] },
    skill_d: { hip: [-8, -2], lean: 78, tilt: -2, head: [-2, -3], footN: [-12, 1], footF: [-24, 8], handN: [22, 17], handF: [12, 14], face: 'shout', wind: [15, 2], arcs: [{ at: [20, 26], r: 23, from: 90, to: -70, thick: 7 }] },
    // What the Forest Swallows: both claws into the floor, again and again
    super_a: { hip: [-7, -3], lean: 0, tilt: -28, footN: [-15, 0], footF: [4, 0], handN: [-14, -18], handF: [16, -20], face: 'shout', wind: [3, -14] },
    super_b: { hip: [-5, 6], lean: 70, tilt: -26, footN: [-20, 0], footF: [4, 0], handN: [14, 21], handF: [21, 17], face: 'shout', wind: [5, -12] },
    super_c: { hip: [-6, 2], lean: 54, tilt: -22, footN: [-19, 0], footF: [4, 0], handN: [12, 22], handF: [21, 18], face: 'shout', wind: [5, -14] },
    super_d: { hip: [-6, -2], lean: 8, tilt: -36, footN: [-17, 0], footF: [5, 0], handN: [-20, -6], handF: [22, -10], face: 'shout', wind: [4, -14] },

    hit_a: { hip: [-13, 0], lean: 24, tilt: -18, footN: [-17, 0], footF: [-1, 0], handN: [-4, 17], handF: [19, 6], face: 'hurt', wind: [-8, -2] },
    hit_b: { hip: [-14, 2], lean: 60, tilt: 14, footN: [-19, 0], footF: [-2, 0], handN: [12, 21], handF: [18, 16], face: 'hurt', wind: [-9, 4] },
    hit_low: { hip: [-12, 6], lean: 38, tilt: -16, footN: [-18, 0], footF: [-2, 0], handN: [-4, 16], handF: [17, 6], face: 'hurt' },
    stagger: { hip: [-12, -1], lean: 8, tilt: -20, footN: [-19, 0], footF: [1, 3], handN: [-18, -4], handF: [14, -14], face: 'hurt', wind: [-6, 3] },
    air_a: { hip: [-6, -4], lean: -6, spin: -20, tilt: -14, head: [-2, 5], footN: [0, 10], footF: [10, 14], handN: [-12, -10], handF: [16, -10], face: 'hurt', wind: [-4, 8] },
    air_b: { hip: [-8, 1], lean: 66, tilt: -6, footN: [-20, 9], footF: [-10, 12], handN: [8, 21], handF: [20, 10], face: 'hurt', wind: [2, 14] },
    down: { hip: [-13, 9.5], lean: 83, tilt: -20, head: [-2, -3], footN: [-26, 0], footF: [-12, 0], handN: [10, 9], handF: [22, 7], face: 'hurt', wind: [6, 2] },
    getup_a: { hip: [-12, 7], lean: 66, tilt: -20, footN: [-19, 0], footF: [-2, 0], handN: [8, 20], handF: [18, 17] },

    win_a: { hip: [-11, 1], lean: 52, tilt: 4, footN: [-17, 0], footF: [-1, 0], handN: [6, 25], handF: [16, 23], wind: [6, -5] },
    // It stands up, and one sees how big it was
    win_b: { hip: [-8, -2], lean: 4, tilt: -32, footN: [-16, 0], footF: [3, 0], handN: [-10, 18], handF: [21, -8], face: 'shout', wind: [6, -4] },
  },
  fx: { slash, shot, burst, fang, crest },
};
