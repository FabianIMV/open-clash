// ============================================================================
// Which directions the thumb asks for. Eight zones of about the same size, so
// a diagonal is as easy to find as a straight line, and each one holds on to
// the thumb a few degrees past its edge: a shaking thumb doesn't flicker.
// ============================================================================

export interface Dirs {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
}

/** Nothing happens this close to the center. */
export const DEAD = 11;

/** Degrees over (or under) the horizontal where up and down begin. */
const RISE = { up: 26, down: 24 };
/** Degrees where left and right end. */
const LEAN = 69;
/** How far past an edge a direction is kept. */
const GRIP = 5;

/** `dx`, `dy`: from the center of the pad to the thumb. `was`: what was held. */
export function steerStick(dx: number, dy: number, was: Dirs): Dirs {
  if (Math.hypot(dx, dy) <= DEAD) return { left: false, right: false, up: false, down: false };
  const a = (Math.atan2(Math.abs(dy), Math.abs(dx)) * 180) / Math.PI;
  const beside = (held: boolean) => a < LEAN + (held ? GRIP : 0);
  const off = (from: number, held: boolean) => a > from - (held ? GRIP : 0);
  return {
    left: dx < 0 && beside(was.left),
    right: dx > 0 && beside(was.right),
    up: dy < 0 && off(RISE.up, was.up),
    down: dy > 0 && off(RISE.down, was.down),
  };
}

/** Where the held direction points, in degrees clockwise from the right; null in the center. */
export function aimOf(d: Dirs): number | null {
  const x = Number(d.right) - Number(d.left);
  const y = Number(d.down) - Number(d.up);
  return x || y ? (Math.atan2(y, x) * 180) / Math.PI : null;
}
