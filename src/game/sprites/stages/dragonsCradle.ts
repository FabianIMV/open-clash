// ============================================================================
// W-18, Dragon's Cradle: a nest as big as a town, inside a volcano that sleeps.
// The ribs of older dragons hold what is left of the roof, the shell of the
// last egg is still in the middle, and the rock keeps its warmth.
// ============================================================================

import { hash2, mix, PixelCanvas, type RGBA } from '../pixels';
import { c, disc, FLOOR_H, FLOOR_W, noise1, sky, STAGE_H, STAGE_W, TAU, type StageArt } from '../stageKit';

const [NIGHT, DEEP, STONE, LILAC] = ['#160b1e', '#241230', '#3a1e44', '#5c3458'].map((k) => c(k));
const [CORAL, AMBER, GLOW] = ['#e8553c', '#ff9a4a', '#ffe0a0'].map((k) => c(k));
const [BONE, BONE_L, BONE_D, BONE_N] = ['#c4a892', '#f0dcc0', '#7e6070', '#4a3450'].map((k) => c(k));

/** Rock that comes in from an edge: `h` tall at each column, with light where it looks at the lava. */
function crags(pc: PixelCanvas, y0: number, dir: 1 | -1, height: (x: number) => number, seed: number, tones: [RGBA, RGBA, RGBA]): void {
  for (let x = 0; x < pc.w; x++) {
    const h = Math.round(height(x));
    const slope = height(x + 3) - height(x - 3);
    for (let y = 0; y < h; y++) {
      const deep = h - y;
      // Columns of basalt, each one with a lit side
      const col = Math.floor((x + noise1(y / 30, seed) * 6) / 7);
      const u = (x + noise1(y / 30, seed) * 6) / 7 - col;
      const rim = deep < 2 + hash2(col, 1, seed) * 3;
      const lit = slope * dir > 0.4 ? u < 0.3 : u > 0.72;
      pc.set(x, y0 + dir * y, rim ? tones[2] : u < 0.12 ? NIGHT : lit && deep < 26 + hash2(col, 2, seed) * 22 ? tones[1] : tones[0]);
    }
  }
}

/** A rib: a curve of bone from the floor up to where it broke. `lean` is how far it goes to the side. */
function rib(pc: PixelCanvas, x: number, tall: number, lean: number, thick: number, seed: number, tones: [RGBA, RGBA, RGBA, RGBA]): void {
  const [light, body, shade, line] = tones;
  const side = lean > 0 ? 1 : -1;
  for (let y = 0; y < tall; y++) {
    const v = y / tall;
    // It opens first and closes above, as a chest does
    const cx = x - side * Math.sin(v * 2.1) * thick * 1.7 + lean * v * v;
    const w = thick * (1 - v * 0.62) + (v < 0.08 ? (0.08 - v) * 40 : 0);
    if (v > 0.985 - hash2(Math.floor(y), seed, 401) * 0.02) continue;
    const x0 = Math.round(cx - w / 2);
    const x1 = Math.round(cx + w / 2);
    for (let px = x0; px <= x1; px++) {
      const u = (px - x0) / Math.max(1, x1 - x0);
      const l = side > 0 ? u : 1 - u; // The light comes from the middle of the arena
      const groove = Math.abs(l - 0.42 - Math.sin(y * 0.05 + seed) * 0.08) < 0.07 && y % 23 > 4;
      pc.set(px, 147 - y, l < 0.1 || (y + seed * 7) % 37 === 0 ? line : groove ? shade : l > 0.74 ? light : l > 0.36 ? body : shade);
    }
  }
}

const FRECKLES = [[-30, 8, 6], [-14, 22, 4], [2, 12, 6.5], [27, 14, 7], [18, 30, 4], [-35, 24, 3.5], [36, -4, 3], [-4, 32, 3], [-25, -10, 3]];

/** The big egg, open: half of it still stands, with its light inside. */
function greatShell(pc: PixelCanvas, cx: number, base: number, rx: number, ry: number): void {
  const edge = (dx: number) => {
    // Broken in teeth, higher behind and on the left
    const k = (dx / rx + 1) * 5.2;
    const i = Math.floor(k);
    const f = k - i;
    const p = (n: number) => [0.98, 0.72, 0.86, 0.42, 0.6, 0.3, 0.54, 0.36, 0.66, 0.5, 0.78, 0.7, 0.7][n];
    return p(i) + (p(i + 1) - p(i)) * f;
  };
  for (let y = -ry; y < ry * 0.62; y++) {
    for (let x = -rx; x <= rx; x++) {
      const d = Math.hypot(x / rx, y / ry);
      if (d > 1) continue;
      const up = -y / ry; // 1 the top
      const front = up < edge(x) - 0.42;
      const back = up < edge(-x) + 0.02;
      if (!front && !back) continue;
      let k: RGBA;
      if (front) {
        // Freckles as big as a door
        const spot = FRECKLES.some(([fx, fy, r]) => Math.hypot((x - fx) * 0.9, y - fy) < r);
        const l = x / rx + up * 0.5;
        k = d > 0.955 ? c('#6a4a5c') : up > edge(x) - 0.47 ? BONE_L : spot ? (l > 0 ? c('#b07a6c') : c('#8a5a62')) : l > 0.42 ? c('#f0d8bc') : l > -0.12 ? c('#d4b49c') : l > -0.55 ? c('#a98688') : c('#7c5c70');
        // Two cracks that go down from the edge
        if (Math.abs(x - 13 - Math.sin(y * 0.3) * 3) < 0.9 && up > -0.3) k = AMBER;
        if (Math.abs(x + 21 + Math.sin(y * 0.4) * 2.5) < 0.8 && up > -0.05) k = c('#6a4a5c');
      } else {
        // Inside there is still light
        const g = Math.hypot(x / rx, (y - 4) / (ry * 0.9));
        k = d > 0.955 ? c('#8a5a62') : g < 0.26 ? c('#ffc880') : g < 0.46 ? c('#f0965a') : g < 0.7 ? c('#c8604c') : c('#8e4250');
      }
      // Far enough to lose some of its color
      pc.set(cx + x, base - Math.round(ry * 0.62) + y, mix(k, c('#4a2a4c'), front ? 0.3 : 0.2));
    }
  }
}

/** A river of lava, slow, that comes down a slope. */
function river(pc: PixelCanvas, pts: Array<[number, number, number]>, seed: number): void {
  for (let i = 0; i + 1 < pts.length; i++) {
    const [[x0, y0, w0], [x1, y1, w1]] = [pts[i], pts[i + 1]];
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let k = 0; k <= n; k++) {
      const v = k / n;
      const w = w0 + (w1 - w0) * v + Math.sin(k * 0.4 + seed) * 0.5;
      const [x, y] = [x0 + (x1 - x0) * v + Math.sin(k * 0.21 + seed) * 1.6, y0 + (y1 - y0) * v];
      pc.rect(x - w / 2 - 1, y, w + 2, 1, c('#8a2438'));
      pc.rect(x - w / 2, y, w, 1, CORAL);
      if (w > 2) pc.rect(x - w / 4, y, w / 2, 1, (k + seed) % 11 < 8 ? AMBER : CORAL);
      if (w > 4 && (k + seed) % 13 < 5) pc.rect(x - 1, y, 2, 1, GLOW);
    }
  }
}

export function dragonsCradle(): StageArt {
  const far = new PixelCanvas(STAGE_W, STAGE_H);
  // The mouth of the crater: a ring of sky, with ash lit from below and some stars
  disc(far, 256, 30, 118, NIGHT, (dx, dy) => {
    const a = Math.atan2(dy * 2.1, dx);
    const e = Math.hypot(dx / 112, dy / 44) + (noise1(((a / TAU) * 40 + 40) % 40, 405) - 0.5) * 0.17;
    if (e > 1) return null;
    if (e > 0.94) return c('#8a4a5c');
    if (e > 0.88) return LILAC;
    const smoke = noise1(dx / 24 + dy / 11 + 50, 406) * 0.6 + noise1(dx / 9 - dy / 7 + 90, 407) * 0.4 + dy / 120;
    if (smoke > 0.74) return c('#c06a68');
    if (smoke > 0.6) return c('#8a4668');
    if (hash2(Math.floor(dx) + 200, Math.floor(dy) + 200, 408) > 0.985) return hash2(Math.floor(dx) + 200, 3, 409) > 0.6 ? c('#ffffff') : c('#a8a0e0');
    return dy + noise1(dx / 13 + 30, 411) * 26 > 22 ? c('#4a3672') : c('#322a62');
  });
  // The inside of the cone, that closes around it: rings of rock and furrows that go to the sky
  for (let y = 0; y < 100; y++) {
    for (let x = 0; x < STAGE_W; x++) {
      if (far.alpha(x, y) > 0) continue;
      const [dx, dy] = [x - 256, (y - 30) * 2.4];
      const a = Math.atan2(dy, dx) / TAU + 1;
      const e = Math.hypot(dx, dy) / 26 + noise1(a * 90, 412) * 1.1;
      const ray = noise1(a * 230, 413);
      const step = e - Math.floor(e);
      if (step < 0.16) far.set(x, y, c('#4a2a4c'));
      else if (ray > 0.66) far.set(x, y, c('#2a1534'));
      else if (step > 0.8) far.set(x, y, c('#1a0d22'));
    }
  }
  // The walls of the crater, one ring behind another, each one warmer below
  const wall = (y0: number, amp: number, scale: number, seed: number, tones: [RGBA, RGBA, RGBA]) =>
    crags(far, 147, -1, (x) => {
      const t = Math.abs(x - 256) / 256;
      return y0 + Math.pow(t, 1.5) * amp + noise1(x / scale, seed) * 13 + noise1(x / 6, seed + 1) * 4;
    }, seed, tones);
  wall(48, 110, 34, 410, [c('#3c2048'), c('#55305a'), c('#8a4a62')]);
  // Light that comes from the lake below
  for (let y = 90; y < 148; y++) {
    const k = (y - 90) / 58;
    for (let x = 0; x < STAGE_W; x++) {
      if ((x + y * 2) % 4 < 1 + k * 2.4 && far.alpha(x, y) > 0) far.set(x, y, mix(far.get(x, y), c('#d0503e'), 0.16 + k * 0.42));
    }
  }
  // The lake, far below: it hardly moves
  for (let y = 112; y < 148; y++) {
    const w = 86 + (y - 112) * 3.4;
    for (let x = Math.round(256 - w); x < 256 + w; x++) {
      const n = noise1(x / 15 + (y >> 1) * 3.1, 414) * 0.6 + noise1(x / 5 + (y >> 1), 415) * 0.4;
      const shore = Math.abs(x - 256) > w - 5 - noise1(y / 3, 416) * 6;
      far.set(x, y, shore ? c('#4a1c3a') : n > 0.7 ? c('#f08a5a') : n > 0.52 ? c('#c04a40') : n > 0.3 ? c('#963444') : c('#6a2444'));
    }
  }
  river(far, [[92, 76, 2], [100, 96, 3], [90, 112, 5], [112, 132, 7], [150, 147, 12]], 3);
  river(far, [[424, 70, 2], [414, 92, 3], [430, 114, 5], [404, 134, 8], [372, 147, 13]], 8);
  river(far, [[186, 104, 1], [192, 120, 3], [204, 140, 6]], 5);
  // Older bones, small with the distance
  const dim: [RGBA, RGBA, RGBA, RGBA] = [c('#b08088'), c('#8a5c74'), c('#643e60'), c('#432850')];
  for (const [x, tall, lean] of [[150, 62, 34], [176, 74, 36], [204, 66, 26], [362, 62, -34], [336, 74, -36], [308, 66, -26]]) rib(far, x, tall, lean, 6, x, dim);

  const mid = new PixelCanvas(STAGE_W, STAGE_H);
  // The nest: trunks of stone trees and long bones, one over another, low in the middle
  const heap = (x: number) => 11 + Math.pow(Math.abs(x - 256) / 256, 1.7) * 40 + noise1(x / 19, 420) * 7;
  for (let i = 0; i < 150; i++) {
    const x = hash2(i, 1, 421) * STAGE_W;
    const top = heap(x);
    const y = 148 - hash2(i, 2, 421) * top;
    const long = 15 + hash2(i, 3, 421) * 24;
    const lean = (hash2(i, 4, 421) - 0.5) * 0.7 + (x < 256 ? 0.16 : -0.16);
    const bone = i % 6 === 0;
    const w = 3 + Math.floor(hash2(i, 5, 421) * 3);
    for (let k = 0; k < long; k++) {
      const [px, py] = [Math.round(x + k - long / 2), Math.round(y + (k - long / 2) * lean)];
      const knob = bone && (k < 3 || k > long - 4) ? 1 : 0;
      mid.rect(px, py - knob, 1, w + knob * 2, bone ? BONE_D : DEEP);
      mid.rect(px, py - knob, 1, 1 + knob, bone ? BONE_L : LILAC);
      if (w > 3) mid.rect(px, py + 1, 1, 1, bone ? BONE : STONE);
      mid.rect(px, py + w + knob, 1, 1, NIGHT);
    }
  }
  // Coals that nobody let go out
  for (let i = 0; i < 40; i++) {
    const x = hash2(i, 1, 423) * STAGE_W;
    const y = 146 - hash2(i, 2, 423) * heap(x) * 0.7;
    mid.rect(x, y, 3, 2, CORAL);
    mid.rect(x + 1, y, 1, 1, GLOW);
  }
  greatShell(mid, 256, 147, 46, 62);
  // Twigs in front of the shell
  for (let i = 0; i < 26; i++) {
    const x = 196 + i * 4.8 + hash2(i, 1, 424) * 4;
    const h = 4 + hash2(i, 2, 424) * 8;
    for (let k = 0; k < 13; k++) {
      mid.rect(x + k, 146 - h + k * (hash2(i, 3, 424) - 0.4) * 0.9, 1, 3, i % 5 ? DEEP : BONE_D);
      mid.rect(x + k, 146 - h + k * (hash2(i, 3, 424) - 0.4) * 0.9, 1, 1, i % 5 ? LILAC : BONE_L);
    }
  }
  // The ribs that make the arch, three on each side
  const near: [RGBA, RGBA, RGBA, RGBA] = [BONE_L, BONE, BONE_D, BONE_N];
  for (const [x, tall, lean, thick] of [[18, 150, 60, 17], [66, 134, 50, 14], [112, 108, 40, 11]]) {
    rib(mid, x, tall, lean, thick, x, near);
    rib(mid, STAGE_W - x, tall - 4, -lean, thick, x + 5, near);
  }
  // Moss of the hot springs, and their steam
  for (const [x, w] of [[158, 26], [360, 30]]) {
    for (let k = -w; k <= w; k++) {
      const h = Math.sqrt(1 - (k / w) ** 2) * 7;
      mid.rect(x + k, 147 - h, 1, h + 1, STONE);
      mid.rect(x + k, 147 - h, 1, 2, Math.abs(k) < w * 0.62 ? c('#8ff0d8') : k > 0 ? c('#c06a68') : LILAC);
      if (Math.abs(k) < w * 0.62) mid.rect(x + k, 149 - h, 1, 2, c('#3f9aa8'));
    }
  }

  const floor = new PixelCanvas(FLOOR_W, FLOOR_H);
  const [warm, stone, dusk, seam] = ['#6e4660', '#5a3854', '#4a2c4a', '#2a162e'].map((k) => c(k));
  for (let y = 0; y < FLOOR_H; y++) {
    for (let x = 0; x < FLOOR_W; x++) {
      const n = noise1(x / 21 + y / 5, 430) * 0.6 + hash2(x >> 1, y, 431) * 0.4;
      floor.set(x, y, n > 0.72 ? warm : n > 0.36 ? stone : dusk);
      // Ash, that the wind left in long strips
      if (noise1(x / 34 + 9, 432 + (y >> 2)) > 0.74 && hash2(x, y, 433) > 0.36) floor.set(x, y, c('#957488'));
    }
  }
  // Three claws went over this rock when it was soft
  for (const [x0, y0, long, dir] of [[96, 9, 74, 1], [318, 14, 92, -1], [470, 7, 58, 1]]) {
    for (let g = 0; g < 3; g++) {
      for (let k = 0; k < long; k++) {
        const v = k / long;
        const w = Math.sin(v * Math.PI) * 2.4 + 0.4;
        const y = y0 + g * 6 + dir * Math.sin(v * 2.2) * 4;
        floor.rect(x0 + k + g * 5, y, 1, w, seam);
        floor.rect(x0 + k + g * 5, y + w, 1, 1, v > 0.2 && v < 0.75 && g === 1 ? CORAL : c('#8a5a70'));
      }
    }
  }
  // Bones and pieces of shell
  for (let i = 0; i < 15; i++) {
    const [x, y] = [hash2(i, 1, 435) * FLOOR_W, 5 + hash2(i, 2, 435) * 26];
    if (i % 3) {
      const r = 3 + hash2(i, 3, 435) * 4;
      for (let k = -r; k <= r; k++) {
        const h = Math.sqrt(1 - (k / r) ** 2) * r * 0.62 + (Math.round(k) % 2 ? 1 : 0);
        floor.rect(x + k, y - h, 1, h, k > 0 ? BONE_L : BONE);
        floor.rect(x + k, y, 1, 1, seam);
      }
    } else {
      const long = 13 + hash2(i, 4, 435) * 12;
      floor.rect(x, y + 3, long, 1, seam);
      floor.rect(x, y, long, 3, BONE_D);
      floor.rect(x, y, long, 1, BONE_L);
      for (const k of [-2, long - 1]) floor.rect(x + k, y - 1, 3, 5, BONE);
    }
  }
  floor.rect(0, 0, FLOOR_W, 1, c('#d08a7c'));
  floor.rect(0, 1, FLOOR_W, 1, c('#8a5a70'));
  return { sky: sky(['#160b1e', '#1e0f28', '#2a1534']), far, mid, floor, top: '#160b1e', bottom: '#2a162e' };
}
