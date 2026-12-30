// ============================================================================
// Reves, The Whole Beast: both halves at once, and badly joined. The white one
// is a stag that is all bone; the black one, a fish from the bottom of a lake.
// Four limbs that do not match, his two coat tails, and light where he is sewn.
// ============================================================================

import { clamp, TAU, wrap, type FxArt, type InverseArt } from '../art';
import { along, claws, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hex, type RGBA } from '../pixels';
import { ramp, type Bones, type Pt, type Ramp, type RigPainter } from '../rig';

const long = (x: number, y: number) => Math.sqrt(x * x + y * y);

/** The one behind: the skull of a stag. The antlers are painted apart. */
const SKULL = [
  '...pppppp...........',
  '..pppppppp..........',
  '.pppkkkkppp.........',
  '.ppkkjjkkpppp.......',
  '.ppkjwwjkppppppp....',
  '.ppkkjjkkpppppppppp.',
  '.PpPkkkkppPppppppkkp',
  '..PppPPppppPpppppkkp',
  '..PPppppPPPPPpppppp.',
  '...PpPP.kkPwPwPppP..',
  '...PppkkkkkkkkkkP...',
  '....ppppPPpwpwpp....',
  '.....PpppppppPP.....',
  '......PPPPPP........',
];
/** Rows of the skull when it screams. */
const SKULL_OPEN: Record<number, string> = {
  8: '..PPppppPPPPPpwpwpp.',
  9: '...PpPPkaaakkkkkkk..',
  10: '...PppkaaakkkkkP....',
  11: '....ppPkaakkwkwp....',
  12: '.....PppppPpppppp...',
  13: '......PPPPPPPPP.....',
};

/** An antler: the beam goes away from the face and up, and the points come back. `side` is where the face looks. */
function antler(p: RigPainter, at: Pt, deg: number, side: number, z: number, size: number, c: Ramp): void {
  const s = size * z;
  const a = along(at, deg + 116 * side, 8 * s);
  const b = along(a, deg + 92 * side, 8 * s);
  p.limb(at, a, 1.9 * z, 1.6 * z, c);
  p.limb(a, b, 1.6 * z, 1.3 * z, c);
  p.limb(b, along(b, deg + 60 * side, 7 * s), 1.3 * z, 0.4 * z, c);
  p.limb(lerp(at, a, 0.4), along(lerp(at, a, 0.4), deg + 44 * side, 6 * s), 1.2 * z, 0.4 * z, c);
  p.limb(a, along(a, deg + 38 * side, 7.4 * s), 1.2 * z, 0.4 * z, c);
  p.limb(b, along(b, deg + 128 * side, 5 * s), z, 0.4 * z, c);
}

/** A flat ball. `limb` finds its light at every pixel, and a tail has too many of them for that. */
function dot(p: RigPainter, x: number, y: number, r: number, c: RGBA): void {
  for (let yy = Math.ceil(y - r); yy <= y + r; yy++) {
    const half = Math.sqrt(r * r - (yy - y) * (yy - y));
    for (let xx = Math.ceil(x - half); xx <= x + half; xx++) p.px(xx, yy, c);
  }
}

/** One of the tails of his coat, now alive: it goes up, and ends in a hook. */
function tail(p: RigPainter, from: Pt, wind: Pt, z: number, tall: number, back: number, ph: number, whip: number, cloth: Ramp, edge: Ramp): void {
  const n = Math.round(22 * Math.sqrt(z));
  const pts: Array<[number, number, number]> = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push([
      from[0] - (Math.sin(t * 2.3) * back + wind[0] * 0.5 * t + Math.sin(t * 5 + ph) * 2 * t) * z,
      from[1] + (Math.sin(t * Math.PI) * 6 * (1 - t) - Math.pow(t, 1.3) * tall * (1 - whip) - wind[1] * 0.3 * t) * z,
      ((3 + Math.sin(Math.min(1, t * 1.6) * Math.PI * 0.5) * 2.4) * Math.pow(1 - t, 0.55) + 0.3) * z,
    ]);
  }
  const strip = (dx: number, k: number, c: RGBA, to = 1) => {
    for (const [x, y, r] of pts.slice(0, Math.ceil(pts.length * to))) dot(p, x + dx * r, y, r * k, c);
  };
  strip(0.5, 0.9, edge[1]);
  p.end();
  strip(0, 0.92, cloth[0]);
  strip(-0.2, 0.7, cloth[1]);
  strip(-0.5, 0.22, cloth[2], 0.85);
  p.end();
}

function kit(c: Colors): Kit {
  const bone = ramp(c.primary);
  const night = ramp(c.secondary);
  const violet = ramp(c.accent);
  const pale = ramp(c.hair);
  const horn = ramp(c.metal);
  const fin = ramp(c.boot);
  const bright: Ramp = [pale[1], pale[2], hex('#ffffff')];

  /** The far leg: a deer's, with its heel in the air and a hoof. */
  const hoofed = (p: RigPainter, b: Bones) => {
    const z = b.zoom;
    const [h, k, f] = [b.hipF, b.kneeF, b.footF];
    const heel: Pt = [lerp(k, f, 0.45)[0] - 4.4 * z, lerp(k, f, 0.45)[1]];
    p.limb(h, k, 5.4 * z, 3.6 * z, dark(bone));
    p.limb(k, heel, 3.4 * z, 2.2 * z, dark(bone));
    p.end();
    p.limb(heel, [f[0], f[1] - 1.4 * z], 2.2 * z, 1.8 * z, dark(bone));
    p.end();
    p.limb([f[0] - 0.4 * z, f[1] - 0.6 * z], [f[0] + 2.6 * z, f[1] + 1 * z], 2.3 * z, 1.7 * z, dark(night));
    p.end();
  };
  /** The near one: scales, and a foot with toes that spread. */
  const webbed = (p: RigPainter, b: Bones) => {
    const z = b.zoom;
    const [h, k, f] = [b.hipN, b.kneeN, b.footN];
    p.limb(h, k, 6.4 * z, 4.2 * z, night);
    p.end();
    p.limb(k, f, 4 * z, 2.6 * z, night);
    // Rows of scales
    for (let i = 0; i < 3; i++) p.ball(lerp(k, f, 0.2 + i * 0.27), (1.5 - i * 0.2) * z, fin);
    p.end();
    p.limb(lerp(h, k, 0.75), along(lerp(h, k, 0.9), 158, 8 * z), 2.4 * z, 0.4 * z, fin);
    p.end();
    for (const [dx, dy] of [[7.6, 0.6], [5.4, 2], [-4.4, 1.6]]) p.limb([f[0], f[1]], [f[0] + dx * z, f[1] + dy * z], 2.2 * z, 0.6 * z, night);
    p.end();
  };

  return {
    body: { legs: [10, 10.5], arms: [11.5, 11.5], legR: [0, 0, 0], armR: [4.4, 3.4, 2.8], torso: 18, waist: 6.6, chest: 10.4, shoulder: 6.6 },
    // The far arm is the one of the fish
    upper: night,
    fore: night,
    hand: night,
    handR: 3,
    thigh: night,
    shin: night,
    boot: night,
    bootR: 0,
    trunk: (u, v) => {
      if (v > 0.02) return u > 0.18 && u < 0.86 && wrap(u * 6 - v * 0.8, 1) < 0.34 ? night : bone; // Ribs
      return wrap(u * 5 + Math.abs(v) * 2, 1) < 0.24 ? fin : night;
    },
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const whip = pose.prop === 'lash' ? 0.7 : 0;
      const from: Pt = [b.hip[0] - 4 * z, b.hip[1] + 1 * z];
      tail(p, [from[0] + 2 * z, from[1] - 2 * z], [pose.wind[0] * 0.6, pose.wind[1]], z, 34, 17, ph + 2, whip, bone, night);
      tail(p, from, pose.wind, z, 21, 27, ph, whip, night, violet);
      // A sail along the back
      const back = (t: number): Pt => [lerp(b.hip, b.neck, t)[0] - (7 + t * 2) * z, lerp(b.hip, b.neck, t)[1] - 1 * z];
      for (let i = 0; i < 5; i++) p.limb(back(0.05 + i * 0.22), along(back(0.05 + i * 0.22), b.turn(142 - pose.lean * 0.6 - i * 4), (8 + Math.sin(i * 1.1) * 5 + Math.sin(ph + i)) * z), 3.2 * z, 0.4 * z, i % 2 ? fin : night);
      p.end();
      // Fingers of the far hand, with skin between them
      const a = Math.atan2(-(b.handF[1] - b.elbowF[1]), b.handF[0] - b.elbowF[0]) / RAD;
      for (const s of [-20, 8, 34]) p.limb(b.handF, along(b.handF, a + s, 7.4 * z), 3 * z, 1 * z, fin);
      p.end();
      for (const s of [-34, -6, 22, 48]) p.limb(along(b.handF, a + s, 1 * z), along(b.handF, a + s, 10.5 * z), 1.4 * z, 0.4 * z, dark(night));
      p.end();
      p.limb(lerp(b.elbowF, b.handF, 0.15), along(b.elbowF, a + 150, 9 * z), 2.6 * z, 0.4 * z, fin);
      p.end();
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      hoofed(p, b);
      webbed(p, b);
      // The seam, from the throat to the belly, with the thread still in it
      const seam = (t: number): Pt => [lerp(b.neck, b.hip, t)[0] + (1.4 + Math.sin(t * 13) * 1.3) * z, lerp(b.neck, b.hip, t)[1] + 1 * z];
      for (let i = 0; i < 9; i++) p.limb(seam(i / 9), seam((i + 1) / 9), 1.7 * z, 1.7 * z, violet);
      for (let i = 0; i < 9; i++) p.limb(seam(i / 9), seam((i + 1) / 9), 0.8 * z, 0.8 * z, bright);
      p.end();
      for (let i = 1; i < 5; i++) {
        const [x, y] = seam(i / 5 + 0.03);
        p.limb([x - 4 * z, y - 1.4 * z], [x + 4 * z, y + 1.4 * z], 0.6 * z, 0.6 * z, pale);
      }
      p.end();
      // The other head, on a neck of bare bones. It watches his back, and turns to bite
      const back = pose.face === 'calm' ? -1 : 1;
      const lift = Math.sin(ph) * 2;
      const root: Pt = [b.neck[0] - 4 * z, b.neck[1] + 2 * z];
      const nape = along(root, b.turn(118 - (pose.lean + pose.tilt) * 0.5) + lift, 15 * z);
      for (let i = 0; i < 4; i++) {
        p.ball(lerp(root, nape, i / 3.2), (5 - i * 0.5) * z, bone);
        p.end();
      }
      const turn = back < 0 ? pose.spin + 8 - lift : pose.spin + (pose.tilt + pose.lean) * 0.5 - 4 + lift;
      const at = (x: number, y: number): Pt => {
        const [cos, sin] = [Math.cos(turn * RAD), Math.sin(turn * RAD)];
        return [nape[0] + (x * back * cos - y * sin) * z, nape[1] + (x * back * sin + y * cos) * z];
      };
      const horns = (deg: number) => (back > 0 ? deg - turn : 180 - deg - turn);
      antler(p, at(1.5, -8), horns(-22), back, z, 1, dark(horn));
      p.end();
      let rows = pose.face === 'calm' ? SKULL : SKULL.map((row, i) => SKULL_OPEN[i] ?? row);
      if (back < 0) rows = rows.map((row) => [...row].reverse().join(''));
      p.head(rows, { p: bone[1], P: bone[0], k: hex('#160b28'), j: pale[1], w: hex('#ffffff'), a: violet[1] }, at(4, 3), turn, z);
      p.end();
      antler(p, at(-3, -7), horns(4), back, z, 1.18, horn);
      p.end();
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      // A light on a thread, in front of the mouth of the fish
      const deg = pose.spin + pose.tilt + pose.lean * 0.35;
      const at = along([b.neck[0] + 11 * z, b.neck[1] + 8 * z], 66 - deg, 17 * z);
      const mid = along(at, 52 - deg, 8 * z);
      const end = along(mid, -34 - deg, 9 * z);
      p.limb(at, mid, 1.1 * z, 0.8 * z, night);
      p.limb(mid, end, 0.8 * z, 0.6 * z, night);
      p.end();
      p.ball(end, 3.2 * z, violet);
      p.ball(end, 2.1 * z, bright);
      p.end();
    },
    front: (p, b) => {
      const z = b.zoom;
      const [s, e, h] = [b.shoulderN, b.elbowN, b.handN];
      claws(p, e, h, z, 10.5, night);
      // The near arm: that of a white cat, much too big
      p.limb(s, e, 6 * z, 4.6 * z, bone);
      p.end();
      p.limb(e, h, 4.6 * z, 4.2 * z, bone);
      for (const t of [0.3, 0.55]) p.limb(along(lerp(e, h, t), 60, 3.6 * z), along(lerp(e, h, t), 60, 1 * z), 1 * z, 0.4 * z, night);
      p.end();
      p.ball(h, 4.8 * z, bone);
      p.end();
      // Tufts of hair on the elbow and the shoulder
      for (const [at, deg, r] of [[e, 176, 7], [e, 204, 6], [s, 132, 9], [s, 160, 9.5], [s, 188, 8]] as Array<[Pt, number, number]>) p.limb(at, along(at, deg, r * z), 3.4 * z, 0.5 * z, bone);
      p.end();
      // And his coin, grown into it
      p.ball([s[0] + 0.4 * z, s[1] + 0.6 * z], 4.4 * z, horn);
      p.ball([s[0] + 0.4 * z, s[1] + 0.6 * z], 3.2 * z, night);
      p.limb([s[0] + 0.4 * z, s[1] - 1.2 * z], [s[0] + 0.4 * z, s[1] + 2.4 * z], 1 * z, 1 * z, bright);
      p.end();
    },
  };
}

// ---------------------------------------------------------------- effects

const W = hex('#ffffff');
const BONE = hex('#efe4fb');
const LILAC = hex('#cf9bff');
const VIOLET = hex('#8a35f2');
const INK = hex('#170d2b');

/** Three claws of one color, and across them two of the other. */
const slash: FxArt = {
  frames: 4,
  w: 64,
  h: 60,
  at: (n, x, y) => {
    for (const [s, gap, count] of [[1, 11, 3], [-1, 14, 2]]) {
      const along2 = (x * 0.8 + y * 0.6 * s) / 30;
      const across = (x * -0.6 * s + y * 0.8) * s + along2 * along2 * 7 - 3;
      const k = Math.round(across / gap + (count % 2 ? 0 : 0.5)) - (count % 2 ? 0 : 0.5);
      if (Math.abs(k) > count / 2) continue;
      const open = [0.1, 0.75, 1, 1][n] - (s < 0 ? 0.25 : 0);
      if (along2 > open || along2 < -1 + (n > 2 ? 0.5 : 0)) continue;
      const wide = (1 - along2 * along2) * [2, 2.5, 1.9, 1.1][n] * (s > 0 ? 1 : 0.9);
      const off = Math.abs(across - k * gap);
      if (off > wide) continue;
      return s > 0 ? (off < wide * 0.55 ? W : LILAC) : off < wide * 0.55 ? INK : VIOLET;
    }
    return null;
  },
};

/** A fish that swims in the air, with the horns of the other one. */
const shot: FxArt = {
  frames: 4,
  w: 40,
  h: 32,
  at: (n, x, y) => {
    const beat = Math.sin((n / 4) * TAU);
    const px = x - 3;
    const py = y - 4 - Math.sin(x * 0.2 - (n / 4) * TAU) * 0.8;
    const body = long(px / 13, py / 7.4);
    if (body < 1) {
      if (long(px - 6, py + 2) < 2.2) return long(px - 6.5, py + 2) < 1.1 ? INK : W;
      if (px > 4 && py > 1 && py < 4.4) return wrap(px, 3) < 1.4 ? W : INK;
      return py < -1 - px * 0.05 ? BONE : body > 0.86 ? VIOLET : wrap(px + Math.abs(py) * 0.8, 5) < 1.2 ? LILAC : INK;
    }
    // Tail and fins
    if (x < -8 && x > -20) {
      const t = (-8 - x) / 12;
      if (Math.abs(py - beat * 3 * t) < 1.4 + t * 6.5 && Math.abs(py - beat * 3 * t) > t * t * 4) return t > 0.75 ? LILAC : VIOLET;
    }
    // Horns
    if (y < 0) {
      for (const [dx, lean] of [[2, -0.5], [7, -0.15]]) {
        const h = -4 - y;
        const mid = dx + 3 + h * lean;
        if (h > 0 && h < 10 && Math.abs(x - mid) < 1.3 - h * 0.07) return BONE;
        if (h > 4 && h < 8 && Math.abs(x - mid - (h - 4) * 1.1) < 0.9) return LILAC;
      }
    }
    return null;
  },
};

/** The breath of two mouths: a white tongue over a black one, that never mix. */
const burst: FxArt = {
  frames: 5,
  w: 60,
  h: 50,
  at: (n, x, y) => {
    for (const s of [-1, 1]) {
      const half = 13 + n * 3.6;
      const u = (x + s * 3) / half;
      if (Math.abs(u) > 1) continue;
      const mid = s * (4.6 + n * 2.2 + u * 2.5) + Math.sin(x * 0.24 + n * 1.5 + s) * 2.4;
      // Round in front, and in shreds behind
      const wide = (u > 0 ? Math.sqrt(1 - u * u) : (1 + u) ** 0.8) * [5, 7, 7.6, 6.4, 4][n];
      const off = Math.abs(y - mid);
      if (off > wide) continue;
      if (n > 2 && wrap(x * 0.5 + y * 1.1 + n * 3, 9) < n - 1.6) continue;
      if (off > wide - 1.5) return s < 0 ? LILAC : VIOLET;
      const line = wrap(y - mid + u * 5, 5) < 1.3;
      return s < 0 ? (line ? LILAC : u > 0.2 ? W : BONE) : line ? VIOLET : INK;
    }
    return null;
  },
};

/** A mouth that comes out of the lake: horns on one side, and teeth of a fish on the other. */
const fang: FxArt = {
  frames: 5,
  w: 60,
  h: 74,
  standing: true,
  at: (n, x, y) => {
    const rise = [0.34, 0.85, 1, 0.94, 0.45][n];
    const up = (37 - y) / rise;
    if (up < 0) return null;
    const close = [0, 0, 5, 6, 3][n];
    for (const s of [-1, 1]) {
      const px = x * s;
      // The jaw, that bends to the middle as it goes up
      const mid = 21 - close - up * 0.06 - Math.max(0, up - 34) ** 1.6 * 0.07;
      const r = 6.5 * (1 - clamp(up / 70, 0, 1) ** 1.6) + 0.4;
      const off = px - mid;
      if (up < 70 && Math.abs(off) < r) {
        if (Math.abs(off) > r - 1.4) return s < 0 ? LILAC : VIOLET;
        return s < 0 ? (off > r * 0.2 ? W : BONE) : wrap(up, 9) < 2 ? VIOLET : INK;
      }
      // What grows inside
      if (off < 0 && up > 8 && up < 56) {
        const k = wrap(up - 8, 12) - 6;
        const reach = (s < 0 ? 11 : 8.5) * (1 - Math.abs(k) / (s < 0 ? 2.4 : 4));
        if (-off - r < reach) return s < 0 ? BONE : W;
      }
    }
    // The water around it
    const ring = long(x / 29, (y - 33) / 4);
    return y > 29 && ring < 1 && ring > 0.7 ? (ring > 0.86 ? VIOLET : BONE) : null;
  },
};

/** The eye of the coin with the horns of one over it, and the teeth of the other under it. */
const crest: FxArt = {
  frames: 4,
  w: 100,
  h: 100,
  at: (n, x, y) => {
    const px = Math.abs(x);
    const breath = Math.sin((n / 4) * TAU);
    const cy = y - 6;
    // Antlers
    if (y < -8) {
      const h = -8 - y;
      const mid = 9 + Math.sin(h * 0.07) * 26 + breath;
      if (h < 40 && Math.abs(px - mid) < 4.4 - h * 0.09) return px > mid ? LILAC : BONE;
      for (const [from, tall] of [[8, 16], [19, 15]]) {
        const at = 9 + Math.sin(from * 0.07) * 26 + breath - (h - from) * 0.42;
        if (h > from && h < from + tall && Math.abs(px - at) < 2.6 - (h - from) * 0.13) return BONE;
      }
    }
    // An eye that opens and closes
    const lid = 13 + breath * 2.4;
    const almond = Math.abs(cy) / (lid * Math.max(0.001, 1 - (px / 38) ** 2));
    if (px < 38 && almond < 1) {
      if (almond > 0.82 || px > 34) return x < 0 ? BONE : VIOLET;
      if (almond > 0.68) return null;
      const iris = long(x, cy);
      if (iris < 10) return px < 1.8 + (1 - Math.abs(cy) / 10) ? INK : iris > 8.4 ? W : LILAC;
      return null;
    }
    // Teeth
    if (cy > 0 && px < 38) {
      const jaw = 40 * Math.sqrt(1 - (px / 40) ** 2) - 4;
      const gum = Math.abs(cy - jaw);
      if (gum < 2.6) return x < 0 ? VIOLET : INK;
      const k = wrap(px + 4, 8) - 4;
      if (cy < jaw && jaw - cy < 14 - Math.abs(k) * 4 - px * 0.12) return Math.abs(k) < 1 ? W : LILAC;
    }
    return null;
  },
};

const look0: Colors = { skin: '#efe6fa', hair: '#e2c2ff', primary: '#efe6fa', secondary: '#22173d', accent: '#a03dff', metal: '#cdb6f2', boot: '#5a34b4', glow: '#d9a6ff' };
const look1: Colors = { skin: '#f6cf62', hair: '#fff0b0', primary: '#f6cf62', secondary: '#480c26', accent: '#ff5a3c', metal: '#ffe2a0', boot: '#a81f42', glow: '#ffc24d' };

export const reves: InverseArt = {
  kit,
  // The one ahead: more mouth than fish
  head: {
    calm: [
      '..........qqqqqqq...........',
      '.......qqqeeeeeqqqq.........',
      '.....qqqeeqqqqqqqqqqq.......',
      '....qqeqqqqqqqqqqqqqqqq.....',
      '...qqqqqqqqqqqwwwqqqqqqqq...',
      '..qqqqqqqqqqqwjjjwqqqqqqqq..',
      '..qqqqqqqqqqqwjkkjwqqqqqqqq.',
      '.qqqqbqqqqqqqqjjjwqqqqqqqqq.',
      '.qqqbqqbqqqqqqqqqqqqqqqqqqq.',
      '.qqqbqbqqqqqqqqqqqqqqqqqqqq.',
      '.qqqbqbqqqkkkkkkkkkkkkkkkkk.',
      '.qqqqbqqqkwkwkkwwkkwkkwkkwq.',
      '.qqqqqqqqkwkwwkwwkwwkwwkwwqq',
      '.qqqqqqqqqkkwwkkwkkwkkwwkwqq',
      '.qqqqqqqqqqqwqqqwqqqwqqwqqqq',
      '..qqqqqqqqqqqqqqqqqqqqqqqqq.',
      '..Qqqqqqqqqqqqqqqqqqqqqqqq..',
      '...QQqqqqqQQqqqqqqqqqqqqQ...',
      '.....QQqqqqQQQQQQQQQQQQ.....',
      '.......QQQQQQQ..............',
    ],
    shout: {
      8: '.qqqbqqbqqqqqqqqqqqqqqqqqq..',
      9: '.qqqbqbqqkkwkkwkkwkkwkkwk...',
      10: '.qqqbqbqkkkwwkwwkwwkwwkw....',
      11: '.qqqqbqkaakkwkkwkkwkkw......',
      12: '.qqqqqqkaaakkkkkkkkk........',
      13: '.qqqqqqkaaaakkkkkkkkkk......',
      14: '.qqqqqqqkaaakkwkkwkkwkkw....',
      15: '..qqqqqqqkkkwkwwkwwkwwkww...',
      16: '..QqqqqqqqqqwqqwqqwqqwqqwqQ.',
      17: '...QQqqqqqqqqqqqqqqqqqqqqqQ.',
      18: '.....QQqqqqqQQQqqqqqqqqQQ...',
      19: '.......QQQQQQQ.QQQQQQQQ.....',
    },
    hurt: { 5: '..qqqqqqqqqqqqwwwwqqqqqqqq..', 6: '..qqqqqqqqqqqwqqqqwqqqqqqqq.', 7: '.qqqqbqqqqqqqqqqqqqqqqqqqqq.' },
  },
  headAt: [10, 11],
  palette: (c) => {
    const [night, pale, fin] = [ramp(c.secondary), ramp(c.hair), ramp(c.boot)];
    return { q: night[1], Q: night[0], e: night[2], j: pale[1], b: fin[1] };
  },
  face: [34, 140],
  colors: [look0, look1],
  aura: [['#7a2bff', '#f0d6ff'], ['#ff7a2e', '#ffeaa0']],
  line: ['#5a17c4', '#8c1230'],
  tones: ['#ffffff', '#ead6ff', '#b56bff', '#6a2be0', '#170b30'],
  poses: {
    stand: { hip: [-2, 3], lean: 24, tilt: -12, footN: [-12, 0], footF: [9, 0], handN: [2, 15], handF: [17, 9], wind: [6, 4] },
    power_b: { hip: [0, 0], lean: 6, tilt: -26, footN: [-13, 1], footF: [13, 1], handN: [-17, 5], handF: [18, 4], face: 'shout', wind: [3, 12] },
    // Two mouths: it plants its hands and lets go with both
    skill_c: { hip: [3, 5], lean: 30, tilt: -24, footF: [15, 0], footN: [-14, 0], handN: [-6, 14], handF: [16, 15], face: 'shout', wind: [13, 5] },
    skill_d: { hip: [2, 5], lean: 27, tilt: -20, footF: [15, 0], footN: [-14, 0], handN: [-7, 14], handF: [15, 15], face: 'shout', wind: [11, 3] },
    down: { hip: [-1, 11], lean: 60, tilt: -34, footN: [-17, 1], footF: [10, 0], handN: [-7, 8], handF: [20, 6], face: 'hurt', wind: [6, -16] },
    // Each head has its own way to say that it won
    win_b: { hip: [-1, 1], lean: 12, tilt: -26, footN: [-12, 0], footF: [11, 0], handN: [-15, 8], handF: [18, 10], face: 'shout', wind: [8, 10] },
  },
  fx: { slash, shot, burst, fang, crest },
};
