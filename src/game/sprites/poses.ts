// ============================================================================
// Key poses. `BASE` is shared by everybody and each fighter replaces what is
// its own: how it stands, swings, casts and celebrates.
// ============================================================================

import { isMix, partsOf, type Parts } from '../mix';
import { isBeast, isFusion, INVERSE_FIRST, type AnyId, type FighterId } from '../types';
import type { Book } from './art';
import { BOSS_ART } from './bosses';
import { FUSION_ART } from './fusion';
import { INVERSE_ART } from './inverse';
import { inverseBase } from './inverse/base';
import { REMADE } from './remade';
import { STAND, tween, type FullPose, type Pose } from './rig';

const CROUCH: Pose = { hip: [-1, 10], lean: 18, footN: [-9, 0], footF: [9, 0], handN: [7, 3], handF: [11, -2] };
const LYING: Pose = { hip: [0, 16.5], spin: -90, lean: 0, footN: [3, -18], footF: [-1, -17], handN: [-6, 5], handF: [6, 9], face: 'hurt', tilt: 0, wind: [2, 6] };

const BASE: Book = {
  stand: {},
  crouch: CROUCH,
  jump_up: { hip: [0, -1], lean: 6, footN: [-6, 3], footF: [5, 9], handN: [-6, 6], handF: [11, 2], wind: [5, -11] },
  jump_top: { hip: [0, -1], lean: 10, footN: [-5, 9], footF: [7, 12], handN: [4, 4], handF: [11, 0], wind: [8, 0] },
  jump_fall: { hip: [0, 0], lean: 4, footN: [-7, 4], footF: [6, 7], handN: [-7, -5], handF: [10, -5], wind: [5, 10] },
  dash: { hip: [3, 2], lean: 32, footN: [-14, 4], footF: [8, 0], handN: [-8, 5], handF: [7, 6], tilt: 12, wind: [13, 3] },
  backdash: { hip: [-3, 0], lean: -8, footN: [-7, 2], footF: [11, 5], handN: [6, 0], handF: [11, -3], wind: [-4, 2] },
  block: { hip: [-2, 2], lean: -3, footN: [-10, 0], footF: [6, 0], handN: [9, -5], handF: [10, -9], tilt: -4 },
  block_low: { ...CROUCH, lean: 8, handN: [9, -4], handF: [10, -8] },
  parry: { hip: [0, 1], lean: 4, footN: [-10, 0], footF: [9, 0], handN: [4, 3], handF: [15, -5], face: 'shout', wind: [12, 2] },

  light_a: { hip: [1, 1], lean: 2, handN: [2, 4], handF: [5, 1] },
  light_c: { hip: [5, 2], lean: 16, footF: [13, 0], footN: [-8, 0], handN: [5, 2], handF: [17, -2], wind: [12, -2] },
  light2_c: { hip: [6, 2], lean: 20, footF: [13, 0], footN: [-9, 0], handN: [17, -1], handF: [5, 1], face: 'shout', wind: [12, -1] },
  low_a: { ...CROUCH, footF: [6, 2] },
  low_c: { ...CROUCH, hip: [-3, 11], lean: 6, footF: [19, 1], footN: [-8, 0], wind: [9, 4] },
  heavy_a: { hip: [-3, 2], lean: -10, footN: [-10, 0], footF: [7, 0], handN: [-11, -3], handF: [10, 0], wind: [4, -4] },
  heavy_c: { hip: [7, 3], lean: 24, footF: [15, 0], footN: [-11, 0], handN: [17, 0], handF: [2, 5], face: 'shout', wind: [14, 0], arcs: [{ at: [9, 30], r: 21, from: 150, to: -8, thick: 7 }] },
  sweep_a: { ...CROUCH, hip: [-3, 11], lean: 24, footF: [2, 1], handN: [-8, 8] },
  sweep_c: { hip: [-4, 12], lean: -22, footF: [16, 0], footN: [-7, 0], handN: [-10, 12], handF: [8, -1], face: 'shout', wind: [8, 8], arcs: [{ at: [2, 4], r: 28, from: 200, to: 350, thick: 7, flat: 0.28 }] },
  air_light_c: { hip: [2, -1], lean: -6, footN: [-3, 11], footF: [15, 3], handN: [-6, 2], handF: [8, 0], wind: [7, 6] },
  air_heavy_a: { hip: [0, -1], lean: 18, footN: [-8, 8], footF: [3, 12], handN: [-9, -6], handF: [8, 0], wind: [4, 6] },
  air_heavy_c: { hip: [3, -1], lean: -16, footN: [1, 12], footF: [18, 1], handN: [-11, 1], handF: [3, -5], face: 'shout', wind: [8, 9], arcs: [{ at: [3, 17], r: 23, from: 70, to: -48, thick: 7 }] },

  cast_a: { hip: [-2, 2], lean: -8, footN: [-10, 0], footF: [7, 0], handN: [-6, 4], handF: [-3, 2] },
  cast_c: { hip: [4, 3], lean: 18, footF: [13, 0], footN: [-10, 0], handN: [15, 1], handF: [17, -3], face: 'shout', wind: [14, 0] },
  special_a: {},
  special_c: {},
  special_d: {},
  skill_a: {},
  skill_c: {},
  skill_d: {},

  // Air power: how it waits up there, and how it comes down
  sky_a: { hip: [0, -2], lean: -12, tilt: -8, footN: [-4, 9], footF: [6, 13], handN: [-9, -11], handF: [8, -12], face: 'shout', wind: [4, -10] },
  sky_c: { hip: [2, 0], lean: 34, footN: [-10, 10], footF: [3, 12], handN: [13, 9], handF: [16, 5], face: 'shout', wind: [6, 14] },
  sky_d: {},

  charge: { hip: [0, 4], lean: 0, footN: [-11, 0], footF: [10, 0], handN: [-8, 7], handF: [9, 7], face: 'shout', wind: [4, -14], tilt: -8 },
  // Awakening: gathers the light, and lets it out
  power_a: { hip: [0, 7], lean: 20, tilt: 16, footN: [-10, 0], footF: [10, 0], handN: [4, 7], handF: [9, 6], wind: [3, -10] },
  power_b: { hip: [0, -3], lean: -8, tilt: -14, footN: [-9, 2], footF: [10, 3], handN: [-13, 3], handF: [13, 2], face: 'shout', wind: [2, -16] },
  super_a: {},
  super_b: {},
  super_c: {},
  super_d: {},

  throw_a: { hip: [4, 2], lean: 16, footF: [13, 0], handN: [15, -1], handF: [17, -4] },
  throw_b: { hip: [-1, 3], lean: -10, footN: [-10, 0], footF: [9, 0], handN: [8, -13], handF: [12, -12], face: 'shout' },
  throw_c: { hip: [5, 4], lean: 30, footF: [14, 0], handN: [17, 6], handF: [16, 3], face: 'shout', wind: [12, 4] },

  hit_a: { hip: [-3, 1], lean: -18, tilt: -16, footN: [-9, 0], footF: [8, 0], handN: [-4, 0], handF: [9, -5], face: 'hurt', wind: [-8, -2] },
  hit_b: { hip: [-6, 3], lean: 26, tilt: 14, footN: [-11, 0], footF: [7, 0], handN: [9, 9], handF: [13, 5], face: 'hurt', wind: [-9, 4] },
  hit_low: { ...CROUCH, lean: -6, tilt: -14, handN: [-5, 1], handF: [8, -4], face: 'hurt' },
  stagger: { hip: [-4, 2], lean: -24, tilt: -12, footN: [-12, 0], footF: [7, 3], handN: [-12, -6], handF: [5, -12], face: 'hurt', wind: [-6, 3] },
  air_a: { hip: [0, 4], spin: -46, lean: -12, footN: [2, -6], footF: [12, 2], handN: [6, -6], handF: [11, -8], face: 'hurt', wind: [-4, -6] },
  air_b: { hip: [0, 6], spin: -88, lean: -10, footN: [2, -9], footF: [9, -4], handN: [4, -10], handF: [10, -9], face: 'hurt', wind: [0, -8] },
  down: LYING,
  getup_a: { hip: [-3, 13], lean: 44, tilt: -20, footN: [-9, 0], footF: [7, 0], handN: [6, 14], handF: [13, 10] },

  win_a: { hip: [0, 0], lean: 0, footN: [-6, 0], footF: [6, 0], handN: [-7, 9], handF: [7, 9], wind: [7, -8] },
  win_b: { hip: [0, 0], lean: -4, footN: [-7, 0], footF: [7, 0], handN: [-2, -15], handF: [8, 8], face: 'shout', wind: [8, -3] },
};

const OWN: Record<FighterId, Book> = {
  kairo: {
    // Falling Hawk: the heel first
    sky_a: { hip: [0, -4], lean: 24, footN: [-3, 14], footF: [5, 18], handN: [-8, -6], handF: [9, -5], wind: [6, -8] },
    sky_c: { hip: [2, -2], lean: -30, footN: [2, 14], footF: [21, 1], handN: [-13, -4], handF: [2, -6], face: 'shout', wind: [12, 12], arcs: [{ at: [10, 14], r: 23, from: 60, to: -60, thick: 9 }] },
    // Loose, on the balls of his feet
    stand: { hip: [0, 2], lean: 6, footN: [-9, 0], footF: [9, 1], handN: [6, 4], handF: [13, -2] },
    // The heavy is a high roundhouse
    heavy_a: { hip: [-1, 1], lean: -4, footN: [-4, 0], footF: [3, 8], handN: [5, 3], handF: [8, -2] },
    heavy_c: { hip: [3, 0], lean: -26, footN: [-2, 0], footF: [21, 23], handN: [-9, 4], handF: [6, 2], face: 'shout', wind: [10, 5], arcs: [{ at: [4, 24], r: 24, from: -70, to: 18, thick: 7 }] },
    special_a: { hip: [-1, 6], lean: 20, footN: [-9, 0], footF: [6, 0], handN: [-8, 4], handF: [8, 3] },
    // Gale Kick: he flies foot first
    special_c: { hip: [5, -3], lean: -48, footN: [6, 12], footF: [26, 17], handN: [-10, 5], handF: [4, -2], face: 'shout', wind: [15, 2], arcs: [{ at: [6, 18], r: 25, from: 95, to: -12, thick: 8 }] },
    special_d: { hip: [5, -3], lean: -40, footN: [25, 24], footF: [9, 8], handN: [-9, 6], handF: [3, 0], face: 'shout', wind: [15, -4], arcs: [{ at: [6, 20], r: 27, from: -60, to: 30, thick: 9 }] },
    skill_a: { ...CROUCH, hip: [0, 12], lean: 30, handN: [2, 10], handF: [8, 8] },
    // Rising Gust: fist to the sky, turning
    skill_c: { hip: [2, -2], lean: 4, footN: [-3, 2], footF: [5, 12], handN: [4, -17], handF: [2, 6], face: 'shout', wind: [3, -14], arcs: [{ at: [2, 30], r: 27, from: -100, to: 80, thick: 10 }] },
    skill_d: { hip: [0, -1], lean: -6, footN: [-5, 6], footF: [6, 9], handN: [-5, -12], handF: [9, -3], wind: [4, 8] },
    super_b: { hip: [2, 1], lean: 6, footN: [-3, 0], footF: [20, 16], handN: [-15, -2], handF: [15, -2], face: 'shout', wind: [14, 4], arcs: [{ at: [0, 20], r: 38, from: 190, to: 370, thick: 9, flat: 0.34 }, { at: [0, 34], r: 30, from: 10, to: 170, thick: 7, flat: 0.3 }] },
    super_c: { hip: [2, 1], lean: -6, footN: [3, 0], footF: [-18, 15], handN: [15, -3], handF: [-15, -1], face: 'shout', wind: [-14, 4], arcs: [{ at: [0, 28], r: 36, from: 190, to: 370, thick: 9, flat: 0.32 }, { at: [0, 12], r: 34, from: 10, to: 170, thick: 7, flat: 0.3 }] },
    super_d: { hip: [3, 0], lean: -30, footN: [-2, 0], footF: [19, 28], handN: [-10, 3], handF: [5, 3], face: 'shout', wind: [12, 8], arcs: [{ at: [2, 24], r: 38, from: -80, to: 88, thick: 14 }] },
    win_b: { hip: [0, 1], lean: 10, tilt: 8, footN: [-5, 0], footF: [5, 0], handN: [6, 3], handF: [9, 2], wind: [9, -2] },
  },
  bram: {
    // Meteor Hammer
    sky_a: { hip: [0, -3], lean: -18, footN: [-7, 10], footF: [6, 13], handN: [-3, -15], handF: [3, -14], weapon: 110, face: 'shout', wind: [3, -10] },
    sky_c: { hip: [0, -2], lean: 40, footN: [-10, 12], footF: [0, 15], handN: [10, 13], handF: [6, 11], weapon: -78, face: 'shout', wind: [2, 15], arcs: [{ at: [6, 20], r: 34, from: 120, to: -70, thick: 12, color: '#fb923c' }] },
    stand: { hip: [0, 1], lean: 4, footN: [-11, 0], footF: [10, 0], handN: [3, 8], handF: [10, 4], weapon: 52 },
    crouch: { ...CROUCH, handN: [2, 7], handF: [9, 3], weapon: 48 },
    light_c: { hip: [5, 2], lean: 18, footF: [14, 0], handN: [2, 8], handF: [18, -1], weapon: 140 },
    light2_c: { hip: [7, 2], lean: 26, footF: [14, 0], handN: [8, 8], handF: [14, 2], weapon: 20, face: 'shout' },
    // Overhead with the hammer
    heavy_a: { hip: [-3, 2], lean: -14, footN: [-11, 0], footF: [9, 0], handN: [-5, -13], handF: [3, -12], weapon: 130, face: 'shout' },
    heavy_c: { hip: [6, 5], lean: 34, footF: [15, 0], footN: [-12, 0], handN: [15, 5], handF: [11, 2], weapon: -8, face: 'shout', wind: [10, -6], arcs: [{ at: [5, 27], r: 36, from: 128, to: -28, thick: 11 }] },
    sweep_a: { ...CROUCH, lean: 30, handN: [-13, 5], handF: [-6, 6], weapon: 190 },
    sweep_c: { ...CROUCH, hip: [2, 11], lean: 30, handN: [14, 10], handF: [9, 9], weapon: -10, face: 'shout', arcs: [{ at: [2, 6], r: 38, from: 200, to: 350, thick: 9, flat: 0.24 }] },
    air_light_c: { hip: [2, -1], lean: 20, footN: [-6, 8], footF: [8, 8], handN: [0, 6], handF: [16, 6], weapon: 140 },
    air_heavy_a: { hip: [0, -1], lean: -10, footN: [-7, 7], footF: [5, 10], handN: [-5, -13], handF: [2, -12], weapon: 130 },
    air_heavy_c: { hip: [2, 0], lean: 36, footN: [-8, 9], footF: [4, 10], handN: [14, 8], handF: [10, 5], weapon: -40, face: 'shout', arcs: [{ at: [4, 24], r: 34, from: 110, to: -58, thick: 11 }] },
    special_a: { hip: [-4, 3], lean: -16, footN: [-12, 0], footF: [8, 0], handN: [-8, -12], handF: [0, -13], weapon: 150, face: 'shout' },
    special_c: { hip: [7, 6], lean: 40, footF: [16, 0], footN: [-12, 0], handN: [14, 8], handF: [10, 5], weapon: -22, face: 'shout', wind: [12, -6], arcs: [{ at: [6, 27], r: 38, from: 140, to: -40, thick: 13, color: '#fb923c' }] },
    special_d: { hip: [8, 2], lean: 10, footF: [16, 0], footN: [-10, 0], handN: [13, -8], handF: [9, -5], weapon: 52, face: 'shout', wind: [8, 8], arcs: [{ at: [8, 24], r: 40, from: -50, to: 74, thick: 14, color: '#fde047' }] },
    // Anvil Charge: shoulder first
    skill_a: { hip: [-4, 5], lean: 24, footN: [-12, 0], footF: [7, 0], handN: [-6, 8], handF: [8, 3], weapon: 170 },
    skill_c: { hip: [8, 5], lean: 46, footN: [-13, 3], footF: [15, 0], handN: [-4, 9], handF: [9, 7], weapon: 176, face: 'shout', tilt: 6, wind: [15, 0], arcs: [{ at: [16, 25], r: 22, from: 100, to: -60, thick: 8, color: '#fb923c' }] },
    skill_d: { hip: [4, 4], lean: 22, footN: [-11, 0], footF: [13, 0], handN: [0, 9], handF: [12, 5], weapon: 150 },
    super_b: { hip: [-3, 0], lean: -22, footN: [-11, 0], footF: [9, 0], handN: [-4, -15], handF: [2, -14], weapon: 120, face: 'shout', wind: [4, -14] },
    super_c: { hip: [7, 9], lean: 46, footF: [16, 0], footN: [-12, 0], handN: [13, 12], handF: [9, 9], weapon: -30, face: 'shout', wind: [8, -12], arcs: [{ at: [4, 26], r: 42, from: 150, to: -44, thick: 18, color: '#fb923c' }] },
    super_d: { hip: [6, 8], lean: 38, footF: [15, 0], footN: [-12, 0], handN: [13, 11], handF: [9, 8], weapon: -30, face: 'shout', wind: [6, -14] },
    win_a: { hip: [0, 0], lean: 0, footN: [-9, 0], footF: [9, 0], handN: [10, 8], handF: [13, 8], weapon: -90 },
    win_b: { hip: [0, 0], lean: -8, footN: [-9, 0], footF: [9, 0], handN: [0, -14], handF: [10, 8], weapon: 78, face: 'shout' },
  },
  vesper: {
    // Night Rain
    sky_a: { hip: [0, -3], lean: -14, footN: [-5, 10], footF: [6, 14], handN: [-12, -8], handF: [9, -9], prop: 'spark', wind: [4, -10] },
    sky_c: { hip: [2, -2], lean: 22, footN: [-9, 11], footF: [2, 15], handN: [14, 7], handF: [-8, -4], face: 'shout', wind: [6, 12], arcs: [{ at: [10, 22], r: 18, from: 130, to: -50, thick: 6 }] },
    // Low and sideways, a blade in each hand when it counts
    stand: { hip: [0, 3], lean: 14, footN: [-11, 0], footF: [9, 0], handN: [-4, 7], handF: [12, 2], wind: [10, -3] },
    light_c: { hip: [6, 3], lean: 22, footF: [14, 0], handN: [-7, 4], handF: [17, -1], prop: 'blade', weapon: 0 },
    light2_c: { hip: [6, 3], lean: 24, footF: [14, 0], handN: [16, 1], handF: [2, 4], prop: 'blade', weapon: 10, arcs: [{ at: [10, 28], r: 20, from: 110, to: -30, thick: 5 }] },
    heavy_a: { hip: [-2, 4], lean: 2, footN: [-10, 0], footF: [7, 0], handN: [-12, -4], handF: [-6, -6], prop: 'blade', weapon: 150 },
    heavy_c: { hip: [8, 5], lean: 34, footF: [17, 0], footN: [-12, 0], handN: [16, 5], handF: [16, -4], prop: 'blade', weapon: -10, face: 'shout', wind: [16, 2], arcs: [{ at: [10, 27], r: 25, from: 130, to: -36, thick: 7 }, { at: [8, 24], r: 28, from: 60, to: -20, thick: 4 }] },
    air_heavy_c: { hip: [2, -1], lean: 30, footN: [-9, 10], footF: [2, 12], handN: [13, 9], handF: [15, 3], prop: 'blade', weapon: -50, face: 'shout', wind: [8, 10], arcs: [{ at: [6, 22], r: 26, from: 90, to: -70, thick: 8 }] },
    special_a: { hip: [-3, 4], lean: -12, footN: [-10, 0], footF: [8, 0], handN: [-13, -2], handF: [9, -2], prop: 'spark' },
    special_c: { hip: [6, 4], lean: 28, footF: [15, 0], footN: [-11, 0], handN: [17, -1], handF: [-4, 6], face: 'shout', wind: [15, 0], arcs: [{ at: [10, 28], r: 20, from: 140, to: 0, thick: 6 }] },
    skill_a: { hip: [0, 8], lean: 26, footN: [-9, 0], footF: [8, 0], handN: [6, -2], handF: [9, -6], wind: [2, -12] },
    skill_c: { hip: [7, 5], lean: 32, footF: [16, 0], footN: [-11, 0], handN: [16, 2], handF: [15, -5], prop: 'blade', weapon: -6, face: 'shout', wind: [15, 3], arcs: [{ at: [8, 26], r: 29, from: 160, to: -40, thick: 9 }] },
    super_b: { hip: [7, 5], lean: 36, footF: [16, 0], footN: [-14, 2], handN: [16, 4], handF: [-8, 2], prop: 'blade', weapon: -14, face: 'shout', wind: [16, 0], arcs: [{ at: [6, 26], r: 34, from: 160, to: -40, thick: 9 }, { at: [2, 24], r: 36, from: 20, to: -120, thick: 5, color: '#e879f9' }] },
    super_c: { hip: [6, 3], lean: 12, footF: [14, 0], footN: [-12, 0], handN: [-9, -4], handF: [15, -9], prop: 'blade', weapon: 50, face: 'shout', wind: [14, 4], arcs: [{ at: [6, 24], r: 35, from: -70, to: 100, thick: 9, color: '#e879f9' }, { at: [4, 28], r: 30, from: 180, to: 30, thick: 5 }] },
    super_d: { hip: [8, 6], lean: 40, footF: [18, 0], footN: [-13, 0], handN: [16, 7], handF: [17, -2], prop: 'blade', weapon: -20, face: 'shout', wind: [16, -4], arcs: [{ at: [4, 26], r: 42, from: 190, to: -50, thick: 14 }] },
    win_b: { hip: [0, 1], lean: -4, footN: [-6, 0], footF: [7, 0], handN: [-5, 6], handF: [6, -9], tilt: -6, prop: '' },
  },
  cora: {
    // Harpoon Dive
    sky_a: { hip: [0, -3], lean: -10, footN: [-5, 11], footF: [6, 15], handN: [-8, -9], handF: [2, -9], weapon: -40, wind: [4, -10] },
    sky_c: { hip: [2, -4], lean: 44, footN: [-14, 16], footF: [-8, 22], handN: [8, 9], handF: [12, 14], weapon: -58, face: 'shout', wind: [6, 15], arcs: [{ at: [16, 12], r: 20, from: 60, to: -60, thick: 6 }] },
    // Lance held in both hands, tip at the rival
    stand: { hip: [0, 2], lean: 8, footN: [-10, 0], footF: [9, 0], handN: [-3, 6], handF: [9, 3], weapon: 14 },
    crouch: { ...CROUCH, handN: [-4, 5], handF: [8, 2], weapon: 12 },
    block: { hip: [-2, 2], lean: -3, footN: [-10, 0], footF: [6, 0], handN: [8, 2], handF: [9, -8], weapon: 80 },
    block_low: { ...CROUCH, lean: 6, handN: [8, 2], handF: [9, -7], weapon: 80 },
    light_a: { hip: [-1, 2], lean: 2, handN: [-8, 4], handF: [4, 3], weapon: 4 },
    light_c: { hip: [5, 3], lean: 18, footF: [14, 0], handN: [5, 4], handF: [15, 1], weapon: 2 },
    light2_c: { hip: [6, 3], lean: 20, footF: [14, 0], handN: [6, 3], handF: [16, -2], weapon: 14, face: 'shout' },
    low_a: { ...CROUCH, handN: [-8, 6], handF: [3, 6], weapon: -4 },
    low_c: { ...CROUCH, hip: [2, 11], lean: 26, handN: [6, 8], handF: [15, 8], weapon: -8 },
    heavy_a: { hip: [-4, 3], lean: -8, footN: [-12, 0], footF: [7, 0], handN: [-12, 2], handF: [0, 2], weapon: 6 },
    heavy_c: { hip: [9, 5], lean: 30, footF: [19, 0], footN: [-13, 0], handN: [11, 1], handF: [18, 0], weapon: 0, face: 'shout', wind: [15, 0], arcs: [{ at: [26, 29], r: 18, from: 60, to: -14, thick: 4 }, { at: [26, 29], r: 18, from: -60, to: 14, thick: 4 }] },
    sweep_a: { ...CROUCH, lean: 26, handN: [-12, 4], handF: [-4, 6], weapon: 180 },
    sweep_c: { ...CROUCH, hip: [2, 11], lean: 24, handN: [8, 10], handF: [15, 9], weapon: -10, face: 'shout', arcs: [{ at: [4, 5], r: 40, from: 200, to: 350, thick: 7, flat: 0.22 }] },
    air_light_c: { hip: [1, -1], lean: 24, footN: [-8, 8], footF: [6, 11], handN: [4, 6], handF: [13, 9], weapon: -36 },
    air_heavy_a: { hip: [0, -1], lean: -8, footN: [-7, 7], footF: [6, 11], handN: [-10, -8], handF: [0, -9], weapon: 60 },
    air_heavy_c: { hip: [2, -1], lean: 34, footN: [-10, 9], footF: [3, 12], handN: [7, 8], handF: [13, 11], weapon: -48, face: 'shout', wind: [8, 10], arcs: [{ at: [4, 24], r: 34, from: 84, to: -58, thick: 8 }] },
    special_a: { hip: [-4, 5], lean: -4, footN: [-12, 0], footF: [7, 0], handN: [-12, 3], handF: [0, 3], weapon: 2 },
    special_c: { hip: [10, 6], lean: 36, footF: [20, 0], footN: [-14, 0], handN: [11, 2], handF: [18, 0], weapon: 0, face: 'shout', wind: [16, 0], arcs: [{ at: [14, 26], r: 22, from: 100, to: -8, thick: 7 }, { at: [14, 26], r: 22, from: -100, to: 8, thick: 7 }] },
    special_d: { hip: [10, 3], lean: 14, footF: [19, 0], footN: [-12, 0], handN: [8, -5], handF: [14, -10], weapon: 48, face: 'shout', wind: [12, 8], arcs: [{ at: [8, 20], r: 40, from: -30, to: 66, thick: 11 }] },
    // Spiral Tide: the lance is a wheel
    skill_a: { hip: [0, 4], lean: 6, footN: [-10, 0], footF: [10, 0], handN: [4, 2], handF: [8, 0], weapon: 30 },
    skill_c: { hip: [0, 2], lean: 4, footN: [-10, 0], footF: [10, 0], handN: [6, -4], handF: [9, -3], weapon: 70, face: 'shout', wind: [8, 6], arcs: [{ at: [4, 32], r: 32, from: 200, to: 50, thick: 9 }, { at: [4, 32], r: 32, from: 20, to: -130, thick: 9 }] },
    skill_d: { hip: [0, 2], lean: 4, footN: [-10, 0], footF: [10, 0], handN: [6, -4], handF: [9, -3], weapon: 160, face: 'shout', wind: [-6, 6], arcs: [{ at: [4, 32], r: 32, from: 290, to: 140, thick: 9 }, { at: [4, 32], r: 32, from: 110, to: -40, thick: 9 }] },
    super_b: { hip: [-3, 0], lean: -12, footN: [-11, 0], footF: [8, 0], handN: [-4, -13], handF: [4, -15], weapon: 80, face: 'shout', wind: [4, -14] },
    super_c: { hip: [8, 5], lean: 32, footF: [18, 0], footN: [-13, 0], handN: [10, 3], handF: [17, 1], weapon: 0, face: 'shout', wind: [16, -4], arcs: [{ at: [8, 26], r: 34, from: 120, to: -20, thick: 12 }] },
    super_d: { hip: [7, 5], lean: 26, footF: [17, 0], footN: [-12, 0], handN: [9, 3], handF: [16, 1], weapon: 0, face: 'shout', wind: [12, -8] },
    win_a: { hip: [0, 0], lean: 0, footN: [-6, 0], footF: [6, 0], handN: [6, 4], handF: [9, 0], weapon: 90 },
    win_b: { hip: [0, 0], lean: -4, footN: [-6, 0], footF: [6, 0], handN: [2, -13], handF: [8, 8], weapon: 100, face: 'shout' },
  },
  solis: {
    // Falling Ember
    sky_a: { hip: [0, -4], lean: -10, footN: [-4, 9], footF: [5, 12], handN: [-7, 2], handF: [8, -14], weapon: 100, prop: 'sun', wind: [4, -12] },
    sky_c: { hip: [2, -2], lean: 18, footN: [-8, 10], footF: [4, 13], handN: [-8, 3], handF: [15, 9], weapon: 100, face: 'shout', wind: [4, 12], arcs: [{ at: [14, 22], r: 14, from: 150, to: -60, thick: 6 }] },
    // Upright, the staff planted, one hand holding a light
    stand: { hip: [0, 0], lean: 2, footN: [-7, 0], footF: [7, 0], handN: [-6, 7], handF: [12, 2], weapon: 92, prop: 'ember' },
    light_c: { hip: [3, 1], lean: 14, footF: [12, 0], handN: [-6, 6], handF: [17, -1], weapon: 100, prop: 'ember', arcs: [{ at: [16, 30], r: 9, from: 180, to: -20, thick: 4 }] },
    light2_c: { hip: [4, 1], lean: 16, footF: [12, 0], handN: [15, 3], handF: [2, 4], weapon: 50 },
    heavy_a: { hip: [-2, 1], lean: -10, footN: [-9, 0], footF: [7, 0], handN: [-10, -8], handF: [-4, -9], weapon: 130 },
    heavy_c: { hip: [5, 3], lean: 24, footF: [14, 0], footN: [-10, 0], handN: [14, 3], handF: [9, 2], weapon: 6, face: 'shout', wind: [12, 0], arcs: [{ at: [6, 28], r: 35, from: 130, to: -16, thick: 9 }] },
    sweep_c: { ...CROUCH, hip: [1, 11], lean: 22, handN: [13, 10], handF: [8, 9], weapon: -10, face: 'shout', arcs: [{ at: [2, 5], r: 37, from: 200, to: 350, thick: 7, flat: 0.24 }] },
    air_heavy_c: { hip: [2, 0], lean: 30, footN: [-8, 8], footF: [4, 11], handN: [13, 7], handF: [9, 4], weapon: -36, face: 'shout', arcs: [{ at: [4, 24], r: 33, from: 100, to: -52, thick: 9 }] },
    special_a: { hip: [-2, 2], lean: -8, footN: [-9, 0], footF: [7, 0], handN: [-7, 5], handF: [2, -2], weapon: 100, prop: 'sun' },
    special_c: { hip: [4, 2], lean: 16, footF: [13, 0], footN: [-9, 0], handN: [-6, 5], handF: [17, -3], weapon: 100, face: 'shout', wind: [13, 0], arcs: [{ at: [16, 32], r: 13, from: 200, to: -30, thick: 6 }] },
    skill_a: { hip: [0, 2], lean: -4, footN: [-8, 0], footF: [8, 0], handN: [-7, 5], handF: [6, -13], weapon: 96, prop: 'sun' },
    skill_c: { hip: [2, 4], lean: 14, footN: [-9, 0], footF: [10, 0], handN: [-6, 6], handF: [14, 9], weapon: 100, face: 'shout', wind: [4, -14] },
    super_b: { hip: [0, -3], lean: -8, footN: [-5, 3], footF: [6, 5], handN: [-13, -7], handF: [13, -9], weapon: 90, face: 'shout', wind: [6, -14], prop: 'sun' },
    super_c: { hip: [4, 2], lean: 18, footF: [14, 0], footN: [-11, 0], handN: [13, 3], handF: [17, -4], weapon: 20, face: 'shout', wind: [15, 0], arcs: [{ at: [14, 30], r: 22, from: 180, to: -60, thick: 11 }] },
    super_d: { hip: [3, 2], lean: 14, footF: [13, 0], footN: [-10, 0], handN: [12, 4], handF: [16, -3], weapon: 20, face: 'shout', wind: [12, -4] },
    win_b: { hip: [0, -4], lean: -3, footN: [-4, 5], footF: [5, 6], handN: [-9, 4], handF: [8, -10], weapon: 90, prop: 'sun', wind: [6, -8] },
  },
  umbra: {
    // Broken Pendulum: he is the pendulum
    sky_a: { hip: [0, -4], lean: 26, footN: [-8, 12], footF: [3, 16], handN: [-12, 1], handF: [7, 6], wind: [10, -8] },
    sky_c: { hip: [1, -3], lean: 24, footN: [-10, 12], footF: [2, 16], handN: [17, 3], handF: [-14, -2], face: 'shout', wind: [14, 4], arcs: [{ at: [0, 28], r: 42, from: 150, to: -20, thick: 10 }, { at: [0, 26], r: 32, from: 330, to: 160, thick: 7, color: '#f43f5e' }] },
    sky_d: { hip: [-1, -3], lean: -20, footN: [-4, 12], footF: [9, 15], handN: [-15, 1], handF: [15, -5], face: 'shout', wind: [-10, 8], arcs: [{ at: [0, 28], r: 42, from: 330, to: 160, thick: 10 }, { at: [0, 26], r: 32, from: 150, to: -20, thick: 7, color: '#f43f5e' }] },
    // Tall and still, claws half open
    stand: { hip: [0, -1], lean: -2, footN: [-8, 0], footF: [8, 0], handN: [-8, 9], handF: [11, 5], wind: [9, -9] },
    light_c: { hip: [4, 0], lean: 14, footF: [12, 0], handN: [-8, 6], handF: [18, -1], arcs: [{ at: [12, 32], r: 14, from: 100, to: -40, thick: 4 }] },
    light2_c: { hip: [5, 0], lean: 18, footF: [13, 0], handN: [17, 1], handF: [-2, 5], arcs: [{ at: [12, 30], r: 16, from: -80, to: 60, thick: 4 }] },
    heavy_a: { hip: [-3, 1], lean: -14, footN: [-10, 0], footF: [8, 0], handN: [-12, -9], handF: [8, 3], face: 'shout' },
    heavy_c: { hip: [6, 3], lean: 28, footF: [15, 0], footN: [-11, 0], handN: [16, 7], handF: [-3, 5], prop: 'gear', face: 'shout', wind: [14, -4], arcs: [{ at: [8, 29], r: 29, from: 130, to: -44, thick: 6 }, { at: [8, 27], r: 24, from: 120, to: -44, thick: 4 }, { at: [8, 25], r: 19, from: 110, to: -44, thick: 3 }] },
    special_a: { hip: [-3, 1], lean: -12, footN: [-10, 0], footF: [8, 0], handN: [-14, 0], handF: [9, 0], prop: 'gear' },
    special_c: { hip: [5, 2], lean: 24, footF: [15, 0], footN: [-11, 0], handN: [17, 0], handF: [-4, 5], face: 'shout', wind: [15, 0], arcs: [{ at: [10, 29], r: 24, from: 160, to: -10, thick: 8 }] },
    skill_a: { hip: [0, -2], lean: -8, footN: [-8, 0], footF: [8, 0], handN: [-9, -8], handF: [10, -11], wind: [8, -12], prop: 'void' },
    skill_c: { hip: [2, 1], lean: 10, footN: [-9, 0], footF: [10, 0], handN: [-6, 4], handF: [17, 2], face: 'shout', wind: [12, 4], prop: 'void' },
    super_b: { hip: [7, 3], lean: 30, footF: [16, 0], footN: [-13, 1], handN: [17, 4], handF: [-10, 0], face: 'shout', wind: [16, 0], arcs: [{ at: [6, 28], r: 40, from: 140, to: -44, thick: 8 }, { at: [6, 26], r: 32, from: 130, to: -44, thick: 6, color: '#f43f5e' }, { at: [6, 24], r: 25, from: 120, to: -44, thick: 4 }] },
    super_c: { hip: [6, 1], lean: 6, footF: [14, 0], footN: [-11, 0], handN: [-9, 4], handF: [15, -9], face: 'shout', wind: [12, 8], arcs: [{ at: [6, 22], r: 40, from: -70, to: 88, thick: 8, color: '#f43f5e' }, { at: [6, 22], r: 32, from: -60, to: 88, thick: 6 }, { at: [6, 22], r: 25, from: -50, to: 88, thick: 4 }] },
    super_d: { hip: [8, 4], lean: 36, footF: [17, 0], footN: [-12, 0], handN: [16, 8], handF: [17, 0], face: 'shout', prop: 'void', wind: [16, -4], arcs: [{ at: [6, 26], r: 44, from: 190, to: -50, thick: 14 }, { at: [4, 26], r: 34, from: 40, to: -130, thick: 7, color: '#f43f5e' }] },
    win_b: { hip: [0, -2], lean: -8, footN: [-8, 0], footF: [8, 0], handN: [-14, 2], handF: [14, 2], tilt: -8, face: 'shout', wind: [10, -8] },
  },
  rumbo: {
    // Compass Wheel: every way at once
    sky_a: { hip: [0, -4], lean: 30, footN: [-3, 14], footF: [5, 17], handN: [4, 8], handF: [8, 6], wind: [8, -8] },
    sky_c: { hip: [0, -4], spin: 70, lean: 24, footN: [-8, 10], footF: [6, 14], handN: [12, 4], handF: [-6, 6], prop: 'boomerang', face: 'shout', wind: [12, 6], arcs: [{ at: [0, 26], r: 38, from: 170, to: 10, thick: 9, color: '#38bdf8' }, { at: [0, 26], r: 38, from: 350, to: 190, thick: 9, color: '#f472b6' }] },
    sky_d: { hip: [0, -4], spin: -110, lean: 24, footN: [-8, 10], footF: [6, 14], handN: [12, 4], handF: [-6, 6], prop: 'boomerang', face: 'shout', wind: [-10, 8], arcs: [{ at: [0, 26], r: 38, from: 80, to: -80, thick: 9 }, { at: [0, 26], r: 38, from: 260, to: 100, thick: 9, color: '#a3e635' }] },
    // Ready to jump, as always
    stand: { hip: [0, 2], lean: 6, footN: [-8, 0], footF: [8, 0], handN: [4, 6], handF: [12, 1], wind: [11, -2] },
    heavy_a: { hip: [-3, 3], lean: -8, footN: [-10, 0], footF: [7, 0], handN: [-12, 1], handF: [10, 0], prop: 'drill', weapon: 0 },
    heavy_c: { hip: [7, 4], lean: 26, footF: [15, 0], footN: [-11, 0], handN: [15, 1], handF: [2, 6], prop: 'drill', weapon: 0, face: 'shout', wind: [15, 0], arcs: [{ at: [22, 28], r: 13, from: 80, to: -20, thick: 4 }, { at: [22, 28], r: 13, from: -80, to: 20, thick: 4 }] },
    special_a: { hip: [-3, 3], lean: -14, footN: [-10, 0], footF: [8, 2], handN: [-13, -4], handF: [10, -2], prop: 'boomerang' },
    special_c: { hip: [5, 3], lean: 24, footF: [14, 0], footN: [-10, 0], handN: [17, -2], handF: [-2, 6], face: 'shout', wind: [14, 0], arcs: [{ at: [8, 30], r: 21, from: 150, to: 0, thick: 6 }] },
    // Drill Drop: the drill goes first, straight down
    skill_a: { hip: [0, -1], lean: 14, footN: [-6, 9], footF: [5, 12], handN: [-4, -12], handF: [9, -4], prop: 'drill', weapon: 80, wind: [4, -12] },
    skill_c: { hip: [2, -8], lean: 40, footN: [-14, 16], footF: [-6, 20], handN: [7, 13], handF: [3, 12], prop: 'drill', weapon: -66, face: 'shout', wind: [2, 15], arcs: [{ at: [8, 14], r: 20, from: 120, to: 10, thick: 5 }] },
    skill_d: { ...CROUCH, hip: [0, 11], lean: 34, handN: [10, 10], handF: [7, 8], prop: 'drill', weapon: -60 },
    super_b: { hip: [6, 4], lean: 34, footF: [15, 0], footN: [-14, 3], handN: [16, 0], handF: [-6, 5], prop: 'drill', weapon: 0, face: 'shout', wind: [16, 0], arcs: [{ at: [6, 26], r: 34, from: 150, to: -20, thick: 9 }, { at: [6, 22], r: 34, from: -150, to: 20, thick: 7, color: '#f472b6' }] },
    super_c: { hip: [7, 2], lean: 18, footF: [16, 3], footN: [-12, 0], handN: [-4, 5], handF: [17, -3], face: 'shout', wind: [16, 3], arcs: [{ at: [6, 26], r: 34, from: -70, to: 80, thick: 9, color: '#38bdf8' }, { at: [4, 24], r: 28, from: 200, to: 40, thick: 6 }] },
    super_d: { hip: [6, -1], lean: 6, footN: [-5, 5], footF: [9, 11], handN: [8, -15], handF: [2, 6], prop: 'drill', weapon: 74, face: 'shout', wind: [6, -14], arcs: [{ at: [4, 26], r: 42, from: -80, to: 96, thick: 14 }] },
    win_b: { hip: [0, -2], lean: -4, footN: [-5, 2], footF: [6, 4], handN: [-2, -15], handF: [9, -13], face: 'shout', wind: [10, -8] },
  },
  niva: {
    // Winter Spiral
    sky_a: { hip: [0, -4], lean: 4, footN: [-2, 8], footF: [3, 10], handN: [3, 4], handF: [6, 3], wind: [4, -12] },
    sky_c: { hip: [0, -5], lean: -8, footN: [-2, 7], footF: [20, 17], handN: [-13, -7], handF: [6, -14], face: 'shout', wind: [14, 6], arcs: [{ at: [0, 26], r: 40, from: 200, to: 360, thick: 9, flat: 0.45 }, { at: [0, 36], r: 30, from: 10, to: 170, thick: 6, flat: 0.4, color: '#ffffff' }] },
    sky_d: { hip: [0, -5], lean: 8, footN: [-18, 16], footF: [3, 7], handN: [-4, -14], handF: [14, -6], face: 'shout', wind: [-13, 6], arcs: [{ at: [0, 22], r: 40, from: 20, to: 180, thick: 9, flat: 0.45 }, { at: [0, 32], r: 30, from: 190, to: 350, thick: 6, flat: 0.4, color: '#ffffff' }] },
    // On one blade, arms open
    stand: { hip: [0, 1], lean: 4, footN: [-8, 0], footF: [8, 2], handN: [-9, 4], handF: [13, 0], wind: [10, -3] },
    light_c: { hip: [4, 1], lean: -4, footN: [-3, 0], footF: [19, 9], handN: [-10, 2], handF: [8, -4], wind: [12, -2] },
    light2_c: { hip: [5, 2], lean: 18, footF: [13, 0], handN: [17, -2], handF: [-8, 3], face: 'shout', wind: [12, -1] },
    // Heavy: a spin with the blade high
    heavy_a: { hip: [-1, 3], lean: 12, footN: [-5, 0], footF: [2, 5], handN: [8, 2], handF: [3, 3], wind: [-6, 2] },
    heavy_c: { hip: [3, 0], lean: -34, footN: [-3, 0], footF: [22, 26], handN: [-13, 5], handF: [7, 6], face: 'shout', wind: [12, 6], arcs: [{ at: [3, 24], r: 28, from: -60, to: 50, thick: 7 }, { at: [3, 24], r: 22, from: 170, to: 60, thick: 4, color: '#ffffff' }] },
    sweep_c: { hip: [-3, 12], lean: -18, footF: [19, 0], footN: [-6, 0], handN: [-13, 6], handF: [10, 1], face: 'shout', wind: [8, 8], arcs: [{ at: [2, 4], r: 31, from: 200, to: 350, thick: 7, flat: 0.26 }] },
    special_a: { hip: [-3, 6], lean: 30, footN: [-13, 0], footF: [5, 0], handN: [-14, 1], handF: [4, 5], wind: [12, 2] },
    // Axel Cut: slides on one blade, then turns in the air
    special_c: { hip: [6, 5], lean: 38, footN: [-19, 12], footF: [7, 0], handN: [-14, -2], handF: [16, 2], face: 'shout', wind: [16, 1], arcs: [{ at: [10, 6], r: 26, from: 170, to: 10, thick: 6, flat: 0.4 }] },
    special_d: { hip: [5, -5], lean: -18, footN: [2, 12], footF: [22, 19], handN: [-10, -8], handF: [2, -13], face: 'shout', wind: [12, -8], arcs: [{ at: [4, 25], r: 33, from: -80, to: 110, thick: 10 }] },
    skill_a: { hip: [0, 1], lean: -8, footN: [-6, 0], footF: [4, 9], handN: [-12, -8], handF: [8, -12], prop: 'ice', wind: [4, -12] },
    skill_c: { hip: [3, 7], lean: 26, footN: [-12, 0], footF: [14, 0], handN: [8, 9], handF: [16, 5], face: 'shout', wind: [8, -10] },
    super_b: { hip: [3, 0], lean: 14, footN: [-17, 13], footF: [4, 0], handN: [-14, -4], handF: [17, -2], face: 'shout', wind: [15, 4], arcs: [{ at: [2, 24], r: 36, from: 190, to: 360, thick: 8, flat: 0.4 }, { at: [2, 34], r: 28, from: 0, to: 170, thick: 6, flat: 0.36, color: '#ff9db8' }] },
    super_c: { hip: [3, -4], lean: -8, footN: [-4, 8], footF: [21, 14], handN: [-3, -14], handF: [6, -13], face: 'shout', wind: [-13, 5], arcs: [{ at: [2, 24], r: 38, from: 10, to: 180, thick: 8, flat: 0.5 }, { at: [2, 14], r: 32, from: 180, to: 350, thick: 6, flat: 0.34 }] },
    super_d: { hip: [4, -6], lean: -36, footN: [0, 11], footF: [23, 32], handN: [-14, 4], handF: [6, 3], face: 'shout', wind: [12, 8], arcs: [{ at: [3, 26], r: 42, from: -90, to: 100, thick: 14 }] },
    win_a: { hip: [0, 0], lean: 4, footN: [-4, 0], footF: [7, 7], handN: [-11, -3], handF: [11, -3], wind: [9, -6] },
    win_b: { hip: [0, -1], lean: 2, tilt: -10, footN: [-2, 0], footF: [3, 11], handN: [-7, -13], handF: [7, -13], prop: 'ice', wind: [9, -8] },
  },
  tambo: {
    // Sky Drum: he falls with his drum first
    sky_a: { hip: [0, -4], lean: -10, footN: [-7, 11], footF: [7, 14], handN: [-9, -14], handF: [11, -14], weapon: 90, prop: 'storm', face: 'shout', wind: [2, -12] },
    sky_c: { hip: [0, -4], lean: 34, footN: [-12, 13], footF: [2, 17], handN: [8, 12], handF: [14, 11], weapon: -76, prop: 'storm', face: 'shout', wind: [2, 15], arcs: [{ at: [6, 14], r: 28, from: 20, to: -160, thick: 9 }] },
    // Feet planted, sticks up, always keeping time
    stand: { hip: [0, 3], lean: 4, footN: [-11, 0], footF: [10, 0], handN: [2, 2], handF: [13, 0], weapon: 58 },
    crouch: { ...CROUCH, handN: [2, 3], handF: [11, 1], weapon: 50 },
    light_c: { hip: [5, 3], lean: 18, footF: [14, 0], handN: [0, 2], handF: [16, 0], weapon: 6 },
    light2_c: { hip: [6, 3], lean: 22, footF: [14, 0], handN: [16, 0], handF: [4, 0], weapon: -8, face: 'shout' },
    heavy_a: { hip: [-3, 2], lean: -14, footN: [-11, 0], footF: [9, 0], handN: [-7, -13], handF: [1, -14], weapon: 120, face: 'shout' },
    heavy_c: { hip: [6, 5], lean: 30, footF: [15, 0], footN: [-12, 0], handN: [16, 5], handF: [15, -1], weapon: -20, face: 'shout', wind: [10, -4], arcs: [{ at: [6, 27], r: 32, from: 120, to: -30, thick: 9 }] },
    sweep_c: { ...CROUCH, hip: [2, 11], lean: 28, handN: [14, 10], handF: [10, 9], weapon: -10, face: 'shout', arcs: [{ at: [2, 6], r: 34, from: 200, to: 350, thick: 9, flat: 0.24 }] },
    air_heavy_c: { hip: [2, 0], lean: 34, footN: [-8, 9], footF: [4, 10], handN: [14, 8], handF: [13, 3], weapon: -46, face: 'shout', arcs: [{ at: [4, 24], r: 32, from: 110, to: -58, thick: 10 }] },
    // Boom Wave: both sticks on the drum at his waist
    special_a: { hip: [-2, 3], lean: -10, footN: [-11, 0], footF: [9, 0], handN: [-4, -13], handF: [8, -13], weapon: 110, prop: 'storm' },
    special_c: { hip: [2, 6], lean: 16, footN: [-12, 0], footF: [12, 0], handN: [8, 9], handF: [13, 8], weapon: -30, face: 'shout', wind: [12, 4], arcs: [{ at: [16, 18], r: 14, from: 100, to: -80, thick: 5 }, { at: [16, 18], r: 22, from: 90, to: -70, thick: 4, color: '#ff5a34' }] },
    skill_a: { hip: [0, -3], lean: 2, footN: [-7, 10], footF: [8, 12], handN: [-8, -13], handF: [10, -13], weapon: 90, prop: 'storm', wind: [2, -14] },
    skill_c: { hip: [0, 11], lean: 22, footN: [-14, 0], footF: [14, 0], handN: [-9, 12], handF: [14, 11], weapon: -80, face: 'shout', wind: [2, -14], arcs: [{ at: [0, 3], r: 44, from: 90, to: -90, thick: 8, flat: 0.3 }, { at: [0, 3], r: 44, from: 90, to: 270, thick: 8, flat: 0.3 }] },
    super_b: { hip: [0, 2], lean: -10, footN: [-11, 0], footF: [10, 0], handN: [-9, -14], handF: [12, -14], weapon: 88, prop: 'storm', face: 'shout', wind: [3, -16] },
    super_c: { hip: [1, 7], lean: 18, footN: [-13, 0], footF: [12, 0], handN: [6, 9], handF: [12, 9], weapon: -40, prop: 'storm', face: 'shout', wind: [5, -14], arcs: [{ at: [6, 16], r: 30, from: 200, to: -20, thick: 8 }] },
    super_d: { hip: [0, 1], lean: -4, footN: [-12, 0], footF: [12, 0], handN: [-13, -7], handF: [15, -8], weapon: 80, prop: 'storm', face: 'shout', wind: [3, -16] },
    win_a: { hip: [0, 2], lean: 6, footN: [-9, 0], footF: [9, 0], handN: [6, 7], handF: [11, 7], weapon: 0 },
    win_b: { hip: [0, -1], lean: -6, footN: [-9, 0], footF: [9, 3], handN: [-8, -14], handF: [11, -14], weapon: 60, face: 'shout', wind: [8, -6] },
  },
  oriel: {
    // Falling Glass
    sky_a: { hip: [0, -5], lean: -12, footN: [-4, 9], footF: [5, 13], handN: [-12, -9], handF: [10, -11], prop: 'shard', weapon: 90, wind: [4, -13] },
    sky_c: { hip: [2, -3], lean: 18, footN: [-8, 10], footF: [3, 14], handN: [14, 7], handF: [-10, -3], prop: 'shard', weapon: -50, face: 'shout', wind: [5, 13], arcs: [{ at: [10, 24], r: 20, from: 130, to: -50, thick: 6 }] },
    // Very straight; she lets you see yourself
    stand: { hip: [0, -1], lean: -3, footN: [-5, 0], footF: [7, 0], handN: [-7, 8], handF: [11, -4], wind: [8, -9] },
    light_c: { hip: [3, 0], lean: 10, footF: [12, 0], handN: [-9, 6], handF: [18, -4], prop: 'shard', weapon: 4 },
    light2_c: { hip: [4, 0], lean: 14, footF: [12, 0], handN: [17, 0], handF: [-4, 4], prop: 'shard', weapon: 10, arcs: [{ at: [10, 32], r: 20, from: 100, to: -30, thick: 5 }] },
    heavy_a: { hip: [-3, 0], lean: -14, footN: [-9, 0], footF: [7, 0], handN: [-12, -8], handF: [-5, -10], prop: 'shard', weapon: 130 },
    heavy_c: { hip: [6, 3], lean: 26, footF: [16, 0], footN: [-11, 0], handN: [17, 4], handF: [15, -5], prop: 'shard', weapon: -8, face: 'shout', wind: [14, 0], arcs: [{ at: [8, 29], r: 32, from: 130, to: -30, thick: 8 }, { at: [8, 27], r: 25, from: 110, to: -30, thick: 4, color: '#22c7b8' }] },
    air_heavy_c: { hip: [2, -1], lean: 28, footN: [-9, 9], footF: [3, 12], handN: [13, 9], handF: [15, 3], prop: 'shard', weapon: -50, face: 'shout', wind: [8, 10], arcs: [{ at: [6, 22], r: 29, from: 90, to: -66, thick: 8 }] },
    special_a: { hip: [-2, 0], lean: -10, footN: [-8, 0], footF: [7, 0], handN: [-12, -4], handF: [-4, -10], prop: 'shard', weapon: 140 },
    special_c: { hip: [4, 1], lean: 16, footF: [13, 0], footN: [-9, 0], handN: [-8, 4], handF: [18, -4], face: 'shout', wind: [14, 0], arcs: [{ at: [12, 33], r: 20, from: 150, to: 0, thick: 6 }] },
    skill_a: { hip: [0, -1], lean: -6, footN: [-6, 0], footF: [6, 0], handN: [5, -8], handF: [12, -10], wind: [4, -12] },
    skill_c: { hip: [1, 0], lean: 4, footN: [-8, 0], footF: [8, 0], handN: [13, -8], handF: [17, 2], face: 'shout', wind: [10, -4], arcs: [{ at: [18, 28], r: 22, from: -80, to: 90, thick: 5 }] },
    super_b: { hip: [0, -6], lean: -10, footN: [-4, 6], footF: [5, 9], handN: [-14, -7], handF: [14, -9], face: 'shout', wind: [4, -15], prop: 'shard', weapon: 90 },
    super_c: { hip: [4, -2], lean: 16, footF: [13, 3], footN: [-10, 2], handN: [14, 0], handF: [18, -5], face: 'shout', wind: [15, 0], arcs: [{ at: [14, 32], r: 24, from: 190, to: -60, thick: 11 }] },
    super_d: { hip: [3, -2], lean: 12, footF: [12, 2], footN: [-9, 2], handN: [13, 1], handF: [17, -4], face: 'shout', wind: [12, -4] },
    win_b: { hip: [0, -2], lean: -5, tilt: -8, footN: [-5, 0], footF: [6, 0], handN: [-8, 7], handF: [6, -11], wind: [9, -7], prop: 'shard', weapon: 90 },
  },
  nadir: {
    // Fallen Moon: fists together, and the whole weight of the night
    sky_a: { hip: [0, -4], lean: -18, footN: [-8, 11], footF: [6, 14], handN: [-2, -20], handF: [6, -20], prop: 'sun', face: 'shout', wind: [2, -12] },
    sky_c: { hip: [0, -2], lean: 42, footN: [-13, 14], footF: [-1, 18], handN: [10, 18], handF: [14, 16], prop: 'sun', face: 'shout', wind: [2, 16], arcs: [{ at: [6, 18], r: 34, from: 110, to: -80, thick: 13 }] },
    // Huge, bent forward, arms hanging
    stand: { hip: [0, 1], lean: 12, footN: [-11, 0], footF: [10, 0], handN: [-3, 13], handF: [15, 9], wind: [10, -6] },
    light_c: { hip: [5, 2], lean: 20, footF: [14, 0], handN: [-6, 9], handF: [20, 0], arcs: [{ at: [14, 32], r: 16, from: 100, to: -50, thick: 5 }] },
    light2_c: { hip: [6, 2], lean: 24, footF: [14, 0], handN: [20, 2], handF: [-2, 8], face: 'shout', arcs: [{ at: [14, 30], r: 18, from: -80, to: 70, thick: 5 }] },
    heavy_a: { hip: [-4, 2], lean: -14, footN: [-12, 0], footF: [9, 0], handN: [-13, -12], handF: [10, 4], face: 'shout', prop: 'sun' },
    heavy_c: { hip: [7, 5], lean: 34, footF: [16, 0], footN: [-13, 0], handN: [18, 10], handF: [-6, 6], face: 'shout', wind: [15, -3], arcs: [{ at: [8, 30], r: 34, from: 130, to: -50, thick: 9 }, { at: [8, 28], r: 26, from: 120, to: -50, thick: 5, color: '#ff8a3a' }] },
    // Comet Fist: the whole weight behind one hand
    special_a: { hip: [-5, 4], lean: -10, footN: [-13, 0], footF: [8, 0], handN: [-15, 2], handF: [13, -2], prop: 'sun', wind: [6, -8] },
    special_c: { hip: [9, 5], lean: 40, footF: [18, 0], footN: [-15, 0], handN: [20, 2], handF: [-8, 6], prop: 'sun', face: 'shout', wind: [17, 0], arcs: [{ at: [20, 28], r: 22, from: 90, to: -10, thick: 7 }, { at: [20, 28], r: 22, from: -90, to: 10, thick: 7, color: '#ff8a3a' }] },
    special_d: { hip: [8, -1], lean: 2, footF: [16, 3], footN: [-10, 2], handN: [15, -15], handF: [2, 8], face: 'shout', wind: [8, 10], arcs: [{ at: [8, 24], r: 42, from: -60, to: 86, thick: 14 }] },
    skill_a: { hip: [0, 0], lean: -14, footN: [-11, 0], footF: [11, 0], handN: [-12, -15], handF: [13, -16], face: 'shout', wind: [3, -15] },
    skill_c: { hip: [2, 7], lean: 28, footN: [-13, 0], footF: [13, 0], handN: [8, 13], handF: [17, 11], face: 'shout', wind: [3, -14] },
    super_b: { hip: [8, 4], lean: 34, footF: [17, 0], footN: [-14, 1], handN: [20, 6], handF: [-12, 0], face: 'shout', wind: [17, 0], arcs: [{ at: [6, 28], r: 42, from: 150, to: -46, thick: 11 }, { at: [6, 26], r: 32, from: 130, to: -46, thick: 6, color: '#8d97ea' }] },
    super_c: { hip: [7, 1], lean: 8, footF: [15, 0], footN: [-12, 0], handN: [-12, 4], handF: [18, -10], face: 'shout', wind: [13, 8], arcs: [{ at: [6, 22], r: 42, from: -70, to: 92, thick: 11, color: '#ff8a3a' }, { at: [6, 22], r: 32, from: -60, to: 90, thick: 6 }] },
    super_d: { hip: [9, 6], lean: 42, footF: [18, 0], footN: [-14, 0], handN: [18, 12], handF: [19, 4], prop: 'sun', face: 'shout', wind: [16, -6], arcs: [{ at: [6, 28], r: 46, from: 190, to: -50, thick: 17 }] },
    win_a: { hip: [0, 0], lean: 4, footN: [-11, 0], footF: [11, 0], handN: [-9, 12], handF: [13, 11] },
    win_b: { hip: [0, -1], lean: -10, tilt: -12, footN: [-11, 0], footF: [11, 0], handN: [-16, -4], handF: [18, -5], face: 'shout', wind: [8, -12] },
  },
  zarek: {
    // King's Pounce: both paws ahead
    sky_a: { hip: [0, -3], lean: 40, tilt: -26, footN: [-6, 16], footF: [2, 18], handN: [-4, 6], handF: [8, 4], prop: 'claw', wind: [6, -10] },
    sky_c: { hip: [2, -5], lean: 66, tilt: -40, footN: [-19, 20], footF: [-12, 26], handN: [13, 13], handF: [17, 8], prop: 'claw', face: 'shout', wind: [10, 14], arcs: [{ at: [14, 14], r: 22, from: 70, to: -60, thick: 7 }] },
    // Low and wide, with the claws open
    stand: { hip: [0, 1], lean: 6, footN: [-11, 0], footF: [10, 0], handN: [-3, 11], handF: [15, 5], wind: [9, -7] },
    light_c: { hip: [5, 3], lean: 20, footF: [14, 0], handN: [-4, 6], handF: [18, 0], prop: 'claw', arcs: [{ at: [13, 30], r: 16, from: 100, to: -50, thick: 5 }] },
    light2_c: { hip: [6, 3], lean: 24, footF: [14, 0], handN: [18, 2], handF: [0, 7], prop: 'claw', face: 'shout', arcs: [{ at: [13, 28], r: 18, from: -80, to: 70, thick: 5 }] },
    heavy_a: { hip: [-4, 3], lean: -12, footN: [-12, 0], footF: [8, 0], handN: [-11, -10], handF: [9, 5], prop: 'claw', face: 'shout' },
    heavy_c: { hip: [7, 5], lean: 32, footF: [16, 0], footN: [-12, 0], handN: [17, 9], handF: [-3, 6], prop: 'claw', face: 'shout', wind: [15, -2], arcs: [{ at: [8, 29], r: 33, from: 130, to: -46, thick: 6 }, { at: [8, 29], r: 24, from: 122, to: -46, thick: 5, color: '#ffffff' }] },
    sweep_c: { ...CROUCH, hip: [2, 11], lean: 34, handN: [16, 11], handF: [9, 10], prop: 'claw', face: 'shout', arcs: [{ at: [2, 6], r: 33, from: 200, to: 350, thick: 8, flat: 0.24 }] },
    air_heavy_c: { hip: [2, 0], lean: 34, footN: [-9, 9], footF: [4, 11], handN: [14, 9], handF: [15, 2], prop: 'claw', face: 'shout', wind: [8, 10], arcs: [{ at: [5, 23], r: 31, from: 110, to: -58, thick: 9 }] },
    // Royal Claws: one down and one up
    special_a: { hip: [-5, 5], lean: -4, footN: [-13, 0], footF: [7, 0], handN: [-14, -4], handF: [10, 4], prop: 'claw', wind: [5, -8] },
    special_c: { hip: [8, 6], lean: 40, footF: [17, 0], footN: [-14, 0], handN: [18, 10], handF: [-8, 2], prop: 'claw', face: 'shout', wind: [16, 0], arcs: [{ at: [11, 28], r: 35, from: 140, to: -40, thick: 7 }, { at: [11, 28], r: 25, from: 130, to: -40, thick: 5, color: '#ffffff' }] },
    special_d: { hip: [7, -1], lean: 6, footF: [15, 3], footN: [-10, 1], handN: [-8, 6], handF: [15, -13], prop: 'claw', face: 'shout', wind: [8, 10], arcs: [{ at: [9, 24], r: 40, from: -60, to: 86, thick: 7 }, { at: [9, 24], r: 29, from: -56, to: 84, thick: 6, color: '#ffffff' }] },
    // Lion's Leap: crouches, flies with both claws ahead, and lands on all fours
    skill_a: { ...CROUCH, hip: [-4, 11], lean: 48, tilt: -26, handN: [3, 12], handF: [11, 10], wind: [5, -6] },
    skill_c: { hip: [2, -4], lean: 62, tilt: -34, footN: [-20, 14], footF: [-13, 8], handN: [13, 9], handF: [17, 3], prop: 'claw', face: 'shout', wind: [16, 4] },
    skill_d: { hip: [0, 10], lean: 58, tilt: -34, footN: [-12, 0], footF: [6, 0], handN: [6, 15], handF: [14, 14], prop: 'claw', wind: [6, -10] },
    super_b: { hip: [8, 5], lean: 34, footF: [17, 0], footN: [-14, 1], handN: [19, 8], handF: [-10, -2], prop: 'claw', face: 'shout', wind: [17, 0], arcs: [{ at: [6, 28], r: 41, from: 150, to: -46, thick: 7 }, { at: [6, 28], r: 31, from: 140, to: -46, thick: 6, color: '#ffffff' }] },
    super_c: { hip: [7, 1], lean: 10, footF: [15, 0], footN: [-12, 0], handN: [-12, 5], handF: [17, -11], prop: 'claw', face: 'shout', wind: [13, 8], arcs: [{ at: [6, 22], r: 41, from: -70, to: 92, thick: 7 }, { at: [6, 22], r: 31, from: -60, to: 90, thick: 6, color: '#ffffff' }] },
    super_d: { hip: [9, 7], lean: 44, footF: [18, 0], footN: [-14, 0], handN: [18, 11], handF: [19, 5], prop: 'claw', face: 'shout', wind: [16, -6], arcs: [{ at: [6, 28], r: 45, from: 190, to: -50, thick: 15 }] },
    win_a: { hip: [0, 1], lean: 8, footN: [-10, 0], footF: [10, 0], handN: [-6, 11], handF: [12, 10] },
    // And a roar
    win_b: { hip: [0, 1], lean: -14, tilt: -22, footN: [-11, 0], footF: [11, 0], handN: [-15, 1], handF: [15, -1], prop: 'claw', face: 'shout', wind: [8, -13] },
  },
  mirela: {
    // Ink Drops: shakes the brush over their heads
    sky_a: { hip: [0, -4], lean: -10, footN: [-5, 9], footF: [5, 13], handN: [-4, -13], handF: [8, -8], weapon: 120, prop: 'ink', wind: [4, -12] },
    sky_c: { hip: [2, -3], lean: 24, footN: [-9, 10], footF: [3, 14], handN: [11, 8], handF: [-7, -2], weapon: -40, prop: 'ink', face: 'shout', wind: [5, 13], arcs: [{ at: [8, 24], r: 32, from: 110, to: -56, thick: 7, color: '#3a3360' }] },
    // Sideways, with the brush behind her like a tail
    stand: { hip: [0, 1], lean: 5, footN: [-8, 0], footF: [8, 0], handN: [-6, 6], handF: [12, -1], weapon: 148, wind: [10, -5] },
    crouch: { ...CROUCH, handN: [-5, 5], handF: [11, 0], weapon: 150 },
    light_c: { hip: [4, 1], lean: 14, footF: [13, 0], handN: [-9, 5], handF: [17, -2], weapon: 160 },
    light2_c: { hip: [5, 2], lean: 18, footF: [13, 0], handN: [12, 1], handF: [2, 4], weapon: 12, face: 'shout', arcs: [{ at: [12, 29], r: 22, from: 90, to: -20, thick: 5 }] },
    low_a: { ...CROUCH, handN: [-7, 6], handF: [6, 4], weapon: 170 },
    low_c: { ...CROUCH, hip: [2, 11], lean: 24, handN: [9, 8], handF: [6, 4], weapon: -8 },
    // One stroke, from top to bottom
    heavy_a: { hip: [-3, 1], lean: -12, footN: [-10, 0], footF: [7, 0], handN: [-9, -10], handF: [-2, -9], weapon: 140, prop: 'ink' },
    heavy_c: { hip: [6, 4], lean: 28, footF: [15, 0], footN: [-11, 0], handN: [13, 4], handF: [8, 4], weapon: -6, prop: 'ink', face: 'shout', wind: [14, -2], arcs: [{ at: [6, 28], r: 38, from: 136, to: -22, thick: 10, color: '#3a3360' }, { at: [6, 28], r: 30, from: 120, to: -20, thick: 4 }] },
    sweep_a: { ...CROUCH, lean: 26, handN: [-11, 4], handF: [-4, 6], weapon: 182 },
    sweep_c: { ...CROUCH, hip: [2, 11], lean: 24, handN: [11, 9], handF: [8, 8], weapon: -10, prop: 'ink', face: 'shout', arcs: [{ at: [3, 5], r: 40, from: 200, to: 350, thick: 8, flat: 0.22, color: '#3a3360' }] },
    air_light_c: { hip: [1, -1], lean: 20, footN: [-8, 8], footF: [6, 11], handN: [9, 6], handF: [12, 0], weapon: -30 },
    air_heavy_a: { hip: [0, -1], lean: -10, footN: [-7, 7], footF: [6, 11], handN: [-8, -10], handF: [0, -9], weapon: 130 },
    air_heavy_c: { hip: [2, -1], lean: 30, footN: [-9, 9], footF: [3, 12], handN: [11, 8], handF: [9, 3], weapon: -46, prop: 'ink', face: 'shout', wind: [8, 10], arcs: [{ at: [4, 24], r: 36, from: 100, to: -58, thick: 9, color: '#3a3360' }] },
    // Ink Swallow: she draws it, and it flies away
    special_a: { hip: [-2, 2], lean: -8, footN: [-9, 0], footF: [7, 0], handN: [-4, -3], handF: [6, -4], weapon: 118, prop: 'ink' },
    special_c: { hip: [4, 2], lean: 18, footF: [14, 0], footN: [-10, 0], handN: [13, 0], handF: [-3, 5], weapon: 16, prop: 'ink', face: 'shout', wind: [14, 0], arcs: [{ at: [14, 31], r: 20, from: 200, to: -30, thick: 7, color: '#3a3360' }] },
    // Wet Ink: the brush all the way down
    skill_a: { hip: [0, 0], lean: -6, footN: [-8, 0], footF: [7, 0], handN: [2, -14], handF: [6, -11], weapon: 96, prop: 'ink', wind: [4, -12] },
    skill_c: { hip: [4, 8], lean: 36, footN: [-12, 0], footF: [14, 0], handN: [12, 9], handF: [8, 6], weapon: -28, prop: 'ink', face: 'shout', wind: [8, -10], arcs: [{ at: [8, 18], r: 34, from: 100, to: -40, thick: 9, color: '#3a3360' }] },
    super_b: { hip: [7, 4], lean: 32, footF: [16, 0], footN: [-13, 1], handN: [14, 5], handF: [-8, 1], weapon: -12, prop: 'ink', face: 'shout', wind: [16, 0], arcs: [{ at: [6, 27], r: 41, from: 150, to: -40, thick: 10, color: '#3a3360' }, { at: [6, 26], r: 31, from: 130, to: -40, thick: 5, color: '#e8432e' }] },
    super_c: { hip: [6, 1], lean: 8, footF: [14, 0], footN: [-11, 0], handN: [8, -9], handF: [12, 5], weapon: 62, prop: 'ink', face: 'shout', wind: [13, 8], arcs: [{ at: [5, 22], r: 42, from: -66, to: 90, thick: 10, color: '#3a3360' }, { at: [5, 22], r: 32, from: -60, to: 80, thick: 5 }] },
    super_d: { hip: [8, 6], lean: 40, footF: [18, 0], footN: [-13, 0], handN: [14, 9], handF: [10, 6], weapon: -30, prop: 'ink', face: 'shout', wind: [16, -6], arcs: [{ at: [5, 27], r: 45, from: 190, to: -50, thick: 15, color: '#3a3360' }, { at: [5, 27], r: 34, from: 170, to: -46, thick: 5, color: '#e8432e' }] },
    win_a: { hip: [0, 0], lean: 2, footN: [-6, 0], footF: [6, 0], handN: [6, 3], handF: [10, 0], weapon: 80 },
    // Signs her work
    win_b: { hip: [0, 0], lean: 6, tilt: -6, footN: [-6, 0], footF: [7, 0], handN: [9, -6], handF: [-4, 8], weapon: 24, prop: 'ink', wind: [9, -7], arcs: [{ at: [16, 40], r: 12, from: 220, to: -40, thick: 4, color: '#e8432e' }] },
  },
  boldo: {
    // Landslide: he lets himself fall, and that is enough
    sky_a: { hip: [0, -3], lean: -6, footN: [-9, 9], footF: [8, 11], handN: [-16, -10], handF: [18, -12], prop: 'root', face: 'shout', wind: [2, -12] },
    sky_c: { hip: [0, 0], lean: 52, footN: [-16, 10], footF: [-6, 14], handN: [8, 18], handF: [19, 14], face: 'shout', wind: [2, 16], arcs: [{ at: [6, 12], r: 34, from: 20, to: -170, thick: 12, flat: 0.6 }] },
    // He has all the time in the world
    stand: { hip: [0, 1], lean: 12, footN: [-12, 0], footF: [11, 0], handN: [-4, 15], handF: [15, 13], wind: [6, -6] },
    crouch: { ...CROUCH, hip: [-1, 7], lean: 24, handN: [5, 12], handF: [15, 9] },
    block: { hip: [-2, 2], lean: 4, footN: [-12, 0], footF: [8, 0], handN: [11, -2], handF: [12, -7], tilt: -4 },
    block_low: { ...CROUCH, hip: [-1, 7], lean: 14, handN: [12, 0], handF: [13, -6] },
    light_c: { hip: [5, 2], lean: 24, footF: [15, 0], handN: [-6, 12], handF: [22, 1] },
    light2_c: { hip: [6, 2], lean: 28, footF: [15, 0], handN: [22, 3], handF: [2, 11], face: 'shout' },
    low_a: { ...CROUCH, hip: [-1, 7], lean: 26 },
    low_c: { ...CROUCH, hip: [2, 8], lean: 34, footF: [15, 0], handN: [2, 10], handF: [21, 14] },
    // Both arms, like a tree that falls
    heavy_a: { hip: [-4, 2], lean: -16, footN: [-13, 0], footF: [10, 0], handN: [-9, -17], handF: [5, -19], face: 'shout' },
    heavy_c: { hip: [7, 5], lean: 38, footF: [17, 0], footN: [-14, 0], handN: [18, 10], handF: [20, 4], face: 'shout', wind: [12, -4], arcs: [{ at: [7, 28], r: 38, from: 130, to: -46, thick: 13 }] },
    sweep_a: { ...CROUCH, hip: [-3, 7], lean: 30, handN: [-13, 9], handF: [2, 12] },
    sweep_c: { ...CROUCH, hip: [2, 8], lean: 40, handN: [20, 15], handF: [8, 12], face: 'shout', arcs: [{ at: [2, 7], r: 36, from: 200, to: 350, thick: 10, flat: 0.26 }] },
    air_light_c: { hip: [2, -1], lean: 22, footN: [-7, 8], footF: [8, 9], handN: [-4, 10], handF: [20, 6] },
    air_heavy_a: { hip: [0, -1], lean: -14, footN: [-8, 7], footF: [6, 9], handN: [-6, -17], handF: [6, -18], face: 'shout' },
    air_heavy_c: { hip: [2, 0], lean: 40, footN: [-10, 9], footF: [4, 10], handN: [16, 13], handF: [19, 7], face: 'shout', arcs: [{ at: [5, 24], r: 35, from: 110, to: -60, thick: 13 }] },
    // Old Embrace: arms wide open, and closed
    special_a: { hip: [-2, 1], lean: 0, footN: [-12, 0], footF: [9, 0], handN: [-14, -8], handF: [19, -9], prop: 'root', face: 'shout', wind: [3, -10] },
    special_c: { hip: [9, 4], lean: 34, footF: [19, 0], footN: [-14, 0], handN: [20, 0], handF: [22, 5], prop: 'root', face: 'shout', wind: [14, 0], arcs: [{ at: [17, 28], r: 19, from: 120, to: -10, thick: 6 }, { at: [17, 28], r: 19, from: -120, to: 10, thick: 6 }] },
    special_d: { hip: [2, 1], lean: -14, footF: [12, 0], footN: [-12, 0], handN: [12, -17], handF: [16, -17], prop: 'root', face: 'shout', wind: [4, 8] },
    // Thorn Wall: the fists into the ground
    skill_a: { hip: [-1, 0], lean: -10, footN: [-12, 0], footF: [11, 0], handN: [-6, -18], handF: [10, -19], face: 'shout', wind: [3, -14] },
    skill_c: { hip: [2, 8], lean: 46, footN: [-14, 0], footF: [14, 0], handN: [10, 18], handF: [18, 16], face: 'shout', prop: 'root', wind: [3, -14] },
    super_b: { hip: [0, 0], lean: -14, footN: [-13, 0], footF: [13, 0], handN: [-12, -17], handF: [16, -18], prop: 'root', face: 'shout', wind: [3, -16] },
    super_c: { hip: [2, 9], lean: 48, footN: [-15, 0], footF: [14, 0], handN: [9, 19], handF: [17, 17], prop: 'root', face: 'shout', wind: [3, -16], arcs: [{ at: [2, 4], r: 44, from: 90, to: -90, thick: 9, flat: 0.28 }, { at: [2, 4], r: 44, from: 90, to: 270, thick: 9, flat: 0.28 }] },
    super_d: { hip: [1, 3], lean: 10, footN: [-14, 0], footF: [14, 0], handN: [-15, 3], handF: [21, 1], prop: 'root', face: 'shout', wind: [3, -16] },
    win_a: { hip: [0, 0], lean: 8, footN: [-12, 0], footF: [12, 0], handN: [-6, 14], handF: [15, 12] },
    // A bird always comes
    win_b: { hip: [0, 0], lean: 0, tilt: -12, footN: [-12, 0], footF: [12, 0], handN: [-6, 14], handF: [19, -9], wind: [7, -6] },
  },
  alba: {
    // First Ray
    sky_a: { hip: [0, -6], lean: -10, footN: [-3, 8], footF: [4, 12], handN: [-12, -10], handF: [11, -13], prop: 'ray', weapon: -40, wind: [3, -14] },
    sky_c: { hip: [2, -5], lean: 16, footN: [-6, 9], footF: [3, 14], handN: [14, 8], handF: [-12, -6], face: 'shout', wind: [4, 14], arcs: [{ at: [10, 26], r: 20, from: 130, to: -50, thick: 6 }] },
    // She does not quite touch the ground
    stand: { hip: [0, -2], lean: -2, footN: [-4, 2], footF: [5, 3], handN: [-9, 7], handF: [12, 3], wind: [8, -8] },
    light_c: { hip: [3, -1], lean: 12, footF: [11, 1], footN: [-7, 1], handN: [-10, 4], handF: [18, -3], arcs: [{ at: [17, 34], r: 9, from: 180, to: -30, thick: 4 }] },
    light2_c: { hip: [4, -1], lean: 14, footF: [12, 1], footN: [-7, 1], handN: [17, 0], handF: [-5, 4], face: 'shout', arcs: [{ at: [11, 33], r: 21, from: 100, to: -30, thick: 5 }] },
    heavy_a: { hip: [-3, -1], lean: -14, footN: [-8, 1], footF: [6, 1], handN: [-11, -9], handF: [8, 0], prop: 'ray', weapon: 134 },
    heavy_c: { hip: [6, 2], lean: 26, footF: [16, 0], footN: [-11, 1], handN: [15, 4], handF: [-7, 2], prop: 'ray', weapon: -10, face: 'shout', wind: [14, 0], arcs: [{ at: [7, 30], r: 38, from: 136, to: -26, thick: 9 }, { at: [7, 30], r: 28, from: 120, to: -26, thick: 5, color: '#ff94ab' }] },
    sweep_c: { ...CROUCH, hip: [2, 11], lean: 22, handN: [13, 9], handF: [-4, 6], prop: 'ray', weapon: -10, face: 'shout', arcs: [{ at: [3, 5], r: 39, from: 200, to: 350, thick: 8, flat: 0.22 }] },
    air_heavy_c: { hip: [2, -1], lean: 28, footN: [-9, 9], footF: [3, 12], handN: [13, 8], handF: [-6, -3], prop: 'ray', weapon: -48, face: 'shout', wind: [8, 10], arcs: [{ at: [5, 23], r: 34, from: 96, to: -60, thick: 9 }] },
    special_a: { hip: [-2, -2], lean: -10, footN: [-6, 2], footF: [5, 3], handN: [-10, -6], handF: [8, -3], prop: 'ray', weapon: 10 },
    special_c: { hip: [4, -1], lean: 18, footF: [13, 1], footN: [-9, 1], handN: [18, -2], handF: [-8, 1], face: 'shout', wind: [15, 0], arcs: [{ at: [15, 33], r: 18, from: 150, to: -10, thick: 7 }] },
    // Three Sunrises: her open hand asks the floor for light
    skill_a: { hip: [0, -2], lean: -6, footN: [-5, 2], footF: [5, 3], handN: [-11, -6], handF: [12, -11], prop: 'sun', wind: [4, -12] },
    skill_c: { hip: [2, 0], lean: 8, footN: [-8, 1], footF: [9, 1], handN: [-12, 2], handF: [18, 6], face: 'shout', wind: [6, -14], arcs: [{ at: [14, 14], r: 20, from: -20, to: 120, thick: 6 }] },
    super_b: { hip: [0, -8], lean: -10, footN: [-4, 8], footF: [5, 11], handN: [-15, -8], handF: [15, -10], prop: 'sun', face: 'shout', wind: [4, -16] },
    super_c: { hip: [4, -3], lean: 16, footF: [13, 4], footN: [-9, 3], handN: [15, 0], handF: [18, -6], face: 'shout', wind: [16, 0], arcs: [{ at: [14, 33], r: 25, from: 190, to: -60, thick: 12 }, { at: [14, 33], r: 16, from: 170, to: -60, thick: 5, color: '#ff94ab' }] },
    super_d: { hip: [3, -3], lean: 12, footF: [12, 3], footN: [-8, 3], handN: [14, 1], handF: [17, -5], face: 'shout', wind: [12, -4] },
    win_a: { hip: [0, -3], lean: 0, footN: [-4, 3], footF: [4, 4], handN: [-9, 5], handF: [9, 5], wind: [7, -10] },
    win_b: { hip: [0, -5], lean: -8, tilt: -12, footN: [-3, 5], footF: [4, 7], handN: [-14, -3], handF: [13, -13], prop: 'sun', wind: [7, -12] },
  },
  reves: BOSS_ART.reves.poses,
  bruma: BOSS_ART.bruma.poses,
  ascua: BOSS_ART.ascua.poses,
};

/** Which frames each animation has, and how the in-betweens are made. */
export type FrameName = string;

const BETWEEN: Array<[FrameName, string, string, number]> = [
  ['crouch_in', 'stand', 'crouch', 0.5],
  ['light_d', 'light_c', 'stand', 0.55],
  ['light2_d', 'light2_c', 'stand', 0.55],
  ['low_d', 'low_c', 'crouch', 0.5],
  ['heavy_b', 'heavy_a', 'heavy_c', 0.45],
  ['heavy_d', 'heavy_c', 'stand', 0.45],
  ['sweep_d', 'sweep_c', 'crouch', 0.5],
  ['air_heavy_d', 'air_heavy_c', 'jump_fall', 0.5],
  ['special_b', 'special_a', 'special_c', 0.45],
  ['special_e', 'special_d', 'stand', 0.5],
  ['skill_b', 'skill_a', 'skill_c', 0.45],
  ['skill_e', 'skill_d', 'stand', 0.5],
  ['super_e', 'super_d', 'stand', 0.5],
  ['sky_e', 'crouch', 'stand', 0.35],
  ['power_c', 'power_b', 'stand', 0.5],
  ['throw_d', 'throw_c', 'stand', 0.55],
  ['getup_b', 'getup_a', 'stand', 0.55],
  ['hit_c', 'hit_a', 'stand', 0.5],
];

const KEYS = Object.keys(BASE).filter((k) => k !== 'cast_a' && k !== 'cast_c' && k !== 'charge');

export const IDLE_FRAMES = 6;
export const WALK_FRAMES = 6;

export const FRAME_NAMES: FrameName[] = [
  ...KEYS.filter((k) => k !== 'stand'),
  ...BETWEEN.map((b) => b[0]),
  ...Array.from({ length: IDLE_FRAMES }, (_, i) => `idle${i}`),
  ...Array.from({ length: WALK_FRAMES }, (_, i) => `walk${i}`),
];

/** What a fighter does in its own way, in each of its bodies. The phases move like the usual one. */
function bookOf(id: FighterId, form: number): Book {
  const name = `${id}${isFusion(form) ? form : isBeast(form)}`;
  let book = books.get(name);
  if (!book) {
    book = isBeast(form) ? { ...inverseBase(id), ...INVERSE_ART[id].poses } : { ...OWN[id], ...REMADE[id]?.poses };
    if (isFusion(form)) book = { ...book, ...FUSION_ART[id][form - INVERSE_FIRST].poses };
    books.set(name, book);
  }
  return book;
}

const books = new Map<string, Book>();

function key(id: FighterId, name: string, form: number): FullPose {
  const own = bookOf(id, form);
  const stand: FullPose = { ...STAND, ...own.stand };
  const crouchHands = { handN: stand.handN, handF: stand.handF, weapon: stand.weapon };
  // Specials nobody described use the plain cast
  let pose: Pose | undefined = own[name];
  if (!pose) {
    if (name === 'special_a') pose = BASE.cast_a;
    else if (name === 'special_c') pose = BASE.cast_c;
    else if (name === 'special_d') return key(id, 'special_c', form);
    else if (name === 'skill_a') pose = BASE.cast_a;
    else if (name === 'skill_c') pose = BASE.cast_c;
    else if (name === 'skill_d') return key(id, 'skill_c', form);
    else if (name === 'super_a') pose = BASE.charge;
    else if (name === 'sky_d') return key(id, 'sky_c', form);
    else pose = BASE[name];
  }
  const isMove = !/^(crouch|block|jump|dash|backdash|parry)/.test(name);
  return { ...STAND, weapon: stand.weapon, ...(isMove ? {} : crouchHands), ...pose, arcs: pose?.arcs ?? [] };
}

/** Whose pose a frame of a forged fighter is: that of the part that brings the move. */
const frameOwner = (parts: Parts, name: string): FighterId => (/^(super|win)_/.test(name) ? parts.head : /^(special|skill|sky)_/.test(name) ? parts.power : parts.body);

/** The pose of any frame of a fighter, in any of its forms. */
export function poseOf(any: AnyId, frame: FrameName, form = 0): FullPose {
  if (isMix(any)) {
    const parts = partsOf(any);
    const lent = (name: string): FullPose => {
      const of = frameOwner(parts, name);
      const pose = key(of, name, form);
      if (of === parts.body) return { ...pose, of };
      // The neck of a swan is as long whoever teaches it to spit
      const [mine, its] = [key(parts.body, 'stand', form).head, key(of, 'stand', form).head];
      return { ...pose, of, head: [pose.head[0] + mine[0] - its[0], pose.head[1] + mine[1] - its[1]] };
    };
    const from = BETWEEN.find((b) => b[0] === frame);
    if (from) return tween(lent(from[1]), lent(from[2]), from[3]);
    return /^(idle|walk)/.test(frame) ? poseOf(parts.body, frame, form) : lent(frame);
  }
  const id = any as FighterId;
  const between = BETWEEN.find((b) => b[0] === frame);
  if (between) return tween(key(id, between[1], form), key(id, between[2], form), between[3]);
  const stand: FullPose = { ...STAND, ...bookOf(id, form).stand, arcs: [] };
  const idle = /^idle(\d)$/.exec(frame);
  if (idle) {
    const a = (Number(idle[1]) / IDLE_FRAMES) * Math.PI * 2;
    const s = Math.sin(a);
    return {
      ...stand,
      hip: [stand.hip[0], stand.hip[1] + 0.9 + s * 0.9],
      handN: [stand.handN[0] + Math.cos(a) * 0.8, stand.handN[1] + s * 0.9],
      handF: [stand.handF[0] - Math.cos(a) * 0.8, stand.handF[1] + Math.sin(a - 0.8)],
      weapon: stand.weapon + s * 2.5,
      wind: [stand.wind[0] + Math.cos(a), stand.wind[1] + s * 2],
    };
  }
  const walk = /^walk(\d)$/.exec(frame);
  if (walk) {
    const a = (Number(walk[1]) / WALK_FRAMES) * Math.PI * 2;
    const step = (p: number): [number, number] => [Math.cos(a + p) * 10, Math.max(0, -Math.sin(a + p)) * 5];
    return {
      ...stand,
      hip: [1, 1 + Math.abs(Math.sin(a)) * -1.4 + 1],
      lean: stand.lean + 5,
      footN: step(0),
      footF: step(Math.PI),
      handN: [stand.handN[0] + Math.cos(a + Math.PI) * 2, stand.handN[1]],
      handF: [stand.handF[0] + Math.cos(a) * 2, stand.handF[1]],
      wind: [stand.wind[0] + 3, stand.wind[1] + Math.sin(a * 2) * 2],
    };
  }
  return key(id, frame, form);
}
