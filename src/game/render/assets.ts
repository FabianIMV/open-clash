// ============================================================================
// Uploads the pixel-art fighter atlas and stage backdrops to Skia GPU once.
// ============================================================================

import {
  AlphaType,
  BlendMode,
  ColorType,
  FilterMode,
  MipmapMode,
  Skia,
  type SkImage,
  type SkPaint,
  type SkRect,
} from '@shopify/react-native-skia';
import { buildClashAtlas, buildStageBackdrops } from '../sprites/fightersArt';

export interface SpriteFrame {
  src: SkRect;
  w: number;
  h: number;
}

export interface RenderAssets {
  atlas: SkImage;
  frames: Map<string, SpriteFrame>;
  bg: Map<string, { image: SkImage; w: number; h: number }>;
  spritePaint: SkPaint;
  sampling: { filter: FilterMode; mipmap: MipmapMode };
}

function toImage(width: number, height: number, pixels: Uint8Array): SkImage {
  const data = Skia.Data.fromBytes(pixels);
  const img = Skia.Image.MakeImage(
    { width, height, colorType: ColorType.RGBA_8888, alphaType: AlphaType.Unpremul },
    data,
    width * 4
  );
  if (!img) throw new Error('Could not create Skia atlas image');
  return img;
}

let cached: RenderAssets | null = null;

export function getRenderAssets(): RenderAssets {
  if (cached) return cached;
  const data = buildClashAtlas();
  const atlas = toImage(data.width, data.height, data.pixels);
  const frames = new Map<string, SpriteFrame>();
  for (const [name, f] of data.frames) {
    frames.set(name, { src: Skia.XYWHRect(f.x, f.y, f.w, f.h), w: f.w, h: f.h });
  }
  const bg = new Map<string, { image: SkImage; w: number; h: number }>();
  for (const layer of buildStageBackdrops()) {
    bg.set(layer.name, { image: toImage(layer.pc.w, layer.pc.h, layer.pc.data), w: layer.pc.w, h: layer.pc.h });
  }
  const spritePaint = Skia.Paint();
  spritePaint.setAntiAlias(false);
  spritePaint.setBlendMode(BlendMode.SrcOver);
  cached = {
    atlas,
    frames,
    bg,
    spritePaint,
    sampling: { filter: FilterMode.Nearest, mipmap: MipmapMode.None },
  };
  return cached;
}
