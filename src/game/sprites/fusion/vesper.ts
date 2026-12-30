// ============================================================================
// VESPER, her two fusions.
//
// "Neon Colony" (the inverse form commands): the blind bat plugged into the
// city. The bones of its wings are tubes of light, its ears are circuits with a
// tube around them, its claws are blades, and in its visor there is a skyline.
//
// "Thief of Echoes" (the awakened form commands): the courier who learned to
// see with her ears. A cloak that is a pair of bat wings, a headset with huge
// ears, a visor with the waves of a sonar, and a crescent blade that comes back.
// ============================================================================

import { TAU, wrap, type FusionArt, type FxArt, type Tones } from '../art';
import { dark, lerp, RAD, along, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, PixelCanvas, type RGBA } from '../pixels';
import { ramp, type Bones, type FullPose, type Pt, type Ramp, type RigPainter } from '../rig';

type Put = (x: number, y: number, c: RGBA) => void;
const flat = (c: RGBA): Ramp => [c, c, c];

/** A flat polygon, row by row. */
function fill(put: Put, pts: Pt[], c: RGBA): void {
  const ys = pts.map((q) => q[1]);
  for (let y = Math.round(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const cuts: number[] = [];
    pts.forEach((a, i) => {
      const d = pts[(i + 1) % pts.length];
      if (a[1] <= y !== d[1] <= y) cuts.push(a[0] + ((y - a[1]) * (d[0] - a[0])) / (d[1] - a[1]));
    });
    cuts.sort((m, n) => m - n);
    for (let i = 0; i + 1 < cuts.length; i += 2) for (let x = Math.round(cuts[i]); x <= Math.round(cuts[i + 1]); x++) put(x, y, c);
  }
}

/** The edge of the skin between two fingers: it hangs inwards. */
const sag = (a: Pt, b: Pt, to: Pt, k: number): Pt[] => [0.25, 0.5, 0.75].map((t) => lerp(lerp(a, b, t), to, 4 * t * (1 - t) * k));

// -------------------------------------------------------- wings and ears

/** Wrist and fingertips from the shoulder (x forward, y down), and where the skin ends. */
type Wing = { wrist: Pt; tips: Pt[]; end: Pt };
type Wings = Record<string, [near: Wing, far: Wing]>;
interface Skin {
  /** Dark, base, and what the light of the fingers reaches. */
  tone: Ramp;
  bone: Ramp;
  nail: Ramp;
  /** Fingers of light. */
  tubes?: RGBA[];
}

/** One wing. `turn` is how much it turns, and `sway` how much the wind moves the tips. */
function paintWing(p: RigPainter, b: Bones, pose: FullPose, root: Pt, w: Wing, turn: number, sway: number, s: Skin): Pt[] {
  const z = b.zoom;
  const [cos, sin] = [Math.cos(turn * RAD), Math.sin(turn * RAD)];
  const floor = b.ground[1] + (Math.abs(pose.spin) > 30 ? 5 : -1) * z;
  const at = (q: Pt, k = 0): Pt => {
    const [x, y] = [q[0] - (pose.wind[0] - 8) * k * sway, q[1] - (pose.wind[1] + 3) * k * sway];
    return [root[0] + (x * cos - y * sin) * z, Math.min(floor, root[1] + (x * sin + y * cos) * z)];
  };
  const wrist = at(w.wrist, 0.1);
  const tips = w.tips.map((q, i) => at(q, 1 - i * 0.15));
  const end = at(w.end);
  const put: Put = (x, y, c) => p.px(x, y, c);
  fill(put, [root, wrist, end], s.tone[1]);
  [...tips.slice(1), end].forEach((tip, i) => {
    const edge = sag(tips[i], tip, wrist, i === tips.length - 1 ? 0.12 : 0.3);
    fill(put, [wrist, tips[i], ...edge, tip], s.tone[i % 2 ? 0 : 1]);
    // What the finger lights
    fill(put, [wrist, tips[i], edge[0], lerp(wrist, edge[1], 0.55)], s.tone[i % 2 ? 1 : 2]);
  });
  tips.forEach((tip, i) => {
    p.limb(wrist, tip, 1.5 * z, 0.7 * z, s.bone);
    const t = s.tubes?.[i];
    if (t) p.limb(lerp(wrist, tip, 0.06), lerp(wrist, tip, 0.94), 0.8 * z, 0.6 * z, flat(t));
  });
  p.limb(root, wrist, 2 * z, 1.7 * z, s.bone);
  if (s.tubes) p.limb(lerp(root, wrist, 0.15), wrist, 0.8 * z, 0.8 * z, flat(s.tubes[0]));
  p.limb(wrist, [wrist[0] + 1.5 * z, wrist[1] - 5 * z], 1.3 * z, 0.4 * z, s.nail);
  p.end();
  return [wrist, ...tips, end];
}

/** A point of the head, from the middle of its last row. */
const onHead = (b: Bones, pose: FullPose, to: Pt) => {
  const a = (pose.spin + pose.tilt + pose.lean * 0.35) * RAD;
  const [cos, sin] = [Math.cos(a), Math.sin(a)];
  return ([x, y]: Pt): Pt => [b.neck[0] + (to[0] + x * cos - y * sin) * b.zoom, b.neck[1] + (to[1] + x * sin + y * cos) * b.zoom];
};

// ================================================================ NEON COLONY

const NEON: Tones = ['#ffffff', '#ecff9a', '#b4ff2e', '#2f55ff', '#120d38'];
const [W, LEMON, LIME, BLUE, INK] = NEON.map((t) => hex(t)) as [RGBA, RGBA, RGBA, RGBA, RGBA];
const CYAN = hex('#4af0ff');
const DEEP = hex('#2a22a8');
const FUR = hex('#2b3a86');
const FUR_D = hex('#1a1d58');
const FUR_L = hex('#5a7ae0');

const BAT: Wings = {
  // At rest they are up, like a sign over a door
  half: [
    { wrist: [-15, -14], tips: [[-31, -31], [-38, -11], [-31, 9], [-17, 20]], end: [-1, 14] },
    { wrist: [-4, -20], tips: [[-15, -41], [-29, -36], [-33, -20], [-24, -4]], end: [0, 10] },
  ],
  open: [
    { wrist: [-15, -19], tips: [[-36, -35], [-44, -14], [-37, 6], [-20, 18]], end: [-1, 14] },
    { wrist: [14, -20], tips: [[27, -41], [43, -26], [40, -8], [25, 4]], end: [2, 10] },
  ],
  flap: [
    { wrist: [-15, -8], tips: [[-39, -5], [-39, 11], [-28, 24], [-13, 26]], end: [0, 13] },
    { wrist: [-9, -15], tips: [[-32, -20], [-41, -5], [-34, 9], [-18, 18]], end: [0, 10] },
  ],
  // One goes over the head and falls ahead
  slam: [
    { wrist: [6, -19], tips: [[33, -17], [36, -1], [27, 11], [12, 14]], end: [0, 10] },
    { wrist: [-9, -15], tips: [[-32, -20], [-41, -5], [-34, 9], [-18, 18]], end: [0, 10] },
  ],
  up: [
    { wrist: [-10, -22], tips: [[-15, -46], [-32, -38], [-37, -20], [-24, -1]], end: [-1, 12] },
    { wrist: [8, -23], tips: [[14, -46], [30, -40], [36, -23], [24, -5]], end: [2, 10] },
  ],
  wrap: [
    { wrist: [10, -10], tips: [[25, 12], [18, 24], [5, 29], [-10, 27]], end: [-8, 6] },
    { wrist: [-6, -11], tips: [[-22, 8], [-22, 20], [-13, 27], [-4, 24]], end: [0, 12] },
  ],
  lie: [
    { wrist: [-13, -1], tips: [[-29, 7], [-19, 12], [-4, 13], [12, 12]], end: [16, 5] },
    { wrist: [-9, -6], tips: [[-25, 2], [-16, 9], [-2, 11], [10, 11]], end: [12, 3] },
  ],
};
const BAT_HEAD: Pt = [9, 4];

const colony = (c: Colors, lead: Kit): Kit => {
  const fur = ramp(c.skin);
  const shell = ramp(c.secondary, 0.5, 0.2);
  const [glow, spark, skin] = [hex(c.glow), hex(c.accent), hex(c.primary)];
  const night = mix(skin, hex('#0a0626'), 0.72);
  const pale = mix(glow, W, 0.5);
  const off = mix(glow, skin, 0.68);
  const near: Ramp = [mix(skin, night, 0.5), skin, mix(skin, spark, 0.42)];
  const far: Ramp = [mix(skin, night, 0.82), mix(skin, night, 0.56), mix(skin, night, 0.22)];
  let beat = 0;

  const wing = (p: RigPainter, b: Bones, pose: FullPose, back: boolean) => {
    const z = b.zoom;
    const [n, f] = BAT[pose.prop] ?? BAT.half;
    const loose = !BAT[pose.prop];
    const root: Pt = back ? [b.shoulderF[0] - 3 * z, b.shoulderF[1]] : [b.shoulderN[0] - z, b.shoulderN[1] - z];
    const turn = pose.prop === 'lie' ? 0 : pose.spin + (loose ? (pose.lean - 30) * 0.4 : 0);
    // One finger at a time fails
    const tubes = [0, 1, 2, 3].map((i) => ((beat + i + (back ? 2 : 0)) % 6 === 5 ? off : back ? mix(glow, skin, 0.25) : i === 0 ? pale : glow));
    paintWing(p, b, pose, root, back ? f : n, turn, loose ? 0.5 : 0.1, { tone: back ? far : near, bone: back ? dark(shell) : shell, nail: flat(back ? mix(spark, skin, 0.4) : spark), tubes });
  };

  // Three blades that come out of the fingers
  const blades = (p: RigPainter, elbow: Pt, hand: Pt, z: number, long: number, tone: RGBA, core: RGBA) => {
    const a = Math.atan2(-(hand[1] - elbow[1]), hand[0] - elbow[0]) / RAD;
    for (const s of [-30, 0, 30]) {
      const [from, to] = [along(hand, a + s, 1.6 * z), along(hand, a + s * 0.5, (long - Math.abs(s) * 0.06) * z)];
      p.limb(from, to, 1.7 * z, 0.5 * z, flat(tone));
      p.limb(from, lerp(from, to, 0.8), 0.7 * z, 0.4 * z, flat(core));
    }
    p.end(night);
  };

  const ear = (p: RigPainter, at: (q: Pt) => Pt, z: number, pts: Pt[], rim: RGBA, inside: Ramp, trace: Pt[][], floor: number) => {
    // On the floor they fold, they do not go under it
    const on = (q: Pt): Pt => [at(q)[0], Math.min(at(q)[1], floor)];
    const out = pts.map(on);
    fill((x, y, k) => p.px(x, y, k), out, inside[1]);
    fill((x, y, k) => p.px(x, y, k), [out[0], out[1], out[2], out[3], lerp(out[1], out[5], 0.4)], inside[0]);
    for (const line of trace) {
      const q = line.map(on);
      for (let i = 0; i + 1 < q.length; i++) p.limb(q[i], q[i + 1], 0.55 * z, 0.55 * z, flat(spark));
      p.ball(q[q.length - 1], 1.2 * z, flat(pale));
    }
    for (let i = 0; i + 1 < out.length; i++) p.limb(out[i], out[i + 1], 0.9 * z, 0.9 * z, flat(rim));
    p.end();
  };

  return {
    ...lead,
    upper: fur,
    fore: shell,
    hand: shell,
    thigh: fur,
    // Lines of a circuit go up the chest
    trunk: (u, v) => {
      const line = Math.abs(v - (u > 0.55 ? 0.5 : 0.1)) < 0.12 || (Math.abs(u - 0.55) < 0.05 && v > 0.1 && v < 0.5);
      return line ? flat(glow) : u < 0.2 ? shell : fur;
    },
    behind: (p, b, pose, ph) => {
      beat = ph;
      const z = b.zoom;
      // The cable it was plugged with
      const from: Pt = [b.hip[0] - 2 * z, b.hip[1]];
      const lie = pose.prop === 'lie';
      const mid: Pt = lie ? [from[0] - 9 * z, from[1] + 2 * z] : [from[0] - (9 + pose.wind[0] * 0.3) * z, from[1] + (4 + Math.sin(ph) * 1.2) * z];
      const tip: Pt = [mid[0] - (8 + pose.wind[0] * 0.2) * z, mid[1] - (lie ? 0 : 6 + pose.wind[1] * 0.4 + Math.sin(ph + 1) * 1.5) * z];
      p.limb(from, mid, 1.9 * z, 1.5 * z, shell);
      p.limb(mid, tip, 1.5 * z, 1.3 * z, shell);
      const a = Math.atan2(-(tip[1] - mid[1]), tip[0] - mid[0]) / RAD;
      for (const s of [90, -90]) p.limb(along(tip, a + s, 1.5 * z), along(along(tip, a + s, 1.5 * z), a, 5.5 * z), 0.7 * z, 0.7 * z, flat(spark));
      p.limb(tip, along(tip, a, 1.6 * z), 2.7 * z, 2.7 * z, shell);
      p.end();
      wing(p, b, pose, true);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      if (pose.prop !== 'wrap') wing(p, b, pose, false);
      // Toes and collar of the bat, without its wing
      lead.over?.(p, b, { ...pose, prop: 'wrap' }, ph);
      // Ears that lie back, with a tube around them
      const at = onHead(b, pose, BAT_HEAD);
      const move = Math.sin(ph * 1.3) * 1.2;
      const inner: Ramp = [night, mix(skin, night, 0.5), skin];
      ear(p, at, z, [[1, -14], [0, -26], [3, -36], [10 + move, -46], [15, -35], [17, -25], [14, -13]], mix(glow, skin, 0.3), inner, [[[8, -17], [8, -23], [12, -28], [11, -36]], [[5, -19], [4, -27]]], b.ground[1] + 3 * z);
      ear(p, at, z, [[-15, -8], [-23, -13], [-31, -22], [-39, -36 + move], [-25, -34], [-12, -28], [-1, -15]], glow, inner, [[[-10, -14], [-15, -20], [-22, -22], [-29, -30]], [[-6, -17], [-10, -23], [-17, -28]]], b.ground[1] + 3 * z);
    },
    weapon: (p, b) => blades(p, b.elbowF, b.handF, b.zoom, 13, mix(spark, skin, 0.35), pale),
    front: (p, b, pose) => {
      if (pose.prop === 'wrap') wing(p, b, pose, false);
      blades(p, b.elbowN, b.handN, b.zoom, 14, spark, W);
    },
  };
};

const cut = (at: Pt, r: number, from: number, to: number, thick: number, flatness?: number) => ({ at, r, from, to, thick, ...(flatness ? { flat: flatness } : {}) });

const COLONY_POSES: FusionArt['poses'] = {
  stand: { hip: [-1, 3], lean: 28, tilt: -14, footN: [-11, 0], footF: [8, 0], handN: [4, 13], handF: [16, 6], wind: [8, -3] },
  crouch: { hip: [-2, 9], lean: 44, tilt: -26, footN: [-12, 0], footF: [7, 0], handN: [9, 12], handF: [17, 9], wind: [6, -4], prop: 'flap' },
  dash: { hip: [4, 5], lean: 54, tilt: -30, footN: [-16, 5], footF: [6, 1], handN: [-9, 9], handF: [19, 7], wind: [14, 2], prop: 'flap' },
  down: { hip: [4, 8], spin: -78, lean: 0, tilt: 10, footN: [8, -10], footF: [3, -14], handN: [-6, 16], handF: [8, 15], face: 'hurt', wind: [2, 6], prop: 'lie' },
  // From below, as if it turned something on
  light_c: { hip: [6, 3], lean: 26, tilt: -20, footF: [14, 0], footN: [-10, 0], handN: [-4, 10], handF: [19, -7], wind: [12, -4], arcs: [cut([12, 24], 20, -40, 80, 5)] },
  light2_c: { hip: [7, 5], lean: 42, tilt: -24, footF: [15, 0], footN: [-12, 0], handN: [20, 3], handF: [1, 10], face: 'shout', wind: [13, 0], prop: 'flap', arcs: [cut([12, 25], 20, 100, -30, 5), cut([10, 23], 15, 90, -40, 3)] },
  low_c: { hip: [2, 12], lean: 54, tilt: -34, footN: [-13, 0], footF: [8, 0], handN: [19, 13], handF: [8, 14], wind: [10, 4], prop: 'flap', arcs: [cut([10, 6], 23, 200, 350, 5, 0.3)] },
  heavy_a: { hip: [-4, 2], lean: 2, tilt: -16, footN: [-12, 0], footF: [8, 1], handN: [-20, -3], handF: [14, 5], face: 'shout', wind: [4, -6], prop: 'up' },
  heavy_c: { hip: [8, 6], lean: 48, tilt: -26, footF: [17, 0], footN: [-13, 0], handN: [19, 9], handF: [6, 13], face: 'shout', wind: [15, 0], prop: 'slam', arcs: [cut([8, 28], 32, 130, -30, 7)] },
  sweep_a: { hip: [-4, 11], lean: 20, tilt: -14, footN: [-11, 0], footF: [6, 0], handN: [-11, 10], handF: [10, 10], wind: [4, -4], prop: 'up' },
  sweep_c: { hip: [3, 13], lean: 58, tilt: -38, footN: [-14, 0], footF: [9, 0], handN: [20, 9], handF: [16, 10], face: 'shout', wind: [10, 6], prop: 'open', arcs: [cut([4, 5], 36, 200, 350, 8, 0.26)] },
  air_light_c: { hip: [2, -1], lean: 40, tilt: -24, footN: [-11, 9], footF: [0, 12], handN: [2, 11], handF: [20, 2], wind: [8, 6], prop: 'up' },
  air_heavy_c: { hip: [3, 0], lean: 56, tilt: -26, footN: [-13, 11], footF: [-3, 14], handN: [18, 12], handF: [20, 4], face: 'shout', wind: [8, 10], prop: 'slam', arcs: [cut([6, 21], 30, 120, -60, 9)] },
  sky_a: { hip: [0, -2], lean: 10, tilt: -20, footN: [-7, 10], footF: [5, 13], handN: [-20, -2], handF: [22, -3], face: 'shout', wind: [4, -10], prop: 'up' },
  sky_c: { hip: [3, 1], lean: 64, tilt: -32, footN: [-14, 11], footF: [-5, 14], handN: [16, 13], handF: [20, 6], face: 'shout', wind: [7, 14], prop: 'flap', arcs: [cut([10, 18], 26, 120, -70, 9)] },
  power_b: { hip: [0, -2], lean: 0, tilt: -30, footN: [-10, 3], footF: [12, 5], handN: [-20, -4], handF: [22, -5], face: 'shout', wind: [2, -17], prop: 'open' },
  // The circuit opens all around
  special_c: { hip: [0, 9], lean: 42, tilt: -30, footN: [-13, 0], footF: [9, 0], handN: [10, 16], handF: [19, 12], face: 'shout', wind: [6, -12], prop: 'up' },
  special_d: { hip: [1, 5], lean: 26, tilt: -20, footN: [-12, 0], footF: [12, 0], handN: [-9, 12], handF: [18, 8], face: 'shout', wind: [9, -4], prop: 'flap' },
  skill_c: { hip: [4, 0], lean: 70, tilt: -46, footN: [-17, 8], footF: [-10, 12], handN: [19, 9], handF: [22, 0], face: 'shout', wind: [15, 3], prop: 'up' },
  // It shuts the wings, and each beat of them lets a flock go
  super_a: { hip: [-3, 11], lean: 40, tilt: 4, footN: [-13, 0], footF: [7, 0], handN: [5, 12], handF: [11, 10], wind: [2, -10], prop: 'wrap' },
  super_b: { hip: [-1, 0], lean: 14, tilt: -24, footN: [-12, 0], footF: [11, 2], handN: [-20, -1], handF: [23, 0], face: 'shout', wind: [8, -10], prop: 'up' },
  super_c: { hip: [6, 6], lean: 44, tilt: -30, footN: [-14, 0], footF: [15, 0], handN: [20, 3], handF: [16, 10], face: 'shout', wind: [16, 2], prop: 'slam', arcs: [cut([10, 28], 30, 110, -40, 6)] },
  super_d: { hip: [5, 3], lean: 32, tilt: -36, footN: [-15, 0], footF: [15, 0], handN: [19, -4], handF: [21, 4], face: 'shout', wind: [17, -8], prop: 'open', arcs: [cut([6, 26], 40, 150, -60, 12)] },
  // On one foot, with everything on
  win_b: { hip: [0, -1], lean: -2, tilt: -22, footN: [-3, 0], footF: [8, 9], handN: [-14, 10], handF: [22, -9], face: 'shout', wind: [7, -6], prop: 'up' },
};

// ============================================================ THIEF OF ECHOES

const ECHO: Tones = ['#ffffff', '#ffeaa0', '#ff9a26', '#b81f66', '#260a38'];
const [, CREAM, AMBER, WINE, PLUM] = ECHO.map((t) => hex(t)) as [RGBA, RGBA, RGBA, RGBA, RGBA];

const CLOAK: Wings = {
  hang: [
    { wrist: [-8, -7], tips: [[-27, 6], [-25, 21], [-14, 29], [-2, 25]], end: [0, 8] },
    { wrist: [0, -9], tips: [[-20, 2], [-29, 12], [-24, 23], [-8, 27]], end: [2, 10] },
  ],
  open: [
    { wrist: [-13, -15], tips: [[-35, -21], [-40, -3], [-31, 12], [-15, 20]], end: [-1, 12] },
    { wrist: [12, -16], tips: [[31, -27], [40, -11], [34, 5], [19, 13]], end: [2, 10] },
  ],
  back: [
    { wrist: [-13, -5], tips: [[-37, -9], [-38, 5], [-29, 17], [-13, 21]], end: [0, 10] },
    { wrist: [-8, -11], tips: [[-31, -22], [-41, -9], [-34, 4], [-16, 14]], end: [0, 8] },
  ],
  wrap: [
    { wrist: [9, -7], tips: [[19, 12], [14, 24], [2, 29], [-10, 26]], end: [-7, 5] },
    { wrist: [-4, -8], tips: [[-18, 8], [-20, 20], [-12, 27], [-3, 25]], end: [0, 10] },
  ],
};
/** Props that open the cloak, and the blade that goes with them. */
const PROPS: Record<string, [cloak: string, blade: number]> = {
  blade: ['back', 2], one: ['back', 1], spark: ['back', 0], open: ['open', 0], glide: ['open', 2], wrap: ['wrap', 0], hang: ['hang', 1],
};
const THIEF_HEAD: Pt = [0, 1];

const thief = (c: Colors, lead: Kit): Kit => {
  const cloak = ramp(c.boot);
  const lining = ramp(c.primary);
  const metal = ramp(c.metal);
  const [glow, accent, sec] = [hex(c.glow), hex(c.accent), ramp(c.secondary)];
  const outside: Ramp = [mix(cloak[0], sec[0], 0.45), cloak[1], cloak[2]];
  const inside: Ramp = [mix(lining[0], cloak[0], 0.72), mix(lining[1], cloak[0], 0.56), mix(lining[1], cloak[1], 0.18)];

  const wing = (p: RigPainter, b: Bones, pose: FullPose, back: boolean) => {
    const z = b.zoom;
    const [name] = PROPS[pose.prop] ?? ['hang'];
    const loose = name === 'hang';
    const root: Pt = back ? [b.shoulderF[0] - 2 * z, b.shoulderF[1] - 1 * z] : [b.shoulderN[0] - 0.5 * z, b.shoulderN[1] - 1 * z];
    paintWing(p, b, pose, root, CLOAK[name][back ? 1 : 0], pose.spin + (loose ? pose.lean * 0.5 : pose.lean * 0.2), loose ? 0.7 : 0.2, { tone: back ? inside : outside, bone: back ? dark(metal) : metal, nail: flat(back ? mix(accent, cloak[0], 0.4) : accent) });
  };

  // Ears of the headset: a shell, a net inside, and a light at the tip
  const ear = (p: RigPainter, at: (q: Pt) => Pt, z: number, [r0, out, tip, inn, r1]: Pt[], far: boolean) => {
    const f = far ? dark : (r: Ramp) => r;
    const put: Put = (x, y, k) => p.px(x, y, k);
    const [a, b, t, d, e] = [r0, out, tip, inn, r1].map(at);
    fill(put, [a, b, t, d, e], f(cloak)[1]);
    fill(put, [a, b, t, lerp(b, d, 0.25)], f(cloak)[2]);
    const mid = lerp(a, e, 0.55);
    fill(put, [lerp(a, e, 0.28), lerp(b, d, 0.32), lerp(t, mid, 0.2), lerp(d, b, 0.14), lerp(e, a, 0.12)], f(lining)[1]);
    // The same waves that she sees
    for (const k of [0.25, 0.48, 0.7]) p.limb(lerp(lerp(a, e, 0.3), lerp(t, mid, 0.2), k), lerp(lerp(e, a, 0.14), lerp(t, mid, 0.2), k), 0.55 * z, 0.55 * z, flat(far ? mix(glow, cloak[0], 0.5) : glow));
    p.limb(lerp(t, mid, 0.06), t, 1 * z, 0.6 * z, flat(accent));
    p.end();
  };

  return {
    ...lead,
    behind: (p, b, pose) => wing(p, b, pose, true),
    over: (p, b, pose, ph) => {
      lead.over?.(p, b, pose, ph);
      if (pose.prop !== 'wrap') wing(p, b, pose, false);
      ear(p, onHead(b, pose, THIEF_HEAD), b.zoom, [[2, -17], [3, -27], [13, -41 + Math.sin(ph * 1.7)], [14, -27], [11, -15]], true);
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      ear(p, onHead(b, pose, THIEF_HEAD), z, [[-9, -12], [-14, -24], [-13 + Math.sin(pose.wind[1]) * 0.8, -40], [-2, -27], [1, -15]], false);
      if (pose.prop === 'spark') lead.weapon?.(p, b, pose);
      const many = PROPS[pose.prop]?.[1] ?? 0;
      const turn = b.turn(pose.weapon);
      // A crescent, held by the middle
      for (const hand of [b.handF, b.handN].slice(0, many)) {
        const mid = along(hand, turn, 3 * z);
        for (const s of [1, -1]) {
          const knee = along(mid, turn + s * 78, 6.5 * z);
          const tip = along(knee, turn + s * 128, 9 * z);
          p.limb(mid, knee, 2.4 * z, 2.2 * z, flat(accent));
          p.limb(knee, tip, 2.2 * z, 0.5 * z, flat(accent));
          p.limb(along(mid, turn, 0.8 * z), along(knee, turn, 0.8 * z), 1 * z, 0.9 * z, flat(W));
          p.limb(along(knee, turn, 0.8 * z), lerp(knee, tip, 0.8), 0.9 * z, 0.4 * z, flat(W));
        }
        p.end(sec[0]);
      }
    },
    front: (p, b, pose) => {
      lead.front?.(p, b, pose);
      if (pose.prop === 'wrap') wing(p, b, pose, false);
    },
  };
};

const THIEF_POSES: FusionArt['poses'] = {
  // On her toes, with a hand on the headset
  stand: { hip: [0, 3], lean: 12, tilt: -4, footN: [-10, 0], footF: [9, 0], handN: [-7, 9], handF: [13, 0], wind: [9, -2], weapon: 30, prop: '' },
  jump_top: { hip: [0, -1], lean: 16, footN: [-9, 9], footF: [6, 12], handN: [-10, 1], handF: [13, -2], wind: [8, 0], prop: 'open' },
  jump_fall: { hip: [0, 0], lean: 8, footN: [-8, 5], footF: [5, 9], handN: [-11, -5], handF: [12, -6], wind: [5, 9], prop: 'open' },
  block: { hip: [-3, 4], lean: 6, tilt: 4, footN: [-10, 0], footF: [6, 0], handN: [5, 3], handF: [9, -2], prop: 'wrap' },
  light_c: { hip: [6, 3], lean: 20, footF: [15, 0], footN: [-10, 0], handN: [-9, 5], handF: [17, -3], prop: 'one', weapon: 10, wind: [12, -2], arcs: [cut([12, 27], 18, 70, -50, 4)] },
  light2_c: { hip: [7, 4], lean: 30, tilt: -6, footF: [15, 0], footN: [-12, 0], handN: [17, 0], handF: [-5, 5], prop: 'blade', weapon: -14, face: 'shout', wind: [13, 0], arcs: [cut([10, 27], 22, 120, -34, 5), cut([7, 27], 22, 110, -20, 3)] },
  low_c: { hip: [0, 12], lean: 30, tilt: -10, footF: [18, 1], footN: [-9, 0], handN: [-8, 9], handF: [15, 9], prop: 'one', weapon: -8, wind: [10, 4], arcs: [cut([8, 6], 24, 200, 350, 5, 0.3)] },
  heavy_a: { hip: [-3, 3], lean: -10, tilt: -4, footN: [-11, 0], footF: [8, 3], handN: [-13, -6], handF: [-8, -8], prop: 'blade', weapon: 140, wind: [4, -6] },
  heavy_c: { hip: [8, 6], lean: 40, tilt: -12, footF: [18, 0], footN: [-13, 0], handN: [16, 7], handF: [17, -5], prop: 'blade', weapon: -16, face: 'shout', wind: [16, 2], arcs: [cut([9, 27], 27, 140, -40, 7), cut([5, 27], 28, 120, -20, 4), cut([1, 27], 29, 105, 0, 2)] },
  // She goes down on her hands, and it is the cloak that cuts
  sweep_c: { hip: [-1, 13], lean: 44, tilt: -26, footF: [18, 1], footN: [-9, 0], handN: [9, 14], handF: [13, 12], prop: 'open', face: 'shout', wind: [10, 8], arcs: [cut([3, 5], 35, 200, 350, 7, 0.26)] },
  air_light_c: { hip: [2, -1], lean: 14, footN: [-5, 11], footF: [14, 4], handN: [-8, 0], handF: [15, 1], prop: 'one', weapon: -20, wind: [7, 6] },
  air_heavy_c: { hip: [2, -1], spin: 12, lean: 30, tilt: -20, footN: [-11, 12], footF: [0, 14], handN: [14, 9], handF: [16, 2], prop: 'glide', weapon: -50, face: 'shout', wind: [8, 10], arcs: [cut([6, 22], 27, 100, -70, 8)] },
  special_c: { hip: [6, 4], lean: 34, tilt: -12, footF: [16, 0], footN: [-13, 0], handN: [17, -4], handF: [-9, 4], prop: 'open', face: 'shout', wind: [15, 0], arcs: [cut([9, 28], 24, 170, 10, 6)] },
  // One heel on the floor, and she is gone
  skill_a: { hip: [-1, 1], lean: -8, tilt: 6, footN: [-5, 0], footF: [9, 11], handN: [-9, -4], handF: [10, -6], prop: 'open', wind: [3, -8] },
  skill_c: { hip: [-2, 9], lean: 24, tilt: -8, footN: [-13, 0], footF: [9, 0], handN: [4, 15], handF: [12, -5], prop: 'hang', weapon: 40, face: 'shout', wind: [3, -14] },
  power_b: { hip: [0, -4], lean: -10, tilt: -14, footN: [-6, 5], footF: [7, 9], handN: [-15, -2], handF: [14, -7], face: 'shout', wind: [2, -15], prop: 'open' },
  // Head down, like the ones that sleep on a ceiling
  sky_a: { hip: [0, -24], spin: 150, lean: 4, tilt: -10, footN: [-5, 22], footF: [5, 25], handN: [-9, 2], handF: [10, 1], prop: 'wrap', wind: [2, -4] },
  sky_c: { hip: [-1, -23], spin: 148, lean: 0, tilt: -16, footN: [-7, 21], footF: [7, 27], handN: [8, -13], handF: [14, -9], prop: 'blade', weapon: 60, face: 'shout', wind: [4, 2], arcs: [cut([10, 22], 26, 150, -40, 7)] },
  super_a: { hip: [-2, 10], lean: 28, tilt: 8, footN: [-11, 0], footF: [8, 0], handN: [5, 8], handF: [9, 4], prop: 'wrap', wind: [2, -10] },
  super_b: { hip: [2, 12], lean: 40, tilt: -16, footN: [-13, 0], footF: [12, 0], handN: [12, 13], handF: [-13, -2], prop: 'glide', weapon: -40, face: 'shout', wind: [6, -12], arcs: [cut([4, 14], 34, 190, 350, 8, 0.4)] },
  super_c: { hip: [4, 6], lean: 6, tilt: -12, footN: [-12, 0], footF: [15, 0], handN: [-12, 5], handF: [15, -10], prop: 'blade', weapon: 60, face: 'shout', wind: [12, -8], arcs: [cut([6, 24], 34, -60, 110, 8), cut([3, 24], 34, -40, 90, 4)] },
  super_d: { hip: [6, 11], lean: 46, tilt: -20, footN: [-15, 0], footF: [17, 0], handN: [17, 9], handF: [18, 2], prop: 'glide', weapon: -24, face: 'shout', wind: [14, -10], arcs: [cut([5, 24], 41, 180, -50, 12), cut([0, 24], 40, 150, -20, 5)] },
  // She takes a bow, with the cloak in one hand
  win_b: { hip: [-1, 3], lean: 34, tilt: -16, footN: [-9, 0], footF: [12, 0], handN: [-14, 1], handF: [10, 6], prop: 'open', wind: [8, -3] },
};

// ================================================================== the heads

const COLONY_HEAD: FusionArt['head'] = {
  calm: [
    '.............fllllllf...............',
    '..........ffllllllllllff............',
    '........Ffffflllllllllllff..........',
    '......FFfffyffffflllllyfffff........',
    '.....FFffffyyyyfffffyyyffffff.......',
    '....ccccccccccccccccccccccccccc.....',
    '....kvvvvvvvvvvvvvvvvvvvvvvvvvvk....',
    '....kvvvvvvvvvvvvvvggggvvvvvvvvk....',
    '....kvvvgggvvvvvvvvggggvvvvvvvvk....',
    '....kvvvgggvvggggvvggggvvvggggvk....',
    '....kggvgggvvggggvvggggvggggggvk....',
    '....kggvgggvgggggvgggggvggggggvk....',
    '....kkkkkkkkkkkkkkkkkkkkkkkkkkkk....',
    '....FFFffffffffffffffffffflnnNlff...',
    '....FFFFfffffyffffffffffflnnNNlfff..',
    '....FFFFFffffyyyyffffffffffffffkfk..',
    '....FFFFFFffkffffffffffffffkkkkkkk..',
    '.....FFFFFFfkkkkkkkkkkkkkkkkkWkWk...',
    '......FFFFFFffkWWkWkkWWkkWkWkkk.....',
    '........FFFFFFfWfffffWffffffff......',
    '...........FFFFFFffffffffff.........',
  ],
  shout: {
    6: '....kvvvgggvvvvvvvvggggvvvvvvvvk....',
    7: '....kvvvgggvvggggvvggggvvvggggvk....',
    8: '....kggvgggvvggggvvggggvggggggvk....',
    16: '....FFFFFFffkkkkkkkkkkkkkkkkkkkkk...',
    17: '.....FFFFFFfkWWrWrrWWrrrWrrWWrWk....',
    18: '......FFFFFFkWrrrrrrWrrrrrrrWrk.....',
    19: '.......FFFFFkkrrrrrrrrrrrrrrrrk.....',
    20: '.........FFFFkkWrrWrrrWWrrWWkk......',
  },
  hurt: {
    7: '....kvvvvvvvvvvvvvvvvvvvvvvvvvvk....',
    8: '....kvvvvvvvvvvvvvvvvvvvvvvvvvvk....',
    9: '....kvvvvvvvvvvvvvvvvvvvvvvvvvvk....',
    10: '....kvvvvvvvvvvvvvvggggvvvvvvvvk....',
    11: '....kggvvggvvggggvvggggvvvgvvggk....',
  },
};

const THIEF_HEAD_ART: FusionArt['head'] = {
  calm: [
    '........nmm..hh.......',
    '.....hhhnmmhhhihhh....',
    '...hhhihnmmhhiihhhhh..',
    '..hhhiihnmmhiihhhhihh.',
    '.hhhiihhnmmhhhhhhiihhh',
    'hhhiihhhnmmhhhhhhhhhhh',
    '.hhhhhhhnmmhhhHhhHhhHh',
    'hhHHHhhhnmmhHHhhHHhhHh',
    '.hHHHHHHnmmHHssHhhsHh.',
    '..HHHHMmmmmMkkkkkkkkk.',
    '..HHHMmnnnmmkdgddgddgk',
    '..HHHMnaaanmkddgddgddk',
    '..HHHMnawanmkdwgddgddk',
    '..HHHMnaaanmkddgddgddk',
    '..HHHMmnnnmmkdgddgddgk',
    '..hHHHMmmmmSkkkkkkkkk.',
    '..hhHH.Qqqqqqqqqqqqq..',
    '.hhHH..Qqqqqqqqqqqqq..',
    '.hHH...QQqqqWkkkWqqq..',
    '.hH.....QQqqWqqqWqq...',
    '.h........QQQqqqq.....',
  ],
  shout: {
    10: '..HHHMmnnnmmkgdgdgdgdk',
    11: '..HHHMnaaanmkdgdwdgdgk',
    12: '..HHHMnawanmkwgwdwdwgk',
    13: '..HHHMnaaanmkdgdwdgdgk',
    14: '..HHHMmnnnmmkgdgdgdgdk',
    17: '.hhHH..QqqqWkkkkkWqq..',
    18: '.hHH...QQqqWkrrrkWqq..',
    19: '.hH.....QQqqkWkWkqq...',
  },
  hurt: {
    10: '..HHHMmnnnmmkddddddddk',
    11: '..HHHMnaaanmkddddddddk',
    12: '..HHHMnawanmkggdgggdgk',
    13: '..HHHMnaaanmkdddddgddk',
    14: '..HHHMmnnnmmkddddddddk',
  },
};
for (const h of [COLONY_HEAD, THIEF_HEAD_ART]) for (const r of [...h!.calm, ...Object.values(h!.shout), ...Object.values(h!.hurt)]) if (r.length !== h!.calm[0].length) console.log('BAD', r.length, r);

// ================================================================ the drawings

/** What the drawings are painted with. With `on`, only where that color is already. */
interface Pen {
  put: Put;
  shape: (pts: Pt[], c: RGBA, on?: RGBA) => void;
  /** A line of discs, that can get thinner. */
  tube: (pts: Pt[], r0: number, r1: number, c: RGBA, on?: RGBA) => void;
  edge: (c: RGBA) => void;
}

function pen(pc: PixelCanvas): Pen {
  const only = (on?: RGBA): Put => (on ? (x, y, c) => { const q = pc.get(x, y); if (q[3] && q[0] === on[0] && q[1] === on[1] && q[2] === on[2]) pc.set(x, y, c); } : (x, y, c) => pc.set(x, y, c));
  return {
    put: (x, y, c) => pc.set(Math.round(x), Math.round(y), c),
    shape: (pts, c, on) => fill(only(on), pts, c),
    tube: (pts, r0, r1, c, on) => {
      const set = only(on);
      const n = pts.length - 1;
      for (let i = 0; i < n; i++) {
        const long = Math.ceil(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]) * 1.3) + 1;
        for (let k = 0; k <= long; k++) {
          const [x, y] = lerp(pts[i], pts[i + 1], k / long);
          const r = r0 + ((r1 - r0) * (i + k / long)) / n;
          for (let v = Math.round(y - r); v <= y + r; v++) for (let u = Math.round(x - r); u <= x + r; u++) if ((u - x) ** 2 + (v - y) ** 2 <= r * r + 0.2) set(u, v, c);
        }
      }
    },
    edge: (c) => pc.outline(c),
  };
}

/** An effect that is drawn whole, once for each frame, and then read. */
function drawn(frames: number, w: number, h: number, draw: (d: Pen, n: number, pc: PixelCanvas) => void, standing = false): FxArt {
  const done: PixelCanvas[] = [];
  return {
    frames, w, h, standing,
    at: (n, x, y) => {
      if (!done[n]) draw(pen((done[n] = new PixelCanvas(w, h))), n, done[n]);
      const c = done[n].get(Math.floor(x + w / 2), Math.floor(y + h / 2));
      return c[3] ? c : null;
    },
  };
}

/** A curve through the points: from corners to something alive. */
function curve(pts: Pt[], open = false, n = 5): Pt[] {
  const out: Pt[] = [];
  const at = (i: number): Pt => (open ? pts[Math.max(0, Math.min(pts.length - 1, i))] : pts[wrap(i, pts.length)]);
  for (let i = 0; i < pts.length - (open ? 1 : 0); i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const f = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
      out.push([f(0), f(1)]);
    }
  }
  if (open) out.push(pts[pts.length - 1]);
  return out;
}

const spin = (q: Pt, deg: number, [x, y]: Pt, k = 1): Pt => [x + (q[0] * Math.cos(deg * RAD) - q[1] * Math.sin(deg * RAD)) * k, y + (q[0] * Math.sin(deg * RAD) + q[1] * Math.cos(deg * RAD)) * k];

/** The wing of a bat: panels by turns, the light by each finger, and the fingers. */
function skinWing(d: Pen, root: Pt, wrist: Pt, tips: Pt[], end: Pt, [low, base, high]: Ramp, bone: RGBA, core: RGBA | null, r: number): void {
  d.shape([root, wrist, end], base);
  [...tips.slice(1), end].forEach((tip, i) => {
    const e = sag(tips[i], tip, wrist, i === tips.length - 1 ? 0.1 : 0.3);
    d.shape([wrist, tips[i], ...e, tip], i % 2 ? low : base);
    d.shape([wrist, tips[i], e[0], lerp(wrist, e[1], 0.5)], i % 2 ? base : high);
  });
  for (const t of tips) d.tube([wrist, t], r, r * 0.5, bone);
  d.tube([root, wrist], r * 1.3, r * 1.1, bone);
  if (!core) return;
  for (const t of tips) d.tube([wrist, lerp(wrist, t, 0.92)], r * 0.45, r * 0.3, core);
  d.tube([root, wrist], r * 0.5, r * 0.5, core);
}

// ------------------------------------------------------------ of the colony

const BAT_TONE: Ramp = [hex('#1c1470'), DEEP, BLUE];

/** Claws of light: a clean cut that ends as the lines of a circuit, and then as broken glass. */
const colonyEdge = drawn(5, 64, 64, (d, n) => {
  const [t0, t1] = [[0, 0.55], [0, 1], [0.22, 1], [0.5, 1], [0.76, 1]][n];
  for (const k of [-1, 0, 1]) {
    const path = (t: number): Pt => [16 + k * 13 + t * 28 + Math.sin(t * Math.PI) * 10, 6 + Math.abs(k) * 5 + t * (49 - Math.abs(k) * 9)];
    const line = (a: number, b: number) => Array.from({ length: 9 }, (_, i) => path(a + ((b - a) * i) / 8));
    const thin = [0.8, 1, 0.8, 0.55, 0.3][n];
    const half = lerp([t0, 0], [t1, 0], 0.5)[0];
    for (const [r, c] of [[4.4, BLUE], [3.2, k ? LIME : CYAN], [1.7, W]] as Array<[number, RGBA]>) {
      d.tube(line(t0, half), 0.3, r * thin, c);
      d.tube(line(half, t1), r * thin, 0.4, c);
    }
    // The circuit it leaves in the air
    if (n > 0) {
      const [x, y] = path(1);
      const far = [0, 3, 6, 6, 6][n];
      const c = n > 3 ? BLUE : k ? LIME : CYAN;
      d.tube([[x, y], [x + 2, y + 2], [x + 2 + far * 0.7, y + 2]], 0.7, 0.7, c);
      if (n < 4) d.tube([[x + 2 + far * 0.7, y + 2], [x + 3 + far * 0.7, y + 2]], 1.6, 1.6, n === 3 ? c : W);
    }
    // Glass
    if (n > 1) {
      for (let i = 0; i < 3; i++) {
        const q = path(t0 * (0.25 + i * 0.3));
        const s = (n - 1) * 2;
        const at: Pt = [q[0] + (i % 2 ? s : -s), q[1] + s * 0.6];
        d.shape([[at[0], at[1] - 5 + n], [at[0] + 2, at[1]], [at[0] - 1, at[1] + 3 - n * 0.4]], (i + n) % 2 ? CYAN : LEMON);
      }
    }
  }
  d.edge(INK);
});

/** A ring that burnt a fuse: eight straight tubes, the sparks that go around, and the lines that come out of it. */
const shortCircuit = drawn(4, 86, 76, (d, n) => {
  const at = (deg: number, r: number): Pt => [43 + Math.cos(deg * RAD) * r * 1.13, 38 + Math.sin(deg * RAD) * r];
  for (let i = 0; i < 8; i++) {
    const [a, b] = [i * 45 + 22.5, i * 45 + 67.5];
    const dead = (i + n * 3) % 8 === 0;
    // A line with an elbow and a node, by turns
    const m = i * 45 + 45;
    const far = 33 + ((i + n) % 2) * 2;
    const knee = at(m + 3, 30);
    d.tube([at(m, 27), knee, at(m + 9, far)], 1.5, 1.5, BLUE);
    d.tube([at(m, 27), knee, at(m + 9, far)], 0.6, 0.6, CYAN);
    d.tube([at(m + 9, far), at(m + 10, far)], 1.9, 1.9, (i + n) % 2 ? W : CYAN);
    d.tube([at(a + 2, 26.5), at(b - 2, 26.5)], 3.2, 3.2, BLUE);
    d.tube([at(a + 2, 26.5), at(b - 2, 26.5)], 2.1, 2.1, dead ? DEEP : LIME);
    if (!dead) d.tube([at(a + 5, 26.8), at(b - 5, 26.8)], 0.8, 0.8, W);
  }
  // Two bolts that chase each other over the tubes
  for (const s of [0, 180]) {
    const from = s + n * 22.5;
    const bolt = Array.from({ length: 7 }, (_, i) => at(from + i * 11, 26.5 + (i % 2 ? 4.5 : -3.5) * (i === 0 || i === 6 ? 0.3 : 1)));
    d.tube(bolt, 2, 2, INK);
    d.tube(bolt, 1.1, 1.1, W);
  }
  d.edge(INK);
});

/** The other half: the courier, only light, that comes from the other side with one long blade. */
const fangOfLight = drawn(5, 56, 74, (d, n, pc) => {
  // Hip, neck, head, near hand, far hand, near knee and foot, far knee and foot, and the angle of the blade
  const P: Array<{ hip: Pt; neck: Pt; hand: Pt; back: Pt; kn: Pt; fn: Pt; kf: Pt; ff: Pt; a: number }> = [
    { hip: [15, 52], neck: [16, 38], hand: [9, 40], back: [22, 47], kn: [10, 61], fn: [8, 71], kf: [21, 61], ff: [19, 71], a: 120 },
    { hip: [15, 50], neck: [15, 35], hand: [9, 25], back: [24, 40], kn: [9, 60], fn: [6, 71], kf: [22, 59], ff: [22, 71], a: 112 },
    { hip: [21, 53], neck: [27, 40], hand: [37, 45], back: [14, 42], kn: [13, 61], fn: [6, 71], kf: [30, 59], ff: [31, 71], a: 8 },
    { hip: [22, 54], neck: [28, 41], hand: [38, 47], back: [15, 45], kn: [14, 62], fn: [6, 71], kf: [31, 60], ff: [32, 71], a: -4 },
    { hip: [22, 54], neck: [27, 42], hand: [36, 49], back: [16, 47], kn: [14, 62], fn: [6, 71], kf: [31, 61], ff: [32, 71], a: -14 },
  ];
  const tall = (q: Pt): Pt => [q[0] - 1, 71 - (71 - q[1]) * 1.16];
  const { a } = P[n];
  const [hip, neck, hand, back, kn, fn, kf, ff] = [P[n].hip, P[n].neck, P[n].hand, P[n].back, P[n].kn, P[n].fn, P[n].kf, P[n].ff].map(tall);
  const head: Pt = [neck[0] + 2, neck[1] - 8];
  const body = (grow: number, c: RGBA) => {
    d.tube([hip, kf, ff], 2.8 + grow, 1.6 + grow, c);
    d.tube([ff, [ff[0] + 3, ff[1]]], 1.4 + grow, 1.2 + grow, c);
    d.tube([hip, kn, fn], 3 + grow, 1.8 + grow, c);
    d.tube([fn, [fn[0] + 3, fn[1]]], 1.4 + grow, 1.2 + grow, c);
    d.tube([hip, neck], 2.8 + grow, 4 + grow, c);
    d.tube([neck, lerp(neck, back, 0.5), back], 1.8 + grow, 1.3 + grow, c);
    d.tube([head, [head[0] + 0.5, head[1]]], 5.4 + grow, 5.4 + grow, c);
    d.shape([[head[0] - 3, head[1] - 6 - grow], [head[0] - 11 - grow, head[1] - 4], [head[0] - 8 - grow, head[1] + 1], [head[0] - 12 - grow, head[1] + 5 + grow], [head[0] - 2, head[1] + 5]], c);
  };
  const scarf = curve([[neck[0] - 2, neck[1]], [neck[0] - 7, neck[1] + 1], [neck[0] - 11, neck[1] + (n % 2 ? 5 : 1)], [Math.max(3, neck[0] - 20), neck[1] + (n % 2 ? 2 : 5)]], true);
  d.tube(scarf, 2.4, 1.6, LIME);
  body(1.2, n === 4 ? BLUE : LIME);
  body(0, n === 0 ? BLUE : DEEP);
  d.tube([[hip[0] - 1, hip[1] - 1], [neck[0] - 1, neck[1] + 2]], 1.6, 2.4, BLUE, DEEP);
  d.tube([[hip[0] + 1, hip[1]], kf], 0.9, 0.6, CYAN, DEEP);
  d.shape([[head[0] - 1, head[1] - 2], [head[0] + 6, head[1] - 2], [head[0] + 6, head[1] + 2], [head[0] - 1, head[1] + 1]], n === 4 ? CYAN : W);
  // The arm, and the fang
  d.tube([neck, lerp(neck, hand, 0.55), hand], 2.8, 2.2, n === 4 ? BLUE : LIME);
  d.tube([neck, lerp(neck, hand, 0.55), hand], 1.5, 1.1, DEEP);
  if (n > 0) {
    // A long tooth, that bends a little to its edge
    const long = [0, 17, 17, 17, 13][n];
    const [t, m, o] = [along(hand, a, long), along(along(hand, a, long * 0.5), a + 90, 1.5), along(along(hand, a, long * 0.55), a - 90, 3.4)];
    const low = along(hand, a - 90, 3);
    d.shape([along(hand, a + 90, 2.6), m, t, o, low], INK);
    d.shape([along(hand, a + 90, 2), m, t, o, low], n === 4 ? BLUE : CYAN);
    d.tube([hand, lerp(m, o, 0.4), lerp(hand, t, 0.8)], 1.2, 0.5, n === 4 ? CYAN : W);
    d.tube([along(hand, a + 90, 3), along(hand, a - 90, 4)], 1, 1, LEMON);
  }
  // The mark of the blow, in front of it
  if (n === 2 || n === 3) {
    const arc = Array.from({ length: 12 }, (_, i): Pt => [20 + Math.cos((-100 + i * 8.4) * RAD) * 31, 42 + Math.sin((-100 + i * 8.4) * RAD) * 34]);
    d.tube(n === 2 ? arc : arc.slice(5), 0.4, n === 2 ? 2.6 : 1.2, LIME);
    if (n === 2) d.tube(arc.slice(3), 0.3, 1.3, W);
  }
  // It comes and goes like a picture: by strips
  if (n === 0 || n === 4) for (let y = 0; y < 74; y++) if (hash2(Math.floor(y / 2), n, 6) < (n ? 0.45 : 0.3)) for (let x = 0; x < 56; x++) pc.clear(x, y);
  d.edge(INK);
}, true);

/** One of the flock, a little from above: both wings beat, and the light stays behind. */
const flock = drawn(4, 46, 34, (d, n, pc) => {
  const [open, swept] = [[1, 0], [0.86, 3], [0.6, 7], [0.84, 2]][n];
  const y = 17;
  for (const [k, c] of [[0, BLUE], [1, LIME], [2, W]] as Array<[number, RGBA]>) d.tube([[24, y], [13, y + (n % 2 ? 1 : -1) * 0.8], [3 + k * 4 + (n % 2) * 2, y]], 3.2 - k, 0.4, c);
  for (const s of [-1, 1]) {
    const at = (x: number, v: number): Pt => [x - swept * (v / 14), y + s * v * open];
    const [wrist, t0, t1, t2, end] = [at(32, 11), at(24, 15.4), at(13, 13.5), at(10, 7), at(19, 2)];
    const rim = s < 0 ? CYAN : LIME;
    d.shape([at(35, 2), wrist, t0, ...sag(t0, t1, wrist, 0.34), t1, ...sag(t1, t2, wrist, 0.3), t2, ...sag(t2, end, wrist, 0.3), end], s < 0 ? DEEP : BLUE);
    d.shape([wrist, t0, sag(t0, t1, wrist, 0.34)[1]], s < 0 ? BLUE : hex('#5a7ae0'));
    d.tube([wrist, t1], 0.4, 0.4, INK);
    d.tube([wrist, t2], 0.4, 0.4, INK);
    d.tube([at(35, 2), wrist, t0], 1, 0.7, rim);
    for (const q of [t1, t2]) d.tube([q, lerp(q, wrist, 0.12)], 0.6, 0.6, rim);
  }
  // Ears that lie back, a round head, and the city in its eyes
  for (const s of [-1, 1]) {
    d.shape([[37, y + s * 2], [27, y + s * 7.6], [30, y + s * 1.5]], INK);
    d.shape([[35, y + s * 2.2], [29, y + s * 6], [31, y + s * 2]], s < 0 ? CYAN : LIME);
  }
  d.shape(curve([[19, y], [26, y - 3], [35, y - 4.4], [43, y - 1], [43, y + 1.6], [35, y + 4.6], [26, y + 3.4]]), hex('#3d52b8'));
  d.tube([[23, y - 1], [30, y - 2.4], [35, y - 3]], 1, 1, hex('#8fb0ff'), hex('#3d52b8'));
  d.tube([[22, y + 3], [30, y + 4], [38, y + 4]], 1.2, 1, FUR_D, hex('#3d52b8'));
  d.shape([[34, y - 2], [41, y - 1], [41, y + 1], [34, y + 2]], INK);
  for (const [x, h] of [[35, 3], [37, n % 2 ? 1 : 3], [39, n % 2 ? 3 : 2]]) pc.rect(x, y + 2 - h, 1, h, LIME);
  for (const x of [39, 42]) pc.rect(x, y + 3, 1, 2, W);
  d.edge(INK);
});

/** The whole colony, from the chest up: the city is in its eyes, and on its back. */
const colonyAvatar = drawn(4, 124, 112, (d, n, pc) => {
  const breath = [0, 1, 2, 1][n];
  const flick = (i: number) => (i * 3 + n) % 7 !== 6;
  const s = -breath * 0.5;
  // Wings, that go out of the shoulders
  skinWing(d, [84, 84], [96, 44 + s], [[107, 9 + breath], [120, 30 + breath], [119, 58], [111, 80]], [92, 96], [INK, hex('#1c1470'), DEEP], INK, flick(1) ? LIME : DEEP, 2.4);
  skinWing(d, [34, 86], [21, 42 + s], [[27, 4 + breath], [6, 20 + breath], [3, 50], [9, 78]], [24, 98], BAT_TONE, INK, flick(4) ? LIME : BLUE, 2.8);
  for (const [x, y] of [[21, 42], [96, 44]]) d.shape([[x - 3, y + s], [x + 1, y - 11 + s], [x + 4, y + 1 + s]], x < 50 ? W : CYAN);
  // Shoulders and neck, that end in tufts
  const low: Pt[] = [[104, 98], [98, 108], [92, 101], [84, 109], [76, 103], [67, 109], [57, 103], [48, 109], [39, 102], [30, 108], [23, 99]];
  d.shape([...curve([[23, 99], [25, 88 + s], [36, 79 + s], [50, 74 + s], [82, 74 + s], [96, 84 + s], [104, 98]], true), ...low], FUR);
  d.shape([[23, 99], [25, 90], [36, 84], [46, 92], [60, 97], [80, 96], [104, 98], ...low], FUR_D, FUR);
  d.tube(curve([[27, 87 + s], [36, 81 + s], [48, 77 + s]], true), 1.4, 1, FUR_L, FUR);
  // The circuit of the chest
  for (const [pts, i] of [[[[40, 104], [40, 94], [46, 88]], 3], [[[58, 106], [58, 97], [64, 91]], 4], [[[88, 104], [88, 95], [83, 90]], 5]] as Array<[Pt[], number]>) {
    d.tube(pts, 1.6, 1.6, INK);
    d.tube(pts, 0.7, 0.7, flick(i) ? CYAN : BLUE);
    d.tube([pts[2], [pts[2][0] + 1, pts[2][1]]], 2, 2, flick(i) ? W : BLUE);
  }
  // Ears: the far one stands, the near one lies back
  const ear = (pts: Pt[], trace: Pt[][], rim: RGBA, tone: RGBA, shade: RGBA) => {
    const line = [...curve(pts.slice(0, 4), true), ...curve(pts.slice(3), true)];
    d.shape(line, tone);
    d.shape([...curve(pts.slice(0, 4), true), lerp(pts[1], pts[5], 0.42), lerp(pts[0], pts[6], 0.4)], shade, tone);
    for (const q of trace) {
      d.tube(q, 0.7, 0.7, CYAN);
      const e = q[q.length - 1];
      d.tube([e, [e[0] + 1, e[1]]], 1.8, 1.8, W);
    }
    d.tube(line, 2.4, 2.4, INK);
    d.tube(line, 1.5, 1.5, rim);
    if (rim === LIME) d.tube(line.slice(3, -3), 0.5, 0.5, LEMON);
  };
  const t = [0, -1, -2, 0][n];
  ear([[69, 42], [65, 28], [68, 14], [80 + t, 3], [86, 15], [88, 30], [84, 44]], [[[76, 38], [76, 28], [80, 22], [79, 12]], [[72, 36], [71, 24]]], mix(LIME, BLUE, 0.35), DEEP, INK);
  ear([[45, 62], [31, 54], [20, 40], [11, 14 - t], [32, 20], [50, 31], [63, 45]], [[[50, 55], [39, 46], [30, 42], [20, 24]], [[55, 49], [46, 38], [33, 28]], [[45, 56], [34, 50]]], flick(6) ? LIME : BLUE, DEEP, INK);
  // Head
  const jaw = breath * 1.4;
  const skull = curve([[44, 62], [50, 46], [66, 38], [84, 40], [97, 50], [109, 60], [110, 67], [101, 71], [80, 74], [58, 80], [45, 75]]);
  const chin = curve([[54, 76], [78, 80], [103, 76 + jaw], [104, 82 + jaw], [90, 91 + jaw], [70, 93 + jaw * 0.6], [55, 86]]);
  for (const q of [skull, chin]) d.tube([...q, q[0]], 2, 2, INK);
  d.shape(chin, FUR);
  d.shape([[52, 78], [66, 87], [84, 88 + jaw], [104, 82 + jaw], [92, 94 + jaw], [68, 95], [52, 88]], FUR_D, FUR);
  // Inside, the light of the wires
  d.shape(curve([[62, 78], [82, 74], [107, 69], [104, 78 + jaw], [90, 85 + jaw], [70, 86 + jaw * 0.6]]), INK);
  d.shape(curve([[70, 83 + jaw * 0.6], [84, 79 + jaw * 0.8], [99, 77 + jaw], [89, 84 + jaw], [74, 86 + jaw * 0.6]]), BLUE, INK);
  d.shape(skull, FUR);
  d.shape(curve([[52, 49], [66, 40], [83, 42], [92, 48], [76, 46], [62, 49]]), FUR_L, FUR);
  d.shape([[44, 62], [50, 66], [58, 72], [74, 73], [58, 82], [44, 77]], FUR_D, FUR);
  for (const [x, y, e] of [[47, 67, 0], [48, 74, 1], [55, 81, 2]]) d.shape([[x + 6, y - 5], [x - 7, y + 5 + e], [x + 8, y + 3]], e % 2 ? FUR : FUR_D);
  d.tube(curve([[84, 70], [97, 68], [107, 65]], true), 0.8, 0.8, FUR_L, FUR);
  // Nose like a leaf
  d.shape(curve([[99, 61], [101, 52], [106, 57], [111, 61], [110, 65], [103, 66]]), CYAN);
  d.shape([[101, 62], [102, 56], [105, 60], [106, 65]], BLUE, CYAN);
  pc.rect(107, 62, 2, 2, INK);
  // Teeth of light
  for (const [x, y, h] of [[66, 78, 4], [73, 76, 9], [80, 75, 4], [87, 74, 5], [95, 72, 10], [102, 70, 5]]) d.shape([[x - 2.4, y], [x + 2.4, y - 1], [x + 0.6, y + h]], h > 8 ? W : LEMON);
  for (const [x, y, h] of [[77, 86, 4], [84, 85, 5], [91, 83, 6]]) d.shape([[x - 2, y + jaw], [x + 0.4, y - h + jaw], [x + 2, y - 0.6 + jaw]], LEMON);
  // The visor
  const glass: Pt[] = [[50, 51], [70, 49], [89, 50], [101, 55], [99, 64], [84, 66], [52, 67]];
  d.tube([...glass, glass[0]], 2.2, 2.2, INK);
  d.shape(glass, INK);
  d.shape([[50, 51], [70, 49], [89, 50], [101, 55], [100, 57], [70, 55], [50, 56]], hex('#1c1470'), INK);
  const tall = [5, 9, 7, 12, 6, 10, 13, 8, 5, 9, 6];
  tall.forEach((h, i) => {
    const x = 53 + i * 4;
    const top = Math.round(66 - Math.max(3, Math.min(13, h + ((i * 5 + n * 3) % 4) - 1)) * (i > 9 ? 0.7 : 1));
    d.shape([[x, top], [x + 2, top], [x + 2, 66], [x, 66]], i % 3 === 1 ? CYAN : LIME, INK);
    d.shape([[x, top], [x + 2, top], [x + 2, 66], [x, 66]], i % 3 === 1 ? CYAN : LIME, hex('#1c1470'));
    if (h > 7) pc.set(x + 1, top + 3 + ((i + n) % 2) * 2, INK);
  });
  d.tube([[50, 49.5], [70, 47.5], [89, 48.5], [102, 54]], 1, 1, CYAN);
  d.edge(INK);
});

/** A moon made of tubes, some of them dead, and three that never stop going around it. */
const colonyCrest = drawn(4, 96, 96, (d, n) => {
  const at = (deg: number, r: number): Pt => [48 + Math.cos(deg * RAD) * r, 48 + Math.sin(deg * RAD) * r];
  const arc = (a: number, b: number, r: number) => Array.from({ length: 10 }, (_, i) => at(a + ((b - a) * i) / 9, r));
  for (let i = 0; i < 6; i++) {
    const on = (i * 2 + n) % 5 !== 4;
    const line = arc(i * 60 - 86, i * 60 - 34, 33);
    d.tube(line, 2.6, 2.6, INK);
    d.tube(line, 1.6, 1.6, on ? (i % 2 ? CYAN : LIME) : DEEP);
    if (on) d.tube(line.slice(1, -1), 0.6, 0.6, W);
  }
  // The skyline under it, only its edge
  const roof: Pt[] = [[24, 71], [24, 60], [31, 60], [31, 53], [37, 53], [37, 64], [44, 64], [44, 48], [47, 43], [50, 48], [50, 60], [57, 60], [57, 54], [64, 54], [64, 66], [71, 66], [71, 72]];
  d.tube(roof, 1.6, 1.6, INK);
  d.tube(roof, 0.7, 0.7, BLUE);
  for (const [i, [x, y]] of ([[27, 65], [34, 58], [47, 54], [47, 60], [60, 60], [60, 66], [40, 69]] as Pt[]).entries()) if ((i + n) % 4) d.shape([[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], i % 2 ? LIME : CYAN);
  for (let k = 0; k < 3; k++) {
    const deg = k * 120 + n * 30;
    const c = at(deg, 38);
    const flap = [-7, -2, 5, 0][(n + k) % 4];
    const lean = deg + 90;
    for (const side of [1, -1]) {
      const q = (p: Pt) => spin([p[0], p[1] * side], lean, c, 0.92);
      d.shape([q([3, 0]), q([1, 5 + flap * 0.3]), q([-5, 9 + flap * 0.3]), q([-3, 5]), q([-5, 3]), q([-3, 0])], side > 0 ? BLUE : DEEP);
      d.tube([q([3, 0]), q([1, 5 + flap * 0.3]), q([-5, 9 + flap * 0.3])], 0.8, 0.5, LIME);
    }
    d.tube([spin([-2, 0], lean, c), spin([4, 0], lean, c)], 1.6, 1.2, FUR_L);
  }
  d.edge(INK);
});

const COLONY_FX: FusionArt['fx'] = { edge: colonyEdge, echo: shortCircuit, second: fangOfLight, best: flock, avatar: colonyAvatar, crest: colonyCrest };

// ------------------------------------------------------------- of the thief

const [VIOLET, ORANGE, LILAC] = ['#6a1f78', '#ff6a2a', '#c9b8e8'].map((t) => hex(t)) as [RGBA, RGBA, RGBA];
const CLOTH: Ramp = [hex('#3d1050'), VIOLET, hex('#94389a')];

/** One cut, and the same cut again, farther and thinner, as an echo. */
const thiefEdge = drawn(5, 64, 64, (d, n) => {
  const moon = (x: number, r: number, thick: number, a0: number, a1: number, c: RGBA) => {
    const m = 12;
    const out = Array.from({ length: m + 1 }, (_, i): Pt => [x + Math.cos((a0 + ((a1 - a0) * i) / m) * RAD) * r, 32 + Math.sin((a0 + ((a1 - a0) * i) / m) * RAD) * r]);
    const inn = out.map(([u, v], i): Pt => lerp([u, v], [x, 32], (Math.sin((i / m) * Math.PI) * thick) / r)).reverse();
    d.shape([...out, ...inn], c);
  };
  const [a0, a1] = [[-78, 0], [-80, 74], [-56, 78], [-20, 76], [20, 74]][n];
  const thick = [7, 10, 8, 5, 2.6][n];
  moon(24, 26, thick + 2.6, a0, a1, WINE);
  moon(24, 25, thick, a0 + 3, a1 - 3, AMBER);
  moon(24, 24.4, thick * 0.55, a0 + 7, a1 - 7, W);
  for (let k = 1; k <= 2; k++) {
    if (n < k || (n === 4 && k === 1)) continue;
    const wide = 58 - k * 12 - n * 3;
    moon(24 + k * 3 + (n - k) * 1.2, 26 + k * 2.2, 2.6 - k * 0.4, -wide, wide, k === 1 ? AMBER : WINE);
  }
  // Sparks where it went by
  if (n > 1) for (let i = 0; i < 4; i++) {
    const q: Pt = [24 + Math.cos((-70 + i * 24) * RAD) * (22 - n * 2 - (i % 2) * 5), 32 + Math.sin((-70 + i * 24) * RAD) * (23 - n)];
    d.shape([[q[0], q[1] - 4 + n * 0.6], [q[0] + 2, q[1]], [q[0], q[1] + 4 - n * 0.6], [q[0] - 2, q[1]]], i % 2 ? CREAM : AMBER);
  }
  d.edge(PLUM);
});

/** Her blade: two wings of a bat with an edge, and a grip in the middle. A quarter of a turn each frame. */
const comesBack = drawn(4, 38, 38, (d, n) => {
  const deg = n * 90 + (n % 2) * 8;
  const q = (p: Pt) => spin(p, deg, [19, 19]);
  for (const s of [0, 180]) {
    const arc = Array.from({ length: 8 }, (_, i): Pt => [19 + Math.cos((deg + s - 62 - i * 9) * RAD) * 15.4, 19 + Math.sin((deg + s - 62 - i * 9) * RAD) * 15.4]);
    d.tube(arc, 1.7, 0.4, WINE);
    d.tube(arc.slice(0, 5), 0.8, 0.3, AMBER);
  }
  for (const s of [1, -1]) {
    const m = (x: number, y: number) => q([x * s, y]);
    const out: Pt[] = [[0, -5], [7, -9], [16, -3], [15, 6]];
    d.shape([...out.map(([x, y]) => m(x, y)), m(12, 2), m(10, 5), m(7, 1), m(4, 5), m(0, 2)], s > 0 ? AMBER : ORANGE);
    d.shape([m(3, -2), m(7, -4), m(13, -1), m(12, 1), m(7, 0)], VIOLET);
    d.tube(out.map(([x, y]) => m(x, y)), 1.3, 0.8, W);
  }
  d.tube([q([0, -3]), q([0, 3])], 2.8, 2.2, PLUM);
  d.tube([q([0, -1]), q([0, 1])], 1.3, 1.3, CREAM);
  d.edge(PLUM);
});

/** Her step, still ringing: a small speaker with ears that listens, over the waves of the floor. */
const echoMine = drawn(4, 46, 32, (d, n) => {
  const ring = (r: number, c: RGBA, w: number) => {
    const all = Array.from({ length: 25 }, (_, i): Pt => [23 + Math.cos((i / 24) * TAU) * r, 25 + Math.sin((i / 24) * TAU) * r * 0.24]);
    d.tube(all, w, w, c);
  };
  // The waves go out and get thin
  for (const k of [2, 1, 0]) {
    const t = (k + n / 4) / 3;
    ring(9 + t * 12, [AMBER, ORANGE, WINE][Math.min(2, Math.floor(t * 3))], 1.4 - t * 0.7);
  }
  const y = 23 - [0, 1, 0, -1][n] * 0.6;
  for (const s of [-1, 1]) {
    const w = [0, 1, 2, 1][n] * 0.7;
    d.shape([[23 + s * 2, y - 8], [23 + s * (7 + w), y - 20], [23 + s * 9, y - 5]], VIOLET);
    d.shape([[23 + s * 4, y - 8], [23 + s * (6.6 + w), y - 16], [23 + s * 7.6, y - 6]], ORANGE);
  }
  d.shape(curve([[13, y + 2], [14, y - 5], [19, y - 10], [27, y - 10], [32, y - 5], [33, y + 2], [23, y + 5]]), VIOLET);
  d.shape([[13, y + 2], [15, y - 2], [31, y - 2], [33, y + 2], [23, y + 6]], CLOTH[0], VIOLET);
  d.tube(curve([[16, y - 5], [20, y - 9], [25, y - 9]], true), 0.8, 0.6, LILAC, VIOLET);
  // The cone, that beats
  d.tube([[23, y - 3], [24, y - 3]], 5, 5, PLUM);
  d.tube([[23, y - 3], [24, y - 3]], [3.4, 4, 3.4, 2.6][n], [3.4, 4, 3.4, 2.6][n], AMBER);
  d.tube([[23, y - 3], [24, y - 3]], n === 1 ? 2.2 : 1.3, n === 1 ? 2.2 : 1.3, W);
  d.edge(PLUM);
}, true);

/** The cloak closed around her as she falls head first: folds that turn, waves at the tip, and hems open at the top. */
const upsideDown = drawn(3, 62, 86, (d, n) => {
  const wide = (v: number) => 25 * Math.pow(Math.max(0, 1 - v), 0.62) + 1;
  const mid = (v: number) => 31 + Math.sin(v * 5 + n * 2.1) * 2 * (1 - v);
  const y = (v: number) => 22 + v * 60;
  const side = (s: number, k: number, v0 = 0, v1 = 1): Pt[] => Array.from({ length: 12 }, (_, i): Pt => { const v = v0 + ((v1 - v0) * i) / 11; return [mid(v) + s * wide(v) * k, y(v)]; });
  // Hems: three fingers a side, burning
  const hem = (s: number): Pt[] => {
    const f = [0, 2, -2][(n + (s > 0 ? 1 : 0)) % 3];
    return [[31 + s * 27, 7 + f], [31 + s * 21, 17], [31 + s * 18, 3 - f * 0.5 + 2], [31 + s * 12, 19], [31 + s * 10, 12 + f], [31 + s * 11, 26]];
  };
  const inn = (s: number, k: number): Pt[] => Array.from({ length: 9 }, (_, i): Pt => [31 + s * k * Math.sqrt(1 - i / 8), 26 + i * 3.4 * (k / 11)]);
  for (const s of [-1, 1]) {
    d.shape([...hem(s).slice().reverse(), ...side(s, 1), ...inn(s, 11).slice().reverse()], WINE);
    d.shape([...hem(s).map(([a, b]): Pt => [a - s * 1.5, b + 5]).reverse(), ...side(s, 0.86), ...inn(s, 14).slice().reverse()], ORANGE, WINE);
    d.shape([...side(s, 0.7, 0.05), ...inn(s, 15).slice().reverse()], AMBER, ORANGE);
  }
  // Folds go around the point
  for (let k = 0; k < 3; k++) {
    const v = 0.24 + ((k + n / 3) / 3) * 0.7;
    const w = wide(v) * 0.92;
    const line = curve([[mid(v) - w, y(v) - 5], [mid(v) - w * 0.3, y(v) + 3], [mid(v) + w * 0.5, y(v) + 2], [mid(v) + w, y(v) - 6]], true);
    if (v > 0.55) {
      d.tube(line, 0.8, 2.2, WINE);
      d.tube(line.map(([a, b]): Pt => [a, b + 2]), 0.6, 1.3, CREAM);
    } else for (const part of [line.slice(0, 5), line.slice(-5)]) d.tube(part, 1.2, 1.2, WINE);
  }
  d.shape([...side(-1, 0.5, 0.74), ...side(1, 0.5, 0.74).reverse()], W);
  d.edge(PLUM);
});

/** She hears everything: ears, visor and cloak, and the blade ready in front. */
const thiefAvatar = drawn(4, 124, 112, (d, n) => {
  const up = [0, 0.7, 1.4, 0.7][n];
  const b = (x: number, y: number): Pt => [x, y - up];
  const HAIR: Ramp = [hex('#2c1a5e'), hex('#4a2f86'), hex('#7d5fc4')];
  const SKIN: Ramp = [hex('#c07a68'), hex('#f0bd9c'), hex('#ffe2c4')];
  // The cloak opens behind her
  skinWing(d, [80, 80], b(97, 50), [b(112, 17), b(120, 40), [118, 66], [109, 88]], [88, 104], [PLUM, hex('#8a2450'), hex('#d0452e')], hex('#6d5a94'), null, 2.2);
  skinWing(d, [36, 84], b(20, 50), [b(12, 14), b(3, 34), [4, 64], [12, 92]], [34, 107], CLOTH, LILAC, null, 2.6);
  for (const [x, y] of [[20, 50], [97, 50]]) d.shape([b(x - 3, y), b(x + 1, y - 12), b(x + 4, y + 1)], AMBER);
  // Far ear
  const wave = [0, 1.5, 0, -1.5][n];
  const ear = (pts: Pt[], net: Pt[], far: boolean) => {
    d.shape(curve(pts, false, 3), far ? CLOTH[0] : CLOTH[1]);
    d.shape([pts[0], pts[1], pts[2], pts[3], lerp(pts[1], pts[5], 0.24), lerp(pts[0], pts[6], 0.2)], far ? VIOLET : CLOTH[2], far ? CLOTH[0] : CLOTH[1]);
    d.shape(net, far ? hex('#b8402c') : ORANGE);
    d.shape([net[0], net[1], net[2], lerp(net[1], net[3], 0.35)], far ? hex('#8a2450') : hex('#d0452e'), far ? hex('#b8402c') : ORANGE);
    // Waves come down the ear, one after another
    for (let k = 0; k < 4; k++) {
      const t = (k + 1 - n / 4) / 4.4;
      const [l, r] = [lerp(net[0], net[2], t), lerp(net[4], net[2], t)];
      const m = lerp(lerp(l, r, 0.5), net[2], -0.09);
      d.tube([lerp(l, m, 0.15), m, lerp(r, m, 0.15)], 1, 1, far ? AMBER : CREAM, far ? hex('#b8402c') : ORANGE);
    }
    d.tube([lerp(pts[3], net[2], 0.6), pts[3]], 2.2, 1, AMBER);
  };
  ear([b(71, 36), b(71, 26), b(75, 14), [87 + wave, 4], b(90, 15), b(89, 28), b(83, 38)], [b(75, 34), b(76, 23), [85 + wave * 0.6, 12], b(86, 24), b(82, 35)], true);
  // Shoulders: jacket, with the collar up
  const base: Pt[] = [[100, 104], [90, 108], [78, 105], [64, 109], [50, 105], [38, 108], [27, 103]];
  d.shape([...curve([[27, 103], b(30, 88), b(42, 79), b(56, 76), b(78, 76), b(91, 82), [100, 104]], true), ...base], ORANGE);
  d.shape([[27, 103], b(31, 92), b(42, 90), [50, 97], [52, 106], [38, 109]], hex('#c23a3a'), ORANGE);
  d.shape([b(60, 80), b(82, 78), [84, 108], [64, 110]], PLUM, ORANGE);
  d.shape([b(66, 84), b(78, 83), [78, 108], [68, 108]], hex('#3d1050'), PLUM);
  d.tube(curve([b(33, 86), b(42, 81), b(52, 79)], true), 1.6, 1.2, hex('#ffa066'), ORANGE);
  for (const x of [58, 83]) d.tube([b(x, 80), [x + (x < 70 ? 4 : 3), 107]], 1.2, 1.2, AMBER, ORANGE);
  for (const k of [0, 5]) d.tube(curve([[29 + k * 0.4, 97 + k], b(38 + k * 0.4, 91 + k), b(48 + k * 0.6, 93 + k)], true), 1, 1, k ? CREAM : AMBER);
  // The collar stands behind the neck
  d.shape([b(50, 80), b(53, 71), b(62, 78), b(62, 88)], ORANGE);
  d.tube([b(53, 72), b(61, 80), b(62, 88)], 1, 1, AMBER);
  // Face and hair
  d.shape(curve([b(56, 48), b(66, 42), b(86, 42), b(90, 56), b(89, 68), b(80, 78), b(68, 79), b(58, 70)]), SKIN[1]);
  d.shape([b(56, 46), b(64, 50), b(64, 76), b(56, 70)], SKIN[0], SKIN[1]);
  const blow = [0, 1, 2, 1][n];
  d.shape(curve([b(90, 52), b(94, 42), b(89, 33), b(78, 27), b(62, 27), b(48, 34), b(41, 46), [34 - blow, 58 - up], b(43, 57), [35 - blow, 72 - up], b(46, 67), [42 - blow, 82 - up], b(57, 70), b(60, 54), b(68, 47), b(72, 51), b(77, 46), b(82, 50), b(86, 46)], false, 3), HAIR[1]);
  d.shape([b(41, 48), b(52, 50), b(58, 58), b(57, 70), b(42, 82), b(34, 72), b(34, 58)], HAIR[0], HAIR[1]);
  for (const q of [[b(70, 31), b(80, 32), b(88, 38)], [b(68, 36), b(77, 37), b(83, 43)], [b(47, 42), b(43, 50), b(39, 57)]]) d.tube(curve(q, true), 0.6, 1.5, HAIR[2]);
  // Nose, and the mask: it covers the smile, and wears another
  d.shape([b(88, 62), b(94, 68), b(88, 70)], SKIN[1]);
  d.shape([b(68, 66), b(84, 66), b(84, 67), b(70, 68)], SKIN[2], SKIN[1]);
  d.shape(curve([b(59, 67), b(70, 71), b(84, 69), b(91, 70), b(90, 76), b(82, 83), b(70, 85), b(60, 78)], false, 3), hex('#5a1a6c'));
  d.shape([b(58, 66), b(66, 71), b(70, 82), b(84, 80), b(78, 88), b(58, 80)], hex('#3d1050'), hex('#5a1a6c'));
  d.tube(curve([b(69, 75), b(78, 77), b(88, 74)], true), 1.1, 1.1, PLUM);
  for (const x of [73, 83]) d.shape([b(x - 1.8, 76), b(x + 2, 76), b(x + 0.4, 82)], W);
  // Visor, with the waves of what she hears
  const glass: Pt[] = [b(62, 49), b(90, 47), b(95, 52), b(94, 61), b(89, 64), b(62, 64)];
  d.tube([...glass, glass[0]], 1.8, 1.8, PLUM);
  d.shape(glass, hex('#3a0c3e'));
  for (let k = -1; k < 4; k++) {
    const x = 60 + (k + n / 4) * 8.5;
    const wave = Array.from({ length: 9 }, (_, i): Pt => [x + Math.cos((-70 + i * 17.5) * RAD) * 6, 56.5 - up + Math.sin((-70 + i * 17.5) * RAD) * 6.5]);
    d.tube(wave, 1.3, 1.3, k < 1 ? CREAM : k < 2 ? AMBER : ORANGE, hex('#3a0c3e'));
  }
  d.tube([b(64, 50), b(88, 48.6)], 0.5, 0.5, LILAC, hex('#3a0c3e'));
  // Headset: the band, the cup and the near ear
  d.tube(curve([b(55, 50), b(56, 36), b(64, 26), b(74, 25)], true), 2.8, 2.2, PLUM);
  d.tube(curve([b(55, 50), b(56, 36), b(64, 26), b(74, 25)], true), 1.6, 1.2, LILAC);
  ear([b(44, 48), b(34, 36), b(28, 20), [27 - wave, 3], b(42, 13), b(54, 27), b(61, 44)], [b(48, 42), b(38, 30), [30 - wave * 0.7, 12], b(44, 22), b(56, 40)], false);
  d.tube([b(53, 55), b(54, 55)], 10, 10, PLUM);
  d.tube([b(53, 55), b(54, 55)], 8.6, 8.6, LILAC);
  d.tube([b(55, 57), b(56, 57)], 7, 7, hex('#8f7cc0'), LILAC);
  d.tube([b(53, 55), b(54, 55)], 5.4, 5.4, AMBER);
  d.tube([b(53, 55), b(54, 55)], 3.4, 3.4, ORANGE);
  d.tube([b(53, 55), b(54, 55)], n === 2 ? 2.4 : 1.4, n === 2 ? 2.4 : 1.4, W);
  // Her hand, with the crescent
  const g = n === 1 || n === 2 ? 1 : 0;
  const h: Pt = [98, 86 - up - g];
  d.tube([[86, 106], [94, 98 - g], h], 5, 4, ORANGE);
  d.tube([[88, 107], [96, 99 - g]], 2, 2, hex('#c23a3a'), ORANGE);
  const blade = (pts: Pt[], c: RGBA) => d.shape(curve(pts.map(([x, y]): Pt => [h[0] + x, h[1] + y]), false, 4), c);
  blade([[-2, 5], [6, 5], [13, -1], [16, -12], [12, -24], [2, -32], [7, -20], [7, -9], [2, -3]], AMBER);
  blade([[5, 3], [12, -2], [15, -12], [11, -23], [4, -30], [11, -18], [11, -8]], W);
  blade([[-3, 5], [-1, 13], [7, 19], [18, 20], [9, 13], [6, 5]], AMBER);
  blade([[3, 6], [4, 12], [15, 19], [8, 11]], CREAM);
  d.tube([[h[0] - 1, h[1]], [h[0] + 2, h[1] + 3]], 4.4, 4, VIOLET);
  for (const k of [0, 1, 2]) d.tube([[h[0] - 1 + k * 0.6, h[1] - 3 + k * 3], [h[0] + 4 + k * 0.4, h[1] - 2 + k * 3]], 1.2, 1.2, k ? CLOTH[2] : LILAC);
  d.edge(PLUM);
});

/** The moon where they sleep, head down, and the waves of what they hear. */
const thiefCrest = drawn(4, 96, 96, (d, n) => {
  const arc = (x: number, y: number, r: number, a: number, b: number) => Array.from({ length: 15 }, (_, i): Pt => [x + Math.cos((a + ((b - a) * i) / 14) * RAD) * r, y + Math.sin((a + ((b - a) * i) / 14) * RAD) * r]);
  for (let k = 0; k < 3; k++) {
    const t = (k + n / 4) / 3;
    d.tube(arc(46, 48, 17 + t * 28, -46 + t * 10, 46 - t * 10), 1.6 - t * 0.7, 1.6 - t * 0.7, [CREAM, AMBER, WINE][Math.min(2, Math.floor(t * 3))]);
  }
  const [out, inn] = [arc(46, 48, 40, 292, 68), arc(58, 48, 37, 274.6, 85.4)];
  d.shape([...out, ...inn.slice().reverse()], VIOLET);
  d.shape([...arc(46, 48, 40, 230, 68), ...arc(50, 48, 38, 230, 73).reverse()], CLOTH[0], VIOLET);
  d.tube(inn.slice(1, -1), 1.2, 1.2, LILAC);
  // Two craters, and those who sleep on the upper horn
  for (const [x, y, w] of [[14, 40, 2.6], [17, 58, 3.4], [25, 73, 2]]) d.tube([[x, y], [x + 1, y + 1]], w, w, CLOTH[2], VIOLET);
  for (const [i, x, y, long] of [[0, 34, 22, 19], [1, 48, 14, 23], [2, 60, 14, 15]]) {
    const s = Math.sin((n / 4) * TAU + i * 2) * 1.8;
    const end = y + long;
    d.shape([[x - 2, y], [x - 6 + s * 0.5, y + long * 0.45], [x - 3 + s, end - 3], [x + 3 + s, end - 3], [x + 6 + s * 0.5, y + long * 0.45], [x + 2, y]], PLUM);
    d.shape([[x - 1, y], [x - 4 + s * 0.5, y + long * 0.45], [x - 1 + s, end - 4], [x + s * 0.5, y + long * 0.4]], VIOLET);
    for (const k of [-1, 1]) d.shape([[x + s + k * 0.4, end - 1], [x + s + k * 4, end + 5], [x + s + k * 3.4, end - 2]], ORANGE);
    d.tube([[x + s, end - 2], [x + s + 0.6, end - 2]], 3, 3, VIOLET);
    if ((n + i) % 4) d.tube([[x + s - 1, end - 2], [x + s + 2, end - 2]], 0.6, 0.6, CREAM);
  }
  d.edge(PLUM);
});

const THIEF_FX: FusionArt['fx'] = { edge: thiefEdge, echo: comesBack, second: echoMine, best: upsideDown, avatar: thiefAvatar, crest: thiefCrest };

const neonColony: FusionArt = {
  colors: [
    { skin: '#3d52b8', hair: '#3d52b8', primary: '#4a2cf0', secondary: '#231f66', accent: '#4af0ff', metal: '#e6fbff', boot: '#1d1a4e', glow: '#b4ff2e' },
    { skin: '#5c1f56', hair: '#5c1f56', primary: '#e0204e', secondary: '#2c0f34', accent: '#ffd83a', metal: '#fff3d0', boot: '#2c0f34', glow: '#4dffd8' },
  ],
  aura: [['#2f55ff', '#b4ff2e'], ['#e0204e', '#4dffd8']],
  line: ['#0b0730', '#20041c'],
  tones: NEON,
  kit: colony,
  head: COLONY_HEAD,
  headAt: BAT_HEAD,
  face: [44, 56],
  palette: (c) => {
    const [fur, skin] = [ramp(c.skin), hex(c.primary)];
    return {
      f: fur[1], F: fur[0], l: fur[2], c: hex(c.accent), y: hex(c.glow), g: hex(c.glow), W: hex('#ffffff'),
      v: mix(skin, hex('#0a0626'), 0.72), n: hex(c.accent), N: mix(hex(c.accent), skin, 0.6), r: mix(hex(c.accent), hex('#0a0626'), 0.62),
    };
  },
  poses: COLONY_POSES,
  fx: COLONY_FX,
};

const thiefOfEchoes: FusionArt = {
  colors: [
    { skin: '#f0bd9c', hair: '#4a2f86', primary: '#ff6a2a', secondary: '#241036', accent: '#ffd23f', metal: '#c9b8e8', boot: '#6a1f78', glow: '#ffb52e' },
    { skin: '#a8704e', hair: '#f4f0ff', primary: '#19b8e8', secondary: '#101c44', accent: '#ff7ab4', metal: '#d8e2ff', boot: '#1f3f9e', glow: '#ff9ac8' },
  ],
  aura: [['#b81f66', '#ffb52e'], ['#1f5fd0', '#ff9ac8']],
  line: ['#1c0630', '#081038'],
  tones: ECHO,
  kit: thief,
  head: THIEF_HEAD_ART,
  face: [23, 52],
  palette: (c) => {
    const sec = ramp(c.secondary);
    return { d: mix(hex(c.boot), hex('#12041e'), 0.62), q: mix(sec[1], hex(c.boot), 0.4), Q: sec[1], W: hex('#ffffff'), r: hex(c.primary) };
  },
  poses: THIEF_POSES,
  fx: THIEF_FX,
};

export const vesper: [FusionArt, FusionArt] = [neonColony, thiefOfEchoes];
