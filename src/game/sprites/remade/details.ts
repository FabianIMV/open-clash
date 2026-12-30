// ============================================================================
// Small tools to dress a body in layers: cloth with folds and patterned hems,
// limbs with bands, and points measured from the torso or from the legs.
// ============================================================================

import { lerp } from '../kit';
import type { RGBA } from '../pixels';
import type { Bones, FullPose, Pt, Ramp, RigPainter } from '../rig';

/** One tone for a whole piece: lines, seams and beads of a pixel. */
export const flat = (c: RGBA): Ramp => [c, c, c];

/** A pixel of the body, or a round bead with a bigger `r`. */
export function dot(p: RigPainter, at: Pt, z: number, c: RGBA, r = 0.5): void {
  p.ball([Math.round(at[0]), Math.round(at[1])], r * z, flat(c));
}

/** A seam: a line one pixel wide. */
export function seam(p: RigPainter, a: Pt, b: Pt, z: number, c: RGBA): void {
  p.limb(a, b, 0.5 * z, 0.5 * z, flat(c));
}

/** Points over the torso: `up` from the hips to the neck, `fwd` towards the chest. */
export function torso(b: Bones): (up: number, fwd: number) => Pt {
  const z = b.zoom;
  const [dx, dy] = [b.neck[0] - b.hip[0], b.neck[1] - b.hip[1]];
  const d = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [(dx / d) * z, (dy / d) * z];
  return (up, fwd) => [b.hip[0] + ux * up - uy * fwd, b.hip[1] + uy * up + ux * fwd];
}

/** Points that turn with the head: `fwd` towards the face, `up` from the neck. */
export function skull(b: Bones, pose: FullPose): (fwd: number, up: number) => Pt {
  const z = b.zoom;
  const a = ((pose.spin + pose.tilt + pose.lean * 0.35) * Math.PI) / 180;
  const [cos, sin] = [Math.cos(a) * z, Math.sin(a) * z];
  return (fwd, up) => [b.neck[0] + fwd * cos + up * sin, b.neck[1] + fwd * sin - up * cos];
}

/** Tone of a cloth with `n` folds, at `s` of its width. */
export function fold(s: number, n: number, c: Ramp): RGBA {
  const f = s * n - Math.floor(s * n);
  return f < 0.28 ? c[0] : f < 0.76 ? c[1] : c[2];
}

/**
 * Cloth between rows of two points, from the top to the hem. `paint` gets how far
 * across it is (0 the first point, 1 the second) and how far down, and may leave holes.
 * With `sag`, the hem hangs lower in the middle, that many pixels.
 */
export function drape(p: RigPainter, rows: Array<[Pt, Pt]>, paint: (s: number, t: number) => RGBA | null, sag = 0): void {
  const last = rows.length - 1;
  for (let i = 0; i < last; i++) {
    const [[a, b], [c, d]] = [rows[i], rows[i + 1]];
    const tall = Math.ceil(Math.max(Math.hypot(c[0] - a[0], c[1] - a[1]), Math.hypot(d[0] - b[0], d[1] - b[1])) * 1.35) + 1;
    for (let k = 0; k <= tall; k++) {
      const [l, r] = [lerp(a, c, k / tall), lerp(b, d, k / tall)];
      const wide = Math.ceil(Math.hypot(r[0] - l[0], r[1] - l[1]) * 1.35) + 1;
      for (let j = 0; j <= wide; j++) {
        const [s, t] = [j / wide, (i + k / tall) / last];
        const color = paint(s, t);
        if (color) p.px(l[0] + (r[0] - l[0]) * s, l[1] + (r[1] - l[1]) * s + sag * 4 * s * (1 - s) * t, color);
      }
    }
  }
}

/**
 * Rows for a skirt that follows both legs, down to `long` (1 the knees, 2 the feet).
 * `pad` is what it leaves at each side of the legs, `back` how much the hem flies behind.
 */
export function legRows(b: Bones, long: number, pad: number, back = 0): Array<[Pt, Pt]> {
  const z = b.zoom;
  const turn = (b.turn(0) * Math.PI) / 180;
  const [fx, fy] = [Math.cos(turn), -Math.sin(turn)]; // Forward, turned with the body
  const on = (hip: Pt, knee: Pt, foot: Pt, k: number) => (k < 1 ? lerp(hip, knee, k) : lerp(knee, foot, k - 1));
  return [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const n = on(b.hipN, b.kneeN, b.footN, t * long);
    const f = on(b.hipF, b.kneeF, b.footF, t * long);
    const [rear, front] = (n[0] - f[0]) * fx + (n[1] - f[1]) * fy < 0 ? [n, f] : [f, n];
    const w = pad * (0.72 + t * 0.28) * z;
    const blow = w + back * t * t * z;
    return [[rear[0] - fx * blow, rear[1] - fy * blow], [front[0] + fx * w, front[1] + fy * w]];
  });
}

/** A limb with bands: `paint` picks the cloth by how far along it is, and by the side (-1 to 1). */
export function tube(p: RigPainter, a: Pt, b: Pt, ra: number, rb: number, paint: (t: number, v: number) => Ramp): void {
  const m = Math.max(ra, rb) + 1;
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const len2 = dx * dx + dy * dy || 0.0001;
  const len = Math.sqrt(len2);
  for (let y = Math.floor(Math.min(a[1], b[1]) - m); y <= Math.max(a[1], b[1]) + m; y++) {
    for (let x = Math.floor(Math.min(a[0], b[0]) - m); x <= Math.max(a[0], b[0]) + m; x++) {
      const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / len2));
      const [ox, oy] = [x - (a[0] + dx * t), y - (a[1] + dy * t)];
      const r = ra + (rb - ra) * t;
      if (ox * ox + oy * oy > r * r) continue;
      const lit = (ox * 0.45 - oy * 0.9) / r;
      const c = paint(t, (oy * dx - ox * dy) / (len * r));
      p.px(x, y, lit > 0.42 ? c[2] : lit < -0.34 ? c[0] : c[1]);
    }
  }
}

/** A closed hand, with its thumb and the line of the fingers. */
export function fist(p: RigPainter, elbow: Pt, hand: Pt, z: number, r: number, c: Ramp): void {
  const d = Math.hypot(hand[0] - elbow[0], hand[1] - elbow[1]) || 1;
  const [ux, uy] = [(hand[0] - elbow[0]) / d, (hand[1] - elbow[1]) / d];
  const at = (f: number, s: number): Pt => [hand[0] + (ux * f - uy * s) * z, hand[1] + (uy * f + ux * s) * z];
  p.limb(at(-0.4, 0), at(0.7, 0), r * z, r * 0.92 * z, c);
  dot(p, at(r * 0.62, 0.9), z, c[0]);
  dot(p, at(r * 0.62, -0.9), z, c[0]);
  seam(p, at(-0.9, -0.2), at(0.3, -0.2), z, c[2]);
  p.end();
}
