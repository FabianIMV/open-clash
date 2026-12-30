// ============================================================================
// What a costume is made of, and the pieces that several of them share. A
// costume is a `Kit`: the size of the body, the cloth of each limb, and what is
// painted behind, over and in front of it. The costumes are in `costumes.ts`,
// `remade/`, `bosses/` and `inverse/`.
// ============================================================================

import { hex, mix } from './pixels';
import type { Body, Bones, FullPose, Pt, Ramp, RigPainter } from './rig';

export interface Colors {
  skin: string;
  hair: string;
  primary: string;
  secondary: string;
  accent: string;
  metal: string;
  boot: string;
  glow: string;
}

export interface Kit {
  body: Body;
  upper: Ramp; // upper arm
  fore: Ramp; // forearm
  hand: Ramp;
  handR: number;
  thigh: Ramp;
  shin: Ramp;
  boot: Ramp;
  bootR: number;
  trunk: (u: number, v: number) => Ramp;
  /** Before the body: capes, tails, halos. */
  behind?: (p: RigPainter, b: Bones, pose: FullPose, phase: number) => void;
  /** Over the trunk, under the head. */
  over?: (p: RigPainter, b: Bones, pose: FullPose, phase: number) => void;
  /** After the near arm. */
  front?: (p: RigPainter, b: Bones, pose: FullPose) => void;
  /** Weapon in the near hand, before that arm. */
  weapon?: (p: RigPainter, b: Bones, pose: FullPose) => void;
}

export const RAD = Math.PI / 180;
export const along = (a: Pt, deg: number, d: number): Pt => [a[0] + Math.cos(deg * RAD) * d, a[1] - Math.sin(deg * RAD) * d];
export const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Cloth over the thighs, from the hips to `k` of the way to the knees. */
export function skirt(p: RigPainter, b: Bones, k: number, r: number, c: Ramp): void {
  const z = b.zoom;
  p.limb(b.hipN, lerp(b.hipN, b.kneeN, k), r * z, (r + 0.6) * z, c);
  p.limb(b.hipF, lerp(b.hipF, b.kneeF, k), r * z, (r + 0.4) * z, c);
  p.end();
}

/** The far arm and leg, in the shade. */
export function dark(c: Ramp): Ramp {
  const n = hex('#1b1035');
  return [mix(c[0], n, 0.35), mix(c[1], n, 0.32), mix(c[2], n, 0.38)];
}

/** A shoulder guard like a tusk, from the shoulder up and back. */
export function tusk(p: RigPainter, at: Pt, z: number, deg: number, long: number, r: number, c: Ramp, rim: Ramp): void {
  const mid = along(at, deg, long * 0.55 * z);
  const tip = along(mid, deg - 26, long * 0.5 * z);
  p.limb(at, mid, r * z, r * 0.82 * z, rim);
  p.limb(mid, tip, r * 0.82 * z, 0.5 * z, rim);
  p.limb([at[0] + 0.5 * z, at[1] - 0.6 * z], [mid[0] + 0.6 * z, mid[1] - 0.4 * z], (r - 1.4) * z, (r * 0.82 - 1.3) * z, c);
  p.end();
}

/** Claws at the end of an arm. */
export function claws(p: RigPainter, elbow: Pt, hand: Pt, z: number, long: number, c: Ramp): void {
  const a = Math.atan2(-(hand[1] - elbow[1]), hand[0] - elbow[0]) / RAD;
  for (const s of [-32, 0, 32]) p.limb(along(hand, a + s, 2.2 * z), along(hand, a + s * 0.55, long * z), 1.1 * z, 0.4 * z, c);
  p.end();
}
