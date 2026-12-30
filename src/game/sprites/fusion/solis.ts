// ============================================================================
// SOLIS, the two fusions of the sun and what covers it.
//
// CORONA OWL (the inverse form commands): the owl is a coal that never went out.
// The corona is loose around its face, each long feather ends in a flame, its
// eyes are two suns, and it wears on the shoulder the gold sun of the keeper.
//
// NIGHT ALCHEMIST (the awakening commands): the keeper changed the sun for the
// moon. The mask of an owl, a mantle of barred feathers down to the floor, claws,
// and a staff that ends in an astrolabe with a small moon that goes around it.
// ============================================================================

import { TAU, wrap, type Book, type FusionArt, type FxArt, type Tones } from '../art';
import { along, claws, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, type RGBA } from '../pixels';
import { ramp, RigPainter, type Bones, type FullPose, type Pt, type Ramp } from '../rig';

// ------------------------------------------------------------- shared tools

const flat = (c: RGBA): Ramp => [c, c, c];
const tint = (t: Tones): RGBA[] => t.map((c) => hex(c));

/** An effect painted whole with the tools of the bodies, once for each frame, and then read. */
function drawn(frames: number, w: number, h: number, line: string, draw: (p: RigPainter, n: number) => void, standing = false): FxArt {
  const done: RigPainter[] = [];
  return {
    frames, w, h, standing,
    at: (n, x, y) => {
      if (!done[n]) {
        draw((done[n] = new RigPainter(w, h)), n);
        done[n].end();
        done[n].out.outline(hex(line));
      }
      const c = done[n].out.get(Math.floor(x + w / 2), Math.floor(y + h / 2));
      return c[3] ? c : null;
    },
  };
}

/** A flat shape without dents, row by row. */
function fill(p: RigPainter, pts: Pt[], c: RGBA): void {
  const ys = pts.map((q) => q[1]);
  for (let y = Math.round(Math.min(...ys)); y <= Math.max(...ys); y++) {
    let [x0, x1] = [1e9, -1e9];
    pts.forEach((b, i) => {
      const a = pts[(i || pts.length) - 1];
      if (a[1] <= y === b[1] <= y) return;
      const x = a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1]);
      [x0, x1] = [Math.min(x0, x), Math.max(x1, x)];
    });
    for (let x = Math.round(x0); x <= Math.round(x1); x++) p.px(x, y, c);
  }
}

/** Part of a ring, seen as flat as `squash` says. Angles as everywhere: 0 ahead, 90 up. */
function hoop(p: RigPainter, at: Pt, r: number, from: number, to: number, thick: (t: number) => number, c: RGBA, squash = 1, slope = 0): void {
  const n = Math.ceil((Math.abs(to - from) * RAD * r) / 1.1);
  for (let i = 0; i <= n; i++) {
    const a = (from + ((to - from) * i) / n) * RAD;
    const [x, y] = [Math.cos(a) * r, -Math.sin(a) * r * squash];
    p.ball([at[0] + x - y * slope, at[1] + y + x * slope], thick(i / n), flat(c));
  }
}

/** A tongue of fire: it leaves in one direction and bends in another. */
interface Tongue { from: Pt; deg: number; bend: number; long: number; r: number }

/** All the tongues of a fire together, from the coldest color to the hottest, so they melt into one. */
function burn(p: RigPainter, tongues: Tongue[], colors: RGBA[]): void {
  colors.forEach((c, i) => {
    const k = 1 - i / (colors.length + 0.4);
    for (const { from, deg, bend, long, r } of tongues) {
      const mid = along(from, deg, long * 0.5 * k);
      p.limb(from, mid, r * k, r * 0.78 * k, flat(c));
      p.limb(mid, along(mid, deg + bend, long * 0.55 * k), r * 0.78 * k, 0.4, flat(c));
    }
  });
}

/** Fire all around a point: it goes out, but flames want to go up. `t` goes around once for each loop. */
function corona(at: Pt, r: number, n: number, long: number, t: number, push: Pt, size: number): Tongue[] {
  return Array.from({ length: n }, (_, i) => {
    const a = ((i + 0.5) / n) * TAU;
    const [x, y] = [Math.cos(a) - push[0], Math.sin(a) + push[1]];
    const deg = Math.atan2(y, x) / RAD;
    const far = long * (0.62 + 0.38 * Math.hypot(x, y)) * (0.72 + 0.4 * hash2(i, 3, 5) + 0.24 * Math.sin(t * TAU + i * 2.3));
    return { from: along(at, a / RAD, r), deg, bend: 26 * Math.sin(t * TAU + i * 1.7), long: far, r: size };
  });
}

/** Where a point of the head is, turned with it: `fwd` to the face, `up` from the end of the neck. */
function headPoint(b: Bones, pose: FullPose, at: Pt, fwd: number, up: number): Pt {
  const a = (pose.spin + pose.tilt + pose.lean * 0.35) * RAD;
  const z = b.zoom;
  return [b.neck[0] + (at[0] + fwd * Math.cos(a) + up * Math.sin(a)) * z, b.neck[1] + (at[1] + fwd * Math.sin(a) - up * Math.cos(a)) * z];
}

/** How the feathers of an arm hang: from `down`, with the arm at rest, to the line of the arm, when it opens. */
function fan(b: Bones, s: Pt, e: Pt, h: Pt, pose: FullPose, k: number): { from: Pt; deg: number; open: number } {
  const z = b.zoom;
  const open = Math.max(0, Math.min(1, (s[1] + 13 * z - h[1]) / (13 * z)));
  const ahead = h[0] > s[0] + 5 * z;
  const down = b.turn(ahead ? -98 : -84) - pose.wind[0] * (ahead ? 1.2 : -1.2);
  const tip = down + wrap(Math.atan2(-(h[1] - e[1]), h[0] - e[0]) / RAD - down + 180, 360) - 180;
  return {
    from: k < 0.45 ? lerp(s, e, k / 0.45) : lerp(e, h, (k - 0.45) / 0.55),
    deg: down + (tip - down) * Math.pow(k, 2 - open * 0.8) * (0.25 + 0.75 * open),
    open,
  };
}

// ------------------------------------------------------------- Corona Owl

const FIRE: Tones = ['#ffffff', '#ffe98a', '#ff8a1f', '#c8202e', '#1c0812'];
const [WHITE, PALE, FLAME, BLOOD, COAL] = tint(FIRE);
const OWL_HEAD: Pt = [3, 12];

const owlKit = (c: Colors, lead: Kit): Kit => {
  const ink = mix(hex(c.skin), hex('#000000'), 0.5);
  const warm = (t: string, k = 0.34): Ramp => [mix(hex(t), hex(c.skin), 0.55), hex(t), mix(hex(t), hex(c.boot), k)];
  const coal = warm(c.primary);
  const red = warm(c.secondary, 0.45);
  const gold: Ramp = [mix(hex(c.metal), hex(c.accent), 0.7), hex(c.metal), hex('#ffffff')];
  const fire = [hex(c.boot), hex(c.accent), hex(c.glow), hex('#ffffff')];

  /** A long feather: coal at the root, red hot, and a flame where the point should be. */
  const wing = (p: RigPainter, b: Bones, s: Pt, e: Pt, h: Pt, far: boolean, pose: FullPose, ph: number) => {
    const z = b.zoom;
    const t = far ? dark : (r: Ramp) => r;
    const low = b.ground[1] - 3 * z;
    for (let i = 0; i < 6; i++) {
      const k = i / 5;
      const { from, deg, open } = fan(b, s, e, h, pose, k);
      const long = (13.5 + k * 5 + open * 3) * z;
      from[1] = Math.min(from[1], low - 6 * z);
      const end = along(from, deg, long);
      end[1] = Math.min(end[1], low);
      const hot = lerp(from, end, 0.56);
      p.limb(from, hot, 4.8 * z, 4 * z, t(coal));
      p.limb(hot, end, 3.7 * z, 2.2 * z, t(red));
      const lick = 4.5 + 1.5 * Math.sin((ph / 6) * TAU + i * 2.1);
      const up = end[1] >= low ? 150 : deg + 14;
      p.limb(lerp(hot, end, 0.7), along(end, up, lick * z), 2.3 * z, 0.5 * z, flat(fire[far ? 0 : 1]));
      p.limb(lerp(hot, end, 0.86), along(end, up, lick * 0.5 * z), 1.4 * z, 0.4 * z, flat(fire[far ? 1 : 2]));
      p.end(ink);
    }
    // The short ones, over the arm, and a band of gold on its edge
    for (let i = 0; i < 4; i++) {
      const { from, deg } = fan(b, s, e, h, pose, i / 3.4);
      p.limb(from, along(from, deg, 10.5 * z), 3.8 * z, 1.8 * z, t(i % 2 ? coal : red));
      p.end(ink);
    }
    p.limb(s, e, 4.6 * z, 3.6 * z, t(coal));
    p.limb(e, h, 3.6 * z, 2.4 * z, t(coal));
    p.end(ink);
    if (far) return; // The arm itself goes over it
    p.limb(lerp(e, h, 0.3), lerp(e, h, 0.86), 3.4 * z, 2.7 * z, gold);
    p.end(ink);
    p.limb(lerp(e, h, 0.46), lerp(e, h, 0.7), 1.1 * z, 1.1 * z, red);
  };

  return {
    ...lead,
    upper: coal,
    fore: coal,
    hand: coal,
    thigh: red,
    shin: red,
    trunk: (u, v) => (v < -0.3 ? coal : u > 0.74 ? coal : red),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const t = ph / 6;
      const w = pose.wind;
      // The corona: loose, and combed by the wind
      const face = headPoint(b, pose, OWL_HEAD, 0, 14.5);
      const around = corona(face, 11.5 * z, 12, 17 * z, t, [w[0] * 0.03, 0.4], 6 * z);
      // Two of them are its ears
      for (const s of [-1, 1]) {
        const a = 90 - s * 34 - (pose.spin + pose.tilt);
        around.push({ from: along(face, a, 9 * z), deg: a - s * 6, bend: s * 24 + w[0], long: (25 + Math.sin(t * TAU + s) * 1.5) * z, r: 5.4 * z });
      }
      // The tail: three long feathers of fire
      const root = lerp(b.hip, b.neck, 0.12);
      for (let i = 0; i < 3; i++) {
        const deg = b.turn(-186 + i * 19) - w[1] * 1.6;
        const from: Pt = [root[0] - 8 * z, root[1]];
        const end = along(from, deg, (15 - i * 1.5) * z);
        end[1] = Math.min(end[1], b.ground[1] - 4 * z);
        p.limb(from, end, 5 * z, 3 * z, coal);
        p.end(ink);
        burn(p, [{ from: lerp(from, end, 0.86), deg: end[1] > b.ground[1] - 6 * z ? 172 : deg - 8, bend: -26 + 14 * Math.sin(t * TAU + i * 2), long: 13 * z, r: 3.4 * z }], fire.slice(0, 3));
        p.end(ink);
      }
      burn(p, around, fire.slice(0, 3));
      p.end(ink);
      wing(p, b, b.shoulderF, b.elbowF, b.handF, true, pose, ph + 2);
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      wing(p, b, b.shoulderN, b.elbowN, b.handN, false, pose, pose.wind[1] * 0.7);
      // The sun that the keeper carried on his back
      const at: Pt = [b.shoulderN[0] - 4 * z, b.shoulderN[1] + 2 * z];
      for (let i = 0; i < 8; i++) p.limb(along(at, i * 45 + 14, 4 * z), along(at, i * 45 + 14, (i % 2 ? 7 : 8.8) * z), 1.7 * z, 0.4 * z, gold);
      p.end(ink);
      p.ball(at, 5 * z, gold);
      p.ball(at, 3.3 * z, red);
      p.ball(at, 1.7 * z, flat(fire[2]));
      p.end(ink);
    },
  };
};

const OWL_POSES: Book = {
  // Never folded: the cloak is on fire, and it holds it away from the body
  stand: { hip: [-1, 1], lean: 6, tilt: -4, footN: [-8, 0], footF: [8, 0], handN: [-20, 11], handF: [21, 7], wind: [8, -3] },
  crouch: { hip: [-2, 4], lean: 14, tilt: -6, head: [1, 5], footN: [-10, 0], footF: [7, 0], handN: [-19, 11], handF: [19, 10], wind: [6, -5] },
  // A wing like a spear, and then the other from below
  light_c: { hip: [6, 1], lean: 18, tilt: -10, footF: [13, 0], footN: [-9, 0], handN: [-21, 12], handF: [25, -8], wind: [10, -2], arcs: [{ at: [15, 32], r: 24, from: 60, to: -34, thick: 6 }] },
  light2_c: { hip: [7, 1], lean: 14, tilt: -2, footF: [13, 0], footN: [-9, 0], handN: [15, 5], handF: [12, 13], face: 'shout', wind: [12, 4], arcs: [{ at: [10, 24], r: 27, from: -64, to: 82, thick: 7 }] },
  low_c: { hip: [3, 5], lean: 28, tilt: -20, head: [2, 5], footN: [-9, 0], footF: [12, 0], handN: [-23, 1], handF: [27, 14], wind: [12, 2], arcs: [{ at: [12, 6], r: 27, from: 190, to: 350, thick: 6, flat: 0.28 }] },
  heavy_a: { hip: [-5, 2], lean: -12, tilt: 4, footN: [-10, 0], footF: [7, 0], handN: [-19, -19], handF: [10, -20], face: 'shout', wind: [2, -10] },
  // Both wings close over the rival
  heavy_c: { hip: [6, 3], lean: 32, tilt: -20, footF: [15, 0], footN: [-9, 0], handN: [11, 11], handF: [17, 10], face: 'shout', wind: [15, -2], arcs: [{ at: [10, 30], r: 34, from: 118, to: -48, thick: 11 }, { at: [12, 28], r: 25, from: 100, to: -48, thick: 5, color: '#ff8a1f' }] },
  sweep_a: { hip: [-5, 5], lean: -10, tilt: 8, head: [0, 5], footN: [-9, 0], footF: [5, 0], handN: [-28, -3], handF: [16, 10] },
  sweep_c: { hip: [2, 5], lean: 34, tilt: -26, head: [2, 6], footN: [-11, 0], footF: [13, 0], handN: [5, 18], handF: [23, 12], face: 'shout', wind: [4, 8], arcs: [{ at: [4, 6], r: 41, from: 190, to: 352, thick: 10, flat: 0.24 }] },
  air_light_c: { hip: [2, -2], lean: 28, tilt: -20, footN: [-7, 5], footF: [2, 7], handN: [-22, -8], handF: [23, 10], wind: [12, 6], arcs: [{ at: [14, 24], r: 20, from: 70, to: -70, thick: 5 }] },
  // It drops with the wings behind, like a coal
  air_heavy_c: { hip: [2, -4], lean: -20, tilt: 18, footN: [9, -2], footF: [15, 1], handN: [-24, -16], handF: [18, -17], face: 'shout', wind: [10, 14], arcs: [{ at: [8, 15], r: 28, from: 96, to: -84, thick: 9 }] },
  // Ring of Fire: straight up, and everything open
  special_a: { hip: [-1, 4], lean: 14, tilt: 16, head: [-1, 6], footN: [-9, 0], footF: [8, 0], handN: [12, 7], handF: [16, 9], wind: [1, -10] },
  special_c: { hip: [0, -1], lean: 0, tilt: -8, footN: [-10, 0], footF: [10, 0], handN: [-25, -1], handF: [28, -3], face: 'shout', wind: [0, -14] },
  special_d: { hip: [0, 0], lean: 0, tilt: -4, footN: [-10, 0], footF: [10, 0], handN: [-25, 6], handF: [28, 4], face: 'shout', wind: [0, -9] },
  // Moths of the Sun: it lifts them from the floor
  skill_a: { hip: [1, 5], lean: 34, tilt: -14, head: [1, 5], footN: [-10, 0], footF: [9, 0], handN: [-15, 16], handF: [22, 17], wind: [5, -4] },
  skill_c: { hip: [1, 0], lean: -4, tilt: -6, footN: [-9, 0], footF: [10, 0], handN: [-24, 8], handF: [23, -20], face: 'shout', wind: [6, -14], arcs: [{ at: [16, 22], r: 27, from: -50, to: 88, thick: 8 }] },
  sky_a: { hip: [0, -3], lean: -8, tilt: -6, footN: [-5, 5], footF: [6, 7], handN: [-18, -17], handF: [19, -17], face: 'shout', wind: [2, -12] },
  sky_c: { hip: [2, -5], lean: -24, tilt: 24, footN: [8, -4], footF: [15, -1], handN: [-27, -11], handF: [20, -17], face: 'shout', wind: [6, 18], arcs: [{ at: [10, 12], r: 29, from: 100, to: -92, thick: 11 }] },
  power_b: { hip: [0, -2], lean: -6, tilt: -10, footN: [-12, 0], footF: [12, 0], handN: [-25, -16], handF: [26, -17], face: 'shout', wind: [0, -18] },
  // The Eye That Is the Sun: it closes on itself, and what is behind strikes when it bows
  super_a: { hip: [-2, 5], lean: 16, tilt: 22, head: [-1, 7], footN: [-10, 0], footF: [8, 0], handN: [15, 2], handF: [18, 4], wind: [0, -14] },
  super_b: { hip: [2, 5], lean: 38, tilt: -30, head: [1, 4], footN: [-13, 0], footF: [13, 0], handN: [-22, 14], handF: [24, 14], face: 'shout', wind: [2, -16] },
  super_c: { hip: [-1, -1], lean: -10, tilt: -2, footN: [-10, 0], footF: [10, 0], handN: [-22, -18], handF: [23, -16], face: 'shout', wind: [2, -12] },
  super_d: { hip: [4, 6], lean: 44, tilt: -40, head: [2, 3], footN: [-13, 0], footF: [16, 0], handN: [-26, -3], handF: [21, 14], face: 'shout', wind: [14, -14], arcs: [{ at: [8, 7], r: 43, from: 190, to: 352, thick: 11, flat: 0.24 }] },
  down: { hip: [9, -5], spin: -80, lean: 0, tilt: 26, head: [-3, 2], footN: [16, 9], footF: [15, 15], handN: [-10, 16], handF: [7, 21], face: 'hurt', wind: [2, 4] },
  win_b: { hip: [0, 0], lean: 0, tilt: -14, footN: [-9, 0], footF: [9, 0], handN: [-26, -11], handF: [12, 12], face: 'calm', wind: [4, -14] },
};

/** The sun of its eye: `r` is the ring of gold, and the rays turn with `t`. */
function sunEye(p: RigPainter, at: Pt, r: number, t: number, squash = 1): void {
  const put = (a: number, d: number): Pt => [at[0] + Math.cos(a) * d * squash, at[1] + Math.sin(a) * d];
  for (let i = 0; i < 10; i++) {
    const a = ((i + t) / 10) * TAU;
    p.limb(put(a, r * 0.7), put(a, r * (i % 2 ? 1.75 : 1.5)), r * 0.3, 0.4, flat(i % 2 ? FLAME : PALE));
  }
  for (const [k, c] of [[1.12, BLOOD], [1, FLAME], [0.8, PALE], [0.56, WHITE]] as Array<[number, RGBA]>) {
    for (let y = -r * k; y <= r * k; y++) {
      const half = Math.sqrt(Math.max(0, r * r * k * k - y * y)) * squash;
      p.limb([at[0] - half, at[1] + y], [at[0] + half, at[1] + y], 0.6, 0.6, flat(c));
    }
  }
}

const COAL_FUR: Ramp = [hex('#250a18'), hex('#45142a'), hex('#8a2a34')];
const EMBER_FUR: Ramp = [hex('#6e1424'), hex('#b82a2c'), hex('#ff7a2a')];
const GOLD: Ramp = [hex('#d06a14'), hex('#ffcf4a'), hex('#fff6c8')];
const HOT = [BLOOD, FLAME, PALE, WHITE];
/** A feather of the big drawings, with a lit point. */
function quill(p: RigPainter, from: Pt, deg: number, long: number, r: number, body: Ramp, point: Ramp): void {
  const end = along(from, deg, long);
  p.limb(from, end, r, r * 0.55, body);
  p.limb(lerp(from, end, 0.74), along(end, deg, r * 0.7), r * 0.62, 0.5, point);
  p.end(COAL);
}

const owlFx: FusionArt['fx'] = {
  /** Three talons, and the wound burns. */
  edge: drawn(5, 64, 64, FIRE[4], (p, n) => {
    const [t0, t1] = [[0, 0.55], [0, 1], [0.1, 1], [0.38, 1], [0.7, 1]][n];
    const thin = [1, 1, 0.9, 0.62, 0.42][n];
    const cuts: Array<[number, number, number, number]> = [[14, 50, 82, 4], [4, 58, 84, 6], [-6, 66, 76, 18]];
    const spot = (cut: number[], t: number, r: number): Pt => along([cut[0], cut[1]], cut[2] + (cut[3] - cut[2]) * t, r);
    if (n > 0) {
      burn(p, cuts.flatMap((cut, i) => [0.3, 0.5, 0.7, 0.88].filter((t) => t > t0).map((t) => ({
        from: spot(cut, t, 41), deg: 118 - t * 70, bend: 22 * Math.sin(n * 2 + i + t * 9), long: (n < 4 ? 8 + 5 * hash2(i, Math.round(t * 9), n) : 5) * thin, r: 3 * thin,
      }))), [BLOOD, FLAME]);
    }
    for (const [w, c, o] of [[3.2, BLOOD, 0], [2.5, FLAME, 0.3], [1.8, PALE, 0.8], [1, WHITE, 1.2]] as Array<[number, RGBA, number]>) {
      for (const cut of cuts) for (let t = t0; t <= t1; t += 0.02) {
        const k = Math.sin(Math.PI * Math.min(0.97, t + 0.03));
        p.ball(spot(cut, t, 41 + o * k), Math.max(0.4, w * k * thin), flat(c));
      }
    }
    for (let i = 0; n > 1 && i < 8; i++) p.ball([25 + hash2(i, 1, 4) * 32, 12 + hash2(i, 2, 4) * 36 - n * 1.6], n > 3 ? 0.6 : 1, flat(i % 2 ? PALE : FLAME));
  }),

  /** Ring of Fire: a wheel that turns, with the hole of the eclipse. */
  echo: drawn(4, 86, 76, FIRE[4], (p, n) => {
    const at: Pt = [43, 39];
    const tongues = Array.from({ length: 14 }, (_, i) => {
      const a = ((i + n / 4) / 14) * 360;
      const from: Pt = [at[0] + Math.cos(a * RAD) * 29, at[1] - Math.sin(a * RAD) * 25];
      return { from, deg: a + 46, bend: 30, long: 11.5 + 2.5 * Math.sin((n / 4) * TAU + i * 1.8), r: 4.2 };
    });
    burn(p, tongues, [BLOOD, FLAME, PALE]);
    hoop(p, at, 28.6, 0, 360, () => 2.5, FLAME, 0.87);
    hoop(p, at, 27.8, 0, 360, () => 1.7, PALE, 0.87);
    hoop(p, at, 27.2, 0, 360, (t) => (wrap(t * 7 - n / 4, 1) < 0.62 ? 1.1 : 0.4), WHITE, 0.87);
  }),

  /** Moths of the Sun: the floor opens like a coal, and they go up to look for the light. */
  second: drawn(5, 52, 74, FIRE[4], (p, n) => {
    const heat = [0.7, 1, 1, 0.8, 0.45][n];
    burn(p, [-17, -10, -3, 4, 11, 18].map((x, i) => ({ from: [25.5 + x * heat, 67] as Pt, deg: 90 - x, bend: 24 * Math.sin(n * 1.9 + i * 2), long: (9 + 7 * hash2(i, n, 3)) * heat, r: 3.4 * heat })), [BLOOD, FLAME, PALE]);
    p.end(COAL);
    const moths: Array<[number, number, number, number]> = [[15, 26, 0.86, 0], [38, 21, 0.86, 1], [26, 12, 1.12, 2], [12, 47, 0.7, 1], [38, 44, 0.74, 0]];
    moths.forEach(([x, top, k, beat], i) => {
      const y = [64 - (68 - top) * 0.22, 64 - (64 - top) * 0.72, top + 3, top, top - 1][n];
      if (n === 0 && i > 2) return;
      const s = k * [0.75, 1, 1, 1, 0.72][n];
      const up = [1, 0.25, -0.6][(n + beat) % 3];
      const c: Pt = [x + Math.sin(n * 1.7 + i) * 2, y];
      if (n < 4) p.limb([c[0], c[1] + 5 * s], [c[0] - Math.sin(n + i) * 3, c[1] + 15 * s], 1.7 * s, 0.4, flat(FLAME));
      for (const side of [-1, 1]) {
        const q = (px: number, py: number): Pt => [c[0] + px * side * s, c[1] + py * s];
        fill(p, [q(0, 1), q(5, 3 - up), q(7, 7 - up * 2), q(3, 8), q(0, 4)], n > 3 ? BLOOD : FLAME);
        fill(p, [q(0, -1), q(3, -4 - up * 4), q(10, -3 - up * 7), q(11.5, 1 - up * 6), q(6, 3 - up * 2), q(0, 3)], n > 3 ? FLAME : PALE);
        p.limb(q(4, -3.6 - up * 4.4), q(10, -2.6 - up * 6.6), 0.7, 0.7, flat(BLOOD));
        p.ball(q(6.6, -up * 4.2), 1.7 * s, flat(BLOOD));
        p.ball(q(6.6, -up * 4.2), 0.7, flat(WHITE));
        p.limb(q(0.6, -4), q(3, -8), 0.5, 0.5, flat(PALE));
      }
      p.limb([c[0], c[1] - 3 * s], [c[0], c[1] + 5 * s], 1.8 * s, 1 * s, [BLOOD, WHITE, WHITE]);
      p.end(COAL);
    });
  }, true),

  /** Its foot, at the moment it lands. */
  best: drawn(3, 70, 90, FIRE[4], (p, n) => {
    const t = n / 3;
    // What the floor gives back
    burn(p, [-21.5, -15, -8, 3, 14, 20, 24.5].map((x, i) => ({ from: [33.5 + x, 81] as Pt, deg: 90 - x * 0.9, bend: 28 * Math.sin(t * TAU + i * 2), long: 13 + 5 * Math.sin(t * TAU + i * 2.6), r: 3.6 })), [BLOOD, FLAME, PALE]);
    p.end(COAL);
    // The leg, wrapped in feathers that burn
    burn(p, [[15, 24, 140], [15, 42, 156], [49, 22, 44], [49, 40, 28], [22, 14, 112], [33, 12, 90], [43, 14, 66]].map(([x, y, deg], i) => ({ from: [x + 1, y + 3] as Pt, deg, bend: 24 * Math.sin(t * TAU + i * 1.9), long: 10 + 2.5 * Math.cos(t * TAU + i * 2.2), r: 5 })), [BLOOD, FLAME, PALE]);
    p.end(COAL);
    for (let r = 4; r >= 0; r--) for (const s of r % 2 ? [-0.5, 0.5] : [-1, 1, 0]) quill(p, [32 + s * (14 - r * 2), 18 + r * 8], -90 + s * (16 - r * 3), 14, 6.8 - r * 0.6, r % 2 ? EMBER_FUR : COAL_FUR, r % 2 ? flat(PALE) : flat(FLAME));
    p.limb([32, 58], [33, 67], 5.4, 6.4, GOLD);
    for (const y of [59, 63]) p.limb([28, y], [37, y], 0.6, 0.6, flat(GOLD[0]));
    p.end(COAL);
    // The one behind, and the three in front: each a knuckle and a hook that goes into the floor
    for (const [k, x, y, tx] of [[0, 17, 71, 9], [1, 53, 70, 62], [1, 45, 76, 53], [1, 29, 77, 27]]) {
      const tone: Ramp = k ? GOLD : [GOLD[0], GOLD[0], GOLD[1]];
      const bow: Pt = [x + (tx - x) * 0.7, y + 4];
      p.limb([33, 68], [x, y], 5.4, 4.8, tone);
      p.end(COAL);
      p.limb([x, y], bow, 4.4, 3.6, COAL_FUR);
      p.limb(bow, [tx, 85.4], 3.6, 0.5, COAL_FUR);
      p.limb([x, y - 2.4], [bow[0], bow[1] - 2], 0.9, 0.6, flat(FLAME));
      p.end(COAL);
    }
  }, true),

  /** The owl that the sun became. */
  avatar: drawn(4, 120, 110, FIRE[4], (p, n) => {
    const t = n / 4;
    const y0 = [0, 0.6, 1, 0.6][n];
    const C: Pt = [64, 47 + y0];
    // The flames of the shoulders, behind everything
    burn(p, [[19, 75, 120], [24, 67, 114], [32, 62, 110], [97, 66, 64], [103, 75, 58]].map(([x, y, deg], i) => ({ from: [x + 1, y + 2] as Pt, deg, bend: 30 * Math.sin(t * TAU + i * 1.7), long: 14 + 3 * Math.sin(t * TAU + i * 2.4), r: 5.4 })), HOT.slice(0, 3));
    p.end(COAL);
    p.limb([32, 85 + y0], [92, 85 + y0], 17, 15, COAL_FUR);
    p.end(COAL);
    // Folded wings at the sides, chest of embers in the middle
    for (let r = 2; r >= 0; r--) {
      for (let i = 0; i < 9; i++) {
        const x = 19 + i * 10.6 + (r % 2) * 3;
        if (x > 108) continue;
        const chest = Math.abs(x - 67) < 23;
        quill(p, [x, 73 + r * 8 + y0 + (r ? 0 : 1) * Math.pow(Math.abs(x - 64) / 17, 2)], -90 + (x - 64) * (chest ? 0.1 : -0.12), r === 2 ? 10 : 11, 5.8, chest ? EMBER_FUR : COAL_FUR, chest ? flat(r % 2 ? PALE : FLAME) : flat(r ? FLAME : BLOOD));
      }
    }
    // The corona, with its two ears
    const fire = corona(C, 23, 17, 15, t, [0.16, 0.36], 7);
    for (const [a, bend] of [[128, -34], [54, 30]]) fire.push({ from: along(C, a, 24), deg: a, bend: bend + 7 * Math.sin(t * TAU), long: 25 + 1.5 * Math.cos(t * TAU + a), r: 7 });
    burn(p, fire, HOT.slice(0, 3));
    p.end(COAL);
    // Plates of the old gold disc, as a collar
    for (let i = 0; i < 9; i++) {
      const a = -160 + i * 17.5;
      p.limb(along(C, a, 27), along(C, a, i % 2 ? 33 : 37), 3.6, 0.8, GOLD);
      p.end(COAL);
    }
    for (const [r, c] of [[28.5, FLAME], [27, PALE], [25.6, WHITE], [23.8, COAL]] as Array<[number, RGBA]>) p.ball(C, r, flat(c));
    // Two discs of small feathers: the far one is narrower, because it looks ahead
    const eyes: Array<[Pt, number, number]> = [[[56, 47 + y0], 13.5, 1], [[78, 46 + y0], 13, 0.68]];
    for (const [e, r, k] of eyes) {
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * TAU;
        p.limb([e[0] + Math.cos(a) * 5 * k, e[1] + Math.sin(a) * 5], [e[0] + Math.cos(a) * r * k, e[1] + Math.sin(a) * r], 1, 1.7, flat(i % 2 ? EMBER_FUR[0] : COAL_FUR[1]));
      }
    }
    for (const [e, , k] of eyes) sunEye(p, e, 6.4 + (n % 2) * 0.5, t, k);
    p.end(COAL);
    // Brows that come down to the beak
    for (const [a, b, c] of [[[43, 33], [57, 38], [68, 46]], [[87, 32], [78, 37], [70, 46]]] as Pt[][]) {
      for (const [dy, r, col] of [[0, 3, COAL_FUR[1]], [-1.4, 1.3, FLAME]] as Array<[number, number, RGBA]>) {
        p.limb([a[0], a[1] + y0 + dy], [b[0], b[1] + y0 + dy], r * 0.5, r, flat(col));
        p.limb([b[0], b[1] + y0 + dy], [c[0], c[1] + y0 + dy], r, r * 0.8, flat(col));
      }
      p.end(COAL);
    }
    // The beak: a hook
    p.limb([69, 49 + y0], [72.5, 56 + y0], 4, 4, GOLD);
    p.limb([72.5, 56 + y0], [70.5, 65 + y0], 3.6, 0.5, GOLD);
    p.limb([67, 51 + y0], [69, 58 + y0], 1, 0.8, flat(GOLD[0]));
    p.end(COAL);
  }),

  /** Eight feathers on fire that go around, and nothing in the middle. */
  crest: drawn(4, 96, 96, FIRE[4], (p, n) => {
    const at: Pt = [48, 48];
    hoop(p, at, 27, 0, 360, () => 1.5, GOLD[0]);
    hoop(p, at, 27.3, 0, 360, () => 0.7, PALE);
    p.end(COAL);
    for (let i = 0; i < 8; i++) {
      const a = (i + n / 4) * 45;
      burn(p, [{ from: along(at, a, 36), deg: a + 16, bend: 28 + 8 * Math.sin((n / 4) * TAU + i * 0.5 * Math.PI), long: 10, r: 3.4 }], [BLOOD, FLAME, PALE]);
      p.limb(along(at, a, 28), along(at, a + 3, 35), 2.6, 4.6, EMBER_FUR);
      p.end(COAL);
      p.limb(along(at, a - 2, 21), along(at, a + 2, 35), 0.8, 0.5, flat(PALE));
    }
  }),
};

const coronaOwl: FusionArt = {
  colors: [
    { skin: '#1c0812', hair: '#45142a', primary: '#451a30', secondary: '#a02430', accent: '#ff8a1f', metal: '#ffcf4a', boot: '#ff4a2a', glow: '#ffe98a' },
    { skin: '#03161c', hair: '#0c3a48', primary: '#104454', secondary: '#0f7f86', accent: '#4fe8c0', metal: '#e8f0ff', boot: '#1fb0d8', glow: '#e4ffd8' },
  ],
  aura: [['#ff5a1f', '#ffe98a'], ['#1fc8c0', '#f0ffe0']],
  line: ['#1c0510', '#021018'],
  tones: FIRE,
  kit: owlKit,
  headAt: OWL_HEAD,
  face: [12, 80],
  palette: (c) => ({
    k: mix(hex(c.skin), hex('#000000'), 0.45), w: hex('#ffffff'), n: hex(c.glow), a: hex(c.accent), g: hex(c.metal), b: hex(c.boot),
    d: mix(hex(c.secondary), hex(c.skin), 0.28), D: mix(hex(c.secondary), hex(c.skin), 0.66), r: hex(c.boot),
  }),
  head: {
    calm: [
      '................................',
      '................................',
      '...........aaannnnaaa...........',
      '.........aannnwwwwnnnaa.........',
      '........annwwwkkkkwwwnna........',
      '......annwwkkkkkkkkkkwwnna......',
      '......nnwkkkkkkkkkkkkkkwnn......',
      '.....anwkaakkkkkkkkkkaakwna.....',
      '....anwkkkaaakkkkkkaaakkkwna....',
      '....nnwddkkaaaakkaaaakkddwnn....',
      '...anwkdddkkkaaaaaakkkdddkwna...',
      '...anwddaaannkkaakknnaaaddwna...',
      '...nwkddannwwnkkkknwwnnaddkwn...',
      '..anwkdaanwwwwnkknwwwwnaadkwna..',
      '..anwkddanwwwwnkknwwwwnaddkwna..',
      '..anwkdaannwwnnggnnwwnnaadkwna..',
      '..anwkdddannnnaggbannnnadddwna..',
      '...nwkddaaaaaadggbdaaaaaadkwn...',
      '...anwkddadadddggbdddadaddwna...',
      '...anwkDdddddDkggbkDdddddkwna...',
      '....nnwkDDDDDkkkgbkkDDDDDwnn....',
      '....anwkkkkkkkkkbkkkkkkkkwna....',
      '.....anwkkkkkkkkkkkkkkkkwna.....',
      '......nnwkkkkkkkkkkkkkkwnn......',
      '......annwwkkkkkkkkkkwwnna......',
      '........annwwwkkkkwwwnna........',
      '.........aannnwwwwnnnaa.........',
      '...........aaannnnaaa...........',
      '................................',
      '................................',
    ],
    shout: {
      15: '..anwkdaannwwnnkknnwwnnaadkwna..',
      16: '..anwkdddannnnggggnnnnadddkwna..',
      17: '...nwkddaaaaakggggbaaaaaadkwn...',
      18: '...anwkddadadkgrrrbkdadaddwna...',
      19: '...anwkDddddDgrwwwrbkddddkwna...',
      20: '....nnwkDDDDkgrwwwrbkDDDDwnn....',
      21: '....anwkkkkkkkgrrrbkkkkkkwna....',
      22: '.....anwkkkkkkkggbkkkkkkwna.....',
    },
    hurt: {
      11: '...anwdddddddkkaakkdddddddwna...',
      12: '...nwkdnnddddkkkkkkddddnndkwn...',
      13: '..anwkddannndddkkdddnnnaddkwna..',
      14: '..anwkdddaannnddddnnnaadddkwna..',
      15: '..anwkddddaaaadgbdaaaaddddkwna..',
      16: '..anwkddddddddggbdddddddddkwna..',
      17: '...nwkddddddddggbddddddddddwn...',
    },
  },
  poses: OWL_POSES,
  fx: owlFx,
};

// ------------------------------------------------------------- Night Alchemist

const NIGHT: Tones = ['#ffffff', '#d8fff0', '#4fc0b0', '#7a4aa8', '#0e1030'];
const [, MOON, TEAL, PLUM, DEEP] = tint(NIGHT);
const SILVER: Ramp = [hex('#6f7fb0'), hex('#c4d0ea'), hex('#ffffff')];
const COPPER: Ramp = [hex('#9a4a3a'), hex('#f0a05a'), hex('#ffe0a0')];
const ROBE: Ramp = [hex('#10283f'), hex('#1f5566'), hex('#4fa8a0')];
const PELT: Ramp = [hex('#38205c'), hex('#6b3f92'), hex('#a878c8')];
const DUSK: Ramp = [hex('#1d1440'), hex('#3c2468'), hex('#6b3f92')];
const IVORY: Ramp = [hex('#a898c8'), hex('#ece6fa'), hex('#ffffff')];

/** A moon with its own night: `phase` goes from 0, new, to 1, full. */
function moon(p: RigPainter, at: Pt, r: number, phase: number, lit: Ramp, shade: RGBA): void {
  p.ball(at, r, lit);
  if (phase < 0.95) for (let y = -Math.floor(r); y <= r; y++) {
    const half = Math.sqrt(Math.max(0, r * r - y * y));
    for (let x = -half; x < half * (1 - phase * 2); x++) p.px(at[0] + x, at[1] + y, shade);
  }
}

const alchemistKit = (c: Colors, lead: Kit): Kit => {
  const ink = mix(hex(c.boot), hex('#05040f'), 0.6);
  const plum = ramp(c.secondary);
  const deep: Ramp = [mix(plum[0], ink, 0.5), plum[0], plum[1]];
  const pale = ramp(c.hair);
  const robe = ramp(c.primary);
  const metal = ramp(c.metal);
  const acc = ramp(c.accent);
  const glow: Ramp = [mix(hex(c.glow), hex(c.secondary), 0.4), hex(c.glow), hex('#ffffff')];

  /** A feather with a bar across and a pale point, like those of a barn owl. */
  const feather = (p: RigPainter, from: Pt, deg: number, long: number, r: number, z: number, low: number, tone: Ramp, far = false) => {
    const t = far ? dark : (q: Ramp) => q;
    const end = along(from, deg, long * z);
    end[1] = Math.min(end[1], low);
    const bar = lerp(from, end, long > 9 ? 0.62 : 0.8);
    if (long > 9) {
      p.limb(bar, end, r * 0.82 * z, r * 0.55 * z, t(tone)); // In two: a long diagonal is slow to paint
      p.limb(bar, lerp(from, end, 0.72), r * 0.82 * z, r * 0.72 * z, t(tone === plum ? deep : plum));
    }
    p.limb(from, bar, r * z, r * 0.82 * z, t(tone));
    p.limb(lerp(from, end, 0.9), along(end, deg, 2.2 * z), r * 0.6 * z, 0.4 * z, t(pale));
    p.end(ink);
  };
  /** The mantle over an arm: it hangs, and it is a wing when the arm goes up. */
  const cape = (p: RigPainter, b: Bones, s: Pt, e: Pt, h: Pt, pose: FullPose, far: boolean) => {
    const low = b.ground[1] - 2 * b.zoom;
    for (let i = 3; i >= 0; i--) {
      const { from, deg, open } = fan(b, s, e, h, pose, i * 0.22);
      feather(p, from, deg - (far ? 0 : 6), 12 + open * 7 - i * 0.7, 3.8, b.zoom, low, i % 2 ? plum : deep, far);
    }
    for (let i = far ? -1 : 2; i >= 0; i--) {
      const { from, deg } = fan(b, s, e, h, pose, i * 0.18);
      feather(p, from, deg - (far ? 0 : 6), 6.5, 3.3, b.zoom, low, plum);
    }
  };
  /** Rings, a needle, and a moon that hangs back where the wind takes it. */
  const astrolabe = (p: RigPainter, at: Pt, z: number, a: number, turn: number) => {
    for (const s of [0, 90, 180, 270]) p.limb(along(at, a + s, 6 * z), along(at, a + s, 8.6 * z), 1.3 * z, 0.5 * z, acc);
    p.ball(at, 7.4 * z, metal);
    p.ball(at, 4.9 * z, flat(ink));
    p.end(ink);
    p.limb(along(at, turn + 90, 5 * z), along(at, turn - 90, 5 * z), 0.7 * z, 0.7 * z, acc);
    p.ball(at, 2.3 * z, glow);
    p.end(ink);
    moon(p, along(at, turn, 10.5 * z), 2.9 * z, 0.66, glow, plum[1]);
    p.end(ink);
  };

  return {
    ...lead,
    body: { ...lead.body, shoulder: 5.2 },
    behind: (p, b, pose) => {
      const z = b.zoom;
      const low = b.ground[1] - 1.5 * z;
      // The mantle down to the floor, open like a tail
      for (let i = 0; i < 4; i++) {
        const from = lerp(b.neck, b.hip, i * 0.15);
        const deg = b.turn(-137 + i * 14) - pose.wind[1] * 1.7 - pose.wind[0] * 0.9 + 8;
        feather(p, [from[0] - 3 * z, from[1] + 3 * z], deg, 33 - i * 2.2, 5, z, low, i % 2 ? plum : deep);
      }
      cape(p, b, b.shoulderF, b.elbowF, b.handF, pose, true);
    },
    over: (p, b, pose, ph) => {
      lead.over?.(p, b, pose, ph);
      const z = b.zoom;
      // The collar: down that stands up around the neck
      for (const [x, y, deg] of [[6.4, 5, -52], [-6, 5, -128], [3.6, 5.6, -72], [-2.6, 5.8, -106], [0.6, 6, -88]]) p.limb([b.neck[0] + x * 0.7 * z, b.neck[1] + (y - 2) * z], along([b.neck[0] + x * z, b.neck[1] + y * z], b.turn(deg), 3.4 * z), 2.6 * z, 0.7 * z, pale);
      p.end(ink);
      claws(p, b.elbowF, b.handF, z, 5.6, dark(metal));
      // The ears of the hood, bigger than those of any hood
      for (const [fwd, lean] of [[-6.5, 118], [6, 66]]) {
        const from = headPoint(b, pose, [1, 5], fwd, 16);
        const deg = lean - pose.spin - pose.tilt - pose.lean * 0.35;
        const tip = along(from, deg + pose.wind[0] * 0.7, 12.5 * z);
        p.limb(from, tip, 3.6 * z, 0.5 * z, robe);
        p.limb(lerp(from, tip, 0.2), lerp(from, tip, 0.7), 1.5 * z, 0.5 * z, plum);
        p.end(ink);
      }
      if (pose.prop === 'moon') {
        // The night in the palm of his hand
        const o: Pt = [b.handF[0] + 3 * z, b.handF[1] - 7.5 * z];
        hoop(p, o, 7.6 * z, 0, 360, () => 0.8 * z, acc[1], 0.34, -0.3);
        p.end(ink);
        moon(p, o, 4.6 * z, 0.62, glow, plum[1]);
        p.end(ink);
      }
    },
    front: (p, b, pose) => {
      claws(p, b.elbowN, b.handN, b.zoom, 5.2, metal);
      cape(p, b, b.shoulderN, b.elbowN, b.handN, pose, false);
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      const a = b.turn(pose.weapon);
      const on = (d: number) => along(b.handN, a, d * z);
      p.limb(on(-16), on(0), 1.2 * z, 1.2 * z, [ink, plum[0], plum[1]]);
      p.limb(on(0), on(14), 1.2 * z, 1.2 * z, [ink, plum[0], plum[1]]);
      p.limb(on(-19), on(-15), 0.5 * z, 1.7 * z, metal);
      p.limb(on(9), on(14), 1.4 * z, 2.2 * z, metal);
      p.end(ink);
      astrolabe(p, on(21), z, a, Math.atan2(pose.wind[1] + 5, -(pose.wind[0] - 9) - 0.2) / RAD + 180);
    },
  };
};

const ALCHEMIST_POSES: Book = {
  // The staff behind, away from the mask, and the moon in front
  stand: { hip: [0, 0], lean: 3, tilt: -2, footN: [-8, 0], footF: [7, 0], handN: [-15, 3], handF: [13, 3], weapon: 120, prop: 'moon', wind: [9, -5] },
  crouch: { hip: [-1, 10], lean: 16, footN: [-9, 0], footF: [9, 0], handN: [-12, 4], handF: [13, 2], weapon: 112, prop: 'moon' },
  jump_top: { hip: [0, -1], lean: 10, footN: [-5, 9], footF: [7, 12], handN: [-14, -3], handF: [13, -4], weapon: 118, wind: [8, 2] },
  jump_fall: { hip: [0, 0], lean: 4, footN: [-7, 4], footF: [6, 7], handN: [-14, -8], handF: [13, -8], weapon: 120, wind: [5, 10] },
  dash: { hip: [3, 2], lean: 34, tilt: -8, footN: [-14, 4], footF: [8, 0], handN: [-14, 4], handF: [8, 6], weapon: 160, wind: [15, 3] },
  block: { hip: [-2, 2], lean: -3, footN: [-10, 0], footF: [6, 0], handN: [12, 0], handF: [12, -7], weapon: 84, tilt: -4 },
  // A claw, and then the foot of the staff
  light_c: { hip: [6, 2], lean: 20, tilt: -8, footF: [14, 0], footN: [-9, 0], handN: [-14, 1], handF: [18, -3], weapon: 128, wind: [14, 0], arcs: [{ at: [14, 31], r: 16, from: 96, to: -52, thick: 5 }] },
  light2_c: { hip: [6, 2], lean: 14, footF: [13, 0], footN: [-9, 0], handN: [13, 2], handF: [-3, 6], weapon: 196, face: 'shout', wind: [12, 2], arcs: [{ at: [12, 24], r: 21, from: -70, to: 60, thick: 5 }] },
  low_c: { hip: [-1, 11], lean: 30, tilt: -14, footF: [12, 0], footN: [-9, 0], handN: [13, 12], handF: [4, 9], weapon: -14, wind: [9, 4], arcs: [{ at: [12, 5], r: 29, from: 200, to: 350, thick: 5, flat: 0.24 }] },
  heavy_a: { hip: [-4, 1], lean: -16, tilt: 4, footN: [-10, 0], footF: [8, 0], handN: [-15, -8], handF: [11, -9], weapon: 134, face: 'shout', wind: [4, -9] },
  // The astrolabe comes down with the whole sky
  heavy_c: { hip: [7, 5], lean: 34, tilt: -16, footF: [16, 0], footN: [-12, 0], handN: [15, 3], handF: [-10, -4], weapon: -12, face: 'shout', wind: [15, 3], arcs: [{ at: [6, 28], r: 40, from: 134, to: -24, thick: 10 }, { at: [6, 28], r: 29, from: 116, to: -24, thick: 3, color: '#f0a05a' }] },
  sweep_a: { hip: [-4, 11], lean: 10, footN: [-10, 0], footF: [5, 0], handN: [-14, 4], handF: [9, 4], weapon: 176 },
  sweep_c: { hip: [2, 12], lean: 30, tilt: -14, footF: [14, 0], footN: [-11, 0], handN: [14, 11], handF: [-13, 2], weapon: -8, face: 'shout', wind: [10, 8], arcs: [{ at: [3, 5], r: 42, from: 195, to: 352, thick: 9, flat: 0.22 }] },
  air_light_c: { hip: [2, -1], lean: 20, footN: [-9, 8], footF: [3, 11], handN: [-20, -4], handF: [16, 7], weapon: 134, wind: [8, 7], arcs: [{ at: [12, 26], r: 16, from: 80, to: -76, thick: 5 }] },
  air_heavy_c: { hip: [2, 0], lean: 36, tilt: -10, footN: [-9, 9], footF: [2, 12], handN: [13, 9], handF: [-12, -9], weapon: -48, face: 'shout', wind: [8, 12], arcs: [{ at: [4, 24], r: 37, from: 110, to: -62, thick: 10 }] },
  // Moon in Orbit: he lets it go from the open hand
  special_a: { hip: [-3, 2], lean: -10, footN: [-10, 0], footF: [7, 0], handN: [-12, 2], handF: [-2, -3], weapon: 114, prop: 'moon', wind: [2, -6] },
  special_c: { hip: [5, 2], lean: 22, tilt: -8, footF: [14, 0], footN: [-10, 0], handN: [-20, -2], handF: [18, -2], weapon: 136, face: 'shout', wind: [16, 1], arcs: [{ at: [16, 32], r: 15, from: 170, to: -60, thick: 5 }] },
  // Noon Falls Down: the staff calls, the claw brings it down
  skill_a: { hip: [0, -1], lean: -8, tilt: -10, footN: [-7, 0], footF: [7, 0], handN: [-7, -14], handF: [11, -13], weapon: 96, wind: [4, -12] },
  skill_c: { hip: [3, 6], lean: 26, tilt: -10, footN: [-11, 0], footF: [12, 0], handN: [-20, -5], handF: [16, 11], weapon: 118, face: 'shout', wind: [5, -14], arcs: [{ at: [10, 26], r: 26, from: 96, to: -46, thick: 7 }] },
  sky_a: { hip: [0, -4], lean: -12, footN: [-4, 9], footF: [5, 12], handN: [-13, -10], handF: [11, -13], weapon: 112, prop: 'moon', wind: [3, -13] },
  sky_c: { hip: [2, -1], lean: 40, tilt: -14, footN: [-12, 10], footF: [-3, 14], handN: [13, 11], handF: [-13, -8], weapon: -58, face: 'shout', wind: [8, 15], arcs: [{ at: [6, 20], r: 36, from: 120, to: -78, thick: 11 }] },
  hit_a: { hip: [-3, 1], lean: -18, tilt: -16, footN: [-9, 0], footF: [8, 0], handN: [-14, 1], handF: [9, -5], weapon: 134, face: 'hurt', wind: [-4, -2] },
  hit_b: { hip: [-6, 3], lean: 26, tilt: 14, footN: [-11, 0], footF: [7, 0], handN: [-9, 11], handF: [13, 5], weapon: 150, face: 'hurt', wind: [-5, 4] },
  down: { hip: [5, 9], spin: -90, lean: 0, footN: [7, -10], footF: [3, -9], handN: [-6, 9], handF: [6, 9], weapon: -84, face: 'hurt', wind: [2, 4] },
  power_b: { hip: [0, -5], lean: -6, tilt: -12, footN: [-5, 5], footF: [6, 7], handN: [-15, -9], handF: [15, -10], weapon: 104, prop: 'moon', face: 'shout', wind: [1, -17] },
  // Every Eclipse at Once: closed like a cocoon, then he throws from each side
  super_a: { hip: [-2, 5], lean: 16, tilt: 14, footN: [-10, 0], footF: [8, 0], handN: [12, 6], handF: [-8, 3], weapon: 62, wind: [2, -12] },
  super_b: { hip: [4, 0], lean: 14, tilt: -6, footF: [13, 0], footN: [-10, 0], handN: [-20, -5], handF: [18, -8], weapon: 128, prop: 'moon', face: 'shout', wind: [15, -3] },
  super_c: { hip: [6, 3], lean: 24, tilt: -12, footF: [15, 0], footN: [-11, 0], handN: [15, -4], handF: [-12, -6], weapon: 18, face: 'shout', wind: [16, 2] },
  super_d: { hip: [8, 6], lean: 38, tilt: -22, footF: [17, 0], footN: [-13, 0], handN: [14, 2], handF: [18, -6], weapon: 8, face: 'shout', wind: [18, 5], arcs: [{ at: [8, 30], r: 41, from: 168, to: -30, thick: 12 }] },
  win_b: { hip: [0, -5], lean: -4, tilt: -8, footN: [-4, 5], footF: [5, 7], handN: [-18, -5], handF: [12, -8], weapon: 112, prop: 'moon', wind: [6, -11] },
};

const alchemistFx: FusionArt['fx'] = {
  /** A cut with the shape of the moon, marked like the rim of an astrolabe, and the feathers it leaves. */
  edge: drawn(5, 64, 64, NIGHT[4], (p, n) => {
    const [a0, a1] = [[104, 30], [108, -58], [98, -64], [60, -66], [10, -66]][n];
    const thin = [0.8, 1, 0.8, 0.5, 0.3][n];
    const at: Pt = [23, 32];
    const swell = (w: number) => (t: number) => Math.max(0.5, w * thin * Math.pow(Math.sin(Math.PI * Math.min(0.98, t * 0.94 + 0.04)), 0.8));
    for (const [r, w, c] of [[24.5, 6, PLUM], [25.5, 4.6, TEAL], [26.4, 3.3, MOON], [27.4, 1.9, WHITE]] as Array<[number, number, RGBA]>) hoop(p, at, r, a0, a1, swell(w), c);
    p.end(DEEP);
    if (n > 0 && n < 4) for (let i = 0; i < 9; i++) {
      const a = 80 - i * 17;
      if (a < a0 && a > a1) p.ball(along(at, a, 16), i % 2 ? 0.6 : 1.3, flat(COPPER[1]));
    }
    p.end(DEEP);
    for (let i = 0; n > 1 && i < 3; i++) {
      const from: Pt = [[44, 15], [22, 26], [38, 40]][i].map((v, k) => v + (k ? n * 2.6 - 6 : n * 1.4)) as Pt;
      quill(p, from, [-20, -80, -150][i] + n * 24 * (i - 1 || 1), 8, 2.8, PELT, flat(IVORY[1]));
    }
  }),

  /** Moon in Orbit: it spins inside its own hoop, with a smaller one that chases it. */
  echo: drawn(4, 38, 38, NIGHT[4], (p, n) => {
    const at: Pt = [19, 19];
    const a = n * 90 + 40;
    const slope = [-0.5, 0.15, 0.5, -0.15][n];
    const small: Pt = [at[0] + Math.cos(a * RAD) * 13.5, at[1] - Math.sin(a * RAD) * 5 + Math.cos(a * RAD) * 13.5 * slope];
    const half = (from: number) => {
      hoop(p, at, 13.5, from, from + 180, () => 1.1, COPPER[1], 0.36, slope);
      p.end(DEEP);
    };
    half(0);
    p.ball(at, 8.4, [TEAL, MOON, WHITE]);
    // The night on its face turns with it
    for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) {
      if (x * x + y * y < 70 && Math.hypot(x + Math.cos(a * RAD) * 6, y - Math.sin(a * RAD) * 6) > 8.6) p.px(at[0] + x, at[1] + y, PLUM);
    }
    for (const d of [150, 215]) p.ball(along(at, a + d, 4), 1.2, flat(TEAL));
    p.end(DEEP);
    half(180);
    p.ball(small, 2.8, IVORY);
    p.end(DEEP);
  }),

  /** Noon Falls Down: an engraved sun, with the point first. */
  second: drawn(4, 36, 50, NIGHT[4], (p, n) => {
    const t = n / 4;
    const at: Pt = [18, 31];
    burn(p, [[-6, 17, 104], [6, 17, 76], [0, 24, 90]].map(([x, long, deg], i) => ({ from: [18 + x, 27] as Pt, deg, bend: 20 * Math.sin(t * TAU + i * 2.1), long: long - 1.5 + 2 * Math.cos(t * TAU + i * 2), r: 4.6 })), [PLUM, COPPER[1], COPPER[2]]);
    p.end(DEEP);
    for (let i = 0; i < 10; i++) {
      const a = i * 36 - 90;
      const long = i === 0 ? 14 : Math.sin(a * RAD) > 0.5 ? 0 : i % 2 ? 11.4 : 12.6;
      if (long) p.limb(along(at, a, 7), along(at, a, long + (i === 0 ? n % 2 : 0)), i ? 2 : 3.4, 0.5, COPPER);
    }
    p.end(DEEP);
    p.ball(at, 8.4, COPPER);
    p.ball(at, 6.2, [COPPER[1], COPPER[2], WHITE]);
    // The needle of noon goes around the dial
    p.limb(at, along(at, 90 - n * 90, 4.6), 0.8, 0.5, flat(PLUM));
    for (let i = 0; i < 4; i++) p.px(...along(at, i * 90 + 45, 5), COPPER[0]);
    p.ball(at, 1.4, flat(PLUM));
    p.end(DEEP);
  }),

  /** An eclipse that flies: the black disc in front, and the corona combed back. */
  best: drawn(4, 50, 38, NIGHT[4], (p, n) => {
    const t = n / 4;
    const at: Pt = [34, 19];
    burn(p, [[96, 10], [128, 16], [158, 20], [180, 23], [202, 20], [232, 16], [264, 10], [62, 6.4], [28, 5.4], [-6, 6.4], [-40, 5.4], [-72, 6.4]].map(([a, long], i) => ({
      from: along(at, a, i > 6 ? 8 : 6), deg: a + (wrap(180 - a + 180, 360) - 180) * (i > 6 ? 0.3 : 0.75), bend: 16 * Math.sin(t * TAU + i * 2.2), long: long + (i > 6 ? 0.8 : 2) * Math.sin(t * TAU + i * 1.9), r: i > 6 ? 3 : 4,
    })), [PLUM, TEAL, MOON]);
    for (const [r, c] of [[10.2, TEAL], [9.4, WHITE], [8.4, DEEP]] as Array<[number, RGBA]>) p.ball(at, r, flat(c));
    // One point of light gets past the edge
    const spark = along(at, 40, 8);
    const far = n % 2 ? 4.6 : 3.2;
    p.limb([spark[0] - far, spark[1]], [spark[0] + far, spark[1]], 0.6, 0.6, flat(WHITE));
    p.limb([spark[0], spark[1] - far], [spark[0], spark[1] + far], 0.6, 0.6, flat(WHITE));
    p.ball(spark, 2.1, flat(WHITE));
  }),

  /** The one who keeps the night: mask, mantle, and the astrolabe in the claw. */
  avatar: drawn(4, 120, 110, NIGHT[4], (p, n) => {
    const y0 = [0, 0.6, 1, 0.6][n];
    const v = (x: number, y: number): Pt => [x, y + y0];
    // The mantle, from the edges to the middle
    for (let r = 2; r >= 0; r--) for (let i = 0; i < 8; i++) {
      const x = 14 + i * 10.4 + (r % 2) * 4;
      quill(p, v(x, 71 + r * 9 + (r ? 0 : 1) * Math.pow(Math.max(0, 50 - x) / 13, 2)), -90 - (50 - x) * 0.3, 14 - r, 6.4, (i + r) % 2 ? PELT : DUSK, flat(r ? IVORY[1] : IVORY[0]));
    }
    // The arm that holds the sky up
    p.limb(v(76, 84), v(97, 78), 9, 7, ROBE);
    p.limb(v(97, 78), v(99, 62), 7, 5, ROBE);
    p.end(DEEP);
    p.limb(v(94, 65), v(104, 65), 2, 2, COPPER);
    p.end(DEEP);
    for (let i = 0; i < 4; i++) quill(p, v(70 + i * 9, 76 - i * 0.6), -98 + i * 7, 17 - i, 5.4, i % 2 ? PELT : DUSK, flat(IVORY[1]));
    // The hood, with two ears of feathers
    for (const [x, y, deg, long] of [[27, 32, 112, 29], [70, 31, 66, 27]]) {
      p.limb(v(x, y), along(v(x, y), deg, long * 0.6), 9, 5, ROBE);
      p.limb(along(v(x, y), deg, long * 0.6), along(v(x, y), deg + (deg > 90 ? -16 : 14), long), 5, 0.6, ROBE);
      p.limb(along(v(x, y), deg, 3), along(v(x, y), deg, long * 0.66), 3, 1, flat(PELT[1]));
      p.end(DEEP);
    }
    p.limb(v(44, 46), v(54, 46), 29, 28, ROBE);
    p.limb(v(34, 64), v(40, 74), 12, 12, ROBE);
    p.end(DEEP);
    for (const a of [150, 168, 186, 204]) p.limb(along(v(48, 47), a, 26), along(v(48, 47), a + 9, 21), 1, 0.5, flat(ROBE[0]));
    // The beard, under the mask
    for (const [x, y, deg, long] of [[38, 64, -112, 15], [74, 64, -72, 14], [45, 67, -102, 24], [68, 67, -80, 23], [52, 69, -94, 31], [61, 69, -86, 31]]) {
      const mid = along(v(x, y), deg, long * 0.55);
      p.limb(v(x, y), mid, 6, 4.6, IVORY);
      p.limb(mid, along(mid, deg + (deg < -90 ? 24 : -24), long * 0.5), 4.6, 0.6, IVORY);
      p.end(PLUM);
    }
    // The mask: two big discs of feathers in a rim of silver, and the copper beak
    const eyes: Array<[Pt, number]> = [[v(45, 48), 1], [v(70, 47), 0.78]];
    const oval = (e: Pt, r: number, k: number, c: Ramp) => {
      for (let y = -r; y <= r; y++) {
        const half = Math.sqrt(Math.max(0, r * r - y * y)) * k;
        for (let x = -half; x <= half; x++) p.px(e[0] + x, e[1] + y, c[y < -r * 0.45 ? 2 : y > r * 0.5 ? 0 : 1]);
      }
    };
    for (const [e, k] of eyes) oval(e, 17, k, SILVER);
    p.end(DEEP);
    for (const [e, k] of eyes) {
      oval(e, 14.6, k, IVORY);
      for (let i = 0; i < 16; i++) {
        const a = ((i + 0.5) / 16) * TAU;
        p.limb([e[0] + Math.cos(a) * 9 * k, e[1] + Math.sin(a) * 9], [e[0] + Math.cos(a) * 13.4 * k, e[1] + Math.sin(a) * 13.4], 0.6, 0.6, flat(IVORY[0]));
      }
      oval(e, 9.4, k, flat(DEEP));
      oval(e, 7.6, k, flat(TEAL));
      oval(e, 6, k, flat(MOON));
      // The pupil is a new moon, and its light moves
      oval([e[0] + 1.5 * k, e[1]], 3.8, k, flat(DEEP));
      p.ball([e[0] + [2.4, 3, 2.4, 1.8][n] * k, e[1] - [2, 1.4, 1, 1.4][n]], 1.4, flat(WHITE));
    }
    p.end(DEEP);
    for (const [a, b] of [[v(28, 32), v(57, 43)], [v(84, 31), v(61, 43)]]) {
      p.limb(a, b, 1.2, 3.8, SILVER);
      p.end(DEEP);
    }
    p.limb(v(59, 42), v(63, 56), 4.6, 5, COPPER);
    p.limb(v(63, 56), v(61, 70), 4.6, 0.6, COPPER);
    p.limb(v(57, 47), v(60, 60), 1, 0.8, flat(COPPER[0]));
    p.end(DEEP);
    // The astrolabe, and the moon that never stops
    const O = v(99, 38);
    const a = n * 90 + 20;
    const orbit: Pt = [O[0] + Math.cos(a * RAD) * 13.6, O[1] - Math.sin(a * RAD) * 7 - Math.cos(a * RAD) * 5];
    const satellite = () => {
      moon(p, orbit, 4.4, 0.7, [TEAL, MOON, WHITE], PLUM);
      p.end(DEEP);
    };
    if (Math.sin(a * RAD) > 0) satellite();
    for (let i = 0; i < 12; i++) p.limb(along(O, i * 30, 12.5), along(O, i * 30, i % 3 ? 15 : 17.4), i % 3 ? 0.9 : 1.9, 0.5, i % 3 ? SILVER : COPPER);
    hoop(p, O, 12, 0, 360, () => 1.9, SILVER[1]);
    hoop(p, O, 12.6, 30, 160, () => 0.8, SILVER[2]);
    hoop(p, O, 11.4, 190, 330, () => 0.8, SILVER[0]);
    p.end(DEEP);
    p.limb(along(O, 60 + n * 15 - 180, 10), along(O, 60 + n * 15, 10), 0.9, 0.9, flat(COPPER[1]));
    p.end(DEEP);
    p.ball(O, 4.6, [TEAL, MOON, WHITE]);
    p.end(DEEP);
    if (Math.sin(a * RAD) <= 0) satellite();
    // Claws around its foot
    for (const [x, y, tx, ty] of [[93, 60, 90, 51], [98, 59, 98, 50], [103, 60, 106, 51]]) {
      p.limb(v(x, y), v((x + tx) / 2 + (tx - x) * 0.4, (y + ty) / 2), 3, 2.4, DUSK);
      p.limb(v((x + tx) / 2 + (tx - x) * 0.4, (y + ty) / 2), v(tx * 0.8 + 98 * 0.2, ty - 2), 2.2, 0.5, SILVER);
      p.end(DEEP);
    }
  }),

  /** The rim of the great astrolabe: the moons of a month go around it. */
  crest: drawn(4, 96, 96, NIGHT[4], (p, n) => {
    const at: Pt = [48, 48];
    hoop(p, at, 38, 0, 360, () => 1.2, SILVER[1]);
    for (let i = 0; i < 24; i++) p.limb(along(at, i * 15, 34), along(at, i * 15, i % 2 ? 35.4 : 31), 0.6, 0.6, flat(i % 2 ? TEAL : COPPER[1]));
    // A smaller ring, out of the middle, that rolls inside
    hoop(p, along(at, n * 90 + 45, 6), 24, 0, 360, () => 0.9, COPPER[1]);
    p.end(DEEP);
    for (let i = 0; i < 4; i++) {
      const a = 90 - (i + n / 4) * 90;
      const light = (1 - Math.cos(((i + n / 4) / 4) * TAU)) / 2;
      moon(p, along(at, a, 38), 6.4, 0.15 + light * 0.85, [TEAL, MOON, WHITE], PLUM);
      p.end(DEEP);
    }
  }),
};

const nightAlchemist: FusionArt = {
  colors: [
    { skin: '#7d6a9a', hair: '#ece6fa', primary: '#1f5566', secondary: '#6b3f92', accent: '#f0a05a', metal: '#c4d0ea', boot: '#2c2140', glow: '#d8fff0' },
    { skin: '#a8705c', hair: '#fff2d8', primary: '#7a1f48', secondary: '#c08a50', accent: '#ff7f8f', metal: '#f4d068', boot: '#3a1226', glow: '#ffe4f0' },
  ],
  aura: [['#7a4aa8', '#d8fff0'], ['#d0406a', '#ffe9b8']],
  line: ['#0e1030', '#2a0818'],
  tones: NIGHT,
  kit: alchemistKit,
  headAt: [1, 5],
  face: [4, 22],
  palette: (c) => ({ q: ramp(c.primary)[2], f: hex(c.hair), F: ramp(c.hair)[0], b: hex(c.accent), B: ramp(c.accent)[0], k: hex(c.boot), g: hex(c.accent), v: hex(c.secondary) }),
  head: {
    calm: [
      'q..................q..',
      'qq................qq..',
      'qvp..............qvP..',
      '.qvp..qqqqqqqq..qvpP..',
      '.qvpqqqppppppqqqpvP...',
      '..qvppppnppnppppvpP...',
      '..ppmmmmnpppnmmmmpP...',
      '.pqpmffffnmmnffffmP...',
      '.pqmfkkkmmfnfmkkkfmP..',
      'ppqmfkgggmmnmkggkfmP..',
      'pPpmfkgkkgkbkgkgkfm...',
      'pPpmfkgkkgkbkgkgkfm...',
      'pPpmfkggggkbkgggkfm...',
      '.PpmFFkkkkbbbkkkFFm...',
      '.PPpMFFFFFbbBFFFFM....',
      '..PPPMMFFFbbBFFMM.....',
      '..PPPiHMMMMbBMMMi.....',
      '...PPhihHHHBHHihhi....',
      '...PPhhihhHHhihhih....',
      '....Hhhihhhihhih......',
      '.....Hhhihhihhh.......',
      '......Hhhhihhh........',
      '.......HhhihH.........',
      '.........HhH..........',
    ],
    shout: {
      9: 'ppqmfkwwwmmnmkwwkfmP..',
      10: 'pPpmfkgkkgkbkgkgkfm...',
      13: '.PpmFFkkkbbbbkkkFFm...',
      14: '.PPpMFFFFbbbBFFFFM....',
      15: '..PPPMMFFkbBkFFMM.....',
      16: '..PPPiHMkkrBrkMMi.....',
      17: '...PPhihHkrrrkihhi....',
      18: '...PPhhihhkkkhhhih....',
    },
    hurt: {
      9: 'ppqmfkkkkkkmkkkkkfmP..',
      10: 'pPpmfkkkkkkbkkkkkfm...',
      11: 'pPpmfkgkkgkbkgkgkfm...',
      12: 'pPpmfkkggkkbkkgkkfm...',
    },
  },
  poses: ALCHEMIST_POSES,
  fx: alchemistFx,
};

export const solis: [FusionArt, FusionArt] = [coronaOwl, nightAlchemist];
