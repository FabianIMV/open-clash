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
import { TRANSFORMS } from '../sprites/costumes';
import { FighterSheetJob, lastPhaseJob, paintPortrait, paintPose, phaseJob, type Look, type TransformJob } from '../sprites/fightersArt';
import { buildFxAtlas } from '../sprites/fxArt';
import { AwakenedFxJob, RecolorJob } from '../sprites/phaseTwo';
import { paintStage } from '../sprites/stageArt';
import type { PixelCanvas } from '../sprites/pixels';
import { INVERSE_FORM, type FighterId, type StageId } from '../types';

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

function toSheet(data: AtlasData): Sheet {
  const frames = new Map<string, SpriteFrame>();
  for (const [name, f] of data.frames) {
    frames.set(name, { src: Skia.XYWHRect(f.x, f.y, f.w, f.h), w: f.w, h: f.h, ax: f.ax, ay: f.ay });
  }
  return { image: toImage(data.width, data.height, data.pixels), frames };
}

function toPicture(pc: PixelCanvas): Picture2D {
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
  set(key: string, v: T): void {
    this.map.set(key, v);
    while (this.map.size > this.max) this.map.delete(this.map.keys().next().value as string);
  }
}

/** The phases of the awakening, and the inverse form. */
const FORMS = [1, 2, 3, INVERSE_FORM] as const;
export type Form = (typeof FORMS)[number];

/** A fighter in its own colors, and in every form as they are ready. */
interface Cast {
  base: Sheet;
  forms: Partial<Record<Form, Sheet>>;
}

const casts = new Recent<Cast>(4);
const stages = new Recent<StageImages>(3);
const pictures = new Recent<Picture2D>(44);
const jobs = new Map<string, FighterSheetJob>();
/** The last part of the key is the form. */
const awakenJobs = new Map<string, AwakenJob | TransformJob>();
const awakenedFx = new Recent<Partial<Record<Form, Sheet>>>(4);
const awakenedFxJobs = new Map<string, AwakenedFxJob | RecolorJob>();
let fx: Sheet | null = null;

/** Shares of the work: its usual sheet, then every form. The rest, its awakened effects. */
const PAINTING = 0.4;
const SWAPPING = 0.42;

/** The inverse form is painted from nothing: it takes most of that time. */
const SHARE: Record<Form, number> = { 1: 0.05, 2: 0.05, 3: 0.05, [INVERSE_FORM]: 0.85 };

const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);

const keyOf = (id: FighterId, look: Look) => `${id}${look}`;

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

/** The sheet of a fighter, or null while it is still being painted. */
export function getSheet(id: FighterId, look: Look, phase = 0): Sheet | null {
  const cast = casts.get(keyOf(id, look));
  return cast ? (phase ? cast.forms[phase as Form] : undefined) ?? cast.base : null;
}

/**
 * Paints for about `ms` what a match needs. Returns how much is done; at 1,
 * everything is ready and `getSheet` answers for both fighters.
 */
export function prepare(ms: number, stage: StageId, cast: Array<[FighterId, Look]>): number {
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
      if (swaps > 1 - 1e-6) done += ((1 - PAINTING - SWAPPING) * sum(FORMS.map((phase) => prepareFx(id, phase, end)))) / FORMS.length;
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
      casts.set(key, { base: toSheet(data), forms: {} });
      jobs.delete(key);
      // The third form of who changes of body comes out of the second one
      for (const phase of FORMS) if (phase !== 3 || !TRANSFORMS.includes(id)) awakenJobs.set(`${key}${phase}`, phaseJob(id, look, data, phase));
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

/** Effects of an awakened fighter, or null while they are being painted. */
export function getAwakenedFx(id: FighterId, phase: Form): Sheet | null {
  return awakenedFx.get(id)?.[phase] ?? null;
}

function prepareSwap(cast: Cast, id: FighterId, look: Look, phase: Form, end: number): number {
  if (cast.forms[phase]) return 1;
  const key = `${keyOf(id, look)}${phase}`;
  const job = awakenJobs.get(key);
  const data = job && Date.now() < end ? job.step(end - Date.now()) : null;
  if (!data) return Math.min(0.99, job?.progress ?? 0);
  cast.forms[phase] = toSheet(data);
  awakenJobs.delete(key);
  if (phase === 2 && TRANSFORMS.includes(id)) awakenJobs.set(`${keyOf(id, look)}3`, lastPhaseJob(id, look, data));
  return 1;
}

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

/** Face of a fighter; `bust` leaves out the background. */
export function getPortrait(id: FighterId, look: Look, bust = false, form = 0): Picture2D {
  const key = `portrait_${id}${look}${bust}${form}`;
  let p = pictures.get(key);
  if (!p) {
    p = toPicture(paintPortrait(id, look, bust, form));
    pictures.set(key, p);
  }
  return p;
}

/** One pose at `zoom` times the size, for menus. */
export function getPose(id: FighterId, look: Look, frame: string, zoom: number, form = 0): Picture2D {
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
