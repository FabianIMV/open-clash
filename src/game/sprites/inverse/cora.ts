// ============================================================================
// Cora turned inside out: the Salt Scorpion. The sea that left. Her braid is
// now a tail in segments that ends in the point of her lance, her crown of
// coral is bleached and dry, and the scales of her mail are plates of salt.
// ============================================================================

import { TAU, type FxArt, type InverseArt } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, type RGBA } from '../pixels';
import { RigPainter, type Bones, type FullPose, type Pt, type Ramp } from '../rig';

/** Dry materials: the shade is warm, and the light almost white. */
const dry = (color: string, shade: string, k = 0.5): Ramp => [mix(hex(color), hex(shade), k), hex(color), mix(hex(color), hex('#fffdf2'), 0.62)];

/** `n` + 1 points at the same distance from each other, on a smooth curve. */
function curve(knots: Pt[], n: number): Pt[] {
  const fine: Pt[] = [];
  for (let i = 0; i + 1 < knots.length; i++) {
    const [a, b, c, d] = [knots[Math.max(0, i - 1)], knots[i], knots[i + 1], knots[Math.min(knots.length - 1, i + 2)]];
    for (let k = 0; k < 8; k++) {
      const t = k / 8;
      const mid = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
      fine.push([mid(0), mid(1)]);
    }
  }
  fine.push(knots[knots.length - 1]);
  const at = [0];
  for (let i = 1; i < fine.length; i++) at.push(at[i - 1] + Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1]));
  const out: Pt[] = [];
  let i = 0;
  for (let k = 0; k <= n; k++) {
    const far = (at[at.length - 1] * k) / n;
    while (i < fine.length - 2 && at[i + 1] < far) i++;
    out.push(lerp(fine[i], fine[i + 1], (far - at[i]) / (at[i + 1] - at[i] || 1)));
  }
  return out;
}

const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;

interface Stuff {
  salt: Ramp;
  sand: Ramp;
  rust: Ramp;
  flesh: Ramp;
  venom: Ramp;
}

/** The point of the lance, with its two barbs of coral, and the drop at the end. */
function stinger(p: RigPainter, at: Pt, deg: number, z: number, m: Stuff, line?: RGBA): void {
  const go = (x: number, y: number): Pt => along(along(at, deg, x * z), deg + 90, y * z);
  p.limb(go(3, 0), go(-1, 5.2), 1.7 * z, 0.5 * z, m.rust);
  p.limb(go(3, 0), go(-1, -5.2), 1.7 * z, 0.5 * z, m.rust);
  p.end(line);
  p.limb(go(1, 0), go(6.5, 0), 2.6 * z, 3.3 * z, m.salt);
  p.limb(go(6.5, 0), go(16, -0.6), 3.3 * z, 0.5 * z, m.salt);
  p.end(line);
  for (let k = 0; k < 9 * z; k++) p.px(...go(4 + k / z, 0), m.venom[1]);
  p.ball(go(16, -0.6), 0.9 * z, m.venom);
  p.end(m.venom[0]);
}

/** Where the tail goes, from the hips: x forward, y up. */
function tailKnots(b: Bones, pose: FullPose, ph: number): Pt[] {
  const z = b.zoom;
  const sway = Math.sin(ph) * 1.6;
  const at = (x: number, y: number): Pt => {
    const q = along(along(b.hip, b.turn(0), x * z), b.turn(90), y * z);
    return [q[0], Math.max(9 * z, Math.min(q[1], b.ground[1] - 3 * z))];
  };
  const floor = (x: number, y: number): Pt => [b.hip[0] + x * z, b.ground[1] - y * z];
  // On the floor it has no strength left
  if (Math.abs(pose.spin) > 60) return [at(0, -2), floor(10, 5), floor(26, 9), floor(40, 4), floor(50, 3)];
  if (pose.prop === 'coil') return [at(-4, 0), at(-16, 1), at(-33, 11), at(-36, 32), at(-20, 45), at(-9, 34), at(-20, 26)];
  if (pose.prop === 'run') return [at(-4, 0), at(-16, 2), at(-32, 10), at(-42, 24), at(-40 + sway, 38), at(-26 + sway, 44), at(-14 + sway, 38)];
  // From above, to where the rival is
  if (pose.prop === 'lash') {
    const end = (x: number, y: number): Pt => [b.ground[0] + x * z, b.ground[1] - y * z];
    return [at(-4, 0), at(-17, 10), at(-15, 36), end(8, 66), end(32, 63), end(45, 45)];
  }
  const [wx, wy] = [pose.wind[0] - 8, pose.wind[1] + 3];
  return [at(-4, 0), at(-18, -4), at(-33 - wx * 0.2, 6), at(-37 - wx * 0.5, 27 + wy * 0.3), at(-25 - wx * 0.8 + sway, 47 + wy * 0.5), at(-4 - wx + sway * 1.4, 55 + wy * 0.6), at(12 - wx + sway * 1.6, 51 + wy * 0.6)];
}

/** Plates that cover one another, wide at the hips and thin at the end. */
function tail(p: RigPainter, b: Bones, pose: FullPose, ph: number, m: Stuff): void {
  const z = b.zoom;
  const n = 9;
  const pts = curve(tailKnots(b, pose, ph), n);
  stinger(p, pts[n], angle(pts[n - 1], pts[n]) - (pose.prop === 'lash' ? 8 : 24), z, m);
  // The bag of poison
  p.limb(lerp(pts[n - 1], pts[n], 0.45), pts[n], 3.1 * z, 3.6 * z, m.rust);
  p.end();
  p.ball(along(pts[n], angle(pts[n - 1], pts[n]) + 90, 0.6 * z), 1.5 * z, m.venom);
  p.end(m.rust[0]);
  for (let i = n - 1; i >= 0; i--) {
    const r = 7.8 - i * 0.56;
    const [a, c] = [pts[i], pts[i + 1]];
    const deg = angle(a, c);
    // The joint, the plate, and the thorn on its back
    p.limb(lerp(a, c, 0.6), lerp(a, c, 1.05), r * 0.62 * z, r * 0.62 * z, m.rust);
    p.end();
    if (i > 1) {
      const root = along(lerp(a, c, 0.62), deg + 90, r * 0.7 * z);
      p.limb(root, along(root, deg + 74, 3.8 * z), 1.5 * z, 0.4 * z, m.sand);
      p.end();
    }
    p.limb(lerp(a, c, 0.06), lerp(a, c, 0.62), r * 0.8 * z, r * z, i % 2 ? m.salt : m.sand);
    p.end();
  }
}

/** Four legs that only she knows what to do with. */
function legs(p: RigPainter, b: Bones, pose: FullPose, ph: number, far: boolean, m: Stuff): void {
  const z = b.zoom;
  if (Math.abs(pose.spin) > 60) return;
  const air = Math.min(pose.footN[1], pose.footF[1]);
  const shade = (c: Ramp) => (far ? dark(c) : c);
  const low = far ? 1.5 : 0;
  const floor = b.ground[1] - (air > 1 ? air * 0.6 + 2 : 0.6 + low) * z;
  for (const [i, x, up] of far ? [[0, -13, 12], [1, 28, 9]] : [[0, -23, 9], [1, 21, 12]]) {
    const from: Pt = [b.hip[0] + (i ? 3 : -4) * z, b.hip[1] - 1 * z];
    const step = Math.max(0, Math.sin(ph * 1.05 + i * 2.4 + (far ? 1.2 : 0))) * 2.4;
    const foot: Pt = [b.hip[0] + (x + (air > 1 ? -x * 0.25 : 0)) * z, floor - step * z];
    const knee: Pt = [from[0] + (foot[0] - from[0]) * 0.6, Math.min(from[1], foot[1]) - (up - step * 0.4) * z];
    p.limb(knee, foot, 1.5 * z, 0.4 * z, shade(m.sand));
    p.end();
    p.limb(from, knee, 2.2 * z, 1.5 * z, shade(m.rust));
    p.end();
    p.ball(knee, 1.7 * z, shade(m.salt));
    p.end();
  }
}

/** A hand that only knows how to close. */
function pincer(p: RigPainter, elbow: Pt, hand: Pt, z: number, size: number, open: number, m: Stuff, far: boolean): void {
  const deg = angle(elbow, hand);
  const c = (r: Ramp) => (far ? dark(r) : r);
  const k = z * size;
  const go = (x: number, y: number): Pt => along(along(hand, deg, x * k), deg + 90, y * k);
  const teeth = c(m.salt);
  // The finger that moves, below
  const [ax, ay] = [go(4, -3), along(go(4, -3), deg - open, 6.5 * k)];
  const tip = along(ay, deg - open + 34, 6.5 * k);
  p.limb(ax, ay, 2.5 * k, 2.1 * k, c(m.rust));
  p.limb(ay, tip, 2.1 * k, 0.5 * k, c(m.rust));
  p.end();
  // The palm and the fixed finger
  p.limb(go(-1, 0.4), go(5, 1), 3.4 * k, 5.2 * k, c(m.salt));
  p.end();
  p.limb(go(7, 3.4), go(13, 4.8), 3 * k, 2.3 * k, c(m.rust));
  p.limb(go(13, 4.8), go(19, 0.8), 2.3 * k, 0.5 * k, c(m.rust));
  p.end();
  for (const [x, y] of [[9, 1], [12, 2]]) p.limb(go(x, y), go(x + 0.6, y - 1.8), 0.9 * k, 0.4 * k, teeth);
  p.end();
  // Rows of grains on the palm
  for (const [x, y] of [[2, 3], [5, 4.4], [1, 0.4], [4, 1]]) p.px(...go(x, y), c(m.sand)[0]);
}

function kit(c: Colors): Kit {
  const m: Stuff = {
    salt: dry(c.primary, c.boot, 0.42),
    sand: dry(c.secondary, c.boot, 0.46),
    rust: dry(c.accent, c.boot, 0.55),
    flesh: dry(c.skin, c.boot, 0.5),
    venom: [mix(hex(c.glow), hex(c.boot), 0.5), hex(c.glow), hex('#ffffff')],
  };
  const open = (pose: FullPose) => (pose.face === 'shout' ? 34 : pose.face === 'hurt' ? 40 : 14);
  return {
    body: { legs: [11, 12], arms: [9.5, 9.5], legR: [4.6, 3.2, 1.3], armR: [2.7, 2.2, 2.6], torso: 17.5, waist: 3.8, chest: 7, shoulder: 5 },
    upper: m.flesh,
    fore: m.sand,
    hand: m.salt,
    handR: 2.4,
    thigh: m.salt,
    shin: m.sand,
    boot: m.rust,
    bootR: 1.5,
    trunk: (u, v) => (v > -0.1 && v < 0.55 && u > 0.12 && u < 0.9 ? (Math.floor(u * 9) % 2 ? m.flesh : m.rust) : m.salt),
    behind: (p, b, pose, ph) => {
      tail(p, b, pose, ph, m);
      legs(p, b, pose, ph, true, m);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      // The plates of the back, from the hips to the neck
      const up = angle(b.hip, b.neck);
      for (let k = 0; k < 4; k++) {
        const at = lerp(b.hip, b.neck, k * 0.27);
        const wide = (4.6 + k * 0.9) * z;
        p.limb(along(at, up + 118, wide), along(at, up + 60, wide * 0.55), (2.7 + k * 0.2) * z, (1.9 + k * 0.2) * z, k % 2 ? m.sand : m.salt);
        p.end();
      }
      // The knee of the near leg, and its small legs
      p.limb(along(b.kneeN, 120, 1 * z), along(b.kneeN, 60, 4.6 * z), 2.8 * z, 0.5 * z, m.rust);
      p.end();
      legs(p, b, pose, ph + 0.6, false, m);
      // Shoulder of the far side
      p.limb([b.shoulderF[0] - 1 * z, b.shoulderF[1] - 0.5 * z], [b.shoulderF[0] + 4 * z, b.shoulderF[1] + 1 * z], 3.4 * z, 1.8 * z, dark(m.salt));
      p.end();
    },
    weapon: (p, b, pose) => pincer(p, b.elbowF, b.handF, b.zoom, 0.84, open(pose) + 6, m, true),
    front: (p, b, pose) => {
      const z = b.zoom;
      pincer(p, b.elbowN, b.handN, z, 1.06, open(pose), m, false);
      // Three plates on the shoulder, like a shell
      const s = b.shoulderN;
      p.limb([s[0] - 3 * z, s[1] + 3.6 * z], [s[0] + 3 * z, s[1] + 4.6 * z], 2.6 * z, 1.8 * z, m.salt);
      p.end();
      p.limb([s[0] - 4 * z, s[1] + 1 * z], [s[0] + 3 * z, s[1] + 2 * z], 3.1 * z, 2.2 * z, m.sand);
      p.end();
      p.limb([s[0] - 4 * z, s[1] - 2 * z], [s[0] + 2.4 * z, s[1] - 1 * z], 3.6 * z, 2.6 * z, m.rust);
      p.end();
    },
  };
}

const HEAD = [
  '.qq.....qq......qq........',
  '.qqq....qqq....qqq...qq...',
  '..qpq.q.qpq.q..qpq..qqp...',
  '..qpq.qqqpq.qq.qpqq.qpp...',
  '...ppqqppppqqq.ppqqqpp....',
  '...opppo.oppp..opppoo.....',
  '....oooo.oooo..oooo.......',
  '.....oooeeoooeeoooo.......',
  '....OOOOOOOOOOOOOOOO......',
  '..qqqqqqqqqPqqqqqqqqqq....',
  '.qqqqqqqqpPPqqqqqqqqqqqq..',
  'qqqpppppppPpppppppPgqpqqq.',
  'qqppppppppPppppppgGpppppqq',
  'qppppppppPPppppppppppPPPk.',
  'qppppppPPOOPPPPPPPPPPkk...',
  'qpppPPPkkkkkkkkkkkkkkk....',
  'qppPkkssssssssSSssssk.....',
  'qppPkSkggSssssSsskggk.....',
  'pppPkSskgggSssSkgggks.....',
  '.ppPkSsskkgGssSgGkkss.....',
  '.pPPkSssssssssSsssss......',
  '..PPkSSssggssSkggss.......',
  '..PPPkSSsssssssssk........',
  '...PPkkSSkkkkSssk.........',
  '....kqqkSSssssskqq........',
  '.....kqqqkkkkkkqqk........',
  '......kkqqk..kqqk.........',
];

const T: InverseArt['tones'] = ['#fffaf0', '#f6d592', '#e57a2c', '#93361a', '#35130f'];
const [WHITE, SAND, RUST, DEEP, INK] = T.map((t) => hex(t));
const POISON = hex('#b8f02a');
const POISON_DARK = hex('#5d8a14');
const FX: Stuff = {
  salt: [hex('#c9a987'), hex('#f3e6cc'), WHITE],
  sand: [hex('#b77a3c'), SAND, WHITE],
  rust: [DEEP, RUST, hex('#ffb26a')],
  flesh: [INK, DEEP, RUST],
  venom: [POISON_DARK, POISON, WHITE],
};

/** An effect painted with the tools of the bodies, once for each frame. */
function drawn(frames: number, w: number, h: number, draw: (p: RigPainter, n: number) => void, standing = false): FxArt {
  const done: RigPainter[] = [];
  return {
    frames,
    w,
    h,
    standing,
    at: (n, x, y) => {
      if (!done[n]) {
        done[n] = new RigPainter(w, h);
        draw(done[n], n);
      }
      const c = done[n].out.get(Math.floor(x + w / 2), Math.floor(y + h / 2));
      return c[3] ? c : null;
    },
  };
}

/** Something small with four points. */
function grain(p: RigPainter, x: number, y: number, r: number, c: RGBA): void {
  for (let j = Math.ceil(-r); j <= r; j++) for (let i = Math.ceil(-r); i <= r; i++) if (Math.abs(i) + Math.abs(j) < r) p.px(x + i, y + j, c);
}

/** The two fingers of a pincer close on a point, and the poison jumps. */
const slash = drawn(5, 62, 60, (p, n) => {
  // Turned a little, so that it comes from above
  const at = (u: number, v: number): Pt => [28 + u * 0.91 - v * 0.42, 30 + v * 0.91 + u * 0.42];
  const shut = [15, 9, 3.5, 2][n];
  for (let y = 0; y < 60 && n < 4; y++) {
    for (let x = 0; x < 62; x++) {
      const [u, v] = [(x - 28) * 0.91 + (y - 30) * 0.42, (y - 30) * 0.91 - (x - 28) * 0.42];
      const s = Math.abs(v);
      if (u < -27 || s < shut * 0.5) continue;
      // Outer edge of each finger minus its inner edge
      const a = Math.hypot(u + 2, s - shut + 14);
      const b = Math.hypot(u + 4.5, s - shut + 18);
      if (a > 29 || b < 28.6 || (n === 3 && hash2(Math.floor(u / 4), Math.floor(v / 3), 5) < 0.45)) continue;
      p.px(x, y, a > 27.4 ? RUST : b < 29.8 ? SAND : WHITE);
    }
  }
  if (n > 1) {
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU + 0.3;
      const r = 6 + (n - 1) * (4 + hash2(i, 2, 8) * 3.4);
      grain(p, ...at(20 + Math.cos(a) * r, Math.sin(a) * r), 2.8 - (n - 2) * 0.6, i % 3 ? SAND : POISON);
    }
    // Where the point went in
    const hit = at(24, 0);
    const long = [0, 0, 10, 8, 5][n];
    for (const [w, c] of [[2.6, POISON], [1.3, WHITE]] as Array<[number, RGBA]>) {
      for (let i = 0; i < 6; i++) p.limb(hit, along(hit, i * 60 + n * 14, long * (i % 2 ? 0.6 : 1) * (w > 2 ? 1 : 0.6)), n === 4 ? w * 0.5 : w, 0.5, [c, c, c]);
    }
  }
  p.end(INK);
});

/** A scorpion of salt no bigger than a hand. */
const shot = drawn(4, 36, 28, (p, n) => {
  const a = (n / 4) * TAU;
  for (let i = 0; i < 4; i++) {
    const x = 9 + i * 4.4;
    const s = Math.sin(a + i * 1.7) * 2;
    p.limb([x, 18], [x + (i - 1.5) * 2, 15 - s * 0.4], 0.8, 0.7, FX.rust);
    p.limb([x + (i - 1.5) * 2, 15 - s * 0.4], [x + (i - 1.5) * 3.6 + s, 24.6], 0.7, 0.5, FX.rust);
    p.end(INK);
  }
  const lift = Math.sin(a) * 0.8;
  const back: Pt[] = curve([[8, 18], [2.6, 13], [4, 6 + lift], [12, 3.4 + lift], [17, 6 + lift]], 5);
  p.limb(back[5], along(back[5], -44, 5), 1.4, 0.4, FX.salt);
  p.end(INK);
  p.px(...along(back[5], -44, 5), POISON);
  for (let i = 4; i >= 0; i--) {
    p.limb(back[i], lerp(back[i], back[i + 1], 0.7), 2.4 - i * 0.2, 2.2 - i * 0.2, i % 2 ? FX.sand : FX.salt);
    p.end(INK);
  }
  for (const [i, x] of [8, 13, 18].entries()) {
    p.ball([x, 18 - (i === 1 ? 0.6 : 0)], 3.4, i % 2 ? FX.sand : FX.salt);
    p.end(INK);
  }
  p.px(20, 17, POISON);
  p.px(20, 19, POISON);
  const bite = Math.sin(a * 2) * 1.4;
  p.limb([21, 19], [25, 21], 1.2, 1.4, FX.rust);
  p.limb([26, 20.4], [32, 18.6 - bite * 0.5], 1.8, 0.5, FX.rust);
  p.limb([26, 22.4], [31, 23.4 + bite * 0.5], 1.6, 0.5, FX.rust);
  p.end(INK);
  p.out.outline(INK);
});

/** A mouthful of the desert: rolls of dust that open, and grains of salt. */
const burst = drawn(5, 50, 50, (p, n) => {
  const r = [7, 12, 16, 19, 21][n];
  const dust: Ramp = [RUST, SAND, WHITE];
  if (n < 2) p.ball([25, 25], r * 0.75, dust);
  const holes: Array<[Pt, number]> = [];
  for (let i = 0; i < 7 && n < 4; i++) {
    const deg = (i / 7) * 360 + n * 7;
    const size = [6, 7.6, 7, 5.4][n] * (0.75 + hash2(i, 3, 4) * 0.5);
    const at = along([25, 25], deg, r * 0.8);
    p.ball(at, size, dust);
    p.end(RUST);
    // Each roll has a hole that eats it
    if (n > 1) holes.push([along(at, deg + 180, 2), (n - 1.2) * 2.1]);
  }
  for (const [[x, y], k] of holes) {
    for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (i * i + j * j < k * k) p.out.clear(Math.round(x + i), Math.round(y + j));
  }
  for (let i = 0; i < 8 && n > 1; i++) grain(p, ...along([24, 24], i * 45 + 28, r * (0.7 + hash2(i, 6, 4) * 0.4) + 2), n > 3 ? 1.6 : 2.2, i % 4 ? WHITE : POISON);
  p.end(DEEP);
});

/** The pincer of something much bigger, that lives under the dune. */
const fang = drawn(5, 54, 72, (p, n) => {
  const up = [0.42, 0.9, 1, 0.96, 0.5][n];
  const open = [13, 15, 9, 3, 4][n];
  const base = 72 + (1 - up) * 46;
  const horn = (side: number, m: Ramp, tall: number, r: number) => {
    const line = curve([[27 + side * 7, base + 2], [27 + side * (12 + open * 0.5), base - tall * 0.42], [27 + side * (open + 3), base - tall * 0.78], [27 + side * (open - 5), base - tall]], 6);
    for (let i = 5; i >= 0; i--) {
      p.limb(line[i], line[i + 1], r * (1 - i * 0.13), i === 5 ? 0.6 : r * (0.94 - i * 0.13), i > 3 ? FX.rust : i % 2 ? FX.sand : m);
      p.end(INK);
      if (i > 0 && i < 5) {
        const root = lerp(line[i], line[i + 1], 0.5);
        p.limb([root[0] - side * r * 0.5, root[1]], [root[0] - side * (r * 0.5 + 5), root[1] - 2], 1.8, 0.5, FX.salt);
        p.end(INK);
      }
    }
  };
  horn(1, FX.salt, 60, 6);
  // The stinger comes up between them
  const top: Pt = [27, base - (n === 3 ? 58 : 50) * (n ? 1 : 0.9)];
  p.limb([27, base], [27, top[1] + 14], 4, 3.4, FX.rust);
  p.end(INK);
  stinger(p, [27, top[1] + 16], 90, 1, FX, INK);
  horn(-1, FX.salt, 66, 6.6);
  // Sand that falls from it
  for (let i = 0; i < 7; i++) {
    const x = 6 + i * 7;
    p.limb([x, 71], [x + 1, 71 - (4 + hash2(i, 1, 3) * 7) * (n && n < 4 ? 1 : 0.5)], 3.4, 1.4, i % 2 ? FX.sand : FX.rust);
  }
  p.end(INK);
  p.out.outline(INK);
}, true);

/** A ring of vertebrae that turns, and in the middle a dry shell. */
const crest = drawn(4, 92, 92, (p, n) => {
  const mid: Pt = [46, 46];
  const count = 14;
  for (let i = 0; i < count; i++) {
    const a = ((i + n / 2) / count) * 360;
    const at = along(mid, a, 36);
    p.limb(along(at, a, 2), along(at, a, 8.4), 2, 0.4, FX.rust);
    p.limb(along(at, a, -2), along(at, a + 180, 6), 1.6, 0.4, FX.rust);
    p.end(INK);
    p.limb(along(at, a + 90, 3.2), along(at, a - 90, 3.2), 3, 3, i % 2 ? FX.salt : FX.sand);
    p.end(INK);
    p.px(...at, DEEP);
  }
  // The shell: seven ribs from one point, and nothing between them
  const root: Pt = [46, 62];
  for (let i = -3; i <= 3; i++) {
    const a = 90 + i * 21;
    const tip = along(root, a, 30 - Math.abs(i) * 2.2);
    p.limb(along(root, a, 6), tip, 0.7, 4.3, i % 2 ? FX.sand : FX.salt);
    p.end(INK);
    p.limb(along(root, a, 13), along(root, a, 25 - Math.abs(i) * 2), 0.5, 1.2, [DEEP, DEEP, RUST]);
    p.end(INK);
  }
  p.limb([41, 63], [51, 63], 2.8, 2.8, FX.rust);
  p.end(INK);
  p.out.outline(INK);
});

export const cora: InverseArt = {
  colors: [
    { skin: '#8f3f20', hair: '#4d1d14', primary: '#efe2c8', secondary: '#d9a25a', accent: '#d8571c', metal: '#fff6e2', boot: '#4a1a1c', glow: '#b8f02a' },
    { skin: '#4a3a8c', hair: '#201a4a', primary: '#f2b4b0', secondary: '#c96a8a', accent: '#5a44b8', metal: '#ffe6e0', boot: '#2a1450', glow: '#4df0dc' },
  ],
  aura: [['#e57a2c', '#fff0b8'], ['#e0608c', '#b8fff2']],
  line: ['#4f150c', '#2c0f5c'],
  tones: T,
  kit,
  head: {
    calm: HEAD,
    shout: {
      22: '..PPPkSSskkkkkkssk........',
      23: '...PPkkSkrrrrrrksk........',
      24: '....kqqkkrrrrrrkqqk.......',
      25: '...kqqqk.kkrrkk.kqqk......',
      26: '...kqk....kkkk....kqk.....',
    },
    hurt: {
      17: 'qppPkSssSssssssSssssk.....',
      18: 'pppPkSskkkkskkskkkkks.....',
      19: '.ppPkSssgggGssggGgsss.....',
    },
  },
  headAt: [2, 2],
  palette: (c) => {
    const [salt, rust, flesh] = [dry(c.primary, c.boot, 0.42), dry(c.accent, c.boot, 0.55), dry(c.skin, c.boot, 0.5)];
    return { P: salt[0], p: salt[1], q: salt[2], O: rust[0], o: rust[1], e: rust[2], S: flesh[0], s: flesh[1], G: mix(hex(c.glow), hex(c.boot), 0.4), k: mix(hex(c.boot), hex('#000000'), 0.45), r: hex(c.accent) };
  },
  face: [2, 86],
  poses: {
    stand: { hip: [-4, 5], lean: 34, tilt: -16, footN: [-15, 0], footF: [10, 0], handN: [9, 12], handF: [20, 0], wind: [8, -3] },
    dash: { hip: [4, 8], lean: 62, tilt: -38, footN: [-16, 4], footF: [8, 0], handN: [14, 13], handF: [18, 7], wind: [14, 2], prop: 'run' },
    jump_fall: { hip: [-2, 1], lean: 26, tilt: -10, footN: [-11, 5], footF: [6, 8], handN: [-15, 1], handF: [19, -4], wind: [5, 8] },
    sky_a: { hip: [-2, 0], lean: 18, tilt: -14, footN: [-9, 9], footF: [5, 13], handN: [-15, -3], handF: [18, -9], face: 'shout', wind: [4, -6], prop: 'coil' },
    sky_c: { hip: [3, 3], lean: 56, tilt: -28, footN: [-14, 11], footF: [-4, 13], handN: [15, 12], handF: [19, 6], face: 'shout', wind: [7, 8], prop: 'lash', arcs: [{ at: [12, 16], r: 57, from: 132, to: 14, thick: 4 }] },
    block: { hip: [-4, 6], lean: 14, tilt: 4, footN: [-14, 0], footF: [7, 0], handN: [13, 1], handF: [15, -7] },
    heavy_a: { hip: [-6, 5], lean: 16, tilt: -14, footN: [-15, 0], footF: [7, 0], handN: [-15, -4], handF: [14, 4], face: 'shout', wind: [4, -5], prop: 'coil' },
    heavy_c: { hip: [7, 7], lean: 46, tilt: -24, footF: [17, 0], footN: [-14, 0], handN: [19, 4], handF: [6, 11], face: 'shout', wind: [15, 0], prop: 'run', arcs: [{ at: [11, 26], r: 29, from: 130, to: -34, thick: 6 }] },
    // The body stays low, and what strikes comes from above
    special_a: { hip: [-6, 8], lean: 26, tilt: -14, footN: [-15, 0], footF: [7, 0], handN: [8, 10], handF: [16, 4], wind: [-5, -8], prop: 'coil' },
    special_c: { hip: [4, 9], lean: 56, tilt: -34, footF: [14, 0], footN: [-13, 0], handN: [10, 12], handF: [15, 9], face: 'shout', wind: [8, -10], prop: 'lash', arcs: [{ at: [12, 16], r: 57, from: 128, to: 14, thick: 3 }] },
    special_d: { hip: [3, 8], lean: 48, tilt: -28, footF: [13, 0], footN: [-13, 0], handN: [9, 12], handF: [16, 7], wind: [6, -8], prop: 'lash' },
    super_a: { hip: [-4, 11], lean: 46, tilt: -26, footN: [-15, 0], footF: [7, 0], handN: [10, 12], handF: [17, 8], face: 'shout', wind: [2, -8], prop: 'coil' },
    super_b: { hip: [4, 8], lean: 50, tilt: -30, footF: [15, 0], footN: [-15, 2], handN: [3, 12], handF: [17, 8], face: 'shout', wind: [16, 2], prop: 'lash', arcs: [{ at: [12, 16], r: 57, from: 128, to: 14, thick: 4 }] },
    super_d: { hip: [6, 9], lean: 56, tilt: -34, footF: [18, 0], footN: [-15, 0], handN: [19, 8], handF: [21, 2], face: 'shout', wind: [17, -2], prop: 'lash', arcs: [{ at: [12, 16], r: 57, from: 140, to: 6, thick: 7 }] },
    win_b: { hip: [-2, 3], lean: 10, tilt: -26, footN: [-14, 0], footF: [10, 0], handN: [-14, 0], handF: [18, -8], face: 'shout', wind: [2, 4] },
  },
  fx: { slash, shot, burst, fang, crest },
};
