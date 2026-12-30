// ============================================================================
// MIRELA, "Paper Crane": what was never written. A crane as tall as a person,
// folded out of blank paper: every plane of it is a flat triangle in one of
// three tones, and the red is only on the inside of the folds. Its sleeves are
// its wings, and its neck unfolds as far as it needs.
// ============================================================================

import { TAU, type FxArt, type InverseArt, type Tones } from '../art';
import type { Colors, Kit } from '../kit';
import { hash2, hex, mix, PixelCanvas, type RGBA } from '../pixels';
import { ramp, type Pt, type Ramp, type RigPainter } from '../rig';

const TONES: Tones = ['#ffffff', '#ffd9cf', '#f04a36', '#a11d3c', '#24124a'];
const [WHITE, , RED, WINE, INK] = TONES.map((t) => hex(t)) as [RGBA, RGBA, RGBA, RGBA, RGBA];
const [MID, SHADE] = ['#d6cfdf', '#9b91b8'].map((t) => hex(t));

type Put = (x: number, y: number, c: RGBA) => void;

/** A flat shape without dents, row by row. */
function fill(put: Put, pts: Pt[], c: RGBA): void {
  let [top, low] = [1e9, -1e9];
  for (const q of pts) {
    top = Math.min(top, q[1]);
    low = Math.max(low, q[1]);
  }
  for (let y = Math.round(top); y <= low; y++) {
    let [x0, x1] = [1e9, -1e9];
    let a = pts[pts.length - 1];
    for (const b of pts) {
      if (a[1] <= y !== b[1] <= y) {
        const x = a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1]);
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
      }
      a = b;
    }
    for (let x = Math.round(x0); x <= Math.round(x1); x++) put(x, y, c);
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

/** From `a` towards `d`, `k` of the way, and `off` to its side (down, for what goes right). */
const by = (a: Pt, d: Pt, k: number, off = 0): Pt => {
  const [dx, dy] = [d[0] - a[0], d[1] - a[1]];
  const long = Math.hypot(dx, dy) || 1;
  return [a[0] + dx * k - (dy / long) * off, a[1] + dy * k + (dx / long) * off];
};

const HEAD_AT: Pt = [7, -14];

const kit = (c: Colors): Kit => {
  const flat = (t: string): Ramp => [hex(t), hex(t), hex(t)];
  const [L, M, D, E, R] = [c.hair, c.skin, c.primary, c.secondary, c.accent].map((t) => hex(t));
  const night = hex('#1b1035');
  const far = (t: RGBA) => mix(t, night, 0.3);
  const none = (t: RGBA) => t;

  /** A strip of paper folded like an accordion. */
  const strip = (p: RigPainter, from: Pt, to: Pt, wide: number, bend: number, n: number, z: number, a: RGBA, b: RGBA, thin = 0.92) => {
    const put: Put = (x, y, q) => p.px(x, y, q);
    const at = (k: number, side: number): Pt => by(from, to, k, (Math.sin(k * Math.PI) * bend + (Math.round(k * n) % 2 ? 1.9 : -1.9) * (k > 0 && k < 1 ? 1 : 0) + side * wide * (1 - k * thin)) * z);
    for (let i = 0; i < n; i++) {
      const [k0, k1] = [i / n, (i + 1) / n];
      fill(put, [at(k0, -1), at(k1, -1), at(k1, 1), at(k0, 1)], i % 2 ? b : a);
    }
  };

  /** The arm is the edge of the wing, and the sheets hang from it. */
  const wing = (p: RigPainter, s: Pt, e: Pt, h: Pt, z: number, isFar: boolean, wind: Pt, floor: number) => {
    const put: Put = (x, y, q) => p.px(x, y, q);
    const t = isFar ? far : none;
    const [dx, dy] = [h[0] - s[0], h[1] - s[1]];
    const long = Math.hypot(dx, dy) || 1;
    const u: Pt = [dx / long, dy / long];
    // Away from the edge: down, or back when the wing points down
    let nrm: Pt = [-u[1], u[0]];
    if (nrm[1] < -0.25 || (nrm[1] < 0.25 && nrm[0] > 0)) nrm = [u[1], -u[0]];
    const tip: Pt = [h[0] + (h[0] - e[0]) * 0.75 + u[0] * 2 * z, Math.min(floor, h[1] + (h[1] - e[1]) * 0.75 + u[1] * 2 * z)];
    // Folded when it rests at its side, open for everything else
    const k = u[0] < -0.2 && u[1] > 0 ? 0.62 : 1;
    const drop = (a: Pt, len: number, back: number): Pt => [a[0] + (nrm[0] * len * k - u[0] * (k < 1 ? -6 : back) - wind[0] * 0.12) * z, Math.min(floor, a[1] + (nrm[1] * len * k - u[1] * (k < 1 ? -6 : back)) * z)];
    const v0 = drop(by(s, e, 0.2), 12, 5);
    const v1 = drop(e, 19, 5);
    const v2 = drop(by(e, h, 0.6), 17, 2);
    const v3 = drop(h, 11, -3);
    // The inside of the folds shows between the sheets
    fill(put, [e, by(v0, v1, 0.5), by(v1, v2, 0.55), h], t(R));
    fill(put, [by(e, h, 0.6), by(v2, v3, 0.4), v3, h], t(R));
    fill(put, [s, e, v0], t(D));
    fill(put, [s, e, by(s, v0, 0.55)], t(M));
    fill(put, [e, v1, by(v0, v1, 0.45)], t(D));
    fill(put, [e, v1, by(e, h, 0.45)], t(L));
    fill(put, [by(e, h, 0.4), v2, by(v1, v2, 0.55)], t(D));
    fill(put, [by(e, h, 0.4), v2, h], t(M));
    fill(put, [h, v3, tip], t(M));
    fill(put, [e, by(e, h, 0.5, -1.6 * z), tip, h], t(L));
    p.end();
  };

  return {
    body: { legs: [13, 15], arms: [12, 12], legR: [1.6, 1.1, 0.9], armR: [0.9, 0.8, 0.6], torso: 12, waist: 2, chest: 3, shoulder: 2.4 },
    upper: flat(c.skin),
    fore: flat(c.hair),
    hand: flat(c.hair),
    handR: 0.8,
    thigh: flat(c.secondary),
    shin: flat(c.secondary),
    boot: flat(c.secondary),
    bootR: 0.1,
    trunk: () => ramp(c.primary),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      // The tail: strips that were going to be verses
      const root: Pt = [b.hip[0] - 3 * z, b.hip[1] - 2 * z];
      const [wx, wy] = pose.wind;
      const turn = (x: number, y: number): Pt => {
        const a = (pose.spin * Math.PI) / 180;
        return [root[0] + (x * Math.cos(a) - y * Math.sin(a)) * z, Math.min(b.ground[1] - 2 * z, root[1] + (x * Math.sin(a) + y * Math.cos(a)) * z)];
      };
      const strips: Array<[x: number, y: number, a: RGBA, b: RGBA]> = [[-27, -15, far(M), far(D)], [-31, -4, R, mix(R, night, 0.4)], [-30, 7, L, D], [-21, 15, M, E]];
      strips.forEach(([x, y, m, n], i) => {
        strip(p, root, turn(x - (wx - 8) * 0.6 + Math.sin(ph + i) * 1.2, y - (wy + 3) * 0.7 + Math.cos(ph * 0.8 + i * 1.7) * 1.8), 2.7, i % 2 ? 2.5 : -2.5, 5, z, m, n);
        p.end();
      });
      wing(p, b.shoulderF, b.elbowF, b.handF, z, true, pose.wind, b.ground[1]);
    },
    over: (p, b, pose) => {
      const z = b.zoom;
      const put: Put = (x, y, q) => p.px(x, y, q);
      // Each foot is three cuts of paper
      for (const [k, f, t] of [[b.kneeF, b.footF, far], [b.kneeN, b.footN, none]] as Array<[Pt, Pt, typeof none]>) {
        fill(put, [[f[0] - 4 * z, f[1] + 1.6 * z], [f[0], f[1] - 2.4 * z], [f[0] + 7 * z, f[1] + 1.6 * z]], t(D));
        fill(put, [[f[0], f[1] - 2.4 * z], [f[0] + 7 * z, f[1] + 1.6 * z], [f[0] + 1 * z, f[1] + 1.6 * z]], t(M));
        // The knee, a fold that sticks out
        fill(put, [[k[0] - 1.6 * z, k[1] - 2.6 * z], [k[0] + 3 * z, k[1]], [k[0] - 1.6 * z, k[1] + 2.6 * z]], t(R));
        p.end();
      }
      // Thighs
      for (const [h, k, t] of [[b.hipF, b.kneeF, far], [b.hipN, b.kneeN, none]] as Array<[Pt, Pt, typeof none]>) {
        fill(put, [by(h, k, -0.1, 4.4 * z), by(h, k, 0.85), by(h, k, -0.1, -4.4 * z)], t(M));
        fill(put, [by(h, k, -0.1, 4.4 * z), by(h, k, 0.85), h], t(D));
        p.end();
      }
      // The body: a boat with a keel. `at` goes from the hips to the shoulders, and to the back
      const mid: Pt = [(b.shoulderN[0] + b.shoulderF[0]) / 2, (b.shoulderN[1] + b.shoulderF[1]) / 2];
      const at = (k: number, off: number): Pt => by(b.hip, mid, k, off * z);
      const [rump, back, top, breast, keel] = [at(-0.65, -3), at(0.35, -7), at(1.25, -3), at(0.95, 8.5), at(-0.05, 7)];
      fill(put, [rump, back, top, breast, keel], M);
      fill(put, [rump, keel, at(0.35, 1)], D);
      fill(put, [keel, breast, at(0.35, 1)], E);
      fill(put, [back, top, at(0.35, 1)], L);
      p.end();
      fill(put, [at(0.35, 1), breast, by(breast, keel, 0.3)], R);
      // The neck, that unfolds
      const to: Pt = [b.neck[0] + HEAD_AT[0] * z, b.neck[1] + (HEAD_AT[1] - 1) * z];
      const from = at(1, 2);
      const far0 = Math.hypot(to[0] - from[0], to[1] - from[1]) / z;
      strip(p, from, to, 3.8, Math.max(0, 6 - far0 * 0.12), far0 > 26 ? 9 : 5, z, L, D, 0.5);
      if (pose.prop === 'lash') for (let i = 1; i < 9; i += 2) fill(put, [by(from, to, i / 9, 2.4 * z), by(from, to, (i + 0.9) / 9, 1.2 * z), by(from, to, (i + 0.4) / 9, -0.4 * z)], R);
      p.end();
    },
    front: (p, b, pose) => wing(p, b.shoulderN, b.elbowN, b.handN, b.zoom, false, pose.wind, b.ground[1]),
  };
};

// ------------------------------------------------------------- its effects

const at = (pc: PixelCanvas): Put => (x, y, c) => pc.set(x, y, c);

/** Cuts of a page: long, straight, folded along the middle. Then they fall in pieces. */
const CUTS: Array<[from: Pt, to: Pt, wide: number]> = [
  [[14, 3], [57, 31], 3.4],
  [[3, 10], [55, 47], 4.6],
  [[4, 27], [40, 57], 3.2],
];
const slash = drawn(5, 60, 60, (pc, n) => {
  const put = at(pc);
  for (const [i, [a, b, wide]] of CUTS.entries()) {
    const [k0, k1] = [[0, 0.5], [0, 1], [0.1, 1], [0.3, 1], [0.55, 1]][n];
    const w = wide * [0.8, 1, 0.9, 0.6, 0.4][n];
    if (n < 3) {
      const [p, q, m] = [by(a, b, k0), by(a, b, k1), k0 + (k1 - k0) * 0.6];
      fill(put, [by(p, q, 0, 0), by(a, b, m, w), q], RED);
      fill(put, [p, by(a, b, m, -w), q], WHITE);
      fill(put, [p, by(a, b, m, w * 0.45), q], n ? MID : WHITE);
      if (n === 2) for (const k of [0.35, 0.62, 0.8]) fill((x, y) => pc.clear(x, y), [by(a, b, k, -7), by(a, b, k + 0.05, -7), by(a, b, k + 0.02, 7), by(a, b, k - 0.02, 7)], INK);
      continue;
    }
    for (let j = 0; j < 5; j++) {
      const c = by(a, b, k0 + ((k1 - k0) * (j + 0.5)) / 5, (hash2(i, j, 3) - 0.5) * (n * 5 - 9));
      const r = 1.4 + w;
      const t = hash2(i, j, 8) * TAU;
      fill(put, [0, 2.4, 4.1].map((d): Pt => [c[0] + Math.cos(t + d) * r, c[1] + (n - 3) * 3 + Math.sin(t + d) * r]), j % 3 ? (j % 2 ? WHITE : MID) : RED);
    }
  }
});

/** A bird of one fold, that flaps. */
const shot = drawn(4, 34, 28, (pc, n) => {
  const put = at(pc);
  const y = 14 + [2, 1, -1, 0][n];
  const up = [-15, -10, 13, 7][n];
  const back = [-4, -11, -5, -12][n];
  // The far wing, the tail, the body, the neck with its beak, and the near wing
  fill(put, [[14, y + 1], [22, y], [20 + back * 0.6, y + up * 0.86]], SHADE);
  fill(put, [[13, y + 1], [1, y - 6], [10, y + 4]], MID);
  fill(put, [[13, y + 1], [3, y - 5], [12, y - 1]], RED);
  fill(put, [[8, y], [24, y - 1], [16, y + 6]], WHITE);
  fill(put, [[12, y + 3], [24, y - 1], [16, y + 6]], SHADE);
  fill(put, [[21, y + 1], [26, y - 9], [24, y - 1]], WHITE);
  fill(put, [[25, y - 9], [33, y - 6], [25, y - 5]], MID);
  pc.set(26, y - 7, RED);
  fill(put, [[9, y + 1], [23, y], [15 + back, y + up]], WHITE);
  fill(put, [[9, y + 1], [15, y], [15 + back, y + up]], up < 0 ? MID : RED);
  pc.outline(INK);
});

/** A page that opens in points, and then is only scraps. */
const burst = drawn(5, 48, 48, (pc, n) => {
  const put = at(pc);
  const c: Pt = [23.5, 23.5];
  const ray = (a: number, r: number): Pt => [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r];
  if (n < 3) {
    const long = [11, 18, 22][n];
    const hole = [0, 4, 11][n];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU + n * 0.2;
      const r = long * (i % 2 ? 0.72 : 1);
      fill(put, [ray(a, hole), ray(a - 0.42, hole + (r - hole) * 0.45), ray(a, r)], i % 2 ? MID : WHITE);
      fill(put, [ray(a, hole), ray(a + 0.42, hole + (r - hole) * 0.45), ray(a, r)], i % 2 ? RED : SHADE);
    }
    pc.outline(INK);
    return;
  }
  for (let i = 0; i < 13; i++) {
    const a = i * 2.4;
    const [x, y] = ray(a, 9 + n * 2.6 + (i % 3) * 2.4 - 6 + (n - 3) * 2);
    const t = i + n * 0.9;
    const r = (5 - n * 0.55) * (0.7 + hash2(i, 1, 2) * 0.5);
    fill(put, [0, 2, 4.2].map((d): Pt => [x + Math.cos(t + d) * r, y + Math.sin(t + d) * r]), [WHITE, MID, RED, SHADE][i % 4]);
  }
  pc.outline(INK);
});

/** The floor was a page too: it opens in peaks, red on the inside. */
const PEAKS: Array<[x: number, wide: number, tall: number, lean: number]> = [
  [10, 9, 42, -7],
  [40, 9, 46, 8],
  [18, 10, 56, -5],
  [33, 10, 60, 4],
  [25, 11, 67, 1],
];
const fang = drawn(5, 50, 70, (pc, n) => {
  const put = at(pc);
  PEAKS.forEach(([x, wide, tall, lean], i) => {
    const k = [0.34, 0.86, 1, 0.94, 0.42][n] * (n === 1 && i % 2 ? 0.8 : 1);
    const open = [0.5, 0.8, 1, 1.15, 1.2][n];
    const tip: Pt = [x + lean * open, 70 - tall * k];
    const [l, r, m]: Pt[] = [[x - wide * 0.8, 70], [x + wide * 0.8, 70], [x + 1, 70]];
    // Closed for painting: each peak has its own line over those behind
    const line = (d: number) => fill(put, [[l[0] - d, 70], [tip[0], tip[1] - d * 2], [r[0] + d, 70]], INK);
    line(1.4);
    fill(put, [l, tip, m], i % 2 ? MID : WHITE);
    fill(put, [m, tip, r], SHADE);
    // The fold that opens at its foot
    const f = by(m, tip, 0.42);
    fill(put, [l, f, m], RED);
    fill(put, [m, by(m, tip, 0.3), [x + wide * 0.5, 70]], WINE);
    fill(put, [by(l, tip, 0.62), by(m, tip, 0.52), by(r, tip, 0.62), by(m, tip, 0.6)], WHITE);
  });
}, true);

/** A fan of blank sheets, that breathes. */
const crest = drawn(4, 92, 92, (pc, n) => {
  const put = at(pc);
  const c: Pt = [45.5, 58];
  const ray = (deg: number, r: number): Pt => [c[0] + Math.cos((deg * Math.PI) / 180) * r, c[1] - Math.sin((deg * Math.PI) / 180) * r];
  for (let i = 0; i < 11; i++) {
    const deg = -20 + i * 22;
    const far = (i % 2 ? 39 : 45) + (i === 5 ? 8 : 0) + Math.round(Math.sin((n / 4) * TAU + i * 1.4) * 1.4) - 2;
    const [tip, l, r] = [ray(deg, far), ray(deg + 9.6, far * 0.84), ray(deg - 9.6, far * 0.84)];
    fill(put, [ray(deg, 12), ray(deg + 7, 13), l, tip], i % 2 ? MID : WHITE);
    fill(put, [ray(deg, 12), tip, r, ray(deg - 7, 13)], SHADE);
    // A window in each sheet, with the red of the other side around it
    fill(put, [ray(deg + 6.4, far * 0.7), ray(deg, far * 0.86), ray(deg - 6.4, far * 0.7), ray(deg, far * 0.42)], RED);
    fill((x, y) => pc.clear(x, y), [ray(deg + 3.6, far * 0.69), ray(deg, far * 0.78), ray(deg - 3.6, far * 0.69), ray(deg, far * 0.52)], RED);
  }
  // The knot that holds them
  for (let i = 0; i < 6; i++) fill(put, [c, ray(i * 60 + n * 15, 7), ray(i * 60 + 60 + n * 15, 7)], i % 2 ? RED : WINE);
  pc.outline(INK);
});

export const mirela: InverseArt = {
  colors: [
    { skin: '#ddd5e2', hair: '#ffffff', primary: '#a89ec4', secondary: '#665a8c', accent: '#f04a36', metal: '#ffffff', boot: '#665a8c', glow: '#ff8a70' },
    { skin: '#4a5596', hair: '#8492d6', primary: '#30376b', secondary: '#1f2247', accent: '#ffbf3d', metal: '#8492d6', boot: '#1f2247', glow: '#ffe08a' },
  ],
  aura: [['#c02c48', '#ffe0d6'], ['#3b3f9e', '#ffe08a']],
  line: ['#2c1454', '#0e0b2c'],
  tones: TONES,
  kit,
  headAt: HEAD_AT,
  face: [22, 0],
  palette: (c) => ({ L: hex(c.hair), M: hex(c.skin), D: hex(c.primary), E: hex(c.secondary), R: hex(c.accent), r: mix(hex(c.accent), hex('#1b1035'), 0.35), k: hex('#1d0f38') }),
  head: {
    calm: [
      '....R...........................',
      '....RR....LL....................',
      '...RrRR..LLLLL..................',
      '..RrrRRRLLLLLLLL................',
      '.RrrrRRLLLLLLLLLMMM.............',
      '...rrRLLLLLLMMMkMMMMM...........',
      '......LLLLMMMMMkkkRkMMLL........',
      '.....LLLMMMMMMMMkkkMMLLLLLLL....',
      '....LLMMMMMMMMMMMMDDkkkLLLLLLLL.',
      '...LMMMMMMMMMMMMDDDDMMMkkkkk....',
      '..LMMMMMMMMMMMDDDDDDDDDDDD......',
      '....DDMMMMMMMDDDDD..............',
      '.......DMMMMDDDD................',
      '.........LMMDD..................',
      '.........LMMDD..................',
      '..........LMD...................',
    ],
    shout: {
      5: '...rrRLLLLLLMMMkMMMMMLLL........',
      6: '......LLLLMMMMMkkkRkMMLLLLLL....',
      7: '.....LLLMMMMMMMMkkkMDDkLLLLLLLL.',
      8: '....LLMMMMMMMMMMMMDkrrrrkkkk....',
      9: '...LMMMMMMMMMMMMDDDDkrrrrk......',
      10: '..LMMMMMMMMMMMDDDDDMMkrrk.......',
      11: '....DDMMMMMMMDDDD.DMMMMkMM......',
      12: '.......DMMMMDDDD....DDMMMMMM....',
      13: '.........LMMDD........DDDDDDDD..',
    },
    hurt: {
      5: '...rrRLLLLLLMMMMMMMMM...........',
      6: '......LLLLMMMMkMkMkMMMLL........',
      7: '.....LLLMMMMMMMkMkMMMLLLLLLL....',
      9: '...LMMMMMMMMMMMMDDDDrrrrkkk.....',
      10: '..LMMMMMMMMMMMDDDDDDDMMMMM......',
    },
  },
  poses: {
    stand: { hip: [-3, 1], lean: 46, tilt: -14, footN: [-9, 0], footF: [8, 0], handN: [-15, 10], handF: [-13, 3], wind: [8, -3] },
    crouch: { hip: [-4, 15], lean: 56, tilt: -18, head: [-2, 3], footN: [-13, 0], footF: [6, 0], handN: [-15, 7], handF: [-12, 1], wind: [6, -8] },
    dash: { hip: [2, 4], lean: 68, tilt: -26, head: [8, 7], footN: [-16, 5], footF: [6, 1], handN: [-17, 3], handF: [-16, -4], wind: [15, 1] },
    jump_up: { hip: [0, 0], lean: 40, tilt: -20, footN: [-9, 2], footF: [2, 8], handN: [-9, 15], handF: [6, 14], wind: [5, -11] },
    jump_top: { hip: [0, -1], lean: 50, tilt: -18, footN: [-10, 7], footF: [3, 11], handN: [-21, -9], handF: [10, -20], wind: [9, 0] },
    jump_fall: { hip: [0, 0], lean: 40, tilt: -10, footN: [-9, 3], footF: [4, 6], handN: [-18, -14], handF: [8, -21], wind: [5, 10] },
    block: { hip: [-4, 3], lean: 30, tilt: 4, head: [-5, 6], footN: [-11, 0], footF: [7, 0], handN: [9, -9], handF: [13, -6] },
    block_low: { hip: [-5, 15], lean: 36, tilt: 6, head: [-5, 7], footN: [-14, 0], footF: [6, 0], handN: [9, -8], handF: [13, -5] },
    parry: { hip: [0, 1], lean: 38, tilt: -18, footN: [-11, 0], footF: [10, 0], handN: [-16, 2], handF: [16, -16], face: 'shout', wind: [12, 2] },
    light_c: { hip: [4, 3], lean: 48, tilt: -14, footF: [13, 0], footN: [-11, 0], handN: [-15, 6], handF: [23, -1], wind: [12, -2], arcs: [{ at: [12, 32], r: 19, from: 110, to: -30, thick: 5 }] },
    // A peck
    light2_c: { hip: [5, 4], lean: 56, tilt: -6, head: [12, 12], footF: [13, 0], footN: [-11, 0], handN: [-15, 3], handF: [-12, -4], face: 'shout', wind: [12, -1], arcs: [{ at: [22, 34], r: 18, from: 80, to: -50, thick: 4 }] },
    low_c: { hip: [0, 15], lean: 58, tilt: -14, head: [2, 6], footN: [-14, 0], footF: [9, 0], handN: [-13, 4], handF: [22, 9], wind: [9, 4], arcs: [{ at: [9, 7], r: 23, from: 200, to: 350, thick: 5, flat: 0.3 }] },
    heavy_a: { hip: [-5, 2], lean: 26, tilt: -14, head: [-4, 0], footN: [-12, 0], footF: [6, 0], handN: [-14, -19], handF: [-8, -12], face: 'shout', wind: [4, -5] },
    heavy_c: { hip: [7, 5], lean: 54, tilt: -22, head: [-1, 2], footF: [16, 0], footN: [-13, 0], handN: [22, 9], handF: [16, 14], face: 'shout', wind: [15, 0], arcs: [{ at: [8, 30], r: 31, from: 140, to: -40, thick: 8 }, { at: [10, 28], r: 25, from: 120, to: -44, thick: 4 }] },
    sweep_a: { hip: [-5, 15], lean: 40, tilt: -10, footN: [-14, 0], footF: [5, 0], handN: [-20, -2], handF: [-12, -8], wind: [4, -8] },
    sweep_c: { hip: [2, 16], lean: 60, tilt: -26, footN: [-15, 0], footF: [11, 0], handN: [23, 8], handF: [16, 7], face: 'shout', wind: [10, 4], arcs: [{ at: [3, 5], r: 35, from: 200, to: 350, thick: 8, flat: 0.26 }] },
    air_heavy_a: { hip: [0, -1], lean: 34, tilt: -16, footN: [-9, 6], footF: [2, 11], handN: [-13, -20], handF: [7, -22], face: 'shout', wind: [4, 6] },
    air_heavy_c: { hip: [2, 0], lean: 60, tilt: -24, head: [2, 4], footN: [-12, 9], footF: [-3, 12], handN: [17, 16], handF: [20, 9], face: 'shout', wind: [8, 10], arcs: [{ at: [6, 24], r: 30, from: 110, to: -60, thick: 8 }] },
    // It drops beak first, with the wings closed
    sky_a: { hip: [0, -2], lean: 30, tilt: -10, footN: [-7, 8], footF: [4, 11], handN: [-14, -18], handF: [6, -22], face: 'shout', wind: [4, -10] },
    sky_c: { hip: [-2, -2], lean: 92, tilt: 14, head: [3, 24], footN: [-16, 14], footF: [-12, 18], handN: [-19, -11], handF: [-14, -17], wind: [7, 16], arcs: [{ at: [12, 22], r: 25, from: 110, to: -70, thick: 8 }] },
    power_a: { hip: [-3, 12], lean: 44, tilt: 20, head: [-4, 9], footN: [-13, 0], footF: [7, 0], handN: [9, 9], handF: [12, 5], wind: [3, -10] },
    power_b: { hip: [0, 0], lean: 22, tilt: -40, head: [-4, 0], footN: [-12, 1], footF: [11, 1], handN: [-20, -12], handF: [19, -14], face: 'shout', wind: [2, -17] },
    hit_a: { hip: [-4, 3], lean: 10, tilt: -22, head: [-8, 3], footN: [-11, 0], footF: [8, 0], handN: [-14, 4], handF: [15, -4], face: 'hurt', wind: [-8, -2] },
    hit_b: { hip: [-5, 5], lean: 62, tilt: 24, head: [1, 14], footN: [-13, 0], footF: [7, 0], handN: [-13, 6], handF: [12, 13], face: 'hurt', wind: [-6, 4] },
    stagger: { hip: [-4, 3], lean: 0, tilt: -26, head: [-9, 4], footN: [-13, 0], footF: [8, 3], handN: [-18, -6], handF: [12, -13], face: 'hurt', wind: [-6, 3] },
    air_a: { hip: [0, 2], spin: -36, lean: 20, tilt: 10, head: [-8, 2], footN: [2, -2], footF: [13, 5], handN: [8, -12], handF: [16, -8], face: 'hurt', wind: [-4, -6] },
    air_b: { hip: [0, 5], spin: -74, lean: 20, tilt: 30, head: [-6, 8], footN: [4, -2], footF: [12, 4], handN: [6, -16], handF: [14, -12], face: 'hurt', wind: [0, -8] },
    // A sheet that somebody dropped
    down: { hip: [-4, 18], lean: 84, tilt: -12, head: [4, 16], footN: [-17, 0], footF: [-12, 0], handN: [-20, 0], handF: [17, 1], face: 'hurt', wind: [10, -1] },
    getup_a: { hip: [-4, 18], lean: 66, tilt: -14, head: [1, 9], footN: [-14, 0], footF: [4, 0], handN: [-17, 4], handF: [15, 6] },
    super_a: { hip: [-2, -1], lean: 20, tilt: -36, head: [-4, 0], footN: [-11, 0], footF: [9, 0], handN: [-13, -20], handF: [13, -20], face: 'shout', wind: [3, -14] },
    super_b: { hip: [0, 13], lean: 62, tilt: -6, head: [3, 8], footN: [-15, 0], footF: [10, 0], handN: [-17, 7], handF: [20, 11], face: 'shout', wind: [6, -12] },
    super_c: { hip: [0, 9], lean: 52, tilt: -12, head: [1, 4], footN: [-14, 0], footF: [10, 0], handN: [-21, -2], handF: [23, 2], face: 'shout', wind: [5, -14] },
    super_d: { hip: [0, 0], lean: 24, tilt: -40, head: [-3, 0], footN: [-12, 0], footF: [11, 0], handN: [-20, -13], handF: [18, -16], face: 'shout', wind: [4, -16] },
    // It thanks whoever read it, and opens
    win_a: { hip: [-4, 3], lean: 56, tilt: 24, head: [0, 14], footN: [-11, 0], footF: [6, 0], handN: [-14, 8], handF: [15, 10], wind: [7, -6] },
    win_b: { hip: [0, 0], lean: 26, tilt: -34, head: [-3, 0], footN: [-4, 0], footF: [6, 6], handN: [-20, -12], handF: [17, -17], face: 'shout', wind: [8, -4] },
    special_a: { hip: [-4, 6], lean: 34, tilt: 10, head: [-4, 5], footN: [-11, 0], footF: [7, 0], handN: [10, 6], handF: [12, 2], wind: [2, -6] },
    special_c: { hip: [2, 1], lean: 34, tilt: -18, footF: [12, 0], footN: [-12, 0], handN: [-20, -11], handF: [18, -15], face: 'shout', wind: [13, -4] },
    special_d: { hip: [3, 3], lean: 40, tilt: -14, footF: [12, 0], footN: [-12, 0], handN: [-22, 5], handF: [22, 6], face: 'shout', wind: [12, 0] },
    // The neck folds, and then there is a lot more of it
    skill_a: { hip: [-5, 6], lean: 30, tilt: -4, head: [-13, 5], footN: [-12, 0], footF: [6, 0], handN: [-14, 6], handF: [-10, -6], wind: [-5, -8], prop: 'coil' },
    skill_c: { hip: [3, 8], lean: 58, tilt: -12, head: [23, 10], footF: [14, 0], footN: [-14, 0], handN: [-21, -6], handF: [-15, -17], face: 'shout', wind: [15, 0], prop: 'lash' },
    skill_d: { hip: [2, 7], lean: 54, tilt: -14, head: [18, 7], footF: [13, 0], footN: [-13, 0], handN: [-22, 0], handF: [-18, -12], wind: [9, -4], prop: 'lash' },
  },
  fx: { slash, shot, burst, fang, crest },
};
