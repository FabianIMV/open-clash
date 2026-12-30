// ============================================================================
// The Stag of the First Day: Nadir when the night ends and nobody asked for it.
// Thin legs, a waist like a wrist and a chest as wide as a door, with a hole in
// it where a small night still lives. Antlers full of stars, a mane of clouds,
// and long streams of light with the tip still dark.
// ============================================================================

import { clamp, type FxArt, type InverseArt, type Tones } from '../art';
import { along, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, type PixelCanvas, type RGBA } from '../pixels';
import { ramp, RigPainter, type Bones, type FullPose, type Pt, type Ramp } from '../rig';

/** The rig does not paint a limb this thin: the ones of this beast are below. */
const NONE = 0.01;
const WHITE = hex('#ffffff');

interface Dawn {
  /** Its shade is not gray: it is the color of the sky at that hour. */
  fur: Ramp;
  cloud: Ramp;
  gold: Ramp;
  night: Ramp;
  blush: RGBA;
  star: RGBA;
}

const dawnOf = (c: Colors): Dawn => ({
  fur: [hex(c.secondary), hex(c.skin), WHITE],
  cloud: [mix(hex(c.secondary), hex(c.accent), 0.3), hex(c.primary), WHITE],
  gold: ramp(c.metal, 0.34, 0.6),
  night: ramp(c.boot, 0.4, 0.2),
  blush: hex(c.accent),
  star: hex(c.glow),
});

const shade = (r: Ramp, to: RGBA): Ramp => [mix(r[0], to, 0.42), mix(r[1], to, 0.42), mix(r[2], to, 0.34)];
const farDawn = (d: Dawn): Dawn => {
  const dusk = mix(d.night[2], WHITE, 0.3);
  return { ...d, fur: shade(d.fur, dusk), cloud: shade(d.cloud, dusk), gold: shade(d.gold, d.blush) };
};

const degOf = (a: Pt, b: Pt): number => Math.atan2(-(b[1] - a[1]), b[0] - a[0]) / RAD;

const HEAD_AT: Pt = [6, -2];

/** A point of the head, from its neck: x forward, y up. It turns with it. */
function onHead(b: Bones, pose: FullPose, x: number, y: number): Pt {
  const a = (pose.spin + pose.tilt + pose.lean * 0.35) * RAD;
  const [cos, sin] = [Math.cos(a), Math.sin(a)];
  return [b.neck[0] + (HEAD_AT[0] + x * cos + y * sin) * b.zoom, b.neck[1] + (HEAD_AT[1] + x * sin - y * cos) * b.zoom];
}

/** Each branch by its points, thinner to the tip. */
const NEAR_HORN: number[][] = [[-10, 25, -16, 26, -21, 30], [-11, 29, -6, 32, -5, 37], [-6, 20, -13, 20, -18, 22], [-4, 15, -7, 20, -11, 26, -12, 32, -17, 37]];
const FAR_HORN: number[][] = [[11, 24, 17, 25, 22, 29], [12, 28, 7, 31, 6, 36], [6, 19, 13, 18, 18, 19], [0, 15, 6, 19, 12, 25, 13, 31, 18, 36]];

function antler(p: RigPainter, b: Bones, pose: FullPose, horn: number[][], gold: Ramp): void {
  const z = b.zoom;
  for (const q of horn) {
    const n = q.length / 2 - 1;
    const thick = n > 2 ? 2 : 1.5;
    for (let i = 0; i < n; i++) {
      p.limb(onHead(b, pose, q[i * 2], q[i * 2 + 1]), onHead(b, pose, q[i * 2 + 2], q[i * 2 + 3]), thick * (1 - (i / n) * 0.6) * z, thick * (1 - ((i + 1) / n) * 0.66) * z, gold);
    }
  }
  p.end();
}

/** The stars that got caught in the antlers. They take turns to shine. */
function stars(p: RigPainter, b: Bones, pose: FullPose, phase: number, color: RGBA): void {
  const z = b.zoom;
  [[0.5, 26], [-19, 34], [0.5, 34], [20.5, 33], [-20, 25]].forEach(([x, y], i) => {
    const at = onHead(b, pose, x, y + Math.sin(phase * 0.8 + i * 2) * 0.8);
    const r = (phase + i) % 3 < 1 ? 1.4 : 0.8;
    p.limb([at[0] - r * z, at[1]], [at[0] + r * z, at[1]], 0.6 * z, 0.6 * z, [color, color, WHITE]);
    p.limb([at[0], at[1] - r * z], [at[0], at[1] + r * z], 0.6 * z, 0.6 * z, [color, WHITE, WHITE]);
    p.end();
  });
}

/** A puff of cloud. */
function puff(p: RigPainter, at: Pt, r: number, z: number, c: Ramp): void {
  p.ball(at, r * z, [c[0], c[0], c[0]]);
  p.ball([at[0] + 0.5 * z, at[1] - 0.8 * z], (r - 0.9) * z, [c[1], c[1], c[1]]);
  p.ball([at[0] + 0.8 * z, at[1] - 1.4 * z], (r - 2) * z, [c[2], c[2], c[2]]);
}

/** The leg of a deer: the knee ahead, the heel behind and high, and a hoof. */
function leg(p: RigPainter, h: Pt, k: Pt, f: Pt, z: number, d: Dawn): void {
  const heel = along(lerp(k, f, 0.46), degOf(k, f) - 90, 3.8 * z);
  p.limb(h, k, 5.4 * z, 3 * z, d.fur);
  p.end();
  p.limb(k, heel, 2.7 * z, 1.6 * z, d.fur);
  p.limb(heel, [f[0], f[1] - 2 * z], 1.5 * z, 1.4 * z, d.fur);
  p.ball([f[0] - 0.4 * z, f[1] - 2.8 * z], 2 * z, d.cloud);
  p.end();
  for (const s of [1.8, -1]) {
    p.limb([f[0] + (s - 0.6) * z, f[1] - 1 * z], [f[0] + (s + 1.2) * z, f[1] + 1 * z], 1.2 * z, 1.7 * z, d.gold);
    p.end();
  }
}

/** Long arms, and two fingers of hoof. */
function arm(p: RigPainter, s: Pt, e: Pt, h: Pt, z: number, d: Dawn): void {
  p.limb(s, e, 3.8 * z, 2.5 * z, d.fur);
  p.end();
  p.limb(e, h, 2.5 * z, 2.9 * z, d.fur);
  p.end();
  const deg = degOf(e, h);
  for (const k of [26, -18]) {
    const mid = along(h, deg + k, 4.4 * z);
    p.limb(along(h, deg + k, 1 * z), mid, 2.2 * z, 1.9 * z, d.gold);
    p.limb(mid, along(mid, deg + k * 0.2 - 16, 5.4 * z), 1.9 * z, 0.4 * z, d.gold);
    p.end();
  }
  p.limb(along(h, deg, -3.4 * z), along(h, deg, -2.4 * z), 3 * z, 3 * z, d.gold);
  p.end();
}

/** What it has inside: a small night, with its moon. */
function hollow(p: RigPainter, b: Bones, d: Dawn, phase: number): void {
  const z = b.zoom;
  const axis = degOf(b.hip, b.neck);
  const at = along(lerp(b.hip, b.neck, 0.56), axis - 90, 2.6 * z);
  const r = 7 * z;
  const [line, deep, blue] = [d.gold[1], d.night[0], d.night[1]];
  for (let y = Math.floor(at[1] - r * 1.3); y <= at[1] + r * 1.3; y++) {
    for (let x = Math.floor(at[0] - r); x <= at[0] + r; x++) {
      const [dx, dy] = [(x - at[0]) / r, (y - at[1]) / r];
      const t = Math.hypot(dx, dy / 1.2) + Math.abs(dx) * Math.max(0, dy) * 0.5;
      if (t > 1) continue;
      const moon = Math.hypot(dx + 0.06, dy + 0.02) < 0.52 && Math.hypot(dx - 0.2, dy + 0.18) > 0.46;
      p.px(x, y, moon ? WHITE : t > 0.84 ? line : t > 0.64 ? blue : deep);
    }
  }
  const [sx, sy] = [(0.3 + Math.sin(phase) * 0.06) * r, 0.42 * r];
  p.ball([at[0] + sx, at[1] + sy], 0.5 * z, [d.star, d.star, d.star]);
  p.ball([at[0] - 0.34 * r, at[1] - 0.5 * r], 0.5 * z, [d.star, d.star, d.star]);
  p.end();
}

function kit(c: Colors): Kit {
  const d = dawnOf(c);
  const far = farDawn(d);
  const body = { legs: [12, 13] as [number, number], arms: [10.5, 10.5] as [number, number], torso: 15.5, waist: 3.8, chest: 11, shoulder: 6 };
  return {
    body: { ...body, legR: [NONE, NONE, NONE], armR: [NONE, NONE, NONE] },
    upper: d.fur,
    fore: d.fur,
    hand: d.fur,
    handR: NONE,
    thigh: d.fur,
    shin: d.fur,
    boot: d.gold,
    bootR: NONE,
    trunk: (u, v) => (u < 0.42 && v > -0.2 && Math.floor(u * 17) % 3 === 0 ? [d.fur[0], d.fur[0], d.fur[1]] : d.fur),
    behind: (p, b, pose, phase) => {
      const z = b.zoom;
      // Streams of light: at the end of each one it is still night
      for (const [k, long] of [[2, 20], [1, 26], [0, 23]]) {
        const from: Pt = [b.neck[0] - 5 * z, b.neck[1] + (3 + k * 4) * z];
        const wind: Pt = [pose.wind[0] * 0.92 + 1, pose.wind[1] * 1.1 - k * 4 + 3];
        p.ribbon(from, wind, z, long, 3.4 - k * 0.4, d.night, phase + k * 1.4);
        p.end();
        p.ribbon(from, [wind[0] * 0.74, wind[1] * 0.74], z, long, 3.9 - k * 0.4, k === 1 ? [d.blush, d.cloud[0], d.fur[1]] : d.cloud, phase + k * 1.4);
        p.end();
      }
      antler(p, b, pose, FAR_HORN, far.gold);
      arm(p, b.shoulderF, b.elbowF, b.handF, z, far);
      leg(p, b.hipF, b.kneeF, b.footF, z, far);
      // A tail like the one of a deer, white below
      const tail = along(b.hip, b.turn(168 + Math.sin(phase) * 8), 7 * z);
      p.limb([b.hip[0] - 2 * z, b.hip[1] - 1 * z], tail, 2.6 * z, 1 * z, d.cloud);
      p.end();
    },
    over: (p, b, pose, phase) => {
      const z = b.zoom;
      leg(p, b.hipN, b.kneeN, b.footN, z, d);
      const [nape, crown] = [along(b.neck, degOf(b.hip, b.neck) + 180, 2 * z), onHead(b, pose, -2, 4)];
      p.limb(nape, crown, 5.4 * z, 4.6 * z, d.fur);
      p.end();
      hollow(p, b, d, phase);
      antler(p, b, pose, NEAR_HORN, d.gold);
      stars(p, b, pose, phase, d.star);
      // The mane: one bank of clouds, from the head down its back
      const wind = pose.wind[0] * 0.1;
      const [top, low] = [onHead(b, pose, -8, 9), along(b.neck, degOf(b.hip, b.neck) + 132, 14 * z)];
      for (const t of [1, 0.74, 0.5, 0.26, 0]) {
        const at = lerp(top, low, t);
        const r = 3.6 + Math.sin(0.5 + t * 2.4) * 2;
        puff(p, [at[0] - (Math.sin(t * Math.PI) * 2.5 + t * wind) * z, at[1] + Math.sin(phase + t * 6) * 0.6 * z], r, z, d.cloud);
      }
      p.end();
    },
    front: (p, b) => {
      const z = b.zoom;
      arm(p, b.shoulderN, b.elbowN, b.handN, z, d);
      // Its shoulder is a cloud too
      for (const [x, y, r] of [[-4.6, 2.6, 2.8], [-0.4, 2, 2.8], [-3.4, -0.6, 4]]) puff(p, [b.shoulderN[0] + x * z, b.shoulderN[1] + y * z], r, z, d.cloud);
      p.end();
    },
  };
}

// --------------------------------------------------------------- the effects

const TONES: Tones = ['#ffffff', '#fff0b8', '#ffc24a', '#ff8f7a', '#3b22a8'];
const [LIGHT, CREAM, GOLD, CORAL, DUSK] = TONES.map((t) => hex(t));
const HORN: Ramp = [GOLD, CREAM, LIGHT];
const EMBER: Ramp = [CORAL, GOLD, CREAM];

/** An effect made with the brushes of the body, once for each frame. */
function drawn(frames: number, w: number, h: number, draw: (p: RigPainter, n: number) => void, line: RGBA | null = DUSK, standing = false): FxArt {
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

/** The mark of an antler: two long cuts that go up, and what branches out of them. */
const slash = drawn(5, 60, 60, (p, n) => {
  const [from, to] = [[-64, -22], [-64, 26], [-46, 62], [-8, 64], [28, 64]][n];
  for (const [r, wide, turn] of [[31, 1.9, 7], [47, 2.6, 0]]) {
    // An arc wider than tall
    const on = (deg: number, out = 0): Pt => [6 + Math.cos(deg * RAD) * (r + out), 30 - Math.sin(deg * RAD) * (r + out) * 0.6];
    const thick = (deg: number) => wide * Math.pow(Math.sin(Math.PI * clamp((deg - from) / (to - from), 0, 1)), 0.7);
    for (const [k, c] of [[1, GOLD], [0.6, LIGHT]] as Array<[number, RGBA]>) {
      for (let deg = from; deg < to; deg += 2) p.ball(on(deg, -(1 - k)), Math.max(0.5, thick(deg) * k), [c, c, c]);
      for (let i = 0; i < 4; i++) {
        const deg = -48 + i * 28 + turn;
        if (thick(deg) > wide * 0.5) p.limb(on(deg), on(deg + 15, -10), wide * 0.8 * k, 0.4, [c, c, c]);
      }
    }
    p.end(DUSK);
  }
  // Small stars
  for (let i = 0; i < 5 && n > 0; i++) {
    const at: Pt = [28 + hash2(i, 1, 3) * 28, 50 - hash2(i, 2, 3) * 38 - n * 2];
    const r = (n + i) % 3 ? 1 : 0;
    p.limb([at[0] - r, at[1]], [at[0] + r, at[1]], 0.5, 0.5, [LIGHT, LIGHT, LIGHT]);
    p.limb([at[0], at[1] - r], [at[0], at[1] + r], 0.5, 0.5, [LIGHT, LIGHT, LIGHT]);
    p.end(DUSK);
  }
});

/** A fawn of light, that jumps and does not come down. */
const FAWN = [
  '.................g...g....',
  '................gg..gg....',
  '.................ggg......',
  '................ooggo.....',
  '...............owwWwoo....',
  '..............ooWkWWWWo...',
  '..............owWWWWooo...',
  '..cc..........owWWo.......',
  'cc.cooooooooooowWo........',
  '..cowWWwwwwWWWWWo.........',
  'c.ccwwWWWWWWWWWwo.........',
  '..ccowwWWWWWWwwyo.........',
];
const LEAPS = [
  ['.coowwyooooooowwyo........', 'c.owyo.......oowwyo.......', '.owyo..........oowyoo.....', '.ogo.............oogo.....', '..o................oo.....'],
  ['...oowwyoooowwyo..........', '....owyo...owyo...........', '....oowyo.owyo............', '......ogo.ogo.............', '.......o...o..............'],
  ['....owwyooowwyo...........', '...owyo....oowyo..........', '...owyo......owyo.........', '....ogo......ogo..........', '.....o........o...........'],
  ['...owwyooooowwyoo.........', '..owyo.......oowyo........', '..owyo.........owyo.......', '...ogo..........ogo.......', '....o............o........'],
];
const LIT: Record<string, RGBA> = { o: DUSK, w: CREAM, W: LIGHT, y: GOLD, g: GOLD, c: CORAL, k: DUSK };
const shot: FxArt = {
  frames: 4,
  w: 34,
  h: 28,
  at: (n, x, y) => {
    const [px, py] = [Math.floor(x + 13), Math.floor(y + 8) + [1, 0, 0, 1][n]];
    return LIT[(py < FAWN.length ? FAWN[py] : LEAPS[n][py - FAWN.length])?.[px]] ?? null;
  },
};

/** A breath of morning: a small sun that opens, and leaves its rays in the air. */
const burst = drawn(5, 48, 48, (p, n) => {
  const mid: Pt = [24, 24];
  const [core, gap, reach] = [[6, 0, 11], [9, 0, 18], [10, 12, 22], [7, 16, 23], [0, 19, 23]][n];
  const rays = 12;
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * 360 + n * 9;
    const long = reach - (i % 2) * 4;
    const from = Math.max(core * 0.7, gap);
    if (long <= from) continue;
    p.limb(along(mid, a, from), along(mid, a, long), (n > 2 ? 1.5 : 2.6) - (i % 2) * 0.6, 0.4, i % 2 ? [CORAL, CORAL, CORAL] : [GOLD, GOLD, GOLD]);
  }
  p.end(CORAL);
  if (core > 0) {
    // Clouds around the light
    for (let i = 0; i < 7; i++) {
      const at = along(mid, i * 51 - n * 12, core * 0.72);
      const r = core * (0.34 + hash2(i, 3, 2) * 0.24);
      p.ball(at, r, [CORAL, CORAL, CORAL]);
      p.ball([at[0], at[1] - 0.9], r * 0.82, [CREAM, CREAM, CREAM]);
    }
    p.ball(mid, core * 0.6, [LIGHT, LIGHT, LIGHT]);
    p.end(CORAL);
  }
  if (n > 1) for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) if (Math.hypot(x - 23.5, y - 23.5) < [0, 0, 4.5, 6.5, 0][n]) p.out.clear(x, y);
}, null);

/** Horns of light that come up under the feet and cross over the head. */
const fang = drawn(5, 50, 70, (p, n) => {
  const up = [0.32, 0.86, 1, 0.94, 0.46][n];
  const y = (v: number) => 74 - v * up;
  const spike = (points: Pt[], r: number, c: Ramp) => {
    const last = points.length - 1;
    for (let i = 0; i < last; i++) p.limb(points[i], points[i + 1], r * (1 - (i / last) * 0.66), i === last - 1 ? 0.4 : r * (1 - ((i + 1) / last) * 0.66), c);
  };
  // Needles of the first sun, behind
  for (const [x, v] of [[9, 34], [17, 50], [25, 40], [33, 54], [42, 32]]) spike([[x, 74], [x, y(v)]], 2.6, EMBER);
  p.end();
  for (const s of [1, -1]) {
    const q = (d: number, v: number): Pt => [25 + s * d, y(v)];
    for (const [a, m, t] of [[q(20, 24), q(13, 30), q(9, 39)], [q(19, 38), q(23, 46), q(22, 55)], [q(14, 50), q(6, 52), q(0, 60)]]) spike([a, m, t], 2.3, HORN);
    spike([q(11, 0), q(19, 14), q(20, 32), q(14, 50), q(11, 66)], 4.2, HORN);
    p.end();
  }
}, DUSK, true);

/** Half a sun over a line of clouds, with rays that turn. */
const crest = drawn(4, 92, 92, (p, n) => {
  const mid: Pt = [46, 60];
  for (let i = -1; i < 11; i++) {
    const a = 9 + i * 18 + n * 9;
    if (a < 4 || a > 176) continue;
    const big = i % 2 === 0;
    const [r0, r1] = [30, Math.min(big ? 57 : 42, 43 / Math.max(0.01, Math.abs(Math.cos(a * RAD))))];
    p.limb(along(mid, a, r0), along(mid, a, r1), big ? 3 : 2, 0.5, big ? HORN : EMBER);
    p.end();
  }
  // The sun by rings, with air between them
  for (let y = 34; y < 61; y++) {
    for (let x = 18; x < 75; x++) {
      const d = Math.hypot(x - 45.5, y - 60);
      if (d < 26 && d > 20.5) p.px(x, y, d > 24.4 ? CREAM : GOLD);
      else if (d < 17) p.px(x, y, d > 15 ? GOLD : d > 9 ? CREAM : LIGHT);
    }
  }
  p.end();
  // The horizon, that moves like water
  const wave = [0, 2, 3, 1][n];
  for (const [x0, x1, y, c] of [[6 + wave, 86 - wave, 63, HORN], [15 - wave, 70 + wave, 69, EMBER], [28 + wave, 78 - wave, 75, HORN], [38 - wave, 60 + wave, 81, EMBER]] as Array<[number, number, number, Ramp]>) {
    p.limb([x0, y], [x1, y], 1.5, 1.5, c);
    p.end();
  }
});

export const nadir: InverseArt = {
  colors: [
    { skin: '#fff3dc', hair: '#ffffff', primary: '#fff0e6', secondary: '#ffc9a4', accent: '#f58fa0', metal: '#ffc23a', boot: '#2c2290', glow: '#fff3a8' },
    { skin: '#e4fff4', hair: '#ffffff', primary: '#eafcff', secondary: '#94e0d6', accent: '#7aa0f0', metal: '#ff6fae', boot: '#5a1050', glow: '#fff0fa' },
  ],
  aura: [['#ffb04a', '#fffbe0'], ['#4ad0c0', '#f0fffa']],
  line: ['#3a1fae', '#8a0f62'],
  tones: TONES,
  kit,
  // A long face, a mark of gold on the forehead, and eyes where it is still dark
  head: {
    calm: [
      '.......FFF...............',
      '.dd...FFFFFF.............',
      'dffdd.FFyyFFF............',
      '.deeffFyyyyFFF...........',
      '..deefFFyyyfFFF..........',
      '...ddfkkFyffffFF.........',
      '.....dfkkkfkkkkfFF.......',
      '.....dffkkkkbbkkfFF......',
      '.....ddffkkbwwbkffFFF....',
      '.....dddffkkbbkkffffFFF..',
      '......ddfffkkkkffffffFFFk',
      '......dddffkkffffffffffkk',
      '......ddddffkfdddffffffkk',
      '.......dddffkfddddkkkkkk.',
      '.......dddddfffdddfffffF.',
      '........dddddfffffffff...',
      '........eedddddd.........',
      '.........eeedd...........',
    ],
    shout: {
      12: '......ddddffkffddfffffFkk',
      13: '.......dddffkffkkkkkkkkk.',
      14: '.......dddddffkkbbwbk....',
      15: '........dddddfffkkkkfF...',
      16: '........eeddddddffffF....',
    },
    hurt: {
      7: '.....dffffffffkkfFF......',
      8: '.....ddffkkkkkkfffFFF....',
      9: '.....dddffffffffffffFFF..',
      14: '.......dddddffdkkkkkfF...',
    },
  },
  headAt: HEAD_AT,
  palette: (c) => ({
    F: WHITE, f: hex(c.skin), d: hex(c.secondary), e: hex(c.accent), y: hex(c.metal), k: hex(c.boot), b: mix(hex(c.boot), WHITE, 0.45),
  }),
  face: [12, 86],
  poses: {
    // It stands like who owns the day
    stand: { hip: [-2, 0], lean: 6, tilt: 0, footN: [-7, 0], footF: [6, 0], handN: [-13, 17], handF: [17, 1], wind: [9, -2] },
    crouch: { hip: [-4, 11], lean: 24, tilt: 2, footN: [-10, 0], footF: [7, 0], handN: [-9, 14], handF: [15, 6], wind: [8, 0] },
    jump_up: { hip: [-2, 0], lean: 10, tilt: -4, footN: [-8, 2], footF: [4, 10], handN: [-12, 14], handF: [14, -6], wind: [5, -10] },
    jump_top: { hip: [-2, 0], lean: 18, tilt: 0, footN: [-10, 9], footF: [7, 14], handN: [-12, 10], handF: [16, 2], wind: [9, 1] },
    jump_fall: { hip: [-2, 0], lean: 8, tilt: 0, footN: [-9, 4], footF: [5, 8], handN: [-15, -4], handF: [15, -7], wind: [5, 10] },
    dash: { hip: [0, 2], lean: 46, tilt: 4, footN: [-17, 5], footF: [7, 1], handN: [-10, 13], handF: [15, 7], wind: [14, 1] },
    backdash: { hip: [-4, -1], lean: -6, tilt: 4, footN: [-6, 1], footF: [10, 7], handN: [-8, 14], handF: [15, 0], wind: [-3, 2] },
    // Behind its antlers
    block: { hip: [-6, 2], lean: 12, tilt: 38, head: [-3, 2], footN: [-11, 0], footF: [4, 0], handN: [8, 9], handF: [13, 1], wind: [6, 0] },
    block_low: { hip: [-7, 11], lean: 22, tilt: 32, head: [-3, 2], footN: [-12, 0], footF: [4, 0], handN: [8, 9], handF: [12, 2] },
    parry: { hip: [-1, 1], lean: 16, tilt: -8, footN: [-9, 0], footF: [9, 0], handN: [-10, 12], handF: [20, -5], face: 'shout', wind: [12, 2] },

    light_a: { hip: [-2, 1], lean: 6, footN: [-8, 0], footF: [6, 0], handN: [-9, 15], handF: [5, 2] },
    light_c: { hip: [3, 2], lean: 24, tilt: -6, footN: [-9, 0], footF: [13, 0], handN: [-10, 13], handF: [21, 2], wind: [12, -2], arcs: [{ at: [15, 31], r: 17, from: 110, to: -30, thick: 5 }] },
    light2_c: { hip: [4, 2], lean: 28, tilt: -6, footN: [-10, 0], footF: [13, 0], handN: [21, 4], handF: [4, 8], face: 'shout', wind: [12, -1], arcs: [{ at: [14, 31], r: 18, from: -50, to: 90, thick: 5 }] },
    low_a: { hip: [-4, 11], lean: 24, footN: [-10, 0], footF: [6, 1], handN: [-8, 14], handF: [6, 6] },
    // A kick with the hoof
    low_c: { hip: [-6, 10], lean: -2, tilt: 6, footN: [-9, 0], footF: [18, 2], handN: [-12, 13], handF: [11, 8], wind: [9, 4], arcs: [{ at: [6, 7], r: 24, from: 200, to: 350, thick: 5, flat: 0.3 }] },
    // The antlers go down, and come up with whatever was there
    heavy_a: { hip: [-6, 5], lean: 34, tilt: 46, footN: [-14, 0], footF: [3, 0], handN: [-12, 8], handF: [10, 10], wind: [3, -5] },
    heavy_c: { hip: [4, 0], lean: 26, tilt: 26, footN: [-13, 0], footF: [14, 0], handN: [-15, 4], handF: [17, 9], face: 'shout', wind: [13, 6], arcs: [{ at: [6, 34], r: 41, from: -40, to: 74, thick: 9 }, { at: [6, 34], r: 32, from: -40, to: 60, thick: 4 }] },
    sweep_a: { hip: [-7, 11], lean: 26, tilt: 20, footN: [-13, 0], footF: [4, 0], handN: [-14, 8], handF: [9, 9] },
    sweep_c: { hip: [-2, 11], lean: 10, tilt: 10, footN: [-10, 0], footF: [21, 1], handN: [-14, 8], handF: [12, 6], face: 'shout', wind: [8, 8], arcs: [{ at: [2, 5], r: 33, from: 200, to: 350, thick: 8, flat: 0.26 }] },
    air_light_c: { hip: [-1, 0], lean: 18, footN: [-10, 8], footF: [15, 9], handN: [-12, 9], handF: [13, 4], wind: [7, 6] },
    air_heavy_a: { hip: [-3, 0], lean: 4, tilt: -18, footN: [-9, 8], footF: [4, 13], handN: [-14, -8], handF: [10, -10], face: 'shout', wind: [4, 6] },
    air_heavy_c: { hip: [-1, -2], lean: 44, tilt: 54, footN: [-15, 11], footF: [-4, 14], handN: [-6, 13], handF: [13, 11], face: 'shout', wind: [8, 10], arcs: [{ at: [6, 26], r: 36, from: 100, to: -50, thick: 8 }] },
    sky_a: { hip: [-3, 0], lean: -2, tilt: -16, footN: [-7, 10], footF: [4, 14], handN: [-15, -8], handF: [13, -11], face: 'shout', wind: [4, -10] },
    sky_c: { hip: [-3, -3], lean: 60, tilt: 74, footN: [-15, 14], footF: [-8, 18], handN: [-6, 13], handF: [10, 13], face: 'shout', wind: [5, 14], arcs: [{ at: [8, 20], r: 30, from: 120, to: -70, thick: 9 }] },
    power_a: { hip: [-2, 9], lean: 32, tilt: 34, footN: [-12, 0], footF: [9, 0], handN: [2, 13], handF: [9, 12], wind: [3, -10] },
    power_b: { hip: [-1, 1], lean: -6, tilt: -16, footN: [-9, 0], footF: [8, 0], handN: [-18, 2], handF: [18, -3], face: 'shout', wind: [3, -14] },
    throw_a: { hip: [3, 2], lean: 24, tilt: -4, footN: [-10, 0], footF: [13, 0], handN: [18, 3], handF: [20, -2], face: 'shout' },
    throw_b: { hip: [-2, 1], lean: -8, tilt: 2, footN: [-11, 0], footF: [9, 0], handN: [10, -12], handF: [15, -11], face: 'shout' },
    throw_c: { hip: [2, 4], lean: 36, tilt: 30, footN: [-12, 0], footF: [14, 0], handN: [16, 12], handF: [18, 7], face: 'shout', wind: [12, 4] },

    // Antlers of Stars: down with the head, and the whole sky in front
    special_a: { hip: [-8, 4], lean: 26, tilt: 30, footN: [-16, 0], footF: [2, 4], handN: [-12, 10], handF: [8, 10], wind: [3, -3] },
    special_c: { hip: [-5, 3], lean: 54, tilt: 56, head: [-3, 0], footN: [-22, 5], footF: [5, 0], handN: [-9, 12], handF: [9, 14], face: 'shout', wind: [15, 1], arcs: [{ at: [14, 26], r: 33, from: 60, to: -44, thick: 6 }] },
    special_d: { hip: [-5, 1], lean: 50, tilt: 60, head: [-3, 0], footN: [0, 1], footF: [-20, 8], handN: [-2, 14], handF: [2, 14], face: 'shout', wind: [15, 3], arcs: [{ at: [14, 28], r: 35, from: 64, to: -44, thick: 6 }] },
    // A Hungry Dawn: `skill_d` breathes the light in, `skill_c` bites
    skill_a: { hip: [-4, 0], lean: -8, tilt: -10, footN: [-11, 0], footF: [6, 0], handN: [-13, 9], handF: [12, 6], wind: [-2, -4] },
    skill_d: { hip: [-2, 1], lean: 2, tilt: -6, footN: [-12, 0], footF: [9, 0], handN: [-19, 1], handF: [18, -5], face: 'shout', wind: [-12, 0] },
    skill_c: { hip: [6, 3], lean: 42, tilt: 4, footN: [-13, 0], footF: [17, 0], handN: [14, 10], handF: [19, 5], face: 'shout', wind: [15, 0], arcs: [{ at: [19, 30], r: 18, from: 120, to: -80, thick: 7 }] },
    // The Day That Eats
    super_a: { hip: [-4, 2], lean: -12, tilt: -14, footN: [-12, 0], footF: [7, 0], handN: [-17, 2], handF: [14, -8], wind: [-6, -10] },
    super_b: { hip: [-6, 8], lean: 46, tilt: -10, footN: [-18, 0], footF: [11, 0], handN: [-15, 9], handF: [17, 10], face: 'shout', wind: [15, -4] },
    super_c: { hip: [-7, 8], lean: 43, tilt: -8, footN: [-18, 0], footF: [11, 0], handN: [-16, 8], handF: [16, 11], face: 'shout', wind: [16, -1] },
    super_d: { hip: [-5, 5], lean: 28, tilt: -6, footN: [-14, 0], footF: [10, 0], handN: [-14, 12], handF: [16, 8], face: 'shout', wind: [10, -4] },

    hit_a: { hip: [-5, 1], lean: -12, tilt: -10, footN: [-10, 0], footF: [6, 0], handN: [-8, 11], handF: [14, -4], face: 'hurt', wind: [-8, -2] },
    hit_b: { hip: [-6, 4], lean: 34, tilt: 32, footN: [-13, 0], footF: [5, 0], handN: [6, 14], handF: [12, 10], face: 'hurt', wind: [-9, 4] },
    hit_low: { hip: [-5, 11], lean: 6, tilt: -8, footN: [-11, 0], footF: [6, 0], handN: [-8, 11], handF: [12, 2], face: 'hurt' },
    stagger: { hip: [-5, 3], lean: -18, tilt: -10, footN: [-13, 0], footF: [6, 3], handN: [-16, -4], handF: [8, -12], face: 'hurt', wind: [-6, 3] },
    air_a: { hip: [-4, 1], lean: -12, spin: -26, tilt: 6, footN: [2, 11], footF: [12, 16], handN: [-10, -8], handF: [13, -8], face: 'hurt', wind: [-4, 8] },
    air_b: { hip: [-6, 0], lean: 56, tilt: 12, footN: [-18, 9], footF: [-10, 13], handN: [2, 16], handF: [14, 8], face: 'hurt', wind: [2, 14] },
    down: { hip: [-12, 18], lean: 82, tilt: 48, head: [0, -2], footN: [-24, 0], footF: [-14, 0], handN: [9, 7], handF: [16, 4], face: 'hurt', wind: [7, 3] },
    getup_a: { hip: [-6, 14], lean: 44, tilt: 6, footN: [-13, 0], footF: [4, 0], handN: [6, 15], handF: [13, 11] },

    win_a: { hip: [-2, 1], lean: 14, tilt: 20, footN: [-7, 0], footF: [6, 0], handN: [-10, 15], handF: [10, 11], wind: [8, -4] },
    // The light comes from it: arms open, the night in sight
    win_b: { hip: [-1, 1], lean: -6, tilt: -12, footN: [-7, 0], footF: [7, 0], handN: [-18, 0], handF: [18, -4], wind: [6, -10] },
  },
  fx: { slash, shot, burst, fang, crest },
};
