// ============================================================================
// SOLIS, "Eclipse Owl": noon, but black. A great round owl whose face is the
// sun with something in front of it: only the crown still burns, and there are
// two cold lights inside. Under the cloak of feathers it keeps the night, with
// its stars, for later.
// ============================================================================

import { TAU, type FxArt, type InverseArt, type Tones } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, PixelCanvas, type RGBA } from '../pixels';
import { ramp, type Bones, type FullPose, type Pt, type Ramp, type RigPainter } from '../rig';

const TONES: Tones = ['#ffffff', '#ffe08a', '#ff9a1f', '#3a2f9a', '#0a0820'];
const [WHITE, PALE, GOLD, INDIGO, NIGHT] = TONES.map((t) => hex(t)) as [RGBA, RGBA, RGBA, RGBA, RGBA];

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

const kit = (c: Colors): Kit => {
  // Its light is cold: the lit side of a feather is more blue, not more yellow
  const cold = (t: string): Ramp => [mix(hex(t), hex('#05040f'), 0.42), hex(t), mix(hex(t), hex(c.boot), 0.4)];
  const back = cold(c.primary);
  const belly = cold(c.secondary);
  const night = cold(c.skin);
  const fire = ramp(c.accent);
  const talon = ramp(c.metal);
  const ink = mix(hex(c.skin), hex('#000000'), 0.55);
  const star: Ramp = [hex(c.glow), hex(c.glow), hex('#ffffff')];
  const edge: Ramp = [fire[1], hex(c.glow), hex('#ffffff')];

  /** Long feathers from the arm: they hang when it rests, and open when it goes up. */
  const wing = (p: RigPainter, b: Bones, s: Pt, e: Pt, h: Pt, far: boolean, pose: FullPose) => {
    const z = b.zoom;
    const t = far ? dark : (r: Ramp) => r;
    const a = Math.atan2(-(h[1] - e[1]), h[0] - e[0]) / RAD;
    // How open it is: nothing with the hand down, everything from the shoulder up
    const open = Math.max(0, Math.min(1, (s[1] + 13 * z - h[1]) / (13 * z)));
    const ahead = h[0] > s[0] + 5 * z;
    const down = b.turn(ahead ? -100 : -82) - pose.wind[0] * (ahead ? 1.2 : -1.2);
    let tip = a;
    while (tip - down > 180) tip -= 360;
    while (tip - down < -180) tip += 360;
    const inside = open > 0.35;
    const N = 7;
    const feather = (k: number, long: number, r: number, tone: Ramp, point: Ramp): [Pt, number] => {
      const from = k < 0.45 ? lerp(s, e, k / 0.45) : lerp(e, h, (k - 0.45) / 0.55);
      const deg = down + (tip - down) * Math.pow(k, 2 - open * 0.8) * (0.25 + 0.75 * open);
      const end = along(from, deg, long);
      const low = b.ground[1] - 2 * z;
      from[1] = Math.min(from[1], low - 4 * z);
      end[1] = Math.min(end[1], low);
      p.limb(from, end, r * z, r * 0.36 * z, t(tone));
      p.limb(lerp(from, end, 0.84), along(end, deg, 1.6 * z), r * 0.45 * z, 0.4 * z, t(point));
      return [from, deg];
    };
    for (let i = 0; i < N; i++) {
      const k = i / (N - 1);
      const long = (13 + k * 6 + open * (3 + k * 3)) * z;
      const [from, deg] = feather(k, long, 4.4 + open * 0.6, inside ? night : i % 2 ? back : belly, inside ? fire : back);
      // The night, on the inside
      if (inside) for (let q = 0; q < 3; q++) if (hash2(i, q, far ? 5 : 2) > 0.3) p.ball(along(from, deg + (hash2(i, q, 7) - 0.5) * 14, long * (0.42 + q * 0.16 + hash2(i, q, 9) * 0.1)), (q ? 0.7 : 1.1) * z, star);
      p.end(ink);
    }
    if (inside) for (let i = 0; i < 5; i++) {
      feather(i / 4, 11 * z, 3.4, back, belly);
      p.end(ink);
    }
    // The short ones cover the arm, with the light on their edge
    for (const [m, n, r] of [[s, e, 4.4], [e, h, 3.4]] as Array<[Pt, Pt, number]>) p.limb(m, n, r * z, (r - 0.8) * z, t(back));
    p.end(ink);
    p.limb([s[0], s[1] - 3 * z], [e[0], e[1] - 2.6 * z], 0.8 * z, 0.8 * z, t(edge));
    p.limb([e[0], e[1] - 2.6 * z], [h[0], h[1] - 1.8 * z], 0.8 * z, 0.5 * z, t(edge));
    p.end(ink);
  };

  return {
    body: { legs: [6, 6.5], arms: [11, 11], legR: [5, 3.6, 2.6], armR: [3, 2.6, 2], torso: 25, waist: 13.4, chest: 15.4, shoulder: 10.5 },
    upper: back,
    fore: back,
    hand: back,
    handR: 2,
    thigh: belly,
    shin: belly,
    boot: talon,
    bootR: 0.1,
    trunk: (_, v) => (v < -0.2 ? back : belly),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      // Tail, and the cloak down to the floor
      for (let i = 0; i < 7; i++) {
        const from: Pt = lerp(b.neck, b.hip, 0.1 + i * 0.13);
        const deg = b.turn(-146 + i * 9) + pose.wind[1] * -0.8 + Math.sin(ph + i) * 2;
        const end = along([from[0] - 9 * z, from[1]], deg, (15 + (i % 2) * 3) * z);
        end[1] = Math.min(end[1], b.ground[1] - 1 * z);
        p.limb([from[0] - 7 * z, from[1]], end, 5 * z, 1.8 * z, i % 2 ? night : back);
        p.end(ink);
      }
      wing(p, b, b.shoulderF, b.elbowF, b.handF, true, pose);
    },
    over: (p, b, pose) => {
      const z = b.zoom;
      // Rows of small feathers on the chest, each with its burnt edge
      for (let r = 0; r < 4; r++) {
        for (let i = -1; i < 3; i++) {
          const q = lerp(b.hip, b.neck, 0.12 + r * 0.17);
          const a = (pose.spin + pose.lean) * RAD;
          const x = (i * 5 + (r % 2) * 2.5 + 1) * z;
          const o: Pt = [q[0] + x * Math.cos(a), q[1] + x * Math.sin(a)];
          for (const side of [-1, 1]) p.limb([o[0] + side * 1.7 * z, o[1] - 1 * z], [o[0], o[1] + 0.8 * z], 0.7 * z, 0.7 * z, r % 2 ? [fire[0], fire[1], fire[1]] : [night[1], night[1], night[1]]);
        }
      }
      p.end(hex(c.secondary));
      for (const f of [b.footF, b.footN]) {
        for (const s of [-4.6, 0, 4.6]) {
          p.limb([f[0] + s * 0.5 * z, f[1] - 3 * z], [f[0] + (s + 2) * z, f[1] - 0.8 * z], 1.9 * z, 1.3 * z, f === b.footF ? dark(talon) : talon);
          p.limb([f[0] + (s + 2) * z, f[1] - 0.6 * z], [f[0] + (s + 3.6) * z, f[1] + 1.6 * z], 1.2 * z, 0.4 * z, f === b.footF ? dark(talon) : talon);
          p.end(ink);
        }
      }
    },
    front: (p, b, pose) => wing(p, b, b.shoulderN, b.elbowN, b.handN, false, pose),
  };
};

// ------------------------------------------------------------- its effects

/** Three talons: thin suns with something in front, so only an edge is left. */
const slash = drawn(5, 60, 60, (pc, n) => {
  const [t0, t1] = [[0, 0.5], [0, 1], [0.12, 1], [0.4, 1], [0.68, 1]][n];
  const thin = [1, 1, 0.85, 0.6, 0.4][n];
  for (const [ox, oy, a0, a1] of [[13, 44, 84, -2], [4, 53, 88, 2], [-5, 62, 78, 16]]) {
    for (const [shift, w, c] of [[0, 3.5, NIGHT], [0.6, 2.7, GOLD], [1.3, 1.9, PALE], [1.9, 1.1, WHITE], [-1.8, 1.5, NIGHT]] as Array<[number, number, RGBA]>) {
      if (n > 3 && c === NIGHT) continue;
      for (let t = t0; t <= t1; t += 0.012) {
        const a = (a0 + (a1 - a0) * t) * RAD;
        const k = Math.sin(Math.PI * Math.min(0.97, t + 0.03));
        const x = ox + Math.cos(a) * (41 + shift * k);
        const y = oy - Math.sin(a) * (41 + shift * k);
        pc.disc(x, y, Math.max(0.3, w * k * thin), c);
      }
    }
  }
  if (n > 1) for (let i = 0; i < 9; i++) pc.rect(Math.round(22 + hash2(i, 1, n) * 32), Math.round(12 + hash2(i, 2, 4) * 34 + n * 3), 2, 2, i % 3 ? GOLD : PALE);
});

/** A pale moth, with an eclipse painted on each wing. */
const shot = drawn(4, 34, 28, (pc, n) => {
  const put: Put = (x, y, c) => pc.set(x, y, c);
  const up = [1, 0.35, -0.75, -0.1][n];
  const y = 15 + Math.round(up * 2);
  const DUST = mix(PALE, WHITE, 0.55);
  const wing = (x: number, k: number, a: RGBA, b: RGBA) => {
    const top: Pt = [x - 6 * k, y - 13 * up - 1];
    const out: Pt = [x - 13 * k, y - 8 * up - 1];
    fill(put, [[x + 3, y], [x + 2 - 2 * k, y - 11 * up], top, out, [x - 8 * k, y + 1 - up]], a);
    // The small wing, behind, with its tail
    fill(put, [[x, y + 1], [x - 9 * k, y - 2 * up + 1], [x - 14 * k, y + 5 - up * 2], [x - 7 * k, y + 5 - up]], b);
    pc.line(Math.round(top[0]), Math.round(top[1]), Math.round(out[0]), Math.round(out[1]), GOLD);
    const eye: Pt = [x - 5.5 * k, y - 7 * up];
    if (Math.abs(up) > 0.3) {
      pc.disc(eye[0], eye[1], 2.4, GOLD);
      pc.disc(eye[0], eye[1], 1.4, NIGHT);
    }
  };
  wing(22, 0.8, PALE, INDIGO);
  wing(18, 1.05, DUST, PALE);
  for (let i = 0; i < 9; i++) pc.disc(14 + i, y + 2 - i * 0.25, i < 5 ? 1.6 : 2.2, i % 2 && i < 6 ? GOLD : WHITE);
  pc.set(23, y - 1, NIGHT);
  pc.line(24, y - 2, 28, y - 6, PALE);
  pc.line(25, y - 1, 30, y - 3, PALE);
  pc.outline(NIGHT);
});

/** How far a crown burns in each direction: uneven, and never the same twice. */
const crown = (a: number, spikes: number, seed: number): number => {
  const k = (((a / TAU) % 1) + 1) % 1 * spikes;
  const i = Math.floor(k);
  return (1 - Math.abs(k - i - 0.5) * 2) * (0.35 + 0.65 * hash2(i, seed, 13));
};

/** A breath of black sun: dark in the middle, on fire around, and then only the ring. */
const burst: FxArt = {
  frames: 5, w: 48, h: 48,
  at: (n, x, y) => {
    const d = Math.hypot(x, y);
    if (d > 24) return null;
    const a = Math.atan2(y, x);
    const r = [8, 12, 15, 17, 19][n];
    const hole = [0, 0, 6, 12, 17][n] + (hash2(Math.floor(a * 3.2 + 10), n, 3) - 0.5) * (n > 1 ? 5 : 0);
    const out = r + crown(a + n * 0.13, 11, n) * [6, 8, 8, 6.5, 4.5][n];
    if (d < hole || d > out) return null;
    if (n > 2 && hash2(Math.floor(a * 2.6 + 9), n, 6) < (n - 2) * 0.24) return null;
    if (d < r - 2.4) return d > r - 4 && n < 3 ? INDIGO : NIGHT;
    const k = (d - r + 2.4) / (out - r + 2.4);
    return k < 0.3 ? WHITE : k < 0.6 ? PALE : GOLD;
  },
};

/** The foot of something much bigger, that comes up from under the day. */
const fang = drawn(5, 50, 70, (pc, n) => {
  const tall = [0.36, 0.88, 1, 1, 0.5][n];
  const shut = [0, 0.25, 0.8, 1, 0.9][n];
  for (const [x0, bow, x1, long] of [[17, -6, 25, 0.78], [33, 6, 27, 0.74], [6, -9, 23, 0.94], [44, 9, 28, 1]]) {
    const at = (t: number): Pt => {
      const end = x0 + (x1 - x0) * shut;
      return [x0 + (end - x0) * t * t + Math.sin(t * Math.PI * 0.8) * bow * (0.5 + shut * 0.4), 72 - t * 68 * long * tall];
    };
    const side = bow < 0 ? 1 : -1;
    for (const [off, w, c] of [[0, 5.6, GOLD], [0, 4.7, NIGHT], [-side * 2.5, 1.7, PALE], [-side * 3, 0.8, WHITE], [side * 1.4, 1.1, INDIGO]] as Array<[number, number, RGBA]>) {
      for (let t = 0; t <= 1; t += 0.012) {
        const [x, y] = at(t);
        const k = 1 - Math.pow(t, 1.7) * 0.95;
        pc.disc(x + off * k, y, Math.max(0.2, w * k), c);
      }
    }
  }
  // Sparks of noon
  for (let i = 0; i < 8; i++) pc.rect(Math.round(6 + hash2(i, 3, 1) * 38), Math.round(66 - ((hash2(i, 4, 1) + n * 0.21) % 1) * 58), 2, 2, i % 2 ? PALE : GOLD);
}, true);

/** The total eclipse. Every ray has its own length, and one point of light gets past the edge. */
const RAYS = Array.from({ length: 22 }, (_, i) => ({ a: (i / 22) * TAU + (hash2(i, 1, 21) - 0.5) * 0.16, long: i % 4 === 0 ? 17 + hash2(i, 2, 21) * 6 : 6 + hash2(i, 2, 21) * 8 }));
const crest: FxArt = {
  frames: 4, w: 92, h: 92,
  at: (n, x, y) => {
    const d = Math.hypot(x, y);
    // The point of light, on the edge
    const [bx, by] = [Math.abs(x - 15), Math.abs(y + 16)];
    const flare = 9 + (n % 2) * 3;
    if (bx + by < 4.4 || (Math.min(bx, by) < 0.6 && bx + by < flare)) return WHITE;
    if (bx + by < 6.2) return PALE;
    if (d < 21) return d > 19.4 ? INDIGO : d < 13 && d > 11.6 && hash2(Math.floor(Math.atan2(y, x) * 4 + 20), n, 2) > 0.4 ? INDIGO : NIGHT;
    if (d < 22.6) return WHITE;
    if (d < 24) return PALE;
    if (d < 25.4) return GOLD;
    if (d < 27.4 || d > 46) return null;
    const a = Math.atan2(y, x);
    const near = Math.round((a / TAU) * 22) + 22;
    for (let i = near - 1; i <= near + 1; i++) {
      const ray = RAYS[i % 22];
      const off = Math.abs(((((a - ray.a) % TAU) + TAU * 1.5) % TAU) - Math.PI) * d;
      const k = (d - 27.4) / (ray.long * (1 + 0.16 * Math.sin((n / 4) * TAU + (i % 22) * 1.9)));
      if (k > 1 || off > 2.7 * (1 - k)) continue;
      return k < 0.25 ? WHITE : k < 0.6 ? PALE : GOLD;
    }
    return null;
  },
};

export const solis: InverseArt = {
  colors: [
    { skin: '#1a1650', hair: '#26226a', primary: '#26226a', secondary: '#403c96', accent: '#ff9a1f', metal: '#ffeec4', boot: '#7f86ff', glow: '#ffe08a' },
    { skin: '#2c0a24', hair: '#5a1238', primary: '#5a1238', secondary: '#8a2450', accent: '#35c8f0', metal: '#e4f8ff', boot: '#ff7ab0', glow: '#b4f4ff' },
  ],
  aura: [['#3a2f9a', '#ffe08a'], ['#7a1440', '#b4f4ff']],
  line: ['#07051c', '#1c0414'],
  tones: TONES,
  kit,
  headAt: [3, 12],
  face: [12, 20],
  palette: (c) => ({
    k: hex('#05040f'), w: hex('#ffffff'), n: hex(c.glow), a: hex(c.accent), A: mix(hex(c.accent), hex(c.primary), 0.5),
    d: mix(hex(c.primary), hex('#05040f'), 0.4), e: hex('#7fb4ff'), b: hex(c.accent), g: hex(c.glow),
  }),
  head: {
    calm: [
      '.......A................A.......',
      '.......AA..............AA.......',
      '.......AaaA...........AaA.......',
      '.......aaaaA...aa....aaaA.......',
      '.......aaaaa.AannaA.aaaaA.......',
      '.......AannnnnwwwwnnnnnaA.......',
      '........annwwwwkkwwwwnna........',
      '........nnwwkkkkkkkkwwna........',
      '...AAaaawwkkkkkkkkkkkkwwaaaaA...',
      '...AaannwkkkkkkkkkkkkkkwnnaaA...',
      '....annwkkkkkkkkkkkkkkkkwnna....',
      '....Anwwkddkkkkkkkkkkkkddwa.....',
      '.....nwkkdeddkkkkkkkkddedwn.....',
      '....AnwkkkdeeeddkkkddeeedwnaA...',
      'AAaanwwkkkdewwedkkkdewwedwwnaaAA',
      'AaannwkkkkdewwedkkkdewwedkwnaaaA',
      '.AaanwkkkkkdeedkkkkkdeedkkwnaA..',
      '....awwkkkkkkkkkkkkkkkkkkwwa....',
      '....AnwkkkkkkkkknkkkkkkkkwnA....',
      '....anwkkkkkkkknbakkkkkkkwnaA...',
      '...AanwwkkkkkkknbakkkkkkwwnaA...',
      '...AaanwkkkkkkkkbkkkkkkkwnaAA...',
      '....AAanwkkkkkkkbkkkkkkwna......',
      '.......nwwkkkkkkkkkkkkwwna......',
      '......Aannwwkkkkkkkkwwnnna......',
      '......aaannwwwwkkwwwwnaaaaA.....',
      '......aaa.AannwwwwnnnA..AAA.....',
      '......A....Aaaaaaaaaa...........',
      '............aA.....AA...........',
      '................................',
    ],
    shout: {
      9: '...AaannwddkkkkkkkkkkkkddnaaA...',
      10: '....annwkdeddkkkkkkkkddednna....',
      11: '....Anwwkkdeeeddkkkddeeedwa.....',
      12: '.....nwkkdeewweedkdeewweedn.....',
      13: '....AnwkkdewwwwedkdewwwwednaA...',
      14: 'AAaanwwkkdeewweedkdeewweedwnaaAA',
      15: 'AaannwkkkkdeeeedkkkdeeeedkwnaaaA',
      16: '.AaanwkkkkkkkkkkkkkkkkkkkkwnaA..',
      17: '....awwkkkkkkkknnnakkkkkkwwa....',
      18: '....AnwkkkkkkkknbbakkkkkkwnA....',
      19: '....anwkkkkkkknggggbkkkkkwnaA...',
      20: '...AanwwkkkkkkggwwggkkkkwwnaA...',
      21: '...AaanwkkkkkkggwwggkkkkwnaAA...',
      22: '....AAanwkkkkkkggggkkkkwna......',
      23: '.......nwwkkkkkkbbkkkkwwna......',
    },
    hurt: {
      11: '....Anwwkkkkkkkkkkkkkkkkwwa.....',
      12: '.....nwkkekkkkekkkkekkkkewn.....',
      13: '....AnwkkkeekeekkkkkeekeewnaA...',
      14: 'AAaanwwkkkkewekkkkkkkewekwwnaaAA',
      15: 'AaannwkkkkeekeekkkkkeekeekwnaaaA',
      16: '.AaanwkkkekkkkekkkkekkkkekwnaA..',
      18: '....AnwkkkkkkkkkkkkkkkkkkwnA....',
      19: '....anwkkkkkkkkknkkkkkkkkwnaA...',
      21: '...AaanwkkkkkkkgbgkkkkkkwnaAA...',
    },
  },
  // It never bends: it turns the face, opens the cloak, or kicks
  poses: {
    stand: { hip: [-1, 1], lean: 7, tilt: -4, footN: [-7, 0], footF: [7, 0], handN: [-15, 17], handF: [14, 15], wind: [8, -3] },
    crouch: { hip: [-2, 4], lean: 14, tilt: -6, head: [1, 5], footN: [-9, 0], footF: [6, 0], handN: [-14, 15], handF: [15, 14], wind: [6, -5] },
    jump_up: { hip: [0, -1], lean: 8, tilt: -8, footN: [-6, -1], footF: [4, 1], handN: [-22, 11], handF: [20, 12], wind: [5, -9] },
    jump_top: { hip: [0, -2], lean: 12, tilt: -6, footN: [-7, 2], footF: [5, 4], handN: [-30, 0], handF: [29, -3], wind: [8, 0] },
    jump_fall: { hip: [0, -1], lean: 6, tilt: 0, footN: [-5, 1], footF: [6, 3], handN: [-25, -14], handF: [24, -15], wind: [5, 7] },
    dash: { hip: [3, 1], lean: 30, tilt: -14, footN: [-11, 3], footF: [4, 1], handN: [-29, 7], handF: [-6, 14], wind: [14, 1] },
    backdash: { hip: [-4, 0], lean: -4, tilt: 0, footN: [-7, 2], footF: [8, 5], handN: [-20, 12], handF: [24, 2], wind: [-3, 2] },
    block: { hip: [-3, 2], lean: 0, tilt: 8, head: [-2, 3], footN: [-8, 0], footF: [6, 0], handN: [10, 4], handF: [17, 8] },
    block_low: { hip: [-3, 4], lean: 6, tilt: 8, head: [-2, 6], footN: [-9, 0], footF: [6, 0], handN: [10, 7], handF: [17, 10] },
    parry: { hip: [0, 1], lean: 4, tilt: -8, footN: [-8, 0], footF: [8, 0], handN: [-19, 13], handF: [28, -10], face: 'shout', wind: [12, 2] },

    light_a: { hip: [-1, 1], lean: 4, tilt: 0, handN: [-14, 16], handF: [8, 2], footN: [-7, 0], footF: [7, 0] },
    light_c: { hip: [4, 1], lean: 14, tilt: -8, footF: [11, 0], footN: [-8, 0], handN: [-16, 15], handF: [31, 2], wind: [12, -2], arcs: [{ at: [14, 28], r: 20, from: 100, to: -36, thick: 5 }] },
    light2_c: { hip: [5, 1], lean: 18, tilt: -4, footF: [12, 0], footN: [-8, 0], handN: [11, 9], handF: [16, 13], face: 'shout', wind: [12, -1], arcs: [{ at: [13, 26], r: 21, from: -50, to: 90, thick: 5 }] },
    low_a: { hip: [-3, 4], lean: 8, tilt: 0, head: [1, 5], footN: [-9, 0], footF: [3, 3], handN: [-15, 14], handF: [14, 13] },
    // A kick with all the talons
    low_c: { hip: [2, 4], lean: -4, tilt: 4, head: [1, 5], footN: [-7, 0], footF: [17, 1], handN: [-22, 8], handF: [14, 12], wind: [9, 4], arcs: [{ at: [9, 7], r: 24, from: 200, to: 350, thick: 5, flat: 0.3 }] },
    heavy_a: { hip: [-4, 1], lean: -6, tilt: 2, footN: [-9, 0], footF: [6, 0], handN: [-22, -17], handF: [15, 12], face: 'shout', wind: [4, -5] },
    heavy_c: { hip: [7, 2], lean: 24, tilt: -12, footF: [14, 0], footN: [-7, 0], handN: [12, 8], handF: [27, 11], face: 'shout', wind: [15, 0], arcs: [{ at: [9, 30], r: 30, from: 140, to: -40, thick: 8 }, { at: [11, 28], r: 24, from: 120, to: -44, thick: 4 }] },
    sweep_a: { hip: [-4, 4], lean: -6, tilt: 4, head: [0, 5], footN: [-9, 0], footF: [4, 2], handN: [-26, 3], handF: [15, 12] },
    sweep_c: { hip: [3, 4], lean: 20, tilt: -10, head: [1, 5], footN: [-8, 0], footF: [15, 0], handN: [12, 12], handF: [28, 13], face: 'shout', wind: [8, 5], arcs: [{ at: [3, 5], r: 36, from: 200, to: 350, thick: 8, flat: 0.26 }] },
    air_light_c: { hip: [2, -2], lean: -6, tilt: 2, footN: [-3, 2], footF: [13, 2], handN: [-26, -6], handF: [22, 6], wind: [7, 6] },
    air_heavy_a: { hip: [0, -2], lean: 2, tilt: -4, footN: [-5, 4], footF: [6, 6], handN: [-20, -18], handF: [20, -19], face: 'shout', wind: [4, 6] },
    // It falls on the mouse
    air_heavy_c: { hip: [2, -3], lean: -14, tilt: 12, footN: [8, -2], footF: [14, 1], handN: [-25, -13], handF: [23, -15], face: 'shout', wind: [8, 10], arcs: [{ at: [10, 16], r: 24, from: 80, to: -80, thick: 8 }] },
    sky_a: { hip: [0, -2], lean: 0, tilt: -8, footN: [-5, 4], footF: [6, 6], handN: [-19, -20], handF: [17, -21], face: 'shout', wind: [4, -8] },
    sky_c: { hip: [2, -4], lean: -18, tilt: 16, footN: [7, -4], footF: [14, -1], handN: [-21, -18], handF: [19, -19], face: 'shout', wind: [7, 14], arcs: [{ at: [10, 12], r: 26, from: 90, to: -90, thick: 9 }] },

    power_a: { hip: [-1, 4], lean: 12, tilt: 14, head: [-1, 6], footN: [-9, 0], footF: [8, 0], handN: [9, 9], handF: [16, 10], wind: [3, -8] },
    power_b: { hip: [0, 0], lean: 0, tilt: -14, footN: [-9, 0], footF: [9, 0], handN: [-28, -9], handF: [28, -10], face: 'shout', wind: [2, -14] },
    throw_a: { hip: [4, 1], lean: 12, tilt: -4, footF: [11, 0], footN: [-8, 0], handN: [10, 4], handF: [29, 1], face: 'shout' },
    throw_b: { hip: [-1, 1], lean: -10, tilt: -4, footN: [-9, 0], footF: [8, 0], handN: [-26, 4], handF: [24, -16], face: 'shout' },
    throw_c: { hip: [5, 2], lean: 24, tilt: -10, footF: [12, 0], footN: [-9, 0], handN: [12, 10], handF: [28, 11], face: 'shout', wind: [12, 4] },

    hit_a: { hip: [-4, 1], lean: -12, tilt: -10, footN: [-8, 0], footF: [7, 0], handN: [-23, 8], handF: [23, 2], face: 'hurt', wind: [-6, -2] },
    hit_b: { hip: [-4, 3], lean: 22, tilt: 14, head: [1, 4], footN: [-9, 0], footF: [6, 0], handN: [-14, 15], handF: [18, 15], face: 'hurt', wind: [-6, 4] },
    hit_low: { hip: [-4, 4], lean: -6, tilt: -6, head: [0, 5], footN: [-9, 0], footF: [6, 0], handN: [-20, 11], handF: [20, 9], face: 'hurt' },
    stagger: { hip: [-4, 2], lean: -18, tilt: -14, footN: [-9, 0], footF: [7, 3], handN: [-25, -6], handF: [20, -13], face: 'hurt', wind: [-6, 3] },
    air_a: { hip: [2, -6], spin: -30, lean: 0, footN: [2, 4], footF: [10, 6], handN: [-27, 5], handF: [21, -14], face: 'hurt', wind: [-4, -6] },
    air_b: { hip: [9, -6], spin: -74, lean: 0, footN: [4, 5], footF: [10, 8], handN: [-16, 16], handF: [27, 2], face: 'hurt', wind: [0, -8] },
    down: { hip: [6, -1], spin: -80, lean: 0, tilt: 26, head: [-3, 2], footN: [14, 7], footF: [13, 13], handN: [-10, 16], handF: [7, 21], face: 'hurt', wind: [2, 4] },
    getup_a: { hip: [-3, 4], lean: 30, tilt: -6, head: [2, 6], footN: [-9, 0], footF: [6, 0], handN: [-10, 16], handF: [20, 14] },

    // It breathes the light in, and lets go what is left
    special_a: { hip: [-4, 0], lean: -12, tilt: -10, footN: [-9, 0], footF: [6, 0], handN: [-24, 2], handF: [22, -2], wind: [-3, -6] },
    special_c: { hip: [4, 2], lean: 22, tilt: -14, footF: [12, 0], footN: [-8, 0], handN: [-29, 6], handF: [22, 13], face: 'shout', wind: [14, -2] },
    special_d: { hip: [3, 2], lean: 18, tilt: -10, footF: [12, 0], footN: [-8, 0], handN: [-30, 1], handF: [23, 11], face: 'shout', wind: [12, -3] },
    // The cloak opens, and the moths leave
    skill_a: { hip: [-2, 4], lean: 6, tilt: 12, head: [-1, 4], footN: [-8, 0], footF: [7, 0], handN: [9, 8], handF: [16, 9], wind: [2, -6] },
    skill_c: { hip: [2, 0], lean: 2, tilt: -8, footF: [10, 0], footN: [-8, 0], handN: [-27, -11], handF: [28, -10], face: 'shout', wind: [12, -4] },
    skill_d: { hip: [2, 1], lean: 6, tilt: -6, footF: [10, 0], footN: [-8, 0], handN: [-31, 2], handF: [31, 0], face: 'shout', wind: [12, 0] },
    super_a: { hip: [-3, 0], lean: -14, tilt: -8, footN: [-9, 0], footF: [7, 0], handN: [-19, -19], handF: [15, -21], wind: [-4, -10] },
    super_b: { hip: [3, 2], lean: 20, tilt: -12, footF: [12, 0], footN: [-9, 0], handN: [-28, -7], handF: [27, -10], face: 'shout', wind: [15, -5] },
    super_c: { hip: [2, 2], lean: 18, tilt: -10, footF: [12, 0], footN: [-9, 0], handN: [-30, -2], handF: [30, -5], face: 'shout', wind: [16, -2] },
    super_d: { hip: [1, 2], lean: 10, tilt: -6, footF: [10, 0], footN: [-9, 0], handN: [-26, 7], handF: [26, 6], face: 'shout', wind: [10, -4] },

    win_a: { hip: [-1, 2], lean: 4, tilt: 24, footN: [-7, 0], footF: [7, 0], handN: [-15, 17], handF: [14, 15], wind: [6, -4] },
    win_b: { hip: [0, 0], lean: -2, tilt: -10, footN: [-8, 0], footF: [8, 0], handN: [-26, -13], handF: [26, -14], face: 'shout', wind: [8, -4] },
  },
  fx: { slash, shot, burst, fang, crest },
};
