// ============================================================================
// Projectiles, pillars, sparks and dust, painted pixel by pixel.
// ============================================================================

import { steps } from './art';
import { AtlasBuilder, type AtlasData } from './atlas';
import { BOSS_ART } from './bosses';
import { hash2, hex, mix, PixelCanvas, type RGBA } from './pixels';

export { steps } from './art';

type Brush = (x: number, y: number) => RGBA | null;

/** Paints a square of `w` x `h` around its middle. */
export function paint(w: number, h: number, brush: Brush): PixelCanvas {
  const pc = new PixelCanvas(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const c = brush(x - w / 2 + 0.5, y - h / 2 + 0.5);
      if (c) pc.set(x, y, c);
    }
  }
  return pc;
}

const W = hex('#ffffff');
const INK = hex('#15102a');
const TAU = Math.PI * 2;

export const FX_FRAMES: Record<string, number> = {
  pulse: 2,
  orb: 3,
  gear: 4,
  tide: 3,
  eclipse: 3,
  pillar: 3,
  well: 4,
  boomerang: 4,
  lava: 3,
  ice: 2,
  wave: 3,
  thunder: 3,
  shard: 3,
  mirror: 3,
  meteor: 3,
  prism: 3,
  shock: 3,
  ink: 4,
  blot: 3,
  thorn: 3,
  ray: 3,
  dawn: 3,
  aurora: 4,
  hit: 5,
  heavy: 5,
  counter: 5,
  block: 5,
  parry: 6,
  dust: 5,
  super: 6,
  aura: 6,
  ...Object.fromEntries(Object.values(BOSS_ART).flatMap((b) => Object.entries(b.shots).map(([name, art]) => [name, art.frames]))),
};

function star(size: number, n: number, points: number, colors: RGBA[], turn: number): PixelCanvas {
  const t = n / (FX_FRAMES.hit - 1);
  const out = size * (0.45 + t * 0.55);
  const hole = Math.max(0, (t - 0.35) * 1.5) * size * 0.8;
  return paint(size * 2 + 2, size * 2 + 2, (x, y) => {
    const d = Math.hypot(x, y);
    const a = Math.atan2(y, x) + turn;
    const k = Math.abs(((a / TAU) * points + 100) % 1 - 0.5) * 2; // 1 at a point
    const long = (Math.floor((a / TAU) * points + 100.5) % 2 === 0 ? 1 : 0.62) * out;
    const r = long * (0.22 + 0.78 * Math.pow(k, 1.7)) * (1 - t * 0.25);
    if (d > r || d < hole * (0.4 + 0.6 * k)) return null;
    return steps(d / r + t * 0.35, colors) ?? colors[colors.length - 1];
  });
}

export function buildFxAtlas(): AtlasData {
  const ab = new AtlasBuilder();
  // Whatever stands on the ground is anchored by its base
  const standing = ['tide', 'pillar', 'lava', 'dust', 'aura', 'ice', 'thunder', 'mirror', 'meteor', 'shock', 'blot', 'thorn', 'dawn'];
  const each = (name: string, brush: (n: number) => PixelCanvas) => {
    for (let n = 0; n < FX_FRAMES[name]; n++) {
      const pc = brush(n);
      ab.add(`${name}${n}`, pc, pc.w / 2, standing.includes(name) ? pc.h : pc.h / 2);
    }
  };
  const cyan = [W, hex('#c9fbff'), hex('#5ee7ff'), hex('#1ea7d8')];
  const gold = [W, hex('#fff6b8'), hex('#ffd83d'), hex('#ff9a1f')];
  const fire = [W, hex('#fff3a3'), hex('#ffb52e'), hex('#f2541b'), hex('#a11d1d')];
  const violet = [W, hex('#e7d4ff'), hex('#b07bff'), hex('#6b3fd1')];

  // Neon blade: a crescent that leaves a tail
  each('pulse', (n) =>
    paint(34, 18, (x, y) => {
      const d = Math.hypot(x - 6, y * 1.25);
      const e = Math.hypot(x - 0.5, y * 1.1);
      if (d < 9.5 && e > 7) return steps((9.5 - d) / 7, [cyan[2], cyan[1], W, W]);
      if (x < 9 && Math.abs(y) < 1.6 + (x + 17) * 0.06 && (Math.floor(x) + n * 2) % 5 < 3 && x > -16) return cyan[Math.abs(y) < 1 ? 1 : 3];
      return null;
    })
  );
  // A small sun
  each('orb', (n) =>
    paint(30, 30, (x, y) => {
      const d = Math.hypot(x, y);
      const a = Math.atan2(y, x) + n * 0.26;
      const ray = 9 + 5 * Math.pow(Math.abs(Math.cos(a * 4)), 6);
      if (d < 8.5) return steps(Math.hypot(x + 2, y + 2) / 11, gold);
      return d < ray ? gold[d < 11 ? 2 : 3] : null;
    })
  );
  each('gear', (n) =>
    paint(30, 30, (x, y) => {
      const d = Math.hypot(x, y);
      const a = Math.atan2(y, x) + n * (TAU / 32);
      const tooth = Math.cos(a * 8) > 0.05 ? 13.5 : 10;
      if (d > tooth) return null;
      if (d > tooth - 1.4) return INK;
      if (d < 3) return hex('#ff3d63');
      if (d < 4.4) return INK;
      if (d < 7.6 && Math.cos(a * 4) < 0.2) return hex('#2a1f63');
      return x + y < -4 ? violet[1] : x + y < 7 ? violet[2] : violet[3];
    })
  );
  // A wall of water that curls forward
  const sea = [hex('#f2fffb'), hex('#9ff5e6'), hex('#37cfc0'), hex('#138f9c'), hex('#0c5a78')];
  each('tide', (n) =>
    paint(48, 54, (x, y) => {
      const v = (27 - y) / 54; // 0 floor, 1 top
      const back = -18 + v * v * 20 + Math.sin(v * 9 + n * 2) * 1.4;
      const face = 8 + Math.sin(v * Math.PI) * -6 + Math.pow(v, 3) * 22;
      if (v > 0.97) return null;
      if (x > back && x < face) {
        const k = (x - back) / (face - back);
        if (k > 0.86 || v > 0.9) return sea[0];
        if ((Math.floor(y + n * 3 + x * 0.6) % 9 + 9) % 9 < 2) return sea[1];
        return k > 0.6 ? sea[2] : k > 0.28 ? sea[3] : sea[4];
      }
      // The crest falls over
      const cx = 15;
      const cy = -16;
      const d = Math.hypot(x - cx, (y - cy) * 1.1);
      if (d < 8.5 && d > 5 && x > 8) return sea[d > 7 ? 0 : 1];
      if (hash2(Math.floor(x / 2), Math.floor(y / 2), n + 3) > 0.93 && x > 6 && y > -22 && y < 6) return sea[0];
      return null;
    })
  );
  each('eclipse', (n) =>
    paint(52, 52, (x, y) => {
      const d = Math.hypot(x, y);
      const a = Math.atan2(y, x);
      const flare = 19 + Math.sin(a * 6 + n * 2.1) * 2.6 + Math.sin(a * 11 - n * 1.7) * 2;
      if (d < 13) return x + y < -11 && d > 10.5 ? hex('#4b2a7a') : hex('#120a24');
      if (d < 15) return W;
      if (d < 17.5) return gold[1];
      if (d < flare) return gold[2];
      return d < flare + 2.4 ? gold[3] : null;
    })
  );
  // Light from the sky
  each('pillar', (n) =>
    paint(34, 64, (x, y) => {
      const foot = Math.max(0, y - 25) * 0.55;
      const w = 10 + Math.sin(y * 0.35 + n * 2.1) * 1.6 + foot;
      const d = Math.abs(x) / w;
      if (d < 1) return steps(d, [W, W, gold[1], gold[2], gold[3]]);
      if (hash2(x + 40, Math.floor((y + n * 5) / 3), 7) > 0.92 && d < 1.7) return gold[1];
      return null;
    })
  );
  each('well', (n) =>
    paint(50, 50, (x, y) => {
      const d = Math.hypot(x, y);
      const a = Math.atan2(y, x);
      if (d < 8) return hex('#0a0616');
      if (d < 9.6) return W;
      const swirl = Math.sin(a * 3 + d * 0.42 - (n * TAU) / 4);
      if (d > 24) return null;
      if (swirl > 0.35 + d * 0.014) return d < 14 ? violet[1] : d < 19 ? violet[2] : violet[3];
      return d < 17 && swirl > -0.3 ? hex('#251650') : null;
    })
  );
  each('boomerang', (n) => {
    const at = (n * TAU) / 4;
    return paint(24, 24, (x, y) => {
      const rx = x * Math.cos(at) + y * Math.sin(at);
      const ry = -x * Math.sin(at) + y * Math.cos(at);
      // Two arms at a right angle
      const u = rx + 3;
      const v = ry + 3;
      const arm = (p: number, q: number) => p > -2.6 && p < 11 && Math.abs(q) < 2.9 - Math.max(0, p) * 0.1;
      if (!arm(u, v) && !arm(v, u)) return null;
      const rim = !(arm(u + 1, v) || arm(v, u + 1)) || !(arm(u - 1, v) || arm(v, u - 1)) || !(arm(u, v + 1) || arm(v + 1, u)) || !(arm(u, v - 1) || arm(v - 1, u));
      if (rim) return INK;
      const tip = Math.max(u, v);
      return tip > 7 ? W : tip > 4.5 ? hex('#ffd34d') : hex('#ff7051');
    });
  });
  each('lava', (n) =>
    paint(40, 70, (x, y) => {
      const v = (35 - y) / 70;
      const w = 11 + (1 - v) * (1 - v) * 7 + Math.sin(y * 0.3 + n * 2) * 2 - Math.pow(v, 5) * 9;
      const d = Math.abs(x + Math.sin(y * 0.16 + n) * 1.6) / w;
      if (d < 1) return steps(Math.min(0.99, d * 0.9 + v * 0.14), fire);
      if (hash2(Math.floor(x / 2) + 30, Math.floor((y + n * 7) / 2), 5) > 0.94 && d < 1.9) return fire[2];
      return null;
    })
  );

  // A point of ice
  each('ice', (n) =>
    paint(24, 42, (x, y) => {
      const v = (21 - y) / 42;
      const lean = x - (v - 0.3) * 3;
      const w = 9.5 * (v > 0.6 ? (1 - v) / 0.4 : 0.75 + v * 0.4);
      if (Math.abs(lean) > w) return null;
      if (Math.abs(lean) > w - 1.3) return lean < 0 ? W : hex('#2f6fb8');
      if ((Math.floor(y + lean) + n * 7 + 60) % 17 < 2) return W;
      return lean < -1 ? hex('#d2f7ff') : lean < 3 ? hex('#8fdcf5') : hex('#4f9fd8');
    })
  );
  // Sound along the ground
  each('wave', (n) =>
    paint(36, 34, (x, y) => {
      for (let k = 0; k < 3; k++) {
        const cx = -14 + k * 7 + n * 2;
        const d = Math.hypot((x - cx) * 1.3, y);
        const a = Math.abs(Math.atan2(y, x - cx));
        const off = Math.abs(d - 7 - k * 3.6 - n);
        if (a < 1.2 && off < 2.2 - a) return off < 0.8 ? W : k > 1 ? hex('#fff27a') : hex('#4fc06a');
      }
      return null;
    })
  );
  each('thunder', (n) =>
    paint(42, 90, (x, y) => {
      const v = y + 45;
      const k = Math.floor(v / 13);
      const t = v / 13 - k;
      const p = (i: number) => (i >= 6 ? 0 : (hash2(i, n, 12) - 0.5) * 22);
      const d = Math.abs(x - (p(k) + (p(k + 1) - p(k)) * t));
      if (d < 2.4) return W;
      if (d < 4.4) return hex('#fff27a');
      if (d < 5.6) return hex('#e0a020');
      return v > 82 && Math.abs(x) < 20 - (90 - v) * 1.4 ? hex('#fff27a') : null;
    })
  );
  each('shard', (n) =>
    paint(34, 16, (x, y) => {
      const u = (x + 16) / 32;
      const w = u > 0.6 ? 6.6 * ((1 - u) / 0.4) : 6.6 * Math.pow(Math.max(0, u) / 0.6, 1.3);
      if (u < 0 || u > 1 || Math.abs(y) > w) return null;
      if (Math.abs(y) > w - 1.2) return hex('#3f3a72');
      if ((Math.floor(x - y) + 60 - n * 4) % 12 < 2) return W;
      return y < 0 ? hex('#eafcff') : hex('#8fd8d8');
    })
  );
  // A mirror with its frame
  each('mirror', (n) =>
    paint(28, 54, (x, y) => {
      const e = Math.hypot(x / 12.5, (y + 3) / 23);
      if (e < 1) {
        if (e > 0.93) return INK;
        if (e > 0.76) return hex('#e0b04a');
        if (e > 0.69) return INK;
        const gleam = (Math.floor(x + y * 0.6) + n * 6 + 90) % 18;
        return gleam < 2 ? W : gleam < 9 ? hex('#d2f2f7') : hex('#8fc8dc');
      }
      return y > 18 && Math.abs(Math.abs(x) - (y - 15) * 0.8) < 1.7 ? hex('#a87a2c') : null;
    })
  );
  each('meteor', (n) =>
    paint(40, 68, (x, y) => {
      const d = Math.hypot(x, y - 18);
      if (d < 15) return d > 13.4 ? hex('#ffb545') : Math.abs(Math.sin(x * 0.5 + n) * 4 + (y - 18)) < 1.8 ? hex('#ffdf9e') : hex('#3a2470');
      const v = (18 - y) / 52;
      if (v < 0 || v > 1) return null;
      const w = 15 * (1 - v) + Math.sin(y * 0.4 + n * 2) * 2 * v;
      return Math.abs(x) < w ? steps(Math.abs(x) / w, [hex('#fff3c0'), hex('#ffb545'), hex('#f2601f'), hex('#8a2a6a')]) : null;
    })
  );
  // Light broken in a triangle
  each('prism', (n) =>
    paint(54, 54, (x, y) => {
      const d = Math.hypot(x, y);
      const a = Math.atan2(y, x) + n * 0.35;
      const k = (((a / TAU) * 6) % 1 + 1) % 1;
      const edge = 19 / Math.cos(((k - 0.5) * TAU) / 6);
      const side = ((Math.floor((a / TAU) * 6) % 6) + 6) % 6;
      const colors = ['#ff7fb8', '#ffd86b', '#8ff0a0', '#6fe0f0', '#8fa0ff', '#d88fff'];
      if (d < edge) return d > edge - 2 || Math.abs(k - 0.5) > 0.47 ? W : d < 7 ? W : hex(colors[side]);
      return Math.abs(k - 0.5) < 0.12 && d < 26 ? hex(colors[side]) : null;
    })
  );

  // The ground that jumps when somebody heavy lands
  each('shock', (n) =>
    paint(34, 24, (x, y) => {
      const v = (12 - y) / 24; // 0 floor, 1 top
      const front = 13 - v * 10 + Math.sin(v * 9 + n * 2) * 1.6;
      const back = -15 + v * 9;
      const top = 0.95 - Math.max(0, -x) * 0.035;
      if (v > top || x > front || x < back) {
        return hash2(Math.floor(x / 2) + 20, Math.floor((y + n * 5) / 2) + 20, 6) > 0.93 && x > back - 2 && v < 0.98 ? hex('#d9c6a4') : null;
      }
      if (x > front - 2.2) return W;
      if (x > front - 5) return hex('#ffe9b8');
      return (Math.floor(x + y * 0.7 + n * 3) + 60) % 7 < 2 ? hex('#8a6f52') : v > 0.5 ? hex('#d9b880') : hex('#b08a5c');
    })
  );
  // A swallow made with one stroke of the brush
  const wet = [hex('#fdf6e6'), hex('#6d63a8'), hex('#38305f'), hex('#17122e')];
  each('ink', (n) => {
    const beat = [7, 1, -6, 1][n];
    return paint(40, 32, (x, y) => {
      const body = Math.hypot((x - 4) / 9.5, y / 2.9);
      if (Math.hypot(x - 13, y + 0.6) < 3.4) return x > 13.4 && y > -1.6 && y < 0 ? wet[0] : wet[3];
      if (x > 15.5 && x < 19 && Math.abs(y) < (19 - x) * 0.4) return hex('#e8432e');
      if (body < 1) return y > 0.8 ? wet[0] : wet[3];
      // Two wings that beat, and a tail with two points
      const u = (8 - x) / 16;
      if (u > 0 && u < 1) {
        const lift = -beat * Math.sin(u * 1.7) * 1.5;
        const off = y - lift;
        const wide = 3.6 * (1 - u);
        if (Math.abs(off) < wide) return off < -wide + 1.4 ? wet[1] : wet[2];
      }
      const t = (-4 - x) / 14;
      if (t > 0 && t < 1) for (const s of [-1, 1]) if (Math.abs(y - s * t * 4.4) < 1.5 * (1 - t * 0.6)) return wet[2];
      return hash2(Math.floor(x) + 60, Math.floor(y) + 60, n) > 0.985 && x < 0 && Math.abs(y) < 9 ? wet[2] : null;
    });
  });
  // Ink on the floor that has not dried
  each('blot', (n) =>
    paint(44, 16, (x, y) => {
      const a = Math.atan2(y - 2, x);
      const edge = 1 + Math.sin(a * 5 + 1) * 0.1 + Math.sin(a * 9 + n * 2.1) * 0.05;
      const d = Math.hypot(x / 20, (y - 2) / 5.2) / edge;
      if (d < 1) {
        if (d > 0.9) return wet[1];
        const shine = Math.hypot((x + 7 - n * 2) / 6, (y - 0.4) / 1.3);
        return shine < 1 ? (shine < 0.5 ? wet[0] : wet[1]) : d > 0.66 ? wet[2] : wet[3];
      }
      // It bubbles
      for (const [bx, k] of [[-9, 0], [6, 1], [13, 2]]) {
        const h = ((n + k) % 3) * 2.4;
        if (Math.hypot(x - bx, y + 3 + h) < 1.9 - ((n + k) % 3) * 0.4) return wet[2];
      }
      return null;
    })
  );
  // A bramble that comes up twisted
  each('thorn', (n) =>
    paint(34, 58, (x, y) => {
      const v = (29 - y) / 58;
      if (v < 0 || v > 1) return null;
      let hit: RGBA | null = null;
      for (const [side, thick, top, ph] of [[1, 4.6, 0.86, 0], [-1, 4.2, 1, 2.2]]) {
        if (v > top) continue;
        const u = v / top;
        const cx = side * Math.sin(u * 5.4 + ph) * 6.4 * (1 - u * 0.35) + side * (1 - u) * 2.6;
        const r = thick * (1 - u * 0.82);
        const off = x - cx;
        // One thorn every so many pixels, to each side
        const step = Math.floor((y + 29) / 7);
        const spike = 5.4 - Math.abs(((y + 29) % 7) - 3.5) * 2.6;
        const out = step % 2 ? 1 : -1;
        if (Math.abs(off) < r) hit = off < -r + 1.3 ? hex('#b98a4e') : off > r - 1.2 ? hex('#33200f') : (Math.floor(y + x * 0.4 + n) + 80) % 6 < 1 ? hex('#4d3219') : hex('#7d5530');
        else if (!hit && off * out > 0 && Math.abs(off) < r + Math.max(0, spike) && u < 0.93) hit = Math.abs(off) > r + spike - 1.6 ? W : hex('#d8c08a');
      }
      if (hit) return hit;
      const leaf = hash2(Math.floor((x + 40) / 4), Math.floor((y + 60 + n) / 4), 9);
      return leaf > 0.95 && Math.abs(x) < 13 ? (leaf > 0.975 ? hex('#b6ea62') : hex('#5f9c35')) : null;
    })
  );
  // The first light of the day, as thin as it comes
  each('ray', (n) =>
    paint(56, 14, (x, y) => {
      const u = (x + 28) / 56;
      const w = u > 0.82 ? 5 * ((1 - u) / 0.18) : 0.8 + 4.2 * Math.pow(u / 0.82, 1.6);
      const d = Math.abs(y) / w;
      if (d < 1) return d < 0.4 ? W : d < 0.72 ? hex('#fff3b0') : u < 0.5 ? hex('#ff94ab') : hex('#ffb02e');
      return (Math.floor(x) + n * 5 + 60) % 15 < 3 && Math.abs(Math.abs(y) - 5.4) < 0.7 && u < 0.75 ? hex('#ffd0da') : null;
    })
  );
  // A sun that comes up out of the ground, with its light
  each('dawn', (n) =>
    paint(42, 64, (x, y) => {
      const v = (32 - y) / 64;
      const d = Math.hypot(x, y - 32);
      if (d < 15) return d > 13.4 ? hex('#ff7a5c') : d > 10 ? hex('#ffb02e') : d > 5.4 ? hex('#ffe27a') : W;
      const a = Math.atan2(y - 32, x) + n * 0.12;
      if (d < 20.5 && Math.cos(a * 14) > 0.2) return hex('#ffb02e');
      const w = 11 * (1 - v * 0.55) + Math.sin(y * 0.3 + n * 2.1) * 1.4;
      const k = Math.abs(x) / w;
      if (k > 1 || v > 0.97 - k * 0.12) return null;
      return k < 0.3 ? W : k < 0.6 ? hex('#fff3b0') : k < 0.85 ? hex('#ffc3a0') : hex('#ff94ab');
    })
  );
  // Every color of the morning, going around
  each('aurora', (n) =>
    paint(60, 60, (x, y) => {
      const d = Math.hypot(x, y);
      const a = Math.atan2(y, x);
      if (d < 9) return d < 7 ? W : hex('#fff3b0');
      if (d > 28) return null;
      const colors = ['#ff94ab', '#ffc27a', '#fff3a0', '#9ff0c0', '#8fd0ff', '#c9a0ff'];
      const band = (((a / TAU) * 6 + d * 0.11 - (n / 4) * 6) % 6 + 6) % 6;
      const edge = 23 + Math.sin(a * 5 - n * 1.6) * 4;
      if (d > edge) return null;
      if (d > edge - 1.8 || d < 10.6) return W;
      return band % 1 < 0.16 ? W : hex(colors[Math.floor(band)]);
    })
  );

  each('hit', (n) => star(15, n, 8, gold, 0.2));
  each('heavy', (n) => star(23, n, 10, [W, W, hex('#fff0a0'), hex('#ffb02e'), hex('#f2541b')], 0.1));
  each('counter', (n) => star(27, n, 8, [W, hex('#ffe3ea'), hex('#ff5f86'), hex('#d81e4f')], 0.39));
  each('block', (n) => {
    const t = n / 4;
    return paint(34, 40, (x, y) => {
      const d = Math.hypot(x + 10, y * 0.8);
      const r = 12 + t * 7;
      if (d < r && d > r - 4 * (1 - t) - 1 && x > -4) return d > r - 1.5 ? W : mix(hex('#38a8ff'), W, 0.3);
      if (Math.abs(x) < 1.2 + (1 - t) * 1.5 && Math.abs(y) < (1 - t) * 9) return W;
      return null;
    });
  });
  each('parry', (n) => {
    const t = n / 5;
    return paint(72, 72, (x, y) => {
      const d = Math.hypot(x, y);
      const r = 10 + t * 24;
      if (Math.abs(d - r) < 2.6 * (1 - t) + 0.6) return Math.abs(d - r) < 1 ? W : cyan[1];
      const thin = (1 - t) * 4;
      if ((Math.abs(x) < thin * (1 - Math.abs(y) / 34) || Math.abs(y) < thin * (1 - Math.abs(x) / 34)) && d < 34) return W;
      const diag = Math.min(Math.abs(x - y), Math.abs(x + y));
      if (diag < thin * 0.5 && d < 18) return cyan[2];
      return null;
    });
  });
  each('dust', (n) => {
    const t = n / 4;
    return paint(44, 20, (x, y) => {
      for (let k = 0; k < 6; k++) {
        const s = k % 2 ? 1 : -1;
        const px = s * (3 + k * 1.6 + t * (7 + k * 1.3));
        const py = 7 - t * (2 + k) - (k % 3);
        const r = (4 - k * 0.3) * (1 - t * 0.75);
        const d = Math.hypot(x - px, y - py);
        if (d < r) return d < r * 0.6 && y < py ? hex('#ffffff', 220) : hex('#cfd3e6', 200);
      }
      return null;
    });
  });
  each('super', (n) => {
    const t = n / 5;
    return paint(100, 100, (x, y) => {
      const d = Math.hypot(x, y);
      const r = 8 + t * 40;
      const a = Math.atan2(y, x);
      if (Math.abs(d - r) < 5 * (1 - t) + 0.8) return Math.abs(d - r) < 2 * (1 - t) + 0.5 ? W : gold[2];
      const ray = Math.abs(((a / TAU) * 12 + 100) % 1 - 0.5) * 2;
      if (ray > 0.86 + t * 0.12 && d > r * 0.5 && d < r * 1.18) return gold[1];
      return null;
    });
  });
  // Flames around a whole fighter. White: the renderer gives them their color
  each('aura', (n) =>
    paint(60, 74, (x, y) => {
      const v = (37 - y) / 74; // 0 floor, 1 top
      const turn = (n / FX_FRAMES.aura) * TAU;
      // Tongues that climb, longer near the middle
      const tongue = Math.pow(Math.abs(Math.sin(x * 0.33 + Math.sin(turn + v * 5) * 0.8)), 1.5);
      const body = 21 + Math.sin(v * 7 - turn) * 2.2 - Math.pow(v, 2.2) * 12 + Math.sin(v * 17 - turn * 2) * 1.3;
      const top = 0.98 - Math.abs(x) * 0.011 - tongue * 0.3 - (0.5 + 0.5 * Math.sin(x * 0.9 + turn)) * 0.06;
      const foot = v < 0.2 ? 20 * (1 - Math.sqrt(1 - Math.pow((0.2 - v) / 0.2, 2))) : 0; // round below
      return v < top && Math.abs(x) < body - foot ? W : null;
    })
  );
  for (const boss of Object.values(BOSS_ART)) {
    for (const [name, art] of Object.entries(boss.shots)) {
      for (let n = 0; n < art.frames; n++) {
        const pc = paint(art.w, art.h, (x, y) => art.at(n, x, y));
        ab.add(`${name}${n}`, pc, pc.w / 2, art.standing ? pc.h : pc.h / 2);
      }
    }
  }
  return ab.build(512);
}
