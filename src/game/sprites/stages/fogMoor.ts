// ============================================================================
// Fog Moor, W-17: the hour that is neither day nor night. Hills that fade one
// behind another, stones that somebody stood up, walls with no field inside,
// bells on crooked posts, and sheep far away. Some of them are clouds.
// ============================================================================

import { hash2, mix, PixelCanvas, type RGBA } from '../pixels';
import { BAYER, c, cloud, disc, FLOOR_H, FLOOR_W, noise1, sky, STAGE_H, STAGE_W, type StageArt } from '../stageKit';

const FOG = c('#d3dcd8');

/** A hill that goes down into the fog, by steps: `keep` is how far down it still has its color. */
function moor(pc: PixelCanvas, base: number, amp: number, scale: number, seed: number, top: RGBA, body: RGBA, fog: RGBA, keep: number): (x: number) => number {
  const ridge = (x: number) => Math.round(base - (noise1(x / scale, seed) * 0.8 + noise1(x / (scale * 0.31), seed + 1) * 0.2) * amp);
  const tones = [0, 0.22, 0.45, 0.68, 0.88].map((k) => mix(body, fog, k));
  for (let x = 0; x < pc.w; x++) {
    const y0 = ridge(x);
    for (let y = y0; y < pc.h; y++) {
      const t = ((y - y0) / keep) * (tones.length - 1) + (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16 - 0.5;
      pc.set(x, y, tones[Math.max(0, Math.min(tones.length - 1, Math.floor(t)))]);
    }
    // Heather on the edge
    pc.rect(x, y0 - (hash2(x, 3, seed) > 0.7 ? 1 : 0), 1, 2, top);
  }
  return ridge;
}

/** A sheep seen from afar. `s` is half of its length. */
function sheep(pc: PixelCanvas, x: number, y: number, s: number, flip: number, wool: [RGBA, RGBA], dark: RGBA, grazing = false): void {
  for (const k of [-0.6, -0.3, 0.35, 0.65]) pc.rect(x + k * s, y - s * 0.5, Math.max(1, s * 0.16), s * 0.5, dark);
  for (const [dx, dy, r] of [[-0.55, -0.9, 0.44], [0, -1, 0.52], [0.5, -0.92, 0.44]]) disc(pc, x + dx * s, y + dy * s, Math.max(1.4, r * s), wool[1]);
  for (const [dx, dy, r] of [[-0.45, -1.06, 0.3], [0.06, -1.2, 0.36], [0.5, -1.08, 0.28]]) disc(pc, x + dx * s, y + dy * s, Math.max(1, r * s), wool[0]);
  const [hx, hy] = [x + flip * s * (grazing ? 1.12 : 1.1), y - s * (grazing ? 0.45 : 1.2)];
  disc(pc, hx, hy, Math.max(1, s * 0.27), dark);
  disc(pc, hx - flip * s * 0.12, hy + s * 0.14, Math.max(1, s * 0.24), dark);
}

/** A stone that somebody stood up a very long time ago. */
function menhir(pc: PixelCanvas, x: number, base: number, h: number, w: number, lean: number, seed: number, cols: { lit: string; body: string; dark: string; moss: string }): void {
  const [lit, body, dark, moss] = [cols.lit, cols.body, cols.dark, cols.moss].map((k) => c(k));
  for (let y = 0; y < h; y++) {
    const v = y / h;
    const half = (w / 2) * (1 - Math.pow(v, 3) * 0.55) * (0.92 + noise1(y / 7, seed) * 0.2);
    const cx = x + lean * v + (noise1(y / 11, seed + 3) - 0.5) * 2;
    for (let k = -Math.round(half); k <= half; k++) {
      const u = k / half;
      const facet = u + (noise1(y / 6, seed + 5) - 0.5) * 0.5;
      let col = facet > 0.42 ? lit : facet < -0.35 ? dark : body;
      const at = Math.round(cx + k);
      if (hash2(at >> 1, y >> 1, seed) > 0.93) col = facet > 0 ? body : dark;
      // Moss gets on it from below, and sits on top
      const green = v < 0.07 + noise1(at / 3, seed + 7) * 0.2 || (v > 0.94 && u < 0.4) || (facet < 0.1 && noise1(at / 3, seed + 8) + noise1(y / 5, seed + 9) > 1.36);
      if (green) col = (at * 3 + y * 5) % 7 < 2 ? dark : facet > 0.3 ? mix(moss, lit, 0.35) : moss;
      pc.set(at, base - y, col);
    }
  }
}

/** A wall of stones with no mortar, that goes up and down with the ground. */
function wall(pc: PixelCanvas, x0: number, x1: number, ground: (x: number) => number, h: number, seed: number, cols: [RGBA, RGBA, RGBA]): void {
  const [lit, body, dark] = cols;
  for (let x = x0; x < x1; x++) {
    const end = Math.min(1, (x - x0) / 9, (x1 - x) / 14);
    const top = h * end * (0.88 + noise1(x / 6, seed) * 0.2);
    const y0 = ground(x);
    for (let y = 0; y < top; y++) {
      const row = Math.floor(y / 4);
      const u = x + row * 5 + hash2(row, 1, seed) * 7;
      const k = Math.floor(u / 9);
      const f = u - k * 9 + hash2(k, row, seed) * 1.6;
      const line = y % 4 === 0 || f < 1;
      pc.set(x, y0 - y, line ? dark : y % 4 === 3 || y > top - 2 ? lit : hash2(k, row, seed + 2) > 0.6 ? mix(body, dark, 0.3) : body);
    }
    // The stones of above stand on their side
    if (end >= 1 && x % 5 < 4) pc.rect(x, y0 - top - 2, 1, 3, x % 5 === 2 ? lit : body);
  }
}

/** A crooked post with its bell. */
function bellPost(pc: PixelCanvas, x: number, base: number, h: number, lean: number, flip: number): void {
  const [wood, woodL, line, brass, brassL] = ['#4a4438', '#8a7d62', '#2c2f36', '#b98a42', '#f6d58a'].map((k) => c(k));
  const at = (v: number) => x + lean * v + Math.sin(v * 5) * 1.2;
  for (let y = 0; y < h; y++) {
    pc.rect(at(y / h) - 2, base - y, 4, 1, wood);
    pc.rect(at(y / h) + 1, base - y, 1, 1, woodL);
  }
  const top = [at(0.94), base - h * 0.94];
  for (let k = 0; k < 15; k++) {
    pc.rect(top[0] + flip * k, top[1] - k * 0.22, 1, 3, wood);
    pc.rect(top[0] + flip * k, top[1] - k * 0.22, 1, 1, woodL);
  }
  // The rope of a brace, and the bell
  for (let k = 0; k < 9; k++) pc.set(Math.round(top[0] + flip * k), Math.round(top[1] + 10 - k * 1.1), wood);
  const [bx, by] = [Math.round(top[0] + flip * 12), Math.round(top[1])];
  pc.rect(bx, by, 1, 4, line);
  for (let y = 0; y < 9; y++) {
    const w = y < 1 ? 1 : y < 7 ? 2.4 + y * 0.18 : 4.4;
    pc.rect(bx - w, by + 4 + y, w * 2 + 1, 1, y === 8 ? line : brass);
    if (y > 0 && y < 8) pc.rect(bx + 1, by + 4 + y, 1, 1, brassL);
    if (y > 0) pc.rect(bx - w, by + 4 + y, 1, 1, line);
  }
  pc.rect(bx, by + 13, 1, 2, line);
}

export function fogMoor(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  // The sun or the moon: from here nobody can tell
  disc(far, 338, 50, 27, FOG, (_x, _y, d) => (d < 19 ? c('#fbf3df') : d < 21 ? c('#f3ead6') : (Math.floor(_x) + Math.floor(_y) + 80) % 2 ? c('#dfe0d3') : null));
  for (const [x, y, s] of [[70, 40, 26], [196, 26, 20], [452, 34, 30], [300, 66, 22]]) cloud(far, x, y, s, c('#c6d2d4'), c('#9fb1b8'), x);
  // Two clouds that somebody counted
  sheep(far, 132, 58, 9, 1, [c('#dbe3e2'), c('#b2c2c7')], c('#8ea2ab'));
  sheep(far, 158, 49, 8, 1, [c('#dbe3e2'), c('#b2c2c7')], c('#8ea2ab'));

  const h1 = moor(far, 112, 46, 74, 401, c('#a9bab9'), c('#9aaeb0'), FOG, 34);
  // A circle of stones on the farthest hill
  for (const [x, h, w] of [[402, 15, 5], [413, 19, 5], [426, 21, 6], [440, 18, 5], [452, 13, 5]]) {
    for (let y = 0; y < h; y++) far.rect(x - w / 2 + (y > h - 2 ? 1 : 0), h1(x) + 2 - y, w - (y > h - 2 ? 2 : 0), 1, c(x % 3 ? '#8199a0' : '#8ca3a8'));
  }
  far.rect(410, h1(418) - 18, 20, 3, c('#8199a0'));
  for (const [x, s, f] of [[44, 4, 1], [58, 3.4, -1], [247, 4, 1], [262, 3.4, 1]]) sheep(far, x, h1(x) + 1, s, f, [c('#e9eeea'), c('#bfcdce')], c('#7f959c'));
  const h2 = moor(far, 130, 38, 52, 407, c('#8fa49b'), c('#7f968f'), c('#cfd9d3'), 26);
  wall(far, 20, 150, (x) => h2(x) + 7, 5, 409, [c('#a3b4b1'), c('#8399a0'), c('#6f868c')]);
  for (const [x, s, f] of [[184, 5.4, 1], [203, 5, -1], [222, 5.6, 1], [338, 5, 1], [372, 5.6, 1], [490, 5, -1]]) sheep(far, x, h2(x) + 5, s, f, [c('#f4f6f0'), c('#bccac9')], c('#5c727c'), x % 4 === 0);

  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  const h3 = moor(mid, 141, 21, 66, 413, c('#7c9378'), c('#5f7a6c'), c('#a9bcb0'), 22);
  const stone = { lit: '#b9c4c0', body: '#7d8d92', dark: '#4e5d69', moss: '#637c60' };
  menhir(mid, 40, 147, 92, 27, 6, 1, stone);
  menhir(mid, 74, 147, 58, 20, -5, 2, stone);
  menhir(mid, 470, 147, 98, 29, -7, 3, stone);
  menhir(mid, 436, 147, 50, 18, 5, 4, stone);
  menhir(mid, 505, 147, 66, 19, 3, 5, stone);
  wall(mid, 92, 205, (x) => h3(x) + 11, 12, 415, [c('#a4b0ac'), c('#73848a'), c('#4a5a66')]);
  wall(mid, 312, 420, (x) => h3(x) + 11, 12, 417, [c('#a4b0ac'), c('#73848a'), c('#4a5a66')]);
  bellPost(mid, 226, 146, 58, -5, 1);
  bellPost(mid, 300, 146, 46, 6, -1);
  bellPost(mid, 112, 146, 74, 5, 1);
  bellPost(mid, 408, 146, 70, -6, -1);
  // The one that got through the gap, and one that looks at who arrives
  sheep(mid, 256, 143, 10, 1, [c('#f6f3e6'), c('#b9c0bd')], c('#3f4c5c'), true);
  sheep(mid, 348, 128, 9, -1, [c('#f6f3e6'), c('#b9c0bd')], c('#3f4c5c'));
  // The path of lanterns that the water took: they are still lit
  for (const [x, up] of [[150, 11], [178, 8], [200, 6], [330, 6], [356, 9], [384, 12]]) {
    const y = 146 - up;
    mid.rect(x - 1, y, 2, up + 2, c('#3a4450'));
    mid.rect(x - 3, y - 7, 6, 7, c('#ffd98c'));
    mid.rect(x - 1, y - 6, 2, 5, c('#fff8dc'));
    mid.rect(x - 4, y - 9, 8, 2, c('#3a4450'));
    mid.rect(x - 4, y, 8, 1, c('#3a4450'));
  }
  // Rushes and tall grass, in clumps
  for (let x = 0; x < STAGE_W; x++) {
    const clump = noise1(x / 17, 419);
    const h = Math.round((2 + clump * 11) * (0.4 + hash2(x, 1, 421) * 0.6));
    mid.rect(x, 148 - h, 1, h, hash2(x, 2, 421) > 0.5 ? c('#3f5a50') : c('#4f6c58'));
    if (hash2(x, 4, 421) > 0.5) mid.rect(x, 148 - h, 1, Math.max(1, h >> 2), c('#a8b98c'));
  }

  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  // Mud and wet grass, and water where the ground gives up
  for (let y = 0; y < FLOOR_H; y++) {
    for (let x = 0; x < FLOOR_W; x++) {
      const n = noise1(x / 24 + Math.sin(y * 0.6) * 0.5, 423) * 0.45 + noise1(y / 3.2 + Math.sin(x / 13) * 1.2, 425) * 0.4 + hash2(x >> 1, y, 426) * 0.15;
      const pool = noise1(x / 46 + 9, 427) * 0.7 + noise1(y / 5 + x / 90, 429) * 0.5;
      const wet = y > 8 && pool > 0.82;
      const edge = y > 7 && pool > 0.78;
      let col = n > 0.66 ? c('#66786a') : n > 0.4 ? c('#54665e') : c('#465650');
      if (edge) col = c('#38474a');
      if (wet) col = (y + Math.floor(noise1(x / 9, 431) * 3)) % 5 === 0 ? c('#c4d2d0') : c('#8ba2a8');
      floor.set(x, y, col);
    }
  }
  // Flat stones, to go through without getting wet
  for (let i = 0; i < 24; i++) {
    const [x, y] = [i * 24 + hash2(i, 1, 433) * 12, 11 + hash2(i, 2, 433) * 18];
    const [rx, ry] = [9 + hash2(i, 3, 433) * 6 + y * 0.16, 2.2 + y * 0.09];
    for (let dy = -Math.ceil(ry); dy <= ry + 2; dy++) {
      for (let dx = -Math.ceil(rx); dx <= rx; dx++) {
        const on = (dx / rx) ** 2 + (dy / ry) ** 2 < 1 + (hash2(dx + 40, i, 435) - 0.5) * 0.12;
        const side = (dx / rx) ** 2 + ((dy - 2) / ry) ** 2 < 1;
        if (on) floor.set(Math.round(x + dx), Math.round(y + dy), dy < -ry * 0.35 ? c('#b4bfba') : hash2(dx + 50, dy + 50, i) > 0.94 ? c('#6c7c7e') : c('#8d9b9b'));
        else if (side) floor.set(Math.round(x + dx), Math.round(y + dy), c('#34424a'));
      }
    }
  }
  // Tufts, more of them near the edge
  for (let i = 0; i < 330; i++) {
    const x = Math.floor(hash2(i, 1, 437) * FLOOR_W);
    const y = Math.floor(hash2(i, 2, 437) ** 2.2 * FLOOR_H);
    const h = 2 + Math.floor(hash2(i, 3, 437) * 3);
    floor.rect(x, y - h + 2, 1, h, c('#8ea382'));
    floor.rect(x + 1, y - h + 3, 1, h - 1, c('#3f5049'));
  }
  for (let x = 0; x < FLOOR_W; x++) floor.rect(x, 0, 1, 1 + Math.floor(hash2(x, 5, 439) * 3), hash2(x, 6, 439) > 0.4 ? c('#a3b592') : c('#6f8570'));
  return { sky: sky(['#56687f', '#7a90a0', '#a3b6bc', '#c8d3d0', '#e4dfd0']), far, mid, floor, top: '#56687f', bottom: '#465650' };
}
