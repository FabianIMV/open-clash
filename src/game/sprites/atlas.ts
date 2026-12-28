// ============================================================================
// Shelf-packed RGBA sprite sheets. Every sprite is trimmed to its pixels and
// keeps its anchor (the feet of a fighter, the middle of an effect).
// ============================================================================

import { PixelCanvas } from './pixels';

export interface Frame {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Anchor, measured from the top left corner of the trimmed sprite. */
  ax: number;
  ay: number;
}

export interface AtlasData {
  width: number;
  height: number;
  pixels: Uint8Array;
  frames: Map<string, Frame>;
}

interface Item {
  name: string;
  pc: PixelCanvas;
  // The part with pixels
  x: number;
  y: number;
  w: number;
  h: number;
  ax: number;
  ay: number;
}

export class AtlasBuilder {
  private items: Item[] = [];

  add(name: string, pc: PixelCanvas, ax = pc.w / 2, ay = pc.h / 2): void {
    let x0 = pc.w;
    let y0 = pc.h;
    let x1 = -1;
    let y1 = -1;
    const d = pc.data;
    for (let y = 0, i = 3; y < pc.h; y++) {
      for (let x = 0; x < pc.w; x++, i += 4) {
        if (d[i] === 0) continue;
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
    if (x1 < 0) {
      x0 = y0 = x1 = y1 = 0;
    }
    this.items.push({ name, pc, x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, ax: ax - x0, ay: ay - y0 });
  }

  build(width = 512): AtlasData {
    const sorted = [...this.items].sort((a, b) => b.h - a.h || b.w - a.w);
    const frames = new Map<string, Frame>();
    let x = 1;
    let y = 1;
    let shelf = 0;
    for (const it of sorted) {
      if (x + it.w + 1 > width) {
        x = 1;
        y += shelf + 2;
        shelf = 0;
      }
      frames.set(it.name, { x, y, w: it.w, h: it.h, ax: it.ax, ay: it.ay });
      x += it.w + 2;
      shelf = Math.max(shelf, it.h);
    }
    const height = y + shelf + 1;
    const pixels = new Uint8Array(width * height * 4);
    for (const it of sorted) {
      const f = frames.get(it.name)!;
      for (let row = 0; row < it.h; row++) {
        const from = ((it.y + row) * it.pc.w + it.x) * 4;
        pixels.set(it.pc.data.subarray(from, from + it.w * 4), ((f.y + row) * width + f.x) * 4);
      }
    }
    return { width, height, pixels, frames };
  }
}
