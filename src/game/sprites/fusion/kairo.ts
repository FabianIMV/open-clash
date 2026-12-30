// ============================================================================
// The two fusions of Kairo.
//
// Storm Vulture (the inverse form commands): the Hollow Vulture swallowed a
// storm. Light shows between its ribs, a thunderhead grows on its back, bolts
// run along its neck and its wings, and the headband of the monk burns on it.
//
// Monk of Black Wings (the awakened form commands): the monk with white hair,
// in vermilion, with two great black wings on his back, talons for hands, half
// a beak for a mask, and his own storm turning around him.
// ============================================================================

import { clamp, TAU, wrap, type Book, type FusionArt, type FxArt, type Tones } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, type RGBA } from '../pixels';
import { ramp, type Bones, type FullPose, type Pose, type Pt, type Ramp, type RigPainter } from '../rig';

const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;

// ------------------------------------------------------------ on the body

/** The floor stops whatever hangs. */
const above = (q: Pt, floor: number): Pt => [q[0], Math.min(q[1], floor)];

/** A feather with a shaft of another color. It never goes under the floor. */
function plume(p: RigPainter, root: Pt, deg: number, long: number, r: number, z: number, floor: number, c: Ramp, shaft?: Ramp): void {
  const mid = above(along(root, deg, long * 0.62 * z), floor);
  const tip = above(along(root, deg + 7, long * z), floor);
  p.limb(root, mid, r * 0.6 * z, r * z, c);
  p.limb(mid, tip, r * z, 0.5 * z, c);
  if (shaft) p.limb(root, lerp(mid, tip, 0.35), 0.75 * z, 0.6 * z, shaft);
  p.end();
}

/** A zigzag of light that ends in a point. */
function spark(p: RigPainter, from: Pt, deg: number, long: number, r: number, z: number, floor: number, c: Ramp): void {
  let last = from;
  for (let i = 0; i < 3; i++) {
    const next = above(along(last, deg + (i % 2 ? -44 : 26), (long * (i === 1 ? 0.3 : 0.45)) * z), floor);
    p.limb(last, next, r * (1 - i * 0.22) * z, r * (i === 2 ? 0.3 : 0.78 - i * 0.22) * z, c);
    last = next;
  }
}

/** A line of light that shakes between two points. */
function current(p: RigPainter, pts: Pt[], z: number, shake: number, ph: number, c: Ramp): void {
  let last = pts[0];
  for (let i = 1; i < pts.length; i++) {
    const a = angle(pts[i - 1], pts[i]) + 90;
    const next = i === pts.length - 1 ? pts[i] : along(pts[i], a, (i % 2 ? shake : -shake) * (0.7 + 0.3 * Math.sin(ph * 2 + i)) * z);
    p.limb(last, next, 0.8 * z, 0.8 * z, c);
    last = next;
  }
}

/** Three hooked talons and the one behind, at the end of an arm. */
function talons(p: RigPainter, elbow: Pt, hand: Pt, z: number, long: number, skin: Ramp, nail: Ramp): void {
  const a = angle(elbow, hand);
  p.ball(hand, 2.6 * z, skin);
  p.end();
  for (const [s, k] of [[118, 0.7], [-40, 0.9], [-4, 1.1], [32, 1]]) {
    const knuckle = along(hand, a + s, 3.6 * z);
    p.limb(hand, knuckle, 1.7 * z, 1.5 * z, skin);
    p.limb(knuckle, along(knuckle, a + s * 0.5 - 14, long * k * z), 1.4 * z, 0.4 * z, nail);
  }
  p.end();
}

/** A cloud: the same puffs again, smaller and nearer to the light. Only the first `lit` get the sun. */
function billow(p: RigPainter, puffs: Array<[at: Pt, r: number]>, lit: number, z: number, floor: number, c: Ramp): void {
  for (const [i, k, up] of [[0, 1, 0], [1, 0.86, 0.22], [2, 0.66, 0.46]]) {
    for (const [[x, y], r] of i < 2 ? puffs : puffs.slice(0, lit)) p.ball([x + r * up * 0.2 * z, Math.min(y, floor - r * z) - r * up * z], r * k * z, [c[i], c[i], c[i]]);
  }
  p.end();
}

/** Where a point of the head is, for a head that goes at `at` from the neck. */
function onHead(b: Bones, pose: FullPose, at: Pt, x: number, y: number): Pt {
  const a = (pose.spin + pose.tilt + pose.lean * 0.35) * RAD;
  return [b.neck[0] + (at[0] + x * Math.cos(a) - y * Math.sin(a)) * b.zoom, b.neck[1] + (at[1] + x * Math.sin(a) + y * Math.cos(a)) * b.zoom];
}

// ----------------------------------------------------- pieces of the effects

/** Edge, shade, color and light. */
type Ink = [RGBA, RGBA, RGBA, RGBA];
const ink = (...c: string[]): Ink => c.map((k) => hex(k)) as Ink;

/** A piece of a drawing, and the box out of which there is nothing of it. */
interface Shape {
  box: [number, number, number, number];
  at: (x: number, y: number) => RGBA | null;
}

const around = (pts: Pt[], m: number): Shape['box'] => [Math.min(...pts.map((q) => q[0])) - m, Math.min(...pts.map((q) => q[1])) - m, Math.max(...pts.map((q) => q[0])) + m, Math.max(...pts.map((q) => q[1])) + m];

/** How far from a segment, squared: this runs for every pixel. */
function near(x: number, y: number, a: Pt, b: Pt): number {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  const [ox, oy] = [x - a[0] - dx * t, y - a[1] - dy * t];
  return ox * ox + oy * oy;
}

/** A drawing made of pieces, the first one on top. They are built once for each frame. */
function stack(frames: number, w: number, h: number, build: (n: number) => Shape[], standing = false): FxArt {
  const made: Shape[][] = [];
  return {
    frames, w, h, standing,
    at: (n, x, y) => {
      if (Math.abs(x) > w / 2 - 2 || Math.abs(y) > h / 2 - 2) return null;
      for (const { box, at } of (made[n] ??= build(n))) {
        const c = x < box[0] || y < box[1] || x > box[2] || y > box[3] ? null : at(x, y);
        if (c) return c;
      }
      return null;
    },
  };
}

function bone(a: Pt, b: Pt, ra: number, rb: number, c: Ink): Shape {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const l2 = dx * dx + dy * dy || 1;
  return {
    box: around([a, b], Math.max(ra, rb)),
    at: (x, y) => {
      const t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / l2, 0, 1);
      const [ox, oy] = [x - a[0] - dx * t, y - a[1] - dy * t];
      const r = ra + (rb - ra) * t;
      const d2 = ox * ox + oy * oy;
      if (d2 > r * r) return null;
      if (d2 > (r - 1.2) * (r - 1.2)) return c[0];
      const lit = (ox * 0.45 - oy * 0.9) / r;
      return lit > 0.32 ? c[3] : lit < -0.24 ? c[1] : c[2];
    },
  };
}

/** A feather, from its quill to its tip, with a bite in the vane and the shaft in the light. */
function quill(root: Pt, deg: number, long: number, half: number, c: Ink, shaft: RGBA, bend = 0): Shape {
  const [cos, sin] = [Math.cos(deg * RAD), Math.sin(deg * RAD)];
  const up = sin * 0.45 - cos * 0.9 > 0 ? 1 : -1;
  return {
    box: around([root, along(root, deg, long)], half + Math.abs(bend)),
    at: (x, y) => {
      const [dx, dy] = [x - root[0], y - root[1]];
      const u = (dx * cos - dy * sin) / long;
      if (u < 0 || u > 1) return null;
      const v = dx * sin + dy * cos - bend * u * u;
      const s = Math.abs(v);
      if (s > half) return null;
      const wide = half * (u < 0.16 ? 0.22 : Math.min(1, 0.3 + (u - 0.16) * 4) * Math.pow(1 - u, 0.55)) - (v * up < 0 && Math.abs(u - 0.56) < 0.035 ? half * 0.4 : 0);
      if (s > wide) return null;
      if (s < 0.62 && u < 0.86) return shaft;
      if (s > wide - 1.1) return c[0];
      if (v * up > 0) return s > wide * 0.45 ? c[3] : c[2];
      return wrap((u * long + s) * 0.2, 1) < 0.3 ? c[2] : c[1];
    },
  };
}

/** Puffs of a cloud that are only one thing. */
function cloud(puffs: Array<[number, number, number]>, c: Ink): Shape {
  return {
    box: [Math.min(...puffs.map((q) => q[0] - q[2])), Math.min(...puffs.map((q) => q[1] - q[2])), Math.max(...puffs.map((q) => q[0] + q[2])), Math.max(...puffs.map((q) => q[1] + q[2]))],
    at: (x, y) => {
      let deep = 0;
      let tone = 1;
      for (const [cx, cy, r] of puffs) {
        const [ox, oy] = [x - cx, y - cy];
        const d2 = ox * ox + oy * oy;
        if (d2 > r * r * 1.4) continue;
        deep = Math.max(deep, r - Math.sqrt(d2));
        // The light, by smaller puffs that are higher
        if ((ox - r * 0.12) ** 2 + (oy + r * 0.52) ** 2 < (r * 0.62) ** 2) tone = 3;
        else if (tone < 2 && (ox - r * 0.08) ** 2 + (oy + r * 0.2) ** 2 < (r * 0.84) ** 2) tone = 2;
      }
      return deep <= 0 ? null : deep < 1.2 ? c[0] : c[tone];
    },
  };
}

/** A lock of hair, or a tongue of fire: it goes through some points, each with its thickness. */
function lock(pts: Array<[number, number, number]>, c: Ink): Shape {
  const m = Math.max(...pts.map((q) => q[2]));
  return {
    box: around(pts.map((q) => [q[0], q[1]]), m),
    at: (x, y) => {
      let deep = 0;
      let lit = 0;
      for (let i = 1; i < pts.length; i++) {
        const [[ax, ay, ar], [bx, by, br]] = [pts[i - 1], pts[i]];
        const [dx, dy] = [bx - ax, by - ay];
        const t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy), 0, 1);
        const [ox, oy] = [x - ax - dx * t, y - ay - dy * t];
        const r = ar + (br - ar) * t;
        const d2 = ox * ox + oy * oy;
        const d = d2 > r * r ? 0 : r - Math.sqrt(d2);
        if (d > deep) [deep, lit] = [d, (ox * 0.45 - oy * 0.9) / r];
      }
      return deep <= 0 ? null : deep < 1.1 ? c[0] : lit > 0.3 ? c[3] : lit < -0.3 ? c[1] : c[2];
    },
  };
}

/** A lock from a root, that bends on its way. */
const strand = (x: number, y: number, deg: number, long: number, r: number, bend: number, c: Ink): Shape => {
  const [a, b] = [along([x, y], deg, long * 0.4), along(along([x, y], deg, long * 0.4), deg + bend, long * 0.32)];
  return lock([[x, y, r], [...a, r * 0.86], [...b, r * 0.5], [...along(b, deg + bend * 2.2, long * 0.3), 0.7]], c);
};

/** How long a feather can be without leaving a canvas. */
const fit = (root: Pt, deg: number, long: number, w: number, h: number): number => {
  const [cos, sin] = [Math.cos(deg * RAD), Math.sin(deg * RAD)];
  return Math.min(long, (w / 2 - 4 - Math.sign(cos) * root[0]) / Math.max(0.01, Math.abs(cos)), (h / 2 - 4 + Math.sign(sin) * root[1]) / Math.max(0.01, Math.abs(sin)));
};

/** A shape by its corners. `paint` gets how far from the edge the pixel is. */
function poly(pts: Pt[], paint: (x: number, y: number, deep: number) => RGBA | null): Shape {
  return {
    box: around(pts, 0),
    at: (x, y) => {
      let inside = false;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const [[ax, ay], [bx, by]] = [pts[i], pts[j]];
        if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
      }
      if (!inside) return null;
      let deep = near(x, y, pts[0], pts[pts.length - 1]);
      for (let i = 1; i < pts.length; i++) deep = Math.min(deep, near(x, y, pts[i - 1], pts[i]));
      return paint(x, y, Math.sqrt(deep));
    },
  };
}

/** A lightning bolt through some points, thinner towards its end, or towards both. */
function bolt(pts: Pt[], r: number, core: RGBA, glow: RGBA, edge: RGBA, both = false): Shape {
  return {
    box: around(pts, r),
    at: (x, y) => {
      let best = 9;
      for (let i = 1; i < pts.length; i++) {
        const d = near(x, y, pts[i - 1], pts[i]);
        if (d < r * r) best = Math.min(best, Math.sqrt(d) / (r * (both ? 0.45 + 0.55 * Math.sin(((i - 0.5) / (pts.length - 1)) * Math.PI) : 1 - ((i - 1) / pts.length) * 0.6)));
      }
      return best > 1 ? null : best < 0.36 ? core : best < 0.72 ? glow : edge;
    },
  };
}

/** Points of a bolt between two places. */
const jagged = (a: Pt, b: Pt, k: number, wide: number, seed: number): Pt[] =>
  Array.from({ length: k + 1 }, (_, i) => {
    const q = lerp(a, b, i / k);
    return i % k ? along(q, angle(a, b) + 90, (i % 2 ? 1 : -1) * wide * (0.5 + hash2(i, seed, 7) * 0.5)) : q;
  });

// ============================================================ Storm Vulture

const STORM: Tones = ['#ffffff', '#b4fff2', '#2fe0cd', '#5b6a9a', '#151a3a'];
const [W, MINT, TEAL, SLATE, DEEP] = STORM.map((t) => hex(t)) as [RGBA, RGBA, RGBA, RGBA, RGBA];
const GOLD = hex('#ffd34a');
const EMBER = hex('#ff8a2a');
const NIMBUS = ink('#151a3a', '#39456f', '#66779f', '#b9cbe0');
const PINION = ink('#10132c', '#262d55', '#3c4a7d', '#7287b8');
const VULTURE_AT: Pt = [17, -9];

function vultureKit(c: Colors, lead: Kit): Kit {
  const skin = ramp(c.skin);
  const cloth = ramp(c.hair);
  const puff: Ramp = [mix(hex(c.secondary), hex(c.hair), 0.62), hex(c.secondary), mix(hex(c.secondary), W, 0.66)];
  const nail = ramp(c.metal);
  const glow = hex(c.glow);
  const light: Ramp = [glow, mix(glow, W, 0.35), W];
  const fire: Ramp = [mix(hex(c.accent), hex('#ff5a1f'), 0.6), hex(c.accent), mix(hex(c.accent), W, 0.7)];
  const line = mix(glow, DEEP, 0.72);

  /** An arm that is a wing: primaries of storm with a lit shaft, and cloud over the shoulder. The far one is already there, and only gets the light. */
  const wing = (p: RigPainter, b: Bones, pose: FullPose, s: Pt, e: Pt, h: Pt, far: boolean) => {
    const f = far ? dark : (r: Ramp) => r;
    const z = b.zoom;
    const a = angle(e, h);
    const out = h[0] > s[0] + 5 * z && h[1] < s[1] - 6 * z ? -1.6 : 0.6;
    const low = (deg: number) => Math.sin(deg * RAD) + Math.cos(deg * RAD) * out;
    const side = low(a - 90) < low(a + 90) ? -1 : 1;
    const drift = clamp(pose.wind[1] * 0.5, -8, 8);
    for (let i = far ? 2 : 0; i < (far ? 5 : 6); i++) {
      const t = i / 5;
      if (!far) plume(p, lerp(e, h, t * 0.95 - 0.1), a + side * (128 - t * 84) + drift, 14 + t * 11 - (i % 2) * 2, 3, z, b.ground[1], cloth, i % 2 ? undefined : light);
      else {
        const root = lerp(e, h, i * 0.22);
        p.limb(root, above(along(root, a + side * (120 - i * 15.5) + drift, (11 + i) * z), b.ground[1]), 0.8 * z, 0.6 * z, [line, glow, glow]);
      }
    }
    p.end(line);
    billow(p, (far ? [[0.5, 4.6]] : [[0.1, 5], [0.58, 4.6], [1, 3.6]]).map(([k, r]) => [along(lerp(s, e, k), a + side * 96, 1.8 * z), r]), 1, z, b.ground[1], f(puff));
    p.limb(e, h, 2.1 * z, 1.7 * z, f(skin));
    p.end();
    if (!far) {
      current(p, [e, lerp(e, h, 0.35), lerp(e, h, 0.7), h], z, 1.6, pose.wind[1], light);
      p.end(line);
    }
    talons(p, e, h, z, 6.4, f(skin), f(nail));
  };

  return {
    ...lead,
    // The storm shows between the ribs
    trunk: (u, v) => (v < -0.2 - u * 0.1 ? cloth : u < 0.24 ? dark(skin) : Math.floor(u * 9 + v * 1.2) % 2 ? light : skin),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      lead.behind?.(p, b, pose, ph);
      // A tail that is a bolt
      spark(p, [b.hip[0] - 2 * z, b.hip[1] - 2 * z], b.turn(178 - pose.lean * 0.3) + Math.sin(ph) * 6, 27, 2.6, z, b.ground[1], light);
      p.end(line);
      wing(p, b, pose, b.shoulderF, b.elbowF, b.handF, true);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      lead.over?.(p, b, pose, ph);
      const top = lerp(b.shoulderN, b.shoulderF, 0.5);
      const back = (down: number, out: number): Pt => along(lerp(top, b.hip, down), b.turn(180 - pose.lean), out * z);
      // The thunderhead on its back, with what comes out of it
      for (const [d, o, deg, long] of [[-0.1, 12, 128, 15], [0.3, 15, 158, 17], [0.7, 12, 186, 13]]) spark(p, back(d, o), b.turn(deg - pose.lean * 0.4) + Math.sin(ph * 2 + d * 9) * 9, long, 2.3, z, b.ground[1], light);
      p.end(line);
      billow(p, [[0.4, 12, 6.2], [0.02, 12, 6], [-0.3, 6, 5], [0.72, 9, 5], [0.98, 5, 4], [0.24, 5, 6.4]].map(([d, o, r]) => [back(d, o + Math.sin(ph + d * 7) * 0.5), r]), 3, z, b.ground[1], puff);
      // A current that climbs the neck
      const chin = onHead(b, pose, VULTURE_AT, -4, -5);
      const bend: Pt = [top[0] + (chin[0] - top[0]) * 0.72 + 2 * z, top[1] + (chin[1] - top[1]) * 0.12 - z];
      current(p, [0.12, 0.3, 0.46, 0.62, 0.78, 0.94].map((t) => lerp(lerp(top, bend, t), lerp(bend, chin, t), t)), z, 1.9, ph, light);
      p.end(line);
      // The headband burns: tongues that lean back with the wind
      const turned = -(pose.spin + pose.tilt + pose.lean * 0.35);
      for (const [x, y, deg, long] of [[-8, -10, 186, 16], [-7, -13, 172, 21], [-4, -15, 158, 21], [2, -16, 146, 15]]) {
        const root = onHead(b, pose, VULTURE_AT, x, y);
        const lick = Math.sin(ph * 2 + x) * 9;
        const mid = above(along(root, deg + turned + lick, long * 0.5 * z), b.ground[1] - 2 * z);
        p.limb(root, mid, 4.2 * z, 3 * z, fire);
        p.limb(mid, above(along(mid, deg + turned - lick - 32, long * 0.6 * z), b.ground[1]), 3 * z, 0.4 * z, fire);
      }
      p.end(fire[0]);
    },
    front: (p, b, pose) => wing(p, b, pose, b.shoulderN, b.elbowN, b.handN, false),
  };
}

const VULTURE_HEAD = {
  calm: [
    '............................',
    '..........f.................',
    '......f..ff.fsssss..........',
    '...f..ff.afsssiissss........',
    '....ffaffaasiiissssss.......',
    '..ffaaaaaafasssssssSss......',
    '...aaaaaaaaaaaaafaafaaa.....',
    '....wwwwwwwwwwwwwwwwwwa.....',
    '...fAAaaaaaaaaaaaaaaaAA.....',
    '....SSssskkkkkkkssznm.......',
    '....SssskkgwwwgkkznnnnnmM...',
    '....SSsszzkgggkkszmknnnnnM..',
    '.....SzzssskkkssMzmmmmnnnmM.',
    '.....SSssSSSssMmmzmmmmmmmmM.',
    '......SssssSkzzzzzzzkkmmmmM.',
    '......SSsssSMmmmmmMMkkkMmmM.',
    '.......SSsssSMMMMMMk...MmM..',
    '........SSssssSkk......MM...',
    '..........Ssss..............',
    '............................',
    '............................',
  ],
  shout: {
    14: '......SssssSkkkkkkkkkkmmmmM.',
    15: '......SSsssSkgwwwggkk.kMmmM.',
    16: '.......SSsssSkggwwggk..MmM..',
    17: '........SSsssSkkggwgk..MM...',
    18: '.........SSssSMmkkggkm......',
    19: '............SSMmmmmmmM......',
  },
  hurt: {
    10: '....SssskkkksssskznnnnnmM...',
    11: '....SSssssskkkkksszmknnnnnM.',
    12: '.....SzskkkksssssMzmmmnnnmM.',
    15: '......SSsssSkrrrrrMkkkkMmmM.',
    16: '.......SSsssSMmmmmmk...MmM..',
  },
};

const PERCH: Pose = { hip: [-3, 13], lean: 50, tilt: -18, head: [0, 2], footN: [-10, 0], footF: [9, 0], handN: [-19, -4], handF: [14, 12], wind: [9, -4] };

const vulturePoses: Book = {
  // Taller and wider: it does not hide any more
  stand: { hip: [-4, 3], lean: 40, tilt: -16, footN: [-12, 0], footF: [9, 0], handN: [-19, -5], handF: [18, 6], wind: [10, -5] },
  crouch: PERCH,
  jump_up: { hip: [0, 1], lean: 40, tilt: -20, footN: [-8, 3], footF: [4, 8], handN: [-15, 10], handF: [14, 13], wind: [5, -11] },
  jump_top: { hip: [0, 1], lean: 46, tilt: -20, footN: [-9, 9], footF: [5, 12], handN: [-19, -8], handF: [18, -4], wind: [8, 1] },
  jump_fall: { hip: [0, 2], lean: 38, tilt: -10, footN: [-6, 5], footF: [8, 6], handN: [-15, -16], handF: [14, -15], wind: [6, 9] },
  // The wing cuts first, and then the beak
  light_a: { hip: [-1, 4], lean: 24, tilt: -4, head: [-5, 3], footN: [-12, 0], footF: [8, 0], handN: [-14, 8], handF: [8, -10] },
  light_c: { hip: [6, 5], lean: 44, tilt: -12, head: [-2, 2], footF: [15, 0], footN: [-12, 0], handN: [-20, -6], handF: [25, 0], face: 'shout', wind: [15, -2], arcs: [{ at: [14, 28], r: 23, from: 110, to: -20, thick: 5 }] },
  light2_c: { hip: [7, 5], lean: 54, tilt: -20, head: [9, 7], footF: [16, 0], footN: [-12, 0], handN: [-18, -12], handF: [-8, 10], face: 'shout', wind: [16, 2] },
  low_c: { ...PERCH, hip: [2, 14], lean: 58, tilt: -20, footF: [14, 0], handN: [-19, -9], handF: [23, 15], face: 'shout', wind: [12, 4], arcs: [{ at: [10, 7], r: 27, from: 200, to: 345, thick: 5, flat: 0.3 }] },
  heavy_a: { hip: [-5, 3], lean: 12, tilt: -18, head: [-4, 2], footN: [-13, 0], footF: [7, 2], handN: [-16, -17], handF: [2, -21], face: 'shout', wind: [3, -9] },
  // Both wings come down together
  heavy_c: { hip: [8, 7], lean: 56, tilt: -26, head: [0, 4], footF: [18, 0], footN: [-14, 0], handN: [21, 11], handF: [25, 3], face: 'shout', wind: [15, -4], arcs: [{ at: [8, 30], r: 34, from: 145, to: -45, thick: 9 }, { at: [10, 27], r: 26, from: 110, to: -50, thick: 4 }] },
  sweep_a: { ...PERCH, hip: [-5, 13], lean: 40, handN: [-21, 4], handF: [-4, -14] },
  sweep_c: { ...PERCH, hip: [4, 15], lean: 64, tilt: -30, footF: [15, 0], handN: [23, 15], handF: [-16, -10], face: 'shout', wind: [11, 7], arcs: [{ at: [4, 5], r: 39, from: 195, to: 350, thick: 8, flat: 0.26 }] },
  air_light_c: { hip: [2, 1], lean: 34, tilt: -12, footN: [8, 6], footF: [19, 12], handN: [-19, -10], handF: [5, -20], face: 'shout', wind: [8, 7] },
  air_heavy_c: { hip: [3, 0], lean: 58, tilt: -26, footN: [-14, 12], footF: [-5, 15], handN: [21, 14], handF: [25, 5], face: 'shout', wind: [9, 11], arcs: [{ at: [6, 24], r: 34, from: 120, to: -60, thick: 9 }] },
  // Calls the bolts from the ground, and then drags the air
  special_c: { hip: [3, 12], lean: 58, tilt: -34, head: [0, 2], footN: [-13, 0], footF: [13, 0], handN: [20, 17], handF: [-13, -13], face: 'shout', wind: [6, -15] },
  skill_c: { hip: [5, 4], lean: 30, tilt: -14, footN: [-14, 0], footF: [15, 0], handN: [23, -5], handF: [20, -14], face: 'shout', wind: [17, 2], arcs: [{ at: [12, 26], r: 30, from: -80, to: 60, thick: 8 }] },
  power_b: { hip: [0, -1], lean: 14, tilt: -44, head: [-4, 3], footN: [-13, 0], footF: [13, 0], handN: [-21, -13], handF: [22, -13], face: 'shout', wind: [2, -18] },
  // The Super: it breathes the sky in, and turns with it
  super_a: { hip: [-5, 9], lean: 28, tilt: -40, head: [-7, 5], footN: [-14, 0], footF: [7, 0], handN: [-22, -4], handF: [13, -17], face: 'shout', wind: [-10, -8] },
  super_b: { hip: [3, 4], lean: 34, tilt: -20, footN: [-13, 0], footF: [15, 0], handN: [22, -8], handF: [-14, 9], face: 'shout', wind: [17, 5], arcs: [{ at: [2, 14], r: 46, from: 190, to: 375, thick: 9, flat: 0.3 }, { at: [2, 40], r: 32, from: 5, to: 165, thick: 6, flat: 0.3 }] },
  super_c: { hip: [2, 5], lean: 32, tilt: -12, footN: [-11, 3], footF: [14, 0], handN: [-22, 3], handF: [23, 4], face: 'shout', wind: [-15, 6], arcs: [{ at: [2, 24], r: 44, from: 350, to: 170, thick: 9, flat: 0.3 }, { at: [2, 8], r: 36, from: 175, to: 5, thick: 6, flat: 0.3 }] },
  super_d: { hip: [2, 0], lean: 22, tilt: -40, head: [0, 3], footN: [-12, 2], footF: [13, 0], handN: [15, -20], handF: [21, -17], face: 'shout', wind: [8, -18], arcs: [{ at: [4, 28], r: 39, from: -62, to: 92, thick: 13 }] },
  sky_a: { hip: [0, -2], lean: 16, tilt: -20, footN: [-7, 11], footF: [6, 14], handN: [-20, -13], handF: [18, -16], face: 'shout', wind: [4, -11] },
  sky_c: { hip: [3, 1], lean: 74, tilt: -38, footN: [-16, 17], footF: [-10, 22], handN: [-19, -9], handF: [-14, -17], face: 'shout', wind: [7, 16] },
  win_b: { hip: [0, 0], lean: 24, tilt: -36, head: [-2, 2], footN: [-9, 0], footF: [10, 0], handN: [-21, -13], handF: [21, -12], face: 'shout', wind: [9, -9] },
};

/** A bird's skull on its bare neck, that comes out of the floor. */
const skeleton = (n: number): Shape[] => {
  const down = [46, 8, 0, 3, 38][n];
  const open = [0, 9, 3, 0, 0][n];
  const at = (x: number, y: number): Pt => [x, y + down];
  const RAW = ink('#151a3a', '#5b6a9a', '#b9cbe0', '#ffffff');
  const neck = Array.from({ length: 8 }, (_, i): Pt => at(-9 + Math.sin(i * 0.42) * 10 - i * 0.4, 34 - i * 6.6));
  const out: Shape[] = [];
  const face = (x: number, y: number, deep: number): RGBA => {
    if (deep < 1.2) return DEEP;
    const [px, py] = [x, y - down];
    if (Math.hypot(px + 1, py + 21) < 4.4) return Math.hypot(px, py + 21) < 2 ? W : n % 2 ? TEAL : DEEP;
    return py < -25 ? W : px > 9 && py > -19 ? SLATE : hex('#b9cbe0');
  };
  out.push(poly([at(-11, -23), at(-8, -29), at(0, -32), at(7, -28), at(16, -26), at(22, -20), at(22, -11), at(17, -17), at(8, -15), at(-6, -13)], face));
  out.push(poly([at(-6, -14), at(6, -13 + open * 0.4), at(15, -13 + open), at(8, -8 + open), at(-5, -8)], (_x, _y, deep) => (deep < 1.2 ? DEEP : SLATE)));
  if (n < 4) {
    // The bolt winds around the neck: half of it is behind
    for (let i = 0; i < 4; i++) {
      const [a, b] = [neck[i * 2], neck[Math.min(7, i * 2 + 2)]];
      const s = (i + n) % 2 ? 11 : -11;
      out.push(bolt([[a[0] - s, a[1]], [a[0] + s * 0.2, a[1] - 5], [a[0] - s * 0.1, a[1] - 7], [b[0] + s, b[1] + 1]], 2.6, W, TEAL, DEEP));
    }
  }
  for (const [i, q] of neck.entries()) {
    out.push(bone([q[0] - 1, q[1]], [q[0] + 1, q[1]], 4.8 - i * 0.18, 4.6 - i * 0.18, RAW));
    out.push(bone(q, [q[0] - 9 + i * 0.4, q[1] - 3], 2.6, 1.2, RAW));
  }
  // The floor that broke
  for (const [i, x] of [-20, -13, 6, 14, 21].entries()) out.push(poly([[x - 5, 36], [x - 2 + (i % 2) * 3, 19 + hash2(i, n, 2) * 9 + Math.abs(x) * 0.1], [x + 5, 36]], (px, _y, deep) => (deep < 1.1 ? DEEP : px > x ? SLATE : NIMBUS[1])));
  return out;
};

/** A cone of wind that runs, with the feathers it stole. */
const hurricane = (n: number): Shape[] => {
  const turn = (n / 4) * TAU;
  const k = (i: number, m = 1) => Math.sin(turn + i * 1.9) * m;
  const mid = (v: number) => -8 + v * 9 + Math.sin(v * 7 - turn) * 2;
  const funnel: Shape = {
    box: [-25, -20, 25, 27],
    at: (x, y) => {
      const v = (26 - y) / 46;
      const wide = 4.5 + Math.pow(Math.max(0, v), 1.2) * 18;
      const d = (x - mid(v)) / wide;
      if (v < 0 || Math.abs(d) > 1) return null;
      if (wide - Math.abs(x - mid(v)) < 1.3) return DEEP;
      const band = wrap((y + Math.sqrt(1 - d * d) * (3 + v * 5) + d * 3) / 10 - n / 4, 1);
      return band < 0.12 ? DEEP : band < 0.3 ? W : band < 0.46 ? MINT : band < 0.7 ? (d > 0.3 ? TEAL : NIMBUS[2]) : d < -0.4 ? NIMBUS[1] : SLATE;
    },
  };
  const stolen = [0, 1, 2].flatMap((i) => {
    const a = turn + i * 2.1;
    const v = 0.24 + i * 0.22;
    return Math.sin(a) < -0.3 ? [] : [quill([mid(v) + Math.cos(a) * (6 + v * 15) - 7, 26 - v * 46 + 0.5], 14 + Math.cos(a) * 34, 17, 5, PINION, MINT)];
  });
  return [
    ...stolen,
    cloud([[-17, -14 + k(0), 5.6], [-8, -16 + k(1), 8], [5, -17 + k(2), 8.6], [16, -14 + k(3), 7], [-1, -12, 7]], NIMBUS),
    bolt(jagged([12, -12], [8 + k(n, 3), 25], 5, 5, n), 2.6, W, TEAL, DEEP),
    funnel,
    cloud([[-17, 21 + k(1), 4], [-9, 20 + k(2), 5], [1, 21 + k(3), 4.4], [9, 22 + k(0), 3.4]], NIMBUS),
  ];
};

/** The sky seen from the side as it goes down a drain. The front is lower and thicker. */
const maelstrom = (n: number): Shape[] => {
  const turn = n / 4;
  const whirl: Shape = {
    box: [-74, -31, 74, 31],
    at: (x, y) => {
      const a = Math.atan2(y / 0.4, x);
      const lobe = 1 - 0.09 * (1 - Math.abs(Math.sin(a * 7 - turn * Math.PI)));
      const e = Math.hypot(x / 73, y / 30) / lobe;
      const hole = Math.hypot(x / 33, (y + 6) / 9);
      if (e > 1 || hole < 1) return null;
      if (e > 0.955 || hole < 1.1) return DEEP;
      const t = clamp((hole - 1) / 2, 0, 1);
      const arm = wrap((a / TAU) * 4 + Math.sqrt(t) * 2.4 - turn, 1);
      if (arm < 0.1) return DEEP;
      if (arm < 0.24) return W;
      if (arm < 0.4) return t < 0.3 ? TEAL : MINT;
      if (arm < 0.64) return t < 0.3 ? NIMBUS[1] : NIMBUS[2];
      return y > 8 && arm > 0.84 ? DEEP : NIMBUS[1];
    },
  };
  const ride = (k: number): Pt => [Math.cos(k) * 54, Math.sin(k) * 19 + 1];
  const out: Shape[] = [];
  for (let i = 0; i < 5; i++) {
    const a = ((i + turn) / 5) * TAU;
    const q = ride(a);
    out.push(quill([q[0] - 8, q[1] + (Math.cos(a) > 0 ? -3 : 3)], Math.cos(a) * -30 + (Math.sin(a) > 0 ? 180 : 0), 22, 6, PINION, MINT));
  }
  const s = n * 0.4 + 0.5;
  out.push(bolt([ride(s), ride(s + 0.3), [ride(s + 0.36)[0] + 4, ride(s + 0.36)[1] - 5], ride(s + 0.7), ride(s + 1)], 2.6, W, TEAL, DEEP));
  return [...out, whirl];
};

/** The vulture, as big as the storm it carries. */
const stormAvatar = (n: number): Shape[] => {
  const turn = (n / 4) * TAU;
  const k = (i: number, m = 1.6) => Math.sin(turn + i * 1.7) * m;
  const HIDE = ink('#151a3a', '#35509a', '#5c88ca', '#a4caf0');
  const [HORN, HORN_D, HORN_L] = ['#465488', '#252c56', '#94aad8'].map((t) => hex(t));
  const beak = (x: number, y: number, deep: number): RGBA => {
    if (deep < 1.4) return DEEP;
    if (Math.hypot((x - 24) / 3, (y + 14) / 1.6) < 1) return DEEP;
    // How far down the curve of the beak it is
    const v = y + 25 - (x > 24 ? ((x - 24) * (x - 24)) / 30 : 0);
    return v < 6 ? HORN_L : v < 13 ? HORN : HORN_D;
  };
  const head = (x: number, y: number, deep: number): RGBA => {
    if (deep < 1.4) return DEEP;
    // The eye, under a brow that comes down
    const eye = Math.hypot((x - 3) / 10.5, (y + 12 - (x - 3) * 0.1) / 6.4);
    if (eye < 1) return y < -15.5 + (x + 6) * 0.3 ? DEEP : eye < 0.42 ? W : eye < 0.7 ? TEAL : DEEP;
    if (y > -21 && eye < 1.4 && y < -11 + x * 0.3) return HIDE[3];
    const lit = Math.hypot((x - 6) / 17, (y + 1) / 9);
    if (y < -20) return x > -11 - (y + 30) * 0.3 ? HIDE[3] : HIDE[2];
    // Folds of old skin behind the cheek
    if (x < -5 && Math.abs(wrap(y - x * 0.5, 7) - 1) < 0.9) return HIDE[1];
    return lit < 0.5 ? HIDE[3] : lit < 0.98 ? HIDE[2] : x > -12 && y < 0 ? HIDE[2] : HIDE[1];
  };
  const band = (_x: number, y: number, deep: number): RGBA => (deep < 1.3 ? EMBER : deep < 2.4 || y > -21 ? GOLD : W);
  const out: Shape[] = [
    poly([[-16, -29], [2, -30], [18, -25], [17, -18], [2, -22], [-17, -20]], band),
    poly([[11, -23], [24, -26], [38, -21], [48, -11], [52, 2], [49, 16], [43, 6], [34, 0], [12, -2]], beak),
    poly([[2, 4], [12, 5], [24, 10 + k(1, 1)], [35, 15 + k(1, 1.6)], [27, 20 + k(1, 1.6)], [12, 17], [1, 10]], (_x, y, deep) => (deep < 1.3 ? DEEP : deep < 3 && y < 15 ? HORN_L : y > 14 ? HORN_D : HORN)),
    // The storm that it has in the throat
    bolt(jagged([14, 2], [38, 9 + k(1, 2)], 4, 4, n), 2.4, W, TEAL, DEEP),
    poly([[10, -3], [36, -2], [40, 6], [32, 15], [10, 9]], (x, y) => (x > 33 - Math.abs(y - 6) ? null : x < 15 ? DEEP : TEAL)),
    poly([[-20, -20], [-17, -31], [-9, -38], [0, -40], [9, -38], [16, -31], [18, -20], [15, -5], [10, 5], [2, 11], [-7, 10], [-14, 3], [-18, -8]], head),
  ];
  // The fire of the headband
  const FIRE = ink('#a03a18', '#ff8a2a', '#ffd34a', '#ffffff');
  for (const [i, [x, y, deg, long, r]] of [[-15, -22, 176, 40, 6], [-14, -27, 152, 40, 7], [-6, -34, 132, 32, 7.4], [4, -36, 112, 22, 6.4]].entries()) out.push(strand(x, y, deg + k(i * 1.3, 5), fit([x, y], deg - 14, long, 120, 110) + k(i * 2, 2), r, k(i * 1.3 + 1, 12) - 8, FIRE));
  // The neck, ring by ring, with the current that climbs
  const neck = Array.from({ length: 8 }, (_, i): Pt => lerp(lerp([-16, 44], [16, 30], i / 7), lerp([16, 30], [-4, 2], i / 7), i / 7));
  // The thunderhead: a low bank in front, and a mountain behind
  const front = cloud([[-49, 43, 7], [-38, 39 + k(0), 11], [-23, 36 + k(1), 13], [-9, 43 + k(2), 9], [3, 44 + k(3), 8], [17, 39 + k(4), 12], [32, 42 + k(5), 9], [44, 44, 7], [-30, 43, 8], [24, 45, 6]], ink('#151a3a', '#4f5f9c', '#93a7da', '#e6f0fb'));
  out.push(front);
  out.push(bolt(neck.map((q, i): Pt => [q[0] + (i % 2 ? 5 : -5) + k(i, 1.4), q[1]]), 2.8, W, TEAL, DEEP));
  for (const [i, q] of neck.entries()) out.push(bone([q[0] - 2, q[1]], [q[0] + 2, q[1]], 9.6 - i * 0.2, 9.6 - i * 0.2, i % 2 ? HIDE : [HIDE[0], HIDE[1], HIDE[1], HIDE[2]]));
  out.push(cloud([[-20, 26 + k(2), 10], [-33, 28 + k(3), 11], [-27, 17 + k(4), 9], [20, 34 + k(1), 9], [32, 37, 8]], NIMBUS));
  // Bolts out of it, and the two wings
  out.push(bolt(jagged([-34, 14], [-50 + n * 3, -30 + k(n, 4)], 5, 6, n + 3), 3, W, TEAL, DEEP));
  if (n % 2) out.push(bolt(jagged([30, 38], [52, 18], 4, 5, n), 2.6, W, TEAL, DEEP));
  const feather = (root: Pt, deg: number, bend: number, c: RGBA) => quill(root, deg, fit(root, deg, 66, 120, 110), 10, PINION, c, bend);
  for (let i = 0; i < 6; i++) out.push(feather([-20 + i, 20 + i * 3], 126 + i * 11 + k(2, 2), 4, i % 2 ? SLATE : TEAL));
  for (let i = 0; i < 5; i++) out.push(feather([14 + i, 34 + i * 2], 56 - i * 12 - k(2, 2), -4, i % 2 ? SLATE : TEAL));
  return out;
};

const stormFx: FusionArt['fx'] = {
  // Three talons, and each cut is a bolt
  edge: stack(5, 64, 64, (n) => {
    const r = [3.4, 4.6, 3.6, 3, 2.2][n];
    return [0, 1, 2].flatMap((i) => {
      const [a, b]: [Pt, Pt] = [[-24 + i * 17, -21 - (i === 1 ? 5 : 0)], [-12 + i * 17, 21 + (i === 1 ? 5 : 0)]];
      const pts = jagged(a, b, 6, 7, i + 2);
      if (n === 0) return [bolt(pts.slice(0, 4), r, W, MINT, DEEP)];
      // It breaks where it bends, and the pieces fall
      if (n > 2) return [0, 2, 4].map((q) => bolt([pts[q], lerp(pts[q], pts[q + 1], n === 3 ? 1 : 0.55)].map(([x, y]): Pt => [x + (i - 1) * (n - 2) * 2, y + (n - 2) * 2]), r, n === 3 ? W : MINT, TEAL, DEEP));
      return [bolt(pts, r, W, MINT, DEEP, true)];
    });
  }),
  echo: stack(5, 52, 74, skeleton, true),
  second: stack(4, 52, 56, hurricane, true),
  best: stack(4, 150, 64, maelstrom),
  avatar: stack(4, 120, 110, stormAvatar),
  // Three arms of a hurricane seen from above, with the eye open
  crest: {
    frames: 4, w: 96, h: 96,
    at: (n, x, y) => {
      const d = Math.hypot(x, y);
      if (d < 21 || d > 45.5) return null;
      const a = Math.atan2(y, x) / TAU;
      const arm = wrap(a * 3 + d * 0.021 - n / 4, 1);
      const lobe = Math.abs(Math.sin(d * 0.42 + a * 9)) * 0.05;
      const thick = 0.34 * Math.sin(((d - 20) / 26.5) * Math.PI) + lobe;
      if (arm < thick) return arm < 0.045 || thick - arm < 0.05 ? DEEP : arm < 0.13 ? NIMBUS[3] : arm < 0.22 ? NIMBUS[2] : NIMBUS[1];
      // A current that jumps from one arm to the next
      const r = Math.abs(d - 33 - (Math.abs(wrap(a * 12 + n * 0.3, 1) - 0.5) * 4 - 1) * 3.4);
      const gap = wrap(a * 3 + 0.69 - n / 4, 1);
      return gap > 0.46 && gap < 0.92 && r < 1.7 ? (r < 0.8 ? W : TEAL) : null;
    },
  },
};

const storm: FusionArt = {
  colors: [
    { skin: '#5c86c6', hair: '#3f4c8e', primary: '#e8a024', secondary: '#8fa5dc', accent: '#ffd84f', metal: '#e4f3f6', boot: '#343f74', glow: '#2fe8d6' },
    { skin: '#b8705c', hair: '#5a3044', primary: '#1c8f86', secondary: '#dcb99a', accent: '#ff9ad8', metal: '#fff0d8', boot: '#5a3340', glow: '#ffb62e' },
  ],
  aura: [['#2fe0cd', '#ffe98a'], ['#ff9a2a', '#ffd0ec']],
  line: ['#101538', '#36101f'],
  tones: STORM,
  kit: vultureKit,
  head: VULTURE_HEAD,
  headAt: VULTURE_AT,
  palette: (c) => {
    const beak = ramp(c.boot, 0.45, 0.3);
    const glow = hex(c.glow);
    const band = hex(c.accent);
    return { m: beak[1], M: beak[0], n: mix(beak[1], hex(c.secondary), 0.5), z: glow, g: glow, w: W, k: DEEP, a: band, A: mix(band, hex('#ff5a1f'), 0.55), f: mix(band, hex('#ff5a1f'), 0.4) };
  },
  face: [80, 36],
  poses: vulturePoses,
  fx: stormFx,
};

// ====================================================== Monk of Black Wings

const DUSK: Tones = ['#ffffff', '#c8f2ff', '#ff5a3a', '#6a4fa8', '#160f2a'];
const [SNOW, MIST, VERMILION, VIOLET, NIGHT] = DUSK.map((t) => hex(t)) as [RGBA, RGBA, RGBA, RGBA, RGBA];
const RAVEN = ink('#0d0819', '#1e1736', '#342a5c', '#7d74c4');
const IVORY = ink('#3a2038', '#b08a78', '#ecd9b4', '#fffbe8');

function monkKit(c: Colors, lead: Kit): Kit {
  const base = hex(c.boot);
  const raven: Ramp = [mix(base, NIGHT, 0.45), base, mix(base, hex(c.metal), 0.5)];
  const shaft: Ramp = [raven[2], raven[2], mix(raven[2], W, 0.4)];
  const scale = ramp(c.boot, 0.3, 0.3);
  const nail = ramp('#f2dfb8');
  const white = ramp(c.hair, 0.3, 0.6);
  const glow = hex(c.glow);
  const wind: Ramp = [mix(glow, hex(c.metal), 0.45), glow, W];

  /** A great wing: `raise` is where its arm points, 90 up and 180 back. */
  const wing = (p: RigPainter, b: Bones, pose: FullPose, root: Pt, raise: number, size: number, r: Ramp, vein: Ramp) => {
    const z = b.zoom;
    const wrist = along(root, raise, 14 * size * z);
    const finger = along(wrist, raise + 14, 7 * size * z);
    const floor = b.ground[1];
    for (let i = 7; i >= 0; i--) {
      const t = i / 7;
      const from = t < 0.3 ? lerp(finger, wrist, t / 0.3) : lerp(wrist, root, (t - 0.3) / 0.8);
      plume(p, from, raise + 14 + t * 96, (25 - t * 11 - (i % 3)) * size, 3.1, z, floor, r, i % 2 ? undefined : vein);
    }
    // The small feathers over the arm of the wing
    for (let i = 0; i < 4; i++) p.limb(lerp(finger, root, i * 0.26), along(lerp(finger, root, i * 0.26), raise + 62 + i * 14, (8 - i * 0.6) * size * z), 2.7 * z, 1.2 * z, i % 2 ? r : [r[0], r[1], r[1]]);
    p.end();
    p.limb(root, wrist, 2.6 * z, 2.4 * z, r);
    p.limb(wrist, finger, 2.4 * z, 1 * z, r);
    p.end();
  };

  /** Half a turn of the storm that he wears, in front or behind. */
  const gust = (p: RigPainter, b: Bones, ph: number, from: number, at: Pt, rx: number, ry: number) => {
    const z = b.zoom;
    const q = (k: number): Pt => above([at[0] + Math.cos(k) * rx * z, at[1] + Math.sin(k) * ry * z - Math.cos(k) * 3 * z], b.ground[1]);
    for (let i = 0; i < 6; i++) p.limb(q(from + i * 0.44), q(from + (i + 1) * 0.44), (0.5 + Math.sin((i / 6) * Math.PI) * 0.6) * z, (0.5 + Math.sin(((i + 1) / 6) * Math.PI) * 0.6) * z, wind);
    p.end(wind[0]);
  };

  return {
    ...lead,
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const back: Pt = along(lerp(b.shoulderN, b.hip, 0.12), b.turn(180), 1.5 * z);
      const raise = b.turn(pose.weapon + clamp(pose.wind[1] * 1.8, -26, 24));
      wing(p, b, pose, [back[0] + 5 * z, back[1] - 1 * z], raise - 30, 0.98, dark(raven), dark(shaft));
      gust(p, b, ph, Math.PI + 0.3 + Math.sin(ph) * 0.2, [b.hip[0], b.hip[1] + 5 * z], 16, 5);
      lead.behind?.(p, b, pose, ph);
      wing(p, b, pose, back, raise, 1.04, raven, shaft);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      lead.over?.(p, b, pose, ph);
      talons(p, b.elbowF, b.handF, z, 6, dark(scale), dark(nail));
      gust(p, b, ph, 0.2 + Math.sin(ph) * 0.25, [b.hip[0], b.hip[1] + 3 * z], 16, 5);
      gust(p, b, ph, 0.5 - Math.sin(ph) * 0.25, [b.hip[0], b.hip[1] + 10 * z], 12, 4);
      // Hair that the wind takes, and the feathers that grow in it
      const turned = -(pose.spin + pose.tilt + pose.lean * 0.35);
      const flow = clamp(pose.wind[1], -9, 12) * -2.4;
      for (const [i, [x, y, deg, long]] of [[-4, -19, 138, 19], [-7, -16, 158, 23], [-8, -12, 178, 21], [-7, -7, 198, 16]].entries()) {
        const root = onHead(b, pose, [0, 1], x, y);
        const a = deg + turned + flow + Math.sin(ph + i * 1.4) * 6;
        const mid = above(along(root, a, long * 0.5 * z), b.ground[1] - 2 * z);
        p.limb(root, mid, 3.8 * z, 2.8 * z, white);
        p.limb(mid, above(along(mid, a - 14, long * 0.6 * z), b.ground[1]), 2.8 * z, 0.4 * z, i % 2 ? white : raven);
        p.end();
      }
      // A collar of down
      for (let i = 0; i < 6; i++) p.limb(b.neck, along(b.neck, b.turn(196 + i * 30), (7.4 - (i % 2) * 1.4) * z), 2.6 * z, 0.6 * z, i % 2 ? raven : [raven[0], raven[1], raven[1]]);
      p.end();
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      lead.front?.(p, b, pose);
      // Feathers that come out of the bandages
      const a = angle(b.elbowN, b.handN);
      for (const k of [0, 0.35]) p.limb(lerp(b.elbowN, b.handN, k), along(lerp(b.elbowN, b.handN, k), a + (b.handN[0] > b.shoulderN[0] ? 158 : 202), 7.5 * z), 2 * z, 0.5 * z, raven);
      p.end();
      talons(p, b.elbowN, b.handN, z, 6.6, scale, nail);
    },
  };
}

const MONK_HEAD = {
  calm: [
    '............................',
    '............................',
    '............................',
    '.........hhhhhhh............',
    '......hhhiiiihhhhh..........',
    '....hhhiihhhhhhhhhhh........',
    '..hhhhhhhHHHhhhhiiihhh......',
    '....hhhhhhhhHHHhhhhihhhh....',
    '..hhhHHHhiihhhhHHhhhhhhh....',
    '.hhhhhhhHHHiihhhhHHhhihh....',
    '...hhhhhhhhHHHiihhhHhhhhh...',
    '....HHhhhhhhhhHHihhhHhhHh...',
    '......aaaaaaaaaaaaaaaaa.....',
    '.....aAAaaaaaabbbbbbbbbb....',
    '.....aAhhsShhbnnnnnnnnnnb...',
    '......hhsssbbbkkkkkbnnnnnb..',
    '.......HssSbkkggwwkkbbbbnnb.',
    '.......HSsSBbkkgggkbbkbbbbb.',
    '........SssBBbbkkkbbBBBBbbb.',
    '........SSssSBBBBBBssss.Bbb.',
    '.........SSsssssrrrs....BbB.',
    '..........SSsssssss......B..',
    '...........SSSs.............',
  ],
  shout: {
    19: '........SSssSBBBBBBkkkk.Bbb.',
    20: '.........SSsssskwwwk....BbB.',
    21: '..........SSssskrrks.....B..',
  },
  hurt: {
    15: '......hhsssbbkkkbbbbnnnnnb..',
    16: '.......HssSbbbbkkkkkbbbbnnb.',
    17: '.......HSsSBbkkkkbbbbkbbbbb.',
    20: '.........SSssssrrrrs....BbB.',
  },
};

const SQUAT: Pose = { hip: [-1, 10], lean: 20, footN: [-10, 0], footF: [9, 0], handN: [8, 4], handF: [14, -2], weapon: 158 };

const monkPoses: Book = {
  stand: { hip: [0, 1], lean: 4, footN: [-9, 0], footF: [8, 2], handN: [8, 5], handF: [15, -4], weapon: 136, wind: [9, -5] },
  crouch: SQUAT,
  down: { hip: [0, 11], spin: -90, lean: 0, tilt: 12, footN: [3, -13], footF: [-1, -12], handN: [3, 8], handF: [6, 9], face: 'hurt', weapon: 128, wind: [2, 6] },
  jump_top: { hip: [0, -1], lean: 14, footN: [-7, 8], footF: [6, 13], handN: [-6, 7], handF: [13, 2], weapon: 150, wind: [8, 1] },
  dash: { hip: [3, 3], lean: 40, tilt: 0, footN: [-15, 5], footF: [7, 1], handN: [-9, 6], handF: [8, 8], weapon: 172, wind: [14, 2] },
  block: { hip: [-3, 3], lean: 2, tilt: 2, footN: [-10, 0], footF: [6, 0], handN: [9, -5], handF: [12, -9], weapon: 116 },
  // Talons, not fists: they open on the way
  light_c: { hip: [6, 3], lean: 20, footF: [14, 0], footN: [-9, 0], handN: [-7, 4], handF: [18, -3], weapon: 160, wind: [13, -2], arcs: [{ at: [13, 28], r: 18, from: 100, to: -30, thick: 4 }] },
  light2_c: { hip: [7, 3], lean: 26, footF: [15, 0], footN: [-10, 0], handN: [18, 1], handF: [-3, -6], face: 'shout', weapon: 170, wind: [13, 0], arcs: [{ at: [12, 27], r: 20, from: -60, to: 70, thick: 5 }] },
  low_c: { ...SQUAT, hip: [2, 12], lean: 34, footF: [15, 0], handN: [-8, 2], handF: [18, 11], face: 'shout', weapon: 146, wind: [10, 4], arcs: [{ at: [10, 7], r: 22, from: 200, to: 345, thick: 5, flat: 0.3 }] },
  heavy_a: { hip: [-3, 3], lean: -6, footN: [-10, 0], footF: [4, 6], handN: [-10, -8], handF: [9, 0], weapon: 112, wind: [4, -4] },
  // The heel, with the wings that push it
  heavy_c: { hip: [5, -2], lean: -32, footN: [-3, 2], footF: [25, 21], handN: [-11, 2], handF: [7, -3], face: 'shout', weapon: 172, wind: [13, 5], arcs: [{ at: [6, 22], r: 27, from: -80, to: 22, thick: 8 }] },
  sweep_a: { ...SQUAT, hip: [-3, 11], lean: 30, handN: [-9, 8], footF: [2, 1], weapon: 170 },
  sweep_c: { hip: [-3, 12], lean: -24, footF: [19, 0], footN: [-7, 0], handN: [-12, 11], handF: [9, -4], face: 'shout', weapon: 120, wind: [9, 6], arcs: [{ at: [2, 4], r: 32, from: 195, to: 350, thick: 8, flat: 0.27 }] },
  air_light_c: { hip: [2, -1], lean: 24, footN: [-10, 10], footF: [4, 12], handN: [-8, -4], handF: [18, 5], face: 'shout', weapon: 118, wind: [7, 5], arcs: [{ at: [12, 24], r: 17, from: 80, to: -50, thick: 4 }] },
  air_heavy_a: { hip: [0, -2], lean: 10, footN: [-7, 10], footF: [6, 15], handN: [-10, -9], handF: [9, -10], weapon: 104, wind: [4, 5] },
  air_heavy_c: { hip: [3, -1], lean: -18, footN: [20, 2], footF: [25, 8], handN: [-12, -3], handF: [5, -8], face: 'shout', weapon: 118, wind: [9, 9], arcs: [{ at: [4, 18], r: 28, from: 76, to: -42, thick: 8 }] },
  // A beat of both wings, and the feathers go
  special_c: { hip: [3, 0], lean: 22, footN: [-11, 3], footF: [12, 0], handN: [16, 5], handF: [18, -7], face: 'shout', weapon: 100, wind: [15, -5], arcs: [{ at: [12, 28], r: 27, from: 110, to: -60, thick: 7 }] },
  special_d: { hip: [4, 1], lean: 28, footN: [-12, 2], footF: [13, 0], handN: [17, 8], handF: [18, 0], face: 'shout', weapon: 186, wind: [15, 2] },
  skill_c: { hip: [0, -3], lean: -10, tilt: -14, footN: [-5, 4], footF: [6, 8], handN: [-4, -15], handF: [12, -14], face: 'shout', weapon: 122, wind: [3, 12], arcs: [{ at: [2, 32], r: 27, from: -60, to: 95, thick: 7 }] },
  power_b: { hip: [0, -5], lean: -8, tilt: -18, footN: [-5, 7], footF: [6, 9], handN: [-14, 1], handF: [15, -1], face: 'shout', weapon: 158, wind: [2, -13] },
  // The Super: he folds himself, falls upward, and comes down as a comet
  super_a: { hip: [-1, 13], lean: 40, tilt: 12, footN: [-11, 0], footF: [8, 0], handN: [7, 12], handF: [11, 9], weapon: 184, wind: [3, -10] },
  super_b: { hip: [0, -22], spin: 158, lean: 6, tilt: -10, footN: [-5, 22], footF: [6, 27], handN: [-12, 0], handF: [14, 2], face: 'shout', weapon: 142, wind: [6, 9], arcs: [{ at: [4, 38], r: 34, from: 165, to: -40, thick: 9 }] },
  super_c: { hip: [3, -4], lean: -34, footN: [6, 14], footF: [26, 8], handN: [-14, -4], handF: [9, -10], face: 'shout', weapon: 128, wind: [10, 11], arcs: [{ at: [6, 24], r: 32, from: 80, to: -58, thick: 9 }] },
  super_d: { hip: [2, 6], lean: 34, tilt: -4, footN: [-13, 0], footF: [15, 0], handN: [17, 12], handF: [-8, -14], face: 'shout', weapon: 108, wind: [5, 14], arcs: [{ at: [6, 28], r: 37, from: 160, to: -62, thick: 13 }] },
  sky_a: { hip: [0, -4], lean: 14, tilt: 6, footN: [-5, 14], footF: [5, 18], handN: [-13, -6], handF: [14, -8], weapon: 142, wind: [5, -8] },
  sky_c: { hip: [2, -2], lean: -14, tilt: 10, footN: [10, 3], footF: [17, 0], handN: [-13, -8], handF: [9, -12], face: 'shout', weapon: 104, wind: [7, 13] },
  // Palms of talons together, and the wings close around him
  win_b: { hip: [0, -1], lean: 0, tilt: 8, footN: [-4, 0], footF: [4, 0], handN: [9, -3], handF: [10, -5], weapon: 108, wind: [6, -2] },
};

/** The slap of a wing: a crescent of wind and the feathers that leave it. */
const slap = (n: number): Shape[] => {
  const out: Shape[] = [];
  const many = [2, 5, 6, 6, 4][n];
  for (let i = 0; i < many; i++) {
    const a = 66 - ((i + (n === 4 ? 0.8 : 0)) / 5) * 132;
    if (n === 3 && i === 2) continue;
    const far = [10, 13, 15, 19, 23][n];
    out.push(quill(along([-15, 0], a, far), a - 22 + n * 3, [17, 23, 22, 17, 11][n], [4.4, 5.6, 5, 4.2, 3][n], RAVEN, n < 3 ? VERMILION : VIOLET, -3));
  }
  if (n < 4) {
    const span = [66, 80, 84, 84][n];
    out.push({
      box: [-30, -30, 30, 30],
      at: (x, y) => {
        const a = Math.atan2(-y, x + 17) / RAD;
        if (Math.abs(a) > span) return null;
        const d = Math.hypot(x + 17, y) - 13 - n * 2;
        const wide = [4.6, 6.4, 4.4, 2.6][n] * Math.cos((a / span) * (Math.PI / 2));
        if (Math.abs(d) > wide || (n === 3 && wrap(a / 24, 1) < 0.4)) return null;
        return d > wide - 1.2 ? VERMILION : d < 1.2 - wide ? VIOLET : d > 0 ? SNOW : MIST;
      },
    });
  }
  return out;
};

/** A thread of wind that goes around something: `over` is the half that is nearer. */
const coil = (n: number, over: boolean, from: number, to: number, r: number, upright: boolean): Shape => ({
  box: upright ? [-r - 3, from, r + 3, to] : [from, -r - 3, to, r + 3],
  at: (x, y) => {
    const t = ((upright ? y : x) - from) / (to - from);
    const a = t * 1.4 * TAU - (n / 4) * TAU;
    if (Math.cos(a) > 0 !== over) return null;
    const size = r * Math.sin(t * Math.PI);
    // The steeper it goes, the more it covers
    const d = Math.abs((upright ? x : y) - Math.sin(a) * size) / Math.hypot(1, (Math.cos(a) * size * 1.4 * TAU) / (to - from));
    return d > 1.9 ? null : d > 1.1 ? VIOLET : over ? SNOW : MIST;
  },
});

/** He falls wrapped in his own wings: the tip is down and the back is open. */
const fall = (n: number): Shape[] => {
  const k = (i: number, m: number) => Math.sin((n / 3) * TAU + i * 1.6) * m;
  const GUST: Ink = [VIOLET, hex('#9fb0ec'), MIST, SNOW];
  const out: Shape[] = [
    // The nose: a talon of light
    poly([[-12, 20], [-5, 25], [0, 18], [5, 25], [12, 20], [7, 32], [0, 40], [-7, 32]], (x, _y, deep) => (deep < 1.2 ? VERMILION : deep < 2.6 || x < -2 ? MIST : SNOW)),
  ];
  for (const s of [-1, 1]) {
    // Tongues of wind inside, and the feathers of his wings outside
    out.push(lock([[s * 6, 24, 6], [s * 13, 8, 5.4], [s * (16 + k(s, 1.5)), -10, 3.6], [s * (14 + k(s + 1, 2)), -27 + k(s, 4), 0.8]], GUST));
    for (let i = 0; i < 5; i++) {
      const root: Pt = [s * (6 + i * 3.4), 30 - i * 9 + 0.5];
      const deg = 90 - s * (40 - i * 9 + k(i + s, 3));
      out.push(quill(root, deg, fit(root, deg, 40 + k(i * 2 + s, 3), 60, 84), 8, RAVEN, i % 2 ? VIOLET : VERMILION, s * -3));
    }
    out.push(lock([[s * 10, 20, 6], [s * 19, 0, 6], [s * (23 + k(s + 2, 1)), -18, 4], [s * (22 + k(s, 2)), -36 + k(s + 2, 3), 0.8]], [hex('#8f1f34'), VERMILION, hex('#ff9a6a'), SNOW]));
  }
  return out;
};

/** The monk, huge: his wings are the night behind him. */
const monkAvatar = (n: number): Shape[] => {
  const turn = (n / 4) * TAU;
  const k = (i: number, m = 1.6) => Math.sin(turn + i * 1.5) * m;
  const SKIN = ink('#3a1a2e', '#a8647a', '#e8b49a', '#ffe2c4');
  const HAIR = ink('#4a3f7a', '#a8b4dc', '#e4f0ff', '#ffffff');
  const ROBE = ink('#3a0a1e', '#8f1f34', '#d93a2c', '#ff8a58');
  const SCALE = ink('#0d0819', '#241b40', '#43366e', '#8a80cc');
  const face = (x: number, y: number, deep: number): RGBA => {
    if (deep < 1.3) return SKIN[0];
    if (y > 0 && y < 3 && x > 6) return y < 1.6 ? hex('#7a1f34') : SKIN[1];
    return x < -5 || y > 6 ? SKIN[1] : x > 5 ? SKIN[3] : SKIN[2];
  };
  const mask = (x: number, y: number, deep: number): RGBA => {
    if (deep < 1.3) return IVORY[0];
    const eye = Math.hypot((x - 7) / 7.4, (y + 14 - (x - 7) * 0.22) / 3.6);
    if (eye < 1) return eye < 0.4 ? SNOW : eye < 0.72 ? MIST : NIGHT;
    if (Math.abs(x - 24) < 1.8 && Math.abs(y + 11) < 1.1) return NIGHT;
    // Two strokes of vermilion on the cheek
    if (x < 6 && y > -9 && Math.abs(wrap(y + x * 0.4, 5) - 1) < 1) return VERMILION;
    return y < -17 + x * 0.24 ? IVORY[3] : x > 30 || y > -6 + (x - 14) * 0.1 ? IVORY[1] : IVORY[2];
  };
  const out: Shape[] = [
    // His storm, that he comes out of
    lock([[-54, 34 + k(0, 2), 0.7], [-36, 44, 2.4], [-8, 47, 3.4], [22, 43 + k(1, 1), 2.6], [44, 47 + k(2, 2), 0.7]], HAIR),
    lock([[-26, 52, 0.7], [-4, 41 + k(1, 2), 1.8], [20, 36 + k(2, 2), 0.7]], HAIR),
  ];
  // A hand of talons, open before the chest
  const palm: Pt = [28, 34 + k(1, 1)];
  for (const [i, [deg, long]] of [[118, 15], [88, 18], [60, 17], [22, 13]].entries()) {
    const a = deg + k(i, 3);
    const q = along(palm, a, long * 0.72);
    out.push(bone(q, along(q, a - 34, long * 0.85), 3.8, 0.8, IVORY), bone(palm, q, 4.6, 4, SCALE));
  }
  out.push(bone([palm[0] - 1, palm[1] + 2], [palm[0] + 1, palm[1] + 4], 8, 7.4, SCALE), bone([16, 44], [25, 41], 8, 7, ink('#4a3f7a', '#a8b4dc', '#e4f0ff', '#ffffff')));
  out.push(
    poly([[-3, -21], [10, -24], [22, -21], [33, -15], [40, -5], [40, 7], [35, -1], [26, -5], [14, -3], [2, -4], [-4, -10]], mask),
    poly([[-12, -24], [8, -27], [20, -23], [20, -18], [6, -22], [-13, -18]], (_x, _y, deep) => (deep < 1.1 ? NIGHT : deep < 2.2 ? MIST : SNOW)),
    poly([[-11, -22], [18, -22], [21, -6], [18, 6], [10, 13], [2, 12], [-9, 2]], face)
  );
  // White hair that the wind takes, and black feathers tied in it
  const hair: Array<[number, number, number, number, number]> = [[-11, -3, 214, 32, 6], [-12, -11, 194, 42, 7], [-12, -19, 174, 44, 7.6], [-9, -27, 156, 44, 8], [-1, -31, 142, 38, 8], [9, -30, 128, 25, 6.4]];
  for (const [i, [x, y, deg, long, r]] of hair.entries()) out.push(strand(x, y, deg + k(i * 1.2, 3), fit([x, y], deg, long, 120, 110), r, k(i * 1.2 + 1, 9) + (i < 3 ? 6 : 14), HAIR));
  out.push(cloud([[2, -28, 9], [11, -27, 8], [-6, -25, 9]], [HAIR[0], HAIR[2], HAIR[2], HAIR[3]]));
  for (let i = 0; i < 3; i++) out.push(quill([-14, -24 + i * 9], 146 + i * 21 + k(i, 3), 36, 6, RAVEN, VERMILION, 3));
  // The neck, a collar of down and the gi
  for (let i = 0; i < 9; i++) out.push(quill([-20 + i * 5, 22 + Math.abs(i - 4) * 1.4], 232 + i * 11 + k(i, 2), 15 + (i % 2) * 3, 5, RAVEN, VIOLET));
  out.push(bone([0, 6], [-1, 24], 8, 9, SKIN));
  out.push(poly([[-29, 51], [-36, 36], [-26, 24], [-10, 18], [12, 19], [26, 28], [32, 40], [27, 52], [19, 45], [9, 53], [-2, 46], [-10, 53], [-20, 45]], (x, y, deep) => {
    if (deep < 1.4) return ROBE[0];
    const v = y - 24 - Math.abs(x - 2) * 1.1;
    if (Math.abs(v) < 2.6) return v > 1.4 ? ROBE[0] : MIST;
    return v < 0 && y > 30 ? (wrap(x * 0.12 + y * 0.05, 1) < 0.24 ? ROBE[1] : y < 40 - Math.abs(x + 6) * 0.2 ? ROBE[3] : ROBE[2]) : x < -14 ? ROBE[1] : ROBE[2];
  }));
  // The wings, one on each side
  for (let i = 0; i < 7; i++) {
    for (const s of [-1, 1]) {
      const root: Pt = [s * (18 - i * 0.6) - 4, 24 + i * 3];
      const deg = 90 - s * (26 + i * 12 + k(1, 2));
      out.push(quill(root, deg, fit(root, deg, 74, 120, 110) - (i % 3) * 3, 10, RAVEN, i % 2 ? VIOLET : VERMILION, s * -5));
    }
  }
  return out;
};

const monkFx: FusionArt['fx'] = {
  edge: stack(5, 64, 64, slap),
  // A black feather inside its own gust
  echo: stack(4, 36, 26, (n) => [coil(n, true, -16, 13, 8.5, false), quill([-16, 0.5], 0, 32, [10.5, 8, 4.6, 8][n], RAVEN, VERMILION, 0), coil(n, false, -16, 13, 8.5, false)]),
  // A quill as long as a sword, point down
  second: stack(4, 32, 46, (n) => {
    const s = [1, 0, -1, 0][n];
    return [coil(n, true, -19, 13, 11, true), poly([[-3.4, 9], [3.4, 9], [2.2, 15], [0, 21], [-2.2, 15]], (x, _y, deep) => (deep < 1 ? IVORY[0] : x > 0 ? SNOW : IVORY[2])), quill([0.5, 14], 90 + s * 3, 34, [12, 9, 12, 6][n], RAVEN, VERMILION, s * 2), coil(n, false, -19, 13, 11, true)];
  }),
  best: stack(3, 60, 84, fall),
  avatar: stack(4, 120, 110, monkAvatar),
  // One stroke of a wide brush, almost closed, that goes around
  crest: {
    frames: 4, w: 96, h: 96,
    at: (n, x, y) => {
      const d = Math.hypot(x, y * 1.02);
      if (d < 28 || d > 45.5) return null;
      const t = wrap(Math.atan2(y, x) / TAU - n / 4 + 0.1, 1);
      if (t > 0.9) return null;
      const wide = 6.6 * Math.pow(Math.sin(Math.min(1, t * 1.15 + 0.12) * Math.PI), 0.6) + 0.6;
      const v = (d - 37 + Math.sin(t * 9) * 1.2) / wide;
      if (Math.abs(v) > 1) return null;
      // The brush runs out of ink
      if (t < 0.42 && hash2(Math.floor(v * 4), Math.floor(t * 6 + v), 5) < 0.75 - t * 1.5) return null;
      return v > 0.62 ? VERMILION : v < -0.66 ? VIOLET : v > 0.1 ? MIST : SNOW;
    },
  },
};

const monk: FusionArt = {
  colors: [
    { skin: '#eab594', hair: '#eef4ff', primary: '#3b2f78', secondary: '#dc3b2e', accent: '#a8f0ff', metal: '#8f86d8', boot: '#2f2752', glow: '#bff4ff' },
    { skin: '#c98f6a', hair: '#ffe9b0', primary: '#5a1f3a', secondary: '#1fa088', accent: '#ffd05a', metal: '#d08a9a', boot: '#3a1c2c', glow: '#fff0a8' },
  ],
  aura: [['#ff4a34', '#d4f6ff'], ['#18b894', '#fff0b0']],
  line: ['#160c2c', '#280c18'],
  tones: DUSK,
  kit: monkKit,
  head: MONK_HEAD,
  palette: (c) => {
    const feather = ramp(c.boot);
    return { f: feather[1], F: mix(feather[1], hex(c.metal), 0.6), b: hex('#ead6ae'), B: hex('#a8826e'), n: hex('#fffae4'), g: hex(c.glow), k: NIGHT };
  },
  face: [14, 25],
  poses: monkPoses,
  fx: monkFx,
};

export const kairo: [FusionArt, FusionArt] = [storm, monk];
