// ============================================================================
// The two fusions of Umbra, the king of the clocks.
//
// The Hour That Hunts (inverse first): the spider of clock hands, now of cold
// steel. Behind its dial burns a violet flame, every blow has the ghost of the
// blow of a second ago, and a second skull comes out of its head.
//
// Clock With a Pulse (awakened first): the timekeeper hangs from four legs of
// brass that he grew on his back. He has a heart now, behind the glass of a
// dial in his chest, and fangs in the mask to feed it.
// ============================================================================

import { clamp, TAU, wrap, type FusionArt, type FxArt } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hex, mix, type RGBA } from '../pixels';
import { RigPainter, type Bones, type FullPose, type Pt, type Ramp } from '../rig';

// ------------------------------------------------------------------ tools

const flat = (c: RGBA): Ramp => [c, c, c];
const tone = (color: string, shade: string, k: number, sun = 0.5): Ramp => [mix(hex(color), hex(shade), k), hex(color), mix(hex(color), hex('#fffbf0'), sun)];
const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;
const add = (a: Pt, x: number, y: number): Pt => [a[0] + x, a[1] + y];

/** A line of one pixel, as wide as the zoom. */
function thread(p: RigPainter, a: Pt, b: Pt, z: number, c: RGBA): void {
  const n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])));
  for (let i = 0; i <= n; i++) {
    const [x, y] = lerp(a, b, i / (n || 1));
    for (let k = 0; k < z; k++) for (let j = 0; j < z; j++) p.px(x + k, y + j, c);
  }
}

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

/** The hand of a clock: a bar that opens like a leaf near its point. */
function clockHand(p: RigPainter, a: Pt, b: Pt, z: number, thin: number, leaf: number, c: Ramp, line?: RGBA, at = 0.66): void {
  p.limb(a, lerp(a, b, at - 0.12), thin * z, thin * 0.8 * z, c);
  p.limb(lerp(a, b, at - 0.12), lerp(a, b, at), thin * 0.8 * z, leaf * z, c);
  p.limb(lerp(a, b, at), b, leaf * z, 0.35 * z, c);
  p.end(line);
}

/** The same hand a second ago: only its edge is left, and the dark inside. */
function ghostHand(p: RigPainter, a: Pt, b: Pt, z: number, leaf: number, c: Ramp, at = 0.62): void {
  p.limb(a, lerp(a, b, at - 0.14), 1.5 * z, 1.2 * z, flat(c[1]));
  p.limb(lerp(a, b, at - 0.14), lerp(a, b, at), 1.2 * z, leaf * z, flat(c[2]));
  p.limb(lerp(a, b, at), b, leaf * z, 0.6 * z, flat(c[2]));
  p.limb(lerp(a, b, at - 0.08), lerp(a, b, at), 0.6 * z, (leaf - 1.2) * z, flat(c[0]));
  p.limb(lerp(a, b, at), lerp(a, b, 0.9), (leaf - 1.2) * z, 0.4 * z, flat(c[0]));
  p.end(c[0]);
}

function pivot(p: RigPainter, at: Pt, r: number, c: Ramp, hole: RGBA, line?: RGBA): void {
  p.ball(at, r, c);
  p.ball(at, r * 0.45, flat(hole));
  p.end(line);
}

/** A tongue of fire that bends as it rises. */
function tongue(p: RigPainter, at: Pt, deg: number, long: number, r: number, bend: number, c: RGBA): void {
  const mid = along(at, deg, long * 0.5);
  p.limb(at, mid, r, r * 0.72, flat(c));
  p.limb(mid, along(mid, deg + bend, long * 0.55), r * 0.72, 0.4, flat(c));
}

function gear(p: RigPainter, at: Pt, r: number, teeth: number, turn: number, long: number, wide: number, c: Ramp): void {
  for (let i = 0; i < teeth; i++) p.limb(along(at, (i * 360) / teeth + turn, r - 1), along(at, (i * 360) / teeth + turn, r + long), wide, wide * 0.75, c);
  p.ball(at, r, c);
}

/** A heart, as big as `r`, leaning a bit as the real ones do. */
function heart(p: RigPainter, at: Pt, r: number, c: Ramp): void {
  p.ball(add(at, -r * 0.42, -r * 0.3), r * 0.56, flat(c[1]));
  p.ball(add(at, r * 0.42, -r * 0.3), r * 0.56, flat(c[1]));
  patch(p, [add(at, -r * 0.94, -r * 0.1), add(at, r * 0.94, -r * 0.1), add(at, r * 0.1, r)], c[1]);
  p.limb(add(at, -r * 0.7, 0), add(at, 0, r * 0.7), r * 0.2, r * 0.14, flat(c[0]));
  p.ball(add(at, r * 0.42, -r * 0.4), r * 0.26, flat(c[2]));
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

// ------------------------------------------------- 1. The Hour That Hunts

interface Cold {
  steel: Ramp;
  iron: Ramp;
  bone: Ramp;
  /** Deep, middle and bright: the fire and all the ghosts. */
  soul: Ramp;
  pink: RGBA;
  ink: RGBA;
  eye: RGBA;
}

const coldOf = (c: Colors): Cold => ({
  steel: tone(c.metal, c.secondary, 0.48),
  iron: tone(c.boot, c.secondary, 0.45, 0.35),
  bone: tone(c.skin, c.boot, 0.42),
  soul: [mix(hex(c.hair), hex(c.secondary), 0.62), hex(c.hair), hex(c.glow)],
  pink: mix(hex(c.glow), hex('#ffffff'), 0.62),
  ink: mix(hex(c.secondary), hex('#000000'), 0.4),
  eye: hex(c.accent),
});

/** Where the belly is, as in the body that commands. */
function bellyOf(b: Bones, pose: FullPose): Pt {
  const z = b.zoom;
  const lift = clamp(-pose.wind[1] * 0.5, -6, 8);
  const at = along(along(b.hip, b.turn(180), (Math.abs(pose.spin) > 60 ? -16 : 16) * z), b.turn(90), (12 + lift) * z);
  return [at[0], Math.max(19.5 * z, Math.min(b.ground[1] - 16.5 * z, at[1]))];
}

function huntKit(c: Colors, lead: Kit): Kit {
  const m = coldOf(c);
  return {
    ...lead,
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const at = bellyOf(b, pose);
      const blow = clamp(pose.wind[0], -6, 14) * 1.6;
      // The fire leans with the wind, and never leaves the frame
      for (const [k, col, r] of [[1, m.soul[1], 8], [0.74, m.soul[2], 5.6], [0.46, m.pink, 3.4]] as Array<[number, RGBA, number]>) {
        for (let i = 0; i < 6; i++) {
          if (r < 4 && i % 5 === 0) continue;
          const deg = 40 + i * 30 + Math.sin(ph * 1.9 + i * 2.1) * 6;
          const root = along(at, deg, 10 * z);
          const long = [21, 30, 34, 29, 22, 16][i] * k + Math.sin(ph * 2.3 + i * 1.7) * 2.4;
          tongue(p, root, clamp(deg, 40, 165) * 0.62 + 38 + blow, Math.min(long * z, root[1] - 5 * z), r * z, (i % 2 ? 26 : -22) + blow * 0.5, col);
        }
        p.end(m.ink);
      }
      lead.behind?.(p, b, pose, ph);
      // The dial is a window: the fire is seen inside
      p.ball(at, 11.6 * z, flat(m.ink));
      for (const [k, col] of [[1, m.soul[0]], [0.72, m.soul[1]], [0.4, m.soul[2]]] as Array<[number, RGBA]>) {
        for (const [x, up] of [[-5, 9], [0, 15], [5, 11]]) p.limb(add(at, x * k * z, 8 * z), add(at, (x * 0.7 + Math.sin(ph * 2 + x) * 2) * z, (8 - up * k) * z), 4.2 * k * z, 0.6 * z, flat(col));
      }
      for (let i = 0; i < 12; i++) thread(p, along(at, i * 30, 10.8 * z), along(at, i * 30, (i % 3 ? 9.6 : 7.6) * z), z, i % 3 ? m.soul[2] : m.bone[2]);
      p.end(m.steel[0]);
      clockHand(p, at, along(at, 62 - ph * 40, 10 * z), z, 0.8, 1.7, flat(m.bone[2]), m.ink);
      clockHand(p, at, along(at, 170 - ph * 14, 7.4 * z), z, 0.9, 1.9, flat(m.bone[2]), m.ink);
      p.ball(at, 2 * z, flat(m.eye));
      p.end(m.ink);
      // Legs of a second ago, between those of now
      if (Math.abs(pose.spin) < 60 && pose.prop !== 'fold' && Math.min(pose.footN[1], pose.footF[1]) < 2) {
        for (const [i, [kx, up, fx]] of [[-9, 0, -25], [17, 25, 27]].entries()) {
          const knee = add(b.hip, (kx + Math.sin(ph + i * 2)) * z, -up * z);
          if (i) ghostHand(p, b.hip, knee, z, 2.6, m.soul);
          ghostHand(p, knee, [Math.max(4 * z, b.hip[0] + fx * z), b.ground[1] - (3 + Math.max(0, Math.sin(ph + i * 3)) * 4) * z], z, 3.2, m.soul, 0.5);
        }
      }
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      lead.over?.(p, b, pose, ph);
      // The arm of a second ago: higher, and still on its way
      const long = Math.hypot(b.handN[0] - b.shoulderN[0], b.handN[1] - b.shoulderN[1]);
      const keep = (q: Pt): Pt => [clamp(q[0], 5 * z, 111 * z), Math.max(5 * z, q[1])];
      const late = keep(along(b.shoulderN, angle(b.shoulderN, b.handN) + 33, long));
      p.limb(b.shoulderN, late, 1.6 * z, 1.4 * z, flat(m.soul[1]));
      p.end(m.soul[0]);
      ghostHand(p, late, keep(along(late, angle(b.shoulderN, late) + (pose.prop === 'far' ? ARCHED : pose.weapon) * 0.7, 23 * z)), z, 4, m.soul);
      pivot(p, late, 2.6 * z, flat(m.soul[2]), m.soul[0], m.soul[0]);
    },
  };
}

// w W bone   q h Q j ghost, from the deepest   g G eyes   v V hood   n m M steel
const HUNT_HEAD = [
  '.......n........................',
  '.......n......n.....qqqqqqq.....',
  '...n...nm.....n...qqjjjjjjjqq...',
  '...nm..nmm...nmm.qjjjjjjjjjjjq..',
  '....nm.nmm...nmmqjjjQQQQQQjjjjq.',
  '....nmmnmmm.nmmqjjjjjjjjjjjQjjq.',
  '.....nmmmmmmmmmqjQQQQQQQQQQQQjjq',
  '.....MMMmmmmmgmqjQQQQQQQQQQQQQjq',
  '.......MMMMMMMMqjQQQQQQQQQQQQQjq',
  '...VVwwwwwwwwwkqjQkkkkQQQkkkkQjq',
  '..Vvwwwwwwwwwwkqjkkkkkkhkkkkkkjq',
  '.VvwwwwwwwwwwwkqhkkgggkQkgggkkjq',
  '.VvwwwwwwwwwwwkqhkkkggkQkggkkkq.',
  '.VvwwkkkkkwwwwkqhhkkkkQQQkkkkQq.',
  'VvwwkkkkkkkwwwwkqhhhhQkkQQQQQQq.',
  'VvwwkkgggkkwwwwkqhhhQkkkkQQQQq..',
  'VvwwkgggGkkwkwwkqqhhhkQQkQQQqq..',
  'VvWwkkGGkkwkkwwwkqhhhQQQQQQQq...',
  'VvWwwkkkkwwkkwwwkqhjkjkjkjkhq...',
  'VvWWwwwwwwwwwwwwkkqkkkkkkkkhq...',
  '.VvWWkwwwwwwwwkkvkqkkkkkkkkhq...',
  '.VvWWkkkkkkkkkkkvkqkkkkkkkkhq...',
  '..VvWwkwkwkwkwkvvvqkkkkkkkhq....',
  '..VvWwkkkkkkkkkvv.qkkkkkkkhq....',
  '...VvWkwkwkwkwkv..qhkjkjkjQq....',
  '...VvWWwwwwwwkvv..qhhkkkkhQq....',
  '....VVWWwwwwkkv....qQQQQQQq.....',
  '......VVWwkkvv......qqqqqq......',
  '........VVVV....................',
];

const HUNT: FusionArt['tones'] = ['#fbeeff', '#dd8bff', '#9333ea', '#4b5590', '#0e0b2a'];
const ARCHED = -78;

// ------------------------------------------------- 2. Clock With a Pulse

interface Warm {
  brass: Ramp;
  coat: Ramp;
  night: Ramp;
  blood: Ramp;
  glass: RGBA;
  ink: RGBA;
}

const warmOf = (c: Colors): Warm => ({
  brass: tone(c.metal, c.secondary, 0.5),
  coat: tone(c.primary, c.secondary, 0.55, 0.26),
  night: tone(c.secondary, '#000000', 0.4, 0.14),
  blood: tone(c.accent, c.secondary, 0.5),
  glass: hex(c.glow),
  ink: mix(hex(c.secondary), hex('#000000'), 0.5),
});

/** A leg of brass: a tube up to the knee, and from there a needle that bends. */
function brassLeg(p: RigPainter, root: Pt, knee: Pt, tip: Pt, z: number, m: Warm, far: boolean, bow = 1): void {
  const c = far ? dark(m.brass) : m.brass;
  const [dx, dy] = [tip[0] - knee[0], tip[1] - knee[1]];
  // The bend goes outwards, away from the body
  const heel: Pt = [knee[0] + dx * 0.36 + dy * 0.12 * bow, knee[1] + dy * 0.36 - dx * 0.12 * bow];
  p.limb(root, knee, 1.9 * z, 2.5 * z, far ? dark(m.coat) : m.coat);
  p.end();
  p.limb(knee, heel, 2.5 * z, 3.1 * z, c);
  p.limb(heel, tip, 3.1 * z, 0.5 * z, c);
  p.end();
  thread(p, lerp(knee, heel, 0.5), lerp(heel, tip, 0.55), z, far ? m.blood[0] : m.blood[1]);
  p.ball(knee, 3 * z, c);
  p.ball(knee, 1.3 * z, flat(far ? m.blood[0] : m.blood[2]));
  p.end();
}

/** Four legs: where the knee and the tip are, measured from the root and up. The tip on the floor when it is null. */
type Reach = [knee: Pt, tip: [number, number | null]];

const LEGS: Record<string, [backFar: Reach, foreFar: Reach, backNear: Reach, foreNear: Reach]> = {
  // Two hold him, and two hang over the head, ready
  '': [[[-14, 29], [-27, null]], [[13, 33], [45, 14]], [[-26, 19], [-42, null]], [[5, 32], [37, 25]]],
  lift: [[[-16, 27], [-30, null]], [[20, 29], [45, null]], [[-28, 17], [-43, null]], [[25, 20], [35, null]]],
  open: [[[-16, 28], [-40, 34]], [[17, 29], [44, 31]], [[-26, 14], [-43, 5]], [[24, 17], [50, 8]]],
  stab: [[[-15, 25], [-31, null]], [[17, 25], [50, 2]], [[-27, 15], [-44, null]], [[16, 17], [52, -9]]],
  down: [[[-14, 27], [-28, null]], [[21, 25], [47, -26]], [[-26, 17], [-42, null]], [[14, 26], [38, -30]]],
  curl: [[[-13, 24], [4, 36]], [[10, 28], [24, 12]], [[-20, 14], [-8, 32]], [[16, 18], [27, 0]]],
};

/** Paints two of them: the far ones, or the near ones. */
function brassLegs(p: RigPainter, b: Bones, pose: FullPose, ph: number, m: Warm, far: boolean, which: 0 | 1): void {
  const z = b.zoom;
  const fallen = Math.abs(pose.spin) > 40;
  const air = Math.min(pose.footN[1], pose.footF[1]) > 2;
  const set = LEGS[fallen ? 'curl' : pose.prop in LEGS ? pose.prop : ''];
  const [knee, tip] = set[(far ? 0 : 2) + which];
  const root = add(lerp(b.neck, b.hip, 0.3), (which ? 1 : -4) * z, 0);
  const beat = Math.sin(ph * 1.05 + which * 2 + (far ? 1 : 0));
  const at = (x: number, y: number): Pt => [clamp(root[0] + x * z, 4 * z, 111 * z), Math.max(5 * z, root[1] - y * z)];
  const end = tip[1] === null ? (air ? at(tip[0] * 0.8, -26 + beat * 2) : ([at(tip[0], 0)[0], b.ground[1] - (far ? 2.4 : 0.8) * z] as Pt)) : at(tip[0] + beat, tip[1] + beat * 1.6);
  brassLeg(p, root, at(knee[0], knee[1] + beat), end, z, m, far, tip[0] < 0 ? 1 : -1);
}

function talons(p: RigPainter, elbow: Pt, hand: Pt, z: number, c: Ramp): void {
  const a = angle(elbow, hand);
  for (const k of [-28, 0, 28]) p.limb(along(hand, a + k, 1.5 * z), along(hand, a + k * 0.5, 9 * z), 1.2 * z, 0.4 * z, c);
  p.end();
}

function pulseKit(c: Colors, lead: Kit): Kit {
  const m = warmOf(c);
  return {
    ...lead,
    body: { ...lead.body, torso: 15.5, chest: 7.6, waist: 3.8, armR: [2.4, 2.1, 2.3] },
    upper: m.coat,
    fore: m.brass,
    hand: m.brass,
    thigh: m.night,
    shin: m.brass,
    boot: m.night,
    trunk: (u, v) => (u < 0.16 ? m.brass : v > 0.62 || v < -0.7 ? m.coat : Math.floor(u * 8) % 2 ? m.night : m.coat),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      // The cape split in two tails when the legs came out
      for (const [k, c] of [m.night, m.coat].entries()) {
        const from = add(b.hip, (k - 2) * z, -5 * z);
        const wind: Pt = [-pose.wind[0] * (1.05 + k * 0.4), 9 - pose.wind[1] * 0.5 - k * 5 + Math.sin(ph + k * 2) * 1.5];
        const mid = add(from, wind[0] * 0.75 * z, wind[1] * 0.7 * z);
        p.limb(from, mid, 3 * z, 4.6 * z, c);
        for (const s of [-34, 2, 36]) p.limb(mid, along(mid, angle(from, mid) + s, (s === 2 ? 12 : 9) * z), 3.4 * z, 0.4 * z, c);
        p.end();
      }
      brassLegs(p, b, pose, ph, m, true, 1);
      brassLegs(p, b, pose, ph, m, true, 0);
      brassLegs(p, b, pose, ph, m, false, 0);
      brassLegs(p, b, pose, ph, m, false, 1);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      const up = angle(b.hip, b.neck);
      p.ball(add(b.shoulderF, 0, -z), 3.6 * z, dark(m.brass));
      p.end();
      // A high collar, and the dial that keeps the heart
      p.limb(b.neck, along(b.neck, up + 62, 9 * z), 3.4 * z, 0.6 * z, m.coat);
      p.end();
      const at = along(lerp(b.hip, b.neck, 0.46), up - 90, 1.6 * z);
      const beat = Math.max(0, Math.sin(ph * 2.1));
      for (let i = 0; i < 8; i++) p.ball(along(at, i * 45 + 22, 7.2 * z), 1.3 * z, m.brass);
      p.ball(at, 7.2 * z, m.brass);
      p.end();
      p.ball(at, 5.4 * z, flat(m.ink));
      for (let i = 0; i < 4; i++) thread(p, along(at, i * 90, 4.6 * z), along(at, i * 90, 4.6 * z), z, m.brass[2]);
      heart(p, add(at, 0, 0.3 * z), (3.6 + beat * 0.8) * z, m.blood);
      // What the glass shines
      thread(p, along(at, 150, 4.5 * z), along(at, 112, 4.5 * z), z, m.glass);
      p.end(m.brass[0]);
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      const s = add(b.shoulderN, -2.6 * z, 0.8 * z);
      gear(p, s, 3 * z, 7, 10, 1.4 * z, 1.1 * z, m.brass);
      p.ball(s, 1.2 * z, flat(m.blood[1]));
      p.end();
      talons(p, b.elbowN, b.handN, z, m.brass);
    },
    weapon: (p, b) => talons(p, b.elbowF, b.handF, b.zoom, dark(m.brass)),
  };
}

// w W porcelain   k line   g light of the eyes   n m M brass   R r blood   P p hood
const PULSE_HEAD = [
  '..........n...........',
  '....n.....nm.....n....',
  '....nm...nnm....nm....',
  '.n..nmm..nmmm...nmm..n',
  '.nm.nmmm.nmgm..nmmm.nm',
  '.nmmnmmmmmgggmmmmmmnmM',
  '..mmmmmmmmmgmmmmmmmmM.',
  '..MMMMMMMMMMMMMMMMMM..',
  '..PPwwwwwwwwwwwwwwPP..',
  '.PPwwkgwwwwwwwkgwwwPP.',
  '.PwwwwwwkgwwkgwwwwwwP.',
  'PPwwwwwwwwwwwwwwwwwwPP',
  'PWwkkwwwwwwwwwwwwkkwP.',
  'PWwkkkkkwwwwwkkkkkkwP.',
  'PWwwkgggkkwwkkgggkwwP.',
  'PWwwkkgggkwwkgggkkwwP.',
  'PWWwwwkkkkwwkkkkwwwwP.',
  'PWWwwwwRwwwwwwwRwwwP..',
  'PPWWwwwRwwkkwwwRwwwP..',
  '.PWWwkkkkkkkkkkkkwwP..',
  '.PWWkRkRkRkRkRkRkkwP..',
  '..PWkmnkrrrrrrkmnkwP..',
  '..PPkmnkkrrrrkkmnkPP..',
  '...PPkmnkkrrkkmnkPP...',
  '.....kmnk.kk.kmnk.....',
  '......kn......kn......',
];

const PULSE: FusionArt['tones'] = ['#fff2dc', '#ffb84a', '#ff3352', '#8a1238', '#220618'];

// ------------------------------------------------- Effects of the first one

const H = coldOf({ skin: '#eef0ff', hair: '#9333ea', primary: '#2c2d78', secondary: '#0e0b2a', accent: '#ffe14d', metal: '#93a5cf', boot: '#4b5590', glow: '#dd8bff' });

/** Fire in three layers, from the edge to the core: `[x, y, degrees, long, wide]`. */
function blaze(p: RigPainter, tongues: Array<[number, number, number, number, number]>, n: number, line: RGBA, colors: RGBA[]): void {
  for (const [k, c] of colors.entries()) {
    const s = 1 - k * 0.27;
    tongues.forEach(([x, y, deg, long, r], i) => {
      const beat = Math.sin((n / 4) * TAU + i * 2.2);
      tongue(p, [x, y], deg + beat * 5, long * s * (1 + beat * 0.13), r * s, (i % 2 ? 24 : -24) + beat * 14, c);
    });
    p.end(k ? colors[k - 1] : line);
  }
}

const SOUL = [H.soul[1], H.soul[2], H.pink];

/** One blade of steel comes down, and the ghost of it a moment later. */
const huntEdge = drawn(5, 70, 72, (p, n) => {
  const c: Pt = [27, 37];
  const sweep = (from: number, to: number, r: number, wide: number, ramp: RGBA[]): void => {
    for (const [k, col] of ramp.entries()) {
      for (let i = 0; i <= 26; i++) {
        const t = i / 26;
        const w = wide * Math.sin(Math.PI * Math.pow(t, 1.5)) * (1 - k * 0.25);
        if (w > 0.45) p.ball(along(c, from + (to - from) * t, r - wide + w * 0.9 + k * 0.6), w, flat(col));
      }
    }
    p.end(H.ink);
  };
  const steel = [H.steel[0], H.steel[1], H.steel[2], H.bone[2]];
  const ghost = [H.soul[1], H.soul[2], H.pink];
  if (n < 4) sweep([96, 100, 60, 8][n], [38, -34, -58, -62][n], 30, [4, 6.4, 5, 2.4][n], steel);
  if (n > 0) sweep([0, 104, 112, 90, 20][n], [0, 66, -8, -36, -44][n], 21, [0, 3, 5, 3.8, 1.6][n], ghost);
  // The minutes that it cut off
  for (let i = 0; i < 6; i++) {
    const deg = 74 - i * 26;
    if (n < 1 || deg < [0, -10, -80, -80, -80][n] || (n === 4 && i % 2)) continue;
    const far = 27 + n * 2.6 + (i % 3);
    p.limb(along(c, deg, far), along(c, deg, far + [0, 5, 5, 4, 2.4][n]), i % 2 ? 1.5 : 1, 0.5, i % 2 ? flat(H.soul[2]) : H.steel);
    p.end(H.ink);
  }
  if (n < 3) {
    const tip = [38, -34, -60][n];
    clockHand(p, along(c, tip, 12), along(c, tip, 33), 1, 1.1, 3, H.steel, H.ink, 0.6);
  }
}, H.ink);

/** A ghost hand whose fingers are those of a clock: it opens to grab. */
const twelveHands = drawn(4, 38, 30, (p, n) => {
  const open = [0.55, 1, 0.7, 0.3][n];
  blaze(p, [[13, 12, 176, 9, 3], [13, 16, 186, 11, 3.4], [14, 19, 192, 8, 2.6]], n, H.ink, SOUL);
  const palm: Pt = [16, 15];
  for (const [i, long] of [16, 19, 18, 14].entries()) {
    const deg = (i - 1.5) * -19 * open;
    const root = add(palm, 1.5, (i - 1.5) * 2.4);
    clockHand(p, root, along(root, deg, long * (0.86 + open * 0.14)), 1, 1.1, 2.2, [H.soul[1], H.soul[2], H.pink], H.ink, 0.62);
  }
  p.limb(add(palm, -1, -2), along(add(palm, -1, -3), 64 - open * 10, 8), 1.5, 0.5, [H.soul[1], H.soul[2], H.pink]);
  p.end(H.ink);
  p.ball(palm, 5.4, [H.soul[1], H.soul[2], H.pink]);
  p.end(H.ink);
  p.ball(palm, 3, flat(H.ink));
  p.limb(palm, along(palm, 90 - n * 90, 2.2), 0.6, 0.5, flat(H.eye));
  p.end(H.soul[0]);
}, H.ink);

/** A second nailed to the floor: a dial half buried, that folds its legs and waits. */
const planted = drawn(4, 50, 36, (p, n) => {
  const tense = [0, 1, 2, 1][n];
  const c: Pt = [25, 32];
  blaze(p, [[16, 26, 112, 15 + tense * 2, 4], [34, 26, 68, 14 + tense * 2, 4], [25, 22, 90, 17 + tense, 5]], n, H.ink, SOUL);
  for (const s of [-1, 1]) {
    for (const [x, up, foot] of [[15, 17, 21], [11, 12, 15]]) {
      const knee = add(c, s * (x - tense * 0.7), -up - tense);
      p.limb(add(c, s * 6, -4), knee, 1.5, 1.5, H.iron);
      p.limb(knee, add(c, s * (foot - tense * 0.4), 1), 1.9, 0.5, H.steel);
      p.end(H.ink);
      p.ball(knee, 1.8, H.steel);
      p.end(H.ink);
    }
  }
  // Only what is over the floor
  const half = (r: number, col: RGBA) => patch(p, Array.from({ length: 13 }, (_, i) => along(c, i * 15, r)), col);
  half(12, H.steel[0]);
  p.limb(along(c, 100, 10.8), along(c, 30, 10.8), 1.4, 1, flat(H.steel[2]));
  p.end(H.ink);
  half(9, H.ink);
  for (let i = 1; i < 6; i++) thread(p, along(c, i * 30, 8), along(c, i * 30, i === 3 ? 5.6 : 7), 1, H.soul[2]);
  // Two eyes that look for somebody
  for (const s of [-1, 1]) p.limb(add(c, s * 5 + tense * 0.4 - 0.4, -3), add(c, s * 2 + tense * 0.4 - 0.4, -2), 0.9, 1.1, flat(H.eye));
  p.end(H.steel[0]);
  clockHand(p, add(c, 0, -10), along(add(c, 0, -10), 90 + [-7, 5, -3, 8][n], 19), 1, 1.1, 2.8, H.steel, H.ink, 0.62);
  p.ball(add(c, 0, -11), 2, flat(H.eye));
  p.end(H.ink);
}, H.ink, true);

interface Skull {
  base: RGBA;
  shade: RGBA;
  deep: RGBA;
  light: RGBA;
  eye: RGBA;
  jaw: number;
  /** The line inside, and what is seen in the holes. */
  dark: RGBA;
}

/** A skull that looks to the right, some 50 pixels tall. */
function skull(p: RigPainter, o: Pt, s: number, tilt: number, k: Skull): void {
  const [cos, sin] = [Math.cos(tilt * RAD), Math.sin(tilt * RAD)];
  const q = (x: number, y: number): Pt => [o[0] + (x * cos - y * sin) * s, o[1] + (x * sin + y * cos) * s];
  const poly = (pts: Pt[], c: RGBA) => patch(p, round(pts.map(([x, y]) => q(x, y))), c);
  // The jaw first, hanging from behind the cheek
  const j = k.jaw;
  poly([[-13, 9], [-5, 12], [6, 14 + j * 0.4], [17, 12 + j], [20, 17 + j], [14, 25 + j], [2, 25 + j], [-7, 21 + j * 0.6]], k.shade);
  poly([[4, 17 + j], [17, 14 + j], [18, 18 + j], [13, 22 + j], [5, 22 + j]], k.base);
  p.end(k.dark);
  poly([[-9, 10], [18, 9], [17, 14 + j], [6, 16 + j], [-6, 15 + j * 0.5]], k.dark);
  for (let i = 0; i < 5; i++) p.limb(q(2 + i * 3.6, 16 + j - i * 0.6), q(2.6 + i * 3.6, 11.4 + j - i * 0.6), 1.5 * s, 0.5 * s, flat(i % 2 ? k.base : k.light));
  p.end(k.dark);
  poly([[-26, -8], [-22, -21], [-10, -29], [6, -29], [18, -23], [23, -12], [22, -4], [25, 3], [21, 11], [9, 13], [-6, 12], [-14, 8], [-22, 3]], k.shade);
  poly([[-20, -12], [-14, -23], [-2, -28], [9, -28], [18, -22], [22, -12], [21, -4], [24, 3], [20, 9], [8, 11], [-3, 8], [-12, 2]], k.base);
  poly([[-6, -24], [6, -27], [16, -21], [19, -14], [10, -19], [0, -21]], k.light);
  // The hollow of the temple, and the cheek
  poly([[-20, -5], [-13, -7], [-12, 1], [-17, 3]], k.deep);
  p.end(k.dark);
  poly([[-9, -11], [-1, -14], [6, -9], [6, -1], [-1, 3], [-8, 0]], k.dark);
  poly([[12, -10], [18, -12], [21, -7], [20, -1], [15, 1], [11, -3]], k.dark);
  poly([[9, 2], [12, -1], [14, 6], [10, 6]], k.dark);
  poly([[-6, -5], [3, -7], [3, -3], [-2, -1]], k.eye);
  poly([[14, -6], [18, -8], [18, -4], [15, -2]], k.eye);
  p.ball(q(0, -5), 1.1 * s, flat(k.light));
  p.ball(q(16.4, -5.6), 0.9 * s, flat(k.light));
  // The brow gives it the bad temper
  p.limb(q(-10, -15), q(5, -9), 1.5 * s, 1 * s, flat(k.shade));
  p.limb(q(11, -9), q(21, -14), 1 * s, 1.3 * s, flat(k.shade));
  for (let i = 0; i < 6; i++) p.limb(q(-3 + i * 4.2, 10), q(-2.6 + i * 4.2, i === 1 || i === 4 ? 18 : 14), 1.7 * s, 0.6 * s, flat(i % 2 ? k.light : k.base));
  p.end(k.dark);
}

const BONES: Omit<Skull, 'jaw'> = { base: H.bone[1], shade: H.bone[0], deep: mix(H.bone[0], H.steel[0], 0.4), light: hex('#ffffff'), eye: H.eye, dark: H.ink };
const SPIRIT: Omit<Skull, 'jaw'> = { base: H.soul[1], shade: hex('#5a1fa8'), deep: H.soul[0], light: H.soul[2], eye: H.eye, dark: hex('#220a4e') };

/** It rears: the dial on fire, the skull with its crown, and the other one that comes out screaming. */
const huntAvatar = drawn(4, 124, 114, (p, n) => {
  const beat = [0, 1, 2, 1][n];
  const belly: Pt = [38, 62];
  blaze(p, [[17, 60, 148, 12, 7], [21, 44, 126, 23, 8], [28, 34, 106, 27, 8.4], [42, 32, 84, 26, 8.4], [56, 38, 66, 24, 7.4], [20, 76, 170, 10, 6]], n, H.ink, SOUL);
  // The dial
  gear(p, belly, 25, 16, n * 5.6, 4, 2.6, H.iron);
  p.end(H.ink);
  p.ball(belly, 25.4, H.steel);
  p.end(H.ink);
  p.ball(belly, 20.6, flat(H.ink));
  p.end(H.steel[0]);
  blaze(p, [[30, 76, 100, 17, 5], [38, 78, 90, 25, 6], [46, 76, 78, 16, 5]], n + 1, H.ink, [H.soul[0], H.soul[1], H.soul[2]]);
  for (let i = 0; i < 12; i++) p.limb(along(belly, i * 30, 19), along(belly, i * 30, i % 3 ? 16.4 : 13.4), i % 3 ? 0.8 : 1.4, i % 3 ? 0.6 : 1, flat(i % 3 ? H.soul[2] : H.bone[2]));
  p.end(H.ink);
  clockHand(p, belly, along(belly, 128 - n * 90, 17), 1, 1.1, 2.8, H.bone, H.ink);
  p.ball(belly, 3, flat(H.eye));
  p.end(H.ink);
  // Shoulders: plates that end in points, over the dark
  patch(p, round([[34, 92], [46, 80], [72, 82], [92, 88], [98, 98], [88, 103], [80, 110], [70, 102], [60, 110], [50, 102], [40, 107]]), H.iron[0]);
  p.limb([44, 88], [84, 91], 3.4, 2.4, H.iron);
  p.end(H.ink);
  skull(p, [88 + beat * 0.5, 45 - beat * 1.4], 0.98, 10, { ...SPIRIT, jaw: 7 + beat * 1.4 });
  skull(p, [65, 64 - beat * 0.6], 1, 4, { ...BONES, jaw: 1 + beat * 0.7 });
  // A crown of hands of a clock, that belongs to the one of bone
  const y = -beat * 0.6;
  const band: Pt[] = [[42, 48 + y], [48, 40 + y], [60, 36 + y], [72, 37 + y], [82, 43 + y]];
  for (const [i, long] of [14, 20, 27, 19, 12].entries()) clockHand(p, band[i], along(band[i], 142 - i * 23, long), 1, 2.6, 4, H.steel, H.ink, 0.42);
  for (let i = 0; i < 4; i++) p.limb(band[i], band[i + 1], 3, 3, H.steel);
  p.end(H.ink);
  for (const at of band) p.ball(at, 1.3, flat(H.eye));
  p.end(H.steel[0]);
  // The arm in front: a ghost of steel, ready to come down
  const hand: Pt = [92, 97 - beat];
  p.limb([54, 92], [74, 103], 3.4, 3, H.iron);
  p.limb([74, 103], hand, 3, 2.6, H.steel);
  p.end(H.ink);
  clockHand(p, hand, [118, 82 - beat * 2], 1, 2.4, 5.4, H.steel, H.ink, 0.5);
  pivot(p, hand, 4.4, H.steel, H.eye, H.ink);
}, H.ink);

/** Its front leg at the moment it hits the plate, and the hands that come up to help. */
const feeding = drawn(3, 76, 96, (p, n) => {
  const hit: Pt = [38, 90];
  const k = [0.7, 1, 0.86][n];
  blaze(p, [[15, 89, 122, 24 * k, 5.4], [25, 89, 98, 40 * k, 6.4], [52, 89, 82, 42 * k, 6.4], [61, 89, 58, 23 * k, 5.4]], n * 1.4, H.ink, SOUL);
  // Two ghosts bite from the sides
  for (const s of [-1, 1]) {
    const knee = add(hit, s * (25 - n), -44 * k - 6);
    clockHand(p, add(hit, s * 31, 2), knee, 1, 1.6, 3.2, [H.soul[0], H.soul[1], H.soul[2]], H.ink, 0.6);
    clockHand(p, knee, add(hit, s * (9 + n), -5), 1, 1.6, 4, [H.soul[1], H.soul[2], H.pink], H.ink, 0.5);
    pivot(p, knee, 3.2, flat(H.soul[2]), H.soul[0], H.ink);
  }
  const top: Pt = [31 + n * 1.5, 14 + [0, 3, 1][n]];
  p.limb([6, 46], [13, 28], 0.6, 3.4, H.iron);
  p.limb([13, 28], top, 3.4, 4.2, H.iron);
  p.end(H.ink);
  const wide = lerp(top, hit, 0.5);
  p.limb(top, lerp(top, hit, 0.34), 4, 3.4, H.steel);
  p.limb(lerp(top, hit, 0.34), wide, 3.4, 10.5, H.steel);
  p.limb(wide, hit, 10.5, 0.6, H.steel);
  p.end(H.ink);
  // The blade is hollow, as the good hands are
  p.limb(lerp(top, hit, 0.44), lerp(top, hit, 0.54), 0.8, 4.6, flat(H.ink));
  p.limb(lerp(top, hit, 0.54), lerp(top, hit, 0.78), 4.6, 0.6, flat(H.ink));
  p.limb(lerp(top, hit, 0.52), lerp(top, hit, 0.66), 2, 0.6, flat(H.soul[2]));
  p.end(H.steel[0]);
  gear(p, top, 7, 8, n * 15, 2.4, 1.8, H.steel);
  p.ball(top, 3, flat(H.eye));
  p.end(H.ink);
  // What was the floor
  for (const [x, deg, long, r] of [[-15, 142, 17, 4], [15, 38, 17, 4]]) {
    const at = add(hit, x * 0.7, 1);
    p.limb(at, along(at, deg, long * k), r, 0.5, H.iron);
    p.end(H.ink);
  }
  for (let i = 0; i < 5; i++) {
    const at = along([38, 88], 24 + i * 33, 24 + n * 6 + (i % 2) * 6);
    p.limb(at, along(at, i * 70 + n * 40, 3.4), 1.7, 0.6, i % 2 ? H.steel : flat(H.soul[2]));
    p.end(H.ink);
  }
}, H.ink, true);

/** Twelve hands around its back: eleven are ghosts, and one is still right. */
const huntCrest = drawn(4, 98, 98, (p, n) => {
  const c: Pt = [49, 49];
  for (let i = 0; i < 24; i++) {
    if (i % 6 === 5) continue;
    p.limb(along(c, i * 15 + n * 7.5, 25), along(c, i * 15 + n * 7.5 + 8, 25), 1.2, 0.7, flat(i % 2 ? H.soul[1] : H.soul[2]));
  }
  p.end(H.ink);
  for (let i = 0; i < 12; i++) {
    const deg = i * 30 + n * 7.5;
    const out = i % 3 === 0 ? 45 : i % 3 === 1 ? 38 : 41;
    ghostHand(p, along(c, deg, 28), along(c, deg, out - (i % 2) * 1.5), 1, 3, H.soul, 0.45);
  }
  const now = 60 - n * 90;
  clockHand(p, along(c, now, 20), along(c, now, 46), 1, 1.3, 3.8, H.steel, H.ink, 0.55);
  p.ball(along(c, now, 22), 2.2, flat(H.eye));
  p.end(H.ink);
}, H.ink);

const HUNT_FX: FusionArt['fx'] = { edge: huntEdge, echo: twelveHands, second: planted, best: feeding, avatar: huntAvatar, crest: huntCrest };

// ------------------------------------------------ Effects of the second one

const P = warmOf({ skin: '#f4ecf2', hair: '#c79aa8', primary: '#8a1238', secondary: '#220618', accent: '#ff3352', metal: '#f0a03a', boot: '#3a1230', glow: '#8ff4ff' });
const FACE: Ramp = [hex('#c79aa8'), hex('#f4ecf2'), hex('#ffffff')];
const HOT = hex('#fff2dc');

/** The beat of a heart, as a machine writes it: how high the line goes at `t`, from 0 to 1. */
function pulse(t: number): number {
  const at: Pt[] = [[0, 0], [0.3, 0], [0.38, 0.22], [0.46, -0.3], [0.56, 1], [0.66, -0.62], [0.74, 0], [1, 0]];
  const i = at.findIndex((q, k) => k > 0 && t <= q[0]);
  return i < 1 ? 0 : lerp(at[i - 1], at[i], (t - at[i - 1][0]) / (at[i][0] - at[i - 1][0]))[1];
}

/** Three claws open the air, and a beat jumps out of the wound. */
const pulseEdge = drawn(5, 68, 66, (p, n) => {
  const [from, to, fat] = [[0, 0.5, 0.7], [0, 1, 1], [0.12, 1, 0.8], [0.46, 1, 0.5], [0.8, 1, 0.3]][n];
  for (const k of [-1, 0, 1]) {
    const at = (t: number): Pt => [43 + k * 14 - t * 24 + Math.sin(t * Math.PI) * 9, 6 + Math.abs(k) * 4 + t * (54 - Math.abs(k) * 8)];
    for (const [layer, c] of [P.blood[0], P.blood[1], hex('#ffb84a'), HOT].entries()) {
      for (let i = 0; i <= 60; i++) {
        const t = from + ((to - from) * i) / 60;
        const w = (k ? 3.5 : 4.3) * fat * Math.sin(Math.PI * clamp((i + 1) / 62, 0, 1)) * (1 - layer * 0.27);
        if (w > 0.4) p.ball(at(t), w, flat(c));
      }
    }
    p.end(P.ink);
  }
  if (n < 1) return;
  // The line of the beat runs through, and goes out from behind
  const [a, b] = [[0, 0], [0.05, 0.62], [0.2, 0.95], [0.46, 0.98], [0.62, 0.98]][n];
  const y = (t: number): Pt => [4 + t * 60, 35 - pulse(t) * 20];
  for (const [r, c] of [[1.9, P.glass], [0.8, hex('#ffffff')]] as Array<[number, RGBA]>) for (let i = 0; i < 24; i++) p.limb(y(a + ((b - a) * i) / 24), y(a + ((b - a) * (i + 1)) / 24), n === 4 ? r * 0.6 : r, n === 4 ? r * 0.6 : r, flat(c));
  p.end(P.ink);
}, P.ink);

/** A gear that got loose: it runs on its teeth, with a heart for a hub. */
const runaway = drawn(4, 62, 62, (p, n) => {
  const c: Pt = [32, 32];
  const turn = -n * 22.5;
  // Sparks and dust that it leaves behind
  for (let i = 0; i < 5; i++) {
    const t = wrap(i / 5 + n / 4, 1);
    const at: Pt = [22 - t * 16, 59 - Math.sin(t * Math.PI) * (9 + (i % 3) * 7)];
    p.limb(at, along(at, 160 + t * 60, 6 * (1 - t) + 1.5), 1.6 * (1 - t * 0.5), 0.5, flat([HOT, hex('#ffb84a'), P.blood[1]][Math.floor(t * 3)]));
    p.end(P.ink);
  }
  for (let i = 0; i < 8; i++) {
    const deg = i * 45 + turn;
    // Teeth that lean forward, like fangs
    p.limb(along(c, deg, 19), along(c, deg - 9, 27), 4.6, 1.2, P.brass);
  }
  p.end(P.ink);
  p.ball(c, 21, P.brass);
  p.end(P.ink);
  p.ball(c, 17, flat(P.brass[0]));
  p.end(P.ink);
  p.ball(c, 15, flat(P.ink));
  for (let i = 0; i < 4; i++) p.limb(c, along(c, i * 90 + turn, 17), 3.4, 2.2, P.brass);
  p.end(P.ink);
  for (let i = 0; i < 4; i++) p.ball(along(c, i * 90 + turn + 45, 19), 1.2, flat(P.ink));
  p.end(P.brass[0]);
  p.ball(c, 9, P.coat);
  p.end(P.ink);
  heart(p, c, n % 2 ? 6.6 : 5.4, P.blood);
  p.end(P.ink);
  // The light that slides on the rim
  for (const s of [0, 1]) p.limb(along(c, 58 + s * 26, 19), along(c, 74 + s * 18, 19), 1, 0.8, flat(HOT));
  p.end(P.brass[2]);
}, P.ink, true);

/** A web of twelve threads that opens from him, with a drop in each minute. */
const webHalo = drawn(4, 92, 82, (p, n) => {
  const c: Pt = [46, 41];
  const at = (deg: number, r: number): Pt => [c[0] + Math.cos(deg * RAD) * r * 43, c[1] - Math.sin(deg * RAD) * r * 38];
  const turn = n * 7.5;
  for (const [ring, r] of [0.6, 0.76, 0.92].entries()) {
    for (let i = 0; i < 12; i++) {
      const deg = i * 30 + turn;
      // Each thread hangs towards the middle
      const mid = at(deg + 15, r * 0.9);
      const c1 = [P.blood[2], P.blood[1], hex('#ffb84a')][ring];
      p.limb(at(deg, r), mid, 0.9, 0.7, flat(c1));
      p.limb(mid, at(deg + 30, r), 0.7, 0.9, flat(c1));
    }
  }
  p.end(P.ink);
  for (let i = 0; i < 12; i++) {
    const deg = i * 30 + turn;
    clockHand(p, at(deg, 0.57), at(deg, i % 3 ? 0.99 : 1.04), 1, 0.9, i % 3 ? 1.7 : 2.8, i % 3 ? FACE : P.brass, P.ink, 0.7);
    if (wrap(i + n, 4) === 0) {
      p.ball(at(deg, 0.76), 2.5, P.blood);
      p.end(P.ink);
    }
  }
}, P.ink);

/** Time as a snake of plates that goes around and eats itself: seen from the side, lying on the air. */
const tail = drawn(4, 156, 74, (p, n) => {
  const c: Pt = [78, 38];
  const at = (deg: number, k = 1): Pt => [c[0] + Math.cos(deg * RAD) * 64 * k, c[1] - Math.sin(deg * RAD) * 21 * k];
  // What it drags inside
  for (const [r, wide, col] of [[0.72, 1.7, P.blood[1]], [0.5, 1.4, hex('#ffb84a')], [0.3, 1.1, P.glass]] as Array<[number, number, RGBA]>) {
    for (let s = 0; s < 2; s++) {
      const start = s * 180 - n * 45 + r * 200;
      for (let i = 0; i < 9; i++) p.limb(at(start + i * 11, r - i * 0.012), at(start + i * 11 + 11, r - i * 0.012), wide * (i / 9 + 0.15), wide * ((i + 1) / 9 + 0.15), flat(col));
    }
  }
  p.end(P.ink);
  // The plates, from the far ones to the near ones: from the nape, all the way around, to the mouth
  const many = 32;
  const mouth = -42;
  const turns = Array.from({ length: many }, (_, i) => (i + n / 4) / many);
  for (const far of [true, false]) {
    const half = turns.map((t) => ({ t, deg: mouth + 6 + t * 330 })).filter(({ deg }) => Math.sin(deg * RAD) > 0 === far);
    half.sort((a, b) => Math.sin(b.deg * RAD) - Math.sin(a.deg * RAD));
    // Thinner towards the tail, and what is behind is smaller
    const wide = (t: number, deg: number) => 9.6 * (1 - 0.5 * t * t) * (0.78 - Math.sin(deg * RAD) * 0.22);
    for (const { t, deg } of half) p.limb(at(deg - 5), at(deg + 9), wide(t, deg) * 0.72, wide(t, deg) * 0.7, far ? dark(P.coat) : P.coat);
    p.end(P.ink);
    for (const { t, deg } of half) {
      const a = at(deg);
      const r = wide(t, deg);
      const lean = Math.cos(deg * RAD) * 3;
      const back = far ? 0.7 : -0.7;
      p.limb(add(a, lean * 0.4, -r * 0.42), add(a, -lean * 0.4, r * 0.4), r * 0.6, r * 0.54, far ? dark(P.brass) : P.brass);
      p.limb(add(a, 0, -r * 0.8), add(a, r * back, -r * 1.75), r * 0.4, 0.4, far ? dark(P.brass) : P.brass);
      p.end(P.ink);
      p.ball(add(a, 0, r * 0.2), r * 0.2, flat(far ? P.blood[0] : P.blood[2]));
      p.end(far ? P.blood[0] : P.blood[1]);
    }
  }
  // The head: a mask with fangs that closes on the last plates
  const h = at(mouth);
  const bite = [0, 2, 3, 1][n];
  patch(p, round([add(h, 14, -8), add(h, 8, -15), add(h, -6, -15), add(h, -17, -8 - bite), add(h, -18, -3 - bite), add(h, -4, 0), add(h, 10, 3)]), FACE[1]);
  patch(p, [add(h, 14, -8), add(h, 12, 2), add(h, 4, 1), add(h, 7, -6)], FACE[0]);
  p.end(P.ink);
  patch(p, round([add(h, 13, 0), add(h, 2, 2), add(h, -14, 5 + bite), add(h, -10, 10 + bite), add(h, 6, 10)]), FACE[0]);
  p.end(P.ink);
  for (const [x, y, down] of [[-14, -4 - bite, 9], [-7, -2 - bite * 0.5, 6], [-1, 0, 5]]) p.limb(add(h, x, y), add(h, x + 1.6, y + down), 1.9, 0.4, P.brass);
  p.limb(add(h, -9, 8 + bite), add(h, -8, 2 + bite), 1.5, 0.4, P.brass);
  p.end(P.ink);
  patch(p, [add(h, -8, -7 - bite * 0.4), add(h, 1, -12), add(h, 2, -6)], P.ink);
  p.limb(add(h, -4, -7.6), add(h, 0, -8.4), 1.1, 1.3, flat(P.glass));
  p.end(P.ink);
  for (const [x, long] of [[-5, 6], [1, 9], [7, 7]]) p.limb(add(h, x, -14), add(h, x + 3, -14 - long), 2.6, 0.5, P.brass);
  p.limb(add(h, -7, -14), add(h, 10, -13), 1.8, 1.8, P.brass);
  p.end(P.ink);
}, P.ink);

/** The king with all his eyes open: the mask splits, the fangs come out, and the heart is lit. */
const pulseAvatar = drawn(4, 124, 114, (p, n) => {
  const beat = [0, 1, 0.55, 0.2][n];
  const sway = [0, 1, 2, 1][n];
  // Four legs around him, and the points forward
  for (const [root, knee, tip, far, bow] of [
    [[50, 74], [26, 12 + sway], [7, 58 + sway], true, 1],
    [[74, 74], [102, 9 + sway], [117, 50 + sway], true, -1],
    [[46, 82], [13, 40 - sway], [8, 98 - sway], false, 1],
    [[78, 82], [107, 38 - sway], [116, 94 - sway], false, -1],
  ] as Array<[Pt, Pt, Pt, boolean, number]>) brassLeg(p, root, knee, tip, 1.9, P, far, bow);
  // Collar and shoulders
  for (const s of [-1, 1]) {
    patch(p, [[62 + s * 8, 84], [62 + s * 34, 52], [62 + s * 38, 74], [62 + s * 20, 98]], P.coat[s < 0 ? 0 : 1]);
    patch(p, [[62 + s * 14, 82], [62 + s * 33, 57], [62 + s * 31, 76]], P.blood[0]);
    p.end(P.ink);
  }
  patch(p, round([[24, 92], [34, 82], [62, 78], [90, 82], [101, 92], [97, 106], [88, 101], [80, 110], [71, 104], [62, 111], [53, 104], [44, 110], [36, 101], [28, 106]]), P.coat[0]);
  patch(p, round([[60, 82], [88, 85], [97, 93], [90, 98], [74, 100], [62, 98]]), P.coat[1]);
  p.end(P.ink);
  for (const s of [-1, 1]) {
    gear(p, [62 + s * 31, 90], 7, 8, n * 11 * s, 2.6, 1.8, s < 0 ? dark(P.brass) : P.brass);
    p.ball([62 + s * 31, 90], 3, P.blood);
    p.end(P.ink);
  }
  // The mask, over the hood
  patch(p, round([[34, 46], [38, 26], [62, 18], [86, 26], [92, 46], [88, 66], [76, 82], [62, 86], [48, 82], [37, 66]]), P.coat[0]);
  p.end(P.ink);
  patch(p, round([[38, 46], [42, 30], [63, 24], [84, 30], [88, 47], [84, 63], [75, 74], [62, 78], [50, 74], [41, 63]]), FACE[0]);
  patch(p, round([[46, 44], [50, 31], [66, 25], [83, 31], [87, 47], [83, 61], [74, 71], [62, 74], [54, 66]]), FACE[1]);
  patch(p, round([[60, 34], [72, 29], [82, 34], [84, 41], [74, 38], [64, 39]]), FACE[2]);
  p.end(P.ink);
  // He looks to the right: everything in the face moves, and what is farther gets narrow
  const fx = (x: number) => 68 + (x > 0 ? x * 0.74 : x * 1.06);
  // The jaw is open down to the collar
  const open = 5 + beat * 3;
  patch(p, round([[46, 62], [56, 61], [67, 64], [79, 61], [87, 62], [84, 72 + open], [73, 80 + open], [60, 80 + open], [49, 72 + open]]), P.ink);
  patch(p, round([[57, 72], [68, 69], [78, 72], [75, 77 + open], [61, 77 + open]]), P.blood[0]);
  for (let i = 0; i < 6; i++) p.limb([fx(-13 + i * 5.4), 64 + (i > 1 && i < 4 ? 1.4 : 0)], [fx(-12.6 + i * 5.2), 69 + (i % 2) * 1.6], 2, 0.5, flat(P.blood[i % 2 ? 1 : 2]));
  p.end(P.ink);
  for (const s of [-1, 1]) {
    const top: Pt = [fx(s * 19), 64];
    const mid = add(top, s * (1.5 + beat), 9);
    p.limb(top, mid, 4, 3.8, P.brass);
    p.limb(mid, add(mid, -s * 6, 13 + open * 0.5), 3.8, 0.5, P.brass);
    p.end(P.ink);
  }
  // Two eyes to look, and six to hunt
  for (const s of [-1, 1]) {
    const e = (x: number, y: number): Pt => [fx(s * (12 + x)), 51 + y];
    patch(p, round([e(-8, 4), e(-3, -3), e(11, -9), e(9, 1), e(2, 6)]), P.ink);
    patch(p, round([e(-4, 2.4), e(0, -1.6), e(7, -4.6), e(5.4, 1), e(1, 3)]), P.glass);
    p.limb(e(2, -0.6), e(2, 1.6), 1, 0.8, flat(hex('#ffffff')));
    for (const [x, y, r] of [[-5, -11, 2], [2.5, -14.5, 2.3], [10, -15, 1.8]]) {
      p.ball(e(x, y), r, flat(P.ink));
      p.ball(add(e(x, y), 0.6, 0), r * 0.5, flat(P.glass));
    }
    // It cries what it eats
    p.limb(e(1.5, 7), e(1.5, 10 + beat * 2), 1.2, 0.9, flat(P.blood[1]));
  }
  thread(p, [68, 26], [65, 32], 1, P.ink);
  thread(p, [65, 32], [70, 38], 1, P.ink);
  thread(p, [70, 38], [67, 44], 1, P.ink);
  p.end(FACE[0]);
  // The crown
  for (const [i, long] of [12, 17, 21, 17, 12].entries()) {
    const at: Pt = [43 + i * 10, 25 - Math.sin((i / 4) * Math.PI) * 4];
    p.limb(at, along(at, 116 - i * 13, long), 5, 0.5, P.brass);
    p.end(P.ink);
  }
  p.limb([41, 29], [52, 24], 3.6, 3.8, P.brass);
  p.limb([52, 24], [74, 24], 3.8, 3.8, P.brass);
  p.limb([74, 24], [86, 29], 3.8, 3.6, P.brass);
  p.end(P.ink);
  for (const [x, y, r] of [[68, 23.5, 2.8], [52, 24.8, 1.6], [80, 25.8, 1.4]]) p.ball([x, y], r, [P.glass, P.glass, hex('#ffffff')]);
  p.end(P.ink);
  // The dial of the chest, that covers all the rest
  const c: Pt = [62, 97];
  for (let i = 0; i < 12; i++) p.ball(along(c, i * 30 + n * 7.5, 12.6), 1.5, P.brass);
  p.ball(c, 12.4, P.brass);
  p.end(P.ink);
  p.ball(c, 9.6, flat(P.ink));
  for (let i = 0; i < 12; i += 1) p.ball(along(c, i * 30, 8.4), 0.6, flat(P.brass[2]));
  heart(p, add(c, 0, 0.6), 5.6 + beat * 1.6, P.blood);
  p.limb(along(c, 156, 7.4), along(c, 112, 7.4), 0.8, 0.8, flat(P.glass));
  p.end(P.brass[0]);
}, P.ink);

/** A dial with no hands behind his back: what goes around its rim is a beat. */
const pulseCrest = drawn(4, 98, 98, (p, n) => {
  const c: Pt = [49, 49];
  for (let i = 0; i < 12; i++) {
    const at = along(c, i * 30, 27);
    p.limb(at, along(c, i * 30, i % 3 ? 30 : 33), i % 3 ? 1.2 : 1.9, i % 3 ? 0.8 : 1, i % 3 ? P.coat : P.brass);
    p.end(P.ink);
  }
  // Two beats, one opposite to the other
  const r = (deg: number) => 39 + pulse(wrap(deg + n * 45, 180) / 80) * (wrap(deg + n * 45, 180) < 80 ? 7 : 0);
  for (const [w, k] of [[1.9, 1], [0.8, 2]]) {
    for (let d = 0; d < 360; d += 4) {
      const hot = wrap(d + n * 45, 180) < 80;
      p.limb(along(c, d, r(d)), along(c, d + 4, r(d + 4)), hot ? w : w * 0.7, hot ? w : w * 0.7, flat(k > 1 ? (hot ? HOT : P.brass[2]) : hot ? P.blood[1] : P.brass[1]));
    }
  }
  p.end(P.ink);
}, P.ink);

const PULSE_FX: FusionArt['fx'] = { edge: pulseEdge, echo: runaway, second: webHalo, best: tail, avatar: pulseAvatar, crest: pulseCrest };

export const umbra: [FusionArt, FusionArt] = [
  {
    colors: [
      { skin: '#eef0ff', hair: '#9333ea', primary: '#2c2d78', secondary: '#0e0b2a', accent: '#ffe14d', metal: '#93a5cf', boot: '#4b5590', glow: '#dd8bff' },
      { skin: '#ffe9c8', hair: '#0fa873', primary: '#6a1f3f', secondary: '#1c0a18', accent: '#ff5a3c', metal: '#d9895a', boot: '#7a3a3c', glow: '#8affc0' },
    ],
    aura: [['#9333ea', '#f3c4ff'], ['#12b87e', '#dcffe8']],
    line: ['#120a34', '#2a0a1c'],
    tones: HUNT,
    kit: huntKit,
    head: {
      calm: HUNT_HEAD,
      shout: {
        20: '.VvWWkkkkkkkkkkkvkqkkkkkkkkQq...',
        21: '.VvWwkwkwkwkwkwkvkqkkkkkkkkQq...',
        22: '.VvWwwkGGGkGGGkkvvqkkkkkkkQq....',
        23: '..VvWwkGGGGGGGkvv.qkkkkkkkQq....',
      },
      hurt: {
        10: '..VvwwwwwwwwwwkqjkkQQQkQkQQQkkjq',
        11: '.VvwwwwwwwwwwwkqQQkkQkkQkkQkkQjq',
        12: '.VvwwwwwwwwwwwkqQkkQQQkQkQQQkkq.',
        14: 'VvwwwwkkkwwwwwwkqQQQQQkkQQQQQQq.',
        15: 'VvwwwwwkkkwwwwwkqQQQQkkkkQQQQq..',
        16: 'VvwwwkkkwwwwkwwkqqQQQkQQkQQQqq..',
      },
    },
    headAt: [7, 5],
    palette: (c) => {
      const m = coldOf(c);
      return { n: m.steel[2], m: m.steel[1], M: m.steel[0], w: m.bone[1], W: m.bone[0], k: m.ink, v: hex(c.secondary), V: hex(c.primary), g: m.eye, G: mix(m.eye, m.ink, 0.45), q: m.soul[0], h: mix(m.soul[0], m.soul[1], 0.5), Q: m.soul[1], j: m.soul[2] };
    },
    face: [20, 30],
    poses: {
      stand: { hip: [-6, 6], lean: 46, tilt: -16, footN: [-10, 0], footF: [9, 0], handN: [17, 9], handF: [22, -10], weapon: ARCHED, wind: [6, -4] },
      // Two hands at once: the second one is always the ghost
      light_c: { hip: [3, 8], lean: 54, tilt: -22, footF: [16, 0], footN: [-12, 0], handN: [12, 11], handF: [26, 3], weapon: -4, prop: 'far', wind: [13, -1] },
      light2_c: { hip: [4, 9], lean: 56, tilt: -24, footF: [16, 0], footN: [-13, 0], handN: [25, 6], handF: [14, -13], weapon: -2, prop: 'near', face: 'shout', wind: [13, 1] },
      low_c: { hip: [1, 18], lean: 60, tilt: -26, footN: [-13, 0], footF: [13, 0], handN: [16, 8], handF: [24, 12], weapon: -14, prop: 'far', wind: [9, 5] },
      heavy_a: { hip: [-11, 4], lean: 16, tilt: -4, footN: [-14, 0], footF: [7, 2], handN: [-8, -20], handF: [20, -10], weapon: -40, prop: 'near', face: 'shout', wind: [2, -9] },
      heavy_c: { hip: [6, 11], lean: 62, tilt: -30, footF: [19, 0], footN: [-15, 0], handN: [23, 14], handF: [10, -16], weapon: -18, prop: 'near', face: 'shout', wind: [16, 3], arcs: [{ at: [14, 24], r: 42, from: 134, to: -22, thick: 8 }, { at: [14, 24], r: 33, from: 150, to: 26, thick: 3 }] },
      sweep_c: { hip: [4, 19], lean: 68, tilt: -34, footF: [16, 0], footN: [-15, 0], handN: [24, 13], handF: [13, -12], weapon: 2, prop: 'near', face: 'shout', wind: [8, 8], arcs: [{ at: [6, 6], r: 52, from: 190, to: 352, thick: 6, flat: 0.2 }] },
      air_light_c: { hip: [2, 1], lean: 54, tilt: -22, footN: [-10, 11], footF: [2, 14], handN: [10, 8], handF: [25, 10], weapon: -12, prop: 'far', wind: [8, 8] },
      air_heavy_c: { hip: [3, 3], lean: 66, tilt: -28, footN: [-13, 13], footF: [-3, 16], handN: [17, 18], handF: [22, 12], weapon: 0, face: 'shout', wind: [9, 12], arcs: [{ at: [8, 24], r: 42, from: 116, to: -56, thick: 8 }] },
      // It throws them with both arms open, one after the other
      special_a: { hip: [-10, 6], lean: 18, tilt: 2, footN: [-14, 0], footF: [6, 0], handN: [-12, -15], handF: [8, -22], weapon: 30, face: 'shout', wind: [2, -8], prop: 'rear' },
      special_c: { hip: [6, 7], lean: 48, tilt: -26, footF: [18, 0], footN: [-14, 0], handN: [25, -3], handF: [24, -10], weapon: 6, face: 'shout', wind: [16, -1], arcs: [{ at: [16, 30], r: 34, from: 110, to: -4, thick: 6 }] },
      skill_c: { hip: [2, 15], lean: 60, tilt: -30, footN: [-13, 0], footF: [14, 0], handN: [20, 16], handF: [23, 12], weapon: -26, face: 'shout', wind: [5, 9], prop: 'rear' },
      // It rears over its hind legs, and falls on the plate
      super_a: { hip: [-11, 4], lean: 6, tilt: -12, footN: [-15, 0], footF: [4, 3], handN: [-14, -17], handF: [15, -21], weapon: 46, face: 'shout', wind: [1, -15], prop: 'rear' },
      super_b: { hip: [2, 17], lean: 64, tilt: -36, footN: [-16, 0], footF: [15, 0], handN: [21, 15], handF: [25, 8], weapon: -26, face: 'shout', wind: [5, 11] },
      super_c: { hip: [-6, 4], lean: 30, tilt: -24, footN: [-14, 0], footF: [10, 0], handN: [17, -17], handF: [22, -13], weapon: 34, face: 'shout', wind: [3, -14], prop: 'rear' },
      super_d: { hip: [5, 14], lean: 58, tilt: -40, footN: [-17, 0], footF: [18, 0], handN: [-19, -9], handF: [26, 2], weapon: -8, face: 'shout', wind: [14, -10], arcs: [{ at: [6, 22], r: 50, from: 170, to: -20, thick: 11 }, { at: [6, 22], r: 37, from: 190, to: 20, thick: 5 }] },
      sky_a: { hip: [-6, 3], lean: 20, tilt: -6, footN: [-9, 9], footF: [5, 14], handN: [-10, -18], handF: [14, -20], weapon: 30, face: 'shout', wind: [3, -11] },
      sky_c: { hip: [2, 4], lean: 72, tilt: -34, footN: [-15, 14], footF: [-6, 17], handN: [15, 18], handF: [22, 13], weapon: 0, face: 'shout', wind: [6, 14], arcs: [{ at: [12, 20], r: 42, from: 120, to: -62, thick: 8 }] },
      power_b: { hip: [-9, 5], lean: 14, tilt: -28, footN: [-16, 0], footF: [12, 0], handN: [-20, -10], handF: [21, -14], weapon: 40, face: 'shout', wind: [0, -16], prop: 'rear' },
      // It looks at the hour in its own hand
      win_b: { hip: [-7, 5], lean: 26, tilt: 6, footN: [-13, 0], footF: [8, 0], handN: [14, -4], handF: [18, -15], weapon: 74, wind: [4, -12] },
    },
    fx: HUNT_FX,
  },
  {
    colors: [
      { skin: '#f4ecf2', hair: '#c79aa8', primary: '#8a1238', secondary: '#220618', accent: '#ff3352', metal: '#f0a03a', boot: '#3a1230', glow: '#8ff4ff' },
      { skin: '#e9fff4', hair: '#8ab8c0', primary: '#f0f2ff', secondary: '#23285e', accent: '#22d67a', metal: '#7fb2e0', boot: '#39408a', glow: '#ffe98a' },
    ],
    aura: [['#ff3352', '#ffd9a0'], ['#22d67a', '#f0fff4']],
    line: ['#2a0614', '#12183f'],
    tones: PULSE,
    kit: pulseKit,
    head: {
      calm: PULSE_HEAD,
      shout: {
        18: 'PPWWkkkkkkkkkkkkkkwP..',
        19: '.PWkRkRkRkRkRkRkRkkP..',
        20: '.PWkmnkrrrrrrrrkmnkP..',
        21: '.PPkmnnkrrrrrrkmnnkP..',
        22: '..PkkmnkrrrrrrkmnkkP..',
        23: '...PkmnkkRkRkkkmnkP...',
        24: '....kkmnkkkkkkmnkk....',
        25: '......kn......kn......',
      },
      hurt: {
        13: 'PWwwkkkwwwwwwwwkkkwwP.',
        14: 'PWwwwwkkkwwwkkkwwwwwP.',
        15: 'PWwwkkkkwwwwwkkkkwwwP.',
      },
    },
    headAt: [2, 3],
    palette: (c) => {
      const m = warmOf(c);
      return { n: m.brass[2], m: m.brass[1], M: m.brass[0], w: hex(c.skin), W: hex(c.hair), k: m.ink, g: m.glass, R: m.blood[1], r: m.blood[0], P: m.coat[1] };
    },
    face: [2, 62],
    poses: {
      stand: { hip: [0, -1], lean: 6, tilt: -2, footN: [-7, 0], footF: [7, 0], handN: [-13, 5], handF: [14, 5], wind: [8, -7] },
      light_c: { hip: [5, 1], lean: 20, tilt: -6, footF: [14, 0], footN: [-9, 0], handN: [-11, 5], handF: [18, 0], wind: [12, -2] },
      light2_c: { hip: [7, 3], lean: 26, tilt: -8, footF: [16, 0], footN: [-11, 0], handN: [17, 4], handF: [9, -8], prop: 'stab', face: 'shout', wind: [13, -1] },
      low_c: { hip: [0, 12], lean: 24, tilt: -8, footF: [16, 0], footN: [-10, 0], handN: [-8, 8], handF: [16, 10], prop: 'down', wind: [9, 4] },
      heavy_a: { hip: [-4, -3], lean: -16, tilt: 4, footN: [-9, 0], footF: [8, 3], handN: [-13, -8], handF: [9, -12], prop: 'open', face: 'shout', wind: [3, -10] },
      heavy_c: { hip: [9, 5], lean: 38, tilt: -14, footF: [18, 0], footN: [-13, 0], handN: [16, 8], handF: [18, 1], prop: 'stab', face: 'shout', wind: [15, 0], arcs: [{ at: [10, 26], r: 38, from: 126, to: -30, thick: 8 }, { at: [10, 26], r: 29, from: 116, to: -30, thick: 4, color: '#ffb84a' }] },
      sweep_c: { hip: [2, 13], lean: 34, tilt: -12, footF: [15, 0], footN: [-13, 0], handN: [15, 11], handF: [-10, 6], prop: 'down', face: 'shout', wind: [8, 8], arcs: [{ at: [4, 5], r: 48, from: 196, to: 352, thick: 7, flat: 0.22 }] },
      air_light_c: { hip: [2, -2], lean: 18, tilt: -6, footN: [-6, 9], footF: [3, 13], handN: [-10, 0], handF: [17, 6], prop: 'stab', wind: [7, 7] },
      air_heavy_a: { hip: [0, -3], lean: -12, footN: [-7, 9], footF: [4, 13], handN: [-13, -7], handF: [9, -13], prop: 'open', face: 'shout', wind: [4, 6] },
      air_heavy_c: { hip: [3, -1], lean: 42, tilt: -16, footN: [-11, 13], footF: [-2, 16], handN: [13, 13], handF: [17, 8], prop: 'down', face: 'shout', wind: [8, 11], arcs: [{ at: [8, 22], r: 38, from: 104, to: -64, thick: 8 }] },
      // The gear comes out of the chest, already turning
      special_a: { hip: [-4, 2], lean: -14, tilt: 6, footN: [-11, 0], footF: [7, 0], handN: [-6, 0], handF: [3, 3], prop: 'curl', wind: [3, -7] },
      special_c: { hip: [6, 6], lean: 34, tilt: -14, footF: [16, 0], footN: [-12, 0], handN: [14, 12], handF: [18, 6], prop: 'down', face: 'shout', wind: [14, 2], arcs: [{ at: [12, 24], r: 27, from: 150, to: -40, thick: 7, color: '#ffb84a' }] },
      skill_a: { hip: [0, 4], lean: 16, tilt: 12, footN: [-9, 0], footF: [9, 0], handN: [-2, 3], handF: [6, 2], prop: 'curl', wind: [2, -8] },
      skill_c: { hip: [0, -9], lean: -4, tilt: -12, footN: [-6, 7], footF: [6, 10], handN: [-17, -4], handF: [17, -6], prop: 'open', face: 'shout', wind: [3, -14] },
      // Lifted by his legs, he turns the ring as a conductor would
      super_a: { hip: [-1, 6], lean: 12, tilt: 8, footN: [-10, 0], footF: [10, 0], handN: [1, 2], handF: [7, 1], prop: 'curl', wind: [2, -10] },
      super_b: { hip: [-2, -13], lean: -10, tilt: -10, footN: [-8, 11], footF: [3, 14], handN: [-16, -7], handF: [16, -9], prop: 'lift', face: 'shout', wind: [7, -14] },
      super_c: { hip: [2, -10], lean: 14, tilt: -4, footN: [-3, 9], footF: [8, 11], handN: [12, -11], handF: [17, 4], prop: 'lift', face: 'shout', wind: [-7, -13] },
      super_d: { hip: [8, 6], lean: 42, tilt: -20, footF: [18, 0], footN: [-14, 0], handN: [16, 5], handF: [17, -5], prop: 'stab', face: 'shout', wind: [16, -6], arcs: [{ at: [6, 26], r: 46, from: 186, to: -42, thick: 11 }, { at: [6, 26], r: 33, from: 160, to: -30, thick: 5, color: '#ffb84a' }] },
      sky_a: { hip: [0, -5], lean: -8, tilt: -4, footN: [-5, 12], footF: [4, 16], handN: [-12, -10], handF: [10, -13], prop: 'open', face: 'shout', wind: [4, -11] },
      sky_c: { hip: [2, -2], lean: 48, tilt: -18, footN: [-12, 15], footF: [-5, 18], handN: [11, 14], handF: [16, 9], prop: 'down', face: 'shout', wind: [7, 14], arcs: [{ at: [12, 18], r: 36, from: 116, to: -72, thick: 9 }] },
      sky_d: { hip: [2, -2], lean: 44, tilt: -14, footN: [-10, 16], footF: [-4, 19], handN: [15, 10], handF: [11, 14], prop: 'stab', face: 'shout', wind: [9, 14], arcs: [{ at: [12, 18], r: 36, from: 116, to: -72, thick: 9 }] },
      power_b: { hip: [0, -13], lean: -12, tilt: -16, footN: [-7, 10], footF: [6, 13], handN: [-17, 3], handF: [16, 2], prop: 'lift', face: 'shout', wind: [2, -16] },
      // Over everybody, with a hand on the heart
      win_b: { hip: [0, -11], lean: -2, tilt: -6, footN: [-4, 9], footF: [5, 12], handN: [-13, -9], handF: [7, 6], prop: 'lift', wind: [5, -9] },
    },
    fx: PULSE_FX,
  },
];
