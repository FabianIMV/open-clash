// ============================================================================
// 16. Overturned Lake: a lake that is a perfect mirror of another place. Over
// it, a violet evening with a city that hangs from the sky; in it, broad day.
// ============================================================================

import { hash2, mix, PixelCanvas, type RGBA } from '../pixels';
import { BAYER, c, disc, FLOOR_H, FLOOR_W, noise1, sky, STAGE_H, STAGE_W, TAU, type StageArt } from '../stageKit';

interface Stone {
  body: RGBA;
  lit: RGBA;
  dark: RGBA;
  glass: RGBA;
}

/** A tower that hangs from the sky: `end` is a needle, a dome or steps, and it looks down. */
function tower(pc: PixelCanvas, x: number, w: number, h: number, end: number, s: Stone, seed: number): void {
  const neck = Math.round(h * 0.62);
  const half = w / 2;
  for (let y = 0; y < h; y++) {
    // Thinner after the balcony, as towers are, but down
    const r = y < neck ? half : half - Math.max(1, w * 0.14);
    pc.rect(x - r, y, r * 2, 1, s.body);
    pc.rect(x - r, y, Math.max(1, r * 0.42), 1, s.dark);
    pc.rect(x + r - Math.max(1, w * 0.12), y, Math.max(1, w * 0.12), 1, s.lit);
  }
  const band = (y: number, over: number, tall: number) => {
    pc.rect(x - half - over, y, w + over * 2, tall, s.dark);
    pc.rect(x - half - over, y + tall - 1, w + over * 2, 1, s.lit);
  };
  band(neck - 2, w > 14 ? 2 : 1, 3);
  if (w > 14) band(Math.round(neck * 0.5), 1, 2);
  band(h - 2, w > 14 ? 2 : 1, 3);
  const tip = end === 0 ? w * 1.5 : end === 1 ? w * 0.95 : w * 0.8;
  for (let k = 0; k < tip; k++) {
    const v = k / tip;
    const r = end === 0 ? half * 0.86 * (1 - v) ** 1.15 : end === 1 ? half * Math.sqrt(Math.max(0, 1 - v * v)) * (v > 0.8 ? 0.5 : 1) : half * (1 - Math.floor(v * 3) / 3) * 0.9;
    const row = h + 1 + k;
    pc.rect(x - r, row, r * 2, 1, s.body);
    pc.rect(x - r, row, r * 0.7, 1, s.dark);
    pc.rect(x + r * 0.55, row, Math.max(1, r * 0.3), 1, s.lit);
  }
  pc.rect(x - 0.5, h + tip, 1, w > 14 ? 7 : 4, s.lit);
  // Windows with the arch below
  const cols = w > 26 ? [-0.26, 0, 0.26] : w > 13 ? [-0.18, 0.2] : [0.04];
  const big = w > 14 ? 1 : 0;
  for (let y = 5; y < h - 8; y += 7 + big * 4) {
    if (Math.abs(y - neck) < 7) continue;
    for (const [k, at] of cols.entries()) {
      const on = hash2(y, k, seed) > 0.42;
      const wx = Math.round(x + at * w - 1);
      pc.rect(wx, y, 2 + big, 3 + big * 2, on ? s.glass : s.dark);
      if (big) pc.rect(wx + 1, y + 5, 1, 1, on ? s.glass : s.dark);
    }
  }
}

/** A stone that comes out of the water, with its light on top and its reflection under it. */
function rock(pc: PixelCanvas, x: number, y: number, r: number, tall: number, top: RGBA, side: RGBA, under: RGBA): void {
  for (let dy = -tall; dy <= r * 0.3 + tall; dy++) {
    for (let dx = -r; dx <= r; dx++) {
      const edge = Math.sqrt(1 - (dx / r) ** 2) * r * 0.22;
      if (dy > -edge && dy < edge) pc.set(x + dx, y + dy, dy < -edge * 0.35 ? mix(top, c('#ffffff'), 0.4) : top);
      else if (dy >= edge && dy < edge + tall) pc.set(x + dx, y + dy, dx > r * 0.45 ? mix(side, top, 0.35) : side);
      else if (dy >= edge + tall && dy < edge + tall + 2) pc.set(x + dx, y + dy, under);
    }
  }
}

export function overturnedLake(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  const shore = 122;
  // Half a sun, that sets where the other one rises
  disc(far, 256, shore, 48, c('#ffd9c4'), (dx, dy, d) => {
    if (dy > 0) return null;
    if (d > 46.6) return c('#ffeedd');
    if (d > 44) return c('#ffc3b8');
    const spot = noise1(dx / 11 + 30, 401) * 0.5 + noise1(dy / 8 + 60, 402) * 0.5;
    return d < 30 && spot > 0.6 ? c('#ffe3cf') : (Math.round(dx) + Math.round(dy)) % 2 && d > 36 ? c('#ffcdbd') : c('#ffd7c4');
  });
  // Long clouds, flat on top: they are upside down too
  for (const [x, y, w, k] of [[96, 78, 60, 1], [210, 92, 38, 2], [352, 70, 72, 3], [446, 96, 46, 4], [20, 102, 44, 5]]) {
    for (let dx = -w; dx <= w; dx++) {
      const h = Math.sqrt(1 - (dx / w) ** 2) * (3 + noise1(dx / 9 + 50, 400 + k) * 7);
      for (let dy = 0; dy < h; dy++) far.set(x + dx, y + dy, dy < 1 ? c('#d79bd6', 210) : dy > h - 2 ? c('#f7bcd2', 200) : c('#b87cc9', 170));
    }
  }
  // The city, in two rows: the one behind is almost of the color of the air
  const haze: Stone = { body: c('#7a4cae'), lit: c('#a173cc'), dark: c('#633b99'), glass: c('#c99be0') };
  const near: Stone = { body: c('#4a2c86'), lit: c('#8f63cc'), dark: c('#35206a'), glass: c('#ffd694') };
  for (let i = 0; i < 25; i++) {
    const x = 8 + i * 21 + hash2(i, 1, 410) * 9;
    const open = Math.min(1, Math.abs(x - 256) / 150);
    tower(far, Math.round(x), 7 + Math.floor(hash2(i, 2, 410) * 3) * 2, Math.round(20 + open * 26 + hash2(i, 3, 410) * 22), i % 3, haze, i);
  }
  for (let i = 0; i < 12; i++) {
    const x = 22 + i * 43 + hash2(i, 1, 411) * 12;
    const open = Math.min(1, Math.abs(x - 256) / 200);
    tower(far, Math.round(x), 13 + Math.floor(hash2(i, 2, 411) * 3) * 2, Math.round(12 + open * 34 + hash2(i, 3, 411) * 18), (i * 2 + 1) % 3, near, i + 40);
  }
  // Bridges from tower to tower
  for (const [x0, x1, y] of [[60, 118, 22], [150, 200, 14], [312, 366, 15], [396, 458, 24]]) {
    for (let x = x0; x < x1; x++) {
      const arch = Math.abs(((x - x0) % 12) - 6);
      far.rect(x, y, 1, 3 + (arch > 4 ? 5 : arch > 3 ? 3 : 2), near.dark);
      far.rect(x, y + 2, 1, 1, near.lit);
    }
  }
  // The other shore, and the water, that is brighter the nearer it is
  for (let x = 0; x < STAGE_W; x++) {
    const h = 2 + noise1(x / 24, 420) * 5 * Math.min(1, Math.abs(x - 256) / 70);
    far.rect(x, shore - h, 1, h, c('#8a58b4'));
    far.rect(x, shore - h, 1, 1, c('#d79bd6'));
  }
  const waters = ['#c58ad0', '#cfa4e0', '#bcb8f0', '#a8cff8', '#a4e2fb'].map((k) => c(k));
  for (let y = shore; y < STAGE_H; y++) {
    const v = ((y - shore) / (STAGE_H - shore)) * (waters.length - 1);
    for (let x = 0; x < STAGE_W; x++) {
      const col = waters[Math.min(waters.length - 1, Math.floor(v + (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16))];
      const streak = noise1(x / (9 + (y - shore)) + y * 5.3, 421);
      const sun = Math.abs(x - 256) < 42 - (y - shore) * 0.8 && noise1(x / 6 + y * 3.1, 422) > 0.4;
      far.set(x, y, y === shore ? c('#fff0f0') : sun ? c('#fff4dc') : streak > 0.82 ? c('#f2dcff') : col);
    }
  }

  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  const dusk: Stone = { body: c('#2c1a5c'), lit: c('#8558cf'), dark: c('#1d1044'), glass: c('#ffc56b') };
  // The nearest ones frame the fight and leave the middle free
  tower(mid, 34, 40, 74, 0, dusk, 71);
  tower(mid, 88, 22, 46, 2, dusk, 72);
  tower(mid, 128, 16, 24, 1, dusk, 73);
  tower(mid, 382, 16, 28, 0, dusk, 74);
  tower(mid, 424, 24, 40, 1, dusk, 75);
  tower(mid, 480, 42, 66, 0, dusk, 76);
  // A stair that nobody has gone up in the right direction
  for (const [x0, dir, n] of [[56, 1, 9], [458, -1, 8]]) {
    for (let k = 0; k < n; k++) {
      mid.rect(x0 + dir * k * 5 - (dir < 0 ? 5 : 0), 10 + k * 3, 5, 5, dusk.dark);
      mid.rect(x0 + dir * k * 5 - (dir < 0 ? 5 : 0), 14 + k * 3, 5, 1, dusk.lit);
    }
  }
  // Posts of an old pier, with rings on the water
  for (const [x, h] of [[70, 17], [84, 12], [97, 7], [404, 8], [418, 14], [434, 19]]) {
    mid.rect(x - 2, 147 - h, 5, h, c('#4a3384'));
    mid.rect(x + 1, 147 - h, 2, h, c('#a98be0'));
    mid.rect(x - 3, 147 - h - 2, 7, 3, c('#d9c2ff'));
    mid.rect(x - 9, 146, 19, 1, c('#ffffff'));
    mid.rect(x - 6, 144, 13, 1, c('#e6d6ff'));
  }

  // In the water it is noon: the same towers stand up, white, over a blue sky
  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  const noon = ['#d8f3ff', '#b4e6fd', '#8fd4f8', '#6fc0f2', '#58aaea', '#4a97e0'].map((k) => c(k));
  const spire = (i: number) => ({ at: i * 26 + 10 + hash2(i, 1, 430) * 10, half: 4.5 + hash2(i, 2, 430) * 3.5, top: 12 + hash2(i, 3, 430) * 11 });
  for (let y = 0; y < FLOOR_H; y++) {
    const v = (y / FLOOR_H) * (noon.length - 1);
    // Every row moves a little: that is all the wind there is
    const sway = y % 7 < 3 ? 1 : 0;
    for (let x = 0; x < FLOOR_W; x++) {
      let col = noon[Math.min(noon.length - 1, Math.floor(v + (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16))];
      const sx = x + sway;
      const puff = noise1(sx / 26, 431) - Math.abs(y - 13 - noise1(sx / 40, 433) * 4) * 0.075 + noise1(sx / 6, 432) * 0.12;
      if (puff > 0.52) col = puff > 0.62 && y < 16 ? c('#ffffff') : c('#e2f4ff');
      const t = spire(Math.floor((sx - 10) / 26));
      const off = sx - t.at - 5;
      const r = y < t.top + 6 ? ((y - t.top) / 6) * t.half * 0.7 : y < t.top + 8 ? t.half + 1 : t.half;
      if (y > t.top && Math.abs(off) < r) {
        const pane = y > t.top + 9 && (y - Math.floor(t.top)) % 5 < 2 && Math.abs(Math.abs(off) - 2) < 0.9;
        col = pane ? c('#8fb4ee') : off > r * 0.3 ? c('#fffdf2') : off < -r * 0.4 ? c('#c8d4f6') : c('#f3e9f0');
      }
      floor.set(x, y, col);
    }
  }
  // Wide ripples
  for (let i = 0; i < 17; i++) {
    const [cx, cy, r] = [hash2(i, 1, 440) * FLOOR_W, 9 + hash2(i, 2, 440) * 24, 22 + hash2(i, 3, 440) * 34];
    for (let a = 0; a < TAU; a += 1.2 / r) {
      if (noise1(a * 5 + i * 9, 441) < 0.3) continue;
      const [x, y] = [Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r * 0.14)];
      floor.set(x, y, Math.sin(a) > 0 ? c('#ffffff', 235) : c('#3f7fcc', 170));
    }
  }
  // The stones where one can stand
  for (let i = 0; i < 12; i++) {
    const r = 15 + Math.floor(hash2(i, 1, 450) * 8);
    rock(floor, Math.round(24 + i * 47 + hash2(i, 2, 450) * 10), 4 + (i % 3), r, 3, c('#b9a6e0'), c('#5d4596'), c('#3f6fc0'));
  }
  for (let i = 0; i < 5; i++) rock(floor, Math.round(50 + i * 112 + hash2(i, 3, 450) * 24), 20 + (i % 3) * 4, 9 + (i % 4) * 2, 3, c('#cdbcf0'), c('#6a50a8'), c('#2f62b4'));
  floor.rect(0, 0, FLOOR_W, 1, c('#ffffff'));
  return { sky: sky(['#1a0f40', '#36206f', '#5f389e', '#9358b8', '#cc82c4', '#f4b0c4']), far, mid, floor, top: '#1a0f40', bottom: '#4a97e0' };
}
