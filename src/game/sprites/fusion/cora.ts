// ============================================================================
// The two fusions of Cora.
// Reef Scorpion (the inverse form commands): the scorpion of dry salt, now with
// the sea back in it. A living reef grows on its shell and its head, water shines
// in every joint, and the stinger is a harpoon of water.
// Queen of Salt (the awakened form commands): the lancer in armor of salt
// crystals, with a tail that carries a second lance, and a pincer for a hand.
// ============================================================================

import { TAU, type FusionArt, type FxArt } from '../art';
import { along, dark, lerp, RAD, type Colors } from '../kit';
import { hash2, hex, mix, type RGBA } from '../pixels';
import { RigPainter, type Bones, type FullPose, type Pt, type Ramp } from '../rig';

// ------------------------------------------------------------ shared pieces

const WHITE = hex('#ffffff');
const flat = (c: RGBA): Ramp => [c, c, c];
const tint = (c: string, shade: string, light: string, k = 0.55, j = 0.5): Ramp => [mix(hex(c), hex(shade), k), hex(c), mix(hex(c), hex(light), j)];
const angle = (a: Pt, b: Pt): number => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;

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
  for (let k = 0, i = 0; k <= n; k++) {
    const far = (at[at.length - 1] * k) / n;
    while (i < fine.length - 2 && at[i + 1] < far) i++;
    out.push(lerp(fine[i], fine[i + 1], (far - at[i]) / (at[i + 1] - at[i] || 1)));
  }
  return out;
}

/** A crystal: a straight side and a long point. */
function shard(p: RigPainter, at: Pt, deg: number, long: number, r: number, c: Ramp): void {
  const neck = along(at, deg, long * 0.5);
  p.limb(at, neck, r * 0.8, r, c);
  p.limb(neck, along(at, deg, long), r, 0.4, c);
}

/** A branch of coral: it forks, and each tip is alive. */
function coral(p: RigPainter, at: Pt, deg: number, long: number, r: number, c: Ramp, tip: Ramp, line?: RGBA): void {
  const fork = along(at, deg, long * 0.5);
  const low = along(at, deg, long * 0.28);
  const ends: Pt[] = [along(fork, deg + 24, long * 0.52), along(fork, deg - 30, long * 0.44), along(low, deg + 62, long * 0.36)];
  p.limb(at, fork, r, r * 0.85, c);
  p.limb(fork, ends[0], r * 0.85, r * 0.6, c);
  p.limb(fork, ends[1], r * 0.8, r * 0.6, c);
  p.limb(low, ends[2], r * 0.7, r * 0.55, c);
  for (const e of ends) p.ball(e, r * 0.72, tip);
  p.end(line);
}

interface Claw {
  palm: Ramp;
  finger: Ramp;
  tooth: Ramp;
}

/** A hand that only knows how to close, with a palm as big as a shield. */
function pincer(p: RigPainter, elbow: Pt, hand: Pt, k: number, open: number, c: Claw, line?: RGBA): void {
  const deg = angle(elbow, hand);
  const go = (x: number, y: number): Pt => along(along(hand, deg, x * k), deg + 90, y * k);
  // The finger that moves, below
  const root = go(5, -3.4);
  const mid = along(root, deg - open, 7 * k);
  p.limb(root, mid, 2.7 * k, 2.4 * k, c.finger);
  p.limb(mid, along(mid, deg - open + 38, 7.4 * k), 2.4 * k, 0.5 * k, c.finger);
  p.end(line);
  // Teeth, and the finger that does not move
  for (const x of [10, 14]) p.limb(go(x, 4), go(x + 0.8, 0.2), 1.3 * k, 0.4 * k, c.tooth);
  p.end(line);
  p.limb(go(7, 4), go(14, 6.6), 3.6 * k, 2.8 * k, c.finger);
  p.limb(go(14, 6.6), go(21.5, 1.4), 2.8 * k, 0.5 * k, c.finger);
  p.end(line);
  p.limb(go(-2, 0.4), go(5, 1.4), 3.4 * k, 6 * k, c.palm);
  p.end(line);
}

interface TailLook {
  /** Radius at the hips and at the tip. */
  r: [number, number];
  plate: Ramp[];
  joint: Ramp;
  /** What grows on the back of a plate. */
  back: (i: number, at: Pt, deg: number) => void;
  tip: (at: Pt, deg: number) => void;
  line?: RGBA;
}

/** Plates that cover one another, with light in the joints. From the tip to the hips. */
function tail(p: RigPainter, knots: Pt[], n: number, z: number, droop: number, look: TailLook): void {
  const pts = curve(knots, n);
  look.tip(pts[n], angle(pts[n - 1], pts[n]) - droop);
  for (let i = n - 1; i >= 0; i--) {
    const r = (look.r[0] + ((look.r[1] - look.r[0]) * i) / (n - 1)) * z;
    const [a, c] = [pts[i], pts[i + 1]];
    p.limb(lerp(a, c, 0.5), lerp(a, c, 1.05), r * 0.72, r * 0.66, look.joint);
    p.end(look.line);
    const deg = angle(a, c);
    look.back(i, along(lerp(a, c, 0.4), deg + 90, r * 0.7), deg);
    p.limb(lerp(a, c, 0.08), lerp(a, c, 0.56), r * 0.8, r, look.plate[i % look.plate.length]);
    p.end(look.line);
  }
}

/** Where a tail goes. From the hips (x forward, y up), or from the floor under the feet. */
function tailWay(b: Bones, pose: FullPose, ph: number, rest: Pt[]): Pt[] {
  const z = b.zoom;
  const keep = ([x, y]: Pt): Pt => [Math.max(10 * z, x), Math.max(10 * z, Math.min(y, b.ground[1] - 4 * z))];
  const at = ([x, y]: Pt): Pt => keep(along(along(b.hip, b.turn(0), x * z), b.turn(90), y * z));
  const from = ([x, y]: Pt): Pt => keep([b.ground[0] + x * z, b.ground[1] - y * z]);
  const start: Pt[] = [at([-3, 0])];
  // Lying down, it has no strength left
  if (Math.abs(pose.spin) > 60) return [at([0, -2]), ...([[10, 5], [26, 9], [40, 4], [50, 4]] as Pt[]).map(([x, y]): Pt => [b.hip[0] + x * z, b.ground[1] - y * z])];
  const ways: Record<string, Pt[]> = {
    // Gathers, close to the back
    coil: [[-24, 16], [-38, 28], [-34, 52], [-16, 58], [-10, 44], [-22, 36]],
    // Over the head, and down on the rival
    lash: [[-20, 26], [-16, 54], [8, 66], [32, 60], [42, 44]],
    // A spear, straight ahead
    spear: [[-24, 24], [-30, 46], [-10, 60], [14, 54], [34, 44]],
    // Around the feet
    floor: [[-22, 20], [-36, 10], [-20, 5], [6, 5], [28, 6]],
    // Up like a spout
    spout: [[-20, 20], [-32, 32], [-26, 48], [-30, 60], [-20, 68]],
    // To one side and the other, when it stirs the sea
    left: [[-20, 24], [-38, 30], [-40, 48], [-26, 60], [-36, 66]],
    right: [[-20, 26], [-24, 50], [-4, 66], [22, 66], [44, 58]],
  };
  const own = ways[pose.prop];
  if (own) return [...start, ...own.map(from)];
  const [wx, wy] = [pose.wind[0] - 8, pose.wind[1] + 3];
  const sway = Math.sin(ph) * 1.6;
  return [...start, ...rest.map(([x, y], i): Pt => at([x + (i / rest.length) * (sway - wx * 0.8), y + (i / rest.length) * wy * 0.6]))];
}

/** Points that turn with the head: `fwd` towards the face, `up` from the neck. */
function skull(b: Bones, pose: FullPose): (fwd: number, up: number) => Pt {
  const a = pose.spin + pose.tilt + pose.lean * 0.35;
  return (fwd, up) => along(along(b.neck, -a, fwd * b.zoom), 90 - a, up * b.zoom);
}
const headTurn = (pose: FullPose): number => -(pose.spin + pose.tilt + pose.lean * 0.35);

// ------------------------------------------------------------ Reef Scorpion

interface Reef {
  shell: Ramp;
  deep: Ramp;
  coral: Ramp;
  tip: Ramp;
  sponge: Ramp;
  water: Ramp;
}
const reefOf = (c: Colors): Reef => ({
  shell: tint(c.primary, c.boot, '#d8fff0', 0.55, 0.45),
  deep: tint(c.secondary, c.boot, '#9fe6ff', 0.55, 0.36),
  coral: tint(c.accent, c.boot, '#ffe6d0', 0.46, 0.45),
  tip: flat(mix(hex(c.accent), hex('#fff2e0'), 0.72)),
  sponge: tint(c.metal, c.accent, '#fffbe0', 0.5, 0.55),
  water: [mix(hex(c.glow), hex(c.secondary), 0.5), hex(c.glow), WHITE],
});

/** A harpoon that is all water: a long point, two barbs, and what it spills. */
function harpoon(p: RigPainter, at: Pt, deg: number, z: number, m: Reef, line?: RGBA): void {
  const go = (x: number, y: number): Pt => along(along(at, deg, x * z), deg + 90, y * z);
  for (const s of [1, -1]) {
    p.limb(go(9, 0), go(3, 6.4 * s), 2.2 * z, 0.5 * z, m.water);
    p.end(line);
  }
  p.limb(go(0, 0), go(8, 0), 3.4 * z, 3.9 * z, m.water);
  p.limb(go(8, 0), go(21, -1), 3.9 * z, 0.5 * z, m.water);
  p.end(line);
  p.limb(go(-1, 0), go(1.4, 0), 4.4 * z, 3.8 * z, m.coral);
  p.end(line);
}

const REEF_HEAD = [
  '..........................',
  '.........qqqqqqq..........',
  '......qqqqpppppqqqq.......',
  '....qqqpppppqqppppqqqq....',
  '...qqpppPppqqqppPppppqqq..',
  'q.qqpppPpppqgqpppPppppppqq',
  'qqqpppPppppqgqppppPpppppqq',
  '.qpppPpppppqgqpppppPppppP.',
  '..pppppppppqgqpppppppPPPP.',
  '..PpppPPPPPPqpPPPPPPPPPP..',
  '..PPPPkkkkkPpPPkkkkkkkk...',
  '..pPPkGkkkkkPkkkkkkGkkk...',
  '..pPPkggGkkkkkkkkGggkk....',
  '..pPPkggwggkkkkggwwgkk....',
  '..ppPPkggwwgkkkgwwggk.....',
  '..pppPPkkGggkkkggGkkk.....',
  '..PpppPPPkkkkkkkkkkPP.....',
  '..PpPppppPPkgkgkkPPpP.....',
  '..oPPpppppPPkkkkPPppP.....',
  '.oeoPPppppPpPPPpPpppPo....',
  '.oeeoPPpppPppqppPpPooeo...',
  '.OoeeoPPPPPpppPPPPoeeoO...',
  '..OoeeoooPPPPPPooeeeoO....',
  '...OooeeeoOkkkOoeeoOO.....',
  '....OOooooOk.kOooOO.......',
  '......OOOO.....OO.........',
  '..........................',
];

const T1: FusionArt['tones'] = ['#f2ffff', '#7ff5ea', '#ff6d8c', '#17728f', '#0d1c4a'];
const REEF_COLORS: Colors = { skin: '#123a5c', hair: '#0f2f58', primary: '#1c8f94', secondary: '#1f5a8a', accent: '#ff5f7e', metal: '#ffc94f', boot: '#0b1440', glow: '#6ff7ee' };

const reef: FusionArt = {
  colors: [REEF_COLORS, { skin: '#3a1a58', hair: '#2a1450', primary: '#7a3fae', secondary: '#4b2c86', accent: '#ff9a2e', metal: '#b6f25a', boot: '#1a0b3c', glow: '#8dffb4' }],
  aura: [['#19b8c4', '#d6fff8'], ['#8a4fe0', '#d4ffe0']],
  line: ['#08183f', '#1e0a44'],
  tones: T1,
  kit: (c, lead) => {
    const m = reefOf(c);
    const open = (pose: FullPose) => (pose.face === 'calm' ? 20 : 44);
    const claw: Claw = { palm: m.shell, finger: m.coral, tooth: m.sponge };
    const far: Claw = { palm: dark(m.shell), finger: dark(m.coral), tooth: dark(m.sponge) };
    return {
      ...lead,
      upper: m.water,
      fore: m.deep,
      hand: m.water,
      trunk: (u, v) => (v > 0 && u > 0.1 && u < 0.92 ? (Math.floor(u * 7) % 2 ? m.water : m.deep) : m.shell),
      behind: (p, b, pose, ph) => {
        const z = b.zoom;
        const rest: Pt[] = [[-15, -5], [-29, 4], [-34, 24], [-25, 45], [-4, 54], [13, 51]];
        tail(p, tailWay(b, pose, ph, rest), 8, z, pose.prop ? 6 : 26, {
          r: [8.2, 4.2],
          plate: [m.shell, m.deep],
          joint: m.water,
          // It grew where the plates do not move
          back: (i, at, deg) => {
            if (i === 2 || i === 5) coral(p, at, deg + 84, 9 * z, 1.7 * z, m.coral, m.tip);
            if (i === 4) {
              for (const [s, long] of [[-26, 5], [14, 6.6]]) p.limb(at, along(at, deg + 90 + s, long * z), 1.7 * z, 2.1 * z, m.sponge);
              p.end();
            }
          },
          tip: (at, deg) => harpoon(p, at, deg, z, m),
        });
        // A sea fan opens on its back: the web, its ribs, and the edge
        const up = angle(b.hip, b.neck);
        const root = along(lerp(b.hip, b.neck, 0.7), up + 90, 3 * z);
        const rib = (k: number, long: number): Pt => along(root, up + 22 + k * 19 + Math.sin(ph + k * 0.7) * 3, (long - Math.abs(k - 2.4) * 2) * z);
        for (let k = 0; k < 6; k++) p.limb(root, rib(k, 22), 1.4 * z, 4.4 * z, dark(m.coral));
        for (let k = 0; k < 6; k++) {
          p.limb(root, rib(k, 28), 1 * z, 0.6 * z, m.coral);
          if (k) for (const far of [14, 21]) p.limb(rib(k - 1, far), rib(k, far + 1), 0.5 * z, 0.5 * z, m.coral);
        }
        p.end();
        // Far legs, only when there is a floor to stand on
        if (Math.abs(pose.spin) > 60) return;
        const air = Math.min(pose.footN[1], pose.footF[1]);
        for (const [x, up] of [[-14, 13], [27, 10]]) {
          const foot: Pt = [b.hip[0] + x * (air > 1 ? 0.75 : 1) * z, b.ground[1] - (air > 1 ? air * 0.6 + 2 : 2) * z];
          const knee: Pt = [lerp(b.hip, foot, 0.62)[0], Math.min(b.hip[1], foot[1]) - up * 0.7 * z];
          p.limb(knee, foot, 1.8 * z, 0.4 * z, dark(m.deep));
          p.limb(b.hip, knee, 2.2 * z, 1.8 * z, dark(m.shell));
          p.end();
        }
      },
      over: (p, b, pose, ph) => {
        const z = b.zoom;
        const up = angle(b.hip, b.neck);
        // Sponges on its back, like a row of pipes
        const root = (t: number): Pt => along(lerp(b.hip, b.neck, t), up + 90, 4.6 * z);
        for (const [s, long] of [[92, 9], [66, 12.5], [42, 10]]) {
          const end = along(root(0.5), up + s, long * z);
          p.limb(root(0.42), end, 1.9 * z, 2.7 * z, m.sponge);
          p.end();
          p.ball([end[0], end[1] - 0.8 * z], 1.2 * z, flat(m.coral[0]));
          p.end(m.sponge[0]);
        }
        lead.over?.(p, b, pose, ph);
        // The braid she had is a stream now
        const s = skull(b, pose);
        p.ribbon(s(-8, 13), [pose.wind[0] * 0.9, pose.wind[1] - 5], z, 15, 2.6, m.water, ph);
        p.end();
        // Two antlers of living coral
        const t = headTurn(pose);
        coral(p, s(6, 22), t + 84, 16 * z, 2 * z, dark(m.coral), m.coral);
        coral(p, s(-4, 23), t + 130, 19 * z, 2.3 * z, m.coral, m.tip);
      },
      weapon: (p, b, pose) => pincer(p, b.elbowF, b.handF, b.zoom * 0.92, open(pose) + 4, far),
      front: (p, b, pose) => {
        const z = b.zoom;
        pincer(p, b.elbowN, b.handN, z * 1.16, open(pose), claw);
        // A brain of coral and a tuft of anemone on the shoulder
        const s = b.shoulderN;
        for (const [deg, long] of [[184, 8], [156, 9.4], [128, 9]]) p.limb(s, along(s, deg, long * z), 1.6 * z, 1.1 * z, m.coral);
        for (const [deg, long] of [[184, 8], [156, 9.4], [128, 9]]) p.ball(along(s, deg, long * z), 1.4 * z, m.tip);
        p.end();
        p.limb([s[0] - 3 * z, s[1] + 2.4 * z], [s[0] + 3 * z, s[1] + 3.2 * z], 3.4 * z, 2.6 * z, m.deep);
        p.end();
        p.limb([s[0] - 3 * z, s[1] - 1 * z], [s[0] + 2.4 * z, s[1]], 4.2 * z, 3.2 * z, m.shell);
        p.end();
        for (const [x, y] of [[-4, -2], [-1, -1], [2, -1.6]]) p.ball([s[0] + x * z, s[1] + y * z], 0.7 * z, m.water);
        p.end(m.shell[0]);
      },
    };
  },
  head: {
    calm: REEF_HEAD,
    // The mouth opens to the sides
    shout: {
      18: '..oPPppppPkkkkkkkPppP.....',
      19: '.oeoPPppPkwkwkwkwkppP.....',
      20: '.oeeoPPPkkrrrrrrrkkPo.....',
      21: '.OoeeoPPkrrrrrrrrkPoeo....',
      22: '..OoeeoOkkwkwkwkkkoeeo....',
      23: '...OoeeooOkkkkkkkooeeO....',
      24: '....OOoeeeoO....OoeoO.....',
      25: '......OOOO.......OOO......',
    },
    hurt: {
      12: '..pPPkkkkkkkkkkkkkkkkk....',
      13: '..pPPkGggGkkkkkGgggGkk....',
      14: '..ppPPkkkggGkkGggkkkk.....',
      15: '..pppPPkkkkkkkkkkkkkk.....',
    },
  },
  headAt: [2, 1],
  palette: (c) => {
    const m = reefOf(c);
    return { P: m.shell[0], p: m.shell[1], q: m.shell[2], O: m.coral[0], o: m.coral[1], e: m.coral[2], S: mix(hex(c.skin), hex(c.boot), 0.5), s: hex(c.skin), G: m.water[0], g: m.water[1], w: WHITE, k: mix(hex(c.boot), hex('#000000'), 0.4), r: m.coral[0] };
  },
  face: [6, 66],
  poses: {
    // Claws up: this one does not hide
    stand: { hip: [-4, 5], lean: 24, tilt: -10, footN: [-15, 0], footF: [10, 0], handN: [12, 12], handF: [24, -3], wind: [8, -3] },
    block: { hip: [-5, 6], lean: 12, tilt: 4, footN: [-14, 0], footF: [7, 0], handN: [14, 2], handF: [15, -9] },
    dash: { hip: [2, 8], lean: 58, tilt: -34, footN: [-16, 4], footF: [8, 0], handN: [12, 14], handF: [18, 5], wind: [14, 2] },
    light_c: { hip: [4, 6], lean: 36, tilt: -20, footF: [14, 0], footN: [-14, 0], handN: [6, 12], handF: [20, 2], wind: [12, -2], arcs: [{ at: [24, 30], r: 16, from: 100, to: -40, thick: 4 }] },
    light2_c: { hip: [5, 6], lean: 40, tilt: -22, footF: [14, 0], footN: [-14, 0], handN: [19, 5], handF: [22, -8], face: 'shout', wind: [13, 0], arcs: [{ at: [24, 28], r: 17, from: -70, to: 60, thick: 4 }] },
    low_c: { hip: [2, 12], lean: 52, tilt: -28, footN: [-14, 0], footF: [9, 0], handN: [19, 11], handF: [10, 4], wind: [8, 2], arcs: [{ at: [16, 6], r: 26, from: 200, to: 345, thick: 4, flat: 0.3 }] },
    // The harpoon goes over the head, straight ahead
    heavy_a: { hip: [-7, 7], lean: 10, tilt: -10, footN: [-16, 0], footF: [6, 0], handN: [10, 8], handF: [15, -8], face: 'shout', wind: [3, -5], prop: 'coil' },
    heavy_c: { hip: [3, 9], lean: 44, tilt: -26, footF: [15, 0], footN: [-15, 0], handN: [2, 13], handF: [14, 9], face: 'shout', wind: [14, 0], prop: 'spear', arcs: [{ at: [20, 26], r: 38, from: 118, to: 26, thick: 5 }] },
    sweep_a: { hip: [-4, 11], lean: 24, tilt: -12, footN: [-14, 0], footF: [7, 0], handN: [10, 8], handF: [16, -2], prop: 'coil' },
    sweep_c: { hip: [-6, 9], lean: 20, tilt: -10, footN: [-15, 1], footF: [6, 2], handN: [12, 4], handF: [15, -10], face: 'shout', wind: [8, 6], prop: 'floor', arcs: [{ at: [6, 6], r: 44, from: 200, to: 350, thick: 7, flat: 0.2 }] },
    air_light_c: { hip: [2, -1], lean: 38, tilt: -22, footN: [-12, 9], footF: [2, 11], handN: [18, 8], handF: [16, -5], wind: [7, 6] },
    air_heavy_c: { hip: [2, 2], lean: 46, tilt: -22, footN: [-13, 11], footF: [-1, 13], handN: [13, 13], handF: [18, 6], face: 'shout', wind: [8, 8], prop: 'lash', arcs: [{ at: [10, 22], r: 46, from: 128, to: 20, thick: 6 }] },
    // The tide: it pushes the sea with both claws
    special_a: { hip: [-7, 9], lean: 30, tilt: -14, footN: [-16, 0], footF: [6, 0], handN: [-13, 6], handF: [-2, 12], wind: [-4, -7], prop: 'spout' },
    special_c: { hip: [5, 8], lean: 46, tilt: -26, footF: [16, 0], footN: [-15, 0], handN: [18, 9], handF: [20, -3], face: 'shout', wind: [15, -3], prop: 'lash', arcs: [{ at: [6, 22], r: 42, from: -28, to: 60, thick: 7 }] },
    special_d: { hip: [4, 8], lean: 40, tilt: -22, footF: [15, 0], footN: [-15, 0], handN: [17, 12], handF: [20, 2], wind: [12, -4], prop: 'spear' },
    skill_a: { hip: [-4, 12], lean: 48, tilt: -24, footN: [-15, 0], footF: [7, 0], handN: [6, 15], handF: [15, 12], wind: [2, -8], prop: 'coil' },
    skill_c: { hip: [0, 5], lean: 10, tilt: -20, footN: [-15, 0], footF: [12, 0], handN: [-19, 3], handF: [22, -12], face: 'shout', wind: [5, -12], prop: 'spout' },
    sky_a: { hip: [-2, 0], lean: 14, tilt: -14, footN: [-11, 9], footF: [6, 13], handN: [-19, 2], handF: [22, -11], face: 'shout', wind: [4, -6], prop: 'spout' },
    sky_c: { hip: [3, 2], lean: 58, tilt: -30, footN: [-14, 11], footF: [-4, 13], handN: [16, 11], handF: [19, 3], face: 'shout', wind: [7, 8], prop: 'lash', arcs: [{ at: [12, 18], r: 52, from: 132, to: 14, thick: 6 }] },
    power_b: { hip: [0, 2], lean: 0, tilt: -28, footN: [-16, 0], footF: [14, 0], handN: [-19, 2], handF: [22, -12], face: 'shout', wind: [2, -16], prop: 'spout' },
    // Digs both claws in the floor, and then stirs the sea with everything it has
    super_a: { hip: [-3, 13], lean: 56, tilt: -30, footN: [-16, 0], footF: [8, 0], handN: [8, 15], handF: [17, 13], face: 'shout', wind: [2, -10], prop: 'spout' },
    super_b: { hip: [-4, 6], lean: 4, tilt: -14, footN: [-16, 0], footF: [12, 0], handN: [-19, 4], handF: [22, -11], face: 'shout', wind: [15, -4], prop: 'left', arcs: [{ at: [0, 22], r: 46, from: 190, to: 350, thick: 7, flat: 0.3 }] },
    super_c: { hip: [5, 7], lean: 38, tilt: -22, footN: [-14, 0], footF: [16, 0], handN: [19, -2], handF: [6, 13], face: 'shout', wind: [-8, -8], prop: 'right', arcs: [{ at: [0, 30], r: 46, from: 10, to: 170, thick: 7, flat: 0.3 }] },
    super_d: { hip: [6, 10], lean: 54, tilt: -30, footF: [18, 0], footN: [-16, 0], handN: [18, 12], handF: [21, 0], face: 'shout', wind: [17, -4], prop: 'lash', arcs: [{ at: [8, 18], r: 52, from: 150, to: 10, thick: 9 }] },
    win_b: { hip: [-3, 3], lean: 6, tilt: -22, footN: [-15, 0], footF: [11, 0], handN: [-19, 4], handF: [22, -13], face: 'shout', wind: [3, 2] },
    // Lying on the ground, not under it
    down: { hip: [2, 9], spin: -90, lean: 0, footN: [3, -11], footF: [-1, -10], handN: [4, 8], handF: [6, 12], face: 'hurt', wind: [2, 6] },
  },
  fx: {} as FusionArt['fx'],
};

// Its drawings, in the first colors of each one

const INK1 = hex('#0a1238');
const R = reefOf(REEF_COLORS);
const SEA: Ramp = [hex('#125a86'), hex('#1f9dbd'), hex('#6ff7ee')];
const FOAM: Ramp = [hex('#8fe6ee'), hex('#e2ffff'), WHITE];

/** An effect painted with the tools of the bodies, once for each frame. It never reaches the edge of its canvas. */
function drawn(frames: number, w: number, h: number, ink: RGBA, draw: (p: RigPainter, n: number) => void, standing = false): FxArt {
  const done: RigPainter[] = [];
  return {
    frames,
    w,
    h,
    standing,
    at: (n, x, y) => {
      if (!done[n]) {
        const p = (done[n] = new RigPainter(w, h));
        draw(p, n);
        for (let j = 0; j < h; j++) for (const i of [1, w - 2]) p.out.clear(i, j);
        for (let i = 0; i < w; i++) for (const j of standing ? [1] : [1, h - 2]) p.out.clear(i, j);
        p.out.outline(ink);
      }
      const c = done[n].out.get(Math.floor(x + w / 2), Math.floor(y + h / 2));
      return c[3] ? c : null;
    },
  };
}

/** A flat shape, by its corners. */
function fill(p: RigPainter, pts: Pt[], c: RGBA): void {
  const ys = pts.map((q) => q[1]);
  for (let y = Math.ceil(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const cut: number[] = [];
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length];
      if (a[1] <= y !== b[1] <= y) cut.push(a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]));
    });
    cut.sort((a, b) => a - b);
    for (let i = 0; i + 1 < cut.length; i += 2) for (let x = Math.ceil(cut[i]); x <= cut[i + 1]; x++) p.px(x, y, c);
  }
}

/** A stroke along a curve: thin, wide where `peak` says, and thin again. */
function stroke(p: RigPainter, knots: Pt[], r: number, c: Ramp, peak = 0.5, n = 9): void {
  const pts = curve(knots, n);
  const wide = (t: number) => 0.5 + (r - 0.5) * Math.sin(Math.PI * Math.pow(t, Math.log(0.5) / Math.log(peak)));
  for (let i = 0; i < n; i++) p.limb(pts[i], pts[i + 1], wide(i / n), wide((i + 1) / n), c);
}

/** A drop that flies away from where it was. */
function drop(p: RigPainter, at: Pt, deg: number, r: number, c: Ramp): void {
  p.limb(at, along(at, deg + 180, r * 2.6), r, 0.4, c);
}

/** Two fingers of coral shut on the rival, and the water in between jumps out. */
const reefEdge = drawn(5, 66, 64, INK1, (p, n) => {
  const at = (u: number, v: number): Pt => [32 + u * 0.93 - v * 0.36, 32 + v * 0.93 + u * 0.36];
  const gap = [16, 13, 7, 8, 10][n];
  if (n < 4) {
    for (const s of [-1, 1]) {
      const way: Pt[] = [at(-24, s * (gap + 1)), at(-10, s * (gap + 6)), at(8, s * (gap + 5)), at(22, s * (gap - 7))];
      const full = curve(way, 10);
      const part = n === 0 ? full.slice(0, 7) : n === 3 ? full.slice(5) : full;
      stroke(p, part, n === 3 ? 2.4 : 4.4, SEA, 0.62);
      p.end(INK1);
      stroke(p, part.map(([x, y]): Pt => [x + 0.6, y - s * 0.8]), n === 3 ? 1 : 2.2, FOAM, 0.66);
      p.end(SEA[2]);
      // Bumps on the back of each finger
      if (n && n < 3) for (const k of [3, 5, 7]) p.limb(full[k], along(full[k], angle(full[k], at(-4, 0)) + 180, 7), 2, 0.8, R.coral);
      p.end(INK1);
    }
  }
  if (n > 1) {
    const hit = at(17, 0);
    const far = [0, 0, 9, 15, 20][n];
    for (let i = 0; i < 9; i++) {
      const a = i * 40 + 12;
      const q = along(hit, a, far * (0.6 + hash2(i, 4, 2) * 0.55) * (Math.cos(a * RAD) > 0.3 ? 0.62 : 1));
      drop(p, q, a, (i % 3 ? 2 : 2.7) - (n - 2) * 0.5, i % 3 ? FOAM : R.coral);
      p.end(INK1);
    }
    if (n === 2) for (let i = 0; i < 8; i++) p.limb(hit, along(hit, i * 45 + 10, i % 2 ? 6 : 11), 2.4, 0.5, FOAM);
    p.end(SEA[1]);
  }
});

/** A wave that runs with a stinger for a crest. */
const reefEcho = drawn(4, 56, 60, INK1, (p, n) => {
  const a = (n / 4) * TAU;
  const bob = Math.sin(a) * 1.6;
  const back: Pt[] = curve([[3, 58], [9, 47], [15, 30 + bob], [26, 14 + bob], [38, 12 + bob], [46, 21 + bob]], 14);
  const inside: Pt[] = curve([[46, 21 + bob], [37, 21 + bob], [32, 31 + bob], [35, 44], [44, 52], [53, 58]], 12);
  fill(p, [...back, ...inside], SEA[0]);
  p.end(INK1);
  // Sheets of water that climb by its back
  for (let i = 0; i < 4; i++) {
    const t = ((i + n / 4) % 4) / 4;
    const x = 7 + t * 20;
    stroke(p, [[x + 1, 57], [x + 5, 43 - t * 6], [x + 9 - t * 3, 30 - t * 8 + bob], [x + 12, 22 - t * 3 + bob]], 2.6, i % 2 ? flat(SEA[1]) : flat(SEA[2]), 0.4);
  }
  p.end(SEA[0]);
  stroke(p, back.slice(2), 2.2, FOAM, 0.7, 12);
  p.end(SEA[1]);
  tail(p, [[13, 53], [15, 38 + bob], [22, 23 + bob], [33, 15 + bob]], 4, 0.62, 18, { r: [7.4, 5], plate: [R.shell, R.deep], joint: R.water, back: (i, at, deg) => (i % 2 ? coral(p, at, deg + 84, 6, 1.2, R.coral, R.tip, INK1) : undefined), tip: (at, deg) => harpoon(p, at, deg, 0.86, R, INK1), line: INK1 });
  // The foam it pushes
  for (let i = 0; i < 6; i++) {
    const r = 3.4 + Math.sin(a + i * 2.1) * 1;
    p.ball([7 + i * 8.2, 55 - (i % 2) * 2], r, FOAM);
  }
  p.end(SEA[1]);
}, true);

/** The lancer she was, made of the water of a spring, comes out and strikes. */
const reefSecond = drawn(5, 68, 78, INK1, (p, n) => {
  const up = [30, 3, 0, 1, 26][n];
  const thrust = [0, -7, 9, 7, 6][n];
  const y = (v: number) => v + up;
  const body: Ramp = [SEA[0], SEA[1], SEA[2]];
  const chest: Pt = [23 + thrust * 0.4, y(35)];
  const hip: Pt = [22, y(50)];
  if (n < 4) {
    // The braid, and the spring instead of legs
    stroke(p, [[chest[0] - 3, y(20)], [chest[0] - 12, y(24)], [chest[0] - 16, y(33)], [chest[0] - 18 + n, y(31)]], 3, body, 0.3);
    p.end(INK1);
    p.limb(hip, [20, 76], 4.6, 13, body);
    p.end(INK1);
    for (const [x, w] of [[16, 1.4], [23, 1.8], [30, 1.3]]) stroke(p, [[20 + (x - 23) * 0.3, y(52)], [x, 64], [x * 1.3 - 7, 75]], w, FOAM, 0.6, 5);
    p.limb(hip, chest, 4, 6, body);
    p.end(INK1);
    p.limb([hip[0] - 4, hip[1]], [hip[0] + 5, hip[1] + 0.6], 1.8, 1.8, R.coral);
    p.end(INK1);
    // Head: a face in the shade, wet hair over it, and the crown
    const head: Pt = [chest[0] + 3, y(23)];
    for (const [d, long] of [[134, 10], [98, 13], [62, 10]]) coral(p, [head[0], head[1] - 4], d, long, 1.3, R.coral, R.tip, INK1);
    p.limb([head[0] + 1, head[1] - 1], [head[0] + 2.4, head[1] + 3], 5.6, 4, body);
    p.end(INK1);
    stroke(p, [[head[0] + 7, head[1] - 1], [head[0] + 1, head[1] - 5], [head[0] - 5, head[1] - 1], [head[0] - 5, head[1] + 7]], 4.2, [SEA[1], SEA[2], WHITE], 0.45, 7);
    p.end(INK1);
    for (const x of [2.4, 6]) p.limb([head[0] + x, head[1] + 1.6], [head[0] + x + 0.8, head[1] + 1.2], 0.9, 0.7, flat(WHITE));
    p.end(INK1);
    // The lance and both arms
    if (n) {
      const grip: Pt = [chest[0] + 3 + thrust * 0.5, y(40)];
      const neck: Pt = [grip[0] + 14, grip[1] - 1.4];
      p.limb([grip[0] - 16, grip[1] + 2.6], neck, 1.5, 1.5, R.sponge);
      p.end(INK1);
      harpoon(p, neck, 5, 0.8, R, INK1);
      p.limb([chest[0] + 3, chest[1]], [grip[0] + 9, grip[1] - 1], 2.4, 2.2, dark(body));
      p.end(INK1);
      p.limb([chest[0] - 3, chest[1]], [grip[0] - 7, grip[1] + 6], 3.2, 2.4, body);
      p.limb([grip[0] - 7, grip[1] + 6], grip, 2.4, 2.6, [SEA[1], SEA[2], WHITE]);
      p.end(INK1);
    }
  }
  // What the spring throws up
  const tall = [9, 14, 11, 9, 5][n];
  for (let i = 0; i < 7; i++) {
    const x = 6 + i * 6;
    p.limb([x, 75], [x + (i - 3) * 1.2, 75 - tall * (0.5 + hash2(i, n, 7) * 0.6)], 3.6, 1.2, i % 2 ? FOAM : body);
  }
  p.end(INK1);
  if (n === 4 || n === 3 || n === 1) for (let i = 0; i < 7; i++) drop(p, [9 + i * 6.4, (n === 4 ? 38 : n === 3 ? 52 : 48) + hash2(i, 5, 3) * 16], n === 1 ? 90 : -90, 2, i % 3 ? FOAM : R.coral);
  p.end(INK1);
}, true);

/** The sea comes back all at once: a whirl with half of the reef inside. */
const reefBest = drawn(4, 152, 68, INK1, (p, n) => {
  const mid: Pt = [76, 31];
  const put = (deg: number, r: number): Pt => [mid[0] + Math.cos(deg * RAD) * r, mid[1] + Math.sin(deg * RAD) * r * 0.36];
  const shades = [WHITE, SEA[2], SEA[1], hex('#187ba6'), SEA[0], hex('#0d3568')];
  for (let y = 2; y < 66; y++) {
    for (let x = 2; x < 150; x++) {
      const [dx, dy] = [x + 0.5 - mid[0], (y + 0.5 - mid[1]) / 0.36];
      const [d, a] = [Math.hypot(dx, dy), Math.atan2(dy, dx) / TAU];
      const rim = 70 + Math.sin((a * 5 - n / 4) * TAU) * 2;
      // The wall of the front, that falls from the edge
      if (d > rim) {
        const edge = mid[1] + Math.sqrt(Math.max(0, rim * rim - dx * dx)) * 0.36;
        if (dy > 0 && Math.abs(dx) < rim && y < edge + 7 * Math.sqrt(1 - (dx / rim) ** 2)) p.px(x, y, (Math.floor(x / 5 + n) % 4 === 0 ? shades[2] : shades[4]));
        continue;
      }
      if (d < 27) continue;
      // Three arms that wind towards the middle
      const arm = (((a * 3 + d * 0.028 - n / 4) % 1) + 1) % 1;
      const deep = (70 - d) / 43;
      const k = arm < 0.1 ? 0 : arm < 0.26 ? 1 : arm < 0.52 ? 2 : arm < 0.8 ? 3 : 4;
      p.px(x, y, d < 30 ? shades[5] : shades[Math.min(5, k + (deep > 0.72 && k ? 1 : 0))]);
    }
  }
  p.end(INK1);
  // What it drags, always at the same distance from each other
  for (let i = 0; i < 6; i++) {
    const deg = (i + n / 2) * 60;
    const q = put(deg, i % 2 ? 58 : 46);
    if ((i + Math.floor(n / 2)) % 2) coral(p, [q[0], q[1] + 3], 90 - Math.cos(deg * RAD) * 30, 13, 2, R.coral, R.tip, INK1);
    else {
      p.limb(q, [q[0] + 6, q[1] - 1], 4, 3, R.shell);
      p.end(INK1);
    }
  }
  // Foam on the edge that is nearer
  for (let i = 0; i < 9; i++) {
    const q = put(20 + i * 17.5 + n * 4.4, 68);
    p.ball([q[0], q[1] - 1], 2.4 + (i % 3) * 0.7, FOAM);
  }
  p.end(SEA[1]);
});

/** The reef stands up: the whole sea bed, with eyes. */
const reefAvatar = drawn(4, 124, 114, INK1, (p, n) => {
  const a = (n / 4) * TAU;
  const y = Math.sin(a) * 1.4;
  const q = (x: number, v: number, k = 1): Pt => [x, v + y * k];
  // The tail arches over everything
  tail(p, [[28, 104], [16, 84], [14, 56], q(24, 29), q(46, 14), q(76, 13)], 8, 1, 24, {
    r: [11, 6],
    plate: [R.shell, R.deep],
    joint: R.water,
    back: (i, at, deg) => (i === 3 || i === 5 ? coral(p, at, deg + 80 + Math.sin(a + i) * 5, 10, 1.8, R.coral, R.tip, INK1) : undefined),
    tip: (at, deg) => harpoon(p, at, deg, 1.4, R, INK1),
    line: INK1,
  });
  // A sea fan behind the head
  const root = q(48, 74);
  const rib = (k: number, long: number): Pt => along(root, 88 + k * 17 + Math.sin(a + k) * 1.5, long);
  for (let k = 0; k < 6; k++) p.limb(root, rib(k, 34), 2, 6.4, dark(R.coral));
  for (let k = 0; k < 6; k++) {
    p.limb(root, rib(k, 42), 1.6, 0.8, R.coral);
    if (k) for (const far of [22, 32]) p.limb(rib(k - 1, far), rib(k, far + 1), 0.7, 0.7, R.coral);
  }
  p.end(INK1);
  // The far claw, up and open
  pincer(p, [84, 88], q(95, 70, 1.5), 1.5, 30 + Math.sin(a) * 8, { palm: dark(R.shell), finger: dark(R.coral), tooth: dark(R.sponge) }, INK1);
  p.limb([74, 98], q(94, 76, 1.5), 6, 5, dark(R.deep));
  p.end(INK1);
  // Chest: plates, with water between them
  p.limb([54, 108], q(60, 88), 25, 19, R.shell);
  p.end(INK1);
  for (const [i, w] of [13, 15, 16].entries()) {
    const v = 87 + i * 8;
    p.limb(q(66 - w * 0.6, v, 0.6), q(66 + w * 0.7, v - 1, 0.6), 3.4, 2.8, i % 2 ? R.water : R.deep);
    p.end(INK1);
  }
  // Coral and sponges on the shoulder
  coral(p, q(34, 88), 118, 22, 2.8, R.coral, R.tip, INK1);
  for (const [x, long, d] of [[26, 11, 112], [33, 15, 96], [40, 11, 80]]) {
    const top = along(q(x, 92), d, long);
    p.limb(q(x, 94), top, 3, 4, R.sponge);
    p.end(INK1);
    p.limb([top[0] - 1, top[1] - 1], [top[0] + 1, top[1] - 1], 2, 2, flat(R.coral[0]));
    p.end(R.sponge[0]);
  }
  // Antlers
  coral(p, q(50, 44), 126 + Math.sin(a) * 2, 32, 3.4, R.coral, R.tip, INK1);
  coral(p, q(74, 42), 66 - Math.sin(a) * 2, 21, 3, R.coral, R.tip, INK1);
  // The head: a jaw, the dark where the eyes are, and a wide shell over it
  p.limb(q(56, 70), q(74, 72), 13, 10, R.shell);
  p.end(INK1);
  fill(p, [q(45, 55), q(86, 54), q(85, 66), q(74, 71), q(68, 75), q(60, 71), q(48, 68)], INK1);
  p.end(INK1);
  for (const [eye, s] of [[[[49, 58], [61, 64], [60, 68], [52, 66]], 1], [[[84, 57], [73, 64], [74, 68], [82, 65]], -1]] as Array<[Pt[], number]>) {
    fill(p, eye.map(([x, v]) => q(x, v)), R.water[1]);
    fill(p, eye.map(([x, v]) => q(x * 0.5 + (s > 0 ? 28.5 : 39), v * 0.5 + 32.6)), n === 2 ? R.water[1] : WHITE);
  }
  p.end(INK1);
  for (const x of [64.5, 69.5]) p.ball(q(x, 71), 1.2, flat(R.water[1]));
  p.end(INK1);
  const dome: Pt[] = [[40, 53], [33, 46], [32, 38], [40, 43], [46, 37], [55, 33], [66, 32], [78, 34], [87, 40], [92, 42], [100, 36], [98, 46], [88, 54], [80, 59], [74, 55], [67, 63], [60, 55], [52, 59], [46, 54]];
  fill(p, dome.map(([x, v]) => q(x, v)), R.shell[1]);
  fill(p, ([[32, 38], [40, 43], [46, 37], [55, 33], [66, 32], [78, 34], [87, 40], [92, 42], [100, 36], [92, 46], [80, 40], [66, 37], [52, 40], [41, 48]] as Pt[]).map(([x, v]) => q(x, v)), R.shell[2]);
  fill(p, ([[33, 46], [40, 50], [46, 49], [53, 53], [60, 50], [67, 57], [74, 50], [81, 53], [90, 49], [98, 46], [88, 54], [80, 59], [74, 55], [67, 63], [60, 55], [52, 59], [46, 54]] as Pt[]).map(([x, v]) => q(x, v)), R.shell[0]);
  p.end(INK1);
  p.limb(q(66, 38), q(67, 52), 1.6, 2.2, R.water);
  p.limb(q(53, 45), q(57, 41), 1.4, 1.4, R.water);
  p.limb(q(77, 41), q(81, 45), 1.4, 1.4, R.water);
  p.end(R.shell[0]);
  // Fangs of coral that open and close
  const bite = Math.sin(a) * 2;
  stroke(p, [q(47, 72), q(48 - bite * 0.5, 82), q(56, 88), q(65 - bite, 86)], 4.4, R.coral, 0.4, 6);
  p.end(INK1);
  stroke(p, [q(84, 70), q(86 + bite * 0.5, 79), q(80, 86), q(71 + bite, 86)], 3.8, R.coral, 0.4, 6);
  p.end(INK1);
  // The near claw, in front of it all
  p.limb([40, 104], q(64, 100, 1.4), 6, 5, R.deep);
  p.end(INK1);
  pincer(p, [58, 105], q(76, 97, 1.4), 1.72, 26 - Math.sin(a) * 8, { palm: R.shell, finger: R.coral, tooth: R.sponge }, INK1);
  // The sea it stands in
  for (const [k, c] of [SEA[2], SEA[1], SEA[0]].entries()) {
    const top: Pt[] = Array.from({ length: 28 }, (_, i): Pt => [6 + i * 4.1, 100 + k * 3.6 + Math.abs(Math.sin(i * 0.49 + k * 1.1 + ((k % 2 ? -1 : 1) * a) / 4)) * 5]);
    fill(p, [[8, 111], ...top, [115, 111]], c);
    if (!k) for (let i = 1; i < 27; i++) if (top[i][1] < 102.6) p.ball([top[i][0], top[i][1] - 0.6], 1.6, FOAM);
    p.end(k ? SEA[0] : INK1);
  }
});

/** Three waves that chase one another, with coral that grows on their backs. */
const reefCrest = drawn(4, 100, 100, INK1, (p, n) => {
  const mid: Pt = [50, 50];
  for (let i = 0; i < 3; i++) {
    const from = i * 120 - n * 30 + 80;
    const way = (r: number, k: number[]): Pt[] => k.map((d, j) => along(mid, from - d, r + (j === k.length - 1 ? -5 : j === 0 ? -1 : 0)));
    for (const [d, long] of [[26, 9], [54, 11], [78, 8]]) coral(p, along(mid, from - d, 37), from - d + 12, long, 1.5, R.coral, R.tip, INK1);
    stroke(p, way(36, [0, 25, 50, 75, 98]), 4.6, SEA, 0.7, 10);
    p.end(INK1);
    stroke(p, way(37.4, [22, 45, 70, 95]), 1.8, FOAM, 0.7, 8);
    p.end(SEA[2]);
    // The crest breaks
    drop(p, along(mid, from - 106, 34), from - 190, 2.2, FOAM);
    drop(p, along(mid, from - 113, 38), from - 190, 1.6, R.water);
    p.end(INK1);
  }
});

reef.fx = { edge: reefEdge, echo: reefEcho, second: reefSecond, best: reefBest, avatar: reefAvatar, crest: reefCrest };

// ------------------------------------------------------------ Queen of Salt

interface Salt {
  salt: Ramp;
  shade: Ramp;
  shell: Ramp;
  wine: Ramp;
  venom: Ramp;
}
const saltOf = (c: Colors): Salt => ({
  salt: [mix(hex(c.metal), hex(c.primary), 0.5), hex(c.metal), WHITE],
  shade: [mix(hex(c.metal), hex(c.boot), 0.72), mix(hex(c.metal), hex(c.primary), 0.55), mix(hex(c.metal), hex(c.primary), 0.18)],
  shell: tint(c.accent, c.boot, '#fff0c0', 0.5, 0.5),
  wine: tint(c.primary, c.boot, '#ffb0c8', 0.5, 0.35),
  venom: [mix(hex(c.glow), hex(c.boot), 0.45), hex(c.glow), WHITE],
});

/** The point of her lances: a crystal with two smaller ones, and poison at the root. */
function point(p: RigPainter, at: Pt, deg: number, k: number, m: Salt, line?: RGBA): void {
  for (const s of [1, -1]) shard(p, at, deg + s * 38, 9.4 * k, 1.9 * k, m.shade);
  p.end(line);
  shard(p, along(at, deg, -1 * k), deg, 18 * k, 3 * k, m.salt);
  p.end(line);
  p.ball(at, 2.3 * k, m.venom);
  p.end(line);
}

const SALT_HEAD = [
  '....................',
  '....................',
  '....................',
  '......hhhhhh........',
  '....hhiihhhhhh......',
  '...hiihhhhhhhhh.....',
  '..nmmhhhhhhhhhmn....',
  '.hhMmmmnhhhnmmmMhh..',
  '.hhhHMmmmgmmmMHhhh..',
  '.hhhhHHMmgmMHHhhhh..',
  'hhhHhhHHkgkHhhHhhhh.',
  'hhhhHSkkkkssskkkhhh.',
  'hHhhHSswgkssskwgkhh.',
  'hHhhHSssggsssgggshh.',
  'HhhhHSssssssssss.h..',
  'HhhoHSnssssssnss....',
  'HhooeSSnssslls......',
  'Hhh.oeSSssssso......',
  '.Hh..ooSSSssoo......',
];

const T2: FusionArt['tones'] = ['#ffffff', '#f6dcf0', '#ff8f4a', '#a31d58', '#2e0a30'];
const SALT_COLORS: Colors = { skin: '#c98058', hair: '#45164a', primary: '#8f1a4c', secondary: '#ffd9a0', accent: '#ff7a3a', metal: '#f4e4f6', boot: '#34103a', glow: '#c9ff3d' };

const salt: FusionArt = {
  colors: [SALT_COLORS, { skin: '#efbf9a', hair: '#f3d9a4', primary: '#0f6474', secondary: '#ffe9b8', accent: '#ff4f82', metal: '#e2fbf4', boot: '#0a2c40', glow: '#ffe24a' }],
  aura: [['#e0508c', '#fff0fa'], ['#1fa8b4', '#fff6c8']],
  line: ['#2e0a30', '#082638'],
  tones: T2,
  kit: (c, lead) => {
    const m = saltOf(c);
    const claw: Claw = { palm: m.shell, finger: m.salt, tooth: m.shell };
    return {
      ...lead,
      upper: m.wine,
      fore: m.shell,
      hand: m.shell,
      thigh: m.wine,
      behind: (p, b, pose, ph) => {
        const z = b.zoom;
        // The tail first: her braid falls over it
        const rest: Pt[] = [[-15, -8], [-29, -1], [-31, 15], [-22, 27], [-25, 42], [-16, 54], [-6, 55]];
        tail(p, tailWay(b, pose, ph, rest), 8, z, pose.prop ? 4 : 14, {
          r: [5.6, 3],
          plate: [m.salt, m.wine],
          joint: m.shell,
          back: (i, at, deg) => {
            if (i % 2 || i > 6) return;
            shard(p, at, deg + 66, (8 - i * 0.5) * z, 1.9 * z, m.salt);
            p.end();
          },
          tip: (at, deg) => point(p, at, deg, z * 0.92, m),
        });
        lead.behind?.(p, b, pose, ph);
        // A collar of crystals behind the head
        const s = skull(b, pose);
        const t = headTurn(pose);
        for (const [deg, long, x] of [[158, 13, -5], [134, 15, -5]]) shard(p, s(x, 3), t + deg, long * z, 2.4 * z, m.shade);
        p.end();
      },
      over: (p, b, pose, ph) => {
        const z = b.zoom;
        lead.over?.(p, b, pose, ph);
        // Plates of salt over the skirt
        for (const [hip, knee, r] of [[b.hipF, b.kneeF, m.shade], [b.hipN, b.kneeN, m.salt]] as Array<[Pt, Pt, Ramp]>) {
          const d = angle(hip, knee);
          shard(p, along(hip, d + 90, 2.4 * z), d + 8, 11 * z, 2.6 * z, r);
          p.end();
          shard(p, along(hip, d - 90, 2.4 * z), d - 10, 12 * z, 2.6 * z, r);
          p.end();
        }
        p.limb([b.hip[0] - 4 * z, b.hip[1] - 2 * z], [b.hip[0] + 4 * z, b.hip[1] - 2 * z], 1.8 * z, 1.8 * z, m.shell);
        p.end();
        // The lance goes in the hand that is still a hand
        const a = b.turn(pose.weapon);
        const top = along(b.handF, a, 20 * z);
        p.limb(along(b.handF, a, -15 * z), top, 1.3 * z, 1.4 * z, m.shell);
        p.end();
        shard(p, along(b.handF, a, -13 * z), a + 180, 7 * z, 1.8 * z, m.salt);
        p.end();
        point(p, top, a, z * 1.06, m);
        p.ball(b.handF, 2.6 * z, dark([mix(hex(c.skin), hex(c.boot), 0.4), hex(c.skin), hex(c.skin)]));
        p.end();
        // Her crown: it grew alone, and it does not come off
        const s = skull(b, pose);
        const t = headTurn(pose);
        for (const [x, deg, long, r] of [[-7, 128, 11, 2], [7, 58, 10, 2], [-3.5, 108, 15, 2.4], [4, 74, 14, 2.4]]) {
          shard(p, s(x, 13), t + deg, long * z, r * z, Math.abs(x) > 5 ? m.shade : m.salt);
          p.end();
        }
        shard(p, s(0.4, 13), t + 91, 18 * z, 2.7 * z, m.salt);
        p.end();
      },
      weapon: undefined,
      front: (p, b, pose) => {
        const z = b.zoom;
        pincer(p, b.elbowN, b.handN, z * 1.02, pose.face === 'calm' ? 22 : 46, claw);
        // The shoulder: a rock of salt, broken where the light comes in
        const s: Pt = [b.shoulderN[0] - 0.6 * z, b.shoulderN[1]];
        for (const [deg, long, r] of [[168, 11, 2.2], [104, 11, 2.2], [138, 14, 2.6]]) {
          shard(p, s, deg, long * z, r * z, deg === 138 ? m.salt : m.shade);
          p.end();
        }
        p.limb([s[0] - 2 * z, s[1] + 1 * z], [s[0] + 2 * z, s[1] + 1.4 * z], 3.8 * z, 3 * z, m.shell);
        p.end();
        p.ball([s[0], s[1] + 0.6 * z], 1.3 * z, m.venom);
        p.end(m.shell[0]);
      },
    };
  },
  head: {
    calm: SALT_HEAD,
    shout: {
      16: 'HhooeSSnskkkks......',
      17: 'Hhh.oeSSkwwrko......',
      18: '.Hh..ooSSkrkoo......',
    },
    hurt: {
      11: 'hhhhHSskkssssskkshh.',
      12: 'hHhhHSssskkskksskhh.',
      13: 'hHhhHSskksssSskkshh.',
      16: 'HhooeSSnskrrks......',
    },
  },
  palette: (c) => {
    const m = saltOf(c);
    return { m: m.salt[1], M: m.salt[0], n: WHITE, o: m.shell[1], e: m.shell[2], l: mix(hex(c.skin), hex(c.primary), 0.7), g: hex(c.glow) };
  },
  face: [2, 114],
  poses: {
    // A queen does not bend: the lance on one side, the claw on the other
    stand: { hip: [-2, 1], lean: 2, tilt: -2, footN: [-9, 0], footF: [7, 0], handN: [7, 9], handF: [14, -1], weapon: 76, wind: [8, -5] },
    crouch: { hip: [-2, 10], lean: 14, footN: [-10, 0], footF: [9, 0], handN: [9, 9], handF: [13, 0], weapon: 64 },
    block: { hip: [-3, 2], lean: -4, footN: [-10, 0], footF: [6, 0], handN: [11, -1], handF: [12, -4], weapon: 84 },
    light_a: { hip: [-1, 2], lean: 0, handN: [-6, 6], handF: [6, 2], weapon: 20 },
    light_c: { hip: [3, 3], lean: 16, footF: [13, 0], footN: [-10, 0], handN: [-4, 8], handF: [14, 2], weapon: 4, wind: [12, -2], arcs: [{ at: [32, 32], r: 13, from: 80, to: -30, thick: 4 }] },
    light2_c: { hip: [6, 3], lean: 22, footF: [14, 0], footN: [-11, 0], handN: [15, 0], handF: [4, -3], weapon: 96, face: 'shout', wind: [12, 0], arcs: [{ at: [20, 32], r: 16, from: -70, to: 60, thick: 4 }] },
    low_c: { hip: [1, 11], lean: 26, footN: [-10, 0], footF: [11, 0], handN: [15, 9], handF: [6, -2], weapon: 110, arcs: [{ at: [16, 8], r: 24, from: 200, to: 345, thick: 4, flat: 0.3 }] },
    heavy_a: { hip: [-5, 4], lean: -12, footN: [-13, 0], footF: [6, 0], handN: [-10, 2], handF: [-3, -9], weapon: 26, face: 'shout', wind: [3, -6], prop: 'coil' },
    // Both lances at once
    heavy_c: { hip: [2, 6], lean: 28, footF: [15, 0], footN: [-14, 0], handN: [-6, 9], handF: [14, 7], weapon: -6, face: 'shout', wind: [15, 0], prop: 'spear', arcs: [{ at: [26, 30], r: 24, from: 76, to: -24, thick: 5 }] },
    sweep_a: { hip: [-4, 11], lean: 12, footN: [-12, 0], footF: [7, 0], handN: [8, 7], handF: [10, -5], weapon: 120, prop: 'coil' },
    sweep_c: { hip: [-3, 9], lean: 6, footN: [-12, 1], footF: [8, 2], handN: [10, 4], handF: [9, -8], weapon: 116, face: 'shout', wind: [8, 6], prop: 'floor', arcs: [{ at: [6, 6], r: 42, from: 200, to: 350, thick: 7, flat: 0.2 }] },
    air_light_c: { hip: [1, -1], lean: 22, footN: [-8, 8], footF: [6, 11], handN: [15, 7], handF: [6, -6], weapon: 100 },
    air_heavy_a: { hip: [0, -1], lean: -10, footN: [-7, 7], footF: [6, 11], handN: [-11, -4], handF: [4, -10], weapon: 60, prop: 'coil' },
    air_heavy_c: { hip: [1, 0], lean: 34, footN: [-11, 9], footF: [2, 13], handN: [14, 10], handF: [11, 7], weapon: -52, face: 'shout', wind: [8, 10], prop: 'lash', arcs: [{ at: [8, 24], r: 40, from: 124, to: 10, thick: 6 }] },
    // The harpoon leaves from behind her head
    special_a: { hip: [-5, 4], lean: -14, footN: [-13, 0], footF: [6, 0], handN: [11, 2], handF: [-5, -11], weapon: 8, wind: [3, -5], prop: 'coil' },
    special_c: { hip: [5, 5], lean: 32, footF: [17, 0], footN: [-14, 0], handN: [-11, 5], handF: [15, 1], weapon: -2, face: 'shout', wind: [15, 0], prop: 'spear', arcs: [{ at: [14, 30], r: 30, from: 120, to: -14, thick: 7 }] },
    special_d: { hip: [4, 4], lean: 24, footF: [16, 0], footN: [-13, 0], handN: [-10, 8], handF: [14, 4], weapon: -12, face: 'shout', wind: [12, 2] },
    // Lance down on the floor, and the crown opens
    skill_a: { hip: [0, 4], lean: 6, footN: [-11, 0], footF: [9, 0], handN: [6, 4], handF: [9, -8], weapon: -88, prop: 'coil' },
    skill_c: { hip: [0, 0], lean: -6, tilt: -8, footN: [-11, 0], footF: [10, 0], handN: [-14, -6], handF: [15, -9], weapon: 98, face: 'shout', wind: [4, -14], prop: 'spout' },
    skill_d: { hip: [0, 1], lean: -2, tilt: -8, footN: [-11, 0], footF: [10, 0], handN: [-14, -2], handF: [15, -6], weapon: 80, face: 'shout', wind: [-4, -12], prop: 'left' },
    sky_a: { hip: [0, -3], lean: -12, footN: [-4, 9], footF: [7, 14], handN: [-13, -5], handF: [6, -11], weapon: 30, face: 'shout', wind: [4, -10], prop: 'coil' },
    sky_c: { hip: [2, -1], lean: 48, footN: [-14, 14], footF: [-7, 20], handN: [4, 13], handF: [13, 9], weapon: -56, face: 'shout', wind: [6, 14], prop: 'lash', arcs: [{ at: [14, 16], r: 44, from: 128, to: 14, thick: 7 }] },
    power_b: { hip: [0, -3], lean: -10, tilt: -14, footN: [-10, 2], footF: [10, 3], handN: [-14, -5], handF: [14, -7], weapon: 86, face: 'shout', wind: [2, -16], prop: 'spout' },
    // Opens everything she has to the sides, and shuts it on the rival
    super_a: { hip: [-1, 6], lean: 20, tilt: 6, footN: [-13, 0], footF: [10, 0], handN: [8, 6], handF: [10, 1], weapon: 88, wind: [3, -9], prop: 'coil' },
    super_b: { hip: [-3, 0], lean: -14, tilt: -8, footN: [-14, 0], footF: [12, 0], handN: [-15, -6], handF: [15, -10], weapon: 58, face: 'shout', wind: [4, -15], prop: 'left' },
    super_c: { hip: [6, 6], lean: 30, tilt: -8, footF: [16, 0], footN: [-14, 0], handN: [16, 6], handF: [15, -5], weapon: 22, face: 'shout', wind: [16, -4], prop: 'right', arcs: [{ at: [18, 30], r: 27, from: 130, to: 10, thick: 6 }, { at: [18, 30], r: 27, from: -130, to: -10, thick: 6 }] },
    super_d: { hip: [7, 8], lean: 38, tilt: -10, footF: [18, 0], footN: [-15, 0], handN: [17, 6], handF: [12, 10], weapon: -8, face: 'shout', wind: [16, -6], prop: 'lash', arcs: [{ at: [14, 28], r: 36, from: 150, to: -30, thick: 10 }] },
    win_a: { hip: [0, 0], lean: 0, footN: [-7, 0], footF: [7, 0], handN: [6, 8], handF: [11, 0], weapon: 88 },
    win_b: { hip: [0, -1], lean: -6, tilt: -8, footN: [-8, 0], footF: [8, 0], handN: [-13, -9], handF: [14, 0], weapon: 90, wind: [8, -3] },
  },
  fx: {} as FusionArt['fx'],
};

const INK2 = hex('#2a0828');
const K = saltOf(SALT_COLORS);
const STONE: Claw = { palm: K.shell, finger: K.salt, tooth: K.wine };

/** A cut that fills with crystals, and then they break. */
const saltEdge = drawn(5, 68, 68, INK2, (p, n) => {
  const on = (t: number): Pt => [7 + t * 48, 58 - t * 40 - Math.sin(t * Math.PI) * 9];
  const back = n ? K.shade : K.salt;
  // They grow to both sides, longer at the end of the cut
  for (let i = 0; i < 9 && n; i++) {
    const t = 0.16 + i * 0.1;
    const s = i % 2 ? 1 : -1;
    const deg = 44 + s * (50 + hash2(i, 3, 9) * 24);
    const long = [0, 0.6, 1, 0.85, 0.5][n] * (9 + t * 10);
    const at = along(on(t), deg, [0, 0, 0, 5, 10][n]);
    shard(p, at, deg + (n > 2 ? (n - 2) * 26 * s : 0), long, [0, 2.2, 3.2, 2.7, 1.8][n], i % 3 === 0 ? K.shell : i % 3 === 1 ? K.salt : K.shade);
    p.end(INK2);
  }
  if (n < 4) {
    // The cut goes over them, and it leaves from where it came
    const from = [0, 0, 0.12, 0.55][n];
    const to = [0.6, 1, 1, 1][n];
    const way = [0, 1, 2, 3].map((k) => on(from + ((to - from) * k) / 3));
    stroke(p, way, [4.6, 6, 4.4, 2.6][n], back, 0.74, 14);
    p.end(INK2);
    stroke(p, way, [2.6, 3.8, 2.6, 1.3][n], flat(WHITE), 0.76, 14);
    p.end(n < 2 ? K.venom[1] : K.salt[1]);
  }
  if (n && n < 4) {
    const hit = on(0.97);
    for (let i = 0; i < 6; i++) p.limb(hit, along(hit, i * 60 + 14, [0, 7, 9, 5][n] * (i % 2 ? 0.6 : 1)), 2.2, 0.4, flat(K.venom[1]));
    p.end(INK2);
    p.ball(hit, 1.8, flat(WHITE));
    p.end(K.venom[1]);
  }
});

/** A harpoon of salt that turns while it flies. */
const saltEcho = drawn(4, 46, 30, INK2, (p, n) => {
  const mid = 15;
  const turn = Math.cos((n / 4) * Math.PI);
  // Grains that it loses on the way
  for (let i = 0; i < 4; i++) shard(p, [3 + ((i * 7 + 14 - n * 3) % 13), 7 + ((i * 11) % 17)], 0, 3.4, 1, i % 2 ? K.venom : K.salt);
  p.end(INK2);
  p.limb([7, mid], [25, mid], 1.7, 2, K.shell);
  p.end(INK2);
  for (const x of [11, 16]) p.limb([x, mid - 1.4], [x, mid + 1.4], 1, 1, K.wine);
  p.end(K.shell[0]);
  // Two barbs of claw that point back: they go around the shaft
  for (const s of turn > 0 ? [1, -1] : [-1, 1]) {
    const w = s * Math.sign(turn || 1) * (3 + Math.abs(turn) * 6.4);
    const c = s * Math.sign(turn || 1) > 0 ? K.salt : K.shade;
    p.limb([29, mid], [22, mid - w], 3, 2.2, c);
    p.limb([22, mid - w], [13.5, mid - w * 0.86], 2.2, 0.5, c);
    p.end(INK2);
  }
  shard(p, [23, mid], 0, 19.4, 4.7, K.salt);
  p.end(INK2);
  // The edge between two faces of the crystal, that turns too
  p.limb([26, mid - 2.6 + n * 1.5], [41, mid], 0.9, 0.4, flat(n % 2 ? K.salt[0] : K.shade[1]));
  p.end(K.salt[0]);
  p.ball([24, mid], 2.4, K.venom);
  p.end(INK2);
});

/** A crown of stingers, and all of them point out. */
const saltSecond = drawn(4, 92, 82, INK2, (p, n) => {
  const mid: Pt = [46, 41];
  const put = (deg: number, r: number): Pt => [mid[0] + Math.cos(deg * RAD) * r, mid[1] - Math.sin(deg * RAD) * r * 0.88];
  for (let i = 0; i < 12; i++) {
    const deg = i * 30 + n * 15;
    const big = i % 2 === 0;
    const root = put(deg, 28);
    // Each one bends to the side it turns to
    const bend = along(root, deg + 6, big ? 6 : 4);
    p.limb(root, bend, 3, 2.4, big ? K.shell : K.wine);
    p.end(INK2);
    shard(p, bend, deg + (big ? 22 : 14), big ? 9.4 : 6.6, big ? 2.4 : 1.8, big ? K.salt : K.shade);
    p.end(INK2);
    if (big) p.ball(bend, 1.5, K.venom);
    p.end(INK2);
  }
  // The band: plates one over another
  for (let i = 0; i < 24; i++) {
    const deg = i * 15 + n * 15;
    p.limb(put(deg - 5, 26.6), put(deg + 5, 26.6), 2.4, 3, i % 2 ? K.wine : K.salt);
    p.end(INK2);
  }
});

/** One of the two claws of the sea: it leans, and it shuts. */
const saltBest = drawn(4, 56, 104, INK2, (p, n) => {
  const shut = [0, 6, 13, 7][n];
  // The arm that comes out of the floor
  for (let i = 0; i < 3; i++) {
    p.limb([15 - i * 0.8, 101 - i * 11], [14 - i * 0.6, 94 - i * 11], 10 - i * 1.4, 11 - i, i % 2 ? K.wine : K.shell);
    p.end(INK2);
  }
  // The finger of below
  const low = curve([[17, 66], [28, 78 - shut * 0.2], [40, 76 - shut * 0.6], [49, 63 - shut]], 6);
  for (let i = 0; i < 6; i++) p.limb(low[i], low[i + 1], 7 - i * 1.05, 6 - i * 0.95, K.salt);
  p.end(INK2);
  for (const i of [2, 3, 4]) shard(p, low[i], 100 + i * 4, 10 - i, 2, K.shell);
  p.end(INK2);
  // The one of above, longer, with its hook
  const top = curve([[12, 54], [13, 34], [23, 14 + shut * 0.3], [39, 10 + shut * 0.8], [50, 29 + shut]], 8);
  for (const i of [1, 2, 3, 4]) shard(p, along(top[i], angle(top[i], top[i + 1]) + 90, 3), angle(top[i], top[i + 1]) + 62, 13 - i * 1.4, 2.6, i % 2 ? K.shade : K.salt);
  p.end(INK2);
  for (const i of [3, 4, 5, 6]) shard(p, top[i], angle(top[i], top[i + 1]) - 84, 17 - i * 1.1, 2.4, K.shell);
  p.end(INK2);
  for (let i = 0; i < 8; i++) p.limb(top[i], top[i + 1], 9 - i * 1.05, 8 - i * 0.98, K.salt);
  p.end(INK2);
  stroke(p, top.slice(1, 7).map(([x, y]): Pt => [x + 1.4, y + 1.6]), 1.4, flat(K.salt[0]), 0.4, 6);
  p.end(K.salt[0]);
  // The palm, with the poison that shines through
  p.limb([13, 70], [14, 57], 10, 11.4, K.shell);
  p.end(INK2);
  shard(p, [12, 74], 84, 23, 4, [K.venom[0], K.venom[1], n % 2 ? WHITE : K.venom[1]]);
  p.end(K.shell[0]);
  // Salt at its foot
  for (const [x, d, long] of [[6, 104, 13], [30, 58, 15], [22, 84, 20], [38, 74, 9]]) {
    shard(p, [x, 101], d, long + (n === 2 ? 2 : n % 2), 3.2, d > 80 ? K.salt : K.shade);
    p.end(INK2);
  }
}, true);

/** The queen as her people carved her: a head of salt as tall as a tower. */
const saltAvatar = drawn(4, 124, 114, INK2, (p, n) => {
  const a = (n / 4) * TAU;
  const y = Math.sin(a) * 1.4;
  const q = (x: number, v: number, k = 1): Pt => [x, v + y * k];
  const lit = (i: number) => (i + n) % 4 === 0;
  const face = (pts: Pt[], c: RGBA, dx = 0) => fill(p, pts.map(([x, v]) => q(x + dx, v)), c);
  // The tail with the other lance
  tail(p, [[30, 108], [15, 96], [9, 74], q(17, 54), q(13, 34), q(21, 18)], 7, 1, -4 + Math.sin(a) * 4, { r: [8.4, 4.6], plate: [K.salt, K.wine], joint: K.shell, back: () => undefined, tip: (at, deg) => point(p, at, deg - 24, 1.24, K, INK2), line: INK2 });
  // Crown: seven crystals that grew where they wanted
  for (const [i, [x, v, d, long, r]] of [[41, 44, 142, 27, 4], [83, 42, 34, 25, 4], [46, 38, 121, 33, 5], [79, 37, 56, 31, 4.8], [53, 35, 105, 35, 5.6], [73, 34, 74, 34, 5.4], [63, 34, 90, 32, 6]].entries()) {
    const c = i < 2 ? K.shade : lit(i) ? flat(WHITE) : K.salt;
    shard(p, q(x, v), d, long, r, i < 2 ? K.shade : K.salt);
    p.end(INK2);
    // One face of each, in the shade; the light goes from one to the next
    p.limb(along(q(x, v), d, long * 0.2), along(q(x, v), d, long * 0.7), 0.8, 1.2, lit(i) ? flat(K.venom[1]) : flat(c[0]));
    p.end(lit(i) ? K.venom[0] : K.salt[0]);
  }
  // Hair, behind and to both sides
  const hair: Ramp = [hex('#2c0c34'), hex('#54205c'), hex('#8a3f86')];
  p.limb(q(60, 48), q(56, 66), 23, 20, hair);
  p.limb(q(48, 62), q(36, 98, 0.5), 13, 7, hair);
  p.end(INK2);
  for (const [x, v] of [[38, 60], [44, 66], [50, 74]]) stroke(p, [q(x, v - 14), q(x - 3, v), q(x - 6, v + 16), q(x - 8, v + 28, 0.5)], 1.7, flat(hair[2]), 0.4, 6);
  p.end(hair[0]);
  // The far shoulder and the near one, both of raw crystal
  for (const [x, v, d, long, r, near] of [[88, 100, 48, 24, 5, 0], [82, 100, 72, 22, 5, 0], [36, 104, 150, 25, 5.4, 1], [38, 102, 124, 27, 5.8, 1]]) {
    shard(p, q(x, v, 0.6), d, long, r, near ? K.salt : K.shade);
    p.end(INK2);
  }
  // Neck and chest
  p.limb(q(62, 80), q(62, 98), 8, 10, [K.shade[0], K.shade[1], K.shade[1]]);
  p.end(INK2);
  p.limb([42, 109], q(60, 102, 0.6), 11, 9, K.wine);
  p.limb(q(60, 102, 0.6), [86, 109], 9, 9, K.wine);
  p.end(INK2);
  for (const [x, v] of [[50, 101], [57, 105], [65, 106], [73, 103]]) {
    shard(p, q(x, v - 5, 0.6), 270 + (62 - x) * 1.2, 13, 3, K.shell);
    p.end(INK2);
  }
  // The face, cut in flat sides: shade, half tone and light
  face([[45, 46], [60, 41], [78, 44], [83, 54], [82, 66], [79, 74], [72, 84], [65, 86], [55, 80], [47, 68]], K.salt[1]);
  p.end(INK2);
  face([[45, 46], [52, 44], [53, 58], [57, 70], [65, 80], [65, 86], [55, 80], [47, 68]], K.salt[0]);
  face([[45, 46], [48, 45], [49, 60], [52, 70], [57, 80], [55, 80], [47, 68]], K.shade[1]);
  face([[60, 43], [76, 45], [72, 51], [64, 51]], WHITE);
  // Nose, cheeks and mouth
  face([[70, 50], [75, 65], [71, 68], [67, 66]], WHITE);
  face([[70, 51], [67, 66], [71, 68], [68, 69], [64, 66], [67, 56]], K.salt[0]);
  face([[57, 65], [64, 68], [61, 74]], WHITE);
  face([[79, 65], [76, 67], [77, 72]], WHITE);
  face([[63, 75], [69, 73.4], [72, 74.4], [76, 73.4], [73, 78], [68, 79]], K.wine[1]);
  face([[63, 75], [76, 73.8], [70, 76.6]], K.wine[0]);
  // Eyes with poison behind the salt
  face([[53, 53], [66, 58], [65, 62], [57, 62]], INK2);
  face([[82, 53], [73, 58], [74, 62], [81, 61]], INK2);
  face([[56, 56], [65, 59.4], [63, 61.4], [58, 61.4]], n === 2 ? WHITE : K.venom[1]);
  face([[81.4, 55.6], [74.6, 59.4], [75.4, 61.4], [80, 60.6]], n === 2 ? WHITE : K.venom[1]);
  // A crack under the eye, and what comes out of it
  p.limb(q(60, 63), q(59, 70), 0.8, 0.5, flat(K.venom[1]));
  p.end(K.salt[0]);
  // Diadem and fringe
  face([[42, 50], [44, 37], [54, 31], [70, 30], [82, 36], [86, 50], [80, 46], [76, 40], [69, 45], [62, 39], [54, 48], [48, 43]], hair[1]);
  face([[46, 37], [54, 31], [70, 30], [80, 35], [66, 34], [54, 36]], hair[2]);
  p.end(INK2);
  stroke(p, [q(43, 41), q(55, 38), q(68, 37), q(84, 41)], 3.4, K.shell, 0.5, 8);
  p.end(INK2);
  shard(p, q(67, 34), 270, 15, 3.4, K.venom);
  p.end(INK2);
  // The claw she rests on the edge
  p.limb([70, 109], q(86, 98, 1.3), 6, 5.4, K.wine);
  p.end(INK2);
  pincer(p, [78, 106], q(93, 88, 1.3), 1.5, 28 + Math.sin(a) * 9, STONE, INK2);
  // And the salt that climbs around her
  for (const [i, [x, d, long]] of [[12, 108, 12], [24, 96, 15], [35, 84, 10], [50, 98, 9], [64, 82, 12], [78, 92, 9], [92, 76, 13], [104, 66, 14]].entries()) {
    shard(p, [x, 109], d, long + Math.sin(a + i * 2), 3.6, i % 3 === 1 ? K.shade : i % 3 ? K.shell : K.salt);
    p.end(INK2);
  }
});

/** A window of salt: six arms, and the crystals that grow on each. */
const saltCrest = drawn(4, 100, 100, INK2, (p, n) => {
  const mid: Pt = [50, 50];
  for (let i = 0; i < 6; i++) {
    const deg = 90 + i * 60;
    const grow = Math.sin((n / 4) * TAU + i * Math.PI) * 1.6;
    const [l, r] = [along(mid, deg - 30, 35), along(mid, deg + 30, 35)];
    p.limb(l, r, 1.3, 1.3, i % 2 ? K.wine : K.shell);
    p.end(INK2);
    const at = along(mid, deg, 29);
    for (const s of [1, -1]) shard(p, along(mid, deg, 33), deg + s * 52, 10 - grow, 1.9, K.shade);
    p.end(INK2);
    shard(p, at, deg, 17 + grow, 2.9, K.salt);
    p.end(INK2);
    // A light that goes around the frame
    const lamp = along(mid, deg - 30, 35);
    p.ball(lamp, (i + n) % 2 ? 2.7 : 1.9, (i + n) % 2 ? K.venom : K.shell);
    p.end(INK2);
    const speck = lerp(l, r, (n + 0.5) / 4);
    p.ball(speck, 1.2, flat(WHITE));
    p.end(INK2);
  }
});

salt.fx = { edge: saltEdge, echo: saltEcho, second: saltSecond, best: saltBest, avatar: saltAvatar, crest: saltCrest };

export const cora: [FusionArt, FusionArt] = [reef, salt];
