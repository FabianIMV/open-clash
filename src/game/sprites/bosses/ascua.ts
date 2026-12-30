// ============================================================================
// Ascua, the last dragon: a mountain that walks on two legs. One wing whole and
// one broken, a crown of broken horns, the armor of those who came to hunt her,
// and an empty shell tied at her hip. Between her scales there is still fire,
// and each phase of the awakening opens them a little more.
// ============================================================================

import { clamp, seg, TAU, wrap, zig, type BossArt, type FxArt } from '../art';
import { along, claws, dark, lerp, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, type RGBA } from '../pixels';
import { OUTLINE, ramp, type Bones, type FullPose, type Pose, type Pt, type Ramp, type RigPainter } from '../rig';

const at = (p: Pt, x: number, y: number, z: number): Pt => [p[0] + x * z, p[1] + y * z];
const half = (a: Pt, b: Pt): Pt => lerp(a, b, 0.5);

/** From the shoulders to where the head goes. */
const HEAD_AT: Pt = [13, -7];

/** Nothing of hers goes under the floor, not even when she lies on it. */
const onFloor = (b: Bones, q: Pt): Pt => [q[0], Math.min(q[1], b.ground[1] - b.zoom)];

/** Fills a polygon, row by row. */
function fill(p: RigPainter, pts: Pt[], color: (x: number, y: number) => RGBA): void {
  const ys = pts.map((q) => q[1]);
  for (let y = Math.ceil(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const cuts: number[] = [];
    pts.forEach(([x0, y0], i) => {
      const [x1, y1] = pts[(i + 1) % pts.length];
      if (y0 <= y !== y1 <= y) cuts.push(x0 + ((y - y0) / (y1 - y0)) * (x1 - x0));
    });
    cuts.sort((a, b) => a - b);
    for (let i = 0; i + 1 < cuts.length; i += 2) for (let x = Math.round(cuts[i]); x <= cuts[i + 1]; x++) p.px(x, y, color(x, y));
  }
}

/** A thin bone: a line of two or three tones. Much cheaper than a limb when it is long. */
function thin(p: RigPainter, a: Pt, b: Pt, r: number, c: Ramp): void {
  const n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]), 1));
  const steep = Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]);
  for (let i = 0; i <= n; i++) {
    const w = r * (1 - (i / n) * 0.5);
    const [x, y] = lerp(a, b, i / n);
    for (let k = -w; k <= w; k++) p.px(steep ? x + k : x, steep ? y : y + k, k > w - 1 && w >= 1 ? c[steep ? 2 : 0] : k < 1 - w && w >= 1 ? c[steep ? 0 : 2] : c[1]);
  }
}

/** A tail of plates that drags behind, or the way she falls. */
function tail(p: RigPainter, b: Bones, pose: FullPose, ph: number, skin: Ramp, plate: Ramp): void {
  const z = b.zoom;
  const lying = pose.spin < -40;
  const floor = b.ground[1] - 3 * z;
  const pts: Pt[] = [at(b.hip, lying ? 2 : -4, 0, z)];
  // From the hip down to the floor, and up again at the tip
  const turns = lying ? [-24, -6, 4, 16, 34] : [204 + pose.wind[1] * 0.6, 196, 178, 160, 138 + Math.sin(ph) * 14];
  turns.forEach((deg, i) => {
    const next = along(pts[i], deg + Math.sin(ph * 0.9 - i) * 4, [10, 10, 9.4, 8.4, 7][i] * z);
    pts.push([next[0], Math.min(next[1], floor)]);
  });
  const r = [8.4, 6.8, 5.2, 3.9, 2.7, 0.9];
  // Plates first: they come out from under the flesh
  for (let i = 0; i < 5; i++) {
    for (const t of [0.25, 0.75]) {
      const q = lerp(pts[i], pts[i + 1], t);
      const w = r[i] + (r[i + 1] - r[i]) * t;
      const tall = i === 4 ? w + 3 : w + 5.4 - i * 0.5;
      p.limb(at(q, 0, -w * 0.4, z), at(q, lying ? 1.5 : -2.2, -tall, z), w * 0.62 * z, 0.5 * z, plate);
    }
  }
  p.end();
  for (let i = 0; i < 5; i++) p.limb(pts[i], pts[i + 1], r[i] * z, r[i + 1] * z, skin);
  // Rings of thick skin under it
  for (let i = 0; i < 4; i++) for (const t of [0.3, 0.8]) {
    const q = lerp(pts[i], pts[i + 1], t);
    const w = r[i] + (r[i + 1] - r[i]) * t;
    thin(p, at(q, 0.4, w * 0.35, z), at(q, -0.6, w * 0.92, z), 0.5 * z, [plate[0], plate[0], plate[0]]);
  }
  p.end();
}

/** Skin between the fingers of a wing: lighter near the arm. */
function membrane(p: RigPainter, pts: Pt[], root: Pt, z: number, skin: Ramp): void {
  const near = 190 * z * z;
  fill(p, pts, (x, y) => ((x - root[0]) ** 2 + (y - root[1]) ** 2 < near + ((x * 5) % 7) * 12 * z * z ? skin[1] : skin[0]));
}

/** The whole wing: folded like a cloak, or open. */
function wing(p: RigPainter, b: Bones, pose: FullPose, bone: Ramp, skin: Ramp, vein: Ramp): void {
  const z = b.zoom;
  const open = pose.prop === 'wings';
  const root = at(b.shoulderF, -6, -1, z);
  const turn = (deg: number) => b.turn(deg);
  const lift = clamp(pose.wind[1], -14, 14) * 0.5;
  const wrist = along(root, turn((open ? 134 : 108) - lift * 0.5), (open ? 22 : 29) * z);
  const fingers: Array<[number, number]> = open ? [[158, 29], [191, 35], [226, 34]] : [[208, 30], [221, 38], [234, 42], [247, 38]];
  const tips = fingers.map(([deg, long]) => onFloor(b, along(wrist, turn(deg + lift), long * z)));
  const edge: Pt[] = [root, wrist];
  tips.forEach((tip, i) => {
    edge.push(tip);
    // The edge goes in between two fingers
    const next = tips[i + 1] ?? root;
    edge.push(lerp(half(tip, next), wrist, 0.2));
  });
  membrane(p, edge, wrist, z, skin);
  // A vein of fire between two fingers
  for (let i = 0; i + 1 < tips.length; i++) thin(p, lerp(wrist, half(tips[i], tips[i + 1]), 0.3), lerp(wrist, half(tips[i], tips[i + 1]), 0.62), 0.5 * z, [vein[1], vein[1], vein[1]]);
  p.end();
  for (const tip of tips) thin(p, wrist, tip, 1.3 * z, bone);
  p.limb(root, wrist, 3.4 * z, 2.2 * z, bone);
  p.limb(wrist, along(wrist, turn(74), 6 * z), 1.7 * z, 0.4 * z, bone);
  p.end();
}

/** The one that did not heal: a bone that stops halfway, and rags. */
function brokenWing(p: RigPainter, b: Bones, pose: FullPose, bone: Ramp, skin: Ramp, white: Ramp): void {
  const z = b.zoom;
  const open = pose.prop === 'wings';
  const root = at(b.shoulderN, -4, -3, z);
  const elbow = along(root, b.turn(open ? 140 : 162), (open ? 20 : 15) * z);
  const w = pose.wind[0] * 0.3;
  const rags: Array<[number, number]> = open ? [[182, 21], [207, 16], [232, 17]] : [[228 - w, 23], [246 - w, 14], [264 - w, 19]];
  const tips = rags.map(([deg, long]) => onFloor(b, along(elbow, b.turn(deg), long * z)));
  membrane(p, [root, elbow, tips[0], lerp(half(tips[0], tips[1]), elbow, 0.45), tips[1], lerp(half(tips[1], tips[2]), elbow, 0.4), tips[2], lerp(half(tips[2], root), elbow, 0.2)], elbow, z, skin);
  p.end();
  thin(p, elbow, tips[0], 1.2 * z, bone);
  // Snapped: white inside
  const stump = along(elbow, b.turn(open ? 108 : 122), 6 * z);
  p.limb(root, elbow, 3.2 * z, 2.3 * z, bone);
  p.limb(elbow, stump, 2 * z, 1.7 * z, bone);
  p.limb(stump, along(stump, b.turn(100), 2.4 * z), 1.4 * z, 0.4 * z, white);
  p.end();
}

/** The body: plates of black rock on the back and the chest, with the fire that shows between them. */
function trunk(p: RigPainter, b: Bones, red: Ramp, rock: Ramp, fire: [RGBA, RGBA, RGBA]): void {
  const z = b.zoom;
  const [hip, top] = [b.hip, half(b.shoulderN, b.shoulderF)];
  const len = Math.hypot(top[0] - hip[0], top[1] - hip[1]) || 1;
  const [ux, uy] = [(top[0] - hip[0]) / len, (top[1] - hip[1]) / len];
  const m = 20 * z;
  for (let y = Math.floor(Math.min(hip[1], top[1]) - m); y <= Math.max(hip[1], top[1]) + m; y++) {
    for (let x = Math.floor(Math.min(hip[0], top[0]) - m); x <= Math.max(hip[0], top[0]) + m; x++) {
      const [px, py] = [x - hip[0], y - hip[1]];
      const u = (px * ux + py * uy) / len;
      const e = Math.abs((u - 0.48) / 0.86);
      if (e > 1) continue;
      const side = (px * -uy + py * ux) / z;
      if (side > 17 || side < -13.6) continue;
      const k = clamp(u, 0, 1);
      const wide = (side > 0 ? 11 + 6 * k : 10 + 3.6 * k) * Math.sqrt(1 - e * e * e);
      const v = side / wide;
      if (Math.abs(v) > 1) continue;
      const long = (u * len) / z + 20;
      if (v > -0.06) {
        // Chest: rows of cooled lava, each one over the next
        const row = long / 5.2 + v * v * 0.55;
        const n = Math.floor(row);
        const seam = Math.min(row - n, n + 1 - row) * 5.2;
        const cut = Math.abs(side - (n % 2 ? 7.4 : 3.2) - Math.sin(n * 5) * 1.2);
        const gap = Math.min(seam, cut);
        const c = gap < 0.55 ? fire[0] : gap < 1.15 ? fire[1] : gap < 1.75 ? fire[2] : row - n > 0.6 ? rock[2] : v > 0.72 || row - n > 0.35 ? rock[1] : rock[0];
        p.px(x, y, v < 0.04 ? rock[0] : c);
      } else {
        const row = long / 4.2;
        const n = Math.floor(row);
        const col = (((side + n * 2.1) / 4.2) % 1 + 1) % 1;
        const r = row - n;
        p.px(x, y, r < 0.22 + Math.abs(col - 0.5) * 0.7 ? red[0] : r > 0.72 && v > -0.75 ? red[2] : v < -0.72 ? red[0] : red[1]);
      }
    }
  }
}

/** The neck, a chain from the shoulders to the head. */
function neck(p: RigPainter, b: Bones, ph: number, red: Ramp, rock: Ramp, fire: [RGBA, RGBA, RGBA]): void {
  const z = b.zoom;
  const from = lerp(half(b.shoulderN, b.shoulderF), b.hip, 0.02);
  const to = at(b.neck, HEAD_AT[0] - 1.5, HEAD_AT[1] - 5, z);
  // It goes up first, and then forward
  const bend = at(half(from, to), -4, -4 - Math.sin(ph * 0.5) * 0.4, z);
  const pts: Pt[] = [];
  for (let i = 0; i <= 5; i++) pts.push(lerp(lerp(from, bend, i / 5), lerp(bend, to, i / 5), i / 5));
  const r = (i: number) => (9.4 - i * 0.74) * z;
  for (let i = 0; i < 5; i++) {
    const deg = (Math.atan2(-(pts[i + 1][1] - pts[i][1]), pts[i + 1][0] - pts[i][0]) * 180) / Math.PI;
    p.limb(along(pts[i], deg + 90, r(i) * 0.5), along(pts[i], deg + 122, r(i) + 5.4 * z), 3 * z, 0.5 * z, rock);
  }
  p.end();
  for (let i = 0; i < 5; i++) p.limb(pts[i], pts[i + 1], r(i), r(i + 1), red);
  // Rings on the throat, with light in between
  for (let i = 0; i < 5; i++) {
    const deg = (Math.atan2(-(pts[i + 1][1] - pts[i][1]), pts[i + 1][0] - pts[i][0]) * 180) / Math.PI;
    const q = pts[i];
    const n = pts[i + 1];
    p.limb(along(q, deg - 90, r(i) * 0.62), along(n, deg - 90, r(i + 1) * 0.62), r(i) * 0.36, r(i + 1) * 0.36, rock);
    const [a, c] = [along(q, deg - 78, r(i) * 0.34), along(q, deg - 90, r(i) * 0.94)];
    thin(p, a, c, 1.1 * z, [fire[1], fire[1], fire[1]]);
    thin(p, a, c, 0.4 * z, [fire[0], fire[0], fire[0]]);
  }
  p.end();
}

/** What is left of the egg, tied at the hip. */
function shell(p: RigPainter, b: Bones, pose: FullPose, white: Ramp, rope: Ramp): void {
  const z = b.zoom;
  const c = at(b.hip, -7 - pose.wind[0] * 0.08, 2, z);
  p.limb(at(b.hip, -8, -6, z), at(b.hip, 8, -3, z), 1.3 * z, 1.3 * z, rope);
  p.end();
  const r = 6.8;
  for (let y = Math.floor(-r * z); y <= r * 1.25 * z; y++) {
    for (let x = Math.floor(-r * z); x <= r * z; x++) {
      const [px, py] = [x / z, y / z];
      if (Math.hypot(px / r, py / (r * 1.22)) > 1) continue;
      const teeth = -1.6 + Math.abs(((px + 21) % 5) - 2.5) * 1.5;
      if (py < teeth) {
        // The other side of the shell, in the shade
        if (py > -3.4 && Math.abs(px) < r - 1.4) p.px(c[0] + x, c[1] + y, rope[0]);
        continue;
      }
      const spot = Math.hypot(px - 1.8, py - 3) < 1.3 || Math.hypot(px + 2.8, py - 1.6) < 1.1;
      p.px(c[0] + x, c[1] + y, py < teeth + 1.1 ? white[2] : spot ? white[0] : px > 2.6 - py * 0.3 ? white[2] : px < -2.4 ? white[0] : white[1]);
    }
  }
  p.end();
}

/** A chain that hangs from a shackle, link by link. */
function chain(p: RigPainter, from: Pt, wind: Pt, z: number, links: number, metal: Ramp): void {
  let q = from;
  for (let i = 0; i < links; i++) {
    const n = along(q, 268 - wind[0] * 1.6 - i * 3, 3.6 * z);
    p.limb(q, n, (i % 2 ? 0.8 : 1.5) * z, (i % 2 ? 0.8 : 1.5) * z, metal);
    if (i % 2 === 0) p.ball(half(q, n), 0.6 * z, [OUTLINE, OUTLINE, OUTLINE]);
    q = n;
  }
  p.end();
}

/** Three claws on a foot. */
function toes(p: RigPainter, foot: Pt, z: number, bone: Ramp): void {
  for (const [x, y] of [[-3.4, 0.8], [0.6, 0.6], [4.2, -0.4]]) {
    p.limb(at(foot, x, y - 0.4, z), at(foot, x + 4.4, 1.8, z), 1.6 * z, 0.5 * z, bone);
  }
  p.end();
}

function kit(c: Colors): Kit {
  const red = ramp(c.primary);
  const rock = ramp(c.secondary);
  const bone = ramp(c.skin);
  const metal = ramp(c.metal);
  const fire: [RGBA, RGBA, RGBA] = [hex(c.accent), hex(c.hair), hex(c.boot)];
  const ember = ramp(c.hair);
  const farBone = dark(bone);
  return {
    body: { legs: [13, 12], arms: [11.5, 11], legR: [9, 6.6, 5], armR: [5.6, 4.6, 4.4], torso: 21, waist: 1, chest: 1, shoulder: 7 },
    upper: red,
    fore: rock,
    hand: rock,
    handR: 4.4,
    thigh: red,
    shin: rock,
    boot: rock,
    bootR: 3.9,
    trunk: () => red,
    behind: (p, b, pose, ph) => {
      wing(p, b, pose, dark(rock), dark(red), ember);
      tail(p, b, pose, ph, red, rock);
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      claws(p, b.elbowF, b.handF, z, 9, farBone);
      toes(p, b.footF, z, farBone);
      // Plates along the back
      const top = half(b.shoulderN, b.shoulderF);
      const up = (Math.atan2(-(top[1] - b.hip[1]), top[0] - b.hip[0]) * 180) / Math.PI;
      for (const t of [0, 0.3, 0.6, 0.9]) {
        const q = lerp(b.hip, top, t);
        p.limb(along(q, up + 90, 5 * z), along(q, up + 112, (15.5 + t * 2) * z), 4.2 * z, 0.5 * z, rock);
      }
      p.end();
      trunk(p, b, red, rock, fire);
      p.end();
      // The thigh of this side goes over the body
      p.limb(b.hipN, lerp(b.hipN, b.kneeN, 0.8), 9.6 * z, 7 * z, red);
      p.end();
      shell(p, b, pose, bone, [red[0], bone[0], bone[1]]);
      brokenWing(p, b, pose, rock, red, bone);
      neck(p, b, ph, red, rock, fire);
      horns(p, b, pose, bone);
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      claws(p, b.elbowN, b.handN, z, 9.6, bone);
      toes(p, b.footN, z, bone);
      // A shackle that nobody could close twice
      const cuff = lerp(b.elbowN, b.handN, 0.62);
      chain(p, cuff, pose.wind, z, 4, metal);
      p.limb(lerp(b.elbowN, b.handN, 0.48), cuff, 5 * z, 4.8 * z, metal);
      p.end();
      p.limb(lerp(b.elbowN, b.handN, 0.1), lerp(b.elbowN, b.handN, 0.42), 4.6 * z, 4.6 * z, rock);
      p.end();
      // Half a breastplate of a knight, worn on the shoulder
      const s = b.shoulderN;
      p.limb(at(s, -4.4, 0.4, z), at(s, 0, -1.4, z), 5 * z, 4.8 * z, metal);
      p.end();
      p.limb(at(s, -8.4, 3.4, z), at(s, 3.4, 1.8, z), 1.1 * z, 1.1 * z, [metal[0], metal[0], metal[1]]);
      p.limb(at(s, -2.6, -5.4, z), at(s, -1.4, -2.4, z), 0.5 * z, 0.5 * z, [OUTLINE, OUTLINE, OUTLINE]);
      p.limb(at(s, -1.4, -2.4, z), at(s, -3, 0.4, z), 0.5 * z, 0.5 * z, [OUTLINE, OUTLINE, OUTLINE]);
      p.end();
    },
  };
}

/** The crown: horns that were broken one by one, and two that nobody could. */
function horns(p: RigPainter, b: Bones, pose: FullPose, bone: Ramp): void {
  const z = b.zoom;
  const a = ((pose.spin + pose.tilt + pose.lean * 0.35) * Math.PI) / 180;
  const pivot = at(b.neck, HEAD_AT[0], HEAD_AT[1], z);
  const put = (x: number, y: number): Pt => [pivot[0] + (x * Math.cos(a) - y * Math.sin(a)) * z, pivot[1] + (x * Math.sin(a) + y * Math.cos(a)) * z];
  const ring: Ramp = [bone[0], bone[0], bone[0]];
  // x and y of the base, the middle and the tip, thickness, and if it is broken
  for (const [x0, y0, x1, y1, x2, y2, r, snapped] of [
    [5, -17, 6, -22, 7, -24, 2.6, 1],
    [-9, -10, -17, -10, -23, -15, 2.7, 0],
    [0, -17, -2, -23, -4, -27, 3, 1],
    [-6, -14, -14, -19, -18, -27, 3.6, 0],
  ]) {
    const [from, mid, tip] = [put(x0, y0), put(x1, y1), put(x2, y2)];
    p.limb(from, mid, r * z, r * 0.84 * z, bone);
    p.limb(mid, tip, r * 0.84 * z, (snapped ? r * 0.7 : 0.4) * z, bone);
    for (const t of [0.35, 0.8]) p.ball(lerp(lerp(from, mid, t), put(x0 - 2, y0), 0.1), 0.7 * z, ring);
    // Where it broke, a splinter on one side
    if (snapped) p.limb(put(x2 - 1.2, y2), put(x2 - 1.8, y2 - 3), 1 * z, 0.4 * z, [bone[0], bone[1], bone[1]]);
  }
  p.end();
}

/** The colors of the head that the letters of the others do not have. */
function palette(c: Colors): Record<string, RGBA> {
  const [red, rock, bone] = [ramp(c.primary), ramp(c.secondary), ramp(c.skin)];
  return { q: red[2], o: rock[1], O: rock[0], u: rock[2], e: bone[2], g: hex(c.accent), h: hex(c.hair), H: hex(c.boot), a: hex(c.accent), r: mix(hex(c.boot), OUTLINE, 0.45) };
}

// ------------------------------------------------------------------ effects

const FIRE = ['#ffffff', '#fff0a8', '#ffc23f', '#ff7a1f', '#d42f14', '#6a1220'].map((h) => hex(h));
const ROCK = ['#6e5a70', '#403748', '#241a2c'].map((h) => hex(h));
const IVORY = ['#fff6dc', '#ead9b2', '#a08a78'].map((h) => hex(h));
const T = ['#ffffff', '#ffe27a', '#ff8a1f', '#d8341c', '#3a1020'].map((h) => hex(h));

/** One tongue of fire over `base`: how deep a point is in it, 1 the heart, 0 or less out. */
function flame(x: number, y: number, cx: number, base: number, tall: number, wide: number, ph: number): number {
  const v = (base - y) / tall;
  if (v < 0 || v > 1 || Math.abs(x - cx) > wide * 1.45) return 0;
  const c = cx + Math.sin(v * 4.6 + ph) * wide * 0.42 * v;
  const w = wide * Math.pow(1 - v, 0.62) * (0.72 + 0.5 * Math.sin(Math.min(1, v * 2.4) * 1.57));
  return (1 - Math.abs(x - c) / Math.max(0.4, w)) * (1.12 - v * 0.42);
}

/** The color of the fire at a depth. */
const burn = (k: number): RGBA | null => (k <= 0 ? null : k < 0.16 ? FIRE[5] : k < 0.34 ? FIRE[4] : k < 0.54 ? FIRE[3] : k < 0.72 ? FIRE[2] : k < 0.9 ? FIRE[1] : FIRE[0]);

/** A fang that stands on `base` and leans to `lean`. */
function fangAt(x: number, y: number, cx: number, base: number, tall: number, wide: number, lean: number, colors: RGBA[]): RGBA | null {
  const v = (base - y) / tall;
  if (v < 0 || v > 1) return null;
  const off = (x - cx - lean * v * v) / (wide * (1 - v) + 0.5);
  if (Math.abs(off) > 1) return null;
  return Math.abs(off) > 0.76 ? colors[2] : off > 0.12 ? colors[0] : colors[1];
}

/** A mouth of rock in the floor, with the fire that comes out of it. */
const ember: FxArt = {
  frames: 4,
  w: 50,
  h: 70,
  standing: true,
  at: (n, x, y) => {
    for (const [cx, tall, wide, lean] of [[-19, 21, 5.4, 8], [19, 19, 5.4, -8], [-8, 12, 4.4, 3], [8, 13, 4.4, -3]]) {
      const c = fangAt(x, y, cx, 35, tall, wide, lean, ROCK);
      if (c) return c;
    }
    const ph = (n / 4) * TAU;
    return burn(Math.max(flame(x, y, 0, 36, 68 - (n % 2) * 5, 14, ph), flame(x, y, -11, 36, 44 + (n % 3) * 5, 8.5, ph + 2), flame(x, y, 11, 36, 48 - (n % 3) * 5, 8.5, -ph)));
  },
};

/** Two jaws of lava that come out of the floor and close on what is over them. */
const jaws: FxArt = {
  frames: 4,
  w: 72,
  h: 92,
  standing: true,
  at: (n, x, y) => {
    const gap = [13, 9, 3, 8][n];
    const s = x < 0 ? -1 : 1;
    const v = (46 - y) / 86;
    if (v < 0) return null;
    // The line of the inside of the jaw: it opens, and closes at the tip
    const inner = gap * (1 - v * 0.55) + Math.sin(Math.min(1, v) * Math.PI) * 9;
    const px = Math.abs(x) - inner;
    const thick = 13 * Math.pow(1 - v, 0.55);
    if (v < 1 && px > 0 && px < thick) {
      const k = px / thick;
      if (px < 1.6) return FIRE[1];
      // Scales with light between them
      const row = wrap(y + px * 0.9 + (s > 0 ? 3 : 0), 9);
      if (row < 1.4) return FIRE[2];
      if (row < 2.6) return FIRE[4];
      return k > 0.86 ? FIRE[3] : k > 0.55 ? ROCK[1] : ROCK[2];
    }
    if (v > 0.16 && v < 0.98 && px <= 0) {
      // Teeth, one row on each side
      const at = wrap(y + (s > 0 ? 6 : 0), 12) - 6;
      const long = 8.5 * (1 - v * 0.35) * (1 - Math.abs(at) / 4.2);
      if (-px < long) return -px > long - 1.6 ? IVORY[2] : at < 0 ? IVORY[0] : IVORY[1];
    }
    const ph = (n / 4) * TAU;
    return burn(Math.max(flame(x, y, 0, 47, 88 - (n % 2) * 8, 15, ph), flame(x, y, -30, 47, 26 + n * 3, 7, ph), flame(x, y, 30, 47, 34 - n * 3, 7, -ph)));
  },
};

/** The bite: her own jaws, of fire and twice as big. From open to shut. */
const bite: FxArt = {
  frames: 5,
  w: 84,
  h: 78,
  at: (n, x, y) => {
    const open = [25, 21, 8, 1, 3][n];
    const s = y < 0 ? -1 : 1;
    const u = (x + 40) / 76; // 0 the throat, 1 the tip
    if (u < 0 || u > 1) return null;
    const far = Math.abs(y);
    // The throat is only flames
    if (u < 0.05 + 0.13 * Math.abs(wrap(y * 0.11 + n * 0.3, 1) - 0.5) * 2) return null;
    const gum = open * (0.25 + u * 0.75) + (s < 0 ? 1.5 : 0);
    const tall = (s < 0 ? 15 : 11) * Math.pow(1 - u, 0.42) + 2 + (s < 0 && u > 0.78 ? 3 * Math.sin((u - 0.78) * 14.2) : 0);
    const d = far - gum;
    if (d > 0 && d < tall) {
      if (s < 0 && Math.hypot(x + 12, d - 8) < 2.8) return FIRE[0];
      if (d < 1.5) return FIRE[1];
      const row = wrap(x + d * 0.8, 10);
      return d > tall - 1.5 ? FIRE[4] : row < 1.6 ? FIRE[1] : d > tall * 0.62 ? FIRE[3] : FIRE[2];
    }
    if (d <= 0 && u > 0.2) {
      const k = wrap(x + (s > 0 ? 6 : 0), 12) - 6;
      const long = Math.min(gum + 7, (u > 0.72 ? 15 : 10) * (1 - Math.abs(k) / 4.6));
      if (-d < long) return -d > long - 1.7 ? FIRE[3] : FIRE[0];
    }
    // Flames that stay behind, and the sparks of the blow
    if (d >= tall) {
      const lick = (6 + n * 2) * (1 - u) * (0.6 + 0.4 * Math.sin(x * 0.55 + n * 2));
      if (d - tall < lick) return d - tall < lick * 0.45 ? FIRE[3] : FIRE[4];
    }
    if (n > 2 && u > 0.6) {
      const r = Math.hypot(x - 22, y);
      const a = Math.atan2(y, x - 22);
      if (r > 8 && r < 19 && Math.abs(wrap((a / TAU) * 10, 1) - 0.5) < 0.12) return FIRE[r < 14 ? 0 : 2];
    }
    return null;
  },
};

/** A nest of fire: tongues in a circle, tall at the sides. */
const nest: FxArt = {
  frames: 3,
  w: 128,
  h: 56,
  standing: true,
  at: (n, x, y) => {
    const ph = (n / 3) * TAU;
    let k = 0;
    const own = Math.round(x / 12.5);
    for (let i = Math.max(-4, own - 1); i <= Math.min(4, own + 1); i++) {
      const cx = i * 12.5 + (i > 0 ? 1 : -1);
      const tall = 17 + Math.abs(i) * 8.4 + Math.sin(ph + i * 1.9) * 6;
      k = Math.max(k, flame(x - (cx * 0.2 * (28 - y)) / 56, y, cx, 29, tall, 8.6, ph + i * 1.3));
    }
    const c = burn(k);
    if (c) return c;
    // The floor, melted
    const e = Math.hypot(x / 59, (y - 24) / 4.6);
    return e < 1 ? (e > 0.84 ? FIRE[4] : e > 0.6 ? FIRE[3] : FIRE[2]) : null;
  },
};

/** The way of her hand: four cuts, open like a rock that splits. */
const rake: FxArt = {
  frames: 4,
  w: 78,
  h: 84,
  at: (n, x, y) => {
    const r = Math.hypot(x + 30, y);
    if (r < 23 || r > 68) return null;
    const a = Math.atan2(y, x + 30);
    // From above to below, frame by frame
    const head = [-0.15, 0.5, 0.68, 0.7][n];
    const tail = [-0.72, -0.7, -0.4, 0.05][n];
    const u = (a - tail) / (head - tail);
    if (u < 0 || u > 1) return null;
    for (const [at, w] of [[62, 5.4], [50, 4.8], [39, 4.2], [28, 3.2]]) {
      const off = Math.abs(r - at - Math.sin(a * 9) * 0.6);
      const wide = w * Math.sin(Math.min(1, u * 1.15) * 2.7) * (n === 3 ? 0.6 : 1);
      if (off < wide) return off < wide * 0.34 ? FIRE[0] : off < wide * 0.62 ? FIRE[1] : off < wide * 0.84 ? FIRE[3] : FIRE[4];
    }
    return null;
  },
};

/** She falls as a piece of the sky: fire on the nose, and three tails of it. Looks right and down. */
const dive: FxArt = {
  frames: 3,
  w: 100,
  h: 100,
  at: (n, x, y) => {
    // Along the fall, and across it
    const l = 40 - (x + y) * 0.7071;
    const o = (x - y) * 0.7071;
    if (l < 0 || l > 100 || o > 32 || o < -32) return null;
    // The shock ahead of her, like a bow
    const bow = l - o * o * 0.026;
    if (bow > 0 && bow < 11 * (1 - (o / (29 + (n % 2) * 2)) ** 4)) {
      return bow < 2 ? FIRE[4] : bow < 4.4 ? FIRE[2] : bow < 7.4 ? FIRE[0] : bow < 9.4 ? FIRE[1] : FIRE[3];
    }
    if (bow < 11 && Math.abs(o) < 24) return null;
    const ph = (n / 3) * TAU;
    let k = 0;
    for (const [at, long, from] of [[-20, 70, 16], [21, 64, 16]]) k = Math.max(k, flame(o, -l, at, -from, long + Math.sin(ph + at) * 6, 9, ph + at));
    return burn(k);
  },
};

/** How long the fingers of those wings are. */
const LONG = [38, 43, 44, 42, 36];

/** Two wings of lava, whole, that open behind her. */
const crest: FxArt = {
  frames: 4,
  w: 128,
  h: 104,
  at: (n, x, y) => {
    const open = [0, 0.5, 1, 0.5][n];
    const px = Math.abs(x);
    const wx = 22 + open * 5;
    const wy = -29 - open * 5;
    if (px < wx + 4 && y > wy - 4) {
      const arm = seg(px, y, 5, 14, wx, wy);
      if (arm < 3.4) return arm < 1.1 ? T[0] : arm < 2.4 ? T[1] : T[3];
    }
    if (y < wy && y > wy - 13 && px < wx + 3 && seg(px, y, wx, wy, wx - 5, wy - 12) < 2.8 - (wy - y) * 0.18) return T[1];
    const dx = px - wx;
    const dy = y - wy;
    const r = Math.sqrt(dx * dx + dy * dy);
    if (r > 45) return null;
    // Angle from the first finger, up and out, to the last one, that goes down
    const a = (Math.atan2(dy, dx) + 0.28 + open * 0.2) / (2.2 + open * 0.15);
    if (a < 0 || a > 1) return null;
    const f = a * 4;
    const u = f - Math.floor(f);
    const i = Math.min(3, Math.floor(f));
    const edge = (LONG[i] + (LONG[i + 1] - LONG[i]) * u) * (1 - 0.24 * Math.sin(u * Math.PI));
    if (r > edge) return null;
    // Fingers of light, and skin that is only a rim and some veins
    const finger = Math.min(u, 1 - u) * r * 0.55;
    if (finger < 1.5) return r > edge - 4 ? T[0] : T[1];
    if (r > edge - 2) return T[1];
    if (r > edge - 4.4) return T[2];
    const vein = Math.abs(Math.sin(r * 0.32 - n * 1.57) * 0.16 + u - 0.5);
    return vein < 0.045 ? T[2] : r < 15 ? T[3] : wrap(r * 0.9 - n * 4, 16) < 8 ? [T[3][0], T[3][1], T[3][2], 150] : [T[4][0], T[4][1], T[4][2], 150];
  },
};

/** What falls in It Rains Fire: eggs of rock that nobody warmed in time. */
const ultra: FxArt = {
  frames: 3,
  w: 64,
  h: 92,
  at: (n, x, y) => {
    const cy = y - 17;
    // A little narrower above, as eggs are
    const e = Math.hypot(x / (cy < 0 ? 20.5 + cy * 0.14 : 20.5), cy / 25);
    if (e < 1) {
      if (e > 0.92) return T[4];
      const crack = Math.min(Math.abs(x - zig(cy + 40, 3, 17) - 3), cy > 0 ? Math.abs(cy - 4 - zig(x + 40, 7, 12)) : 9);
      if (crack < 0.8) return T[0];
      if (crack < 1.7) return T[1];
      if (crack < 2.7) return T[2];
      const light = -x * 0.3 - cy * 0.5;
      return hash2(Math.floor((x + 40) / 4), Math.floor((cy + 40) / 4), 5) > 0.86 ? T[3] : light > 8 ? ROCK[0] : light < -7 ? ROCK[2] : ROCK[1];
    }
    // Flames go up from it as it comes down
    const ph = (n / 3) * TAU;
    if (cy > 20) return null;
    const k = Math.max(flame(x, y, 0, 34, 78 - n * 4, 23, ph), flame(x, y, -17, 30, 54 + n * 4, 9, ph + 2), flame(x, y, 17, 30, 58 - n * 5, 9, -ph));
    return k <= 0 ? null : k < 0.2 ? T[3] : k < 0.5 ? T[2] : k < 0.8 ? T[1] : T[0];
  },
};

const LOW: Pose = { hip: [-4, 9], lean: 36, tilt: -14, footN: [-17, 0], footF: [10, 0], handN: [2, 17], handF: [18, 9] };

export const ascua: BossArt = {
  kit,
  palette,
  headAt: HEAD_AT,
  face: [50, 26],
  head: {
    calm: [
      '......ooouuuuuo...............',
      '....ooqqqqqqquuuuo............',
      '...oqqqqqqqqqqquuuuo..........',
      '..oqqqpppppqqqooouuuuo........',
      '..oqppppppppooookkkoouqqq.....',
      '.ooqpppppppokkkkkkkkkoqqqqqoo.',
      '.oqpppppPppkkgggwkkPpqqqqqqqqo',
      'ooqpppPPpppPkkkggkPpppppqqqqqq',
      'oopppPPphpppPPkkkPppppppppqkkp',
      '.opppPPhahpPPPPPpppppppppppkrp',
      '.oppppPphhPPpppppPPpppppppppPp',
      '..oppppPPPPPPPPsPPPPsPPPsPPPsP',
      '..oppppPPPPPPkkskkrkskkrskkrsk',
      '...oppppPPPPPPPkkkkkkkkkkkkkk.',
      '...oopppPPPPPPPPPsPPsPPPsPPP..',
      '....oopphhPPPPPPPPPPPPPPPPP...',
      '.....oopphaPPPPPPPPPPPPP......',
      '......ooppppPPPP..............',
      '.......oppppPPP...............',
      '........opppPPP...............',
      '........opppPPP...............',
    ],
    shout: {
      11: '..oppppPPPPPPPksPPPPsPPPsPPPsP',
      12: '..oppppPPPPPkrrsrrrrsrrrsrrrsk',
      13: '...opppPPPPPkaaaarrrarrrrrrrk.',
      14: '...oopppPPPPkaaaaaarraarrrrk..',
      15: '....oopphhPPPkraaaaarrrrsrk...',
      16: '.....oopphaPPPkrsrrrsrrssPk...',
      17: '......oopppPPPPkkskksksPPP....',
      18: '.......oopppPPPPPPPPPPPP......',
      19: '........oppppPPPPPPPP.........',
    },
    hurt: { 6: '.oqpppppPppkkkkkkkkPpqqqqqqqqo', 7: 'ooqpppPPpppPPPkkkPPpppppqqqqqq', 8: 'oopppPPphpppPPPPPPppppppppqkkp' },
  },
  colors: [
    { skin: '#ead9b2', hair: '#86301f', primary: '#b04430', secondary: '#403748', accent: '#ff9a34', metal: '#7f8aa0', boot: '#4a2030', glow: '#ffb45a' },
    { skin: '#e6e2cc', hair: '#2f7f94', primary: '#2f9270', secondary: '#27343f', accent: '#a6ecff', metal: '#b8703e', boot: '#1f4a5a', glow: '#bff2ff' },
  ],
  poses: {
    stand: { hip: [-3, 0], lean: 24, tilt: -6, footN: [-15, 0], footF: [9, 0], handN: [-3, 17], handF: [18, 7], wind: [8, -4] },
    crouch: { ...LOW },
    jump_up: { hip: [-2, 1], lean: 16, tilt: -14, footN: [-12, 2], footF: [6, 8], handN: [-8, 14], handF: [15, 2], prop: 'wings', wind: [5, -12] },
    jump_top: { hip: [-2, 1], lean: 24, tilt: -8, footN: [-13, 8], footF: [8, 12], handN: [-4, 14], handF: [17, 4], prop: 'wings', wind: [8, 0] },
    jump_fall: { hip: [-2, 1], lean: 14, tilt: 0, footN: [-13, 4], footF: [6, 7], handN: [-14, 2], handF: [16, -5], prop: 'wings', wind: [5, 11] },
    dash: { hip: [2, 4], lean: 46, tilt: -20, head: [5, 3], footN: [-19, 4], footF: [10, 0], handN: [-6, 14], handF: [15, 12], wind: [15, 3] },
    backdash: { hip: [-5, 2], lean: 6, tilt: 2, footN: [-13, 1], footF: [12, 4], handN: [4, 13], handF: [17, 0], wind: [-4, 2] },
    // Behind her arms, with the head low
    block: { hip: [-6, 3], lean: 14, tilt: 12, head: [-6, 6], footN: [-17, 0], footF: [8, 0], handN: [14, 1], handF: [18, -6] },
    block_low: { ...LOW, lean: 20, tilt: 10, head: [-5, 5], handN: [14, 1], handF: [18, -5] },
    parry: { hip: [-1, 2], lean: 20, tilt: -14, footN: [-16, 0], footF: [12, 0], handN: [2, 14], handF: [21, -6], face: 'shout', wind: [12, 2] },

    light_a: { hip: [-3, 1], lean: 14, tilt: -2, footN: [-15, 0], footF: [9, 0], handN: [-6, 14], handF: [9, 2] },
    light_c: { hip: [3, 2], lean: 32, tilt: -14, footN: [-14, 0], footF: [15, 0], handN: [-7, 15], handF: [22, 0], wind: [12, -2], arcs: [{ at: [18, 38], r: 18, from: 100, to: -40, thick: 5 }] },
    light2_c: { hip: [4, 3], lean: 38, tilt: -18, footN: [-15, 0], footF: [16, 0], handN: [21, 5], handF: [8, 11], face: 'shout', wind: [12, -1], arcs: [{ at: [18, 34], r: 20, from: -60, to: 86, thick: 6 }] },
    low_a: { ...LOW, handF: [9, 11] },
    low_c: { ...LOW, hip: [1, 10], lean: 46, tilt: -22, handF: [21, 13], wind: [10, 4], arcs: [{ at: [12, 9], r: 27, from: 200, to: 350, thick: 6, flat: 0.3 }] },
    // Both arms fall like a rock face
    heavy_a: { hip: [-7, 3], lean: -4, tilt: -10, head: [-4, 0], footN: [-16, 0], footF: [8, 0], handN: [-13, -13], handF: [4, -18], face: 'shout', wind: [4, -6] },
    heavy_c: { hip: [6, 6], lean: 46, tilt: -18, footN: [-16, 0], footF: [19, 0], handN: [20, 11], handF: [22, 5], face: 'shout', wind: [15, 0], arcs: [{ at: [12, 32], r: 34, from: 140, to: -46, thick: 11 }] },
    // The tail comes around with her
    sweep_a: { ...LOW, hip: [-6, 9], lean: 12, handN: [-12, 12], handF: [9, 10] },
    sweep_c: { ...LOW, hip: [2, 11], lean: 52, tilt: -26, handN: [20, 13], handF: [0, 12], face: 'shout', wind: [9, 9], arcs: [{ at: [4, 6], r: 46, from: 200, to: 350, thick: 9, flat: 0.24 }] },
    air_light_c: { hip: [0, 1], lean: 34, tilt: -16, footN: [-13, 8], footF: [5, 11], handN: [-4, 14], handF: [21, 6], prop: 'wings', wind: [7, 6] },
    air_heavy_a: { hip: [-2, 1], lean: 8, tilt: -12, footN: [-12, 8], footF: [6, 12], handN: [-12, -12], handF: [6, -16], face: 'shout', prop: 'wings', wind: [4, 6] },
    air_heavy_c: { hip: [2, 0], lean: 50, tilt: -16, footN: [-15, 10], footF: [2, 12], handN: [17, 14], handF: [21, 7], face: 'shout', prop: 'wings', wind: [8, 10], arcs: [{ at: [10, 26], r: 33, from: 120, to: -60, thick: 10 }] },

    // Ember Fangs: the neck goes back like a bow, and bites twice
    special_a: { hip: [-7, 5], lean: 16, tilt: 4, head: [-9, 2], footN: [-17, 0], footF: [7, 0], handN: [-9, 14], handF: [14, 9], face: 'shout', wind: [3, -6] },
    special_c: { hip: [6, 5], lean: 44, tilt: -16, head: [10, 6], footN: [-19, 0], footF: [18, 0], handN: [-10, 12], handF: [10, 16], face: 'shout', wind: [16, 1] },
    special_d: { hip: [8, 3], lean: 40, tilt: -36, head: [11, -2], footN: [-17, 0], footF: [18, 0], handN: [-12, 8], handF: [13, 13], wind: [15, -4], arcs: [{ at: [34, 40], r: 24, from: -80, to: 86, thick: 7 }] },
    // Nest Fire: both hands on the rock, and the rock answers
    skill_a: { hip: [-6, 2], lean: -2, tilt: -22, head: [-5, 1], footN: [-16, 0], footF: [9, 0], handN: [-12, -12], handF: [9, -17], face: 'shout', prop: 'wings', wind: [4, -12] },
    skill_c: { hip: [2, 10], lean: 54, tilt: -18, footN: [-18, 0], footF: [13, 0], handN: [15, 17], handF: [21, 12], face: 'shout', prop: 'wings', wind: [6, -14] },
    skill_d: { hip: [1, 7], lean: 44, tilt: -14, footN: [-17, 0], footF: [12, 0], handN: [10, 18], handF: [20, 12], wind: [6, -8] },
    // Broken Wing: up with the good one, down over the other
    sky_a: { hip: [-2, 1], lean: 4, tilt: -20, footN: [-10, 9], footF: [6, 13], handN: [-14, -6], handF: [13, -12], face: 'shout', prop: 'wings', wind: [4, -12] },
    sky_c: { hip: [2, -2], lean: 64, tilt: -26, footN: [-20, 13], footF: [-10, 18], handN: [6, 17], handF: [20, 11], face: 'shout', wind: [8, 13], arcs: [{ at: [16, 22], r: 32, from: 120, to: -70, thick: 11 }] },
    sky_d: { hip: [2, -2], lean: 58, tilt: -22, footN: [-18, 11], footF: [-9, 17], handN: [2, 18], handF: [19, 12], face: 'shout', wind: [10, 10], arcs: [{ at: [14, 24], r: 32, from: 130, to: -64, thick: 11 }] },

    power_a: { hip: [-4, 8], lean: 40, tilt: 18, head: [-5, 6], footN: [-17, 0], footF: [12, 0], handN: [3, 17], handF: [15, 13], wind: [3, -10] },
    power_b: { hip: [-4, 1], lean: -4, tilt: -34, head: [-2, -1], footN: [-16, 0], footF: [12, 0], handN: [-19, 5], handF: [20, 0], face: 'shout', prop: 'wings', wind: [2, -16] },
    // The Mountain Wakes: one hand, the other, and then all of her
    super_a: { hip: [-5, 6], lean: 30, tilt: 8, head: [-7, 3], footN: [-18, 0], footF: [11, 0], handN: [-14, 10], handF: [15, 11], face: 'shout', prop: 'wings', wind: [3, -14] },
    super_b: { hip: [7, 5], lean: 44, tilt: -20, footN: [-19, 1], footF: [19, 0], handN: [21, 9], handF: [-4, 6], face: 'shout', wind: [16, 0], arcs: [{ at: [12, 32], r: 38, from: 150, to: -48, thick: 11 }] },
    super_c: { hip: [6, 2], lean: 26, tilt: -20, head: [5, 0], footN: [-17, 0], footF: [17, 0], handN: [-10, 10], handF: [20, -10], face: 'shout', wind: [14, 6], arcs: [{ at: [12, 28], r: 38, from: -64, to: 96, thick: 11 }] },
    super_d: { hip: [7, 8], lean: 52, tilt: -24, head: [4, 3], footN: [-20, 0], footF: [20, 0], handN: [19, 15], handF: [22, 8], face: 'shout', prop: 'wings', wind: [16, -6], arcs: [{ at: [8, 30], r: 47, from: 190, to: -50, thick: 17 }] },

    throw_a: { hip: [3, 3], lean: 34, tilt: -14, footN: [-15, 0], footF: [16, 0], handN: [20, 4], handF: [22, 0], face: 'shout' },
    throw_b: { hip: [-3, 3], lean: 0, tilt: -20, footN: [-16, 0], footF: [12, 0], handN: [10, -18], handF: [17, -14], face: 'shout', wind: [4, -4] },
    throw_c: { hip: [5, 6], lean: 48, tilt: -14, footN: [-16, 0], footF: [18, 0], handN: [20, 13], handF: [21, 8], face: 'shout', wind: [12, 4] },

    hit_a: { hip: [-7, 2], lean: 0, tilt: -20, head: [-6, 2], footN: [-16, 0], footF: [8, 0], handN: [-10, 10], handF: [16, -2], face: 'hurt', wind: [-8, -2] },
    hit_b: { hip: [-8, 5], lean: 40, tilt: 18, head: [-6, 8], footN: [-18, 0], footF: [7, 0], handN: [6, 18], handF: [15, 13], face: 'hurt', wind: [-9, 4] },
    hit_low: { ...LOW, lean: 10, tilt: -14, head: [-5, 3], handN: [-10, 12], handF: [14, 2], face: 'hurt' },
    stagger: { hip: [-7, 2], lean: -8, tilt: -16, head: [-7, 3], footN: [-18, 0], footF: [8, 2], handN: [-18, 0], handF: [12, -14], face: 'hurt', wind: [-6, 3] },
    air_a: { hip: [-2, 2], spin: -42, lean: 6, head: [-6, 0], footN: [0, -4], footF: [14, 2], handN: [4, -4], handF: [16, -8], face: 'hurt', wind: [-4, -6] },
    air_b: { hip: [-2, 6], spin: -78, lean: 0, tilt: 34, head: [-12, -9], footN: [2, -7], footF: [10, -3], handN: [6, -10], handF: [14, -10], face: 'hurt', wind: [0, -8] },
    down: { hip: [2, 8.5], spin: -90, lean: 0, tilt: 66, head: [-16, -17], footN: [-6, -6], footF: [7, -1], handN: [-9, 8], handF: [9, 14], face: 'hurt', wind: [2, 4] },
    getup_a: { ...LOW, hip: [-4, 11], lean: 50, tilt: -12, head: [0, 5], handN: [10, 19], handF: [18, 15] },

    // She looks at the shell, and then she lets the mountain know
    win_a: { hip: [-3, 2], lean: 20, tilt: 34, head: [-10, 11], footN: [-14, 0], footF: [10, 0], handN: [-6, 16], handF: [8, 15], wind: [7, -6] },
    win_b: { hip: [-4, 1], lean: 0, tilt: -44, head: [-1, 0], footN: [-15, 0], footF: [11, 0], handN: [-18, 9], handF: [19, 5], face: 'shout', prop: 'wings', wind: [8, -10] },
  },
  phases: [
    [
      { colors: { hair: '#ff7a1e', primary: '#b8341f', secondary: '#3a2a38', accent: '#ffd85a', boot: '#8f2418', metal: '#8f8a94' }, aura: ['#ff5a1c', '#ffc23f'], line: '#5a0d10' },
      { colors: { hair: '#4fc3e8', primary: '#1f9a72', secondary: '#1f2c3a', accent: '#d8f8ff', boot: '#1f6f8f', metal: '#c87a40' }, aura: ['#3fb8e8', '#c8f6ff'], line: '#0a3040' },
    ],
    [
      { colors: { hair: '#ffb02e', primary: '#96202e', secondary: '#33203a', accent: '#fff3b0', boot: '#ff5a1c', metal: '#c89048' }, aura: ['#e0301c', '#ffb02e'], line: '#ff4a14' },
      { colors: { hair: '#8fe6ff', primary: '#127a6a', secondary: '#152438', accent: '#ffffff', boot: '#2fa8e0', metal: '#d8874a' }, aura: ['#1f8fd8', '#a8f0ff'], line: '#1fa0f0' },
    ],
    [
      { colors: { hair: '#fff6d0', primary: '#ffb648', secondary: '#d8481c', accent: '#ffffff', boot: '#ffe07a', metal: '#fff0b8' }, aura: ['#ffd23f', '#ffffff'], line: '#ff3d0c' },
      { colors: { hair: '#f0fdff', primary: '#8ff0dc', secondary: '#1f8fb8', accent: '#ffffff', boot: '#c8f8ff', metal: '#ffd8a8' }, aura: ['#6fe6ff', '#ffffff'], line: '#0f6fe0' },
    ],
  ],
  tones: ['#ffffff', '#ffe27a', '#ff8a1f', '#d8341c', '#3a1020'],
  crest,
  ultra,
  fx: { ember: jaws, bite, nest, rake, dive },
  shots: { ember },
  special: [[8, 'special_a'], [14, 'special_c'], [23, 'special_d'], [99, 'special_e']],
  skill: [[8, 'skill_a'], [28, 'skill_c'], [99, 'skill_e']],
};
