// ============================================================================
// Drowned Dragon: the fire that went under the sea. An eel as long as a street,
// up on its own coils, with fins where there were wings, a frill where there
// were horns and a cold light over the forehead. It still wears the irons of
// its hunters, full of barnacles, and the empty shell, that now has a lodger.
// ============================================================================

import { clamp, seg, TAU, wrap, type Book, type FxArt, type InverseArt } from '../art';
import { along, claws, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, type RGBA } from '../pixels';
import { ramp, type Arc, type Bones, type FullPose, type Pose, type Pt, type Ramp, type RigPainter } from '../rig';

const at = (p: Pt, x: number, y: number, z: number): Pt => [p[0] + x * z, p[1] + y * z];
const half = (a: Pt, b: Pt): Pt => lerp(a, b, 0.5);
const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;
const flat = (c: RGBA): Ramp => [c, c, c];

/** From the shoulders to where the head goes. */
const HEAD_AT: Pt = [10, -8];

/** Fills a polygon, row by row. */
function fill(p: RigPainter, pts: Pt[], color: RGBA): void {
  const ys = pts.map((q) => q[1]);
  for (let y = Math.ceil(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const cuts: number[] = [];
    pts.forEach(([x0, y0], i) => {
      const [x1, y1] = pts[(i + 1) % pts.length];
      if (y0 <= y !== y1 <= y) cuts.push(x0 + ((y - y0) / (y1 - y0)) * (x1 - x0));
    });
    cuts.sort((a, b) => a - b);
    for (let i = 0; i + 1 < cuts.length; i += 2) for (let x = Math.round(cuts[i]); x <= cuts[i + 1]; x++) p.px(x, y, color);
  }
}

/** A thin ray: a line of two or three tones. Much cheaper than a limb when it is long. */
function thin(p: RigPainter, a: Pt, b: Pt, r: number, c: Ramp): void {
  const n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]), 1));
  const steep = Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]);
  for (let i = 0; i <= n; i++) {
    const w = r * (1 - (i / n) * 0.5);
    const [x, y] = lerp(a, b, i / n);
    for (let k = -w; k <= w; k++) p.px(steep ? x + k : x, steep ? y : y + k, k > w - 1 && w >= 1 ? c[steep ? 2 : 0] : k < 1 - w && w >= 1 ? c[steep ? 0 : 2] : c[1]);
  }
}

/** A fin: rays that come out of `roots`, and thin skin between them, lighter near the body. */
function fin(p: RigPainter, roots: Pt[], tips: Pt[], z: number, skin: Ramp, ray: Ramp, light: RGBA): void {
  for (let i = 0; i + 1 < roots.length; i++) {
    const dip = lerp(half(tips[i], tips[i + 1]), half(roots[i], roots[i + 1]), 0.26);
    fill(p, [roots[i], tips[i], dip, tips[i + 1], roots[i + 1]], skin[0]);
    fill(p, [roots[i], lerp(roots[i], tips[i], 0.6), lerp(half(roots[i], roots[i + 1]), dip, 0.6), lerp(roots[i + 1], tips[i + 1], 0.6), roots[i + 1]], skin[1]);
  }
  roots.forEach((q, i) => {
    thin(p, q, tips[i], 0.7 * z, ray);
    thin(p, lerp(q, tips[i], 0.86), tips[i], 0.6 * z, flat(light));
  });
  p.end();
}

interface Skins {
  back: Ramp;
  belly: Ramp;
  dim: Ramp;
  web: Ramp;
  light: RGBA;
}

/** A piece of the long body. `under` is the side where the belly is: -90 or 90 degrees from the way it goes. */
function tube(p: RigPainter, pts: Pt[], r: number[], z: number, s: Skins, under: number): void {
  for (let i = 0; i + 1 < pts.length; i++) p.limb(pts[i], pts[i + 1], r[i] * z, r[i + 1] * z, s.back);
  for (let i = 0; i + 1 < pts.length; i++) {
    const deg = angle(pts[i], pts[i + 1]) + under;
    p.limb(along(pts[i], deg, r[i] * 0.5 * z), along(pts[i + 1], deg, r[i + 1] * 0.5 * z), r[i] * 0.5 * z, r[i + 1] * 0.5 * z, s.belly);
    // Folds of the belly, and a row of lights on the side
    for (const t of [0.2, 0.7]) {
      const w = (r[i] + (r[i + 1] - r[i]) * t) * z;
      const q = lerp(pts[i], pts[i + 1], t);
      thin(p, along(q, deg, w * 0.3), along(q, deg, w * 0.94), 0.45 * z, flat(s.belly[0]));
      if (t < 0.5) p.ball(along(q, deg + 180, w * 0.3), Math.max(0.7, r[i] * 0.13) * z, flat(s.light));
    }
  }
  p.end();
}

/** The fin at the end of the tail. */
function fluke(p: RigPainter, tip: Pt, deg: number, z: number, s: Skins): void {
  const rays = [-46, -16, 16, 46].map((a, i) => along(tip, deg + a, (i % 3 ? 9 : 13) * z));
  fin(p, rays.map(() => tip), rays, z, s.web, s.dim, s.light);
}

/** Where the body goes, from the hips up to the back of the head. */
function spine(b: Bones, ph: number): Pt[] {
  const z = b.zoom;
  const top = half(b.shoulderN, b.shoulderF);
  const way = angle(b.hip, top);
  const breath = Math.sin(ph * 0.7) * 0.6;
  const head = at(b.neck, HEAD_AT[0] - 3, HEAD_AT[1] - 5, z);
  const back = along(half(top, head), angle(top, head) + 90, 3.6 * z);
  return [b.hip, along(lerp(b.hip, top, 0.34), way - 90, (4.4 + breath) * z), along(lerp(b.hip, top, 0.72), way - 90, 1.6 * z), along(top, way + 90, 1.4 * z), back, head];
}

const GIRTH = [8.6, 9.4, 9.2, 8, 6.4, 5.6];

function tail(p: RigPainter, b: Bones, pose: FullPose, ph: number, s: Skins): void {
  const z = b.zoom;
  const floor = b.ground[1] - 4 * z;
  const low = (q: Pt): Pt => [q[0], Math.min(q[1], floor)];
  const lying = pose.spin < -40;
  if (pose.prop === 'lash') return; // It is in front
  const sway = Math.sin(ph) * 2;
  const from = b.hip;
  const pts: Pt[] =
    pose.prop === 'coil'
      ? [from, low(at(from, -14, 5, z)), low(at(from, -28, 3, z)), at(from, -38, -9, z), at(from, -36, -24, z), at(from, -25, -31, z)]
      : lying
        ? [from, low(at(from, 14, 5, z)), low(at(from, 27, 7, z)), low(at(from, 38, 3, z)), at(from, 46, -5, z)]
        : [from, low(at(from, -13, 9, z)), low(at(from, -26 - pose.wind[0] * 0.2, 9 - pose.wind[1] * 0.2, z)), low(at(from, -37 - pose.wind[0] * 0.2, 2 - pose.wind[1] * 0.35, z)), at(from, -40, -10 - pose.wind[1] * 0.5 + sway, z), at(from, -33, -20 - pose.wind[1] * 0.5 + sway * 1.5, z)];
  const n = pts.length - 1;
  fluke(p, pts[n], angle(pts[n - 1], pts[n]), z, s);
  // A low fin along it
  const roots = pts.slice(1, n);
  fin(p, roots, roots.map((q, i) => along(q, angle(pts[i], pts[i + 1]) - 90, (11 - i) * z)), z, s.web, s.dim, s.light);
  tube(p, pts, [8, 7, 5.8, 4.4, 3, 1.8], z, s, lying ? -90 : 90);
}

/** The tail that crosses the floor, in front of everything. */
function lash(p: RigPainter, b: Bones, z: number, s: Skins): void {
  const floor = b.ground[1] - 3.4 * z;
  const pts: Pt[] = [at(b.hip, -8, 2, z), [b.hip[0] + 4 * z, floor - 1.6 * z], [b.hip[0] + 22 * z, floor], [b.hip[0] + 38 * z, floor - 1 * z], [b.hip[0] + 51 * z, floor - 5 * z]];
  fluke(p, pts[4], 22, z, s);
  const roots = pts.slice(1, 4);
  fin(p, roots, roots.map((q, i) => at(q, -5, -(13 - i * 2), z)), z, s.web, s.dim, s.light);
  tube(p, pts, [7.4, 6.6, 5.2, 3.8, 2], z, s, -90);
}

/** The light that calls, at the end of its stalk. */
function lure(p: RigPainter, b: Bones, pose: FullPose, z: number, stalk: Ramp, glow: RGBA): void {
  const a = (pose.spin + pose.tilt + pose.lean * 0.35) * RAD;
  const pivot = at(b.neck, HEAD_AT[0], HEAD_AT[1], z);
  const put = (x: number, y: number): Pt => [pivot[0] + (x * Math.cos(a) - y * Math.sin(a)) * z, pivot[1] + (x * Math.sin(a) + y * Math.cos(a)) * z];
  const swing = clamp(-pose.wind[0] * 0.25, -4, 3);
  const pts = [put(-1, -18), put(1, -25), put(9 + swing, -28), at(put(16 + swing, -25), 0, 3, z)];
  for (let i = 0; i < 3; i++) p.limb(pts[i], pts[i + 1], (1.5 - i * 0.3) * z, (1.2 - i * 0.3) * z, stalk);
  p.end();
  p.ball(pts[3], 3.2 * z, flat(glow));
  p.ball(at(pts[3], 0.5, -0.6, z), 1.6 * z, flat(hex('#ffffff')));
  p.end();
}

function skinsOf(c: Colors): Skins {
  return { back: ramp(c.primary), belly: ramp(c.skin), dim: ramp(c.secondary), web: ramp(c.hair), light: hex(c.accent) };
}

function kit(c: Colors): Kit {
  const s = skinsOf(c);
  const iron = ramp(c.metal);
  const weed = ramp(c.boot);
  const shell = ramp('#e2dcc8');
  const barnacle = ramp('#e6ead6');
  return {
    body: { legs: [7.5, 7], arms: [9.5, 9], legR: [4.4, 3.4, 2.8], armR: [3.8, 3.1, 2.6], torso: 25, waist: 1, chest: 1, shoulder: 5 },
    upper: s.back,
    fore: s.back,
    hand: s.dim,
    handR: 2.8,
    thigh: s.back,
    shin: s.dim,
    boot: s.dim,
    bootR: 3,
    trunk: () => s.back,
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      tail(p, b, pose, ph, s);
      // The sail that was a wing: tall on the back, lower on the neck
      if (pose.spin < -60) return;
      const line = spine(b, ph);
      const roots = [line[0], line[1], line[2], line[3], line[4]].map((q, i) => along(q, angle(line[i], line[i + 1]) + 90, 5 * z));
      const lay = clamp(pose.wind[1], -14, 14) * 1.3 + (pose.prop === 'wings' ? -22 : 0);
      const long = pose.prop === 'wings' ? [17, 27, 32, 29, 18] : [15, 24, 28, 25, 15];
      fin(p, roots, roots.map((q, i) => along(q, angle(line[i], line[i + 1]) + 92 + lay + Math.sin(ph + i) * 4, long[i] * z)), z, s.web, s.dim, s.light);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      claws(p, b.elbowF, b.handF, z, 6.4, dark(shell));
      const line = spine(b, ph);
      tube(p, line, GIRTH, z, s, -90);
      // A turn of its own body around the feet
      if (pose.spin > -30 && pose.prop !== 'lash') {
        const y = Math.min(b.ground[1] - 4.4 * z, b.hip[1] + 10 * z);
        tube(p, [at([b.hip[0], y], -15, -1, z), at([b.hip[0], y], -4, 1, z), at([b.hip[0], y], 9, 0, z), at([b.hip[0], y], 17, -4, z)], [5, 6, 5.4, 3.4], z, s, -90);
      }
      // What is left of a breastplate, with those who live on it
      const plate = line[2];
      const way = angle(line[2], line[3]);
      p.limb(along(plate, way + 20, 6 * z), along(plate, way + 165, 5 * z), 5.4 * z, 4.6 * z, iron);
      p.end();
      for (const [a, d, r] of [[96, 4, 2], [28, 5, 1.7], [170, 6.4, 1.9]]) {
        const q = along(plate, way + a, d * z);
        p.ball(q, r * z, barnacle);
        p.ball(q, 0.5 * z, flat(iron[0]));
      }
      p.end();
      // Seaweed that hangs from it
      for (const k of [0, 1]) p.ribbon(along(plate, way + 150 - k * 70, 6 * z), [pose.wind[0] * 0.4 + 1 - k, -8 - k * 3], z, 10 + k * 4, 1.3, weed, ph + k * 2);
      p.end();
      // The shell, and somebody small that keeps the light on
      const egg = at(line[0], -8, -2, z);
      const cup = (pts: Pt[]): Pt[] => pts.map(([x, y]) => at(egg, x, y, z));
      fill(p, cup([[-5, 0], [-4, -5], [0, -7], [4, -5], [5.4, 0]]), s.dim[0]);
      fill(p, cup([[-6, -3], [-4, 0], [-2, -3], [0.4, 1], [3, -2.4], [6, -1], [5.6, 3], [2.6, 6], [-2.6, 6], [-5.6, 3]]), shell[1]);
      fill(p, cup([[-6, -3], [-4, 0], [-3, 5.6], [-5.6, 3]]), shell[0]);
      fill(p, cup([[3, -2.4], [6, -1], [5.6, 3], [3.4, 5]]), shell[2]);
      for (const x of [-1.6, 1.8]) p.ball(at(egg, x, -4, z), 0.7 * z, flat(hex(c.glow)));
      p.end();
      // The frill of the neck, where the horns were
      const nape = line[5];
      const deg = pose.spin + pose.tilt + pose.lean * 0.35;
      const open = pose.face === 'calm' ? 0 : 12;
      const rays = [104, 130, 156, 184, 214].map((a, i) => along(nape, a - deg - open + i * (open / 2), [24, 27, 25, 21, 15][i] * z));
      fin(p, rays.map((_, i) => at(nape, -2, -5 + i * 2, z)), rays, z, [s.web[0], s.web[2], s.web[2]], s.dim, s.light);
      lure(p, b, pose, z, s.dim, hex(c.glow));
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      // A fin from the elbow, and three thin claws
      const back = along(b.elbowN, angle(b.handN, b.elbowN) - 24, 9 * z);
      const down = along(b.elbowN, angle(b.handN, b.elbowN) + 28, 7 * z);
      fin(p, [lerp(b.elbowN, b.handN, 0.6), b.elbowN, b.elbowN], [lerp(b.elbowN, down, 1), back, lerp(b.elbowN, b.shoulderN, 0.4)], z, s.web, s.dim, s.light);
      claws(p, b.elbowN, b.handN, z, 7, shell);
      const cuff = lerp(b.elbowN, b.handN, 0.66);
      p.limb(lerp(b.elbowN, b.handN, 0.5), cuff, 3.7 * z, 3.6 * z, iron);
      p.end();
      if (pose.prop === 'lash') lash(p, b, z, s);
    },
  };
}

function palette(c: Colors): Record<string, RGBA> {
  const [back, belly] = [ramp(c.primary), ramp(c.skin)];
  return { q: back[2], e: belly[2], a: hex(c.accent), g: hex(c.glow), G: hex('#d8f4e8'), r: hex('#1a0f38'), t: hex('#f2fff4'), k: hex('#070d24') };
}

const LOW: Pose = { hip: [-6, 3], lean: 42, tilt: -26, footN: [-15, 0], footF: [3, 0], handN: [0, 14], handF: [13, 10] };
const sweep = (thick: number): Arc => ({ at: [4, 5], r: 58, from: 200, to: 352, thick, flat: 0.17 });

const poses: Book = {
  stand: { hip: [-8, 0], lean: 13, tilt: -4, footN: [-14, 0], footF: [2, 0], handN: [1, 13], handF: [13, 6], wind: [7, -3] },
  crouch: LOW,
  jump_up: { hip: [-6, -2], lean: 6, tilt: -16, footN: [-12, 1], footF: [0, 5], handN: [-8, 9], handF: [13, -2], prop: 'wings', wind: [5, -12] },
  jump_top: { hip: [-6, -4], lean: 26, tilt: -14, footN: [-13, 6], footF: [2, 9], handN: [-4, 12], handF: [15, 2], prop: 'wings', wind: [8, 0] },
  jump_fall: { hip: [-6, -2], lean: 16, tilt: -4, footN: [-12, 4], footF: [0, 6], handN: [-12, 0], handF: [13, -7], prop: 'wings', wind: [5, 12] },
  dash: { hip: [-4, 3], lean: 58, tilt: -36, footN: [-17, 3], footF: [5, 0], handN: [-8, 9], handF: [13, 11], wind: [15, 3] },
  backdash: { hip: [-9, 1], lean: -6, tilt: 4, footN: [-13, 1], footF: [2, 3], handN: [4, 10], handF: [13, 0], wind: [-4, 2] },
  block: { hip: [-10, 2], lean: 2, tilt: 14, head: [-4, 5], footN: [-15, 0], footF: [1, 0], handN: [12, -2], handF: [14, -8], wind: [3, -8] },
  block_low: { ...LOW, lean: 20, tilt: 8, handN: [12, -1], handF: [14, -7] },
  parry: { hip: [-7, 1], lean: 14, tilt: -16, footN: [-14, 0], footF: [4, 0], handN: [2, 10], handF: [17, -6], face: 'shout', wind: [12, 2] },

  light_a: { hip: [-9, 1], lean: 4, tilt: -2, footN: [-14, 0], footF: [2, 0], handN: [-4, 10], handF: [6, 0] },
  light_c: { hip: [-3, 2], lean: 34, tilt: -20, footN: [-13, 0], footF: [7, 0], handN: [-3, 13], handF: [18, 0], wind: [12, -2], arcs: [{ at: [14, 34], r: 16, from: 106, to: -40, thick: 5 }] },
  light2_c: { hip: [-2, 2], lean: 40, tilt: -26, footN: [-13, 0], footF: [8, 0], handN: [18, 4], handF: [5, 9], face: 'shout', wind: [12, -1], arcs: [{ at: [14, 30], r: 18, from: -60, to: 84, thick: 5 }] },
  low_a: { ...LOW, handF: [5, 9] },
  low_c: { ...LOW, hip: [-3, 4], lean: 54, tilt: -34, handF: [17, 12], wind: [10, 4], arcs: [{ at: [10, 8], r: 25, from: 200, to: 350, thick: 5, flat: 0.3 }] },
  // It bites from above, like a wave that comes down
  heavy_a: { hip: [-10, -1], lean: -12, tilt: -8, head: [-6, 1], footN: [-15, 0], footF: [1, 0], handN: [-12, -4], handF: [10, -8], face: 'shout', wind: [3, -8] },
  heavy_c: { hip: [-1, 4], lean: 58, tilt: -26, head: [5, 3], footN: [-14, 0], footF: [9, 0], handN: [13, 13], handF: [17, 8], face: 'shout', wind: [15, 1], arcs: [{ at: [6, 28], r: 38, from: 130, to: -40, thick: 9 }] },
  // The tail does the work close to the floor
  sweep_a: { ...LOW, lean: 26, prop: 'coil', wind: [-4, -2] },
  sweep_c: { ...LOW, hip: [-7, 4], lean: 24, tilt: -8, handN: [-6, 12], handF: [12, 2], face: 'shout', prop: 'lash', wind: [-6, 4], arcs: [sweep(8)] },
  air_light_c: { hip: [-4, -2], lean: 40, tilt: -24, footN: [-14, 7], footF: [0, 9], handN: [-2, 12], handF: [17, 6], wind: [7, 6] },
  air_heavy_a: { hip: [-6, -4], lean: 2, tilt: -14, footN: [-12, 6], footF: [2, 9], handN: [-10, -9], handF: [6, -12], face: 'shout', prop: 'wings', wind: [4, 6] },
  air_heavy_c: { hip: [-2, -1], lean: 60, tilt: -26, footN: [-15, 9], footF: [-4, 11], handN: [13, 13], handF: [17, 8], face: 'shout', wind: [9, 11], arcs: [{ at: [6, 24], r: 32, from: 120, to: -60, thick: 9 }] },
  sky_a: { hip: [-6, -4], lean: 0, tilt: -22, footN: [-11, 7], footF: [2, 10], handN: [-12, -6], handF: [10, -11], face: 'shout', prop: 'wings', wind: [4, -12] },
  sky_c: { hip: [-4, -2], lean: 72, tilt: -30, footN: [-18, 9], footF: [-9, 13], handN: [10, 14], handF: [17, 11], face: 'shout', wind: [8, 14], arcs: [{ at: [10, 20], r: 30, from: 120, to: -70, thick: 10 }] },

  power_a: { hip: [-7, 3], lean: 40, tilt: 20, head: [-3, 7], footN: [-14, 0], footF: [4, 0], handN: [2, 14], handF: [12, 11], wind: [3, -10] },
  power_b: { hip: [-9, -2], lean: -8, tilt: -36, footN: [-15, 0], footF: [3, 0], handN: [-15, 4], handF: [16, 0], face: 'shout', prop: 'wings', wind: [2, -14] },
  throw_a: { hip: [-2, 2], lean: 36, tilt: -20, footN: [-13, 0], footF: [8, 0], handN: [16, 3], handF: [18, -2], face: 'shout' },
  throw_b: { hip: [-9, 1], lean: -10, tilt: -22, footN: [-15, 0], footF: [3, 0], handN: [9, -13], handF: [13, -11], face: 'shout' },
  throw_c: { hip: [-1, 4], lean: 52, tilt: -20, footN: [-14, 0], footF: [9, 0], handN: [16, 11], handF: [17, 7], face: 'shout', wind: [12, 4] },

  hit_a: { hip: [-11, 1], lean: -14, tilt: -18, head: [-4, 2], footN: [-15, 0], footF: [1, 0], handN: [-8, 6], handF: [12, -4], face: 'hurt', wind: [-8, -2] },
  hit_b: { hip: [-11, 3], lean: 34, tilt: 24, head: [-4, 7], footN: [-16, 0], footF: [1, 0], handN: [5, 15], handF: [13, 11], face: 'hurt', wind: [-9, 4] },
  hit_low: { ...LOW, lean: 10, tilt: -16, handN: [-6, 8], handF: [12, 0], face: 'hurt' },
  stagger: { hip: [-11, 1], lean: -18, tilt: -14, head: [-4, 3], footN: [-16, 0], footF: [1, 1], handN: [-14, -3], handF: [8, -12], face: 'hurt', wind: [-6, 3] },
  air_a: { hip: [-2, -1], spin: -44, lean: 0, footN: [-6, -3], footF: [4, 1], handN: [4, -6], handF: [13, -8], face: 'hurt', wind: [-4, -6] },
  air_b: { hip: [-2, 1], spin: -78, lean: 0, tilt: 40, head: [-10, -8], footN: [-4, -4], footF: [4, -2], handN: [5, -9], handF: [12, -9], face: 'hurt', wind: [0, -8] },
  down: { hip: [0, 0], spin: -90, lean: 0, tilt: 72, head: [-13, -13], footN: [-4, -3], footF: [5, 0], handN: [-6, 7], handF: [7, 11], face: 'hurt', wind: [2, 5] },
  getup_a: { ...LOW, lean: 54, tilt: -20, handN: [6, 16], handF: [14, 13] },

  // Tail of the Deep: all of it turns, and the floor is swept from side to side
  special_a: { hip: [-6, 3], lean: 26, tilt: -12, footN: [-13, 0], footF: [4, 0], handN: [-4, 13], handF: [12, 7], wind: [-6, -4], prop: 'coil' },
  special_c: { hip: [-9, 3], lean: -4, tilt: -10, head: [-4, 1], footN: [-15, 0], footF: [1, 0], handN: [-13, 3], handF: [11, -7], face: 'shout', wind: [-8, 6], prop: 'lash', arcs: [sweep(10)] },
  special_d: { hip: [-9, 2], lean: 6, tilt: -8, footN: [-15, 0], footF: [1, 0], handN: [-9, 8], handF: [13, -1], wind: [-3, 3], prop: 'lash' },
  // Scalding Mist: the throat fills, comes down to the rival, and lets go
  skill_a: { hip: [-10, 1], lean: -10, tilt: -22, head: [-5, 1], footN: [-15, 0], footF: [2, 0], handN: [-9, 7], handF: [11, 3], wind: [-3, -8], prop: 'wings' },
  skill_c: { hip: [-6, 3], lean: 50, tilt: -21, head: [3, 11], footN: [-14, 0], footF: [7, 0], handN: [-9, 10], handF: [11, 13], face: 'shout', wind: [13, -3] },
  skill_d: { hip: [-7, 3], lean: 47, tilt: -16, head: [2, 11], footN: [-14, 0], footF: [7, 0], handN: [-9, 11], handF: [11, 14], face: 'shout', wind: [11, -5] },
  // The Flood of the First Age
  super_a: { hip: [-10, -1], lean: -16, tilt: -30, head: [-4, 0], footN: [-16, 0], footF: [3, 0], handN: [-14, 3], handF: [14, -2], wind: [-6, -13], prop: 'wings' },
  super_b: { hip: [-7, 3], lean: 50, tilt: -22, head: [3, 11], footN: [-16, 0], footF: [8, 0], handN: [-12, 8], handF: [13, 12], face: 'shout', prop: 'wings', wind: [15, -5] },
  super_c: { hip: [-8, 3], lean: 47, tilt: -16, head: [2, 11], footN: [-16, 0], footF: [8, 0], handN: [-13, 6], handF: [13, 14], face: 'shout', prop: 'wings', wind: [16, -2] },
  super_d: { hip: [-8, 2], lean: 38, tilt: -14, head: [1, 9], footN: [-15, 0], footF: [6, 0], handN: [-9, 11], handF: [13, 11], face: 'shout', wind: [10, -4] },

  win_a: { hip: [-8, 2], lean: 24, tilt: 22, head: [-4, 7], footN: [-14, 0], footF: [3, 0], handN: [-2, 13], handF: [10, 11], wind: [7, -6] },
  // It sings to what is above
  win_b: { hip: [-9, -1], lean: -6, tilt: -48, footN: [-14, 0], footF: [3, 0], handN: [-12, 9], handF: [15, 3], face: 'shout', prop: 'wings', wind: [6, -10] },
};

// ------------------------------------------------------------------ effects

const TONES: InverseArt['tones'] = ['#ffffff', '#b8fff0', '#3fd8d0', '#1f6fb0', '#10224f'];
const T = TONES.map((h) => hex(h));
const LURE = hex('#eaff9a');

/** The mark of its tail: three crests of water that go one after another. */
const slash: FxArt = {
  frames: 5,
  w: 68,
  h: 64,
  at: (n, x, y) => {
    const r = Math.hypot(x + 14, y * 1.45);
    if (r < 12 || r > 47) return null;
    const a = Math.atan2(y * 1.45, x + 14);
    const head = -0.5 + n * 0.5;
    for (const [at0, w, late] of [[41, 5, 0], [30, 4, 0.26], [20, 3, 0.5]]) {
      const u = (head - late - a) / 1.3;
      if (u < 0 || u > 1) continue;
      // The front breaks in foam
      const off = r - at0 + Math.sin(a * 12 + n) * 0.8;
      const wide = w * Math.pow(1 - u, 0.6) * (n === 4 ? 0.55 : 1);
      if (u < 0.12 && Math.abs(off) < w + 1.5 && hash2(Math.floor(x + 40), Math.floor(y + 40), n) > 0.45) return T[0];
      if (Math.abs(off) < wide) return off > wide * 0.35 ? T[0] : off > -wide * 0.2 ? T[1] : off > -wide * 0.65 ? T[2] : T[3];
    }
    return null;
  },
};

/** A small hunter of the bottom: all mouth, with its own light. */
const shot: FxArt = {
  frames: 4,
  w: 46,
  h: 34,
  at: (n, x, y) => {
    const bite = [0.52, 0.3, 0.08, 0.3][n];
    // Its light goes first
    const l = Math.hypot(x - 18, y + 9 - (n % 2));
    if (l < 3.4) return l < 1.7 ? T[0] : LURE;
    if (seg(x, y, 2, -9, 9, -15) < 0.9 || seg(x, y, 9, -15, 16, -12) < 0.9) return T[3];
    const d = Math.hypot((x - 2) / 13.5, (y - 1) / 10.5);
    const a = Math.atan2(y - 2, x + 2);
    if (d < 1) {
      if (Math.abs(a - 0.06) < bite && x > -1) {
        // Needles from above and below
        const near = bite - Math.abs(a - 0.06);
        return near * Math.hypot(x + 2, y - 2) < 3.4 && wrap(x, 3) < 1.3 ? T[0] : T[4];
      }
      if (Math.hypot(x - 5, y + 5) < 2.6) return Math.hypot(x - 5.6, y + 5) < 1.2 ? T[4] : T[0];
      if (d > 0.86) return T[4];
      if (y > 4) return T[1];
      return wrap(x * 0.8 + y * 0.6, 6) < 1.3 && x < 2 ? T[2] : y < -5 ? T[2] : T[3];
    }
    // The tail beats, and a fin on the back
    const v = (-x - 9) / 12;
    if (v > 0 && v < 1) {
      const c = Math.sin(n * 1.57 + v * 2) * 4 * v;
      const w = v < 0.4 ? 3.4 - v * 3 : 2 + (v - 0.4) * 11;
      if (Math.abs(y - c) < w) return Math.abs(y - c) > w - 1.2 ? T[4] : wrap(y - c + 20, 3) < 1 ? T[1] : T[2];
    }
    if (y < -8 && y > -14 && x > -9 && x < 1 && y > -14 + (x + 9) * 0.55) return wrap(x, 3) < 1 ? T[1] : T[2];
    return null;
  },
};

/** The rolls of each frame of the mist: x, y and radius. */
const ROLLS = [0, 1, 2, 3, 4].map((n) =>
  [0, 1, 2, 3, 4, 5, 6].map((i): [number, number, number] => {
    const k = n / 4;
    const a = (i / 7) * TAU + 0.4 + k * 0.8;
    const far = i ? 5 + k * 13 : 0;
    return [Math.cos(a) * far, Math.sin(a) * far, (i ? 6.5 + hash2(i, 1, 8) * 3.5 : 9) * (1 - k * 0.42) + (n === 0 ? -1 : 1)];
  })
);

/** Mist that burns: rolls of steam that open and break in drops. */
const burst: FxArt = {
  frames: 5,
  w: 52,
  h: 52,
  at: (n, x, y) => {
    const k = n / 4;
    const d0 = Math.hypot(x, y);
    if (d0 > 26) return null;
    let best = 9;
    let who = 0;
    for (let i = 0; i < 7; i++) {
      const roll = ROLLS[n][i];
      const dx = x - roll[0];
      const dy = y - roll[1];
      const d = Math.sqrt(dx * dx + dy * dy) / roll[2];
      if (d < best) {
        best = d;
        who = i;
      }
    }
    if (best < 1) {
      // Holes, as it goes away
      if (k > 0.4 && best < (k - 0.4) * 1.1) return null;
      const lit = (-y - x * 0.4) / 26;
      if (best > 0.84) return T[3];
      return best < 0.42 - lit * 0.2 ? T[0] : best < 0.66 ? T[1] : who % 2 ? T[2] : T[1];
    }
    const drop = hash2(Math.floor(x / 2.5) + 30, Math.floor(y / 2.5) + 30, n);
    return k > 0.2 && drop > 0.955 ? (drop > 0.98 ? T[0] : T[2]) : null;
  },
};

/** A wave with teeth: it rises, curls over and goes back to the sea. */
const fang: FxArt = {
  frames: 5,
  w: 60,
  h: 76,
  standing: true,
  at: (n, x, y) => {
    const tall = [26, 60, 73, 66, 30][n];
    const v = (38 - y) / tall;
    if (v < 0 || v > 1.02) return null;
    // Three fangs of water, the one in the middle as tall as it gets
    let edge = -1;
    for (const [cx, long, wide, lean] of [[-6, 1, 15, 21], [-20, 0.62, 9, 10], [17, 0.66, 10, 9]]) {
      const u = v / long;
      if (u > 1) continue;
      const c = cx + lean * u * u * u + Math.sin(u * 5 + n) * 1.2;
      const w = wide * Math.pow(1 - u, 0.72) + 0.6;
      const k = 1 - Math.abs(x - c) / w;
      if (k > edge) {
        edge = k;
        if (k > 0) {
          const side = (x - c) / w;
          if (k * w < 1.5) return u > 0.7 ? T[0] : T[3];
          // Veins of light that go up, and foam at the point
          if (u > 0.8) return T[0];
          const line = wrap(side * 5 + Math.sin(y * 0.22 + n) * 0.8, 2.4);
          return side > 0.45 ? T[1] : line < 0.5 ? T[1] : side > -0.1 ? T[2] : side > -0.6 ? T[3] : T[4];
        }
      }
    }
    // Foam at the foot
    const f = 38 - y - 5 - Math.sin(x * 0.7 + n * 2) * 2.4 - (n > 0 && n < 4 ? 3 : 0);
    if (f < 0 && Math.abs(x) < 29) return f < -5 ? T[2] : hash2(Math.floor(x / 2) + 40, Math.floor(y / 2) + 40, n) > 0.35 ? T[0] : T[1];
    return null;
  },
};

/** A frill of fins that opens like a fan behind it, with eyes of light that are not eyes. */
const crest: FxArt = {
  frames: 4,
  w: 108,
  h: 96,
  at: (n, x, y) => {
    const open = [0, 0.5, 1, 0.5][n];
    const cy = y - 26;
    const r = Math.sqrt(x * x + cy * cy);
    if (r < 21 || r > 72) return null;
    const a = Math.atan2(-cy, Math.abs(x)); // 90 degrees is up
    const low = -0.34 + (1 - open) * 0.16;
    if (a < low) return null;
    const f = ((a - low) / (1.5708 - low)) * 4.5;
    const u = f - Math.floor(f);
    const long = 50 + Math.floor(f + 0.5) * 3.4 + open * 3;
    const edge = long * (1 - 0.2 * Math.sin(u * Math.PI));
    if (r > edge + 1) return null;
    const ray = Math.min(u, 1 - u) * r * 0.42;
    if (ray < 1.3) return r > long - 5 ? T[0] : T[1];
    if (r > edge - 1.6) return T[1];
    if (r > edge - 4) return T[2];
    // A light between each two rays
    const spot = Math.hypot((u - 0.5) * r * 0.42, (r - 39 - Math.sin(n * 1.57) * 2) * 0.8);
    if (spot < 3.4) return spot < 1.5 ? T[0] : LURE;
    if (spot < 4.8) return T[4];
    return r < 27 || wrap(r - n * 2.5, 10) < 3.6 ? [T[3][0], T[3][1], T[3][2], 190] : wrap(r - n * 2.5, 10) < 7 ? [T[4][0], T[4][1], T[4][2], 170] : null;
  },
};

export const ascua: InverseArt = {
  kit,
  palette,
  headAt: HEAD_AT,
  face: [30, 32],
  head: {
    calm: [
      '..........ppppppp.............',
      '.......pppqqqqqqppp...........',
      '.....ppqqqqqqqqqqqppp.........',
      '....pqqqpppppppppqqqppp.......',
      '...pqpppppqqqppppppqqqppp....',
      '..pppppppkkkkkqqppppppqqqpp...',
      '..ppppapppkkkkkkkqpppppqqqpppp',
      '.ppppppppppkgggkggkkpppppppqqp',
      '.pppPppapppPkggkgGkPppppppkppp',
      '.ppPpPPpPpppPkkkkkPpppppppppPp',
      '.ppPpPpPpPPPPPkkkPPPPPPPPPPPPk',
      '..pPpPpPpPPkkkrrrrrrrrrrrrrrk.',
      '..pPpPpPPkrrtrrtrrtrrtrrtrrt..',
      '..ppPPpPkrtrtrttrttrttrtrtt...',
      '...pppPPkrtrrtrrtrrtrrtrrk....',
      '...ppsssSkkkkkkkkkkkkkkkk.....',
      '....psssseeessssssSSSSS.......',
      '.....psssssssssSSSSS..........',
      '......sssssssS................',
      '.......ssssss.................',
      '.......ssssss.................',
    ],
    shout: {
      11: '..pPpPpPpPPkrtrrtrrtrrtrrtrrk.',
      12: '..pPpPpPPkrrtrrtrrtrrtrrtrrt..',
      13: '..ppPPpPkrrrrrrtrrrrrtrrrrrt..',
      14: '...pppPPkraarrrrrrrrrrrrrk....',
      15: '...ppsPPkraaaarrrtrrrrtrrk....',
      16: '....pssSkrraarrrrtrrtrtrtk....',
      17: '.....pssskrrtrrtrtrrtrtk......',
      18: '......sssSkkkkkkkkkkkkk.......',
      19: '.......sssseeessssSSSS........',
      20: '.......ssssssssSSSSS..........',
    },
    hurt: { 7: '.ppppppppppkkkkkkkkkpppppppqqp', 8: '.pppPppapppPPPPPPPPPppppppkppp', 9: '.ppPpPPpPpppPPppPPPpppppppppPp' },
  },
  colors: [
    { skin: '#bfe6d8', hair: '#2f8f9c', primary: '#1f5f86', secondary: '#1a3050', accent: '#5ff5dc', metal: '#a8694a', boot: '#4f8a3c', glow: '#eaff9a' },
    { skin: '#f0cfd8', hair: '#a8488c', primary: '#5f3a8c', secondary: '#33204f', accent: '#ff9ae8', metal: '#6f8078', boot: '#b86a3a', glow: '#ffd76a' },
  ],
  aura: [
    ['#1f7fc8', '#6ff5e0'],
    ['#8a3fc8', '#ffa8ec'],
  ],
  line: ['#06204a', '#2a0a48'],
  tones: TONES,
  poses,
  fx: { slash, shot, burst, fang, crest },
};
