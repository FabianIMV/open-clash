// ============================================================================
// The two fusions of Mirela.
//   Crane of Red Ink (the inverse form commands): the blank crane, written at last.
//   Its folds are soaked in vermilion, its beak is a brush that never dries, its
//   tail is a scroll that goes on being written, and round seals hang from it.
//   Poet of a Thousand Folds (the awakened form commands): the calligrapher under
//   the hood of a paper crane, with two wings of folded pages dipped in ink, a
//   skirt of written sheets, and a brush as long as a spear.
// ============================================================================

import { TAU, wrap, type Book, type FusionArt, type FxArt } from '../art';
import { along, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, type RGBA } from '../pixels';
import { ramp, RigPainter, type Bones, type FullPose, type Pt, type Ramp } from '../rig';

// ------------------------------------------------------------- shared tools

/** What a written page is made of, from its line to its light. */
interface Paper {
  line: RGBA;
  ink: RGBA;
  dye: RGBA;
  shade: RGBA;
  sheet: RGBA;
  gold: RGBA;
}

const flat = (c: RGBA): Ramp => [c, c, c];
const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;
const move = (a: Pt, x: number, y: number): Pt => [a[0] + x, a[1] + y];

/** A flat plane of paper, with corners. */
function facet(p: RigPainter, pts: Pt[], c: RGBA): void {
  const ys = pts.map((q) => q[1]);
  for (let y = Math.round(Math.min(...ys)); y <= Math.max(...ys); y++) {
    let [x0, x1] = [1e9, -1e9];
    let a = pts[pts.length - 1];
    for (const b of pts) {
      if (a[1] <= y !== b[1] <= y) {
        const x = a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1]);
        x0 = Math.min(x0, x);
        x1 = Math.max(x1, x);
      }
      a = b;
    }
    for (let x = Math.round(x0); x <= Math.round(x1); x++) p.px(x, y, c);
  }
}

/** A line as thin as a pixel: much cheaper than a limb. */
function thread(p: RigPainter, a: Pt, b: Pt, c: RGBA): void {
  const n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]))) || 1;
  for (let i = 0; i <= n; i++) p.px(...lerp(a, b, i / n), c);
}

/** A writing that does not exist: strokes inside a square of side 2. */
const GLYPHS: Array<Array<[number, number, number, number]>> = [
  [[-0.9, -0.9, 0.9, -0.9], [0.9, -0.9, 0.9, 0.8], [0.9, 0.8, -0.7, 0.8], [-0.7, 0.8, -0.7, -0.1], [-0.7, -0.1, 0.2, -0.1]],
  [[-0.9, -0.9, -0.6, 0.2], [-0.6, 0.2, 0.6, 0.2], [0.6, 0.2, 0.9, -0.9], [-0.5, 0.9, 0.5, 0.9]],
  [[0, -1, 0, 1], [0, -0.1, 0.9, -0.7], [0, 0.6, -0.9, 0]],
  [[-1, 0.2, 0, -0.9], [0, -0.9, 1, 0.2], [-0.6, 0.9, 0.6, 0.9], [0, 0.1, 0, 0.2]],
];

function glyph(p: RigPainter, at: Pt, s: number, kind: number, c: RGBA, deg = 0, thick = s * 0.2): void {
  const go = (x: number, y: number): Pt => along(along(at, deg, x * s), deg - 90, y * s);
  for (const [x0, y0, x1, y1] of GLYPHS[wrap(kind, 4)]) {
    const [a, b] = [go(x0, y0), go(x1, y1)];
    if (thick > 0.8) p.limb(a, b, thick, thick * 0.7, flat(c));
    else thread(p, a, b, c);
  }
}

/** A round seal, with something carved in it. */
function seal(p: RigPainter, at: Pt, r: number, P: Paper, kind: number, deg = 0): void {
  p.ball(at, r, [mix(P.dye, P.ink, 0.55), P.dye, mix(P.dye, P.sheet, 0.3)]);
  p.end(P.line);
  glyph(p, at, r * 0.55, kind, P.sheet, deg);
  p.end(P.dye);
}

/** A stroke of a brush: tapered links, one after another. */
function stroke(p: RigPainter, pts: Pt[], r: number, tip: number, c: Ramp, line: RGBA): void {
  const n = pts.length - 1;
  for (let i = 0; i < n; i++) p.limb(pts[i], pts[i + 1], r + ((tip - r) * i) / n, r + ((tip - r) * (i + 1)) / n, c);
  p.end(line);
}

const bezier = (a: Pt, b: Pt, c: Pt, d: Pt, t: number): Pt => lerp(lerp(lerp(a, b, t), lerp(b, c, t), t), lerp(lerp(b, c, t), lerp(c, d, t), t), t);

/** A wing folded out of one page: `a` is where its arm points, `sp` how open it is, `dir` to which side it opens. */
function foldWing(p: RigPainter, root: Pt, a: number, sp: number, dir: number, s: number, P: Paper, words = true): void {
  const wrist = along(root, a, 15 * s);
  const long = [29, 31, 28, 23, 15];
  const deg = (i: number) => a + dir * (i * sp - 14);
  const tip = long.map((l, i) => along(wrist, deg(i), l * s));
  facet(p, [root, wrist, tip[4]], P.shade);
  facet(p, [root, lerp(root, wrist, 0.5), tip[4]], P.dye);
  for (let i = 3; i >= 0; i--) {
    const low = along(wrist, deg(i + 0.5), (long[i] + long[i + 1]) * 0.36 * s);
    facet(p, [wrist, low, tip[i + 1]], P.shade);
    facet(p, [wrist, tip[i], low], P.sheet);
    // The points were dipped in ink
    facet(p, [tip[i], lerp(tip[i], wrist, 0.26), lerp(tip[i], low, 0.6)], P.dye);
  }
  facet(p, [tip[4], lerp(tip[4], wrist, 0.3), lerp(tip[4], tip[3], 0.3)], P.dye);
  p.end(P.line);
  if (words) for (let i = 0; i < 3; i++) thread(p, along(wrist, deg(i + 0.2), 8 * s), along(wrist, deg(i + 0.2), 17 * s), P.dye);
  // The arm of the wing
  p.limb(root, wrist, 1.5 * s, 1.7 * s, [P.shade, P.sheet, P.sheet]);
  p.limb(wrist, lerp(wrist, tip[0], 0.8), 1.7 * s, 0.5 * s, [P.shade, P.sheet, P.sheet]);
  p.end(P.line);
}

/** A crane of one fold that flies towards `deg`. `beat`: 1 the wings up, -1 down. */
function bird(p: RigPainter, at: Pt, deg: number, s: number, beat: number, P: Paper): void {
  const flip = Math.cos(deg * RAD) < -0.01 ? -1 : 1;
  const go = (x: number, y: number): Pt => along(along(at, deg, x * s), deg + 90 * flip, y * s);
  facet(p, [go(-2, 1), go(6, 1), go(4, beat * 12)], P.dye);
  p.end(P.line);
  facet(p, [go(-3, -1), go(-14, 5), go(-4, 3)], P.shade);
  facet(p, [go(5, 0), go(12, 9), go(9, 2)], P.shade);
  facet(p, [go(11, 9.5), go(17, 6), go(11, 6)], P.gold);
  facet(p, [go(-6, 1), go(9, 1.5), go(1, -5)], P.sheet);
  facet(p, [go(-6, 1), go(1, -1), go(1, -5)], P.shade);
  p.end(P.line);
  facet(p, [go(-5, 0), go(5, 0), go(-5, beat * 16)], P.sheet);
  facet(p, [go(-5, 0), go(-1, 0), go(-5, beat * 16)], P.shade);
  p.end(P.line);
}

/** A loose page with a bent corner. */
function page(p: RigPainter, at: Pt, deg: number, w: number, h: number, P: Paper, kind: number): void {
  const go = (x: number, y: number): Pt => along(along(at, deg, x * w), deg - 90, y * h);
  facet(p, [go(-1, -1), go(0.9, -0.8), go(1.1, 0.9), go(-0.8, 1)], P.sheet);
  facet(p, [go(-1, -1), go(-0.4, -0.94), go(-0.3, 0.96), go(-0.8, 1)], P.shade);
  facet(p, [go(1.1, 0.9), go(1.04, 0.1), go(0.3, 0.94)], P.dye);
  p.end(P.line);
  if (w > 4) glyph(p, go(0.25, -0.15), Math.min(w, h) * 0.5, kind, P.dye, deg);
  p.end(P.sheet);
}

/** An effect painted with the tools of the bodies, once for each frame, with its line around. */
function drawn(frames: number, w: number, h: number, line: RGBA, draw: (p: RigPainter, n: number) => void, standing = false): FxArt {
  const done: RigPainter[] = [];
  return {
    frames, w, h, standing,
    at: (n, x, y) => {
      if (!done[n]) {
        draw((done[n] = new RigPainter(w, h)), n);
        done[n].out.outline(line);
      }
      const c = done[n].out.get(Math.floor(x + w / 2), Math.floor(y + h / 2));
      return c[3] ? c : null;
    },
  };
}

// -------------------------------------------------------- Crane of Red Ink

const craneOf = (c: Colors): Paper => ({ line: mix(hex(c.secondary), hex('#120818'), 0.6), ink: hex(c.secondary), dye: hex(c.primary), shade: hex(c.skin), sheet: hex(c.hair), gold: hex(c.metal) });

function craneKit(c: Colors, lead: Kit): Kit {
  const P = craneOf(c);
  const red: Ramp = [mix(P.dye, P.ink, 0.5), P.dye, mix(P.dye, P.sheet, 0.3)];

  /** The scroll that it has for a tail: it goes back, and up over its body. */
  const scroll = (p: RigPainter, b: Bones, pose: FullPose, ph: number) => {
    const z = b.zoom;
    const root: Pt = [b.hip[0] - 1 * z, b.hip[1] - 2 * z];
    const [wx, wy] = [pose.wind[0] - 8, pose.wind[1] + 3];
    const cos = Math.cos(pose.spin * RAD);
    const sin = Math.sin(pose.spin * RAD);
    // On the floor, it falls too
    const up = b.ground[1] - b.hip[1] < 11.5 * z ? 0.3 : 1;
    const go = (x: number, y: number, k: number): Pt => {
      const [u, v] = [x - wx * 0.7 * k, y * up - (wy * 0.6 - Math.max(0, wx) * 1.4) * k + Math.sin(ph + k * 3) * 1.4 * k];
      return [root[0] + (u * cos - v * sin) * z, Math.min(b.ground[1] - 5 * z, root[1] + (u * sin + v * cos) * z)];
    };
    // Two long feathers under it, each one a stroke
    for (const [x, y, t] of [[-34, 12, P.ink], [-37, 2, P.dye]] as Array<[number, number, RGBA]>) {
      stroke(p, [root, go(x * 0.45, y * 0.2 - 3, 0.4), go(x * 0.8, y * 0.7 - 1, 0.7), go(x, y, 1)], 2.6 * z, 0.4 * z, [mix(t, P.line, 0.4), t, mix(t, P.sheet, 0.2)], P.line);
    }
    const [a, d1, d2, e] = [root, go(-24, 6, 0.3), go(-42, -20, 0.7), go(-19, -39, 1)];
    const n = 7;
    const mid = Array.from({ length: n + 1 }, (_, i) => bezier(a, d1, d2, e, i / n));
    const side = (i: number, k: number): Pt => {
      const g = angle(mid[Math.max(0, i - 1)], mid[Math.min(n, i + 1)]);
      return along(mid[i], g + 90, k * (2.4 + (i / n) * 3.6) * z);
    };
    for (let i = 0; i < n; i++) {
      facet(p, [side(i, -1), side(i + 1, -1), side(i + 1, 1), side(i, 1)], P.dye);
      facet(p, [side(i, -0.66), side(i + 1, -0.66), side(i + 1, 0.66), side(i, 0.66)], i % 2 ? P.shade : P.sheet);
    }
    p.end(P.line);
    for (let i = 2; i < n; i++) glyph(p, lerp(mid[i], mid[i + 1], 0.5), 1.9 * z, i, P.ink, angle(mid[i], mid[i + 1]) - 90, 0.6 * z);
    p.end(P.sheet);
    // Its roller
    p.limb(side(n, 1.5), side(n, -1.5), 1.9 * z, 1.9 * z, [mix(P.gold, P.ink, 0.5), P.gold, mix(P.gold, P.sheet, 0.5)]);
    p.end(P.line);
    for (const k of [1.6, -1.6]) p.ball(side(n, k), 1.5 * z, red);
    p.end(P.line);
  };

  return {
    ...lead,
    body: { ...lead.body, legs: [14, 15.5] },
    behind: (p, b, pose, ph) => {
      scroll(p, b, pose, ph);
      // The tail of the blank crane goes out of the picture: only its far wing is wanted
      lead.behind?.(p, { ...b, hip: [-999, b.hip[1]] }, pose, ph);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      lead.over?.(p, b, pose, ph);
      // Seals on cords, from the breast
      const chest = lerp(b.shoulderN, b.shoulderF, 1.7);
      const sway = (8 - pose.wind[0]) * 0.5 + Math.sin(ph) * 0.8;
      for (const [x, long, r] of [[-3, 14, 2.6], [2, 9, 3.2]]) {
        const from = move(chest, x * z, 1 * z);
        const to = move(from, sway * z, Math.min(long * z, b.ground[1] - 4 * z - from[1]));
        p.limb(from, to, 0.6 * z, 0.6 * z, flat(P.ink));
        p.end(P.line);
        seal(p, to, r * z, P, long);
      }
      // The brush of its beak drips
      const deg = pose.spin + pose.tilt + pose.lean * 0.35;
      const mouth = along(along([b.neck[0] + 7 * z, b.neck[1] - 14 * z], -deg, 17 * z), 90 - deg, 3 * z);
      const fall = wrap(ph * 5, 15);
      p.limb(mouth, move(mouth, 0, (4 + fall * 0.2) * z), 0.9 * z, 0.5 * z, red);
      if (mouth[1] + (8 + fall) * z < b.ground[1]) p.limb(move(mouth, 0, (6 + fall) * z), move(mouth, 0, (8 + fall) * z), 0.5 * z, 1.2 * z, red);
      p.end(P.line);
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      lead.front?.(p, b, pose);
      // Verses on the open sheets, and the seal of who wrote them
      const g = angle(b.shoulderN, b.handN);
      const rest = Math.cos(g * RAD) < -0.2 && Math.sin(g * RAD) < 0;
      const down = Math.sin((g - 90) * RAD) < 0.25 ? g - 90 : g + 90;
      if (rest) return seal(p, b.shoulderN, 4.6 * z, P, 0, -pose.spin);
      const off = 8;
      glyph(p, along(lerp(b.shoulderN, b.elbowN, 0.95), down, off * z), 2.7 * z, 1, P.ink, g < -90 || g > 90 ? g + 180 : g, 0.75 * z);
      glyph(p, along(lerp(b.elbowN, b.handN, 0.7), down, off * 0.8 * z), 2.3 * z, 3, P.ink, g < -90 || g > 90 ? g + 180 : g, 0.7 * z);
      p.end(P.shade);
      seal(p, b.shoulderN, 4.6 * z, P, 0, -pose.spin);
    },
  };
}

/** Its beak is a brush: a ring of gold, white hair, and the tip in the ink. */
const CRANE_HEAD = [
  '....R...................................',
  '....RR.......R..........................',
  '.....RR......RR.........................',
  '.....RRr.....RRr...R....................',
  '......RRr....RRRr..RR...................',
  '.R....RRRr...RRRr.RRR...................',
  '..RR...RRRr.LRRRrLRRr...................',
  '..rRRR.RRRrLLRRRLLRRrLL.................',
  '...rRRRRRRrLLLLLLLLLLLLL................',
  '....rrRRRRLLLLLLLLLLLLMMM...............',
  '......rrRLLLLLLLMMMMkkMMMGG.............',
  '.........LLLLRRRMMkkkkYkMGGLLLL.........',
  '........LLLRRRRRRMMkkkkMMGgLLLLLLLRR....',
  '.......LLMMRRwwwRRMMMMMMDGgLLLLLRRRRRR..',
  '......LLMMMRRRwRRRMMMMDDDGgMMMMRRRRRRRR.',
  '.....LMMMMMRRwwRRRMMDDDDkGgMMMRRRRRrrrr.',
  '....LMMMMMMMRRRRRMDDDDDkkkkkkkkkrrrrk...',
  '......DDMMMMMRRRMDDDDDMMMMMMDD..........',
  '...........DMMMDDDD.....................',
  '.............LMMDD......................',
  '.............LMMDD......................',
  '..............LMD.......................',
];

const CRANE: [Colors, Colors] = [
  { skin: '#f4c79a', hair: '#fff7e4', primary: '#dc3a26', secondary: '#5a1030', accent: '#9c1432', metal: '#e8a83c', boot: '#5a1030', glow: '#e8442c' },
  { skin: '#8fd8c4', hair: '#ecfff2', primary: '#1f8f92', secondary: '#12305a', accent: '#0f5f78', metal: '#ff8fb0', boot: '#12305a', glow: '#25b5b0' },
];

const cranePoses: Book = {
  // On one leg, as tall as it goes
  stand: { hip: [-4, -1], lean: 34, tilt: -8, footN: [-5, 0], footF: [7, 11], handN: [-17, 7], handF: [-17, -6], wind: [8, -3] },
  crouch: { hip: [-6, 15], lean: 44, tilt: -12, head: [-3, 2], footN: [-13, 0], footF: [6, 0], handN: [-16, 5], handF: [-16, -4], wind: [6, -6] },
  light_a: { hip: [-3, 1], lean: 30, tilt: -6, footN: [-7, 0], footF: [8, 5], handN: [-16, 5], handF: [3, -12] },
  // It signs with the beak: small, and from above
  light_c: { hip: [2, 2], lean: 54, tilt: 8, head: [9, 5], footN: [-9, 0], footF: [13, 0], handN: [-19, 0], handF: [-15, -10], wind: [12, -2], arcs: [{ at: [26, 36], r: 17, from: 120, to: -40, thick: 5 }] },
  light2_c: { hip: [2, 1], lean: 36, tilt: -12, footN: [-10, 0], footF: [13, 0], handN: [22, 2], handF: [-14, -8], face: 'shout', wind: [12, 0], arcs: [{ at: [12, 32], r: 25, from: -50, to: 70, thick: 5 }] },
  low_c: { hip: [-3, 16], lean: 58, tilt: 6, head: [11, 9], footN: [-15, 0], footF: [8, 0], handN: [-19, 0], handF: [-16, -9], wind: [9, 2], arcs: [{ at: [12, 6], r: 27, from: 200, to: 350, thick: 5, flat: 0.28 }] },
  heavy_a: { hip: [-6, 0], lean: 14, tilt: -24, head: [-5, 0], footN: [-7, 0], footF: [8, 14], handN: [-16, -17], handF: [-4, -21], face: 'shout', wind: [3, -6] },
  // The whole neck goes with the brush
  heavy_c: { hip: [4, 6], lean: 60, tilt: 14, head: [12, 9], footN: [-14, 0], footF: [17, 0], handN: [-19, -12], handF: [-8, -22], face: 'shout', wind: [15, 1], arcs: [{ at: [12, 32], r: 45, from: 140, to: -40, thick: 8 }] },
  sweep_c: { hip: [-2, 15], lean: 40, tilt: -14, footN: [-16, 0], footF: [13, 0], handN: [22, 9], handF: [-19, -4], face: 'shout', wind: [10, 3], arcs: [{ at: [5, 5], r: 41, from: 200, to: 350, thick: 8, flat: 0.24 }] },
  air_light_c: { hip: [1, 0], lean: 60, tilt: 10, head: [7, 6], footN: [-12, 9], footF: [-3, 12], handN: [-19, -9], handF: [-10, -19], wind: [8, 7], arcs: [{ at: [22, 26], r: 16, from: 110, to: -50, thick: 4 }] },
  air_heavy_c: { hip: [0, 0], lean: 54, tilt: 4, head: [5, 6], footN: [-13, 10], footF: [-6, 15], handN: [18, 14], handF: [-6, -22], face: 'shout', wind: [8, 10], arcs: [{ at: [8, 26], r: 36, from: 120, to: -56, thick: 8 }] },
  // It shuts its wings over the floor, and what is folded there opens
  special_a: { hip: [-4, 1], lean: 18, tilt: -20, head: [-4, 0], footN: [-6, 0], footF: [8, 15], handN: [-17, -15], handF: [12, -20], face: 'shout', wind: [2, -12] },
  special_c: { hip: [-1, 13], lean: 46, tilt: 16, head: [2, 7], footN: [-15, 0], footF: [13, 0], handN: [21, 11], handF: [22, 3], wind: [6, -12], arcs: [{ at: [8, 4], r: 36, from: 180, to: 360, thick: 6, flat: 0.24 }] },
  special_d: { hip: [-2, 7], lean: 34, tilt: -10, footN: [-13, 0], footF: [11, 0], handN: [16, -14], handF: [20, -10], face: 'shout', wind: [6, -10] },
  skill_a: { hip: [-6, 2], lean: 16, tilt: -22, head: [-8, 2], footN: [-12, 0], footF: [6, 0], handN: [-17, -6], handF: [-12, -16], wind: [2, -8] },
  // One period at the end of the page
  skill_c: { hip: [3, 11], lean: 66, tilt: 24, head: [12, 13], footN: [-15, 0], footF: [13, 0], handN: [-19, -11], handF: [-11, -20], wind: [10, -8], arcs: [{ at: [18, 24], r: 26, from: 116, to: -50, thick: 7 }] },
  skill_d: { hip: [1, 7], lean: 52, tilt: 8, head: [8, 7], footN: [-14, 0], footF: [12, 0], handN: [-20, -4], handF: [-15, -14], wind: [9, -4] },
  sky_a: { hip: [-1, -3], lean: 20, tilt: -16, footN: [-6, 9], footF: [5, 14], handN: [-16, -17], handF: [9, -22], face: 'shout', wind: [3, -11] },
  sky_c: { hip: [-3, -2], lean: 84, tilt: 26, head: [2, 20], footN: [-17, 15], footF: [-14, 20], handN: [-15, -18], handF: [-4, -22], wind: [6, 12], arcs: [{ at: [14, 22], r: 28, from: 110, to: -66, thick: 8 }] },
  power_b: { hip: [-1, -3], lean: 16, tilt: -30, head: [-3, 0], footN: [-4, 0], footF: [7, 15], handN: [-21, -10], handF: [18, -16], face: 'shout', wind: [1, -14] },
  // The storm: it turns on one leg, with the wings one way and the other
  super_a: { hip: [-1, -3], lean: 10, tilt: -34, head: [-3, 0], footN: [-3, 0], footF: [6, 16], handN: [-13, -20], handF: [14, -20], face: 'shout', wind: [2, -13] },
  super_b: { hip: [-1, 2], lean: 30, tilt: -14, footN: [-3, 0], footF: [-12, 17], handN: [23, -3], handF: [21, -12], face: 'shout', wind: [15, 2], arcs: [{ at: [0, 30], r: 46, from: 190, to: 350, thick: 8, flat: 0.3 }, { at: [0, 16], r: 34, from: 20, to: 170, thick: 5, flat: 0.28 }] },
  super_c: { hip: [-1, 0], lean: 20, tilt: -6, footN: [-3, 0], footF: [13, 16], handN: [-23, -4], handF: [-20, -13], face: 'shout', wind: [-3, -7], arcs: [{ at: [0, 18], r: 46, from: 350, to: 190, thick: 8, flat: 0.3 }, { at: [0, 38], r: 34, from: 170, to: 20, thick: 5, flat: 0.28 }] },
  super_d: { hip: [1, 12], lean: 60, tilt: 20, head: [10, 12], footN: [-17, 0], footF: [15, 0], handN: [-20, -11], handF: [16, -18], face: 'shout', wind: [8, -13], arcs: [{ at: [6, 28], r: 53, from: 176, to: -36, thick: 11 }] },
  // It looks at what it wrote
  win_b: { hip: [-3, -2], lean: 24, tilt: 14, head: [1, 3], footN: [-4, 0], footF: [6, 13], handN: [-21, -9], handF: [19, -13], wind: [6, -8] },
};

// ------------------------------------------------ Poet of a Thousand Folds

const poetOf = (c: Colors): Paper => ({ line: mix(hex(c.secondary), hex('#080614'), 0.5), ink: hex(c.secondary), dye: hex(c.primary), shade: hex(c.boot), sheet: hex(c.metal), gold: hex(c.accent) });

/** Where the wings point, and how open they are: [far, near], each `[arm, spread, side]`. */
const WINGS: Record<string, [[number, number, number], [number, number, number]]> = {
  '': [[62, 21, -1], [128, 24, 1]],
  open: [[46, 26, -1], [140, 27, 1]],
  up: [[72, 13, -1], [112, 15, 1]],
  back: [[142, 17, 1], [166, 15, 1]],
  beat: [[14, 22, -1], [176, 22, 1]],
  wrap: [[118, 15, 1], [146, 18, 1]],
};

const words = (pose: FullPose): [string, string] => {
  const [own, wing = ''] = pose.prop.split('+');
  return [own, wing];
};

function poetKit(c: Colors, lead: Kit): Kit {
  const P = poetOf(c);
  const dim: Paper = { ...P, sheet: mix(P.shade, P.sheet, 0.35), shade: mix(P.shade, P.dye, 0.45), dye: mix(P.dye, P.ink, 0.5) };
  const [robe, hair, gold, paper] = [ramp(c.primary), ramp(c.hair, 0.35, 0.3), ramp(c.accent), ramp(c.metal, 0.25, 0)];
  const ink = ramp(c.secondary, 0.4, 0.16);
  return {
    ...lead,
    body: { ...lead.body, legs: [12.5, 13], legR: [3, 2.3, 1.7], torso: 13.5, waist: 3.2, chest: 5, shoulder: 3.8 },
    upper: robe,
    fore: robe,
    thigh: ink,
    shin: ink,
    boot: gold,
    bootR: 1.9,
    trunk: (u, v) => (u < 0.26 ? gold : Math.abs(v - 0.62 + u * 0.75) < 0.17 ? paper : u > 0.88 ? paper : robe),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const root = lerp(b.hip, b.neck, 0.72);
      const [far, near] = WINGS[Math.abs(pose.spin) > 30 ? 'wrap' : words(pose)[1]] ?? WINGS[''];
      const sway = Math.sin(ph) * 3;
      foldWing(p, root, b.turn(far[0] - sway), far[1], far[2], 0.86 * z, dim, false);
      foldWing(p, move(root, -2 * z, 0), b.turn(near[0] + sway), near[1], near[2], 0.94 * z, P);
      // Hair, one stroke of ink that has not dried
      p.ribbon([b.neck[0] - 4 * z, b.neck[1] - 6 * z], [pose.wind[0] * 0.55, pose.wind[1] - 5], z, 21, 3.4, hair, ph);
      p.end(P.line);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      // Sheets of a book, one over another
      for (const [k, t] of [[0, 1], [4, 0.75], [1, 0], [3, 0.55], [2, 0.25]]) {
        const knee = lerp(b.kneeN, b.kneeF, t);
        const foot = lerp(b.footN, b.footF, t);
        const low = lerp(knee, foot, 0.5);
        low[0] += ((k - 2) * 2.2 - pose.wind[0] * 0.3 + Math.sin(ph + k * 1.3) * 0.8) * z;
        low[1] = Math.min(low[1], b.ground[1] - 3 * z);
        const top: Pt = [b.hip[0] + (k - 2) * 1.5 * z, b.hip[1] - 1 * z];
        const deg = angle(top, low);
        const at = (d: number, s: number): Pt => along(lerp(top, low, d), deg + 90, s * (2 + d * 3) * z);
        const [body, fold] = k % 2 ? [P.shade, mix(P.shade, P.dye, 0.4)] : [P.sheet, P.shade];
        facet(p, [at(0, -1), at(1, -1), at(1.12, 0.1), at(1, 1), at(0, 1)], body);
        facet(p, [at(0, -1), at(1, -1), at(1.03, -0.45), at(0, -0.4)], fold);
        facet(p, [at(0.84, -1), at(1, -1), at(1.12, 0.1), at(1, 1), at(0.8, 1)], P.dye);
        p.end(P.line);
        for (const s of [0, 0.55]) for (const d of [0.3, 0.5, 0.68]) thread(p, at(d, s), at(d + 0.09, s), P.dye);
        p.end(body);
      }
      // The knot of the sash
      p.limb([b.hip[0] - 3.6 * z, b.hip[1] - 1.6 * z], [b.hip[0] + 4 * z, b.hip[1] - 1.8 * z], 1.8 * z, 1.8 * z, gold);
      p.end(P.line);
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      const own = words(pose)[0];
      if (own === 'none' || pose.weapon === -90) return; // Straight down: it is out of the way, as in a portrait
      const a = b.turn(pose.weapon);
      const at = (d: number): Pt => along(b.handN, a, d * z);
      p.limb(at(-25), at(18), 1.2 * z, 1.3 * z, robe);
      p.end(P.line);
      for (const d of [-25, -12, 8]) p.limb(at(d - 1), at(d + 1), 1.7 * z, 1.7 * z, gold);
      p.limb(at(16), at(19), 2.3 * z, 2.9 * z, gold);
      p.end(P.line);
      const wet = own === 'ink';
      p.limb(at(20.5), at(25), 3 * z, 3.8 * z, paper);
      p.limb(at(25), along(b.handN, a - 5, (wet ? 36 : 33) * z), 3.9 * z, 0.4 * z, wet ? robe : ink);
      p.end(P.line);
      if (!wet) return;
      for (const [d, off, r] of [[35, 17, 1.5], [39, 7, 1], [34, -19, 1.2]]) p.ball(along(b.handN, a + off, d * z), r * z, robe);
      p.end(P.line);
    },
    front: (p, b) => {
      const z = b.zoom;
      // Sleeves folded in three planes
      const [from, to] = [lerp(b.elbowN, b.handN, 0), lerp(b.elbowN, b.handN, 0.82)];
      const low: Pt = [(from[0] + to[0]) / 2 - 2.5 * z, Math.max(from[1], to[1]) + 9 * z];
      facet(p, [from, low, to], P.sheet);
      facet(p, [from, low, lerp(from, to, 0.35)], P.shade);
      facet(p, [low, lerp(low, to, 0.4), lerp(low, from, 0.4)], P.dye);
      p.limb(from, to, 1.5 * z, 2 * z, [P.shade, P.sheet, P.sheet]);
      p.end(P.line);
    },
  };
}

/** The hood is the head of the crane, and she looks out from under its beak. */
const POET_HEAD = [
  '....a.........................',
  '.....a....a...................',
  '.....aa...aa......LL..........',
  '......aa...aa..LLLLLLL........',
  '......Aaa..Aaa.LLLLLLNNN......',
  '.......AaaaAaaLLLLLNNNNNN.....',
  '........AAaaaLLLLLNNNkkNNN....',
  '..........AALLLLNNNNkkaNNNaa..',
  '.........LLLLLNNNNNNNNNNXaaaa.',
  '........LLLLNNNNNNNNNNXXXXkaaa',
  '.......LLLLNNNNNNNXXXXXXXXXk..',
  '......LLLLNNNNXXXXXXXXXX......',
  '.....LLLLNNXXXXhhhhhhhh.......',
  '.....LLLNNXXhhhhhihhhhhh......',
  '....LLLNNXhhhhhiihhhhhhhh.....',
  '....LLNNXhhhhhhhhhhsshhhh.....',
  '....LNNXhhhhhhHhhssaashhh.....',
  '....LNXkhhhhHHhkkssaaskkk.....',
  '...LLNX.hhhhHsskkkssskkks.....',
  '...LNX..hhhhHspssssssspss.....',
  '...LNX..HhhhHssssssssSs.......',
  '..LNX....HhhHSssssrrrss.......',
  '..LX.....HhhH.SSsssrss........',
  '..X.......HH...SSssss.........',
  '..........HH....SSs...........',
];

const POET: [Colors, Colors] = [
  { skin: '#f6d3b8', hair: '#2a1f55', primary: '#2c55c8', secondary: '#141a48', accent: '#ff8f2e', metal: '#f6fbff', boot: '#a6cbf0', glow: '#3a68e0' },
  { skin: '#a8694a', hair: '#f4ead0', primary: '#b8336e', secondary: '#3a1036', accent: '#3fc98a', metal: '#fff3ec', boot: '#f5b4bc', glow: '#d0407e' },
];

const poetPoses: Book = {
  // The brush stands beside her, taller than she is
  stand: { hip: [0, -2], lean: -1, footN: [-5, 0], footF: [5, 1], handN: [12, 5], handF: [-9, 5], weapon: 84, wind: [9, -6] },
  crouch: { hip: [-1, 13], lean: 14, footN: [-9, 0], footF: [8, 0], handN: [12, 1], handF: [-6, 4], weapon: 74, prop: '+wrap', wind: [6, -8] },
  dash: { hip: [3, 0], lean: 40, tilt: -20, footN: [-15, 6], footF: [2, 4], handN: [-8, 5], handF: [12, 2], weapon: 176, prop: '+back', wind: [14, 2] },
  jump_top: { hip: [0, -1], lean: 6, footN: [-5, 7], footF: [5, 12], handN: [11, 2], handF: [-10, -2], weapon: 60, prop: '+open', wind: [7, 0] },
  jump_fall: { hip: [0, 0], lean: 2, footN: [-6, 3], footF: [4, 7], handN: [11, -2], handF: [-10, -6], weapon: 70, prop: '+up', wind: [4, 9] },
  light_a: { hip: [0, 0], lean: -4, footN: [-7, 0], footF: [7, 0], handN: [-2, 3], handF: [8, -2], weapon: 12, wind: [6, -5] },
  // Dots: the brush as a spear
  light_c: { hip: [3, 1], lean: 16, footN: [-10, 0], footF: [13, 0], handN: [14, 0], handF: [4, 3], weapon: 4, prop: '+back', wind: [13, -3], arcs: [{ at: [38, 34], r: 13, from: 130, to: -70, thick: 4 }] },
  light2_c: { hip: [3, 1], lean: 14, footN: [-9, 0], footF: [12, 0], handN: [9, -7], handF: [13, 2], weapon: 38, prop: '+back', face: 'shout', wind: [12, 1], arcs: [{ at: [10, 32], r: 36, from: -44, to: 52, thick: 5 }] },
  low_c: { hip: [-1, 14], lean: 24, footN: [-13, 0], footF: [11, 0], handN: [13, 7], handF: [4, 5], weapon: -10, prop: '+wrap', wind: [10, 1] },
  heavy_a: { hip: [-3, 0], lean: -14, tilt: -4, footN: [-10, 0], footF: [6, 4], handN: [-5, -11], handF: [2, -12], weapon: 142, prop: 'ink+up', wind: [3, -9] },
  heavy_c: { hip: [4, 5], lean: 30, footN: [-14, 0], footF: [16, 0], handN: [13, 6], handF: [6, 3], weapon: -18, prop: 'ink+open', face: 'shout', wind: [14, -3], arcs: [{ at: [6, 30], r: 45, from: 134, to: -30, thick: 10 }, { at: [6, 30], r: 34, from: 118, to: -28, thick: 4 }] },
  sweep_c: { hip: [-2, 15], lean: 20, footN: [-15, 0], footF: [10, 0], handN: [13, 10], handF: [-10, 0], weapon: -8, prop: 'ink+beat', face: 'shout', wind: [11, 1], arcs: [{ at: [4, 5], r: 47, from: 200, to: 350, thick: 8, flat: 0.2 }] },
  air_light_c: { hip: [1, -2], lean: 22, footN: [-10, 9], footF: [-1, 13], handN: [13, 5], handF: [3, 3], weapon: -20, prop: '+back', wind: [7, 5] },
  air_heavy_a: { hip: [0, -2], lean: -10, footN: [-7, 8], footF: [4, 13], handN: [-3, -14], handF: [4, -13], weapon: 120, prop: 'ink+open', wind: [4, 4] },
  air_heavy_c: { hip: [2, -1], lean: 34, footN: [-12, 10], footF: [-2, 14], handN: [13, 9], handF: [7, 5], weapon: -46, prop: 'ink+up', face: 'shout', wind: [7, 10], arcs: [{ at: [6, 26], r: 41, from: 104, to: -60, thick: 9 }] },
  // She lets a letter go, with an open hand
  special_a: { hip: [-2, 0], lean: -12, footN: [-9, 0], footF: [6, 3], handN: [-11, -3], handF: [-3, -9], weapon: 112, prop: '+up', wind: [4, -9] },
  special_c: { hip: [3, 1], lean: 20, footN: [-13, 0], footF: [14, 0], handN: [-12, 1], handF: [19, -5], weapon: 158, prop: '+beat', face: 'shout', wind: [15, -1], arcs: [{ at: [18, 36], r: 18, from: 150, to: -30, thick: 6 }] },
  special_d: { hip: [1, 0], lean: 8, footN: [-11, 0], footF: [11, 0], handN: [-11, 3], handF: [16, -9], weapon: 146, prop: '', wind: [11, -4] },
  // She writes on the sky
  skill_a: { hip: [-1, 5], lean: 16, footN: [-9, 0], footF: [8, 0], handN: [10, 8], handF: [2, 6], weapon: -20, prop: 'ink+wrap', wind: [4, -4] },
  skill_c: { hip: [0, -4], lean: -10, tilt: -14, footN: [-5, 2], footF: [6, 9], handN: [11, -11], handF: [-12, -3], weapon: 44, prop: 'ink+open', face: 'shout', wind: [3, -12], arcs: [{ at: [2, 44], r: 38, from: -10, to: 130, thick: 7 }] },
  skill_d: { hip: [0, -3], lean: -6, tilt: -10, footN: [-5, 1], footF: [5, 6], handN: [-2, -12], handF: [-12, -5], weapon: 136, prop: 'ink+up', wind: [4, -11] },
  sky_a: { hip: [0, -4], lean: -10, footN: [-4, 9], footF: [5, 15], handN: [-4, -11], handF: [5, -12], weapon: 146, prop: 'ink+open', face: 'shout', wind: [3, -11] },
  sky_c: { hip: [1, -3], lean: 44, tilt: -14, footN: [-14, 13], footF: [-6, 18], handN: [12, 12], handF: [5, 8], weapon: -58, prop: 'ink+up', face: 'shout', wind: [4, 14], arcs: [{ at: [8, 24], r: 40, from: 100, to: -64, thick: 9 }] },
  power_b: { hip: [0, -5], lean: -8, tilt: -12, footN: [-3, 4], footF: [4, 9], handN: [14, -5], handF: [-14, -6], weapon: 58, prop: 'ink+open', face: 'shout', wind: [1, -16] },
  // The giant behind her copies each stroke: up, down, and the last one with the knees too
  super_a: { hip: [0, -6], lean: -12, tilt: -10, footN: [-3, 6], footF: [4, 11], handN: [12, -7], handF: [-14, -7], weapon: 52, prop: 'ink+open', face: 'shout', wind: [2, -14] },
  super_b: { hip: [-2, -3], lean: -18, tilt: -4, footN: [-8, 1], footF: [6, 9], handN: [-9, -9], handF: [-2, -12], weapon: 150, prop: 'ink+up', face: 'shout', wind: [5, -12] },
  super_c: { hip: [3, 8], lean: 36, footN: [-14, 0], footF: [15, 0], handN: [12, 9], handF: [6, 5], weapon: -36, prop: 'ink+beat', face: 'shout', wind: [11, -9], arcs: [{ at: [4, 32], r: 46, from: 140, to: -40, thick: 11 }, { at: [4, 32], r: 34, from: 124, to: -38, thick: 4 }] },
  super_d: { hip: [2, 13], lean: 44, tilt: -8, footN: [-17, 0], footF: [14, 0], handN: [12, 8], handF: [6, 6], weapon: -26, prop: 'ink+up', face: 'shout', wind: [9, -14], arcs: [{ at: [4, 32], r: 50, from: 184, to: -36, thick: 14 }, { at: [4, 32], r: 35, from: 160, to: -34, thick: 5 }] },
  win_a: { hip: [0, -1], lean: 2, tilt: 8, footN: [-5, 0], footF: [5, 0], handN: [11, 4], handF: [7, 0], weapon: 88, prop: '+wrap', wind: [7, -7] },
  // A bow of the head, and the wings open for the applause
  win_b: { hip: [0, -3], lean: 6, tilt: 12, footN: [-3, 0], footF: [4, 7], handN: [-11, 2], handF: [15, -7], weapon: 148, prop: '+open', wind: [8, -8] },
};

// ----------------------------------------------- the drawings of the crane

const A: Paper = craneOf(CRANE[0]);
const HOT = mix(A.dye, A.sheet, 0.45);
const WET: Ramp = [mix(A.dye, A.ink, 0.55), A.dye, HOT];

/** A stroke with loose hairs: solid where the brush began, threads where it dried. From `from` to `to` degrees. */
function brushed(p: RigPainter, at: Pt, r: number, from: number, to: number, thick: number, P: Paper, dry = 0.55): void {
  const n = Math.ceil((Math.abs(to - from) * RAD * r) / 1.2);
  const hot = mix(P.dye, P.sheet, 0.45);
  for (let i = 0; i <= n; i++) {
    const t = i / n; // 1 is where the brush is now
    const w = thick * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.8));
    for (let j = -3; j <= 3; j++) {
      if (t < (hash2(j, 4, 9) - 0.2) * dry) continue;
      p.ball(along(at, from + (to - from) * t, r + (j / 3) * w), Math.max(0.8, w * 0.24), flat(j > 1 ? hot : j < -1 ? mix(P.dye, P.ink, 0.6) : P.dye));
    }
  }
  p.end(P.line);
}

/** Drops that leave a curve: long ones, with the head in front. */
function drops(p: RigPainter, at: Pt, r: number, from: number, to: number, many: number, size: number, c: Ramp, line: RGBA): void {
  for (let i = 0; i < many; i++) {
    const deg = from + ((to - from) * (i + 0.5)) / many;
    const q = along(at, deg, r * (0.86 + hash2(i, 5, 3) * 0.24));
    const s = size * (0.6 + hash2(i, 8, 3) * 0.7);
    p.limb(q, along(q, deg, s * 2.2), s * 0.35, s, c);
  }
  p.end(line);
}

/** One hooked stroke, its signature, and the drops that it leaves. */
const signature = drawn(5, 78, 78, A.line, (p, n) => {
  const c: Pt = [34, 39];
  if (n < 4) brushed(p, c, 23, [120, 122, 122, 40][n], [10, -78, -92, -96][n], [6, 7.5, 6.5, 4][n], A, [0.5, 0.5, 0.75, 1.25][n]);
  // The hook at the end
  if (n === 1 || n === 2) stroke(p, [along(c, -84, 23), along(c, -112, 21), along(c, -130, 13)], 5.4, 0.5, WET, A.line);
  if (n > 0) drops(p, c, 22 + n * 2.4, 110, -100, 5 + n, [0, 1, 1.5, 1.8, 1.3][n], WET, A.line);
  if (n > 1 && n < 4) seal(p, [58, 21], [0, 0, 8, 7][n], A, 2, n === 2 ? 12 : 0);
  if (n === 4) for (const [i, [x, y]] of ([[56, 18], [62, 24], [55, 26]] as Pt[]).entries()) page(p, [x, y], i * 70, 2.4, 1.8, { ...A, sheet: A.dye, shade: A.ink }, 0);
});

/** Letters folded like an accordion jump out of the ink, each with its seal. */
const foldedSeals = drawn(5, 68, 80, A.line, (p, n) => {
  const k = [0.26, 0.82, 1, 0.95, 0.34][n];
  const pool = (y: number, w: number, c: RGBA) => facet(p, [[34 - w, y], [34 - w * 0.6, y - 4], [34 + w * 0.5, y - 5], [34 + w, y], [34 + w * 0.6, y + 2], [34 - w * 0.6, y + 2]], c);
  pool(75, 26, A.dye);
  pool(74, 15, WET[0]);
  p.end(A.line);
  for (const [i, [x, tall, lean, wide]] of [[18, 42, -5, 6], [50, 47, 5, 6], [34, 62, 1, 8]].entries()) {
    const m = 6;
    const h = tall * k * (n === 1 && i === 2 ? 0.86 : 1);
    const at = (j: number, s: number): Pt => [x + (lean * j) / m + (j % 2 ? 3.4 : -3.4) * (1.3 - k * 0.5) + s * wide, 75 - (h * j) / m + s * (j % 2 ? -1.6 : 1.6)];
    for (let j = 0; j < m; j++) {
      facet(p, [at(j, -1), at(j + 1, -1), at(j + 1, 1), at(j, 1)], j % 2 ? A.shade : A.sheet);
      facet(p, [at(j, 0.62), at(j + 1, 0.62), at(j + 1, 1), at(j, 1)], j % 2 ? WET[0] : A.dye);
    }
    p.end(A.line);
    if (n > 0 && n < 4) for (let j = 1; j < m - 1; j++) glyph(p, lerp(at(j, -0.2), at(j + 1, -0.2), 0.5), wide * 0.42, i + j, A.ink, 0, 0.7);
    p.end(A.sheet);
    const top = at(m, 0);
    if (n < 4) {
      // Two ends of ribbon, and the wax over them
      for (const s of [-1, 1]) p.limb(top, move(top, s * (wide - 1), 9 * k + 2), 1.8, 1.2, flat(A.ink));
      p.end(A.line);
      seal(p, move(top, 0, 1), wide * [0.5, 0.8, 1, 0.96][n], A, i, [0, -14, 6, 0][n]);
    }
  }
  // What it splashes when it comes out, and when it goes
  for (const [x, y, s] of [[8, 70, 1.5], [26, 66, 1.8], [43, 68, 1.6], [60, 69, 1.4]]) p.limb([x, y - [2, 12, 4, 0, 3][n] * (s - 0.6)], [x, y + 3], s, s + 0.7, WET);
  p.end(A.line);
}, true);

/** A blot with a beak inside, that waits with the page still wet. */
const signingBeak = drawn(4, 60, 42, A.line, (p, n) => {
  const open = [7, 16, 27, 15][n];
  const rim = [0, 1, 2, 1][n];
  facet(p, [[4 - rim * 0.5, 35], [11, 30], [27, 29], [46, 31], [54 + rim * 0.5, 35], [44, 38], [14, 38]], A.dye);
  facet(p, [[9, 35], [16, 32], [40, 32], [48, 35], [38, 37], [17, 37]], A.ink);
  facet(p, [[36, 32], [44, 32], [49, 34], [42, 33]], HOT);
  p.end(A.line);
  // It comes out up to the eyes: the head, and the two halves of the beak
  const y = 1 - rim;
  const hinge: Pt = [30, 25 + y];
  const low = along(hinge, 26 - open * 0.7, 19);
  facet(p, [[26, 31], move(hinge, 0, 1), low], A.shade);
  facet(p, [low, lerp(low, [26, 31], 0.42), lerp(low, hinge, 0.42)], WET[0]);
  p.end(A.line);
  const tip = along(hinge, 26 + open * 0.8, 25);
  facet(p, [[27, 16 + y], [33, 18 + y], tip, hinge], A.sheet);
  facet(p, [hinge, lerp(hinge, [30, 17 + y], 0.4), tip], A.shade);
  facet(p, [tip, lerp(tip, [31, 17 + y], 0.45), lerp(tip, hinge, 0.45)], A.dye);
  p.end(A.line);
  for (const [x, h] of [[8, 13], [13, 7], [20, 5]]) stroke(p, [[18, 18 + y], [(x + 18) / 2 - 1, h + 5 + y], [x, h + y + (n % 2)]], 2.4, 0.5, WET, A.line);
  facet(p, [[12, 33], [13, 23 + y], [19, 15 + y], [27, 14 + y], [33, 19 + y], [31, 27 + y], [27, 33]], A.shade);
  facet(p, [[13, 23 + y], [19, 15 + y], [27, 14 + y], [33, 19 + y], [22, 22 + y]], A.sheet);
  p.end(A.line);
  facet(p, [[22, 19 + y], [30, 19 + y], [27, 23 + y]], A.line);
  p.px(27, 20 + y, A.gold);
  p.px(26, 20 + y, A.gold);
  p.end(A.line);
  // Lips of ink that hold it, and a drop that jumps
  facet(p, [[7, 36], [12, 31], [19, 34], [27, 30], [34, 35], [22, 38]], A.dye);
  p.end(A.line);
  for (const [x, k] of [[6, 0], [47, 2]]) {
    const h = 28 - [0, 6, 8, 3][wrap(n + k, 4)];
    p.limb([x, h - 1.6], [x, h + 1], 0.5, 1.6, WET);
  }
  p.end(A.line);
}, true);

/** A river of ink that turns, and all the pages that it tore. */
const stormOfPages = drawn(4, 158, 74, A.line, (p, n) => {
  const c: Pt = [79, 38];
  const loose = Array.from({ length: 14 }, (_, i) => {
    const a = ((i + n * 0.5) / 14) * TAU;
    const far = i % 2 ? 0.98 : 0.76;
    return { x: c[0] + Math.cos(a) * 66 * far, y: c[1] - 5 + Math.sin(a) * 22 * far, d: Math.sin(a), i, a };
  }).sort((a, b) => a.d - b.d);
  const draw = (q: (typeof loose)[number]) => {
    const s = 1 + q.d * 0.36;
    page(p, [q.x, q.y - (q.i % 2) * 3], -Math.cos(q.a) * 34 + (q.i % 2 ? 18 : -14), 7.6 * s, 5.4 * s, A, q.i % 2);
  };
  for (let y = 8; y < 72; y++) {
    for (let x = 4; x < 154; x++) {
      const [dx, dy] = [x - c[0], y - c[1]];
      const out = Math.hypot(dx / 70, (dy + 1) / 25);
      const hole = Math.hypot(dx / 33, (dy + 5) / 8.5);
      if (hole < 1) continue;
      if (out > 1) {
        // The side of the ring, that is nearer in front
        if (dy > 0 && Math.hypot(dx / 70, (dy - 6) / 25) < 1) p.px(x, y, wrap(dx + dy + n * 4, 16) < 3 ? WET[0] : A.ink);
        continue;
      }
      const a = Math.atan2(dy / 25, dx / 70);
      const band = wrap((a / TAU) * 4 - out * 1.7 - n / 4, 1);
      p.px(x, y, hole < 1.16 ? A.ink : band < 0.13 ? A.sheet : band < 0.3 ? HOT : band < 0.66 ? A.dye : band < 0.86 ? WET[0] : A.ink);
    }
  }
  p.end(A.line);
  for (const q of loose) draw(q);
  // Drops that it throws out
  for (let i = 0; i < 6; i++) {
    const a = ((i + n * 0.25) / 6) * TAU + 0.4;
    const q: Pt = [c[0] + Math.cos(a) * 71, c[1] + Math.sin(a) * 27];
    p.limb(q, [q[0] + Math.sin(a) * 4, q[1] - Math.cos(a) * 1.6], 1.7, 0.5, WET);
  }
  p.end(A.line);
});

/** A strip of folded panels along some points. */
function folds(p: RigPainter, pts: Pt[], wide: number[], P: Paper): void {
  for (let i = 0; i < pts.length - 1; i++) {
    const deg = angle(pts[i], pts[i + 1]);
    const s = (k: number, d: number) => along(pts[i + k], deg + 90, d * wide[i + k]);
    facet(p, [s(0, -1), s(1, -1), s(1, 1), s(0, 1)], i % 2 ? P.shade : P.sheet);
    facet(p, [s(0, -1), s(1, -1), s(1, -0.45), s(0, -0.2)], i % 2 ? WET[0] : P.dye);
  }
  p.end(P.line);
}

/** The crane that all the red ink of the world wrote. */
const greatCrane = drawn(4, 128, 116, A.line, (p, n) => {
  const bob = [0, 1, 2, 1][n];
  const sway = [0, 2, 3, 1][n];
  // Behind, a seal as big as a sun
  const c: Pt = [54, 48];
  p.ball(c, 42, flat(A.ink));
  p.ball(c, 39, flat(A.dye));
  p.end(A.line);
  p.ball(c, 34, flat(WET[0]));
  p.ball(c, 32, flat(A.dye));
  p.end(WET[0]);
  for (let i = 0; i < 4; i++) glyph(p, along(c, 200 - i * 38, 23), 7.5, i, WET[0], 0, 2);
  p.end(A.dye);
  foldWing(p, [76, 98], 64 - sway, 24, -1, 1.46, { ...A, sheet: mix(A.shade, A.ink, 0.42), shade: mix(A.dye, A.ink, 0.62), dye: A.ink }, false);
  foldWing(p, [52, 98], 116 + sway, 24, 1, 1.46, A);
  // The breast: a boat of paper
  facet(p, [[28, 113], [42, 90], [62, 84], [80, 92], [92, 113]], A.sheet);
  facet(p, [[62, 84], [80, 92], [92, 113], [66, 113]], A.shade);
  facet(p, [[28, 113], [42, 90], [50, 113]], A.dye);
  facet(p, [[92, 113], [80, 92], [78, 113]], A.dye);
  p.end(A.line);
  // The neck, and the head that comes over
  folds(p, [[60, 98], [68, 88], [58, 78], [65, 68 + bob * 0.4], [56, 58 + bob * 0.7], [61, 46 + bob]], [11, 11, 10, 9, 8.4, 8], A);
  const at = (x: number, y: number): Pt => [63 + x + bob * 0.5, 38 + y + bob];
  // Plumes: strokes that the wind moves
  for (const [i, [x, y, r]] of [[-37, -5, 4], [-31, -22, 4.6], [-15, -31, 4.4]].entries()) {
    const w = Math.sin((n / 4) * TAU + i * 1.6) * 2.4;
    const from = at(-13 + i * 5, -5 - i * 3);
    stroke(p, [from, at(x * 0.55 - 5 + i * 2, y * 0.6 - 6), at(x * 0.86, y * 0.92 + w * 0.5), at(x - 1, y + 3 + w)], r, 0.5, i % 2 ? [A.line, A.ink, WET[0]] : WET, A.line);
  }
  facet(p, [at(20, 6), at(45, 14), at(24, 14), at(10, 13)], A.shade);
  facet(p, [at(45, 14), at(24, 14), at(10, 13), at(22, 11)], WET[0]);
  p.end(A.line);
  facet(p, [at(-21, 6), at(-12, -9), at(4, -15), at(19, -8), at(24, 3), at(12, 12), at(-4, 17), at(-14, 14)], A.shade);
  facet(p, [at(-21, 6), at(-12, -9), at(4, -15), at(19, -8), at(2, -2)], A.sheet);
  facet(p, [at(-14, 14), at(-4, 17), at(12, 12), at(24, 3), at(24, 9), at(8, 14)], A.dye);
  p.end(A.line);
  facet(p, [at(1, -5), at(16, -5), at(20, -1), at(9, 2)], A.line);
  facet(p, [at(8, -4), at(14, -4), at(12, 0)], n % 2 ? A.gold : hex('#ffe9a0'));
  p.end(A.line);
  seal(p, at(-7, 6), 7.4, A, 1);
  // The brush
  facet(p, [at(27, -7), at(36, -8), at(47, -2), at(58, 7), at(44, 7), at(27, 6)], A.sheet);
  facet(p, [at(27, 1), at(42, 3), at(58, 7), at(44, 7), at(27, 6)], A.shade);
  facet(p, [at(39, -7), at(47, -2), at(58, 7), at(46, 7), at(35, 1)], A.dye);
  facet(p, [at(42, 3), at(58, 7), at(46, 7)], WET[0]);
  p.end(A.line);
  facet(p, [at(20, -8), at(28, -8), at(29, 7), at(21, 7)], A.gold);
  facet(p, [at(20, 0), at(29, 0), at(29, 7), at(21, 7)], mix(A.gold, A.ink, 0.45));
  p.end(A.line);
  // And what falls from it
  const tip = at(56, 7);
  p.limb(tip, move(tip, 0, 5 + n), 1.8, 0.8, WET);
  p.limb(move(tip, 0, 14 + n * 9), move(tip, 0, 19 + n * 9), 0.7, 2.4, WET);
  p.end(A.line);
  p.limb([58, 90], [60, 98], 0.9, 0.9, flat(A.ink));
  p.end(A.line);
  seal(p, [61, 103], 8, A, 3);
});

/** Four strokes that chase each other, and four seals. */
const inkRing = drawn(4, 100, 100, A.line, (p, n) => {
  const c: Pt = [50, 50];
  for (let i = 0; i < 4; i++) {
    const deg = i * 90 - n * 22.5;
    brushed(p, c, 39, deg + 76, deg + 14, 4.4, A, 0.8);
    seal(p, along(c, deg, 39), 5, A, 2);
  }
});

const crane: FusionArt = {
  colors: CRANE,
  aura: [['#e8402a', '#fff0c8'], ['#1fa8a0', '#d8fff0']],
  line: ['#33081c', '#081c3a'],
  tones: ['#fff7e4', '#f4c79a', '#dc3a26', '#9c1432', '#33081c'],
  kit: craneKit,
  head: {
    calm: CRANE_HEAD,
    shout: {
      16: '....LMMMMMMMRRRRRMDDDDkrrrkkkkkkkkkkk...',
      17: '......DDMMMMMRRRMDDDDkrrrrk.............',
      18: '...........DMMMDDDDDMMMkrrk.............',
      19: '.............LMMDD..DMMMMMMM............',
      20: '.............LMMDD....DDDMMMMMM.........',
    },
    hurt: {
      10: '......rrRLLLLLLLMMMMMMMMMGG.............',
      11: '.........LLLLRRRMMkMMkMkMGGLLLL.........',
      12: '........LLLRRRRRRMMkkMkMMGgLLLLLLLRR....',
    },
  },
  headAt: [7, -14],
  palette: (c) => ({ R: hex(c.primary), r: mix(hex(c.primary), hex(c.secondary), 0.55), D: mix(hex(c.skin), hex(c.primary), 0.5), G: hex(c.metal), g: mix(hex(c.metal), hex(c.secondary), 0.45), k: mix(hex(c.secondary), hex('#120818'), 0.6), Y: hex('#ffe27a'), w: hex(c.hair) }),
  face: [32, 10],
  poses: cranePoses,
  fx: { edge: signature, echo: foldedSeals, second: signingBeak, best: stormOfPages, avatar: greatCrane, crest: inkRing },
};

// ------------------------------------------------ the drawings of the poet

const B: Paper = poetOf(POET[0]);
const SKIN: Ramp = [hex('#cf9a8c'), hex('#f6d3b8'), hex('#fff0dc')];
const INKY: Ramp = [B.ink, B.dye, mix(B.dye, B.shade, 0.6)];
const AMBER: Ramp = [hex('#b84a1e'), B.gold, hex('#ffd58a')];

/** A fan of folds that opens as it cuts, and comes apart. */
const fanOfFolds = drawn(5, 80, 80, B.line, (p, n) => {
  const c: Pt = [30, 41];
  const [first, last] = [[0, 2], [0, 5], [0, 7], [2, 7], [0, 7]][n];
  for (let i = first; i < last; i++) {
    const deg = 98 - i * 27;
    if (n === 4) {
      const q = along(c, deg, 33);
      facet(p, [q, along(q, deg + 50 + i * 40, 5), along(q, deg - 40 + i * 40, 4)], i % 2 ? B.sheet : B.dye);
      p.end(B.line);
      continue;
    }
    const grow = Math.min(1, (last - i) / 2.4);
    const [near, far] = [n === 3 ? 22 : 17 - grow * 4, n === 3 ? 37 : 22 + grow * 15];
    const [root, tip] = [along(c, deg, near), along(c, deg - 6, far)];
    const w = (n === 3 ? 7 : 16) * grow;
    facet(p, [root, along(c, deg + w, near + (far - near) * 0.42), tip], B.sheet);
    facet(p, [root, along(c, deg - w * 1.3, near + (far - near) * 0.36), tip], B.shade);
    facet(p, [tip, lerp(tip, root, 0.34), along(c, deg - w * 0.7, near + (far - near) * 0.62)], B.dye);
    p.end(B.line);
  }
  if (n > 1 && n < 4) drops(p, c, 34, 96, -66, 5, 1.2, AMBER, B.line);
});

/** An envelope with its corners folded like blades, closed with amber wax. */
const letter = drawn(4, 50, 50, B.line, (p, n) => {
  const c: Pt = [25, 25];
  const deg = 24 - n * 90;
  const go = (x: number, y: number): Pt => along(along(c, deg, x), deg + 90, y);
  // The air that it cuts
  for (const s of [0, 180]) {
    for (let i = 0; i < 12; i++) p.limb(along(c, deg + s + 58 + i * 7, 20.5), along(c, deg + s + 65 + i * 7, 20.5), 1.9 - i * 0.12, 1.8 - i * 0.12, flat(i < 5 ? B.shade : B.dye));
    p.end(B.line);
  }
  for (const s of [1, -1]) {
    facet(p, [go(6 * s, 8 * s), go(20 * s, 11 * s), go(12 * s, -1 * s)], B.dye);
    facet(p, [go(6 * s, 8 * s), go(20 * s, 11 * s), go(12 * s, 4 * s)], B.shade);
    p.end(B.line);
  }
  facet(p, [go(-13, -9), go(13, -9), go(13, 9), go(-13, 9)], B.sheet);
  facet(p, [go(-13, -9), go(13, -9), go(0, 1)], B.shade);
  p.end(B.line);
  facet(p, [go(-13, 9), go(13, 9), go(0, -3)], B.sheet);
  facet(p, [go(-13, 9), go(-7, 9), go(0, -3)], B.shade);
  p.end(B.dye);
  p.ball(go(0, -1), 4, AMBER);
  p.end(B.line);
  glyph(p, go(0, -1), 1.9, 0, AMBER[0], deg, 0.6);
  p.end(B.gold);
});

/** It dives with its wings behind, and its beak is the point. */
const divingCrane = drawn(4, 44, 58, B.line, (p, n) => {
  const x = 22;
  const wide = [14, 17, 19, 16][n];
  const top = [5, 9, 14, 9][n];
  // Ink that stays in the air
  for (const [d, long] of [[-5, 13], [0, 18], [5, 11]]) p.limb([x + d, 25], [x + d * 1.3, 25 - long - ((n + d + 5) % 3) * 2], 1.6, 0.5, flat(d ? B.dye : B.shade));
  p.end(B.line);
  for (const s of [-1, 1]) {
    const tip: Pt = [x + s * wide, top];
    const [arm, low]: Pt[] = [[x + s * 8, 32], [x + s * wide * 0.95, 23 + n % 2]];
    facet(p, [[x, 38], arm, low], s < 0 ? B.shade : B.dye);
    facet(p, [[x, 24], tip, arm, [x, 38]], s < 0 ? B.sheet : B.shade);
    facet(p, [arm, tip, low], s < 0 ? B.shade : B.sheet);
    facet(p, [tip, lerp(tip, arm, 0.36), lerp(tip, low, 0.4)], B.dye);
    p.end(B.line);
  }
  facet(p, [[x - 5, 32], [x, 22], [x, 46]], B.sheet);
  facet(p, [[x + 5, 32], [x, 22], [x, 46]], B.shade);
  p.end(B.line);
  facet(p, [[x - 3.4, 44], [x, 40], [x + 3.4, 44], [x, 50]], B.sheet);
  facet(p, [[x, 40], [x + 3.4, 44], [x, 50]], B.shade);
  p.end(B.line);
  facet(p, [[x - 2, 47], [x + 2, 47], [x, 55]], B.gold);
  p.end(B.line);
  p.px(x - 2, 44, B.line);
  p.px(x + 2, 44, B.line);
  p.end(B.sheet);
});

/** The brush of the giant, at the end of a stroke, and the hand of paper that holds it. */
const lastStroke = drawn(3, 84, 100, B.line, (p, n) => {
  const j = [0, 1, 0][n];
  // Waves of ink that it raises
  const wave = (x: number, tall: number, lean: number, c: Ramp) => {
    stroke(p, [[x, 92], [x + lean * 0.3, 94 - tall * 0.55], [x + lean, 94 - tall]], 5, 0.7, c, B.line);
    p.ball([x + lean * 1.25, 94 - tall - 5 - ((n + x) % 3) * 2], 1.6, c);
    p.end(B.line);
  };
  for (const [x, tall, lean] of [[14, 25, -5], [70, 27, 6], [24, 34, -7], [60, 36, 7]]) wave(x, tall + [0, 5, -4][wrap(n + x, 3)], lean, INKY);
  // Hairs spread against the floor
  facet(p, [[32, 60], [52, 60], [60, 76], [70, 93], [14, 93], [24, 76]], B.dye);
  facet(p, [[32, 60], [40, 60], [30, 93], [14, 93], [24, 76]], INKY[2]);
  facet(p, [[52, 60], [60, 76], [70, 93], [54, 93], [48, 72]], B.ink);
  p.end(B.line);
  for (const [a, b] of [[37, 24], [42, 42], [46, 60]]) p.limb([a, 68], [b, 91], 0.6, 0.9, flat(B.line));
  p.end(B.dye);
  facet(p, [[32, 54], [52, 54], [54, 66], [48, 63], [43, 68], [37, 63], [30, 67]], B.sheet);
  facet(p, [[46, 54], [52, 54], [54, 66], [48, 63]], B.shade);
  p.end(B.line);
  facet(p, [[32, 47], [52, 47], [54, 56], [30, 56]], B.gold);
  facet(p, [[46, 47], [52, 47], [54, 56], [47, 56]], AMBER[0]);
  p.end(B.line);
  facet(p, [[37, 4], [47, 4], [48, 48], [36, 48]], B.dye);
  facet(p, [[43, 4], [47, 4], [48, 48], [44, 48]], B.ink);
  p.end(B.line);
  // Sleeve, palm, and four fingers with corners
  const y = 14 + j;
  facet(p, [[4, y - 9], [16, y - 7], [27, y + 6], [22, y + 24], [6, y + 30]], B.dye);
  facet(p, [[4, y - 9], [16, y - 7], [14, y + 8], [6, y + 30]], B.sheet);
  facet(p, [[14, y + 8], [27, y + 6], [22, y + 24], [6, y + 30]], B.shade);
  p.end(B.line);
  facet(p, [[22, y + 2], [36, y - 2], [40, y + 22], [24, y + 24]], B.sheet);
  facet(p, [[24, y + 24], [40, y + 22], [36, y + 12]], B.shade);
  p.end(B.line);
  for (let i = 0; i < 4; i++) {
    const h = y - 3 + i * 7;
    facet(p, [[32, h], [51, h - 1], [55, h + 3], [51, h + 6], [32, h + 6]], B.sheet);
    facet(p, [[32, h + 4], [54, h + 3], [51, h + 6], [32, h + 6]], B.shade);
    facet(p, [[51, h - 1], [55, h + 3], [51, h + 6]], B.dye);
    p.end(B.line);
  }
  // The word goes on without the brush
  for (const [x, k] of [[12, 0], [73, 1]]) glyph(p, [x, [50, 45, 54][wrap(n + k, 3)]], 4.4, k + n, B.gold, 0, 1.2);
  p.end(B.line);
  // The floor under it all, wet
  facet(p, [[5, 95], [14, 91], [30, 93], [44, 91], [62, 93], [72, 91], [79, 95], [68, 97], [14, 97]], B.dye);
  facet(p, [[14, 94], [30, 95], [40, 94], [30, 97], [18, 97]], INKY[2]);
  p.end(B.line);
}, true);

/** The one who writes the world: her hood, her wings, and the brush ready. */
const greatPoet = drawn(4, 128, 116, B.line, (p, n) => {
  const beat = [0, 2, 4, 2][n];
  const bob = [0, 1, 1, 0][n];
  const dim: Paper = { ...B, sheet: B.shade, shade: mix(B.shade, B.dye, 0.5), dye: B.ink };
  foldWing(p, [72, 86], 52 - beat, 24, -1, 1.42, dim);
  foldWing(p, [57, 86], 124 + beat, 24, 1, 1.46, B);
  const at = (x: number, y: number): Pt => [62 + x, 56 + y + bob];
  const w = (k: number) => Math.sin((n / 4) * TAU + k) * 2.2;
  // Hair: three strokes
  const hair: Ramp = [hex('#150d38'), hex('#2f2368'), hex('#5a48a8')];
  for (const [i, [x, y, r]] of [[-44, 34, 5], [-40, 48, 6], [-26, 55, 6]].entries()) stroke(p, [at(-10, -2 + i * 4), at(-22 - i, 12 + i * 6), at(x * 0.8, y * 0.72 + w(i)), at(x, Math.min(y, 55) + w(i + 1) * 0.6 - 3)], r, 0.7, hair, B.line);
  // Shoulders
  facet(p, [[26, 113], [33, 93], [48, 84], [76, 84], [92, 94], [98, 113]], B.dye);
  facet(p, [[26, 113], [33, 93], [48, 84], [46, 113]], B.ink);
  facet(p, [[76, 84], [92, 94], [98, 113], [90, 113], [80, 98]], INKY[2]);
  p.end(B.line);
  facet(p, [at(-4, 14), at(9, 14), at(11, 32), at(2, 38), at(-6, 30)], SKIN[0]);
  p.end(B.line);
  // The collar, two sheets with writing that cross
  facet(p, [[50, 80], [58, 82], [80, 113], [66, 113]], B.shade);
  p.end(B.line);
  facet(p, [[80, 82], [73, 82], [48, 113], [64, 113]], B.sheet);
  p.end(B.line);
  for (let i = 0; i < 3; i++) glyph(p, [73 - i * 7, 91 + i * 8.6], 2.7, i, B.dye, -30, 0.8);
  p.end(B.sheet);
  // The face
  facet(p, [at(-11, -10), at(16, -10), at(17, 2), at(15, 7), at(11, 16), at(4, 21), at(-3, 17), at(-10, 6)], SKIN[1]);
  facet(p, [at(-11, -10), at(-4, -10), at(-3, 10), at(4, 21), at(-3, 17), at(-10, 6)], SKIN[0]);
  p.end(B.line);
  // Eyes that read, wings of ink over them, and the mouth
  for (const [x, r] of [[-2, 1], [10.5, 0.8]]) {
    facet(p, [at(x - 3.6 * r, 2), at(x + 3.4 * r, 0.6), at(x + 2.6 * r, 4), at(x - 2 * r, 4.4)], hex('#ffffff'));
    facet(p, [at(x - 0.4, 0.8), at(x + 2 * r, 0.6), at(x + 1.8 * r, 4), at(x - 0.4, 4.2)], B.gold);
    p.limb(at(x - 5 * r, 1.4), at(x + 3.8 * r, 0), 1, 0.9, flat(B.line));
    p.limb(at(x - 3.6 * r, -4), at(x + 3 * r, -5), 0.5, 0.9, flat(hair[0]));
  }
  p.limb(at(7.4, 3), at(8.6, 9), 0.5, 0.6, flat(SKIN[0]));
  p.limb(at(4, 13.4), at(9, 13), 1, 0.7, flat(hex('#c83a3a')));
  p.ball(at(-3, 9), 1.2, flat(B.gold));
  p.end(SKIN[0]);
  // Bangs
  facet(p, [at(-14, -14), at(4, -14), at(0, -3), at(-7, 4), at(-9, 18), at(-15, 24), at(-17, 2)], hair[1]);
  facet(p, [at(-14, -14), at(-10, -12), at(-12, 6), at(-15, 24), at(-17, 2)], hair[0]);
  facet(p, [at(2, -14), at(18, -14), at(18, -2), at(12, -7), at(6, -6)], hair[1]);
  facet(p, [at(-8, -10), at(-3, -11), at(-7, 0)], hair[2]);
  p.end(B.line);
  // The hood: a side that falls, plumes, and the head with its beak over her brow
  facet(p, [at(-12, -22), at(-6, -10), at(-17, 6), at(-20, 30), at(-29, 24), at(-23, -2)], B.shade);
  facet(p, [at(-12, -22), at(-19, 0), at(-24, 26), at(-29, 24), at(-23, -2)], B.sheet);
  facet(p, [at(-20, 30), at(-29, 24), at(-20, 20)], B.dye);
  p.end(B.line);
  for (const [i, [x, y]] of [[-33, -25], [-25, -38], [-8, -46]].entries()) {
    stroke(p, [at(-9 + i * 4, -24), at(x * 0.62 - 2 + i * 2, y * 0.72 - 3), at(x + 1, y + w(i * 1.4))], 4, 0.6, i % 2 ? [AMBER[0], AMBER[0], B.gold] : AMBER, B.line);
  }
  facet(p, [at(-16, -12), at(-12, -26), at(4, -35), at(20, -29), at(28, -20), at(22, -11), at(2, -8)], B.shade);
  facet(p, [at(-16, -12), at(-12, -26), at(4, -35), at(20, -29), at(4, -20)], B.sheet);
  facet(p, [at(-16, -12), at(4, -15), at(28, -20), at(22, -11), at(2, -8)], mix(B.shade, B.dye, 0.45));
  p.end(B.line);
  facet(p, [at(24, -24), at(38, -20), at(59, -13), at(38, -14), at(24, -14)], B.gold);
  facet(p, [at(24, -17), at(59, -13), at(38, -14), at(24, -14)], AMBER[0]);
  p.end(B.line);
  facet(p, [at(9, -22), at(13, -25), at(18, -24), at(20, -21), at(15, -23)], B.line);
  p.end(B.line);
  // The brush, in a hand that is not in a hurry
  const base: Pt = [91, 110];
  const deg = 74 + [0, 1, 2, 1][n];
  const on = (d: number, s = 0): Pt => along(along(base, deg, d), deg + 90, s);
  p.limb(base, on(44), 2.6, 2.6, INKY);
  p.end(B.line);
  p.limb(on(43), on(48), 4, 5, AMBER);
  p.end(B.line);
  p.limb(on(51), on(56), 5, 6, [B.shade, B.sheet, B.sheet]);
  p.limb(on(58), on(76, -3), 6, 0.6, INKY);
  p.end(B.line);
  facet(p, [[70, 113], [80, 98], [94, 96], [104, 102], [106, 113]], B.sheet);
  facet(p, [[90, 113], [94, 96], [104, 102], [106, 113]], B.shade);
  p.end(B.line);
  for (let i = 0; i < 4; i++) {
    p.limb(on(17 + i * 4.4, 5.4), on(16.4 + i * 4.4, -3.6), 2.4, 2, SKIN);
    p.end(SKIN[0]);
  }
  // Words that leave it
  for (const [i, x] of [14, 116].entries()) {
    glyph(p, [x, 24 - i * 3 - wrap(n + i * 2, 4) * 4], 4, i + 1, B.gold, 0, 1.1);
  }
  p.end(B.line);
});

/** Eight cranes that never land. */
const flock = drawn(4, 100, 100, B.line, (p, n) => {
  const beat = [1, 0.35, -0.7, 0.35][n];
  for (let i = 0; i < 8; i++) {
    const deg = i * 45 - n * 11.25 + 20;
    bird(p, along([50, 50], deg, 36), deg - 90, 0.62, beat, B);
  }
});

const poet: FusionArt = {
  colors: POET,
  aura: [['#3f7bff', '#ffd08a'], ['#e0508a', '#c8ffdc']],
  line: ['#0d1036', '#2a0a28'],
  tones: ['#f6fbff', '#a6cbf0', '#ff8f2e', '#2c55c8', '#141a48'],
  kit: poetKit,
  head: {
    calm: POET_HEAD,
    shout: { 21: '..LNX....HhhHSssskrrrks.......', 22: '..LX.....HhhH.SSskrrks........' },
    hurt: { 17: '....LNXkhhhhHHhssssaasssk.....', 18: '...LLNX.hhhhHskkkssskkkss.....', 21: '..LNX....HhhHSssskrrkss.......' },
  },
  headAt: [0, 1],
  palette: (c) => ({ L: hex(c.metal), N: hex(c.boot), X: mix(hex(c.boot), hex(c.primary), 0.5), p: hex(c.accent) }),
  face: [4, 20],
  poses: poetPoses,
  fx: { edge: fanOfFolds, echo: letter, second: divingCrane, best: lastStroke, avatar: greatPoet, crest: flock },
};

export const mirela: [FusionArt, FusionArt] = [crane, poet];
