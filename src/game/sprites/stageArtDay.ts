// ============================================================================
// The arenas of the longest day: a savanna under the moon, a garden of paper,
// the oldest forest and the place where noon never ends.
// ============================================================================

import { hash2, mix, PixelCanvas, type RGBA } from './pixels';
import { c, cloud, disc, FLOOR_H, FLOOR_W, hills, leaves, noise1, range, sky, STAGE_H, STAGE_W, TAU, tiles, type StageArt } from './stageKit';

/** Blades of grass that come up from `base`, each one of its own height. */
function grass(pc: PixelCanvas, base: number, tall: number, seed: number, lit: RGBA, body: RGBA): void {
  for (let x = 0; x < pc.w; x++) {
    const h = Math.round(tall * (0.35 + hash2(x, 1, seed) * 0.65) * (0.6 + noise1(x / 13, seed) * 0.6));
    pc.rect(x, base - h, 1, h, body);
    if (hash2(x, 2, seed) > 0.45) pc.rect(x, base - h, 1, Math.max(1, h >> 2), lit);
  }
}

// ----------------------------------------------------------- 12. Savanna

export function moonlitSavanna(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  for (let i = 0; i < 130; i++) {
    const [x, y] = [Math.floor(hash2(i, 1, 310) * STAGE_W), Math.floor(hash2(i, 2, 310) * 96)];
    far.set(x, y, hash2(i, 3, 310) > 0.6 ? c('#ffffff') : c('#8fa8e8'));
  }
  // A moon as big as they are in stories, with a lion asleep in its spots
  disc(far, 330, 62, 50, c('#f4f0dc'), (dx, dy, d) => {
    if (d > 48.6) return c('#ffffff');
    const spot = noise1(dx / 9 + 30, 312) * 0.5 + noise1(dy / 7 + 60, 313) * 0.5;
    const head = Math.hypot(dx + 14, dy - 4) < 11 || Math.hypot((dx - 8) / 22, (dy - 13) / 9) < 1 || Math.hypot(dx + 23, dy - 7) < 5;
    return head ? c('#d8cfc0') : spot > 0.62 ? c('#e6dfca') : c('#fbf7e6');
  });
  for (let i = 0; i < 3; i++) cloud(far, 60 + i * 190, 70 + i * 9, 30, c('#7f8fd0', 210), c('#4c5aa6', 210), i + 40);
  // The rock of the pride, cut against the sky
  for (let x = 0; x < 190; x++) {
    const v = x / 190;
    const h = v < 0.62 ? 30 + v * 86 + Math.sin(x * 0.3) * 1.5 : 84 - (v - 0.62) * 190 + Math.sin(x * 0.4) * 2;
    for (let y = 0; y < h; y++) {
      const slab = v > 0.42 && v < 0.72 && y > h - 9;
      far.set(20 + x, 140 - y, y > h - 2 ? c('#b9c4ee') : slab ? c('#5c68a8') : (x + y * 2 + 300) % 23 < 2 ? c('#1f2658') : v > 0.5 ? c('#38427f') : c('#2b3468'));
    }
  }
  hills(far, 140, 14, 60, 314, c('#4a5a9c'), c('#2f3a72'));
  hills(far, 147, 12, 34, 315, c('#3c4a86'), c('#232c5c'));

  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  // Flat trees, with their branches like an open hand
  const acacia = (x: number, h: number, wide: number, seed: number) => {
    for (let y = 0; y < h; y++) {
      const v = y / h;
      const cx = x + Math.sin(v * 2.4 + seed) * 6 * v;
      mid.rect(cx - 3 * (1 - v * 0.5), 147 - y, 6 * (1 - v * 0.5), 1, c('#241a3c'));
      mid.rect(cx + 1.4 * (1 - v * 0.5), 147 - y, 1, 1, c('#5a4a86'));
      if (v > 0.55) {
        const k = (v - 0.55) / 0.45;
        for (const s of [-1, 1]) mid.rect(cx + s * k * wide * 0.62 - 1, 147 - y, 3, 1, c('#241a3c'));
      }
    }
    const top = 147 - h;
    for (const [dx, dy, r] of [[-wide * 0.5, 3, 0.5], [wide * 0.52, 2, 0.52], [0, -4, 0.7]]) {
      const w = wide * r;
      for (let k = -Math.round(w); k <= w; k++) {
        const t = Math.sqrt(Math.max(0, 1 - (k / w) ** 2)) * (7 + hash2(k + 90, seed, 316) * 4);
        const at = Math.round(x + dx + k);
        mid.rect(at, top + dy - t, 1, t + 3, c('#1f3a4c'));
        mid.rect(at, top + dy - t, 1, 3, k > -w * 0.4 ? c('#7fb8a0') : c('#3c6a72'));
        if (hash2(k + 40, seed, 317) > 0.6) mid.rect(at, top + dy + 3, 1, 2, c('#1f3a4c'));
      }
    }
  };
  acacia(66, 92, 52, 1);
  acacia(424, 104, 62, 2);
  acacia(250, 54, 28, 4);
  // Two pillars left from when there was a throne
  for (const [x, h] of [[158, 62], [338, 48]]) {
    mid.rect(x - 9, 147 - h, 18, h, c('#4a4f8c'));
    mid.rect(x + 3, 147 - h, 5, h, c('#8f9bdc'));
    mid.rect(x - 9, 147 - h, 4, h, c('#2f3268'));
    mid.rect(x - 12, 147 - h - 5, 24, 6, c('#6a74bc'));
    mid.rect(x - 12, 147 - h - 5, 24, 2, c('#c4d0ff'));
    mid.rect(x - 13, 140, 26, 8, c('#4a4f8c'));
    for (let y = 147 - h + 10; y < 136; y += 17) {
      // A paw in every stone
      disc(mid, x - 1, y + 4, 3, c('#f0a52e'));
      for (const k of [-4, -1, 2]) mid.rect(x + k, y - 2 + Math.abs(k + 1) * 0.4, 2, 2, c('#f0a52e'));
    }
  }
  grass(mid, 148, 19, 318, c('#b8b0d8'), c('#4c4a86'));
  grass(mid, 148, 11, 319, c('#e0c890'), c('#6a5a88'));

  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  for (let y = 0; y < FLOOR_H; y++) {
    for (let x = 0; x < FLOOR_W; x++) {
      const n = noise1(x / 17 + y / 3, 320) * 0.6 + hash2(x, y, 321) * 0.4;
      const crack = Math.abs(((x + noise1(y / 4, 322) * 30) % 58) - 29) < 0.8 && y > 6;
      floor.set(x, y, crack ? c('#3a2c56') : n > 0.8 ? c('#a894b0') : n > 0.42 ? c('#7a6890') : c('#665680'));
    }
  }
  for (let x = 0; x < FLOOR_W; x++) if (hash2(x, 5, 323) > 0.5) floor.rect(x, 0, 1, 2 + hash2(x, 6, 323) * 5, hash2(x, 7, 323) > 0.5 ? c('#c8b8d0') : c('#5a5490'));
  floor.rect(0, 0, FLOOR_W, 1, c('#d8d0f0'));
  return { sky: sky(['#0e1540', '#1c2a68', '#33489a', '#5f74c4', '#b0a8d8']), far, mid, floor, top: '#0e1540', bottom: '#3a2c56' };
}

// ------------------------------------------------------ 13. Paper garden

export function paperGarden(): StageArt {
  const ink = c('#38305f');
  const red = c('#e8432e');
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  // A sun stamped on the sky
  disc(far, 128, 56, 34, red, (dx, dy, d) => (d > 32 && hash2(Math.floor(dx) + 50, Math.floor(dy) + 50, 330) > 0.5 ? null : hash2(Math.floor(dx / 2) + 50, Math.floor(dy) + 50, 331) > 0.96 ? c('#ffb8a0') : red));
  // Mountains of one stroke: dark above and lost in the mist below
  for (const [seed, base, height, tone] of [[332, 128, 88, 0.42], [333, 140, 58, 0.66]] as Array<[number, number, number, number]>) {
    for (let x = 0; x < STAGE_W; x++) {
      const p = x / 74 + seed;
      const peak = Math.pow(Math.abs(Math.sin(p) * 0.7 + Math.sin(p * 2.3) * 0.35), 1.3) * height + noise1(x / 5, seed) * 5;
      for (let y = 0; y < peak; y++) {
        const v = 1 - y / peak; // 0 the ridge
        const dry = hash2(Math.floor(x / 2), y, seed) * 0.3;
        if (v + dry > 0.96) continue;
        const k = Math.min(1, v * 1.5 + dry);
        far.set(x, Math.round(base - y), mix(mix(ink, c('#fff6e6'), 1 - tone), c('#fbeedd'), k));
      }
    }
  }
  // Cranes of folded paper
  for (const [x, y, s] of [[262, 38, 1], [292, 52, 0.7], [330, 30, 0.8], [430, 60, 1.1]]) {
    for (let k = 0; k < 15 * s; k++) {
      const v = k / (15 * s);
      far.rect(x - k, y - k * 0.8 + 2, 2, 5 * (1 - v) + 1, c('#ffffff'));
      far.rect(x + k * 0.6, y - k, 2, 6 * (1 - v) + 1, c('#e0d4e4'));
    }
    far.rect(x + 2, y + 1, 9 * s, 2, c('#ffffff'));
    far.rect(x + 9 * s, y - 2, 3, 3, red);
  }
  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  // Long papers that hang from a beam, with half a poem each
  const beam = (x0: number, x1: number) => {
    mid.rect(x0, 22, x1 - x0, 7, c('#c0382c'));
    mid.rect(x0, 22, x1 - x0, 2, c('#ff7a5c'));
    mid.rect(x0, 28, x1 - x0, 1, c('#7a1c28'));
    for (const x of [x0 + 5, x1 - 11]) {
      mid.rect(x, 29, 7, 119, c('#b03028'));
      mid.rect(x, 29, 2, 119, c('#7a1c28'));
      mid.rect(x + 5, 29, 1, 119, c('#f0604a'));
      mid.rect(x - 2, 138, 11, 10, c('#4a4468'));
    }
    mid.rect(x0 - 8, 17, x1 - x0 + 16, 5, ink);
    mid.rect(x0 - 8, 17, x1 - x0 + 16, 1, c('#8f86c0'));
  };
  const scroll = (x: number, h: number, seed: number) => {
    const w = 25;
    for (let y = 0; y < h; y++) {
      const sway = Math.round(Math.sin(y * 0.05 + seed) * 2 * (y / h));
      for (let k = 0; k < w; k++) {
        let col = k < 2 || k > w - 3 ? c('#e0cfae') : (k + y) % 31 < 1 ? c('#f2e4cc') : c('#fffaf0');
        const inRow = y % 15;
        const row = Math.floor(y / 15);
        if (k > 6 && k < 18 && inRow > 2 && inRow < 13 && row > 0 && y < h - 12) {
          const g = Math.floor(hash2(row, seed, 335) * 4);
          const [dx, dy] = [k - 12, inRow - 7.5];
          if (Math.abs(dy + 4) < 1 || Math.abs(dx - g + 1.5) < 1 || (g % 2 && Math.abs(dy - 3) < 1) || (g > 1 && Math.abs(dx + dy) < 1) || (g === 0 && Math.abs(dx - dy) < 1)) col = ink;
        }
        if (k > 13 && k < 21 && y > h - 13 && y < h - 5) col = red;
        mid.set(x + k + sway, 29 + y, col);
      }
    }
    mid.rect(x - 2 + Math.round(Math.sin(h * 0.05 + seed) * 2), 29 + h, w + 4, 4, c('#c99a4e'));
  };
  scroll(176, 74, 1);
  scroll(214, 92, 2);
  scroll(252, 66, 3);
  scroll(290, 84, 5);
  beam(158, 334);
  // A tree with leaves of paper, half white and half vermilion
  const tree = (x: number, seed: number, flip: number) => {
    for (let k = 0; k < 92; k++) {
      const v = k / 92;
      const cx = x + flip * (Math.sin(v * 3) * 14 + v * 10);
      const w = 7 * (1 - v * 0.7);
      mid.rect(cx - w, 147 - k, w * 2, 1, c('#2a2445'));
      mid.rect(cx + w * 0.3, 147 - k, 1.6, 1, c('#6d63a8'));
    }
    const at = (dx: number, dy: number, r: number, cols: [string, string, string], n: number) => leaves(mid, x + flip * dx, dy, r, [c(cols[0]), c(cols[1]), c(cols[2])], seed + n);
    at(-14, 66, 24, ['#c9b8b0', '#f4e8dc', '#ffffff'], 1);
    at(34, 58, 26, ['#b02a28', '#e8432e', '#ff8a6a'], 2);
    at(10, 40, 27, ['#c9b8b0', '#fff2e6', '#ffffff'], 3);
  };
  tree(62, 340, 1);
  tree(462, 350, -1);
  // Stone lanterns and bamboo
  for (const x of [128, 376]) {
    mid.rect(x - 4, 112, 8, 36, c('#8a84a8'));
    mid.rect(x - 11, 94, 22, 18, c('#a8a2c4'));
    mid.rect(x - 6, 97, 12, 12, c('#ffe0a0'));
    mid.rect(x - 1, 97, 2, 12, c('#a8a2c4'));
    for (let k = 0; k < 8; k++) mid.rect(x - 15 + k, 93 - k, 30 - k * 2, 1, k === 7 ? c('#d8d2ec') : c('#6a648c'));
    mid.rect(x - 10, 142, 20, 6, c('#6a648c'));
  }
  for (const [x, h] of [[16, 118], [26, 96], [404, 104], [414, 126], [500, 110]]) {
    for (let y = 0; y < h; y++) mid.rect(x, 147 - y, 4, 1, y % 19 < 2 ? c('#3c6a4c') : c('#6fa86a'));
    mid.rect(x + 3, 147 - h, 1, h, c('#b8dc90'));
    for (let k = 1; k < 5; k++) for (let n = 0; n < 11; n++) mid.rect(x + 3 + (k % 2 ? n : -n), 147 - h + k * 17 - 4 + n * 0.5, 1, 2, c('#4f8a58'));
  }
  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  // Raked sand, with waves around the stones
  for (let y = 0; y < FLOOR_H; y++) {
    for (let x = 0; x < FLOOR_W; x++) {
      let wave = y * 1.4 + Math.sin(x * 0.05) * 1.6;
      for (const [cx, cy] of [[90, 20], [300, 26], [470, 16]]) {
        const d = Math.hypot((x - cx) * 0.5, (y - cy) * 1.5);
        if (d < 24) wave = d;
      }
      const k = ((wave % 5) + 5) % 5;
      floor.set(x, y, k < 1.2 ? c('#c4b4b8') : k < 2.2 ? c('#ffffff') : hash2(x, y, 341) > 0.95 ? c('#d8c8c4') : c('#f4e8dc'));
    }
  }
  for (const [cx, cy, r] of [[90, 20, 7], [300, 26, 9], [470, 16, 6]]) disc(floor, cx, cy, r, ink, (dx, dy, d) => (Math.abs(dy) > r * 0.6 ? null : d > r - 1.4 ? ink : dx + dy < -2 ? c('#b0a8d0') : c('#7a72a4')));
  floor.rect(0, 0, FLOOR_W, 1, c('#ffffff'));
  floor.rect(0, 1, FLOOR_W, 2, c('#c0382c'));
  return { sky: sky(['#f4c8b0', '#f8d8c0', '#fbe4d0', '#fdeedd', '#fff6ea']), far, mid, floor, top: '#f4c8b0', bottom: '#c4b4b8' };
}

// ------------------------------------------------------ 14. Elder forest

/** A tree older than flowers: a bare trunk and a crown like an umbrella. */
function umbrellaTree(pc: PixelCanvas, x: number, base: number, h: number, wide: number, cols: { bark: string; barkL: string; dark: string; body: string; lit: string }, seed: number): void {
  const [bark, barkL, dark, body, lit] = [cols.bark, cols.barkL, cols.dark, cols.body, cols.lit].map((k) => c(k));
  const w = Math.max(2, wide * 0.09);
  for (let y = 0; y < h; y++) {
    const half = w * (1 + Math.pow(1 - y / h, 6) * 1.1) * (1 - (y / h) * 0.3);
    pc.rect(x - half, base - y, half * 2, 1, (y + seed) % 6 < 1 ? c('#1f1520') : bark);
    pc.rect(x + half * 0.35, base - y, Math.max(1, half * 0.35), 1, barkL);
  }
  // Floors of branches that turn up at the end
  for (let k = 0; k < 5; k++) {
    const y = base - h + 13 - k * 5.5;
    const r = wide * (1 - k * 0.17) * (0.9 + hash2(k, seed, 351) * 0.16);
    for (let i = -Math.round(r); i <= r; i++) {
      const t = Math.abs(i) / r;
      const up = Math.pow(t, 2.2) * 9;
      const thick = 6.5 * Math.pow(1 - t, 0.5) + 1.4 + hash2(i + 90, k + seed, 352) * 2;
      pc.rect(x + i, y - up - thick * 0.5, 1, thick, t > 0.9 ? body : dark);
      pc.rect(x + i, y - up - thick * 0.5, 1, Math.max(1, thick * 0.42), hash2(i + 40, k, 353) > 0.35 ? (i > -r * 0.2 ? lit : body) : body);
    }
  }
}

export function elderForest(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  // A volcano with snow, on fire with the last light
  for (let x = -120; x <= 120; x++) {
    const h = 96 * Math.pow(1 - Math.abs(x) / 121, 1.25) + noise1((x + 200) / 6, 354) * 3;
    const flat = Math.min(h, 84);
    for (let y = 0; y < flat; y++) {
      const v = y / 84;
      const jag = noise1((x + 200) / 3 + y * 0.12, 355);
      const snow = v > 0.56 + (jag - 0.5) * 0.36;
      far.set(300 + x, 128 - y, snow ? (x > -4 + jag * 14 ? c('#ffd9b0') : c('#b89ac4')) : x > jag * 20 - 6 ? c('#b0607a') : c('#6a3f72'));
    }
  }
  for (let i = 0; i < 5; i++) cloud(far, 300 - i * 15 - 5, 40 - i * 7, 12 + i * 4, c('#ffe0c0', 230), c('#d08aa0', 230), i + 60);
  range(far, 134, 34, 90, 356, c('#8a4a70'), c('#5c3360'));
  for (let i = 0; i < 17; i++) umbrellaTree(far, i * 31 + hash2(i, 1, 357) * 14, 147, 34 + hash2(i, 2, 357) * 20, 11 + hash2(i, 3, 357) * 5, { bark: '#4a2a4c', barkL: '#7a4660', dark: '#3a2a50', body: '#543a5e', lit: '#a0607a' }, i);

  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  const near = { bark: '#5a3a30', barkL: '#c07a4a', dark: '#1c3a34', body: '#2f6a48', lit: '#a8c858' };
  umbrellaTree(mid, 44, 147, 116, 46, near, 1);
  umbrellaTree(mid, 122, 147, 84, 30, near, 2);
  umbrellaTree(mid, 396, 147, 92, 34, near, 3);
  umbrellaTree(mid, 474, 147, 124, 50, near, 4);
  // Somebody has been sitting here for so long that he is a hill
  for (let x = -62; x <= 62; x++) {
    const t = Math.abs(x) / 62;
    const h = Math.sqrt(1 - t * t) * 50 + noise1((x + 90) / 5, 358) * 4;
    for (let y = 0; y < h; y++) {
      const moss = y > h - 5 - hash2(x + 70, 1, 359) * 6;
      mid.set(256 + x, 147 - y, moss ? (y > h - 3 ? c('#a8d25a') : c('#4f8a3c')) : (x * 2 + y * 3 + 600) % 29 < 2 ? c('#3a3448') : x > 12 ? c('#8f8494') : x > -20 ? c('#70667c') : c('#544c66'));
    }
  }
  // His face: two closed eyes and a beard
  mid.rect(236, 116, 13, 3, c('#2a2436'));
  mid.rect(264, 116, 13, 3, c('#2a2436'));
  mid.rect(234, 111, 17, 3, c('#4f8a3c'));
  mid.rect(262, 111, 17, 3, c('#4f8a3c'));
  mid.rect(252, 116, 9, 13, c('#8f8494'));
  mid.rect(258, 116, 3, 13, c('#b8a8b0'));
  for (let x = -20; x <= 20; x++) mid.rect(256 + x, 130, 1, 11 + (20 - Math.abs(x)) * 0.35 + hash2(x + 30, 2, 360) * 4, x % 3 ? c('#4f8a3c') : c('#7fb04a'));
  // Birds asleep on him, and flowers red as bells
  for (const [x, y] of [[228, 104], [290, 107], [257, 93]]) {
    disc(mid, x, y, 3, c('#ffe0b0'));
    mid.rect(x + 2, y - 3, 3, 2, c('#ff9a3c'));
    mid.rect(x - 6, y, 4, 2, c('#c0785a'));
  }
  for (let i = 0; i < 46; i++) {
    const x = hash2(i, 1, 361) * STAGE_W;
    const y = 122 + hash2(i, 2, 361) * 20;
    mid.rect(x, y, 1, 148 - y, c('#2f6a48'));
    mid.rect(x - 1, y, 3, 4, c(i % 4 ? '#e8354a' : '#ffb347'));
    mid.rect(x - 1, y + 4, 3, 1, c('#ff9aa0'));
  }
  grass(mid, 148, 13, 362, c('#a8c858'), c('#24503c'));

  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  for (let y = 0; y < FLOOR_H; y++) {
    for (let x = 0; x < FLOOR_W; x++) {
      const n = noise1(x / 11 + y / 4, 363) * 0.55 + hash2(x, y, 364) * 0.45;
      const root = Math.abs(y - 16 - Math.sin(x * 0.03) * 7 - noise1(x / 9, 365) * 4) < 1.7 || Math.abs(y - 28 - Math.sin(x * 0.021 + 2) * 6) < 1.5;
      floor.set(x, y, root ? (hash2(x, 3, 366) > 0.5 ? c('#a0683c') : c('#7a4c30')) : y < 5 + noise1(x / 6, 367) * 5 ? (n > 0.55 ? c('#8fb84c') : c('#4f8040')) : n > 0.78 ? c('#8a5a3c') : n > 0.4 ? c('#63403a') : c('#523438'));
      if (hash2(x >> 1, y >> 1, 368) > 0.985) floor.set(x, y, c('#ffb347'));
    }
  }
  floor.rect(0, 0, FLOOR_W, 1, c('#d8e88a'));
  return { sky: sky(['#3a2a6a', '#7a3f86', '#c85a7a', '#f4905c', '#ffd08a']), far, mid, floor, top: '#3a2a6a', bottom: '#523438' };
}

// ----------------------------------------------------- 15. Crown of noon

export function crownOfNoon(): StageArt {
  const gold = c('#ffc93f');
  const [white, cream, rose, roseD, sand] = ['#ffffff', '#fff4dc', '#ffb0be', '#e87a94', '#f0c890'].map((k) => c(k));
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  // One sun in the middle of everything, with its rays like a clock
  disc(far, 256, 66, 150, white, (dx, dy, d) => {
    if (d < 34) return white;
    if (d < 38) return c('#fff0a0');
    if (d < 42) return gold;
    const a = Math.atan2(dy, dx);
    const k = Math.abs((((a / TAU) * 24 + 48) % 1) - 0.5) * 2;
    const long = Math.floor((a / TAU) * 24 + 48.5) % 2 ? 150 : 92;
    if (d > long) return null;
    return k > 0.62 + (d / long) * 0.3 && (Math.floor(dx) + Math.floor(dy) * 2 + 900) % 5 > (d / long) * 3 ? c('#fff8d0') : null;
  });
  for (let i = 0; i < 17; i++) cloud(far, i * 32 + hash2(i, 1, 370) * 14, 148, 28 + hash2(i, 2, 370) * 22, white, c('#ffd6cc'), i + 80);
  for (const [x, y, s] of [[70, 58, 22], [452, 44, 26], [150, 96, 18], [380, 98, 20]]) cloud(far, x, y, s, white, c('#ffdcd4'), x);

  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  // Arches as thin as light, one inside the other
  const arch = (cx: number, half: number, top: number, w: number) => {
    for (let y = top; y < 148; y++) {
      const spring = top + half;
      for (let x = -half - w; x <= half + w; x++) {
        const d = y < spring ? Math.hypot(x, spring - y) : Math.abs(x);
        if (d < half || d > half + w) continue;
        const e = (d - half) / w;
        const lines = y < spring ? Math.floor((Math.atan2(spring - y, x) / Math.PI) * 18) % 2 : Math.floor((y - spring) / 13) % 2;
        mid.set(cx + x, y, e < 0.16 || e > 0.84 ? gold : x > 0 ? (lines ? cream : white) : lines ? rose : c('#ffd4d8'));
      }
    }
    // A small sun on the top stone
    disc(mid, cx, top - 4, 8, gold, (dx, dy, d) => (d < 3 ? white : d < 5.4 ? gold : Math.cos(Math.atan2(dy, dx) * 8) > 0.2 ? c('#ff9a5c') : null));
  };
  arch(256, 66, 22, 13);
  arch(110, 36, 60, 9);
  arch(402, 36, 60, 9);
  arch(12, 28, 78, 8);
  arch(500, 28, 78, 8);
  // Stairs that go up to nowhere, behind the big one
  for (let k = 0; k < 8; k++) {
    const w = 62 - k * 6;
    mid.rect(256 - w, 142 - k * 6, w * 2, 6, k % 2 ? cream : white);
    mid.rect(256 - w, 142 - k * 6, w * 2, 1, gold);
    mid.rect(256 - w, 147 - k * 6, w, 1, rose);
  }
  // A throne with no shadow
  mid.rect(240, 62, 32, 38, cream);
  mid.rect(240, 62, 8, 38, rose);
  mid.rect(238, 60, 36, 3, gold);
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    for (let r = 17; r < (i % 2 ? 26 : 33); r++) mid.rect(256 + Math.cos(a) * r, 64 + Math.sin(a) * r, 2, 2, i % 2 ? c('#ff9ab0') : gold);
  }
  disc(mid, 256, 78, 7, gold, (_x, _y, d) => (d < 3.4 ? white : gold));
  // Sundials that all say the same hour
  for (const x of [176, 336]) {
    mid.rect(x - 5, 116, 10, 32, cream);
    mid.rect(x - 5, 116, 3, 32, rose);
    for (let k = -17; k <= 17; k++) mid.rect(x + k, 112 - Math.sqrt(1 - (k / 18) ** 2) * 4, 1, 6, Math.abs(k) % 6 < 1 ? roseD : white);
    for (let k = 0; k < 12; k++) mid.rect(x - 1, 109 - k, 2 + (k < 6 ? 1 : 0), 1, gold);
    mid.rect(x - 10, 143, 20, 5, sand);
  }
  // Mirrors of water between the arches, with flowers that never close
  for (let i = 0; i < 34; i++) {
    const x = hash2(i, 1, 371) * STAGE_W;
    if (Math.abs(x - 256) < 60) continue;
    const y = 128 + hash2(i, 2, 371) * 14;
    mid.rect(x, y, 1, 148 - y, c('#8fc08a'));
    disc(mid, x, y, 3, rose, (dx, dy, d) => (d < 1.2 ? gold : (Math.floor(dx) + Math.floor(dy) + 40) % 2 ? white : i % 2 ? rose : c('#ffd070')));
  }
  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  tiles(floor, 3, { a: '#fff6e4', b: '#ffe4da', line: '#f0b8a8', lit: '#ffffff' }, 30, 372);
  // Rays inlaid in gold, from the middle to the edges
  for (let y = 3; y < FLOOR_H; y++) for (let k = -9; k <= 9; k++) floor.rect(280 + k * (18 + y * 1.9), y, 1 + (y > 18 ? 1 : 0), 1, gold);
  floor.rect(0, 0, FLOOR_W, 1, white);
  floor.rect(0, 1, FLOOR_W, 2, gold);
  return { sky: sky(['#7ec8f4', '#a8dcf8', '#d0ecf8', '#ffecd8', '#ffd4cc']), far, mid, floor, top: '#7ec8f4', bottom: '#f0b8a8' };
}
