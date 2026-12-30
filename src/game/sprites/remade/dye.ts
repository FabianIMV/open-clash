// ============================================================================
// Details over what the rig has already painted, with no line around them:
// bandages, straps, trims, soles and marks that follow a limb.
// ============================================================================

import type { RGBA } from '../pixels';
import type { Pt, Ramp, RigPainter } from '../rig';

/**
 * Changes the cloth of a piece that is already painted, only where it can be
 * seen: what is not `from` stays. `to` gets how far it is from `a`, and the
 * side (-1 to 1; going forward, 1 is below).
 */
export function dye(p: RigPainter, a: Pt, b: Pt, r: number, z: number, from: Ramp, to: (d: number, side: number) => Ramp | null): void {
  const { data, w } = p.out;
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [ux, uy] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long];
  const m = r * z;
  const tones = from.map((c) => (c[0] << 16) | (c[1] << 8) | c[2]);
  for (let y = Math.floor(Math.min(a[1], b[1]) - m); y <= Math.max(a[1], b[1]) + m; y++) {
    for (let x = Math.floor(Math.min(a[0], b[0]) - m); x <= Math.max(a[0], b[0]) + m; x++) {
      if (x < 0 || x >= w) continue;
      const i = (y * w + x) * 4;
      const tone = tones.indexOf((data[i] << 16) | (data[i + 1] << 8) | data[i + 2]);
      if (tone < 0) continue;
      const d = (x - a[0]) * ux + (y - a[1]) * uy;
      const side = ((y - a[1]) * ux - (x - a[0]) * uy) / m;
      if (d < -m || d > long + m || Math.abs(side) > 1) continue;
      const c = to(d / z, side);
      if (c) data.set(c[tone], i);
    }
  }
}

/** A drawing of one color over what is painted, a letter for each pixel. */
export function stamp(p: RigPainter, at: Pt, z: number, rows: string[], c: RGBA): void {
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] === '.') continue;
      const [px, py] = [Math.round(at[0] + (x - row.length / 2) * z), Math.round(at[1] + (y - rows.length / 2) * z)];
      for (let k = 0; k < z * z; k++) if (p.out.alpha(px + (k % z), py + Math.floor(k / z)) > 0) p.out.set(px + (k % z), py + Math.floor(k / z), c);
    }
  });
}

/** From the heel to the toes, as the rig paints the shoe. */
export function sole(knee: Pt, foot: Pt, z: number): [Pt, Pt] {
  const d = Math.hypot(foot[0] - knee[0], foot[1] - knee[1]) || 1;
  const [nx, ny] = [((foot[1] - knee[1]) / d) * z, (-(foot[0] - knee[0]) / d) * z];
  return [[foot[0] - nx, foot[1] - ny], [foot[0] + nx * 3.6, foot[1] + ny * 3.6]];
}
