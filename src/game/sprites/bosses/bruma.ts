// ============================================================================
// Bruma, the Fog Shepherd. Very tall, wrapped in felt and raw wool, behind the
// skull of a sheep with two warm lights in it. She has no feet: the robe turns
// into fog before it gets to the floor. From the crook hangs the lantern that
// calls the lost ones. The colors go from the fog of every day to a storm
// cloud with light inside, and to the first mist, that is almost only light.
// ============================================================================

import { clamp, seg, TAU, wrap, type BossArt, type FxArt } from '../art';
import { along, dark, lerp, type Colors, type Kit } from '../kit';
import { hex, type RGBA } from '../pixels';
import { ramp, type Bones, type FullPose, type Pt, type Ramp, type RigPainter } from '../rig';

// ----------------------------------------------------------------- the cloth

/** So thin that nothing is painted: she has no legs. */
const THREAD = 0.001;

/** A layer of the robe: from the waist to `to` of the way to the floor. */
interface Layer {
  to: number;
  /** Half width at the hem. */
  wide: number;
  folds: number;
  cloth: Ramp;
  /** Color of the border, and how deep its waves are. */
  trim: Ramp;
  wave: number;
}

/** How a cloth hangs: where it starts, where it goes and how it bends. */
interface Fall {
  top: Pt;
  d: Pt;
  side: Pt;
  long: number;
  /** The middle at a height, from 0 to 1, and half of its width there. */
  bend: (t: number) => number;
  half: (t: number, wide: number) => number;
  at: (t: number, u: number, wide: number) => Pt;
}

function cloth(top: Pt, d: Pt, long: number, bend: Fall['bend'], half: Fall['half']): Fall {
  const side: Pt = [d[1], -d[0]];
  const at = (t: number, u: number, wide: number): Pt => {
    const s = bend(t) + u * half(t, wide);
    return [top[0] + d[0] * long * t + side[0] * s, top[1] + d[1] * long * t + side[1] * s];
  };
  return { top, d, side, long, bend, half, at };
}

const isUp = (b: Bones) => b.ground[1] - (b.footN[1] + b.footF[1]) / 2 > 7 * b.zoom;

/** The robe, from the waist to between the feet. */
function robeFall(b: Bones, pose: FullPose, phase: number): Fall {
  const z = b.zoom;
  const feet = lerp(b.footN, b.footF, 0.5);
  const top: Pt = lerp(b.hip, b.neck, 0.12);
  const [dx, dy] = [feet[0] - top[0], feet[1] - top[1]];
  const d1 = Math.hypot(dx, dy) || 1;
  const up = isUp(b) || Math.abs(pose.spin) > 20;
  // Standing, the hem is always level with the floor and the cloth leans to get there
  const d: Pt = up ? [dx / d1, dy / d1] : [0, 1];
  const lean = up ? 0 : dx;
  const step = Math.hypot(b.footF[0] - b.footN[0], b.footF[1] - b.footN[1]) / 2;
  return cloth(
    top,
    d,
    Math.max(9 * z, up ? d1 + 3 * z : dy),
    (t) => lean * t + (-pose.wind[0] * 0.3 * t * t + Math.sin(phase * 0.9 + t * 4) * 0.8 * t) * z,
    (t, wide) => (5.4 + (wide - 5.4) * Math.pow(Math.max(0, t), up ? 0.4 : 0.6)) * z + (up ? -6.5 * z * t * t : step * 0.7 * t)
  );
}

/** The cape, from the shoulders. The wind lifts it. */
function capeFall(b: Bones, pose: FullPose, phase: number): Fall {
  const z = b.zoom;
  const back = clamp(pose.wind[0] * 2.3 + Math.max(0, pose.wind[1]) * 4 + Math.min(0, pose.wind[1]) * 0.8, -24, 104) + Math.sin(phase) * 2.5 + pose.spin;
  const a = (back * Math.PI) / 180;
  return cloth([b.neck[0] - 2 * z, b.neck[1] + 5 * z], [-Math.sin(a), Math.cos(a)], 37 * z, (t) => (Math.sin(phase + t * 5) * 1.6 - 2.5) * t * z, (t, wide) => (6 + (wide - 6) * Math.pow(t, 0.7)) * z);
}

function layer(p: RigPainter, z: number, floor: number, f: Fall, l: Layer): void {
  const corners = [f.at(0, -1, l.wide), f.at(0, 1, l.wide), f.at(l.to + 0.08, -1, l.wide), f.at(l.to + 0.08, 1, l.wide), f.at(l.to * 0.6, -1, l.wide), f.at(l.to * 0.6, 1, l.wide)];
  const [x0, x1] = [Math.min(...corners.map((q) => q[0])) - 3 * z, Math.max(...corners.map((q) => q[0])) + 3 * z];
  const [y0, y1] = [Math.min(...corners.map((q) => q[1])) - 3 * z, Math.min(floor, Math.max(...corners.map((q) => q[1])) + 3 * z)];
  // Bend and width by height, once: there are many pixels
  const N = 48;
  const bend: number[] = [];
  const half: number[] = [];
  for (let i = 0; i <= N; i++) {
    bend.push(f.bend((i / N) * (l.to + 0.1)));
    half.push(f.half((i / N) * (l.to + 0.1), l.wide));
  }
  for (let y = Math.floor(y0); y <= y1; y++) {
    for (let x = Math.floor(x0); x <= x1; x++) {
      const ox = x - f.top[0];
      const oy = y - f.top[1];
      const t = (ox * f.d[0] + oy * f.d[1]) / f.long;
      if (t < 0 || t >= l.to) continue;
      const i = Math.round((t / (l.to + 0.1)) * N);
      const u = (ox * f.side[0] + oy * f.side[1] - bend[i]) / half[i];
      if (u > 1 || u < -1) continue;
      const pleat = (u * 0.5 + 0.5) * l.folds;
      const k = pleat - Math.floor(pleat);
      const away = Math.abs(k - 0.5);
      // Every fold ends in a tongue of its own
      const hem = l.to - l.wave * 4 * away * away;
      if (t > hem) continue;
      const c = (hem - t) * f.long < 2 * z ? l.trim : l.cloth;
      const lit = t > 0.1 + away * 0.3;
      p.px(x, y, lit && k > 0.6 && u > -0.5 ? c[2] : (lit && k < 0.24) || u < -0.72 ? c[0] : c[1]);
    }
  }
  p.end();
}

/** Curls of raw wool, one over another: the light is on the ones of above. */
function wool(p: RigPainter, z: number, curls: Array<[x: number, y: number, r: number]>, c: Ramp, deep: RGBA): void {
  const line: Ramp = [deep, deep, deep];
  for (const [x, y, r] of curls) {
    p.ball([x, y], r * z, c);
    // Each one ends in a small turn
    p.limb([x + 0.45 * r * z, y - 0.1 * r * z], [x + 0.3 * r * z, y + 0.4 * r * z], 0.55 * z, 0.55 * z, line);
    p.limb([x + 0.3 * r * z, y + 0.4 * r * z], [x - 0.2 * r * z, y + 0.4 * r * z], 0.55 * z, 0.55 * z, line);
    p.end(line[0]);
  }
}

/** Fog that comes out from under the robe, where the feet should be. */
function fog(p: RigPainter, z: number, f: Fall, up: boolean, wide: number, phase: number, c: Ramp): void {
  const puff = (q: Pt, r: number) => {
    p.ball(q, r * z, c);
    p.end(c[0]);
  };
  if (up) {
    // In the air it is a tail that gets thinner
    for (let k = 6; k >= 0; k--) puff(f.at(0.94 + k * 0.075, Math.sin(phase + k * 1.1) * 0.5 - k * 0.1, wide), 4.6 - k * 0.55);
    return;
  }
  const swell = (k: number) => Math.sin(phase * 1.3 + k * 2) * 0.5;
  // Two that stay behind, the big ones, and the small ones in front of them
  for (const [u, r, y] of [[-1.62, 2, 0.2], [-1.32, 2.8, 0.6], [1.12, 3.2, 0.6], [-1, 4.4, 1.4], [0.72, 4.8, 1.8], [-0.42, 5, 2], [0.18, 4.2, 1.4], [-0.74, 2.7, 0], [0.5, 2.9, 0], [-0.1, 2.4, 0], [1, 2.2, 0]]) {
    const q = f.at(1, u, wide);
    puff([q[0], q[1] - (r + y - 3.6) * z], r + swell(u * 3));
  }
}

function kit(c: Colors): Kit {
  const fleece = ramp(c.hair);
  const robe = ramp(c.primary);
  const felt = ramp(c.secondary);
  const amber = ramp(c.accent);
  const mist = ramp(c.boot);
  const shade = dark(fleece);
  const wood = dark(amber);
  const iron = dark(felt);
  const light: Ramp = [hex(c.accent), hex(c.glow), hex('#ffffff')];
  return {
    body: { legs: [15, 15.5], arms: [11, 11], legR: [THREAD, THREAD, THREAD], armR: [3.4, 3, 4.2], torso: 19, waist: 4.8, chest: 6.8, shoulder: 6 },
    upper: felt,
    fore: felt,
    hand: robe,
    handR: 2.5,
    thigh: robe,
    shin: robe,
    boot: robe,
    bootR: THREAD,
    trunk: (u) => (u < 0.2 ? robe : felt),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      // The cape down her back, with wool at the hem
      layer(p, z, b.ground[1], capeFall(b, pose, ph), { to: 1, wide: 12, folds: 5, cloth: dark(felt), trim: fleece, wave: 0.09 });
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      const f = robeFall(b, pose, ph);
      layer(p, z, b.ground[1], f, { to: 0.98, wide: 13, folds: 6, cloth: robe, trim: mist, wave: 0.03 });
      fog(p, z, f, isUp(b), 12.5, ph, mist);
      layer(p, z, b.ground[1], f, { to: 0.68, wide: 11.6, folds: 5, cloth: felt, trim: fleece, wave: 0.14 });
      // A stole down the front, and the rope with its bells
      const [q, w] = [f.at(0.02, 0.36, 10), f.at(0.5, 0.42, 10)];
      p.limb(q, w, 1.9 * z, 2.3 * z, robe);
      p.end();
      p.limb(f.at(0.03, -1, 6), f.at(0.03, 1, 6), 1.4 * z, 1.4 * z, wood);
      p.end();
      for (const [u, t] of [[-0.5, 0.2], [0.05, 0.25]]) {
        const at = f.at(t, u, 9);
        p.limb(f.at(0.05, u, 7), at, 0.5 * z, 0.5 * z, wood);
        p.limb([at[0], at[1] - 1.2 * z], [at[0], at[1] + 1 * z], 1.1 * z, 1.9 * z, amber);
        p.end();
      }
      // The far half of the mantle, and what falls on the chest
      const [x, y] = b.neck;
      const [fx, fy] = b.shoulderF;
      wool(p, z, [[fx + 6 * z, fy + 3.4 * z, 3.6], [fx + 5 * z, fy - 1 * z, 3.8]], shade, shade[0]);
      wool(p, z, [[x - 3 * z, y + 10 * z, 3.4], [x + 2.6 * z, y + 11 * z, 3.6], [x + 7.4 * z, y + 8.4 * z, 3.4]], [fleece[0], fleece[1], fleece[1]], shade[0]);
      wool(p, z, [[x + 5.4 * z, y + 4 * z, 4.2], [x, y + 5.4 * z, 4.4]], fleece, shade[0]);
    },
    front: (p, b) => {
      const z = b.zoom;
      // The border of the sleeve, and the hand that comes out of it
      p.limb(lerp(b.elbowN, b.handN, 0.68), lerp(b.elbowN, b.handN, 0.8), 4.2 * z, 4.5 * z, fleece);
      p.end();
      p.ball(b.handN, 2.4 * z, robe);
      p.end();
      const [x, y] = b.shoulderN;
      wool(p, z, [[x - 7 * z, y + 5.6 * z, 3.6], [x - 1.6 * z, y + 7.2 * z, 3.8], [x + 3.4 * z, y + 5.6 * z, 3.4]], [fleece[0], fleece[1], fleece[1]], shade[0]);
      wool(p, z, [[x - 7.4 * z, y - 0.4 * z, 4.2], [x + 2.4 * z, y - 0.2 * z, 4], [x - 2.4 * z, y + 1 * z, 4.6]], fleece, shade[0]);
    },
    weapon: (p, b, pose) => {
      if (pose.weapon < -80) return; // In the portraits it would cover her face
      const z = b.zoom;
      const a = b.turn(pose.weapon);
      const top = along(b.handN, a, 25 * z);
      p.limb(along(b.handN, a, -21 * z), top, 1.1 * z, 1.3 * z, wood);
      p.end();
      // The hook, that opens ahead
      const mid = along(top, a - 90, 5.4 * z);
      let last = top;
      for (let k = 1; k <= 7; k++) {
        const next = along(mid, a + 90 - k * 31, 5.4 * z);
        p.limb(last, next, (1.5 - k * 0.06) * z, (1.5 - k * 0.06) * z, wood);
        last = next;
      }
      p.end();
      // The lantern always hangs straight, but for the wind
      const sway = -90 - clamp(pose.wind[0] - 9, -12, 12) * 2.4;
      const cap = along(last, sway, 2.6 * z);
      const base = along(cap, sway, 7.4 * z);
      p.limb(last, cap, 0.5 * z, 0.5 * z, iron);
      p.limb(cap, along(cap, sway, 1.8 * z), 1 * z, 3.4 * z, iron);
      p.end();
      p.limb(along(cap, sway, 3.4 * z), along(cap, sway, 6 * z), 2.9 * z, 2.9 * z, light);
      p.end();
      p.limb(along(base, sway + 90, 2.4 * z), along(base, sway - 90, 2.4 * z), 1 * z, 1 * z, iron);
      p.end();
    },
  };
}

const HEAD: BossArt['head'] = {
  calm: [
    '........qqqqoo............',
    '......qqqoooooooo.........',
    '.....qqooooooooooO........',
    '....qqoooooOOihihihO......',
    '...qqooooOOihnnnnnhih.....',
    '...qoooOOihnnnnnnnnnhh.BB.',
    '...qooObbbddnmmmmnnmnnbbdB',
    '..qooObbdddddmmmmmnmmmbBdd',
    '..qoObbBBBBbddmmmmnmmmMbBd',
    '..oobBbbddBbbdMkkkmnmkkkbd',
    '..oobBbdBdBBbdkkkkkmkkkkbb',
    '..oobBbBBBdBbdkggakmkgakBb',
    '..oObBbbbbdBbbkggakmkgakB.',
    '..oOBbBBBBBbbBkkkkmnmkkk..',
    '...OoBbbbbbbBmMkkmmnmMkM..',
    '...ooOBBBBBBMmmMmmmnmmM...',
    '...oooOhhihhhMmmMmmnnmMM..',
    '....oohihhhihhMmmmmnnmmM..',
    '....Ohhhhihhhh.MmmmmnnmmM.',
    '.....hhihhhhhh..MmmmmnnmM.',
    '.....hhhhhhhHh..MMmmmmnkM.',
    '......hhHhhhHh...MMmmkmkM.',
    '......hHhhhHH.....MMMmmM..',
    '.......hhhhH........MMM...',
  ],
  shout: {
    9: '..oobBbbddBbbdkkkkkmkkkkbd',
    10: '..oobBbdBdBBbdkgggkmkggkbb',
    11: '..oobBbBBBdBbdgwwggmgwwgBb',
    12: '..oObBbbbbdBbbgwwggmgwwgB.',
    13: '..oOBbBBBBBbbBkgggknkggk..',
  },
  hurt: {
    11: '..oobBbBBBdBbdkkkkkmkkkkBb',
    12: '..oObBbbbbdBbbkaakkmkaakB.',
  },
};

const palette = (c: Colors): Record<string, RGBA> => {
  const felt = ramp(c.secondary);
  const horn = dark(ramp(c.accent));
  return { O: felt[0], o: felt[1], q: felt[2], B: horn[0], b: horn[1], d: horn[2] };
};

// --------------------------------------------------------- sheep, and fog

type Puff = [x: number, y: number, r: number];

/** What a flock is made of: fog from light to dark, its line, the face, and the light in the eyes. */
interface Fleece {
  fog: [light: RGBA, base: RGBA, dark: RGBA];
  line: RGBA;
  face: [lit: RGBA, face: RGBA];
  glow: RGBA;
  horn: [lit: RGBA, horn: RGBA];
}

const W = hex('#ffffff');
const far = (x: number, y: number) => Math.sqrt(x * x + y * y);
/** What each frame needs, worked out once. `t` goes from 0 to a whole turn. */
const turns = <T,>(frames: number, make: (t: number, n: number) => T): T[] => Array.from({ length: frames }, (_, n) => make((n / frames) * TAU, n));
/** Every day. */
const DAY: Fleece = { fog: [W, hex('#dce7f0'), hex('#a3b7cc')], line: hex('#34415e'), face: [hex('#66779a'), hex('#414e6e')], glow: hex('#ffc95c'), horn: [hex('#d9a35c'), hex('#a06c3a')] };
/** Awakened: heavier, so that phase 2 turns the body into storm and what shines into light. */
const THICK: Fleece = { fog: [hex('#e2eaf2'), hex('#8c9fb6'), hex('#5f7190')], line: hex('#1f2740'), face: [hex('#4c5a7c'), hex('#2c3552')], glow: hex('#ffd77a'), horn: [hex('#f2d9a0'), hex('#b98d50')] };
/** Phase 2: a storm that has a lamp inside. */
const STORM: Fleece = { fog: [hex('#a9b9ee'), hex('#5f74bc'), hex('#3a4a8e')], line: hex('#10143a'), face: [hex('#3a4684'), hex('#1c2354')], glow: hex('#ffd35c'), horn: [hex('#fff0b8'), hex('#f0ae3a')] };

/** Round clouds, the first one in front. `seam`, the color between one and the next. */
function puffs(x: number, y: number, list: Puff[], c: Fleece, seam = c.fog[2]): RGBA | null {
  for (let i = 0; i < list.length; i++) {
    const q = list[i];
    const r = q[2];
    const dx = x - q[0];
    if (dx > r || dx < -r) continue;
    const dy = y - q[1];
    const d = dx * dx + dy * dy;
    if (d > r * r) continue;
    if (d > (r - 1.1) * (r - 1.1)) {
      for (let k = i + 1; k < list.length; k++) if (far(x - list[k][0], y - list[k][1]) < list[k][2] - 0.6) return seam;
      return c.line;
    }
    const lit = (dx * 0.45 - dy * 0.9) / r;
    return lit > 0.36 ? c.fog[0] : lit < -0.4 ? c.fog[2] : c.fog[1];
  }
  return null;
}

/** A horn that turns on itself. `tight` is how close its turns are. */
function coil(x: number, y: number, r: number, tight: number, c: Fleece): RGBA | null {
  const d = far(x, y);
  if (d > r) return null;
  if (d > r - 1.1) return c.line;
  const turn = wrap(d * tight - Math.atan2(y, x) / TAU, 1);
  return turn < 0.34 && d > 0.9 ? c.line : turn > 0.72 || y < -r * 0.3 ? c.horn[0] : c.horn[1];
}

const BODY: Puff[] = [[-1, 4, 7], [-9, 3, 6.4], [6.5, 1, 7.2], [-14.5, -2, 5.4], [-7, -5.4, 7.4], [2.4, -6.4, 7.6]];
const CAP: Puff[] = [[13.5, -11.4, 3.8], [10, -8.6, 4.4]];

/** A sheep that looks to the right, about 40 x 30, with the middle in its belly. `run` moves the legs. */
function sheep(x: number, y: number, run: number, c: Fleece, horned = false): RGBA | null {
  // The face, long and dark
  const hx = x - 16;
  const hy = y + 4.6;
  const fx = hx * 0.86 + hy * 0.5;
  const fy = -hx * 0.5 + hy * 0.86;
  const head = (fx / 4.9) ** 2 + (fy / 7.4) ** 2;
  if (horned) {
    const horn = coil(x - 9.4, y + 5.6, 5.8, 0.36, c);
    if (horn) return horn;
  }
  if (head < 1) {
    if (far(hx - 1.6, hy + 1.2) < 1.7) return far(hx - 1.9, hy + 1.5) < 0.9 ? W : c.glow;
    return head > 0.74 ? c.line : fx > 1.2 ? c.face[0] : c.face[1];
  }
  const cap = puffs(x, y, CAP, c);
  if (cap) return cap;
  if (!horned) {
    const ear = ((x - 9.4) / 4.2) ** 2 + ((y + 3.4 - (x - 9.4) * -0.3) / 2) ** 2;
    if (ear < 1) return ear > 0.5 ? c.line : c.face[0];
  }
  const body = puffs(x, y, BODY, c);
  if (body) return body;
  if (y < 4) return null;
  for (let k = 0; k < 4; k++) {
    const at = [-11, 7, -7, 10][k];
    const swing = Math.sin(run + (k % 2) * 2.4 + (k > 1 ? 0.7 : 0));
    const d = seg(x, y, at, 6, at + swing * 7, 14 - Math.max(0, swing) * 2.5);
    if (d < 2) return d > 1.1 ? c.line : c.face[k > 1 ? 1 : 0];
  }
  return null;
}

/** Where a sheep is: its middle, its size, how much it is turned and the phase of its legs. */
interface Place {
  x: number;
  y: number;
  size: number;
  cos: number;
  sin: number;
  run: number;
}

const place = (x: number, y: number, size: number, a: number, run: number): Place => ({ x, y, size, cos: Math.cos(a), sin: Math.sin(a), run });

function sheepAt(x: number, y: number, q: Place, c: Fleece, horned = false): RGBA | null {
  const dx = (x - q.x) / q.size;
  const dy = (y - q.y) / q.size;
  if (dx * dx + dy * dy > 560) return null;
  return sheep(dx * q.cos + dy * q.sin, -dx * q.sin + dy * q.cos, q.run, c, horned);
}

/** The lost lantern: a cap, the glass with its flame, and the foot. */
function lantern(x: number, y: number, n: number, c: Fleece): RGBA | null {
  if (Math.abs(far(x, y + 11) - 2.4) < 0.8 && y < -10) return c.line;
  if (y > -10 && y < -5) return Math.abs(x) < (y + 11) * 1.25 + 0.6 ? (Math.abs(x) > (y + 11) * 1.25 - 0.8 || y > -6.2 ? c.line : x > 0 ? c.face[0] : c.face[1]) : null;
  if (y >= -5 && y < 5) {
    const w = 5.6 - Math.abs(y) * 0.16;
    if (Math.abs(x) > w) return null;
    if (Math.abs(x) > w - 1.1) return c.line;
    const flame = far(x / 2.7, (y - 1.4 + Math.sin(n * 2.1 + y) * 0.5) / 4.4);
    return flame < 0.62 ? W : flame < 1.15 ? hex('#ffeaa6') : c.glow;
  }
  return y >= 5 && y < 8.4 && Math.abs(x) < 6.6 ? (y < 6 || y > 7.4 || Math.abs(x) > 5.4 ? c.line : c.face[0]) : null;
}

const bell = (x: number, y: number, r: number, c: Fleece): RGBA | null => {
  // `r` is half of its height; it hangs from (0, -r)
  const v = (y + r) / (2 * r);
  if (v < 0 || v > 1.24) return null;
  if (v > 1) return Math.abs(x) < r * 0.24 ? c.line : null;
  const w = r * (Math.sqrt(Math.min(1, v * 2.6)) * 0.64 + v * v * 0.2 + (v > 0.84 ? 0.12 : 0));
  if (Math.abs(x) > w) return null;
  if (Math.abs(x) > w - 1 || v < 0.09 || v > 0.92) return c.line;
  return v > 0.74 ? c.horn[1] : x > w * 0.1 && x < w * 0.55 ? W : x < -w * 0.3 ? c.horn[1] : c.glow;
};

const LEAP: Place[] = [[12, -0.52, 0], [0, -0.62, 1.8], [-3, -0.68, 3.6], [-1, -0.32, 5.4]].map(([y, a, run]) => place(-1, y, 1, a, run));
const LEAP2: Place[] = [[14, -0.56, 0], [0, -0.66, 1.8], [-4, -0.72, 3.6], [-1, -0.36, 5.4]].map(([y, a, run]) => place(-1, y, 1.24, a, run));
/** The hole of fog that a sheep comes out of. */
const HOLE: Puff[] = [[-7, 23, 6.4], [6, 23.6, 7], [0, 22, 6], [-14, 25, 5.4], [14, 25, 5.8]];
const HOLE2: Puff[] = HOLE.map(([x, y, r]) => [x * 1.26, y * 1.26, r * 1.24]);
const TAIL = turns(4, (t): Puff[] => [[2, 5 + Math.sin(t) * 0.8, 5], [-4, 1 - Math.sin(t), 4.6], [-10, 4 + Math.sin(t + 1), 3.6], [-15, 1 + Math.sin(t + 2), 2.6], [-19.5, 3, 1.8]]);
const TAIL2 = turns(4, (t): Puff[] => [[-6, 5 + Math.sin(t) * 1.4, 6], [-13, -1 - Math.sin(t) * 1.4, 5], [-19, 4 + Math.sin(t + 1), 3.8], [-25, 0, 2.6]]);

/** The wave: three that run, what they step on, and the big cloud that pushes them. */
const HERD = turns(4, (t) => ({
  floor: [[31, 32, 5.4], [22 + Math.sin(t) * 2, 31, 7], [10, 32 + Math.cos(t), 8], [-3 + Math.sin(t + 1) * 2, 31, 7], [-16, 31.6, 8.6], [-29 + Math.sin(t), 31, 7]] as Puff[],
  run: [place(14, 9 + Math.sin(t) * 1.6, 1, 0.06, t), place(2, -9 + Math.sin(t + 1.8) * 1.8, 1, -0.12, t + 2), place(-15, 8 + Math.sin(t + 3.4) * 1.6, 0.92, 0, t + 4)],
  wave: [[-12, -10 + Math.sin(t) * 1.5, 9], [-21, 0, 10], [-29, 11 + Math.sin(t + 2), 8.6], [-34, 22, 5]] as Puff[],
}));
const bigger = (list: Puff[], k: number): Puff[] => list.map(([x, y, r]) => [x * k, y * k, r * k]);
const HERD2 = HERD.map((h) => ({ floor: bigger(h.floor, 1.3), run: h.run.map((q) => ({ ...q, x: q.x * 1.36, y: q.y * 1.3, size: q.size * 1.26 })), wave: bigger(h.wave, 1.32) }));

function herd(x: number, y: number, h: (typeof HERD)[number], c: Fleece, horned: boolean): RGBA | null {
  return puffs(x, y, h.floor, c, c.glow) ?? sheepAt(x, y, h.run[0], c, horned) ?? sheepAt(x, y, h.run[1], c, horned) ?? sheepAt(x, y, h.run[2], c, horned) ?? puffs(x, y, h.wave, c);
}

function leap(x: number, y: number, q: Place, hole: Puff[], lip: number, c: Fleece, horned: boolean): RGBA | null {
  const fog = puffs(x, y, hole, c, horned ? c.glow : c.fog[2]);
  return (fog && y > lip + Math.abs(x) * 0.16 ? fog : null) ?? sheepAt(x, y, q, c, horned) ?? fog;
}

/** Before awakening, the names of `SHOTS`. */
const shots: Record<string, FxArt> = {
  // A lantern, and the fog that follows it, thinner and thinner
  wisp: { frames: 4, w: 44, h: 30, at: (n, x, y) => lantern(x - 9, y - 1, n, DAY) ?? puffs(x, y, TAIL[n], DAY) },
  flock: { frames: 4, w: 46, h: 48, standing: true, at: (n, x, y) => leap(x, y, LEAP[n], HOLE, 15, DAY, false) },
  stampede: { frames: 4, w: 78, h: 60, standing: true, at: (n, x, y) => herd(x, y, HERD[n], DAY, false) },
};

const BANK = turns(4, (t): Puff[] => [[-20, 13, 7 + Math.sin(t)], [2, 13, 8 + Math.sin(t + 2)], [22, 14, 7 + Math.sin(t + 4)], [-32, 14, 6], [-10, 6, 9 + Math.sin(t + 1)], [13, 7, 9 + Math.sin(t + 3)], [32, 14, 6], [1, -3, 8 + Math.sin(t + 5)], [-22, 5, 7]]);

/** The same shots once she is awake, and what goes around her moves. */
const fx: Record<string, FxArt> = {
  wisp: {
    frames: 4,
    w: 58,
    h: 44,
    at: (n, x, y) => {
      const lamp = lantern((x - 12) / 1.2, (y - 1) / 1.2, n, THICK);
      if (lamp) return lamp;
      // A ring of fog keeps the light
      const d = far(x - 12, y - 1);
      if (d < 18) {
        const a = Math.atan2(y - 1, x - 12);
        const ring = 16 + Math.sin(a * 5 + (n / 4) * TAU) * 1.7;
        if (d < ring && d > ring - 4) return d > ring - 1.1 ? THICK.line : a < -0.4 && a > -2.4 ? THICK.fog[0] : THICK.fog[1];
        if (d < ring) return d > ring - 5.4 ? THICK.glow : null;
      }
      return puffs(x, y, TAIL2[n], THICK, THICK.glow);
    },
  },
  flock: { frames: 4, w: 58, h: 60, standing: true, at: (n, x, y) => leap(x, y, LEAP2[n], HOLE2, 19, THICK, true) },
  stampede: { frames: 4, w: 104, h: 78, standing: true, at: (n, x, y) => herd(x, y, HERD2[n], THICK, true) },
  // A bank of fog that rolls
  bank: {
    frames: 4,
    w: 84,
    h: 34,
    standing: true,
    at: (n, x, y) => puffs(x, y, BANK[n], THICK, THICK.glow),
  },
  // A bell, and the rings of its voice
  bell: {
    frames: 4,
    w: 66,
    h: 60,
    at: (n, x, y) => {
      const a = [-0.34, 0, 0.34, 0][n];
      const [bx, by] = [x * Math.cos(a) + (y + 20) * Math.sin(a), -x * Math.sin(a) + (y + 20) * Math.cos(a)];
      const own = bell(bx, by - 17, 14, THICK);
      if (own) return own;
      const d = far(x, y);
      const side = Math.abs(Math.atan2(y, Math.abs(x)));
      for (const r of [20 + n * 1.4, 26 + n * 1.4]) if (side < 0.62 && Math.abs(d - r) < 1.5) return Math.abs(d - r) < 0.7 ? W : THICK.glow;
      return null;
    },
  },
};

/** Farther and darker than the rest: she has to be seen in front of it. */
const DEEP: Fleece = { ...STORM, fog: [hex('#6679c4'), hex('#3d4d94'), hex('#28346e')], glow: hex('#d9a24a') };

/** The clouds of a horn as big as her, that turns on itself. They move along it. */
const HORN = turns(4, (_, n) =>
  Array.from({ length: 15 }, (_v, i): Puff => {
    const t = (i + n / 4) / 15; // 0 the root, 1 the tip
    const a = -2.2 + t * 7.4;
    const r = 23 * (1 - t * 0.72);
    return [28 + Math.cos(a) * r, -8 + Math.sin(a) * r * 1.04, 10.6 * (1 - t * 0.72)];
  }).reverse()
);

const crest: FxArt = {
  frames: 4,
  w: 118,
  h: 88,
  at: (n, x, y) => {
    const u = Math.abs(x);
    // A bell hangs from each one
    const swing = Math.sin((n / 4) * TAU) * 2 * Math.sign(x);
    if (y > 24) return bell(u - 35 - swing, y - 33, 7, STORM);
    if (y > 16 && Math.abs(u - 35 - swing * ((y - 16) / 9)) < 1.1) return DEEP.line;
    return puffs(u, y, HORN[n], DEEP, DEEP.glow);
  },
};

/** How it breathes. */
const DREAM = [0, 0.8, 0.4].map((k) => bigger([[-3, 16, 11], [-18, 12, 10], [10, 14, 9], [-29, 2, 9], [-22, -9, 10], [-7, -3, 13], [-11, -18, 11], [4, -14, 11]], 1).map(([x, y, r]): Puff => [x, y, r + k]));

/** Somebody it was very hard to wake up: a sheep of cloud, asleep, with its bell. */
const ultra: FxArt = {
  frames: 3,
  w: 86,
  h: 74,
  standing: true,
  at: (n, x, y) => {
    const own = bell(x - 17 - (n - 1) * 1.4, y - 27, 8, STORM) ?? coil(x - 9, y + 5, 10.4, 0.27, STORM) ?? puffs(x, y, [[18, -14, 5.4], [24, -10, 4]], STORM);
    if (own) return own;
    // The face hangs down, with its eye closed
    const [hx, hy] = [x - 25, y - 3];
    const [fx, fy] = [hx * 0.86 + hy * 0.5, -hx * 0.5 + hy * 0.86];
    const head = (fx / 9.4) ** 2 + (fy / 14.5) ** 2;
    if (head < 1) {
      const ex = x - 26;
      if (Math.abs(ex) < 4.4 && Math.abs(y - 1 - (2.4 - ex * ex * 0.17)) < 1.1) return STORM.glow;
      if (far(x - 30, y - 12) < 1.4) return STORM.line;
      return head > 0.84 ? STORM.line : fx > 3 ? STORM.face[0] : STORM.face[1];
    }
    return puffs(x, y, DREAM[n], STORM, STORM.glow);
  },
};

export const bruma: BossArt = {
  colors: [
    { skin: '#3f4c68', hair: '#ecdfc4', primary: '#9db4ca', secondary: '#55647f', accent: '#ffab3d', metal: '#f6f1e2', boot: '#e2ebf2', glow: '#ffdf96' },
    { skin: '#3a2b22', hair: '#a8ac78', primary: '#8c6a4c', secondary: '#4c3b30', accent: '#3fd08a', metal: '#e9e6cd', boot: '#b9d0b4', glow: '#c4ffd8' },
  ],
  phases: [
    // Thick Fog: the same clothes, with less and less color in them
    [
      { colors: { hair: '#f6f2ea', primary: '#c6d3df', secondary: '#7f8da3', accent: '#ffc561', metal: '#ffffff', boot: '#f6fafc' }, aura: ['#a9c0d6', '#fff0cc'] },
      { colors: { hair: '#c9cf9a', primary: '#b3906a', secondary: '#66733f', accent: '#7dffb0', metal: '#fbf8e4', boot: '#dcefd0' }, aura: ['#7fc98a', '#f2ffd8'] },
    ],
    // Mother of Clouds: a storm, and the light that is inside of it
    [
      { colors: { hair: '#8598d4', primary: '#ffc861', secondary: '#33407c', accent: '#ffc22e', metal: '#fff4d2', boot: '#c4d0fa' }, aura: ['#6f86dc', '#ffe2a0'], line: '#10143a' },
      { colors: { hair: '#6fa078', primary: '#8dffba', secondary: '#1f4a45', accent: '#4dffb0', metal: '#effff0', boot: '#a4dcbc' }, aura: ['#2fb888', '#d4ffe2'], line: '#04261f' },
    ],
    // The First Mist: cloth, wool and fog are the same thing
    [
      { colors: { hair: '#ffffff', primary: '#e4f3ff', secondary: '#a6cff2', accent: '#ffe08a', metal: '#ffffff', boot: '#ffffff' }, aura: ['#c0e4ff', '#ffffff'], line: '#5c9cdc' },
      { colors: { hair: '#ffffff', primary: '#ecffe6', secondary: '#afe2a8', accent: '#a0ffcf', metal: '#ffffff', boot: '#ffffff' }, aura: ['#97f5b4', '#ffffff'], line: '#1f8f5c' },
    ],
  ],
  tones: ['#ffffff', '#ffe08a', '#8ea4ea', '#43539e', '#10143a'],
  kit,
  head: HEAD,
  headAt: [2, 4],
  face: [22, 14],
  palette,
  poses: {
    // Bent over whoever she has in front, the crook ahead
    stand: { hip: [-1, 0], lean: 9, footN: [-4, 0], footF: [5, 0], handN: [19, 6], handF: [11, 10], weapon: 85, wind: [9, -5] },
    crouch: { hip: [-1, 14], lean: 22, tilt: -8, footN: [-7, 0], footF: [7, 0], wind: [9, -2] },
    jump_up: { hip: [0, -1], lean: 6, footN: [-5, 5], footF: [2, 9], handN: [18, 3], handF: [9, 8], weapon: 96, wind: [4, -11] },
    jump_top: { hip: [0, -1], lean: 12, footN: [-9, 8], footF: [-3, 12], handN: [17, 4], handF: [10, 6], weapon: 84, wind: [9, 2] },
    jump_fall: { hip: [0, 0], lean: 3, footN: [-5, 5], footF: [1, 9], handN: [18, 1], handF: [12, 0], weapon: 98, wind: [5, 9] },
    dash: { hip: [5, 5], lean: 34, tilt: -8, footN: [-14, 0], footF: [-5, 0], handN: [15, 10], handF: [8, 12], weapon: 34, wind: [15, 1] },
    backdash: { hip: [-3, 2], lean: -6, footN: [3, 0], footF: [11, 0], handN: [16, 5], handF: [13, 2], weapon: 104, wind: [-5, -2] },
    block: { hip: [-3, 2], lean: -4, tilt: 4, footN: [-7, 0], footF: [4, 0], handN: [15, 3], handF: [15, -6], weapon: 82, wind: [8, -5] },
    block_low: { hip: [-2, 14], lean: 10, tilt: 2, footN: [-7, 0], footF: [6, 0], handN: [15, 3], handF: [15, -5], weapon: 82 },
    parry: { hip: [0, 1], lean: 2, footN: [-6, 0], footF: [6, 0], handN: [21, 0], handF: [-6, 8], weapon: 88, face: 'shout', wind: [14, 2] },

    light_a: { hip: [-1, 1], lean: 4, handN: [14, 3], handF: [4, 2], weapon: 96 },
    light_c: { hip: [3, 2], lean: 16, footF: [9, 0], footN: [-7, 0], handN: [-9, 7], handF: [21, -2], weapon: 122, wind: [12, -3], arcs: [{ at: [14, 40], r: 15, from: 100, to: -40, thick: 4 }] },
    light2_c: { hip: [4, 2], lean: 17, footF: [10, 0], footN: [-7, 0], handN: [20, 4], handF: [4, 8], weapon: 44, face: 'shout', wind: [13, -2], arcs: [{ at: [10, 34], r: 34, from: 92, to: 26, thick: 5 }] },
    low_a: { hip: [-2, 14], lean: 20, handN: [2, 6], handF: [9, 6], weapon: 160 },
    // With the other end of the crook
    low_c: { hip: [2, 15], lean: 32, tilt: -14, footF: [8, 0], footN: [-9, 0], handN: [17, 12], handF: [6, 10], weapon: 166, wind: [11, 2] },
    heavy_a: { hip: [-4, 2], lean: -10, footN: [-9, 0], footF: [4, 0], handN: [-13, -8], handF: [5, -6], weapon: 154, wind: [3, -5] },
    heavy_c: { hip: [7, 5], lean: 30, tilt: -8, footF: [14, 0], footN: [-8, 0], handN: [20, 5], handF: [9, 8], weapon: -6, face: 'shout', wind: [15, 0], arcs: [{ at: [10, 33], r: 41, from: 132, to: -14, thick: 10 }] },
    sweep_a: { hip: [-3, 14], lean: 16, footN: [-8, 0], footF: [5, 0], handN: [-14, 6], handF: [3, 9], weapon: 184 },
    sweep_c: { hip: [2, 16], lean: 34, tilt: -14, footF: [9, 0], footN: [-9, 0], handN: [19, 13], handF: [8, 12], weapon: -8, face: 'shout', wind: [12, 4], arcs: [{ at: [5, 6], r: 46, from: 196, to: 352, thick: 9, flat: 0.24 }] },
    air_light_c: { hip: [2, -1], lean: 20, footN: [-10, 9], footF: [-4, 13], handN: [19, 7], handF: [6, 8], weapon: 12, wind: [9, 4] },
    air_heavy_a: { hip: [0, -1], lean: -6, footN: [-5, 7], footF: [2, 10], handN: [-10, -10], handF: [4, -9], weapon: 146, wind: [4, 4] },
    air_heavy_c: { hip: [3, 0], lean: 34, footN: [-14, 11], footF: [-8, 16], handN: [17, 11], handF: [10, 10], weapon: -44, face: 'shout', wind: [10, 8], arcs: [{ at: [6, 32], r: 38, from: 112, to: -52, thick: 10 }] },

    // She lets the light go, with her arm behind it
    special_a: { hip: [-4, 2], lean: -8, footN: [-8, 0], footF: [4, 0], handN: [-9, -5], handF: [11, 1], weapon: 138, wind: [3, -6] },
    special_c: { hip: [4, 3], lean: 18, footF: [11, 0], footN: [-7, 0], handN: [21, 0], handF: [-7, 9], weapon: 34, face: 'shout', wind: [14, -1], arcs: [{ at: [10, 40], r: 32, from: 130, to: 20, thick: 7 }] },
    // The crook hits the floor and the flock gets up
    skill_a: { hip: [0, -1], lean: -4, footN: [-5, 0], footF: [6, 0], handN: [17, -8], handF: [12, -10], weapon: 60, wind: [6, -9] },
    skill_c: { hip: [1, 7], lean: 20, tilt: -10, footN: [-7, 0], footF: [8, 0], handN: [21, 8], handF: [15, -11], weapon: 80, face: 'shout', wind: [6, -14] },
    super_a: { hip: [-1, 4], lean: 24, tilt: 10, footN: [-7, 0], footF: [6, 0], handN: [17, 6], handF: [14, 4], weapon: 82, wind: [3, -10] },
    super_b: { hip: [-2, -2], lean: -10, tilt: -8, footN: [-7, 0], footF: [6, 0], handN: [-9, -9], handF: [14, -12], weapon: 152, face: 'shout', wind: [5, -14] },
    super_c: { hip: [6, 4], lean: 26, tilt: -8, footF: [13, 0], footN: [-8, 0], handN: [21, 2], handF: [16, 9], weapon: 6, face: 'shout', wind: [16, -1], arcs: [{ at: [8, 34], r: 43, from: 150, to: -6, thick: 13 }] },
    super_d: { hip: [5, 3], lean: 20, footF: [12, 0], footN: [-8, 0], handN: [21, 2], handF: [13, -8], weapon: 14, face: 'shout', wind: [15, -4] },
    sky_a: { hip: [0, -2], lean: -8, tilt: -8, footN: [-5, 8], footF: [1, 12], handN: [-10, -8], handF: [10, -11], weapon: 156, face: 'shout', wind: [4, -9] },
    sky_c: { hip: [2, 0], lean: 32, footN: [-14, 10], footF: [-8, 15], handN: [18, 9], handF: [-3, 5], weapon: -38, face: 'shout', wind: [9, 9], arcs: [{ at: [8, 32], r: 34, from: 118, to: -44, thick: 8 }] },

    power_a: { hip: [0, 10], lean: 26, tilt: 14, footN: [-7, 0], footF: [7, 0], handN: [20, 6], handF: [9, 8], weapon: 80, wind: [3, -10] },
    power_b: { hip: [0, -3], lean: -8, tilt: -12, footN: [-6, 1], footF: [6, 1], handN: [18, -4], handF: [-10, -8], weapon: 62, face: 'shout', wind: [2, -16] },

    // The hook of the crook is made for necks
    throw_a: { hip: [4, 3], lean: 20, footF: [11, 0], footN: [-7, 0], handN: [19, 2], handF: [12, 8], weapon: 12 },
    throw_b: { hip: [-2, 3], lean: -10, footN: [-9, 0], footF: [7, 0], handN: [9, -14], handF: [13, -9], weapon: 28, face: 'shout', wind: [4, -4] },
    throw_c: { hip: [5, 6], lean: 32, footF: [12, 0], footN: [-8, 0], handN: [19, 9], handF: [12, 9], weapon: -22, face: 'shout', wind: [13, 3] },

    hit_a: { hip: [-4, 2], lean: -16, tilt: -14, footN: [-7, 0], footF: [7, 0], handN: [14, 4], handF: [8, -6], weapon: 72, face: 'hurt', wind: [-7, -2] },
    hit_b: { hip: [-6, 5], lean: 30, tilt: 14, footN: [-10, 0], footF: [5, 0], handN: [15, 11], handF: [12, 9], weapon: 76, face: 'hurt', wind: [-8, 2] },
    hit_low: { hip: [-3, 14], lean: -4, tilt: -14, footN: [-7, 0], footF: [7, 0], handN: [14, 5], handF: [9, -2], weapon: 74, face: 'hurt' },
    stagger: { hip: [-5, 3], lean: -22, tilt: -12, footN: [-10, 0], footF: [6, 0], handN: [-12, 0], handF: [6, -12], weapon: 124, face: 'hurt', wind: [-6, 2] },
    air_a: { hip: [0, 10], spin: -46, lean: -10, footN: [2, -10], footF: [9, -6], handN: [13, 3], handF: [10, -8], weapon: 40, face: 'hurt', wind: [-2, -4] },
    air_b: { hip: [0, 14], spin: -88, lean: -8, footN: [2, -16], footF: [7, -13], handN: [11, 4], handF: [10, -9], weapon: 10, face: 'hurt', wind: [0, -5] },
    down: { hip: [0, 23], spin: -90, lean: 0, footN: [2, -25], footF: [-1, -24], handN: [2, 14], handF: [8, 8], weapon: 86, face: 'hurt', wind: [1, 0] },
    getup_a: { hip: [-3, 18], lean: 42, tilt: -18, footN: [-8, 0], footF: [6, 0], handN: [18, 6], handF: [15, 10], weapon: 92 },

    win_a: { hip: [0, 0], lean: 4, footN: [-4, 0], footF: [5, 0], handN: [18, 5], handF: [12, 6], weapon: 91, wind: [7, -7] },
    // Hush: a finger where the mouth would be
    win_b: { hip: [0, 0], lean: 14, tilt: 10, footN: [-4, 0], footF: [5, 0], handN: [19, 5], handF: [14, -8], weapon: 91, wind: [8, -5] },
  },
  crest,
  ultra,
  fx,
  shots,
  special: [[8, 'special_a'], [10, 'special_b'], [20, 'special_c'], [99, 'special_e']],
  skill: [[8, 'skill_a'], [28, 'skill_c'], [99, 'skill_e']],
};
