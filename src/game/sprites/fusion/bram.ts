// ============================================================================
// The two fusions of Bram.
// - Furnace Bull: the rust bull with the forge lit again. Coal hide, plates that
//   never cool down, a grate with fire behind it, two smokestacks on the hump,
//   and horns that go from red to white.
// - Horned Smith: the smith in tempered steel, with a helm that is the face of
//   the bull, hooves instead of boots, its hide on his back, and a hammer that
//   is a bull skull of iron.
// ============================================================================

import { TAU, wrap, type Book, type FusionArt, type FxArt, type Tones } from '../art';
import { along, dark, lerp, RAD } from '../kit';
import { hex, mix, type RGBA } from '../pixels';
import { ramp, type Bones, type FullPose, type Pose, type Pt, type Ramp, type RigPainter } from '../rig';

const flat = (c: RGBA): Ramp => [c, c, c];
const W = hex('#ffffff');

/** A point of a curve of four. */
function bend(q: Pt[], t: number): Pt {
  const [a, b, c] = [lerp(q[0], q[1], t), lerp(q[1], q[2], t), lerp(q[2], q[3], t)];
  return lerp(lerp(a, b, t), lerp(b, c, t), t);
}

// ------------------------------------------------------------- on the skeleton

/** Points that turn with a head of `w` columns, whose last row is `h`, set at `off` from the neck. */
const onHead = (w: number, h: number, off: Pt) => (b: Bones, pose: FullPose, col: number, row: number): Pt => {
  const a = (pose.spin + pose.tilt + pose.lean * 0.35) * RAD;
  const [cos, sin] = [Math.cos(a), Math.sin(a)];
  const [x, y] = [col - w, row - h];
  return [b.neck[0] + (off[0] + x * cos - y * sin) * b.zoom, b.neck[1] + (off[1] + x * sin + y * cos) * b.zoom];
};

/** Points over the torso: `up` from the hips to the neck, `fwd` towards the chest. */
function torso(b: Bones, up: number, fwd: number): Pt {
  const [dx, dy] = [b.neck[0] - b.hip[0], b.neck[1] - b.hip[1]];
  const k = b.zoom / (Math.hypot(dx, dy) || 1);
  return [b.hip[0] + (dx * up - dy * fwd) * k, b.hip[1] + (dy * up + dx * fwd) * k];
}

/** A horn along a curve: each stretch in the next color of `heat`, from the root to the tip. */
function horn(p: RigPainter, q: Pt[], z: number, r: number, heat: Ramp[]): void {
  const n = r > 3.3 ? 8 : 5;
  for (let i = 0; i < n; i++) p.limb(bend(q, i / n), bend(q, (i + 1) / n), r * (1 - (i / n) * 0.86) * z, r * (0.9 - (i / n) * 0.86) * z, heat[Math.floor((i / n) * heat.length)]);
  p.end();
}

/** A tongue of fire with its core. */
function tongue(p: RigPainter, at: Pt, deg: number, long: number, r: number, z: number, out: Ramp, core: Ramp): void {
  const mid = along(at, deg, long * 0.45 * z);
  p.limb(at, mid, r * z, r * 0.8 * z, out);
  p.limb(mid, along(mid, deg - 14, long * 0.6 * z), r * 0.8 * z, 0.4 * z, out);
  p.limb(at, along(at, deg, long * 0.42 * z), r * 0.55 * z, 0.4 * z, core);
}

/** A crack with fire in it: it has no black line, the metal around it is red. */
function crack(p: RigPainter, pts: Pt[], z: number, fire: RGBA, rim: RGBA): void {
  for (let i = 1; i < pts.length; i++) p.limb(pts[i - 1], pts[i], 0.6 * z, 0.6 * z, flat(fire));
  p.end(rim);
}

// ------------------------------------------------------------ on the drawings

/** A piece of a drawing: if a point is in it, and its color there. */
interface Bit {
  box: [x0: number, y0: number, x1: number, y1: number];
  has: (x: number, y: number) => boolean;
  tint: (x: number, y: number) => RGBA;
}
/** Bits under the same outline. */
interface Sheet {
  bits: Bit[];
  line: RGBA | null;
}

const boxOf = (pts: Pt[], m: number): Bit['box'] => [Math.min(...pts.map((q) => q[0])) - m, Math.min(...pts.map((q) => q[1])) - m, Math.max(...pts.map((q) => q[0])) + m, Math.max(...pts.map((q) => q[1])) + m];

/** A thick line, with the light of the bodies: from above and ahead. */
function bar(a: Pt, b: Pt, ra: number, rb: number, c: Ramp): Bit {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const l2 = dx * dx + dy * dy || 1e-4;
  const at = (x: number, y: number) => Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / l2));
  return {
    box: boxOf([a, b], Math.max(ra, rb)),
    has: (x, y) => {
      const t = at(x, y);
      return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t) <= ra + (rb - ra) * t;
    },
    tint: (x, y) => {
      const t = at(x, y);
      const lit = ((x - a[0] - dx * t) * 0.45 - (y - a[1] - dy * t) * 0.9) / (ra + (rb - ra) * t);
      return lit > 0.42 ? c[2] : lit < -0.34 ? c[0] : c[1];
    },
  };
}

/** A flat face with its edges cut `bevel` pixels wide, and what is drawn on it. Each row is solved once. */
function face(pts: Pt[], c: Ramp, bevel: number, ...on: Bit[]): Bit {
  const rows = new Map<number, number[]>();
  const has = (x: number, y: number): boolean => {
    let row = rows.get(y);
    if (!row) {
      row = [];
      for (let i = 0; i < pts.length; i++) {
        const [a, b] = [pts[i], pts[(i + 1) % pts.length]];
        if (a[1] > y !== b[1] > y) row.push(a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]));
      }
      rows.set(y, row);
    }
    let odd = false;
    for (const at of row) if (at > x) odd = !odd;
    return odd;
  };
  const far = Math.round(bevel);
  return {
    box: boxOf(pts, 0),
    has,
    tint: (x, y) => {
      for (let i = on.length - 1; i >= 0; i--) if (on[i].has(x, y)) return on[i].tint(x, y);
      if (!far) return c[1];
      return !has(x + bevel * 0.5, y - far) ? c[2] : !has(x - bevel * 0.5, y + far) ? c[0] : c[1];
    },
  };
}

/** Rounds the corners. */
function round(pts: Pt[]): Pt[] {
  return pts.flatMap((a, i) => {
    const b = pts[(i + 1) % pts.length];
    return [lerp(a, b, 0.25), lerp(a, b, 0.75)];
  });
}

/** A drawing made of sheets, the last one on top. Only what crosses a row is looked at. */
function art(frames: number, w: number, h: number, standing: boolean, build: (n: number) => Sheet[]): FxArt {
  const made: Sheet[][] = [];
  let [row, of, near]: [number, number, Sheet[]] = [1e9, -1, []];
  return {
    frames, w, h, standing,
    at: (n, x, y) => {
      if (y !== row || n !== of) {
        const all = (made[n] ??= build(n));
        near = all.map((s) => ({ line: s.line, bits: s.bits.filter((k) => y >= k.box[1] - 1.5 && y <= k.box[3] + 1.5) })).filter((s) => s.bits.length).reverse();
        [row, of] = [y, n];
      }
      for (const { bits, line } of near) {
        for (let i = bits.length - 1; i >= 0; i--) if (bits[i].has(x, y)) return bits[i].tint(x, y);
        if (line && bits.some((k) => x >= k.box[0] - 1.5 && x <= k.box[2] + 1.5 && (k.has(x - 1, y) || k.has(x + 1, y) || k.has(x, y - 1) || k.has(x, y + 1)))) return line;
      }
      return null;
    },
  };
}

const sheet = (line: RGBA | null, ...bits: Bit[]): Sheet => ({ line, bits });

/** A flame that stands on `at`: three colors, one inside the other. `turn` goes from 0 to 1 in the loop. */
function flame(at: Pt, w: number, h: number, lean: number, turn: number, hot: RGBA[], line: RGBA | null): Sheet {
  const s = Math.sin(turn * TAU) * w * 0.4;
  const tall = h * (1 + Math.cos(turn * TAU) * 0.08);
  const lick = (k: number, c: RGBA): Bit => {
    const [a, b] = [w * k, tall * k];
    const q = (x: number, y: number): Pt => [at[0] + x * a + (lean + s) * y * y * k, at[1] - y * b];
    return face(round([q(-0.6, -0.12), q(-1, 0.22), q(-0.5, 0.52), q(-0.35, 0.74), q(0.02, 1.08), q(0.3, 0.66), q(0.62, 0.66), q(0.98, 0.26), q(0.6, -0.12)]), flat(c), 0);
  };
  return sheet(line, lick(1, hot[2]), lick(0.7, hot[1]), lick(0.4, hot[0]));
}

/** Flames side by side that are only one fire. */
function blaze(list: Array<[at: Pt, w: number, h: number]>, turn: number, hot: RGBA[], line: RGBA | null): Sheet {
  const all = list.map(([at, w, h], i) => flame(at, w, h, 0, turn + i * 0.37, hot, null).bits);
  return sheet(line, ...[0, 1, 2].flatMap((k) => all.map((bits) => bits[k])));
}

/** The same horn, for the drawings. */
function curl(q: Pt[], r: number, heat: Ramp[], line: RGBA): Sheet {
  const n = 12;
  return sheet(line, ...Array.from({ length: n }, (_, i) => bar(bend(q, i / n), bend(q, (i + 1) / n), r * (1 - (i / n) * 0.9), r * (0.92 - (i / n) * 0.9), heat[Math.floor((i / n) * heat.length)])));
}

/** Four corners of a splinter, or of a spark, that points to `deg`. */
const chip = (at: Pt, deg: number, long: number, wide: number, c: RGBA): Bit => face([along(at, deg, long), along(at, deg + 90, wide), along(at, deg, -long), along(at, deg - 90, wide)], flat(c), 0);

const bolt = (x: number, y: number, c: Ramp): Bit => bar([x, y], [x + 0.1, y], 1.6, 1.6, c);
const vein = (pts: Pt[], r: number, c: RGBA): Bit[] => pts.slice(1).map((q, i) => bar(pts[i], q, r, r * 0.8, flat(c)));

// =============================================================== Furnace Bull

const HOT: Tones = ['#ffffff', '#ffe27a', '#ff7a1c', '#b01c2c', '#1c0f20'];
const [, SUN, FIRE, RED, SOOT] = HOT.map((c) => hex(c)) as [RGBA, RGBA, RGBA, RGBA, RGBA];
const COAL: Ramp = [hex('#251c35'), hex('#43375a'), hex('#7a6590')];
const PLATE: Ramp = [hex('#5c1226'), hex('#a32230'), hex('#e8543a')];
const IRON: Ramp = [hex('#2c2840'), hex('#565270'), hex('#9a93b0')];
const BLAZE = [W, SUN, FIRE];
const HEAT: Ramp[] = [[hex('#5c1226'), hex('#b01c2c'), hex('#e8543a')], [hex('#b01c2c'), hex('#ff5a1c'), hex('#ff9a3c')], [hex('#ff6a1c'), hex('#ffa52e'), hex('#ffe27a')], [hex('#ffb83c'), hex('#fff0b0'), W], [hex('#ffe27a'), W, W]];

const bullHead = onHead(12.5, 24, [14, 7]);

const furnaceKit: FusionArt['kit'] = (c, lead) => {
  const iron = ramp(c.secondary);
  const rim = ramp(c.accent);
  const pale = ramp(c.hair);
  const plate = ramp(c.primary);
  const deep = mix(hex(c.primary), hex('#2a0618'), 0.45);
  const [fire, sun] = [hex(c.accent), hex(c.glow)];
  const heat: Ramp[] = [plate, [plate[1], mix(plate[1], fire, 0.7), fire], [fire, mix(fire, sun, 0.5), sun], [sun, pale[1], W], [pale[1], W, W]];
  const night = ramp(c.boot);

  /** A smokestack: iron, two hot bands, and what comes out of it. */
  const stack = (p: RigPainter, b: Bones, pose: FullPose, at: Pt, long: number, ph: number, far: boolean) => {
    const z = b.zoom;
    const f = far ? dark : (r: Ramp) => r;
    const deg = b.turn(152 - pose.lean);
    const top = along(at, deg, long * z);
    const wind = 90 + Math.max(-30, Math.min(70, pose.wind[0] * 3.4));
    const sway = wind + Math.sin(ph * 1.7) * 12;
    const [out, core] = far ? [[plate[1], rim[0], rim[1]] as Ramp, flat(rim[2])] : [rim, flat(sun)];
    tongue(p, along(top, wind + 90, 1.6 * z), sway + 24, 9, 2.4, z, out, core);
    tongue(p, along(top, deg, 1 * z), sway, 13, 3.8, z, out, core);
    p.end(deep);
    p.limb(at, top, 4 * z, 3.4 * z, f(iron));
    p.end();
    for (const [k, r, tone] of [[0.98, 4.6, night], [0.6, 4, rim]] as Array<[number, number, Ramp]>) {
      const mid = along(at, deg, long * k * z);
      p.limb(along(mid, deg + 90, (r - 1.2) * z), along(mid, deg - 90, (r - 1.2) * z), 1.3 * z, 1.3 * z, f(tone));
      p.end();
    }
  };

  return {
    ...lead,
    behind: (p, b, pose, ph) => {
      stack(p, b, pose, torso(b, 20, -9), 20, ph + 2, true);
      lead.behind?.(p, b, pose, ph);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      stack(p, b, pose, torso(b, 10, -11), 22, ph, false);
      lead.over?.(p, b, pose, ph);
      // The plates of the hump do not close any more
      for (const [up, back] of [[5, -9], [11, -12], [17, -13]]) crack(p, [torso(b, up - 1, back - 3), torso(b, up + 1.4, back + 1), torso(b, up, back + 4), torso(b, up + 2.4, back + 8)], z, fire, deep);
      // The grate of the chest: the fire is taller in the middle, and the bars are black
      const at = torso(b, 8.5, 8);
      p.ball(at, 7.6 * z, iron);
      p.end();
      const r = 5.8 * z;
      for (let y = Math.floor(-r); y <= r; y++) {
        for (let x = Math.floor(-r); x <= r; x++) {
          if (x * x + y * y > r * r) continue;
          const lick = y / r + Math.abs(x / r) * 0.7 + Math.sin(x / z + ph) * 0.22;
          p.px(at[0] + x, at[1] + y, wrap(x / z + 0.8, 3.2) < 1 ? night[0] : lick > 0.55 ? W : lick > 0 ? sun : lick > -0.6 ? fire : plate[1]);
        }
      }
      p.end();
      const h = (x: number, y: number) => bullHead(b, pose, x, y);
      horn(p, [h(15, 4), h(22, 0), h(21, -13), h(34, -15)], z, 3.4, heat.map((k) => dark(k)));
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      const h = (x: number, y: number) => bullHead(b, pose, x, y);
      const open = pose.face === 'shout' ? 3.5 : 0;
      // The beard of ice is a beard of fire
      const blow = 262 - pose.wind[0] * 2.6;
      for (const [i, long] of [[0, 8], [1, 11], [2, 9], [3, 6]]) tongue(p, h(7.5 + i * 3.2, 19.4 + open), blow + i * 5, long, 2.6, z, rim, i % 2 ? pale : flat(sun));
      p.end(deep);
      // The ring, just out of the fire
      const nose = h(23.4, 14);
      for (const [a, k] of [[-20, -70], [-70, -125], [-125, -175]]) p.limb(along(along(nose, -90, 2.6 * z), a, 3 * z), along(along(nose, -90, 2.6 * z), k, 3 * z), 0.9 * z, 0.9 * z, rim);
      p.end();
      horn(p, [h(5, 2), h(-9, 2), h(-9, -18), h(17, -18)], z, 4.4, heat);
      p.limb(h(1.6, 5.4), h(1, -2.4), 1.4 * z, 1.4 * z, iron);
      p.end();
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      lead.front?.(p, b, pose);
      // Vents in the shoulder, and the vein of fire that goes down to the fist
      const s: Pt = [b.shoulderN[0] - 1 * z, b.shoulderN[1] - 4 * z];
      for (const i of [-1, 0, 1]) {
        const at = along(s, b.turn(180 - pose.lean) - 90, i * 4 * z);
        p.limb(at, along(at, b.turn(118 - pose.lean), 3.4 * z), 0.8 * z, 0.8 * z, flat(i ? fire : sun));
      }
      p.end(night[0]);
      const [e, k] = [b.elbowN, b.handN];
      const deg = Math.atan2(e[1] - k[1], k[0] - e[0]) / RAD + 90;
      crack(p, [along(lerp(e, k, 0), deg, -1.6 * z), along(lerp(e, k, 0.22), deg, 1.8 * z), along(lerp(e, k, 0.34), deg, -1.6 * z), along(lerp(e, k, 0.52), deg, 0.6 * z)], z, sun, deep);
    },
  };
};

const BULL_HEAD: FusionArt['head'] = {
  calm: [
    '.....ppppppp..............',
    '...ppnpppppppp............',
    '..ppppppppppppnp..........',
    '.pppppaapppppppppp........',
    '.ppaaayyaaaapppppppp......',
    '.PaPPPPayyaaaaapppppp.....',
    '.PPSkkkkkkkkPPyyapppppp..',
    '..SSkkgwwwwgkkPPaaappnpp.',
    '..SSSkkgwwwgkkSSPPaapppp.',
    '..SSSSkkkggkkSsslPPPaappp',
    '..PSSSSskkkkssssslllPPPppp',
    '..ppSSSSssssssssssslllkkks',
    '..pnpSSSssssssssssssskyykk',
    '..pppPSSSsssssssssssskaaks',
    '..PppppPSkkkkkkkkkkkkkkkss',
    '...PpppPkaakyykyykyykaakk.',
    '....PPpPkyykwwkwwkwwkyyk..',
    '......PPkaakyykyykyykaak..',
    '.......PPSkkkkkkkkkkkkk...',
    '........PPSSSSSSSSSSSS....',
    '..........PPSSSSSSSS......',
    '..........................',
    '..........................',
    '..........................',
    '..........................',
  ],
  shout: {
    14: '..PppppPSkkkkkkkkkkkkkkkss',
    15: '...PpppPkwkwwkwwkwwkwwkwk.',
    16: '....PPpPkakyyayyayyayyak..',
    17: '......PPkyywwwwwwwwyyak...',
    18: '......PPkywwwwwwwwwyak....',
    19: '.......PPkyywwwwwyyak.....',
    20: '.......PPkakyyayyakak.....',
    21: '........PPkwkwwkwwkS......',
    22: '.........PPkkkkkkkSS......',
    23: '..........PPSSSSSSS.......',
  },
  hurt: {
    7: '..SSkkkkkkkkkkPPaaappnpp..',
    8: '..SSSkgkkkgkkkSSPPaappppp.',
    9: '..SSSSkkggkkkSsslPPPaapppp',
    15: '...PpppPkaakakkakakkaakkk.',
  },
};

/** Both fists on the floor, and everything he has on top of them. */
const DROP: Pose = { hip: [1, 11], lean: 56, tilt: 2, head: [-5, 4], footN: [-18, 0], footF: [9, 0], handN: [17, 21], handF: [23, 17], face: 'shout', wind: [3, -14] };

const furnacePoses: Book = {
  stand: { hip: [-6, 3], lean: 30, tilt: -6, head: [-1, 1], footN: [-16, 0], footF: [8, 0], handN: [-13, 24], handF: [24, 11], wind: [5, -6] },
  // A gore with the horns, a hook from below, and an elbow like a piston
  light_c: { hip: [4, 5], lean: 42, tilt: -4, head: [-4, 1], footF: [15, 0], footN: [-16, 0], handN: [-20, 11], handF: [26, 1], wind: [14, -2], arcs: [{ at: [18, 28], r: 21, from: -40, to: 80, thick: 5 }] },
  light2_c: { hip: [4, 3], lean: 28, tilt: -22, head: [-4, 0], footF: [14, 0], footN: [-15, 0], handN: [25, -5], handF: [-2, 16], face: 'shout', wind: [9, 5], arcs: [{ at: [14, 28], r: 27, from: -70, to: 74, thick: 7 }] },
  low_c: { hip: [-1, 13], lean: 58, tilt: 4, head: [-6, 4], footN: [-17, 0], footF: [12, 0], handN: [-14, 19], handF: [25, 18], wind: [10, 4], arcs: [{ at: [13, 8], r: 28, from: 200, to: 350, thick: 7, flat: 0.32 }] },
  heavy_a: { hip: [-9, 1], lean: -2, tilt: -10, head: [-3, 1], footN: [-16, 0], footF: [6, 6], handN: [-15, -20], handF: [6, -23], face: 'shout', wind: [2, -8] },
  heavy_c: { hip: [5, 9], lean: 52, tilt: 0, head: [-7, 4], footF: [17, 0], footN: [-17, 0], handN: [24, 17], handF: [26, 10], face: 'shout', wind: [12, -8], arcs: [{ at: [6, 32], r: 40, from: 126, to: -44, thick: 13 }] },
  sweep_c: { hip: [2, 13], lean: 60, tilt: 10, head: [-7, 5], footN: [-19, 2], footF: [10, 0], handN: [25, 18], handF: [-2, 14], face: 'shout', wind: [15, 6], arcs: [{ at: [6, 6], r: 42, from: 195, to: 350, thick: 11, flat: 0.24 }] },
  air_light_c: { hip: [1, 0], lean: 46, tilt: 6, head: [-6, 3], footN: [-16, 10], footF: [-2, 12], handN: [-20, 6], handF: [25, 9], wind: [9, 8] },
  air_heavy_c: { hip: [2, 1], lean: 52, tilt: 8, head: [-7, 4], footN: [-17, 14], footF: [-6, 15], handN: [21, 17], handF: [26, 11], face: 'shout', wind: [8, 13], arcs: [{ at: [7, 25], r: 36, from: 126, to: -40, thick: 11 }] },
  // Red-Hot Horns: the head goes under, and comes out over everything
  special_a: { hip: [-6, 10], lean: 54, tilt: 26, head: [-9, 6], footN: [-19, 0], footF: [7, 0], handN: [-20, 14], handF: [8, 20], wind: [2, -8] },
  special_c: { hip: [5, 1], lean: 18, tilt: -34, head: [-2, -1], footF: [15, 0], footN: [-15, 2], handN: [-24, 5], handF: [14, 18], face: 'shout', wind: [9, 9], arcs: [{ at: [15, 34], r: 32, from: -64, to: 96, thick: 11 }] },
  special_d: { hip: [4, 0], lean: 10, tilt: -30, head: [-3, 0], footF: [14, 0], footN: [-14, 1], handN: [-22, 11], handF: [20, 12], face: 'shout', wind: [6, 6] },
  // Living Slag: he spits the slag at his feet and steps on it
  skill_a: { hip: [-5, 2], lean: 6, tilt: -26, head: [-4, 1], footN: [-16, 0], footF: [8, 9], handN: [-22, 6], handF: [22, 2], face: 'shout', wind: [3, -12] },
  skill_c: { hip: [0, 9], lean: 44, tilt: 22, head: [-9, 5], footN: [-18, 0], footF: [13, 0], handN: [-23, 4], handF: [20, 18], face: 'shout', wind: [5, -15] },
  skill_d: { hip: [-1, 7], lean: 38, tilt: 14, head: [-7, 4], footN: [-17, 0], footF: [12, 0], handN: [-20, 12], handF: [20, 17], face: 'shout', wind: [4, -13] },
  power_b: { hip: [-3, -1], lean: -6, tilt: -32, head: [-4, 1], footN: [-17, 0], footF: [14, 0], handN: [-22, -14], handF: [25, -9], face: 'shout', wind: [1, -19] },
  sky_a: { hip: [-3, -2], lean: 4, tilt: -20, head: [-3, 1], footN: [-12, 11], footF: [7, 15], handN: [-17, -17], handF: [15, -20], face: 'shout', wind: [3, -13] },
  sky_c: { ...DROP, hip: [0, 1], footN: [-18, 13], footF: [-8, 16], arcs: [{ at: [9, 24], r: 36, from: 130, to: -40, thick: 12 }], wind: [4, 17] },
  // Between Hammer and Anvil: the arms are the two walls
  super_a: { hip: [-5, 6], lean: 26, tilt: 14, head: [-8, 4], footN: [-17, 0], footF: [11, 0], handN: [2, 14], handF: [14, 10], wind: [2, -12] },
  super_b: { hip: [-2, 3], lean: 12, tilt: -20, head: [-3, 1], footN: [-18, 0], footF: [15, 0], handN: [-25, -3], handF: [26, -6], face: 'shout', wind: [3, -16] },
  super_c: { hip: [2, 7], lean: 38, tilt: 2, head: [-7, 3], footN: [-18, 0], footF: [15, 0], handN: [22, 7], handF: [25, 3], face: 'shout', wind: [9, -8], arcs: [{ at: [6, 32], r: 34, from: 190, to: 340, thick: 9, flat: 0.4 }] },
  super_d: { ...DROP, hip: [4, 10], lean: 60, tilt: 12, handN: [24, 16], handF: [26, 12], wind: [14, -10], arcs: [{ at: [8, 30], r: 42, from: 156, to: -38, thick: 14 }] },
  down: { hip: [15, 3], spin: -90, lean: 0, tilt: 16, head: [4, -14], footN: [3, -17], footF: [0, -14], handN: [14, 10], handF: [18, -6], face: 'hurt', wind: [2, -4] },
  win_b: { hip: [-5, 3], lean: 4, tilt: -32, head: [-3, 1], footN: [-16, 0], footF: [11, 0], handN: [-8, 14], handF: [12, 13], face: 'shout', wind: [2, -14] },
};

/** Where each spark of a blow goes: angle and reach. */
const SPARKS: Array<[number, number]> = [[8, 1], [38, 0.8], [66, 1.05], [102, 0.75], [140, 0.95], [176, 0.7], [214, 1], [250, 0.8], [292, 0.95], [330, 0.75]];

const furnaceFx: FusionArt['fx'] = {
  // Two horns went through: the cut is white, and what it opened melts and drips
  edge: art(5, 64, 64, false, (n) => {
    const list: Sheet[] = [];
    const seen = [0.55, 1, 1, 1, 1][n];
    const from = [0, 0, 0, 0.3, 0.62][n];
    for (const [q, r] of [[[[-24, 24], [0, 26], [20, 6], [15, -25]], 5], [[[-26, 9], [-8, 10], [3, -4], [0, -23]], 3.6]] as Array<[Pt[], number]>) {
      const fat = r * [0.8, 1.15, 1, 0.75, 0.5][n];
      const line = (k: number, c: RGBA): Bit[] =>
        Array.from({ length: 11 }, (_, i) => i / 11).filter((t) => t >= from && t < seen).map((t) => {
          const w = (u: number) => Math.max(0.5, fat * k * Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.1)));
          return bar(bend(q, t), bend(q, t + 1 / 11), w(t), w(t + 1 / 11), flat(c));
        });
      list.push(sheet(n < 4 ? RED : SOOT, ...line(1, n < 3 ? FIRE : RED), ...line(0.66, n < 3 ? SUN : FIRE), ...(n < 3 ? line(0.34, W) : [])));
      // Drops
      if (n > 0) for (const [t, k] of [[0.25, 1], [0.5, 1.5], [0.72, 1.1]]) {
        const [x, y] = bend(q, t);
        const low = y + r + (n - 1) * 2.4 * k;
        if (low < 27) list.push(sheet(SOOT, bar([x + n, low - 3], [x + n, low], 0.5, 2.2 - n * 0.3, flat(n < 3 ? SUN : FIRE))));
      }
    }
    return list;
  }),
  // Its other half: a head of soot and embers that comes from below and tosses its horns
  echo: art(5, 64, 74, true, (n) => {
    const up = [17, 6, 1, 0, -2][n];
    const back = [-1, 1, 3, 1, 0][n];
    const nod = [16, 4, -14, -16, -16][n] * RAD;
    const at = (x: number, y: number): Pt => [back - 5 + (x * Math.cos(nod) - y * Math.sin(nod)) * 1.3, 11 + up + (x * Math.sin(nod) + y * Math.cos(nod)) * 1.3];
    const hide: Ramp = n > 3 ? flat(RED) : [SOOT, hex('#3a1530'), RED];
    const hot = n > 3 ? [HEAT[0], HEAT[1]] : HEAT;
    const list: Sheet[] = [];
    if (n < 4) {
      list.push(curl([at(4, -8), at(12, -12), at(9, -22), at(18, -25)], 4.2, hot.map((k) => [k[0], k[0], k[1]] as Ramp), SOOT));
      const neck = round([at(-8, -10), at(6, -2), at(4, 12), [6, 35], [-22, 35], [-25, 24], at(-17, 4)]);
      list.push(sheet(SOOT, face(neck, hide, 3, ...vein([[-18, 30], [-12, 24], [-13, 18], [-6, 14]], 1, FIRE), ...vein([[-4, 33], [-2, 26], [2, 23]], 1, FIRE))));
      list.push(sheet(SOOT, face([at(-9, -10), at(4, -12), at(14, -3), at(22, 4), at(22, 10), at(10, 11), at(3, 14), at(-6, 9), at(-11, 0)], hide, 2, face([at(-4, -12), at(6, -12), at(18, 1), at(12, 1), at(0, -6)], flat(RED), 0), ...vein([at(9, 7), at(21, 7)], 0.9, SUN), chip(at(4, -2), -nod / RAD - 24, 3.6, 1.7, n ? W : SUN))));
    }
    list.push(curl([at(-3, -9), at(-15, -9), at(-16, -28), at(6, -26)], n > 3 ? 3 : 5.4, hot, n > 3 ? RED : SOOT));
    // Fire at the foot of it, and then only embers
    const tall = [10, 17, 15, 10, 6][n];
    list.push(blaze([[[-19, 34], 7, tall], [[-8, 34], 8, tall * 1.5], [[4, 34], 8, tall], [[15, 34], 7, tall * 1.3]], n * 0.3, n > 2 ? [FIRE, FIRE, RED] : BLAZE, SOOT));
    if (n > 2) for (let i = 0; i < 12; i++) list.push(sheet(SOOT, chip([-22 + ((i * 17) % 45), 20 - ((i * 23) % 44) - (n - 3) * 5], 90, 3.4 - (n - 3) * 0.6, 1.8, i % 2 ? SUN : FIRE)));
    return list;
  }),
  // It looks like a puddle. It has horns, and one eye open
  second: art(4, 46, 32, true, (n) => {
    const s = [0, 1.6, 3.4, 1.8][n];
    const skin: Ramp = [SOOT, hex('#4a2034'), hex('#8a3a40')];
    return [
      sheet(SOOT, face(round([[-21, 14], [-19, 9], [-8, 7], [8, 7], [19, 9], [21, 14], [12, 15], [-12, 15]]), [RED, FIRE, SUN], 2)),
      curl([[-8, 3 - s], [-13, 2 - s], [-14, -6 - s], [-7, -9 - s]], 2.4, HEAT.slice(1), SOOT),
      curl([[7, 3 - s], [12, 2 - s], [13, -6 - s], [6, -9 - s]], 2.4, HEAT.slice(1), SOOT),
      sheet(SOOT, face(round([[-15, 13], [-14, 4 - s * 0.5], [-7, -3 - s], [5, -4 - s], [13, 3 - s * 0.5], [15, 13], [0, 14]]), skin, 2,
        ...vein([[-13, 9], [-8, 5 - s], [-9, 1 - s], [-4, -2 - s]], 1.1, n % 2 ? SUN : FIRE), ...vein([[13, 8], [9, 6], [10, 1 - s]], 1.1, n % 2 ? FIRE : SUN), ...vein([[-7, 13], [-3, 10], [4, 11], [8, 14]], 1.1, FIRE),
        face(round([[-5, 3 - s], [0, -1 - s - (n % 3)], [6, 3 - s], [0, 6 - s]]), flat(SUN), 0), bar([1.5, 2 - s], [1.5, 4 - s], 1.2, 1, flat(SOOT)))),
      sheet(SOOT, bar([-18 + n, 11 - n * 1.5], [-18 + n, 11.1 - n * 1.5], 1.9 - n * 0.3, 1.9 - n * 0.3, [FIRE, SUN, W])),
    ];
  }),
  // The wall on the left: an anvil below, a hammer above, and both are hungry
  best: art(4, 50, 104, true, (n) => {
    const s = [-1, 1, 3, 1][n];
    const glow = (pts: Pt[]): Bit => face(pts, [FIRE, SUN, W], 2);
    return [
      flame([-16, -34], 6, 14, -3, n / 4, BLAZE, SOOT),
      flame([-7, -36], 5, 11, -2, n / 4 + 0.4, BLAZE, SOOT),
      // The post between them, open, with the fire going up
      sheet(SOOT, face([[-21, -20], [-6, -22], [-4, 20], [-21, 22]], IRON, 3, face([[-16, 17], [-16, -12], [-9, -14], [-9, 17]], flat(FIRE), 0, ...[0, 1, 2, 3].map((i) => chip([-12.5, 14 - ((i * 9 + n * 2.25) % 32)], 90, 4, 2.4, SUN))))),
      // Anvil
      sheet(SOOT, face([[-22, 49], [-22, 43], [-15, 39], [-14, 32], [-22, 28], [-22, 17], [6, 17], [22 + s * 0.5, 20], [12, 27], [4, 31], [3, 39], [12, 43], [13, 49]], IRON, 3,
        glow([[-23, 16], [6, 16], [24, 20], [12, 22], [-23, 22]]), ...vein([[-18, 26], [-11, 30], [-9, 38], [-4, 42], [-5, 47]], 1.2, FIRE), bolt(-17, 45.5, HEAT[2]), bolt(8, 45.5, HEAT[2]))),
      // Teeth that come up from it
      sheet(SOOT, ...[[0, 9], [8, 7]].map(([x, t]) => face([[x - 3.4, 17], [x + 1.6, 17 - t], [x + 3.4, 17]], [FIRE, SUN, W], 1.5))),
      // Hammer: its face looks to the right and leans on whoever is there
      sheet(SOOT, face([[-23, -35], [2 + s, -40], [5 + s, -12], [-21, -9]], PLATE, 3, ...vein([[-20, -30], [-14, -26], [-15, -19], [-8, -15]], 1.2, FIRE), ...vein([[-9, -36], [-7, -29], [-2, -26]], 1.2, FIRE), bolt(-18, -14, HEAT[2]), bolt(-3, -17, HEAT[2]))),
      sheet(SOOT, face([[1 + s, -44], [12 + s, -43], [16 + s, -11], [5 + s, -7]], [FIRE, SUN, W], 3)),
      sheet(SOOT, ...[-37, -27, -17].map((y, i) => face([[12.6 + s + i, y - 4], [22 + s * 0.5, y + 2], [13.4 + s + i, y + 5]], [hex('#ffb83c'), hex('#fff0b0'), W], 1.5))),
    ];
  }),
  // The furnace itself, up to the chest
  avatar: art(4, 124, 116, false, (n) => {
    const t = n / 4;
    const s = [0, 1, 2, 1][n];
    const y = (v: number) => v - s * 0.6;
    const seam = n % 2 ? SUN : FIRE;
    const pipe = (x: number, top: number, low: number, r: number, c: Ramp): Sheet[] => [
      flame([x - 2, top + 1], r, 15, -4, t + x * 0.13, BLAZE, SOOT),
      sheet(SOOT, face([[x - r + 1, top + 2], [x + r - 1, top + 2], [x + r + 3, low], [x - r + 3, low]], c, 3, face([[x - r, top + 13], [x + r + 2, top + 13], [x + r + 2, top + 16], [x - r, top + 16]], HEAT[1], 1))),
      sheet(SOOT, face([[x - r - 2, top], [x + r + 2, top], [x + r + 2, top + 5], [x - r - 2, top + 5]], c, 2)),
    ];
    return [
      ...pipe(-26, -36, 0, 7, [IRON[0], hex('#403c58'), IRON[1]]),
      curl([[20, y(-27)], [36, y(-31)], [29, y(-49)], [50, y(-51)]], 5, HEAT.map((k) => [k[0], k[0], k[1]] as Ramp), SOOT),
      // Neck and chest, that end in fire
      sheet(SOOT, face(round([[-46, 44], [-50, 14], [-36, -14], [-12, -24], [10, -12], [22, 12], [28, 34], [22, 46], [-10, 50]]), COAL, 5, ...vein([[-34, 2], [-26, -6], [-24, -14], [-16, -18]], 1.4, seam), ...vein([[14, 6], [16, 16], [23, 22], [22, 30]], 1.4, seam))),
      ...pipe(-46, -27, 12, 8, IRON),
      // The grate
      sheet(SOOT, bar([4, y(33)], [4.1, y(33)], 16.5, 16.5, IRON)),
      sheet(SOOT, bar([4, y(33)], [4.1, y(33)], 12.6, 12.6, flat(RED))),
      ...[-7, 1, 9].map((dx, i) => flame([4 + dx * 0.8, y(42)], 5.4, 17 - Math.abs(dx) * 0.4, 0, t + i * 0.33, BLAZE, null)),
      sheet(null, ...[-8, -3, 2, 7].map((dx) => bar([5 + dx, y(33 - Math.sqrt(150 - dx * dx))], [5 + dx, y(33 + Math.sqrt(150 - dx * dx))], 1.1, 1.1, [SOOT, SOOT, IRON[0]]))),
      // Shoulder: plates one over another, with vents
      ...[[-37, 38, 17], [-36, 26, 19], [-33, 12, 20]].map(([x, v, r], i) =>
        sheet(SOOT, face(round(round([[x - r, v + 9], [x - r * 0.86, v - 8], [x - 2, v - 16], [x + r * 0.8, v - 8], [x + r, v + 9], [x, v + 5]])), i % 2 ? IRON : PLATE, 4, ...(i === 2 ? [-9, -1, 7].flatMap((k) => vein([[x + k - 2, v - 1], [x + k + 2, v - 9]], 1.8, k + n * 8 - 7 === 0 ? W : SUN)) : [bolt(x - 11, v + 1, HEAT[2]), bolt(x + 11, v + 1, HEAT[2])])))),
      // Jaw, with the fire between it and the head
      flame([42, y(17)], 6, 20, 9, t + 0.2, BLAZE, SOOT),
      sheet(SOOT, face([[4, y(4)], [44, y(6)], [42, y(18 + s)], [16, y(18 + s)]], [FIRE, SUN, W], 0, face([[12, y(6)], [38, y(8)], [34, y(14)], [18, y(14)]], flat(W), 0))),
      sheet(SOOT, face([[-4, y(2)], [8, y(8)], [15, y(17 + s)], [40, y(15 + s)], [44, y(20 + s)], [38, y(27 + s)], [16, y(27 + s)], [2, y(20)]], COAL, 3, ...[18, 25, 32].map((x) => bolt(x, y(23 + s), HEAT[1]))),
        ...[19, 26, 33, 39].map((x) => face([[x - 2.6, y(17 + s)], [x, y(11 + s)], [x + 2.6, y(17 + s)]], [SUN, W, W], 1))),
      // Head
      sheet(SOOT, face([[-10, y(-8)], [-6, y(-26)], [8, y(-33)], [24, y(-27)], [38, y(-12)], [51, y(-3)], [54, y(3)], [51, y(10)], [38, y(9)], [18, y(8)], [6, y(10)], [-4, y(6)]], COAL, 4,
        // Its iron mask
        face([[-8, y(-24)], [8, y(-35)], [26, y(-28)], [40, y(-12)], [54, y(-2)], [44, y(-1)], [32, y(-5)], [22, y(-16)], [6, y(-19)], [-9, y(-14)]], PLATE, 3),
        ...vein([[-7, y(-15)], [6, y(-19)], [22, y(-16)], [32, y(-5)], [45, y(-1)]], 1.3, seam),
        ...vein([[12, y(-31)], [17, y(-26)], [26, y(-22)], [30, y(-15)]], 1, SUN),
        ...vein([[-4, y(2)], [2, y(-4)], [10, y(-3)], [15, y(3)]], 1.1, FIRE),
        face([[8, y(-14)], [25, y(-11)], [24, y(-3)], [14, y(-3)]], flat(SOOT), 0), face([[12, y(-11.5)], [24, y(-9.5)], [21, y(-4.5)], [15, y(-5.5)]], [FIRE, n === 3 ? SUN : W, W], 1),
        bar([46, y(3)], [49, y(2)], 2.8, 2.2, flat(SOOT)), bar([46.5, y(3.4)], [48, y(3)], 1.5, 1, flat(FIRE)))),
      sheet(SOOT, ...[22, 29, 36, 43, 49].map((x) => face([[x - 2.6, y(8)], [x, y(14)], [x + 2.6, y(8)]], [SUN, W, W], 1))),
      curl([[2, y(-27)], [-24, y(-26)], [-26, y(-55)], [14, y(-52)]], 8, HEAT, SOOT),
      sheet(SOOT, face([[-3, y(-35)], [5, y(-36)], [9, y(-20)], [2, y(-18)]], IRON, 2)),
      blaze([[[-41, 52], 10, 14], [[-27, 52], 12, 21], [[-12, 52], 10, 14], [[3, 52], 11, 17], [[17, 52], 9, 22], [[29, 52], 9, 13]], t, BLAZE, SOOT),
    ];
  }),
  // The mouth of a furnace: pieces of a hoop of iron, and the fire that goes round it
  crest: {
    frames: 4, w: 100, h: 100,
    at: (n, x, y) => {
      const d = Math.hypot(x, y);
      if (d < 27 || d > 48.4) return null;
      const a = wrap(Math.atan2(y, x) / TAU, 1);
      const seg = wrap(a * 6 + 0.25, 1);
      const top = -y * 0.8 + x * 0.4;
      if (d < 34) {
        if (seg > 0.86) return null;
        const side = Math.min(seg, 0.86 - seg) * d;
        if (d < 28.4 || d > 32.6 || side < 1.3) return SOOT;
        if (Math.abs(seg - 0.43) < 0.04 && Math.abs(d - 30.5) < 1.6) return SUN;
        return d > 31.4 && top > 6 ? IRON[2] : top > -12 ? IRON[1] : IRON[0];
      }
      const lick = wrap(a * 12 - n / 4 + Math.sin(d * 0.2) * 0.2 - (d - 34) * 0.035, 1);
      const tall = 34 + (wrap(Math.floor(a * 12), 2) ? 8 : 12) * Math.pow(Math.sin(lick * Math.PI), 1.6) + Math.max(0, -y) * 0.05;
      return d > tall ? null : d > tall - 1.3 ? RED : d > tall - 4 ? FIRE : d > 36.5 ? SUN : W;
    },
  },
};

const furnaceBull: FusionArt = {
  colors: [
    { skin: '#4c3f66', hair: '#fff0b0', primary: '#a8242f', secondary: '#5a5674', accent: '#ff7a1c', metal: '#ffa53a', boot: '#2a2038', glow: '#ffe27a' },
    { skin: '#3d4658', hair: '#ffe6fb', primary: '#6a2aa8', secondary: '#5c6478', accent: '#ff4fb8', metal: '#ff8ade', boot: '#20222f', glow: '#ffc4ee' },
  ],
  aura: [['#e02a1c', '#ffd25a'], ['#a02fd0', '#ffb8ee']],
  line: ['#2a0a1c', '#1c0f3a'],
  tones: HOT,
  kit: furnaceKit,
  head: BULL_HEAD,
  headAt: [14, 7],
  palette: (c) => ({ k: hex('#170d1c'), l: ramp(c.skin)[2], y: hex(c.glow) }),
  face: [48, 70],
  poses: furnacePoses,
  fx: furnaceFx,
};

// =============================================================== Horned Smith

const TEMPER: Tones = ['#ffffff', '#ffe98a', '#ff9a3c', '#7a3fd0', '#170f3a'];
const [, GOLD, EMBER, VIOLET, INK] = TEMPER.map((c) => hex(c)) as [RGBA, RGBA, RGBA, RGBA, RGBA];
const STEEL: Ramp = [hex('#3a2f86'), hex('#6a5fd0'), hex('#b0b4ff')];
const DEEP: Ramp = [hex('#1f1850'), hex('#382e7c'), hex('#6a5fd0')];
const BELL: Ramp = [hex('#8a3f3a'), hex('#d98a34'), hex('#ffdc7a')];
/** Bare iron, almost bone. */
const PALE: Ramp = [hex('#5e5688'), hex('#a9a3c4'), hex('#eeeaff')];
const SHINE = [W, GOLD, EMBER];
/** Straw, purple and blue: the colors that steel takes in the fire. */
const TINTS: Ramp[] = [DEEP, STEEL, [hex('#6a3fc0'), hex('#b05ad8'), hex('#f0a0e0')], BELL, [hex('#ffb84a'), hex('#ffe98a'), W], [GOLD, W, W]];

const smithHead = onHead(9.5, 22, [0, 4]);

/** The skull of the hammer, that bites forward when the handle is up. The horns are painted apart. */
const SKULL = [
  '....QQQqqqqQ............',
  '..QQqquuqqqqQQ..........',
  '.QqquuqqqqqqqqQQ........',
  '.QquuqqqkkkkqqqqQQ......',
  'QqquqqqkyyyykqquuqQQ....',
  'QqqqqqqkywwykqqquuqqQ...',
  'QqqqqqqqkyykqqqqqquqqQ..',
  'QqqqqqqqqkkqqqQqqqqqqqQ.',
  '.QqqaaqqqqqqqqQQqqqqkkqQ',
  '.QQqqaaaqqqqqqqqqqqqkkqQ',
  '..QQqqqaaqqQqqqqqqqqqqQ.',
  '...QQQqqkkkkkkkkkkkkQQ..',
  '.....QQQkwwkwwkwwkww....',
  '......QQkwwkwwkwwkww....',
  '........aaaaaaa.........',
  '........AAAAAAA.........',
];

const smithKit: FusionArt['kit'] = (c, lead) => {
  const steel = ramp(c.metal);
  const gold = ramp(c.accent);
  const hide = ramp(c.boot);
  const iron = ramp(c.secondary);
  const fire = ramp(c.hair);
  const sun = hex(c.glow);
  const [tail, ember] = [mix(hex(c.primary), hex(c.accent), 0.55), hex(c.accent)];
  const shin = ramp('#' + [0, 1, 2].map((i) => Math.round(mix(steel[1], hide[1], 0.3)[i]).toString(16).padStart(2, '0')).join(''));
  const tints: Ramp[] = [dark(steel), steel, [mix(steel[0], gold[0], 0.5), mix(steel[1], gold[1], 0.55), mix(steel[2], gold[2], 0.5)], gold, [gold[1], sun, W]];

  /** From the knee down he is a bull: a hock that bends back, a cuff of hair, and a hoof with a hot shoe. */
  const leg = (p: RigPainter, hip: Pt, knee: Pt, foot: Pt, z: number, down: boolean, far: boolean) => {
    const f = far ? dark : (r: Ramp) => r;
    const d = Math.hypot(foot[0] - knee[0], foot[1] - knee[1]) || 1;
    const [ux, uy] = down ? [0, 1] : [(foot[0] - knee[0]) / d, (foot[1] - knee[1]) / d];
    const at = (low: number, ahead: number): Pt => [foot[0] + (ux * low + uy * ahead) * z, foot[1] + (uy * low - ux * ahead) * z];
    p.limb(hip, knee, 5.2 * z, 4.4 * z, f(hide));
    p.end();
    const hock = at(-6.6, -2.6);
    p.limb(knee, hock, 4 * z, 3 * z, f(shin));
    p.limb(hock, at(-2.6, -0.4), 3 * z, 2.8 * z, f(shin));
    p.end();
    p.limb(at(-0.6, -0.2), at(0.2, 3), 3 * z, 3.4 * z, f(iron));
    p.end();
    p.limb(at(2, -2), at(2.2, 5.4), 0.9 * z, 0.9 * z, f(gold));
    p.end();
    for (const k of [-2.4, 0.2, 2.6]) p.limb(at(-4.6, k * 0.9), at(-0.8, k * 1.3), 2 * z, 0.5 * z, f(hide));
    p.end();
    p.ball(lerp(knee, hock, 0.06), 3.4 * z, f(steel));
    p.end();
  };

  return {
    ...lead,
    body: { ...lead.body, legs: [10, 10], legR: [0, 0, 0], arms: [9, 8.6], armR: [4.6, 3.9, 3.9], torso: 15.5, waist: 7.4, chest: 10.6, shoulder: 7.6 },
    handR: 3.9,
    bootR: 0,
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      // The tail of the bull, with fire at the end
      const sway = Math.sin(ph) * 7;
      const q: Pt[] = [torso(b, 1, -5), along(torso(b, 1, -5), b.turn(196), 10 * z), along(torso(b, 1, -5), 214 + sway - pose.wind[1] * 1.5, 17 * z)];
      // It drags on the floor when he crouches
      const low = q[2][1] + 6 * z > b.ground[1];
      if (low) q[2] = [q[2][0] - 3 * z, b.ground[1] - 3 * z];
      p.limb(q[0], q[1], 1.5 * z, 1.2 * z, hide);
      p.limb(q[1], q[2], 1.2 * z, 1 * z, hide);
      p.end();
      tongue(p, q[2], low ? 172 : 236 + sway - pose.wind[1] * 2, 8, 2.6, z, gold, flat(sun));
      p.end();
      // Its hide: a hump of long hair, that falls down his back
      const fall = 252 - pose.wind[0] * 3.2 - pose.wind[1] * 2;
      for (const [up, back, long, r] of [[1, -5, 9, 3.4], [6, -8, 12, 4.2], [11, -9, 13, 4.8], [15, -8, 13, 4.6]]) {
        const at = torso(b, up, back);
        const deg = fall - up * 2.6;
        p.limb(at, along(at, deg, long * z), r * z, 0.5 * z, up % 2 ? hide : [hide[0], hide[0], hide[1]]);
      }
      p.limb(torso(b, 3, -4), torso(b, 16, -5), 5 * z, 7 * z, hide);
      p.end();
      leg(p, b.hipF, b.kneeF, b.footF, z, pose.footF[1] < 3, true);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      leg(p, b.hipN, b.kneeN, b.footN, z, pose.footN[1] < 3, false);
      lead.over?.(p, b, pose, ph);
      // A bull does not wear one shoulder guard only: the far one has its horn
      const s: Pt = [b.shoulderF[0] + 1 * z, b.shoulderF[1] - 2 * z];
      horn(p, [s, along(s, b.turn(24), 6 * z), along(s, b.turn(48), 9 * z), along(s, b.turn(74), 13 * z)], z, 2.6, tints.map((k) => dark(k)));
      const h = (x: number, y: number) => smithHead(b, pose, x, y);
      horn(p, [h(13, 9), h(26, 9), h(27, -3), h(20, -10)], z, 3.4, tints.map((k) => dark(k)));
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      const h = (x: number, y: number) => smithHead(b, pose, x, y);
      horn(p, [h(0.4, 7.4), h(-12, 9), h(-15, -5), h(-4, -13)], z, 3.9, tints);
      p.limb(h(-0.8, 11.4), h(-1.6, 4.2), 1.2 * z, 1.2 * z, gold);
      p.end();
      // The hammer
      const a = b.turn(pose.weapon);
      const at = (up: number, ahead: number): Pt => along(along(b.handN, a, up * z), a - 90, ahead * z);
      p.limb(at(-10, 0), at(13, 0), 1.7 * z, 1.7 * z, dark(iron));
      p.end();
      for (const k of [-10, 4, 8]) p.limb(at(k, -1.2), at(k, 1.2), 1.4 * z, 1.4 * z, gold);
      p.end();
      horn(p, [at(23, 3), at(31, 2), at(34, 9), at(30, 18)], z, 2.6, tints.map((k) => dark(k)));
      p.head(SKULL, { q: iron[1], Q: iron[0], u: iron[2], a: gold[1], A: gold[0], k: hex('#120b28'), y: ember, w: sun }, at(10, 1.5), 90 - a, z);
      p.end();
      horn(p, [at(21, -5), at(27, -13), at(37, -10), at(36, 3)], z, 3.2, tints);
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      lead.front?.(p, b, pose);
      const s: Pt = [b.shoulderN[0] - 5 * z, b.shoulderN[1] - 2 * z];
      const t = (d: number, l: number) => along(s, b.turn(d - pose.lean), l * z);
      horn(p, [s, t(168, 7), t(140, 12), t(112, 14)], z, 3, tints);
      p.limb(t(255, 3), t(75, 3), 1.2 * z, 1.2 * z, gold);
      p.end();
      // What is hot runs through the joints of the armor
      crack(p, [torso(b, 12, 1.5), torso(b, 10.4, 4), torso(b, 8.6, 3), torso(b, 7, 5.4)], z, sun, tail);
      for (const i of [0, 1]) p.ball(along(b.handN, b.turn(pose.weapon) + 40 - i * 80, 3 * z), 1 * z, flat(fire[1]));
      p.end();
    },
  };
};

// The face of the bull is a plate of steel, and his beard burns below it
const HELM: FusionArt['head'] = {
  calm: [
    '........h...........',
    '.....h.hh...h.......',
    '....hh.hih.hh.......',
    '...hhihhihhih.......',
    '...hiihhiihhih......',
    '..hhMMMMMMMMhh......',
    '..MMmnnnmmmmMMM.....',
    '.MmnnnmmmmammmmM....',
    '.MmnnmmmmaaammmmM...',
    '.MnmmmmmmaaammmmM...',
    '.MMMMmmmmaaammMMM...',
    '.MkkkMMmaaaaMMkkkM..',
    '.MkywykkaaaakywykM..',
    '.MmkyyykaaaakyykmM..',
    '.MmMkkkmnaaamkkmMM..',
    '.MnmmmmmnaaammmmM...',
    '.MMnmmmnnmmmmmmMM...',
    '..MMMmnmmmmmmmmM....',
    '..HhhMmkkmmkkmMhH...',
    '..HhihMmmmmmmMhihH..',
    '..HhhihMMggMMhihhH..',
    '...HhihhhgghhhihH...',
    '....HHhihHhhihHH....',
  ],
  shout: {
    11: '.MkkkkMmaaaaMkkkkM..',
    12: '.MkwwwykaaaakwwwkM..',
    13: '.MmkywwkaaaakwykmM..',
    19: '..HhihMMMMMMMMhihH..',
    20: '..HhhikwkwwkwkihhH..',
    21: '...HhhkwwyywwkhhH...',
    22: '....HHhkkkkkkhHH....',
  },
  hurt: {
    12: '.MkkkkkkaaaakkkkkM..',
    13: '.MmkykykaaaakykymM..',
  },
};

const smithPoses: Book = {
  stand: { hip: [-1, 3], lean: 12, tilt: -4, footN: [-14, 0], footF: [12, 0], handN: [4, 11], handF: [15, 7], weapon: 26, wind: [8, -4] },
  crouch: { hip: [-2, 11], lean: 26, tilt: -6, footN: [-13, 0], footF: [12, 0], handN: [5, 11], handF: [14, 7], weapon: 30 },
  block: { hip: [-4, 4], lean: 6, tilt: 6, footN: [-14, 0], footF: [9, 0], handN: [11, 1], handF: [14, -5], weapon: 84 },
  block_low: { hip: [-3, 11], lean: 18, tilt: 8, footN: [-13, 0], footF: [11, 0], handN: [12, 3], handF: [15, -2], weapon: 84 },
  // The horns, and then the handle
  light_c: { hip: [6, 5], lean: 38, tilt: 14, footF: [16, 0], footN: [-13, 0], handN: [-9, 8], handF: [18, 4], weapon: 168, wind: [14, -2], face: 'shout', arcs: [{ at: [15, 30], r: 20, from: -46, to: 70, thick: 5 }] },
  light2_c: { hip: [7, 4], lean: 24, footF: [15, 0], footN: [-12, 0], handN: [15, 6], handF: [4, 7], weapon: 42, face: 'shout', wind: [13, 0], arcs: [{ at: [13, 26], r: 22, from: -60, to: 50, thick: 6 }] },
  low_c: { hip: [-2, 12], lean: 30, footF: [20, 3], footN: [-12, 0], handN: [-6, 10], handF: [12, 9], weapon: 160, wind: [9, 4], arcs: [{ at: [11, 7], r: 25, from: 205, to: 350, thick: 6, flat: 0.32 }] },
  heavy_a: { hip: [-6, 2], lean: -14, tilt: -8, footN: [-14, 0], footF: [8, 7], handN: [-4, -13], handF: [4, -14], weapon: 140, face: 'shout', wind: [3, -6] },
  heavy_c: { hip: [7, 7], lean: 40, tilt: -6, footF: [18, 0], footN: [-15, 0], handN: [13, 6], handF: [9, 4], weapon: -14, face: 'shout', wind: [12, -8], arcs: [{ at: [6, 28], r: 42, from: 140, to: -26, thick: 14 }] },
  sweep_a: { hip: [-5, 11], lean: 30, tilt: -10, footN: [-14, 0], footF: [10, 0], handN: [-5, 6], handF: [2, 8], weapon: 172, wind: [-3, 3] },
  sweep_c: { hip: [3, 12], lean: 40, tilt: -14, footN: [-16, 0], footF: [14, 0], handN: [16, 5], handF: [11, 6], weapon: 6, face: 'shout', wind: [14, 5], arcs: [{ at: [3, 7], r: 46, from: 195, to: 352, thick: 11, flat: 0.24 }] },
  air_light_c: { hip: [2, -1], lean: 34, tilt: 16, footN: [-11, 9], footF: [4, 12], handN: [-8, 6], handF: [17, 7], weapon: 165, wind: [8, 7] },
  air_heavy_a: { hip: [-1, -2], lean: -16, tilt: -8, footN: [-9, 9], footF: [7, 13], handN: [-8, -13], handF: [0, -14], weapon: 150, face: 'shout', wind: [3, -6] },
  air_heavy_c: { hip: [3, 0], lean: 44, footN: [-14, 13], footF: [-1, 15], handN: [15, 10], handF: [11, 7], weapon: -44, face: 'shout', wind: [7, 13], arcs: [{ at: [6, 25], r: 40, from: 124, to: -48, thick: 13 }] },
  // Molten Stampede: the hammer comes from behind, along the floor, and the metal goes on
  special_a: { hip: [-6, 6], lean: 6, tilt: 4, footN: [-16, 0], footF: [8, 0], handN: [-4, 9], handF: [2, 9], weapon: 200, wind: [-2, -6] },
  special_c: { hip: [9, 4], lean: 16, tilt: -12, footF: [18, 0], footN: [-14, 1], handN: [17, -4], handF: [13, -1], weapon: 34, face: 'shout', wind: [15, 4], arcs: [{ at: [7, 27], r: 38, from: -38, to: 74, thick: 14 }] },
  special_d: { hip: [7, 3], lean: 4, tilt: -14, footF: [16, 0], footN: [-13, 0], handN: [11, -11], handF: [8, -8], weapon: 74, face: 'shout', wind: [10, 8] },
  // Nails and Horns: he throws them up, and hits them all at once
  skill_a: { hip: [-4, 3], lean: -10, tilt: -14, footN: [-14, 0], footF: [9, 0], handN: [-7, -2], handF: [13, -15], weapon: 156, wind: [2, -8] },
  skill_c: { hip: [9, 6], lean: 32, tilt: -8, footF: [19, 0], footN: [-15, 0], handN: [17, 0], handF: [-6, 9], weapon: 62, face: 'shout', wind: [16, -1], arcs: [{ at: [9, 28], r: 36, from: 168, to: 20, thick: 11 }, { at: [9, 28], r: 27, from: 150, to: 20, thick: 5 }] },
  power_b: { hip: [0, -1], lean: -12, tilt: -18, footN: [-15, 0], footF: [14, 0], handN: [-12, -7], handF: [16, -5], weapon: 128, face: 'shout', wind: [2, -18] },
  sky_a: { hip: [0, -4], lean: -20, tilt: -10, footN: [-9, 12], footF: [8, 16], handN: [-6, -15], handF: [2, -15], weapon: 128, face: 'shout', wind: [3, -12] },
  sky_c: { hip: [1, -2], lean: 46, tilt: 6, footN: [-13, 14], footF: [-3, 17], handN: [14, 8], handF: [10, 7], weapon: -50, face: 'shout', wind: [3, 17], arcs: [{ at: [5, 28], r: 40, from: 134, to: -40, thick: 13 }] },
  // The Bull Inside the Bell: he strikes the floor like a bell, and what is inside answers
  super_a: { hip: [-3, 7], lean: 26, tilt: 18, footN: [-15, 0], footF: [11, 0], handN: [7, 9], handF: [10, 8], weapon: 44, wind: [2, -14] },
  super_b: { hip: [6, 11], lean: 46, tilt: -4, footF: [18, 0], footN: [-16, 0], handN: [14, 5], handF: [10, 5], weapon: -4, face: 'shout', wind: [5, -17], arcs: [{ at: [4, 30], r: 44, from: 146, to: -36, thick: 17 }] },
  super_c: { hip: [-3, 0], lean: -14, tilt: -20, footN: [-14, 0], footF: [9, 9], handN: [-7, -10], handF: [2, -12], weapon: 146, face: 'shout', wind: [3, -17] },
  super_d: { hip: [1, 3], lean: 16, tilt: -22, footF: [15, 0], footN: [-17, 0], handN: [13, -5], handF: [15, -8], weapon: -80, face: 'shout', wind: [3, -18], arcs: [{ at: [10, 7], r: 46, from: 190, to: 352, thick: 13, flat: 0.26 }] },
  down: { hip: [2, 5], spin: -90, lean: 0, tilt: 4, head: [2, -2], footN: [3, -13], footF: [-1, -10], handN: [6, 8], handF: [9, 9], face: 'hurt', wind: [2, 6], weapon: -40 },
  win_a: { hip: [-1, 1], lean: 2, tilt: 10, footN: [-13, 0], footF: [12, 0], handN: [6, 6], handF: [10, 9], weapon: 48, wind: [6, -8] },
  // He shows the skull to whoever is left
  win_b: { hip: [0, 0], lean: -6, tilt: -16, footN: [-12, 0], footF: [12, 0], handN: [12, 3], handF: [15, -9], weapon: 62, face: 'shout', wind: [6, -10] },
};

const smithFx: FusionArt['fx'] = {
  // A hammer on hot iron: a star that opens, and the splinters that jump from it
  edge: art(5, 66, 66, false, (n) => {
    const list: Sheet[] = [];
    const [near, far, wide] = [[2, 19, 4.4], [5, 28, 4.4], [12, 30, 3.4], [19, 30.5, 2.4], [24, 31, 1.6]][n];
    SPARKS.forEach(([deg, k], i) => {
      const reach = k > 0.9 ? 1 : 0.76;
      const [mid, half] = [((far + near) / 2) * reach, ((far - near) / 2) * reach];
      const at = along([0, 0], deg + n * 1.5, mid);
      list.push(sheet(n < 3 ? INK : VIOLET, chip(at, deg, half, wide * (reach < 1 ? 0.7 : 1), n < 3 ? EMBER : VIOLET), chip(at, deg, half * 0.8, wide * 0.55, n < 3 ? (reach < 1 ? GOLD : W) : EMBER)));
      // A crumb of iron that turns
      if (n > 0 && i % 2) list.push(sheet(INK, chip(along([0, 0], deg + 19, 9 + n * 4.4), deg + n * 50, 3.2 - n * 0.4, 1.7, n < 3 ? TINTS[2][2] : VIOLET)));
    });
    if (n < 2) list.push(sheet(INK, ...[0, 45, 90, 135].map((deg) => chip([0, 0], deg, n ? 7 : 11, n ? 2.4 : 4.4, GOLD)), ...[0, 90].map((deg) => chip([0, 0], deg, n ? 5 : 9, n ? 1.6 : 3, W))));
    return list;
  }),
  // A wave of metal with a bull in front, and the horns of all those that come behind
  echo: art(4, 66, 64, true, (n) => {
    const s = [0, -1.6, -3, -1.4][n];
    const run = n * 3;
    const lava: Ramp = [hex('#c2442e'), EMBER, GOLD];
    const old: Ramp = [hex('#7a2350'), hex('#b83c34'), hex('#ff9a3c')];
    const tip = TINTS.slice(2);
    const at = (a: number, b: number): Pt => [10 + a * 1.15 - s * 0.4, 9 + s + b * 1.15];
    const pair = (x: number, y: number, k: number): Sheet[] => [curl([[x + 4 * k, y], [x + 11 * k, y - 1], [x + 11 * k, y - 9 * k], [x + 6 * k, y - 14 * k]], 2.6 * k, tip, INK), curl([[x - 3 * k, y], [x - 11 * k, y - 1], [x - 12 * k, y - 10 * k], [x - 5 * k, y - 15 * k]], 3 * k, tip, INK)];
    return [
      // The ones that come behind, still melted
      ...pair(-13, -5 - s * 0.6, 0.9),
      sheet(INK, face(round([[-28, 31], [-28, 16], [-24, 2 - s], [-17, -7 - s * 0.6], [-9, -8 - s * 0.6], [-3, -1 - s * 0.6], [2, 12], [6, 31]]), old, 3, ...[[-18, -2], [-10, -2]].map(([x, y], i) => chip([x, y - s * 0.6], i ? 24 : -24, 3, 1.5, GOLD)), ...vein([[-25, 26], [-23, 14], [-18, 8]], 1.3, EMBER), ...vein([[-10, 6], [-7, 14], [-9, 22]], 1.3, EMBER))),
      // The first
      curl([at(2, -6), at(10, -7), at(10, -16), at(17, -19)], 3, tip.map((k) => [k[0], k[0], k[1]] as Ramp), INK),
      sheet(INK, face([at(-18, 20), at(-17, 4), at(-10, -6), at(-3, -10), at(5, -8), at(11, -1), at(15, 4), at(14, 9), at(8, 9), at(2, 9), at(-1, 14), at(-2, 20)], lava, 3,
        face([at(-6, -11), at(5, -10), at(16, 3), at(11, 3), at(3, -4)], [GOLD, GOLD, W], 1), face([at(-1, -4.4), at(8, 0), at(6.4, 3.4), at(0.6, 1)], flat(INK), 0), chip(at(4, 0), -26, 3, 1.3, W), bar(at(12, 5), at(12.4, 5), 1.2, 1.2, flat(INK)), ...vein([at(5, 6.8), at(14, 7)], 0.8, INK), ...vein([at(-13, 14), at(-12, 5), at(-7, -1)], 1.3, GOLD))),
      curl([at(-3, -8), at(-15, -8), at(-15, -23), at(3, -22)], 4, tip, INK),
      // Its hooves in turns
      ...[0, 1].map((i) => {
        const a = ((n + i * 2) / 4) * TAU;
        const foot: Pt = [15 + Math.cos(a) * 6, 23 + Math.sin(a) * 4];
        return sheet(INK, bar([5 - i * 3, 21], foot, 3, 2.2, i ? old : lava), bar(foot, [foot[0] + 2, foot[1] + 1.4], 2.6, 2.4, PALE));
      }),
      // And what runs under all of them
      sheet(INK, face(round([[-28, 31], [-28, 24], ...[0, 1, 2, 3].flatMap((i): Pt[] => [[-25 + i * 12 + run, 20 + (i % 2) * 2], [-19 + i * 12 + run, 25]]), [28, 26], [28, 31]]), lava, 2, ...[0, 1, 2].map((i) => bar([-22 + ((i * 16 + run * 1.34) % 44), 28.6], [-16 + ((i * 16 + run * 1.34) % 44), 28.6], 1.1, 1.1, flat(W))))),
      sheet(INK, chip([-20 + n * 2, -18 + n * 3], 50, 2.8, 1.6, GOLD), chip([24, 2 - n * 4], 70, 2.8, 1.6, W)),
    ];
  }),
  // Half a nail, half a horn
  second: art(4, 42, 28, false, (n) => {
    const s = [0, 1.4, 0, -1.4][n];
    return [
      sheet(INK, ...[-1, 0, 1].map((i) => chip([-12 + Math.abs(i) * 1.6 - ((n + i + 4) % 2) * 1.4, i * 4.6 - s * 0.5], i * 8, i ? 4.4 : 5.6, 2.3, i ? EMBER : GOLD))),
      curl([[-9, 1], [0, 8 + s * 0.4], [9, 5], [17, -5 + s * 0.5]], 5, [DEEP, STEEL, TINTS[2], BELL, TINTS[4], TINTS[5]], INK),
      sheet(INK, face([[-12, -6.5], [-8, -8], [-5.4, 7.4], [-9.4, 9]], BELL, 1.4), bar([-8.8, n * 2.4 - 3.6], [-8.7, n * 2.4 - 3.5], 1.1, 1.1, flat(W))),
    ];
  }),
  // The hoof of what lives in the bell, when it comes down
  best: art(3, 80, 96, true, (n) => {
    const s = [3, 0, 1][n];
    const jump = [0, 5, 9][n];
    const y = (v: number) => v + (v < 30 ? s : 0);
    return [
      // The floor that breaks and stands up around it
      ...[-1, 1].flatMap((k) => [[30, 21], [23, 13]].map(([x, h], i) => sheet(INK, face([[k * (x - 7), 46], [k * (x + 2 + jump * 0.3), 46 - h * [0.5, 1, 0.85][n]], [k * (x + 7), 46]], i ? PALE : STEEL, 2)))),
      // The leg comes down out of its own fire
      sheet(INK, face([[-21, y(-33)], [-1, y(-36)], [5, y(-18)], [10, 5], [-10, 6], [-14, y(-14)]], DEEP, 4, ...vein([[-13, y(-33)], [-9, y(-24)], [-12, y(-17)], [-6, y(-8)]], 1.4, n % 2 ? W : GOLD), ...vein([[-4, y(-30)], [-3, y(-20)], [2, y(-12)]], 1.2, EMBER))),
      blaze([[[-18, y(-29)], 6, 12], [[-10, y(-30)], 8, 15], [[-2, y(-31)], 6, 12]], n / 3, SHINE, INK),
      // The hoof: two toes, each with its shoe just out of the fire
      sheet(INK, face([[-9, 18], [9, 18], [8, 44], [-8, 44]], flat(hex('#2c1430')), 0)),
      ...[-1, 1].map((k) => sheet(INK, face(round([[k * 0.6, 15], [k * 14, 15], [k * 23, 25], [k * 29, 38], [k * 28, 47], [k * 5, 47], [k * 3.2, 37], [k * 1.6, 26]]), PALE, 5, face([[-30, 40], [30, 40], [30, 48], [-30, 48]], [EMBER, GOLD, W], 1), ...[12, 20].map((x) => bar([k * x, 43], [k * x + 0.1, 43], 1.2, 1.2, flat(BELL[0]))), ...vein([[k * 13, 27], [k * 17, 37]], 0.9, PALE[0])))),
      // Hair, and over it the rim of a bell for a bracelet
      sheet(INK, ...[-14, -7, 0, 7, 14].map((x, i) => face([[x - 5.4, 9], [x + 5.4, 9], [x * 1.2, 24 + (i % 2) * 6]], [hex('#3a1430'), hex('#6a2c40'), hex('#a8545a')], 2))),
      sheet(INK, face(round([[-11, y(-12)], [11, y(-12)], [13, y(-2)], [21, 8], [21, 13], [-21, 13], [-21, 8], [-13, y(-2)]]), BELL, 3, ...vein([[-20, 8], [20, 8]], 1.1, BELL[0]), ...[-8, 0, 8].map((x) => chip([x, y(-3)], 90, 4, 2.4, x ? BELL[0] : W)))),
      // What jumps
      sheet(INK, ...[0, 1, 2, 3, 4, 5].map((i) => chip([(i % 2 ? 1 : -1) * (25 + (i >> 1) * 3 + jump * 0.5), 22 - (i >> 1) * 13 - jump], 50 + i * 40, 3.6 - n * 0.5, 2.1, i % 3 ? GOLD : W))),
    ];
  }),
  // A bell with the shoulders of a smith. Something in it wants out
  avatar: art(4, 124, 116, false, (n) => {
    const t = n / 4;
    const s = [0, 1, 2, 1][n];
    const y = (v: number) => v - s * 0.6;
    const hum = [0, 0.7, 0, -0.7][n];
    const wake = n === 1 || n === 2;
    const hair = hex('#40265a');
    const pelt: Ramp = [hex('#1f1038'), hair, hex('#6a4a80')];
    const tuft = (x: number, v: number, dx: number, dv: number, w: number): Bit => face([[x - w, v], [x + w, v + 1], [x + dx, v + dv]], pelt, 2);
    return [
      // The hammer over his shoulder: the skull looks back
      sheet(INK, bar([-26, 30], [-47, y(-26)], 3.2, 3.2, [hex('#1f1038'), hex('#5a3a4a'), hex('#a8705a')])),
      curl([[-40, y(-39)], [-28, y(-38)], [-26, y(-46)], [-34, y(-53)]], 3.4, TINTS.map((k) => [k[0], k[0], k[1]] as Ramp), INK),
      sheet(INK, ...[-55, -51, -47, -43].map((x, i) => face([[x - 2, y(-19 + i * 0.5)], [x + 2, y(-19 + i * 0.5)], [x + 0.6, y(-13 + i * 0.5)]], [PALE[1], PALE[2], W], 1))),
      sheet(INK, face([[-33, y(-33)], [-38, y(-41)], [-47, y(-42)], [-53, y(-34)], [-60, y(-25)], [-59, y(-19)], [-41, y(-17)], [-34, y(-23)]], PALE, 3, face([[-52, y(-32)], [-43, y(-36)], [-43, y(-29)], [-49, y(-28)]], flat(INK), 0), chip([-47, y(-31.4)], 24, 2.8, 1.7, wake ? W : EMBER), bar([-57, y(-23)], [-56.6, y(-23)], 1.4, 1.4, flat(INK)), ...vein([[-40, y(-27)], [-36, y(-24)]], 0.8, PALE[0]))),
      curl([[-44, y(-40)], [-59, y(-42)], [-60, y(-52)], [-50, y(-54)]], 3.6, TINTS, INK),
      // Hide of the bull on his back
      sheet(INK, ...[[-34, -4, -14, 18, 8], [-38, 8, -14, 20, 8], [-42, 22, -12, 18, 8], [-24, -12, -16, 12, 8]].map(([x, v, dx, dv, w]) => tuft(x, y(v), dx, dv, w)), face(round([[-44, 40], [-44, 6], [-30, y(-16)], [-6, y(-20)], [20, y(-12)], [34, 8], [30, 40]]), pelt, 4)),
      // Far shoulder, with a horn
      curl([[40, y(2)], [52, y(1)], [56, y(-10)], [53, y(-20)]], 5, TINTS.map((k) => [k[0], k[0], k[1]] as Ramp), INK),
      sheet(INK, bar([35, y(6)], [38, y(10)], 12, 11, DEEP)),
      // The bell
      sheet(INK, face(round([[-26, y(-6)], [28, y(-6)], [33, 12], [37, 30], [50, 45], [50, 50], [-46, 50], [-46, 45], [-34, 30], [-31, 12]].map(([a, b]): Pt => [a + hum, b])), BELL, 5,
        ...vein([[-40, 39], [46, 39]], 1.4, BELL[0]), ...vein([[-44, 43], [50, 43]], 1.4, BELL[0]), ...vein([[-30, 3], [31, 3]], 1.4, BELL[0]),
        ...vein([[-34, 34], [40, 34]], 0.8, BELL[0]),
        // It cracked long ago. Inside there is fire, and something that looks at you
        face([[-12, 3], [2, 6], [8, 1], [12, 8], [28, 6], [24, 15], [32, 22], [24, 27], [27, 38], [14, 36], [7, 42], [1, 36], [-14, 38], [-10, 28], [-18, 22], [-9, 15]], flat(INK), 0),
        face([[-8, 6], [2, 9], [8, 5], [11, 11], [23, 9], [20, 16], [27, 22], [20, 26], [22, 35], [13, 33], [7, 38], [2, 33], [-10, 35], [-6, 27], [-13, 22], [-5, 16]], [EMBER, wake ? hex('#c0409a') : VIOLET, EMBER], 1.5),
        face([[-6, 11], [-3, 18], [3, 16], [11, 16], [17, 18], [20, 11], [21, 19], [16, 23], [13, 32], [10, 35], [4, 35], [1, 32], [-2, 23], [-7, 19]], [INK, INK, hex('#3a1c70')], 2,
          chip([2.6, 22.4], -26, 4, 2, wake ? W : GOLD), chip([11.6, 22.4], 26, 4, 2, wake ? W : GOLD), bar([5.2, 31], [5.3, 31], 1.2, 1.2, flat(EMBER)), bar([9, 31], [9.1, 31], 1.2, 1.2, flat(EMBER)))),
        ...vein([[12, 8], [16, 0], [14, -4]], 1, INK), ...vein([[7, 41], [4, 45], [8, 50]], 1, INK)),
      // Near shoulder: three plates and a horn
      curl([[-38, y(0)], [-54, y(0)], [-57, y(-9)], [-52, y(-16)]], 5, TINTS, INK),
      ...[[-31, 22, 13], [-32, 13, 15], [-31, 3, 16]].map(([x, v, r], i) => sheet(INK, face(round([[x - r, y(v + 7)], [x - r * 0.8, y(v - 7)], [x, y(v - 12)], [x + r * 0.8, y(v - 7)], [x + r, y(v + 7)], [x, y(v + 3)]]), i === 1 ? BELL : STEEL, 4, ...(i === 2 ? [bolt(x - 9, y(v), TINTS[4]), bolt(x, y(v - 3), TINTS[4]), bolt(x + 9, y(v), TINTS[4])] : [])))),
      // The beard, and the fire of the crest
      blaze([[[0, y(-34)], 6, 14], [[8, y(-37)], 7, 17], [[17, y(-35)], 6, 13]], t, SHINE, INK),
      sheet(INK, ...[[-6, 14], [3, 20], [13, 22], [22, 16]].map(([x, l], i) => face(round([[x - 6, y(-9)], [x + 6, y(-9)], [x + 4, y(-3)], [x - 2 + Math.sin((t + i * 0.3) * TAU) * 1.6, y(-6 + l)], [x - 5, y(-1)]]), [EMBER, GOLD, W], 2))),
      curl([[20, y(-27)], [40, y(-27)], [44, y(-44)], [34, y(-54)]], 6, TINTS.map((k) => [k[0], k[0], k[1]] as Ramp), INK),
      // The helm: a long face of steel, with gold down the middle
      sheet(INK, face([[-9, y(-20)], [-7, y(-33)], [2, y(-39)], [14, y(-39)], [23, y(-33)], [27, y(-22)], [24, y(-10)], [20, y(-3)], [18, y(3)], [6, y(3)], [2, y(-4)], [-7, y(-8)]], STEEL, 4,
        face([[7, y(-41)], [15, y(-41)], [16, y(-22)], [18, y(-6)], [8, y(-6)], [9, y(-22)]], BELL, 2),
        face([[-6, y(-24)], [8, y(-19)], [7, y(-12)], [-3, y(-15)]], flat(INK), 0), face([[-3, y(-21.5)], [6.5, y(-18)], [5, y(-14)], [-1, y(-16)]], flat(wake ? W : GOLD), 0),
        face([[27, y(-24)], [17, y(-19)], [18, y(-12)], [25, y(-15)]], flat(INK), 0), face([[25, y(-21.5)], [18.6, y(-18)], [19.6, y(-14)], [24, y(-16)]], flat(wake ? W : GOLD), 0),
        ...[8.4, 15.6].map((x) => bar([x, y(-1)], [x + 0.1, y(-1)], 1.7, 1.7, flat(INK))), ...[-4, 22].map((x) => bolt(x, y(-28), TINTS[4])))),
      sheet(INK, ...[[-150, -90], [-90, -30]].map(([a, b]) => bar(along([12, y(4)], a, 4.6), along([12, y(4)], b, 4.6), 1.3, 1.3, TINTS[4]))),
      curl([[-7, y(-30)], [-26, y(-28)], [-31, y(-46)], [-14, y(-54)]], 6.6, TINTS, INK),
      sheet(INK, face([[-13, y(-38)], [-8, y(-38)], [-7, y(-22)], [-12, y(-21)]], BELL, 1.6)),
    ];
  }),
  // Two horns that almost close a ring, and the nails that wait between them
  crest: art(4, 100, 100, false, (n) => [
    ...[-1, 1].map((k) => curl([[k * 12, 42], [k * 50, 38], [k * 56, -18], [k * 18, -43]], 6.4, TINTS, INK)),
    ...[0, 1, 2, 3, 4].map((i) => {
      const deg = 90 + (i - 2) * 31;
      const far = 30 + Math.sin((n / 4 + i * 0.23) * TAU) * 2.4;
      const at = along([0, 2], deg, far);
      const p = (d: number, w: number) => along(along(at, deg, d), deg + 90, w);
      return sheet(INK, face([p(-8, 0), p(4, 1.9), p(4, -1.9)], [EMBER, GOLD, W], 1), face([p(4, 4), p(6.4, 4), p(6.4, -4), p(4, -4)], BELL, 1));
    }),
    sheet(INK, ...[-1, 1].map((k) => face([[k * 7, 36], [k * 15, 35], [k * 16, 47], [k * 8, 47]], BELL, 1.6)), chip([0, 42], 90, 5 + (n % 2) * 1.4, 3, GOLD), chip([0, 42], 90, 3, 1.4, W)),
  ]),
};

const hornedSmith: FusionArt = {
  colors: [
    { skin: '#8a5a86', hair: '#ffd98a', primary: '#5a2368', secondary: '#a9a3c4', accent: '#ffab38', metal: '#6f64d8', boot: '#6a2c40', glow: '#fff0a8' },
    { skin: '#7a5a50', hair: '#c8ffe8', primary: '#7c2038', secondary: '#a8b4a8', accent: '#f09a5c', metal: '#2f9c96', boot: '#4e3430', glow: '#b0ffe4' },
  ],
  aura: [['#7a3fe0', '#ffd670'], ['#1fa890', '#ffd0a8']],
  line: ['#1c1048', '#0a2f38'],
  tones: TEMPER,
  kit: smithKit,
  head: HELM,
  headAt: [0, 4],
  palette: (c) => ({ k: hex('#120b28'), y: hex(c.glow), g: hex(c.accent) }),
  face: [-4, 36],
  poses: smithPoses,
  fx: smithFx,
};

export const bram: [FusionArt, FusionArt] = [furnaceBull, hornedSmith];
