// ============================================================================
// The eleven arenas. Each one has four layers: sky (tiled), far, mid and floor.
// One painted pixel is two on the arena; the bottom of far and mid is the
// ground line.
// ============================================================================

import type { StageId } from '../types';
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

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const c = (s: string, a = 255) => hex(s, a);
const TAU = Math.PI * 2;

/** Vertical gradient with ordered dithering. */
function sky(stops: string[]): PixelCanvas {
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

function noise1(x: number, seed: number): number {
  const i = Math.floor(x);
  const f = x - i;
  const k = f * f * (3 - 2 * f);
  return hash2(i, 0, seed) * (1 - k) + hash2(i + 1, 0, seed) * k;
}

/** Mountain range. `snow` paints the tops, facets give it light from the right. */
function range(pc: PixelCanvas, base: number, height: number, scale: number, seed: number, light: RGBA, dark: RGBA, snow?: [RGBA, RGBA], snowAt = 0.62): void {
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

function hills(pc: PixelCanvas, base: number, amp: number, scale: number, seed: number, top: RGBA, body: RGBA, thick = 3): void {
  for (let x = 0; x < pc.w; x++) {
    const h = Math.round((noise1(x / scale, seed) * 0.75 + noise1(x / (scale * 0.37), seed + 1) * 0.25) * amp);
    pc.rect(x, base - h, 1, pc.h, body);
    pc.rect(x, base - h, 1, thick - ((x * 7 + h) % 3 === 0 ? 1 : 0), top);
  }
}

function cloud(pc: PixelCanvas, x: number, y: number, s: number, lit: RGBA, shadow: RGBA, seed = 1): void {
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

function disc(pc: PixelCanvas, cx: number, cy: number, r: number, col: RGBA, test?: (dx: number, dy: number, d: number) => RGBA | null): void {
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
function leaves(pc: PixelCanvas, cx: number, cy: number, r: number, cols: [RGBA, RGBA, RGBA], seed: number): void {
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

function gear(pc: PixelCanvas, cx: number, cy: number, r: number, teeth: number, lit: RGBA, body: RGBA, dark: RGBA, turn = 0): void {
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
function tiles(pc: PixelCanvas, y0: number, cols: { a: string; b: string; line: string; lit: string }, size: number, seed: number): void {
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

// ------------------------------------------------------------------ 1. Pagoda

function roof(pc: PixelCanvas, cx: number, y: number, half: number, h: number, a: RGBA, b: RGBA, trim: RGBA): void {
  for (let i = 0; i < h; i++) {
    const t = i / (h - 1);
    const w = half * (0.42 + 0.58 * Math.pow(t, 1.7));
    for (let x = -Math.round(w); x <= Math.round(w); x++) {
      const lift = Math.pow(Math.abs(x) / half, 5) * 5;
      pc.set(cx + x, Math.round(y + i - lift), i === h - 1 ? trim : (x + cx + 400) % 4 === 0 ? b : a);
    }
  }
}

function pagoda(pc: PixelCanvas, cx: number, base: number, tiers: number, half: number): void {
  const [red, redD, wall, wallD, tile, tileD, gold, glow] = ['#d8433a', '#94262f', '#f4ead6', '#cdb9a8', '#33598f', '#23406e', '#f7c548', '#ffe08a'].map((s) => c(s));
  let y = base;
  for (let t = 0; t < tiers; t++) {
    const w = half * (1 - t * 0.17);
    const h = 21 - t * 2;
    pc.rect(cx - w, y - h, w * 2, h, wall);
    pc.rect(cx - w, y - h, w * 0.5, h, wallD);
    for (let k = 0; k <= 4; k++) pc.rect(cx - w + (k * (w * 2 - 3)) / 4, y - h, 3, h, k < 2 ? redD : red);
    pc.rect(cx - w, y - 3, w * 2, 3, red);
    for (const k of [-1, 0, 1]) {
      pc.rect(cx + k * w * 0.5 - 3, y - h + 6, 6, h - 11, glow);
      pc.rect(cx + k * w * 0.5, y - h + 6, 1, h - 11, redD);
    }
    roof(pc, cx, y - h - 8, w + 13, 10, tile, tileD, gold);
    y -= h + 7;
  }
  pc.rect(cx - 1, y - 14, 2, 15, gold);
  disc(pc, cx, y - 13, 3, gold);
}

function skyPagoda(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  range(far, 128, 74, 120, 5, c('#7fa6e6'), c('#5b80cc'), [c('#ffffff'), c('#cfe0ff')], 0.55);
  range(far, 138, 44, 84, 8, c('#5f8ed8'), c('#4570bd'));
  for (let i = 0; i < 17; i++) cloud(far, i * 32 + hash2(i, 1, 2) * 16, 150, 32 + hash2(i, 2, 2) * 18, c('#ffffff'), c('#bcd4ff'), i);
  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  pagoda(mid, 118, 142, 4, 38);
  // Torii gate
  const red = c('#e04b3c');
  const redD = c('#98252f');
  for (const x of [318, 390]) {
    mid.rect(x, 62, 9, 84, red);
    mid.rect(x, 62, 3, 84, redD);
    mid.rect(x - 2, 136, 13, 10, c('#3b3a55'));
  }
  mid.rect(306, 74, 105, 6, red);
  mid.rect(306, 79, 105, 2, redD);
  for (let x = -62; x <= 62; x++) {
    const lift = Math.round(Math.pow(Math.abs(x) / 62, 3) * 6);
    mid.rect(359 + x, 54 - lift, 1, 5, c('#2c3357'));
    mid.rect(359 + x, 59 - lift, 1, 4, red);
  }
  mid.rect(352, 62, 15, 14, c('#f7c548'));
  mid.rect(354, 64, 11, 10, c('#2c3357'));
  mid.rect(358, 66, 3, 6, c('#f7c548'));
  // Pines and lanterns
  for (const [x, s] of [[30, 1.1], [214, 0.8], [246, 1.15], [458, 1.2], [494, 0.85]] as Array<[number, number]>) {
    mid.rect(x - 2, 148 - 46 * s, 4, 46 * s, c('#5a3a3c'));
    for (let k = 0; k < 4; k++) {
      const w = (22 - k * 4) * s;
      const y = 148 - (20 + k * 12) * s;
      for (let i = -w; i <= w; i++) {
        const h = Math.round((1 - Math.abs(i) / w) * 6 + 3);
        mid.rect(x + i, y - h, 1, h, c('#1f6a5c'));
        mid.rect(x + i, y - h, 1, 2, i > -w * 0.3 ? c('#54b98a') : c('#2f8a6c'));
      }
    }
  }
  for (const x of [182, 286, 428]) {
    mid.rect(x, 104, 2, 44, c('#3b3a55'));
    mid.rect(x - 5, 100, 12, 3, c('#3b3a55'));
    mid.rect(x - 4, 103, 10, 11, c('#ffb347'));
    mid.rect(x - 2, 105, 6, 7, c('#fff3b0'));
    mid.rect(x - 5, 114, 12, 2, c('#98252f'));
  }
  // Stone rail
  mid.rect(0, 137, STAGE_W, 3, c('#dfe6f5'));
  mid.rect(0, 140, STAGE_W, 8, c('#8b98bd'));
  for (let x = 4; x < STAGE_W; x += 24) {
    mid.rect(x, 131, 6, 17, c('#c3cde6'));
    mid.rect(x, 131, 2, 17, c('#8b98bd'));
    mid.rect(x - 1, 129, 8, 3, c('#f2f6ff'));
  }
  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  tiles(floor, 3, { a: '#c9d2e8', b: '#b8c3de', line: '#7f8cb4', lit: '#e6ecfa' }, 34, 4);
  floor.rect(0, 0, FLOOR_W, 1, c('#fff1c2'));
  floor.rect(0, 1, FLOOR_W, 2, c('#e8a33d'));
  return { sky: sky(['#2b6fe0', '#4f9cf5', '#8fcbff', '#d6efff', '#fff4dc']), far, mid, floor, top: '#2b6fe0', bottom: '#9ba8cc' };
}

// ------------------------------------------------------------------ 2. Forge

function moltenAnvil(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  range(far, 148, 74, 150, 21, c('#5a1f26'), c('#3c141f'));
  // The volcano
  for (let y = 0; y < 100; y++) {
    const w = Math.round(18 + y * 0.98 + noise1(y / 5, 3) * 5);
    for (let x = -w; x <= w; x++) {
      const n = noise1((x + y * 1.4) / 6, 31);
      far.set(256 + x, 48 + y, x > 0 ? (n > 0.4 ? c('#6b2529') : c('#4a1822')) : n > 0.8 ? c('#6b2529') : c('#34111d'));
    }
    for (const [ox, sw, len] of [[-6, 2.2, 100], [9, 1.7, 74], [2, 3, 42]]) {
      if (y > len) continue;
      const cx = 256 + ox + ox * y * 0.055 + Math.sin(y / 7 + ox) * 3;
      far.rect(cx - sw, 48 + y, sw * 2, 1, c('#ff7a1f'));
      far.rect(cx - sw / 2, 48 + y, sw, 1, c('#ffe066'));
    }
  }
  disc(far, 256, 48, 19, c('#ffb52e'), (_x, y, d) => (Math.abs(y) < 5 ? (d < 13 ? c('#fff0a0') : c('#ff8a1f')) : null));
  for (let i = 0; i < 9; i++) cloud(far, 256 + (i - 4) * 23, 32 - Math.abs(i - 4) * 3, 40, c('#8c3a3a'), c('#5b2230'), i + 40);

  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  const [iron, ironD, ironL, brick, brickD] = ['#4a4152', '#2b2433', '#7b6f86', '#6e2f33', '#451c26'].map((s) => c(s));
  // Brick wall with arches that let the volcano through
  const arches = [[92, 44], [256, 78], [420, 44]];
  for (let y = 0; y < STAGE_H; y++) {
    for (let x = 0; x < STAGE_W; x++) {
      let open = false;
      let rim = false;
      for (const [ax, aw] of arches) {
        const top = 16 + (78 - aw) * 0.35;
        const d = y < top + aw * 0.6 ? Math.hypot(x - ax, (y - top - aw * 0.6) * 1.55) : Math.abs(x - ax);
        if (d < aw) open = true;
        else if (d < aw + 5) rim = true;
      }
      if (open) continue;
      const row = Math.floor(y / 6);
      const joint = y % 6 === 0 || (x + (row % 2) * 7) % 14 === 0;
      const r = hash2(Math.floor((x + (row % 2) * 7) / 14), row, 6);
      mid.set(x, y, rim ? (Math.floor((x + y) / 7) % 2 ? iron : ironL) : joint ? brickD : r > 0.8 ? c('#8a3f3a') : r < 0.2 ? c('#5a262d') : brick);
    }
  }
  // Furnaces between the arches
  for (const x of [170, 342]) {
    mid.rect(x - 24, 58, 48, 90, iron);
    mid.rect(x - 24, 58, 6, 90, ironD);
    mid.rect(x + 18, 58, 6, 90, ironL);
    for (let y = 62; y < 146; y += 12) for (const k of [-21, 20]) mid.rect(x + k, y, 2, 2, c('#b7a8c4'));
    mid.rect(x - 14, 0, 28, 58, ironD);
    mid.rect(x + 6, 0, 5, 58, iron);
    mid.rect(x - 17, 40, 34, 5, ironL);
    disc(mid, x, 112, 17, ironD);
    mid.rect(x - 17, 112, 34, 26, ironD);
    disc(mid, x, 112, 13, c('#ff7a1f'));
    mid.rect(x - 13, 112, 26, 24, c('#ff7a1f'));
    disc(mid, x, 120, 9, c('#ffd23f'));
    mid.rect(x - 9, 120, 18, 16, c('#ffd23f'));
    disc(mid, x, 128, 5, c('#fff6c4'));
    for (let k = -12; k <= 12; k += 6) mid.rect(x + k, 104, 2, 32, ironD);
    mid.rect(x - 8, 68, 16, 13, ironD);
    disc(mid, x, 74, 5, c('#f4e6c8'));
    mid.line(x, 74, x + 3, 71, c('#d8332f'));
  }
  // Chains with hooks, and the anvil in the middle
  for (const [x, len] of [[36, 72], [140, 40], [206, 58], [308, 50], [376, 38], [482, 80]]) {
    for (let y = 0; y < len; y += 5) {
      mid.rect(x - 1, y, 3, 4, y % 10 ? ironL : c('#a596b3'));
      mid.set(x, y + 1, ironD);
    }
    disc(mid, x + 1, len + 3, 4, ironL, (dx, dy, d) => (d > 2 && !(dx < 0 && dy < 0) ? ironL : null));
  }
  mid.rect(236, 116, 44, 11, c('#8f8399'));
  mid.rect(236, 116, 44, 3, c('#d9cfe2'));
  mid.rect(280, 118, 14, 5, c('#8f8399'));
  mid.rect(222, 118, 14, 3, c('#8f8399'));
  mid.rect(246, 127, 24, 9, c('#5e5469'));
  mid.rect(238, 136, 40, 12, c('#3e3548'));
  mid.rect(250, 113, 22, 3, c('#ffd23f'));
  mid.rect(253, 113, 14, 2, c('#fff6c4'));
  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  tiles(floor, 3, { a: '#5a4d5c', b: '#4c4050', line: '#251c29', lit: '#7d6c7d' }, 40, 11);
  for (let x = 0; x < FLOOR_W; x++) {
    const y = 14 + Math.round(noise1(x / 11, 61) * 13);
    if (noise1(x / 17, 62) > 0.45) {
      floor.rect(x, y - 1, 1, 3, c('#c23a1a'));
      floor.rect(x, y, 1, 1, c('#ffc23d'));
    }
  }
  floor.rect(0, 0, FLOOR_W, 1, c('#ffe08a'));
  floor.rect(0, 1, FLOOR_W, 2, c('#e0641f'));
  return { sky: sky(['#1d0a18', '#3d1022', '#7a1f24', '#c4431f', '#ff9a3a']), far, mid, floor, top: '#451c26', bottom: '#352b39' };
}

// ------------------------------------------------------------------- 3. City

function towers(pc: PixelCanvas, seed: number, minH: number, maxH: number, body: string, edge: string, lights: string[], density: number): void {
  let x = -6;
  let i = 0;
  while (x < pc.w) {
    const w = 18 + Math.floor(hash2(i, 1, seed) * 26);
    const h = minH + Math.floor(hash2(i, 2, seed) * (maxH - minH));
    const y = STAGE_H - h;
    pc.rect(x, y, w, h, c(body));
    pc.rect(x + w - 2, y, 2, h, c(edge));
    pc.rect(x, y, w, 1, c(edge));
    const kind = hash2(i, 3, seed);
    if (kind > 0.66) {
      pc.rect(x + w / 2 - 1, y - 14, 2, 14, c(edge));
      pc.rect(x + w / 2 - 1, y - 15, 2, 2, c('#ff4d6d'));
    } else if (kind > 0.4) pc.rect(x + 4, y - 5, w - 10, 5, c(body));
    for (let wy = y + 5; wy < STAGE_H - 2; wy += 5) {
      for (let wx = x + 3; wx < x + w - 4; wx += 4) {
        const r = hash2(wx, wy, seed);
        if (r < density) pc.rect(wx, wy, 2, 3, c(lights[Math.floor((r / density) * lights.length)]));
      }
    }
    x += w + Math.floor(hash2(i, 4, seed) * 5);
    i++;
  }
}

/** Neon sign: made-up glyphs in a lit frame. */
function neon(pc: PixelCanvas, x: number, y: number, w: number, h: number, col: string, seed: number, vertical = true): void {
  pc.rect(x - 1, y - 1, w + 2, h + 2, c('#0b0820'));
  const k = c(col);
  const hot = mix(k, c('#ffffff'), 0.6);
  pc.rect(x, y, w, 1, k);
  pc.rect(x, y + h - 1, w, 1, k);
  pc.rect(x, y, 1, h, k);
  pc.rect(x + w - 1, y, 1, h, k);
  const s = Math.min(w, h) - 6;
  const n = Math.floor((vertical ? h - 4 : w - 4) / (s + 3));
  for (let i = 0; i < n; i++) {
    const gx = vertical ? x + 3 : x + 3 + i * (s + 3);
    const gy = vertical ? y + 3 + i * (s + 3) : y + 3;
    for (let yy = 0; yy < s; yy++) {
      for (let xx = 0; xx < s; xx++) {
        const mx = Math.min(xx, s - 1 - xx);
        const on = yy % 3 === 0 ? hash2(i, yy, seed) > 0.25 : hash2(mx + i * 9, Math.floor(yy / 3), seed) > 0.62;
        if (on) pc.set(gx + xx, gy + yy, hot);
      }
    }
  }
}

function cyberRooftop(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  towers(far, 71, 50, 108, '#2a1a5c', '#4a2f8f', ['#7f5bd6', '#c06be0', '#5f8be6'], 0.24);
  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  towers(mid, 88, 26, 84, '#120e30', '#3b2a78', ['#22d3ee', '#ff5fae', '#ffe08a', '#8b7bff'], 0.3);
  neon(mid, 62, 52, 17, 62, '#22d3ee', 3);
  neon(mid, 392, 44, 19, 74, '#ff4fa3', 9);
  neon(mid, 196, 66, 76, 19, '#ffd23f', 5, false);
  neon(mid, 300, 88, 15, 40, '#7dff9a', 14);
  mid.rect(199, 85, 3, 60, c('#1d1745'));
  mid.rect(266, 85, 3, 60, c('#1d1745'));
  // Water tank and air units on our own roof
  const [st, stD, stL] = ['#3a3566', '#211c45', '#6a62a8'].map((s) => c(s));
  for (const [x, w] of [[136, 34], [460, 30]]) {
    for (const k of [2, w - 5]) mid.rect(x + k, 112, 3, 36, stD);
    mid.line(x + 3, 146, x + w - 4, 114, stD);
    mid.rect(x, 78, w, 35, st);
    mid.rect(x, 78, 6, 35, stD);
    mid.rect(x + w - 7, 78, 4, 35, stL);
    for (let k = 0; k < w / 2; k++) mid.rect(x + k, 78 - Math.floor(k / 2), w - k * 2, 1, stL);
    mid.rect(x, 92, w, 2, stD);
  }
  for (const x of [8, 344]) {
    mid.rect(x, 122, 40, 26, st);
    mid.rect(x, 122, 40, 2, stL);
    for (let y = 127; y < 146; y += 3) mid.rect(x + 3, y, 12, 1, stD);
    disc(mid, x + 28, 135, 9, stD);
    disc(mid, x + 28, 135, 7, st, (dx, dy, d) => (d < 2 ? stL : Math.sin(Math.atan2(dy, dx) * 4) > 0 ? stL : stD));
  }
  // Rail with a light strip
  mid.rect(0, 132, STAGE_W, 2, c('#5a4fa0'));
  mid.rect(0, 139, STAGE_W, 2, c('#3a3172'));
  for (let x = 10; x < STAGE_W; x += 30) mid.rect(x, 130, 3, 18, c('#5a4fa0'));
  mid.rect(0, 146, STAGE_W, 2, c('#22d3ee'));
  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  tiles(floor, 3, { a: '#28234f', b: '#231e47', line: '#141033', lit: '#3a3370' }, 46, 17);
  // Puddles that hold the neon
  for (const [x, w, k] of [[70, 60, '#22d3ee'], [210, 80, '#ffd23f'], [330, 40, '#7dff9a'], [420, 74, '#ff4fa3']] as Array<[number, number, string]>) {
    for (let y = 0; y < 9; y++) {
      const half = Math.sqrt(1 - ((y - 4) / 5) ** 2) * (w / 2);
      for (let i = -half; i < half; i++) {
        const wave = Math.sin(i * 0.5 + y * 2) + hash2(Math.floor(i / 3), y, 5);
        floor.set(Math.round(x + w / 2 + i), 12 + y * 2, mix(c('#1a1540'), c(k), wave > 1.1 ? 0.85 : 0.35));
        floor.set(Math.round(x + w / 2 + i), 13 + y * 2, mix(c('#1a1540'), c(k), 0.22));
      }
    }
  }
  floor.rect(0, 0, FLOOR_W, 1, c('#e0fbff'));
  floor.rect(0, 1, FLOOR_W, 2, c('#1fa8c9'));
  return { sky: sky(['#0b0726', '#1b0f47', '#3d1a75', '#7a2a92', '#d6508f']), far, mid, floor, top: '#0b0726', bottom: '#191440' };
}

// ----------------------------------------------------------------- 4. Harbor

function ship(pc: PixelCanvas, x: number, y: number, s: number, sail: string, hull: string): void {
  for (let i = 0; i < 9 * s; i++) {
    const t = i / (9 * s);
    pc.rect(x - (20 - t * 6) * s, y + i, (44 - t * 12) * s, 1, t < 0.25 ? c('#ffe1b3') : c(hull));
  }
  for (const [mx, mh, sw] of [[-8, 34, 13], [9, 42, 16]]) {
    pc.rect(x + mx * s, y - mh * s, 1.6 * s, mh * s, c('#6b4326'));
    for (let i = 0; i < mh * 0.72 * s; i++) {
      const t = i / (mh * 0.72 * s);
      const w = sw * s * (0.35 + 0.65 * Math.sin(Math.min(1, t * 1.1) * 1.5));
      pc.rect(x + (mx + 2) * s, y - (mh - 2) * s + i, w, 1, Math.floor(t * 6) % 2 ? c('#ffffff') : c(sail));
    }
  }
}

function palm(pc: PixelCanvas, x: number, base: number, h: number, bend: number): void {
  let tx = x;
  for (let i = 0; i < h; i++) {
    tx = x + Math.pow(i / h, 2) * bend;
    pc.rect(tx - 2, base - i, 5, 1, i % 5 === 0 ? c('#7a4a2c') : c('#b07a45'));
    pc.rect(tx - 2, base - i, 2, 1, c('#8a5733'));
  }
  const ty = base - h;
  for (const [a, len] of [[-2.9, 26], [-2.4, 24], [-1.6, 17], [-0.8, 24], [-0.25, 27], [0.25, 20], [2.95, 19]]) {
    for (let i = 0; i < len; i++) {
      const px = tx + Math.cos(a) * i;
      const py = ty + Math.sin(a) * i * 0.75 + (i * i) / 42;
      const w = 5 * Math.sin((i / len) * 2.6 + 0.4);
      pc.rect(px, py, 1, Math.max(1, w), c('#2f9e5f'));
      pc.rect(px, py, 1, 1, c('#8fe07a'));
      if (i % 3 === 0) pc.rect(px, py + w, 1, 2, c('#1f7a52'));
    }
  }
  disc(pc, tx - 2, ty + 3, 2.6, c('#8a4f2c'));
  disc(pc, tx + 3, ty + 4, 2.6, c('#6b3a22'));
}

function coralHarbor(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  for (const [x, y, s] of [[60, 60, 40], [200, 42, 30], [330, 66, 46], [466, 50, 34]]) cloud(far, x, y, s, c('#ffffff'), c('#c8ecff'), x);
  hills(far, 104, 20, 60, 12, c('#7fd6b0'), c('#4fae9f'), 3);
  for (let y = 98; y < STAGE_H; y++) {
    const t = (y - 98) / 50;
    far.rect(0, y, STAGE_W, 1, mix(c('#3fc4dd'), c('#147fb0'), t));
    for (let x = 0; x < STAGE_W; x++) {
      const n = noise1((x + y * 13) / (6 + t * 8), y);
      if (n > 0.8) far.set(x, y, mix(c('#d8fbff'), c('#3fc4dd'), t * 0.6));
    }
  }
  ship(far, 150, 100, 0.8, '#ff8a7a', '#8a3b3b');
  ship(far, 372, 104, 1.05, '#ffd27a', '#3b5a8a');
  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  // Coral arch
  for (const [r, col] of [[56, '#d64f6b'], [53, '#ff8494'], [49, '#f0637a']] as Array<[number, string]>) {
    for (let y = -r - 14; y <= 0; y++) {
      for (let x = -r - 5; x <= r + 5; x++) {
        const d = Math.hypot(x, y * 0.86);
        const a = Math.atan2(y, x);
        const bump = Math.sin(a * 9) * 2 + Math.sin(a * 17) * 1.5;
        if (d < r + bump && d > 33 + (56 - r) - bump * 0.7 && !(r === 49 && hash2(x, y, 4) > 0.9)) mid.set(128 + x, 148 + y, c(col));
      }
    }
  }
  for (const [x, y] of [[84, 118], [100, 98], [128, 86], [156, 98], [170, 116], [176, 136]]) {
    disc(mid, x, y, 3, c('#ffd7a8'));
    disc(mid, x, y, 1.2, c('#d64f6b'));
  }
  // Lighthouse on its rock
  for (let y = 0; y < 98; y++) {
    const w = 11 + y * 0.085;
    const band = Math.floor(y / 16) % 2 === 0;
    mid.rect(404 - w, 46 + y, w * 2, 1, band ? c('#ffffff') : c('#ef5350'));
    mid.rect(404 - w, 46 + y, w * 0.6, 1, band ? c('#c5d8ea') : c('#b23a44'));
  }
  mid.rect(388, 42, 32, 4, c('#33507a'));
  mid.rect(394, 28, 20, 14, c('#ffe989'));
  mid.rect(401, 28, 5, 14, c('#ffffff'));
  for (const x of [394, 403, 412]) mid.rect(x, 28, 2, 14, c('#33507a'));
  for (let i = 0; i < 9; i++) mid.rect(404 - 13 + i * 1.4, 28 - i, 26 - i * 2.8, 1, c('#ef5350'));
  mid.rect(400, 120, 9, 24, c('#33507a'));
  for (const [x, r] of [[372, 11], [390, 13], [420, 14], [438, 10]]) disc(mid, x, 149, r, c('#6d7f9c'), (dx, dy) => (dx + dy < -4 ? c('#a8b9d1') : c('#6d7f9c')));
  palm(mid, 26, 148, 72, 14);
  palm(mid, 484, 148, 64, -16);
  palm(mid, 214, 148, 50, 10);
  // Crates, barrels, ropes
  for (const [x, y, s] of [[262, 128, 20], [284, 132, 16], [268, 112, 16]]) {
    mid.rect(x, y, s, s, c('#c98d4e'));
    mid.rect(x, y, s, 2, c('#f0bd7c'));
    mid.rect(x, y, 2, s, c('#8f5c30'));
    mid.rect(x + s - 2, y, 2, s, c('#8f5c30'));
    mid.rect(x, y + s - 2, s, 2, c('#8f5c30'));
    mid.line(x + 2, y + 2, x + s - 3, y + s - 3, c('#8f5c30'));
  }
  for (const x of [312, 330]) {
    mid.rect(x, 126, 14, 22, c('#a8683a'));
    mid.rect(x + 9, 126, 3, 22, c('#d6985a'));
    for (const y of [128, 136, 144]) mid.rect(x, y, 14, 2, c('#4d5a78'));
  }
  for (let x = 6; x < STAGE_W; x += 44) {
    mid.rect(x, 126, 6, 22, c('#8a5733'));
    mid.rect(x + 4, 126, 2, 22, c('#c98d4e'));
    mid.rect(x - 1, 124, 8, 3, c('#f0bd7c'));
    for (let i = 0; i <= 38; i++) mid.rect(x + 6 + i, 130 + Math.sin((i / 38) * Math.PI) * 7, 1, 2, c('#fff1cf'));
  }
  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  // Planks
  for (let y = 3; y < FLOOR_H; y++) {
    const row = y < 9 ? 0 : y < 17 ? 1 : y < 26 ? 2 : 3;
    const edge = y === 3 || y === 9 || y === 17 || y === 26;
    for (let x = 0; x < FLOOR_W; x++) {
      const u = x + row * 37;
      const i = Math.floor(u / 74);
      const grain = noise1((x + i * 50) / 9, y + 40) > 0.68;
      let k = hash2(i, row, 8) > 0.5 ? c('#d9a066') : c('#cd9258');
      if (grain) k = c('#b87c47');
      if (edge) k = c('#f3c78f');
      if (u % 74 === 0 || y === 8 || y === 16 || y === 25) k = c('#7d4f2e');
      if ((u % 74 === 3 || u % 74 === 71) && (y === 6 || y === 13 || y === 21 || y === 31)) k = c('#5a3620');
      floor.set(x, y, k);
    }
  }
  floor.rect(0, 0, FLOOR_W, 1, c('#e8fff8'));
  floor.rect(0, 1, FLOOR_W, 2, c('#2fbfae'));
  return { sky: sky(['#1f8fe0', '#45b4f2', '#8fd9fb', '#d8f6ff', '#fff6da']), far, mid, floor, top: '#1f8fe0', bottom: '#8a5a35' };
}

// ------------------------------------------------------------ 5. Observatory

function amberObservatory(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  for (let i = 0; i < 150; i++) {
    const x = Math.floor(hash2(i, 1, 90) * STAGE_W);
    const y = Math.floor(hash2(i, 2, 90) * 92);
    const big = hash2(i, 3, 90);
    far.set(x, y, big > 0.6 ? c('#fff3c9') : c('#b89ae0'));
    if (big > 0.93) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) far.set(x + dx, y + dy, c('#d8b8ff'));
  }
  // A constellation
  const sign: Array<[number, number]> = [[196, 40], [222, 24], [246, 36], [270, 18], [296, 34], [318, 26]];
  for (let i = 1; i < sign.length; i++) far.line(sign[i - 1][0], sign[i - 1][1], sign[i][0], sign[i][1], c('#8a6cc4', 170));
  for (const [x, y] of sign) disc(far, x, y, 1.6, c('#fff3c9'));
  hills(far, 128, 34, 90, 33, c('#d97b4a'), c('#8f4660'), 2);
  hills(far, 140, 22, 60, 35, c('#b45a55'), c('#6b3358'), 2);
  const dome = (x: number, r: number) => {
    disc(far, x, 132, r, c('#a85a3a'), (dx, dy) => (dy > 0 ? null : dx > r * 0.35 ? c('#e8a04e') : dx > -r * 0.4 ? c('#b8683c') : c('#7a3f45')));
    far.rect(x - r, 132, r * 2, 16, c('#6b3358'));
    far.rect(x - 1, 132 - r - 9, 2, 10, c('#ffd36b'));
    far.rect(x + r * 0.05, 132 - r, r * 0.22, r * 0.7, c('#3b1d44'));
  };
  dome(66, 26);
  dome(112, 15);
  dome(408, 30);
  dome(462, 18);
  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  const [gold, goldL, goldD, wood, woodD] = ['#e0a02f', '#ffe08a', '#96591d', '#6b3524', '#41201f'].map((s) => c(s));
  // Columns
  for (const x of [20, 158, 340, 478]) {
    mid.rect(x - 9, 14, 18, 134, c('#c98a4a'));
    mid.rect(x - 9, 14, 5, 134, c('#8f5633'));
    mid.rect(x + 4, 14, 3, 134, c('#f0c078'));
    for (let y = 30; y < 140; y += 22) mid.rect(x - 9, y, 18, 2, c('#8f5633'));
    mid.rect(x - 14, 8, 28, 7, gold);
    mid.rect(x - 14, 8, 28, 2, goldL);
    mid.rect(x - 13, 138, 26, 10, gold);
    mid.rect(x - 13, 138, 26, 2, goldL);
  }
  // Beam with a sun frieze
  mid.rect(0, 0, STAGE_W, 8, wood);
  mid.rect(0, 7, STAGE_W, 1, goldL);
  for (let x = 8; x < STAGE_W; x += 20) {
    disc(mid, x, 4, 2.6, gold);
    mid.set(x, 4, goldL);
  }
  // Armillary sphere
  const ring = (rx: number, ry: number, turn: number, w: number) => {
    for (let i = 0; i < 520; i++) {
      const a = (i / 520) * TAU;
      const x = Math.cos(a) * rx;
      const y = Math.sin(a) * ry;
      const px = 250 + x * Math.cos(turn) - y * Math.sin(turn);
      const py = 76 + x * Math.sin(turn) + y * Math.cos(turn);
      mid.rect(px, py, w, w, Math.cos(a + turn + 0.8) > 0.2 ? goldL : Math.cos(a + turn) > -0.5 ? gold : goldD);
    }
  };
  mid.rect(247, 118, 6, 24, gold);
  mid.rect(247, 118, 2, 24, goldD);
  mid.rect(232, 140, 36, 8, goldD);
  mid.rect(232, 140, 36, 2, goldL);
  ring(43, 43, 0, 3);
  ring(43, 13, 0.4, 2);
  ring(40, 12, -0.7, 2);
  ring(15, 41, 0.15, 2);
  disc(mid, 250, 76, 10, gold, (dx, dy, d) => (d < 3 ? c('#ffffff') : dx + dy < 0 ? goldL : gold));
  // Telescope
  for (let i = 0; i < 74; i++) {
    const w = i < 44 ? 7 : i < 66 ? 5 : 8;
    const x = 392 + i * 0.86;
    const y = 104 - i * 0.62;
    for (let k = -w; k <= w; k++) mid.set(Math.round(x + k * 0.58), Math.round(y + k * 0.81), k < -w * 0.4 ? goldL : k > w * 0.5 ? goldD : i % 22 < 3 ? goldD : gold);
    for (let k = -w; k <= w; k++) mid.set(Math.round(x + k * 0.58) + 1, Math.round(y + k * 0.81), k < -w * 0.4 ? goldL : k > w * 0.5 ? goldD : i % 22 < 3 ? goldD : gold);
  }
  for (const dx of [-15, 0, 15]) for (let k = 0; k < 2; k++) mid.line(420 + k, 90, 420 + dx + k, 147, wood);
  // Shelves with books and jars
  for (const x of [48]) {
    mid.rect(x, 86, 62, 62, woodD);
    mid.rect(x, 84, 62, 3, c('#a5613a'));
    for (let s = 0; s < 3; s++) {
      const y = 104 + s * 19;
      mid.rect(x, y, 62, 2, c('#a5613a'));
      for (let b = 0; b < 15; b++) {
        const h = 8 + Math.floor(hash2(b, s, x) * 7);
        const k = ['#d9534f', '#4f8ad9', '#e0a02f', '#5fae7a', '#9a6cc9'][Math.floor(hash2(b, s + 5, x) * 5)];
        if (hash2(b, s + 9, x) > 0.14) {
          mid.rect(x + 2 + b * 4, y - h, 3, h, c(k));
          mid.rect(x + 2 + b * 4, y - h + 2, 3, 1, goldL);
        }
      }
    }
  }
  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  tiles(floor, 3, { a: '#c9783a', b: '#a95c33', line: '#5e2d2b', lit: '#eda75a' }, 30, 23);
  for (let i = 0; i < 9; i++) {
    const cx = i * 70;
    for (let x = -13; x <= 13; x++) {
      const h = Math.round((1 - Math.abs(x) / 13) * 5);
      floor.rect(cx + x, 18 - h, 1, h * 2 + 1, Math.abs(x) + h < 8 ? c('#fff0b0') : c('#ffcf4a'));
    }
  }
  floor.rect(0, 0, FLOOR_W, 1, c('#fff6cf'));
  floor.rect(0, 1, FLOOR_W, 2, c('#e0a02f'));
  return { sky: sky(['#171038', '#33195e', '#6b2a78', '#c25066', '#ffab5a']), far, mid, floor, top: '#6b3524', bottom: '#7d4230' };
}

// ---------------------------------------------------------------- 6. Sanctum

function clockworkSanctum(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  const [vL, v, vD] = ['#6a55b8', '#46378c', '#271d57'].map((s) => c(s));
  gear(far, 60, 40, 44, 16, vL, v, vD);
  gear(far, 150, 104, 38, 14, vL, v, vD, 0.2);
  gear(far, 452, 46, 50, 18, vL, v, vD, 0.1);
  gear(far, 360, 112, 36, 14, vL, v, vD, 0.3);
  gear(far, 214, 18, 26, 12, vL, v, vD, 0.1);
  gear(far, 506, 124, 28, 12, vL, v, vD);
  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  const [brass, brassL, brassD, stone, stoneL, stoneD] = ['#b9843a', '#f5cf7a', '#6b4526', '#342b61', '#55489a', '#1a143a'].map((s) => c(s));
  // The great clock
  const cx = 256;
  const cy = 66;
  gear(mid, cx, cy, 57, 24, brassL, brass, brassD);
  disc(mid, cx, cy, 47, stoneD);
  disc(mid, cx, cy, 45, c('#f3e7ff'), (dx, dy, d) => {
    const a = Math.atan2(dy, dx);
    if (d > 42) return brass;
    const tick = Math.abs((((a / TAU) * 12 + 24) % 1) - 0.5) * 2;
    if (d > 32 && d < 40 && tick > 0.86) return stoneD;
    if (d > 28 && d < 30) return c('#b79be8');
    const petal = Math.cos(a * 6) > 0.4 && d < 24 && d > 9;
    if (petal) return c('#ff5f7e');
    return d < 27 ? c('#d9c3ff') : c('#f3e7ff');
  });
  disc(mid, cx, cy, 6, brass);
  // Columns with pipes
  for (const x of [26, 132, 380, 486]) {
    mid.rect(x - 14, 0, 28, 148, stone);
    mid.rect(x - 14, 0, 6, 148, stoneD);
    mid.rect(x + 8, 0, 4, 148, stoneL);
    for (let y = 10; y < 148; y += 26) {
      mid.rect(x - 16, y, 32, 4, brass);
      mid.rect(x - 16, y, 32, 1, brassL);
      mid.rect(x - 16, y + 3, 32, 1, brassD);
    }
    for (let y = 22; y < 140; y += 26) {
      disc(mid, x, y + 1, 5, stoneD);
      disc(mid, x, y + 1, 3.4, c('#ff3d63'));
      mid.set(x - 1, y, c('#ffd0da'));
    }
    mid.rect(x - 20, 138, 40, 10, stoneL);
    mid.rect(x - 20, 146, 40, 2, stoneD);
  }
  for (const [x0, x1, y] of [[40, 118, 118], [394, 472, 118], [146, 200, 128], [312, 366, 128]]) {
    mid.rect(x0, y, x1 - x0, 6, brass);
    mid.rect(x0, y, x1 - x0, 2, brassL);
    mid.rect(x0, y + 5, x1 - x0, 1, brassD);
    for (let x = x0 + 10; x < x1; x += 22) {
      mid.rect(x, y - 2, 4, 10, brassD);
      mid.rect(x, y - 2, 4, 2, brassL);
    }
  }
  // Steps under the clock
  for (let i = 0; i < 4; i++) {
    mid.rect(cx - 62 - i * 9, 128 + i * 5, 124 + i * 18, 5, i % 2 ? stone : c('#403574'));
    mid.rect(cx - 62 - i * 9, 128 + i * 5, 124 + i * 18, 1, stoneL);
  }
  // Pendulums
  for (const [x, len] of [[84, 66], [428, 74]]) {
    mid.rect(x, 0, 2, len, brass);
    disc(mid, x + 1, len + 7, 9, brass, (dx, dy, d) => (d > 7.4 ? brassD : dx + dy < -2 ? brassL : brass));
  }
  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  tiles(floor, 3, { a: '#40357a', b: '#362b69', line: '#181135', lit: '#6253a8' }, 42, 29);
  for (let i = 0; i < 6; i++) gear(floor, 40 + i * 96, 19, 11, 8, c('#9a7bea'), c('#5a4aa5'), c('#231a4d'), i * 0.3);
  floor.rect(0, 0, FLOOR_W, 1, c('#ffd0da'));
  floor.rect(0, 1, FLOOR_W, 2, c('#d92e55'));
  return { sky: sky(['#0d0921', '#1a1140', '#2f1c69', '#54298f', '#8a3f9e']), far, mid, floor, top: '#0d0921', bottom: '#271e50' };
}

// ------------------------------------------------------------ 7. Root Village

function house(pc: PixelCanvas, x: number, base: number, w: number, h: number, roofCol: [string, string, string], wall = '#fbe7c2'): void {
  pc.rect(x, base - h, w, h, c(wall));
  pc.rect(x, base - h, 5, h, mix(c(wall), c('#b07a5a'), 0.5));
  pc.rect(x, base - 7, w, 7, c('#a3a9b8'));
  for (let i = 0; i < w; i += 7) pc.rect(x + i + (Math.floor(i / 7) % 2) * 2, base - 7, 1, 7, c('#777e93'));
  for (const k of [0, w / 2 - 1.5, w - 3]) pc.rect(x + k, base - h, 3, h - 7, c('#8a5a38'));
  pc.rect(x, base - h + 1, w, 3, c('#8a5a38'));
  const rh = Math.round(w * 0.42);
  for (let i = 0; i < rh; i++) {
    const half = (w / 2 + 9) * ((i + 3) / (rh + 2));
    for (let k = -half; k < half; k++) {
      const row = Math.floor(i / 4);
      const u = Math.floor(k + row * 3 + 300) % 6;
      pc.set(Math.round(x + w / 2 + k), base - h - rh + i + 3, i % 4 === 3 || u === 0 ? c(roofCol[2]) : i % 4 === 0 ? c(roofCol[0]) : c(roofCol[1]));
    }
  }
  pc.rect(x - 9, base - h + 2, w + 18, 2, c('#6b3a22'));
  // Door and window
  const dx = x + w * 0.66;
  disc(pc, dx + 5, base - 21, 6, c('#6b3f26'));
  pc.rect(dx - 1, base - 21, 13, 21, c('#6b3f26'));
  disc(pc, dx + 5, base - 20, 4.4, c('#a5683a'));
  pc.rect(dx + 1, base - 20, 9, 20, c('#a5683a'));
  pc.rect(dx + 8, base - 11, 1, 2, c('#ffe08a'));
  const wx = x + w * 0.16;
  pc.rect(wx - 1, base - h + 11, 15, 14, c('#8a5a38'));
  pc.rect(wx + 1, base - h + 13, 11, 10, c('#8fe0ff'));
  pc.rect(wx + 1, base - h + 13, 5, 4, c('#e8fbff'));
  pc.rect(wx + 6, base - h + 13, 1, 10, c('#8a5a38'));
  pc.rect(wx - 2, base - h + 25, 17, 3, c('#8a5a38'));
  for (let i = 0; i < 5; i++) pc.rect(wx - 1 + i * 3, base - h + 23, 2, 2, c(i % 2 ? '#ff7a8a' : '#ffd84a'));
}

function rootVillage(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  for (const [x, y, s] of [[44, 44, 44], [176, 28, 34], [300, 50, 50], [430, 32, 40]]) cloud(far, x, y, s, c('#ffffff'), c('#cfe8ff'), x + 2);
  range(far, 134, 72, 130, 52, c('#8fb2dd'), c('#6c90c6'), [c('#ffffff'), c('#d5e5fb')], 0.56);
  hills(far, 136, 26, 70, 55, c('#8ed46a'), c('#5fb05a'), 3);
  for (let i = 0; i < 40; i++) {
    const x = hash2(i, 1, 57) * STAGE_W;
    const y = 128 + hash2(i, 2, 57) * 12;
    for (let k = 0; k < 11; k++) far.rect(x - k * 0.36, y - 11 + k, k * 0.72 + 1, 1, k % 3 === 0 ? c('#57b06a') : c('#2f8457'));
  }
  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  hills(mid, 146, 13, 46, 60, c('#a5e05a'), c('#5cb04a'), 3);
  // The root tree the village is named after
  const [bark, barkL, barkD] = ['#8a5a38', '#c08a55', '#59351f'].map((s) => c(s));
  for (let y = 12; y < 100; y++) {
    const t = y / 100;
    const w = 13 + Math.pow(t, 5) * 30 + Math.pow(1 - t, 4) * 10;
    for (let x = -w; x <= w; x++) {
      const n = noise1((x * 1.4 + Math.sin(y / 9) * 3) / 3, 66);
      mid.set(Math.round(252 + x + Math.sin(y / 20) * 3), 48 + y, n > 0.7 ? barkD : x > w * 0.25 ? barkL : bark);
    }
  }
  for (const [x, w] of [[-52, 18], [-34, 14], [36, 16], [56, 20]]) {
    for (let i = 0; i < w * 2; i++) {
      const y = 148 - Math.sin((i / (w * 2)) * Math.PI) * w * 0.62;
      mid.rect(252 + x - w + i, y, 1, 7, bark);
      mid.rect(252 + x - w + i, y, 1, 2, barkL);
    }
  }
  disc(mid, 252, 118, 9, barkD);
  mid.rect(243, 118, 19, 30, barkD);
  disc(mid, 252, 118, 7, c('#ffd56b'));
  mid.rect(245, 118, 15, 30, c('#e08a3a'));
  mid.rect(252, 112, 1, 36, barkD);
  const green: [RGBA, RGBA, RGBA] = [c('#2f8f4f'), c('#55bd55'), c('#a8e667')];
  for (const [x, y, r] of [[208, 56, 25], [296, 58, 26], [230, 40, 26], [275, 37, 27], [252, 52, 29]]) leaves(mid, x, y, r, green, x);
  mid.rect(108, 78, 9, 18, c('#a3a9b8'));
  mid.rect(106, 76, 13, 3, c('#c9cedb'));
  house(mid, 62, 146, 66, 42, ['#ff8a6b', '#e2523f', '#a8323a']);
    house(mid, 384, 146, 54, 36, ['#7fc0ff', '#4a8be0', '#2f5fae']);
  // Shrine with a crystal
  mid.rect(330, 136, 28, 12, c('#a3a9b8'));
  mid.rect(330, 136, 28, 2, c('#dfe4ee'));
  mid.rect(335, 128, 18, 8, c('#8b92a8'));
  for (let i = 0; i < 11; i++) {
    const w = i < 7 ? i : (11 - i) * 1.7;
    mid.rect(344 - w, 104 + i * 2, w, 2, c('#e6fdff'));
    mid.rect(344, 104 + i * 2, w, 2, c('#46cfe8'));
  }
  // Lamps, sign and bushes
  for (const x of [156, 464]) {
    mid.rect(x, 98, 3, 50, c('#4a4f6b'));
    mid.rect(x - 4, 87, 11, 12, c('#4a4f6b'));
    mid.rect(x - 2, 89, 7, 8, c('#ffe989'));
    mid.rect(x - 5, 84, 13, 3, c('#6d7391'));
  }
  mid.rect(28, 118, 3, 30, barkD);
  mid.rect(14, 112, 32, 13, barkL);
  mid.rect(14, 123, 32, 2, barkD);
  mid.rect(19, 117, 17, 2, barkD);
  mid.rect(33, 115, 2, 6, barkD);
  mid.rect(35, 117, 3, 2, barkD);
  for (const [x, r] of [[4, 13], [52, 9], [140, 11], [176, 13], [312, 11], [372, 9], [448, 12], [492, 15]]) {
    leaves(mid, x, 146, r, green, x + 3);
    if (r > 10) for (let k = 0; k < 4; k++) disc(mid, x - r * 0.6 + k * r * 0.4, 141 + (k % 2) * 4, 1.3, c(k % 2 ? '#ff7a8a' : '#fff3c9'));
  }
  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  for (let y = 0; y < FLOOR_H; y++) {
    for (let x = 0; x < FLOOR_W; x++) {
      const grass = 8 + Math.floor(noise1(x / 3, 70) * 5);
      let k: RGBA;
      if (y < grass) k = y < 2 ? c('#d3f57f') : hash2(x, y, 71) > 0.82 ? c('#4fa548') : c('#7ecb4f');
      else if (y < grass + 2) k = c('#3f8a45');
      else {
        const r = hash2(Math.floor(x / 5), Math.floor(y / 4), 72);
        k = r > 0.86 ? c('#c58a58') : r < 0.12 ? c('#7d4a2f') : c('#a0663d');
      }
      floor.set(x, y, k);
    }
  }
  return { sky: sky(['#3f8df0', '#66b3fa', '#a3dbff', '#dcf5ff', '#fdfbe6']), far, mid, floor, top: '#3f8df0', bottom: '#8a5535' };
}

/** Bell with its shoulder, its lip and a clapper; `cy` is the top of the body. */
function bell(pc: PixelCanvas, cx: number, cy: number, r: number, cols: { lit: string; body: string; dark: string; line: string }): void {
  const h = r * 1.9;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    const w = r * (v < 0.16 ? Math.sqrt(v / 0.16) * 0.56 : 0.56 + Math.pow((v - 0.16) / 0.84, 2.6) * 0.44);
    for (let x = -Math.ceil(w); x <= w; x++) {
      const k = x / w;
      const band = Math.abs(v - 0.24) < 0.022 || Math.abs(v - 0.8) < 0.022;
      pc.set(cx + x, cy + y, Math.abs(k) > 0.94 ? c(cols.line) : band ? c(cols.dark) : k < -0.35 ? c(cols.dark) : k > 0.2 && k < 0.5 ? c(cols.lit) : c(cols.body));
    }
  }
  pc.rect(cx - r, cy + h - 1, r * 2 + 1, 3, c(cols.dark));
  pc.rect(cx - r, cy + h - 1, r * 2 + 1, 1, c(cols.lit));
  disc(pc, cx, cy + h + 4, Math.max(2, r * 0.17), c(cols.line));
  pc.rect(cx - 2, cy - 5, 4, 6, c(cols.dark));
}

function frozenCarillon(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  for (let i = 0; i < 110; i++) far.set(Math.floor(hash2(i, 1, 201) * STAGE_W), Math.floor(hash2(i, 2, 201) * 70), hash2(i, 3, 201) > 0.7 ? c('#ffffff') : c('#8fb8e8'));
  // Aurora
  for (let x = 0; x < STAGE_W; x++) {
    for (const [at, tall, col, seed] of [[34, 34, '#5cf0b8', 5], [22, 26, '#a98bff', 9]] as Array<[number, number, string, number]>) {
      const low = at + Math.sin((x / STAGE_W) * TAU * 2 + seed) * 11 + Math.sin((x / STAGE_W) * TAU * 5 + seed) * 4 + 16;
      const ray = 0.55 + noise1(x / 4, seed) * 0.45;
      for (let y = 0; y < tall * ray; y++) {
        const k = 1 - y / (tall * ray);
        if ((BAYER[((Math.floor(low - y) & 3) * 4 + (x & 3))] + 0.5) / 16 < k * 0.85) far.set(x, Math.round(low - y), c(col, 90 + k * 90));
      }
    }
  }
  range(far, 132, 74, 96, 41, c('#8fb4e6'), c('#4c6cb0'), [c('#f4fbff'), c('#b4d4f5')], 0.5);
  hills(far, 138, 14, 60, 43, c('#dff3ff'), c('#8fb8e2'), 3);
  // Pines under the snow
  for (let i = 0; i < 26; i++) {
    const x = i * 20 + hash2(i, 5, 202) * 12;
    const h = 16 + hash2(i, 6, 202) * 14;
    for (let y = 0; y < h; y++) {
      const w = ((y % 8) / 8 + y / h) * 4.4;
      far.rect(x - w, 142 - h + y, w * 2, 1, y % 8 < 3 ? c('#e8f7ff') : c('#3a5f94'));
    }
  }
  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  const ice = { lit: '#ffffff', body: '#9adcf5', dark: '#5fa6dc', line: '#2d5f9e' };
  const brass = { lit: '#fff0b8', body: '#e0b04e', dark: '#a8702e', line: '#5c3a22' };
  // Arches of ice, and a bell in each one
  const arch = (cx: number, half: number, top: number) => {
    for (const side of [-1, 1]) {
      for (let y = top; y < STAGE_H; y++) {
        const x = cx + side * half;
        mid.rect(x - 7, y, 14, 1, c('#7fc4ea'));
        mid.rect(x - 7, y, 4, 1, c('#4f8fc8'));
        mid.rect(x + 3, y, 2, 1, c('#ffffff'));
        if ((y - top) % 21 === 0) mid.rect(x - 7, y, 14, 1, c('#4f8fc8'));
      }
      mid.rect(cx + side * half - 10, 140, 20, 8, c('#dff5ff'));
      mid.rect(cx + side * half - 10, top + 2, 20, 5, c('#dff5ff'));
    }
    for (let a = 0; a <= 180; a += 0.6) {
      const r = (a * Math.PI) / 180;
      for (let k = 0; k < 9; k++) mid.set(Math.round(cx + Math.cos(r) * (half + k - 4)), Math.round(top + 4 - Math.sin(r) * ((half + k - 4) * 0.62)), k > 6 ? c('#ffffff') : k < 2 ? c('#4f8fc8') : c('#7fc4ea'));
    }
    // Icicles along the arch
    for (let a = 12; a < 170; a += 9) {
      const r = (a * Math.PI) / 180;
      const h = 5 + hash2(a, cx, 7) * 11;
      const [x, y] = [cx + Math.cos(r) * (half - 4), top + 4 - Math.sin(r) * (half - 4) * 0.62];
      for (let k = 0; k < h; k++) mid.rect(x - (1 - k / h) * 2, y + k, Math.max(1, (1 - k / h) * 4), 1, k % 5 === 0 ? c('#ffffff') : c('#bdeaff'));
    }
  };
  arch(92, 52, 62);
  arch(256, 76, 58);
  arch(420, 52, 62);
  mid.rect(91, 32, 2, 30, c('#5c3a22'));
  bell(mid, 92, 62, 21, brass);
  mid.rect(419, 32, 2, 30, c('#5c3a22'));
  bell(mid, 420, 62, 21, brass);
  // The great bell, asleep in a block of ice
  mid.rect(255, 12, 3, 28, c('#5c3a22'));
  bell(mid, 256, 42, 37, brass);
  for (let y = 40; y < 142; y++) {
    const w = 48 + Math.sin(y * 0.13) * 3 + (y > 112 ? (y - 112) * 0.5 : 0);
    for (let x = -Math.round(w); x <= w; x++) {
      const edge = w - Math.abs(x);
      const cut = (x * 0.8 + y + 200) % 52;
      if (edge < 2) mid.set(256 + x, y, c('#ffffff'));
      else if (cut < 3) mid.set(256 + x, y, c('#ffffff', 190));
      else mid.set(256 + x, y, cut < 24 ? c('#c4f0ff', 118) : c('#6fc0f0', 118));
    }
  }
  mid.rect(207, 39, 99, 2, c('#ffffff'));
  // Snowed-in notes on the wall between the arches
  for (const x of [14, 172, 340, 498]) {
    bell(mid, x, 96, 9, ice);
    mid.rect(x - 1, 82, 2, 10, c('#4f8fc8'));
    mid.rect(x - 9, 78, 19, 4, c('#e8f8ff'));
  }
  for (let x = 0; x < STAGE_W; x++) {
    const h = 5 + noise1(x / 13, 77) * 8;
    mid.rect(x, STAGE_H - h, 1, h, c('#d4eeff'));
    mid.rect(x, STAGE_H - h, 1, 2, c('#ffffff'));
  }
  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  for (let y = 0; y < FLOOR_H; y++) {
    for (let x = 0; x < FLOOR_W; x++) {
      // Polished ice with the light of the aurora and marks of skates
      const g = (x + y * 2.4 + 400) % 74;
      const a = Math.abs(((x - 280) / 46 + Math.sin(y * 0.3) * 0.2) % 3);
      floor.set(x, y, g < 3 ? c('#ffffff') : g < 16 ? c('#c8f0ff') : a < 0.22 ? c('#8ff0d8') : y > 24 ? c('#6fb4e2') : c('#93d2f2'));
    }
  }
  for (let i = 0; i < 26; i++) {
    const x = hash2(i, 1, 210) * FLOOR_W;
    const y = 6 + hash2(i, 2, 210) * 26;
    const w = 20 + hash2(i, 3, 210) * 40;
    for (let k = 0; k < w; k++) floor.set(Math.floor(x + k), Math.round(y + Math.sin((k / w) * Math.PI) * 4), c('#ffffff', 170));
  }
  floor.rect(0, 0, FLOOR_W, 2, c('#ffffff'));
  floor.rect(0, 2, FLOOR_W, 1, c('#5f9fd4'));
  return { sky: sky(['#0c1440', '#1a2f6e', '#3560a4', '#6fa4d8', '#c4e6fa']), far, mid, floor, top: '#0c1440', bottom: '#5f9fd4' };
}

function stormFestival(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  // The storm, lit from inside
  for (const [x, y, s, a, b, k] of [[60, 34, 60, '#4a4a86', '#2a2a5a', 1], [190, 26, 74, '#5a5796', '#2f2e62', 2], [330, 36, 66, '#4a4a86', '#28285a', 3], [470, 28, 70, '#5a5796', '#2f2e62', 4], [120, 50, 44, '#6f6aae', '#3a3872', 5], [400, 52, 46, '#6f6aae', '#3a3872', 6]] as Array<[number, number, number, string, string, number]>) cloud(far, x, y, s, c(a), c(b), k);
  hills(far, 124, 30, 84, 61, c('#3f5c6e'), c('#22344f'), 2);
  hills(far, 138, 20, 52, 63, c('#3a6a5c'), c('#1c3a40'), 3);
  // Hundreds of windows on the hill
  for (let i = 0; i < 90; i++) {
    const x = hash2(i, 1, 220) * STAGE_W;
    const y = 112 + hash2(i, 2, 220) * 32;
    far.rect(x, y, 2, 2, c(['#ffd86b', '#ff9f4a', '#fff0b0'][i % 3]));
  }
  // A wheel of drums far away
  const wheel = (cx: number, cy: number, r: number) => {
    for (let a = 0; a < 360; a += 0.8) {
      const t = (a * Math.PI) / 180;
      far.rect(cx + Math.cos(t) * r, cy + Math.sin(t) * r, 2, 2, c('#c9763f'));
    }
    for (let k = 0; k < 10; k++) {
      const t = (k / 10) * TAU;
      far.line(cx, cy, cx + Math.cos(t) * r, cy + Math.sin(t) * r, c('#8a4a34'));
      disc(far, cx + Math.cos(t) * r, cy + Math.sin(t) * r + 3, 5, c(['#ff5a4a', '#ffd23c', '#4ad0a0', '#ff8ac0', '#5ab4ff'][k % 5]), (x, y, d) => (d > 4 ? c('#3a1c2c') : y > 1 ? c('#fff0c8') : c(['#ff5a4a', '#ffd23c', '#4ad0a0', '#ff8ac0', '#5ab4ff'][k % 5])));
    }
    far.line(cx, cy, cx - 16, 147, c('#8a4a34'));
    far.line(cx, cy, cx + 16, 147, c('#8a4a34'));
  };
  wheel(384, 84, 38);
  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  const wood = ['#8f4f2c', '#5c2f22', '#c47a3e'].map((k) => c(k));
  // Stalls with striped awnings
  const stall = (x: number, w: number, a: string, b: string, seed: number) => {
    mid.rect(x + 3, 92, 4, 56, wood[1]);
    mid.rect(x + w - 7, 92, 4, 56, wood[1]);
    mid.rect(x + 5, 96, w - 10, 28, c('#3a1c2c'));
    mid.rect(x, 122, w, 26, wood[0]);
    mid.rect(x, 122, w, 3, wood[2]);
    for (let k = 0; k < w; k += 9) mid.rect(x + k, 126, 1, 22, wood[1]);
    for (let y = 0; y < 19; y++) {
      const wide = 4 + y * 0.35;
      for (let k = -Math.round(wide); k < w + wide; k++) {
        const stripe = Math.floor((k + wide) / ((w + wide * 2) / 8));
        if (y > 15 && (k + 300) % 9 < 2) continue;
        mid.set(x + k, 78 + y, y < 1 ? c('#ffffff') : stripe % 2 ? c(a) : c(b));
      }
    }
    // Fruit, masks and small drums
    for (let k = 0; k < 6; k++) {
      const col = ['#ffb03c', '#ff5a4a', '#8fe05a', '#ff8ac0', '#5ab4ff'][Math.floor(hash2(k, seed, 9) * 5)];
      disc(mid, x + 12 + k * ((w - 22) / 5), 118, 4.4, c(col), (dx, dy) => (dx + dy < -2 ? c('#ffffff', 200) : c(col)));
    }
    for (let k = 0; k < 3; k++) {
      const at = x + 14 + k * ((w - 28) / 2);
      disc(mid, at, 104, 5, c('#fff0c8'), (dx, dy, d) => (d > 4 ? c('#e0683c') : Math.abs(dy) < 1 && Math.abs(Math.abs(dx) - 2) < 1 ? c('#3a1c2c') : c('#fff0c8')));
    }
  };
  stall(28, 82, '#e0483c', '#fff0d8', 1);
  stall(404, 82, '#2f9a78', '#fff0d8', 2);
  // The great drum on its tower
  for (const x of [186, 318]) {
    mid.rect(x, 28, 9, 120, wood[0]);
    mid.rect(x, 28, 3, 120, wood[1]);
    mid.rect(x + 7, 28, 1, 120, wood[2]);
  }
  roof(mid, 256, 30, 92, 22, c('#c03a3a'), c('#8a2438'), c('#ffd86b'));
  mid.rect(180, 30, 153, 5, wood[2]);
  mid.rect(180, 116, 153, 7, wood[0]);
  mid.rect(180, 116, 153, 2, wood[2]);
  for (let x = 184; x < 330; x += 12) mid.rect(x, 123, 3, 25, wood[1]);
  disc(mid, 256, 75, 41, c('#8a2438'), (dx, dy, d) => {
    if (d > 39.5) return c('#3a1020');
    if (d > 33) return Math.sin(Math.atan2(dy, dx) * 14) > 0.7 ? c('#ffd86b') : dx + dy < -14 ? c('#e0544a') : c('#b83440');
    if (d > 31.5) return c('#3a1020');
    // Three commas that chase each other
    const s = Math.sin(Math.atan2(dy, dx) * 3 + d * 0.16);
    return d < 22 && d > 4 && s > 0.35 ? c('#2c2c66') : dx + dy < -16 ? c('#ffffff') : c('#f4e2bc');
  });
  // Poles, and strings of lanterns between them
  for (const x of [8, 146, 366, 502]) {
    mid.rect(x - 2, 40, 5, 108, wood[1]);
    mid.rect(x + 1, 40, 1, 108, wood[2]);
    disc(mid, x, 39, 4, c('#ffd86b'));
  }
  const lantern = (x: number, y: number, r: number, col: string, lit: string) =>
    disc(mid, x, y, r, c(col), (dx, dy, d) => (Math.abs(dy) > r - 1.6 ? c('#4a1c24') : d < r * 0.5 ? c('#fff6cf') : Math.abs(dx) % 3 < 1 ? c(col) : c(lit)));
  for (const [x0, x1] of [[8, 146], [366, 502], [146, 186], [327, 366]]) {
    const n = x1 - x0 > 60 ? 6 : 2;
    for (let k = 0; k <= 100; k++) mid.rect(x0 + ((x1 - x0) * k) / 100, 44 + Math.sin((k / 100) * Math.PI) * 13, 2, 1, c('#3a1c2c'));
    for (let k = 0; k < n; k++) {
      const t = (k + 0.5) / n;
      const [col, lit] = [['#ff6a3c', '#ffb06b'], ['#ffc83c', '#ffe79a'], ['#ff5a7a', '#ffa0b4']][k % 3];
      lantern(x0 + (x1 - x0) * t, 52 + Math.sin(t * Math.PI) * 13, 6.5, col, lit);
    }
  }
  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  tiles(floor, 3, { a: '#6a5a72', b: '#584a64', line: '#33283f', lit: '#9a86a0' }, 24, 31);
  // Puddles with the lanterns in them
  for (let i = 0; i < 9; i++) {
    const cx = 30 + i * 64 + hash2(i, 1, 230) * 20;
    const cy = 11 + hash2(i, 2, 230) * 16;
    const w = 13 + hash2(i, 3, 230) * 14;
    for (let y = -4; y <= 4; y++) {
      for (let x = -Math.floor(w); x <= w; x++) {
        const d = Math.hypot(x / w, y / 4);
        if (d < 1) floor.set(Math.round(cx + x), Math.round(cy + y), d > 0.86 ? c('#a894b8') : Math.abs(x) < 3 - Math.abs(y) * 0.3 ? c(i % 2 ? '#ffc86b' : '#ff8a5a') : c('#3a3a78'));
      }
    }
  }
  floor.rect(0, 0, FLOOR_W, 1, c('#ffd08a'));
  floor.rect(0, 1, FLOOR_W, 2, c('#8f4f2c'));
  return { sky: sky(['#12123a', '#22225a', '#3c3a7e', '#7a4f8a', '#e08a5a']), far, mid, floor, top: '#12123a', bottom: '#33283f' };
}

function mirrorPalace(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  // A hall that repeats inside itself until it is too small to see
  for (let y = 0; y < STAGE_H; y++) {
    for (let x = 0; x < STAGE_W; x++) {
      const dx = Math.abs(((x + 128) % 256) - 128) / 128;
      const dy = Math.abs(y - 82) / 92;
      const d = Math.max(dx, dy);
      const ring = -Math.log(Math.max(0.03, d)) * 2.6;
      const k = Math.floor(ring);
      const f = ring - k;
      const wall = dx > dy;
      if (d < 0.05) far.set(x, y, c('#ffffff'));
      else if (f < 0.12) far.set(x, y, mix(c('#ffe0a0'), c('#ffffff'), Math.min(1, k / 8)));
      else {
        const base = wall ? (((x + 128) % 256) < 128 ? '#4f3a86' : '#6a4f9e') : y < 82 ? '#3a2a6c' : '#7a68b8';
        far.set(x, y, mix(c(base), c('#e4fff8'), Math.min(0.9, k / 9) + (f > 0.6 && wall ? 0.1 : 0)));
      }
    }
  }
  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  const [gold, goldL, goldD] = ['#dca84a', '#fff0b4', '#8a5a2c'].map((k) => c(k));
  // Tall mirrors, each with somebody else's silhouette
  const mirror = (cx: number, half: number, top: number, seed: number, cracked = false) => {
    for (let y = top; y < 146; y++) {
      const roofY = top + half;
      const w = y < roofY ? Math.sqrt(Math.max(0, half * half - (roofY - y) ** 2)) : half;
      for (let x = -Math.round(w); x <= w; x++) {
        const edge = Math.min(w - Math.abs(x), 145 - y, y < roofY ? half - Math.hypot(x, roofY - y) : 99);
        if (edge < 1) mid.set(cx + x, y, c('#3a2030'));
        else if (edge < 6) mid.set(cx + x, y, edge < 2.4 ? goldL : edge > 4.6 ? goldD : (y + Math.abs(x)) % 13 < 3 ? goldD : gold);
        else if (edge < 7) mid.set(cx + x, y, c('#3a2030'));
        else {
          const g = (x + y * 0.7 + seed * 17 + 300) % 46;
          let k = g < 4 ? c('#ffffff') : g < 20 ? c('#bff0ee') : g < 32 ? c('#8fd4dc') : c('#6aaec8');
          // Head and shoulders
          const [px, py] = [Math.abs(x), y - (roofY + 14)];
          if (Math.hypot(px, py) < 7 || (py > 8 && px < 6 + Math.min(8, (py - 8) * 1.2) && py < 60)) k = mix(k, c('#4a3a86'), 0.62);
          if (cracked) {
            for (let n = 0; n < 9; n++) {
              const a = (n / 9) * TAU + hash2(n, seed, 3);
              const q = Math.abs(-x * Math.sin(a) + (y - 88) * Math.cos(a) + Math.sin((x * Math.cos(a) + (y - 88) * Math.sin(a)) * 0.3 + n) * 2);
              if (q < 0.7 && x * Math.cos(a) + (y - 88) * Math.sin(a) > 2) k = c('#ffffff');
            }
          }
          mid.set(cx + x, y, k);
        }
      }
    }
    disc(mid, cx, top - 2, 5, gold, (dx, dy, d) => (d < 2.4 ? c('#22c7b8') : dx + dy < 0 ? goldL : goldD));
  };
  mirror(256, 47, 30, 1, true);
  mirror(150, 27, 58, 2);
  mirror(362, 27, 58, 3);
  mirror(56, 33, 46, 4);
  mirror(456, 33, 46, 5);
  // Columns of glass between them
  for (const x of [8, 103, 193, 319, 409, 504]) {
    for (let y = 10; y < STAGE_H; y++) {
      for (let k = -6; k <= 6; k++) {
        const g = (y * 0.5 + k * 3 + x) % 22;
        mid.set(x + k, y, Math.abs(k) === 6 ? c('#5a4a9a') : k === 3 ? c('#ffffff') : g < 7 ? c('#d8c8ff') : g < 15 ? c('#a890e6') : c('#8068c4'));
      }
    }
    for (const y of [10, 140]) {
      mid.rect(x - 10, y, 21, 8, gold);
      mid.rect(x - 10, y, 21, 2, goldL);
    }
  }
  mid.rect(0, 0, STAGE_W, 10, c('#5a3a7a'));
  mid.rect(0, 8, STAGE_W, 2, gold);
  // Curtains gathered at the top, and chandeliers of shards
  for (let x = 0; x < STAGE_W; x++) {
    const h = 6 + Math.abs(Math.sin((x / STAGE_W) * Math.PI * 5)) * 15;
    const fold = Math.sin(x * 0.55);
    mid.rect(x, 10, 1, h, fold > 0.4 ? c('#d85a9a') : fold > -0.4 ? c('#a83a7c') : c('#6f2460'));
    mid.rect(x, 10 + h, 1, 2, gold);
  }
  for (const cx of [103, 409]) {
    for (let k = 0; k < 9; k++) {
      const x = cx + (k - 4) * 6;
      const h = 10 + (4 - Math.abs(k - 4)) * 3.4;
      for (let y = 0; y < h; y++) mid.rect(x - (1 - Math.abs(y / h - 0.4)) * 2.4, 32 + y, (1 - Math.abs(y / h - 0.4)) * 4.8, 1, y % 6 < 2 ? c('#ffffff') : k % 2 ? c('#9ff0e4') : c('#ffc0e4'));
    }
    mid.rect(cx - 28, 30, 57, 3, goldL);
  }
  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  for (let y = 0; y < FLOOR_H; y++) {
    const deep = 1 + y * 0.045;
    for (let x = 0; x < FLOOR_W; x++) {
      const u = Math.floor(((x - 280) / deep) / 26 + 100);
      const v = Math.floor(Math.pow(y / FLOOR_H, 0.7) * 5);
      const edge = (((x - 280) / deep / 26 + 100) % 1) < 0.05;
      const gleam = (x + y * 1.8 + 90) % 88 < 5;
      floor.set(x, y, edge ? goldD : gleam ? c('#ffffff') : (u + v) % 2 ? c('#efe6ff') : c('#5c4a9c'));
    }
  }
  floor.rect(0, 0, FLOOR_W, 1, c('#ffffff'));
  floor.rect(0, 1, FLOOR_W, 2, gold);
  return { sky: sky(['#2c1f5c', '#4a3486', '#7058b0', '#a898d8', '#e0f4f4']), far, mid, floor, top: '#5a3a7a', bottom: '#4a3a86' };
}

function edgeOfNight(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  // The Milky Way
  for (let x = 0; x < STAGE_W; x++) {
    for (let y = 0; y < STAGE_H; y++) {
      const band = Math.abs(y - 66 - Math.sin((x / STAGE_W) * TAU) * 26) / 34;
      const dust = noise1(x / 15 + y / 11, 81) * 0.6 + noise1(x / 6 - y / 8, 83) * 0.4;
      const k = (1 - band) * 0.9 + dust * 0.75 - 0.72;
      if (k > 0 && (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16 < k * 1.5) far.set(x, y, k > 0.42 ? c('#c08ae0', 200) : k > 0.2 ? c('#6a4fc0', 180) : c('#3a3490', 170));
    }
  }
  for (let i = 0; i < 260; i++) {
    const x = Math.floor(hash2(i, 1, 240) * STAGE_W);
    const y = Math.floor(hash2(i, 2, 240) * 140);
    const big = hash2(i, 3, 240);
    far.set(x, y, big > 0.5 ? c('#ffffff') : c('#8d97ea'));
    if (big > 0.92) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]]) far.set(x + dx, y + dy, Math.abs(dx + dy) > 1 ? c('#8d97ea', 160) : c('#e0e6ff'));
  }
  // Pieces of the other worlds that drift away
  const island = (cx: number, cy: number, r: number, top: string, body: string) => {
    for (let x = -r; x <= r; x++) {
      const h = (1 - (x / r) ** 2) * r * 0.9 * (0.7 + hash2(x + 50, cx, 4) * 0.4);
      for (let y = 0; y < h; y++) far.set(cx + x, cy + y, y < 3 ? c(top) : (x + y * 2 + 90) % 7 < 2 ? c(body) : mix(c(body), c('#151038'), 0.35));
    }
  };
  island(70, 92, 24, '#8fe05a', '#8a5a4a');
  far.rect(66, 78, 9, 14, c('#fbe7c2'));
  for (let k = 0; k < 7; k++) far.rect(63 + k, 78 - k, 15 - k * 2, 1, c('#e0544a'));
  island(424, 74, 20, '#ff9a3c', '#6a2f38');
  for (let k = 0; k < 8; k++) far.rect(424 - k, 60 + k * 1.8, k * 2 + 1, 2, k < 2 ? c('#ffe08a') : c('#a8503c'));
  island(156, 48, 13, '#dff5ff', '#5f8fc8');
  island(352, 112, 15, '#5cf0ff', '#3a3a78');
  far.rect(346, 98, 5, 14, c('#5a4f9e'));
  far.rect(353, 92, 6, 20, c('#443a80'));
  for (let k = 0; k < 6; k++) far.rect(354 + (k % 2) * 3, 94 + k * 3, 1, 1, c('#ffd23c'));
  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  // A black sun: what is left of the last day
  disc(mid, 256, 62, 58, c('#ffb545'), (dx, dy, d) => {
    const a = Math.atan2(dy, dx);
    const ray = 43 + Math.sin(a * 11) * 5 + Math.sin(a * 23 + 1) * 5;
    if (d < 33) return c('#0a0820');
    if (d < 35) return c('#ffffff');
    if (d < 38) return c('#ffe9a8');
    if (d < ray - 3) return c('#ffb545');
    return d < ray + 3 ? c('#e0562e') : d < ray + 8 && (Math.floor(dx) + Math.floor(dy)) % 2 === 0 ? c('#8a2a6a') : null;
  });
  // The stairs that go up to it, broken
  for (let k = 0; k < 9; k++) {
    const w = 78 - k * 6;
    const y = 142 - k * 6;
    const off = k > 5 ? Math.round((hash2(k, 1, 5) - 0.5) * 10) : 0;
    mid.rect(256 - w + off, y, w * 2, 6, c('#3f387c'));
    mid.rect(256 - w + off, y, w * 2, 2, c('#8d97ea'));
    mid.rect(256 - w + off, y + 2, w, 4, c('#2c2660'));
  }
  // Obelisks with the hands of stopped clocks
  const obelisk = (cx: number, h: number, w: number, tilt: number, seed: number) => {
    for (let y = 0; y < h; y++) {
      const v = y / h;
      const half = v > 0.9 ? (w * (1 - v)) / 0.1 : w * (1.15 - v * 0.3);
      const x = cx + tilt * y;
      for (let k = -Math.round(half); k <= half; k++) {
        const crack = Math.abs(k - Math.sin(y * 0.2 + seed) * half * 0.6) < 0.7 && hash2(y >> 3, seed, 2) > 0.5;
        mid.set(Math.round(x) + k, 147 - y, crack ? c('#ffb545') : k < -half * 0.3 ? c('#1f1a4a') : k > half * 0.55 ? c('#7a7fd8') : c('#352e70'));
      }
    }
    const at = Math.round(h * 0.68);
    const x = cx + tilt * at;
    disc(mid, x, 147 - at, w * 0.92, c('#ffdf9e'), (dx, dy, d) => (d > w * 0.92 - 1.6 ? c('#ffb545') : (Math.abs(dx - dy * hash2(seed, 1, 1)) < 0.9 && dy < 0) || (Math.abs(dy) < 0.9 && dx > 0) || d < 1.6 ? c('#ffdf9e') : c('#0f0c2c')));
  };
  obelisk(38, 112, 15, 0.04, 1);
  obelisk(112, 78, 12, -0.09, 2);
  obelisk(404, 86, 12, 0.1, 3);
  obelisk(476, 118, 15, -0.03, 4);
  // Stones that have let go of the ground
  for (let i = 0; i < 22; i++) {
    const x = hash2(i, 1, 250) * STAGE_W;
    const y = 96 + hash2(i, 2, 250) * 44;
    const r = 2 + hash2(i, 3, 250) * 5;
    disc(mid, x, y, r, c('#352e70'), (dx, dy, d) => (Math.abs(dx) + Math.abs(dy) > r * 1.2 ? null : dy < -r * 0.3 ? c('#8d97ea') : dx > 0 ? c('#453d8a') : c('#1f1a4a')));
  }
  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  for (let y = 0; y < FLOOR_H; y++) {
    for (let x = 0; x < FLOOR_W; x++) {
      const cell = Math.floor((x + noise1(y / 5, 6) * 22) / 34);
      const edge = ((x + noise1(y / 5, 6) * 22) % 34) < 1.2 || Math.abs((y + hash2(cell, 1, 8) * 14) % 15) < 0.9;
      const n = hash2(x, y, 260);
      floor.set(x, y, edge ? (hash2(cell, y >> 3, 9) > 0.55 ? c('#ffb545') : c('#120e34')) : n > 0.992 ? c('#ffffff') : n > 0.9 ? c('#433b86') : y < 9 ? c('#39327a') : c('#2a245e'));
    }
  }
  floor.rect(0, 0, FLOOR_W, 1, c('#ffdf9e'));
  floor.rect(0, 1, FLOOR_W, 2, c('#7a7fd8'));
  return { sky: sky(['#07061c', '#100d34', '#1f1a56', '#3d2a78', '#8a3a6e']), far, mid, floor, top: '#07061c', bottom: '#1f1a4a' };
}

const PAINT: Record<StageId, () => StageArt> = {
  sky_pagoda: skyPagoda,
  molten_anvil: moltenAnvil,
  cyber_rooftop: cyberRooftop,
  coral_harbor: coralHarbor,
  amber_observatory: amberObservatory,
  clockwork_sanctum: clockworkSanctum,
  root_village: rootVillage,
  frozen_carillon: frozenCarillon,
  storm_festival: stormFestival,
  mirror_palace: mirrorPalace,
  edge_of_night: edgeOfNight,
};

export function paintStage(id: StageId): StageArt {
  return PAINT[id]();
}
