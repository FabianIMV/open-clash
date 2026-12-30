// ============================================================================
// The two fusions of Ascua, the last dragon.
//
// Dragon of the Boiling Sea (inverse first): the drowned one found her fire
// again. An eel of cooled lava, with the light of the inside in every seam,
// horns of black glass, and fins so hot that the sea leaves them as steam.
//
// Dragon of Rain and Fire (awakened first): the mountain walks again, now the
// color of a storm. A wing of fire on one side; on the other, the broken one,
// that the water finished. Horns of coral, and a tail made to swim.
// ============================================================================

import { clamp, wrap, type FusionArt, type FxArt } from '../art';
import { along, claws, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hex, mix, type RGBA } from '../pixels';
import { RigPainter, type Arc, type Bones, type FullPose, type Pose, type Pt, type Ramp } from '../rig';

// ------------------------------------------------------------------ tools

const flat = (c: RGBA): Ramp => [c, c, c];
const tone = (color: string, shade: string, k: number, sun = 0.4): Ramp => [mix(hex(color), hex(shade), k), hex(color), mix(hex(color), hex('#fffbe8'), sun)];
const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;
const add = (a: Pt, x: number, y: number, z = 1): Pt => [a[0] + x * z, a[1] + y * z];
const half = (a: Pt, b: Pt): Pt => lerp(a, b, 0.5);
const WHITE = hex('#ffffff');

/** A flat shape between some points. */
function patch(p: RigPainter, pts: Pt[], c: RGBA): void {
  const ys = pts.map((q) => q[1]);
  for (let y = Math.ceil(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const cuts: number[] = [];
    pts.forEach(([x0, y0], i) => {
      const [x1, y1] = pts[(i + 1) % pts.length];
      if (y0 <= y !== y1 <= y) cuts.push(x0 + ((y - y0) / (y1 - y0)) * (x1 - x0));
    });
    cuts.sort((a, b) => a - b);
    for (let i = 0; i + 1 < cuts.length; i += 2) for (let x = Math.round(cuts[i]); x <= cuts[i + 1]; x++) p.px(x, y, c);
  }
}

/** The same corners, joined by curves. */
function round(pts: Pt[], k = 5): Pt[] {
  const n = pts.length;
  return pts.flatMap((b, i) => {
    const [a, c, d] = [pts[wrap(i - 1, n)], pts[(i + 1) % n], pts[(i + 2) % n]];
    return Array.from({ length: k }, (_, j): Pt => {
      const t = j / k;
      const f = (q: 0 | 1) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t);
      return [f(0), f(1)];
    });
  });
}

/** A line of the same width all along. Much cheaper than a limb. */
function line(p: RigPainter, pts: Pt[], w: number, c: RGBA): void {
  const r = Math.max(0, Math.round(w) - 1);
  for (let i = 0; i + 1 < pts.length; i++) {
    const [a, b] = [pts[i], pts[i + 1]];
    const n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]), 1));
    for (let s = 0; s <= n; s++) {
      const [x, y] = lerp(a, b, s / n);
      for (let j = 0; j <= r; j++) for (let k = 0; k <= r; k++) p.px(x + j - r / 2, y + k - r / 2, c);
    }
  }
}

/** The same way with soft turns, and twice as many stops. */
const soft = (pts: Pt[]): Pt[] => round(pts, 2).slice(0, -1).map((q, i, all) => (i && i < all.length - 1 ? q : i ? pts[pts.length - 1] : pts[0]));
const between = (r: number[]): number[] => r.flatMap((w, i) => (i + 1 < r.length ? [w, (w + r[i + 1]) / 2] : [w]));

/** A chain of limbs, from thick to thin. */
function chain(p: RigPainter, pts: Pt[], r: number[], c: Ramp): void {
  for (let i = 0; i + 1 < pts.length; i++) p.limb(pts[i], pts[i + 1], r[i], r[i + 1], c);
}

/** Rolls of steam that make a single cloud: the shade of all, then the body, then the light. */
function cloud(p: RigPainter, puffs: Array<[number, number, number]>, c: Ramp, ink: RGBA): void {
  for (const [x, y, r] of puffs) p.ball([x, y], r, flat(c[0]));
  for (const [x, y, r] of puffs) p.ball([x + r * 0.04, y - r * 0.16], r * 0.86, flat(c[1]));
  for (const [x, y, r] of puffs) if (r > 1.8) p.ball([x + r * 0.1, y - r * 0.3], r * 0.64, flat(c[2]));
  p.end(ink);
}

/** Skin of a fin between its rays, darker at the edge, with the light at the tips. */
function fin(p: RigPainter, roots: Pt[], tips: Pt[], z: number, c: Ramp, ray: RGBA, tip: RGBA, ink?: RGBA): void {
  for (let i = 0; i + 1 < roots.length; i++) {
    const mid = half(roots[i], roots[i + 1]);
    const dip = lerp(half(tips[i], tips[i + 1]), mid, 0.3);
    patch(p, [roots[i], tips[i], dip, tips[i + 1], roots[i + 1]], c[0]);
    patch(p, [roots[i], lerp(roots[i], tips[i], 0.72), lerp(mid, dip, 0.74), lerp(roots[i + 1], tips[i + 1], 0.72), roots[i + 1]], c[1]);
    patch(p, [roots[i], lerp(roots[i], tips[i], 0.36), lerp(mid, dip, 0.3), lerp(roots[i + 1], tips[i + 1], 0.36), roots[i + 1]], c[2]);
  }
  roots.forEach((q, i) => {
    line(p, [q, tips[i]], z, ray);
    line(p, [lerp(q, tips[i], 0.86), tips[i]], z, tip);
  });
  p.end(ink);
}

/** What the long bodies are made of. */
interface Hide {
  back: Ramp;
  belly: Ramp;
  fin: Ramp;
  ray: RGBA;
  tip: RGBA;
  /** The line where the back and the belly meet, and the light inside of it. */
  seam: [RGBA, RGBA];
}

/** A piece of a long body. `under` is the side of the belly: -90 or 90 degrees from the way it goes. */
function tube(p: RigPainter, pts: Pt[], r: number[], z: number, h: Hide, under: number): void {
  chain(p, pts, r.map((w) => w * z), h.back);
  const deg = pts.map((q, i) => (i + 1 < pts.length ? angle(q, pts[i + 1]) : angle(pts[i - 1], q)) + under);
  chain(p, pts.map((q, i) => along(q, deg[i], r[i] * 0.56 * z)), r.map((w) => w * 0.44 * z), h.belly);
  const crack: Pt[] = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    for (const t of [0, 0.5]) {
      const w = (r[i] + (r[i + 1] - r[i]) * t) * z;
      const q = lerp(pts[i], pts[i + 1], t);
      line(p, [along(q, deg[i], w * 0.24), along(q, deg[i], w * 0.92)], z, h.belly[0]);
      crack.push(along(q, deg[i], w * (t ? 0.22 : -0.04)));
      // A branch that climbs the back, between two scales
      if (w > 3.4 * z && (t > 0) === (i % 2 > 0)) line(p, [crack[crack.length - 1], along(q, deg[i] + 158, w * 0.42), along(q, deg[i] + 196, w * 0.76)], z, h.seam[0]);
    }
  }
  line(p, crack, z * 1.6, h.seam[0]);
  line(p, crack, z * 0.8, h.seam[1]);
  p.end();
}

/** A tail that floats on the floor and rises at the end, with a fin like that of a whale. */
function seaTail(p: RigPainter, b: Bones, pose: FullPose, ph: number, h: Hide, size: number): void {
  const z = b.zoom;
  const floor = b.ground[1] - 4.4 * z;
  const lying = pose.spin < -40;
  const [wx, wy] = [pose.wind[0] * 0.2, pose.wind[1] * 0.35];
  const sway = Math.sin(ph) * 2;
  const shape: Pt[] = pose.prop === 'coil'
    ? [[-14, 5], [-27, 2], [-36, -10], [-33, -24], [-22, -30]]
    : lying
      ? [[14, 5], [26, 7], [37, 3], [45, -5]]
      : [[-13, 9], [-25 - wx, 10 - wy], [-35 - wx, 3 - wy], [-38, -9 - wy + sway], [-31, -20 - wy + sway * 1.5]];
  const pts: Pt[] = [b.hip, ...shape.map(([x, y]): Pt => [Math.max(8 * z, b.hip[0] + x * z), Math.min(b.hip[1] + y * z, floor)])];
  const n = pts.length - 1;
  fluke(p, pts[n], angle(pts[n - 1], pts[n]), z * size, h);
  const roots = pts.slice(1, n);
  fin(p, roots, roots.map((q, i) => along(q, angle(pts[i], pts[i + 1]) + (lying ? 90 : -78), (13 - i) * z)), z, h.fin, h.ray, h.tip);
  tube(p, pts, [8, 7.2, 6, 4.6, 3.2, 1.8].map((r) => r * size), z, h, lying ? -90 : 90);
}

function fluke(p: RigPainter, tip: Pt, deg: number, z: number, h: Hide): void {
  const rays = [-58, -22, 22, 58].map((a, i) => along(tip, deg + a, (i % 3 ? 8 : 14) * z));
  fin(p, rays.map(() => tip), rays, z, h.fin, h.ray, h.tip);
}

/** From points of the head, before it turns, to the canvas. Nothing goes under the floor. */
function onHead(b: Bones, pose: FullPose, at: Pt): (x: number, y: number) => Pt {
  const a = (pose.spin + pose.tilt + pose.lean * 0.35) * RAD;
  const o = add(b.neck, at[0], at[1], b.zoom);
  return (x, y) => {
    const q = add(o, x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), b.zoom);
    return [q[0], Math.min(q[1], b.ground[1] - b.zoom)];
  };
}

/** A tongue of fire that bends as it goes. */
function tongue(p: RigPainter, at: Pt, deg: number, long: number, r: number, bend: number, c: RGBA): void {
  const a = along(at, deg - bend * 0.4, long * 0.36);
  const m = along(a, deg + bend * 0.3, long * 0.34);
  chain(p, [at, a, m, along(m, deg + bend, long * 0.36)], [r, r * 0.86, r * 0.52, 0.4], flat(c));
}

/** Fire in layers, from the edge to the core: `[x, y, degrees, long, wide]`. */
function blaze(p: RigPainter, tongues: Array<[number, number, number, number, number]>, beat: number, colors: RGBA[], ink: RGBA): void {
  colors.forEach((c, k) => {
    const s = 1 - k * 0.26;
    tongues.forEach(([x, y, deg, long, r], i) => {
      const w = Math.sin(beat + i * 2.2);
      tongue(p, [x, y], deg + w * 5, long * s * (1 + w * 0.12), r * s, (i % 2 ? 28 : -28) + w * 14, c);
    });
    p.end(k ? colors[k - 1] : ink);
  });
}

/** A cut in the air: a curved blade, in layers from the edge to the light. */
function crescent(p: RigPainter, c: Pt, from: number, to: number, r: number, wide: number, colors: RGBA[], ink: RGBA, wave = 0): void {
  colors.forEach((col, k) => {
    const w = (t: number) => wide * Math.pow(Math.sin(Math.PI * Math.pow(t, 1.5)), 0.8) * (1 - k * 0.27);
    const at = (t: number, s: number): Pt => along(c, from + (to - from) * t, r - wide * 0.5 + s * w(t) * 0.5 + (s > 0 ? Math.sin(t * 22) * wave : 0));
    const ts = Array.from({ length: 25 }, (_, i) => i / 24);
    patch(p, [...ts.map((t) => at(t, 1)), ...ts.reverse().map((t) => at(t, -1))], col);
  });
  p.end(ink);
}

/** A drop: round in front, and a tail behind it. */
function drop(p: RigPainter, at: Pt, deg: number, r: number, c: Ramp, ink: RGBA): void {
  p.limb(at, along(at, deg, r * 3), r, 0.3, flat(c[1]));
  p.ball(add(at, r * 0.2, -r * 0.2), r * 0.46, flat(c[2]));
  p.end(ink);
}

/** An effect painted with the tools of the bodies, once for each frame, with an empty pixel around it. */
function drawn(frames: number, w: number, h: number, draw: (p: RigPainter, n: number) => void, ink: RGBA, standing = false): FxArt {
  const done: RigPainter[] = [];
  return {
    frames, w: w + 2, h: h + 2, standing,
    at: (n, x, y) => {
      if (!done[n]) {
        done[n] = new RigPainter(w, h);
        draw(done[n], n);
        done[n].out.outline(ink);
      }
      const c = done[n].out.get(Math.floor(x + w / 2), Math.floor(y + h / 2 + (standing ? -1 : 0)));
      return c[3] ? c : null;
    },
  };
}

// ------------------------------------------- 1. Dragon of the Boiling Sea

interface Boil extends Hide {
  glass: Ramp;
  /** Deep, middle and bright. */
  lava: Ramp;
  steam: Ramp;
  mist: RGBA;
  shell: Ramp;
  ink: RGBA;
}

function boilOf(c: Colors): Boil {
  const lava: Ramp = [mix(hex(c.skin), hex(c.secondary), 0.5), hex(c.skin), hex(c.accent)];
  const ink = mix(hex(c.secondary), hex('#000000'), 0.4);
  return {
    back: tone(c.primary, c.secondary, 0.6, 0.26),
    belly: lava,
    fin: [mix(hex(c.hair), hex(c.secondary), 0.52), hex(c.hair), mix(hex(c.hair), hex(c.accent), 0.5)],
    ray: mix(hex(c.hair), hex(c.secondary), 0.7),
    tip: hex(c.glow),
    seam: [mix(hex(c.skin), hex(c.boot), 0.5), hex(c.accent)],
    glass: tone(c.metal, c.secondary, 0.62, 0.42),
    lava,
    steam: [mix(hex(c.glow), hex(c.primary), 0.42), mix(hex(c.glow), hex(c.primary), 0.14), WHITE],
    mist: mix(hex(c.glow), hex(c.primary), 0.72),
    shell: tone('#e2dcc8', c.secondary, 0.4),
    ink,
  };
}

const BOIL_AT: Pt = [10, -7];

/** Where the body goes, from the hips up to the back of the head. */
function spine(b: Bones, ph: number): Pt[] {
  const z = b.zoom;
  const top = half(b.shoulderN, b.shoulderF);
  const way = angle(b.hip, top);
  const breath = Math.sin(ph * 0.7) * 0.6;
  const head = add(b.neck, BOIL_AT[0] - 4, BOIL_AT[1] - 5, z);
  const nape = along(half(top, head), angle(top, head) + 90, 3.6 * z);
  return [b.hip, along(lerp(b.hip, top, 0.34), way - 90, (4.4 + breath) * z), along(lerp(b.hip, top, 0.72), way - 90, 2 * z), along(top, way + 90, 1.4 * z), nape, head];
}

/** The tail that crosses the floor, in front of everything. */
function lash(p: RigPainter, b: Bones, z: number, m: Boil): void {
  const floor = b.ground[1] - 3.8 * z;
  const x = b.hip[0];
  const pts: Pt[] = [add(b.hip, -8, 2, z), [x + 4 * z, floor - 2 * z], [x + 22 * z, floor], [x + 37 * z, floor - z], [x + 49 * z, floor - 6 * z]];
  cloud(p, [[x + 14 * z, floor - 9 * z, 4 * z], [x + 27 * z, floor - 11 * z, 5 * z], [x + 39 * z, floor - 10 * z, 3.6 * z]], m.steam, m.mist);
  fluke(p, pts[4], 26, z, m);
  const roots = pts.slice(1, 4);
  fin(p, roots, roots.map((q, i) => add(q, -6, -(12 - i * 2), z)), z, m.fin, m.ray, m.tip);
  tube(p, pts, [7.6, 6.8, 5.6, 4.2, 2.2], z, m, -90);
}

/** Horns of volcanic glass: hot where they come out, sharp where they end. */
function glassHorns(p: RigPainter, put: (x: number, y: number) => Pt, z: number, m: Boil, far: boolean): void {
  const list: Array<[Pt, Pt, Pt, number]> = far ? [[[4, -17], [-7, -25], [-17, -25], 3.2]] : [[[-5, -15], [-20, -23], [-33, -18], 4.4], [[-9, -9], [-20, -10], [-27, -5], 2.8]];
  for (const [a, b, c, r] of list) {
    const [from, mid, tip] = [put(...a), put(...b), put(...c)];
    chain(p, [from, mid, tip], [r * z, r * 0.8 * z, 0.4 * z], far ? dark(m.glass) : m.glass);
    for (const t of [0.4, 0.75]) line(p, [along(lerp(from, mid, t), angle(from, mid) + 90, r * 0.6 * z), along(lerp(from, mid, t), angle(from, mid) - 90, r * 0.7 * z)], z, m.lava[1]);
    p.end();
  }
}

function boilKit(c: Colors): Kit {
  const m = boilOf(c);
  return {
    body: { legs: [7.5, 7], arms: [9.5, 9], legR: [4.4, 3.4, 2.8], armR: [4.4, 3.8, 3.6], torso: 25, waist: 1, chest: 1, shoulder: 5 },
    upper: m.back,
    fore: m.glass,
    hand: m.glass,
    handR: 3.6,
    thigh: m.back,
    shin: m.back,
    boot: m.glass,
    bootR: 3,
    trunk: () => m.back,
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const line0 = spine(b, ph);
      const open = pose.prop === 'wings';
      const lying = pose.spin < -60;
      const roots = line0.slice(0, 5).map((q, i) => along(q, angle(line0[i], line0[i + 1]) + 90, 5 * z));
      const lay = clamp(pose.wind[1], -14, 14) * 1.3 + (open ? -20 : 4);
      const tips = roots.map((q, i) => along(q, angle(line0[i], line0[i + 1]) + 92 + lay + Math.sin(ph + i) * 4, (open ? [13, 21, 27, 25, 15] : [10, 16, 21, 19, 11])[i] * z));
      if (!lying) {
        // The sea leaves the fins: it goes up, and back with the wind
        const blow = clamp(pose.wind[0], -8, 15);
        const puffs = tips.flatMap((q, i): Array<[number, number, number]> => {
          if (!i) return [];
          const up = Math.sin(ph * 1.3 + i * 1.9);
          const big = open ? 1.25 : 1;
          const fit = (x: number, y: number, r: number): [number, number, number] => [Math.max((r + 3) * z, q[0] + x * z), Math.max((r + 3) * z, q[1] + y * z), r * z];
          return [fit(1, 0, 5 * big), fit(-3 - blow * 0.15, -5, (5.6 + up * 0.5) * big), fit(-6 - blow * 0.3, -9 - up, (4 - up * 0.5) * big), fit(-6 - blow * 0.45, -13 - up, 2.6 * big)];
        });
        cloud(p, puffs, m.steam, m.mist);
      }
      if (pose.prop !== 'lash') seaTail(p, b, pose, ph, m, 1.06);
      if (!lying) fin(p, roots, tips, z, m.fin, m.ray, m.tip);
      glassHorns(p, onHead(b, pose, BOIL_AT), z, m, true);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      claws(p, b.elbowF, b.handF, z, 8, dark(m.glass));
      const body = spine(b, ph);
      // Plates of the mountain, that came out along the back
      body.slice(0, 5).forEach((q, i) => {
        const deg = angle(q, body[i + 1]);
        p.limb(along(q, deg + 90, 5 * z), along(q, deg + 116, (14.5 - Math.abs(i - 2) * 1.4) * z), 4 * z, 0.5 * z, m.glass);
      });
      p.end();
      tube(p, body, [9, 10.4, 10.4, 9, 7.2, 6], z, m, -90);
      // A turn of its own body around the feet
      if (pose.spin > -30 && pose.prop !== 'lash') {
        const o: Pt = [b.hip[0], Math.min(b.ground[1] - 4.8 * z, b.hip[1] + 10 * z)];
        tube(p, [add(o, -15, -1, z), add(o, -4, 1, z), add(o, 9, 0, z), add(o, 18, -5, z)], [5.4, 6.4, 5.8, 3.6], z, m, -90);
      }
      // The shell is warm at last
      const egg = add(body[0], -9, -2, z);
      const cup = (pts: Pt[]): Pt[] => pts.map(([x, y]) => add(egg, x, y, z));
      patch(p, cup([[-5, 0], [-4, -4], [0, -6], [4, -4], [5.4, 0]]), m.lava[1]);
      patch(p, cup([[-2.4, 0], [-1, -4], [2.4, -3], [3, 0]]), m.lava[2]);
      patch(p, cup([[-6, -3], [-4, 0], [-2, -3], [0.4, 1], [3, -2.4], [6, -1], [5.6, 3], [2.6, 6], [-2.6, 6], [-5.6, 3]]), m.shell[1]);
      patch(p, cup([[-6, -3], [-4, 0], [-3, 5.6], [-5.6, 3]]), m.shell[0]);
      patch(p, cup([[3, -2.4], [6, -1], [5.6, 3], [3.4, 5]]), m.shell[2]);
      p.end();
      // Fins at the cheek, where it breathes
      const put = onHead(b, pose, BOIL_AT);
      const wide = pose.face === 'calm' ? 0 : 5;
      fin(p, [put(-8, -8), put(-8, -5), put(-7, -2)], [put(-23, -5 - wide), put(-22, 4), put(-14, 10 + wide)], z, m.fin, m.ray, m.tip);
      glassHorns(p, put, z, m, false);
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      const up = angle(b.handN, b.elbowN);
      fin(p, [lerp(b.elbowN, b.handN, 0.6), b.elbowN, b.elbowN], [lerp(b.elbowN, along(b.elbowN, up + 28, 8 * z), 1), along(b.elbowN, up - 24, 11 * z), lerp(b.elbowN, b.shoulderN, 0.4)], z, m.fin, m.ray, m.tip);
      claws(p, b.elbowN, b.handN, z, 9, m.glass);
      line(p, [lerp(b.elbowN, b.handN, 0.1), along(lerp(b.elbowN, b.handN, 0.45), up + 90, 1.6 * z), lerp(b.elbowN, b.handN, 0.9)], z * 1.4, m.lava[1]);
      p.ball(b.handN, 1.4 * z, flat(m.lava[2]));
      p.end(m.lava[0]);
      if (pose.prop === 'lash') lash(p, b, z, m);
    },
  };
}

// p q P basalt   h a lava   s S e hot belly   g G eyes   t teeth   r mouth   k line   u glass
const BOIL_HEAD = [
  '...........qqqqqqq..............',
  '........qqqpppppppqqu...........',
  '......qqppppppppppppquu.........',
  '.....qpppppppppppppppqqqu.......',
  '....qppphPPPppppppppPkkpqqu.....',
  '...qppPahhPPPpppPkkkkkkkpqqqq...',
  '...pppPhPPhPPPkkkkggggkkkppqqqq.',
  '..qppPhhPppPPPkkgggggkkkPppppqqq',
  '..pppPhPppppPPPkkkGGkkPPpppppkkp',
  '..ppPahPpppppPPPkkkkkPPpppppkakp',
  '..ppPhPPpppPPPhhPPPPPPPppppppkkp',
  '..pPPhPPppPPhhaahPPPhPPPPhPPPPpp',
  '..pPahPPPPhhaPPPPPPhahPPhahPPttP',
  '..pPhPPPkkkkkkkkkkkkkkkkkkkkkttk',
  '..ppPPPkktrrttrrttrrttrrttrrktt.',
  '...pPPPkhtttattttattttatttttkttk',
  '...ppsSkhhaahhaahhaahhaahhahsttk',
  '....sssskkkkkkkkkkkkkkkkkkksssSk',
  '....ssesssssssseessssseesssssSk.',
  '.....ssseesssSSSSSSSSSSSSSSSkk..',
  '......sssssssS..................',
  '.......ssssssS..................',
];

const BOIL: FusionArt['tones'] = ['#ffffff', '#ffd24a', '#ff6a1c', '#12848a', '#150f26'];

const COIL: Pose = { hip: [-6, 3], lean: 40, tilt: -26, footN: [-15, 0], footF: [3, 0], handN: [0, 14], handF: [13, 10] };
const floorCut = (thick: number, color?: string): Arc => ({ at: [4, 5], r: 58, from: 200, to: 352, thick, flat: 0.17, color });

// ------------------------------------------ 2. Dragon of Rain and Fire

interface Storm extends Hide {
  fire: RGBA[];
  /** Deep, middle, bright. */
  water: Ramp;
  foam: RGBA;
  coral: Ramp;
  bone: Ramp;
  ink: RGBA;
}

function stormOf(c: Colors): Storm {
  const water: Ramp = [mix(hex(c.glow), hex(c.secondary), 0.62), mix(hex(c.glow), hex(c.secondary), 0.24), hex(c.glow)];
  const foam = mix(hex(c.glow), WHITE, 0.72);
  const ink = mix(hex(c.secondary), hex('#000000'), 0.45);
  return {
    back: tone(c.primary, c.secondary, 0.5),
    belly: tone(c.secondary, '#000000', 0.3, 0.2),
    fin: water,
    ray: mix(hex(c.glow), hex(c.secondary), 0.8),
    tip: foam,
    seam: [water[1], foam],
    fire: [hex(c.boot), hex(c.hair), hex(c.accent)],
    water,
    foam,
    coral: tone(c.skin, c.secondary, 0.42, 0.5),
    bone: tone(c.secondary, '#000000', 0.35, 0.24),
    ink,
  };
}

const STORM_AT: Pt = [13, -7];

/** A branch of coral, with buds at the ends. */
function coral(p: RigPainter, pts: Pt[], r: number, z: number, c: Ramp): void {
  chain(p, pts, pts.map((_, i) => r * (1 - (i / pts.length) * 0.45) * z), c);
  p.ball(pts[pts.length - 1], r * 0.86 * z, c);
}

function coralHorns(p: RigPainter, put: (x: number, y: number) => Pt, z: number, c: Ramp, far: boolean): void {
  const k = far ? 9 : 0;
  const at = (x: number, y: number): Pt => put(x + k, y + (far ? 1 : 0));
  const tint = far ? dark(c) : c;
  coral(p, [at(-7, -13), at(-16, -18), at(-25, -19), at(-33, -25)], 3, z, tint);
  coral(p, [at(-16, -18), at(-18, -25), at(-15, -29)], 2.1, z, tint);
  coral(p, [at(-25, -19), at(-27, -26)], 1.9, z, tint);
  if (!far) coral(p, [at(-24, -19), at(-32, -17)], 1.7, z, tint);
  p.end();
}

/** The wing of the other side: bones in the shade, and all the skin is fire. */
function fireWing(p: RigPainter, b: Bones, pose: FullPose, ph: number, m: Storm): void {
  const z = b.zoom;
  const spread = pose.prop === 'spread';
  const open = pose.prop === 'wings';
  const root = add(b.shoulderF, -6, -1, z);
  const lift = clamp(pose.wind[1], -14, 14) * 0.5;
  const wrist = along(root, b.turn((spread ? 74 : 112) - lift * 0.4), (spread ? 23 : 25) * z);
  const fit = (q: Pt): Pt => [clamp(q[0], 4 * z, 111 * z), clamp(q[1], 4 * z, b.ground[1] - 3 * z)];
  const fingers: Pt[] = spread ? [[132, 24], [98, 27], [66, 33], [38, 40], [12, 42], [-14, 37]] : open ? [[62, 20], [92, 28], [122, 34], [150, 36], [178, 33]] : [[84, 15], [116, 21], [146, 28], [174, 32], [200, 32]];
  const side = spread ? -1 : 1;
  m.fire.forEach((c, k) => {
    const s = 1 - k * 0.24;
    const edge: Pt[] = [root, lerp(root, wrist, 0.5 + s * 0.5)];
    fingers.forEach(([deg, long0], i) => {
      const way = deg + lift * side + Math.sin(ph * 1.4 + i * 2) * 4;
      // Where there is no room, a shorter flame
      const full = along(wrist, b.turn(way), long0 * z);
      const room = Math.min(1, (wrist[1] - 5 * z) / Math.max(1, wrist[1] - full[1]), (110 * z - wrist[0]) / Math.max(1, full[0] - wrist[0]));
      const long = long0 * room;
      const tip = along(wrist, b.turn(way), long * s * (1 + Math.sin(ph * 2 + i * 1.7) * 0.07) * z);
      // Each tongue swells first, and then turns up to its point
      edge.push(fit(along(wrist, b.turn(way - 9 * side), long * s * (spread ? 0.74 : 0.62) * z)), fit(add(tip, -side, -3, z)), fit(along(wrist, b.turn(way + 9 * side), long * s * (spread ? 0.76 : 0.66) * z)), fit(along(wrist, b.turn(way + 14 * side), long * s * (spread ? 0.6 : 0.42) * z)));
    });
    patch(p, edge, c);
    p.end(k ? m.fire[k - 1] : undefined);
  });
  for (const i of [1, 2, 3]) line(p, [wrist, fit(along(wrist, b.turn(fingers[i][0] + lift * side), fingers[i][1] * 0.45 * z))], z, m.fire[0]);
  p.limb(root, wrist, 3.4 * z, 2.2 * z, m.bone);
  p.limb(wrist, along(wrist, b.turn(spread ? 96 : 66), 7 * z), 1.8 * z, 0.4 * z, m.coral);
  p.end();
}

/** The one that did not heal: the rain made what was missing, and it still drips. */
function rainWing(p: RigPainter, b: Bones, pose: FullPose, m: Storm): void {
  const z = b.zoom;
  const open = pose.prop === 'wings' || pose.prop === 'spread';
  const root = add(b.shoulderN, -4, -2, z);
  const elbow = along(root, b.turn(open ? 142 : 160), (open ? 19 : 14) * z);
  const w = clamp(pose.wind[0], -8, 15) * 0.7 - clamp(pose.wind[1], -14, 14) * 0.5;
  const rays: Pt[] = open ? [[140, 23], [166, 30], [190, 31], [215, 28], [242, 22]] : [[164 - w, 21], [190 - w, 27], [214 - w, 29], [237 - w, 27], [258 - w, 22]];
  const fit = (q: Pt): Pt => [clamp(q[0], 4 * z, 111 * z), clamp(q[1], 4 * z, b.ground[1] - 3 * z)];
  const tips = rays.map(([deg, long]) => fit(along(elbow, b.turn(deg), long * z)));
  // It rains from its edge
  tips.slice(1).forEach((q, i) => {
    const mid = half(tips[i], q);
    const y = lerp(mid, elbow, 0.28);
    line(p, [y, [y[0] - z, Math.min(y[1] + (6 + (i % 2) * 4) * z, b.ground[1] - z)]], 1.6 * z, m.water[2]);
  });
  p.end(m.water[0]);
  fin(p, [elbow, elbow, elbow, elbow, lerp(elbow, root, 0.5)], tips, z, m.water, m.ray, m.foam);
  p.limb(root, elbow, 3.2 * z, 2.6 * z, m.bone);
  p.limb(elbow, along(elbow, b.turn(open ? 96 : 116), 7 * z), 2 * z, 0.5 * z, m.coral);
  p.end();
}

function stormKit(c: Colors, lead: Kit): Kit {
  const m = stormOf(c);
  return {
    ...lead,
    behind: (p, b, pose, ph) => {
      fireWing(p, b, pose, ph, m);
      seaTail(p, { ...b, hip: add(b.hip, -3, -1, b.zoom) }, pose, ph, m, 1.12);
      coralHorns(p, onHead(b, pose, STORM_AT), b.zoom, m.coral, true);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      lead.over?.(p, b, pose.prop === 'spread' ? { ...pose, prop: 'wings' } : pose, ph);
      rainWing(p, b, pose, m);
      const put = onHead(b, pose, STORM_AT);
      // The frill of the deep, under the horns
      const wide = pose.face === 'calm' ? 0 : 4;
      fin(p, [put(-8, -11), put(-8, -7), put(-7, -3), put(-5, 0)], [put(-25, -13 - wide), put(-25, -4), put(-20, 6), put(-10, 11 + wide)], z, m.water, m.ray, m.foam);
      coralHorns(p, put, z, m.coral, false);
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      lead.front?.(p, b, pose);
      // A fin on the forearm, over the shackle
      const up = angle(b.handN, b.elbowN);
      fin(p, [lerp(b.elbowN, b.handN, 0.7), lerp(b.elbowN, b.handN, 0.3), b.elbowN], [along(b.elbowN, up + 62, 9 * z), along(b.elbowN, up + 30, 13 * z), along(b.elbowN, up - 6, 9 * z)], z, m.water, m.ray, m.foam);
    },
  };
}

// p q P storm hide   o u O plates   f F v water   g w eye   a h fire   t fangs   r mouth   k line   c C coral
const STORM_HEAD = [
  '.......uuuuuuo..................',
  '.....uuqqqqqquuuo...............',
  '....oqqqqqqqqqqquuo.............',
  '...oqqqpppppqqqqqquuo...........',
  '..oqqpppppppppqqookkkoo.........',
  '..oqppppppppppPokkkkkkkooqqo....',
  '..oppppPPPppppPkkwggggkkpqqqqqo.',
  '.oppppPfffPpppPPkkgggkkPppqqqqqq',
  '.oppppPfFfPPpppPPkkkkPPppppqqkkq',
  '.opppPfFFfPPppppPPPPPppppppppkap',
  '.opppPfFFFPPppppppppppppppppppPp',
  '..oppPPFFPPPPPpppppPPPPPPPPPPPPP',
  '..opppPPPPPPkkkkkkkkkkkkkkkkkkkk',
  '..opppPPPPkkttrttrrttrrttrrtttk.',
  '...oppPPPPPkktkktkkktkkktkkkttk.',
  '...oppPPffPPPkkkkkkkkkkkkkkkkkk.',
  '...ooppPFFfPPooooooooooooooPP...',
  '....ooppPPPPPPooooooooooPPcc....',
  '.....oopppPPPPPPPP...cc..cC.....',
  '......oopppPPPP......C..........',
  '.......ooppPPPP.................',
  '........oopPPPP.................',
];

const STORM: FusionArt['tones'] = ['#ffffff', '#7fecff', '#ff7a2c', '#5a62c4', '#1a1640'];

const LOW: Pose = { hip: [-4, 9], lean: 36, tilt: -14, footN: [-17, 0], footF: [10, 0], handN: [2, 17], handF: [18, 9] };
const RAIN = '#7fecff';
const FLAME = '#ff9a3c';

// ------------------------------------------------- Effects of the first one

const B = boilOf({ skin: '#ff6a1c', hair: '#12a5a0', primary: '#3b3560', secondary: '#150f26', accent: '#ffd24a', metal: '#4a4468', boot: '#a01c2c', glow: '#dcfbff' });
const LAVA = [hex('#b32318'), hex('#ff6a1c'), hex('#ffd24a')];
const HOT = hex('#fff6d0');
const SEA: RGBA[] = [hex('#0b5566'), hex('#12a5a0'), hex('#7ff0dc'), WHITE];
const STEAM: Ramp = [hex('#86a9bc'), hex('#d3ecf2'), WHITE];
const FOG = hex('#2c4660');
const EMBER: Ramp = [LAVA[0], LAVA[1], LAVA[2]];

/** A stroke that is fat in the middle and has two ends, for cracks and lights. */
function stroke(p: RigPainter, a: Pt, b: Pt, r: number, c: RGBA): void {
  const m = half(a, b);
  p.limb(a, m, 0.4, r, flat(c));
  p.limb(m, b, r, 0.4, flat(c));
}

/** Steam that goes away: rolls that rise and break as `t` goes from 0 to 1. */
function wisps(p: RigPainter, at: Pt[], t: number, r: number): void {
  const puffs = at.flatMap(([x, y], i): Array<[number, number, number]> => {
    const s = r * (1 - t * 0.55) * (i % 2 ? 0.8 : 1);
    const up = t * (9 + (i % 3) * 3);
    const side = i % 2 ? -1 : 1;
    const at = (dx: number, dy: number, k: number): [number, number, number] => [Math.max(s + 4, x + dx * side * s), Math.max(s * 2 + 4, y - up) + dy * s, s * k];
    return s < 1.4 ? [] : [at(0, 0, 1), at(0.95, -0.35, 0.72), at(-0.85, -0.1, 0.62), at(0.2, -0.9, 0.66), at(1.5, 0.1, 0.45)];
  });
  cloud(p, puffs, STEAM, FOG);
}

/** A tail of the sea opens the air: water outside, lava inside, and it ends in steam. */
const boilEdge = drawn(5, 72, 70, (p, n) => {
  const c: Pt = [27, 38];
  const [from, to] = [[118, 34], [124, -30], [92, -62], [30, -70], [-16, -72]][n];
  const wide = [8, 14, 13, 9, 4.6][n];
  crescent(p, c, from, to, 33, wide, SEA, B.ink, n < 3 ? 1.1 : 0.5);
  if (n < 4) crescent(p, c, from - 10, to + 8, 20, wide * 0.5, [LAVA[0], LAVA[1], LAVA[2], HOT], B.ink);
  if (n > 0) wisps(p, [70, 38, 6, -28].slice(0, n + 1).map((d) => along(c, d, 35)), (n - 1) / 4, 5.4);
  // What it throws forward
  for (let i = 0; i < 5; i++) {
    const deg = 40 - i * 24;
    if (n < 1 || deg < to) continue;
    const at = along(c, deg, 15 + n * 2.6 + (i % 2) * 8);
    if (n < 4 || i % 2) drop(p, at, deg + 180, [0, 1.8, 2, 1.6, 1.2][n], i % 2 ? EMBER : [SEA[1], SEA[2], WHITE], B.ink);
  }
}, B.ink);

/** Water that opens where something goes through it. */
function splash(p: RigPainter, x: number, y: number, r: number, tall: number, beat: number): void {
  SEA.slice(0, 3).forEach((c, k) => {
    const s = 1 - k * 0.24;
    const pts: Pt[] = [[x - r * s, y]];
    for (let i = 0; i <= 6; i++) {
      const u = (i / 3 - 1) * s;
      const up = tall * s * (0.4 + Math.abs(u) * 0.6 + Math.sin(i * 2.3 + beat) * 0.2);
      pts.push([x + u * r * 0.86, y - up * 0.4], [x + u * r * 1.12, y - up]);
    }
    pts.push([x + r * s, y]);
    patch(p, pts, c);
  });
  p.end(B.ink);
}

/** Her other half comes out of the sea on the other side, and falls like a tree. */
const tailTwin = drawn(5, 62, 80, (p, n) => {
  const shape: Pt[] = [
    [[17, 78], [17, 66], [19, 56], [22, 48]],
    [[18, 78], [16, 60], [17, 42], [24, 28], [35, 22]],
    [[18, 78], [15, 58], [19, 38], [31, 28], [43, 34]],
    [[18, 78], [16, 56], [25, 41], [38, 43], [46, 59]],
    [[17, 78], [20, 66], [28, 60], [36, 66]],
  ][n] as Pt[];
  const last = shape.length - 1;
  const r = between([9, 8.4, 7, 5.2, 3].slice(0, last + 1).map((w) => (n === 4 ? w * 0.72 : w)));
  const way = soft(shape);
  if (n > 0) wisps(p, [[16, 40], [24, 26], [36, 20], [8, 58], [46, 30]].slice(0, 2 + n) as Pt[], n / 5, 5.6);
  // Where it lands, the floor opens
  if (n === 3) blaze(p, [[36, 77, 122, 19, 5], [51, 77, 66, 17, 4.6], [45, 77, 90, 22, 5.6]], 1, [...LAVA, HOT], B.ink);
  const h: Hide = n === 4 ? { ...B, back: [B.steam[0], B.steam[1], WHITE] } : B;
  fluke(p, shape[last], angle(shape[last - 1], shape[last]), [0.9, 1.5, 1.5, 1.35, 1][n], h);
  const roots = shape.slice(1, last);
  if (roots.length > 1) fin(p, roots, roots.map((q, i) => along(q, angle(shape[i], shape[i + 1]) + 84, 14 - i * 2)), 1, B.fin, B.ray, B.tip);
  tube(p, way, r, 1, h, -90);
  splash(p, 18, 78, [11, 15, 13, 12, 10][n], [11, 15, 9, 7, 5][n], n * 1.7);
  if (n === 4) wisps(p, [[42, 72], [50, 70], [34, 70]], 0.2, 5);
}, B.ink, true);

/** A wave that boils: it rolls over a floor of lava, and the crest is already steam. */
const steamTide = drawn(4, 62, 62, (p, n) => {
  const t = n / 4;
  const y = Math.sin(t * Math.PI * 2) * 1.6;
  const puff = (k: number, x: number, h: number, r: number): [number, number, number] => {
    const u = wrap(t + k, 1);
    return [x - u * 9, h - u * 9 + y, r * (1 - Math.abs(u - 0.35) * 0.7)];
  };
  cloud(p, [[15, 36, 9], [22, 26, 9], [32, 19, 8], puff(0, 17, 32, 6), puff(0.5, 22, 25, 6.4), puff(0.25, 30, 19, 6), puff(0.75, 38, 17, 5.4), puff(0.4, 45, 18, 4.4), puff(0.1, 13, 42, 5)], STEAM, FOG);
  const wave = (k: number): Pt[] => round([
    [4 + k * 5, 60], [8 + k * 4.4, 48], [15 + k * 3.4, 34 + y], [26 + k * 2, 22 + y + k], [40, 17 + y + k * 1.4], [52 - k * 2, 21 + y + k * 1.2], [57 - k * 3.4, 31 + y - k],
    [50 - k * 1.4, 28 + y], [43 - k * 1.6, 30 + y], [40 - k * 2, 38], [44 - k * 3, 49], [55 - k * 6, 60],
  ]);
  SEA.slice(0, 3).forEach((c, k) => {
    patch(p, wave(k * (k > 1 ? 2.1 : 1.6)), c);
    p.end(k ? SEA[k - 1] : B.ink);
  });
  // Threads of the water that climbs
  for (let i = 0; i < 4; i++) {
    const u = wrap(i / 4 + t / 4, 1);
    const x = 14 + u * 25;
    line(p, round([[x, 58], [x + 1, 46], [x + 6, 35 + y], [x + 14, 28 + y]]).slice(0, 16), 1, i % 2 ? WHITE : SEA[1]);
  }
  p.end(SEA[1]);
  // The lip, and the lava that pushes it
  cloud(p, [[54, 32 + y, 3], [49, 24 + y, 3.4], [58 - (n % 2), 37 + y, 2]], [SEA[2], WHITE, WHITE], B.ink);
  blaze(p, [[10, 60, 118, 14, 5], [22, 60, 96, 18, 5.4], [34, 60, 78, 15, 5], [45, 60, 58, 13, 4.4]], t * Math.PI * 2, [...LAVA, HOT], B.ink);
}, B.ink, true);

/** Plates of basalt between two points, with the fire that is seen in the joints. */
function basaltArm(p: RigPainter, pts: Pt[], r: number[], many: number): void {
  chain(p, pts, r, B.glass);
  p.end(B.ink);
  const deg = angle(pts[0], pts[pts.length - 1]);
  for (let i = 1; i < many; i++) {
    const t = (i / many) * (pts.length - 1);
    const k = Math.min(pts.length - 2, Math.floor(t));
    const q = lerp(pts[k], pts[k + 1], t - k);
    const w = (r[k] + (r[k + 1] - r[k]) * (t - k)) * 0.86;
    const ring: Pt[] = [along(q, deg + 90, w), along(q, deg + 26, w * 0.4), along(q, deg - 40, w * 0.4), along(q, deg - 90, w)];
    line(p, ring, 3, LAVA[1]);
    line(p, ring, 1, LAVA[2]);
  }
  p.end(LAVA[0]);
}

/** Her hand on the floor of the crater, that lets the lava and the sea out at once. */
const craterFist = drawn(3, 94, 98, (p, n) => {
  const k = [0.76, 1, 0.88][n];
  const down = [0, 3, 2][n];
  wisps(p, [[22, 52], [72, 48], [15, 66], [80, 62]], 0.1 + n * 0.12, 8);
  // The sea jumps to the sides
  blaze(p, [[19, 95, 106, 33 * k, 7], [29, 95, 112, 47 * k, 8.4], [65, 95, 68, 47 * k, 8.4], [75, 95, 74, 33 * k, 7]], n * 2.1 + 1, SEA, B.ink);
  blaze(p, [[31, 95, 108, 22 * k, 7], [41, 95, 96, 26 * k, 7], [53, 95, 84, 26 * k, 7], [63, 95, 72, 22 * k, 7]], n * 2.1, [...LAVA, HOT], B.ink);
  basaltArm(p, [[30, 7], [37, 30 + down], [45, 58 + down]], [11, 10, 12], 5);
  // The fin of the forearm
  fin(p, [[24, 16], [27, 27 + down], [33, 42 + down]], [[12, 5], [12, 23], [18, 42]], 1.6, B.fin, B.ray, B.tip, B.ink);
  // The hand: a block of rock, and five hooks
  patch(p, round([[31, 58 + down], [45, 51 + down], [60, 56 + down], [67, 70 + down], [61, 81 + down], [45, 84 + down], [29, 80 + down], [25, 68 + down]]), B.glass[0]);
  patch(p, round([[35, 59 + down], [47, 53 + down], [59, 58 + down], [64, 70 + down], [57, 76 + down], [43, 77 + down], [32, 72 + down]]), B.glass[1]);
  patch(p, round([[44, 56 + down], [52, 55 + down], [60, 62 + down], [61, 68 + down], [54, 62 + down]]), B.glass[2]);
  p.end(B.ink);
  for (const [x, y, tx, bend] of [[29, 74, 19, -5], [67, 71, 77, 6], [37, 79, 31, -3], [58, 78, 65, 4], [48, 81, 49, 1]]) {
    const from: Pt = [x, y - 4 + down];
    chain(p, [from, [x + bend, y + 5 + down * 0.6], [tx, 95]], [6, 5, 0.6], B.glass);
    p.end(B.ink);
    stroke(p, add(from, 0.6, -1), [x + bend * 0.6, y + 4 + down], 1.5, LAVA[1]);
    p.end(LAVA[0]);
  }
  for (const pts of [[[37, 64], [43, 69], [41, 74]], [[51, 58], [49, 66], [55, 71], [54, 75]]] as Pt[][]) {
    const q = pts.map((a) => add(a, 0, down));
    line(p, q, 3, LAVA[1]);
    line(p, q, 1, HOT);
  }
  p.end(LAVA[0]);
  // Pieces of the crater
  for (let i = 0; i < 6; i++) {
    const a = along([47, 90], 18 + i * 29, 30 + n * 4 + (i % 2) * 7);
    if (a[0] < 6 || a[0] > 88) continue;
    p.limb(a, along(a, i * 60 + n * 45, 3), 2.2, 0.8, i % 2 ? B.glass : EMBER);
    p.end(B.ink);
  }
}, B.ink, true);

/** She rises out of the crater: all the sea on her back, and none of it cold. */
const boilAvatar = drawn(4, 126, 116, (p, n) => {
  const t = (n / 4) * Math.PI * 2;
  const s = Math.sin(t);
  const jaw = [2, 5, 7, 4][n];
  const o = (x: number, y: number): Pt => [x, y - s * 1.2];
  // Steam that comes out of the fins, roll by roll
  const roll = (x: number, y: number, r: number, k: number): [number, number, number] => {
    const u = wrap(n / 4 + k, 1);
    return [Math.max(r + 4, x - u * 6), Math.max(r + 4, y - u * 7), r * (1 - Math.abs(u - 0.4) * 0.35)];
  };
  cloud(p, [roll(16, 40, 10, 0), roll(26, 28, 10.5, 0.5), roll(38, 20, 9, 0.25), roll(12, 58, 9, 0.75), roll(11, 76, 8, 0.3), roll(50, 15, 7, 0.6), roll(25, 44, 12, 0.1), roll(18, 62, 11, 0.4)], STEAM, FOG);
  // The sail of the back
  const roots: Pt[] = [o(47, 46), o(40, 56), o(34, 68), o(30, 82), o(28, 98)];
  const tips: Pt[] = [o(27, 22 + s), o(14, 38 - s), o(8, 57 + s), o(6, 78 - s), o(9, 100)];
  fin(p, roots, tips, 2, B.fin, B.ray, B.tip, B.ink);
  // Neck: the back of rock, and a throat where all the fire goes up
  patch(p, round([[24, 114], [27, 92], [35, 68], [46, 46], [66, 44], [80, 62], [76, 76], [74, 94], [82, 114]]), B.back[0]);
  patch(p, round([[34, 114], [36, 92], [43, 70], [52, 52], [64, 50], [70, 64], [64, 84], [66, 114]]), B.back[1]);
  p.end(B.ink);
  for (const [i, [x, y, a, r]] of [[40, 58, 146, 6], [34, 72, 158, 7], [30, 88, 166, 7]].entries()) {
    p.limb([x + 2, y], along([x, y], a, 16 - i), r, 0.6, B.glass);
    p.end(B.ink);
  }
  const throat = round([[60, 114], [57, 96], [61, 80], [68, 66], [82, 66], [80, 80], [79, 96], [88, 114]]);
  patch(p, throat, LAVA[0]);
  patch(p, round([[65, 114], [62, 96], [65, 82], [71, 69], [81, 68], [78, 82], [77, 96], [84, 114]]), LAVA[1]);
  p.end(B.ink);
  // Plates over the light, that climbs with each frame
  for (let i = 0; i < 6; i++) {
    const y = 73 + i * 8;
    const x = 61 + Math.max(0, 3 - i) * 1.8 + Math.max(0, i - 3) * 1.5;
    const lit = wrap(i + n, 4) === 0;
    patch(p, [[x, y], [x + 17, y - 2], [x + 18, y + 2], [x + 9, y + 5], [x, y + 3.4]], lit ? HOT : LAVA[2]);
    p.end(LAVA[0]);
  }
  // The scales of the neck, with fire between them
  for (const pts of [[[47, 60], [52, 70], [46, 80], [52, 92], [46, 108]], [[52, 70], [60, 72]], [[46, 80], [38, 84]], [[52, 92], [59, 95]]] as Pt[][]) {
    line(p, pts, 3, LAVA[1]);
    line(p, pts, 1, LAVA[2]);
  }
  p.end(LAVA[0]);
  // Horns of glass, the far one first
  const horn = (pts: Pt[], r: number, c: Ramp) => {
    chain(p, pts.map(([x, y]) => o(x, y)), [r, r * 0.86, r * 0.58, 0.6], c);
    for (const k of [0.3, 0.7]) {
      const q = lerp(o(...pts[0]), o(...pts[1]), k);
      const a = angle(pts[0], pts[1]);
      line(p, [along(q, a + 80, r * 0.76), along(q, a + 10, r * 0.34), along(q, a - 80, r * 0.76)], 2, LAVA[1]);
    }
    p.end(B.ink);
  };
  horn([[72, 28], [66, 16], [54, 9], [40, 9]], 5.4, dark(B.glass));
  // Lower jaw, and the inside of the mouth
  const j = (x: number, y: number, k = 1): Pt => o(x, y + jaw * k);
  patch(p, [o(56, 50), o(72, 58), o(108, 54), j(107, 66), j(84, 73), j(60, 66, 0.4)], B.ink);
  patch(p, round([o(66, 58), o(86, 59), j(98, 63), j(84, 71), j(70, 67, 0.7)]), LAVA[0]);
  patch(p, round([o(70, 60), o(84, 62), j(92, 65), j(82, 70), j(73, 66, 0.7)]), LAVA[2]);
  p.end(B.ink);
  patch(p, round([o(52, 52), j(63, 64, 0.5), j(80, 71), j(98, 68), j(110, 60), j(115, 62), j(112, 73), j(98, 80), j(78, 81), j(60, 74, 0.7), o(50, 63)]), B.back[0]);
  patch(p, round([o(54, 57), j(64, 68, 0.6), j(80, 74), j(98, 71), j(111, 64), j(110, 70), j(96, 76), j(78, 77), j(62, 71, 0.7)]), B.back[1]);
  p.end(B.ink);
  for (const [x, y, h] of [[78, 73, 8], [86, 73, 8], [94, 71, 9], [102, 68, 11], [109, 64, 17]]) p.limb(j(x, y), j(x + 1.4, y - h), 2.6, 0.5, B.shell);
  p.end(B.ink);
  // The skull: brow, muzzle and cheek in a single piece of rock
  patch(p, round([o(42, 50), o(43, 36), o(52, 25), o(66, 21), o(80, 25), o(92, 33), o(106, 36), o(117, 42), o(118, 51), o(110, 56), o(92, 57), o(76, 58), o(64, 61), o(54, 63), o(46, 59)]), B.back[0]);
  patch(p, round([o(48, 48), o(49, 37), o(57, 28), o(68, 24), o(79, 28), o(91, 36), o(105, 39), o(114, 44), o(112, 49), o(94, 50), o(78, 50), o(66, 54), o(55, 56)]), B.back[1]);
  patch(p, round([o(54, 33), o(62, 26), o(72, 25), o(82, 30), o(93, 36), o(106, 39), o(112, 43), o(102, 43), o(88, 40), o(76, 34), o(64, 31)]), B.back[2]);
  p.end(B.ink);
  // Fangs from above
  for (const [x, y, h] of [[70, 58, 6], [77, 57, 8], [84, 56, 7], [91, 56, 10], [98, 55, 7], [105, 55, 8]]) p.limb(o(x, y), o(x + 0.6, y + h), 2.5, 0.5, B.shell);
  p.end(B.ink);
  // Seams of the face, and two holes in the nose
  for (const pts of [[[52, 52], [58, 45], [54, 38], [60, 32]], [[58, 45], [65, 48], [72, 54]], [[86, 47], [92, 52], [99, 48], [106, 51]], [[72, 27], [77, 34], [85, 36]]] as Pt[][]) {
    const q = pts.map(([x, y]) => o(x, y));
    line(p, q, 3, LAVA[1]);
    line(p, q, 1, n % 2 ? HOT : LAVA[2]);
  }
  p.end(LAVA[0]);
  p.limb(o(110, 43), o(114, 45), 1.6, 1.2, flat(LAVA[2]));
  p.end(B.ink);
  // The eye, under a brow that never sleeps
  patch(p, [o(66, 38), o(74, 36), o(88, 44), o(84, 48), o(74, 48), o(68, 44)], B.ink);
  patch(p, [o(70, 40), o(84, 44.4), o(81, 46.6), o(75, 46.4)], LAVA[2]);
  patch(p, [o(74, 42), o(82, 44.6), o(78, 46)], WHITE);
  p.limb(o(64, 35), o(88, 43), 2.8, 1.8, B.glass);
  p.end(B.ink);
  horn([[58, 29], [43, 21], [27, 22], [15, 31]], 7.4, B.glass);
  horn([[50, 42], [38, 39], [28, 42], [20, 50]], 5, B.glass);
  // The fin of the cheek opens when it roars
  fin(p, [o(50, 48), o(49, 54), o(52, 60)], [o(30, 50 - jaw * 0.4), o(29, 63), o(37, 77 + jaw * 0.4)], 2, B.fin, B.ray, B.tip, B.ink);
}, B.ink);

/** The rim of a crater behind her: broken glass, lava under it, and steam in the gaps. */
const boilCrest = drawn(4, 100, 100, (p, n) => {
  const c: Pt = [50, 50];
  const turn = n * 11.25;
  for (let i = 0; i < 8; i += 2) {
    // It leaves by the gaps, and the turn bends it
    const deg = i * 45 + turn + 24;
    for (const [k, d] of [[1, 0], [0.7, 12]]) STEAM.forEach((col, j) => {
      const s = k * (1 - j * 0.25);
      tongue(p, along(c, deg + d, 34), deg - 34, (17 + (n % 2) * 2) * s, 4.6 * s, -46, col);
    });
    p.end(FOG);
  }
  for (let i = 0; i < 8; i++) {
    const deg = i * 45 + turn;
    const big = i % 2 === 0;
    const w = big ? 15 : 10;
    const top = big ? 46 : 42;
    line(p, [-1, -0.5, 0, 0.5, 1].map((k) => along(c, deg + k * w, 31)), 3, LAVA[1]);
    line(p, [-0.8, 0, 0.8].map((k) => along(c, deg + k * w, 31)), 1, LAVA[2]);
    p.end(B.ink);
    patch(p, [along(c, deg - w, 34), along(c, deg - w * 0.5, 38), along(c, deg - 2, top), along(c, deg + w * 0.4, 37), along(c, deg + w, 35)], B.glass[1]);
    patch(p, [along(c, deg - 1, 34), along(c, deg - 2, top - 2), along(c, deg + w * 0.4, 37), along(c, deg + w, 35)], B.glass[2]);
    p.end(B.ink);
  }
}, B.ink);

const BOIL_FX: FusionArt['fx'] = { edge: boilEdge, echo: tailTwin, second: steamTide, best: craterFist, avatar: boilAvatar, crest: boilCrest };

// ------------------------------------------------ Effects of the second one

const D = stormOf({ skin: '#ff6f7c', hair: '#ffa42c', primary: '#9aa6de', secondary: '#322f6b', accent: '#fff08a', metal: '#e6b255', boot: '#e23c1a', glow: '#7fecff' });
const FIRE = [...D.fire, WHITE];
const WATER: RGBA[] = [hex('#2a5fc8'), hex('#35b4f0'), hex('#9ff4ff'), WHITE];
const FANG: Ramp = [hex('#c8a898'), hex('#fff3dc'), WHITE];
const RAINDROP: Ramp = [WATER[0], WATER[1], WHITE];
const SPARK: Ramp = [D.fire[0], D.fire[1], D.fire[2]];

/** Two hands at once: the one that burns comes down, and the one that soaks goes up. */
const stormEdge = drawn(5, 72, 72, (p, n) => {
  const wide = [7, 11, 10, 7, 3.6][n];
  const [a, b] = [[118, 60], [122, 0], [112, -44], [44, -52], [-10, -56]][n];
  crescent(p, [20, 42], a, b, 36, wide, FIRE, D.ink, 1.2);
  if (n) {
    const [c, d] = [[0, 0], [-118, -60], [-120, 10], [-60, 44], [2, 54]][n];
    crescent(p, [20, 30], c, d, 36, wide * 0.9, WATER, D.ink, 0.4);
  }
  if (n < 2) return;
  // Where they meet
  const x: Pt = [55, 36];
  const r = [0, 0, 9, 12, 8][n];
  for (let i = 0; i < 8; i++) stroke(p, along(x, i * 45 + 22, r * 0.4), along(x, i * 45 + 22, r * (i % 2 ? 1 : 0.7)), n === 4 ? 1 : 1.7, i % 2 ? WATER[2] : FIRE[2]);
  p.end(D.ink);
  for (let i = 0; i < 6; i++) {
    const deg = 75 - i * 30;
    const at = along([44, 36], deg, 8 + n * 4 + (i % 2) * 3);
    if (at[0] < 66) drop(p, at, deg + 180, [0, 0, 1.6, 1.8, 1.3][n], i < 3 ? SPARK : RAINDROP, D.ink);
  }
}, D.ink);

/** A fang of the sky: it comes down burning, inside of its own drop of rain. */
const fangFall = drawn(4, 38, 54, (p, n) => {
  const t = (n / 4) * Math.PI * 2;
  blaze(p, [[11, 24, 104, 17, 5], [19, 22, 90, 21, 6.4], [27, 24, 76, 17, 5]], t, FIRE, D.ink);
  // The water goes around it, thinner at the sides
  for (const s of [-1, 1]) {
    const w = 1 + Math.sin(t + s) * 0.18;
    patch(p, round([[19 + s * 3, 50], [19 + s * 10 * w, 38], [19 + s * 13, 26], [19 + s * 12 * w, 14], [19 + s * 15, 8 + (s > 0 ? n : 3 - n)], [19 + s * 8, 20], [19 + s * 7, 33]]), WATER[1]);
    line(p, [[19 + s * 10.4, 18], [19 + s * 11, 28], [19 + s * 8, 39]], 1, WATER[2]);
  }
  p.end(D.ink);
  patch(p, round([[10, 20], [14, 16], [19, 18], [24, 16], [28, 20], [27, 31], [23, 42], [17, 51], [15, 41], [11, 31]]), FANG[0]);
  patch(p, round([[15, 20], [19, 20], [24, 18], [27, 21], [25, 31], [21, 41], [17, 49], [18, 38], [16, 29]]), FANG[1]);
  patch(p, [[21, 21], [25, 21], [23, 31], [19, 42], [20, 31]], FANG[2]);
  p.end(D.ink);
  // The root is still red
  p.limb([12, 19], [26, 19], 2.8, 2.8, D.coral);
  p.end(D.ink);
  line(p, [[13, 27], [16, 29 + (n % 2)], [15, 34]], 1, D.coral[0]);
  p.end(FANG[0]);
}, D.ink);

/** The egg that nobody warmed waits in its puddle. It has company now. */
const eggMine = drawn(4, 54, 42, (p, n) => {
  const beat = [0, 1, 2, 1][n];
  // Water seen from the side, with rings that open
  const pool = (r: number, c: RGBA, up = 0) => patch(p, round([[27 - r, 35 - up], [27 - r * 0.6, 31 - up], [27, 30 - up], [27 + r * 0.6, 31 - up], [27 + r, 35 - up], [27 + r * 0.6, 39 - up], [27, 40 - up], [27 - r * 0.6, 39 - up]]), c);
  pool(24, WATER[0]);
  pool(20, WATER[1]);
  p.end(D.ink);
  for (const k of [0, 1]) {
    const r = 12 + wrap(n * 2 + k * 4, 8);
    line(p, [[27 - r, 35], [27 - r * 0.6, 37.4], [27, 38.4], [27 + r * 0.6, 37.4], [27 + r, 35]], 1, WATER[2]);
  }
  p.end(WATER[1]);
  blaze(p, [[21, 16, 112, 10 + beat, 3.6], [27, 14, 92, 13 + beat, 4.4], [33, 16, 70, 10 + beat, 3.6]], n * 1.6, FIRE, D.ink);
  // The egg: scales of storm, and a crack where it looks out
  patch(p, round([[27, 9 - beat * 0.4], [35, 14], [39, 24], [37, 33], [27, 37], [17, 33], [15, 24], [19, 14]]), D.back[0]);
  patch(p, round([[28, 10 - beat * 0.4], [35, 15], [38, 24], [35, 31], [27, 33], [20, 29], [19, 21], [22, 13]]), D.back[1]);
  patch(p, round([[29, 11], [34, 15], [37, 22], [34, 24], [30, 17]]), D.back[2]);
  p.end(D.ink);
  for (const [x, y] of [[20, 27], [26, 30], [33, 29]]) line(p, [[x - 2.6, y - 1], [x, y + 1.4], [x + 2.6, y - 1]], 1, D.back[0]);
  p.end(D.back[1]);
  const o = 1 + beat;
  patch(p, [[14.6, 21], [19, 19 - o * 0.6], [22, 21 - o], [27, 18 - o], [31, 21 - o], [35, 19 - o * 0.6], [39, 21], [35, 22 + o * 0.5], [31, 24 + o], [27, 21 + o], [22, 24 + o], [19, 22 + o * 0.5]], D.ink);
  p.end(D.fire[1]);
  for (const x of [24.4, 30.4]) p.limb([x, 21], [x + 1.4, 21.4], 0.7 + beat * 0.45, 0.6 + beat * 0.4, flat(D.fire[2]));
  p.end(D.ink);
  // The edge of the water in front of it
  for (const s of [-1, 1]) drop(p, [27 + s * (15 + beat), 30 - beat * 1.6], 90 - s * 24, 1.5, RAINDROP, D.ink);
  line(p, [[14, 35], [20, 37], [27, 37.6], [34, 37], [40, 35]], 2, WATER[2]);
  p.end(WATER[0]);
}, D.ink, true);

/** One of the brood: a hatchling with a wing of each kind, that has never seen the ground. */
const hatchling = drawn(4, 56, 42, (p, n) => {
  const t = (n / 4) * Math.PI * 2;
  const flap = [1, 0.62, -0.62, 0.45][n];
  // Two trails that braid
  const trail = (k: number, c: RGBA[]) => c.slice(0, 3).forEach((col, i) => {
    const pts = [0, 1, 2, 3, 4].map((q): Pt => [28 - q * 5.6, 23 + Math.sin(t + q * 1.3 + k * Math.PI) * (2 + q * 1.1)]);
    chain(p, pts, [5, 4.6, 3.8, 2.6, 0.5].map((r) => r * (1 - i * 0.3)), flat(col));
    p.end(i ? c[i - 1] : D.ink);
  });
  trail(0, FIRE);
  trail(1, WATER);
  // The far wing burns
  D.fire.forEach((c, i) => {
    const s = 1 - i * 0.26;
    const w = (x: number, y: number): Pt => [30 + x * s, 19 - (i ? 1 : 0) - y * flap * s];
    patch(p, [[36, 20], w(3, 11), w(-4, 17), w(-5, 11), w(-15, 15), w(-13, 8), w(-21, 6), [26, 21]], c);
  });
  p.end(D.ink);
  p.limb([26, 24], [36, 22], 4.4, 5.6, D.back);
  p.limb([28, 27], [37, 26], 2.2, 3, D.belly);
  p.end(D.ink);
  // Head: all mouth and eyes, as the little ones are
  const bite = n % 2 ? 3 : 1.4;
  patch(p, [[36, 22], [50, 21], [48, 26 + bite], [38, 27]], D.fire[1]);
  patch(p, round([[35, 25], [42, 26 + bite * 0.6], [50, 24 + bite], [48, 28 + bite], [40, 30 + bite * 0.5], [34, 29]]), D.back[0]);
  p.end(D.ink);
  patch(p, round([[31, 22], [32, 14], [39, 10], [45, 13], [52, 17], [53, 21], [45, 23], [38, 25]]), D.back[0]);
  patch(p, round([[34, 20], [35, 14], [40, 11], [45, 14], [52, 18], [50, 20], [42, 20]]), D.back[1]);
  p.end(D.ink);
  for (const [x, y] of [[43, 22.6], [48, 21.6]]) p.limb([x, y], [x + 0.4, y + 3], 1.3, 0.4, FANG);
  p.limb([41, 15.4], [44, 17], 2, 1.4, flat(D.ink));
  p.limb([41.6, 15.6], [43.4, 16.6], 0.9, 0.7, flat(D.fire[2]));
  p.end(D.ink);
  chain(p, [[36, 13], [31, 8], [25, 7]], [2.2, 1.8, 1.4], D.coral);
  p.limb([31, 8], [30, 4.4], 1.5, 1.2, D.coral);
  p.end(D.ink);
  // And the near one is rain
  const w = (x: number, y: number): Pt => [31 + x, 23 - y * flap];
  fin(p, [[34, 23], [32, 24], [28, 25]], [w(-6, 20), w(-17, 17), w(-24, 7)], 1, D.water, D.ray, D.foam, D.ink);
}, D.ink);

/** The storm with a face: antlers of coral, a sky of fire on one side and of rain on the other. */
const stormAvatar = drawn(4, 128, 116, (p, n) => {
  const t = (n / 4) * Math.PI * 2;
  const s = Math.sin(t);
  const o = (x: number, y: number): Pt => [x, y + s * 1.1];
  // The wing of fire: tongues that go up from a bone
  blaze(p, [[22, 92, 142, 22, 8], [17, 76, 122, 26, 9], [22, 58, 112, 30, 10], [32, 46, 100, 33, 9.4], [44, 44, 82, 32, 9], [32, 76, 118, 30, 13]], t, FIRE, D.ink);
  chain(p, [[46, 94], [34, 74], [22, 50]], [5, 4, 2.4], D.bone);
  p.end(D.ink);
  p.limb([22, 50], [17, 40], 2.6, 0.6, D.coral);
  p.end(D.ink);
  // The wing of rain, open to the other side
  const root: Pt = [92, 74];
  const w = s * 1.6;
  fin(p, [root, root, root, [89, 84], [86, 94]], [[86, 24 + w], [106, 22 - w], [120, 42 + w], [122, 66 - w], [117, 88 + w]], 2, D.water, D.ray, D.foam, D.ink);
  p.limb([80, 92], root, 5, 3.4, D.bone);
  p.end(D.ink);
  for (let i = 0; i < 6; i++) {
    const x = 90 + ((i * 11) % 31);
    drop(p, [x, 84 + wrap(i * 9 + n * 6.5, 24)], 100, 1.7, RAINDROP, D.ink);
  }
  // Shoulders
  patch(p, round([[24, 114], [30, 98], [42, 88], [60, 84], [80, 88], [92, 98], [97, 114]]), D.bone[0]);
  patch(p, round([[34, 114], [38, 100], [48, 92], [62, 88], [78, 92], [88, 101], [91, 114]]), D.bone[1]);
  p.end(D.ink);
  // The neck goes back and then forward, like a wave
  const neck: Pt[] = [[60, 112], [52, 92], [49, 74], [55, 58], [66, 48]].map(([x, y], i) => add([x, y], 0, (s * 1.1 * i) / 4));
  for (const [i, q] of neck.slice(1, 4).entries()) {
    p.limb(q, along(q, 172 - i * 14, 21 - i), 6, 0.6, D.water);
    p.end(D.ink);
  }
  chain(p, soft(neck), between([19, 17, 15, 14, 13]), D.back);
  for (let i = 0; i < 10; i++) {
    // Scales, one row between the other two
    const x: Pt = [43 - i * 0.5 + (i % 2) * 7 + (i % 4 > 1 ? 3.5 : 0), 107 - Math.floor(i / 2) * 7];
    line(p, [add(x, -3, -2), add(x, 0, 1), add(x, 3, -2)], 1, D.bone[2]);
  }
  p.end(D.ink);
  chain(p, neck.map(([x, y], i) => [x + [8, 9, 8, 7, 5][i], y + [0, 2, 3, 5, 7][i]]), [11.6, 10, 8.6, 6.8, 5], flat(D.fire[0]));
  p.end(D.ink);
  // Rings of the throat: fire below, water above, and the change goes up
  for (let i = 0; i < 7; i++) {
    const k = (i / 6) * 3.4;
    const j = Math.min(3, Math.floor(k));
    const q = add(lerp(neck[j], neck[j + 1], k - j), 8, 3 + i * 0.4);
    const r = 8.6 - i * 0.6;
    const hot = i < 3 || wrap(i + n, 4) === 0;
    p.limb(add(q, -r * 0.7, -1), add(q, r * 0.76, 0), 2.2, 2.4, hot ? [D.fire[0], D.fire[1], D.fire[2]] : [WATER[0], WATER[1], WATER[2]]);
    p.end(D.ink);
  }
  // Antlers of coral, first the ones behind
  const branch = (pts: Pt[], r: number, c: Ramp) => {
    chain(p, pts.map(([x, y]) => o(x, y)), pts.map((_, i) => r * (1 - (i / pts.length) * 0.5)), c);
    p.ball(o(...pts[pts.length - 1]), r * 0.72, c);
  };
  const antler = (dx: number, dy: number, c: Ramp) => {
    const at = (x: number, y: number): Pt => [x + dx, y + dy];
    branch([at(63, 36), at(56, 26), at(54, 14), at(59, 6)], 4.4, c);
    branch([at(56, 26), at(44, 20), at(39, 9)], 3.4, c);
    branch([at(55, 18), at(63, 14)], 2.6, c);
    branch([at(45, 21), at(35, 22), at(31, 16)], 2.6, c);
    p.end(D.ink);
  };
  antler(17, 4, dark(D.coral));
  // Lower jaw
  const jaw = [2, 4, 6, 4][n];
  patch(p, [o(66, 58), o(110, 56), o(106, 64 + jaw), o(82, 70 + jaw), o(66, 66)], D.ink);
  patch(p, round([o(72, 60), o(90, 61), o(101, 62 + jaw), o(86, 67 + jaw), o(74, 65)]), D.fire[0]);
  patch(p, round([o(76, 62), o(88, 63), o(95, 64 + jaw), o(85, 67 + jaw)]), D.fire[2]);
  p.end(D.ink);
  patch(p, round([o(62, 58), o(72, 66), o(86, 68 + jaw), o(102, 64 + jaw), o(109, 64 + jaw), o(104, 72 + jaw), o(88, 76 + jaw), o(70, 73), o(60, 66)]), D.bone[0]);
  patch(p, round([o(66, 64), o(74, 69), o(87, 71 + jaw), o(102, 67 + jaw), o(103, 70 + jaw), o(88, 74 + jaw), o(72, 71)]), D.bone[1]);
  p.end(D.ink);
  for (const [x, y, h] of [[82, 68, 6], [90, 67, 7], [98, 65, 8]]) p.limb(o(x, y + jaw), o(x + 1, y - h + jaw), 2, 0.5, FANG);
  p.end(D.ink);
  // The head: long, smooth, and the color of a cloud
  patch(p, round([o(50, 52), o(52, 40), o(62, 32), o(75, 31), o(86, 38), o(98, 44), o(111, 47), o(116, 53), o(112, 59), o(98, 59), o(82, 59), o(72, 63), o(60, 64)]), D.back[0]);
  patch(p, round([o(55, 50), o(57, 41), o(65, 35), o(75, 34), o(85, 41), o(97, 47), o(111, 50), o(111, 55), o(94, 55), o(80, 54), o(70, 58), o(60, 58)]), D.back[1]);
  patch(p, round([o(61, 38), o(68, 34), o(76, 35), o(86, 42), o(98, 47), o(108, 50), o(98, 51), o(85, 48), o(76, 42), o(68, 40)]), D.back[2]);
  p.end(D.ink);
  for (const [x, y, h] of [[77, 60, 6], [84, 59, 8], [91, 58, 6], [98, 58, 9], [106, 58, 7]]) p.limb(o(x, y), o(x + 0.4, y + h), 2.1, 0.5, FANG);
  p.end(D.ink);
  p.limb(o(108, 49), o(111, 51), 1.4, 1, flat(D.ink));
  // The eye burns, and it cries rain
  patch(p, [o(74, 43), o(81, 43), o(92, 50), o(87, 53), o(79, 52), o(75, 48)], D.ink);
  patch(p, [o(77, 45), o(89, 50), o(85, 51.6), o(80, 50.4)], D.fire[2]);
  patch(p, [o(81, 47), o(87, 50), o(83, 50.6)], WHITE);
  p.end(D.fire[0]);
  p.limb(o(72, 40), o(93, 49), 2.4, 1.6, D.bone);
  p.end(D.ink);
  line(p, [o(80, 53), o(76, 57), o(70, 60)], 2, WATER[1]);
  p.end(D.back[0]);
  // The frill, and the antler of this side over it
  fin(p, [o(58, 46), o(56, 52), o(58, 58), o(63, 62)], [o(36, 41 - w), o(32, 55), o(37, 69), o(50, 79 + w)], 2, D.water, D.ray, D.foam, D.ink);
  antler(0, 0, D.coral);
  // Whiskers of coral on the chin
  for (const [x, l] of [[92, 9], [99, 7]]) chain(p, [o(x, 73 + jaw), o(x - 1 + s, 73 + l * 0.6 + jaw), o(x + 2 + s * 1.6, 73 + l + jaw)], [1.7, 1.4, 1], D.coral);
  p.end(D.ink);
}, D.ink);

/** A ring that never decides: half of it burns, half of it rains, and they chase each other. */
const stormCrest = drawn(4, 100, 100, (p, n) => {
  const c: Pt = [50, 50];
  for (let i = 0; i < 12; i++) {
    // Three of fire and three of water, twice
    const deg = i * 30 + n * 45;
    const step = i % 3;
    const hot = Math.floor(i / 3) % 2 === 0;
    if (hot) {
      const at = along(c, deg, 33 + step);
      D.fire.forEach((col, k) => {
        tongue(p, at, deg + 48, (12 + step * 1.6) * (1 - k * 0.26), 4.4 * (1 - k * 0.27), 26, col);
        p.end(k ? D.fire[k - 1] : D.ink);
      });
    } else drop(p, along(c, deg, 34 + step * 1.5), deg - 84, 2.3 + step * 0.5, RAINDROP, D.ink);
  }
}, D.ink);

const STORM_FX: FusionArt['fx'] = { edge: stormEdge, echo: fangFall, second: eggMine, best: hatchling, avatar: stormAvatar, crest: stormCrest };

export const ascua: [FusionArt, FusionArt] = [
  {
    colors: [
      { skin: '#ff6a1c', hair: '#12a5a0', primary: '#3b3560', secondary: '#150f26', accent: '#ffd24a', metal: '#4a4468', boot: '#a01c2c', glow: '#dcfbff' },
      { skin: '#1fc48a', hair: '#e0562c', primary: '#efe2d0', secondary: '#4a1a34', accent: '#d8ffb0', metal: '#7a2c48', boot: '#0f6a6a', glow: '#fff0d8' },
    ],
    aura: [['#ff6a1c', '#dcfbff'], ['#1fc48a', '#fff0d8']],
    line: ['#1c0a1e', '#3a0f24'],
    tones: BOIL,
    kit: boilKit,
    head: {
      calm: BOIL_HEAD,
      shout: {
        12: '..pPahPPPPhhaPPPPPPhahPPhahPPkkP',
        13: '..pPhPPPkkkkkkkkkkkkkkkkkkkkkkrk',
        14: '..ppPPPkkttrtttrtttrtttrtttrtttk',
        15: '...pPPPkhrtrrtrrrtrrrtrrrtrrrtk.',
        16: '...ppsSkhhrrrrrrrrrrrrrrrrrrrrk.',
        17: '....sssSkhhaahhhhaahhhhrrrrttrk.',
        18: '....sesssSkhhaaaahhtaahtahtttk..',
        19: '.....ssesssSkhhthhtthhtthttttk..',
        20: '......sssssssSkkkkkkkkkkkksskk..',
        21: '.......ssssssSssesssssesssskk...',
      },
      hurt: {
        5: '...qppPahhPPPpppPPPPPPPPpqqqq...',
        6: '...pppPhPPhPPPkkkPPPPkkkppqqqq..',
        7: '..qppPhhPppPPPPPkkkkkkPPPppppqqq',
        8: '..pppPhPppppPPPkkPPPPkkPpppppkkp',
      },
    },
    headAt: BOIL_AT,
    palette: (c) => {
      const m = boilOf(c);
      return { q: m.back[2], p: m.back[1], P: m.back[0], u: m.glass[2], h: m.lava[1], a: m.lava[2], s: m.lava[1], S: m.lava[0], e: m.lava[2], g: m.tip, G: m.lava[2], t: hex('#fff4dc'), r: mix(m.lava[0], m.ink, 0.5), k: m.ink };
    },
    face: [44, 24],
    poses: {
      stand: { hip: [-6, 0], lean: 10, tilt: -4, footN: [-14, 0], footF: [2, 0], handN: [4, 13], handF: [15, 4], wind: [7, -4] },
      // Arms of the mountain now: she tears instead of pushing
      light_c: { hip: [0, 2], lean: 36, tilt: -22, footN: [-13, 0], footF: [8, 0], handN: [-6, 11], handF: [18, 2], wind: [13, -2], arcs: [{ at: [18, 36], r: 17, from: 118, to: -48, thick: 6 }] },
      light2_c: { hip: [2, 3], lean: 44, tilt: -30, footN: [-13, 0], footF: [9, 0], handN: [18, 5], handF: [3, 7], face: 'shout', wind: [14, 0], arcs: [{ at: [18, 30], r: 20, from: 138, to: -36, thick: 7 }] },
      low_c: { ...COIL, hip: [0, 4], lean: 58, tilt: -38, handN: [-9, 7], handF: [16, 13], wind: [11, 3], arcs: [{ at: [14, 8], r: 26, from: 196, to: 350, thick: 6, flat: 0.32 }] },
      heavy_a: { hip: [-11, -2], lean: -20, tilt: -6, head: [-5, 1], footN: [-15, 0], footF: [1, 0], handN: [-12, -12], handF: [6, -16], face: 'shout', prop: 'wings', wind: [2, -9] },
      heavy_c: { hip: [2, 5], lean: 62, tilt: -34, head: [4, 1], footN: [-14, 0], footF: [10, 0], handN: [16, 12], handF: [18, 5], face: 'shout', wind: [15, -2], arcs: [{ at: [8, 28], r: 42, from: 142, to: -36, thick: 11 }, { at: [8, 28], r: 30, from: 130, to: -20, thick: 4, color: '#ff8a2a' }] },
      sweep_c: { ...COIL, hip: [-9, 3], lean: 6, tilt: -14, handN: [-13, 5], handF: [14, -6], face: 'shout', prop: 'lash', wind: [-6, 5], arcs: [floorCut(9)] },
      air_light_c: { hip: [-2, -2], lean: 46, tilt: -28, footN: [-14, 7], footF: [0, 9], handN: [-9, 6], handF: [17, 7], wind: [8, 7], arcs: [{ at: [18, 32], r: 17, from: 110, to: -56, thick: 5 }] },
      air_heavy_c: { hip: [0, -1], lean: 66, tilt: -34, footN: [-15, 9], footF: [-4, 11], handN: [15, 12], handF: [18, 6], face: 'shout', prop: 'wings', wind: [9, 10], arcs: [{ at: [8, 24], r: 36, from: 126, to: -62, thick: 10 }] },
      // The tail goes under the floor, and comes out where nobody looks
      special_c: { hip: [-10, 2], lean: -12, tilt: -6, head: [-3, 0], footN: [-15, 0], footF: [1, 0], handN: [-14, -4], handF: [13, -10], face: 'shout', wind: [-7, 7], prop: 'lash', arcs: [floorCut(11, '#ff8a2a')] },
      // Belly to the floor: it pushes the tide with all its weight
      skill_a: { hip: [-10, 0], lean: -14, tilt: -18, head: [-4, 0], footN: [-15, 0], footF: [2, 0], handN: [-14, -2], handF: [9, -8], wind: [-3, -12], prop: 'wings' },
      skill_c: { hip: [-1, 5], lean: 68, tilt: -44, head: [2, 2], footN: [-15, 0], footF: [8, 0], handN: [16, 13], handF: [18, 8], face: 'shout', wind: [15, -8] },
      // The Crater Floods: up like a column, and down with everything
      super_a: { hip: [-11, -3], lean: -24, tilt: -26, head: [-3, 1], footN: [-16, 0], footF: [2, 0], handN: [-16, -3], handF: [13, -11], face: 'shout', wind: [-4, -14], prop: 'wings' },
      super_b: { hip: [2, 5], lean: 60, tilt: -38, head: [3, 1], footN: [-16, 0], footF: [9, 0], handN: [17, 11], handF: [-2, 12], face: 'shout', prop: 'wings', wind: [14, -8], arcs: [{ at: [8, 28], r: 41, from: 146, to: -34, thick: 10 }] },
      super_c: { hip: [-5, 0], lean: 12, tilt: -30, footN: [-15, 0], footF: [6, 0], handN: [-12, 9], handF: [16, -11], face: 'shout', prop: 'wings', wind: [10, 8], arcs: [{ at: [6, 26], r: 42, from: -40, to: 100, thick: 10, color: '#ff8a2a' }] },
      super_d: { hip: [3, 7], lean: 70, tilt: -50, head: [3, 0], footN: [-17, 0], footF: [10, 0], handN: [15, 14], handF: [18, 8], face: 'shout', prop: 'wings', wind: [15, -12], arcs: [{ at: [4, 26], r: 50, from: 172, to: -26, thick: 13 }, { at: [4, 26], r: 34, from: 160, to: -10, thick: 5, color: '#ff8a2a' }] },
      sky_a: { hip: [-8, -4], lean: -10, tilt: -18, footN: [-11, 7], footF: [2, 10], handN: [-14, -9], handF: [9, -14], face: 'shout', prop: 'wings', wind: [4, -12] },
      sky_c: { hip: [-2, -2], lean: 80, tilt: -40, footN: [-18, 9], footF: [-9, 13], handN: [13, 13], handF: [18, 8], face: 'shout', wind: [9, 14], arcs: [{ at: [12, 20], r: 35, from: 126, to: -74, thick: 11 }] },
      power_b: { hip: [-9, -3], lean: -14, tilt: -40, footN: [-15, 0], footF: [3, 0], handN: [-18, -3], handF: [17, -5], face: 'shout', prop: 'wings', wind: [0, -14] },
      // It lies on its own coils, and lets the steam go
      win_b: { hip: [-7, 3], lean: 20, tilt: -30, head: [-2, 3], footN: [-14, 0], footF: [3, 0], handN: [6, 13], handF: [14, 9], prop: 'coil', wind: [4, -12] },
    },
    fx: BOIL_FX,
  },
  {
    colors: [
      { skin: '#ff6f7c', hair: '#ffa42c', primary: '#9aa6de', secondary: '#322f6b', accent: '#fff08a', metal: '#e6b255', boot: '#e23c1a', glow: '#7fecff' },
      { skin: '#ffe07a', hair: '#54d84a', primary: '#e07a4a', secondary: '#4a1c3c', accent: '#f0ff9a', metal: '#b8c0cc', boot: '#157a5a', glow: '#e2a2ff' },
    ],
    aura: [['#ff7a2c', '#7fecff'], ['#54d84a', '#e2a2ff']],
    line: ['#1a1640', '#2e0f28'],
    tones: STORM,
    kit: stormKit,
    head: {
      calm: STORM_HEAD,
      shout: {
        12: '..opppPPPPPPkkkkkkkkkkkkkkkkkkkk',
        13: '..opppPPPPkkttrtttrtttrtttrtttkk',
        14: '...oppPPPPkhrtrrtrrrtrrrtrrrtrrk',
        15: '...oppPPffPkhhrrrrrrrrrrrrrrrrk.',
        16: '...ooppPFFfPkhaahhhrrrrrrrrrtrk.',
        17: '....ooppPPPPPkhaaaahhtrrtrrtttk.',
        18: '.....oopppPPPPkkhhthhttrttrttk..',
        19: '......oopppPPPPPkkkkkkkkkkkkk...',
        20: '.......ooppPPPPooooooooooooPcc..',
        21: '........oopPPPPP..ooooooo.cc.cC.',
      },
      hurt: {
        5: '..oqppppppppppPPkkkPPPooqqo.....',
        6: '..oppppPPPppppPPPPkkkkPpqqqqqo..',
        7: '.oppppPfffPpppPPkkkkPPPppqqqqqqq',
      },
    },
    headAt: STORM_AT,
    palette: (c) => {
      const m = stormOf(c);
      return { q: m.back[2], p: m.back[1], P: m.back[0], u: m.bone[2], o: m.bone[1], O: m.bone[0], f: m.water[2], F: m.water[1], v: m.foam, g: m.fire[2], w: WHITE, a: m.fire[2], h: m.fire[1], t: hex('#fffbe8'), r: mix(m.fire[0], m.ink, 0.5), k: m.ink, c: m.coral[1], C: m.coral[2] };
    },
    face: [58, 22],
    poses: {
      stand: { hip: [-3, 0], lean: 16, tilt: -4, footN: [-15, 0], footF: [9, 0], handN: [4, 16], handF: [20, 2], wind: [8, -4] },
      // One hand burns, the other one soaks
      light_c: { hip: [4, 1], lean: 28, tilt: -10, footN: [-15, 0], footF: [16, 0], handN: [-12, 10], handF: [22, -1], wind: [13, -2], arcs: [{ at: [20, 40], r: 19, from: 120, to: -44, thick: 6, color: FLAME }] },
      light2_c: { hip: [6, 3], lean: 40, tilt: -22, footN: [-16, 0], footF: [18, 0], handN: [22, 3], handF: [2, 10], face: 'shout', wind: [13, 0], arcs: [{ at: [20, 34], r: 22, from: -70, to: 100, thick: 7, color: RAIN }] },
      low_c: { ...LOW, hip: [2, 10], lean: 50, tilt: -28, handN: [-6, 12], handF: [21, 14], wind: [10, 4], arcs: [{ at: [14, 9], r: 29, from: 196, to: 350, thick: 7, flat: 0.3, color: FLAME }] },
      heavy_a: { hip: [-8, 2], lean: -10, tilt: -8, head: [-3, 0], footN: [-16, 0], footF: [8, 2], handN: [-16, -10], handF: [2, -20], face: 'shout', prop: 'wings', wind: [3, -9] },
      heavy_c: { hip: [8, 6], lean: 50, tilt: -26, footN: [-17, 0], footF: [20, 0], handN: [21, 9], handF: [22, 2], face: 'shout', wind: [15, 0], arcs: [{ at: [12, 32], r: 39, from: 146, to: -40, thick: 10, color: FLAME }, { at: [12, 32], r: 27, from: 130, to: -24, thick: 6, color: RAIN }] },
      sweep_c: { ...LOW, hip: [-2, 11], lean: 22, tilt: -8, footN: [-16, 0], footF: [17, 0], handN: [-14, 10], handF: [18, 8], face: 'shout', wind: [-7, 8], arcs: [{ at: [4, 6], r: 50, from: 196, to: 352, thick: 9, flat: 0.22, color: RAIN }] },
      air_light_c: { hip: [2, 0], lean: 36, tilt: -18, footN: [-13, 9], footF: [5, 13], handN: [-10, 9], handF: [22, 5], prop: 'wings', wind: [7, 6], arcs: [{ at: [18, 34], r: 18, from: 110, to: -52, thick: 5, color: FLAME }] },
      air_heavy_c: { hip: [4, 0], lean: 56, tilt: -24, footN: [-16, 12], footF: [0, 14], handN: [19, 12], handF: [22, 5], face: 'shout', prop: 'wings', wind: [8, 10], arcs: [{ at: [10, 26], r: 37, from: 126, to: -62, thick: 9, color: FLAME }, { at: [10, 26], r: 26, from: 116, to: -50, thick: 5, color: RAIN }] },
      // She calls what is above
      special_a: { hip: [-8, 8], lean: 2, tilt: -30, head: [-3, 0], footN: [-17, 0], footF: [8, 0], handN: [-10, 12], handF: [12, -18], face: 'shout', prop: 'spread', wind: [3, -10] },
      special_c: { hip: [4, 3], lean: 28, tilt: -30, footN: [-18, 0], footF: [16, 0], handN: [-15, 4], handF: [22, 4], face: 'shout', prop: 'wings', wind: [12, 6], arcs: [{ at: [20, 34], r: 30, from: 120, to: -30, thick: 7, color: RAIN }] },
      // The egg is left with care, even by a mountain
      skill_c: { hip: [0, 10], lean: 44, tilt: 2, footN: [-18, 0], footF: [13, 0], handN: [15, 17], handF: [22, 13], wind: [5, -8] },
      super_a: { hip: [-7, 4], lean: 10, tilt: 14, head: [-6, 3], footN: [-18, 0], footF: [10, 0], handN: [7, 6], handF: [12, 2], wind: [3, -14] },
      super_b: { hip: [-3, 8], lean: 14, tilt: -22, footN: [-19, 0], footF: [15, 0], handN: [-18, -6], handF: [23, -4], face: 'shout', prop: 'spread', wind: [13, 8] },
      super_c: { hip: [0, 9], lean: 28, tilt: -26, head: [2, 1], footN: [-19, 0], footF: [17, 0], handN: [21, -4], handF: [-8, 4], face: 'shout', prop: 'spread', wind: [15, -6] },
      super_d: { hip: [8, 8], lean: 50, tilt: -36, head: [4, 1], footN: [-20, 0], footF: [21, 0], handN: [21, 11], handF: [22, 3], face: 'shout', prop: 'wings', wind: [16, -8], arcs: [{ at: [6, 30], r: 49, from: 186, to: -44, thick: 13, color: FLAME }, { at: [6, 30], r: 34, from: 170, to: -30, thick: 7, color: RAIN }] },
      sky_a: { hip: [-3, 0], lean: -4, tilt: -20, footN: [-10, 9], footF: [6, 14], handN: [-17, -7], handF: [11, -16], face: 'shout', prop: 'wings', wind: [4, -12] },
      sky_c: { hip: [4, -2], lean: 68, tilt: -32, footN: [-20, 14], footF: [-10, 19], handN: [15, 16], handF: [22, 8], face: 'shout', wind: [8, 13], arcs: [{ at: [16, 22], r: 36, from: 126, to: -72, thick: 10, color: FLAME }, { at: [16, 22], r: 25, from: 116, to: -60, thick: 5, color: RAIN }] },
      power_b: { hip: [-7, 8], lean: -2, tilt: -34, footN: [-17, 0], footF: [13, 0], handN: [-20, 0], handF: [22, -8], face: 'shout', prop: 'spread', wind: [1, -14] },
      // One hand open, to feel the rain
      win_b: { hip: [-7, 6], lean: 6, tilt: -24, footN: [-15, 0], footF: [10, 0], handN: [2, 15], handF: [20, -9], prop: 'spread', wind: [6, -6] },
    },
    fx: STORM_FX,
  },
];
