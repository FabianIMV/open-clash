// ============================================================================
// The two fusions of Rumbo.
//
// Prism Pangolin (inverse first): the lost pangolin, and every scale is now a
// pane of colored glass with another world behind it. The explorer left it his
// goggles, his scarf, and a drill of light where the tail ends.
//
// Armored Explorer (awakened first): the explorer, who wears the pangolin: its
// head for a helmet, its scales for a cape that drags like a tail, its claws
// over the gloves. In the backpack there is a door, and it is open.
// ============================================================================

import { clamp, TAU, wrap, type FusionArt, type FxArt, type Tones } from '../art';
import { along, dark, lerp, RAD, type Colors, type Kit } from '../kit';
import { hash2, hex, mix, type PixelCanvas, type RGBA } from '../pixels';
import { ramp, RigPainter, type Bones, type FullPose, type Pose, type Pt, type Ramp } from '../rig';

const WHITE = hex('#ffffff');
const flat = (c: RGBA): Ramp => [c, c, c];
const angle = (a: Pt, b: Pt): number => Math.atan2(-(b[1] - a[1]), b[0] - a[0]) / RAD;

/** A point of the bend between three, and where it goes. */
function bend(a: Pt, b: Pt, c: Pt, t: number): [Pt, number] {
  const [p, q] = [lerp(a, b, t), lerp(b, c, t)];
  return [lerp(p, q, t), angle(p, q)];
}

/** A scale from its root to its point. `ink` gets how far along (0 to 1), how far to a side (-1 to 1), the pixels to the rim, and whether it is lit. */
function scale(p: RigPainter, at: Pt, deg: number, long: number, half: number, z: number, ink: (a: number, s: number, rim: number, lit: number) => RGBA): void {
  const [ux, uy] = [Math.cos(deg * RAD), -Math.sin(deg * RAD)];
  const [ex, ey] = [ux * long * z, uy * long * z];
  const [mx, my] = [(Math.abs(uy) * half + 1) * z, (Math.abs(ux) * half + 1) * z];
  const [left, right] = [at[0] + Math.min(0, ex) - mx, at[0] + Math.max(0, ex) + mx];
  const y1 = at[1] + Math.max(0, ey) + my;
  const top = ux * -0.9 - uy * 0.4;
  const side = (half * z) / Math.max(0.01, Math.abs(uy));
  for (let y = Math.floor(at[1] + Math.min(0, ey) - my); y <= y1; y++) {
    const dy = y - at[1];
    // Only where the row crosses it: there are many scales
    const mid = at[0] + (dy * ux) / (uy || 0.01);
    for (let x = Math.floor(Math.max(left, mid - side)), x1 = Math.min(right, mid + side + 1); x <= x1; x++) {
      const dx = x - at[0];
      const a = (dx * ux + dy * uy) / (long * z);
      if (a < 0 || a > 1) continue;
      const s = (dy * ux - dx * uy) / (half * z);
      const wide = a < 0.42 ? 0.66 + a * 0.81 : 1 - Math.pow((a - 0.42) / 0.58, 1.15);
      if (Math.abs(s) > wide) continue;
      p.px(x, y, ink(a, s, (wide - Math.abs(s)) * half, s * top));
    }
  }
  p.end();
}

// ----------------------------------------------------------- Prism Pangolin

/** A pane: the glass, and which world is behind it. */
interface Pane {
  c: Ramp;
  world: number;
}

/** A window: a sky with something in it, hills below, and the light that slides over the glass. */
function pane(p: RigPainter, at: Pt, deg: number, long: number, half: number, z: number, { c, world }: Pane, glint = 0.3): void {
  const big = half > 7;
  scale(p, at, deg, long, half, z, (a, s, rim, lit) => {
    if (rim < (big ? 1.6 : 0.8)) return lit > 0 ? WHITE : c[0];
    const k = s * half;
    if (Math.abs(k - (a - glint) * long * 0.7) < (big ? 1.7 : 0.7) && a < 0.66) return c[2];
    if (a > 0.6 + Math.sin(s * 4 + world * 2) * 0.1) return big && a < 0.67 + Math.sin(s * 4 + world * 2) * 0.1 ? mix(c[0], c[1], 0.5) : c[0];
    const moon = Math.hypot((a - 0.34) * long, k - (world % 2 ? 0.3 : -0.3) * half);
    if (moon < half * 0.27) return world % 3 === 1 && moon < half * 0.13 ? c[1] : WHITE;
    if (big && hash2(Math.floor(k), Math.floor(a * long), world) > 0.965) return WHITE;
    return a < 0.18 ? c[2] : c[1];
  });
}

/** Mixed colors of glass lose their light: gives it back. */
function vivid(c: RGBA): RGBA {
  const m = (c[0] + c[1] + c[2]) / 3;
  return [0, 1, 2].map((i) => clamp(Math.round(m + (c[i] - m) * 1.7 + 8), 0, 255)).concat(255) as RGBA;
}

function glassOf(hair: string, primary: string, accent: string, night: string): Pane[] {
  const [a, b, c, n] = [hair, primary, accent, night].map((h) => hex(h));
  const deep = (g: RGBA): Ramp => [mix(g, n, 0.58), g, mix(g, WHITE, 0.5)];
  // In the order of a rainbow, from the drill of the tail to the crown
  return [c, vivid(mix(b, c, 0.45)), b, vivid(mix(a, b, 0.35)), vivid(mix(a, b, 0.7)), a].map((g, world) => ({ c: deep(g), world }));
}

const shaded = (g: Pane): Pane => ({ ...g, c: dark(g.c) });

/** Long nails of clear glass. */
function nails(p: RigPainter, hand: Pt, deg: number, z: number, long: number, r: number, c: Ramp): void {
  for (const k of [-36, 38, 3]) {
    const root = along(hand, deg + k, Math.max(2, r * 1.5) * z);
    const mid = along(root, deg + k * 0.8 + 8, long * 0.5 * z);
    p.limb(root, mid, r * z, r * 0.8 * z, c);
    p.limb(mid, along(mid, deg + k * 0.8 - 36, long * 0.55 * z), r * 0.8 * z, 0.4 * z, c);
    p.end();
  }
}

/** A cone with grooves that turns. */
function drill(p: RigPainter, at: Pt, deg: number, long: number, r: number, z: number, turn: number, colors: RGBA[], rim: RGBA): void {
  const [ux, uy] = [Math.cos(deg * RAD), -Math.sin(deg * RAD)];
  const m = (long + r) * z;
  for (let y = Math.floor(at[1] - m); y <= at[1] + m; y++) {
    for (let x = Math.floor(at[0] - m); x <= at[0] + m; x++) {
      const [dx, dy] = [(x - at[0]) / z, (y - at[1]) / z];
      const a = dx * ux + dy * uy;
      if (a < 0 || a > long) continue;
      const s = dy * ux - dx * uy;
      const w = r * (1 - a / long) + 0.6;
      if (Math.abs(s) > w) continue;
      const g = wrap(a + s * 0.5 - turn * r, r);
      p.px(x, y, g < r * 0.24 ? rim : colors[Math.floor(wrap((a + s * 0.5 - turn * r) / r, colors.length))]);
    }
  }
  p.end();
}

/** Thick, up in the air, and it ends in a drill of light. */
function glassTail(p: RigPainter, b: Bones, pose: FullPose, phase: number, glass: Pane[], open: boolean, night: RGBA): void {
  const z = b.zoom;
  const from = along(b.hip, b.turn(188), 3 * z);
  const low = b.ground[1] - 6 * z;
  const mid = along(from, b.turn(188), (17 + pose.wind[0] * 0.25) * z);
  const knee: Pt = [mid[0], Math.min(mid[1] + (12 - pose.wind[1]) * z, low)];
  const lift = (open ? 34 : 19) + pose.wind[1] * 0.7 + Math.sin(phase) * 1.5;
  const tip: Pt = [Math.max(knee[0] - (open ? 2 : 9) * z, 13 * z), Math.min(knee[1] - lift * z, low - 5 * z)];
  const [end, deg] = bend(from, knee, tip, 0.94);
  drill(p, end, deg - 6, 14, 5, z, phase / TAU, glass.map((g) => g.c[1]), WHITE);
  for (let i = 5; i >= 0; i--) {
    const [at, way] = bend(from, knee, tip, i / 6.4);
    const r = 8.4 - i * 0.95;
    p.ball(at, r * 0.9 * z, flat(night));
    for (const side of [-0.7, 0.62]) pane(p, along(at, way - 90, r * side * z), way - side * 26, 11.5 - i * 0.5, r * 0.52 + 1, z, glass[[3, 3, 2, 2, 1, 0][i] + (side < 0 && i % 2 ? 1 : 0)], 0.2 + (i % 3) * 0.2);
  }
}

/** Five tall panes against the sky. They open like a fan when it lets the light out. */
function glassCrest(p: RigPainter, b: Bones, pose: FullPose, glass: Pane[], phase: number, open: boolean): void {
  const z = b.zoom;
  const axis = angle(b.hip, b.neck);
  for (let i = 0; i < 5; i++) {
    const at = along(lerp(b.hip, b.neck, -0.05 + i * 0.24), axis + 90, 9 * z);
    const deg = open ? 196 - i * 29 + pose.spin * -1 : axis + 150 - i * 9 + Math.sin(phase + i) * 2;
    pane(p, open ? along(lerp(b.hip, b.neck, 0.5), deg, 9 * z) : at, deg, (open ? 25 : 18) + (i === 2 ? 3 : i % 4 ? 1 : -2), open ? 6 : 4.6, z, glass[i + 1], wrap(phase / TAU + i * 0.2, 1) * 0.6);
  }
}

/** The dome of its back, each row over the one behind it. */
function glassBack(p: RigPainter, b: Bones, glass: Pane[]): void {
  const z = b.zoom;
  const axis = angle(b.hip, b.neck);
  for (let i = 0; i < 3; i++) {
    const mid = lerp(b.hip, b.neck, i * 0.42);
    const r = [9, 11, 9][i];
    for (const side of i % 2 ? [-0.2, 0.66] : [0.06, 0.78]) pane(p, along(mid, axis + 90, r * side * z), axis + 178 - side * 34, 14.5, 5.8, z, glass[i + (side > 0.5 ? 3 : 2)], 0.15 + i * 0.16);
  }
}

function glassLeg(p: RigPainter, hip: Pt, knee: Pt, foot: Pt, z: number, fur: Ramp, g: Pane, nail: Ramp): void {
  p.limb(hip, knee, 6 * z, 4.8 * z, fur);
  p.limb(knee, [foot[0] - z, foot[1] - z], 4.6 * z, 3.5 * z, fur);
  p.end();
  p.limb([foot[0] - 2 * z, foot[1] - 0.6 * z], [foot[0] + 3.4 * z, foot[1] - 0.2 * z], 2.9 * z, 2.6 * z, fur);
  p.end();
  for (const k of [0, 1, 2]) p.limb([foot[0] + (1.6 + k * 2) * z, foot[1] + 0.6 * z], [foot[0] + (3.8 + k * 2) * z, foot[1] + 1.8 * z], 1.1 * z, 0.6 * z, nail);
  p.end();
  pane(p, lerp(hip, knee, 0), angle(hip, knee), 11, 5.4, z, g);
}

function glassArm(p: RigPainter, shoulder: Pt, elbow: Pt, hand: Pt, z: number, fur: Ramp, g: Pane[], nail: Ramp): void {
  p.limb(shoulder, elbow, 4.8 * z, 4 * z, fur);
  p.limb(elbow, hand, 4 * z, 3.8 * z, fur);
  p.end();
  p.ball(hand, 4 * z, fur);
  p.end();
  const deg = angle(elbow, hand);
  nails(p, hand, deg, z, 14, 2, nail);
  pane(p, along(elbow, deg, -1 * z), deg, 9, 4.2, z, g[1]);
  pane(p, along(shoulder, 90, 3 * z), angle(shoulder, elbow), 12, 5.6, z, g[0]);
}

/** Rolled up: a wheel of glass with teeth, and the goggles in the hub. */
function glassWheel(p: RigPainter, at: Pt, z: number, turn: number, glass: Pane[], hub: RGBA, night: RGBA, r = 1): void {
  p.ball(at, 13 * r * z, flat(night));
  for (let i = 0; i < 12; i++) {
    const a = turn + i * 30;
    pane(p, along(at, a, 10.5 * r * z), a + 62, 13 * r, 4.6 * r, z, glass[Math.floor(i / 2)], 0.2);
  }
  for (let i = 0; i < 6; i++) pane(p, along(at, turn + i * 60 + 20, 5 * r * z), turn + i * 60 + 88, 11 * r, 4.8 * r, z, glass[wrap(i + 3, 6)], 0.4);
  p.ball(at, 4.6 * r * z, flat(night));
  p.end();
  p.ball(at, 2.7 * r * z, flat(hub));
  p.ball([at[0] + 0.8 * z, at[1] - 0.8 * z], 1 * r * z, flat(WHITE));
  p.end();
}

function prismKit(c: Colors, lead: Kit): Kit {
  const fur = ramp(c.secondary, 0.5, 0.26);
  const nail: Ramp = [hex(c.hair), hex(c.metal), WHITE];
  const night = hex(c.boot);
  const glass = glassOf(c.hair, c.primary, c.accent, c.boot);
  const far = glass.map(shaded);
  const shut = (pose: FullPose) => pose.prop === 'ball';
  return {
    ...lead,
    trunk: (u) => (Math.floor(u * 7) % 2 ? fur : [fur[0], fur[0], fur[1]]),
    behind: (p, b, pose, ph) => {
      if (shut(pose)) return;
      const open = pose.prop === 'open';
      glassTail(p, b, pose, ph, glass, open, night);
      if (open) glassCrest(p, b, pose, glass, ph, true);
      glassArm(p, lerp(b.shoulderF, b.hip, 0.2), b.elbowF, b.handF, b.zoom, dark(fur), [far[4], far[5]], dark(nail));
      glassLeg(p, b.hipF, b.kneeF, b.footF, b.zoom, dark(fur), far[1], dark(nail));
    },
    over: (p, b, pose, ph) => {
      if (shut(pose)) return;
      const z = b.zoom;
      glassLeg(p, b.hipN, b.kneeN, b.footN, z, fur, glass[1], nail);
      if (pose.prop !== 'open') glassCrest(p, b, pose, glass, ph, false);
      glassBack(p, b, glass);
      // Three shards for a crown, behind the brow
      const a = 90 - (pose.spin + pose.tilt + pose.lean * 0.35);
      const nape: Pt = along(along([b.neck[0] + 8 * z, b.neck[1]], a, 10 * z), a + 90, 0);
      for (const [k, deg, long] of [[2, 62, 13], [1, 42, 15], [0, 18, 12]]) pane(p, along(nape, a - 90, (2 - k * 3.4) * z), a + deg, long, 3.6, z, glass[5 - k * 2], 0.5);
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      if (shut(pose)) {
        p.ribbon(along(b.hip, b.turn(120), 12 * z), pose.wind, z, 24, 2.6, ramp(c.metal), pose.spin);
        p.end();
        glassWheel(p, b.hip, z, b.turn(0), glass, hex(c.glow), night);
        return;
      }
      glassArm(p, lerp(b.shoulderN, b.hip, 0.3), b.elbowN, b.handN, z, fur, [glass[5], glass[0]], nail);
    },
  };
}

/** Rolled up, with the head inside. */
function rolled(hip: Pt, spin: number, more: Pose = {}): Pose {
  const [cos, sin] = [Math.cos(spin * RAD), Math.sin(spin * RAD)];
  return { hip, spin, lean: 0, tilt: -spin, head: [-11 * cos + 5 * sin, 17 + 5 * cos + 11 * sin], handN: [0, 8], handF: [2, 8], footN: [-3, 12], footF: [3, 12], prop: 'ball', wind: [12, 2], ...more };
}

const [CYAN, PINK, GOLD] = ['#38d0f0', '#ff4fa0', '#ffd23f'];

// --------------------------------------------------------------- the effects

/** An effect made with the brushes of the body, once for each frame. */
function drawn(frames: number, w: number, h: number, line: RGBA, draw: (p: RigPainter, n: number) => void, standing = false): FxArt {
  const made: PixelCanvas[] = [];
  return {
    frames, w, h, standing,
    at: (n, x, y) => {
      if (!made[n]) {
        // Two pixels of margin, so that the outline never reaches the edge
        const p = new RigPainter(w, h);
        draw(p, n);
        p.end();
        for (let i = 0; i < Math.max(w, h); i++) for (const [a, b] of [[i, 1], [1, i], [w - 2, i]]) p.out.clear(a, b);
        if (!standing) for (let i = 0; i < w; i++) p.out.clear(i, h - 2);
        p.out.outline(line);
        made[n] = p.out;
      }
      const [px, py] = [Math.floor(x + w / 2), Math.floor(y + h / 2)];
      return made[n].alpha(px, py) ? made[n].get(px, py) : null;
    },
  };
}

/** A closed curve that goes through some points. */
function curve(pts: Pt[]): Pt[] {
  const n = pts.length;
  return pts.flatMap((b, i) => {
    const [a, c, d] = [pts[wrap(i - 1, n)], pts[(i + 1) % n], pts[(i + 2) % n]];
    const at = (t: number, k: 0 | 1) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
    return [0, 0.17, 0.34, 0.5, 0.67, 0.84].map((t): Pt => [at(t, 0), at(t, 1)]);
  });
}

/** Fills a curve, column by column, with the light on top: `tones` are [how far down, color]. */
function mass(p: RigPainter, pts: Pt[], tones: Array<[number, RGBA]>): void {
  const c = curve(pts);
  const [x0, x1] = [Math.min(...c.map((q) => q[0])), Math.max(...c.map((q) => q[0]))];
  for (let x = Math.ceil(x0); x <= x1; x++) {
    const ys: number[] = [];
    c.forEach((a, i) => {
      const b = c[(i + 1) % c.length];
      if (a[0] <= x !== b[0] <= x) ys.push(a[1] + ((x - a[0]) * (b[1] - a[1])) / (b[0] - a[0]));
    });
    ys.sort((a, b) => a - b);
    for (let k = 0; k + 1 < ys.length; k += 2) {
      for (let y = Math.round(ys[k]); y <= ys[k + 1]; y++) {
        const t = (y - ys[k]) / Math.max(1, ys[k + 1] - ys[k]);
        p.px(x, y, (tones.find(([to]) => t <= to) ?? tones[tones.length - 1])[1]);
      }
    }
  }
  p.end();
}

/** Where a huge figure ends below: in blocks of light that come loose. */
function ragged(p: RigPainter, from: number, n: number, light: RGBA[]): void {
  p.end();
  for (let x = 0; x < p.w; x++) {
    // Big steps, like the edge of something that is still being drawn
    const k = Math.floor(x / 4);
    const end = Math.floor(from + hash2(k, 7, 3) * 9 + (hash2(k, n, 8) > 0.6 ? 4 : 0));
    for (let y = end - 3; y < p.h; y++) {
      if (!p.out.alpha(x, y)) continue;
      const loose = y > end && y < end + 9 && Math.floor((y - end) / 2) % 3 === 1 + (k + n) % 2 && x % 4 < 3;
      if (loose) p.out.set(x, y, light[1]);
      else if (y > end) p.out.clear(x, y);
      else p.out.set(x, y, light[y > end - 2 ? 0 : 1]);
    }
  }
}

const TONES1: Tones = ['#ffffff', '#b8fff4', CYAN, PINK, '#1c1250'];
const NIGHT = hex(TONES1[4]);
const GLASS = glassOf(CYAN, PINK, GOLD, '#1a1048');
const hue = (i: number): RGBA => GLASS[wrap(i, 6)].c[1];
const ICE: Ramp = [hex(CYAN), hex('#dffcff'), WHITE];

/** A window that breaks: panes along the cut, and then only pieces of them. */
const glassEdge = drawn(5, 64, 64, NIGHT, (p, n) => {
  const count = [4, 7, 7, 7, 7][n];
  // From above to below, bigger in the middle
  const size = [0.7, 1, 1, 0.66, 0.4][n];
  for (let i = 0; i < count; i++) {
    const a = 74 - i * 22.5;
    const off = n > 1 ? (n - 1) * (1.2 + hash2(i, 3, 5) * 2) : 0;
    const at = along([18, 32], a, 24 + off);
    pane(p, [at[0], at[1] + (n > 2 ? n - 2 : 0)], a - 78 - (n > 2 ? hash2(i, n, 2) * 80 : 0), 19 * size * (1 - Math.abs(i - 3) * 0.12), 6.6 * size, 1, GLASS[wrap(5 - i, 6)], 0.1 + n * 0.12);
  }
  // The cut itself, white and thin
  if (n < 3) for (let a = 88; a > (n ? -80 : 6); a -= 2) p.ball(along([18, 32], a, 20.5 + n), [1.4, 1.7, 0.7][n] * Math.cos((a * RAD) / 1.15), flat(WHITE));
  p.end();
  for (let i = 0; i < 5 && n > 0; i++) p.ball(along([18, 32], 60 - i * 29, 14 + n * 2 + (i % 2) * 4), n > 3 ? 0.6 : 1.1, flat(hue(i + n)));
});

/** Its twin, rolled up, comes down a rainbow and rolls over the rival. */
const rainbowWheel = drawn(5, 56, 74, NIGHT, (p, n) => {
  const y = [20, 34, 51, 51, 52][n];
  const r = [0.62, 0.9, 1, 1, 0.8][n];
  const x = [20, 24, 29, 31, 32][n];
  // The way it came: five stripes that bend
  for (let i = 0; i < 6; i++) {
    const top = [4, 4, 5, 22, 44][n] + i * (n > 2 ? 2 : 0.6);
    for (let v = top; v < y; v += 0.7) {
      const t = (y - v) / 50;
      p.ball([x - 9 + i * 3.4 - t * t * 13, v], n > 2 ? 1.3 : 2, flat(hue(i)));
    }
  }
  p.end();
  if (n < 4) glassWheel(p, [x, y], 1, -n * 52, GLASS, hex('#8ffff0'), NIGHT, r);
  // The blow: it opens the floor in light
  if (n === 2 || n === 3) {
    for (let i = 0; i < 6; i++) {
      const deg = [168, 150, 128, 50, 30, 10][i];
      const at = along([x, 70], deg, 14 + n);
      p.limb(at, along(at, deg, (n === 2 ? 9 : 6) - (i % 2) * 2), 1.7, 0.4, flat(i % 2 ? WHITE : hue(i)));
    }
    p.end();
  }
  if (n === 4) for (let i = 0; i < 8; i++) pane(p, along([x - 3, 50], i * 45 + 10, 11 + (i % 3) * 3), i * 77, 10, 3.6, 1, GLASS[i % 6]);
}, true);

/** A scale that is a door, and flies with it open. */
const doorScale = drawn(4, 42, 28, NIGHT, (p, n) => {
  for (const [y, k] of [[8.5, 0], [12, 1], [16, 2], [19.5, 3]]) p.limb([17, y], [3 + ((n + k * 3) % 4) * 1.8, y + (y - 14) * 0.2], 1.8, 1, flat(hue([0, 1, 5, 4][k])));
  p.end();
  pane(p, [14, 14], 0, 25, 10.4, 1, GLASS[4], 0.1 + n * 0.14);
  // The leaf turns on its hinges, and lets the other side out
  const open = [2, 5, 8, 5][n];
  for (let y = 9; y <= 19; y++) for (let x = 18; x <= 27; x++) p.px(x, y, y === 9 || x === 18 || x === 27 ? NIGHT : x < 19 + open ? (y > 15 ? hue(0) : WHITE) : hue(2));
  p.px(25, 14, WHITE);
});

/** The wheel falls wrapped in all its colors. The tip goes first. */
const rainbowComet = drawn(3, 60, 86, NIGHT, (p, n) => {
  for (let y = 2; y < 83; y++) {
    const v = y / 83;
    const wave = Math.sin(y * 0.22 + (n * TAU) / 3) * (1 - v) * 2.2;
    const w = v < 0.62 ? 25.5 - (0.62 - v) * 9 : 25.5 * Math.pow(1 - (v - 0.62) / 0.38, 0.62);
    const hole = v < 0.42 ? 13.5 : 13.5 * Math.sqrt(Math.max(0, 1 - (v - 0.42) / 0.26));
    for (let x = -28; x <= 28; x++) {
      const d = Math.abs(x + wave);
      if (d > w || d < hole) continue;
      // Tongues, on top
      if (y < 6 + 13 * Math.abs(wrap(x * 0.13 + n / 3, 1) - 0.5) * 2) continue;
      const t = (w - d) / Math.max(5, w - hole);
      p.px(30 + x, y, t > 0.86 ? WHITE : hue(5 - Math.floor(t * 7)));
    }
  }
  p.end();
  // Panes that go down with it
  for (const [x, y, deg, long, g] of [[9, 26, -84, 21, 4], [51, 22, -96, 21, 1], [13, 50, -66, 21, 2], [47, 49, -114, 21, 5], [30, 58, -90, 24, 0]]) pane(p, [x, y + [0, 2, 4][n]], deg, long, 5.6, 1, GLASS[g], 0.1 + n * 0.2);
});

/** What is behind the lenses: every color, that turns. */
function lens(p: RigPainter, at: Pt, r: number, n: number): void {
  p.ball(at, r, flat(NIGHT));
  p.end();
  p.ball(at, r - 1.4, [hex('#c98a1a'), hex(GOLD), hex('#fff3b0')]);
  p.end();
  const m = r - 3.4;
  for (let y = -m; y <= m; y++) {
    for (let x = -m; x <= m; x++) {
      const d = Math.hypot(x, y);
      if (d > m) continue;
      const k = Math.floor((x + y * 0.7 + m * 1.7) / (m * 0.62));
      p.px(at[0] + x, at[1] + y, d > m - 1.2 && y > 0 ? hex('#ffb8e0') : Math.hypot(x + m * 0.36, y + m * 0.4) < m * 0.3 ? WHITE : hue(5 - wrap(k + (n >> 1), 6)));
    }
  }
  p.end();
}

/** The pangolin that has every world on its back. */
const glassAvatar = drawn(4, 122, 112, NIGHT, (p, n) => {
  const up = [0, 1, 2, 1][n];
  const FUR: Array<[number, RGBA]> = [[0.1, hex('#8f84ec')], [0.34, hex('#5a4cc0')], [0.7, hex('#3d3390')], [1, hex('#261c66')]];
  const glint = (i: number) => wrap(i * 0.23 + n * 0.17, 0.9);
  // The fan of its back
  [[204, 34, 0], [184, 41, 1], [161, 46, 2], [139, 48, 3], [117, 45, 4]].forEach(([deg, long, g], i) => pane(p, along([46, 62 - up], deg + up * (2 - i), 7), deg + up * (2 - i), long, 11.5, 1, GLASS[g], glint(i)));
  // The far claws
  p.limb([76, 84], [92, 95 - up], 8, 6.5, dark([hex('#261c66'), hex('#3d3390'), hex('#5a4cc0')]));
  p.end();
  nails(p, [94, 95 - up], 14 + up * 2, 1, 24, 3.2, dark(ICE));
  mass(p, [[36, 56 - up], [60, 54 - up], [80, 70 - up], [86, 92], [80, 112], [24, 112], [16, 92], [22, 70]], FUR);
  // The shell, in three rows
  [[34, 88, 232, 0], [54, 90, 252, 1], [70, 88, 268, 2], [26, 74, 214, 1], [45, 74, 236, 2], [62, 74, 258, 3], [38, 60, 214, 3], [54, 60, 240, 4]].forEach(([x, y, deg, g], i) => pane(p, [x, y - up], deg, 25, 10.6, 1, GLASS[g], glint(i + 2)));
  // The near arm, with its claws up
  p.limb([60, 80 - up], [68, 98 - up], 9.5, 8, [hex('#261c66'), hex('#3d3390'), hex('#5a4cc0')]);
  p.limb([68, 98 - up], [82, 90 - up * 2], 8, 7.5, [hex('#261c66'), hex('#3d3390'), hex('#5a4cc0')]);
  p.end();
  nails(p, [84, 89 - up * 2], 34 + up * 2, 1, 29, 4.2, ICE);
  pane(p, [54, 70 - up], 292, 27, 12, 1, GLASS[5], glint(1));
  // Crown
  [[132, 27, 2], [108, 31, 3], [84, 27, 5]].forEach(([deg, long, g], i) => pane(p, along([66, 36 - up], deg, 4), deg, long, 7.4, 1, GLASS[g], glint(i)));
  const h = (x: number, y: number): Pt => [x, y - up];
  p.ball(h(50, 44), 6.6, [hex('#a090d8'), hex('#d8d0f4'), WHITE]);
  p.ball(h(50, 44), 3.6, flat(hex(PINK)));
  p.end();
  mass(p, [h(48, 52), h(53, 38), h(65, 29), h(80, 29), h(93, 37), h(105, 46), h(115, 53), h(115, 60), h(106, 65), h(92, 68), h(78, 73), h(64, 73), h(53, 66)], FUR);
  mass(p, [h(62, 68), h(72, 60), h(90, 57), h(103, 54), h(113, 57), h(112, 61), h(105, 64.5), h(92, 67), h(78, 72), h(66, 72)], [[0.3, WHITE], [0.7, hex('#d8d0f4')], [1, hex('#a090d8')]]);
  p.ball(h(112, 55), 3.8, [NIGHT, NIGHT, hex('#5a4cc0')]);
  // It smiles: it knows the way
  for (let x = 80; x < 110; x++) p.px(x, 66.4 - up - Math.pow((x - 93) / 13, 2) * 3, NIGHT);
  p.end();
  p.limb(h(49, 53), h(66, 50), 3.4, 3.4, [hex('#c98a1a'), hex(GOLD), hex('#fff3b0')]);
  p.end();
  lens(p, h(94, 48), 9.4, n);
  lens(p, h(75, 49), 12.4, n);
  ragged(p, 92, n, [WHITE, hex(CYAN)]);
});

/** A rose window with nothing in the middle: six doors, and a line of light from each one to the next. */
const glassCrown = drawn(4, 98, 98, NIGHT, (p, n) => {
  const at = (deg: number, r: number) => along([49, 49], deg + n * 15, r);
  for (let i = 0; i < 6; i++) {
    p.limb(at(i * 60, 31), at(i * 60 + 60, 31), 0.6, 0.6, flat(i % 2 ? WHITE : hex(TONES1[1])));
    // A piece of rainbow in front of each door
    for (let k = -20; k <= 20; k += 2) p.ball(at(i * 60 + k, 22), 1.1, flat(hue(i)));
  }
  p.end();
  for (let i = 0; i < 6; i++) {
    pane(p, at(i * 60, 27), i * 60 + n * 15, 19, 6.6, 1, GLASS[i], 0.1 + ((n + i) % 4) * 0.16);
    p.ball(at(i * 60 + 30, 38), 1.8, [hue(i), WHITE, WHITE]);
    p.end();
  }
});

const inverseFirst: FusionArt = {
  colors: [
    { skin: '#d8d0f4', hair: CYAN, primary: PINK, secondary: '#3d3390', accent: GOLD, metal: '#dffcff', boot: '#1a1048', glow: '#8ffff0' },
    { skin: '#ffe6d4', hair: '#2fdca0', primary: '#ffb42e', secondary: '#7a2450', accent: '#ff4f5c', metal: '#f2ffe0', boot: '#34082c', glow: '#ffe88a' },
  ],
  aura: [['#7a5cff', '#c8fff6'], ['#ff6f5a', '#fff2b0']],
  line: ['#120a38', '#2c0624'],
  tones: TONES1,
  kit: prismKit,
  // Slimmer than the one of the lost one, no cap: two lenses that split the light
  head: {
    calm: [
      '.........cccccc...........',
      '.ss....cceeeeecc..........',
      'sqqs.cccceeccccccc........',
      'sqSscccccccccccceecc......',
      'SSScccccccccccccccccc.....',
      '.SCcccckkkkccckkkkcccc....',
      '.aaaaakoOOokakoOOokccccc..',
      'aaaaakoyyOPokoyyOPokcccccc',
      'AAAAAkoyoOPokoyoOPokscccNN',
      '.CCCCkOoOPPokOoOPPoksssNNN',
      '.CCCCCkOPPPkskOPPPksssssNN',
      '..CCCCCkkkkssskkkksssssss.',
      '...CCCCCsssssssssssssss...',
      '....CCCCSSsssssSSSSSSS....',
      '......CCCSSSSSSS..........',
      '........CCCCC.............',
    ],
    shout: {
      12: '...CCCCCsssssssSSsssssss..',
      13: '....CCCCSSssssrrrrrrrNs...',
      14: '......CCCSSSSsswrrwrr.....',
      15: '........CCCSSSSSSsss......',
    },
    hurt: {
      6: '.aaaaakkoookakkoookccccc..',
      7: 'aaaaakookkOOkookkOOkcccccc',
      8: 'AAAAAkOOOkkokOOOkkoksccccN',
      9: '.CCCCkokkOOokokkOOoksssNNN',
      13: '....CCCCSSssrrrrSSSSSS....',
    },
  },
  headAt: [11, 4],
  palette: (c) => {
    const [C, cc, e] = ramp(c.secondary, 0.5, 0.3);
    return { C, c: cc, e, q: hex(c.primary), o: hex(c.glow), O: hex(c.hair), P: hex(c.primary), y: WHITE, N: hex(c.boot) };
  },
  face: [40, 32],
  poses: {
    stand: { hip: [-1, 1], lean: 26, tilt: -10, footN: [-9, 0], footF: [9, 0], handN: [9, 12], handF: [17, 9], wind: [8, -2] },
    crouch: { hip: [-2, 9], lean: 42, tilt: -18, footN: [-10, 0], footF: [9, 0], handN: [9, 11], handF: [16, 8], wind: [8, 0] },
    // One hand and then the other, up from the floor and back down
    light_c: { hip: [5, 1], lean: 30, tilt: -14, footF: [14, 0], footN: [-9, 0], handN: [2, 11], handF: [21, -5], wind: [12, -4], arcs: [{ at: [15, 27], r: 18, from: -80, to: 60, thick: 6, color: CYAN }] },
    light2_c: { hip: [7, 3], lean: 44, tilt: -24, footF: [15, 0], footN: [-10, 0], handN: [21, 5], handF: [7, 10], face: 'shout', wind: [13, 2], arcs: [{ at: [15, 27], r: 20, from: 100, to: -40, thick: 6, color: PINK }] },
    // The nose goes first, along the floor
    low_c: { hip: [5, 10], lean: 74, tilt: -48, footN: [-14, 0], footF: [4, 0], handN: [13, 8], handF: [21, 4], face: 'shout', wind: [10, 5], arcs: [{ at: [12, 8], r: 22, from: 200, to: 350, thick: 6, flat: 0.3, color: GOLD }] },
    // Rises on its tail, and falls with all of its glass
    heavy_a: { hip: [-6, -1], lean: -8, tilt: -14, footN: [-11, 0], footF: [5, 3], handN: [-3, -14], handF: [10, -14], face: 'shout', wind: [2, -6] },
    heavy_c: { hip: [8, 6], lean: 58, tilt: -34, footF: [17, 0], footN: [-12, 1], handN: [18, 11], handF: [21, 5], face: 'shout', wind: [15, 4], arcs: [{ at: [8, 25], r: 32, from: 150, to: -44, thick: 9, color: PINK }, { at: [9, 25], r: 24, from: 130, to: -40, thick: 5, color: CYAN }] },
    sweep_c: rolled([4, 3], 30, { wind: [14, -4], arcs: [{ at: [4, 6], r: 36, from: 190, to: 350, thick: 9, flat: 0.26, color: GOLD }] }),
    air_light_c: { hip: [2, -2], lean: 44, tilt: -26, footN: [-11, 10], footF: [-3, 13], handN: [6, 11], handF: [20, 2], wind: [8, 6], arcs: [{ at: [13, 26], r: 17, from: 110, to: -40, thick: 5, color: CYAN }] },
    air_heavy_c: rolled([2, -4], 60, { wind: [8, 8], arcs: [{ at: [2, 22], r: 31, from: 150, to: -40, thick: 8, color: PINK }] }),
    // Rainbow Wheel: its twin comes from the other side while it holds the guard open
    special_a: { hip: [-4, 8], lean: 60, tilt: 24, head: [-5, 5], footN: [-10, 0], footF: [5, 0], handN: [6, 11], handF: [12, 9], wind: [2, -8] },
    special_c: rolled([5, 1], 20, { arcs: [{ at: [5, 20], r: 26, from: 200, to: 20, thick: 6, color: PINK }, { at: [5, 20], r: 26, from: 20, to: -160, thick: 6, color: CYAN }] }),
    special_d: rolled([5, 1], 65, { arcs: [{ at: [5, 20], r: 26, from: 290, to: 110, thick: 6, color: GOLD }, { at: [5, 20], r: 26, from: 110, to: -70, thick: 6, color: PINK }] }),
    // Door of Scales: shakes them off its back
    skill_a: { hip: [-3, 10], lean: 54, tilt: 10, footN: [-12, 0], footF: [7, 0], handN: [6, 11], handF: [14, 9], wind: [2, -6] },
    skill_c: { hip: [2, 5], lean: 50, tilt: -30, footF: [13, 0], footN: [-12, 0], handN: [6, 14], handF: [17, 11], face: 'shout', prop: 'open', wind: [6, -4] },
    skill_d: { hip: [2, 6], lean: 46, tilt: -26, footF: [13, 0], footN: [-12, 0], handN: [6, 14], handF: [17, 12], prop: 'open', wind: [6, -2] },
    sky_a: { hip: [0, -5], lean: 56, tilt: 12, head: [-3, 5], footN: [-6, 12], footF: [7, 15], handN: [6, 11], handF: [11, 9], wind: [4, -10] },
    // Every Way Home: a wheel that falls, with all the colors behind it
    sky_c: rolled([0, -2], 40, { wind: [3, 14], arcs: [{ at: [0, 22], r: 28, from: 200, to: 20, thick: 8, color: CYAN }, { at: [0, 22], r: 28, from: 20, to: -160, thick: 8, color: PINK }] }),
    sky_d: rolled([0, -2], 85, { wind: [3, 14], arcs: [{ at: [0, 22], r: 28, from: 290, to: 110, thick: 8, color: GOLD }, { at: [0, 22], r: 28, from: 110, to: -70, thick: 8, color: CYAN }] }),
    power_a: rolled([0, 1], 10, { wind: [4, -8] }),
    power_b: { hip: [0, -1], lean: 4, tilt: -30, footN: [-11, 0], footF: [12, 0], handN: [-9, 8], handF: [17, -4], face: 'shout', prop: 'open', wind: [2, -8] },
    super_a: { hip: [-4, 9], lean: 60, tilt: 6, head: [-3, 3], footN: [-13, 0], footF: [6, 0], handN: [7, 12], handF: [15, 10], wind: [2, -10] },
    // It lands on its hands, and bounces off its back
    super_b: { hip: [2, 6], lean: 76, tilt: -52, footN: [-15, 6], footF: [-3, 0], handN: [14, 9], handF: [21, 6], face: 'shout', wind: [7, -8], arcs: [{ at: [4, 5], r: 40, from: 190, to: 350, thick: 8, flat: 0.22, color: GOLD }] },
    super_c: rolled([3, -4], 100, { wind: [6, 12], arcs: [{ at: [3, 24], r: 29, from: 210, to: 30, thick: 8, color: PINK }, { at: [3, 24], r: 29, from: 30, to: -150, thick: 8, color: CYAN }] }),
    super_d: { hip: [4, 3], lean: 22, tilt: -40, footF: [16, 0], footN: [-13, 0], handN: [16, 6], handF: [20, -9], face: 'shout', prop: 'open', wind: [6, -6], arcs: [{ at: [8, 28], r: 34, from: -80, to: 80, thick: 10, color: CYAN }] },
    down: { hip: [-6, 10], lean: 82, tilt: -30, head: [0, 0], footN: [-14, 0], footF: [-2, 0], handN: [10, 3], handF: [17, 2], face: 'hurt', wind: [8, 6] },
    getup_a: { hip: [-3, 10], lean: 50, tilt: -24, footN: [-11, 0], footF: [7, 0], handN: [8, 11], handF: [15, 8] },
    win_a: { hip: [-2, 1], lean: 14, tilt: -10, footN: [-9, 0], footF: [8, 0], handN: [6, 9], handF: [12, 5], wind: [7, 0] },
    // Sits up, and opens every window it has
    win_b: { hip: [-1, 5], lean: -2, tilt: -22, footN: [-8, 0], footF: [11, 0], handN: [9, 9], handF: [15, -9], face: 'shout', prop: 'open', wind: [4, -4] },
  },
  fx: { edge: glassEdge, echo: rainbowWheel, second: doorScale, best: rainbowComet, avatar: glassAvatar, crest: glassCrown },
};

// --------------------------------------------------------- Armored Explorer

/** A scale of the armor: hammered copper, with a rib that keeps the light of the door. */
function plate(p: RigPainter, at: Pt, deg: number, long: number, half: number, z: number, c: Ramp, vein: RGBA | null = null): void {
  const big = half > 7;
  scale(p, at, deg, long, half, z, (a, s, rim, lit) => {
    const k = Math.abs(s * half);
    if (vein && k < (big ? 1.5 : 0.6) && a > 0.3 && a < 0.8) return vein;
    if (rim < (big ? 2 : 1)) return lit > 0 ? c[2] : c[0];
    if (big && k > 2.5 && Math.abs(wrap(k + a * 6, 5) - 2.5) < 0.6) return c[0];
    return lit > 0.4 ? c[2] : lit < -0.36 ? c[0] : c[1];
  });
}

/** What is seen through a door: arms of light that turn around the dark. `d` is 1 at the rim. */
function rift(d: number, a: number, turn: number, light: RGBA[]): RGBA {
  if (d > 0.84) return light[0];
  const v = wrap((a / TAU) * 3 + d * 1.6 - turn, 1);
  if (d < 0.2) return light[0];
  return v < 0.16 ? light[0] : v < 0.4 ? light[1] : v < 0.66 ? light[2] : light[3];
}

/** A door in the air, seen at an angle, with scales for a frame. */
function gate(p: RigPainter, at: Pt, rx: number, ry: number, z: number, tilt: number, turn: number, light: RGBA[], frame: Ramp, teeth: number): void {
  const [cos, sin] = [Math.cos(tilt * RAD), Math.sin(tilt * RAD)];
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * TAU + turn;
    const [x, y] = [Math.cos(a) * rx * z, Math.sin(a) * ry * z];
    const out = Math.atan2(-(y / ry) * rx, (x / rx) * ry) / RAD;
    plate(p, [at[0] + x * cos - y * sin, at[1] + x * sin + y * cos], out - tilt - 22, rx * 0.5, rx * 0.26, z, frame);
  }
  const m = Math.max(rx, ry) * z;
  for (let y = Math.floor(at[1] - m); y <= at[1] + m; y++) {
    for (let x = Math.floor(at[0] - m); x <= at[0] + m; x++) {
      const [dx, dy] = [(x - at[0]) / z, (y - at[1]) / z];
      const [u, v] = [(dx * cos + dy * sin) / rx, (dy * cos - dx * sin) / ry];
      const d = Math.hypot(u, v);
      if (d <= 1) p.px(x, y, rift(d, Math.atan2(v, u), turn, light));
    }
  }
  p.end();
}

/** The cape: rows of scales from the shoulders, that end in a tail over the floor. */
function cape(p: RigPainter, b: Bones, pose: FullPose, ph: number, c: Ramp, vein: RGBA): void {
  const z = b.zoom;
  const back = b.turn(180 - pose.lean * 0.4);
  const from = along(b.neck, back, 1.5 * z);
  const floor = b.ground[1] - 2 * z;
  const sway = Math.sin(ph) * 1.2;
  const mid: Pt = [from[0] - (9 + pose.wind[0] * 0.35) * z, Math.min(from[1] + (17 - pose.wind[1] * 0.5) * z, floor - 9 * z)];
  const tip: Pt = [Math.max(from[0] - (19 + pose.wind[0] * 1.1) * z, 9 * z), Math.min(from[1] + (33 - pose.wind[1] * 1.3 + sway) * z, floor - 3 * z)];
  const low: Ramp = [c[0], mix(c[0], c[1], 0.55), c[1]];
  const wide = [6.4, 8.4, 9, 8, 6, 3.6, 1.6];
  for (let i = 6; i >= 0; i--) {
    const [at, deg] = bend(from, mid, tip, i / 6.6);
    const r = wide[i];
    if (i < 6) p.ball(at, r * 0.8 * z, flat(c[0]));
    for (const side of i > 4 ? [0] : i === 4 ? [-0.9, 0] : i < 2 ? [-0.9, 0] : i % 2 ? [-0.8, 0.8] : [-1, 1, 0]) plate(p, along(at, deg + 90, r * side * z), deg + side * 26, 13 - i * 0.6, r * 0.4 + 2, z, i > 3 ? low : c, side === 0 || i === 2 ? vein : null);
  }
}

function armorKit(c: Colors, lead: Kit): Kit {
  const cop = ramp(c.primary, 0.5, 0.42);
  const cloak = ramp('#' + mix(hex(c.primary), hex(c.secondary), 0.42).slice(0, 3).map((v) => v.toString(16).padStart(2, '0')).join(''), 0.5, 0.36);
  const metal = ramp(c.metal);
  const boot = ramp(c.boot);
  const nail: Ramp = [metal[0], metal[1], WHITE];
  const glow = hex(c.glow);
  const light = [WHITE, glow, mix(glow, hex(c.boot), 0.45), hex(c.boot)];
  const back = (b: Bones, up: number, fwd: number): Pt => {
    const a = angle(b.hip, b.neck);
    return along(along(b.hip, a, up * b.zoom), a - 90, fwd * b.zoom);
  };
  return {
    ...lead,
    body: { ...lead.body, legs: [9.5, 10], arms: [8.5, 9], torso: 13.5, chest: 7.2, waist: 5.4, armR: [3.4, 3, 2.7], legR: [4.2, 3.7, 3] },
    fore: ramp(c.secondary),
    handR: 3,
    thigh: boot,
    shin: boot,
    trunk: (u, v) => (v > 0.1 && v < 0.74 && u > 0.2 ? (Math.floor(u * 6) % 2 ? cop : [cop[0], cop[0], cop[1]]) : lead.trunk(u, -1)),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const open = pose.prop === 'gate' ? 1.5 : 1;
      // The door over the bag, that turns without a stop
      if (Math.abs(pose.spin) < 60) gate(p, back(b, 16 + open * 3, -14 - open), 7.6 * open, 11 * open, z, pose.spin + pose.lean * 0.5 - 16, ph / TAU, light, metal, 8);
      p.limb(back(b, 1, -8), back(b, 10, -9), 5 * z, 5.4 * z, ramp(c.secondary));
      p.end();
      cape(p, b, pose, ph, cloak, glow);
      // The far shoulder
      plate(p, along(b.shoulderF, 60, 3 * z), angle(b.shoulderF, b.elbowF) + 8, 10, 5, z, dark(cop));
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      lead.over?.(p, b, pose, ph);
      // Greaves
      for (const [k, f, far] of [[b.kneeF, b.footF, true], [b.kneeN, b.footN, false]] as Array<[Pt, Pt, boolean]>) {
        const knee: Pt = [k[0], Math.min(k[1], b.ground[1] - 5 * z)];
        plate(p, along(knee, angle(knee, f) + 180, 4 * z), angle(knee, f) + 6, 11, 4.4, z, far ? dark(cop) : cop, far ? null : glow);
      }
      if (b.handF[0] > b.shoulderF[0] + 5 * z) nails(p, b.handF, angle(b.elbowF, b.handF), z, 10, 1.6, dark(nail));
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      lead.front?.(p, b, pose);
      const deg = angle(b.elbowN, b.handN);
      if (pose.prop !== 'drill') nails(p, b.handN, deg, z, 11, 1.7, nail);
      plate(p, along(b.elbowN, deg, -1 * z), deg, 9, 3.8, z, cop, glow);
      const down = angle(b.shoulderN, b.elbowN);
      
      plate(p, along(b.shoulderN, 130, 3 * z), down - 8, 10.5, 5, z, cop, glow);
    },
  };
}

const [MINT, EMBER] = ['#3cf5b4', '#ff9a50'];

// --------------------------------------------------------------- the effects

const TONES2: Tones = ['#ffffff', '#b8ffe0', MINT, '#e0702e', '#34123c'];
const PLUM = hex(TONES2[4]);
const RIFT = [WHITE, hex(MINT), hex('#1c9c8c'), PLUM];
const COPPER: Ramp = [hex('#7c2c30'), hex('#dc6a2c'), hex('#ffb470')];
const CLOAK: Ramp = [hex('#4c1a38'), hex('#a4483e'), hex('#e08a64')];
const BONE: Ramp = [hex('#c08a64'), hex('#ffe6b8'), WHITE];

/** Three claws tear the air, and there is something on the other side. */
const riftEdge: FxArt = {
  frames: 5,
  w: 64,
  h: 64,
  at: (n, x, y) => {
    // Along the tear, and across it
    const [l, k] = [x * 0.5 - y * 0.866, x * 0.866 + y * 0.5];
    for (const [side, long, late] of [[-13, 21, 0.1], [0, 27, 0], [13, 21, 0.2]]) {
      const t = (l + long) / (long * 2);
      const from = [0.42, 0, 0, 0, 0.12][n] + late * (n === 0 ? 0.6 : 0);
      const to = [1, 1, 1, 0.94, 0.62][n];
      if (t <= from || t >= to) continue;
      const u = (t - from) / (to - from);
      const th = [2.6, 5.4, 6, 3.6, 1.8][n] * Math.sin(Math.PI * u) * (side ? 0.85 : 1);
      const d = Math.abs(k - side - Math.sin(t * Math.PI) * 5 + 3 + (Math.floor(l / 4) % 2 ? 0.5 : 0));
      if (d > th + 1) continue;
      if (d > th) return PLUM;
      if (d > th - 1.5) return n > 3 ? hex(MINT) : WHITE;
      return d < th - 3.6 ? PLUM : RIFT[d < th - 2.6 ? 2 : 1];
    }
    // Scales that jump
    for (let i = 0; i < 7 && n > 0 && n < 5; i++) {
      const a = i * 0.9 + 0.3;
      const r = 12 + n * 2.8 + (i % 3) * 2;
      const [dx, dy] = [x - Math.cos(a) * r, y - Math.sin(a) * r];
      const e = Math.abs(dx) * (i % 2 ? 1.5 : 0.8) + Math.abs(dy);
      if (e < 3.8 - n * 0.5) return e > 2.6 - n * 0.4 ? PLUM : dy < 0 ? COPPER[2] : COPPER[1];
    }
    return null;
  },
};

/** A boomerang with painted bands. */
function boomerang(p: RigPainter, at: Pt, deg: number, long: number, r: number): void {
  const root = along(at, deg + 180, long * 0.28);
  for (const s of [-52, 52]) {
    const [a, b, c, d] = [0, 0.4, 0.62, 1].map((t) => along(root, deg + s, long * t));
    p.limb(a, d, r, r * 0.7, COPPER);
    p.limb(b, c, r * 0.9, r * 0.8, BONE);
    p.ball(d, r * 0.7, flat(hex(MINT)));
  }
  p.end();
}

/** Jaws of claws around a door in the floor, and the bait that turns over it. */
const doorTrap = drawn(4, 48, 34, PLUM, (p, n) => {
  const shut = [0, 1, 2, 1][n];
  for (let y = 21; y <= 32; y++) {
    for (let x = 4; x < 44; x++) {
      const [u, v] = [(x - 23.5) / 19, (y - 26.5) / 5.4];
      const d = Math.hypot(u, v);
      if (d <= 1) p.px(x, y, d > 0.84 ? COPPER[v < 0 ? 0 : 2] : rift(d, Math.atan2(v, u), n / 4, RIFT));
    }
  }
  p.end();
  // The far teeth, the bait, the near ones
  for (const x of [11, 19, 28, 36]) p.limb([x, 22], [x + (23.5 - x) * (0.1 + shut * 0.05), 14 - (n % 2)], 2, 0.4, dark(BONE));
  p.end();
  boomerang(p, [23.5, 13 - shut], n * 90 + 20, 11, 1.9);
  for (const s of [-1, 1]) {
    for (const [x, tall] of [[19.5, 17], [13, 9]]) {
      const root: Pt = [23.5 + s * x, 31 - (x < 15 ? 0 : 2)];
      const mid: Pt = [root[0] + s * (x > 15 ? 0 : 1), root[1] - tall * 0.55];
      p.limb(root, mid, 2.7, 2.2, BONE);
      p.limb(mid, [mid[0] - s * (6 + shut), mid[1] - tall * 0.5], 2.2, 0.4, BONE);
      p.end();
    }
    plate(p, [23.5 + s * 11, 30], s > 0 ? 8 : 172, 11, 3.6, 1, COPPER);
  }
}, true);

/** The drill of the explorer: a ring with bolts, and a cone. */
function bigDrill(p: RigPainter, at: Pt, deg: number, long: number, r: number, turn: number): void {
  drill(p, along(at, deg, r * 0.3), deg, long, r, 1, turn, [BONE[1], BONE[2], hex('#e8b890')], COPPER[0]);
  p.limb(along(at, deg + 90, r), along(at, deg - 90, r), r * 0.3, r * 0.3, COPPER);
  p.end();
}

/** A door opens at the back of the rival, and the drill comes through it. */
const drillDoor = drawn(5, 58, 76, PLUM, (p, n) => {
  const [rx, ry] = [[3, 17], [9, 25], [10.5, 28], [10, 27], [4, 20]][n];
  gate(p, [17, 40], rx, ry, 1, 0, n / 4, RIFT, COPPER, n % 4 ? 11 : 8);
  const out = [0, 8, 20, 17, 0][n];
  if (!out) {
    // It closes with a slam, or it is about to open
    for (let i = 0; i < 6; i++) plate(p, along([20, 40], i * 60 + 20, n ? 17 + (i % 2) * 4 : 8), i * 60 + n * 30, n ? 10 : 5, n ? 3.6 : 2, 1, i % 2 ? BONE : COPPER);
    return;
  }
  const y = 41;
  // The arm that pushes it, in its armor
  p.limb([15, y], [15 + out - 5, y], 8, 7.4, [PLUM, hex('#5c2a6c'), hex('#94589c')]);
  p.end();
  if (n > 1) plate(p, [13 + out * 0.2, y - 5], 4, 15, 5.4, 1, COPPER, hex(MINT));
  bigDrill(p, [12 + out, y], 0, 21, 11, n * 0.35);
  if (n < 2) return;
  for (let i = 0; i < 6; i++) {
    const deg = [112, 80, 48, -48, -78, -110][i];
    const at = along([44 - (n - 2) * 3, y], deg, 13 + (i % 2) * 4);
    p.limb(at, along(at, deg - Math.sign(deg) * 34, 7 - (n - 2) * 2), 1.5, 0.4, flat(i % 2 ? WHITE : hex(MINT)));
  }
}, true);

/** What comes out of all the doors: a drill with the tail of a pangolin. */
const drillShot = drawn(4, 56, 36, PLUM, (p, n) => {
  // The light of the door that it left
  for (const [y, k] of [[13, 1], [18, 0], [23, 2]]) {
    const end = [3, 6, 4, 8][(n + k) % 4] + (k ? 3 : 0);
    p.limb([25, y], [end, y + (y - 18) * 0.3], 4, 0.6, flat(hex('#1c9c8c')));
    p.limb([25, y], [end + 5, y + (y - 18) * 0.2], 2.6, 0.5, flat(k ? hex(MINT) : WHITE));
  }
  p.end();
  const flap = [0, 3, 5, 3][n];
  for (const [x, y, deg, long] of [[28, 13, 146 - flap, 10], [28, 23, 214 + flap, 10], [28, 18, 180, 9], [34, 11, 160 - flap, 11], [34, 25, 200 + flap, 11], [34, 18, 180, 10]]) plate(p, [x, y], deg, long, 5, 1, x > 30 ? COPPER : CLOAK, y === 18 ? hex(MINT) : null);
  bigDrill(p, [35, 18], 0, 17, 9, n / 4);
});

/** The explorer as the other worlds see him: a helmet, two lenses and a claw. */
const armorAvatar = drawn(4, 122, 112, PLUM, (p, n) => {
  const up = [0, 1, 2, 1][n];
  const h = (x: number, y: number): Pt => [x, y - up];
  gate(p, [44, 47], 27, 30, 1, -8, n / 4, RIFT, BONE, 14);
  // Jacket, shirt and scarf
  mass(p, [h(20, 92), h(34, 78), h(56, 70), h(80, 71), h(96, 80), h(104, 94), [104, 112], [14, 112]], [[0.12, hex('#94589c')], [0.5, hex('#5c2a6c')], [1, hex('#3a1850')]]);
  mass(p, [h(66, 78), h(84, 78), [90, 112], [70, 112]], [[0.3, hex('#fff0c8')], [0.5, COPPER[1]], [0.72, hex('#ffe6b8')], [1, COPPER[0]]]);
  // The cape, over both shoulders
  [[92, 84, -58], [84, 78, -34]].forEach(([x, y, deg]) => plate(p, h(x, y), deg, 23, 9, 1, CLOAK, hex(MINT)));
  [[24, 88, 236], [40, 90, 256], [22, 77, 206], [36, 77, 228], [52, 80, 252], [42, 67, 208]].forEach(([x, y, deg], i) => plate(p, h(x, y), deg, i === 5 ? 27 : i < 2 ? 22 : 24, 10.4, 1, CLOAK, i % 2 ? null : hex(MINT)));
  p.limb(h(52, 77), h(84, 79), 6, 5.4, [hex('#b87818'), hex('#ffc83c'), hex('#ffeeb0')]);
  p.end();
  // The face, with the light of the lenses on it
  mass(p, [h(60, 44), h(92, 44), h(96, 54), h(99, 60), h(95, 63), h(95, 68), h(90, 74), h(80, 77), h(66, 72), h(59, 60)], [[0.5, hex('#f0c49c')], [0.8, hex('#d89a74')], [1, hex('#b06a58')]]);
  for (let x = 82; x < 95; x++) p.px(x, 68 - up - (x > 90 ? 1 : 0), hex('#6c2838'));
  p.px(95, 66 - up, hex('#6c2838'));
  p.px(82, 67 - up, hex('#6c2838'));
  p.px(81, 66 - up, hex('#6c2838'));
  p.end();
  // The nose, and the light of the lenses on the cheek
  p.limb(h(94, 57), h(98, 62), 2.4, 3, [hex('#b06a58'), hex('#e8b088'), hex('#ffd8b0')]);
  p.end(hex('#9c5a54'));
  p.limb(h(70, 62), h(80, 62), 1.2, 0.6, flat(hex('#9fe0b8')));
  p.end(hex('#d89a74'));
  // Goggles
  mass(p, [h(56, 44), h(76, 42), h(99, 43), h(102, 49), h(100, 57), h(90, 59), h(82, 56), h(72, 60), h(60, 58), h(54, 52)], [[0.2, hex('#ffeeb0')], [0.8, hex('#ffc83c')], [1, hex('#b87818')]]);
  for (const [x0, x1] of [[60, 79], [84, 99]]) {
    for (let y = 46; y <= 55; y++) {
      for (let x = x0 + (y > 53 ? 2 : 0); x <= x1 - (y > 53 ? 2 : 0); x++) {
        const k = x - x0 + (y - 46) * 0.9 - n * 3;
        p.px(x, y - up, x === x0 || y === 46 ? PLUM : wrap(k, 17) < 4 ? WHITE : y > 52 ? hex('#1c9c8c') : hex(MINT));
      }
    }
    for (let y = 47; y < 53; y++) for (const k of [0, 1, 2]) p.px(x0 + (x1 - x0) * 0.62 + k, y - up, PLUM);
  }
  p.end();
  // The helmet: the skull of the pangolin, and its scales down to the nape
  const HELM: Array<[number, RGBA]> = [[0.14, hex('#ffc890')], [0.38, COPPER[2]], [0.76, COPPER[1]], [1, COPPER[0]]];
  mass(p, [h(38, 66), h(34, 46), h(42, 28), h(58, 17), h(76, 15), h(92, 22), h(106, 32), h(115, 40), h(114, 46), h(104, 48), h(84, 44), h(62, 45), h(56, 56), h(55, 70), h(46, 74)], HELM);
  [[48, 58, 250], [40, 50, 234], [54, 44, 236], [44, 36, 216], [62, 34, 214], [54, 25, 200], [72, 26, 194]].forEach(([x, y, deg], i) => plate(p, h(x, y), deg, 21, 9.4, 1, COPPER, i % 3 === 1 ? hex(MINT) : null));
  p.ball(h(90, 31), 5, flat(PLUM));
  p.ball(h(90, 31), 3, flat(hex(MINT)));
  p.ball(h(90.6, 30.4), [1, 1.4, 1.9, 1.4][n], flat(WHITE));
  p.end();
  p.ball(h(112, 42), 3.6, [PLUM, PLUM, hex('#94589c')]);
  p.end();
  // The claw, open in front
  p.limb([82, 108], [88, 97 - up], 8.6, 7.4, [hex('#3a1850'), hex('#5c2a6c'), hex('#94589c')]);
  p.end();
  p.ball([89, 95 - up], 7.4, [hex('#1c0c28'), hex('#3a1850'), hex('#5c2a6c')]);
  p.end();
  nails(p, [89, 95 - up], 30 + up * 3, 1, 26, 4.2, BONE);
  plate(p, [82, 105 - up], 58, 18, 8, 1, COPPER, hex(MINT));
  ragged(p, 94, n, [WHITE, hex(MINT)]);
});

/** The frame of a door that is not there: scales that turn one way, and light that turns the other. */
const scaleRing = drawn(4, 98, 98, PLUM, (p, n) => {
  const mid: Pt = [49, 49];
  for (let k = 0; k < 3; k++) {
    for (let i = 0; i < 26; i++) p.ball(along(mid, k * 120 + n * 30 + i * 3.6, 30 - i * 0.5), 1.7 - i * 0.05, flat(i < 9 ? WHITE : i < 18 ? hex(MINT) : hex('#1c9c8c')));
    p.end();
  }
  for (let i = 0; i < 12; i++) {
    const a = i * 30 - n * 7.5;
    if (i % 4 === 3) p.ball(along(mid, a, 38), 2.2, [hex(MINT), WHITE, WHITE]);
    else plate(p, along(mid, a, 35), a + 62, 15, 4.6, 1, i % 4 === 1 ? BONE : COPPER, i % 4 === 1 ? null : hex(MINT));
    p.end();
  }
});

const awakeFirst: FusionArt = {
  colors: [
    { skin: '#e2ac84', hair: '#ffffff', primary: '#d8662c', secondary: '#5c2a6c', accent: '#ffc83c', metal: '#ffe6b8', boot: '#2e1640', glow: MINT },
    { skin: '#d8a888', hair: '#ffffff', primary: '#6f8fe0', secondary: '#a02848', accent: '#e8455a', metal: '#eef2ff', boot: '#2a1030', glow: '#ffd84f' },
  ],
  aura: [['#ff8a3a', '#b8ffe0'], ['#5f7dff', '#fff0a8']],
  line: ['#240c2c', '#1c0c34'],
  tones: TONES2,
  kit: armorKit,
  // The head of the pangolin over his: snout for a brim, and its eye still open
  head: {
    calm: [
      '.......ccc..............',
      '....cceeeecc.cc.........',
      '..ccecceeCcceeecc.......',
      '.ceecccceecCceeeecc.....',
      'cecccCccceeCcceeeeccc...',
      'ecccCcceccceCcceeeeeccc.',
      'cccCcceeccccCckkkeeeeccc',
      'ccCcceecccCcCckykkeeeeNN',
      'cCccceccccCcccckkcccccNN',
      'CcccCecccCcccccccccccCCN',
      '.CCCccccCCkkkkkkkkkkCC..',
      '.cccCCcCkaaaaaaaaaaaak..',
      'cccccCCCbaAwwggkAwwggk..',
      'ccccCCCkbaAwgggkAwgggk..',
      'CccCcCCkBbaagggaaagggaa.',
      '.CCcccCk.SbaaaassaaaaS..',
      '..CCCCCk.SSsssssSSsss...',
      '....CCCk.SShSsssssss....',
      '......CCk.SSSSsrrrs.....',
      '.........k..SSSs........',
    ],
    shout: {
      16: '..CCCCCk.SSsssrrrrsss...',
      17: '....CCCk.SShSsrwwrss....',
      18: '......CCk.SSSSsrrrs.....',
    },
    hurt: {
      7: 'ccCcceecccCcCckkkkeeeeNN',
      12: 'cccccCCCbaAggkgkAgkggk..',
      13: 'ccccCCCkbaAgggkgAggkgk..',
      17: '....CCCk.SShSsrrrrss....',
    },
  },
  headAt: [3, 0],
  palette: (c) => {
    const [C, cc, e] = ramp(c.primary, 0.5, 0.42);
    return { C, c: cc, e, y: hex(c.glow), N: hex(c.boot) };
  },
  face: [16, 20],
  poses: {
    stand: { hip: [0, 2], lean: 10, tilt: -2, footN: [-10, 0], footF: [10, 0], handN: [8, 8], handF: [17, 3], wind: [8, -1] },
    crouch: { hip: [-1, 10], lean: 24, tilt: -6, footN: [-10, 0], footF: [10, 0], handN: [9, 6], handF: [14, 0], wind: [8, 0] },
    light_a: { hip: [0, 2], lean: 0, handN: [2, 4], handF: [2, -4] },
    light_c: { hip: [6, 3], lean: 24, tilt: -6, footF: [15, 0], footN: [-9, 0], handN: [3, 5], handF: [18, 2], wind: [13, 0], arcs: [{ at: [14, 28], r: 17, from: 120, to: -30, thick: 5, color: MINT }] },
    light2_c: { hip: [8, 2], lean: 20, tilt: -8, footF: [15, 0], footN: [-10, 0], handN: [17, -7], handF: [2, 6], face: 'shout', wind: [12, 3], arcs: [{ at: [14, 28], r: 19, from: -80, to: 64, thick: 6, color: EMBER }] },
    // Both hands on the floor: it digs toward the ankles
    low_c: { hip: [3, 12], lean: 56, tilt: -30, footF: [6, 0], footN: [-13, 0], handN: [16, 10], handF: [18, 7], face: 'shout', wind: [11, 6], arcs: [{ at: [12, 6], r: 22, from: 200, to: 350, thick: 6, flat: 0.3, color: MINT }] },
    heavy_a: { hip: [-4, 2], lean: -16, tilt: -6, footN: [-11, 0], footF: [7, 2], handN: [-8, -13], handF: [6, -15], face: 'shout', wind: [2, -8] },
    heavy_c: { hip: [8, 6], lean: 42, tilt: -18, footF: [17, 0], footN: [-12, 0], handN: [16, 8], handF: [18, 2], face: 'shout', wind: [14, 5], arcs: [{ at: [8, 27], r: 31, from: 140, to: -42, thick: 9, color: EMBER }, { at: [9, 27], r: 23, from: 120, to: -40, thick: 5, color: MINT }] },
    // A turn: the cape is the tail that hits
    sweep_c: { hip: [0, 11], lean: 34, tilt: -14, footF: [12, 0], footN: [-12, 0], handN: [-9, 8], handF: [15, 7], face: 'shout', wind: [14, -6], arcs: [{ at: [2, 5], r: 37, from: 190, to: 350, thick: 9, flat: 0.24, color: EMBER }] },
    air_light_c: { hip: [2, -1], lean: 26, tilt: -8, footN: [-8, 10], footF: [4, 13], handN: [0, 5], handF: [17, 7], wind: [7, 7] },
    air_heavy_a: { hip: [0, -2], lean: -8, footN: [-7, 9], footF: [5, 13], handN: [-8, -13], handF: [6, -15], face: 'shout', wind: [3, 6] },
    air_heavy_c: { hip: [3, 0], lean: 46, tilt: -16, footN: [-11, 12], footF: [-2, 15], handN: [14, 11], handF: [17, 5], face: 'shout', wind: [8, 10], arcs: [{ at: [7, 22], r: 29, from: 120, to: -60, thick: 9, color: EMBER }] },
    // Boomerang and Trap: he sets it on the floor, with care
    special_a: { hip: [-3, 5], lean: 6, footN: [-11, 0], footF: [8, 0], handN: [-9, -8], handF: [10, 0], prop: 'boomerang', wind: [4, -4] },
    special_c: { hip: [6, 10], lean: 48, tilt: -20, footF: [14, 0], footN: [-12, 0], handN: [15, 12], handF: [6, 10], face: 'shout', wind: [10, -8], arcs: [{ at: [8, 24], r: 25, from: 130, to: -50, thick: 6, color: MINT }] },
    special_d: { hip: [5, 9], lean: 40, tilt: -16, footF: [14, 0], footN: [-12, 0], handN: [15, 11], handF: [10, 1], wind: [9, -4] },
    // Drill Between Worlds: into the door with it, and it comes out behind the rival
    skill_a: { hip: [-4, 4], lean: -6, footN: [-11, 0], footF: [7, 0], handN: [-9, 4], handF: [10, -2], prop: 'drill', weapon: 10, wind: [2, -6] },
    skill_c: { hip: [8, 4], lean: 36, tilt: -12, footF: [17, 0], footN: [-12, 0], handN: [16, 3], handF: [6, 8], prop: 'drill', weapon: 0, face: 'shout', wind: [16, 2] },
    skill_d: { hip: [6, 4], lean: 26, tilt: -8, footF: [15, 0], footN: [-12, 0], handN: [15, 0], handF: [4, 6], prop: 'drill', weapon: 12, wind: [10, -2] },
    sky_a: { hip: [0, -4], lean: 10, tilt: -6, footN: [-5, 13], footF: [7, 16], handN: [-9, -12], handF: [9, -13], face: 'shout', wind: [3, -12] },
    sky_c: { hip: [2, -1], lean: 62, tilt: -26, footN: [-12, 13], footF: [-5, 16], handN: [13, 12], handF: [17, 7], face: 'shout', wind: [5, 15], arcs: [{ at: [8, 20], r: 28, from: 130, to: -70, thick: 9, color: MINT }] },
    sky_d: { hip: [2, -1], lean: 58, tilt: -24, footN: [-10, 15], footF: [-6, 13], handN: [14, 10], handF: [16, 9], face: 'shout', wind: [3, 16], arcs: [{ at: [8, 20], r: 28, from: 120, to: -80, thick: 9, color: EMBER }] },
    power_b: { hip: [0, -3], lean: -10, tilt: -14, footN: [-11, 1], footF: [11, 2], handN: [-14, -6], handF: [15, -9], face: 'shout', prop: 'gate', wind: [10, 0] },
    // Open Doors: crosses the claws, and tears the air with one hand and the other
    super_a: { hip: [-3, 7], lean: 22, tilt: 6, footN: [-13, 0], footF: [9, 0], handN: [13, -3], handF: [9, -5], prop: 'gate', wind: [3, -5] },
    super_b: { hip: [5, 4], lean: 16, tilt: -8, footF: [16, 0], footN: [-13, 0], handN: [-13, -7], handF: [18, -3], face: 'shout', prop: 'gate', wind: [13, 2], arcs: [{ at: [10, 29], r: 26, from: 120, to: -40, thick: 8, color: MINT }] },
    super_c: { hip: [6, 5], lean: 28, tilt: -12, footF: [16, 0], footN: [-13, 0], handN: [17, -1], handF: [2, -13], face: 'shout', prop: 'gate', wind: [15, 5], arcs: [{ at: [10, 29], r: 26, from: -80, to: 90, thick: 8, color: EMBER }] },
    super_d: { hip: [7, 7], lean: 38, tilt: -20, footF: [18, 0], footN: [-14, 0], handN: [16, 5], handF: [18, -4], face: 'shout', prop: 'gate', wind: [17, 3], arcs: [{ at: [10, 27], r: 35, from: 150, to: -50, thick: 12, color: MINT }] },
    getup_a: { hip: [-3, 11], lean: 40, tilt: -18, footN: [-9, 0], footF: [7, 0], handN: [8, 10], handF: [13, 7] },
    down: { hip: [0, 7], spin: -84, lean: 0, footN: [4, -9], footF: [0, -8], handN: [-3, 3], handF: [8, 6], face: 'hurt', tilt: -8, wind: [2, 6] },
    win_a: { hip: [0, 1], lean: 4, footN: [-7, 0], footF: [7, 0], handN: [6, 8], handF: [10, 6], wind: [6, 0] },
    // Foot forward, and points to the next world
    win_b: { hip: [-1, 1], lean: -4, tilt: -10, footN: [-9, 0], footF: [9, 4], handN: [6, 9], handF: [13, -14], face: 'shout', prop: 'gate', wind: [11, 1] },
  },
  fx: { edge: riftEdge, echo: doorTrap, second: drillDoor, best: drillShot, avatar: armorAvatar, crest: scaleRing },
};

export const rumbo: [FusionArt, FusionArt] = [inverseFirst, awakeFirst];
