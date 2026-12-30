// ============================================================================
// How a beast moves. Every inverse form starts from here: hunched, with long
// arms, and with the poses that go with the style of each of its moves. Each
// one replaces what it does in its own way, in its own file.
// ============================================================================

import { INVERSE_MOVES, type FighterId } from '../../types';
import type { Book } from '../art';
import type { Pose } from '../rig';

const LOW: Pose = { hip: [-1, 11], lean: 34, tilt: -22, footN: [-11, 0], footF: [9, 0], handN: [4, 12], handF: [14, 8] };

const BEAST: Book = {
  stand: { hip: [0, 4], lean: 26, tilt: -14, footN: [-11, 0], footF: [9, 0], handN: [3, 12], handF: [14, 7], wind: [8, -3] },
  crouch: LOW,
  jump_up: { hip: [0, 0], lean: 22, tilt: -10, footN: [-9, 3], footF: [4, 9], handN: [-3, 10], handF: [13, 1], wind: [5, -11] },
  jump_top: { hip: [0, -1], lean: 28, tilt: -16, footN: [-9, 9], footF: [6, 12], handN: [6, 8], handF: [15, 3], wind: [8, 0] },
  jump_fall: { hip: [0, 0], lean: 18, tilt: -8, footN: [-9, 5], footF: [5, 8], handN: [-8, -5], handF: [13, -6], wind: [5, 10] },
  dash: { hip: [4, 6], lean: 58, tilt: -30, footN: [-16, 5], footF: [6, 1], handN: [6, 15], handF: [16, 10], wind: [14, 2] },
  backdash: { hip: [-4, 3], lean: 10, tilt: -8, footN: [-8, 2], footF: [11, 6], handN: [8, 6], handF: [14, 0], wind: [-4, 2] },
  block: { hip: [-3, 5], lean: 12, tilt: 6, footN: [-11, 0], footF: [7, 0], handN: [10, -4], handF: [12, -8] },
  block_low: { ...LOW, lean: 20, tilt: 4, handN: [10, -2], handF: [12, -6] },
  parry: { hip: [0, 3], lean: 18, tilt: -16, footN: [-11, 0], footF: [10, 0], handN: [6, 6], handF: [17, -4], face: 'shout', wind: [12, 2] },

  light_a: { hip: [0, 4], lean: 18, tilt: -8, handN: [2, 8], handF: [4, 0] },
  light_c: { hip: [6, 4], lean: 32, tilt: -18, footF: [14, 0], footN: [-10, 0], handN: [2, 9], handF: [19, 0], wind: [12, -2], arcs: [{ at: [12, 26], r: 17, from: 110, to: -30, thick: 5 }] },
  light2_c: { hip: [7, 4], lean: 36, tilt: -20, footF: [14, 0], footN: [-11, 0], handN: [19, 2], handF: [6, 6], face: 'shout', wind: [12, -1], arcs: [{ at: [11, 26], r: 18, from: -50, to: 90, thick: 5 }] },
  low_a: { ...LOW, footF: [5, 1], handF: [6, 6] },
  low_c: { ...LOW, hip: [2, 12], lean: 48, handF: [20, 12], handN: [2, 13], wind: [9, 4], arcs: [{ at: [9, 7], r: 23, from: 200, to: 350, thick: 5, flat: 0.3 }] },
  heavy_a: { hip: [-4, 3], lean: 4, tilt: -12, footN: [-12, 0], footF: [7, 0], handN: [-13, -7], handF: [11, 4], face: 'shout', wind: [4, -5] },
  heavy_c: { hip: [8, 6], lean: 44, tilt: -18, footF: [17, 0], footN: [-13, 0], handN: [19, 7], handF: [2, 9], face: 'shout', wind: [15, 0], arcs: [{ at: [9, 28], r: 27, from: 140, to: -40, thick: 8 }, { at: [11, 26], r: 22, from: 120, to: -44, thick: 4 }] },
  sweep_a: { ...LOW, hip: [-4, 11], handN: [-12, 8], handF: [8, 10] },
  sweep_c: { ...LOW, hip: [3, 13], lean: 52, handN: [18, 13], handF: [-4, 9], face: 'shout', wind: [8, 8], arcs: [{ at: [3, 5], r: 33, from: 200, to: 350, thick: 8, flat: 0.26 }] },
  air_light_c: { hip: [2, -1], lean: 34, tilt: -20, footN: [-10, 9], footF: [2, 11], handN: [2, 8], handF: [18, 5], wind: [7, 6] },
  air_heavy_a: { hip: [0, -1], lean: 12, tilt: -14, footN: [-9, 8], footF: [3, 12], handN: [-12, -9], handF: [6, -11], face: 'shout', wind: [4, 6] },
  air_heavy_c: { hip: [3, 0], lean: 48, tilt: -14, footN: [-11, 11], footF: [-1, 13], handN: [16, 11], handF: [17, 5], face: 'shout', wind: [8, 10], arcs: [{ at: [6, 21], r: 27, from: 110, to: -60, thick: 8 }] },

  sky_a: { hip: [0, -2], lean: 6, tilt: -18, footN: [-7, 10], footF: [5, 13], handN: [-13, -8], handF: [10, -11], face: 'shout', wind: [4, -10] },
  sky_c: { hip: [3, 1], lean: 58, tilt: -26, footN: [-13, 11], footF: [-4, 13], handN: [15, 12], handF: [18, 7], face: 'shout', wind: [7, 14], arcs: [{ at: [10, 18], r: 25, from: 120, to: -70, thick: 9 }] },

  power_a: { hip: [0, 10], lean: 40, tilt: 14, footN: [-12, 0], footF: [11, 0], handN: [2, 13], handF: [11, 12], wind: [3, -10] },
  power_b: { hip: [0, 0], lean: 2, tilt: -34, footN: [-13, 1], footF: [13, 1], handN: [-15, 3], handF: [16, 0], face: 'shout', wind: [2, -17] },

  throw_a: { hip: [5, 4], lean: 30, tilt: -14, footF: [14, 0], footN: [-11, 0], handN: [17, 2], handF: [19, -2], face: 'shout' },
  throw_b: { hip: [-1, 4], lean: -6, tilt: -20, footN: [-12, 0], footF: [10, 0], handN: [9, -12], handF: [13, -11], face: 'shout' },
  throw_c: { hip: [6, 6], lean: 46, tilt: -10, footF: [15, 0], footN: [-12, 0], handN: [18, 11], handF: [17, 7], face: 'shout', wind: [12, 4] },

  hit_a: { hip: [-4, 3], lean: -8, tilt: -20, footN: [-11, 0], footF: [8, 0], handN: [-4, 5], handF: [11, -3], face: 'hurt', wind: [-8, -2] },
  hit_b: { hip: [-6, 5], lean: 40, tilt: 16, footN: [-13, 0], footF: [7, 0], handN: [9, 13], handF: [14, 9], face: 'hurt', wind: [-9, 4] },
  hit_low: { ...LOW, lean: 8, tilt: -18, handN: [-4, 6], handF: [11, 0], face: 'hurt' },
  stagger: { hip: [-4, 3], lean: -16, tilt: -20, footN: [-13, 0], footF: [8, 3], handN: [-13, -4], handF: [8, -11], face: 'hurt', wind: [-6, 3] },
  getup_a: { hip: [-3, 13], lean: 52, tilt: -26, footN: [-11, 0], footF: [7, 0], handN: [6, 14], handF: [15, 11] },

  win_a: { hip: [0, 6], lean: 30, tilt: 10, footN: [-11, 0], footF: [9, 0], handN: [3, 13], handF: [13, 10], wind: [7, -8] },
  // A howl
  win_b: { hip: [0, 0], lean: -4, tilt: -40, footN: [-10, 0], footF: [10, 0], handN: [-12, 6], handF: [14, 5], face: 'shout', wind: [8, -4] },
};

/** The three moments of a move: gets ready, strikes, and what comes after. */
type Three = [a: Pose, c: Pose, d: Pose];

/** What each style looks like, for X and down + X. */
const STYLES: Record<string, Three> = {
  pounce: [
    { hip: [-3, 13], lean: 50, tilt: -30, footN: [-10, 0], footF: [5, 0], handN: [6, 15], handF: [14, 13], wind: [2, 4] },
    { hip: [4, 0], lean: 66, tilt: -40, footN: [-17, 6], footF: [-10, 10], handN: [17, 7], handF: [20, 1], face: 'shout', wind: [15, 3] },
    { hip: [2, 11], lean: 52, tilt: -26, footN: [-13, 0], footF: [7, 0], handN: [15, 14], handF: [18, 11], face: 'shout', wind: [8, 8] },
  ],
  charge: [
    { hip: [-5, 7], lean: 40, tilt: 8, footN: [-14, 0], footF: [4, 2], handN: [2, 12], handF: [9, 10], wind: [3, -3] },
    { hip: [7, 7], lean: 66, tilt: -10, footN: [-17, 5], footF: [13, 0], handN: [2, 14], handF: [8, 13], face: 'shout', wind: [16, 0], arcs: [{ at: [17, 24], r: 20, from: 90, to: -70, thick: 6 }] },
    { hip: [7, 5], lean: 62, tilt: -6, footN: [8, 1], footF: [-14, 6], handN: [10, 14], handF: [0, 13], face: 'shout', wind: [16, 2], arcs: [{ at: [17, 24], r: 22, from: 90, to: -70, thick: 6 }] },
  ],
  rend: [
    { hip: [-4, 4], lean: 8, tilt: -14, footN: [-12, 0], footF: [7, 0], handN: [-13, -8], handF: [2, -11], face: 'shout', wind: [4, -5] },
    { hip: [8, 6], lean: 42, tilt: -18, footF: [17, 0], footN: [-13, 0], handN: [19, 7], handF: [-3, 0], face: 'shout', wind: [15, 0], arcs: [{ at: [10, 28], r: 28, from: 130, to: -46, thick: 8 }] },
    { hip: [9, 5], lean: 36, tilt: -16, footF: [17, 0], footN: [-12, 0], handN: [0, 8], handF: [20, -5], face: 'shout', wind: [15, -2], arcs: [{ at: [10, 26], r: 28, from: -56, to: 110, thick: 8 }] },
  ],
  roar: [
    { hip: [-2, 9], lean: 44, tilt: 14, footN: [-12, 0], footF: [9, 0], handN: [2, 13], handF: [11, 12], wind: [3, -6] },
    { hip: [1, 3], lean: 16, tilt: -36, footN: [-13, 0], footF: [12, 0], handN: [-13, 6], handF: [16, 5], face: 'shout', wind: [6, -14] },
    { hip: [2, 4], lean: 22, tilt: -28, footN: [-13, 0], footF: [12, 0], handN: [-12, 8], handF: [16, 7], face: 'shout', wind: [5, -12] },
  ],
  // The far hand is what it does while it breathes in; then it bites
  inhale: [
    { hip: [-3, 5], lean: 6, tilt: -20, footN: [-12, 0], footF: [8, 0], handN: [-10, 5], handF: [10, 1], wind: [-2, -4] },
    { hip: [10, 7], lean: 58, tilt: -30, footF: [18, 0], footN: [-13, 0], handN: [15, 9], handF: [18, 4], face: 'hurt', wind: [16, 0], arcs: [{ at: [19, 26], r: 16, from: 120, to: -80, thick: 7 }] },
    { hip: [1, 5], lean: 24, tilt: -26, footN: [-14, 0], footF: [11, 0], handN: [-9, 9], handF: [12, 8], face: 'shout', wind: [-13, 0] },
  ],
  burrow: [
    { hip: [2, 12], lean: 76, tilt: 6, footN: [-12, 3], footF: [-4, 0], handN: [14, 17], handF: [18, 15], wind: [4, 12] },
    { hip: [1, -2], lean: 4, tilt: -34, footN: [-6, 3], footF: [6, 8], handN: [-6, -14], handF: [13, -13], face: 'shout', wind: [2, 14], arcs: [{ at: [4, 26], r: 31, from: -80, to: 100, thick: 10 }] },
    { hip: [0, 2], lean: 18, tilt: -20, footN: [-11, 0], footF: [9, 0], handN: [-6, 0], handF: [14, -4], wind: [3, 8] },
  ],
  breath: [
    { hip: [-4, 4], lean: 0, tilt: -26, footN: [-13, 0], footF: [7, 0], handN: [-9, 7], handF: [9, 7], wind: [-3, -6] },
    { hip: [4, 6], lean: 40, tilt: -26, footF: [15, 0], footN: [-13, 0], handN: [-6, 11], handF: [13, 11], face: 'shout', wind: [14, -2] },
    { hip: [3, 6], lean: 36, tilt: -22, footF: [15, 0], footN: [-13, 0], handN: [-6, 12], handF: [12, 12], face: 'shout', wind: [12, -3] },
  ],
  swarm: [
    { hip: [-2, 6], lean: 34, tilt: 6, footN: [-12, 0], footF: [8, 0], handN: [2, 4], handF: [6, 2], wind: [2, -6] },
    { hip: [3, 3], lean: 12, tilt: -24, footF: [13, 0], footN: [-12, 0], handN: [-11, -9], handF: [19, -5], face: 'shout', wind: [13, -4] },
    { hip: [3, 3], lean: 14, tilt: -20, footF: [13, 0], footN: [-12, 0], handN: [-12, -4], handF: [18, 1], face: 'shout', wind: [12, 0] },
  ],
  // A turn, with what it has behind
  tail: [
    { hip: [-2, 10], lean: 20, tilt: -8, footN: [-11, 0], footF: [5, 0], handN: [-6, 10], handF: [8, 9], wind: [-6, -2], prop: 'coil' },
    { hip: [2, 13], lean: 50, tilt: -30, footN: [-13, 0], footF: [9, 0], handN: [9, 16], handF: [13, 14], face: 'shout', wind: [12, 6], prop: 'lash', arcs: [{ at: [6, 6], r: 50, from: 200, to: 350, thick: 9, flat: 0.2 }] },
    { hip: [1, 11], lean: 40, tilt: -20, footN: [-12, 0], footF: [9, 0], handN: [7, 14], handF: [13, 12], wind: [8, 4], prop: 'lash' },
  ],
  sting: [
    { hip: [-3, 6], lean: 14, tilt: -8, footN: [-12, 0], footF: [7, 0], handN: [4, 9], handF: [11, 5], wind: [-5, -8], prop: 'coil' },
    { hip: [4, 9], lean: 56, tilt: -34, footF: [13, 0], footN: [-13, 0], handN: [10, 14], handF: [15, 12], face: 'shout', wind: [8, -10], prop: 'lash', arcs: [{ at: [6, 22], r: 50, from: 130, to: -16, thick: 9 }] },
    { hip: [3, 8], lean: 46, tilt: -26, footF: [12, 0], footN: [-13, 0], handN: [8, 13], handF: [14, 11], wind: [6, -8], prop: 'lash' },
  ],
};

/** And for the Super, that has four: gets ready, one side, the other side, the last. */
const SUPERS: Record<string, [Pose, Pose, Pose, Pose]> = {
  frenzy: [
    { hip: [-4, 11], lean: 42, tilt: -26, footN: [-13, 0], footF: [6, 0], handN: [2, 14], handF: [12, 12], face: 'shout', wind: [3, -10] },
    { hip: [8, 5], lean: 46, tilt: -22, footF: [17, 0], footN: [-15, 2], handN: [19, 6], handF: [-6, -4], face: 'shout', wind: [16, 0], arcs: [{ at: [8, 26], r: 34, from: 150, to: -50, thick: 9 }, { at: [6, 24], r: 28, from: 120, to: -60, thick: 5 }] },
    { hip: [8, 4], lean: 36, tilt: -18, footF: [16, 0], footN: [-14, 0], handN: [-6, 2], handF: [20, -6], face: 'shout', wind: [16, 3], arcs: [{ at: [8, 26], r: 34, from: -70, to: 120, thick: 9 }, { at: [6, 24], r: 28, from: -80, to: 90, thick: 5 }] },
    { hip: [8, 8], lean: 56, tilt: -26, footF: [18, 0], footN: [-14, 0], handN: [18, 10], handF: [20, 4], face: 'shout', wind: [17, -3], arcs: [{ at: [6, 25], r: 42, from: 180, to: -60, thick: 14 }] },
  ],
  beam: [
    { hip: [-4, 6], lean: -4, tilt: -34, footN: [-14, 0], footF: [8, 0], handN: [-12, 6], handF: [10, 6], wind: [-6, -10] },
    { hip: [3, 8], lean: 38, tilt: -26, footF: [15, 0], footN: [-15, 0], handN: [-3, 13], handF: [15, 13], face: 'shout', wind: [15, -5] },
    { hip: [2, 8], lean: 36, tilt: -24, footF: [15, 0], footN: [-15, 0], handN: [-4, 14], handF: [14, 14], face: 'shout', wind: [16, -2] },
    { hip: [1, 7], lean: 30, tilt: -16, footF: [14, 0], footN: [-14, 0], handN: [-3, 13], handF: [13, 12], face: 'shout', wind: [10, -4] },
  ],
  eruption: [
    { hip: [-1, -1], lean: -8, tilt: -30, footN: [-12, 0], footF: [10, 0], handN: [-9, -14], handF: [10, -15], face: 'shout', wind: [3, -14] },
    { hip: [3, 12], lean: 58, tilt: -24, footN: [-14, 0], footF: [12, 0], handN: [12, 17], handF: [17, 15], face: 'shout', wind: [6, -12] },
    { hip: [2, 9], lean: 44, tilt: -22, footN: [-14, 0], footF: [12, 0], handN: [9, 14], handF: [16, 13], face: 'shout', wind: [5, -14] },
    { hip: [1, 2], lean: 6, tilt: -38, footN: [-13, 0], footF: [12, 0], handN: [-13, -6], handF: [15, -8], face: 'shout', wind: [4, -16] },
  ],
  hunt: [
    { hip: [-2, 13], lean: 60, tilt: -34, footN: [-14, 0], footF: [6, 0], handN: [6, 16], handF: [15, 14], wind: [2, -8] },
    { hip: [5, 0], lean: 60, tilt: -34, footN: [-16, 7], footF: [-8, 11], handN: [18, 6], handF: [20, 0], face: 'shout', wind: [16, 2], arcs: [{ at: [10, 26], r: 30, from: 130, to: -60, thick: 9 }] },
    { hip: [5, 5], lean: 48, tilt: -28, footN: [-15, 3], footF: [15, 0], handN: [1, 6], handF: [20, 4], face: 'shout', wind: [16, 4], arcs: [{ at: [9, 24], r: 31, from: -60, to: 120, thick: 9 }] },
    { hip: [7, 8], lean: 58, tilt: -30, footF: [18, 0], footN: [-15, 0], handN: [19, 9], handF: [21, 3], face: 'shout', wind: [17, -2], arcs: [{ at: [8, 25], r: 40, from: 170, to: -70, thick: 13 }] },
  ],
};

/** The poses of a beast that fights like the inverse form of `id`. */
export function inverseBase(id: FighterId): Book {
  const [x, down, best] = INVERSE_MOVES[id];
  const book = { ...BEAST };
  for (const [name, style] of [['special', x], ['skill', down]]) {
    const [a, c, d] = STYLES[style];
    Object.assign(book, { [`${name}_a`]: a, [`${name}_c`]: c, [`${name}_d`]: d });
  }
  const [a, b, c, d] = SUPERS[best];
  return { ...book, super_a: a, super_b: b, super_c: c, super_d: d };
}
