// ============================================================================
// Umbra turned inside out: the Wild Hour. Time that nobody winds. A spider
// made of clock hands: the dial is its belly, the cape is its web, and of the
// king there is only half a mask left, with the dark looking out of the rest.
// ============================================================================

import { TAU, type FxArt, type InverseArt } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, type RGBA } from '../pixels';
import { RigPainter, type Bones, type FullPose, type Pt, type Ramp } from '../rig';

interface Stuff {
  brass: Ramp;
  old: Ramp;
  ivory: Ramp;
  cape: Ramp;
  night: Ramp;
  rust: Ramp;
  ink: RGBA;
  eye: RGBA;
}

const tone = (color: string, shade: string, k: number, sun = 0.55): Ramp => [mix(hex(color), hex(shade), k), hex(color), mix(hex(color), hex('#fffbe8'), sun)];

const stuffOf = (c: Colors): Stuff => ({
  brass: tone(c.metal, c.secondary, 0.48),
  old: tone(c.boot, c.secondary, 0.45, 0.35),
  ivory: tone(c.skin, c.secondary, 0.3),
  cape: tone(c.primary, c.secondary, 0.5, 0.28),
  night: tone(c.secondary, '#000000', 0.4, 0.16),
  rust: tone(c.accent, c.secondary, 0.45),
  ink: mix(hex(c.secondary), hex('#000000'), 0.45),
  eye: hex(c.glow),
});

const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;
const flat = (c: RGBA): Ramp => [c, c, c];

/** A line of one pixel: cheaper than a limb, and there are many. */
function thread(p: RigPainter, a: Pt, b: Pt, z: number, c: RGBA): void {
  const n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])));
  for (let i = 0; i <= n; i++) {
    const [x, y] = lerp(a, b, i / (n || 1));
    for (let k = 0; k < z; k++) for (let j = 0; j < z; j++) p.px(x + k, y + j, c);
  }
}

/** A flat piece of cloth between some points. */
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

/** The hand of a clock: a thin bar that opens like a leaf near its point. */
function clockHand(p: RigPainter, a: Pt, b: Pt, z: number, thin: number, leaf: number, c: Ramp, line?: RGBA, at = 0.66): void {
  p.limb(a, lerp(a, b, at - 0.12), thin * z, thin * 0.8 * z, c);
  p.limb(lerp(a, b, at - 0.12), lerp(a, b, at), thin * 0.8 * z, leaf * z, c);
  p.limb(lerp(a, b, at), b, leaf * z, 0.35 * z, c);
  p.end(line);
}

/** The ring where two hands turn. */
function pivot(p: RigPainter, at: Pt, r: number, c: Ramp, hole: RGBA, line?: RGBA): void {
  p.ball(at, r, c);
  p.ball(at, r * 0.45, flat(hole));
  p.end(line);
}

/** One of its legs: the hour hand up to the knee, the minute hand down to the floor. */
function leg(p: RigPainter, root: Pt, knee: Pt, foot: Pt, z: number, m: Stuff, far: boolean): void {
  const c = (r: Ramp) => (far ? dark(r) : r);
  clockHand(p, knee, foot, z, 1.3, 2.5, c(m.brass), undefined, 0.6);
  clockHand(p, root, knee, z, 1.7, 3, c(m.old), undefined, 0.62);
  pivot(p, knee, 2.7 * z, c(m.brass), far ? m.ink : m.rust[1]);
}

interface Place {
  root: Pt;
  knee: Pt;
  foot: Pt;
}

/** Where its four other legs are: two behind the body, two in front. */
function places(b: Bones, pose: FullPose, ph: number, far: boolean): Place[] {
  const z = b.zoom;
  const g = b.ground;
  // Never out of the frame
  const at = (x: number, y: number): Pt => [Math.max(4 * z, b.hip[0] + x * z), Math.max(5 * z, b.hip[1] - y * z)];
  const air = Math.min(pose.footN[1], pose.footF[1]);
  const list: Array<[x: number, up: number, foot: number]> = far ? [[-20, 43, -29], [30, 38, 47]] : [[-38, 13, -43], [25, 9, 37]];
  return list.map(([x, up, end], i): Place => {
    const beat = ph * 1.05 + i * 2.2 + (far ? 1.3 : 0);
    const root = at(i ? 5 : -3, i ? 1 : 3);
    // On its back, it closes them as spiders do
    if (Math.abs(pose.spin) > 60) return { root, knee: at(x * 0.62, 20 + (far ? 6 : 0)), foot: at(x * 0.14 + (i ? 6 : -4), 27 + (far ? 4 : 0)) };
    // It gathers all of them over its head, to fit where it falls
    if (pose.prop === 'fold') return { root, knee: at(x * 0.72 - 2, up + 4), foot: at(x * 0.3 + 5, up + 22) };
    if (pose.prop === 'rear' && i) return { root, knee: at(x - 1, up + (far ? 1 : 10)), foot: at(end + (far ? 8 : 10) + Math.sin(beat) * 2, up - (far ? 12 : 2)) };
    const step = Math.max(0, Math.sin(beat)) * 3;
    if (air > 1) return { root, knee: at(x, up + Math.sin(beat) * 1.5), foot: at(end * 0.86, -12 + Math.sin(beat) * 2) };
    return { root, knee: at(x + Math.sin(beat), up + step * 0.5), foot: [at(end + Math.cos(beat) * 1.2, 0)[0], g[1] - (far ? 2.4 : 0.6) * z - step * z] };
  });
}

/** What is left of the cape: threads, and a few pieces of cloth between them. */
function web(p: RigPainter, from: Pt, knee: Pt, foot: Pt, z: number, m: Stuff): void {
  const rows = 4;
  const cols = 3;
  // It hangs between the neck, the knee and the foot
  const node = (i: number, j: number): Pt => {
    const top = lerp(from, knee, i / cols);
    const low = lerp(lerp(from, foot, 0.36), lerp(knee, foot, 0.86), i / cols);
    const q = lerp(top, low, j / rows);
    const sag = Math.sin((i / cols) * Math.PI) * 5 * z;
    return [q[0], q[1] + sag];
  };
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      if (hash2(i, j, 21) < 0.2 + j * 0.12) continue;
      patch(p, [node(i, j), node(i + 1, j), node(i + 1, j + 1), node(i, j + 1)], m.cape[j === 0 ? 2 : (i + j) % 2 ? 1 : 0]);
    }
  }
  p.end(m.ink);
  for (let i = 1; i <= cols; i++) thread(p, node(i, 0), node(i, rows), z, m.cape[2]);
  for (let j = 0; j <= rows; j += 2) for (let i = 0; i < cols; i++) thread(p, node(i, j), node(i + 1, j), z, m.cape[2]);
  p.end(m.ink);
}

/** The belly: a dial with no numbers, that goes at its own pace. And the key that nobody turns. */
function dial(p: RigPainter, at: Pt, deg: number, r: number, z: number, ph: number, m: Stuff): void {
  // The key
  const neck = along(at, deg, r + 4 * z);
  p.limb(at, neck, 1.7 * z, 1.7 * z, m.old);
  p.end();
  const turn = Math.cos(ph * 0.5) * 0.5 + 0.7;
  for (const s of [-1, 1]) pivot(p, along(along(neck, deg, 2 * z), deg + 90 * s, 3.8 * turn * z), 3.4 * z, m.brass, m.ink);
  // Teeth, rim and face
  for (let i = 0; i < 12; i++) p.limb(along(at, i * 30 + ph * 5, r - 1 * z), along(at, i * 30 + ph * 5, r + 2.2 * z), 1.9 * z, 1.3 * z, m.old);
  p.end();
  p.ball(at, r, m.brass);
  p.end();
  p.ball(at, r - 2.6 * z, m.ivory);
  p.end(m.brass[0]);
  for (let i = 0; i < 12; i++) thread(p, along(at, i * 30, r - 3.6 * z), along(at, i * 30, r - (i % 3 ? 5 : 6.8) * z), z * (i % 3 ? 1 : 2), m.night[i % 3 ? 2 : 1]);
  // A crack across it
  const crack: Pt[] = [along(at, 118, r - 3 * z), along(at, 100, r * 0.5), along(at, 60, r * 0.42), along(at, 20, r * 0.62)];
  for (let i = 0; i < 3; i++) thread(p, crack[i], crack[i + 1], z, m.ivory[0]);
  for (const [a, long, w] of [[ph * 60, 0.78, 0.9], [-ph * 35 + 100, 0.58, 1.3], [ph * 20 + 220, 0.66, 0.8]]) p.limb(at, along(at, a, r * long), w * z, 0.5 * z, flat(m.ink));
  p.ball(at, 2 * z, flat(m.eye));
  p.end(m.ink);
}

/** Its own hand, that is also one of a clock. `rel`, from the direction of the forearm. */
function blade(p: RigPainter, elbow: Pt, hand: Pt, z: number, rel: number, m: Stuff, far: boolean): void {
  const c = (r: Ramp) => (far ? dark(r) : r);
  const deg = angle(elbow, hand) + rel;
  p.limb(hand, along(hand, deg + 180, 4 * z), 1.4 * z, 2 * z, c(m.old));
  p.end();
  clockHand(p, hand, along(hand, deg, 25 * z), z, 1.6, 3.8, c(m.brass), undefined, 0.6);
  p.limb(along(hand, deg, 13 * z), along(hand, deg, 19 * z), 1.1 * z, 0.4 * z, flat(c(m.old)[0]));
  p.end(c(m.brass)[1]);
  pivot(p, hand, 2.9 * z, c(m.brass), far ? m.ink : m.rust[1]);
}

const ARCHED = -78;

function kit(c: Colors): Kit {
  const m = stuffOf(c);
  const near = (pose: FullPose) => (pose.prop === 'far' ? ARCHED : pose.weapon);
  const far = (pose: FullPose) => (pose.prop === 'near' ? ARCHED : pose.weapon);
  return {
    body: { legs: [17, 18], arms: [12.5, 13.5], legR: [2.6, 2, 1], armR: [2, 1.6, 1.5], torso: 12, waist: 4.4, chest: 6.6, shoulder: 4 },
    upper: m.old,
    fore: m.brass,
    hand: m.brass,
    handR: 1.8,
    thigh: m.old,
    shin: m.brass,
    boot: m.brass,
    bootR: 1.1,
    trunk: (u, v) => (v > -0.2 && v < 0.35 && u > 0.2 ? (Math.floor(u * 9) % 2 ? m.brass : m.night) : m.cape),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const [back, front] = places(b, pose, ph, true);
      const root: Pt = [b.neck[0] - 2 * z, b.neck[1] + 1 * z];
      if (Math.abs(pose.spin) < 60 && pose.prop !== 'fold') {
        web(p, root, front.knee, front.foot, z, m);
        web(p, root, back.knee, back.foot, z, m);
      }
      leg(p, front.root, front.knee, front.foot, z, m, true);
      leg(p, back.root, back.knee, back.foot, z, m, true);
      const [near] = places(b, pose, ph, false);
      leg(p, near.root, near.knee, near.foot, z, m, false);
      const lift = Math.max(-6, Math.min(8, -pose.wind[1] * 0.5));
      const at = along(along(b.hip, b.turn(180), (Math.abs(pose.spin) > 60 ? -16 : 16) * z), b.turn(90), (12 + lift) * z);
      const r = 14.5 * z;
      dial(p, [at[0], Math.max(r + 5 * z, Math.min(b.ground[1] - r - 2 * z, at[1]))], b.turn(134), r, z, ph, m);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      const [, front] = places(b, pose, ph, false);
      leg(p, front.root, front.knee, front.foot, z, m, false);
      // The gear of the hip, where all of them turn
      for (let i = 0; i < 8; i++) p.limb(along(b.hip, i * 45 + ph * 14, 4 * z), along(b.hip, i * 45 + ph * 14, 6.6 * z), 1.4 * z, 1 * z, m.brass);
      pivot(p, b.hip, 5 * z, m.brass, m.ink);
      // A torn collar
      const up = angle(b.hip, b.neck);
      for (const [d, long] of [[150, 14], [118, 17], [86, 16]]) {
        p.limb(b.neck, along(b.neck, up + d, long * z), 4 * z, 0.5 * z, m.cape);
        p.end(m.ink);
      }
    },
    weapon: (p, b, pose) => blade(p, b.elbowF, b.handF, b.zoom, far(pose), m, true),
    front: (p, b, pose) => blade(p, b.elbowN, b.handN, b.zoom, near(pose), m, false),
  };
}

const HEAD = [
  '..n........n.......n....',
  '..nm.......n......nm....',
  '...nm..n..nmm..n..mm....',
  '...nmm.nm.nmm.nm.nmM....',
  '....nmmnmmnmmmnmmmmM....',
  '....MmmmmmgGmmmmmmM.....',
  '.....MMMMMMMMMMMMM......',
  '...VVwwwwwwwwkvvkVVV....',
  '..VvwwwwwwwwwkkvvkkvV...',
  '.VvwwwwwwwwwwwkvvvvkvV..',
  '.VvwwwkkwwwwwkkvgvvkvV..',
  '.VvwwkkkkkwwkkvvGvvvkV..',
  'VvvwkkggggkwwkkvvvgvkV..',
  'VvvwkggwggkwwwkkvvGvkV..',
  'VvvwwkGgGkkwwkkvgvvvkV..',
  'VvvWwwkkkwwwwwkkGvvvkV..',
  'VvvWwwwwwwwkkwwkkvgvkV..',
  '.VvWWwwwwwwkkwwwkvGvkV..',
  '.VvvWwkwwwwwwwwkkvvkkV..',
  '.VVvWWkkkkkkkkkkvvkkV...',
  '..VvvWWwkwkwkwkvvkkVV...',
  '...VVvWWwwwwwkkvkkV.....',
  '.....VVWWwwwkkkkVV......',
  '.......VWWwkkVV.........',
];

const T: InverseArt['tones'] = ['#fffbe8', '#f7d272', '#c98a2e', '#6a2f95', '#1c1038'];
const F: Stuff = {
  brass: [hex('#a0651f'), hex('#e0a83e'), hex('#ffe9a0')],
  old: [hex('#5e3417'), hex('#a86a26'), hex('#dba04a')],
  ivory: [hex('#cdb79a'), hex('#f6ecd2'), hex('#fffbe8')],
  cape: [hex('#3a1a60'), hex('#6a2f95'), hex('#a76bd0')],
  night: [hex('#0e0820'), hex('#1c1038'), hex('#3a2a60')],
  rust: [hex('#1f6a5c'), hex('#3fc49c'), hex('#b4ffe0')],
  ink: hex('#1c1038'),
  eye: hex('#ff4560'),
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

/** A gear with a hole. */
function gear(p: RigPainter, at: Pt, r: number, turn: number, c: Ramp): void {
  for (let i = 0; i < 8; i++) p.limb(along(at, i * 45 + turn, r * 0.7), along(at, i * 45 + turn, r * 1.3), r * 0.26, r * 0.2, c);
  pivot(p, at, r, c, F.ink, F.ink);
}

/** A hand goes round in one blow, and leaves its minutes in the air. */
const slash = drawn(5, 62, 62, (p, n) => {
  const mid: Pt = [16, 44];
  const now = [96, 48, 4, -30, -40][n];
  for (let i = 0; i < 14; i++) {
    const deg = 100 - i * 10.4;
    if (deg < now - 2 || (n > 2 && hash2(i, n, 7) < (n - 2) * 0.38)) continue;
    const big = i % 3 === 0;
    const fresh = Math.max(0, 1 - (deg - now) / 110);
    const r = 39 + (n > 2 ? (n - 2) * 1.5 : 0);
    p.limb(along(mid, deg, r - (big ? 11 : 5) * (0.5 + fresh * 0.5)), along(mid, deg, r), 0.7, (big ? 2 : 1.3) * (0.55 + fresh * 0.5), big ? F.brass : F.ivory);
    p.end(F.ink);
  }
  if (n < 4) {
    clockHand(p, along(mid, now, 4), along(mid, now, 44), 1, 1.2, n === 3 ? 1.6 : 3.4, F.brass, F.ink, 0.72);
    if (n < 3) clockHand(p, along(mid, now + 34, 4), along(mid, now + 34, 30), 1, 1.3, 2.8, F.cape, F.ink, 0.66);
    pivot(p, mid, n === 3 ? 2 : 3.4, F.brass, F.eye, F.ink);
  }
});

/** A toy spider, still with some rope. */
const shot = drawn(4, 36, 30, (p, n) => {
  const a = (n / 4) * TAU;
  for (let i = 0; i < 4; i++) {
    const s = Math.sin(a + i * 1.9);
    const x = 13 + i * 3.6;
    const out = (i - 1.5) * 4.6;
    const knee: Pt = [x + out * 0.8, 9 - s];
    p.limb([x, 17], knee, 0.8, 0.8, F.old);
    p.limb(knee, [x + out * 1.35 + s * 1.6, 27 - Math.max(0, s) * 2], 0.9, 0.5, F.brass);
    p.end(F.ink);
  }
  // The key turns
  const wide = [3.2, 1.4, 0.2, 1.4][n];
  p.limb([10, 16], [5.4, 14], 1, 1, F.old);
  for (const s of [-1, 1]) p.ball([4.6, 13.6 + s * wide], 1.9, F.brass);
  p.end(F.ink);
  p.ball([14, 17], 6.4, F.brass);
  p.end(F.ink);
  p.ball([14, 17], 4.4, F.ivory);
  p.limb([14, 17], along([14, 17], 90 - n * 90, 3.6), 0.6, 0.5, flat(F.ink));
  p.limb([14, 17], along([14, 17], 200, 2.4), 0.6, 0.5, flat(F.ink));
  p.end(F.old[0]);
  p.ball([24, 18.4], 4, F.cape);
  p.end(F.ink);
  for (const [x, y] of [[24, 17], [26, 18], [25, 20], [27, 20]]) p.px(x, y, F.eye);
  p.limb([27, 21], [30, 23 + (n % 2)], 0.8, 0.4, F.ivory);
  p.end(F.ink);
  p.out.outline(F.ink);
});

/** A clock that burst: gears, a spring, and hands that point everywhere. */
const burst = drawn(5, 52, 52, (p, n) => {
  const c: Pt = [26, 26];
  const r = [4, 9, 14, 18, 21][n];
  const k = [0.8, 1.15, 1, 0.75, 0.45][n];
  if (n < 3) {
    for (let i = 0; i < 9; i++) {
      const at = along(c, i * 40 + n * 12, r * 0.62);
      if (n === 2 && i % 2) continue;
      p.ball(at, (n === 2 ? 3.4 : 5) * k, i % 2 ? F.cape : [F.cape[0], F.cape[0], F.cape[1]]);
    }
    p.end(F.ink);
  }
  for (let i = 0; i < 7; i++) {
    const deg = i * 51.4 + 16;
    clockHand(p, along(c, deg, r * 0.55), along(c, deg + n * 4, r * 0.55 + 14 * k), k, 0.9, 2.4, i % 2 ? F.ivory : F.brass, F.ink);
  }
  for (const [i, deg, size] of [[0, 40, 4.4], [1, 168, 3.6], [2, 285, 4]]) {
    if (n > 3 && i === 1) continue;
    gear(p, along(c, deg + n * 5, r * 0.95), size * k, n * 24 * (i % 2 ? -1 : 1), i % 2 ? F.rust : F.brass);
  }
  if (n < 2) {
    p.ball(c, n ? 3.4 : 5, [F.eye, F.ivory[2], F.ivory[2]]);
    p.end(F.ink);
  }
});

/** The hands of the hour that nobody waited for: they come out of the floor. */
const fang = drawn(5, 54, 72, (p, n) => {
  const up = [0.42, 0.9, 1, 1, 0.5][n];
  const wave = [0, -4, 0, 3, 5][n];
  const hands: Array<[x: number, lean: number, tall: number, thin: number, leaf: number, c: Ramp]> = [
    [15, -10, 50, 1.6, 3.8, F.old],
    [39, 9, 46, 1.6, 3.8, F.old],
    [21, -3, 58, 1.6, 4.2, F.cape],
    [34, 4, 55, 1.5, 3.6, F.ivory],
    [27, 0, 69, 2.2, 5.6, F.brass],
  ];
  for (const [i, [x, lean, tall, thin, leaf, c]] of hands.entries()) {
    const late = n === 0 && i < 2 ? 0.7 : 1;
    const top = 71 - tall * up * late;
    const tip: Pt = [x + lean + wave * (i % 2 ? 1 : -1) * 0.6, top];
    // They keep their size: what changes is how much is still below
    const root: Pt = [x - lean * 0.2, top + tall + 2];
    clockHand(p, root, tip, 1, thin, leaf, c, F.ink, 0.7);
    pivot(p, lerp(root, tip, 0.5), thin * 2, c, i === 4 ? F.eye : F.ink, F.ink);
  }
  for (const [x, r] of [[9, 7], [45, 7.4], [27, 8.6]]) gear(p, [x, 72 + (n === 0 || n === 4 ? 3 : 0)], r, n * 15 * (x === 27 ? -1 : 1), x === 27 ? F.brass : F.old);
  p.out.outline(F.ink);
}, true);

/** A dial with too many hands, and each one with its own hour. */
const crest = drawn(4, 92, 92, (p, n) => {
  const c: Pt = [46, 46];
  // The rim, broken in two places
  for (let d = 0; d < 360; d += 3) {
    if ((d > 118 && d < 138) || (d > 292 && d < 306)) continue;
    p.ball(along(c, d, 39), 2.6, F.brass);
  }
  p.end(F.ink);
  for (let i = 0; i < 12; i++) {
    if (i === 4) continue;
    p.limb(along(c, i * 30, 34.5), along(c, i * 30, i % 3 ? 31 : 27), i % 3 ? 1.2 : 2, i % 3 ? 0.9 : 1.2, i % 3 ? F.old : F.ivory);
    p.end(F.ink);
  }
  // Teeth outside
  for (let i = 0; i < 24; i++) {
    if (i === 8 || i === 9 || i === 20) continue;
    p.limb(along(c, i * 15 + n * 3.75, 41), along(c, i * 15 + n * 3.75, 44), 1.5, 1.2, F.old);
    p.end(F.ink);
  }
  // Three sets of hands, at three paces. Every four frames each one takes the place of the next
  for (const [many, way, long, thin, leaf, ramp] of [[7, -1, 25, 1.1, 2.6, F.cape], [5, 1, 33, 1, 3, F.ivory], [3, -1, 19, 1.7, 4, F.brass]] as Array<[number, number, number, number, number, Ramp]>) {
    for (let i = 0; i < many; i++) {
      const deg = ((i + (way * n) / 4) / many) * 360 + many * 11;
      clockHand(p, c, along(c, deg, long), 1, thin, leaf, ramp, F.ink, 0.7);
    }
  }
  pivot(p, c, 5, F.brass, F.eye, F.ink);
  p.out.outline(F.ink);
});

export const umbra: InverseArt = {
  colors: [
    { skin: '#f6ecd2', hair: '#4a2270', primary: '#6a2f95', secondary: '#1c1038', accent: '#3fc49c', metal: '#e0a83e', boot: '#a86a26', glow: '#ff4560' },
    { skin: '#ffe6dc', hair: '#5e1226', primary: '#a8263f', secondary: '#260a1c', accent: '#ffb03a', metal: '#b8cbe6', boot: '#6f83ad', glow: '#3df0e0' },
  ],
  aura: [['#6a2f95', '#ffe08a'], ['#d8304a', '#d8f4ff']],
  line: ['#260c4a', '#4a0a1e'],
  tones: T,
  kit,
  head: { calm: HEAD, shout: {
      17: '.VvWWwwwwwkkkwwwkvGvkV..',
      18: '.VvvWkkkkkkkkkkkkvvkkV..',
      19: '.VVvWkwkwkwkwkGGkvkkV...',
      20: '..VvvkGGGgggGGGGvkkVV...',
      21: '...VvkwkwkwkwkGvkkV.....',
      22: '....VvWWwwwwwkkkkV......',
      23: '......VWWwwwkkVV........',
    },
    hurt: {
      10: '.VvwwwwwwwwwwkkvvvvkvV..',
      11: '.VvwwkkwwwwwkkvvvvvvkV..',
      12: 'VvvwwwkkkwwwkkvGGvvvkV..',
      13: 'VvvwwwwkkkkwwwkkvvGGkV..',
      14: 'VvvwwkkkwwwwwkkvvvvvkV..',
    },
  },
  headAt: [5, 4],
  palette: (c) => {
    const m = stuffOf(c);
    return { n: m.brass[2], m: m.brass[1], M: m.brass[0], w: m.ivory[1], W: m.ivory[0], k: m.ink, v: m.night[1], V: m.cape[1], g: m.eye, G: mix(m.eye, m.ink, 0.5) };
  },
  face: [2, 26],
  poses: {
    // Hung from its own knees, with the arms in the air
    stand: { hip: [-6, 5], lean: 44, tilt: -14, footN: [-9, 0], footF: [9, 0], handN: [18, 0], handF: [21, -8], weapon: ARCHED, wind: [8, -3] },
    crouch: { hip: [-6, 15], lean: 48, tilt: -16, footN: [-10, 0], footF: [10, 0], handN: [18, 3], handF: [22, -4] },
    block: { hip: [-9, 7], lean: 24, tilt: -2, footN: [-12, 0], footF: [6, 0], handN: [17, 5], handF: [20, 9], weapon: 40 },
    block_low: { hip: [-8, 15], lean: 30, tilt: -6, footN: [-11, 0], footF: [8, 0], handN: [17, 5], handF: [20, 8], weapon: 40 },
    jump_up: { hip: [-4, 0], lean: 40, tilt: -14, footN: [-8, 3], footF: [5, 9], handN: [16, 5], handF: [21, -3], wind: [5, -11] },
    jump_fall: { hip: [-4, 0], lean: 34, tilt: -10, footN: [-9, 5], footF: [6, 8], handN: [18, -8], handF: [22, -13], weapon: 0, wind: [5, 10] },
    light_a: { hip: [-6, 5], lean: 38, tilt: -10, handN: [17, 0], handF: [14, -14], weapon: -40, prop: 'far' },
    light_c: { hip: [1, 7], lean: 50, tilt: -18, footF: [14, 0], footN: [-11, 0], handN: [16, 2], handF: [25, 2], weapon: -10, prop: 'far', wind: [12, -2] },
    light2_c: { hip: [2, 7], lean: 52, tilt: -20, footF: [14, 0], footN: [-11, 0], handN: [25, 4], handF: [19, -9], weapon: -4, prop: 'near', face: 'shout', wind: [12, -1] },
    low_c: { hip: [0, 16], lean: 56, tilt: -22, footN: [-11, 0], footF: [11, 0], handN: [15, 4], handF: [25, 8], weapon: -18, prop: 'far', wind: [9, 4] },
    heavy_a: { hip: [-8, 3], lean: 26, tilt: -10, footN: [-12, 0], footF: [7, 0], handN: [1, -19], handF: [21, -6], weapon: -76, prop: 'near', face: 'shout', wind: [4, -5] },
    heavy_c: { hip: [4, 9], lean: 58, tilt: -24, footF: [17, 0], footN: [-13, 0], handN: [24, 9], handF: [19, -10], weapon: -14, prop: 'near', face: 'shout', wind: [15, 0], arcs: [{ at: [18, 26], r: 38, from: 128, to: -10, thick: 5 }] },
    sweep_c: { hip: [1, 17], lean: 62, tilt: -28, footF: [13, 0], footN: [-13, 0], handN: [24, 9], handF: [18, -8], weapon: -4, prop: 'near', face: 'shout', wind: [8, 7], arcs: [{ at: [8, 5], r: 48, from: 206, to: 350, thick: 5, flat: 0.2 }] },
    air_light_c: { hip: [0, 1], lean: 48, tilt: -18, footN: [-9, 9], footF: [3, 11], handN: [15, 3], handF: [24, 8], weapon: -10, prop: 'far', wind: [7, 6] },
    air_heavy_a: { hip: [-3, 0], lean: 30, tilt: -14, footN: [-9, 8], footF: [3, 12], handN: [1, -19], handF: [17, -17], weapon: -78, face: 'shout', wind: [4, 6] },
    air_heavy_c: { hip: [1, 2], lean: 56, tilt: -20, footN: [-11, 11], footF: [0, 13], handN: [19, 18], handF: [24, 12], weapon: -8, face: 'shout', wind: [8, 10], arcs: [{ at: [10, 24], r: 38, from: 110, to: -44, thick: 5 }] },
    dash: { hip: [2, 9], lean: 66, tilt: -32, footN: [-14, 4], footF: [8, 1], handN: [20, 9], handF: [25, 2], wind: [14, 2] },
    // Four blows: a hand, the other, and again
    special_a: { hip: [-8, 4], lean: 22, tilt: -10, footN: [-12, 0], footF: [7, 0], handN: [0, -19], handF: [18, -17], weapon: -74, face: 'shout', wind: [4, -7], prop: 'rear' },
    special_c: { hip: [5, 8], lean: 54, tilt: -22, footF: [17, 0], footN: [-13, 0], handN: [25, 7], handF: [17, -14], weapon: -10, face: 'shout', wind: [15, 0], arcs: [{ at: [18, 28], r: 40, from: 128, to: -8, thick: 5 }] },
    special_d: { hip: [6, 7], lean: 46, tilt: -16, footF: [17, 0], footN: [-13, 0], handN: [11, -15], handF: [26, 4], weapon: -6, face: 'shout', wind: [15, -2], prop: 'rear', arcs: [{ at: [18, 28], r: 40, from: -16, to: 112, thick: 5 }] },
    // It folds like a pair of compasses, and falls between two seconds
    skill_a: { hip: [2, 18], lean: 40, tilt: -4, footN: [-6, 1], footF: [6, 0], handN: [8, -20], handF: [13, -20], weapon: 0, wind: [2, 6], prop: 'fold' },
    skill_c: { hip: [-1, -1], lean: 12, tilt: -26, footN: [-8, 3], footF: [6, 8], handN: [-5, -13], handF: [20, -16], weapon: -84, face: 'shout', wind: [2, 8], prop: 'rear', arcs: [{ at: [6, 26], r: 40, from: -70, to: 100, thick: 6 }] },
    skill_d: { hip: [-4, 3], lean: 32, tilt: -16, footN: [-10, 0], footF: [9, 0], handN: [16, -8], handF: [22, -11], weapon: -30, wind: [3, 6] },
    super_a: { hip: [-7, 0], lean: 14, tilt: -20, footN: [-12, 0], footF: [8, 0], handN: [-2, -19], handF: [19, -17], weapon: -76, face: 'shout', wind: [3, -12], prop: 'rear' },
    super_b: { hip: [0, 13], lean: 58, tilt: -26, footN: [-13, 0], footF: [12, 0], handN: [21, 14], handF: [25, 8], weapon: -30, face: 'shout', wind: [6, -10] },
    super_c: { hip: [-2, 9], lean: 46, tilt: -20, footN: [-13, 0], footF: [11, 0], handN: [19, 6], handF: [24, -2], weapon: -44, face: 'shout', wind: [5, -12] },
    super_d: { hip: [-4, 1], lean: 18, tilt: -26, footN: [-13, 0], footF: [11, 0], handN: [-7, -18], handF: [23, -13], weapon: -50, face: 'shout', wind: [4, -14], prop: 'rear' },
    sky_a: { hip: [-4, -1], lean: 22, tilt: -14, footN: [-7, 10], footF: [5, 13], handN: [0, -19], handF: [17, -17], weapon: -76, face: 'shout', wind: [4, -10] },
    sky_c: { hip: [0, 3], lean: 64, tilt: -28, footN: [-13, 11], footF: [-4, 13], handN: [19, 18], handF: [25, 11], weapon: -8, face: 'shout', wind: [7, 12], arcs: [{ at: [12, 22], r: 38, from: 118, to: -52, thick: 5 }] },
    power_b: { hip: [-4, -1], lean: 10, tilt: -26, footN: [-13, 1], footF: [11, 1], handN: [-9, -17], handF: [22, -13], weapon: -46, face: 'shout', wind: [2, -14], prop: 'rear' },
    win_b: { hip: [-6, 1], lean: 14, tilt: -24, footN: [-11, 0], footF: [9, 0], handN: [-7, -17], handF: [22, -13], weapon: -46, face: 'shout', wind: [8, -6], prop: 'rear' },
  },
  fx: { slash, shot, burst, fang, crest },
};
