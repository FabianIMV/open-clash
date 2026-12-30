// ============================================================================
// Lienzo de píxeles RGBA puro (sin Skia) para construir el atlas de sprites.
// Funciona igual en Hermes (Expo Go) y en Node (vistas previas / tests).
// ============================================================================

export type RGBA = [number, number, number, number];

export function hex(h: string, a = 255): RGBA {
  const s = h.replace('#', '');
  return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16), a];
}

export function mix(a: RGBA, b: RGBA, t: number): RGBA {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
    Math.round(a[3] + (b[3] - a[3]) * t),
  ];
}

export function shade(c: RGBA, f: number): RGBA {
  return [Math.min(255, Math.round(c[0] * f)), Math.min(255, Math.round(c[1] * f)), Math.min(255, Math.round(c[2] * f)), c[3]];
}

export class PixelCanvas {
  readonly data: Uint8Array;
  constructor(
    readonly w: number,
    readonly h: number
  ) {
    this.data = new Uint8Array(w * h * 4);
  }

  set(x: number, y: number, c: RGBA): void {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y * this.w + x) * 4;
    const a = c[3] / 255;
    if (a >= 1 || this.data[i + 3] === 0) {
      this.data[i] = c[0];
      this.data[i + 1] = c[1];
      this.data[i + 2] = c[2];
      this.data[i + 3] = c[3];
      return;
    }
    // Mezcla alfa simple sobre lo existente
    this.data[i] = Math.round(this.data[i] * (1 - a) + c[0] * a);
    this.data[i + 1] = Math.round(this.data[i + 1] * (1 - a) + c[1] * a);
    this.data[i + 2] = Math.round(this.data[i + 2] * (1 - a) + c[2] * a);
    this.data[i + 3] = Math.min(255, Math.round(this.data[i + 3] + c[3] * (1 - this.data[i + 3] / 255)));
  }

  clear(x: number, y: number): void {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y * this.w + x) * 4;
    this.data[i] = this.data[i + 1] = this.data[i + 2] = this.data[i + 3] = 0;
  }

  disc(cx: number, cy: number, r: number, c: RGBA): void {
    for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++)
      for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++)
        if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) this.set(x, y, c);
  }

  line(x0: number, y0: number, x1: number, y1: number, c: RGBA): void {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) this.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
  }

  get(x: number, y: number): RGBA {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return [0, 0, 0, 0];
    const i = (y * this.w + x) * 4;
    return [this.data[i], this.data[i + 1], this.data[i + 2], this.data[i + 3]];
  }

  alpha(x: number, y: number): number {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return 0;
    return this.data[(y * this.w + x) * 4 + 3];
  }

  rect(x: number, y: number, w: number, h: number, c: RGBA): void {
    const x0 = Math.max(0, Math.round(x));
    const y0 = Math.max(0, Math.round(y));
    const x1 = Math.min(this.w, Math.round(x + w));
    const y1 = Math.min(this.h, Math.round(y + h));
    if (c[3] < 255) {
      for (let yy = y0; yy < y1; yy++) for (let xx = x0; xx < x1; xx++) this.set(xx, yy, c);
      return;
    }
    const d = this.data;
    for (let yy = y0; yy < y1; yy++) {
      for (let xx = x0, i = (yy * this.w + x0) * 4; xx < x1; xx++, i += 4) {
        d[i] = c[0];
        d[i + 1] = c[1];
        d[i + 2] = c[2];
        d[i + 3] = 255;
      }
    }
  }

  blit(src: PixelCanvas, dx: number, dy: number, flip = false): void {
    for (let y = 0; y < src.h; y++) {
      for (let x = 0; x < src.w; x++) {
        const sx = flip ? src.w - 1 - x : x;
        const i = (y * src.w + sx) * 4;
        if (src.data[i + 3] === 0) continue;
        const o = ((dy + y) * this.w + dx + x) * 4;
        this.data[o] = src.data[i];
        this.data[o + 1] = src.data[i + 1];
        this.data[o + 2] = src.data[i + 2];
        this.data[o + 3] = src.data[i + 3];
      }
    }
  }

  /** Contorno de 1 px alrededor de la silueta (sprites "limpios"). */
  outline(c: RGBA): void {
    const mark: number[] = [];
    this.edges(0, this.h, mark);
    this.drawEdges(mark, c);
  }

  /** The empty pixels next to the silhouette, between two rows: `outline` in parts. */
  edges(from: number, to: number, mark: number[]): void {
    // Every sheet goes through here, and on a phone there is no compiler to help: read the bytes at once
    const d = this.data;
    const w = this.w;
    const row = w * 4;
    const last = (this.h - 1) * row;
    for (let y = from; y < Math.min(to, this.h); y++) {
      const start = y * row;
      for (let x = 0, i = start + 3; x < w; x++, i += 4) {
        if (d[i] !== 0) continue;
        if ((x > 0 && d[i - 4] > 128) || (x < w - 1 && d[i + 4] > 128) || (start > 0 && d[i - row] > 128) || (start < last && d[i + row] > 128)) mark.push(x, y);
      }
    }
  }

  drawEdges(mark: number[], c: RGBA): void {
    for (let i = 0; i < mark.length; i += 2) this.set(mark[i], mark[i + 1], c);
  }
}

/** Ruido de valor determinista por coordenada (para texturas). */
export function hash2(x: number, y: number, seed: number): number {
  let h = (x * 374761393 + y * 668265263 + seed * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
