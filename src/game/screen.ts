/**
 * The screen as the game sees it: always landscape. Coming back to the app, a
 * phone can say for a moment that it is upright (or give the margins of one),
 * and with those numbers the buttons landed on top of the pad.
 */

export interface Insets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface Screen {
  width: number;
  height: number;
  insets: Insets;
}

/** `last` is what this returned before: it stays while the numbers make no sense. */
export function landscape(width: number, height: number, insets: Insets, last: Screen | null): Screen {
  const upright = width < height;
  // The notch is at one side in landscape, never at the top
  const turning = !upright && last !== null && insets.top > 30 && insets.left < 20 && insets.right < 20;
  if (!upright && !turning) {
    const same =
      last !== null &&
      last.width === width &&
      last.height === height &&
      last.insets.top === insets.top &&
      last.insets.right === insets.right &&
      last.insets.bottom === insets.bottom &&
      last.insets.left === insets.left;
    return same ? last : { width, height, insets: { top: insets.top, right: insets.right, bottom: insets.bottom, left: insets.left } };
  }
  if (last) return last;
  // Upright from the start: the same screen, lying down
  const side = Math.max(insets.top, insets.bottom);
  return { width: height, height: width, insets: { top: 0, right: side, bottom: 0, left: side } };
}
