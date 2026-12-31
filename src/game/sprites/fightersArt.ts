// ============================================================================
// Fighter sheets, portraits, and which frame goes with each moment of a move.
// ============================================================================

import { moverOf, partsOf } from '../mix';
import { BURROW, FERALS, HUNT, COMET, INVERSE_FIRST, INVERSE_FORM, isBeast, isFusion, TOUCHES, type AnyId, type FighterId, type FighterView } from '../types';
import type { Beat } from './art';
import { AtlasBuilder, type AtlasData } from './atlas';
import { AwakenJob, awakenedColors } from './awakening';
import { BOSS_ART } from './bosses';
import { colorsOf, FOOT, FRAME_H, FRAME_W, paintFighter, transforms } from './costumes';
import { FUSION_ART } from './fusion';
import { INVERSE_ART } from './inverse';
import { hex, mix, PixelCanvas } from './pixels';
import { REMADE } from './remade';
import type { Pt, RigPainter } from './rig';
import { FRAME_NAMES, IDLE_FRAMES, poseOf, WALK_FRAMES, type FrameName } from './poses';

export type Look = 0 | 1;

/** Paints a fighter's sheet a few frames at a time, so the app never freezes. */
export class FighterSheetJob {
  private ab = new AtlasBuilder();
  private next = 0;
  /** The frame that is half painted. */
  private open: RigPainter | null = null;

  constructor(
    readonly id: AnyId,
    readonly look: Look,
    /** Paint the body and the colors of this form: 2, `INVERSE_FORM` or a fusion. 0 is the normal one. */
    readonly form = 0
  ) {}

  get progress(): number {
    return this.next / FRAME_NAMES.length;
  }

  /** Works for about `ms`. Returns the sheet once it is complete. */
  step(ms: number): AtlasData | null {
    const end = Date.now() + ms;
    const colors = this.form ? awakenedColors(this.id, this.look, this.form) : colorsOf(this.id, this.look);
    while (this.next < FRAME_NAMES.length) {
      const name = FRAME_NAMES[this.next];
      // The fusions are painted while the match goes on: a frame can take several visits
      this.open ??= paintFighter(this.id, this.look, poseOf(this.id, name, this.form), this.next, 1, colors, this.form, isFusion(this.form));
      if (!this.open.work(end)) return null;
      this.ab.add(name, this.open.out, FOOT[0], FOOT[1]);
      this.open = null;
      this.next++;
      if (Date.now() >= end) return null;
    }
    return this.ab.build(512);
  }
}

/** The sheet of whoever turns into something else, at phase 2 or inverse: painted again, not recolored. */
export class TransformJob {
  private paint: FighterSheetJob;
  private line: AwakenJob | null = null;

  constructor(
    private id: AnyId,
    private look: Look,
    private form = 2
  ) {
    this.paint = new FighterSheetJob(id, look, form);
  }

  get progress(): number {
    return this.line ? 0.95 + this.line.progress * 0.05 : this.paint.progress * 0.95;
  }

  step(ms: number): AtlasData | null {
    if (this.line) return this.line.step(ms);
    const sheet = this.paint.step(ms);
    if (sheet) this.line = new AwakenJob(this.id, this.look, sheet, this.form, true);
    return null;
  }
}

/** What turns the normal sheet of a fighter into the one of a phase. */
export const phaseJob = (id: AnyId, look: Look, sheet: AtlasData, phase: number): AwakenJob | TransformJob =>
  phase >= INVERSE_FORM || (phase === 2 && transforms(id)) ? new TransformJob(id, look, phase) : new AwakenJob(id, look, sheet, phase);

/** Phase 3 of those who turned into something else: their new body, in other colors. */
export const lastPhaseJob = (id: AnyId, look: Look, sheet: AtlasData): AwakenJob => new AwakenJob(id, look, sheet, 3, false, 2);

/** Any pose, any size: menus and splash screens. */
export function paintPose(id: AnyId, look: Look, frame: FrameName, zoom: number, form = 0): PixelCanvas {
  return paintFighter(id, look, poseOf(id, frame, form), 0, zoom, form ? awakenedColors(id, look, form) : undefined, form).out;
}

export const PORTRAIT = 72;
/** How far to the right and down the face is, for whoever has too much on the head. */
const FACE_AT: Partial<Record<FighterId, [body: Pt, beast: Pt]>> = { zarek: [[6, 11], [20, 16]], alba: [[0, 43], [0, 43]] };

function faceAt(id: FighterId, form: number): Pt {
  if (isFusion(form)) return FUSION_ART[id][form - INVERSE_FIRST].face ?? faceAt(id, form === INVERSE_FIRST ? INVERSE_FORM : 2);
  if (form === INVERSE_FORM) return INVERSE_ART[id].face ?? [0, 0];
  const own = REMADE[id]?.face ?? (id in BOSS_ART ? BOSS_ART[id as keyof typeof BOSS_ART].face : undefined);
  return own ?? FACE_AT[id]?.[form > 1 ? 1 : 0] ?? [0, 0];
}

const PORTRAIT_ZOOM = 4;

/** The portrait of a form, a bit at a time: the body behind it takes as long as ten frames of a match. */
export class PortraitJob {
  private body: RigPainter;
  /** The one that the head comes from, when nobody has framed it yet. */
  private guide: RigPainter | null = null;

  constructor(
    readonly id: AnyId,
    readonly look: Look,
    readonly bust: boolean,
    readonly form: number,
    later = true
  ) {
    this.body = portraitBody(id, look, form, later);
    const { head } = partsOf(id);
    if (head !== id && !corners.has(`${head}${form}`)) this.guide = portraitBody(head, 0, form, later);
  }

  step(ms: number): PixelCanvas | null {
    const end = Date.now() + ms;
    const { head } = partsOf(this.id);
    if (this.guide) {
      if (!this.guide.work(end)) return null;
      cornerOf(head, this.form, this.guide);
      this.guide = null;
    }
    if (!this.body.work(end)) return null;
    // The same piece of the head for whoever wears it
    const [x, y] = this.id === head ? cornerOf(head, this.form, this.body) : corners.get(`${head}${this.form}`)!;
    return framePortrait(this.id, this.look, this.bust, this.form, this.body.out, [Math.round(this.body.headAt[0] + x), Math.round(this.body.headAt[1] + y)]);
  }
}

/** Head and shoulders, over the fighter's colors or cut out (`bust`). */
export function paintPortrait(id: AnyId, look: Look, bust = false, form = 0): PixelCanvas {
  const job = new PortraitJob(id, look, bust, form, false);
  for (;;) {
    const done = job.step(1000);
    if (done) return done;
  }
}

/** The corner of the frame of each head in each form, from where the head goes. */
const corners = new Map<string, Pt>();

function cornerOf(id: FighterId, form: number, { out: pc, headAt }: RigPainter): Pt {
  // Find the top of the head, and frame from there
  const cx = (FOOT[0] + 2) * PORTRAIT_ZOOM;
  let top = 0;
  for (; top < pc.h; top++) {
    let hit = false;
    for (let x = cx - 14; x < cx + 14; x++) if (pc.alpha(x, top) > 0) hit = true;
    if (hit) break;
  }
  const [right, down] = faceAt(id, form);
  const corner: Pt = [cx - PORTRAIT / 2 + right - headAt[0], top - 5 + down - headAt[1]];
  corners.set(`${id}${form}`, corner);
  return corner;
}

function portraitBody(id: AnyId, look: Look, form: number, later: boolean): RigPainter {
  const stand = poseOf(id, 'idle0', form);
  return paintFighter(
    id,
    look,
    // Shoulders square, weapon out of the way
    { ...stand, hip: [0, 0], lean: 2, tilt: 0, handN: [-4, 13], handF: [6, 13], weapon: -90, prop: '', wind: [9, -3] },
    0,
    PORTRAIT_ZOOM,
    form ? awakenedColors(id, look, form) : colorsOf(id, look),
    form,
    later
  );
}

function framePortrait(id: AnyId, look: Look, bust: boolean, form: number, pc: PixelCanvas, [dx, dy]: Pt): PixelCanvas {
  const out = new PixelCanvas(PORTRAIT, PORTRAIT);
  const c = form ? awakenedColors(id, look, form) : colorsOf(id, look);
  const night = hex('#0b0f24');
  const a = mix(hex(c.primary), night, 0.25);
  const b = mix(hex(c.primary), night, 0.78);
  for (let y = 0; y < PORTRAIT && !bust; y++) {
    for (let x = 0; x < PORTRAIT; x++) {
      const t = (x + y) / (PORTRAIT * 2);
      out.set(x, y, mix(a, b, Math.min(1, Math.floor((t + (((x + y * 2) % 4) - 1.5) * 0.02) * 7) / 6)));
    }
  }
  for (let y = 0; y < PORTRAIT; y++) {
    for (let x = 0; x < PORTRAIT; x++) {
      if (pc.alpha(x + dx, y + dy) > 0) out.set(x, y, pc.get(x + dx, y + dy));
    }
  }
  return out;
}

export { FRAME_NAMES, FRAME_W, FRAME_H, FOOT, IDLE_FRAMES };

// ---------------------------------------------------------------- animation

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
  reves: BOSS_ART.reves.special,
  bruma: BOSS_ART.bruma.special,
  ascua: BOSS_ART.ascua.special,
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
  reves: BOSS_ART.reves.skill,
  bruma: BOSS_ART.bruma.skill,
  ascua: BOSS_ART.ascua.skill,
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
  reves: [9, 6, 5],
  ascua: [10, 8, 4],
};

/** Ultras: the rushes alternate blows, the others keep the arms up. */
function ultraFrame(f: FighterView): FrameName {
  const af = f.actionFrame;
  const left = f.actionTotal - af;
  if (['kairo', 'vesper', 'rumbo', 'nadir', 'zarek'].includes(moverOf(f))) {
    if (af < 11) return 'super_a';
    if (left < 10) return 'super_e';
    return left < 26 ? 'super_d' : Math.floor(af / 3) % 2 ? 'super_b' : 'super_c';
  }
  return af < 8 ? 'power_a' : left < 9 ? 'power_c' : 'power_b';
}

function superFrame(id: FighterId, af: number): FrameName {
  const own = id in BOSS_ART ? BOSS_ART[id as keyof typeof BOSS_ART].super : undefined;
  if (own) return pick(own, af);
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

/**
 * Under the floor or vanished, in its inverse form: there is nothing to draw.
 * As `burrowed` in `inverse.rs`, and `is_away` in `fusion.rs`.
 */
export function isGone(f: FighterView): boolean {
  const af = f.actionFrame;
  const style = FERALS[f.feral];
  if (style === 'comet') {
    const falls = Math.round((f.actionTotal - COMET.first - 16) / COMET.gap);
    // It is seen a bit before it hits, on its way down
    const at = (af - COMET.first + COMET.gap) % COMET.gap;
    return af >= 6 && af < COMET.first + falls * COMET.gap - 10 && at >= COMET.up && at < COMET.gap - COMET.fall;
  }
  if (style === 'burrow') return af >= BURROW.under && af < BURROW.out;
  if (style !== 'hunt' || af < 4) return false;
  const bites = Math.round((f.actionTotal - HUNT.first - 14) / HUNT.gap);
  return af < HUNT.first + bites * HUNT.gap - 8 && !(af >= HUNT.first && (af - HUNT.first) % HUNT.gap < HUNT.up);
}

/** X and down + X of an inverse form: `[last frame, a, c, d or e]` by style, with the frames of `inverse.rs`. */
const FERAL_BEATS: Record<string, Beat[]> = {
  pounce: [[8, 'a'], [25, 'c'], [34, 'd'], [99, 'e']],
  roar: [[11, 'a'], [14, 'b'], [24, 'c'], [31, 'd'], [99, 'e']],
  inhale: [[6, 'a'], [22, 'd'], [32, 'c'], [99, 'e']],
  burrow: [[27, 'a'], [38, 'c'], [45, 'd'], [99, 'e']],
  tail: [[9, 'a'], [11, 'b'], [19, 'c'], [27, 'd'], [99, 'e']],
  sting: [[9, 'a'], [11, 'b'], [19, 'c'], [27, 'd'], [99, 'e']],
};

function feralFrame(f: FighterView, prefix: 'special' | 'skill'): FrameName {
  const af = f.actionFrame;
  const left = f.actionTotal - af;
  const beat = (): string => {
    switch (FERALS[f.feral]) {
      case 'charge':
        // Two steps of the same run
        return af < 7 ? 'a' : af > 27 ? 'e' : Math.floor(af / 4) % 2 ? 'c' : 'd';
      case 'rend':
        // One hand and then the other
        return af < 6 ? 'a' : left < 14 ? 'e' : Math.floor((af - 6) / 7) % 2 ? 'd' : 'c';
      case 'breath':
        return af < 9 ? 'a' : af < 12 ? 'b' : left < 7 ? 'e' : Math.floor(af / 4) % 2 ? 'c' : 'd';
      case 'swarm':
        return af < 9 ? 'a' : left < 10 ? 'e' : Math.floor((af - 9) / 3) % 2 ? 'd' : 'c';
      default:
        return pick(FERAL_BEATS[FERALS[f.feral]] ?? FERAL_BEATS.roar, af);
    }
  };
  return `${prefix}_${beat()}`;
}

function feralSuperFrame(f: FighterView): FrameName {
  const af = f.actionFrame;
  const left = f.actionTotal - af;
  switch (FERALS[f.feral]) {
    case 'frenzy':
      return af < 10 ? 'super_a' : left < 9 ? 'super_e' : left < 24 ? 'super_d' : Math.floor((af - 10) / 6) % 2 ? 'super_c' : 'super_b';
    case 'beam':
      return af < 14 ? 'super_a' : left < 7 ? 'super_e' : left < 14 ? 'super_d' : Math.floor(af / 3) % 2 ? 'super_c' : 'super_b';
    case 'eruption':
      return af < 9 ? 'super_a' : left < 7 ? 'super_e' : left < 15 ? 'super_d' : (af - 9) % 8 < 4 ? 'super_b' : 'super_c';
    default:
      if (af < HUNT.first - 2) return 'super_a';
      return left < 8 ? 'super_e' : left < 22 ? 'super_d' : Math.floor((af - HUNT.first) / HUNT.gap) % 2 ? 'super_c' : 'super_b';
  }
}

/** The Super of a fusion, with the four poses of a Super and those of the air. */
function fusedFrame(f: FighterView): FrameName {
  const af = f.actionFrame;
  const left = f.actionTotal - af;
  if (af < 12) return FERALS[f.feral] === 'comet' && af > 3 ? 'sky_a' : 'super_a';
  switch (FERALS[f.feral]) {
    case 'comet': {
      const at = (af - COMET.first + COMET.gap) % COMET.gap;
      if (at >= COMET.gap - COMET.fall && left > 24) return 'sky_c';
      return left < 8 ? 'super_e' : left < 26 ? 'super_d' : Math.floor((af - COMET.first) / COMET.gap) % 2 ? 'super_c' : 'super_b';
    }
    case 'barrage':
      return left < 9 ? 'super_e' : left < 22 ? 'super_d' : Math.floor(af / 5) % 2 ? 'super_c' : 'super_b';
    case 'avatar':
      return left < 9 ? 'super_e' : left < 20 ? 'super_d' : (af - 12) % 12 < 6 ? 'super_b' : 'super_c';
    default:
      return left < 9 ? 'super_e' : left < 24 ? 'super_d' : Math.floor(af / 4) % 2 ? 'super_c' : 'super_b';
  }
}

/** Frames later, or sooner, that a blow lands because of how its form hits (`Touch::late` in `fusion.rs`). */
const LATE: Record<string, [light: number, heavy: number]> = { swift: [-1, -2], breaker: [0, 3] };

/** Frame of an ordinary blow as if it were the usual one: the sprites go by it, whatever its form does. */
export function blowFrame(f: FighterView): number {
  const late = LATE[TOUCHES[f.touch] ?? ''];
  if (!late) return f.actionFrame;
  const heavy = f.action === 'heavy' || f.action === 'sweep' || f.action === 'air_heavy';
  // On the floor only: in the air, the slow ones are not slower
  return Math.max(0, f.actionFrame - (heavy && (late[1] < 0 || f.action !== 'air_heavy') ? late[1] : heavy ? 0 : late[0]));
}

/** The sprite for a fighter as the engine describes it. */
export function frameOf(f: FighterView, clock: number): FrameName {
  const af = f.actionFrame;
  const air = f.y < 294;
  const mover = moverOf(f);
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
    case 'call':
      // Down to the floor, and up with it
      return af < 5 ? 'power_a' : af < 32 ? 'power_b' : 'idle0';
    case 'dash':
      return f.vx * f.facing < 0 ? 'backdash' : 'dash';
    case 'block':
      return f.low ? 'block_low' : 'block';
    case 'parry':
      return 'parry';
    case 'light':
      // A double one uses both hands
      if (TOUCHES[f.touch] === 'double' && af > 8 && af < 13) return f.lightHand ? 'light_c' : 'light2_c';
      return af > 2 && af <= 9 && f.lightHand ? 'light2_c' : pick(MOVES.light, blowFrame(f));
    case 'special':
      return pick(SPECIAL[mover], af);
    case 'skill':
      if (mover === 'cora' && af > 4 && af < 30) return Math.floor(af / 3) % 2 ? 'skill_c' : 'skill_d';
      if (mover === 'rumbo' && !air && af > 16) return 'skill_d';
      return pick(SKILL[mover], af);
    case 'super':
      return superFrame(mover, af);
    case 'ultra':
      return ultraFrame(f);
    case 'feral':
      return feralFrame(f, 'special');
    case 'feral_skill':
      return feralFrame(f, 'skill');
    case 'feral_super':
      return feralSuperFrame(f);
    case 'fused':
      return fusedFrame(f);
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
      if (beats) {
        const at = blowFrame(f);
        // The second blow of a double one: it goes back, and out again
        if (TOUCHES[f.touch] === 'double' && !air && f.action !== 'low' && at > 12) return at < 15 ? pick(beats, f.action === 'heavy' ? 6 : 8) : at < 21 ? pick(beats, 13) : pick(beats, at);
        return pick(beats, at);
      }
      return `idle${Math.floor(clock / 7) % IDLE_FRAMES}`;
    }
  }
}
