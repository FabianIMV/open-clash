// ============================================================================
// The two fusions of Boldo.
// Bear in Bloom (the inverse form commands): the rotten trunk got its spring. Its
// bark is new and pale, a meadow grows on its back, every wound is full of flowers
// (one of its eyes too), and green sap shines where there should be blood.
// Giant of the Mushrooms (the awakened form commands): the giant of the forest wears
// the pelt of the bear, with its jaw for a hood and its paws for gloves, and carries
// on his back mushrooms as big as trees.
// ============================================================================

import { TAU, type FusionArt, type FxArt } from '../art';
import { along, dark, lerp, RAD, type Colors } from '../kit';
import { hash2, hex, mix, type RGBA } from '../pixels';
import { RigPainter, type Bones, type FullPose, type Pt, type Ramp } from '../rig';

// ------------------------------------------------------------ shared pieces

const WHITE = hex('#ffffff');
const flat = (c: RGBA): Ramp => [c, c, c];
const tint = (c: string, shade: string, light: string, k = 0.5, j = 0.45): Ramp => [mix(hex(c), hex(shade), k), hex(c), mix(hex(c), hex(light), j)];
const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;

/** A line of limbs, thinner each time. */
function vine(p: RigPainter, pts: Pt[], r0: number, r1: number, c: Ramp): void {
  const n = pts.length - 1;
  for (let i = 0; i < n; i++) p.limb(pts[i], pts[i + 1], r0 + ((r1 - r0) * i) / n, r0 + ((r1 - r0) * (i + 1)) / n, c);
}

/** A leaf: wide in the middle, with a point. */
function leaf(p: RigPainter, at: Pt, deg: number, long: number, r: number, c: Ramp): void {
  const mid = along(at, deg, long * 0.42);
  p.limb(at, mid, r * 0.45, r, c);
  p.limb(mid, along(at, deg, long), r, 0.4, c);
}

interface Petals {
  petal: Ramp;
  heart: Ramp;
  /** Between one petal and the next. */
  fold: RGBA;
}

/** An open flower. `k` squashes it, for one that looks to a side. */
function bloom(p: RigPainter, at: Pt, r: number, m: Petals, turn = 0, k = 1, line?: RGBA): void {
  for (let i = 0; i < 5; i++) {
    const go = (d: number): Pt => [at[0] + Math.cos((turn + i * 72) * RAD) * d * k, at[1] - Math.sin((turn + i * 72) * RAD) * d];
    p.limb(go(r * 0.34), go(r * 0.66), r * 0.24, r * 0.38, m.petal);
    if (r > 6) p.end(m.fold);
  }
  p.end(line);
  p.ball(at, Math.max(1, r * 0.3), m.heart);
  p.end(m.fold);
}

/** A flower that hangs like a bell, with light inside. */
function bell(p: RigPainter, at: Pt, deg: number, r: number, m: Petals, line?: RGBA): void {
  const mouth = along(at, deg, r * 1.5);
  p.ball(along(at, deg, r * 2.1), r * 0.42, m.heart);
  p.end(line);
  p.limb(at, mouth, r * 0.5, r * 0.95, m.petal);
  for (const s of [-1, 1]) p.limb(mouth, along(along(mouth, deg, r * 0.6), deg + 90 * s, r * 0.95), r * 0.5, r * 0.25, m.petal);
  p.end(line);
}

interface Shroom {
  cap: Ramp;
  wart: Ramp;
  gill: Ramp;
  stem: Ramp;
}

/** Across, up, and how big. */
const WARTS = [[-0.52, 0.36, 0.17], [-0.06, 0.7, 0.2], [0.44, 0.42, 0.16], [0.04, 0.24, 0.12]];

/** The hat of a mushroom that looks to `deg`: a dome with warts, and the gills with light under it. */
function hat(p: RigPainter, at: Pt, deg: number, r: number, m: Shroom, line?: RGBA, tall = 0.86): void {
  const [ux, uy] = [Math.cos(deg * RAD), -Math.sin(deg * RAD)];
  const h = r * tall;
  const px = Math.max(1, r / 14);
  for (let y = Math.floor(at[1] - r - 1); y <= at[1] + r + 1; y++) {
    for (let x = Math.floor(at[0] - r - 1); x <= at[0] + r + 1; x++) {
      const [dx, dy] = [x - at[0], y - at[1]];
      const u = dx * ux + dy * uy;
      const v = dy * ux - dx * uy;
      if (u < 0) {
        const e = Math.hypot(v / (r * 0.86), u / (r * 0.34));
        if (e <= 1) p.px(x, y, e > 0.86 ? m.gill[0] : Math.floor(v / (1.5 * px) + 40) % 2 ? m.gill[1] : m.gill[0]);
        continue;
      }
      const [a, b] = [v / r, u / h];
      if (a * a + b * b > 1) continue;
      let wart = false;
      for (const w of WARTS) if ((a - w[0]) ** 2 + ((b - w[1]) * tall) ** 2 < w[2] * w[2]) wart = true;
      const lit = -(dy / r) * 0.85 - (dx / r) * 0.35;
      p.px(x, y, wart ? m.wart[lit > 0.3 ? 2 : 1] : u < 1.4 * px ? m.cap[0] : lit > 0.52 ? m.cap[2] : lit < 0.12 ? m.cap[0] : m.cap[1]);
    }
  }
  p.end(line);
}

/** The whole mushroom, with its foot bent to `deg`. */
function toadstool(p: RigPainter, root: Pt, deg: number, long: number, r: number, m: Shroom, bend = 0, line?: RGBA): void {
  const mid = along(root, deg - bend, long * 0.55);
  const top = along(mid, deg + bend, long * 0.45);
  p.limb(root, mid, r * 0.3, r * 0.22, m.stem);
  p.limb(mid, top, r * 0.22, r * 0.2, m.stem);
  p.end(line);
  hat(p, top, deg + bend, r, m, line);
}

/** Points that turn with the head: `fwd` towards the face, `up` from where it starts. */
function skull(b: Bones, pose: FullPose, from: Pt): (fwd: number, up: number) => Pt {
  const a = pose.spin + pose.tilt + pose.lean * 0.35;
  const at: Pt = [b.neck[0] + from[0] * b.zoom, b.neck[1] + from[1] * b.zoom];
  return (fwd, up) => along(along(at, -a, fwd * b.zoom), 90 - a, up * b.zoom);
}
const headTurn = (pose: FullPose): number => -(pose.spin + pose.tilt + pose.lean * 0.35);

// ------------------------------------------------------------ Bear in Bloom

interface Spring {
  wood: Ramp;
  leaf: Ramp;
  moss: Ramp;
  sap: Ramp;
  pink: Petals;
  white: Petals;
}
const springOf = (c: Colors): Spring => ({
  wood: tint(c.skin, c.boot, '#fff4d0', 0.5, 0.4),
  leaf: tint(c.accent, c.boot, '#fbffc0', 0.5, 0.45),
  moss: tint(c.hair, c.boot, '#d8ff9a', 0.5, 0.35),
  sap: [mix(hex(c.glow), hex(c.hair), 0.5), hex(c.glow), mix(hex(c.glow), WHITE, 0.75)],
  pink: { petal: tint(c.secondary, '#7a1f6a', '#fff4f4', 0.42, 0.55), heart: ramp3('#ffd84a', '#c96a1e'), fold: mix(hex(c.secondary), hex('#7a1450'), 0.62) },
  white: { petal: [mix(hex(c.metal), hex(c.secondary), 0.55), mix(hex(c.metal), WHITE, 0.4), WHITE], heart: [mix(hex(c.glow), hex(c.hair), 0.5), hex(c.glow), WHITE], fold: mix(hex(c.secondary), hex(c.boot), 0.45) },
});
function ramp3(c: string, shade: string): Ramp {
  return [mix(hex(c), hex(shade), 0.6), hex(c), mix(hex(c), WHITE, 0.6)];
}

const BEAR_HEAD = [
  '..........................',
  '..........................',
  '....................jj....',
  '...jjj..........l..jbbj...',
  '..jbbbj...l..ll.lljbkkb...',
  '..jbkkbel.ellllleljbkkb...',
  '..jbkkbeelleelleeelbkb....',
  '...bbbeeleeeeleeeeebb.....',
  '...bbeeeebeeebeeebeeb.....',
  '..bbqqqebbbeEbbeEbbbbb....',
  '..bqQQQqbqqqqbbbbbbbbb....',
  '.bbqQQpqqQQQqkkkkkbbbbb...',
  '.bbbqpPyypQQqkgggkbbjjkk..',
  '.Bbqqqyxxypqkkgwgkbjjjkkk.',
  '.BqQQpyxxyqqkkkggkbjbbbkkj',
  '.BqQQpPyypQQqkkkkbbbbbbbkj',
  '.BBqqqqqppQQqbbbbbbbbbbbb.',
  '.BBbbbkqQqqqbbkkkkkkkkkkk.',
  '..BbbbkqQqbbbkttkkttkktt..',
  '..BBbbbkqbbbktkkkkkkkkk...',
  '..BBBbbbbgbbkkkgkkkkktk...',
  '...BBBbbbgbbbkkttkktkkb...',
  '....BBBBBgbbbbbkkkkbbb....',
  '......BBBBBBBBbbbbbbB.....',
];

const T1: FusionArt['tones'] = ['#fffdf0', '#ffc2dc', '#ff6fae', '#3f9a52', '#12302e'];
const BEAR_COLORS: Colors = { skin: '#8a5f4a', hair: '#3f9a48', primary: '#d2c6a4', secondary: '#ff7fb6', accent: '#8ccf4a', metal: '#fff2d6', boot: '#122b2e', glow: '#6dffa0' };
const BEAR_AT: Pt = [11, 13];

const bear: FusionArt = {
  colors: [BEAR_COLORS, { skin: '#a37bb8', hair: '#1f9488', primary: '#474a94', secondary: '#ffc83f', accent: '#3fd0a4', metal: '#f4ecff', boot: '#10122e', glow: '#7df0ff' }],
  aura: [['#ff7fb6', '#e6ffd8'], ['#5a6bff', '#fff0b0']],
  line: ['#1c2a2c', '#0c0e30'],
  tones: T1,
  kit: (c, lead) => {
    const m = springOf(c);
    return {
      ...lead,
      behind: (p, b, pose, ph) => {
        const z = b.zoom;
        // The meadow on its back: long stems that the wind moves
        const up = angle(b.hip, b.neck);
        const blow = pose.wind[0] * 0.9 + Math.sin(ph) * 4;
        const stems: Array<[number, number, number, number]> = [[-0.02, 24, 24, 0], [0.34, 30, 14, 1], [0.62, 27, 26, 2], [0.9, 24, 4, 1]];
        for (const [u, long, open, kind] of stems) {
          const root = along(lerp(b.hip, b.neck, u), up + 90, 8 * z);
          // On two legs it does not lie down behind it
          const deg = 112 + (up - 50) * 0.3 + open * 0.9 + blow * 0.5 - u * 34;
          const mid = along(root, deg, long * 0.55 * z);
          const top = along(mid, deg + 8 + blow, long * 0.45 * z);
          vine(p, [root, mid, top], 1.3 * z, 0.9 * z, m.moss);
          p.end();
          leaf(p, lerp(root, mid, 0.8), deg - 48, 8 * z, 2 * z, m.leaf);
          p.end();
          if (kind === 1) {
            const drop = along(top, deg + 70, 4 * z);
            p.limb(top, drop, 0.9 * z, 0.7 * z, m.moss);
            bell(p, drop, 250 + blow, 3.6 * z, m.white);
          } else bloom(p, top, (kind ? 6 : 5.4) * z, m.pink, deg + ph * 4);
        }
        // Vines behind the hips
        p.ribbon([b.hip[0] - 7 * z, b.hip[1] - 2 * z], [pose.wind[0] * 0.8 + 2, pose.wind[1] - 3], z, 15, 1.7, m.moss, ph);
        p.end();
        lead.behind?.(p, b, pose, ph);
      },
      over: (p, b, pose, ph) => {
        const z = b.zoom;
        lead.over?.(p, b, pose, ph);
        const up = angle(b.hip, b.neck);
        const on = (u: number, out: number): Pt => along(lerp(b.hip, b.neck, u), up + 90, out * z);
        // Where the bark broke: flowers in the hole, and sap that falls from it
        for (const [u, out, long] of [[0.16, -8, 5], [0.4, -9, 8]]) {
          const from = on(u, out);
          const end: Pt = [from[0], from[1] + (long + Math.sin(ph + u * 9) * 1.5) * z];
          p.limb(from, end, 0.5 * z, 0.6 * z, m.sap);
          p.ball(end, 1.5 * z, m.sap);
          p.end();
        }
        bloom(p, on(0.3, -5), 4.4 * z, m.white, 20);
        bloom(p, on(0.1, 10), 5 * z, m.pink, 10);
        bloom(p, on(0.52, 15), 4.6 * z, m.pink, 40);
        // A mane of leaves
        const s = skull(b, pose, BEAR_AT);
        const t = headTurn(pose);
        const breath = Math.sin(ph) * 2;
        for (const [k, c2] of [dark(m.leaf), m.leaf].entries()) {
          for (let i = 0; i < 6; i++) leaf(p, s(-4, 11), t + 96 + i * 30 + k * 15 + breath, (19 - k * 3) * z, 3.4 * z, c2);
          p.end();
        }
        // The dead branch of its head is a tree again
        for (const [x, deg, long, r] of [[4, 62, 15, 1.6], [-5, 108, 19, 2]]) {
          const root = s(x, 17);
          const fork = along(root, t + deg, long * 0.5 * z);
          const tips = [along(fork, t + deg + 26, long * 0.62 * z), along(fork, t + deg - 34, long * 0.5 * z)];
          p.limb(root, fork, r * z, r * 0.8 * z, m.wood);
          for (const q of tips) p.limb(fork, q, r * 0.8 * z, 0.6 * z, m.wood);
          p.end();
          leaf(p, fork, t + deg + 80, 6 * z, 1.7 * z, m.leaf);
          p.end();
          tips.forEach((q, i) => bloom(p, q, (i ? 3.6 : 4.4) * z, i ? m.white : m.pink, 30 * i + 15));
        }
      },
      front: (p, b, pose) => {
        const z = b.zoom;
        lead.front?.(p, b, pose);
        // Flowers in the wounds of the arm
        const q = lerp(b.elbowN, b.handN, 0.45);
        const n: Pt = [b.shoulderN[0] - 5 * z, b.shoulderN[1] - 1 * z];
        for (const d of [190, 245, 130]) leaf(p, n, d, 9 * z, 2.4 * z, m.leaf);
        p.end();
        bloom(p, n, 5.2 * z, m.white, 54);
        bloom(p, q, 3.8 * z, m.white, 10);
        p.limb([q[0] - 1 * z, q[1] + 3.6 * z], [q[0] - 1 * z, q[1] + 6 * z], 0.5 * z, 1.4 * z, m.sap);
        p.end();
      },
    };
  },
  head: {
    calm: BEAR_HEAD,
    shout: {
      17: '.BBbbbkqQqqqbkkkkkkkkkkkk.',
      18: '..BbbbkqQqbbkttkkttkkttk..',
      19: '..BBbbbkqbbbktkkggggkkkk..',
      20: '..BBBbbbbgbbkkkggwwggkkk..',
      21: '...BBBbbbgbbkkkggggggkkb..',
      22: '....BBBBBgbbbkktkkkktkkb..',
      23: '......BBBBBbbbkttkkttbb...',
    },
    hurt: {
      11: '.bbqQQpqqQQQqkkkkkbbbbb...',
      12: '.bbbqpPyypQQqkkkkkbbjjkk..',
      13: '.Bbqqqyxxypqkggggkbjjjkkk.',
      14: '.BqQQpyxxyqqkkkkkkbjbbbkkj',
    },
  },
  headAt: BEAR_AT,
  palette: (c) => {
    const m = springOf(c);
    const [B, b, j] = tint(c.primary, '#4a3f63', '#fffbe8', 0.5, 0.5);
    return { B, b, j, E: m.moss[0], e: m.moss[1], l: m.leaf[2], P: m.pink.fold, p: m.pink.petal[0], q: m.pink.petal[1], Q: m.pink.petal[2], y: m.pink.heart[1], x: m.pink.heart[2], g: hex(c.glow), w: WHITE, k: hex(c.boot), t: WHITE };
  },
  face: [34, 78],
  poses: {
    // Awake again: the head high, and a paw in the air, looking for something to embrace
    stand: { hip: [-11, -1], lean: 40, tilt: -18, footN: [-18, 0], footF: [-1, 0], handN: [4, 27], handF: [20, 12], wind: [6, -3] },
    crouch: { hip: [-11, 6], lean: 56, tilt: -22, footN: [-19, 0], footF: [-2, 0], handN: [7, 22], handF: [19, 13], wind: [6, 0] },
    light_a: { hip: [-11, 0], lean: 30, tilt: -12, footN: [-18, 0], footF: [-1, 0], handN: [2, 24], handF: [4, -4] },
    // Slaps from above, with the paw open
    light_c: { hip: [-4, 1], lean: 46, tilt: -20, footN: [-17, 0], footF: [7, 0], handN: [2, 24], handF: [26, 7], wind: [11, -4], arcs: [{ at: [18, 30], r: 20, from: 126, to: -20, thick: 5 }] },
    light2_c: { hip: [-3, 0], lean: 38, tilt: -24, footN: [-17, 0], footF: [8, 0], handN: [25, -4], handF: [10, 16], face: 'shout', wind: [11, 2], arcs: [{ at: [16, 30], r: 23, from: -56, to: 74, thick: 5 }] },
    low_c: { hip: [-6, 7], lean: 62, tilt: -26, footN: [-19, 0], footF: [2, 0], handN: [22, 16], handF: [14, 15], wind: [9, 3], arcs: [{ at: [10, 7], r: 30, from: 200, to: 350, thick: 5, flat: 0.28 }] },
    // As tall as a tree, and then all of it falls to one side
    heavy_a: { hip: [-9, -2], lean: -4, tilt: -20, footN: [-17, 0], footF: [2, 0], handN: [-19, -10], handF: [6, -22], face: 'shout', wind: [1, 6] },
    heavy_c: { hip: [1, 4], lean: 64, tilt: -30, footN: [-19, 0], footF: [11, 0], handN: [25, 12], handF: [21, 14], face: 'shout', wind: [14, -8], arcs: [{ at: [8, 28], r: 38, from: 142, to: -40, thick: 10 }] },
    sweep_a: { hip: [-11, 6], lean: 40, tilt: -14, footN: [-19, 0], footF: [-2, 0], handN: [-21, 6], handF: [10, 20] },
    sweep_c: { hip: [-4, 8], lean: 74, tilt: -34, footN: [-20, 0], footF: [4, 0], handN: [26, 12], handF: [-2, 16], face: 'shout', wind: [9, 8], arcs: [{ at: [6, 6], r: 41, from: 190, to: 352, thick: 8, flat: 0.24 }] },
    air_light_c: { hip: [-4, -2], lean: 38, tilt: -20, footN: [-15, 9], footF: [2, 12], handN: [2, 14], handF: [26, 7], wind: [7, 7] },
    air_heavy_a: { hip: [-6, -3], lean: 2, tilt: -18, footN: [-14, 8], footF: [3, 11], handN: [-18, -12], handF: [8, -21], face: 'shout', wind: [3, 6] },
    air_heavy_c: { hip: [-2, -1], lean: 68, tilt: -32, footN: [-20, 11], footF: [-6, 14], handN: [24, 14], handF: [22, 16], face: 'shout', wind: [9, 11], arcs: [{ at: [6, 24], r: 36, from: 120, to: -62, thick: 9 }] },
    sky_a: { hip: [-6, -4], lean: -6, tilt: -22, footN: [-14, 10], footF: [4, 13], handN: [-24, -4], handF: [22, -14], face: 'shout', wind: [2, -10] },
    sky_c: { hip: [-4, 0], lean: 80, tilt: -36, footN: [-25, 12], footF: [-16, 17], handN: [18, 18], handF: [24, 12], face: 'shout', wind: [4, 17], arcs: [{ at: [6, 12], r: 35, from: 24, to: -170, thick: 10, flat: 0.6 }] },
    power_a: { hip: [-11, 6], lean: 66, tilt: 6, head: [-3, 3], footN: [-19, 0], footF: [-2, 0], handN: [12, 20], handF: [18, 16], wind: [2, -8] },
    // It opens like a flower does
    power_b: { hip: [-7, -2], lean: -8, tilt: -40, footN: [-17, 0], footF: [5, 0], handN: [-25, -3], handF: [23, -12], face: 'shout', wind: [0, -14] },
    // It plants the seed with a paw, and waits
    special_a: { hip: [-10, 1], lean: 40, tilt: -4, footN: [-18, 0], footF: [0, 0], handN: [-6, 22], handF: [10, 6], wind: [-3, -5] },
    special_c: { hip: [-5, 5], lean: 66, tilt: -20, footN: [-20, 0], footF: [4, 0], handN: [0, 22], handF: [22, 17], face: 'shout', wind: [8, -10] },
    special_d: { hip: [-7, 3], lean: 54, tilt: -26, footN: [-19, 0], footF: [3, 0], handN: [2, 24], handF: [21, 12], wind: [8, -6] },
    skill_a: { hip: [-10, 5], lean: 62, tilt: 0, footN: [-19, 0], footF: [-1, 0], handN: [10, 21], handF: [17, 18], wind: [2, -9] },
    // It calls the other one
    skill_c: { hip: [-7, -2], lean: 10, tilt: -38, footN: [-17, 0], footF: [4, 0], handN: [4, 20], handF: [24, -8], face: 'shout', wind: [4, -12] },
    skill_d: { hip: [-7, -1], lean: 16, tilt: -30, footN: [-17, 0], footF: [4, 0], handN: [6, 20], handF: [25, -2], face: 'shout', wind: [5, -9] },
    // Spring Is Hungry: on two legs, one paw and then the other, and the last with everything
    super_a: { hip: [-8, -2], lean: -10, tilt: -30, footN: [-17, 0], footF: [4, 0], handN: [-24, -8], handF: [20, -17], face: 'shout', wind: [0, -14] },
    super_b: { hip: [-5, 0], lean: 14, tilt: -20, footN: [-18, 0], footF: [6, 0], handN: [-10, -22], handF: [24, 14], face: 'shout', wind: [8, -10], arcs: [{ at: [14, 28], r: 26, from: 110, to: -40, thick: 7 }] },
    super_c: { hip: [-4, 1], lean: 26, tilt: -26, footN: [-18, 0], footF: [7, 0], handN: [21, 17], handF: [17, -19], face: 'shout', wind: [10, -8], arcs: [{ at: [8, 30], r: 30, from: 130, to: -36, thick: 7 }] },
    super_d: { hip: [-1, 6], lean: 72, tilt: -44, footN: [-20, 0], footF: [9, 0], handN: [20, 18], handF: [25, 12], face: 'shout', wind: [12, -14], arcs: [{ at: [8, 26], r: 42, from: 150, to: -34, thick: 11 }] },
    // It sits down to smell the flower of its paw
    win_a: { hip: [-9, 4], lean: 14, tilt: 4, footN: [-14, 0], footF: [8, 0], handN: [2, 20], handF: [20, 6], wind: [5, -4] },
    win_b: { hip: [-9, 6], lean: 4, tilt: -8, footN: [-12, 0], footF: [10, 1], handN: [6, 18], handF: [22, 1], wind: [5, -7] },
  },
  fx: {} as FusionArt['fx'],
};

// ------------------------------------------------------------ Giant of the Mushrooms

interface Fungus extends Shroom {
  fur: Ramp;
  bone: Ramp;
  wood: Ramp;
  lichen: Ramp;
  light: Ramp;
}
const fungusOf = (c: Colors): Fungus => ({
  cap: tint(c.secondary, '#1a1c5a', '#e6fff0', 0.5, 0.42),
  wart: [mix(hex(c.metal), hex(c.secondary), 0.3), hex(c.metal), WHITE],
  gill: [mix(hex(c.glow), hex(c.secondary), 0.62), hex(c.glow), WHITE],
  stem: tint(c.metal, c.boot, '#ffffff', 0.4, 0.4),
  fur: tint(c.primary, c.boot, '#ffc48a', 0.55, 0.32),
  bone: tint(c.metal, c.boot, '#ffffff', 0.4, 0.6),
  wood: tint(c.skin, c.boot, '#fff0b8', 0.5, 0.36),
  lichen: tint(c.hair, c.boot, '#fbffe0', 0.45, 0.45),
  light: [mix(hex(c.glow), hex(c.secondary), 0.45), hex(c.glow), WHITE],
});

/** Locks of fur that hang from a line. */
function fringe(p: RigPainter, a: Pt, b: Pt, n: number, deg: number, long: number, r: number, c: Ramp, seed = 3): void {
  for (let i = 0; i <= n; i++) {
    const at = lerp(a, b, i / n);
    p.limb(at, along(at, deg + (hash2(i, seed, 2) - 0.5) * 26, long * (0.72 + hash2(i, seed, 5) * 0.5)), r, 0.4, i % 2 ? c : [c[0], c[0], c[1]]);
  }
}

/** A paw over his hand, with its claws. */
function paw(p: RigPainter, elbow: Pt, hand: Pt, z: number, open: number, fur: Ramp, bone: Ramp, line?: RGBA): void {
  const deg = angle(elbow, hand);
  for (const k of [-1.35, -0.45, 0.45, 1.35]) {
    const root = along(hand, deg + k * open, 4.6 * z);
    const mid = along(root, deg + k * open * 0.7, 3.4 * z);
    p.limb(root, mid, 1.6 * z, 1.3 * z, bone);
    p.limb(mid, along(mid, deg + k * open * 0.5 - 34, 4 * z), 1.3 * z, 0.4 * z, bone);
  }
  p.end(line);
  p.limb(along(hand, deg, -1.6 * z), along(hand, deg, 1.6 * z), 5.8 * z, 5.2 * z, fur);
  for (const k of [-1, 0, 1]) p.ball(along(hand, deg + k * open * 0.9, 4.6 * z), 2.1 * z, fur);
  p.end(line);
}

const HOOD = [
  '...........................',
  '..ff...............fff.....',
  '.fFFf.............fFFFf....',
  '.FrrFf...fffff...fFrrFF....',
  '.FrrFfffffFFFfffffFrrFF....',
  '..FFFFfFFFFFFFFFfFFFFF.....',
  '..FFFFFFDFFFFFFDFFFFFFff...',
  '.FFFFFDDFFFFFFFFDDFFFFFfff.',
  '.FFFFkkkkFFFFFkkkkFFFffffkk',
  'DFFFFkkGkFFFFFkkGkFFFFFffkk',
  'DFFFFFkkkFFFFFkkkFFFFFFFFk.',
  'DFFFFFFFFFDFFFFFFFDFFFFFFD.',
  'DDFFDDDDDDDDDDDDDDDDDDFDDD.',
  'DDFDtDtkktkktkktkkttktkt...',
  '.DFDtSSkktSktSStSktSkt.....',
  '.DDDSSSSSSSSSSSSSSSSS......',
  '.DDDSssSkkkkSSSkkkkSs......',
  '.DDDsssSkgwgkSkgwgkSs......',
  '..DDsssssgggsssgggsss......',
  '..DDhsssSssssSSSsssshh.....',
  '..DhhhssshhhhhhhhsshhH.....',
  '...hihhhhihkkkkhhihhhH.....',
  '...hhihhhihhhhhhhhihhH.....',
  '...HhihhihhhihhhihhhhH.....',
  '....hhhhhhhhihhhihhhH......',
  '....HhhHhhhhhhhhHhhH.......',
  '.....HH.HhhHhhhH.HH........',
  '.........HH.HhH............',
];

const T2: FusionArt['tones'] = ['#f6fff4', '#a4ffd4', '#1fb0a0', '#8a3f28', '#2a1420'];
const GIANT_COLORS: Colors = { skin: '#b59a62', hair: '#c3cf8e', primary: '#8a3f28', secondary: '#1ba79c', accent: '#ffc24f', metal: '#f3e8cc', boot: '#2f1826', glow: '#a4ffd4' };
const HOOD_AT: Pt = [5, 5];

const giant: FusionArt = {
  colors: [GIANT_COLORS, { skin: '#4a7180', hair: '#ffd9b0', primary: '#d9deea', secondary: '#d43a86', accent: '#7df0c0', metal: '#fff4dc', boot: '#1f2348', glow: '#ffe07a' }],
  aura: [['#1fc0a8', '#fff0c0'], ['#ff5fa8', '#fff6d0']],
  line: ['#26101c', '#1a1a44'],
  tones: T2,
  kit: (c, lead) => {
    const m = fungusOf(c);
    const amber = tint(c.accent, c.primary, '#ffffff', 0.4, 0.6);
    const open = (pose: FullPose) => (pose.face === 'calm' ? 26 : 36);
    return {
      ...lead,
      upper: m.wood,
      fore: m.fur,
      hand: m.fur,
      thigh: m.fur,
      shin: m.wood,
      boot: dark(m.fur),
      // The same bark in rings, and the heart that did not go out
      trunk: (u, v) => {
        const d = Math.hypot((u - 0.36) * 1.8, v - 0.3);
        if (d < 0.16) return m.light;
        if (d < 0.3) return amber;
        if (d < 0.4) return flat(m.wood[0]);
        return Math.floor(u * 12 + v * 2.4) % 4 === 0 ? [m.wood[0], m.wood[0], m.wood[1]] : m.wood;
      },
      behind: (p, b, pose, ph) => {
        const z = b.zoom;
        const up = angle(b.hip, b.neck);
        const at = (u: number, out: number): Pt => along(lerp(b.hip, b.neck, u), up + 90, out * z);
        const sway = Math.sin(ph) * 2 + pose.wind[0] * 0.5;
        // On his back there is no room under him: they come out by the side
        const lying = pose.spin < -30;
        const way = (deg: number, side: number) => (lying ? side : up + deg);
        // Three mushrooms like three trees
        toadstool(p, at(0.45, lying ? 0 : 6), way(66, 74) + sway, 23 * z, 9 * z, m, 12);
        toadstool(p, at(1.02, lying ? 0 : 3), way(8, 126) + sway * 0.7, 25 * z, 9.6 * z, m, 6);
        toadstool(p, at(0.82, lying ? 0 : 7), way(34, 98) + sway, (lying ? 20 : 30) * z, 14.5 * z, m, 10);
        // The pelt falls down his back
        const low: Pt = [b.hip[0] - (8 + pose.wind[0] * 0.55) * z, Math.min(b.ground[1] - 11 * z, b.hip[1] + (6 - pose.wind[1] * 0.35) * z)];
        const back = at(0.9, 6);
        const mid: Pt = [(back[0] + low[0]) / 2 - 4 * z, (back[1] + low[1]) / 2];
        fringe(p, mid, low, 3, 205, 9 * z, 3 * z, m.fur, 4);
        fringe(p, [low[0] - 4 * z, low[1]], [low[0] + 6 * z, low[1] + 1 * z], 4, 262 - pose.wind[0], 10 * z, 2.8 * z, m.fur, 6);
        p.limb(back, mid, 7.4 * z, 8.4 * z, m.fur);
        p.limb(mid, low, 8.4 * z, 6.4 * z, m.fur);
        p.end();
      },
      over: (p, b, pose, ph) => {
        const z = b.zoom;
        // Moss for a skirt, with a few small mushrooms on the belt
        for (let k = 0; k < 6; k++) {
          const at: Pt = [b.hip[0] + (k * 3 - 7.6) * z, b.hip[1] - 1 * z];
          p.limb(at, [at[0] - pose.wind[0] * 0.15 * z, at[1] + (7.4 + Math.sin(ph + k) + (k % 2) * 2) * z], 2.5 * z, 0.6 * z, k % 2 ? m.lichen : dark(m.lichen));
        }
        p.end();
        p.limb([b.hip[0] - 8 * z, b.hip[1] - 1.6 * z], [b.hip[0] + 7.6 * z, b.hip[1] - 1.6 * z], 2 * z, 2 * z, m.fur);
        p.end();
        // The mantle over both shoulders, and the front paws tied on the chest
        const [n, f] = [b.shoulderN, b.shoulderF];
        const up = b.turn(90) - pose.lean;
        fringe(p, along(f, up, 1 * z), along(n, up, 1 * z), 6, up + 180, 8 * z, 2.6 * z, m.fur, 8);
        p.limb([f[0] + 2 * z, f[1]], n, 5 * z, 5.6 * z, m.fur);
        p.end();
        const knot = along(lerp(b.neck, b.hip, 0.2), up - 90, 8 * z);
        for (const s of [-1, 1]) {
          const end = along(knot, up + 184 + s * 34, 6 * z);
          p.limb(end, along(end, up + 180 + s * 20, 4.8 * z), 1.7 * z, 0.5 * z, m.bone);
          p.end();
          p.limb(knot, end, 1.6 * z, 2.3 * z, m.fur);
          p.end();
        }
        p.ball(knot, 2.4 * z, amber);
        p.end();
      },
      weapon: (p, b, pose) => {
        lead.weapon?.(p, b, { ...pose, prop: '' });
        paw(p, b.elbowF, b.handF, b.zoom, open(pose), dark(m.fur), dark(m.bone));
      },
      front: (p, b, pose) => {
        const z = b.zoom;
        const n: Pt = [b.shoulderN[0] - 2.6 * z, b.shoulderN[1] + 0.6 * z];
        // Where the paw ends, over the forearm
        const cuff = lerp(b.elbowN, b.handN, 0.12);
        fringe(p, along(cuff, angle(b.elbowN, b.handN) + 90, 3 * z), along(cuff, angle(b.elbowN, b.handN) - 90, 3 * z), 3, angle(b.handN, b.elbowN), 6 * z, 2.2 * z, m.fur, 5);
        p.end();
        paw(p, b.elbowN, b.handN, z, open(pose), m.fur, m.bone);
        // The shoulder of the pelt, where two more grew
        fringe(p, [n[0] - 4.6 * z, n[1] + 1 * z], [n[0] + 4 * z, n[1] + 2 * z], 4, 266 - pose.wind[0] * 0.6, 10 * z, 2.7 * z, m.fur, 7);
        p.limb([n[0] - 1.6 * z, n[1]], [n[0] + 1.6 * z, n[1] + 0.6 * z], 5.8 * z, 5.2 * z, m.fur);
        p.end();
        toadstool(p, [n[0] - 4 * z, n[1] - 1 * z], 146, 7 * z, 5 * z, m, 4);
        toadstool(p, [n[0] - 1 * z, n[1] - 4 * z], 104, 5 * z, 3.6 * z, m);
      },
    };
  },
  head: {
    calm: HOOD,
    shout: {
      20: '..DhhhsshhkkkkkkhsshhH.....',
      21: '...hihhhhkkggggkkhhhhH.....',
      22: '...hhihhhkkkggkkkhihhH.....',
      23: '...HhihhihhkkkkhhhhhhH.....',
    },
    hurt: {
      16: '.DDDSssSSSSSSSSSSSSSs......',
      17: '.DDDsssSkkkkkSkkkkkSs......',
      18: '..DDssssskkksssskksss......',
      21: '...hihhhkkkkkkkkhihhhH.....',
    },
  },
  headAt: HOOD_AT,
  palette: (c) => {
    const m = fungusOf(c);
    return { D: m.fur[0], F: m.fur[1], f: m.fur[2], r: mix(m.fur[0], hex(c.boot), 0.5), G: m.cap[1], t: m.bone[2], S: mix(m.wood[0], hex(c.boot), 0.25), s: m.wood[1], H: m.lichen[0], h: m.lichen[1], i: m.lichen[2], k: mix(hex(c.boot), hex('#000000'), 0.35), g: m.light[1], w: WHITE };
  },
  face: [18, 66],
  poses: {
    // Bent under what he carries, with the paws open in front of him
    stand: { hip: [-3, 2], lean: 18, tilt: -8, footN: [-15, 0], footF: [9, 0], handN: [2, 15], handF: [19, 7], wind: [6, -4] },
    crouch: { hip: [-4, 8], lean: 30, tilt: -10, footN: [-15, 0], footF: [8, 0], handN: [8, 14], handF: [19, 8] },
    block: { hip: [-4, 3], lean: 12, tilt: 2, footN: [-15, 0], footF: [6, 0], handN: [14, 1], handF: [15, -5] },
    dash: { hip: [2, 4], lean: 42, tilt: -18, footN: [-18, 4], footF: [9, 0], handN: [6, 15], handF: [20, 8], wind: [13, 1] },
    light_a: { hip: [-3, 2], lean: 8, handN: [0, 14], handF: [4, -4] },
    light_c: { hip: [3, 3], lean: 26, tilt: -10, footF: [14, 0], footN: [-14, 0], handN: [-6, 13], handF: [22, 6], wind: [11, -3], arcs: [{ at: [18, 30], r: 18, from: 116, to: -24, thick: 5 }] },
    light2_c: { hip: [4, 3], lean: 30, tilt: -14, footF: [14, 0], footN: [-14, 0], handN: [22, -3], handF: [8, 12], face: 'shout', wind: [12, 0], arcs: [{ at: [17, 30], r: 20, from: -60, to: 66, thick: 5 }] },
    low_c: { hip: [0, 9], lean: 38, tilt: -14, footN: [-15, 0], footF: [12, 0], handN: [21, 13], handF: [12, 9], arcs: [{ at: [10, 7], r: 28, from: 200, to: 350, thick: 5, flat: 0.28 }] },
    // He lifts a mushroom of a fist from behind the back
    heavy_a: { hip: [-6, 2], lean: -14, tilt: -4, footN: [-16, 0], footF: [8, 0], handN: [-19, -9], handF: [10, 0], face: 'shout', wind: [2, 2] },
    heavy_c: { hip: [6, 6], lean: 44, tilt: -18, footF: [17, 0], footN: [-16, 0], handN: [21, 8], handF: [10, 16], face: 'shout', wind: [14, -6], arcs: [{ at: [8, 28], r: 37, from: 150, to: -30, thick: 9 }] },
    sweep_a: { hip: [-4, 8], lean: 26, footN: [-15, 0], footF: [8, 0], handN: [-19, 7], handF: [8, 14] },
    sweep_c: { hip: [1, 9], lean: 48, tilt: -20, footN: [-16, 0], footF: [13, 0], handN: [21, 14], handF: [-6, 15], face: 'shout', wind: [10, 4], arcs: [{ at: [4, 6], r: 38, from: 196, to: 352, thick: 8, flat: 0.24 }] },
    air_light_c: { hip: [1, -1], lean: 26, tilt: -10, footN: [-10, 9], footF: [7, 10], handN: [-7, 10], handF: [22, 7], wind: [7, 6] },
    air_heavy_a: { hip: [0, -1], lean: -12, footN: [-10, 8], footF: [6, 11], handN: [-18, -10], handF: [14, -14], face: 'shout' },
    air_heavy_c: { hip: [2, 0], lean: 48, tilt: -18, footN: [-14, 11], footF: [-1, 13], handN: [19, 12], handF: [21, 6], face: 'shout', wind: [8, 9], arcs: [{ at: [5, 24], r: 35, from: 118, to: -58, thick: 9 }] },
    sky_a: { hip: [0, -3], lean: -12, tilt: -10, footN: [-12, 10], footF: [9, 12], handN: [-21, -3], handF: [21, -8], face: 'shout', wind: [2, -10] },
    sky_c: { hip: [0, 0], lean: 60, tilt: -26, footN: [-18, 12], footF: [-9, 16], handN: [12, 18], handF: [21, 9], face: 'shout', wind: [3, 14], arcs: [{ at: [6, 12], r: 35, from: 24, to: -170, thick: 10, flat: 0.6 }] },
    power_a: { hip: [-3, 7], lean: 36, tilt: 10, footN: [-15, 0], footF: [10, 0], handN: [12, 8], handF: [14, 4], wind: [2, -6] },
    power_b: { hip: [-2, 0], lean: -12, tilt: -14, footN: [-16, 0], footF: [12, 0], handN: [-21, 4], handF: [22, -4], face: 'shout', wind: [0, -12] },
    // Embrace of Spores: open, and shut on itself so that everything flies out of the back
    special_a: { hip: [-3, 1], lean: -8, tilt: -8, footN: [-15, 0], footF: [10, 0], handN: [-21, 0], handF: [21, -4], face: 'shout', wind: [1, -4] },
    special_c: { hip: [2, 6], lean: 38, tilt: 4, footN: [-15, 0], footF: [13, 0], handN: [15, 3], handF: [13, 9], face: 'shout', wind: [9, -8] },
    special_d: { hip: [1, 4], lean: 26, tilt: -4, footN: [-15, 0], footF: [13, 0], handN: [16, 5], handF: [17, 0], wind: [7, -6] },
    // The Bramble Walks: he pushes it out of the floor
    skill_a: { hip: [-5, 7], lean: 34, tilt: -4, footN: [-16, 0], footF: [7, 0], handN: [-14, 13], handF: [2, 17], wind: [0, -5] },
    skill_c: { hip: [5, 6], lean: 40, tilt: -20, footN: [-16, 0], footF: [17, 0], handN: [19, 12], handF: [22, 3], face: 'shout', wind: [14, -4], arcs: [{ at: [10, 16], r: 26, from: -70, to: 40, thick: 7 }] },
    // The Forest Closes: he shows the size of the embrace, and closes it
    super_a: { hip: [-4, 6], lean: 32, tilt: 12, footN: [-16, 0], footF: [9, 0], handN: [13, 6], handF: [12, 11], wind: [3, -8] },
    super_b: { hip: [-3, 0], lean: -14, tilt: -16, footN: [-17, 0], footF: [13, 0], handN: [-21, -6], handF: [21, -10], face: 'shout', wind: [0, -10] },
    super_c: { hip: [0, 1], lean: 10, tilt: -16, footN: [-17, 0], footF: [14, 0], handN: [2, -21], handF: [19, -13], face: 'shout', wind: [6, -14] },
    super_d: { hip: [5, 7], lean: 46, tilt: -14, footN: [-18, 0], footF: [17, 0], handN: [20, 1], handF: [18, 11], face: 'shout', wind: [14, -8], arcs: [{ at: [20, 28], r: 24, from: 130, to: -4, thick: 7 }, { at: [20, 28], r: 24, from: -130, to: -4, thick: 7 }] },
    // The pelt is thick: he lies a bit higher than the others
    air_b: { hip: [0, 1], spin: -84, lean: -6, tilt: 8, footN: [4, -8], footF: [11, -3], handN: [6, -12], handF: [15, -6], face: 'hurt', head: [4, 0], wind: [0, -8] },
    down: { hip: [0, 12.5], spin: -90, lean: 0, footN: [3, -14], footF: [-1, -13], handN: [-6, 7], handF: [8, 12], face: 'hurt', head: [7, 0], tilt: 10, wind: [2, 6] },
    win_a: { hip: [-2, 2], lean: 14, footN: [-14, 0], footF: [10, 0], handN: [4, 14], handF: [17, 9] },
    // He sits, and the forest goes on without him
    win_b: { hip: [-4, 9], lean: 12, tilt: 6, footN: [-9, 0], footF: [15, 0], handN: [5, 13], handF: [17, 11], wind: [4, -3] },
  },
  fx: {} as FusionArt['fx'],
};

// ------------------------------------------------------------ the drawings, in the first colors of each one

/** An effect painted with the tools of the bodies, once for each frame. It never reaches the edge of its canvas. */
function drawn(frames: number, w: number, h: number, ink: RGBA, draw: (p: RigPainter, n: number) => void, standing = false): FxArt {
  const done: RigPainter[] = [];
  return {
    frames,
    w,
    h,
    standing,
    at: (n, x, y) => {
      if (!done[n]) {
        const p = (done[n] = new RigPainter(w, h));
        draw(p, n);
        for (let j = 0; j < h; j++) for (const i of [1, w - 2]) p.out.clear(i, j);
        for (let i = 0; i < w; i++) for (const j of standing ? [1] : [1, h - 2]) p.out.clear(i, j);
        p.out.outline(ink);
      }
      const c = done[n].out.get(Math.floor(x + w / 2), Math.floor(y + h / 2));
      return c[3] ? c : null;
    },
  };
}

/** A flat shape, by its corners. */
function fill(p: RigPainter, pts: Pt[], c: RGBA): void {
  const ys = pts.map((q) => q[1]);
  for (let y = Math.ceil(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const cut: number[] = [];
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length];
      if (a[1] <= y !== b[1] <= y) cut.push(a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]));
    });
    cut.sort((a, b) => a - b);
    for (let i = 0; i + 1 < cut.length; i += 2) for (let x = Math.ceil(cut[i]); x <= cut[i + 1]; x++) p.px(x, y, c);
  }
}

/** A point of a smooth curve through `knots`. */
function on(knots: Pt[], t: number): Pt {
  const n = knots.length - 1;
  const i = Math.min(n - 1, Math.max(0, Math.floor(t * n)));
  const k = t * n - i;
  const [a, b, c, d] = [knots[Math.max(0, i - 1)], knots[i], knots[i + 1], knots[Math.min(n, i + 2)]];
  const mid = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * k + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * k * k + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * k * k * k);
  return [mid(0), mid(1)];
}

/** A stroke along a curve, from `t0` to `t1`. `wide` says how thick it is on the way. */
function stroke(p: RigPainter, knots: Pt[], c: Ramp, wide: (t: number) => number, t0 = 0, t1 = 1, n = 12): void {
  for (let i = 0; i < n; i++) {
    const [a, b] = [i / n, (i + 1) / n];
    p.limb(on(knots, t0 + (t1 - t0) * a), on(knots, t0 + (t1 - t0) * b), wide(a), wide(b), c);
  }
}
const swell = (r: number) => (t: number) => 0.5 + (r - 0.5) * Math.sin(Math.PI * t);
const taper = (r0: number, r1: number) => (t: number) => r0 + (r1 - r0) * t;

const INK1 = hex('#14262a');
const B = springOf(BEAR_COLORS);
const BARK = tint(BEAR_COLORS.primary, '#4a3f63', '#fffbe8', 0.5, 0.5);
const SOIL = tint('#6d4a3c', '#1e1428', '#e8b884', 0.5, 0.35);
const PETAL = B.pink.petal;

/** Marks of birch: short dark lines that go across. */
function birch(p: RigPainter, a: Pt, b: Pt, r: number, n: number, seed: number): void {
  const d = angle(a, b);
  for (let i = 0; i < n; i++) {
    const at = along(lerp(a, b, (i + 0.5) / n), d + 90, (hash2(i, seed, 1) - 0.5) * r * 1.3);
    p.limb(along(at, d + 90, r * 0.24), along(at, d - 90, r * 0.2), 0.7, 0.6, flat(BARK[0]));
  }
  p.end(BARK[1]);
}

/** A petal, or a leaf, that the wind takes. */
function loose(p: RigPainter, at: Pt, deg: number, r: number, c: Ramp): void {
  leaf(p, at, deg, r * 2.4, r, c);
  p.end(INK1);
}

/** A bramble that whips, and flowers before it falls. */
const bearEdge = drawn(5, 68, 66, INK1, (p, n) => {
  const way: Pt[] = [[8, 13], [27, 8], [47, 16], [57, 34], [50, 51], [34, 58]];
  const [t0, t1] = [[0, 0.42], [0, 1], [0.1, 1], [0.52, 1], [0, 0]][n];
  if (n < 4) {
    const thick = [4.4, 5.4, 3.8, 2.4][n];
    for (let i = 1; i < 9; i++) {
      const t = t0 + ((t1 - t0) * i) / 9;
      const at = on(way, t);
      const out = angle([31, 34], at);
      if (n) p.limb(at, along(at, out + (i % 2 ? -24 : 150), 5 + thick), 1.8, 0.4, B.leaf);
    }
    p.end(INK1);
    stroke(p, way, B.moss, swell(thick), t0, t1);
    p.end(INK1);
    stroke(p, way.map(([x, y]): Pt => [x + 0.4, y - 0.6]), B.sap, swell(thick * 0.5), t0 + 0.02, t1 - 0.04);
    p.end(B.moss[2]);
  }
  if (n > 0 && n < 4) for (const [i, t] of [0.2, 0.44, 0.68, 0.9].entries()) if (t > t0) bloom(p, on(way, t), [0, 3, 6.4, 5][n] - (i % 2) * 0.8, i % 2 ? B.white : B.pink, i * 31 + n * 12, 1, INK1);
  if (n > 1) {
    for (let i = 0; i < 9; i++) {
      const at = on(way, 0.1 + i * 0.1);
      const q = along(at, angle([26, 36], at), (n - 2) * 3.4 + hash2(i, 3, 1) * 5 - 3);
      loose(p, [Math.min(60, q[0]), q[1] + (n - 2) * 1.6], i * 70 + n * 40, i % 3 ? 2.5 - n * 0.2 : 1.7, i % 3 === 1 ? B.leaf : PETAL);
    }
  }
});

/** A bulb in the floor. It breathes, and what it keeps inside wants to come out. */
const bearEcho = drawn(4, 50, 34, INK1, (p, n) => {
  const s = Math.sin((n / 4) * TAU);
  const wide = 1 + s * 0.22;
  for (const [x, d, l] of [[22, 172, 17], [28, 8, 17], [21, 154, 15], [29, 26, 15]]) {
    leaf(p, [x, 31], d + s * 4, l, 3.2, d > 100 ? B.leaf : dark(B.leaf));
    p.end(INK1);
  }
  // Petals of the back, the light, and those of the front
  for (const d of [118, 62]) leaf(p, [25, 27], 90 + (d - 90) * wide, 19, 4.6, dark(PETAL));
  p.end(INK1);
  p.limb([25, 25], [25, 16 - s * 1.5], 5, 3 + s, B.sap);
  p.end(INK1);
  for (const [d, l] of [[136, 15], [44, 15], [90, 11]]) {
    leaf(p, [25 + (d - 90) * -0.06, 28], 90 + (d - 90) * wide, l, 4.8, PETAL);
    p.end(B.pink.fold);
  }
  p.limb([18, 30], [32, 30], 3.2, 3.2, B.moss);
  p.end(INK1);
  // Spores that go up
  for (let i = 0; i < 4; i++) {
    const t = ((i + n) % 4) / 4;
    p.ball([13 + i * 8 + Math.sin(t * 5 + i) * 2, 17 - t * 12], 1.5 - t * 0.6, i % 2 ? B.sap : B.white.heart);
    p.end(INK1);
  }
}, true);

/** The one it was: a trunk that walks, comes out of the soil and hits with a root. */
const bearSecond = drawn(5, 64, 78, INK1, (p, n) => {
  const up = [34, 4, 0, 1, 0][n];
  const push = [0, -5, 7, 5, 0][n];
  const q = (x: number, y: number, k = 1): Pt => [x + push * k, y + up];
  if (n < 4) {
    // Far arm, and legs that are roots
    stroke(p, [q(34, 36), q(43, 45), q(49, 40)], dark(SOIL), taper(4, 2.6), 0, 1, 5);
    p.end(INK1);
    for (const [x, c] of [[37, dark(SOIL)], [15, SOIL]] as Array<[number, Ramp]>) {
      stroke(p, [q(25, 56, 0.3), [x, 66 + up], [x + 3, 76]], c, taper(6, 4), 0, 1, 5);
      for (const d of [178, 4]) p.limb([x + 2, 75], along([x + 2, 75], d, 9), 2.4, 0.5, c);
      p.end(INK1);
    }
    // A crown in flower
    const top = q(23, 22);
    for (const [d, l] of [[142, 13], [104, 16], [58, 14]]) {
      const tip = along(top, d - push * 0.8, l);
      p.limb(top, tip, 2.4, 1.2, SOIL);
      p.end(INK1);
      p.limb([tip[0] - 2.4, tip[1]], [tip[0] + 2.4, tip[1]], 4.6, 4.2, B.moss);
      p.end(INK1);
      bloom(p, [tip[0] + (d > 100 ? -1 : 1), tip[1] - 1], 3.6, B.pink, d, 1, INK1);
    }
    // The trunk, its bark, and a face in a hole
    p.limb(q(24, 58, 0.3), q(24, 29), 9.4, 10.4, SOIL);
    p.end(INK1);
    for (const [x, y0, y1] of [[17, 36, 54], [21, 46, 61], [29, 50, 60]]) p.limb(q(x, y0, 0.8), q(x + 0.6, y1, 0.4), 0.8, 0.6, flat(SOIL[0]));
    p.end(SOIL[1]);
    p.limb(q(21, 28), q(32, 28), 3.8, 3.4, flat(INK1));
    p.limb(q(24, 36), q(30, 36), 1.6, 2, flat(INK1));
    p.end(SOIL[0]);
    for (const x of [22.5, 30.5]) p.ball(q(x, 28), 1.8, B.sap);
    p.end(INK1);
    fringe(p, q(17, 40), q(32, 41), 4, 268, 9, 2.4, B.moss, 2);
    p.end(INK1);
    // The arm that hits
    const arm: Pt[] = n === 2 || n === 3 ? [q(17, 36), q(26, 48), [48 + (n === 2 ? 3 : 0), 43 + up]] : [q(18, 36), q(12, 32), [15, 14 + up]];
    if (n) {
      stroke(p, arm, SOIL, taper(4.4, 5.6), 0, 1, 6);
      p.end(INK1);
      const d = angle(on(arm, 0.8), arm[2]);
      for (const k of [52, 18, -18, -52]) p.limb(along(arm[2], d + k, 3), along(arm[2], d + k * 0.7, 10), 2.2, 0.5, B.wood);
      p.end(INK1);
      bloom(p, on(arm, 0.7), 4, B.white, 20, 1, INK1);
    }
  }
  // The soil it opens
  const tall = [8, 7, 5, 4, 3][n];
  for (let i = 0; i < 6; i++) p.limb([9 + i * 8, 76], [9 + i * 8 + (i - 2.5), 76 - tall * (0.5 + hash2(i, n, 3) * 0.6)], 4, 1.6, i % 2 ? SOIL : B.moss);
  p.end(INK1);
  // Leaves and petals are what stays of it
  if (n > 2) for (let i = 0; i < 12; i++) loose(p, [8 + ((i * 17) % 44), (n - 3) * 5 + 12 + ((i * 23) % 50)], i * 55 + n * 30, n === 3 ? 1.6 : 2.6, i % 3 ? PETAL : B.leaf);
}, true);

/** The paw comes down, and where it lands it is already spring. */
const bearBest = drawn(3, 76, 96, INK1, (p, n) => {
  const jolt = [2, 0, -1][n];
  // Light that comes out of the cracks, and soil that jumps
  for (let i = 0; i < 8; i++) {
    const d = 12 + i * 22.3;
    const l = [25, 31, 29][n] * (0.72 + hash2(i, n, 4) * 0.36);
    p.limb(along([37, 90], d, 14), along([37, 92], d, Math.min(l, i === 0 || i === 7 ? 33 : 40)), 3.6, 0.5, i % 2 ? B.sap : SOIL);
    p.end(INK1);
  }
  const [a, b]: [Pt, Pt] = [[19, 26 + jolt], [31, 60 + jolt]];
  // A trunk that broke somewhere up there: splinters, and leaves that already grow by its back
  for (const [x, y, d, l] of [[12, 24, 116, 18], [19, 22, 96, 22], [27, 22, 78, 16], [32, 25, 58, 12]]) {
    p.limb([x, y + jolt], along([x, y + jolt], d, l), 4.6, 0.6, B.wood);
    p.end(INK1);
  }
  for (const [i, t] of [0.05, 0.4, 0.75].entries()) {
    for (const s of [0, 1]) leaf(p, along(lerp(a, b, t), 190, 6), 200 - s * 46 - i * 8 + jolt * 2, 12 + i * 2, 4, s ? B.moss : B.leaf);
    p.end(INK1);
  }
  p.limb(a, b, 11, 14, BARK);
  p.end(INK1);
  birch(p, a, b, 13, 6, 2);
  // Moss that climbs by one side
  fringe(p, [9, 33 + jolt], [27, 40 + jolt], 5, 270, 13, 3.6, B.moss, 3);
  p.end(INK1);
  // Claws of root: those of the front bite the floor far away, that of the back holds
  p.limb([22, 76 + jolt], [13, 91], 5, 0.8, dark(B.wood));
  p.end(INK1);
  for (const [x, y, x1, y1, x2, c] of [[50, 66, 63, 65, 70, dark(B.wood)], [47, 72, 58, 75, 63, B.wood], [40, 78, 47, 81, 51, B.wood], [30, 79, 34, 84, 37, B.wood]] as Array<[number, number, number, number, number, Ramp]>) {
    p.limb([x, y + jolt], [x1, y1 + jolt], 5.4, 4.2, c);
    p.limb([x1, y1 + jolt], [x2, 92], 4.2, 0.6, c);
    p.end(INK1);
  }
  p.limb([28, 70 + jolt], [43, 66 + jolt], 13, 11, BARK);
  p.end(INK1);
  birch(p, [24, 74 + jolt], [48, 68 + jolt], 11, 5, 7);
  // A bracelet of flowers
  for (const [i, x] of [20, 43, 31].entries()) bloom(p, [x, 58 + jolt - (x - 31) * 0.34], [6.4, 6.4, 8.4][i], i === 2 ? B.pink : B.white, i * 20 + n * 6, 1, INK1);
  for (let i = 0; i < 8; i++) {
    const t = ((i * 3 + n) % 3) / 3;
    const s = i % 2 ? 1 : -1;
    loose(p, [38 + s * (17 + (i >> 1) * 4 + t * 4), 72 - (i >> 1) * 13 - t * 9], i * 50 + n * 60, 2.3, i % 3 ? PETAL : B.leaf);
  }
}, true);

/** The whole spring, with teeth. */
const bearAvatar = drawn(4, 124, 114, INK1, (p, n) => {
  const a = (n / 4) * TAU;
  const y = Math.sin(a) * 1.5;
  const sway = Math.cos(a) * 3;
  const q = (x: number, v: number, k = 1): Pt => [x, v + y * k];
  // The meadow behind it
  for (const [x0, x1, y1, r, kind] of [[26, 13, 46, 0, 0], [30, 20, 21, 8, 0], [12, 10, 76, 6, 1]]) {
    const root = q(x0, 82);
    const top: Pt = [x1 + sway * (1 - y1 / 114), y1 + y];
    const mid: Pt = [(root[0] + top[0]) / 2 - 3, (root[1] + top[1]) / 2];
    stroke(p, [root, mid, top], B.moss, taper(2.2, 1.3), 0, 1, 6);
    p.end(INK1);
    leaf(p, mid, 150 + sway * 3, 13, 3, B.leaf);
    p.end(INK1);
    if (r) bloom(p, top, r + 1.4, kind ? B.white : B.pink, 20 + sway * 4, 1, INK1);
    else bell(p, top, 262 + sway * 3, 6.4, B.white, INK1);
  }
  // Two branches for antlers
  for (const [x, v, d, l, c] of [[82, 38, 62, 21, B.wood], [54, 38, 112, 25, B.wood]] as Array<[number, number, number, number, Ramp]>) {
    const root = q(x, v);
    const fork = along(root, d + sway * 0.4, l * 0.5);
    const tips = [along(fork, d + 30, l * 0.62), along(fork, d - 34, l * 0.6)];
    p.limb(root, fork, 3.6, 2.8, c);
    for (const t of tips) p.limb(fork, t, 2.6, 1.2, c);
    p.end(INK1);
    leaf(p, fork, d + 84, 10, 2.8, B.leaf);
    p.end(INK1);
    tips.forEach((t, i) => bloom(p, t, i ? 6 : 7, i ? B.white : B.pink, 40 * i + sway * 3, 1, INK1));
  }
  // Hump and chest
  p.limb(q(36, 78), [32, 104], 21, 24, BARK);
  p.end(INK1);
  p.limb([62, 104], q(66, 92), 21, 17, BARK);
  p.end(INK1);
  for (const [x0, y0, x1, y1] of [[14, 86, 21, 84], [18, 98, 27, 95], [25, 70, 32, 67], [30, 106, 38, 103]]) p.limb(q(x0, y0), q(x1, y1), 1, 0.7, flat(BARK[0]));
  p.end(BARK[1]);
  fringe(p, q(17, 68), q(46, 58), 6, 262, 13, 3.6, B.moss, 9);
  p.end(INK1);
  // The hole of the chest: ribs, light, and what grew inside
  fill(p, [q(56, 95), q(66, 88), q(84, 90), q(88, 100), q(82, 110), q(60, 110)], INK1);
  p.end(BARK[0]);
  p.limb(q(68, 101), q(78, 101), 5.4 + Math.sin(a), 4.6 + Math.sin(a), B.sap);
  p.end(B.moss[0]);
  for (const x of [62, 72, 82]) {
    p.limb(q(x - 3, 90), q(x + 2, 100), 2, 1.8, B.wood);
    p.limb(q(x + 2, 100), q(x - 2, 109), 1.8, 1, B.wood);
    p.end(INK1);
  }
  // The mane
  for (const [k, c] of [dark(B.leaf), B.leaf].entries()) {
    for (let i = 0; i < 8; i++) {
      leaf(p, q(62, 62), 118 + i * 24 + k * 12 + sway * 0.6, 40 - k * 5 - (i > 5 ? 5 : 0), 6.4, c);
      if (k) p.end(INK1);
    }
    p.end(INK1);
  }
  // Ears
  for (const [x, v, r] of [[45, 41, 8.4], [79, 37, 7]]) {
    p.ball(q(x, v), r, BARK);
    p.end(INK1);
    p.ball(q(x + 0.6, v + 1.4), r * 0.55, flat(mix(BARK[0], INK1, 0.5)));
    p.end(BARK[0]);
  }
  // The jaw, open, with light down the throat
  const gape = 3 + Math.sin(a) * 2;
  fill(p, [q(58, 72), q(106, 68), q(105, 78 + gape), q(92, 88 + gape), q(66, 86)], INK1);
  p.end(INK1);
  p.limb(q(72, 78 + gape * 0.3), q(88, 77 + gape * 0.3), 4.6, 2.6, B.sap);
  p.end(B.moss[0]);
  fill(p, [q(46, 70), q(62, 76), q(74, 84 + gape), q(98, 81 + gape), q(107, 78 + gape), q(106, 85 + gape), q(94, 93 + gape), q(74, 94 + gape), q(56, 87)], BARK[1]);
  fill(p, [q(56, 84), q(74, 91 + gape), q(94, 90 + gape), q(106, 83 + gape), q(94, 93 + gape), q(74, 94 + gape), q(56, 87)], BARK[0]);
  p.end(INK1);
  for (const [x, v, l] of [[102, 79, 8], [94, 81, 5], [86, 82, 5], [78, 83, 4]]) p.limb(q(x, v + gape), q(x - 1, v + gape - l), 1.9, 0.5, [B.white.petal[0], WHITE, WHITE]);
  p.end(INK1);
  // The skull and the muzzle
  const head: Pt[] = [[40, 62], [41, 50], [48, 41], [60, 36], [74, 37], [84, 43], [91, 51], [104, 53], [113, 57], [115, 63], [111, 69], [98, 72], [84, 73], [72, 77], [58, 77], [47, 72]];
  fill(p, head.map(([x, v]) => q(x, v)), BARK[1]);
  fill(p, ([[41, 54], [48, 41], [60, 36], [74, 37], [84, 43], [91, 51], [104, 53], [113, 57], [104, 58], [90, 56], [78, 46], [62, 42], [48, 48]] as Pt[]).map(([x, v]) => q(x, v)), BARK[2]);
  fill(p, ([[40, 62], [48, 67], [60, 72], [74, 71], [88, 68], [104, 68], [114, 65], [111, 69], [98, 72], [84, 73], [72, 77], [58, 77], [47, 72]] as Pt[]).map(([x, v]) => q(x, v)), BARK[0]);
  p.end(INK1);
  for (const [x0, y0, x1, y1] of [[66, 46, 73, 45], [94, 62, 101, 61], [45, 60, 49, 60], [80, 66, 86, 65]]) p.limb(q(x0, y0), q(x1, y1), 0.8, 0.6, flat(BARK[0]));
  p.end(BARK[1]);
  // Moss on the brow
  fill(p, ([[43, 52], [48, 41], [60, 35], [75, 36], [86, 44], [81, 49], [77, 44], [73, 50], [67, 43], [61, 49], [56, 44], [51, 52]] as Pt[]).map(([x, v]) => q(x, v)), B.moss[1]);
  p.end(B.moss[0]);
  fill(p, ([[49, 43], [60, 37], [74, 38], [80, 42], [68, 40], [57, 42]] as Pt[]).map(([x, v]) => q(x, v)), B.moss[2]);
  p.end(B.moss[1]);
  // Nose, and the teeth of above
  fill(p, ([[106, 53], [113, 55], [117, 60], [113, 63], [107, 60]] as Pt[]).map(([x, v]) => q(x, v)), INK1);
  p.end(INK1);
  p.limb(q(110, 56), q(112, 57), 0.8, 0.8, flat(BARK[0]));
  p.end(INK1);
  for (const [x, l] of [[109, 7], [101, 11], [92, 6], [84, 6], [76, 5]]) p.limb(q(x, 71), q(x - 0.6, 71 + l), 2.2, 0.5, [B.white.petal[0], WHITE, WHITE]);
  p.end(INK1);
  // An eye of light, and the other one, that is a flower
  fill(p, ([[79, 52], [85, 50], [93, 54], [94, 60], [87, 64], [80, 60]] as Pt[]).map(([x, v]) => q(x, v)), INK1);
  p.end(BARK[0]);
  p.ball(q(87, 57), 3.6, B.sap);
  p.end(INK1);
  bloom(p, q(62, 59), 13 + Math.sin(a) * 0.8, B.pink, 18 + sway, 1, INK1);
  p.ball(q(62, 59), 1.6, flat(WHITE));
  p.end(B.pink.heart[1]);
  for (const [x, v, l] of [[58, 73, 9], [100, 90, 6]]) {
    const end = q(x, v + l + Math.sin(a + x) * 2);
    p.limb(q(x, v), end, 0.8, 1, B.sap);
    p.ball(end, 2.2, B.sap);
    p.end(INK1);
  }
  // The near paw, on the edge of the picture
  p.limb([24, 100], q(42, 101, 0.6), 11, 11, BARK);
  p.end(INK1);
  for (const [v, d] of [[93, 24], [99, 4], [105, -10]]) {
    const root: Pt = q(49, v, 0.6);
    const mid = along(root, d, 9);
    p.limb(root, mid, 3.4, 2.6, B.wood);
    p.limb(mid, along(mid, d - 34, 8), 2.6, 0.6, B.wood);
    p.end(INK1);
  }
  bloom(p, q(28, 92), 8.4, B.white, 10 - sway * 2, 1, INK1);
  bloom(p, q(15, 102), 6, B.pink, 40, 1, INK1);
});

/** Two branches in flower that almost touch, and the petals they lose. */
const bearCrest = drawn(4, 100, 100, INK1, (p, n) => {
  const s = Math.sin((n / 4) * TAU);
  for (const k of [-1, 1]) {
    const q = (x: number, y: number): Pt => [50 + k * (x + s * (100 - y) * 0.016), y];
    const way: Pt[] = [q(5, 91), q(24, 84), q(38, 65), q(41, 42), q(31, 20), q(16, 9)];
    for (const [i, t] of [0.22, 0.36, 0.5, 0.64, 0.8].entries()) {
      const at = on(way, t);
      const out = angle([50, 48], at);
      leaf(p, at, out + (i % 2 ? 48 : -40), i % 2 ? 9 : 8, 2.4, i % 2 ? B.leaf : B.moss);
      leaf(p, at, out + 180 + (i % 2 ? 40 : -44), 9, 2.4, B.leaf);
      p.end(INK1);
    }
    stroke(p, way, B.wood, taper(3, 1), 0, 1, 12);
    p.end(INK1);
    for (const [i, t] of [0.12, 0.43, 0.72, 0.97].entries()) bloom(p, on(way, t), [5, 6, 5.4, 4.4][i], (i + (k > 0 ? 1 : 0)) % 2 ? B.white : B.pink, i * 30 + s * 8, 1, INK1);
  }
  for (let i = 0; i < 5; i++) {
    const t = (((i * 0.61 + n / 4) % 1) + 1) % 1;
    loose(p, [26 + ((i * 13) % 50) + Math.sin(t * 6 + i) * 4, 16 + t * 66], i * 70 + n * 45, 2.1, PETAL);
  }
});

bear.fx = { edge: bearEdge, echo: bearEcho, second: bearSecond, best: bearBest, avatar: bearAvatar, crest: bearCrest };

const INK2 = hex('#26101c');
const G = fungusOf(GIANT_COLORS);
const AMBER = tint(GIANT_COLORS.accent, GIANT_COLORS.primary, '#ffffff', 0.4, 0.6);
const THORN = tint('#6f8a3c', '#24142c', '#e6f08a', 0.52, 0.42);

/** Spores: a point of light with its shade. */
function spore(p: RigPainter, at: Pt, r: number, c: Ramp = G.light): void {
  p.ball(at, r, c);
  p.end(INK2);
}

/** Four claws, short and deep, and the dust of a mushroom that was under them. */
const giantEdge = drawn(5, 68, 66, INK2, (p, n) => {
  const [t0, t1, r] = ([[0, 0.5, 3], [0, 1, 4.6], [0.12, 1, 4], [0.5, 1, 2.6], [0, 0, 0]] as const)[n];
  for (let i = 0; i < 4 && n < 4; i++) {
    const k = i === 1 || i === 2 ? 1 : 0.8;
    const [x, y] = [12 + i * 11.5, 15 - i * 2.6];
    const way: Pt[] = [[x - 4, y - 2], [x + 6, y + 13 * k], [x + 6, y + 30 * k], [x - 1, y + 43 * k]];
    stroke(p, way, [G.cap[0], G.cap[1], G.cap[1]], swell(r * k), t0, t1, 9);
    p.end(INK2);
    stroke(p, way.map(([u, v]): Pt => [u + 0.7, v - 0.4]), [G.light[1], G.light[1], WHITE], swell(r * k * 0.56), t0 + 0.04, t1 - 0.04, 9);
    p.end(G.cap[1]);
  }
  if (n > 0) {
    const far = [0, 4, 12, 18, 22][n];
    for (let i = 0; i < 10; i++) {
      const at = along([33, 40], i * 36 + 14, far * (0.7 + hash2(i, 2, 6) * 0.5));
      if (n > 1 && n < 4 && i % 5 === 2) hat(p, at, 90 + (i - 5) * 16 * n, 5.4 - n * 0.6, G, INK2);
      else spore(p, at, (i % 3 ? 2.1 : 2.8) - n * 0.32, i % 3 ? G.light : AMBER);
    }
  }
});

/** A ring of mushrooms that opens, with the threads that join them. */
const giantEcho = drawn(4, 92, 82, INK2, (p, n) => {
  const put = (deg: number, r: number): Pt => [46 + Math.cos(deg * RAD) * r, 41 - Math.sin(deg * RAD) * r * 0.87];
  const turn = n * 10;
  for (const [r, w, c] of [[28, 1.6, G.wood], [31.5, 1, G.light]] as Array<[number, number, Ramp]>) {
    for (let i = 0; i < 36; i++) {
      const at = (k: number) => put(k * 10, r + Math.sin((k / 36) * TAU * 9 + (n * TAU) / 4) * 1.6);
      p.limb(at(i), at(i + 1), w, w, c);
    }
    p.end(INK2);
  }
  for (let i = 0; i < 9; i++) {
    const deg = i * 40 + turn;
    const big = i % 3 === 0;
    const root = put(deg, 28);
    const out = angle([46, 41], put(deg, 40));
    p.limb(root, along(root, out, 5), 2.2, 1.7, G.stem);
    p.end(INK2);
    hat(p, along(root, out, 5), out, big ? 7.2 : 5.6, G, INK2, 0.8);
    spore(p, put(deg + 20, 38 + ((i + n) % 3) * 1.4), 1.6, i % 2 ? AMBER : G.light);
  }
});

/** The bramble walks: a knot of thorns with legs, and hunger. */
const giantSecond = drawn(4, 60, 60, INK2, (p, n) => {
  const a = (n / 4) * TAU;
  const bob = Math.abs(Math.sin(a)) * -2;
  const mid: Pt = [27, 32 + bob];
  // Legs: roots that take turns
  for (let i = 0; i < 4; i++) {
    const f = a + i * (TAU / 4) * 1.5;
    const root: Pt = [17 + i * 6.4, 42 + bob];
    const foot: Pt = [12 + i * 10 + Math.cos(f) * 5, 57 - Math.max(0, Math.sin(f)) * 6];
    const knee: Pt = [(root[0] + foot[0]) / 2 + 4, Math.min(48, foot[1] - 7)];
    stroke(p, [root, knee, foot], i % 2 ? dark(THORN) : THORN, taper(3, 1.2), 0, 1, 5);
    p.limb(foot, [foot[0] + 4, Math.min(57, foot[1] + 1)], 1.3, 0.5, i % 2 ? dark(THORN) : THORN);
    p.end(INK2);
  }
  // Thorns to the back, like a mane, and what it carries
  for (const d of [196, 172, 146, 120, 94, 68]) p.limb(along(mid, d, 13), along(mid, d + 16 + Math.sin(a + d) * 5, 25), 3, 0.5, G.fur);
  p.end(INK2);
  toadstool(p, along(mid, 128, 12), 122 + Math.sin(a) * 5, 9, 6.4, G, 4, INK2);
  toadstool(p, along(mid, 84, 13), 88 - Math.sin(a) * 5, 6, 4.8, G, 0, INK2);
  p.ball(mid, 15.4, dark(THORN));
  p.end(INK2);
  // Stems that go around it, with their thorns
  for (let i = 0; i < 4; i++) {
    const from = i * 90 - n * 22.5;
    const way = [0, 40, 80, 118].map((d, j) => along(mid, from - d, 15.6 - j * 3));
    for (const t of [0.12, 0.42, 0.7]) p.limb(on(way, t), along(on(way, t), angle(mid, on(way, t)) + 30, 6), 1.5, 0.4, G.bone);
    p.end(INK2);
    stroke(p, way, THORN, taper(3.6, 1.8), 0, 1, 7);
    p.end(INK2);
  }
  // A mouth in the middle of the knot
  const gape = 2.4 + Math.sin(a) * 1.6;
  fill(p, [[27, 27 + bob], [36, 23 + bob], [47, 29 + bob], [49, 36 + bob], [44, 41 + bob + gape], [32, 41 + bob + gape], [25, 34 + bob]], INK2);
  p.end(INK2);
  for (const [x, y] of [[33.5, 29], [42.5, 30]]) p.limb([x - 1.4, y - 0.8 + bob], [x + 1, y + 0.4 + bob], 1.7, 1.5, G.light);
  p.end(INK2);
  for (const x of [31, 36.5, 42]) {
    p.limb([x, 34 + bob], [x + 0.6, 38 + bob], 1.4, 0.4, G.bone);
    p.limb([x + 2.4, 42 + bob + gape], [x + 2.8, 38.6 + bob + gape], 1.4, 0.4, G.bone);
  }
  p.end(INK2);
  for (let i = 0; i < 4; i++) spore(p, [4 + i * 3.4 + n, 54 - ((i * 5 + n * 3) % 14)], 1.7 - (i % 2) * 0.4, i % 2 ? AMBER : G.light);
}, true);

/** One side of the forest. The other one is coming too. */
const giantBest = drawn(4, 56, 104, INK2, (p, n) => {
  const a = (n / 4) * TAU;
  const bite = Math.sin(a) * 3.4;
  const lean = (x: number, y: number): Pt => [x + ((100 - y) / 100) * bite, y];
  const trunk = (pts: Pt[], r: number, c: Ramp) => {
    stroke(p, pts, c, taper(r, 0.8), 0, 1, 10);
    p.end(INK2);
    for (const k of [-0.36, 0.3]) stroke(p, pts.map(([x, y]): Pt => [x + k * r, y]), flat(k > 0 ? c[2] : c[0]), taper(0.9, 0.5), 0.05, 0.66, 8);
    p.end(c[1]);
  };
  // The one behind, with a mushroom for a crown
  toadstool(p, lean(20, 42), 100 - bite, 20, 13, G, 5, INK2);
  trunk([lean(26, 102), lean(24, 66), lean(31, 38), lean(50, 13)], 9, dark(G.wood));
  // Teeth: thorns that look at whoever is inside
  for (const [x, y, d, l] of [[37, 30, -22, 14], [33, 43, -8, 16], [30, 56, 0, 16], [28, 69, 6, 17], [28, 82, 12, 16]]) {
    p.limb(lean(x - 6, y), along(lean(x - 6, y), d - bite * 2.4, l + 5), 4, 0.5, G.bone);
    p.end(INK2);
  }
  trunk([lean(17, 102), lean(13, 72), lean(19, 46), lean(33, 31), lean(52, 27)], 12.6, G.wood);
  for (const [x, y, d, l] of [[27, 34, 74, 13], [18, 47, 128, 11]]) {
    p.limb(lean(x, y), along(lean(x, y), d, l), 3.4, 0.5, G.wood);
    p.end(INK2);
  }
  // The paw of the bear helps to close
  const [e, h] = [lean(16, 84), lean(29, 62)];
  p.limb(e, h, 6, 5.4, G.fur);
  p.end(INK2);
  paw(p, e, h, 1.12, 30, G.fur, G.bone, INK2);
  fringe(p, along(e, 150, 5), along(e, -30, 5), 4, 236, 9, 2.8, G.fur, 5);
  p.end(INK2);
  // Shelves on the bark, moss, and eyes inside a hole
  for (const [x, y, r] of [[7, 74, 6], [8, 58, 5]]) hat(p, lean(x + 1.5, y), 98, r, G, INK2, 0.7);
  p.limb(lean(20, 45), lean(27, 40), 3.6, 3, flat(INK2));
  p.end(G.wood[0]);
  for (const [x, y] of [[20.4, 45], [26.4, 41]]) p.ball(lean(x, y), 1.5, G.light);
  p.end(INK2);
  for (const [x, l] of [[6, 7], [16, 10], [27, 8], [37, 5]]) p.limb([x, 101], [x + (x - 18) * 0.12, 101 - l], 5, 1.8, x % 2 ? G.lichen : THORN);
  p.end(INK2);
  for (let i = 0; i < 5; i++) spore(p, [30 + ((i * 11) % 22), 88 - ((i * 19 + n * 6) % 72)], i % 2 ? 1.6 : 1.2, i % 2 ? G.light : AMBER);
}, true);

/** The giant, with everything that lives on him. */
const giantAvatar = drawn(4, 124, 114, INK2, (p, n) => {
  const a = (n / 4) * TAU;
  const y = Math.sin(a) * 1.4;
  const q = (x: number, v: number, k = 1): Pt => [x, v + y * k];
  const all = (pts: Pt[]) => pts.map(([x, v]) => q(x, v));
  // Spores in the air, and mushrooms like a forest behind him
  for (let i = 0; i < 7; i++) {
    const t = (((i * 0.37 + n / 4) % 1) + 1) % 1;
    spore(p, [[8, 72, 20, 104, 80, 113, 4][i] + 3, (i % 2 ? 26 : 66) - t * (i % 2 ? 18 : 44)], 2 - t, i % 3 ? G.light : AMBER);
  }
  toadstool(p, q(30, 86), 128 + y, 28, 13, G, 8, INK2);
  toadstool(p, q(84, 60), 74 - y, 32, 15, G, 6, INK2);
  toadstool(p, q(46, 82), 108 + y, 50, 26, G, 8, INK2);
  // Far paw, up and open
  p.limb([88, 104], q(103, 92, 1.6), 9, 8, dark(G.fur));
  p.end(INK2);
  paw(p, [100, 104], q(106, 84, 1.8), 1.5, 30 + Math.sin(a) * 5, dark(G.fur), dark(G.bone), INK2);
  // The pelt on the shoulders, and the bark of the chest
  p.limb([24, 106], q(36, 92), 20, 17, G.fur);
  p.end(INK2);
  p.limb([84, 108], q(88, 98), 15, 13, dark(G.fur));
  p.end(INK2);
  p.limb([62, 110], q(66, 94), 19, 17, G.wood);
  p.end(INK2);
  for (const v of [100, 106]) stroke(p, [q(48, v), q(64, v + 3), q(82, v - 1)], flat(G.wood[0]), () => 0.8, 0, 1, 6);
  p.end(G.wood[1]);
  // Face: wood in the shade of the jaw that covers it
  fill(p, all([[48, 64], [92, 64], [93, 80], [86, 96], [58, 97], [49, 82]]), G.wood[1]);
  fill(p, all([[48, 64], [92, 64], [93, 76], [82, 73], [70, 76], [58, 73], [49, 78]]), mix(G.wood[0], INK2, 0.3));
  p.end(INK2);
  for (const [x, s] of [[61, 1], [82, -1]]) {
    fill(p, all([[x - 8, 74 - s * 2], [x + 8, 74 + s * 2], [x + 7, 83], [x - 6, 83]]), INK2);
    p.end(INK2);
    p.limb(q(x - 2.6, 79), q(x + 2.6, 79), 3, 3, n === 2 ? [G.light[1], G.light[1], G.light[1]] : G.light);
    p.end(INK2);
  }
  p.limb(q(72, 79), q(73.4, 85), 2, 3, G.wood);
  p.end(G.wood[0]);
  // A beard of lichen, by locks, that moves
  for (const [k, c] of [dark(G.lichen), G.lichen].entries()) {
    for (let i = 0; i < 7 - k; i++) {
      const x = 52 + i * 6.2 + k * 3;
      const drop = 14 - Math.abs(x - 71) * 0.36 + k * -3;
      stroke(p, [q(x, 91 - Math.abs(x - 71) * 0.3), q(x + 1, 98), q(x + 1 + Math.sin(a + i) * 2, 96 + drop)], c, taper(4.6, 0.8), 0, 1, 5);
      if (k) p.end(G.lichen[0]);
    }
    p.end(INK2);
  }
  p.limb(q(66, 93), q(78, 93), 1.5, 1.5, flat(INK2));
  p.end(G.lichen[0]);
  // The head of the bear: ears, skull, muzzle, and teeth over his eyes
  for (const [x, v, r] of [[47, 38, 8.4], [81, 34, 7.4]]) {
    p.ball(q(x, v), r, G.fur);
    p.end(INK2);
    p.ball(q(x + 0.6, v + 1.4), r * 0.52, flat(mix(G.fur[0], INK2, 0.5)));
    p.end(G.fur[0]);
  }
  for (const [x, l] of [[50, 12], [58, 5], [66, 7], [74, 6], [82, 5], [91, 8], [99, 11], [107, 8]]) {
    p.limb(q(x, 63), q(x + 0.6, 65 + l), 2.6, 0.5, G.bone);
    p.end(INK2);
  }
  fill(p, all([[39, 64], [40, 50], [46, 40], [57, 34], [72, 33], [84, 38], [93, 46], [106, 49], [115, 53], [116, 60], [111, 65], [96, 67], [74, 68], [54, 68], [42, 72]]), G.fur[1]);
  fill(p, all([[40, 54], [46, 40], [57, 34], [72, 33], [84, 38], [93, 46], [106, 49], [115, 53], [104, 54], [90, 51], [79, 43], [64, 39], [49, 46]]), G.fur[2]);
  fill(p, all([[39, 64], [48, 62], [60, 64], [74, 63], [90, 62], [106, 62], [116, 59], [111, 65], [96, 67], [74, 68], [54, 68], [42, 72]]), G.fur[0]);
  p.end(INK2);
  fringe(p, q(41, 54), q(43, 68), 4, 222, 12, 3.6, G.fur, 4);
  p.end(INK2);
  for (const [x, v] of [[60, 53], [85, 53]]) {
    fill(p, all([[x - 6, v - 1], [x - 3, v - 5], [x + 3, v - 5], [x + 7, v - 1], [x + 4, v + 4], [x - 4, v + 4]]), INK2);
    p.end(G.fur[0]);
    p.ball(q(x + 0.6, v + 0.6), 1.9 + Math.sin(a + 1) * 0.5, [G.cap[0], G.cap[1], G.cap[2]]);
    p.end(INK2);
  }
  fill(p, all([[107, 49], [114, 51], [118, 56], [114, 59], [108, 56]]), INK2);
  p.end(INK2);
  for (const [x0, y0, x1, y1] of [[68, 42, 73, 47], [77, 44, 74, 48], [95, 57, 101, 58]]) p.limb(q(x0, y0), q(x1, y1), 0.9, 0.7, flat(G.fur[0]));
  p.end(G.fur[1]);
  // Near shoulder: fur and two more mushrooms, and the paw that closes in front
  toadstool(p, q(16, 92), 118 + y * 2, 9, 9, G, 4, INK2);
  fringe(p, q(12, 96), q(46, 92), 6, 262, 15, 4.4, G.fur, 7);
  p.limb(q(20, 92), q(40, 90), 8, 8, G.fur);
  p.end(INK2);
  toadstool(p, q(32, 86), 84 - y * 2, 7, 7, G, 0, INK2);
  p.limb([34, 108], q(50, 104, 0.6), 8, 8, G.fur);
  p.end(INK2);
  paw(p, [40, 107], q(56, 102, 0.7), 1.5, 30, G.fur, G.bone, INK2);
});

/** The gills of a hat seen from below, with light between them. */
const giantCrest = drawn(4, 100, 100, INK2, (p, n) => {
  const mid: Pt = [50, 50];
  for (let i = 0; i < 24; i++) {
    const deg = i * 15 + (n * 30) / 4;
    const long = i % 2 ? 32 : 25;
    p.limb(along(mid, deg, 40), along(mid, deg - 7, long), 1.7, 0.5, i % 2 ? G.light : AMBER);
  }
  p.end(INK2);
  // The edge, in waves
  for (let y = 2; y < 98; y++) {
    for (let x = 2; x < 98; x++) {
      const [dx, dy] = [x - 49.5, y - 49.5];
      const d = Math.hypot(dx, dy);
      if (d < 36 || d > 47) continue;
      const wave = Math.sin((Math.atan2(dy, dx) + (n / 4) * (TAU / 8)) * 8) * 1.3;
      const k = d - 39.4 - wave;
      if (k < 0 || k > 4.6) continue;
      p.px(x, y, k < 1.4 ? G.cap[0] : dy < -8 && k > 2.8 ? G.cap[2] : G.cap[1]);
    }
  }
  p.end(INK2);
  for (let i = 0; i < 8; i++) {
    const at = along(mid, i * 45 + 22 + n * 11.25, 42);
    p.ball(at, i % 2 ? 1.5 : 2.1, G.wart);
  }
  p.end(G.cap[0]);
  // Spores that fall towards the middle
  for (let i = 0; i < 6; i++) spore(p, along(mid, i * 60 + n * 9, 24 - ((n + i) % 4) * 3), 1.5, i % 2 ? AMBER : G.light);
});

giant.fx = { edge: giantEdge, echo: giantEcho, second: giantSecond, best: giantBest, avatar: giantAvatar, crest: giantCrest };

export const boldo: [FusionArt, FusionArt] = [bear, giant];
