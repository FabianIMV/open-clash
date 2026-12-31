// ============================================================================
// Turns the painted sprites into Skia images. Fighters are painted in small
// slices while the versus screen shows; stages and portraits, when needed.
// ============================================================================

import {
  AlphaType,
  BlendMode,
  ColorType,
  FilterMode,
  MipmapMode,
  PaintStyle,
  Skia,
  type SkImage,
  type SkPaint,
  type SkRect,
} from '@shopify/react-native-skia';
import type { AtlasData } from '../sprites/atlas';
import type { AwakenJob } from '../sprites/awakening';
import { partsOf } from '../mix';
import { transforms } from '../sprites/costumes';
import { FighterSheetJob, lastPhaseJob, paintPortrait, PortraitJob, paintPose, phaseJob, type Look, type TransformJob } from '../sprites/fightersArt';
import { buildFxAtlas } from '../sprites/fxArt';
import { AwakenedFxJob, FusionFxJob, RecolorJob } from '../sprites/phaseTwo';
import { GiantJob } from '../sprites/giants';
import { paintStage } from '../sprites/stageArt';
import type { PixelCanvas } from '../sprites/pixels';
import { AWAKE_FIRST, formOf, INVERSE_FIRST, INVERSE_FORM, isBeast, isFusion, POWER_BURST, type AnyId, type FighterId, type FighterView, type MatchView, type StageId } from '../types';

export interface SpriteFrame {
  src: SkRect;
  w: number;
  h: number;
  ax: number;
  ay: number;
}

export interface Sheet {
  image: SkImage;
  frames: Map<string, SpriteFrame>;
}

export interface Picture2D {
  image: SkImage;
  src: SkRect;
  w: number;
  h: number;
}

export interface StageImages {
  sky: Picture2D;
  far: Picture2D;
  mid: Picture2D;
  floor: Picture2D;
  top: string;
  bottom: string;
}

export const NEAREST = { filter: FilterMode.Nearest, mipmap: MipmapMode.None };

function toImage(width: number, height: number, pixels: Uint8Array): SkImage {
  const img = Skia.Image.MakeImage(
    { width, height, colorType: ColorType.RGBA_8888, alphaType: AlphaType.Unpremul },
    Skia.Data.fromBytes(pixels),
    width * 4
  );
  if (!img) throw new Error('Could not create a Skia image');
  return img;
}

export function toSheet(data: AtlasData): Sheet {
  const frames = new Map<string, SpriteFrame>();
  for (const [name, f] of data.frames) {
    frames.set(name, { src: Skia.XYWHRect(f.x, f.y, f.w, f.h), w: f.w, h: f.h, ax: f.ax, ay: f.ay });
  }
  return { image: toImage(data.width, data.height, data.pixels), frames };
}

export function toPicture(pc: PixelCanvas): Picture2D {
  return { image: toImage(pc.w, pc.h, pc.data), src: Skia.XYWHRect(0, 0, pc.w, pc.h), w: pc.w, h: pc.h };
}

/** Keeps the last `max` things that were asked for. */
class Recent<T> {
  private map = new Map<string, T>();
  constructor(private max: number) {}
  get(key: string): T | undefined {
    const v = this.map.get(key);
    if (v !== undefined) {
      this.map.delete(key);
      this.map.set(key, v);
    }
    return v;
  }
  delete(key: string): void {
    this.map.delete(key);
  }
  set(key: string, v: T): void {
    this.map.set(key, v);
    while (this.map.size > this.max) this.map.delete(this.map.keys().next().value as string);
  }
}

/** The phases of the awakening, and the inverse form: what is painted before a match. */
const FORMS = [1, 2, 3, INVERSE_FORM] as const;
/** And the fusions, that are painted while it goes on (`paintLater`). */
export type Form = (typeof FORMS)[number] | typeof INVERSE_FIRST | typeof AWAKE_FIRST;

/** A fighter in its own colors, and in every form as they are ready. */
interface Cast {
  base: Sheet;
  forms: Partial<Record<Form, Sheet>>;
  /** The forms that are being painted. */
  jobs: Partial<Record<Form, AwakenJob | TransformJob>>;
}

/** Bodies: both of a match, and the two before them. */
const casts = new Recent<Cast>(4);
const stages = new Recent<StageImages>(3);
const pictures = new Recent<Picture2D>(44);
/** Half painted fighters. In the workshop there can be a new one with every touch. */
const jobs = new Recent<FighterSheetJob>(6);
/** By who they are of: a forged fighter takes them from its three parts. */
const awakenedFx = new Recent<Partial<Record<Form, Sheet>>>(8);
const awakenedFxJobs = new Map<string, AwakenedFxJob | RecolorJob>();
const giants = new Recent<Sheet>(4);
const giantJobs = new Map<FighterId, GiantJob>();
let fx: Sheet | null = null;

/** Shares of the work: its usual sheet, then every form. The rest, its awakened effects. */
const PAINTING = 0.4;
const SWAPPING = 0.42;
/** And its giant. */
const GIANT = 0.04;

/** The inverse form is painted from nothing: it takes most of that time. */
const SHARE: Record<(typeof FORMS)[number], number> = { 1: 0.05, 2: 0.05, 3: 0.05, [INVERSE_FORM]: 0.85 };

const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);

const keyOf = (id: AnyId, look: Look) => `${id}${look}`;

export function getFx(): Sheet {
  if (!fx) fx = toSheet(buildFxAtlas());
  return fx;
}

export function getStage(id: StageId): StageImages {
  let s = stages.get(id);
  if (!s) {
    const art = paintStage(id);
    s = { sky: toPicture(art.sky), far: toPicture(art.far), mid: toPicture(art.mid), floor: toPicture(art.floor), top: art.top, bottom: art.bottom };
    stages.set(id, s);
  }
  return s;
}

/** The sheet of a fighter, or null while it is still being painted. A fusion that is not ready borrows the body of who commands. */
export function getSheet(id: AnyId, look: Look, phase = 0): Sheet | null {
  const cast = casts.get(keyOf(id, look));
  if (!cast) return null;
  const { forms } = cast;
  return (phase ? forms[phase as Form] : undefined) ?? (isFusion(phase) ? forms[isBeast(phase) ? INVERSE_FORM : 2] : undefined) ?? cast.base;
}

/**
 * Paints for about `ms` what a match needs. Returns how much is done; at 1,
 * everything is ready and `getSheet` answers for both fighters.
 */
export function prepare(ms: number, stage: StageId, cast: Array<[AnyId, Look]>): number {
  const end = Date.now() + ms;
  let done = 0;
  const total = cast.length + 1;
  for (const [id, look] of cast) {
    const key = keyOf(id, look);
    const ready = casts.get(key);
    if (ready) {
      // Painted: now its awakened colors
      done += PAINTING;
      const swaps = sum(FORMS.map((form) => prepareSwap(ready, id, look, form, end) * SHARE[form]));
      done += SWAPPING * swaps;
      if (swaps > 1 - 1e-6) done += GIANT * prepareGiant(partsOf(id).power, end) + ((1 - PAINTING - SWAPPING - GIANT) * sum(fxOf(id).map((own) => sum(FORMS.map((phase) => prepareFx(own, phase, end)))))) / FORMS.length / fxOf(id).length;
      continue;
    }
    if (Date.now() >= end) {
      done += (jobs.get(key)?.progress ?? 0) * PAINTING;
      continue;
    }
    let job = jobs.get(key);
    if (!job) {
      job = new FighterSheetJob(id, look);
      jobs.set(key, job);
    }
    const data = job.step(Math.max(1, end - Date.now()));
    if (data) {
      const own: Cast = { base: toSheet(data), forms: {}, jobs: {} };
      casts.set(key, own);
      jobs.delete(key);
      // The third form of who changes of body comes out of the second one
      for (const phase of FORMS) if (phase !== 3 || !transforms(id)) own.jobs[phase] = phaseJob(id, look, data, phase);
      done += PAINTING;
    } else {
      done += job.progress * PAINTING;
    }
  }
  if (stages.get(stage) && fx) done++;
  else if (Date.now() < end) {
    getFx();
    getStage(stage);
    done++;
  }
  return done > total - 1e-6 ? 1 : done / total;
}

/** The pieces of the giant of a fighter (of a forged one, that of its element), or null while they are being painted. */
export function getGiant(id: FighterId): Sheet | null {
  return giants.get(id) ?? null;
}

/** Paints a giant for about `ms`, before anything else: the workshop shows it on its own. */
export const paintGiant = (id: FighterId, ms: number): number => prepareGiant(id, Date.now() + ms);

function prepareGiant(id: FighterId, end: number): number {
  if (giants.get(id)) return 1;
  let job = giantJobs.get(id);
  if (!job) giantJobs.set(id, (job = new GiantJob(id)));
  const data = Date.now() < end ? job.step(end - Date.now()) : null;
  if (!data) return Math.min(0.99, job.progress);
  giants.set(id, toSheet(data));
  giantJobs.delete(id);
  return 1;
}

/** Effects of an awakened fighter, or null while they are being painted. */
export function getAwakenedFx(id: FighterId, phase: Form): Sheet | null {
  return awakenedFx.get(id)?.[phase] ?? null;
}

function prepareSwap(cast: Cast, id: AnyId, look: Look, phase: Form, end: number): number {
  if (cast.forms[phase]) return 1;
  const job = cast.jobs[phase];
  const data = job && Date.now() < end ? job.step(end - Date.now()) : null;
  if (!data) return Math.min(0.99, job?.progress ?? 0);
  cast.forms[phase] = toSheet(data);
  delete cast.jobs[phase];
  if (phase === 2 && transforms(id)) cast.jobs[3] = lastPhaseJob(id, look, data);
  return 1;
}

/** Whose effects a fighter needs. */
const fxOf = (id: AnyId): FighterId[] => {
  const { head, body, power } = partsOf(id);
  return [head, body, power].filter((own, i, all) => all.indexOf(own) === i);
};

function prepareFx(id: FighterId, phase: Form, end: number): number {
  let own = awakenedFx.get(id);
  if (!own) awakenedFx.set(id, (own = {}));
  if (own[phase]) return 1;
  const key = `${id}${phase}`;
  let job = awakenedFxJobs.get(key);
  if (!job) {
    // Phase 3 comes out of phase 2, that leaves its job here
    if (phase === 3) return 0;
    awakenedFxJobs.set(key, (job = new AwakenedFxJob(id, phase)));
  }
  const data = Date.now() < end ? job.step(end - Date.now()) : null;
  if (!data) return Math.min(0.99, job.progress);
  own[phase] = toSheet(data);
  awakenedFxJobs.delete(key);
  if (phase === 2) awakenedFxJobs.set(`${id}3`, new RecolorJob(id, data));
  return 1;
}

// --------------------------------------------------- while the match goes on

interface Later {
  step(ms: number, calm?: boolean): unknown;
  readonly waits?: boolean;
}

/** Half painted fusions and portraits. */
const laterJobs = new Recent<Later>(10);

/** What a fighter may need soon, by order: `[what, form]`, and of whom the effects are. Nothing that is already painted. */
type Want = ['body' | 'face' | 'bust', Form] | ['fx', Form, FighterId];

function wantsOf(m: MatchView, f: FighterView, look: Look, hud: boolean, wild: boolean): Want[] {
  const now = formOf(f) as Form | 0;
  // The fusion it can get to from here
  const next = f.inverse ? INVERSE_FIRST : AWAKE_FIRST;
  const list: Want[] = [];
  const fxs = (form: Form) => fxOf(f.kind).map((own): Want => ['fx', form, own]);
  const all = (form: Form) => list.push(['body', form], ...fxs(form), ['face', form], ['bust', form]);
  if (now) list.push(...(isFusion(now) ? ([['body', now], ...fxs(now)] as Want[]) : []), ['face', now], ['bust', now]);
  if (!wild && now && !isFusion(now) && f.power < 3) all(next);
  // Nobody is fighting: a good moment to get ahead
  if (!wild && !now && hud && m.phase !== 'fight') list.push(['body', AWAKE_FIRST], ['body', INVERSE_FIRST], ...fxs(AWAKE_FIRST), ...fxs(INVERSE_FIRST));
  const cast = casts.get(keyOf(f.kind, look));
  if (!cast) return [];
  return list.filter(([what, form, own]) =>
    what === 'body' ? !cast.forms[form] : what === 'fx' ? !awakenedFx.get(own)?.[form] : hud && !pictures.get(faceKey(f.kind, look, what === 'bust', form))
  );
}

const QUIET = 7;

/**
 * Milliseconds of each picture for this: more while nothing moves. A fusion takes from one to
 * three seconds of work, and half of the fighters are more than ten in a form before they fuse.
 */
function budget(m: MatchView): number {
  if (m.fighters.some((f) => f.action === 'power' && f.fusing && f.actionFrame <= POWER_BURST)) return 11;
  if (m.phase !== 'fight' || m.superFreeze > 0 || m.hitstop > 2) return QUIET;
  return m.fighters.some((f) => f.power > 0 && f.spirit > 60) ? 6 : 5;
}

let lastLater = 0;

/**
 * Paints the fusion that somebody can get to, and the faces of the forms, for a
 * few milliseconds each picture. Painting all the fusions before the match would
 * double the wait, and most matches need one or none. Returns how many things are left.
 * `ms` 0: as many as the moment allows.
 */
export function paintLater(m: MatchView, looks: [Look, Look], hud: boolean, wild: boolean, ms = 0): number {
  const start = Date.now();
  // A screen of 120 Hz draws each frame twice: one of them is enough
  if (!ms && start - lastLater < 10) return 1;
  const room = ms || budget(m);
  const end = start + room;
  lastLater = start;
  // Whoever is closer to need it goes first
  const turn = m.fighters[1].spirit * (m.fighters[1].power ? 2 : 1) > m.fighters[0].spirit * (m.fighters[0].power ? 2 : 1) ? [1, 0] : [0, 1];
  let left = 0;
  for (const i of turn) {
    const f = m.fighters[i];
    const look = looks[i];
    const wants = wantsOf(m, f, look, hud, wild && i === 1);
    left += wants.length;
    for (const [what, form, own] of wants) {
      const now = Date.now();
      if (now >= end) return left;
      const key = `${what === 'fx' ? own : f.kind + look}${what}${form}`;
      let job = laterJobs.get(key);
      // To start a face can take a few frames at once: it waits for a blow that stops the match
      if (!job && room < QUIET && (what === 'face' || what === 'bust')) continue;
      if (!job) {
        job = what === 'body' ? new FighterSheetJob(f.kind, look, form) : what === 'fx' ? new FusionFxJob(own, form) : new PortraitJob(f.kind, look, what === 'bust', form);
        laterJobs.set(key, job);
      }
      // Already in it, or about to be: it cannot wait for a better moment
      const data = job.step(end - now, room >= QUIET || isFusion(formOf(f)));
      if (!data && job.waits) continue;
      if (!data) return left;
      laterJobs.delete(key);
      left--;
      if (what === 'body') casts.get(keyOf(f.kind, look))!.forms[form] = toSheet(data as AtlasData);
      else if (what === 'fx') {
        const sheets = awakenedFx.get(own) ?? {};
        sheets[form] = toSheet(data as AtlasData);
        awakenedFx.set(own, sheets);
      } else pictures.set(faceKey(f.kind, look, what === 'bust', form), toPicture(data as PixelCanvas));
    }
  }
  return left;
}

const faceKey = (id: AnyId, look: Look, bust: boolean, form: number) => `portrait_${id}${look}${bust}${form}`;

/** The face of the form a fighter is in, or the closest one there is while `paintLater` gets to it. */
export function getFace(id: AnyId, look: Look, bust: boolean, form: number): Picture2D {
  const own = form ? pictures.get(faceKey(id, look, bust, form)) : undefined;
  if (own) return own;
  const lead = isFusion(form) ? pictures.get(faceKey(id, look, bust, isBeast(form) ? INVERSE_FORM : 2)) : undefined;
  return lead ?? getPortrait(id, look, bust, 0);
}

/** Face of a fighter; `bust` leaves out the background. */
export function getPortrait(id: AnyId, look: Look, bust = false, form = 0): Picture2D {
  const key = faceKey(id, look, bust, form);
  let p = pictures.get(key);
  if (!p) {
    p = toPicture(paintPortrait(id, look, bust, form));
    pictures.set(key, p);
  }
  return p;
}

/** One pose at `zoom` times the size, for menus. */
export function getPose(id: AnyId, look: Look, frame: string, zoom: number, form = 0): Picture2D {
  const key = `${id}${look}_${frame}_${zoom}_${form}`;
  let p = pictures.get(key);
  if (!p) {
    p = toPicture(paintPose(id, look, frame, zoom, form));
    pictures.set(key, p);
  }
  return p;
}

// ------------------------------------------------------------------- paints

export interface Paints {
  fill: SkPaint;
  stroke: SkPaint;
  sprite: SkPaint;
}

let paints: Paints | null = null;

export function getPaints(): Paints {
  if (!paints) {
    const fill = Skia.Paint();
    fill.setStyle(PaintStyle.Fill);
    fill.setAntiAlias(false);
    const stroke = Skia.Paint();
    stroke.setStyle(PaintStyle.Stroke);
    stroke.setAntiAlias(false);
    const sprite = Skia.Paint();
    sprite.setAntiAlias(false);
    paints = { fill, stroke, sprite };
  }
  return paints;
}

const tints = new Map<string, SkPaint>();

/** Paint that turns a sprite into a silhouette of one color. */
export function silhouette(color: string): SkPaint {
  let p = tints.get(color);
  if (!p) {
    p = Skia.Paint();
    p.setAntiAlias(false);
    p.setColorFilter(Skia.ColorFilter.MakeBlend(Skia.Color(color), BlendMode.SrcIn));
    tints.set(color, p);
  }
  return p;
}
