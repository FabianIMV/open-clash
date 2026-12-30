// ============================================================================
// What every arena is made of: sizes, skies, mountains, clouds, trees, floors.
// ============================================================================

import { hash2, hex, mix, PixelCanvas, type RGBA } from './pixels';

export const STAGE_W = 512;
export const STAGE_H = 148;
export const FLOOR_W = 560;
export const FLOOR_H = 36;
export const SKY_W = 128;

export interface StageArt {
  sky: PixelCanvas;
  far: PixelCanvas;
  mid: PixelCanvas;
  floor: PixelCanvas;
  /** Above the sky and below the floor, for tall screens. */
  top: string;
  bottom: string;
}

export const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const c = (s: string, a = 255) => hex(s, a);
export const TAU = Math.PI * 2;

/** Vertical gradient with ordered dithering. */
export function sky(stops: string[]): PixelCanvas {
  const pc = new PixelCanvas(SKY_W, STAGE_H);
  const cols: RGBA[] = [];
  // Middle tones between the given colors
  stops.forEach((s, i) => {
    cols.push(c(s));
    if (i < stops.length - 1) cols.push(mix(c(s), c(stops[i + 1]), 0.5));
  });
  for (let y = 0; y < STAGE_H; y++) {
    const t = (y / STAGE_H) * (cols.length - 1);
    for (let x = 0; x < SKY_W; x++) {
      const d = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
      pc.set(x, y, cols[Math.min(cols.length - 1, Math.floor(t + d))]);
    }
  }
  return pc;
}

export function noise1(x: number, seed: number): number {
  const i = Math.floor(x);
  const f = x - i;
  const k = f * f * (3 - 2 * f);
  return hash2(i, 0, seed) * (1 - k) + hash2(i + 1, 0, seed) * k;
}

/** Mountain range. `snow` paints the tops, facets give it light from the right. */
export function range(pc: PixelCanvas, base: number, height: number, scale: number, seed: number, light: RGBA, dark: RGBA, snow?: [RGBA, RGBA], snowAt = 0.62): void {
  const ridge = (x: number) => {
    const saw = (s: number, k: number) => {
      const p = (x / s + hash2(k, 1, seed)) % 1;
      const n = Math.floor(x / s + hash2(k, 1, seed));
      return (1 - Math.abs(p * 2 - 1)) * (0.55 + hash2(n, k, seed) * 0.45);
    };
    return Math.max(saw(scale, 1), saw(scale * 0.63, 2) * 0.72, saw(scale * 1.7, 3) * 0.9) * height + noise1(x / 5, seed) * 3;
  };
  for (let x = 0; x < pc.w; x++) {
    const h = ridge(x);
    const up = ridge(x + 2) - ridge(x - 2);
    for (let y = 0; y < h; y++) {
      const v = y / height;
      const jag = noise1((x + y * 1.7) / 4, seed + 9);
      const lit = up < 0 ? jag > 0.25 : jag > 0.78;
      const isSnow = snow && v > snowAt + (jag - 0.5) * 0.22 && h > height * 0.6;
      pc.set(x, Math.round(base - y), isSnow ? snow[lit ? 0 : 1] : lit ? light : dark);
    }
    pc.rect(x, base, 1, pc.h - base, dark);
  }
}

export function hills(pc: PixelCanvas, base: number, amp: number, scale: number, seed: number, top: RGBA, body: RGBA, thick = 3): void {
  for (let x = 0; x < pc.w; x++) {
    const h = Math.round((noise1(x / scale, seed) * 0.75 + noise1(x / (scale * 0.37), seed + 1) * 0.25) * amp);
    pc.rect(x, base - h, 1, pc.h, body);
    pc.rect(x, base - h, 1, thick - ((x * 7 + h) % 3 === 0 ? 1 : 0), top);
  }
}

export function cloud(pc: PixelCanvas, x: number, y: number, s: number, lit: RGBA, shadow: RGBA, seed = 1): void {
  const puffs = 5 + Math.floor(s / 8);
  for (const pass of [0, 1]) {
    for (let i = 0; i < puffs; i++) {
      const t = i / (puffs - 1) - 0.5;
      const r = s * (0.32 - Math.abs(t) * 0.3) * (0.8 + hash2(i, 3, seed) * 0.5);
      const cy = y - r * 0.6;
      const cx = x + t * s * 1.7;
      for (let yy = Math.floor(cy - r); yy <= y; yy++) {
        for (let xx = Math.floor(cx - r); xx <= cx + r; xx++) {
          const d = (xx - cx) ** 2 + (yy - cy) ** 2;
          if (pass === 0 ? d <= r * r : d <= r * r * 0.72 && yy < y - r * 0.35 && xx > cx - r * 0.8) pc.set(xx, yy, pass ? lit : shadow);
        }
      }
    }
  }
}

export function disc(pc: PixelCanvas, cx: number, cy: number, r: number, col: RGBA, test?: (dx: number, dy: number, d: number) => RGBA | null): void {
  for (let y = Math.floor(cy - r); y <= cy + r; y++) {
    for (let x = Math.floor(cx - r); x <= cx + r; x++) {
      const d = Math.hypot(x - cx, y - cy);
      if (d > r) continue;
      const k = test ? test(x - cx, y - cy, d) : col;
      if (k) pc.set(x, y, k);
    }
  }
}

/** Bushy treetop with light on the upper right. */
export function leaves(pc: PixelCanvas, cx: number, cy: number, r: number, cols: [RGBA, RGBA, RGBA], seed: number): void {
  const blobs = 9;
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < blobs; i++) {
      const a = (i / blobs) * TAU + hash2(i, 1, seed);
      const d = i === 0 ? 0 : r * (0.45 + hash2(i, 2, seed) * 0.25);
      const br = r * (0.5 + hash2(i, 4, seed) * 0.16) * (1 - pass * 0.24);
      disc(pc, cx + Math.cos(a) * d + pass * r * 0.09, cy + Math.sin(a) * d * 0.75 - pass * r * 0.12, br, cols[pass], (x, y) =>
        pass === 0 || hash2(Math.floor(x + cx), Math.floor(y + cy), seed) > 0.12 ? cols[pass] : null
      );
    }
  }
}

export function gear(pc: PixelCanvas, cx: number, cy: number, r: number, teeth: number, lit: RGBA, body: RGBA, dark: RGBA, turn = 0): void {
  disc(pc, cx, cy, r * 1.14, body, (x, y, d) => {
    const a = Math.atan2(y, x) + turn;
    const rim = Math.cos(a * teeth) > 0.1 ? r * 1.13 : r;
    if (d > rim) return null;
    if (d > rim - 1.5) return dark;
    if (d > r * 0.76) return x + y < -r * 0.25 ? lit : body;
    if (d > r * 0.7) return dark;
    if (d < r * 0.12) return dark;
    if (d < r * 0.24) return lit;
    const spoke = Math.abs(((a / TAU) * 6 + 60) % 1 - 0.5);
    return spoke > 0.5 - 0.055 * (r / Math.max(8, d)) ? (x + y < 0 ? lit : body) : null;
  });
}

/** Tiled ground seen from above: rows get taller toward the viewer. */
export function tiles(pc: PixelCanvas, y0: number, cols: { a: string; b: string; line: string; lit: string }, size: number, seed: number): void {
  const a = c(cols.a);
  const b = c(cols.b);
  const line = c(cols.line);
  const lit = c(cols.lit);
  const mid = pc.w / 2;
  let y = y0;
  let row = 0;
  while (y < pc.h) {
    const h = 4 + row * 2;
    for (let yy = y; yy < y + h && yy < pc.h; yy++) {
      const k = 1 + (yy - y0) * 0.012; // Columns fan out a little
      for (let x = 0; x < pc.w; x++) {
        const u = (x - mid) / k + size * 40 + (row % 2) * size * 0.5;
        const i = Math.floor(u / size);
        const f = u - i * size;
        const r = hash2(i, row, seed);
        let col = r > 0.5 ? a : b;
        if (yy === y) col = lit;
        if (f < 1 || yy === y + h - 1) col = line;
        else if (hash2(x, yy, seed) > 0.965) col = mix(col, line, 0.45);
        pc.set(x, yy, col);
      }
    }
    y += h;
    row++;
  }
}
