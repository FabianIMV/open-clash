// ============================================================================
// Fighter sheets, portraits, and which frame goes with each moment of a move.
// ============================================================================

import type { FighterId, FighterView } from '../types';
import { AtlasBuilder, type AtlasData } from './atlas';
import { AwakenJob, awakenedColors } from './awakening';
import { COLORS, FOOT, FRAME_H, FRAME_W, paintFighter, TRANSFORMS } from './costumes';
import { hex, mix, PixelCanvas } from './pixels';
import type { Pt } from './rig';
import { FRAME_NAMES, IDLE_FRAMES, poseOf, WALK_FRAMES, type FrameName } from './poses';

export type Look = 0 | 1;

/** Paints a fighter's sheet a few frames at a time, so the app never freezes. */
export class FighterSheetJob {
  private ab = new AtlasBuilder();
  private next = 0;

  constructor(
    readonly id: FighterId,
    readonly look: Look,
    /** Paint the other body, in the colors of this phase. 0 is the normal one. */
    readonly phase = 0
  ) {}

  get progress(): number {
    return this.next / FRAME_NAMES.length;
  }

  /** Works for about `ms`. Returns the sheet once it is complete. */
  step(ms: number): AtlasData | null {
    const end = Date.now() + ms;
    const beast = this.phase > 1;
    const colors = beast ? awakenedColors(this.id, this.look, this.phase) : COLORS[this.id][this.look];
    while (this.next < FRAME_NAMES.length) {
      const name = FRAME_NAMES[this.next];
      this.ab.add(name, paintFighter(this.id, this.look, poseOf(this.id, name), this.next, 1, colors, beast).out, FOOT[0], FOOT[1]);
      this.next++;
      if (Date.now() >= end) return null;
    }
    return this.ab.build(512);
  }
}

/** The sheet of phase 2 for those who turn into something else: painted again, not recolored. */
export class TransformJob {
  private paint: FighterSheetJob;
  private line: AwakenJob | null = null;

  constructor(
    private id: FighterId,
    private look: Look
  ) {
    this.paint = new FighterSheetJob(id, look, 2);
  }

  get progress(): number {
    return this.line ? 0.95 + this.line.progress * 0.05 : this.paint.progress * 0.95;
  }

  step(ms: number): AtlasData | null {
    if (this.line) return this.line.step(ms);
    const sheet = this.paint.step(ms);
    if (sheet) this.line = new AwakenJob(this.id, this.look, sheet, 2, true);
    return null;
  }
}

/** What turns the normal sheet of a fighter into the one of a phase. */
export const phaseJob = (id: FighterId, look: Look, sheet: AtlasData, phase: number): AwakenJob | TransformJob =>
  phase === 2 && TRANSFORMS.includes(id) ? new TransformJob(id, look) : new AwakenJob(id, look, sheet, phase);

/** Phase 3 of those who turned into something else: their new body, in other colors. */
export const lastPhaseJob = (id: FighterId, look: Look, sheet: AtlasData): AwakenJob => new AwakenJob(id, look, sheet, 3, false, 2);

/** Any pose, any size: menus and splash screens. */
export function paintPose(id: FighterId, look: Look, frame: FrameName, zoom: number): PixelCanvas {
  return paintFighter(id, look, poseOf(id, frame), 0, zoom).out;
}

export const PORTRAIT = 72;
/** How far to the right and down the face is, for whoever has too much on the head. */
const FACE_AT: Partial<Record<FighterId, [body: Pt, beast: Pt]>> = { zarek: [[6, 11], [20, 16]], alba: [[0, 43], [0, 43]] };

/** Head and shoulders, over the fighter's colors or cut out (`bust`). */
export function paintPortrait(id: FighterId, look: Look, bust = false, phase = 0): PixelCanvas {
  const z = 4;
  const out = new PixelCanvas(PORTRAIT, PORTRAIT);
  const c = phase ? awakenedColors(id, look, phase) : COLORS[id][look];
  const night = hex('#0b0f24');
  const a = mix(hex(c.primary), night, 0.25);
  const b = mix(hex(c.primary), night, 0.78);
  for (let y = 0; y < PORTRAIT && !bust; y++) {
    for (let x = 0; x < PORTRAIT; x++) {
      const t = (x + y) / (PORTRAIT * 2);
      out.set(x, y, mix(a, b, Math.min(1, Math.floor((t + (((x + y * 2) % 4) - 1.5) * 0.02) * 7) / 6)));
    }
  }
  const stand = poseOf(id, 'idle0');
  const pc = paintFighter(
    id,
    look,
    // Shoulders square, weapon out of the way
    { ...stand, hip: [0, 0], lean: 2, tilt: 0, handN: [-4, 13], handF: [6, 13], weapon: -90, prop: '', wind: [9, -3] },
    0,
    z,
    c,
    phase > 1 && TRANSFORMS.includes(id)
  ).out;
  // Find the top of the head, and frame from there
  const cx = (FOOT[0] + 2) * z;
  let top = 0;
  for (; top < pc.h; top++) {
    let hit = false;
    for (let x = cx - 14; x < cx + 14; x++) if (pc.alpha(x, top) > 0) hit = true;
    if (hit) break;
  }
  const [right, down] = FACE_AT[id]?.[phase > 1 ? 1 : 0] ?? [0, 0];
  const dx = cx - PORTRAIT / 2 + right;
  const dy = top - 5 + down;
  for (let y = 0; y < PORTRAIT; y++) {
    for (let x = 0; x < PORTRAIT; x++) {
      if (pc.alpha(x + dx, y + dy) > 0) out.set(x, y, pc.get(x + dx, y + dy));
    }
  }
  return out;
}

export { FRAME_NAMES, FRAME_W, FRAME_H, FOOT, IDLE_FRAMES };

// ---------------------------------------------------------------- animation

type Beat = [until: number, frame: FrameName];

/** Which frame a move shows at each point: `[last engine frame, sprite]`. */
const MOVES: Record<string, Beat[]> = {
  light: [[2, 'light_a'], [9, 'light_c'], [99, 'light_d']],
  low: [[3, 'low_a'], [10, 'low_c'], [99, 'low_d']],
  heavy: [[4, 'heavy_a'], [7, 'heavy_b'], [15, 'heavy_c'], [99, 'heavy_d']],
  sweep: [[8, 'sweep_a'], [16, 'sweep_c'], [99, 'sweep_d']],
  air_light: [[3, 'jump_top'], [20, 'air_light_c'], [99, 'jump_fall']],
  air_heavy: [[6, 'air_heavy_a'], [16, 'air_heavy_c'], [99, 'air_heavy_d']],
  dash: [[99, 'dash']],
  throw: [[7, 'throw_a'], [17, 'throw_b'], [24, 'throw_c'], [99, 'throw_d']],
  power: [[19, 'power_a'], [34, 'power_b'], [99, 'power_c']],
  getup: [[8, 'getup_a'], [99, 'getup_b']],
};

const SPECIAL: Record<FighterId, Beat[]> = {
  // Fists and weapons: two blows
  kairo: [[7, 'special_a'], [14, 'special_c'], [23, 'special_d'], [99, 'special_e']],
  bram: [[6, 'special_a'], [8, 'special_b'], [14, 'special_c'], [23, 'special_d'], [99, 'special_e']],
  cora: [[8, 'special_a'], [14, 'special_c'], [23, 'special_d'], [99, 'special_e']],
  // Casters let go at 11
  vesper: [[8, 'special_a'], [10, 'special_b'], [20, 'special_c'], [99, 'special_e']],
  solis: [[8, 'special_a'], [10, 'special_b'], [20, 'special_c'], [99, 'special_e']],
  umbra: [[8, 'special_a'], [10, 'special_b'], [20, 'special_c'], [99, 'special_e']],
  rumbo: [[8, 'special_a'], [10, 'special_b'], [20, 'special_c'], [99, 'special_e']],
  tambo: [[8, 'special_a'], [10, 'special_b'], [22, 'special_c'], [99, 'special_e']],
  oriel: [[8, 'special_a'], [10, 'special_b'], [20, 'special_c'], [99, 'special_e']],
  niva: [[6, 'special_a'], [14, 'special_c'], [24, 'special_d'], [99, 'special_e']],
  nadir: [[8, 'special_a'], [14, 'special_c'], [23, 'special_d'], [99, 'special_e']],
  zarek: [[8, 'special_a'], [14, 'special_c'], [23, 'special_d'], [99, 'special_e']],
  mirela: [[8, 'special_a'], [10, 'special_b'], [20, 'special_c'], [99, 'special_e']],
  // Opens his arms, closes them, and lifts what he found
  boldo: [[11, 'special_a'], [19, 'special_c'], [30, 'special_d'], [99, 'special_e']],
  alba: [[8, 'special_a'], [10, 'special_b'], [20, 'special_c'], [99, 'special_e']],
};

const SKILL: Record<FighterId, Beat[]> = {
  kairo: [[3, 'skill_a'], [15, 'skill_c'], [30, 'skill_d'], [99, 'skill_e']],
  bram: [[9, 'skill_a'], [21, 'skill_c'], [99, 'skill_d']],
  vesper: [[13, 'skill_a'], [24, 'skill_c'], [99, 'skill_e']],
  cora: [[4, 'skill_a'], [99, 'skill_e']], // the spin in the middle is below
  solis: [[7, 'skill_a'], [26, 'skill_c'], [99, 'skill_e']],
  umbra: [[9, 'skill_a'], [26, 'skill_c'], [99, 'skill_e']],
  rumbo: [[14, 'skill_a'], [60, 'skill_c']],
  niva: [[8, 'skill_a'], [28, 'skill_c'], [99, 'skill_e']],
  tambo: [[16, 'skill_a'], [32, 'skill_c'], [99, 'skill_e']],
  oriel: [[8, 'skill_a'], [24, 'skill_c'], [99, 'skill_e']],
  nadir: [[10, 'skill_a'], [30, 'skill_c'], [99, 'skill_e']],
  zarek: [[8, 'skill_a'], [33, 'skill_c'], [39, 'skill_d'], [99, 'skill_e']],
  mirela: [[9, 'skill_a'], [26, 'skill_c'], [99, 'skill_e']],
  boldo: [[8, 'skill_a'], [31, 'skill_c'], [99, 'skill_e']],
  alba: [[8, 'skill_a'], [30, 'skill_c'], [99, 'skill_e']],
};

function pick(beats: Beat[], af: number): FrameName {
  for (const b of beats) if (af <= b[0]) return b[1];
  return beats[beats.length - 1][1];
}

/** Rush supers: first blow, gap between blows, how many. */
const RUSH: Partial<Record<FighterId, [number, number, number]>> = {
  kairo: [10, 6, 5],
  vesper: [9, 7, 4],
  umbra: [10, 9, 3],
  rumbo: [8, 6, 5],
  niva: [9, 6, 5],
  nadir: [10, 8, 4],
  zarek: [9, 6, 5],
  mirela: [9, 6, 5],
};

/** Ultras: the rushes alternate blows, the others keep the arms up. */
function ultraFrame(f: FighterView): FrameName {
  const af = f.actionFrame;
  const left = f.actionTotal - af;
  if (['kairo', 'vesper', 'rumbo', 'nadir', 'zarek'].includes(f.kind)) {
    if (af < 11) return 'super_a';
    if (left < 10) return 'super_e';
    return left < 26 ? 'super_d' : Math.floor(af / 3) % 2 ? 'super_b' : 'super_c';
  }
  return af < 8 ? 'power_a' : left < 9 ? 'power_c' : 'power_b';
}

function superFrame(id: FighterId, af: number): FrameName {
  const rush = RUSH[id];
  if (rush) {
    const [start, gap, hits] = rush;
    if (af < start - 2) return 'super_a';
    const n = Math.floor((af - start + 2) / gap);
    if (n >= hits + 1) return 'super_e';
    return n >= hits - 1 ? 'super_d' : n % 2 === 0 ? 'super_b' : 'super_c';
  }
  // One beat of the drum for every bolt
  if (id === 'tambo') return af < 9 ? 'super_a' : af > 42 ? 'super_e' : (af - 9) % 10 < 5 ? 'super_c' : 'super_b';
  // Fists down for every row of thorns
  if (id === 'boldo') return af < 7 ? 'super_a' : af > 42 ? 'super_e' : (af - 7) % 9 < 4 ? 'super_b' : af > 33 ? 'super_d' : 'super_c';
  if (id === 'bram') return af < 5 ? 'super_a' : af < 12 ? 'super_b' : af < 26 ? 'super_c' : af < 40 ? 'super_d' : 'super_e';
  return af < 5 ? 'super_a' : af < 13 ? 'super_b' : af < 24 ? 'super_c' : af < 34 ? 'super_d' : 'super_e';
}

/** The sprite for a fighter as the engine describes it. */
export function frameOf(f: FighterView, clock: number): FrameName {
  const af = f.actionFrame;
  const air = f.y < 294;
  switch (f.action) {
    case 'walk': {
      // Backwards, the steps play in reverse
      const back = f.vx * f.facing < 0;
      const n = Math.floor(clock / 5) % WALK_FRAMES;
      return `walk${back ? WALK_FRAMES - 1 - n : n}`;
    }
    case 'crouch':
      return af < 3 ? 'crouch_in' : 'crouch';
    case 'jump':
      return f.vy < -3 ? 'jump_up' : f.vy < 3.5 ? 'jump_top' : 'jump_fall';
    case 'dash':
      return f.vx * f.facing < 0 ? 'backdash' : 'dash';
    case 'block':
      return f.low ? 'block_low' : 'block';
    case 'parry':
      return 'parry';
    case 'light':
      return af > 2 && af <= 9 && f.lightHand ? 'light2_c' : pick(MOVES.light, af);
    case 'special':
      return pick(SPECIAL[f.kind], af);
    case 'skill':
      if (f.kind === 'cora' && af > 4 && af < 30) return Math.floor(af / 3) % 2 ? 'skill_c' : 'skill_d';
      if (f.kind === 'rumbo' && !air && af > 16) return 'skill_d';
      return pick(SKILL[f.kind], af);
    case 'super':
      return superFrame(f.kind, af);
    case 'ultra':
      return ultraFrame(f);
    case 'air_power': {
      if (!air) return 'sky_e';
      if (af < 8) return 'sky_a';
      // Those who spin have two frames for it
      return Math.floor(af / 3) % 2 ? 'sky_c' : 'sky_d';
    }
    case 'thrown':
      return af < 11 ? 'hit_b' : 'air_a';
    case 'hitstun':
      if (air) return f.vy < 0 ? 'air_a' : 'air_b';
      if (f.low) return 'hit_low';
      return f.stun > 5 ? (f.lastHitDmg > 60 ? 'hit_b' : 'hit_a') : 'hit_c';
    case 'stagger':
      return 'stagger';
    case 'knockdown':
    case 'defeat':
      if (air) return f.vy < 0 ? 'air_a' : 'air_b';
      return 'down';
    case 'victory':
      return af < 14 ? 'win_a' : 'win_b';
    default: {
      const beats = MOVES[f.action];
      if (beats) return pick(beats, af);
      return `idle${Math.floor(clock / 7) % IDLE_FRAMES}`;
    }
  }
}
