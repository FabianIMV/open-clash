// ============================================================================
// Paints what the world of the titans needs, a piece at a time while the
// introduction shows: the titan and its land in one sheet, the layers that
// repeat on their own, and the frames of a fighter that runs for its life.
// ============================================================================

import { fighterAt } from '../../mix';
import { getSheet, prepare, toPicture, toSheet, type Picture2D, type Sheet } from '../../render/assets';
import { AtlasBuilder, type AtlasData } from '../../sprites/atlas';
import { AwakenJob, awakenedColors } from '../../sprites/awakening';
import { colorsOf, FOOT, paintFighter } from '../../sprites/costumes';
import type { PixelCanvas } from '../../sprites/pixels';
import { poseOf } from '../../sprites/poses';
import type { FullPose, Pt, RigPainter } from '../../sprites/rig';
import { AWAKE_FIRST, INVERSE_FIRST, INVERSE_FORM, isBeast, isFusion, STAGES, type AnyId } from '../../types';
import { REALM_ART } from '../art';
import { painted, type Drawing, type Limb, type RealmArt } from '../art/kit';
import type { TitanId } from '../types';
import { PIECES } from './pieces';

/** A realm on the phone. */
export interface Realm {
  art: RealmArt;
  /** Everything that is not a layer: `head0`, `rock1`... A limb hangs from its pivot; the props, from the middle of their base. */
  sheet: Sheet;
  sky: Picture2D;
  far: Picture2D;
  mid: Picture2D;
  ground: Picture2D;
  hide: Picture2D;
}

const LAYERS = ['sky', 'far', 'mid', 'ground', 'hide'] as const;
type Layer = (typeof LAYERS)[number];

/** One frame of one drawing at each visit: the longest takes as long as a frame of a fighter. */
class RealmJob {
  private list: Array<[name: string, d: Drawing, frame: number]> = [];
  private ab = new AtlasBuilder();
  private layers: Partial<Record<Layer, Picture2D>> = {};
  private at = 0;

  constructor(private art: RealmArt) {
    const { titan, land, giant } = art;
    const add = (name: string, d: Drawing) => {
      for (let n = 0; n < d.frames; n++) this.list.push([name, d, n]);
    };
    for (const [name, d] of Object.entries(titan)) add(name, d as Drawing);
    for (const [name, d] of Object.entries(land)) if (typeof d === 'object' && 'paint' in d) add(name, d as Drawing);
    if (giant) for (const [name, d] of Object.entries(giant)) add(`giant_${name}`, d as Drawing);
  }

  get progress(): number {
    return this.at / (this.list.length + 1);
  }

  step(ms: number): Realm | null {
    const end = Date.now() + ms;
    while (this.at < this.list.length) {
      const [name, d, n] = this.list[this.at++];
      const pc = painted(d, n);
      if ((LAYERS as readonly string[]).includes(name)) this.layers[name as Layer] = toPicture(pc);
      else {
        const pivot = (d as Limb).pivot;
        const middle = name === 'shot';
        this.ab.add(`${name}${n}`, pc, pivot ? pivot[0] : pc.w / 2, pivot ? pivot[1] : middle ? pc.h / 2 : pc.h);
      }
      if (Date.now() >= end) return null;
    }
    return { art: this.art, sheet: toSheet(this.ab.build(1024)), ...(this.layers as Record<Layer, Picture2D>) };
  }
}

const realms = new Map<TitanId, Realm>();
const realmJobs = new Map<TitanId, RealmJob>();

/** Paints for about `ms`; at 1, `getRealm` answers. */
export function prepareRealm(id: TitanId, ms: number): number {
  if (realms.has(id)) return 1;
  let job = realmJobs.get(id);
  if (!job) realmJobs.set(id, (job = new RealmJob(REALM_ART[id])));
  const done = job.step(ms);
  if (!done) return Math.min(0.99, job.progress);
  realmJobs.delete(id);
  realms.set(id, done);
  while (realms.size > 2) realms.delete(realms.keys().next().value as TitanId);
  return 1;
}

export function getRealm(id: TitanId): Realm | null {
  const r = realms.get(id);
  if (!r) return null;
  // The one that is used is the last one to go
  if (realms.size > 1) {
    realms.delete(id);
    realms.set(id, r);
  }
  return r;
}

/** The head of a titan for the menus: it is painted at once, and there are only five. */
const heads = new Map<TitanId, Picture2D>();
export function getHead(id: TitanId): Picture2D {
  let p = heads.get(id);
  if (!p) heads.set(id, (p = toPicture(painted(REALM_ART[id].titan.head, 0))));
  return p;
}

let pieces: Sheet | null = null;
/** Sparks, dust, stones and marks. */
export function getPieces(): Sheet {
  if (pieces) return pieces;
  const ab = new AtlasBuilder();
  for (const [name, d] of Object.entries(PIECES)) {
    for (let n = 0; n < d.frames; n++) {
      const pc = painted(d, n);
      ab.add(`${name}${n}`, pc, pc.w / 2, name === 'shock' ? pc.h : pc.h / 2);
    }
  }
  return (pieces = toSheet(ab.build(256)));
}

// --------------------------------------------------------------- the runner

export const RUN_FRAMES = 8;
const FRAMES = [...Array.from({ length: RUN_FRAMES }, (_, i) => `run${i}`), 'slide', 'cling'] as const;

/** A real run: bent forward, one leg flying behind and the arms against the legs. A beast already leans, and keeps its hands. */
function runPose(id: AnyId, form: number, name: (typeof FRAMES)[number]): FullPose {
  const stand = poseOf(id, 'walk0', form);
  const beast = isBeast(form);
  if (name === 'slide') return { ...stand, hip: [-4, 14], lean: -38, tilt: 26, footN: [13, 1], footF: [20, 3], handN: [-11, 9], handF: [8, -3], wind: [14, 4], face: 'calm' };
  if (name === 'cling') return { ...stand, hip: [0, 9], lean: 12, footN: [-8, 0], footF: [7, 0], handN: [5, 13], handF: [11, 11], wind: [3, -8], face: 'hurt' };
  const a = (Number(name.slice(3)) / RUN_FRAMES) * Math.PI * 2;
  // The foot goes back along the ground, flies up behind the knee and comes ahead
  const leg = (p: number): Pt => {
    const [c, s] = [Math.cos(a + p), -Math.sin(a + p)];
    return [c * 16 - 2, Math.max(0, s) * (c < 0 ? 15 : 9) + (c < -0.6 && s < 0.4 ? 3 : 0)];
  };
  const swing = Math.cos(a);
  const up = Math.abs(Math.sin(a + 0.5));
  const wide = beast ? 5 : 11;
  const [hn, hf] = beast ? [stand.handN, stand.handF] : [[2, 5], [5, 3]];
  return {
    ...stand,
    hip: [3, 3 - up * 4],
    lean: stand.lean + (beast ? 9 : 17),
    tilt: beast ? stand.tilt : stand.tilt - 8,
    footN: leg(0),
    footF: leg(Math.PI),
    handN: [hn[0] - swing * wide, hn[1] - Math.abs(swing) * 2.4 - (swing < 0 ? 3 : 0)],
    handF: [hf[0] + swing * wide, hf[1] - Math.abs(swing) * 2.4 - (swing > 0 ? 3 : 0)],
    wind: [15, 1 + Math.sin(a * 2) * 4],
    arcs: [],
  };
}

/** Those frames, in one form. */
class RunnerJob {
  private ab = new AtlasBuilder();
  private at = 0;
  private open: RigPainter | null = null;

  constructor(
    private id: AnyId,
    private form: number
  ) {}

  get progress(): number {
    return this.at / FRAMES.length;
  }

  step(ms: number): AtlasData | null {
    const end = Date.now() + ms;
    const { id, form } = this;
    const colors = form ? awakenedColors(id, 0, form) : colorsOf(id, 0);
    while (this.at < FRAMES.length) {
      this.open ??= paintFighter(id, 0, runPose(id, form, FRAMES[this.at]), this.at, 1, colors, form, true);
      if (!this.open.work(end)) return null;
      this.ab.add(FRAMES[this.at], this.open.out, FOOT[0], FOOT[1]);
      this.open = null;
      this.at++;
      if (Date.now() >= end && this.at < FRAMES.length) return null;
    }
    const data = this.ab.build(512);
    // The outline of its form, as in the rest of its sheet
    return form === INVERSE_FORM ? new AwakenJob(id, 0, data, form, true).step(1e6) : data;
  }
}

const runners = new Map<string, Sheet>();
const runnerJobs = new Map<string, RunnerJob>();

function prepareRunner(id: AnyId, form: number, ms: number): number {
  const key = `${id}${form}`;
  if (runners.has(key)) return 1;
  let job = runnerJobs.get(key);
  if (!job) runnerJobs.set(key, (job = new RunnerJob(id, form)));
  const data = job.step(ms);
  if (!data) return Math.min(0.99, job.progress);
  runnerJobs.delete(key);
  runners.set(key, toSheet(data));
  while (runners.size > 12) runners.delete(runners.keys().next().value as string);
  return 1;
}

/** Its run in a form, or in the closest one that is painted. */
export const getRunner = (id: AnyId, form: number): Sheet | null =>
  runners.get(`${id}${form}`) ?? (isFusion(form) ? runners.get(`${id}${isBeast(form) ? INVERSE_FORM : 1}`) : undefined) ?? runners.get(`${id}0`) ?? null;

const EARLY = [0, 1, INVERSE_FORM];

/** Everything a race needs. At 1 it can start; the fusions are painted on the way. */
export function prepareRace(titan: TitanId, fighter: number, ms: number): number {
  const end = Date.now() + ms;
  const f = fighterAt(fighter);
  const land = prepareRealm(titan, ms);
  const left = () => Math.max(1, end - Date.now());
  let runs = 0;
  if (land >= 1) for (const form of EARLY) runs += Date.now() < end || runners.has(`${f.id}${form}`) ? prepareRunner(f.id, form, left()) : 0;
  const body = runs >= EARLY.length ? prepare(left(), STAGES[f.homeStage].id, [[f.id, 0]]) : 0;
  const done = land * 0.4 + (runs / EARLY.length) * 0.12 + body * 0.48;
  return done > 1 - 1e-6 ? 1 : done;
}

/** Only what the map shows: the land, and the fighter standing. */
export function prepareMap(titan: TitanId, ms: number): number {
  return prepareRealm(titan, ms);
}

/** The run of a fusion, a few milliseconds of each picture once it is in one of its two halves. */
export function paintRunLater(id: AnyId, form: number, ms: number): void {
  if (!form) return;
  const next = isFusion(form) ? form : form === INVERSE_FORM ? INVERSE_FIRST : AWAKE_FIRST;
  if (getSheet(id, 0)) prepareRunner(id, next, ms);
}
