// ============================================================================
// The two fusions of Alba, the longest day.
//
// Wolf of the White Night (inverse first): the first night learned what a day
// without an end is. Its fur went white, its back burns with an aurora, and it
// carries the sun between its teeth: it does not let it set.
//
// Queen of Dusk (awakened first): the queen of the dawn wears the pelt of the
// night she hunted, and her arms and her tail are already those of the wolf.
// Behind her, the dark is eating the sun, and she lets it.
// ============================================================================

import { clamp, TAU, wrap, type Book, type FusionArt, type FxArt } from '../art';
import { along, lerp, RAD, type Colors, type Kit } from '../kit';
import { hex, mix, type RGBA } from '../pixels';
import { RigPainter, type Bones, type Pose, type Pt, type Ramp } from '../rig';

// ------------------------------------------------------------------ tools

const flat = (c: RGBA): Ramp => [c, c, c];
const tone = (color: string, shade: string, k: number, sun = 0.5): Ramp => [mix(hex(color), hex(shade), k), hex(color), mix(hex(color), hex('#fffdf6'), sun)];
const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;
const add = (a: Pt, x: number, y: number): Pt => [a[0] + x, a[1] + y];

/** A flat shape between some points. */
function patch(p: RigPainter, pts: Pt[], c: RGBA): void {
  const ys = pts.map((q) => q[1]);
  for (let y = Math.ceil(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const cuts: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      const [a, b] = [pts[i], pts[(i + 1) % pts.length]];
      if (a[1] <= y !== b[1] <= y) cuts.push(a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1]));
    }
    cuts.sort((a, b) => a - b);
    for (let i = 0; i + 1 < cuts.length; i += 2) for (let x = Math.round(cuts[i]); x <= Math.round(cuts[i + 1]); x++) p.px(x, y, c);
  }
}

/** The same shape with its corners rounded. */
function round(pts: Pt[], k = 5): Pt[] {
  const out: Pt[] = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [pts[wrap(i - 1, n)], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]];
    for (let j = 0; j < k; j++) {
      const t = j / k;
      const f = (q: 0 | 1) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t);
      out.push([f(0), f(1)]);
    }
  }
  return out;
}

/** A lock that bends on its way and ends in a point: hair, fire, or a curtain of light. */
function lick(p: RigPainter, at: Pt, deg: number, long: number, r: number, bend: number, c: Ramp): void {
  const a = along(at, deg, long * 0.4);
  const b = along(a, deg + bend, long * 0.34);
  p.limb(at, a, r * 0.86, r, c);
  p.limb(a, b, r, r * 0.6, c);
  p.limb(b, along(b, deg + bend * 2.1, long * 0.34), r * 0.6, 0.4, c);
}

/** The long foot of a wolf, on its toes if there is a floor near. */
function paw(p: RigPainter, knee: Pt, ankle: Pt, b: Bones, c: Ramp, nail: Ramp): void {
  const z = b.zoom;
  const floor = b.ground[1] - 1.6 * z;
  const down = floor - ankle[1];
  const stands = down > 2 * z && down < 13 * z && Math.abs(b.turn(0)) < 1;
  const shin = angle(knee, ankle);
  const toes: Pt = stands ? [ankle[0] + 2.4 * z, floor] : along(ankle, shin + 24, 8 * z);
  const deg = stands ? 0 : shin + 62;
  p.limb(ankle, toes, 2.1 * z, 2 * z, c);
  p.limb(toes, along(toes, deg, 4 * z), 2.2 * z, 1.8 * z, c);
  p.end();
  for (const k of [16, -14]) p.limb(along(toes, deg + k, 4.6 * z), along(toes, deg + k * 0.4 - 6, 7.6 * z), 0.8 * z, 0.3 * z, nail);
  p.end();
}

/** Three hooked claws. */
function talons(p: RigPainter, elbow: Pt, hand: Pt, z: number, c: Ramp, long = 5): void {
  const a = angle(elbow, hand);
  for (const s of [-34, -8, 18]) {
    const mid = along(hand, a + s, (long + 1) * z);
    p.limb(along(hand, a + s, 2 * z), mid, 1 * z, 0.9 * z, c);
    p.limb(mid, along(mid, a + s - 28, long * z), 0.9 * z, 0.3 * z, c);
  }
  p.end();
}

/** An effect painted with the tools of the bodies, once for each frame. The canvas has an empty pixel around it. */
function drawn(frames: number, w: number, h: number, draw: (p: RigPainter, n: number) => void, line: RGBA, standing = false): FxArt {
  const done: RigPainter[] = [];
  return {
    frames, w: w + 2, h: h + 2, standing,
    at: (n, x, y) => {
      if (!done[n]) {
        done[n] = new RigPainter(w, h);
        draw(done[n], n);
        done[n].out.outline(line);
      }
      const c = done[n].out.get(Math.floor(x + w / 2), Math.floor(y + h / 2 + (standing ? -1 : 0)));
      return c[3] ? c : null;
    },
  };
}

// -------------------------------------------- 1. Wolf of the White Night

interface White {
  fur: Ramp;
  /** The fur that the sun of its mouth lights. */
  warm: Ramp;
  sock: Ramp;
  claw: Ramp;
  /** From the edge to the root: violet, blue, green and almost white. */
  aurora: [RGBA, RGBA, RGBA, RGBA];
  /** From the edge to the core. */
  sun: [RGBA, RGBA, RGBA, RGBA];
  ink: RGBA;
}

const sunOf = (accent: string, glow: string): White['sun'] => [mix(hex(accent), hex('#d8203c'), 0.62), mix(hex(accent), hex('#ff5a2a'), 0.4), hex(accent), hex(glow)];

const whiteOf = (c: Colors): White => ({
  fur: [mix(hex(c.skin), hex(c.secondary), 0.42), hex(c.skin), hex('#ffffff')],
  warm: [mix(hex(c.accent), hex(c.skin), 0.42), mix(hex(c.accent), hex('#ffffff'), 0.64), hex(c.glow)],
  sock: tone(c.boot, '#05061c', 0.4, 0.24),
  claw: tone(c.metal, c.boot, 0.4),
  aurora: [hex(c.secondary), hex(c.primary), hex(c.hair), mix(hex(c.hair), hex('#ffffff'), 0.66)],
  sun: [hex(c.accent), mix(hex(c.accent), hex(c.glow), 0.3), mix(hex(c.accent), hex(c.glow), 0.6), hex(c.glow)],
  ink: mix(hex(c.boot), hex('#000000'), 0.45),
});

/** The walk comes with the foot on the floor: it is lifted onto its toes, as in the body that commands. */
function lift(b: Bones, near: number, up: number): void {
  const { zoom: z } = b;
  if (b.turn(0) !== 0 || Math.max(b.footN[1], b.footF[1]) < b.ground[1] - near * z) return;
  for (const q of [b.hip, b.neck, b.shoulderN, b.shoulderF, b.elbowN, b.elbowF, b.handN, b.handF, b.hipN, b.hipF, b.kneeN, b.kneeF, b.footN, b.footF]) q[1] -= up * z;
}

/** Where each curtain is born along the back (0 hips, 1 neck), how much it goes up, how long and how wide it is. */
const CURTAINS: Array<[k: number, up: number, long: number, r: number]> = [
  [0.34, 0.12, 19, 3.6],
  [0.56, 0.5, 25, 4.2],
  [0.78, 0.92, 30, 4.8],
  [1, 1.5, 33, 5],
  [1.2, 2.6, 31, 4.4],
];

function whiteKit(c: Colors, lead: Kit): Kit {
  const m = whiteOf(c);
  return {
    ...lead,
    upper: m.fur,
    fore: m.sock,
    hand: m.sock,
    handR: 2.8,
    thigh: m.fur,
    shin: m.sock,
    boot: m.sock,
    trunk: (u, v) => (u > 0.42 && v > 0.1 ? m.warm : m.fur),
    behind: (p, b, pose, ph) => {
      lift(b, 5, 6);
      const z = b.zoom;
      const back = 0.5 + pose.wind[0] * 0.06;
      const rise = pose.wind[1] * 0.07;
      // The aurora is one curtain with many folds: first all its edge, then what is inside
      for (const [layer, col] of m.aurora.entries()) {
        const s = [1, 0.8, 0.57, 0.3][layer];
        for (const [i, [k, up, long, r]] of CURTAINS.entries()) {
          const root = add(lerp(b.hip, b.neck, k), -2.4 * z, 0);
          const deg = Math.atan2(rise + up, -back) / RAD + Math.sin(ph + i * 1.7) * 4;
          const far = Math.min((long + Math.sin(ph * 1.4 + i * 2.3) * 2.4) * z, Math.max(12 * z, root[1] - 2 * z) / Math.max(0.35, Math.abs(Math.sin(deg * RAD))));
          lick(p, root, deg, far * s, r * (0.45 + s * 0.55) * z, i % 2 ? 13 : -15, flat(col));
        }
        if (!layer) p.end(m.ink);
      }
      p.end(m.aurora[0]);
      // The tail: white as the rest, with the end already on fire
      const t0 = add(b.hip, -3 * z, 0);
      const deg = 192 - (pose.wind[1] + 3) * 4 + Math.sin(ph + 1) * 6;
      const t1 = along(t0, deg, 9 * z);
      const t2 = along(t1, deg - 16, 9 * z);
      for (const [k, col] of [m.aurora[0], m.aurora[1], m.aurora[2]].entries()) for (const s of [-20, 6, 30]) p.limb(t2, along(t2, deg - 34 + s, (15 - k * 3.6 - Math.abs(s - 6) * 0.12) * z), (4.6 - k * 0.9) * z, 0.4 * z, flat(col));
      p.end(m.ink);
      p.limb(t0, t1, 2.6 * z, 5 * z, m.fur);
      p.limb(t1, t2, 5 * z, 4.4 * z, m.fur);
      for (const s of [-24, 14]) p.limb(t2, along(t2, deg - 30 + s, 7 * z), 3 * z, 0.4 * z, m.fur);
      p.end(m.ink);
      paw(p, b.kneeF, b.footF, b, m.sock, m.claw);
      talons(p, b.elbowF, b.handF, z, m.claw);
    },
    over: (p, b, _, ph) => {
      const z = b.zoom;
      paw(p, b.kneeN, b.footN, b, m.sock, m.claw);
      // Where the white of the leg ends, it ends in locks
      const shin = angle(b.kneeN, b.footN);
      for (const s of [-40, 0, 40]) p.limb(b.kneeN, along(b.kneeN, shin + s * 0.6, (s ? 5.4 : 8) * z), 2.6 * z, 0.4 * z, m.fur);
      p.end();
      p.limb(lerp(b.neck, b.hip, 0.12), [b.neck[0] + 5 * z, b.neck[1] - 4 * z], 6.8 * z, 5.4 * z, m.fur);
      p.end();
      // The ruff, and the light of the sun on it
      for (let k = 0; k < 6; k++) {
        const a = -170 + k * 27 + b.turn(0);
        const at = along([b.neck[0] + 2 * z, b.neck[1] - z], a, 4.4 * z);
        p.limb(at, along(at, a - 8, (7.4 + (k % 2) * 3 + Math.sin(ph + k * 2) * 0.8) * z), 3.6 * z, 0.4 * z, k > 2 ? m.warm : m.fur);
      }
      p.end(m.fur[0]);
    },
    weapon: () => undefined,
    front: (p, b) => {
      const z = b.zoom;
      talons(p, b.elbowN, b.handN, z, m.claw);
      const up = angle(b.elbowN, b.handN);
      for (const s of [-36, 0, 36]) p.limb(b.elbowN, along(b.elbowN, up + s * 0.7, (s ? 5 : 7) * z), 2.3 * z, 0.4 * z, m.fur);
      p.limb(b.elbowN, along(b.elbowN, up + 190, 6 * z), 2.2 * z, 0.4 * z, m.fur);
      p.end();
    },
  };
}

// w s S fur (light, base, dark)   L fur in the light of the sun   p inside of the ear   k line   e eye
// g G b hair of aurora   r R mouth   t teeth   o O y i the sun
const WHITE_HEAD = [
  '........w..........................',
  '........ww.......w.................',
  '.......wwss......ww................',
  '.......wsps.....wwss...............',
  '.......wspps....wsps...............',
  'b.....wwspps...wwsps...............',
  '.bG...wsspps...wspps...............',
  '.bGG..wssppswwwwsppsw..............',
  '..bGggwsspsswwwwwwwwwww............',
  '...Gggwssswwwwyywwwwwwwww..........',
  'b...GggsswwwwyOOywwwwwwwwww........',
  '.bbGGggssswwwwyywwwwwwwwwwwwww.....',
  '..bGGggssswkkkwwwwwwwwwwwwwwwkkk...',
  '...bGggssswwkkkkkwwwwwwwwwwwkkkkk..',
  '....Gggsssswkeekkkkwwwwwwwwwwkkkk..',
  '.b..Gggssssswkeeekkkwwwwwwwwwwkkk..',
  '..bbGggsssssssskkkkkwwwwwwswwwwsk..',
  '...bGggsssssssssssswwwwssskkkLLL...',
  '....GggSsssssssssssskkkkkktkkkkt...',
  '....GggSsssssssssskkttkrrryyyytt.o.',
  '..b.GggSSssssssLLkkrrtrrooOyyyyo...',
  '...bbGggSssssssLLkRrrrroOyyiiyyyO.o',
  '....bGggSSsssssLLkRRrrroOyiiiiyyOo.',
  '.....GggSSSssssLLLkRRrroOyiiiiyyO..',
  '.....GggSSSssssLLLkkkRtroOyyyytyO.o',
  '...bGggSSSSSssssLLLLkkttkOOOOttOo..',
  '....bGgSSSSSSssssLLLLLkkkkkttkkk...',
  '.....bGgSSSSSSsssssLLLLLLLLLLLL....',
  '......bGSSSSSSSSssssssLLLLLLL......',
  '........SSSSSSSSS..................',
];
const WHITE_SHOUT: Record<number, string> = {
  19: '....GggSsssssssssskkttkrrrrrtrrt...',
  20: '..b.GggSSssssssLLkkrrtrrrrrryyyy.o.',
  21: '...bbGggSssssssLLkRrrrrroOyyyyyyo..',
  22: '....bGggSSsssssLLkRRrrroOyyiiiyyOo.',
  23: '.....GggSSSssssLLLkRRrroOyiiiiiyyO.',
  24: '.....GggSSSssssLLLkRRRroOyiiiiiyyOo',
  25: '...bGggSSSSSssssLLLkRRRroOyiiiyyOo.',
  26: '....bGgSSSSSSssssLLLkRtttroOyyyOttk',
  27: '.....bGgSSSSSSsssssLLLkkttkkOkkttk.',
  28: '......bGSSSSSSSSsssssLLLkkkkkkkkkk.',
  29: '........SSSSSSSSS......LLLLLLLLL...',
};

/** Its ankle is up here, and the hips too. The feet of the poses are where the paws touch. */
const high = ({ hip = [0, 0], footN = [-8, 0], footF = [8, 0], ...rest }: Pose): Pose => ({ ...rest, hip: [hip[0], hip[1] - 5], footN: [footN[0] - 2, footN[1] + 7], footF: [footF[0] - 2, footF[1] + 7] });

const WHITE_POSES: Book = {
  stand: { hip: [-5, 2], lean: 36, tilt: -22, footN: [-11, 0], footF: [9, 0], handN: [-1, 19], handF: [13, 15], wind: [7, -3] },
  // It bites with the whole neck: the claws only hold
  light_c: { hip: [5, 5], lean: 50, tilt: -30, head: [4, 0], footN: [-14, 0], footF: [15, 0], handN: [-8, 13], handF: [18, 12], face: 'shout', wind: [14, 0], arcs: [{ at: [22, 33], r: 17, from: 120, to: -50, thick: 5 }] },
  light2_c: { hip: [4, 1], lean: 26, tilt: -28, footN: [-13, 0], footF: [14, 0], handN: [23, -9], handF: [2, 14], face: 'shout', wind: [10, -8], arcs: [{ at: [12, 33], r: 25, from: -70, to: 78, thick: 6 }] },
  low_c: { hip: [2, 14], lean: 62, tilt: -44, head: [3, 0], footN: [-16, 0], footF: [9, 0], handN: [4, 18], handF: [25, 13], face: 'shout', wind: [11, 5], arcs: [{ at: [14, 9], r: 25, from: 190, to: 350, thick: 5, flat: 0.3 }] },
  heavy_a: { hip: [-8, 2], lean: 6, tilt: -46, head: [-2, -2], footN: [-15, 0], footF: [5, 2], handN: [-17, -8], handF: [9, -17], face: 'shout', wind: [2, -10] },
  heavy_c: { hip: [8, 6], lean: 58, tilt: -34, head: [2, 0], footN: [-18, 0], footF: [17, 0], handN: [22, 13], handF: [24, 3], face: 'shout', wind: [16, 1], arcs: [{ at: [10, 29], r: 37, from: 150, to: -44, thick: 9 }, { at: [16, 27], r: 24, from: 130, to: -40, thick: 4 }] },
  // On its four legs, all the way around
  sweep_c: { hip: [3, 11], lean: 74, tilt: -58, footN: [-24, 1], footF: [-9, 0], handN: [23, 14], handF: [10, 19], face: 'shout', wind: [16, 6], arcs: [{ at: [4, 6], r: 43, from: 188, to: 354, thick: 8, flat: 0.24 }] },
  air_light_c: { hip: [2, -1], lean: 56, tilt: -38, footN: [-17, 11], footF: [-3, 15], handN: [-3, 15], handF: [24, 8], face: 'shout', wind: [9, 6] },
  air_heavy_c: { hip: [3, 0], lean: 70, tilt: -30, footN: [-18, 16], footF: [-9, 19], handN: [19, 17], handF: [24, 9], face: 'shout', wind: [9, 11], arcs: [{ at: [10, 24], r: 35, from: 118, to: -66, thick: 9 }] },
  sky_a: { hip: [-1, -3], lean: -4, tilt: -48, footN: [-9, 11], footF: [5, 16], handN: [-19, -11], handF: [16, -18], face: 'shout', wind: [3, -12] },
  sky_c: { hip: [2, -5], lean: 104, tilt: 4, footN: [-13, 27], footF: [-20, 21], handN: [9, 22], handF: [21, 16], face: 'shout', wind: [3, 16], arcs: [{ at: [13, 20], r: 27, from: 120, to: -80, thick: 8 }] },
  power_a: { hip: [-4, 12], lean: 60, tilt: 4, footN: [-15, 0], footF: [10, 0], handN: [4, 19], handF: [14, 17], wind: [2, -8] },
  // It lifts the sun as high as it can
  power_b: { hip: [0, -3], lean: -6, tilt: -56, head: [0, -4], footN: [-15, 0], footF: [13, 0], handN: [-22, 2], handF: [22, -8], face: 'shout', wind: [3, -14] },
  special_c: { hip: [4, -1], lean: 78, tilt: -62, footN: [-27, 8], footF: [-20, 15], handN: [23, 8], handF: [25, -2], face: 'shout', wind: [16, 3] },
  skill_c: { hip: [-1, -2], lean: -2, tilt: -66, head: [0, -4], footN: [-13, 0], footF: [11, 0], handN: [-16, 14], handF: [15, 14], face: 'shout', wind: [6, -12] },
  super_a: { hip: [-6, 14], lean: 70, tilt: -30, footN: [-17, 0], footF: [4, 0], handN: [3, 20], handF: [16, 18], wind: [1, -12] },
  // It falls headfirst, and the sun arrives before it
  super_b: { hip: [-3, -13], lean: 122, tilt: 14, footN: [-13, 34], footF: [-19, 25], handN: [4, 22], handF: [16, 18], face: 'shout', wind: [2, 17] },
  super_c: { hip: [2, 11], lean: 78, tilt: -44, footN: [-24, 3], footF: [12, 0], handN: [17, 18], handF: [25, 9], face: 'shout', wind: [6, 13], arcs: [{ at: [10, 22], r: 36, from: 128, to: -60, thick: 9 }] },
  super_d: { hip: [4, 13], lean: 72, tilt: -60, footN: [-21, 0], footF: [17, 0], handN: [23, 13], handF: [8, 20], face: 'shout', wind: [7, -14], arcs: [{ at: [6, 22], r: 44, from: 176, to: -50, thick: 13 }] },
  // Sitting, as if the whole day was its own
  win_b: { hip: [-6, 15], lean: 12, tilt: -46, head: [0, -2], footN: [-5, 0], footF: [9, 0], handN: [-1, 21], handF: [9, 20], face: 'shout', wind: [6, -6] },
};

// -------------------------------------------------------- 2. Queen of Dusk

interface Dusk {
  pelt: Ramp;
  gold: Ramp;
  rose: Ramp;
  silk: Ramp;
  claw: Ramp;
  sun: White['sun'];
  dark: RGBA;
  rim: RGBA;
  star: RGBA;
}

const duskOf = (c: Colors): Dusk => ({
  pelt: tone(c.boot, '#0c0626', 0.46, 0.26),
  gold: tone(c.metal, c.secondary, 0.46),
  rose: tone(c.primary, c.secondary, 0.5, 0.34),
  silk: tone(c.secondary, c.boot, 0.5, 0.2),
  claw: tone(c.glow, c.secondary, 0.4),
  sun: sunOf(c.accent, c.glow),
  dark: mix(hex(c.boot), hex('#060318'), 0.66),
  rim: mix(hex(c.boot), hex(c.glow), 0.42),
  star: hex(c.glow),
});

/** A sun with a piece missing: what bit it is dark, round, and has teeth. */
function eatenSun(p: RigPainter, at: Pt, r: number, z: number, m: Dusk, turn: number, bite = 214): void {
  for (let i = 0; i < 9; i++) {
    const deg = -38 + i * 21 + turn;
    p.limb(along(at, deg, r * 0.94), along(at, deg, r * (i % 2 ? 1.26 : 1.46)), r * 0.13, 0.4 * z, flat(i % 2 ? m.sun[1] : m.sun[2]));
  }
  p.end(m.dark);
  p.ball(at, r, flat(m.sun[0]));
  p.ball(add(at, r * 0.07, -r * 0.07), r * 0.86, flat(m.sun[1]));
  p.ball(add(at, r * 0.17, -r * 0.17), r * 0.64, flat(m.sun[2]));
  p.ball(add(at, r * 0.26, -r * 0.28), r * 0.36, flat(m.sun[3]));
  p.end(m.dark);
  const night = along(at, bite, r * 0.6);
  p.ball(along(night, bite, 1.4 * z), r * 0.9, flat(m.rim));
  p.end(m.dark);
  for (let i = 0; i < 6; i++) {
    const deg = bite + 112 + i * 29;
    p.limb(along(night, deg, r * 0.8), along(night, deg + 5, r * (i % 2 ? 1.2 : 1.42)), r * 0.2, 0.3 * z, flat(m.dark));
  }
  p.ball(night, r * 0.9, flat(m.dark));
  p.end(m.sun[0]);
}

function duskKit(c: Colors, lead: Kit): Kit {
  const m = duskOf(c);
  return {
    ...lead,
    body: { ...lead.body, armR: [2.5, 2.6, 2.8], arms: [9.5, 10] },
    upper: lead.upper,
    fore: m.pelt,
    hand: m.pelt,
    handR: 3,
    thigh: m.silk,
    shin: m.silk,
    boot: m.pelt,
    trunk: (u, v) => {
      if (u < 0.13) return m.gold;
      if (Math.abs(v - 0.1) < 0.12 + (u - 0.2) * 0.5) return m.rose;
      return u > 0.84 ? m.gold : m.silk;
    },
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const at: Pt = [clamp(b.neck[0] - 7 * z, 27 * z, 88 * z), Math.max(27 * z, b.neck[1] - 9 * z)];
      eatenSun(p, at, 17.5 * z, z, m, Math.sin(ph) * 3);
      for (const [x, y] of [[-14, 2], [-9, 11], [-17, 9]]) p.px(at[0] + x * z, at[1] + y * z, m.star);
      p.end(m.dark);
      const [wx, wy] = pose.wind;
      // The tail
      const t0 = add(b.hip, -2 * z, -z);
      const deg = clamp(205 - (wy + 6) * 3.4 + Math.sin(ph) * 7, 140, 250);
      const t1 = along(t0, deg, 9 * z);
      const t2 = along(t1, deg - 24, 10 * z);
      p.limb(t0, t1, 2 * z, 4.8 * z, m.pelt);
      p.limb(t1, t2, 4.8 * z, 4.6 * z, m.pelt);
      p.end();
      for (const s of [-26, 0, 24]) p.limb(t2, along(t2, deg - 40 + s, (s ? 8 : 12) * z), 3.8 * z, 0.4 * z, m.rose);
      p.end();
      // The pelt hangs from her shoulders in four long locks
      const low = clamp(9 - wy * 0.5, 2, 16);
      for (const [i, [x, k, long]] of [[1, 0.25, 26], [-2, 0.55, 29], [-4, 0.95, 28], [-5, 1.35, 23]].entries()) {
        const from = add(b.neck, x * z, 5 * z);
        const drop = add(from, (-3 - wx * k - Math.sin(ph + i) * 0.8) * z, (long * low) / 13 * z);
        const to: Pt = [drop[0], Math.min(drop[1], b.ground[1] - 2 * z)];
        const mid = add(lerp(from, to, 0.55), -1.6 * k * z, 0);
        p.limb(from, mid, 4 * z, 4.4 * z, m.pelt);
        p.limb(mid, to, 4.4 * z, 0.5 * z, m.pelt);
        p.end(m.dark);
      }
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      // A dress like a flower, longer behind and cut in points
      const low = Math.min(Math.max(b.kneeN[1], b.kneeF[1]) + 4 * z, b.ground[1] - 5 * z);
      for (const [k, c1] of [m.silk, m.rose, m.silk, m.rose].entries()) {
        const x = b.hip[0] + (k * 4.8 - 9.6 - pose.wind[0] * 0.3 * (1 - k * 0.2)) * z;
        const from: Pt = [b.hip[0] + (k - 1.6) * 1.7 * z, b.hip[1]];
        const to: Pt = [x, low + Math.sin(ph + k) * z - k * 1.2 * z];
        p.limb(from, lerp(from, to, 0.72), 2.8 * z, 3.8 * z, c1);
        p.limb(lerp(from, to, 0.72), lerp(from, to, 1.24), 3.8 * z, 0.5 * z, c1);
        p.end();
      }
      p.limb(add(b.hip, -4 * z, -1.4 * z), add(b.hip, 4.4 * z, -1.4 * z), 1.6 * z, 1.6 * z, m.gold);
      p.end();
      // The fur over the shoulders, tied with a small sun
      const chest = lerp(b.neck, b.hip, 0.34);
      for (let k = 0; k < 7; k++) {
        const a = -188 + k * 32 + b.turn(0);
        const at = along(add(b.neck, 0, 2.4 * z), a, 3.6 * z);
        p.limb(at, along(at, a, (5.6 + (k % 2) * 2.6) * z), 3.3 * z, 0.4 * z, m.pelt);
      }
      p.end();
      p.ball(add(chest, 1.6 * z, 0), 2.6 * z, m.gold);
      p.ball(add(chest, 1.6 * z, 0), 1.2 * z, flat(m.sun[0]));
      p.end();
    },
    front: (p, b) => {
      const z = b.zoom;
      const s = add(b.shoulderN, -z, 0);
      for (const a of [152, 196, 240, 284]) p.limb(s, along(s, a + b.turn(0), 7.6 * z), 3.2 * z, 0.4 * z, m.pelt);
      p.ball(add(s, 0, -0.6 * z), 3.6 * z, m.pelt);
      p.end();
      const up = angle(b.elbowN, b.handN);
      p.limb(b.elbowN, along(b.elbowN, up + 168, 6 * z), 2.6 * z, 0.4 * z, m.pelt);
      p.end();
      talons(p, b.elbowN, b.handN, z, m.claw, 4);
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      talons(p, b.elbowF, b.handF, z, m.claw, 4);
      if (pose.prop === 'ray') {
        // The last ray of the day, with the hook of a fang
        const a = b.turn(pose.weapon);
        const tip = along(b.handN, a, 22 * z);
        p.limb(along(b.handN, a, -10 * z), tip, 0.8 * z, 2 * z, flat(m.sun[2]));
        p.limb(tip, along(tip, a + 16, 12 * z), 2.4 * z, 0.4 * z, flat(m.sun[2]));
        p.limb(tip, along(tip, a - 128, 9 * z), 2 * z, 0.4 * z, flat(m.sun[1]));
        p.limb(along(b.handN, a, 8 * z), along(tip, a + 12, 6 * z), 0.4 * z, 0.9 * z, flat(m.sun[3]));
        p.end(m.sun[0]);
      } else if (pose.prop === 'moon' || pose.prop === 'sun') {
        const at = add(b.handF, 2 * z, -8 * z);
        p.ball(at, 6 * z, flat(m.star));
        p.ball(add(at, -2 * z, z), 4.8 * z, flat(m.rim));
        p.ball(add(at, -2.6 * z, 1.4 * z), 4 * z, flat(m.dark));
        p.end(m.dark);
      }
    },
  };
}

// q p P pelt (light, base, dark)   E inside of the ear   e eye of the pelt   k line   t fangs
// s S skin   h H i hair   x marks under the eyes   g G eyes   m mouth   c C gold
const DUSK_HEAD = [
  '....q......................',
  '....qq.......q.............',
  '....qpP......qq............',
  '...qqpP.....qqpP...........',
  '...qpEpP....qpEP...........',
  '...qpEEP...qqpEP...........',
  '..qqpEEpqqqqpEEpq..........',
  '..qppEppqqqqppEpqqqq.......',
  '..qppppqqqqqqqqqqqqqqqq....',
  '.qqpppqqqkkqqqqqqqqqqqqkk..',
  '.qpppqqqqkeekkqqqqqqqqkkkk.',
  '.qppppqqqqkkekqqqqqqqqqkkk.',
  '.qppppppqqqkkqqqqqqqqqqqkk.',
  '.qpppPPpppppppppppppppppp..',
  '.qppPkkPPPPPPPPPPPPPPPPPk..',
  '.qppPkhktkkktkkktkktkktk...',
  '.qppPhhhthhhtcchtshtsktk...',
  '.qppPhihhhhhccccsssss......',
  '.qppPhihhhhssccssssss......',
  'qqppPhihhhskkkksssskkk.....',
  'qqppPhihHsskGggkssskGg.....',
  'qqppPhihHssssGgksssgks.....',
  '.qppPhiHHsssssssssssss.....',
  '.qppPhihHSssxssssssxs......',
  '.qpppPhhHSssxssssssss......',
  '.qpppPhihHSssssmmmmss......',
  '..qppPPhhHHSsssssmss.......',
  '.qqpppPhihH.SSsssss........',
  '..qqppPPhhhH..SSSS.........',
  '...qqpppPhh...SSS..........',
];

const DUSK_POSES: Book = {
  // Feet on the floor for the first time: a queen, but ready to jump
  stand: { hip: [-1, 3], lean: 12, tilt: -2, footN: [-10, 0], footF: [9, 0], handN: [-7, 13], handF: [17, 1], wind: [8, -4] },
  light_c: { hip: [4, 4], lean: 22, tilt: -6, footN: [-11, 0], footF: [13, 0], handN: [-10, 8], handF: [21, -1], wind: [12, -2], arcs: [{ at: [15, 34], r: 17, from: 130, to: -40, thick: 5 }] },
  light2_c: { hip: [5, 5], lean: 28, tilt: -8, footN: [-12, 0], footF: [14, 0], handN: [21, 4], handF: [-4, 10], face: 'shout', wind: [13, 0], arcs: [{ at: [13, 31], r: 22, from: 120, to: -50, thick: 6 }] },
  low_c: { hip: [2, 13], lean: 34, tilt: -14, footN: [-11, 0], footF: [12, 0], handN: [-9, 8], handF: [21, 10], wind: [8, 3], arcs: [{ at: [10, 8], r: 25, from: 195, to: 350, thick: 5, flat: 0.28 }] },
  heavy_a: { hip: [-5, 3], lean: -10, tilt: 4, footN: [-13, 0], footF: [6, 1], handN: [-13, -11], handF: [15, -2], prop: 'ray', weapon: 142, face: 'shout', wind: [3, -8] },
  heavy_c: { hip: [8, 7], lean: 38, tilt: -10, footN: [-15, 0], footF: [18, 0], handN: [18, 6], handF: [-9, 5], prop: 'ray', weapon: -16, face: 'shout', wind: [16, 1], arcs: [{ at: [8, 28], r: 41, from: 140, to: -30, thick: 10 }, { at: [8, 28], r: 29, from: 128, to: -26, thick: 5, color: '#ff5a4a' }] },
  sweep_c: { hip: [3, 14], lean: 40, tilt: -16, footN: [-14, 0], footF: [15, 0], handN: [19, 11], handF: [-11, 4], prop: 'ray', weapon: -8, face: 'shout', wind: [12, 5], arcs: [{ at: [4, 5], r: 45, from: 192, to: 352, thick: 8, flat: 0.22 }] },
  air_light_c: { hip: [2, 0], lean: 28, tilt: -8, footN: [-11, 10], footF: [2, 13], handN: [-6, 8], handF: [20, 7], wind: [7, 8] },
  air_heavy_c: { hip: [3, 1], lean: 46, tilt: -14, footN: [-14, 13], footF: [-2, 16], handN: [16, 11], handF: [-9, -4], prop: 'ray', weapon: -52, face: 'shout', wind: [8, 12], arcs: [{ at: [6, 24], r: 37, from: 104, to: -64, thick: 9 }] },
  sky_a: { hip: [0, -5], lean: -12, footN: [-5, 9], footF: [6, 14], handN: [-14, -10], handF: [13, -14], prop: 'ray', weapon: 120, face: 'shout', wind: [3, -13] },
  sky_c: { hip: [2, -3], lean: 58, tilt: -20, footN: [-15, 17], footF: [-9, 22], handN: [14, 14], handF: [19, 6], prop: 'ray', weapon: -62, face: 'shout', wind: [5, 15], arcs: [{ at: [10, 24], r: 28, from: 126, to: -70, thick: 7 }] },
  special_a: { hip: [-5, 5], lean: 2, tilt: 6, footN: [-13, 0], footF: [6, 0], handN: [6, 0], handF: [-13, -6], prop: 'moon', wind: [4, -6] },
  special_c: { hip: [6, 5], lean: 30, tilt: -8, footN: [-14, 0], footF: [16, 0], handN: [-13, 6], handF: [21, -5], face: 'shout', wind: [15, 0], arcs: [{ at: [12, 32], r: 27, from: 172, to: 4, thick: 7 }] },
  // She strokes the floor, and the evening runs
  skill_c: { hip: [4, 12], lean: 46, tilt: -20, footN: [-16, 0], footF: [13, 0], handN: [16, 14], handF: [21, 9], face: 'shout', wind: [14, -4], arcs: [{ at: [6, 10], r: 32, from: 210, to: 372, thick: 7, flat: 0.4 }] },
  power_a: { hip: [-1, 10], lean: 36, tilt: 16, footN: [-11, 0], footF: [10, 0], handN: [7, 5], handF: [10, 1], wind: [3, -10] },
  // Arms and claws open: the pelt is hers now
  power_b: { hip: [0, 1], lean: -12, tilt: -22, footN: [-14, 0], footF: [14, 0], handN: [-18, -5], handF: [18, -9], face: 'shout', wind: [2, -17] },
  super_a: { hip: [-3, 7], lean: 12, tilt: 12, footN: [-12, 0], footF: [9, 0], handN: [4, -6], handF: [12, -8], prop: 'moon', wind: [2, -12] },
  super_b: { hip: [0, -4], lean: -8, tilt: -16, footN: [-9, 6], footF: [8, 9], handN: [-16, -7], handF: [15, -13], prop: 'moon', face: 'shout', wind: [4, -15] },
  super_c: { hip: [6, 6], lean: 30, tilt: -10, footN: [-15, 0], footF: [16, 0], handN: [21, 1], handF: [18, -10], face: 'shout', wind: [16, -2], arcs: [{ at: [10, 32], r: 32, from: 150, to: -30, thick: 8 }] },
  super_d: { hip: [5, 9], lean: 36, tilt: -26, footN: [-18, 0], footF: [17, 0], handN: [19, 7], handF: [21, -4], face: 'shout', wind: [15, -12], arcs: [{ at: [6, 28], r: 43, from: 178, to: -56, thick: 12 }, { at: [4, 28], r: 30, from: 160, to: -40, thick: 5, color: '#ff5a4a' }] },
  win_a: { hip: [-1, 2], lean: 4, footN: [-8, 0], footF: [7, 0], handN: [-5, 13], handF: [13, 4], wind: [7, -6] },
  // She holds the moon that she never saw, and looks at it
  win_b: { hip: [-2, 1], lean: -4, tilt: -16, footN: [-7, 0], footF: [8, 0], handN: [-11, 10], handF: [15, -9], prop: 'moon', wind: [9, -6] },
};

// ------------------------------------------------- What both effects share

interface Beast {
  fur: Ramp;
  ink: RGBA;
  eye: RGBA;
  mouth: RGBA;
  tooth: RGBA;
}

/** The head of a wolf that looks where `deg` says, some 45 pixels long. `open` is how much the jaw hangs, in degrees. */
function snout(p: RigPainter, o: Pt, s: number, deg: number, open: number, k: Beast): void {
  const [cos, sin] = [Math.cos(deg * RAD), Math.sin(deg * RAD)];
  const q = (x: number, y: number): Pt => [o[0] + (x * cos + y * sin) * s, o[1] + (y * cos - x * sin) * s];
  const [jc, js] = [Math.cos(open * RAD), Math.sin(open * RAD)];
  // The jaw turns around the end of the mouth
  const j = (x: number, y: number): Pt => q(-2 + (x + 2) * jc - (y - 6) * js, 6 + (x + 2) * js + (y - 6) * jc);
  const poly = (pts: Pt[], c: RGBA) => patch(p, pts, c);
  poly([q(-1, -10), q(3, -22), q(8, -8)], k.fur[0]);
  p.end(k.ink);
  poly([q(-3, 4), q(16, 5), j(15, 9), j(-2, 10)], k.mouth);
  poly([j(-6, 6), j(4, 8), j(17, 7), j(20, 9), j(16, 13), j(3, 14), j(-7, 12)], k.fur[0]);
  for (const x of [8, 15]) p.limb(j(x, 8), j(x - 0.6, 3), 1.4 * s, 0.4, flat(k.tooth));
  p.end(k.ink);
  poly([q(-22, 3), q(-13, -5), q(-9, -11), q(1, -12), q(8, -8), q(19, -4), q(25, -2), q(25, 3), q(20, 6), q(4, 6), q(-1, 9), q(-7, 19), q(-10, 12), q(-17, 17), q(-15, 9), q(-24, 11), q(-18, 5)], k.fur[1]);
  poly([q(-22, 3), q(-14, -1), q(-6, 3), q(2, 4), q(20, 4), q(20, 6), q(4, 6), q(-1, 9), q(-7, 19), q(-10, 12), q(-17, 17), q(-15, 9), q(-24, 11), q(-18, 5)], k.fur[0]);
  poly([q(-7, -10), q(1, -11), q(8, -7), q(20, -3), q(8, -4), q(0, -7)], k.fur[2]);
  p.end(k.ink);
  poly([q(-10, -8), q(-11, -23), q(-1, -11)], k.fur[1]);
  poly([q(-8, -10), q(-9.4, -18), q(-3.4, -11)], k.ink);
  p.end(k.ink);
  for (const [x, long] of [[20, 6], [13, 4]]) p.limb(q(x, 5), q(x - 1, 5 + long), 1.5 * s, 0.4, flat(k.tooth));
  p.limb(q(23, -1.4), q(25, -0.6), 2.2 * s, 2 * s, flat(k.ink));
  p.limb(q(2, -6), q(9, -3.4), 1.3 * s, 1 * s, flat(k.ink));
  p.limb(q(4, -3.4), q(7, -2.6), 1.1 * s, 0.8 * s, flat(k.eye));
  p.end(k.ink);
}

/** A sun with short rays that turn. */
function smallSun(p: RigPainter, at: Pt, r: number, turn: number, sun: White['sun'], ink: RGBA): void {
  for (let i = 0; i < 8; i++) p.limb(along(at, i * 45 + turn, r), along(at, i * 45 + turn, r * (i % 2 ? 1.5 : 1.75)), r * 0.22, 0.4, flat(sun[i % 2 ? 0 : 1]));
  p.ball(at, r, flat(sun[0]));
  p.ball(add(at, r * 0.08, -r * 0.08), r * 0.8, flat(sun[1]));
  p.ball(add(at, r * 0.14, -r * 0.16), r * 0.58, flat(sun[2]));
  p.ball(add(at, r * 0.2, -r * 0.24), r * 0.3, flat(sun[3]));
  p.end(ink);
}

/** What is fading is lost by lines. */
function fade(p: RigPainter, every: number, from: number): void {
  for (let y = 0; y < p.h; y++) if (wrap(y + from, every) < every * 0.45) for (let x = 0; x < p.w; x++) p.out.clear(x, y);
}

/** Tongues in layers, from the edge to the root: `[x, y, degrees, long, wide, bend]`. */
function burn(p: RigPainter, tongues: Array<[number, number, number, number, number, number]>, n: number, of: number, colors: RGBA[], ink: RGBA): void {
  for (const [k, c] of colors.entries()) {
    const s = 1 - (k / colors.length) * 0.86;
    tongues.forEach(([x, y, deg, long, r, bend], i) => {
      const beat = Math.sin((n / of) * TAU + i * 2.1);
      lick(p, [x, y], deg + beat * 4, long * s * (1 + beat * 0.12), r * (0.4 + s * 0.6), bend + beat * 9, flat(c));
    });
    p.end(k ? colors[k - 1] : ink);
  }
}

// ------------------------------------------------- Effects of the first one

const N = whiteOf({ skin: '#dbe4ff', hair: '#2fe8a0', primary: '#1f9fd0', secondary: '#7a3fd8', accent: '#ff9a24', metal: '#fff1d0', boot: '#28307c', glow: '#fff6c8' });
const DAWN: White['sun'] = [hex('#f0503c'), hex('#ff9a24'), hex('#ffd05a'), hex('#fffbe2')];
const WHITE = hex('#ffffff');

/** Two rows of fangs close on something, and what comes out is light. */
const whiteEdge = drawn(5, 66, 66, (p, n) => {
  const gap = [15, 9, 1.5, 3, 0][n];
  const grow = [0.5, 1, 1, 0.8, 0][n];
  if (n < 4) for (const s of [-1, 1]) {
    // The gum is a thin moon of aurora, and the fangs hang from it
    const c: Pt = [30, 33 + s * gap * 0.6];
    const at = (t: number, r: number): Pt => [c[0] + Math.cos(t) * r * 1.1, c[1] + s * Math.sin(t) * r * 0.86];
    const from = n === 3 ? 0.9 : 0.12;
    const to = 0.12 + (Math.PI - 0.3) * grow;
    for (const [w, col, off] of [[3.4, N.aurora[0], 1], [2.5, N.aurora[1], 0.4], [1.5, N.aurora[2], -0.2]] as Array<[number, RGBA, number]>) {
      for (let i = 0; i <= 20; i++) {
        const t = i / 20;
        const r = w * Math.sin(Math.PI * clamp(t, 0.04, 0.98)) * (n === 3 ? 0.7 : 1);
        if (r > 0.4) p.ball(at(from + (to - from) * t, 25 + off), r, flat(col));
      }
    }
    p.end(N.ink);
    const many = 6;
    for (let i = 0; i < many; i++) {
      const t = 0.34 + (i / (many - 1)) * 2.3;
      if (t > to || t < from) continue;
      const long = (i === 1 || i === 4 ? 14 : 8) * (n === 3 ? 0.6 : 1);
      const root = at(t, 24);
      p.limb(root, [root[0] - (root[0] - 30) * 0.16, root[1] - s * long], 3, 0.5, [DAWN[2], DAWN[3], WHITE]);
      p.end(N.ink);
    }
  }
  if (n > 1) for (let i = 0; i < 9; i++) {
    // The light jumps to both sides of the bite
    const deg = i * 40 + 12;
    const far = [0, 0, 17, 23, 27][n] + (i % 3) * 3;
    const long = [0, 0, 7, 6, 3.4][n];
    p.limb(along([32, 33], deg, far), along([32, 33], deg, Math.min(30.5, far + long)), [0, 0, 1.8, 1.5, 1.1][n], 0.5, flat(DAWN[1 + (i % 3)]));
    p.end(N.ink);
  }
}, N.ink);

/** The wolf of the other side, made of dawn: it comes out of the floor, jumps, and bites. */
const dawnTwin = drawn(5, 60, 78, (p, n) => {
  const fur: Ramp = [hex('#e2446a'), hex('#ff8a4a'), hex('#ffd886')];
  const far: Ramp = [hex('#8e2a6e'), hex('#b8386e'), hex('#e2446a')];
  const ink = hex('#4a1048');
  const beast: Beast = { fur, ink, eye: WHITE, mouth: hex('#7a1450'), tooth: WHITE };
  const [hip, chest, head, deg, open] = [
    [[20, 62], [31, 56], [36, 46], 26, 8],
    [[18, 54], [27, 36], [32, 24], 30, 34],
    [[17, 52], [31, 40], [38, 30], -4, 40],
    [[19, 54], [33, 44], [39, 36], -12, 4],
    [[19, 54], [33, 44], [39, 36], -12, 4],
  ][n] as [Pt, Pt, Pt, number, number];
  const leg = (a: Pt, knee: Pt, foot: Pt, r: number, c: Ramp): void => {
    p.limb(a, knee, r, r * 0.6, c);
    p.limb(knee, add(foot, -2, -3), r * 0.6, 1.7, c);
    p.limb(add(foot, -2, -2), add(foot, 3, 0), 1.9, 1.5, c);
    p.end(ink);
  };
  const low = 75;
  burn(p, [[hip[0] - 2, hip[1], 168, 17, 4, -24], [hip[0], hip[1] - 4, 140, 17, 4, -20]], n, 4, [far[1], fur[1], DAWN[2]], ink);
  leg(add(hip, 3, 0), [hip[0] + 11, (hip[1] + low) / 2 + 1], [n > 1 ? 34 : 27, low], 5, far);
  // The arms: up before the bite, and holding after it
  const claw = [[44, 62], [50, 18], [54, 46], [51, 58], [51, 58]][n] as Pt;
  leg(chest, [(chest[0] + claw[0]) / 2 + 2, (chest[1] + claw[1]) / 2 + 5], claw, 3.8, far);
  p.limb(hip, chest, 6, 8, fur);
  p.end(ink);
  for (let i = 0; i < 4; i++) {
    const at = lerp(hip, chest, 0.2 + i * 0.28);
    p.limb(add(at, -3, -3), add(at, -13 - i, -7 - i * 2), 3.4, 0.4, i % 2 ? fur : flat(DAWN[2]));
  }
  p.end(ink);
  leg(add(hip, -2, 1), [hip[0] + 4, (hip[1] + low) / 2 + 2], [12, low], 5.4, fur);
  p.limb(chest, head, 7, 6, fur);
  p.end(ink);
  snout(p, head, 0.76, deg, open, beast);
  const near = [[36, 70], [40, 40], [46, 60], [42, 68], [42, 68]][n] as Pt;
  leg(add(chest, -3, 4), [(chest[0] + near[0]) / 2 - 4, (chest[1] + near[1]) / 2 + 4], near, 4, fur);
  if (n === 3) {
    for (let i = 0; i < 5; i++) p.limb(along([54, 42], -80 + i * 40, 3), along([54, 42], -80 + i * 40, i === 2 ? 5 : 9), 1.4, 0.4, flat(DAWN[3]));
    p.end(DAWN[0]);
  }
  if (n === 0) fade(p, 6, 2);
  if (n === 4) fade(p, 4, 1);
}, hex('#4a1048'), true);

/** It howled, and this is what was up there: a wolf of light that comes down with the sun in its mouth, seen from the front. */
const howl = drawn(4, 42, 60, (p, n) => {
  burn(p, [[10, 25, 108, 21, 4.6, 12], [21, 22, 90, 23, 5.4, n % 2 ? 9 : -9], [32, 25, 72, 21, 4.6, -12]], n, 4, [N.aurora[0], N.aurora[1], N.aurora[2], N.aurora[3]], N.ink);
  const c = 21;
  for (const s of [-1, 1]) {
    const x = (v: number): number => c + s * v;
    // Ears that the air pushes back, and the cheeks
    patch(p, [[x(4), 26], [x(15), 12], [x(16.5), 17], [x(14), 32]], N.fur[s < 0 ? 0 : 1]);
    patch(p, [[x(8), 26], [x(14.4), 17], [x(13), 28]], N.warm[0]);
    p.end(N.ink);
    patch(p, [[x(0), 24], [x(10), 25], [x(18), 31], [x(14), 34], [x(17), 41], [x(10), 40], [x(7), 47], [x(0), 50]], N.fur[s < 0 ? 0 : 1]);
  }
  p.end(N.ink);
  smallSun(p, [c, 50], 5.2, n * 11, DAWN, N.ink);
  for (const s of [-1, 1]) p.limb([c + s * 4.4, 44], [c + s * 3.4, 51], 1.6, 0.5, flat(WHITE));
  p.end(N.ink);
  // The muzzle, on top of all
  patch(p, [[c - 6, 26], [c + 6, 26], [c + 7, 36], [c + 5, 45], [c - 5, 45], [c - 7, 36]], N.fur[1]);
  patch(p, [[c - 1, 24], [c + 5, 26], [c + 5, 36], [c + 3, 43], [c, 43]], N.fur[2]);
  p.limb([c - 2, 44], [c + 2, 44], 2.4, 2.4, flat(N.ink));
  p.end(N.fur[0]);
  for (const s of [-1, 1]) {
    patch(p, [[c + s * 5, 37], [c + s * 12, 29], [c + s * 13, 33], [c + s * 8, 37.6]], N.ink);
    p.limb([c + s * 7.6, 35.4], [c + s * 10.6, 32.6], 0.7, 0.9, flat(DAWN[2]));
  }
  p.limb([c, 27], [c, 33], 1.6, 0.4, flat(DAWN[1]));
  p.end(N.ink);
}, N.ink);

/** The night comes down with its mouth open around whoever falls: two jaws of sky, and the sun at the tip. */
const swallow = drawn(3, 78, 94, (p, n) => {
  const w = (k: number): number => Math.sin((n / 3) * TAU + k * 1.9) * 2;
  // The aurora that it leaves on the way
  burn(p, [[15, 44, 104, 34, 6.4, -12], [63, 44, 76, 34, 6.4, 12], [17, 60, 128, 28, 6.6, -20], [61, 60, 52, 28, 6.6, 20], [24, 76, 146, 25, 6.4, -24], [54, 76, 34, 25, 6.4, 24]], n, 3, [N.aurora[0], N.aurora[1], N.aurora[2], N.aurora[3]], N.ink);
  const night: Ramp = [hex('#0f1440'), hex('#1b2262'), hex('#4a58c4')];
  for (const s of [-1, 1]) {
    const x = (v: number): number => 39 + s * v;
    patch(p, round([[x(2), 90], [x(11), 84], [x(20), 70], [x(24 + w(s) * 0.4), 52], [x(24), 34], [x(28 + w(s + 1) * 0.6), 14], [x(20), 28], [x(18), 46], [x(13), 61], [x(7), 69], [x(1), 74]], 4), night[1]);
    patch(p, round([[x(13), 80], [x(20), 67], [x(23), 51], [x(22.6), 36], [x(21), 50], [x(17), 66]], 4), night[2]);
    for (const [sx, sy] of [[19.6, 58], [15, 72], [21, 41], [8, 81]]) p.limb([x(sx), sy + n], [x(sx), sy + n], 0.8, 0.8, flat(WHITE));
    p.end(N.ink);
    // Fangs that point in and up
    for (const [fx, fy, long, deg] of [[17, 48, 8, 150], [14, 59, 10, 144], [8.6, 68, 11, 124]]) {
      const at: Pt = [x(fx), fy];
      p.limb(at, along(at, s > 0 ? deg : 180 - deg, long), 2.9, 0.4, [DAWN[2], DAWN[3], WHITE]);
      p.end(N.ink);
    }
  }
  smallSun(p, [39, 78], 8.4, n * 15, DAWN, N.ink);
}, N.ink);

/** What it has become: a wolf as big as the sky, with the day in its mouth. */
const whiteAvatar = drawn(4, 124, 114, (p, n) => {
  const b = [0, 1, 2, 1][n];
  const y = -b * 0.7;
  burn(p, [
    [22, 98, 172, 20, 8, -18], [28, 84, 156, 27, 9, -14], [32, 68, 142, 34, 10, -12], [36, 52, 126, 38, 10, 10], [44, 40, 110, 37, 10, -10], [56, 34, 96, 32, 8, 12],
  ], n, 4, [N.aurora[0], N.aurora[1], N.aurora[2], N.aurora[3]], N.ink);
  // Neck and chest, that end in locks
  patch(p, [[34, 50], [24, 74], [16, 96], [24, 92], [22, 108], [34, 101], [38, 112], [48, 103], [56, 113], [64, 102], [74, 108], [78, 96], [88, 97], [82, 84], [76, 70], [60, 50]], N.fur[0]);
  patch(p, [[44, 56], [34, 76], [32, 92], [40, 88], [44, 101], [53, 92], [60, 104], [66, 93], [75, 98], [76, 84], [70, 68]], N.fur[1]);
  patch(p, [[62, 78], [58, 94], [62, 91], [66, 101], [71, 91], [80, 95], [78, 80]], N.warm[1]);
  p.end(N.ink);
  // The ear that is farther
  patch(p, [[68, 32 + y], [73, 5 + y], [77, 10 + y], [86, 33 + y]], N.fur[0]);
  patch(p, [[74, 28 + y], [75, 13 + y], [81, 29 + y]], N.warm[0]);
  p.end(N.ink);
  // The open mouth: dark at the bottom, and lit from the front
  const j = b * 1.2;
  patch(p, [[64, 62 + y], [112, 56 + y], [112, 76], [100, 92 + j], [74, 84 + j]], N.ink);
  patch(p, [[74, 66 + y], [108, 62 + y], [108, 76], [98, 88 + j], [80, 80 + j]], mix(N.ink, DAWN[0], 0.55));
  p.end(N.ink);
  for (const [x, long] of [[78, 8], [86, 7], [94, 7]]) p.limb([x, 86 + j + (x - 78) * 0.24], [x + 1, 86 + j - long], 2.4, 0.5, flat(DAWN[3]));
  p.end(N.ink);
  // The jaw
  patch(p, round([[60, 66], [68, 78 + j], [80, 88 + j], [96, 91 + j], [106, 88 + j], [110, 92 + j], [104, 100 + j], [90, 102 + j], [74, 98 + j], [61, 88 + j], [54, 76]], 4), N.fur[0]);
  patch(p, round([[64, 78 + j], [80, 90 + j], [97, 93 + j], [107, 90 + j], [103, 96 + j], [90, 97 + j], [74, 93 + j]], 4), N.warm[1]);
  p.end(N.ink);
  smallSun(p, [101, 76 + j * 0.4], 11.6 + (n % 2), n * 11, DAWN, N.ink);
  // The skull
  patch(p, round([[36, 58 + y], [38, 40 + y], [50, 27 + y], [68, 24 + y], [80, 31 + y], [90, 40 + y], [106, 43 + y], [117, 47 + y], [119, 55 + y], [113, 62 + y], [98, 63 + y], [82, 64 + y], [70, 69 + y], [62, 80 + y], [46, 76 + y]], 5), N.fur[1]);
  patch(p, round([[46, 38 + y], [56, 28 + y], [68, 26 + y], [79, 33 + y], [89, 42 + y], [106, 45 + y], [113, 48 + y], [100, 52 + y], [86, 51 + y], [74, 45 + y], [60, 42 + y]], 5), N.fur[2]);
  patch(p, round([[72, 64 + y], [84, 58 + y], [100, 58 + y], [114, 58 + y], [112, 62 + y], [98, 63 + y], [82, 64 + y], [70, 69 + y], [62, 80 + y], [60, 74 + y]], 5), N.warm[1]);
  // Locks of the cheek
  for (const [x, cy, deg, long] of [[44, 60, 218, 17], [48, 68, 236, 19], [56, 72, 254, 18]]) p.limb([x, cy + y], along([x, cy + y], deg + b * 1.5, long), 7, 0.5, x > 50 ? [N.warm[0], N.warm[1], N.fur[1]] : N.fur);
  p.end(N.ink);
  // The near ear
  patch(p, [[42, 40 + y], [39, 20 + y], [44, 3 + y], [54, 13 + y], [64, 29 + y], [56, 36 + y]], N.fur[1]);
  patch(p, [[44, 3 + y], [54, 13 + y], [64, 29 + y], [58, 30 + y]], N.fur[2]);
  patch(p, [[46, 34 + y], [45, 15 + y], [55, 30 + y]], N.warm[0]);
  p.end(N.ink);
  // Fangs of above
  for (const [x, long] of [[84, 6], [91, 6], [98, 7], [109, 15]]) p.limb([x, 62 + y], [x - 1.4, 62 + y + long], x > 100 ? 3.4 : 2.6, 0.5, [DAWN[2], DAWN[3], WHITE]);
  p.end(N.ink);
  // Nose, wrinkles, the eye, and the mark of the day on its forehead
  patch(p, round([[109, 44 + y], [117, 44 + y], [121, 49 + y], [118, 55 + y], [112, 52 + y]], 4), N.ink);
  p.limb([113, 46 + y], [116, 46.4 + y], 0.9, 0.7, flat(N.fur[1]));
  for (const x of [94, 99, 104]) p.limb([x, 47 + y], [x - 3, 53 + y], 0.9, 0.5, flat(N.fur[0]));
  patch(p, [[64, 40 + y], [78, 46 + y], [89, 53 + y], [82, 57 + y], [71, 54 + y]], N.ink);
  patch(p, [[70, 46.6 + y], [84, 53 + y], [80, 55 + y], [73, 52 + y]], DAWN[2]);
  p.limb([77, 51 + y], [77, 53 + y], 1.2, 1, flat(WHITE));
  p.end(N.ink);
  for (let i = 0; i < 8; i++) p.limb([69, 34 + y], along([69, 34 + y], i * 45 + n * 11, i % 2 ? 4.6 : 6.4), 1.4, 0.4, flat(DAWN[1]));
  p.ball([69, 34 + y], 2.4, flat(DAWN[2]));
  p.end(N.fur[1]);
}, N.ink);

/** A night that does not close: a curtain of light hangs in a circle, and the sun touches the horizon and goes up again. */
const whiteCrest = drawn(4, 98, 98, (p, n) => {
  const beat = (n / 4) * TAU;
  for (let y = 2; y < 78; y++) for (let x = 2; x < 96; x++) {
    const d = Math.hypot(x - 49, y - 50);
    const a = Math.atan2(50 - y, x - 49);
    const turn = wrap(a + 0.72, TAU);
    // Open below, where the sun is
    if (turn > 4.55) continue;
    const root = 29 + Math.sin(a * 3 + beat) * 1.6 + Math.sin(a * 8 - beat) * 1.1;
    // Each fold of the cloth is some rays wide, and they do not end at the same height
    const fold = Math.floor(turn * 13);
    const end = Math.min(1, turn * 2.4, (4.55 - turn) * 2.4);
    const long = (8 + Math.sin(turn * 4 - beat) * 3 + (wrap(fold * 5, 7) / 7) * 6) * end;
    const t = (d - root) / long;
    if (t < 0 || t > 1) continue;
    p.px(x, y, t < 0.16 ? N.aurora[3] : t < 0.46 ? N.aurora[2] : t < 0.74 ? N.aurora[1] : N.aurora[0]);
  }
  p.end(N.ink);
  smallSun(p, [49 + [-10, 0, 10, 0][n], [82, 86, 82, 79][n]], 5, n * 22, DAWN, N.ink);
  for (const s of [-1, 1]) p.limb([49 + s * 20, 88], [49 + s * 30, 82], 1.2, 0.5, flat(N.aurora[2]));
  p.end(N.ink);
}, N.ink);

const WHITE_FX: FusionArt['fx'] = { edge: whiteEdge, echo: dawnTwin, second: howl, best: swallow, avatar: whiteAvatar, crest: whiteCrest };

// ------------------------------------------------ Effects of the second one

const D = duskOf({ skin: '#ffc6a4', hair: '#ffe0a0', primary: '#ff6a3a', secondary: '#9c2a72', accent: '#ffb52e', metal: '#ffc04a', boot: '#43308c', glow: '#fff0c0' });
/** The sky when the sun goes: from the floor up. */
const EVENING: RGBA[] = [hex('#fff0c0'), hex('#ffb52e'), hex('#ff6a3a'), hex('#c8326a'), hex('#6a2a8c')];
const MOON: Ramp = [hex('#8f86c8'), hex('#d6d2f4'), hex('#ffffff')];

/** The cut of a sunset, and the bites that the dark takes from it. */
const duskEdge = drawn(5, 68, 68, (p, n) => {
  const c: Pt = [26, 36];
  const [from, to, fat] = [[98, 44, 0.7], [104, -30, 1], [84, -58, 1], [30, -66, 0.7], [0, 0, 0]][n];
  if (fat) {
    for (const [k, col] of [...EVENING].reverse().entries()) {
      for (let i = 0; i <= 30; i++) {
        const t = i / 30;
        const w = 8 * fat * Math.sin(Math.PI * Math.pow(t, 1.4)) * (1 - k * 0.19);
        if (w > 0.4) p.ball(along(c, from + (to - from) * t, 31 - 8 * fat + k * 1.1 * fat), w, flat(col));
      }
    }
    p.end(D.dark);
    // The teeth come from inside
    if (n > 0) for (let i = 0; i < 4; i++) {
      const deg = to + (from - to) * (0.24 + i * 0.17);
      p.limb(along(c, deg - 3, 15 + n), along(c, deg + 4, 22 + n * 1.6), 3, 0.4, flat(D.dark));
      p.end(D.rim);
    }
  }
  if (n > 1) for (let i = 0; i < 7; i++) {
    const deg = 78 - i * 25;
    const far = [0, 0, 27, 30, 33][n] + (i % 2) * 2;
    if (n === 2 && i > 2) continue;
    p.limb(along(c, deg, far), along(c, deg - 6, far + [0, 0, 5, 5, 3][n]), n === 4 ? 1.2 : 1.7, 0.4, flat(i % 2 ? EVENING[1] : EVENING[3]));
    p.end(D.dark);
  }
}, D.dark);

/** A crescent with the head of a wolf at one end and the claw of a moon at the other. It goes, bites, and comes back. */
const hunter = drawn(4, 48, 48, (p, n) => {
  const c: Pt = [24, 24];
  const turn = -n * 90;
  for (const [k, col] of [EVENING[3], EVENING[2], EVENING[1], EVENING[0]].entries()) {
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const w = 5.6 * Math.pow(Math.sin(Math.PI * clamp(0.06 + t * 0.7, 0, 1)), 0.8) * (1 - k * 0.24);
      if (w > 0.5) p.ball(along(c, turn + 330 - t * 230, 13.6 + k * 0.7), w, flat(col));
    }
  }
  p.end(D.dark);
  // Locks that the turn leaves behind
  for (const [d, long] of [[262, 6], [222, 8], [182, 7]]) p.limb(along(c, turn + d, 17), along(c, turn + d + 22, 15 + long), 2.4, 0.4, flat(EVENING[2]));
  p.end(D.dark);
  snout(p, along(c, turn + 92, 12.5), 0.52, turn - 4, 26 + (n % 2) * 8, { fur: D.pelt, ink: D.dark, eye: EVENING[1], mouth: EVENING[3], tooth: WHITE });
  p.ball(c, 2.6, flat(EVENING[1]));
  p.ball(add(c, 0.5, -0.6), 1.2, flat(EVENING[0]));
  p.end(D.dark);
}, D.dark);

/** The evening runs on the floor: a wave of every color, and the pack that pulls it. */
const runner = drawn(4, 62, 60, (p, n) => {
  const s = (k: number): number => Math.sin((n / 4) * TAU + k);
  // The sun goes down behind them
  p.ball([25, 25 + s(0)], 13.4, flat(EVENING[2]));
  p.ball([26, 24 + s(0)], 11, flat(EVENING[1]));
  p.ball([27, 22 + s(0)], 6.6, flat(EVENING[0]));
  p.end(D.dark);
  for (const [k, col] of [EVENING[4], EVENING[3], EVENING[2], EVENING[1], EVENING[0]].entries()) {
    const y = 28 + k * 6.6;
    patch(p, round([[2 + k * 2, 59], [4 + k * 2, y + 12 + s(k)], [11 + k, y + 3 - s(k + 1) * 2], [17 + k, y + 7], [25 + k * 2, y - 1 + s(k + 2) * 2], [32 + k * 2, y + 6], [42 + k * 2, y + 3 - s(k) * 2], [50 + k * 1.6, y + 14 - k * 2.6], [53 + k * 1.6, 59]], 4), col);
    p.end(k ? EVENING[5 - k] : D.dark);
  }
  // Legs that gallop, two by two
  const run = [[13, -5], [7, 3], [-4, 12], [4, 5]][n];
  for (const [i, x] of run.entries()) {
    const foot: Pt = [40 + x, 57 - Math.max(0, i ? s(1) : s(3)) * 6];
    p.limb([37, 42], [40 + x * 0.6, 50], 4, 2.4, i ? D.pelt : flat(D.pelt[0]));
    p.limb([40 + x * 0.6, 50], foot, 2.4, 1.7, i ? D.pelt : flat(D.pelt[0]));
    p.limb(foot, add(foot, 3.4, 0.4), 1.8, 1.3, i ? D.pelt : flat(D.pelt[0]));
    p.end(D.dark);
  }
  p.limb([22, 44], [37, 37 + s(1)], 4, 7.4, D.pelt);
  for (const [i, x] of [18, 25, 32].entries()) p.limb([x + 2, 41], [x - 9, 33 + s(i) * 1.5], 3.4, 0.4, D.pelt);
  p.end(D.dark);
  snout(p, [42, 29 + s(1)], 0.7, 2 + s(2) * 4, 18 + s(0) * 10, { fur: D.pelt, ink: D.dark, eye: EVENING[1], mouth: EVENING[3], tooth: WHITE });
}, D.dark, true);

/** One of the moons that come out when she is not there. This one saw her, and it is hungry. */
const hungryMoon = drawn(4, 54, 40, (p, n) => {
  const c: Pt = [36, 20];
  burn(p, [[30, 11, 172, 22, 3.6, -8], [28, 17, 178, 27, 4.4, 8], [28, 24, 184, 27, 4.4, -8], [31, 30, 190, 21, 3.6, 8]], n, 4, [EVENING[4], EVENING[3], EVENING[2], EVENING[1]], D.dark);
  p.ball(c, 14, flat(MOON[0]));
  p.ball(add(c, 1.6, -1.4), 12, flat(MOON[1]));
  p.ball(add(c, 4, -4.6), 7.4, flat(MOON[2]));
  // Craters
  for (const [x, y, r] of [[-7, -5, 2.4], [-8, 4, 1.8], [-2, 9, 2.2], [-2, -10, 1.3]]) {
    p.ball(add(c, x, y), r, flat(MOON[0]));
    p.ball(add(c, x + 0.6, y + 0.7), r * 0.55, flat(mix(MOON[0], D.dark, 0.35)));
  }
  p.end(D.dark);
  // A mouth from side to side, that opens and closes
  const open = [0, 1.6, 3, 1.6][n];
  patch(p, [add(c, -7, 0), add(c, 2, 1 - open * 0.3), add(c, 13, -1.6 - open * 0.4), add(c, 12, 4 + open * 0.4), add(c, 7, 7.4 + open), add(c, -1, 6 + open)], D.dark);
  patch(p, [add(c, 0, 3.4), add(c, 10, 2.4), add(c, 7, 5.6 + open), add(c, 1, 4.6 + open)], EVENING[3]);
  p.end(D.dark);
  for (const [x, up, long] of [[-1.4, 0.6, 4], [4, 0.4, 5.6], [10, -1, 5.4]]) patch(p, [add(c, x - 1.7, up - open * 0.3), add(c, x + 1.7, up - open * 0.3), add(c, x, up + long - open * 0.3)], WHITE);
  for (const x of [1.6, 7]) patch(p, [add(c, x - 1.5, 7 + open), add(c, x + 1.5, 7 + open), add(c, x, 3.4 + open)], MOON[1]);
  patch(p, [add(c, -2, -9), add(c, 10, -4.6), add(c, 8, -2.6), add(c, 1, -3.6)], D.dark);
  p.limb(add(c, 3, -5.4), add(c, 6.4, -4.2), 1.1, 0.8, flat(EVENING[1]));
  p.end(D.dark);
}, D.dark);

/** What she has become: the queen under the head of the wolf, with a sun that has not much left. */
const duskAvatar = drawn(4, 124, 114, (p, n) => {
  const b = [0, 1, 2, 1][n];
  const y = -b * 0.6;
  eatenSun(p, [40, 46], 29, 1.6, D, 98 + [0, 3, 6, 3][n], 250);
  for (const [i, [sx, sy]] of [[24, 62], [32, 76], [16, 72], [36, 60], [28, 86], [12, 80]].entries()) {
    p.limb([sx, sy], [sx, sy], (i + n) % 3 ? 0.7 : 1.3, 0.7, flat(D.star));
  }
  p.end(D.dark);
  // The mantle
  patch(p, [[42, 84], [26, 90], [12, 104], [21, 102], [20, 112], [31, 105], [38, 113], [47, 106], [58, 113], [68, 107], [78, 113], [88, 105], [98, 111], [100, 102], [110, 104], [98, 91], [82, 84]], D.pelt[0]);
  patch(p, [[46, 84], [32, 91], [25, 99], [36, 97], [42, 105], [50, 97], [60, 104], [70, 97], [80, 104], [86, 96], [97, 98], [90, 90], [78, 84]], D.pelt[1]);
  p.end(D.dark);
  // Neck, and what is seen of the dress
  const skin: Ramp = [hex('#d8785e'), hex('#ffc6a4'), hex('#ffe6cc')];
  patch(p, [[58, 72], [76, 74], [77, 90], [68, 99], [57, 90]], skin[0]);
  patch(p, [[66, 78], [76, 76], [77, 90], [69, 97]], skin[1]);
  p.end(D.dark);
  for (const s of [-1, 1]) patch(p, [[67 + s * 2, 100], [67 + s * 14, 88], [67 + s * 20, 92], [67 + s * 12, 106], [67, 110]], s < 0 ? D.rose[0] : D.rose[1]);
  p.end(D.dark);
  smallSun(p, [67, 101], 4.4, n * 11, D.sun, D.dark);
  // The pelt behind the face, and the hair
  patch(p, [[44, 34 + y], [38, 58], [36, 82], [43, 79], [46, 92], [53, 84], [60, 88], [62, 40 + y]], D.pelt[1]);
  patch(p, [[41, 54], [36, 82], [43, 79], [46, 92], [49, 74], [46, 50]], D.pelt[0]);
  p.end(D.dark);
  const hair: Ramp = [hex('#e08a4a'), hex('#ffd88a'), hex('#fff2c8')];
  patch(p, round([[52, 44 + y], [50, 62], [49, 80], [54, 94], [62, 88], [64, 70], [66, 46 + y]], 4), hair[0]);
  patch(p, round([[56, 44 + y], [54, 62], [54, 80], [58, 88], [61, 76], [62, 60], [66, 46 + y]], 4), hair[1]);
  p.end(D.dark);
  // The face looks to the right
  patch(p, round([[60, 44 + y], [88, 42 + y], [91, 52 + y], [90, 58 + y], [93, 64 + y], [90, 68 + y], [89, 75 + y], [81, 83 + y], [70, 79 + y], [61, 68 + y]], 4), skin[1]);
  patch(p, round([[60, 46 + y], [66, 48 + y], [65, 62 + y], [71, 74 + y], [81, 80 + y], [81, 83 + y], [70, 79 + y], [61, 68 + y]], 4), skin[0]);
  patch(p, round([[80, 58 + y], [89, 58 + y], [91, 64 + y], [86, 69 + y], [79, 66 + y]], 4), skin[2]);
  p.end(D.dark);
  // Eyes of ember, and what runs from them
  patch(p, [[62, 51 + y], [68, 50 + y], [75, 53 + y], [79, 57 + y], [74, 59 + y], [67, 57.6 + y]], D.dark);
  patch(p, [[68, 53 + y], [74, 55 + y], [76, 57 + y], [72, 58 + y], [68, 56 + y]], EVENING[1]);
  patch(p, [[83, 57 + y], [86, 53 + y], [91, 51 + y], [90, 56 + y], [87, 58.6 + y]], D.dark);
  patch(p, [[85, 56.6 + y], [87, 54.4 + y], [89, 54 + y], [87, 57 + y]], EVENING[1]);
  for (const [ex, ey] of [[72, 55.6], [87, 55.6]]) p.limb([ex, ey + y], [ex, ey + 0.8 + y], 0.8, 0.8, flat(WHITE));
  patch(p, [[69, 61 + y], [73, 61.6 + y], [71.6, 70 + b + y]], D.sun[0]);
  patch(p, [[86, 61 + y], [89, 60.4 + y], [87.8, 68 + b + y]], D.sun[0]);
  // A smile with a fang
  patch(p, round([[78, 73 + y], [84, 74 + y], [90, 71.4 + y], [87, 76.6 + y], [82, 77 + y]], 3), hex('#7a1840'));
  p.limb([80.6, 74 + y], [81, 77 + y], 0.9, 0.4, flat(WHITE));
  p.limb([87, 73.6 + y], [86.8, 76.4 + y], 0.8, 0.4, flat(WHITE));
  p.end(skin[0]);
  for (const [x, long] of [[62, 17], [68, 4], [76, 2]]) p.limb([x, 43 + y], [x - 2, 46 + y + long], 3.4, 0.5, hair);
  p.end(D.dark);
  // The head of the wolf bites her crown
  for (const [x, long] of [[70, 6], [79, 5], [88, 6], [95, 8], [103, 15]]) p.limb([x, 41 + y], [x - 1, 42 + y + long], 2.8, 0.4, flat(WHITE));
  p.end(D.dark);
  patch(p, [[72, 21 + y], [78, 1 + y], [83, 6 + y], [88, 25 + y]], D.pelt[0]);
  patch(p, [[77, 19 + y], [79, 8 + y], [84, 21 + y]], D.silk[1]);
  p.end(D.dark);
  patch(p, round([[44, 38 + y], [48, 24 + y], [60, 16 + y], [76, 16 + y], [87, 23 + y], [97, 27 + y], [109, 30 + y], [112, 37 + y], [106, 43 + y], [90, 44 + y], [70, 45 + y], [54, 47 + y], [44, 52 + y]], 5), D.pelt[1]);
  patch(p, round([[54, 25 + y], [62, 18 + y], [75, 18 + y], [86, 25 + y], [97, 29 + y], [106, 32 + y], [96, 36 + y], [80, 33 + y], [66, 28 + y]], 5), D.pelt[2]);
  patch(p, [[46, 46 + y], [56, 42 + y], [80, 41 + y], [108, 40 + y], [105, 43.6 + y], [90, 44.4 + y], [70, 45.4 + y], [54, 47.4 + y], [45, 51 + y]], D.pelt[0]);
  p.end(D.dark);
  patch(p, [[48, 28 + y], [47, 11 + y], [53, 1 + y], [62, 9 + y], [70, 21 + y], [60, 26 + y]], D.pelt[1]);
  patch(p, [[53, 1 + y], [62, 9 + y], [70, 21 + y], [64, 21 + y]], D.pelt[2]);
  patch(p, [[52, 23 + y], [53, 9 + y], [62, 21 + y]], D.silk[1]);
  p.end(D.dark);
  patch(p, round([[102, 28 + y], [110, 28 + y], [114, 33 + y], [110, 38 + y], [105, 35 + y]], 4), D.dark);
  p.limb([106, 30 + y], [108.4, 30.2 + y], 0.8, 0.6, flat(D.pelt[2]));
  patch(p, [[70, 26 + y], [82, 31 + y], [91, 36 + y], [83, 39 + y], [75, 36 + y]], D.dark);
  patch(p, [[75, 31 + y], [86, 35.6 + y], [82, 37 + y], [77, 35 + y]], n === 2 ? EVENING[0] : EVENING[1]);
  p.end(D.dark);
  // Her hand is already another thing. It keeps a moon
  const hand: Pt = [105, 90 - b];
  p.limb([90, 113], hand, 6, 5, D.pelt);
  for (const s of [150, 196]) p.limb(lerp([90, 113], hand, 0.5), along(lerp([90, 113], hand, 0.5), s, 10), 3.6, 0.4, D.pelt);
  p.end(D.dark);
  const moon: Pt = [106, 72 - b * 1.5];
  p.ball(moon, 9, flat(MOON[2]));
  p.ball(add(moon, -2.6, 1.6), 7.4, flat(MOON[0]));
  p.ball(add(moon, -3.4, 2.2), 6.2, flat(D.dark));
  p.end(D.dark);
  for (const [x, y1, tx, ty] of [[-4, -2, -11, -12], [0, -4, 0, -10], [4, -2, 10, -11]]) {
    const mid = add(hand, x * 1.9, y1 - 6);
    p.limb(add(hand, x, y1), mid, 2.4, 2, D.pelt);
    p.limb(mid, add(hand, tx, ty - 4), 1.8, 0.4, D.claw);
    p.end(D.dark);
  }
}, D.dark);

/** The moons that she never saw, one for each night: they go around her, and each one is a bit more eaten. */
const duskCrest = drawn(4, 98, 98, (p, n) => {
  const c: Pt = [49, 49];
  for (let i = 0; i < 48; i++) {
    if (i % 6 === 0 || i % 6 === 5) continue;
    p.limb(along(c, i * 7.5 + n * 11.25, 36), along(c, i * 7.5 + n * 11.25 + 4, 36), 1.1, 0.8, flat(EVENING[1 + (Math.floor(i / 6) % 4)]));
  }
  p.end(D.dark);
  for (let i = 0; i < 8; i++) {
    const at = along(c, i * 45 + n * 11.25 - 3, 38);
    const r = i % 2 ? 5.4 : 7.6;
    // The shadow goes from one side to the other in the time of a turn
    const edge = Math.cos((i / 8) * TAU + 0.5);
    for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) {
      if (x * x + y * y > r * r) continue;
      const half = Math.sqrt(r * r - y * y);
      const lit = i < 4 ? x > edge * half : x < -edge * half;
      const rim = x * x + y * y > (r - 1.3) ** 2;
      p.px(at[0] + x, at[1] + y, lit ? (x * 0.5 - y > r * 0.3 ? MOON[2] : MOON[1]) : rim ? D.rim : D.dark);
    }
    p.end(D.dark);
  }
}, D.dark);

const DUSK_FX: FusionArt['fx'] = { edge: duskEdge, echo: hunter, second: runner, best: hungryMoon, avatar: duskAvatar, crest: duskCrest };


export const alba: [FusionArt, FusionArt] = [
  {
    colors: [
      { skin: '#dbe4ff', hair: '#2fe8a0', primary: '#1f9fd0', secondary: '#7a3fd8', accent: '#ff9a24', metal: '#fff1d0', boot: '#28307c', glow: '#fff6c8' },
      { skin: '#ffd6c6', hair: '#ff9a3c', primary: '#f0407e', secondary: '#8a1f8c', accent: '#22b8e8', metal: '#f4fbff', boot: '#4e1748', glow: '#e4fdff' },
    ],
    aura: [['#2fe8a0', '#fff2b0'], ['#f0407e', '#c8f8ff']],
    line: ['#141a4a', '#320a34'],
    tones: ['#fffbe2', '#6df5b8', '#2aa6d8', '#7a3fd8', '#141a4a'],
    kit: whiteKit,
    head: { calm: WHITE_HEAD, shout: WHITE_SHOUT, hurt: { 13: '...bGggsswwwwwwwwwwwwwwwwwwwkkkkk..', 14: '....Gggsssskwwwwkkkwwwwwwwwwwkkkk..', 15: '.b..Gggssssskkkkkwwwwwwwwwwwwwkkk..' } },
    headAt: [8, -1],
    palette: (c) => {
      const m = whiteOf(c);
      return { w: m.fur[2], s: m.fur[1], S: m.fur[0], L: m.warm[1], p: mix(m.fur[0], hex(c.accent), 0.4), k: m.ink, e: m.sun[3], g: m.aurora[2], G: m.aurora[1], b: m.aurora[0], r: mix(m.ink, m.sun[0], 0.6), R: mix(m.ink, m.sun[0], 0.3), t: hex('#ffffff'), o: m.sun[0], O: m.sun[1], y: m.sun[2], i: m.sun[3] };
    },
    face: [38, 28],
    poses: Object.fromEntries(Object.entries(WHITE_POSES).map(([name, pose]) => [name, high(pose)])),
    fx: WHITE_FX,
  },
  {
    colors: [
      { skin: '#ffc6a4', hair: '#ffe0a0', primary: '#ff6a3a', secondary: '#9c2a72', accent: '#ffb52e', metal: '#ffc04a', boot: '#43308c', glow: '#fff0c0' },
      { skin: '#a8644a', hair: '#e8f0ff', primary: '#2fb8a8', secondary: '#1c5a8c', accent: '#ff8fc0', metal: '#d8c0ff', boot: '#74203e', glow: '#fff0f6' },
    ],
    aura: [['#ff6a3a', '#ffdc7a'], ['#2fb8a8', '#ffc8e4']],
    line: ['#1c0f44', '#2c0818'],
    tones: ['#fff2c4', '#ffb23e', '#f2553c', '#8a2a7e', '#1e1448'],
    kit: duskKit,
    head: {
      calm: DUSK_HEAD,
      shout: { 24: '.qpppPhhHSssssmmmmms.......', 25: '.qpppPhihHSsssmtttms.......', 26: '..qppPPhhHHSssmmmms........' },
      hurt: { 19: 'qqppPhihhhssssssssssss.....', 20: 'qqppPhihHsskkkksssskkk.....', 21: 'qqppPhihHsssssssssssss.....' },
    },
    headAt: [2, 3],
    palette: (c) => {
      const m = duskOf(c);
      const skin = tone(c.skin, c.secondary, 0.36);
      const hair = tone(c.hair, c.primary, 0.44);
      return { q: m.pelt[2], p: m.pelt[1], P: m.pelt[0], E: m.silk[2], e: m.sun[2], k: m.dark, t: hex('#ffffff'), s: skin[1], S: skin[0], h: hair[1], H: hair[0], i: hair[2], x: m.sun[0], g: m.sun[2], G: m.sun[3], m: mix(m.dark, m.sun[0], 0.45), c: m.gold[1] };
    },
    face: [8, 50],
    poses: DUSK_POSES,
    fx: DUSK_FX,
  },
];
