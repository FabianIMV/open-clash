// ============================================================================
// The Lost Pangolin: Rumbo when he can no longer find the way out. Every scale
// is a piece of a map or of a door that led nowhere. Low, long, with a tail as
// thick as the rest of it; when it charges it is only a ball of scales.
// ============================================================================

import type { FxArt, InverseArt, Tones } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, type PixelCanvas, type RGBA } from '../pixels';
import { ramp, RigPainter, type Bones, type FullPose, type Pose, type Pt, type Ramp } from '../rig';

/** The rig does not paint a limb this thin: the ones of this beast are below. */
const NONE = 0.01;

interface Plate {
  c: Ramp;
  /** What is drawn on it. */
  ink: RGBA;
  mark: 'map' | 'cross' | 'door' | 'bare';
}

/** A scale: from its root, `deg` is where the point goes. */
function plate(p: RigPainter, at: Pt, deg: number, long: number, half: number, z: number, { c, ink, mark }: Plate): void {
  const [ux, uy] = [Math.cos(deg * RAD), -Math.sin(deg * RAD)];
  // The box that it fits in, and no more: there are many of them
  const [ex, ey] = [ux * long * z, uy * long * z];
  const [mx, my] = [(Math.abs(uy) * half + 2) * z, (Math.abs(ux) * half + 2) * z];
  const x1 = at[0] + Math.max(0, ex) + mx;
  for (let y = Math.floor(at[1] + Math.min(0, ey) - my); y <= at[1] + Math.max(0, ey) + my; y++) {
    for (let x = Math.floor(at[0] + Math.min(0, ex) - mx); x <= x1; x++) {
      const dx = x - at[0];
      const dy = y - at[1];
      const a = (dx * ux + dy * uy) / (long * z);
      if (a < -0.16 || a > 1) continue;
      const s = (dy * ux - dx * uy) / (half * z);
      if (s < -1 || s > 1) continue;
      const wide = a < 0.4 ? 1 : Math.pow(1 - (a - 0.4) / 0.6, 0.8);
      if (Math.abs(s) > wide) continue;
      // Lit from above, dark on the edge that hangs
      const lit = (s * (ux * -0.9 - uy * 0.4)) / Math.max(0.4, wide);
      let color = lit > 0.42 ? c[2] : lit < -0.5 ? c[0] : c[1];
      const j = a * long;
      const k = s * half;
      if (mark === 'door') {
        // Two leaves, and their knobs
        if (Math.abs(k) < 0.5) color = c[0];
        else if (Math.abs(j - long * 0.46) < 0.7 && Math.abs(k) < 1.6) color = ink;
      } else if (mark === 'map') {
        if (Math.abs(k - Math.sin(a * 7) * 1.4) < 0.6 && a > 0.1 && a < 0.8 && Math.floor(j + 8) % 3) color = ink;
      } else if (mark === 'cross' && Math.abs(Math.abs(j - long * 0.45) - Math.abs(k)) < 0.6 && Math.abs(k) < 1.8) color = ink;
      p.px(x, y, color);
    }
  }
  p.end();
}

function platesOf(c: Colors): Plate[] {
  const map = ramp(c.hair);
  const door = ramp(c.primary);
  const ink = hex(c.boot);
  return [
    { c: map, ink, mark: 'map' },
    { c: map, ink: hex(c.accent), mark: 'cross' },
    { c: map, ink, mark: 'bare' },
    { c: door, ink: hex(c.metal), mark: 'door' },
  ];
}

const farPlate = (s: Plate): Plate => ({ ...s, c: dark(s.c) });

/** A point of the bend of the tail, and where it goes. */
function bend(a: Pt, b: Pt, c: Pt, t: number): [Pt, number] {
  const [p, q] = [lerp(a, b, t), lerp(b, c, t)];
  return [lerp(p, q, t), Math.atan2(-(q[1] - p[1]), q[0] - p[0]) / RAD];
}

/** Which plate goes in a place: one row in three is made of doors. */
const pick = (plates: Plate[], row: number, k: number): Plate => plates[row % 3 === 1 ? 3 : (row * 2 + k) % 3];

/** Thick, on the floor, and with the tip up. */
function tail(p: RigPainter, b: Bones, pose: FullPose, phase: number, plates: Plate[]): void {
  const z = b.zoom;
  const from = along(b.hip, b.turn(196), 3 * z);
  const sway = Math.sin(phase * 0.9) * 1.6;
  const low = b.ground[1] - 7 * z;
  const mid = along(from, b.turn(184), (20 + pose.wind[0] * 0.2) * z);
  const knee: Pt = [mid[0], Math.min(mid[1] + (15 - pose.wind[1]) * z, low + 4 * z)];
  const tip: Pt = [knee[0] - (14 + pose.wind[0] * 0.3) * z, Math.min(knee[1] - (12 + pose.wind[1] * 0.6 + sway) * z, low)];
  const n = 7;
  for (let i = n; i >= 0; i--) {
    const [at, deg] = bend(from, knee, tip, i / n);
    const r = 9 - 6 * (i / n);
    p.ball(at, r * 0.8 * z, plates[2].c);
    p.end();
    for (const side of i % 2 ? [-0.8, 0.95, 0.06] : [-0.45, 0.6]) plate(p, along(at, deg - 90, r * side * z), deg - side * 30, 11.5 - i * 0.4, r * 0.34 + 1.6, z, plates[i % 3 === 0 ? 3 : 2]);
  }
}

/** The dome of its back, from the hips to the neck, each row over the one behind it. */
function shell(p: RigPainter, b: Bones, plates: Plate[]): void {
  const z = b.zoom;
  const axis = Math.atan2(-(b.neck[1] - b.hip[1]), b.neck[0] - b.hip[0]) / RAD;
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const mid = lerp(b.hip, b.neck, -0.1 + t * 1.06);
    const r = 8.6 + Math.sin(t * Math.PI * 0.86 + 0.35) * 4.8;
    (i % 2 ? [-0.12, 1, 0.44] : [0.16, 0.74]).forEach((side, k) => plate(p, along(mid, axis + 90, r * side * z), axis + 176 - side * 30, 13.5, 4.9, z, pick(plates, i + 3, k)));
  }
}

/** A short thick leg, bent back at the heel. */
function leg(p: RigPainter, hip: Pt, knee: Pt, foot: Pt, z: number, fur: Ramp, s: Plate, nail: Ramp): void {
  p.limb(hip, knee, 6 * z, 4.6 * z, fur);
  p.limb(knee, [foot[0] - 1 * z, foot[1] - 1 * z], 4.4 * z, 3.4 * z, fur);
  p.end();
  p.limb([foot[0] - 2 * z, foot[1] - 0.6 * z], [foot[0] + 3.4 * z, foot[1] - 0.2 * z], 2.8 * z, 2.5 * z, fur);
  p.end();
  for (const k of [0, 1, 2]) p.limb([foot[0] + (1.6 + k * 1.8) * z, foot[1] + 0.8 * z], [foot[0] + (3.4 + k * 1.8) * z, foot[1] + 1.8 * z], 1 * z, 0.6 * z, nail);
  p.end();
  plate(p, lerp(hip, knee, 0.1), Math.atan2(-(knee[1] - hip[1]), knee[0] - hip[0]) / RAD, 9, 5, z, s);
}

/** The arms of a digger: more claw than arm. */
function arm(p: RigPainter, shoulder: Pt, elbow: Pt, hand: Pt, z: number, fur: Ramp, s: Plate[], nail: Ramp): void {
  p.limb(shoulder, elbow, 4.6 * z, 3.8 * z, fur);
  p.limb(elbow, hand, 3.8 * z, 3.6 * z, fur);
  p.end();
  const deg = Math.atan2(-(hand[1] - elbow[1]), hand[0] - elbow[0]) / RAD;
  p.ball(hand, 4 * z, fur);
  p.end();
  for (const k of [-34, 40, 4]) {
    const root = along(hand, deg + k, 3 * z);
    const mid = along(root, deg + k * 0.8 + 8, 6 * z);
    p.limb(root, mid, 2.1 * z, 1.7 * z, nail);
    p.limb(mid, along(mid, deg + k * 0.8 - 40, 6.5 * z), 1.7 * z, 0.4 * z, nail);
    p.end();
  }
  plate(p, along(elbow, deg, 0.5 * z), deg, 8, 3.8, z, s[1]);
  plate(p, along(shoulder, 90, 2 * z), Math.atan2(-(elbow[1] - shoulder[1]), elbow[0] - shoulder[0]) / RAD, 10, 5, z, s[0]);
}

const BALL = 18;

/** All of it rolled up: three turns of scales, and an eye that looks out. */
function ball(p: RigPainter, b: Bones, pose: FullPose, c: Colors, plates: Plate[]): void {
  const z = b.zoom;
  const at = b.hip;
  p.ribbon(along(at, b.turn(120), 12 * z), pose.wind, z, 22, 2.4, ramp(c.accent), pose.spin);
  p.end();
  p.ball(at, (BALL - 3) * z, plates[2].c);
  p.end();
  for (const [r, n, long, half] of [[14, 11, 11, 5], [9.4, 8, 9, 4.4], [4.6, 5, 7, 3.6]]) {
    for (let i = 0; i < n; i++) {
      const a = b.turn((i / n) * 360 + r * 5);
      plate(p, along(at, a, r * z), a + 118, long, half, z, pick(plates, i, n));
    }
  }
  const eye = along(at, b.turn(20), 2 * z);
  p.ball(eye, 3.8 * z, ramp(c.boot));
  p.end();
  p.ball(eye, 1.9 * z, [hex(c.glow), hex(c.glow), hex('#fff6d0')]);
  p.end();
}

function kit(c: Colors): Kit {
  const fur = ramp(c.secondary);
  const nail = ramp(c.metal);
  const cloth = ramp(c.accent);
  const plates = platesOf(c);
  const far = plates.map(farPlate);
  return {
    body: { legs: [9.5, 10], arms: [8, 8.5], legR: [NONE, NONE, NONE], armR: [NONE, NONE, NONE], torso: 17, waist: 8.4, chest: 9.4, shoulder: 4.5 },
    upper: fur,
    fore: fur,
    hand: fur,
    handR: NONE,
    thigh: fur,
    shin: fur,
    boot: fur,
    bootR: NONE,
    trunk: (u) => (Math.floor(u * 9) % 2 ? fur : [fur[0], fur[0], fur[1]]),
    behind: (p, b, pose, phase) => {
      if (pose.prop === 'ball') return;
      const z = b.zoom;
      tail(p, b, pose, phase, plates);
      arm(p, lerp(b.shoulderF, b.hip, 0.2), b.elbowF, b.handF, z, dark(fur), [far[3], far[0]], dark(nail));
      leg(p, b.hipF, b.kneeF, b.footF, z, dark(fur), far[2], dark(nail));
    },
    over: (p, b, pose, phase) => {
      if (pose.prop === 'ball') return;
      const z = b.zoom;
      leg(p, b.hipN, b.kneeN, b.footN, z, fur, plates[2], nail);
      shell(p, b, plates);
      // What is left of the scarf
      const at: Pt = [b.neck[0] - 1 * z, b.neck[1] + 1 * z];
      p.ribbon(at, [pose.wind[0] * 0.9, pose.wind[1] + 3], z, 15, 2.3, cloth, phase);
      p.end();
    },
    front: (p, b, pose) => {
      if (pose.prop === 'ball') ball(p, b, pose, c, plates);
      else arm(p, lerp(b.shoulderN, b.hip, 0.3), b.elbowN, b.handN, b.zoom, fur, [plates[3], plates[0]], nail);
    },
  };
}

/** Rolled up, with the head inside. */
function rolled(hip: Pt, spin: number, more: Pose = {}): Pose {
  const [cos, sin] = [Math.cos(spin * RAD), Math.sin(spin * RAD)];
  return { hip, spin, lean: 0, tilt: -spin, head: [-11 * cos + 5 * sin, 17 + 5 * cos + 11 * sin], handN: [0, 8], handF: [2, 8], footN: [-3, 12], footF: [3, 12], prop: 'ball', wind: [12, 2], ...more };
}

// --------------------------------------------------------------- the effects

const TONES: Tones = ['#fff6d6', '#ffc65a', '#d08a3a', '#3f7478', '#33180f'];
const [CREAM, AMBER, OCHRE, TEAL, DARK] = TONES.map((t) => hex(t));
const [PAPER, WOOD, DOOR] = [ramp('#e6cf96'), ramp(TONES[2]), ramp(TONES[3])];
const NAIL: Ramp = [hex('#c9a468'), CREAM, hex('#ffffff')];

/** An effect made with the brushes of the body, once for each frame. */
function drawn(frames: number, w: number, h: number, draw: (p: RigPainter, n: number) => void, line: RGBA | null = DARK, standing = false): FxArt {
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

/** Three claws, and the paper that they tear. */
const slash: FxArt = {
  frames: 5,
  w: 60,
  h: 60,
  at: (n, x, y) => {
    const deg = Math.atan2(y * 1.5, x + 26) / RAD;
    const d = Math.hypot(x + 26, y * 1.5);
    const [from, to] = [[-78, -12], [-74, 48], [-44, 72], [2, 78], [34, 80]][n];
    for (const [r, wide, late] of [[30, 3, 8], [39.5, 4.2, 0], [49, 3.2, -8]]) {
      const t = (deg - from - late) / (to - from);
      if (t <= 0 || t >= 1) continue;
      // The edge is the one of a sheet that breaks
      const th = wide * Math.sin(Math.PI * Math.pow(t, 1.5)) + (Math.floor(deg / 6) % 2 ? 0.7 : 0);
      const k = (r - d) / th;
      if (k < -0.35 || k > 1) continue;
      return k < 0 ? DARK : k < 0.3 ? AMBER : k < 0.78 ? CREAM : OCHRE;
    }
    // Scraps
    for (let i = 0; i < 6 && n > 0; i++) {
      const a = (-50 + i * 21 + n * 4) * RAD;
      const r = 34 + (i % 3) * 7 + n * 1.6;
      const [dx, dy] = [x + 26 - Math.cos(a) * r, y - Math.sin(a) * r * 0.66 - n * 1.5];
      if (Math.abs(dx) + Math.abs(dy) * (i % 2 ? 1.6 : 0.8) < 2.6 - n * 0.3) return i % 2 ? TEAL : AMBER;
    }
    return null;
  },
};

/** A small door that runs, with an eye behind the keyhole. */
const DOOR_PUP = [
  '..............ooooooooo...',
  '.............oWWWWWWWWoo..',
  '............oWwwwwwwwwWo..',
  '............oWwtttttTwWo..',
  '...........oWwtTTTTtTwWo..',
  '...........oWwtTtttTtwWo..',
  '..........oWwtTttttTtwWo..',
  '..........oWwtTTTTTTtwWo..',
  '..........oWwttttttttwWo..',
  '.........oWwtttookttywWo..',
  '.........oWwttokkkotywWo..',
  '.........oWwttokgkottwWo..',
  '........oWwtttokkkottwWo..',
  '........oWwtttokkkotwWo...',
  '........oWwttttookttwWo...',
  '........oWWwwwwwwwwwWWo...',
  '........ooooooooooooooo...',
];
const PUP_LEGS = [
  ['.........cc.......cc......', '........cc.........cc.....', '.......cc...........ccc...', '.......ccc................'],
  ['...........cc...cc........', '...........cc...cc........', '..........cc.....cc.......', '..........ccc....ccc......'],
  ['............cccc..........', '...........cc..cc.........', '..........cc....cc........', '...........cc..ccc........'],
  ['...........cc...cc........', '............cc.cc.........', '.............ccc..........', '............cccccc........'],
];
const PUP: Record<string, RGBA> = { o: DARK, W: PAPER[2], w: WOOD[1], t: DOOR[1], T: DOOR[2], k: DARK, y: AMBER, g: hex('#fff0a8'), c: CREAM };
const shot: FxArt = {
  frames: 4,
  w: 34,
  h: 28,
  at: (n, x, y) => {
    const hop = n % 2;
    const [px, py] = [Math.floor(x + 13), Math.floor(y + 12) + hop];
    if (py < DOOR_PUP.length) return PUP[DOOR_PUP[py]?.[px]] ?? null;
    return PUP[PUP_LEGS[n][py - DOOR_PUP.length]?.[px]] ?? null;
  },
};

/** Dust of old paper, with pieces of map in it. */
const burst = drawn(5, 48, 48, (p, n) => {
  const r = [9, 15, 18.5, 20.5, 21.5][n];
  const layers: Array<[number, RGBA]> = [[1, DARK], [0.86, TEAL], [0.66, OCHRE], [0.42, AMBER], [0.22, CREAM]];
  for (const [k, c] of n > 3 ? layers.slice(0, 2) : n > 2 ? layers.slice(0, 3) : layers) {
    for (let i = 0; i < 9; i++) {
      if (k < 0.5 && i % 4 === 1) continue;
      const at = along([24, 24], i * 40 + n * 9, r * (0.56 + hash2(i, 1, 4) * 0.16));
      p.ball([at[0] + 0.6 * (1 - k), at[1] - 1.6 * (1 - k)], r * (0.27 + hash2(i, 2, 4) * 0.22) * k, [c, c, c]);
    }
    if (n < 2) p.ball([24, 24], r * 0.7 * k, [c, c, c]);
  }
  p.end();
  // It opens from the middle, and breaks
  for (let y = 0; y < 48; y++) {
    for (let x = 0; x < 48; x++) {
      const d = Math.hypot(x - 23.5, y - 23.5);
      if (d < [0, 0, 7, 13, 17][n] + (hash2(x >> 2, y >> 2, n) - 0.5) * 6) p.out.clear(x, y);
    }
  }
  for (let i = 0; i < 7; i++) {
    const at = along([24, 24], i * 51 + 20 + n * 6, 6 + r * (0.55 + (i % 3) * 0.14));
    plate(p, at, i * 77 + n * 40, 5.4 - n * 0.5, 2.5 - n * 0.2, 1, { c: i % 3 ? PAPER : DOOR, ink: DARK, mark: 'bare' });
  }
}, null);

/** The jambs of a door that close like jaws, and the claws that come through it. */
const fang = drawn(5, 50, 70, (p, n) => {
  const up = [0.36, 0.84, 1, 0.94, 0.5][n];
  const shut = [0, 0.3, 1, 1, 0.8][n];
  for (const s of [-1, 1]) {
    const foot: Pt = [25 + s * 19, 74];
    const top: Pt = [25 + s * (20 - shut * 7), 74 - 60 * up];
    // The leaf, open outward, and the jamb over it
    const leaf = 7;
    for (let i = 0; i <= leaf; i++) p.limb([foot[0] - s * i, foot[1]], [top[0] - s * i, top[1] + 5 + i * 0.8], 1, 1, i > 1 && i < 6 ? DOOR : [DOOR[0], DOOR[0], DOOR[1]]);
    p.end();
    for (const k of [0.3, 0.62]) {
      const at = lerp(top, foot, k);
      p.limb([at[0] - s * 3, at[1]], [at[0] - s * 5, at[1] + 5], 1.4, 1.4, [DARK, DOOR[0], DOOR[2]]);
    }
    p.end();
    p.limb(foot, top, 2.9, 2.5, WOOD);
    p.end();
    // Splinters for teeth
    for (let i = 0; i < 4; i++) {
      const at = lerp(top, foot, 0.08 + i * 0.2);
      p.limb([at[0] - s * 2, at[1]], [at[0] - s * (8 - i), at[1] - 1.5 + i], 1.8, 0.4, NAIL);
      p.end();
    }
    // What is left of the lintel
    p.limb([top[0] + s * 3, top[1] - 1], [top[0] - s * (5 + shut * 3), top[1] - 3 - shut], 2.6, 1, WOOD);
    p.end();
  }
  for (const [x, tall, bow] of [[17, 32, -3], [33, 34, 3], [25, 44, 0]]) {
    const top: Pt = [x + bow * -0.8, 74 - tall * up];
    const mid: Pt = [x + bow, 74 - tall * up * 0.5];
    p.limb([x, 74], mid, 4.4, 3.4, NAIL);
    p.limb(mid, top, 3.4, 0.5, NAIL);
    p.end();
  }
}, DARK, true);

/** Five by five, for the four norths. */
const NORTH = ['#...#', '##..#', '#.#.#', '#..##', '#...#'];

/** A compass with four norths, around a door frame with nothing behind it. */
const crest = drawn(4, 92, 92, (p, n) => {
  const mid: Pt = [46, 46];
  const turn = n * 22.5;
  // The ring, in pieces
  for (let a = 0; a < 360; a += 3) {
    if ((a + 720 - turn) % 45 < 9) continue;
    const at = along(mid, a, 31);
    p.ball(at, 1.9, a % 45 < 24 ? WOOD : [DARK, OCHRE, OCHRE]);
  }
  p.end();
  for (let i = 0; i < 4; i++) {
    const a = turn + i * 90;
    const [side, other] = [along(mid, a + 45, 7), along(mid, a - 45, 7)];
    const tip = along(mid, a, 43);
    // Two faces, one lit
    for (let k = 0; k <= 8; k++) {
      p.limb(lerp(mid, side, k / 8), tip, 0.7, 0.5, [OCHRE, OCHRE, OCHRE]);
      p.limb(lerp(mid, other, k / 8), tip, 0.7, 0.5, [CREAM, CREAM, CREAM]);
    }
    p.end();
    const at = along(mid, a + 45, 38);
    NORTH.forEach((row, y) => [...row].forEach((ch, x) => ch === '#' && p.px(at[0] + x - 2, at[1] + y - 2, AMBER)));
    p.end();
  }
  // The frame: two jambs, a lintel, a step
  for (const s of [-1, 1]) p.limb([46 + s * 13, 72], [46 + s * 13, 22], 2.6, 2.6, DOOR);
  p.end();
  p.limb([29, 21], [63, 21], 3, 3, DOOR);
  p.end();
  p.limb([29, 73], [63, 73], 2.4, 2.4, WOOD);
  p.end();
});

export const rumbo: InverseArt = {
  colors: [
    { skin: '#e2bd98', hair: '#cfae6c', primary: '#4d8a8a', secondary: '#7c5444', accent: '#c4563f', metal: '#f4e6c0', boot: '#4a2c1c', glow: '#ffb52e' },
    { skin: '#d8c4d4', hair: '#9cc0ec', primary: '#8a4a7c', secondary: '#54588c', accent: '#ffd04a', metal: '#f0f4ff', boot: '#22265a', glow: '#7dffd0' },
  ],
  aura: [['#e08a1f', '#ffe6a8'], ['#4a7dff', '#c9fff0']],
  line: ['#33130a', '#141250'],
  tones: TONES,
  kit,
  // Long face, small ears, and the hat of the explorer sat on by the whole world
  head: {
    calm: [
      '.......eeee...............',
      '.ss..eecccceee............',
      'sqqseccccccccce...........',
      'sqSScccCccccccce..........',
      'SSScccCccccccccc..........',
      '.SCccCcccccccccCC.........',
      '.CCaaaacccccCCCCC.........',
      '.kkkkkaaaaaCCCaaa.........',
      'kkoookkaAAaaaaaAA.........',
      'kooyoOkssAAAAAqq..........',
      'koooOOkkkkkkssssqq........',
      '.koOOkkkkkkkksssssqqq.....',
      '.SkkkskkgggkksssssssssqqN.',
      '..SssskkgygkkssssssssssNkN',
      '..SSssskgggkssssssssssssNN',
      '...SSssskkksssSSSSSSssss..',
      '....SSSSsssSSSSS...SSSS...',
      '......SSSSSSSS............',
    ],
    shout: {
      9: 'kooyoOkssqqAAAqq..........',
      10: 'koooOOkkgggkssssqq........',
      15: '...SSssskkkssSrrrrrSssss..',
      16: '....SSSSsssSSSSrrrrr.SS...',
      17: '......SSSSSSSSSSSSS.......',
    },
    hurt: {
      11: '.koOOkkssssskksssssqqq....',
      12: '.SkkksskkkkkssssssssssqqN.',
      13: '..Ssssssssskkkssssssssskkk',
      14: '..SSsssskkkkssssssssssssNN',
      15: '...SSsssssssssSSSSSSssss..',
    },
  },
  headAt: [11, 4],
  palette: (c) => {
    const [C, cc, e] = ramp(c.primary);
    const [, , q] = ramp(c.skin);
    return { C, c: cc, e, q, o: hex('#bfe6dc'), O: hex('#5f9c9c'), y: hex('#ffffff'), N: hex(c.boot) };
  },
  face: [26, 12],
  poses: {
    stand: { hip: [-3, 2], lean: 34, tilt: -16, footN: [-9, 0], footF: [8, 0], handN: [8, 13], handF: [15, 8], wind: [8, -2] },
    crouch: { hip: [-3, 9], lean: 46, tilt: -20, footN: [-10, 0], footF: [8, 0], handN: [7, 13], handF: [15, 10], wind: [8, 0] },
    // Behind its own claws, with the chin in
    block: { hip: [-4, 4], lean: 24, tilt: 12, head: [-3, 3], footN: [-10, 0], footF: [7, 0], handN: [13, 4], handF: [15, -1] },
    block_low: { hip: [-4, 10], lean: 34, tilt: 10, head: [-3, 3], footN: [-10, 0], footF: [7, 0], handN: [12, 6], handF: [14, 2] },
    dash: { hip: [2, 5], lean: 62, tilt: -34, footN: [-13, 5], footF: [8, 1], handN: [8, 14], handF: [15, 9], wind: [15, 2] },
    light_c: { hip: [4, 3], lean: 40, tilt: -20, footF: [13, 0], footN: [-10, 0], handN: [6, 13], handF: [20, 3], wind: [11, -2], arcs: [{ at: [14, 25], r: 17, from: 110, to: -30, thick: 5 }] },
    light2_c: { hip: [5, 3], lean: 42, tilt: -22, footF: [13, 0], footN: [-10, 0], handN: [21, 4], handF: [10, 9], face: 'shout', wind: [12, 0], arcs: [{ at: [13, 25], r: 19, from: -50, to: 90, thick: 5 }] },
    // The claws of a digger, from above
    heavy_a: { hip: [-4, 0], lean: 6, tilt: -14, footN: [-11, 0], footF: [7, 0], handN: [-6, -12], handF: [9, -12], face: 'shout', wind: [3, 2] },
    heavy_c: { hip: [6, 5], lean: 48, tilt: -26, footF: [15, 0], footN: [-12, 0], handN: [19, 9], handF: [21, 3], face: 'shout', wind: [14, -4], arcs: [{ at: [9, 26], r: 27, from: 140, to: -40, thick: 8 }] },
    air_heavy_c: rolled([2, -4], 60, { wind: [8, 8], arcs: [{ at: [2, 22], r: 27, from: 150, to: -40, thick: 7 }] }),
    sky_a: { hip: [0, -4], lean: 60, tilt: 20, head: [-4, 6], footN: [-6, 12], footF: [8, 14], handN: [6, 10], handF: [10, 8], wind: [6, -8] },
    sky_c: rolled([0, -2], 40, { arcs: [{ at: [0, 20], r: 28, from: 200, to: 20, thick: 7 }] }),
    sky_d: rolled([0, -2], 75, { arcs: [{ at: [0, 20], r: 28, from: 20, to: -160, thick: 7 }] }),
    power_a: rolled([0, 1], 10, { wind: [4, -8] }),
    // Rolling Home: it closes up, and rolls
    special_a: { hip: [-5, 8], lean: 66, tilt: 40, head: [-7, 7], footN: [-10, 0], footF: [4, 0], handN: [8, 12], handF: [12, 9], wind: [2, -8] },
    special_c: rolled([6, 1], 20, { arcs: [{ at: [6, 19], r: 25, from: 190, to: 20, thick: 6 }, { at: [6, 19], r: 25, from: 10, to: -80, thick: 4 }] }),
    special_d: rolled([6, 0], 56, { arcs: [{ at: [6, 20], r: 25, from: 240, to: 60, thick: 6 }, { at: [6, 20], r: 25, from: 50, to: -50, thick: 4 }] }),
    // Hit in the air it lies open; on the floor, on its belly
    air_a: { hip: [-2, -4], lean: -14, spin: -24, tilt: -14, head: [1, 1], footN: [2, 12], footF: [12, 16], handN: [-8, -8], handF: [11, -7], face: 'hurt', wind: [-4, 8] },
    air_b: { hip: [-2, 2], lean: 60, tilt: -10, footN: [-12, 10], footF: [-4, 13], handN: [6, 13], handF: [14, 4], face: 'hurt', wind: [2, 14] },
    down: { hip: [-6, 13.5], lean: 84, tilt: -26, head: [0, 1], footN: [-14, 0], footF: [-2, 0], handN: [10, 6], handF: [17, 5], face: 'hurt', wind: [8, 4] },
    // It asks where the door is
    win_a: { hip: [-3, 0], lean: 10, tilt: -10, footN: [-9, 0], footF: [7, 0], handN: [6, 8], handF: [12, 4], wind: [7, 0] },
    win_b: { hip: [-3, 0], lean: 2, tilt: -34, footN: [-9, 0], footF: [8, 0], handN: [6, 12], handF: [13, -8], face: 'shout', wind: [6, -4] },
  },
  fx: { slash, shot, burst, fang, crest },
};
