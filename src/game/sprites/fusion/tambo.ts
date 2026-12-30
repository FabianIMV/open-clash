// ============================================================================
// The two fusions of Tambo.
// Thunder Idol (inverse first): the mute colossus became a carved idol of dark
// basalt. The drums of the feast are set in its shoulders and its chest, and the
// thunder it could never shout runs along the cracks, mint and white.
// Stone Drummer (awakened first): the drummer with the arms of the colossus,
// two clubs of carved stone, a mask with no mouth, and drums of rock that float
// around him and keep the beat.
// ============================================================================

import { TAU, wrap, type Book, type FusionArt, type FxArt, type Tones } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, type PixelCanvas, type RGBA } from '../pixels';
import { ramp, RigPainter, type Bones, type FullPose, type Pose, type Pt, type Ramp } from '../rig';

// ------------------------------------------------------------ shared tools

const flat = (c: RGBA): Ramp => [c, c, c];

/** A shape with straight sides, in one color. */
function poly(p: RigPainter, pts: Pt[], c: RGBA): void {
  const ys = pts.map((q) => q[1]);
  for (let y = Math.ceil(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const cuts: number[] = [];
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length];
      if (a[1] <= y !== b[1] <= y) cuts.push(a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]));
    });
    cuts.sort((a, b) => a - b);
    for (let i = 0; i + 1 < cuts.length; i += 2) for (let x = Math.round(cuts[i]); x <= Math.round(cuts[i + 1]); x++) p.px(x, y, c);
  }
}

/** A boulder cut with a chisel: straight sides, and a tone for each face. */
function rock(p: RigPainter, at: Pt, r: number, c: Ramp, seed: number, turn = 0): void {
  const n = 7;
  const tone = (a: number, lift: number): RGBA => {
    const lit = Math.cos(a - 1.1) + lift;
    return lit > 0.5 ? c[2] : lit < -0.25 ? c[0] : c[1];
  };
  const corner = (i: number): Pt => {
    const [a, d] = [(i / n) * TAU + turn, r * (0.86 + hash2(i % n, seed, 5) * 0.2)];
    return [Math.cos(a) * d, -Math.sin(a) * d];
  };
  const sides = Array.from({ length: n }, (_, i) => {
    const [a, b] = [corner(i), corner(i + 1)];
    const k = a[0] * b[1] - a[1] * b[0];
    // `nx * x + ny * y` is 1 over this side, and less inside
    return { nx: (b[1] - a[1]) / k, ny: (a[0] - b[0]) / k, out: tone(((i + 0.5) / n) * TAU + turn, 0), inner: tone(((Math.floor(i / 2.4) + 0.5) / 3) * TAU + turn, 0.12) };
  });
  for (let y = Math.floor(at[1] - r * 1.08); y <= at[1] + r * 1.08; y++) {
    for (let x = Math.floor(at[0] - r * 1.08); x <= at[0] + r * 1.08; x++) {
      const ox = x - at[0];
      const oy = y - at[1];
      if (ox * ox + oy * oy > r * r * 1.13) continue;
      let far = -1;
      let k = 0;
      for (let i = 0; i < n; i++) {
        const d = sides[i].nx * ox + sides[i].ny * oy;
        if (d > far) {
          far = d;
          k = i;
        }
      }
      if (far <= 1) p.px(x, y, far > 0.6 ? sides[k].out : sides[k].inner);
    }
  }
}

/** A standing stone from `a` to `b`: two faces, and the top cut at an angle. */
function slab(p: RigPainter, a: Pt, b: Pt, ra: number, rb: number, c: Ramp): void {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [ux, uy] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  const on = (q: Pt, s: number, up = 0): Pt => [q[0] - uy * s + ux * up, q[1] + ux * s + uy * up];
  poly(p, [on(a, -ra), on(b, -rb, -rb * 0.9), on(b, -rb * 0.1, rb * 0.5), on(b, rb, -rb * 0.2), on(a, ra)], c[1]);
  // The side that looks up and ahead has the light
  const s = -uy * 0.45 - ux * 0.9 > 0 ? 1 : -1;
  poly(p, [on(a, ra * 0.35 * s), on(b, rb * 0.3 * s, -rb * 0.3), on(b, rb * s, -rb * (s > 0 ? 0.3 : 0.9)), on(a, ra * s)], c[2]);
  poly(p, [on(a, -ra * s), on(b, -rb * s, -rb * (s > 0 ? 0.9 : 0.3)), on(b, -rb * 0.5 * s, -rb * 0.6), on(a, -ra * 0.45 * s)], c[0]);
}

/** Lightning, or a crack with light: a broken line from `a` to `b`. */
function bolt(p: RigPainter, a: Pt, b: Pt, r: number, seed: number, c: RGBA, wild = 0.24): void {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const n = Math.max(2, Math.min(6, Math.round(d / (r * 7))));
  let from = a;
  for (let i = 1; i <= n; i++) {
    const off = i === n ? 0 : (i % 2 ? 1 : -1) * (0.5 + hash2(i, seed, 3)) * wild * (d / n) * 1.6;
    const m = lerp(a, b, i / n);
    const to: Pt = [m[0] - ((b[1] - a[1]) / d) * off, m[1] + ((b[0] - a[0]) / d) * off];
    p.limb(from, to, r, r, flat(c));
    from = to;
  }
}

/** The mouth of a drum, seen from the front: barrel, hoop with pegs, skin, and the painted sign of a beat. */
function drumFace(p: RigPainter, at: Pt, r: number, z: number, deg: number, wood: Ramp, hoop: Ramp, hide: Ramp, sign: RGBA, lit: boolean, glow: RGBA): void {
  p.ball(at, r, wood);
  p.end();
  p.ball(at, r - 1.8 * z, hoop);
  p.end();
  p.ball(at, r - 3.3 * z, lit ? [glow, hex('#ffffff'), hex('#ffffff')] : hide);
  const inner = r - 3.3 * z;
  // The sign of the beat: where it is struck, and how it spreads
  p.ball(at, inner * 0.3, flat(sign));
  for (let i = 0; i < 7; i++) p.ball(along(at, deg + i * (360 / 7), inner * 0.68), Math.max(0.6 * z, inner * 0.13), flat(sign));
  p.end();
  for (let i = 0; i < 6; i++) p.ball(along(at, deg + 20 + i * 60, r - 0.8 * z), 0.9 * z, hide);
  p.end();
}

/** A drum of rock with a narrow waist, seen a bit from above. `deg` is where its skin looks. */
function rockDrum(p: RigPainter, at: Pt, r: number, deg: number, stone: Ramp, hoop: Ramp, hide: RGBA, lit: boolean): void {
  const [ux, uy] = [Math.cos(deg * RAD), -Math.sin(deg * RAD)];
  const tall = r * 0.86;
  for (let y = Math.floor(at[1] - r * 1.35); y <= at[1] + r * 1.35; y++) {
    for (let x = Math.floor(at[0] - r * 1.35); x <= at[0] + r * 1.35; x++) {
      const ox = x - at[0];
      const oy = y - at[1];
      const u = ox * ux + oy * uy;
      const v = (ox * -uy + oy * ux) / r;
      if (v > 1 || v < -1 || u > r * 1.3 || u < -r * 1.3) continue;
      const curve = Math.sqrt(Math.max(0, 1 - v * v)) * r * 0.4;
      const rise = (u - tall) / (r * 0.4);
      const skin = Math.sqrt(v * v + rise * rise);
      const w = (u + curve) / tall; // -1 the lower hoop, 1 the upper one
      const wide = Math.abs(w) > 0.62 ? 0.95 : 0.66 + w * w * 0.5;
      if (skin > 1 && (Math.abs(v) > wide || w < -1 || w > 1.02)) continue;
      const tone = v > 0.35 ? 2 : v < -0.25 ? 0 : 1;
      p.px(x, y, skin < 0.74 ? (lit ? hex('#ffffff') : hide) : skin < 1 ? hoop[2] : Math.abs(w) > 0.62 ? hoop[tone] : stone[tone]);
    }
  }
  p.end();
}

/** A drawing made with strokes. It is painted whole the first time that somebody asks for a pixel of a frame. */
function drawn(w: number, h: number, frames: number, ink: RGBA, draw: (p: RigPainter, n: number) => void, standing = false): FxArt {
  let last = -1;
  let out: PixelCanvas | null = null;
  return {
    // A border around it, so that no stroke ends at the edge. What stands keeps its feet at the bottom
    frames, w: w + 6, h: h + (standing ? 3 : 6), standing,
    at: (n, x, y) => {
      if (!out || n !== last) {
        const p = new RigPainter(w, h);
        draw(p, n);
        p.end();
        p.out.outline(ink);
        [out, last] = [p.out, n];
      }
      const c = out.get(Math.round(x + w / 2 - 0.5), Math.round(y + h / 2 - 0.5 + (standing ? -1.5 : 0)));
      return c[3] ? c : null;
    },
  };
}

/** Six frames of idle are one turn of whatever floats. */
const beat = (ph: number, late = 0): number => Math.sin((ph / 6) * TAU + late);

// ------------------------------------------------------------ Thunder Idol

const IDOL_TONES: Tones = ['#ffffff', '#a8ffe6', '#1fc2a4', '#c8432c', '#15132c'];
const [W, MINT, TEAL, RED, INK] = IDOL_TONES.map((t) => hex(t)) as [RGBA, RGBA, RGBA, RGBA, RGBA];
const BASALT: Ramp = [hex('#2e2c50'), hex('#56547e'), hex('#9a98c0')];
const DEEP: Ramp = [hex('#242242'), hex('#403e68'), hex('#6e6c9a')];
const LACQUER: Ramp = [hex('#7a1f34'), RED, hex('#f08048')];
const GOLD: Ramp = [hex('#8a5426'), hex('#d89c38'), hex('#ffe08c')];
const HIDE: Ramp = [hex('#c0a088'), hex('#f0deb4'), hex('#fff8dc')];

const IDOL_HEAD = {
  calm: [
    '.......lllllS.......',
    '.......lsssSS.......',
    '.lllS..lsggSS.lllS..',
    '.lssSS.lseeSS.lssSS.',
    '.lssSSllssssSllssSS.',
    '.lsssSlssssssSlssSS.',
    '.nnnnnnnnnnnnnnnnnn.',
    '.mamamamamamamamamM.',
    '.MMMMMMMMMMMMMMMMMM.',
    '..SssssssSSsssssssS.',
    '.SllllllllslllllllS.',
    'aaSSSSSSSSsSSSSSSSS.',
    'aAkkkkkkkSsSkkkkkkk.',
    'aAkkggggkSlSkggggkk.',
    'aASkkkgekSlSkgekkkS.',
    'aASSkkkkSslsSkkkkSS.',
    '.ASsseSSsslssSSesS..',
    '..Ssesssskkskssses..',
    '..nnnnnnnnkgnnnnnnn.',
    '..nmkmmmmmkgkmmmkmM.',
    '..nmmmmmmkgkmmmmmmM.',
    '..nmmmmmmmkgkmmmmmM.',
    '..MmkmmmmmkgkmmkmM..',
    '...MMMMMMMMkMMMMM...',
    '....SSsSSsSSsSS.....',
    '......SSSSSSS.......',
  ],
  // What closed its mouth breaks, and the thunder shows
  shout: {
    13: 'aAkgwwwgkSlSgwwwgkk.',
    14: 'aASkggggkSlSggggkkS.',
    18: '..nnnnnknkgknknnnnn.',
    19: '..nmkkgkgwggkgkkkmM.',
    20: '..kkggwggwwggwggkkk.',
    21: '..nkkgkggwgkggkkkmM.',
    22: '..MmkmkmkgkkmkmkmM..',
  },
  hurt: { 12: 'aASSSSkkkSsSkkkSSSS.', 13: 'aAkkkkggkSlSkggkkkk.', 14: 'aASSkkkkSSlSSkkkkSS.' },
};

/** A fist of the idol: a hoop of gold at the wrist, a crack with light, and four blocks for fingers. */
function idolFist(p: RigPainter, elbow: Pt, hand: Pt, z: number, stone: Ramp, gold: Ramp, light: RGBA): void {
  const a = Math.atan2(elbow[1] - hand[1], hand[0] - elbow[0]) / RAD;
  const on = (d: number, side: number): Pt => along(along(hand, a, d * z), a + 90, side * z);
  bolt(p, on(-15, 3), on(-6, -2), 0.7 * z, 2, light, 0.5);
  p.limb(on(-4.4, 7), on(-4.4, -7), 2.2 * z, 2.2 * z, gold);
  p.end();
  for (const s of [-6, -2, 2, 6]) {
    slab(p, on(-0.6, s), on(8.6, s * 0.94), 2.7 * z, 2.5 * z, stone);
    p.end();
  }
}

const idolKit = (c: Colors, lead: Kit): Kit => {
  const stone = ramp(c.skin, 0.5, 0.36);
  const deep = ramp(c.primary, 0.5, 0.3);
  const hide = ramp(c.secondary);
  const wood = ramp(c.metal);
  const gold = ramp(c.boot);
  const [mid, glow] = [hex(c.accent), hex(c.glow)];
  return {
    ...lead,
    upper: stone,
    fore: deep,
    hand: deep,
    thigh: stone,
    shin: deep,
    boot: deep,
    // Blocks set one over another
    trunk: (u, v) => (wrap(u * 4 + (v > 0 ? 0.5 : 0), 1) < 0.14 ? dark(deep) : v > 0 ? deep : stone),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const back = b.turn(180 - pose.lean);
      // The stones of an old circle, that grew on its back
      for (const [t, deg, long, r] of [[0.3, 172, 20, 4], [0.62, 148, 25, 4.8], [0.95, 118, 25, 4.6]]) {
        const at = along(lerp(b.hip, b.neck, t), back, 6 * z);
        const tip = along(at, b.turn(deg - pose.lean * 0.6), (long + beat(ph, t * 5) * 0.6) * z);
        slab(p, at, tip, (r + 1) * z, r * z, dark(stone));
        p.end();
        bolt(p, lerp(at, tip, 0.45), lerp(at, tip, 0.86), 0.7 * z, 4, glow, 0.5);
        p.end();
      }
      // The drum of the far shoulder
      drumFace(p, [b.shoulderF[0] + 5 * z, b.shoulderF[1] - 3 * z], 10 * z, z, ph * 20, dark(wood), dark(gold), dark(hide), dark(wood)[1], false, glow);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      const back = b.turn(180 - pose.lean);
      const loud = pose.face === 'shout';
      if (b.handF[0] > b.hip[0] + 14 * z || b.handF[1] < b.shoulderF[1] - 8 * z) idolFist(p, b.elbowF, b.handF, z, dark(deep), dark(gold), mid);
      // Square toes, a hoop at the ankle and a crack in the shin
      const [k, f] = [b.kneeN, b.footN];
      const flatFoot = b.turn(0);
      slab(p, along(f, flatFoot + 180, 5 * z), along(f, flatFoot, 9 * z), 3.8 * z, 3.4 * z, deep);
      p.end();
      const [ankle, side] = [lerp(k, f, 0.68), Math.atan2(k[1] - f[1], f[0] - k[0]) / RAD + 90];
      p.limb(along(ankle, side, 4.8 * z), along(ankle, side + 180, 4.8 * z), 1.5 * z, 1.5 * z, gold);
      p.end();
      bolt(p, lerp(k, f, 0.05), lerp(k, f, 0.56), 0.7 * z, 6, glow, 0.5);
      p.end();
      // The great drum of the chest
      const up = b.turn(90 - pose.lean);
      drumFace(p, along(lerp(b.hip, b.neck, 0.48), up - 90, 9 * z), 11.4 * z, z, up + 20, wood, gold, hide, loud ? mid : wood[1], loud, glow);
      // The neck, and a back made of boulders with the storm between them
      p.limb(b.neck, [b.neck[0] + 9 * z, b.neck[1] + 3 * z], 7.6 * z, 7 * z, dark(stone));
      p.end();
      const turn = -(pose.lean + pose.spin) * RAD;
      const low = along(lerp(b.hip, b.neck, 0.22), back, 4 * z);
      const top = along(lerp(b.hip, b.neck, 0.74), back, 7 * z);
      rock(p, low, 10.4 * z, stone, 3, turn);
      p.end();
      rock(p, top, 15.6 * z, stone, 8, turn);
      p.end();
      bolt(p, along(top, back - 74, 14 * z), along(top, back + 20, 7 * z), 0.8 * z, Math.floor(ph) % 2 ? 5 : 9, glow, 0.4);
      bolt(p, along(top, back + 20, 7 * z), along(low, back + 40, 8 * z), 0.8 * z, 3, glow, 0.4);
      p.end(mid);
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      const loud = pose.face === 'shout';
      idolFist(p, b.elbowN, b.handN, z, deep, gold, glow);
      const at: Pt = [b.shoulderN[0] - 2 * z, b.shoulderN[1] + 0.5 * z];
      drumFace(p, at, 11 * z, z, b.turn(30), wood, gold, hide, loud ? mid : wood[1], loud, glow);
      if (!loud) return;
      // The blow is heard: sparks around the hoop
      for (let i = 0; i < 5; i++) bolt(p, along(at, 30 + i * 72, 10 * z), along(at, 44 + i * 72, 15.5 * z), 0.7 * z, i, glow, 0.5);
      p.end(mid);
    },
  };
};

const IDOL_LOW: Pose = { hip: [-9, 9], lean: 42, tilt: -14, head: [-1, 1], footN: [-16, 0], footF: [5, 0], handN: [-11, 27], handF: [25, 24] };

const idolPoses: Book = {
  // Taller than the ape: one fist on the floor, the other ready to call the thunder
  stand: { hip: [-9, 1], lean: 25, tilt: -9, footN: [-17, 0], footF: [4, 0], handN: [-17, 34], handF: [27, 17], wind: [4, -2] },
  crouch: IDOL_LOW,
  block_low: { ...IDOL_LOW, lean: 32, tilt: 6, head: [-8, 5], handN: [15, 10], handF: [25, 5] },

  // It pushes with the open drum behind the arm
  light_c: { hip: [-2, 5], lean: 30, tilt: -10, head: [-3, 0], footF: [11, 0], footN: [-18, 0], handN: [-20, 25], handF: [34, 3], wind: [11, -2], arcs: [{ at: [26, 38], r: 19, from: 150, to: -20, thick: 6 }] },
  light2_c: { hip: [-2, 3], lean: 22, tilt: -18, head: [-3, 0], footF: [10, 0], footN: [-17, 0], handN: [27, -12], handF: [4, 26], wind: [8, -6], arcs: [{ at: [12, 38], r: 27, from: -60, to: 74, thick: 7 }] },
  low_a: { ...IDOL_LOW, handF: [14, 6] },
  low_c: { ...IDOL_LOW, hip: [-5, 11], lean: 46, footF: [9, 0], handF: [33, 19], handN: [-11, 24], wind: [9, 4], arcs: [{ at: [24, 14], r: 19, from: 130, to: -50, thick: 6 }] },
  // Both fists over the crown, and down like a pillar
  heavy_a: { hip: [-9, 1], lean: 0, tilt: -12, footN: [-17, 0], footF: [5, 0], handN: [-16, -19], handF: [8, -21], face: 'calm', wind: [3, -8] },
  heavy_c: { hip: [0, 7], lean: 44, tilt: -14, head: [-5, 0], footF: [13, 0], footN: [-19, 0], handN: [26, 18], handF: [31, 11], face: 'shout', wind: [12, -6], arcs: [{ at: [4, 34], r: 43, from: 128, to: -42, thick: 13 }] },
  sweep_a: { ...IDOL_LOW, hip: [-11, 9], lean: 30, handN: [-32, 4], handF: [18, 26] },
  sweep_c: { ...IDOL_LOW, hip: [-3, 12], lean: 50, tilt: -18, handN: [31, 17], handF: [6, 22], face: 'shout', wind: [9, 6], arcs: [{ at: [2, 6], r: 47, from: 200, to: 350, thick: 11, flat: 0.24 }] },
  air_light_c: { hip: [-3, 0], lean: 30, tilt: -10, footN: [-15, 9], footF: [0, 12], handN: [-22, 14], handF: [33, 12], wind: [7, 6], arcs: [{ at: [20, 34], r: 20, from: 120, to: -40, thick: 5 }] },
  air_heavy_c: { hip: [-3, 0], lean: 40, tilt: -4, head: [-4, 1], footN: [-17, 12], footF: [-4, 15], handN: [24, 25], handF: [33, 14], face: 'shout', wind: [8, 10], arcs: [{ at: [4, 30], r: 41, from: 120, to: -56, thick: 12 }] },
  sky_a: { hip: [-4, -2], lean: -4, tilt: -14, footN: [-14, 12], footF: [5, 16], handN: [-25, -15], handF: [23, -17], face: 'shout', wind: [4, -10] },
  sky_c: { hip: [-3, 0], lean: 58, tilt: -4, head: [-6, 3], footN: [-22, 14], footF: [-13, 18], handN: [17, 29], handF: [27, 23], face: 'shout', wind: [6, 14], arcs: [{ at: [10, 20], r: 36, from: 150, to: -80, thick: 13 }] },

  // Fist With Thunder: it knocks at the floor, and lifts what answers
  power_a: { hip: [-8, 8], lean: 44, tilt: 12, head: [-6, 4], footN: [-18, 0], footF: [8, 0], handN: [6, 22], handF: [20, 19], wind: [3, -10] },
  throw_c: { hip: [-3, 8], lean: 46, tilt: -10, head: [-3, 1], footN: [-19, 0], footF: [9, 0], handN: [18, 22], handF: [29, 17], face: 'shout', wind: [12, 4] },
  getup_a: { hip: [-9, 9], lean: 46, tilt: -14, footN: [-17, 0], footF: [5, 0], handN: [2, 21], handF: [24, 18] },
  special_a: { hip: [-6, 8], lean: 44, tilt: -4, head: [-4, 3], footN: [-18, 0], footF: [8, 0], handN: [20, 23], handF: [6, 23], wind: [3, -6] },
  special_c: { hip: [-5, 0], lean: 6, tilt: -26, head: [-3, 1], footN: [-17, 0], footF: [9, 0], handN: [-22, 24], handF: [26, -16], face: 'shout', wind: [6, -14], arcs: [{ at: [16, 36], r: 34, from: -60, to: 84, thick: 11 }] },
  special_d: { hip: [-5, 1], lean: 9, tilt: -20, head: [-3, 1], footN: [-17, 0], footF: [9, 0], handN: [-22, 24], handF: [29, -12], face: 'shout', wind: [4, -12] },
  // The Silence Breaks: it beats the drum of its own chest
  skill_a: { hip: [-9, 3], lean: 8, tilt: -10, head: [-3, 1], footN: [-18, 0], footF: [5, 0], handN: [-32, 2], handF: [31, -8], wind: [4, -6] },
  skill_c: { hip: [-3, 5], lean: 22, tilt: -20, head: [-2, 0], footN: [-19, 0], footF: [10, 0], handN: [10, 17], handF: [21, 14], face: 'shout', wind: [12, -4], arcs: [{ at: [20, 28], r: 24, from: 74, to: -74, thick: 6 }, { at: [20, 28], r: 34, from: 60, to: -64, thick: 5 }] },
  skill_d: { hip: [-3, 5], lean: 20, tilt: -18, head: [-2, 0], footN: [-19, 0], footF: [10, 0], handN: [4, 21], handF: [26, 8], face: 'shout', wind: [10, -6] },

  power_b: { hip: [-6, 0], lean: -4, tilt: -28, head: [-3, 1], footN: [-19, 0], footF: [11, 0], handN: [-31, -13], handF: [32, -15], face: 'shout', wind: [2, -16] },
  // The Mountain Plays the Drum: whatever it does, the mountain behind does too
  super_a: { hip: [-7, 8], lean: 38, tilt: 16, head: [-6, 5], footN: [-18, 0], footF: [8, 0], handN: [12, 18], handF: [23, 14], wind: [3, -12] },
  super_b: { hip: [-9, 3], lean: -4, tilt: -22, head: [-4, 1], footN: [-19, 0], footF: [8, 1], handN: [-30, -13], handF: [28, -15], face: 'shout', wind: [3, -15] },
  super_c: { hip: [-1, 9], lean: 50, tilt: -16, head: [-4, 0], footN: [-19, 0], footF: [11, 0], handN: [22, 21], handF: [31, 14], face: 'shout', wind: [5, -15], arcs: [{ at: [8, 34], r: 42, from: 118, to: -50, thick: 11 }] },
  super_d: { hip: [-3, 11], lean: 34, tilt: -24, head: [-3, 0], footN: [-22, 0], footF: [14, 0], handN: [-16, 21], handF: [34, 12], face: 'shout', wind: [3, -16], arcs: [{ at: [4, 5], r: 48, from: 90, to: -90, thick: 9, flat: 0.26 }, { at: [4, 5], r: 48, from: 90, to: 270, thick: 9, flat: 0.26 }] },

  // It falls on its drums, that keep it off the floor
  air_b: { hip: [9, -4], spin: -80, lean: -6, tilt: 8, head: [4, -10], footN: [2, -3], footF: [9, 3], handN: [16, -12], handF: [22, 6], face: 'hurt', wind: [0, -8] },
  down: { hip: [14, 0], spin: -86, lean: 0, tilt: 10, head: [3, -12], footN: [3, -11], footF: [0, -7], handN: [18, 14], handF: [22, -10], face: 'hurt', wind: [2, -4] },

  win_a: { hip: [-9, 4], lean: 30, tilt: 12, head: [-4, 4], footN: [-17, 0], footF: [5, 0], handN: [-16, 32], handF: [20, 16], wind: [6, -6] },
  // One finger-thick tap on the chest, and it listens to it
  win_b: { hip: [-8, 1], lean: 6, tilt: -24, head: [-3, 1], footN: [-18, 0], footF: [7, 0], handN: [10, 18], handF: [29, -17], face: 'shout', wind: [5, -8] },
};

/** A forearm and its closed fist, as `to` places it: y 0 the knuckles, more y towards the elbow. */
function greatFist(p: RigPainter, to: (x: number, y: number) => Pt, s: number, long: number, hot: boolean): void {
  slab(p, to(0, long), to(0, 25), 11 * s, 10 * s, BASALT);
  p.end();
  rock(p, to(0, 17), 15 * s, DEEP, 4, 0.3);
  p.end();
  p.limb(to(-12, 32), to(12, 32), 3.4 * s, 3.4 * s, GOLD);
  p.end();
  for (const x of [-9, 0, 9]) p.ball(to(x, 32), 1.5 * s, LACQUER);
  p.end();
  // Four fingers folded over the palm, and the thumb across
  for (const x of [-11, -3.8, 3.8, 11]) {
    p.limb(to(x, 4 + Math.abs(x) * 0.2), to(x * 0.96, 15), 4 * s, 3.7 * s, BASALT);
    p.end();
  }
  p.limb(to(-13, 21), to(4, 20), 3.6 * s, 3.4 * s, BASALT);
  p.end();
  bolt(p, to(-2, long * 0.92), to(3, 37), 1.1 * s, 3, hot ? W : MINT, 0.4);
  bolt(p, to(3, long * 0.7), to(9, 42), 0.8 * s, 7, MINT, 0.4);
  p.end(TEAL);
}

/** The face of the idol, as big as a hill. `y` is how much it breathes, `n` which beat it is. */
function idolBust(p: RigPainter, n: number): void {
  const y = [0, 1, 2, 1][n];
  const at = (px: number, py: number): Pt => [px, py + y];
  // The stones of the back
  for (const [x0, y0, x1, y1, r] of [[30, 66, 9, 40, 6.5], [38, 58, 23, 19, 7.5], [50, 50, 42, 8, 7]]) {
    slab(p, at(x0, y0), at(x1, y1), r + 1.5, r, DEEP);
    p.end();
    bolt(p, lerp(at(x0, y0), at(x1, y1), 0.4), lerp(at(x0, y0), at(x1, y1), 0.88), 1, x0 + n, n % 2 ? MINT : TEAL, 0.4);
    p.end();
  }
  drumFace(p, at(101, 78), 15, 1.2, 40, dark(LACQUER), dark(GOLD), dark(HIDE), LACQUER[0], n === 2, MINT);
  // Chest and back, in boulders, that end in broken stone
  for (const [x, yy, r, s] of [[88, 92, 14, 2], [46, 90, 16, 5], [40, 62, 21, 8], [67, 88, 19, 11]]) {
    rock(p, at(x, yy - (yy > 80 ? y : 0)), r, r > 20 ? BASALT : DEEP, s, 0.4);
    p.end();
  }
  drumFace(p, at(76, 89), 18, 1.4, 20, LACQUER, GOLD, HIDE, n === 0 ? TEAL : RED, n === 0, MINT);
  // Ear, made of a small drum
  p.limb(at(49, 48), at(49, 58), 6.5, 6.5, LACQUER);
  p.end();
  // The block of the head: side, front, brow and crown
  poly(p, [at(50, 30), at(98, 30), at(100, 60), at(95, 80), at(62, 80), at(50, 64)], BASALT[1]);
  poly(p, [at(50, 30), at(58, 30), at(58, 62), at(66, 80), at(60, 80), at(49, 64)], BASALT[0]);
  poly(p, [at(76, 34), at(85, 34), at(87, 58), at(75, 58)], BASALT[2]);
  p.end();
  for (const [x, top, w] of [[57, 14, 7], [92, 14, 7], [75, 5, 9]]) {
    poly(p, [at(x - w, 28), at(x - w, top + 3), at(x - w + 3, top), at(x + w - 2, top), at(x + w, top + 3), at(x + w, 28)], BASALT[1]);
    poly(p, [at(x - w, top + 3), at(x - w + 3, top), at(x + w - 2, top), at(x + w - 4, top + 3)], BASALT[2]);
    poly(p, [at(x + w - 4, top + 4), at(x + w, top + 3), at(x + w, 28), at(x + w - 4, 28)], BASALT[0]);
    p.end();
  }
  poly(p, [at(75, 10), at(80, 16), at(75, 22), at(70, 16)], n % 2 ? MINT : W);
  p.end(TEAL);
  p.limb(at(51, 27), at(98, 27), 3.4, 3.4, GOLD);
  p.end();
  for (let i = 0; i < 7; i++) p.ball(at(53 + i * 7.2, 27), 1.6, LACQUER);
  p.end();
  // The eyes, full of thunder, that spills down the cheeks
  for (const [x, s] of [[64, 1], [95, -1]]) {
    const e = (px: number, py: number): Pt => at(x + px * s, py);
    poly(p, [e(-11, 40), e(11, 46), e(10, 54), e(3, 56), e(-7, 52)], INK);
    poly(p, [e(-7, 44), e(8, 48), e(7, 52), e(2, 53.4), e(-4, 50)], n === 3 ? W : MINT);
    poly(p, [e(-2, 46), e(5, 48), e(4, 51), e(0, 50.6)], W);
    p.end();
  }
  // The brow, one block that falls to the middle
  poly(p, [at(50, 31), at(100, 31), at(104, 38), at(100, 42), at(86, 48), at(80, 51), at(74, 48), at(52, 41)], BASALT[1]);
  poly(p, [at(50, 31), at(100, 31), at(104, 38), at(86, 44), at(80, 46), at(74, 44), at(52, 36)], BASALT[2]);
  p.end();
  bolt(p, at(60, 52), at(57, 66 + n), 1, 2, MINT, 0.5);
  bolt(p, at(95, 53), at(97, 64), 0.9, 5, MINT, 0.5);
  p.end(TEAL);
  poly(p, [at(76, 47), at(84, 47), at(88, 59), at(73, 59)], BASALT[1]);
  poly(p, [at(80, 47), at(84, 47), at(88, 59), at(82, 59)], BASALT[2]);
  p.end();
  // The plate of the mouth, broken in the middle by the light
  poly(p, [at(60, 61), at(66, 58), at(98, 58), at(102, 61), at(100, 78), at(94, 82), at(68, 82), at(61, 77)], LACQUER[1]);
  poly(p, [at(60, 61), at(66, 58), at(98, 58), at(102, 61)], LACQUER[2]);
  poly(p, [at(61, 73), at(101, 73), at(100, 78), at(94, 82), at(68, 82), at(61, 77)], LACQUER[0]);
  p.end();
  for (const [x, yy] of [[65, 64], [66, 76], [97, 64], [95, 76]]) p.ball(at(x, yy), 1.8, GOLD);
  p.end();
  const open = [2, 3.4, 4.4, 3][n];
  poly(p, [at(80, 57), at(84 + open, 63), at(81 + open, 68), at(86, 75), at(82, 83), at(78 - open * 0.4, 75), at(79 - open, 69), at(77, 63)], INK);
  p.end();
  bolt(p, at(80, 59), at(82, 81), 0.8 + open * 0.3, 4, n % 2 ? W : MINT, 0.5);
  bolt(p, at(80, 68), at(70 - open, 71), 0.9, 6, MINT, 0.5);
  bolt(p, at(82, 70), at(92 + open, 68), 0.9, 8, MINT, 0.5);
  p.end(INK);
  // The near shoulder is a drum as big as a cart
  drumFace(p, at(25, 82), 20, 1.5, 65, LACQUER, GOLD, HIDE, n === 1 ? TEAL : RED, n === 1, MINT);
  const [a, b]: Pt[] = [[12, 60], [50, 72], [109, 64], [8, 56]].slice(n % 3, (n % 3) + 2) as Pt[];
  bolt(p, at(a[0], a[1]), at(a[0] + 9, a[1] - 9), 1, n, W, 0.5);
  if (n % 2) bolt(p, at(b[0], b[1]), at(b[0] - 6, b[1] - 10), 0.9, n + 3, MINT, 0.5);
  p.end(TEAL);
}

const idolFx: FusionArt['fx'] = {
  // The floor splits in a crescent of slabs, with the bolt inside
  edge: drawn(70, 70, 5, INK, (p, n) => {
    const mid: Pt = [20, 35];
    const out = [-3, -2, -1, 0, 1.5][n];
    for (let i = 0; i < 7; i++) {
      if (n === 0 && i > 3) continue;
      const deg = 78 - i * 26;
      const k = hash2(i, 1, 4);
      const at = along(mid, deg, 29 + out * (0.5 + k * 0.7));
      const r = (6.6 - Math.abs(i - 3) * 0.9) * [0.8, 1, 0.92, 0.7, 0.42][n];
      const turn = n > 2 ? (k - 0.5) * 60 * (n - 2) : 0;
      slab(p, along(at, deg - 90 + turn, -r * 1.4), along(at, deg - 100 + turn, r * 1.7), r * 0.8, r * 0.62, i % 3 === 1 ? LACQUER : BASALT);
      p.end();
    }
    if (n > 3) {
      for (const deg of [50, 4, -44]) bolt(p, along(mid, deg, 24), along(mid, deg - 5, 34), 1, deg + 60, MINT, 0.4);
      p.end(TEAL);
      return;
    }
    const [from, to] = [[78, 4], [84, -84], [66, -86], [20, -84]][n];
    let last = along(mid, from, 19);
    for (let i = 1; i <= 8; i++) {
      const q = along(mid, from + ((to - from) * i) / 8, 21 + (i % 2 ? 3.4 : -3.4) + out * 0.4);
      const r = [2, 2.6, 2, 1.3][n] * Math.sin(((i + 1) / 10) * Math.PI);
      p.limb(last, q, r + 1, r + 1, flat(MINT));
      last = q;
    }
    p.end(TEAL);
    last = along(mid, from, 19);
    for (let i = 1; i <= 8; i++) {
      const q = along(mid, from + ((to - from) * i) / 8, 21 + (i % 2 ? 3.4 : -3.4) + out * 0.4);
      p.limb(last, q, n < 3 ? 1.2 : 0.6, n < 3 ? 1.2 : 0.6, flat(W));
      last = q;
    }
    p.end(MINT);
  }),
  // It asks the floor, and a fist answers
  echo: drawn(66, 78, 5, INK, (p, n) => {
    const top = [46, 12, 5, 7, 42][n];
    greatFist(p, (x, y) => [33 + x * 1.16 + Math.sin(n * 2) * 0.6, top + y * 1.16], 1.16, (74 - top) / 1.16, n === 1 || n === 2);
    if (n > 0 && n < 4) {
      const s = n % 2 ? 1 : -1;
      bolt(p, [33 - s * 19, 64], [33 - s * 22, 26 + n * 3], 1.3, n, W, 0.4);
      bolt(p, [33 + s * 20, 58], [33 + s * 18, 12 + n * 4], 1, n + 4, MINT, 0.4);
      p.end(TEAL);
    }
    // The floor it broke
    for (const [x, tall, lean] of [[12, 11, -3], [21, 15, -3], [45, 14, 3], [54, 10, 3]]) {
      const h = tall * [1, 1, 0.9, 0.8, 0.6][n];
      slab(p, [x, 75], [x + lean, 75 - h], 5, 3.6, DEEP);
      p.end();
    }
    // Under the floor there is nothing
    for (let x = 0; x < 66; x++) for (const y of [76, 77]) p.out.clear(x, y);
  }, true),
  // The first sound it makes: a wall of floor that runs, and the rings that push it
  second: drawn(68, 62, 4, INK, (p, n) => {
    const roll = (n / 4) * TAU;
    for (let i = 0; i < 4; i++) {
      const tall = [16, 27, 38, 30][i] + Math.sin(roll - i * 1.5) * 5;
      const x = 10 + i * 10;
      slab(p, [x - 1, 59], [x + 3 + i * 3, 57 - tall], 6.8, 5, i % 2 ? BASALT : DEEP);
      p.end();
      if (i % 2) bolt(p, [x + 1, 54], [x + 2 + i * 2, 57 - tall * 0.72], 1.2, i + n, MINT, 0.4);
      p.end(TEAL);
    }
    for (let k = 0; k < 2; k++) {
      const r = 24 + k * 8 + n * 1.8;
      const at = (a: number): Pt => [22 + Math.cos(a * RAD) * r, 36 - Math.sin(a * RAD) * r * 0.84];
      for (let a = -32; a < 58; a += 9) p.limb(at(a), at(a + 9), 2.1 - Math.abs(a - 8) / 34, 2.1 - Math.abs(a + 1) / 34, flat(k ? MINT : W));
      p.end(TEAL);
    }
    for (let i = 0; i < 5; i++) {
      rock(p, [8 + i * 11, 55 - Math.abs(Math.sin(roll + i * 2)) * 4], 3.4, i % 2 ? DEEP : LACQUER, i, roll);
      p.end();
    }
    for (let x = 0; x < 68; x++) for (const y of [58, 59, 60, 61]) p.out.clear(x, y);
  }, true),
  // The fist of the mountain, at the moment it touches the floor
  best: drawn(84, 96, 3, INK, (p, n) => {
    const y = [0, 2, 1][n];
    greatFist(p, (x, yy) => [42 - x * 1.5, 83 + y - yy * 1.36], 1.45, 50, n < 2);
    // The arm ends where the mountain broke
    for (const [x, top, lean, r] of [[30, 15, -5, 4], [54, 13, 5, 4], [42, 6, 1, 5.6]]) {
      slab(p, [x, 27 + y], [x + lean, top + y], r + 1.6, r, x === 42 ? BASALT : DEEP);
      p.end();
    }
    for (const s of [-1, 1]) {
      bolt(p, [42 + s * 22, 60], [42 + s * (28 + n), 16 + n * 5], 1.6, n * 3 + s + 2, W, 0.4);
      bolt(p, [42 + s * 27, 74], [42 + s * 37, 44 + n * 6], 1.2, n + s + 5, MINT, 0.4);
    }
    p.end(TEAL);
    // The floor opens to both sides
    for (const [x, tall, lean] of [[14, 13, -5], [23, 21, -6], [34, 12, -2], [50, 12, 2], [61, 22, 6], [70, 14, 5]]) {
      const h = tall + [0, 4, 2][n] * (x % 2 ? 1 : 0.4);
      slab(p, [x, 92], [x + lean, 92 - h], 6, 4, x % 2 ? BASALT : DEEP);
      p.end();
    }
    p.limb([8, 90], [76, 90], 1.4 + (n % 2), 1.4 + (n % 2), flat(MINT));
    p.end(TEAL);
    for (let x = 0; x < 84; x++) for (const yy of [93, 94, 95]) p.out.clear(x, yy);
  }, true),
  avatar: drawn(122, 114, 4, INK, idolBust),
  // The circle of stones, and a storm that goes from one to the next
  crest: drawn(98, 98, 4, INK, (p, n) => {
    const mid: Pt = [49, 49];
    for (let i = 0; i < 8; i++) {
      const deg = 90 + i * 45;
      const lift = i % 4 === n ? 2 : 0;
      slab(p, along(mid, deg, 30 + lift), along(mid, deg, (i % 2 ? 40 : 42) + lift), i % 2 ? 3.4 : 4.6, i % 2 ? 2.6 : 3.8, i % 4 === n ? BASALT : DEEP);
      p.end();
      if (i % 4 === n) {
        p.ball(along(mid, deg, 37 + lift), 1.8, flat(W));
        p.end(TEAL);
      }
      if (i % 2 === n % 2) bolt(p, along(mid, deg + 8, 35), along(mid, deg + 37, 35), 0.9, i + n, MINT, 0.5);
    }
    p.end(TEAL);
  }),
};

const thunderIdol: FusionArt = {
  colors: [
    { skin: '#625f92', hair: '#9a98c0', primary: '#454374', secondary: '#f0deb4', accent: '#1fb89c', metal: '#c8432c', boot: '#d89c38', glow: '#a8ffe6' },
    { skin: '#b06a44', hair: '#e0a070', primary: '#7c4238', secondary: '#e8f4e0', accent: '#9a5cff', metal: '#1f7f8c', boot: '#c8d0dc', glow: '#ecc8ff' },
  ],
  aura: [['#1fc2a4', '#d8fff4'], ['#8a4cff', '#f4e0ff']],
  line: ['#12122c', '#2c1020'],
  tones: IDOL_TONES,
  kit: idolKit,
  head: IDOL_HEAD,
  headAt: [13, 8],
  palette: (c) => {
    const [stone, wood, gold] = [ramp(c.skin, 0.5, 0.36), ramp(c.metal), ramp(c.boot)];
    return { k: hex('#120f28'), S: stone[0], s: stone[1], l: stone[2], M: wood[0], m: wood[1], n: gold[1], a: wood[1], A: wood[0], e: hex(c.accent) };
  },
  face: [40, 14],
  poses: idolPoses,
  fx: idolFx,
};

// ------------------------------------------------------------ Stone Drummer

const DRUM_TONES: Tones = ['#ffffff', '#ffe08a', '#ff8f2a', '#b52a62', '#2a0e2c'];
const [, AMBER, FIRE, ROSE, PLUM] = DRUM_TONES.map((t) => hex(t)) as [RGBA, RGBA, RGBA, RGBA, RGBA];
const CHALK: Ramp = [hex('#6e5a6c'), hex('#b8a698'), hex('#f0e4cc')];
const SHALE: Ramp = [hex('#4a3850'), hex('#806c78'), hex('#b8a698')];
const CLOTH: Ramp = [hex('#661a4c'), ROSE, hex('#ec5c78')];
const COAL: Ramp = [hex('#2c1436'), hex('#4c2450'), hex('#7a3c68')];
const HOT: Ramp = [hex('#b8481c'), FIRE, AMBER];

const MASK = {
  calm: [
    '...hh..hhh..hhh.....',
    '..hiihhiihhhiihhh...',
    '..hihhhihhhihhiihh..',
    '.hhihhihhhhihhhihhh.',
    'hhihhhihhhihhhhihhh.',
    'hhhhhhhhhhhhhhhhhhhh',
    'hhaaaaaaaaaaaaaaaaa.',
    'hhAtAAtAAtAAtAAtAAA.',
    'hhnnnnnnnnnnnnnnnnn.',
    'hhnmmmmmmmmmmmmmmmm.',
    'hhmMMMMmmmnmmmMMMMM.',
    'hHmkkkkMMMnMMMkkkkM.',
    'hHmkkggkkMnMkkggkkM.',
    'hHmMkkkkkMnMkkkkkMM.',
    'hHMmmkkkmmnmmkkkmmM.',
    'hHMpppmmmmnmmmmpppM.',
    'h.MmmmmmmnnmmmmmmmM.',
    'h.MppppmmMMMmmppppM.',
    'h.MmmmmmmmmmmmmmmM..',
    '..Mppmmmmmmmmmmpp...',
    '...MMmmmmmmmmmmMM...',
    '....MMMmmmmmMMM.....',
    '......SSSSSSS.......',
  ],
  // It has nothing to shout with: the stone cracks instead
  shout: {
    11: 'hHmkkkkMMMnMMMkkkkM.',
    12: 'hHmkgwgkkMnMkkgwgkM.',
    13: 'hHmMkgggkMnMkgggkMM.',
    17: 'h.MppppmmMkMmmppppM.',
    18: 'h.MmkmmmmkgkmmmkmM..',
    19: '..MpgkkmmkgkkmkgpM..',
    20: '...MMmkgkgkggkmMM...',
    21: '....MMMmmkgkmMMM....',
  },
  hurt: { 11: 'hHmMMMkkMMnMkkkMMMM.', 12: 'hHmkkkggkMnMkggkkkM.', 13: 'hHmMMMkkkMnMkkkMMMM.', 14: 'hHMmmmmmmmnmmmmmmmM.' },
};

/** The arm of the colossus on a man: a forearm of stone with a hoop, a crack, and a square fist. */
function stoneArm(p: RigPainter, e: Pt, h: Pt, z: number, stone: Ramp, band: Ramp, light: RGBA): void {
  const a = Math.atan2(e[1] - h[1], h[0] - e[0]) / RAD;
  const on = (d: number, side: number): Pt => along(along(h, a, d * z), a + 90, side * z);
  slab(p, on(-10, 0), on(-0.6, 0), 4.4 * z, 5.6 * z, stone);
  p.end();
  bolt(p, on(-9, 1.6), on(-4.6, -1.8), 0.6 * z, 2, light, 0.5);
  p.limb(on(-3.4, 4.6), on(-3.4, -4.6), 1.3 * z, 1.3 * z, band);
  p.end();
  rock(p, on(1, 0), 5.2 * z, stone, 6, a * RAD);
  p.end();
  for (const s of [-1.6, 1.6]) p.limb(on(2.4, s), on(4.6, s), 0.5 * z, 0.5 * z, flat(stone[0]));
}

const drummerKit = (c: Colors, lead: Kit): Kit => {
  const stone = ramp(c.metal, 0.46, 0.42);
  const cloth = ramp(c.primary);
  const bone = ramp(c.secondary);
  const hot = ramp(c.accent);
  const hair = ramp(c.hair);
  const glow = hex(c.glow);
  return {
    ...lead,
    body: { ...lead.body, arms: [9.5, 9.5], armR: [4.4, 4.2, 4.6], shoulder: 6.8 },
    upper: stone,
    fore: stone,
    hand: stone,
    handR: 4.4,
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const loud = pose.face === 'shout';
      // Drums of rock that keep the beat around him, whatever he does
      for (const [i, x, y, r, deg] of [[0, -29, -20, 6.6, 108], [1, 27, -27, 6.6, 74], [2, 34, -5, 5.8, 80]]) {
        const at: Pt = [b.neck[0] + (x + beat(ph, i * 2) * 1.2) * z, Math.max(11 * z, Math.min(b.ground[1] - 9 * z, b.neck[1] + (y + beat(ph, i * 2 + 1.6) * 1.8) * z))];
        rockDrum(p, at, r * z, deg, dark(stone), hot, bone[1], loud || Math.floor(ph / 2) % 3 === i);
      }
      // A wheel of stone where the great drum was, with a bite in it
      const at: Pt = [b.neck[0] - 9.6 * z, b.neck[1] + 4 * z];
      rock(p, at, 14.4 * z, dark(stone), 7, b.turn(20) * RAD);
      p.end();
      p.ball(at, 9 * z, loud ? [hot[1], glow, glow] : cloth);
      for (let i = 0; i < 6; i++) p.limb(along(at, ph * 10 + i * 60, 3.4 * z), along(at, ph * 10 + i * 60, 6.4 * z), 0.9 * z, 1.1 * z, flat(loud ? cloth[0] : hot[1]));
      p.end();
      // His hair stands up like a fire, each lock with an ember at the tip
      const turn = b.turn(-pose.tilt - pose.lean * 0.35);
      const top = along(b.neck, turn + 96, 14 * z);
      const locks = [[192, 19, 0], [160, 19, 1], [128, 17, 2], [94, 14, 3]].map(([deg, long, k]): [Pt, Pt, Pt] => {
        const mid = along(top, turn + deg + 4, (long * 0.72 + 1) * z);
        const tip = along(mid, turn + deg + 34, long * 0.42 * z);
        return [along(top, turn + deg, 7 * z), mid, [tip[0] - pose.wind[0] * 0.3 * z, tip[1] + (beat(ph, k) * 1.2 - pose.wind[1] * 0.24) * z]];
      });
      for (const [root, mid, tip] of locks) {
        p.limb(root, mid, 3.5 * z, 2.9 * z, hair);
        p.limb(mid, tip, 2.9 * z, 1.4 * z, hair);
        p.end();
      }
      for (const lock of locks) p.ball(lock[2], 2 * z, hot);
      p.end();
    },
    over: (p, b, pose, ph) => {
      lead.over?.(p, b, pose, ph);
      const z = b.zoom;
      stoneArm(p, b.elbowF, b.handF, z, dark(stone), dark(hot), hot[1]);
      // The far shoulder, also of stone
      rock(p, [b.shoulderF[0] + 1.6 * z, b.shoulderF[1] - 1 * z], 5.4 * z, dark(stone), 2);
      p.end();
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      const a = b.turn(pose.weapon);
      const storm = pose.prop === 'storm' || pose.face === 'shout';
      for (const [hand, deg, far] of [[b.handF, a - 14, 1], [b.handN, a, 0]] as Array<[Pt, number, number]>) {
        const on = (d: number, s = 0): Pt => along(along(hand, deg, d * z), deg + 90, s * z);
        const c1 = far ? dark(stone) : stone;
        // A pillar with a hoop: thin where he holds it, wide where it falls
        slab(p, on(-5), on(10), 1.6 * z, 2.2 * z, c1);
        p.end();
        slab(p, on(8.4), on(18.6), 3.4 * z, 4.6 * z, c1);
        p.end();
        p.limb(on(9.6, 3.6), on(9.6, -3.6), 1.3 * z, 1.3 * z, hot);
        p.end();
        bolt(p, on(12, 1.4), on(17.4, -1.4), (storm ? 1.1 : 0.6) * z, 3, storm ? glow : hot[1], 0.5);
        p.end(storm ? hot[1] : undefined);
      }
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      const { shoulderN: s, elbowN: e, handN: h } = b;
      stoneArm(p, e, h, z, stone, hot, hex(c.accent));
      // A boulder for a shoulder guard, over what is left of the straw
      const o: Pt = [s[0] - 1.4 * z, s[1] - 1.4 * z];
      for (let i = 0; i < 5; i++) {
        const deg = b.turn(-170 - pose.wind[0] * 0.8 + i * 26);
        p.limb(o, along(o, deg, (i % 2 ? 9.4 : 8.2) * z), 2.4 * z, 0.8 * z, i % 2 ? cloth : bone);
      }
      p.end();
      rock(p, o, 7 * z, stone, 9, b.turn(0) * RAD);
      p.end();
      bolt(p, along(o, 120, 5 * z), along(o, -40, 3.6 * z), 0.6 * z, 5, hot[1], 0.5);
    },
  };
};

const DUCK: Pose = { hip: [-1, 10], lean: 16, footN: [-12, 0], footF: [10, 0], handN: [4, 10], handF: [16, 3], weapon: 46 };

const drummerPoses: Book = {
  // Wide and low, like who carries a weight in each hand
  stand: { hip: [-1, 4], lean: 8, footN: [-14, 0], footF: [11, 0], handN: [-18, 10], handF: [19, 7], weapon: 110, wind: [7, -4] },
  crouch: DUCK,
  dash: { hip: [3, 4], lean: 36, footN: [-16, 4], footF: [9, 0], handN: [-14, 7], handF: [2, 13], weapon: 176, tilt: -12, wind: [14, 3] },

  light_c: { hip: [6, 4], lean: 20, footF: [16, 0], footN: [-13, 0], handN: [-8, 9], handF: [20, 1], weapon: 2, wind: [12, -2], arcs: [{ at: [20, 36], r: 20, from: 130, to: -18, thick: 6 }] },
  light2_c: { hip: [7, 4], lean: 24, footF: [16, 0], footN: [-14, 0], handN: [19, -7], handF: [6, 10], weapon: 34, face: 'shout', wind: [12, -1], arcs: [{ at: [12, 32], r: 29, from: -56, to: 52, thick: 7 }] },
  low_c: { ...DUCK, hip: [3, 11], lean: 30, footF: [15, 0], handN: [2, 12], handF: [19, 10], weapon: -2, wind: [9, 4], arcs: [{ at: [14, 8], r: 28, from: 200, to: 350, thick: 6, flat: 0.3 }] },
  // Both clubs from behind his back
  heavy_a: { hip: [-4, 3], lean: -16, tilt: -6, footN: [-14, 0], footF: [9, 2], handN: [-12, -13], handF: [-1, -17], weapon: 150, wind: [4, -6] },
  heavy_c: { hip: [8, 7], lean: 36, tilt: -12, footF: [18, 0], footN: [-15, 0], handN: [17, 11], handF: [20, 4], weapon: -26, face: 'shout', wind: [12, -8], arcs: [{ at: [8, 32], r: 40, from: 140, to: -40, thick: 12 }] },
  sweep_a: { ...DUCK, hip: [-4, 11], lean: 4, handN: [-16, 8], handF: [-4, 10], weapon: 190 },
  sweep_c: { ...DUCK, hip: [3, 12], lean: 30, tilt: -12, footN: [-16, 0], footF: [15, 0], handN: [18, 11], handF: [15, 11], weapon: -4, face: 'shout', wind: [11, 5], arcs: [{ at: [3, 6], r: 44, from: 200, to: 350, thick: 11, flat: 0.24 }] },
  air_light_c: { hip: [2, -2], lean: 18, footN: [-12, 9], footF: [4, 13], handN: [-8, -2], handF: [19, 5], weapon: -18, wind: [7, 6], arcs: [{ at: [18, 32], r: 22, from: 100, to: -50, thick: 6 }] },
  air_heavy_a: { hip: [0, -2], lean: -14, footN: [-12, 8], footF: [4, 13], handN: [-11, -14], handF: [4, -17], weapon: 140, face: 'shout', wind: [4, 6] },
  air_heavy_c: { hip: [3, -1], lean: 42, tilt: -8, footN: [-14, 12], footF: [-2, 15], handN: [15, 13], handF: [19, 8], weapon: -50, face: 'shout', wind: [8, 10], arcs: [{ at: [6, 26], r: 38, from: 120, to: -66, thick: 12 }] },
  sky_a: { hip: [0, -4], lean: -14, tilt: -8, footN: [-10, 13], footF: [7, 17], handN: [-15, -11], handF: [13, -14], weapon: 100, face: 'shout', wind: [2, -12] },
  // He falls upside down on his own beat, clubs first
  sky_c: { hip: [2, -6], lean: 24, spin: 62, tilt: -20, footN: [-10, 16], footF: [-2, 24], handN: [7, -16], handF: [15, -12], weapon: 84, face: 'shout', wind: [10, 10], arcs: [{ at: [10, 22], r: 36, from: 130, to: -100, thick: 11 }] },

  // Stone Beat: one stroke, and the colossus gives it back from the other side
  special_a: { hip: [-4, 5], lean: -6, footN: [-15, 0], footF: [9, 0], handN: [-18, 2], handF: [12, -12], weapon: 118, wind: [4, -6] },
  special_c: { hip: [7, 6], lean: 26, tilt: -10, footF: [18, 0], footN: [-15, 0], handN: [20, 3], handF: [-7, 10], weapon: -12, face: 'shout', wind: [14, 0], arcs: [{ at: [10, 30], r: 36, from: 170, to: -26, thick: 10, flat: 0.8 }] },
  // Rockslide on the Beat: he calls it down with both clubs
  skill_a: { hip: [-1, 9], lean: 20, tilt: 12, footN: [-14, 0], footF: [12, 0], handN: [4, 10], handF: [15, 7], weapon: -36, wind: [3, -8] },
  skill_c: { hip: [0, 1], lean: -14, tilt: -18, footN: [-13, 0], footF: [12, 0], handN: [-9, -16], handF: [12, -17], weapon: 74, face: 'shout', wind: [3, -16], arcs: [{ at: [2, 40], r: 34, from: 0, to: 170, thick: 8 }] },

  power_b: { hip: [0, -5], lean: -10, tilt: -18, footN: [-13, 5], footF: [12, 7], handN: [-18, -4], handF: [19, -6], weapon: 90, face: 'shout', wind: [2, -16] },
  // The Eye of the Drum: he turns on himself, one club high and the other low
  super_a: { hip: [-1, 11], lean: 24, tilt: 14, footN: [-16, 0], footF: [13, 0], handN: [12, 5], handF: [7, 7], weapon: 124, wind: [3, -14] },
  super_b: { hip: [0, 0], lean: -12, tilt: -10, footN: [-14, 3], footF: [12, 0], handN: [-19, 3], handF: [15, -14], weapon: 62, face: 'shout', wind: [16, -6], arcs: [{ at: [0, 34], r: 42, from: 190, to: 350, thick: 9, flat: 0.3 }] },
  super_c: { hip: [2, 5], lean: 22, tilt: -14, footN: [-12, 0], footF: [15, 3], handN: [18, 7], handF: [-12, -11], weapon: 4, face: 'shout', wind: [-13, -4], arcs: [{ at: [0, 30], r: 42, from: 10, to: 170, thick: 9, flat: 0.3 }] },
  super_d: { hip: [2, 13], lean: 38, tilt: -18, footN: [-20, 0], footF: [16, 0], handN: [8, 7], handF: [19, 3], weapon: -34, face: 'shout', wind: [3, -18], arcs: [{ at: [4, 5], r: 47, from: 90, to: -90, thick: 9, flat: 0.28 }, { at: [4, 5], r: 47, from: 90, to: 270, thick: 9, flat: 0.28 }] },

  getup_a: { hip: [-2, 11], lean: 30, footN: [-13, 0], footF: [9, 0], handN: [3, 10], handF: [15, 7], weapon: -16 },
  // On his back he lies on the wheel of stone
  air_b: { hip: [0, 0], spin: -62, lean: -8, footN: [0, 2], footF: [8, 8], handN: [-12, -2], handF: [10, -10], weapon: 40, face: 'hurt', tilt: -8, wind: [0, -8] },
  down: { hip: [3, 3], spin: -80, lean: 0, footN: [5, -7], footF: [0, -5], handN: [-3, 12], handF: [9, 11], weapon: -40, face: 'hurt', tilt: -6, wind: [2, 6] },

  win_a: { hip: [-1, 3], lean: 4, tilt: 8, footN: [-13, 0], footF: [11, 0], handN: [-8, 13], handF: [17, 11], weapon: -52 },
  // Both clubs on his shoulders, and the drums go on by themselves
  win_b: { hip: [0, 0], lean: -8, tilt: -14, footN: [-12, 0], footF: [12, 0], handN: [-6, -3], handF: [16, -13], weapon: 112, face: 'shout', wind: [6, -8] },
};

/** The mute colossus as an echo, of stone and embers: it raises an arm and lets it fall. */
function ghost(p: RigPainter, n: number): void {
  const c: Ramp = n === 0 || n === 4 ? [PLUM, COAL[1], COAL[2]] : n === 1 ? [COAL[0], CLOTH[0], CLOTH[1]] : [CLOTH[0], ROSE, FIRE];
  const sink = [16, 3, 0, 0, 10][n];
  const at = (x: number, y: number): Pt => [x, y + sink];
  const arm: Pt[] = [[at(28, 44), at(38, 52)], [at(27, 18), at(34, 9)], [at(42, 38), at(47, 58)], [at(41, 42), at(46, 62)], [at(38, 48), at(44, 62)]][n] as Pt[];
  // The two sticks that somebody left in its back
  for (const [x, y] of [[6, 18], [18, 10]]) {
    p.limb(at(16, 36), at(x, y), 1.5, 1.3, flat(c[1]));
    p.end();
    p.ball(at(x, y), 3.6, n === 0 || n === 4 ? c : HOT);
    p.end();
  }
  p.limb(at(17, 56), [16, 72], 6.4, 5, c);
  p.limb(at(27, 58), [30, 72], 6, 5, c);
  p.end();
  rock(p, at(20, 42), 14.4, c, 8, 0.3);
  p.end();
  // The head: a heavy brow, two eyes, and a plate where the mouth would be
  poly(p, [at(30, 25), at(34, 20), at(45, 20), at(49, 26), at(49, 39), at(45, 44), at(34, 44), at(30, 39)], c[1]);
  poly(p, [at(33, 25), at(35, 21), at(38, 19), at(43, 19), at(46, 22), at(47, 25)], c[0]);
  p.limb(at(31, 27), at(49, 27), 1.8, 1.8, c);
  p.end();
  for (const x of [35, 44]) p.limb(at(x, 31), at(x + 2, 31.4), 1.5, 1.3, flat(n > 0 && n < 4 ? W : FIRE));
  p.end(PLUM);
  poly(p, [at(33, 35), at(50, 35), at(49, 43), at(35, 43)], c[2]);
  poly(p, [at(34, 40), at(50, 40), at(49, 43), at(35, 43)], c[1]);
  bolt(p, at(43, 35), at(42, 43), 0.6, 2, PLUM, 0.5);
  p.end();
  const root = at(24, 37);
  p.limb(root, arm[0], 7, 6, c);
  p.end();
  p.limb(arm[0], arm[1], 5.8, 7, c);
  p.end();
  rock(p, arm[1], 9.6, c, 6, n);
  p.end();
  bolt(p, at(12, 38), at(26, 48), 1, 4, n === 0 || n === 4 ? FIRE : AMBER, 0.5);
  p.end();
  if (n === 1) p.arc({ at: [0, 0], r: 25, from: 100, to: 150, thick: 3 }, [25, 38], 1, AMBER);
  if (n === 2) p.arc({ at: [0, 0], r: 28, from: 112, to: -34, thick: 9 }, [25, 38], 1, FIRE);
  if (n === 2 || n === 3) {
    for (let i = 0; i < 5; i++) bolt(p, along([45, 70], 10 + i * 40, 4), along([45, 70], 10 + i * 40, n === 2 ? 9 : 7), 1.1, i, i % 2 ? AMBER : W, 0.3);
    p.end(FIRE);
  }
  // Pieces of it that come and go
  for (let i = 0; i < 4 && (n === 0 || n === 4); i++) rock(p, [7 + i * 13, 24 + hash2(i, n, 3) * 20], 2.6, SHALE, i);
  for (let x = 0; x < p.w; x++) for (let y = 74; y < p.h; y++) p.out.clear(x, y);
}

/** The mask with no mouth over the drum that it plays, with a club up at each side. */
function drummerBust(p: RigPainter, n: number): void {
  const y = [0, 1, 2, 1][n];
  const at = (px: number, py: number): Pt => [px, py + y];
  // His hair, a fire of ropes with an ember at each tip
  for (const [deg, long] of [[196, 38], [172, 43], [20, 38], [148, 43], [42, 42], [124, 42], [66, 42], [95, 44]]) {
    const sway = Math.sin((n / 4) * TAU + deg) * 3;
    const root = along(at(71, 44), deg, 18);
    const mid = along(at(71, 44), deg + sway * 0.4, long * 0.76);
    const tip = along(at(71, 45), deg + 9 + sway, long * 0.94);
    p.limb(root, mid, 6.6, 5, COAL);
    p.limb(mid, tip, 5, 2.4, COAL);
    p.end();
    p.ball(tip, 2.8, HOT);
    p.end();
  }
  // Two arms of stone: while one club goes up, the other comes down
  for (const [x, s, c, lift] of [[104, 1, dark(CHALK), 6 - [0, 3, 6, 3][n]], [19, -1, CHALK, [0, 3, 6, 3][n]]] as Array<[number, number, Ramp, number]>) {
    const q = (px: number, py: number): Pt => [x + px * s, py + lift];
    slab(p, q(-20, 88 - lift), q(-5, 97 - lift), 9, 8, s > 0 ? c : SHALE);
    p.end();
    slab(p, q(-3, 101 - lift), q(0, 74), 7.6, 8.6, c);
    p.end();
    rock(p, q(-3, 100 - lift), 9, s > 0 ? c : SHALE, 3);
    p.end();
    bolt(p, q(-2, 98 - lift), q(1, 82), 0.9, 5, FIRE, 0.5);
    p.limb(q(-8, 78), q(8, 78), 2.2, 2.2, HOT);
    p.end();
    slab(p, q(0, 72), q(3, 34), 3.6, 4.4, c);
    p.end();
    slab(p, q(2, 40), q(4, 10), 6.4, 8.6, c);
    p.end();
    p.limb(q(-5, 38), q(10, 38), 2, 2, HOT);
    p.end();
    bolt(p, q(3, 32), q(5, 17), 1.2, 7, n % 2 ? AMBER : FIRE, 0.5);
    p.end();
    rock(p, q(0, 66), 9.4, c, 6, s);
    p.end();
    for (const k of [-4, 0, 4]) poly(p, [q(k, 65), q(k + 0.4, 65), q(k + 0.4, 69), q(k, 69)], c[0]);
  }
  // Shoulders, in an open vest, with a string of stones
  poly(p, [at(38, 86), at(54, 76), at(86, 76), at(98, 86), at(94, 106), at(42, 106)], CLOTH[0]);
  poly(p, [at(40, 86), at(54, 77), at(60, 77), at(58, 98), at(42, 98)], CLOTH[1]);
  poly(p, [at(58, 76), at(84, 76), at(84, 100), at(58, 100)], hex('#7a4030'));
  poly(p, [at(74, 76), at(84, 76), at(84, 100), at(76, 100)], hex('#a4603c'));
  p.end();
  // The mask: one block, a face with a light side and a dark one
  poly(p, [at(45, 34), at(99, 34), at(101, 52), at(97, 70), at(83, 83), at(66, 83), at(51, 70), at(44, 52)], CHALK[1]);
  poly(p, [at(45, 34), at(50, 34), at(51, 54), at(58, 69), at(71, 83), at(66, 83), at(51, 70), at(44, 52)], CHALK[0]);
  poly(p, [at(94, 40), at(100, 40), at(101, 52), at(97, 70), at(83, 83), at(80, 83), at(91, 68), at(95, 54)], CHALK[2]);
  // A brow that falls to the middle
  poly(p, [at(50, 38), at(99, 38), at(100, 43), at(80, 50), at(71, 50), at(50, 43)], CHALK[2]);
  poly(p, [at(72, 44), at(79, 44), at(81, 62), at(71, 62)], CHALK[2]);
  poly(p, [at(71, 62), at(81, 62), at(78, 66), at(73, 66)], CHALK[0]);
  p.end();
  p.limb(at(45, 34), at(99, 34), 3.2, 3.2, HOT);
  p.end();
  for (let i = 0; i < 8; i++) p.ball(at(48 + i * 6.8, 34), 1.5, CLOTH);
  p.end();
  // Eyes like two coals
  for (const [x, s] of [[60, 1], [91, -1]]) {
    const e = (px: number, py: number): Pt => at(x + px * s, py);
    poly(p, [e(-9, 45), e(9, 51), e(8, 57), e(1, 58), e(-7, 54)], PLUM);
    poly(p, [e(-5, 48), e(6, 52), e(5, 55), e(0, 55.6), e(-4, 53)], n === 2 ? AMBER : FIRE);
    poly(p, [e(-1, 50), e(4, 52), e(3, 54), e(0, 54)], n === 2 ? W : AMBER);
    p.end();
  }
  // Painted beats on the cheeks. Under them there is only stone
  for (const [x, s] of [[56, 1], [94, -1]]) for (let k = 0; k < 3; k++) p.limb(at(x + (k * 2.6 - 3) * s, 61 + k * 4), at(x + (k * 1.8 + 6) * s, 63 + k * 4), 1.2, 0.9, flat(k === n % 3 ? FIRE : ROSE));
  bolt(p, at(76, 82), at(75, 74), 0.6, 4, n % 2 ? FIRE : CHALK[0], 0.3);
  p.end();
  // The great drum of rock, that shakes
  for (let i = 0; i < 6; i++) {
    rock(p, at(48 + i * 10, 88 + Math.sin((i / 5) * Math.PI) * 4), 4.6, i % 2 ? CHALK : HOT, i);
    p.end();
  }
  const hit = n % 2 === 0;
  for (let yy = 82; yy < 112; yy++) {
    for (let x = 34; x < 107; x++) {
      const v = (x - 70) / 31;
      if (Math.abs(v) > 1) continue;
      const curve = Math.sqrt(1 - v * v) * 7.4;
      const skin = Math.hypot(v, (yy - 91) / 7.4);
      const down = (yy - 91 - curve) / 13; // From the upper hoop to the lower one
      if (yy < 91 - curve || down > 1) continue;
      const tone = v > 0.35 ? 2 : v < -0.4 ? 0 : 1;
      const rope = Math.abs(wrap(Math.asin(v) * 2.6 + 0.5, 1) - 0.5) * 2;
      p.px(x, yy, skin < 1
        ? skin > 0.86 ? HOT[2] : skin < 0.2 || Math.abs(skin - 0.42 - n * 0.08) < 0.06 ? (hit ? FIRE : HOT[0]) : hit ? W : AMBER
        : down < 0.24 || down > 0.8 ? HOT[tone] : Math.abs(rope - (down - 0.24) / 0.56) < 0.16 ? AMBER : SHALE[tone]);
    }
  }
  p.end();
}

const drummerFx: FusionArt['fx'] = {
  // Two clubs that cross, and what is left of the beat
  edge: drawn(66, 66, 5, PLUM, (p, n) => {
    const mid: Pt = [33, 33];
    const strokes = [[-38, 0], [38, 1]].slice(0, n === 0 ? 1 : 2);
    for (const [deg, late] of strokes) {
      const from = [-0.9, -1, -0.5, 0.1, 0.55][n];
      const to = [0.2, late ? 0.6 : 1, 1, 1, 1][n];
      const [a, b] = [along(mid, deg, from * 29), along(mid, deg, to * 29)];
      const thick = [4, 4.6, 3.6, 2.4, 1.4][n];
      p.limb(a, b, 0.6, thick, flat(late ? ROSE : FIRE));
      p.limb(lerp(a, b, 0.2), lerp(a, b, 0.97), 0.5, thick * 0.62, flat(AMBER));
      p.limb(lerp(a, b, 0.45), lerp(a, b, 0.95), 0.4, thick * 0.32, flat(W));
      p.end(PLUM);
    }
    // Chips of stone, up and down, that leave the middle free
    for (let i = 0; i < 6 && n > 0; i++) {
      const q = along(mid, 62 + i * 24 + (i > 2 ? 108 : 0), [0, 13, 18, 22, 26][n] + hash2(i, 2, 6) * 4);
      rock(p, q, [0, 4, 3.6, 2.8, 1.9][n] * (0.8 + hash2(i, 5, 6) * 0.4), i % 2 ? CHALK : HOT, i, n);
      p.end();
    }
  }),
  echo: drawn(60, 78, 5, PLUM, ghost, true),
  // A boulder with a drum in it, and the air on fire behind
  second: drawn(38, 54, 4, PLUM, (p, n) => {
    for (const [x, tall, c, r] of [[-9, 20, ROSE, 3.4], [9, 24, ROSE, 3.4], [-4, 29, FIRE, 4], [5, 26, FIRE, 4], [0, 21, AMBER, 3.6]] as Array<[number, number, RGBA, number]>) {
      const flick = Math.sin((n / 4) * TAU + x) * 2.6;
      p.limb([19 + x, 33], [19 + x * 0.9 + flick * 0.3, 35 - tall + flick], r, 0.6, flat(c));
    }
    p.end(PLUM);
    slab(p, [19, 36], [19, 50], 11, 1.6, SHALE);
    p.end();
    rock(p, [19, 31], 12.4, CHALK, 4, (n / 4) * (TAU / 7));
    p.end();
    p.ball([19, 30], 7.6, HOT);
    p.end();
    p.ball([19, 30], 5.4, flat(n % 2 ? W : AMBER));
    p.ball([19, 30], 2, flat(n % 2 ? FIRE : ROSE));
    p.end();
    for (let i = 0; i < 3; i++) rock(p, [6 + i * 13, 6 + wrap(i * 5 - n * 2.4, 10) + (i === 1 ? -1 : 4)], 2.6, SHALE, i, n);
    p.end();
  }),
  // The skin of a drum that turns until everything falls to its middle
  best: drawn(154, 70, 4, PLUM, (p, n) => {
    const spin = (n / 4) * 120;
    const on = (deg: number, k: number): Pt => [77 + Math.cos(deg * RAD) * 66 * k, 33 + Math.sin(deg * RAD) * 24 * k];
    const ring = (k: number, from: number, to: number, r: number, c: RGBA) => {
      for (let a = from; a < to; a += 10) {
        const near = 0.75 + Math.sin((a + 5) * RAD) * 0.45;
        p.limb(on(a, k), on(Math.min(to, a + 10), k), r * near, r * near, flat(c));
      }
    };
    const stones = (back: boolean) => {
      for (let i = 0; i < 12; i++) {
        const deg = wrap(i * 30 + spin * 0.75, 360);
        if (deg > 180 !== back) continue;
        const near = 0.8 + Math.sin(deg * RAD) * 0.4;
        if (i % 3) rock(p, on(deg, 0.98 + (i % 2) * 0.04), 6.4 * near, back ? SHALE : CHALK, i % 3, spin * RAD + i);
        else rockDrum(p, on(deg, 0.96), 6.4 * near, 90 + Math.cos(deg * RAD) * 24, SHALE, HOT, AMBER, !back);
        p.end();
      }
    };
    stones(true);
    ring(0.84, 180, 360, 4.4, CLOTH[0]);
    ring(0.84, 0, 180, 5, ROSE);
    p.end();
    // Strokes that go in, faster in the front
    for (let i = 0; i < 6; i++) {
      const at = i * 60 + spin;
      for (let s = 0; s < 6; s++) {
        const [k0, k1] = [0.86 - s * 0.08, 0.86 - (s + 1) * 0.08];
        const near = 0.8 + Math.sin((at + s * 16) * RAD) * 0.4;
        p.limb(on(at + s * 16, k0), on(at + s * 16 + 16, k1), (3.4 - s * 0.36) * near, (3 - s * 0.36) * near, flat(i % 2 ? FIRE : s > 2 ? W : AMBER));
      }
      p.end(PLUM);
    }
    ring(0.3, 0, 360, 2, AMBER);
    p.end(CLOTH[0]);
    stones(false);
  }),
  avatar: drawn(122, 114, 4, PLUM, drummerBust),
  // Rings of sound, broken, with pebbles that ride on them
  crest: drawn(98, 98, 4, PLUM, (p, n) => {
    const mid: Pt = [49, 49];
    for (const [r, from, long, c, dir] of [[43, 20, 74, FIRE, 1], [43, 140, 74, ROSE, 1], [43, 260, 74, FIRE, 1], [32, 80, 56, AMBER, -1], [32, 200, 56, AMBER, -1], [32, 320, 56, AMBER, -1]] as Array<[number, number, number, RGBA, number]>) {
      const start = from + dir * n * 30;
      for (let k = 0; k < 7; k++) {
        const t = dir > 0 ? k / 7 : 1 - k / 7;
        p.limb(along(mid, start + (long * k) / 7, r), along(mid, start + (long * (k + 1)) / 7, r), 0.6 + t * 1.4, 0.6 + t * 1.5, flat(c));
      }
      p.end();
      const head = start + (dir > 0 ? long + 6 : -6);
      if (r > 40) rockDrum(p, along(mid, head, r - 3), 5.6, 90, SHALE, HOT, AMBER, n % 2 === 0);
      else rock(p, along(mid, head, r), 3.2, CHALK, 3, n);
      p.end();
    }
  }),
};

const stoneDrummer: FusionArt = {
  colors: [
    { skin: '#7a4030', hair: '#4c2450', primary: '#b52a62', secondary: '#f6dcae', accent: '#ff8f2a', metal: '#b8a698', boot: '#4a2444', glow: '#ffe08a' },
    { skin: '#8c5a3c', hair: '#1f4a50', primary: '#e8743a', secondary: '#fff0d8', accent: '#38c8d8', metal: '#7fa08c', boot: '#5a2c28', glow: '#c0fff4' },
  ],
  aura: [['#ff6a3c', '#ffe6a0'], ['#2aa8c0', '#d8fff8']],
  line: ['#260c28', '#1c2430'],
  tones: DRUM_TONES,
  kit: drummerKit,
  head: MASK,
  headAt: [1, 1],
  palette: (c) => {
    const stone = ramp(c.metal, 0.46, 0.42);
    return { M: stone[0], m: stone[1], n: stone[2], k: hex('#200c24') };
  },
  face: [2, 50],
  poses: drummerPoses,
  fx: drummerFx,
};

export const tambo: [FusionArt, FusionArt] = [thunderIdol, stoneDrummer];
