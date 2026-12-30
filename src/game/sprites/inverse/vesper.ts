// ============================================================================
// VESPER, "Blind Colony": the city with the lights off. A blind bat with ears
// for two, a dead visor where the eyes would be, and wings that hang like a
// long torn jacket. Its fur is the snow of a screen without signal, and only
// one neon still works, when it wants to.
// ============================================================================

import { TAU, type FxArt, type InverseArt, type Tones } from '../art';
import { along, claws, dark, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, PixelCanvas, type RGBA } from '../pixels';
import { ramp, type Bones, type FullPose, type Pt, type Ramp, type RigPainter } from '../rig';

const TONES: Tones = ['#ffffff', '#ff8fd0', '#ff2f9a', '#6b2f86', '#1a1030'];
const [WHITE, SOFT, NEON, DEAD, NIGHT] = TONES.map((t) => hex(t)) as [RGBA, RGBA, RGBA, RGBA, RGBA];
const SNOW = ['#e6e8f5', '#a3a5bf', '#62607f'].map((t) => hex(t));

type Put = (x: number, y: number, c: RGBA) => void;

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

/** An effect that is drawn whole, once for each frame, and then read. */
function drawn(frames: number, w: number, h: number, draw: (pc: PixelCanvas, n: number) => void, standing = false): FxArt {
  const done: PixelCanvas[] = [];
  return {
    frames, w, h, standing,
    at: (n, x, y) => {
      if (!done[n]) draw((done[n] = new PixelCanvas(w, h)), n);
      const c = done[n].get(Math.floor(x + w / 2), Math.floor(y + h / 2));
      return c[3] ? c : null;
    },
  };
}

/** The edge of the skin between two fingers: it hangs inwards. */
const sag = (a: Pt, b: Pt, to: Pt, k: number): Pt[] =>
  [0.25, 0.5, 0.75].map((t): Pt => {
    const q = 4 * t * (1 - t) * k;
    const m: Pt = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    return [m[0] + (to[0] - m[0]) * q, m[1] + (to[1] - m[1]) * q];
  });

/** Wrist and fingertips of a wing from its shoulder (x forward, y down), and where its skin ends. */
type Wing = { wrist: Pt; tips: Pt[]; end: Pt };
const WINGS: Record<string, [near: Wing, far: Wing]> = {
  fold: [
    { wrist: [-9, -6], tips: [[-25, 15], [-20, 25], [-11, 30], [-2, 26]], end: [1, 13] },
    { wrist: [-6, -9], tips: [[-24, 6], [-24, 18], [-16, 26], [-6, 24]], end: [0, 12] },
  ],
  open: [
    { wrist: [-13, -19], tips: [[-35, -29], [-42, -9], [-34, 8], [-19, 18]], end: [-1, 14] },
    { wrist: [-3, -23], tips: [[-13, -44], [-30, -38], [-37, -20], [-26, -2]], end: [0, 10] },
  ],
  flap: [
    { wrist: [-15, -5], tips: [[-37, 3], [-36, 17], [-25, 26], [-12, 27]], end: [0, 13] },
    { wrist: [-9, -13], tips: [[-32, -14], [-39, 0], [-32, 13], [-17, 20]], end: [0, 10] },
  ],
  wrap: [
    { wrist: [8, -9], tips: [[23, 12], [17, 23], [5, 28], [-9, 27]], end: [-8, 6] },
    { wrist: [-6, -9], tips: [[-20, 8], [-20, 19], [-12, 26], [-4, 24]], end: [0, 12] },
  ],
  // Thrown on the floor, like a coat that nobody hung up
  lie: [
    { wrist: [-13, -1], tips: [[-29, 7], [-19, 12], [-4, 13], [12, 12]], end: [16, 5] },
    { wrist: [-9, -6], tips: [[-25, 2], [-16, 9], [-2, 11], [10, 11]], end: [12, 3] },
  ],
};

const HEAD_AT: Pt = [9, 4];
/** A point of the head, from the middle of its last row. */
function onHead(b: Bones, pose: FullPose, x: number, y: number): Pt {
  const a = (pose.spin + pose.tilt + pose.lean * 0.35) * RAD;
  return [b.neck[0] + (HEAD_AT[0] + x * Math.cos(a) - y * Math.sin(a)) * b.zoom, b.neck[1] + (HEAD_AT[1] + x * Math.sin(a) + y * Math.cos(a)) * b.zoom];
}

const kit = (c: Colors): Kit => {
  const fur = ramp(c.skin);
  const skin = ramp(c.primary);
  const bone = ramp(c.secondary);
  const nail = ramp(c.metal);
  const neon = hex(c.glow);
  const blind: Ramp = [hex('#0d0918'), hex(c.primary), mix(hex(c.accent), hex(c.primary), 0.35)];
  const out = mix(hex(c.accent), hex(c.primary), 0.55);
  // The tube works or not, frame by frame: `behind` is the first one to know which
  let lit = true;

  const wing = (p: RigPainter, b: Bones, pose: FullPose, far: boolean) => {
    const z = b.zoom;
    const shape = (WINGS[pose.prop] ?? WINGS.fold)[far ? 1 : 0];
    const loose = !WINGS[pose.prop] || pose.prop === 'fold';
    const root: Pt = far ? [b.shoulderF[0] - 3 * z, b.shoulderF[1]] : [b.shoulderN[0] - 1 * z, b.shoulderN[1] - 1 * z];
    const a = pose.prop === 'lie' ? 0 : (pose.spin + (loose ? (pose.lean - 30) * 0.35 : 0)) * RAD;
    const [cos, sin] = [Math.cos(a), Math.sin(a)];
    const at = (q: Pt, k = 0): Pt => {
      const [x, y] = [q[0] - (loose ? (pose.wind[0] - 8) * k * 0.7 : 0), q[1] - (loose ? (pose.wind[1] + 3) * k * 0.6 : pose.wind[1] * k * 0.1)];
      return [root[0] + (x * cos - y * sin) * z, Math.min(b.ground[1] + (Math.abs(pose.spin) > 30 && pose.prop !== 'lie' ? 6 : -1) * z, root[1] + (x * sin + y * cos) * z)];
    };
    const wrist = at(shape.wrist, 0.1);
    const tips = shape.tips.map((q, i) => at(q, 1 - i * 0.2));
    const end = at(shape.end);
    const tone = far ? dark(skin) : skin;
    const rib = far ? dark(bone) : bone;
    const put: Put = (x, y, q) => p.px(x, y, q);
    [...tips.slice(1), end].forEach((tip, i) => {
      const edge = sag(tips[i], tip, wrist, i === 3 ? 0.12 : 0.3);
      fill(put, [wrist, tips[i], ...edge, tip], tone[i % 2 ? 0 : 1]);
    });
    fill(put, [root, wrist, end], tone[1]);
    for (const tip of tips) p.limb(wrist, tip, 0.9 * z, 0.5 * z, rib);
    p.limb(root, wrist, 1.9 * z, 1.4 * z, rib);
    // The hook of the wing
    p.limb(wrist, [wrist[0] + 1.5 * z, wrist[1] - 4.5 * z], 1.2 * z, 0.4 * z, far ? dark(nail) : nail);
    p.end();
    if (far) return;
    // A neon tube, broken, along the first finger
    for (const [k0, k1] of [[0.08, 0.34], [0.44, 0.62], [0.7, 0.92]]) {
      const on = lit || k0 === 0.44;
      const from: Pt = [wrist[0] + (tips[0][0] - wrist[0]) * k0, wrist[1] + (tips[0][1] - wrist[1]) * k0];
      const to: Pt = [wrist[0] + (tips[0][0] - wrist[0]) * k1, wrist[1] + (tips[0][1] - wrist[1]) * k1];
      const t = on ? neon : out;
      p.limb(from, to, 0.75 * z, 0.75 * z, [t, t, t]);
    }
    p.end(hex(c.primary));
  };

  return {
    body: { legs: [8.5, 9], arms: [10, 11], legR: [3.4, 2.2, 1.6], armR: [2, 1.6, 1.4], torso: 13, waist: 3.8, chest: 6, shoulder: 4.6 },
    upper: bone,
    fore: bone,
    hand: bone,
    handR: 1.8,
    thigh: fur,
    shin: bone,
    boot: bone,
    bootR: 1.7,
    // Snow without signal: it never repeats
    trunk: (u, v) => {
      const s = hash2(Math.floor(u * 9), Math.floor(v * 5), 3);
      return s > 0.72 ? [fur[1], fur[2], fur[2]] : s < 0.3 ? [fur[0], fur[0], fur[1]] : fur;
    },
    behind: (p, b, pose, ph) => {
      lit = ph % 5 !== 2 && ph % 7 !== 4;
      // What was a scarf blinds it now
      const knot = onHead(b, pose, -13, -12);
      for (const k of [0, 1]) {
        p.ribbon(knot, [pose.wind[0] * 0.8, pose.wind[1] + k * 5 + 8], b.zoom, 17 - k * 5, 1.7, blind, ph + k * 2);
        p.end();
      }
      wing(p, b, pose, true);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      // Three long toes on each foot
      for (const f of [b.footF, b.footN]) {
        for (const s of [-1.6, 0.4, 2.4]) p.limb([f[0] + s * z, f[1]], [f[0] + (s * 1.5 + 3.4) * z, f[1] + 1.6 * z], 1.1 * z, 0.5 * z, f === b.footF ? dark(nail) : nail);
        p.end();
      }
      if (pose.prop !== 'wrap') wing(p, b, pose, false);
      // The collar of the jacket is its own fur
      for (let k = 0; k < 7; k++) {
        const a = -176 + k * 27;
        const at = along([b.neck[0] + 1 * z, b.neck[1] + 1 * z], a, 4 * z);
        p.limb(at, along(at, a, (5 + (k % 2) * 2 + Math.sin(ph + k * 2) * 0.6) * z), 3 * z, 0.6 * z, k % 2 ? fur : [fur[1], fur[2], fur[2]]);
      }
      p.end();
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      claws(p, b.elbowF, b.handF, z, 12, dark(nail));
      if (lit) return;
      // What is written on the blindfold goes out too
      p.limb(onHead(b, pose, -5, -11), onHead(b, pose, 5, -11), 0.7 * z, 0.7 * z, [out, out, out]);
      p.end(NIGHT);
    },
    front: (p, b, pose) => {
      if (pose.prop === 'wrap') wing(p, b, pose, false);
      claws(p, b.elbowN, b.handN, b.zoom, 12, nail);
    },
  };
};

// ------------------------------------------------------------- its effects

/** A stroke of a point that goes along `path`, thick in the middle. */
function stroke(put: Put, path: (t: number) => Pt, t0: number, t1: number, r: number, c: RGBA): void {
  for (let t = t0; t <= t1; t += 0.018) {
    const [x, y] = path(t);
    const w = r * Math.sin(Math.PI * Math.min(1, Math.max(0.04, t)));
    for (let j = Math.ceil(-w); j <= w; j++) for (let i = Math.ceil(-w); i <= w; i++) if (i * i + j * j <= w * w + 0.3) put(Math.round(x + i), Math.round(y + j), c);
  }
}

/** The picture jumps to a side, by strips. */
const glitch = (pc: PixelCanvas, n: number, wide: number): Put => (x, y, c) => pc.set(x + (hash2(Math.floor(y / 4), n, 5) > 0.55 ? Math.round((hash2(Math.floor(y / 4), n, 9) - 0.5) * wide) : 0), y, c);

/** Snow over what is painted, only where `c` is. */
function snow(pc: PixelCanvas, c: RGBA, n: number, much: number): void {
  for (let y = 0; y < pc.h; y++) {
    for (let x = 0; x < pc.w; x++) {
      const p = pc.get(x, y);
      if (p[3] && p[0] === c[0] && p[1] === c[1] && hash2(x, y, n + 20) < much) pc.set(x, y, SNOW[Math.floor(hash2(x, y, n + 31) * 3)]);
    }
  }
}

const slash = drawn(5, 60, 60, (pc, n) => {
  const [t0, t1] = [[0, 0.5], [0.05, 0.95], [0.2, 1], [0.45, 1], [0.7, 1]][n];
  const put = glitch(pc, n, n < 2 ? 0 : 7 + n * 3);
  for (const k of [-1, 0, 1]) {
    const path = (t: number): Pt => [12 + k * 11 + t * 34 + Math.sin(t * Math.PI) * 9, 4 + Math.abs(k) * 4 + t * (52 - Math.abs(k) * 7)];
    const thin = n > 2 ? 0.6 : 1;
    stroke(put, path, t0, t1, 3.6 * thin, DEAD);
    stroke(put, path, t0, t1, 2.6 * thin, NEON);
    if (n < 4) stroke(put, (t) => [path(t)[0] + 0.6, path(t)[1]], t0 + 0.06, t1 - 0.04, 1.5 * thin, n < 3 ? WHITE : SOFT);
  }
});

/** A small bat that is only bad signal: wrist and tips of its wing, from high to low. */
const FLAP: Array<[wrist: Pt, tips: Pt[]]> = [
  [[-4, -11], [[-15, -13], [-16, -5], [-10, 2]]],
  [[-6, -6], [[-17, -5], [-15, 2], [-8, 6]]],
  [[-6, 2], [[-15, 9], [-9, 12], [-2, 11]]],
  [[-7, -3], [[-17, 1], [-13, 7], [-6, 9]]],
];
const shot = drawn(4, 34, 28, (pc, n) => {
  const put: Put = (x, y, c) => pc.set(x, y, c);
  const [x, y] = [18, 14 + [2, 1, -1, 0][n]];
  const [w, t] = FLAP[n];
  const wing = (at: number, k: number, a: RGBA, b: RGBA) => {
    const q = (p: Pt): Pt => [at + p[0] * k, y + p[1]];
    const wrist = q(w);
    fill(put, [[at + 2, y - 1], wrist, q(t[0]), ...sag(q(t[0]), q(t[1]), wrist, 0.3), q(t[1]), ...sag(q(t[1]), q(t[2]), wrist, 0.3), q(t[2]), [at + 1, y + 4]], a);
    for (const p of t) pc.line(Math.round(wrist[0]), Math.round(wrist[1]), Math.round(q(p)[0]), Math.round(q(p)[1]), b);
    pc.line(at, y, Math.round(wrist[0]), Math.round(wrist[1]), b);
  };
  wing(x + 6, 0.85, NIGHT, DEAD);
  for (const [dx, h] of [[2, 8], [7, 9]]) fill(put, [[x + dx - 1, y - 2], [x + dx, y - h], [x + dx + 3, y - 3]], SNOW[1]);
  pc.disc(x + 5, y, 4.6, SNOW[0]);
  pc.disc(x, y + 1, 3.6, SNOW[2]);
  wing(x, 1, DEAD, SOFT);
  snow(pc, SNOW[0], n, 0.4);
  snow(pc, DEAD, n, 0.26);
  pc.rect(x + 2, y - 2, 8, 2, NIGHT);
  pc.rect(x + 4, y - 1, n === 2 ? 2 : 5, 1, NEON);
  pc.rect(x + 5, y + 2, 5, 1, NIGHT);
  for (const t of [5, 7, 9]) pc.set(x + t, y + 3, WHITE);
  pc.outline(NIGHT);
});

/** A cry that nobody hears: a cloud of snow, and what is left of a neon in it. */
const burst = drawn(5, 48, 48, (pc, n) => {
  const S = 3;
  for (let j = 0; j < 16; j++) {
    for (let i = 0; i < 16; i++) {
      const [dx, dy] = [(i - 7.5) * S, (j - 7.5) * S];
      const d = Math.hypot(dx, dy) + (hash2(i, j, 4) - 0.5) * 7;
      if (d > 11 + n * 3.1 || d < n * 4.4 - 5) continue;
      const k = hash2(i, j, n + 50);
      if (k < n * 0.13) continue;
      const edge = d > 7.5 + n * 3.1;
      pc.rect(i * S, j * S, S, S, edge ? (k > 0.6 ? DEAD : NIGHT) : k > 0.82 ? NEON : k > 0.62 ? WHITE : k > 0.4 ? SNOW[1] : k > 0.25 ? SNOW[2] : NIGHT);
    }
  }
  // Rings of the cry, that open ahead
  for (let q = 0; q < 2; q++) {
    const r = 7 + n * 3.4 + q * 5;
    if (r > 23) continue;
    for (let a = -58; a <= 58; a += 3) if (hash2(Math.floor(a / 14), q, n) > n * 0.14) pc.rect(Math.round(23 + Math.cos(a * RAD) * r), Math.round(23 + Math.sin(a * RAD) * r), 2, 2, q ? SOFT : WHITE);
  }
});

/** The hand of the dark: four fingers, too long, that close on whoever is there. */
const fang = drawn(5, 50, 70, (pc, n) => {
  const put: Put = (x, y, c) => pc.set(x, y, c);
  const tall = [0.4, 0.9, 1, 1, 0.55][n];
  const shut = [0, 0.1, 0.7, 1, 1][n];
  const limb = (a: Pt, b: Pt, ra: number, rb: number, c: RGBA) => {
    for (let i = 0; i <= 24; i++) pc.disc(a[0] + ((b[0] - a[0]) * i) / 24, a[1] + ((b[1] - a[1]) * i) / 24, ra + ((rb - ra) * i) / 24, c);
  };
  for (const [k, long] of [[-1, 0.86], [1, 0.8], [-0.36, 1], [0.34, 0.95]]) {
    const base: Pt = [25 + k * 11, 72];
    const knee: Pt = [25 + k * (25 - shut * 3), 70 - 34 * tall * long];
    const top: Pt = [25 + k * (25 - shut * 15), 70 - 54 * tall * long];
    const nail: Pt = [25 + k * (22 - shut * 21), 70 - (66 - shut * 6) * tall * long];
    limb(base, knee, 3.6, 2.8, DEAD);
    limb(knee, top, 3, 2, DEAD);
    pc.disc(knee[0], knee[1], 3.4, DEAD);
    limb([base[0] + 1, base[1]], [knee[0] + 1, knee[1]], 1, 0.8, SOFT);
    limb([knee[0] + 1, knee[1]], [top[0] + 0.6, top[1]], 0.8, 0.5, SOFT);
    fill(put, [[top[0] - 2, top[1] + 1], nail, [top[0] + 2.4, top[1] + 1]], WHITE);
    // A ring of neon on each finger
    pc.rect(Math.round(base[0] + (knee[0] - base[0]) * 0.55) - 3, Math.round(72 + (knee[1] - 72) * 0.55), 7, 2, n % 2 ? NEON : SOFT);
  }
  snow(pc, DEAD, n, 0.18);
  pc.outline(NIGHT);
}, true);

/** A sign with an eye crossed out: what works of each tube changes. Those who sleep under it do not mind. */
const TUBES: Array<[pts: Pt[], life: number]> = [
  [[[17, 33], [24, 26], [34, 21], [44, 20]], 0.2],
  [[[52, 21], [62, 24], [73, 31]], 0.75],
  [[[17, 34], [27, 41], [38, 44]], 0.6],
  [[[49, 44], [60, 41], [73, 32]], 0.3],
  [[[39, 31], [42, 26], [48, 26], [52, 31]], 0.05],
  [[[51, 34], [47, 38], [42, 38]], 0.55],
  [[[24, 45], [68, 17]], 0.4],
];
const crest = drawn(4, 92, 92, (pc, n) => {
  const put: Put = (x, y, c) => pc.set(x, y, c);
  const tube = (pts: Pt[], r: number, c: RGBA) => {
    for (let i = 0; i + 1 < pts.length; i++) for (let k = 0; k <= 20; k++) pc.disc(pts[i][0] + ((pts[i + 1][0] - pts[i][0]) * k) / 20, pts[i][1] + ((pts[i + 1][1] - pts[i][1]) * k) / 20, r, c);
  };
  // The wires, one of them cut
  tube([[20, 13], [30, 1]], 0.8, DEAD);
  tube([[74, 8], [70, 0]], 0.8, DEAD);
  tube([[74, 8], [84, 3], [88, 9 + (n % 2)]], 0.8, DEAD);
  // The frame, crooked and open where it broke
  const frame: Pt[][] = [[[52, 9], [80, 7], [83, 47], [66, 49]], [[56, 50], [12, 54], [9, 15], [44, 10]]];
  for (const side of frame) tube(side, 2.4, NIGHT);
  for (const side of frame) tube(side, 1.4, DEAD);
  for (const side of frame) tube(side.map((q): Pt => [q[0], q[1] - 1]), 0.5, SOFT);
  TUBES.forEach(([pts, life], i) => {
    const on = hash2(i, n, 77) > life;
    tube(pts, 3, NIGHT);
    tube(pts, 2.1, on ? NEON : DEAD);
    if (on) tube(pts, 0.9, WHITE);
  });
  // Sparks from the broken corner
  for (let i = 0; i < 6; i++) {
    const k = (n / 4 + i * 0.29) % 1;
    pc.rect(Math.round(60 + (hash2(i, 2, 8) - 0.5) * 20 * k), Math.round(50 + k * 34), 2, 2, i % 2 ? SOFT : NEON);
  }
  for (const [x, long, k] of [[20, 26, 0], [36, 32, 1], [76, 28, 2]]) {
    const y = x > 60 ? 48 : 54;
    const sway = Math.round(Math.sin((n / 4) * TAU + k * 2));
    pc.rect(x - 2, y - 3, 1, 5, SNOW[2]);
    pc.rect(x + 1, y - 3, 1, 5, SNOW[2]);
    fill(put, [[x - 3, y], [x - 7 + sway, y + long * 0.5], [x - 2 + sway, y + long * 0.8], [x + 3 + sway, y + long * 0.8], [x + 7 + sway, y + long * 0.5], [x + 3, y]], NIGHT);
    fill(put, [[x - 2, y + 1], [x - 5 + sway, y + long * 0.5], [x - 1 + sway, y + long * 0.72], [x, y + 1]], DEAD);
    fill(put, [[x - 4 + sway, y + long * 0.72], [x - 6 + sway, y + long], [x + sway, y + long * 0.86]], SNOW[2]);
    fill(put, [[x + 4 + sway, y + long * 0.72], [x + 6 + sway, y + long], [x + sway, y + long * 0.86]], SNOW[2]);
    pc.disc(x + sway, y + long * 0.76, 3.8, SNOW[1]);
    if (hash2(k, n, 41) > 0.3) pc.rect(x - 2 + sway, Math.round(y + long * 0.76), 5, 1, NEON);
  }
});

export const vesper: InverseArt = {
  colors: [
    { skin: '#6c6d92', hair: '#6c6d92', primary: '#2c2149', secondary: '#4b3f70', accent: '#ff2f9a', metal: '#d9d6ea', boot: '#4b3f70', glow: '#ff5cb4' },
    { skin: '#b5a99a', hair: '#b5a99a', primary: '#3a1a2c', secondary: '#6b3a4c', accent: '#5dff7a', metal: '#f0e6d2', boot: '#6b3a4c', glow: '#8dff9c' },
  ],
  aura: [['#5b2a9a', '#ff5cb4'], ['#7a2440', '#8dff9c']],
  line: ['#140a2c', '#22081a'],
  tones: TONES,
  kit,
  headAt: HEAD_AT,
  face: [43, 38],
  palette: (c) => {
    const fur = ramp(c.skin);
    const glow = hex(c.glow);
    return {
      f: fur[1], F: fur[0], l: fur[2],
      e: mix(hex(c.primary), hex(c.accent), 0.24), E: mix(hex(c.primary), hex(c.accent), 0.44),
      b: hex('#0d0918'), B: hex(c.secondary), g: glow,
      t: hex('#ffffff'), r: mix(hex(c.accent), hex('#1a0618'), 0.62), n: hex(c.secondary), N: hex(c.primary),
    };
  },
  head: {
    calm: [
      'l...............................l.',
      '.fl...........................llf.',
      'ffel.........................leef.',
      'feeEl......................leEeef.',
      'fEeeeEl..................leeeEEef.',
      '.feEEeeel...............leEEeeeEf.',
      '.fEeeeEEel.............lEeeeEEeef.',
      '.feeEEeeeEl...........leeEEeeeEf..',
      '..fEeeeEEeel.........lEEeeeEEeef..',
      '..feeEEeeeEEl........leeEEeeeEEf..',
      '...fEeeeEEeeel......lEEeeeEEeef...',
      '....feEEeeeEEl......leeEEeeeEEf...',
      '....fEeeeEEeeellllllEEeeeEEeef....',
      '.....feEEeeeEEellllleeEEeeeEf.....',
      '......feeeEEeeelffflEeeeEEeef.....',
      '.......FfffffffffffffffffF........',
      '......FFfflfflllllllflllffF.......',
      '.....FffffffffllffffflfffffF......',
      '....kkkkkkkkkkkkkkkkkkkkkkkkk.....',
      '....bbbBBbbbbbbbbbbbbBBbbbbbk.....',
      '....bbbbbggbgggggbggggbbgbbbk.....',
      '....bbbbbbbbbbbbbbbbbbbbbbbbk.....',
      '....kkkkkkkkkkkkkkkkkkkkkkkkff....',
      '.....FFfffflfffffffflllfnnNlff....',
      '....FFFfffffffffffflllfnnnnNlff...',
      '.....FFFffflffffffffffffnNNffff...',
      '....FFFFfffffkffffffffffffkfffk...',
      '.....FFFFffffkkkffffffkkkkkkkkk...',
      '......FFFFffffktkkkkkkktktkktk....',
      '........FFFFffftfffftffft..t......',
      '..........FFFFfffffffffff.........',
      '............FFFFffffff............',
    ],
    shout: {
      26: '....FFFFfffffkkkkkkkkkkkkkkkkk....',
      27: '.....FFFFffffktrtrrrrtrrtrrtk.....',
      28: '......FFFFfffkrrrrrrrrrrrrrk......',
      29: '........FFFFfkrrrrrrrrrrrrk.......',
      30: '..........FFFFktrrtrrtrrtk........',
      31: '............FFFkkkkkkkkkk.........',
    },
    hurt: {
      20: '....bbbbbbbbgbbbbbgbbbbbbbbbk.....',
      28: '......FFFFffffktktktktktkkktk.....',
      29: '........FFFFfffkkkkkkkkkkk........',
    },
  },
  poses: {
    stand: { hip: [-1, 3], lean: 34, tilt: -18, footN: [-10, 0], footF: [8, 0], handN: [6, 13], handF: [15, 8], wind: [8, -3] },
    crouch: { hip: [-2, 9], lean: 46, tilt: -30, footN: [-12, 0], footF: [7, 0], handN: [7, 15], handF: [15, 13], wind: [6, -4] },
    jump_up: { hip: [0, 0], lean: 24, tilt: -14, footN: [-8, 4], footF: [3, 9], handN: [2, 12], handF: [13, 6], wind: [5, -11], prop: 'flap' },
    jump_top: { hip: [0, -1], lean: 32, tilt: -18, footN: [-9, 9], footF: [4, 11], handN: [5, 12], handF: [15, 6], wind: [8, 0], prop: 'open' },
    jump_fall: { hip: [0, 0], lean: 22, tilt: -10, footN: [-9, 6], footF: [4, 9], handN: [2, 12], handF: [13, 4], wind: [5, 9], prop: 'open' },
    backdash: { hip: [-4, 3], lean: 14, tilt: -10, footN: [-8, 2], footF: [10, 6], handN: [8, 8], handF: [14, 2], wind: [-4, 2], prop: 'flap' },
    // The wings close like a coat
    block: { hip: [-3, 5], lean: 16, tilt: 4, footN: [-11, 0], footF: [7, 0], handN: [5, 6], handF: [9, 3], prop: 'wrap' },
    block_low: { hip: [-3, 10], lean: 26, tilt: 0, footN: [-12, 0], footF: [7, 0], handN: [5, 8], handF: [9, 6], prop: 'wrap' },
    parry: { hip: [0, 3], lean: 20, tilt: -18, footN: [-11, 0], footF: [10, 0], handN: [6, 8], handF: [18, -3], face: 'shout', wind: [12, 2], prop: 'open' },
    heavy_a: { hip: [-4, 3], lean: 8, tilt: -12, footN: [-12, 0], footF: [7, 0], handN: [-12, -9], handF: [11, 6], face: 'shout', wind: [4, -5], prop: 'open' },
    heavy_c: { hip: [8, 6], lean: 46, tilt: -24, footF: [16, 0], footN: [-12, 0], handN: [19, 8], handF: [4, 12], face: 'shout', wind: [15, 0], prop: 'flap', arcs: [{ at: [9, 28], r: 27, from: 140, to: -40, thick: 8 }, { at: [11, 26], r: 22, from: 120, to: -44, thick: 4 }] },
    air_heavy_a: { hip: [0, -1], lean: 14, tilt: -14, footN: [-9, 8], footF: [3, 12], handN: [-12, -10], handF: [6, -12], face: 'shout', wind: [4, 6], prop: 'open' },
    air_heavy_c: { hip: [3, 0], lean: 50, tilt: -22, footN: [-11, 11], footF: [-1, 13], handN: [17, 12], handF: [18, 5], face: 'shout', wind: [8, 10], prop: 'flap', arcs: [{ at: [6, 21], r: 27, from: 110, to: -60, thick: 8 }] },
    sky_a: { hip: [0, -2], lean: 8, tilt: -18, footN: [-7, 10], footF: [5, 12], handN: [-12, -10], handF: [10, -12], face: 'shout', wind: [4, -10], prop: 'open' },
    sky_c: { hip: [3, 1], lean: 58, tilt: -28, footN: [-13, 11], footF: [-4, 13], handN: [15, 14], handF: [19, 7], face: 'shout', wind: [7, 14], prop: 'flap', arcs: [{ at: [10, 18], r: 25, from: 120, to: -70, thick: 9 }] },
    power_a: { hip: [-1, 8], lean: 36, tilt: 10, footN: [-11, 0], footF: [9, 0], handN: [4, 13], handF: [11, 11], wind: [3, -10], prop: 'wrap' },
    power_b: { hip: [0, 0], lean: 6, tilt: -32, footN: [-12, 1], footF: [12, 1], handN: [-14, 4], handF: [17, -3], face: 'shout', wind: [2, -17], prop: 'open' },
    throw_c: { hip: [6, 6], lean: 46, tilt: -16, footF: [15, 0], footN: [-12, 0], handN: [18, 11], handF: [18, 7], face: 'shout', wind: [12, 4], prop: 'flap' },
    stagger: { hip: [-4, 3], lean: -14, tilt: -20, footN: [-13, 0], footF: [8, 3], handN: [-13, -4], handF: [8, -12], face: 'hurt', wind: [-6, 3], prop: 'flap' },

    // They sleep under the jacket, until it opens it
    special_a: { hip: [-2, 7], lean: 32, tilt: 12, footN: [-11, 0], footF: [7, 0], handN: [4, 9], handF: [8, 8], wind: [2, -6], prop: 'wrap' },
    special_c: { hip: [2, 2], lean: 14, tilt: -22, footF: [12, 0], footN: [-11, 0], handN: [-6, 12], handF: [19, -7], face: 'shout', wind: [13, -4], prop: 'open' },
    special_d: { hip: [3, 4], lean: 20, tilt: -18, footF: [12, 0], footN: [-11, 0], handN: [2, 13], handF: [20, 0], face: 'shout', wind: [12, 0], prop: 'flap' },
    // It hangs from the air, and drops
    skill_a: { hip: [-3, 11], lean: 48, tilt: -34, footN: [-11, 0], footF: [4, 0], handN: [6, 15], handF: [14, 14], wind: [2, 4], prop: 'open' },
    skill_c: { hip: [3, 0], lean: 68, tilt: -44, footN: [-16, 8], footF: [-10, 11], handN: [18, 9], handF: [21, 1], face: 'shout', wind: [15, 3], prop: 'flap' },
    skill_d: { hip: [2, 9], lean: 50, tilt: -28, footN: [-13, 0], footF: [7, 0], handN: [16, 14], handF: [20, 10], face: 'shout', wind: [8, 8], prop: 'open' },
    super_a: { hip: [-2, 10], lean: 44, tilt: -4, footN: [-12, 0], footF: [6, 0], handN: [6, 13], handF: [13, 11], wind: [2, -8], prop: 'wrap' },
    super_b: { hip: [5, 0], lean: 60, tilt: -38, footN: [-16, 7], footF: [-8, 11], handN: [19, 8], handF: [21, 0], face: 'shout', wind: [16, 2], prop: 'flap', arcs: [{ at: [10, 26], r: 30, from: 130, to: -60, thick: 9 }] },
    super_c: { hip: [5, 4], lean: 44, tilt: -28, footN: [-14, 3], footF: [14, 0], handN: [2, 12], handF: [21, 2], face: 'shout', wind: [16, 4], prop: 'open', arcs: [{ at: [9, 24], r: 31, from: -60, to: 120, thick: 9 }] },
    super_d: { hip: [7, 8], lean: 58, tilt: -34, footF: [17, 0], footN: [-14, 0], handN: [19, 10], handF: [21, 3], face: 'shout', wind: [17, -2], prop: 'flap', arcs: [{ at: [8, 25], r: 40, from: 170, to: -70, thick: 13 }] },

    air_a: { hip: [0, 0], spin: -40, lean: -4, footN: [0, 4], footF: [12, 8], handN: [8, -6], handF: [12, -9], face: 'hurt', wind: [-4, -6], prop: 'flap' },
    air_b: { hip: [0, 1], spin: -80, lean: -4, footN: [4, 6], footF: [12, 9], handN: [6, -10], handF: [11, -9], face: 'hurt', wind: [0, -8], prop: 'flap' },
    down: { hip: [4, 9], spin: -78, lean: 0, tilt: 16, footN: [8, -10], footF: [3, -14], handN: [5, 8], handF: [10, 10], face: 'hurt', wind: [2, 6], prop: 'lie' },

    win_a: { hip: [-1, 5], lean: 26, tilt: 6, footN: [-9, 0], footF: [7, 0], handN: [4, 9], handF: [8, 8], wind: [6, -6], prop: 'wrap' },
    win_b: { hip: [0, 0], lean: 4, tilt: -30, footN: [-10, 0], footF: [9, 0], handN: [-10, 9], handF: [16, -8], face: 'shout', wind: [8, -4], prop: 'open' },
  },
  fx: { slash, shot, burst, fang, crest },
};
