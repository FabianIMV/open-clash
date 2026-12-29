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
import { FighterSheetJob, paintPortrait, paintPose, phaseJob, type Look, type TransformJob } from '../sprites/fightersArt';
import { buildFxAtlas } from '../sprites/fxArt';
import { AwakenedFxJob } from '../sprites/phaseTwo';
import { paintStage } from '../sprites/stageArt';
import type { PixelCanvas } from '../sprites/pixels';
import type { FighterId, StageId } from '../types';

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

const sheets = new Recent<Sheet>(5);
const stages = new Recent<StageImages>(3);
const pictures = new Recent<Picture2D>(40);
const jobs = new Map<string, FighterSheetJob>();
/** Of both phases: the last part of the key is the phase. */
const awakened = new Recent<Sheet>(10);
const awakenJobs = new Map<string, AwakenJob | TransformJob>();
const awakenedFx = new Recent<Sheet>(10);
const awakenedFxJobs = new Map<string, AwakenedFxJob>();
let fx: Sheet | null = null;

/** Shares of the work: painting, then swapping colors. The rest, its awakened effects. */
const PAINTING = 0.82;
const SWAPPING = 0.05;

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
  const key = keyOf(id, look);
  return (phase ? awakened.get(`${key}${phase}`) : undefined) ?? sheets.get(key) ?? null;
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
    if (sheets.get(key)) {
      // Painted: now its awakened colors
      done += PAINTING;
      const swaps = [1, 2].map((phase) => prepareSwap(`${key}${phase}`, end));
      done += (SWAPPING * (swaps[0] + swaps[1])) / 2;
      if (swaps[0] + swaps[1] === 2) done += ((1 - PAINTING - SWAPPING) * (prepareFx(id, 1, end) + prepareFx(id, 2, end))) / 2;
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
      sheets.set(key, toSheet(data));
      jobs.delete(key);
      for (const phase of [1, 2]) awakenJobs.set(`${key}${phase}`, phaseJob(id, look, data, phase));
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
export function getAwakenedFx(id: FighterId, phase: 1 | 2): Sheet | null {
  return awakenedFx.get(`${id}${phase}`) ?? null;
}

function prepareSwap(key: string, end: number): number {
  const job = awakenJobs.get(key);
  if (!job) return 1;
  const data = Date.now() < end ? job.step(end - Date.now()) : null;
  if (!data) return Math.min(0.99, job.progress);
  awakened.set(key, toSheet(data));
  awakenJobs.delete(key);
  return 1;
}

function prepareFx(id: FighterId, phase: 1 | 2, end: number): number {
  const key = `${id}${phase}`;
  if (awakenedFx.get(key)) return 1;
  let job = awakenedFxJobs.get(key);
  if (!job) awakenedFxJobs.set(key, (job = new AwakenedFxJob(id, phase)));
  const data = Date.now() < end ? job.step(end - Date.now()) : null;
  if (!data) return Math.min(0.99, job.progress);
  awakenedFx.set(key, toSheet(data));
  awakenedFxJobs.delete(key);
  return 1;
}

/** Face of a fighter; `bust` leaves out the background. */
export function getPortrait(id: FighterId, look: Look, bust = false, phase = 0): Picture2D {
  const key = `portrait_${id}${look}${bust}${phase}`;
  let p = pictures.get(key);
  if (!p) {
    p = toPicture(paintPortrait(id, look, bust, phase));
    pictures.set(key, p);
  }
  return p;
}

/** One pose at `zoom` times the size, for menus. */
export function getPose(id: FighterId, look: Look, frame: string, zoom: number): Picture2D {
  const key = `${id}${look}_${frame}_${zoom}`;
  let p = pictures.get(key);
  if (!p) {
    p = toPicture(paintPose(id, look, frame, zoom));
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
