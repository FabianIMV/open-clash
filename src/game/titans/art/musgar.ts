// ============================================================================
// The Valley of Footprints, and MUSGAR, the Hill That Woke Up: a colossus of
// worn rock that slept for so long that a forest and a watchtower grew on its
// back. Moss is its beard, roots are its tendons, and its light is amber.
// ============================================================================

import { hash2, mix, PixelCanvas, type RGBA } from '../../sprites/pixels';
import { BAYER, c, noise1 } from '../../sprites/stageKit';
import { chain, INK, repeat, type Clay, type Drawing, type Pt, type RealmArt } from './kit';

const five = (...s: string[]) => s.map((k) => c(k)) as Clay;

// Warm where the sun is, blue where it is not
const STONE = five('#faeab6', '#cdbd8c', '#8f9278', '#546a72', '#2e3b56');
const PALE = five('#fffbe6', '#f0e2b8', '#cdb890', '#8f8674', '#575a66');
const DEEP = five('#8b9186', '#6a7678', '#4c5a66', '#344253', '#222b40');
const MOSS = five('#e6f56a', '#a8d63e', '#62a636', '#2f7240', '#17463f');
const PINE = five('#8fd86a', '#46a65a', '#23784e', '#155244', '#0d3338');
const ROOT = five('#e0a868', '#b07a48', '#7c5038', '#523430', '#33202c');
const AMBER = five('#fff8c8', '#ffd84e', '#ffa01e', '#d85c14', '#7a2a18');
const BRICK = five('#fff0cc', '#e8c698', '#bb906e', '#7e6060', '#4c4256');
const [SEAM, PIT, WHITE] = ['#232b3e', '#141626', '#ffffff'].map((k) => c(k));

// ------------------------------------------------------------------ brushes

/** The `noise2` of the kit, without anything to throw away: here it is called for every pixel of a landscape. */
function noise2(x: number, y: number, seed: number, wrapX = 0, wrapY = 0): number {
  const i = Math.floor(x);
  const j = Math.floor(y);
  const fx = x - i;
  const fy = y - j;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const a = wrapX ? ((i % wrapX) + wrapX) % wrapX : i;
  const b = wrapX ? (a + 1) % wrapX : i + 1;
  const m = wrapY ? ((j % wrapY) + wrapY) % wrapY : j;
  const n = wrapY ? (m + 1) % wrapY : j + 1;
  const up = hash2(a, m, seed) * (1 - u) + hash2(b, m, seed) * u;
  return up + (hash2(a, n, seed) * (1 - u) + hash2(b, n, seed) * u - up) * v;
}

/** One of the five tones: 1 the brightest, 0 the darkest. Hard steps with a touch of dithering between them. */
function tone(t: Clay, light: number, x: number, y: number, soft = 0.24): RGBA {
  const v = (1 - light) * 5 + ((BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16 - 0.5) * soft;
  return t[v < 1 ? 0 : v >= 4 ? 4 : v | 0];
}

/** What is inside of a polygon, row by row. */
function rows(pts: Pt[], h: number, row: (y: number, x0: number, x1: number) => void): void {
  let [top, low] = [1e9, -1e9];
  for (const p of pts) {
    top = Math.min(top, p[1]);
    low = Math.max(low, p[1]);
  }
  const hits: number[] = [];
  for (let y = Math.max(0, Math.floor(top)); y <= Math.min(h - 1, low); y++) {
    hits.length = 0;
    const m = y + 0.5;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [a, b] = [pts[i], pts[j]];
      if (a[1] > m !== b[1] > m) hits.push(a[0] + ((b[0] - a[0]) * (m - a[1])) / (b[1] - a[1]));
    }
    hits.sort((p, q) => p - q);
    for (let i = 0; i + 1 < hits.length; i += 2) {
      const [x0, x1] = [Math.round(hits[i]), Math.round(hits[i + 1]) - 1];
      if (x1 >= x0) row(y, x0, x1);
    }
  }
}

/** Cuts the corners, as the rain does. */
function worn(pts: Pt[], k = 0.24): Pt[] {
  const out: Pt[] = [];
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % pts.length];
    out.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k], [q[0] + (p[0] - q[0]) * k, q[1] + (p[1] - q[1]) * k]);
  });
  return out;
}

// The face of the rock where a point is: its middle, its number, and how near the next one is
const F = { x: 0, y: 0, id: 0, x2: 0, y2: 0, id2: 0, gap: 0 };
/** The nine middles around the last cell that was asked for: they only change when the cell does. */
const near9 = [0, 1].map(() => ({ i: NaN, j: NaN, size: 0, seed: 0, x: new Float64Array(9), y: new Float64Array(9), id: new Int32Array(9) }));
function facet(x: number, y: number, size: number, seed: number, wrap = 0, slot = 0): void {
  const i = Math.floor(x / size);
  const j = Math.floor(y / size);
  const c9 = near9[slot];
  if (c9.i !== i || c9.j !== j || c9.seed !== seed || c9.size !== size) {
    c9.i = i;
    c9.j = j;
    c9.seed = seed;
    c9.size = size;
    for (let q = 0; q < 9; q++) {
      const m = i - 1 + (q % 3);
      const n = j - 1 + ((q / 3) | 0);
      const mm = wrap ? (m + wrap) % wrap : m;
      const nn = wrap ? (n + wrap) % wrap : n;
      c9.x[q] = (m + 0.12 + hash2(mm, nn, seed) * 0.76) * size;
      c9.y[q] = (n + 0.12 + hash2(nn, mm, seed + 7) * 0.76) * size;
      c9.id[q] = mm * 97 + nn;
    }
  }
  let a = 1e9;
  let b = 1e9;
  let p = 0;
  let o = 0;
  for (let q = 0; q < 9; q++) {
    const dx = x - c9.x[q];
    const dy = y - c9.y[q];
    const d = dx * dx + dy * dy;
    if (d < a) {
      b = a;
      o = p;
      a = d;
      p = q;
    } else if (d < b) {
      b = d;
      o = q;
    }
  }
  F.x = c9.x[p];
  F.y = c9.y[p];
  F.id = c9.id[p];
  F.x2 = c9.x[o];
  F.y2 = c9.y[o];
  F.id2 = c9.id[o];
  F.gap = Math.sqrt(b) - Math.sqrt(a);
}

interface Cut {
  /** Size of its faces. */
  size?: number;
  seed?: number;
  /** Lighter or darker than the others. */
  lift?: number;
  /** Line around it; null, none. */
  line?: RGBA | null;
  /** 0: smooth; 1: every face flat. */
  hard?: number;
  worn?: number;
}

/** A boulder: a polygon with volume, cut in flat faces that take the light each in its own way. */
function rock(pc: PixelCanvas, shape: Pt[], tones: Clay, o: Cut = {}): void {
  const { size = 13, seed = 1, lift = 0, line = SEAM, hard = 0.72 } = o;
  const pts = o.worn === 0 ? shape : worn(shape, o.worn);
  if (line) {
    rows(pts, pc.h, (y, x0, x1) => {
      pc.rect(x0 - 1, y, x1 - x0 + 3, 1, line);
      pc.rect(x0, y - 1, x1 - x0 + 1, 3, line);
    });
  }
  let [l, r, t, b] = [1e9, -1e9, 1e9, -1e9];
  for (const [x, y] of pts) {
    l = Math.min(l, x);
    r = Math.max(r, x);
    t = Math.min(t, y);
    b = Math.max(b, y);
  }
  const [cx, cy, rx, ry] = [(l + r) / 2, (t + b) / 2, (r - l) / 2 + 1, (b - t) / 2 + 1];
  const lit = (u: number, v: number, id: number) => {
    const nu = u + (hash2(id, 1, seed) - 0.5) * 0.62;
    const nv = v + (hash2(id, 2, seed) - 0.5) * 0.62;
    const d = Math.min(1, nu * nu + nv * nv);
    return 0.3 + 0.64 * (nu * 0.45 - nv * 0.66 + Math.sqrt(1 - d) * 0.5) + lift;
  };
  rows(pts, pc.h, (y, x0, x1) => {
    for (let x = Math.max(0, x0); x <= Math.min(pc.w - 1, x1); x++) {
      facet(x, y, size, seed);
      const [u, v] = [(x - cx) / rx, (y - cy) / ry];
      let k = lit(u + ((F.x - cx) / rx - u) * hard, v + ((F.y - cy) / ry - v) * hard, F.id);
      if (F.gap < 1.25) k += k > lit((F.x2 - cx) / rx, (F.y2 - cy) / ry, F.id2) ? 0.17 : -0.1;
      pc.set(x, y, tone(tones, k, x, y));
    }
  });
}

/** The outline of a bone of stone: from one point to another, wider at the ends. */
function log(a: Pt, b: Pt, ra: number, rb: number, seed = 1): Pt[] {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [ux, uy] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  const j = (n: number) => 0.9 + hash2(n, seed, 5) * 0.24;
  const at = (t: number, s: number): Pt => [a[0] + ux * t - uy * s, a[1] + uy * t + ux * s];
  return [at(-ra * 0.95, -ra * 0.5), at(0, -ra * j(1)), at(l * 0.5, (-(ra + rb) / 2) * 0.96), at(l, -rb * j(2)), at(l + rb * 0.95, -rb * 0.5), at(l + rb * 0.95, rb * 0.5), at(l, rb * j(3)), at(l * 0.5, ((ra + rb) / 2) * 0.96), at(0, ra * j(4)), at(-ra * 0.95, ra * 0.5)];
}

/** Moss that hangs from a line, in locks: the tip of each one is round. */
function drape(pc: PixelCanvas, path: Pt[], long: number, seed: number, tones: Clay = MOSS, wide = 5, only = false): void {
  const w = pc.w;
  for (let i = 0; i + 1 < path.length; i++) {
    const [[x0, y0], [x1, y1]] = [path[i], path[i + 1]];
    for (let x = Math.round(x0); x < Math.round(x1); x++) {
      const p = x + noise1(x / 9 + 50, seed) * 3;
      const n = Math.floor(p / wide);
      const u = p / wide - n;
      const edge = Math.min(1, (x - path[0][0] + 2) / 7, (path[path.length - 1][0] - x + 1) / 7);
      const len = long * (0.42 + hash2(n, 1, seed) * 0.58) * (1 - (u - 0.5) * (u - 0.5) * 1.5) * Math.max(0.3, edge);
      const y = Math.round(y0 + ((y1 - y0) * (x - x0)) / Math.max(1, x1 - x0) + Math.sin(n * 2.3) * 0.8);
      for (let k = 0; k < len; k++) {
        const t = k / long;
        const light = 0.9 - t * 0.74 + (u - 0.45) * 0.42 - (k > len - 2 ? 0.16 : 0) - hash2(n, 3, seed) * 0.12;
        const px = ((x % w) + w) % w;
        if (!only || pc.alpha(px, y + k)) pc.set(px, y + k, tone(tones, light, x, y + k, 0.3));
      }
    }
  }
}

/** Grass over whatever is already painted between two columns: it falls a little over the edge. */
function turf(pc: PixelCanvas, x0: number, x1: number, y0: number, y1: number, deep: number, seed: number, tones: Clay = MOSS): void {
  for (let x = Math.max(0, Math.round(x0)); x <= Math.min(pc.w - 1, x1); x++) {
    let y = Math.max(0, Math.round(y0));
    while (y < y1 && !pc.alpha(x, y)) y++;
    if (y >= y1) continue;
    const n = Math.floor(x / 4);
    const len = deep * (0.45 + noise1(x / 13 + 20, seed) * 0.5 + hash2(n, 1, seed) * 0.5) - Math.abs((x % 4) - 1.5) * 0.8;
    for (let k = 0; k < len; k++) {
      const light = 0.93 - (k / deep) * 0.66 - (x % 4 === 0 ? 0.14 : 0) - (k > len - 2 ? 0.2 : 0);
      if (pc.alpha(x, y + k)) pc.set(x, y + k, tone(tones, light, x, y + k, 0.7));
    }
    if (hash2(x, 5, seed) > 0.62 && y > 2) {
      pc.set(x, y - 1, tones[1]);
      if (hash2(x, 6, seed) > 0.55) pc.set(x, y - 2, tones[0]);
    }
  }
}

/** A pine with its branches in steps. `lean`: how far the wind takes its top. */
function pine(pc: PixelCanvas, x: number, base: number, h: number, half: number, seed: number, tones: Clay = PINE, lean = 0): void {
  const steps = Math.max(3, Math.round(h / 8));
  const trunk = Math.max(1, Math.round(h * 0.06));
  pc.rect(x - trunk / 2, base - h * 0.2, trunk + 1, h * 0.2 + 1, mix(ROOT[3], tones[3], 0.35));
  for (let y = 0; y < h * 0.88; y++) {
    const t = y / (h * 0.88);
    const s = t * steps;
    const f = s - Math.floor(s);
    const w = Math.max(0.6, half * (0.16 + 0.84 * t) * (0.45 + 0.6 * f));
    const cx = x + lean * (1 - t) * (1 - t);
    for (let k = Math.round(cx - w); k <= Math.round(cx + w); k++) {
      const u = (k - cx) / (w + 0.5);
      // The tips of the branches hang
      const yy = Math.round(base - h + y + Math.abs(u) * 2.2);
      const light = 0.52 + u * 0.42 - f * 0.34 + (hash2(k, y, seed) - 0.5) * 0.2;
      pc.set(k, yy, tone(tones, light, k, yy, 0.3));
    }
  }
}

/** Turns some points around another one, and moves them. */
const turned = (pts: Pt[], [ox, oy]: Pt, deg: number, dx = 0, dy = 0): Pt[] => {
  const [k, s] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
  return pts.map(([x, y]) => [ox + (x - ox) * k - (y - oy) * s + dx, oy + (x - ox) * s + (y - oy) * k + dy]);
};

/** A root: thick at the start and thin at the end. */
const root = (pc: PixelCanvas, pts: Pt[], r: number, tones: Clay = ROOT) => {
  chain(pc, pts, pts.map((_, i) => r * (1 - (i / pts.length) * 0.75) + 0.9), five2(SEAM), { grain: 0 });
  chain(pc, pts, pts.map((_, i) => r * (1 - (i / pts.length) * 0.75)), tones, { grain: 0 });
};
const five2 = (k: RGBA): Clay => [k, k, k, k, k];

/** A crack from which its light comes out. */
function crack(pc: PixelCanvas, pts: Pt[], hot = true): void {
  for (const [dx, dy, k] of (hot ? [[-1, 0, AMBER[3]], [1, 0, AMBER[2]], [0, -1, AMBER[3]], [0, 0, AMBER[0]]] : [[1, 1, STONE[1]], [0, 0, SEAM]]) as Array<[number, number, RGBA]>) {
    for (let i = 0; i + 1 < pts.length; i++) pc.line(Math.round(pts[i][0]) + dx, Math.round(pts[i][1]) + dy, Math.round(pts[i + 1][0]) + dx, Math.round(pts[i + 1][1]) + dy, k);
  }
}

/** A small bird: it does not know where it is. */
function bird(pc: PixelCanvas, x: number, y: number, flies: boolean): void {
  const art = flies ? ['w...w', 'ww.ww', '.www.', '..r..'] : ['..ww.', '..wko', 'wwwr.', '.wrr.', '..k..'];
  art.forEach((line, dy) => [...line].forEach((ch, dx) => ch !== '.' && pc.set(Math.round(x) + dx, Math.round(y) + dy, ch === 'w' ? WHITE : ch === 'k' ? INK : ch === 'o' ? AMBER[2] : c('#f0604a'))));
}

// ------------------------------------------------------------------ the head

const HEAD_W = 138;
const HEAD_H = 126;

/** A small eye at the bottom of a cave. `open`: 0 closed, 1 wide. */
function eye(pc: PixelCanvas, [x, y]: Pt, r: number, open: number, slope: number, power: number): void {
  const [cx, cy] = [Math.round(x), Math.round(y)];
  for (let dy = -r * 2; dy <= r * 2; dy++) {
    for (let dx = -r * 2.2; dx <= r * 2.2; dx++) {
      const d = Math.hypot(dx / 1.25, dy);
      const lid = -r * open + dx * slope;
      const low = r * Math.min(1, open + 0.15);
      const [px, py] = [cx + Math.round(dx), cy + Math.round(dy)];
      if (d < r && dy > lid && dy < low) pc.set(px, py, d < r * 0.42 ? AMBER[0] : d < r * 0.74 ? AMBER[1] : AMBER[2]);
      else if (d < r + 1.6 && open > 0.2) pc.set(px, py, dy < lid ? PIT : power > 0.6 ? AMBER[3] : AMBER[4]);
      else if (d < r + 3.4 && power > 0.6 && (px + py) % 2 === 0) pc.set(px, py, AMBER[4]);
    }
  }
}

function paintHead(pc: PixelCanvas, frame: number): void {
  const [CALM, ROAR, HURT] = [frame === 0, frame === 1, frame === 2];
  const hinge: Pt = [52, 82];
  const lift = ROAR ? -18 : HURT ? 7 : 0;
  const S = (pts: Pt[]) => turned(pts, hinge, lift, ROAR ? -1 : HURT ? -3 : 0, ROAR ? 0 : HURT ? 3 : 0);
  const J = (pts: Pt[]) => turned(ROAR ? pts.map(([x, y]) => [x, hinge[1] + (y - hinge[1]) * 0.86]) : pts, hinge, ROAR ? 21 : HURT ? 6 : 0, HURT ? -8 : 0, ROAR ? -4 : HURT ? 1 : 0);
  const s = (x: number, y: number) => S([[x, y]])[0];
  const j = (x: number, y: number) => J([[x, y]])[0];

  // Neck, and the trees that are behind
  rock(pc, [[4, 62], [22, 50], [50, 44], [62, 84], [46, 106], [18, 104], [4, 88]], STONE, { seed: 11, size: 12, lift: -0.17 });
  root(pc, [[12, 58], [30, 68], [34, 84], [26, 98]], 2.6);
  root(pc, [[30, 68], [44, 80], [48, 98]], 1.8);
  const wind = ROAR ? -13 : HURT ? 5 : -5;
  const tree = (x: number, y: number, h: number, half: number, seed: number, tones: Clay) => {
    const [px, py] = s(x, y);
    pine(pc, px, py, ROAR ? h * 0.8 : h, half, seed, tones, wind);
  };

  // The mouth behind the teeth
  if (!CALM) {
    const gape = [...S([[60, 78], [122, 74]]), ...J([[124, 92], [92, 100], [62, 96]])];
    rock(pc, gape, five('#7a2a30', '#5a1c2c', '#3c1428', '#240e20', '#160a18'), { seed: 4, size: 30, hard: 0, lift: -0.1, worn: 0.1 });
    if (ROAR) {
      // Its light comes up the throat
      const [gx, gy] = [78, 80];
      for (let y = -20; y < 20; y++) for (let x = -20; x < 26; x++) {
        const d = Math.hypot(x * 0.8, y) + noise1(Math.atan2(y, x) * 3 + 20, 8) * 5;
        if (d < 19 && pc.alpha(gx + x, gy + y)) pc.set(gx + x, gy + y, tone(AMBER, 1.02 - d / 17, x + 64, y + 64, 1));
      }
      // Tongue: a slab of clay
      rock(pc, J([[66, 92], [84, 84], [108, 84], [116, 90], [104, 97], [74, 100]]), five('#f08a5a', '#c85a48', '#983848', '#64243c', '#3c1830'), { seed: 9, size: 16, line: PIT });
    }
  }

  // Lower jaw: a shovel of rock, that goes farther than the nose
  const tooth = (P: (p: Pt[]) => Pt[], x: number, y: number, w: number, h: number, seed: number) =>
    rock(pc, P([[x - w / 2, y], [x - w * 0.42, y + h * 0.75], [x - w * 0.2, y + h], [x + w * 0.28, y + h * 0.92], [x + w / 2, y + h * 0.6], [x + w / 2, y]]), PALE, { seed, size: 9, lift: 0.08, worn: 0.12 });
  if (!CALM) for (const [x, w, h] of [[100, 9, -9], [84, 8, -8], [71, 7, -7]]) tooth(J, x, 94, w, h, x);
  rock(pc, J([[42, 82], [58, 90], [78, 94], [104, 92], [122, 86], [133, 87], [135, 97], [125, 107], [102, 112], [78, 112], [55, 106], [42, 96]]), STONE, { seed: 21, size: 15, lift: -0.02 });
  // Shade under the lip
  rock(pc, J([[62, 102], [90, 106], [122, 100], [120, 107], [101, 111], [78, 111], [60, 106]]), STONE, { seed: 23, size: 12, lift: -0.22, line: null });

  // Skull
  rock(pc, S([[28, 62], [30, 42], [42, 28], [62, 19], [86, 19], [104, 27], [114, 42], [112, 62], [100, 78], [72, 90], [44, 90], [30, 80]]), STONE, { seed: 31, size: 17 });
  // Muzzle and upper lip
  rock(pc, S([[60, 74], [84, 66], [116, 64], [126, 72], [126, 82], [112, 87], [84, 90], [62, 88]]), STONE, { seed: 36, size: 14, lift: 0.02 });
  if (!CALM) for (const [x, w, h] of [[116, 9, 11], [103, 8, 9], [90, 8, 9], [77, 7, 7]]) tooth(S, x, 86, w, h, x + 3);
  // Caves for the eyes
  const pit = (x: number, y: number, rx: number, ry: number) => {
    const [px, py] = s(x, y);
    pc.disc(px, py, Math.min(rx, ry), PIT);
    rock(pc, S([[x - rx, y - ry * 0.6], [x, y - ry], [x + rx, y - ry * 0.6], [x + rx, y + ry * 0.5], [x + rx * 0.3, y + ry], [x - rx * 0.7, y + ry * 0.7]]), five2(PIT), { line: SEAM });
  };
  pit(76, 57, HURT ? 12 : 13, HURT ? 9 : 10);
  pit(114, 54, 9, 9);
  // Cheek
  rock(pc, S([[36, 62], [50, 56], [64, 62], [ROAR ? 71 : 78, 68], [ROAR ? 72 : 80, 78], [ROAR ? 62 : 68, 90], [48, 94], [36, 84]]), STONE, { seed: 41, size: 12, lift: -0.02 });
  // Nose: one boulder that rolled down and stayed
  rock(pc, S([[93, 44], [103, 43], [110, 54], [112, 64], [94, 66], [89, 58]]), STONE, { seed: 52, size: 11, lift: 0.12 });
  rock(pc, S([[88, 62], [98, 57], [112, 57], [122, 66], [121, 76], [110, 81], [95, 80], [86, 73]]), STONE, { seed: 57, size: 13, lift: 0.1 });
  for (const [x, y] of [[113, 76], [99, 77]]) {
    const [nx, ny] = s(x, y).map(Math.round);
    pc.rect(nx - 2, ny, 5, 2, PIT);
    pc.rect(nx - 1, ny - 1, 3, 1, PIT);
  }

  // Eyes
  const near = s(77, 58);
  const far = s(113, 56);
  if (HURT) {
    // One closed hard, and the other one that hardly looks
    const [ex, ey] = near.map(Math.round);
    for (const [k, tint] of [[-1, 3], [2, 4], [0, 1], [1, 0]]) {
      pc.line(ex - 9, ey - 5 + k, ex + 5, ey + k, AMBER[tint]);
      pc.line(ex - 9, ey + 5 + k, ex + 5, ey + k, AMBER[tint]);
    }
    eye(pc, far, 4, 0.5, -0.3, 0.4);
  } else {
    eye(pc, near, ROAR ? 6.4 : 5, ROAR ? 0.9 : 0.62, 0.42, ROAR ? 1 : 0.7);
    eye(pc, far, ROAR ? 5 : 4, ROAR ? 0.9 : 0.62, -0.42, ROAR ? 1 : 0.7);
  }

  // Brows: two ledges that fall toward the nose, or that go up when it hurts
  const b = HURT ? 7 : ROAR ? -1 : 0;
  rock(pc, S([[50, 42 + b], [60, 33 + b], [80, 38], [96, 47 - b], [96, 55 - b], [84, 54 - b * 0.6], [66, 49 + b * 0.3], [54, 50 + b]]), STONE, { seed: 61, size: 13, lift: 0.1 });
  rock(pc, S([[100, 48 - b], [108, 39], [122, 34 + b], [130, 39 + b], [127, 47 + b * 0.8], [114, 51], [102, 55 - b]]), STONE, { seed: 66, size: 11, lift: 0.1 });

  // Tusks that go up over the lip
  if (CALM) {
    tooth(S, 98, 86, 8, 5, 3);
    tooth(S, 80, 88, 8, 5, 5);
  }
  for (const [x, w, h] of [[121, 12, 20], [ROAR ? 60 : 68, 11, ROAR ? 11 : 15]]) tooth(J, x, 93, w, -h, x);

  // Grass on the top of the head, with its trees
  const [cx] = s(66, 20);
  turf(pc, cx - 36, cx + 40, 0, 54, 11, 71);
  tree(58, 24, 27, 8, 5, PINE);
  tree(74, 22, 19, 6, 6, PINE);
  tree(88, 24, 12, 5, 7, PINE);
  // Moss: eyebrows, whiskers and beard
  drape(pc, S([[52, 40 + b], [62, 33 + b], [80, 38], [92, 45 - b]]), ROAR ? 10 : 13, 81);
  drape(pc, S([[107, 40], [122, 34 + b], [129, 38 + b]]), 9, 82, MOSS, 4);
  drape(pc, S([[30, 60], [40, 66], [52, 78]]), 26, 83);
  drape(pc, J([[48, 94], [62, 102], [84, 105], [102, 104], [120, 99]]), ROAR ? 11 : HURT ? 20 : 24, 84, MOSS, 6);
  if (HURT) {
    crack(pc, S([[68, 22], [76, 31], [72, 37], [82, 46]]));
    crack(pc, S([[76, 31], [88, 34], [98, 28]]));
  }
  if (ROAR) {
    // Roots that hold from one jaw to the other, as threads
    for (const [x, sag] of [[108, 5], [86, -5]]) {
      const [p, q] = [s(x, 88), j(x + 2, 95)];
      root(pc, [p, [(p[0] + q[0]) / 2 + sag, (p[1] + q[1]) / 2], q], 1.3);
    }
  }
  if (CALM) bird(pc, 98, 18, false);
  pc.outline(INK);
  if (ROAR) {
    bird(pc, 122, 3, true);
    bird(pc, 106, 1, true);
  }
}

// ------------------------------------------------------------------ the body

/** What is left of a watchtower: somebody built it without knowing on what. */
function tower(pc: PixelCanvas, x: number, base: number): void {
  const half = (y: number) => 9.5 + (y < 7 ? 2 : 0) + (y / 34) * 2.5;
  for (let y = 0; y < 36; y++) {
    const w = half(y);
    for (let k = -Math.round(w); k <= Math.round(w); k++) {
      const u = k / w;
      // Broken on the left, with battlements on the right
      if (y < 14 - (k + 12) * 0.95 + noise1(k / 2 + 30, 3) * 3) continue;
      if (y < 4 && ((k + 40) >> 2) % 2 === 0) continue;
      const row = y >> 2;
      const seam = (y & 3) === 3 || (k + (row % 2) * 3 + 60) % 7 === 0;
      const light = 0.55 + u * 0.36 - (y === 7 ? 0.3 : 0) + (hash2(Math.floor((k + (row % 2) * 3 + 60) / 7), row, 4) - 0.5) * 0.24 - (seam ? 0.2 : 0);
      pc.set(x + k, base - 36 + y, tone(BRICK, light, x + k, y, 0.2));
    }
  }
  // A lamp that is still lit, and the door
  pc.rect(x + 1, base - 24, 5, 8, PIT);
  pc.rect(x + 2, base - 25, 3, 1, PIT);
  pc.rect(x + 2, base - 23, 3, 6, AMBER[1]);
  pc.rect(x + 3, base - 22, 1, 4, AMBER[0]);
  pc.rect(x - 5, base - 9, 6, 9, PIT);
  pc.rect(x - 4, base - 10, 4, 1, PIT);
  // Ivy
  drape(pc, [[x - 9, base - 24], [x + 1, base - 32]], 15, 5, PINE, 3, true);
}

function paintBody(pc: PixelCanvas): void {
  // The far leg and the belly, dark, with the roots that hang from them
  rock(pc, [[20, 120], [70, 118], [84, 150], [70, 190], [40, 194], [22, 176], [12, 146]], DEEP, { seed: 3, size: 15, lift: -0.06 });
  for (const [x, y, l, k] of [[92, 162, 26, 1], [106, 164, 34, -1], [121, 164, 24, 1], [136, 162, 30, 1], [150, 160, 22, -1], [164, 156, 26, 1], [80, 160, 20, -1]]) {
    root(pc, [[x, y - 14], [x + 3 * k, y], [x - 2 * k, y + l * 0.55], [x + 4 * k, y + l]], 2.6);
    root(pc, [[x + 1 * k, y + l * 0.3], [x + 7 * k, y + l * 0.6]], 1.2);
  }
  rock(pc, [[58, 126], [110, 134], [170, 124], [186, 140], [166, 160], [130, 170], [92, 170], [62, 158]], five('#c98f5a', '#96643f', '#6a4438', '#472e36', '#2c1e30'), { seed: 5, size: 12, lift: -0.04 });
  for (let i = 0; i < 16; i++) {
    const [x, y] = [70 + hash2(i, 1, 6) * 96, 146 + hash2(i, 2, 6) * 16];
    const r = 2.5 + hash2(i, 3, 6) * 2.5;
    rock(pc, [[x - r, y], [x, y - r * 0.8], [x + r, y - 1], [x + r * 0.6, y + r * 0.8], [x - r * 0.7, y + r * 0.7]], STONE, { seed: i, size: 6 });
  }
  // The hill: one great back, that goes up to the hump and down to the neck
  rock(pc, [[4, 128], [12, 96], [30, 70], [56, 54], [86, 48], [114, 54], [140, 66], [170, 72], [196, 82], [212, 100], [206, 124], [180, 142], [140, 150], [96, 150], [54, 160], [20, 160], [6, 146]], STONE, { seed: 14, size: 20, lift: -0.09, hard: 0.8 });
  // Slabs of the flank, one over another as the shell of something very old
  rock(pc, [[70, 118], [90, 108], [112, 112], [124, 128], [116, 146], [92, 152], [72, 142]], STONE, { seed: 44, size: 14, lift: -0.06 });
  rock(pc, [[54, 96], [74, 84], [98, 88], [106, 104], [92, 118], [68, 122], [54, 112]], STONE, { seed: 45, size: 14, lift: -0.01 });
  rock(pc, [[92, 86], [110, 78], [126, 84], [130, 104], [118, 114], [100, 108]], STONE, { seed: 46, size: 12, lift: -0.04 });
  root(pc, [[60, 84], [70, 104], [64, 124], [78, 142], [74, 160]], 3);
  root(pc, [[64, 124], [88, 130], [102, 146], [118, 150]], 2.2);
  // Something warm beats inside
  crack(pc, [[86, 104], [94, 112], [90, 122], [99, 132], [96, 142]]);
  crack(pc, [[94, 112], [104, 114]]);
  // Chest, under the neck
  rock(pc, [[166, 100], [192, 92], [214, 98], [222, 114], [212, 136], [190, 148], [168, 140]], STONE, { seed: 24, size: 14 });
  root(pc, [[196, 142], [186, 128], [188, 112], [174, 98]], 3);
  root(pc, [[188, 116], [202, 122], [206, 138]], 2);
  // Haunch
  rock(pc, [[10, 118], [26, 102], [48, 104], [62, 122], [60, 150], [46, 170], [24, 170], [10, 150]], STONE, { seed: 27, size: 14, lift: 0.01 });
  rock(pc, [[20, 164], [44, 162], [50, 180], [44, 198], [16, 198], [14, 182]], STONE, { seed: 28, size: 11, lift: -0.08 });
  drape(pc, [[12, 116], [28, 102], [46, 102], [60, 118]], 30, 31);

  // The shoulder, that is a hill by itself
  rock(pc, [[118, 104], [128, 84], [148, 76], [170, 82], [184, 100], [182, 124], [166, 140], [142, 142], [124, 128]], STONE, { seed: 35, size: 16, lift: 0.05 });

  // Meadow over everything, and curtains of moss
  turf(pc, 6, 214, 0, 130, 17, 41);
  drape(pc, [[30, 76], [56, 63], [84, 58], [110, 62], [126, 72]], 40, 42, MOSS, 6);
  drape(pc, [[124, 92], [146, 82], [170, 86], [182, 98]], 26, 43, MOSS, 6);
  drape(pc, [[188, 88], [204, 92], [216, 100]], 22, 44, MOSS, 5);
  // A path that goes up to the tower, with its steps
  for (let k = 0; k < 40; k++) {
    const t = k / 39;
    const x = Math.round(112 - t * 28 + Math.sin(t * 9) * 7);
    const y = Math.round(80 - t * 30);
    pc.rect(x, y, 4 - t * 2, 1, k % 3 ? c('#f3dca0') : c('#b98f5c'));
  }
  // The wood: dark behind, lighter in front
  const back = five('#3f9a6a', '#24785a', '#175a50', '#0f4044', '#0b2c38');
  const top = (x: number) => {
    let y = 30;
    while (y < 120 && !pc.alpha(x, y)) y++;
    return y;
  };
  const spots = [14, 23, 33, 42, 51, 60, 104, 114, 123, 132, 154, 164].map((x) => [x, top(x)]);
  spots.forEach(([x, y], i) => pine(pc, x, y + 3, 17 + hash2(i, 1, 51) * 11, 6 + hash2(i, 2, 51) * 2, i, back, -3));
  tower(pc, 84, 52);
  for (const [x, y, h, w] of [[20, 96, 26, 8], [38, 78, 32, 10], [58, 66, 25, 8], [103, 64, 19, 6], [119, 74, 30, 9], [136, 80, 22, 7], [160, 86, 17, 6], [178, 90, 12, 5]]) {
    pine(pc, x, y, h, w, x, PINE, -4);
    pc.rect(x - 3, y, 7, 1, MOSS[3]);
  }
  // Flowers, as sparks
  for (let i = 0; i < 26; i++) {
    const x = 24 + Math.floor(hash2(i, 1, 61) * 180);
    const y = Math.floor(66 + hash2(i, 2, 61) * 24 + Math.abs(x - 90) * 0.12);
    const k = pc.get(x, y);
    if (k[1] > 150 && k[0] < 235) pc.rect(x, y, 2, 1, i % 3 ? WHITE : c('#ff8fa8'));
  }
  pc.outline(INK);
}

// ------------------------------------------------------------------ the arms

function paintUpper(pc: PixelCanvas): void {
  rock(pc, log([30, 60], [30, 80], 15, 13, 2), DEEP, { seed: 2, size: 11 });
  for (const [a, b, d] of [[14, 40, 20], [23, 32, 27], [40, 26, 37]]) root(pc, [[a, 40], [b, 58], [d, 78], [a + 6, 88]], 3);
  rock(pc, [[7, 26], [14, 9], [30, 4], [46, 9], [54, 26], [51, 46], [40, 60], [22, 62], [10, 48]], STONE, { seed: 6, size: 13, lift: 0.03 });
  rock(pc, [[17, 66], [30, 60], [43, 66], [46, 80], [40, 92], [22, 93], [15, 82]], STONE, { seed: 8, size: 11, lift: -0.03 });
  root(pc, [[10, 50], [26, 60], [42, 62], [50, 50]], 2.4);
  turf(pc, 6, 55, 0, 32, 13, 9);
  drape(pc, [[8, 24], [20, 14], [38, 13], [52, 24]], 22, 10);
  pc.outline(INK);
}

function paintFore(pc: PixelCanvas): void {
  rock(pc, log([33, 18], [33, 86], 14, 13, 3), DEEP, { seed: 3, size: 11 });
  rock(pc, [[18, 12], [30, 4], [46, 8], [52, 20], [46, 32], [26, 34], [15, 24]], STONE, { seed: 12, size: 11 });
  // The big stone of the forearm, and a smaller one
  rock(pc, [[10, 44], [18, 28], [36, 24], [54, 32], [61, 50], [58, 68], [46, 80], [24, 80], [11, 64]], STONE, { seed: 15, size: 14, lift: 0.03 });
  rock(pc, [[18, 82], [32, 76], [47, 81], [50, 94], [42, 104], [24, 104], [16, 94]], STONE, { seed: 17, size: 11, lift: -0.02 });
  // Roots that tie them
  root(pc, [[12, 70], [26, 80], [42, 80], [57, 68]], 3);
  root(pc, [[20, 30], [14, 48], [20, 66], [34, 82], [32, 100]], 2.6);
  root(pc, [[20, 66], [22, 84], [18, 96]], 1.8);
  drape(pc, [[14, 38], [24, 27], [40, 25], [55, 33]], 15, 14, MOSS, 4);
  pc.outline(INK);
}

// ------------------------------------------------------------------ the hands

const HAND_W = 108;
const HAND_H = 92;

/** A finger: stones one after another, and a nail of pale rock at the end. */
function finger(pc: PixelCanvas, pts: Pt[], r: number, seed: number, lift = 0): void {
  for (let i = 0; i + 1 < pts.length; i++) {
    const last = i + 2 === pts.length;
    const k = r * (1 - i * 0.12);
    rock(pc, log(pts[i], pts[i + 1], k, k * (last ? 0.66 : 0.94), seed + i), STONE, { seed: seed + i, size: 8, lift, worn: 0.17, hard: 0.85 });
    if (last) {
      const [a, b] = [pts[i], pts[i + 1]];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const [ux, uy] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
      const at = (t: number, s: number): Pt => [b[0] + ux * t - uy * s, b[1] + uy * t + ux * s];
      rock(pc, [at(-2, -k * 0.62), at(k * 0.8, -k * 0.5), at(k * 1.3, -k * 0.1), at(k * 0.9, k * 0.4), at(-2, k * 0.5), at(-4, 0)], PALE, { seed: seed + 5, size: 7, lift: 0.05, worn: 0.15 });
    }
  }
}

function paintHand(pc: PixelCanvas, frame: number): void {
  const wrist = (y: number) => {
    rock(pc, [[34, y - 12], [47, y - 16], [62, y - 12], [66, y + 4], [58, y + 14], [38, y + 14], [31, y + 4]], STONE, { seed: 71, size: 11, lift: -0.02 });
  };
  if (frame === 0) {
    finger(pc, [[62, 42], [80, 52], [94, 78]], 11, 5, -0.12);
    finger(pc, [[30, 50], [17, 64], [13, 80]], 10, 9, -0.06);
    wrist(18);
    rock(pc, [[25, 44], [36, 26], [56, 24], [72, 34], [78, 52], [70, 70], [46, 78], [30, 68]], STONE, { seed: 74, size: 14, lift: 0.04 });
    finger(pc, [[62, 52], [74, 62], [80, 81]], 11, 14);
    finger(pc, [[46, 56], [54, 66], [57, 82]], 11.5, 18, 0.02);
    finger(pc, [[31, 58], [33, 68], [34, 83]], 10.5, 23, -0.02);
    root(pc, [[34, 20], [44, 34], [66, 38], [76, 50]], 2.6);
    root(pc, [[44, 34], [42, 50], [48, 62]], 1.8);
    drape(pc, [[30, 38], [40, 27], [56, 26], [68, 34]], 16, 75, MOSS, 5, true);
  } else if (frame === 1) {
    wrist(18);
    rock(pc, [[14, 46], [24, 28], [48, 21], [76, 25], [92, 42], [94, 62], [82, 74], [28, 76], [14, 64]], STONE, { seed: 84, size: 14, lift: -0.02 });
    // Four knuckles against the ground, and the thumb over them
    for (const [x, n, l] of [[24, 1, -0.1], [43, 2, -0.02], [62, 3, 0.02], [81, 4, 0.05]]) {
      rock(pc, [[x - 9, 53], [x - 3, 48], [x + 6, 48], [x + 10, 54], [x + 9, 66], [x - 8, 66]], STONE, { seed: 90 + n, size: 8, lift: l + 0.06, worn: 0.16, hard: 0.85 });
      rock(pc, [[x - 8, 68], [x + 9, 68], [x + 10, 80], [x + 6, 89], [x - 6, 89], [x - 10, 80]], STONE, { seed: 94 + n, size: 8, lift: l - 0.02, worn: 0.16, hard: 0.85 });
    }
    rock(pc, log([90, 58], [66, 68], 11, 9, 3), STONE, { seed: 97, size: 9, lift: 0.1, worn: 0.17 });
    rock(pc, [[53, 64], [62, 61], [68, 66], [66, 75], [57, 77], [51, 71]], PALE, { seed: 98, size: 8 });
    root(pc, [[32, 24], [44, 38], [70, 36], [88, 46]], 2.8);
    root(pc, [[44, 38], [30, 48], [18, 58]], 2);
    drape(pc, [[22, 38], [34, 27], [52, 24], [72, 28]], 16, 85, MOSS, 5, true);
  } else if (frame === 2) {
    finger(pc, [[60, 30], [79, 20], [94, 32]], 10, 5, -0.12);
    finger(pc, [[40, 46], [30, 62], [40, 80]], 10, 9, -0.05);
    wrist(18);
    rock(pc, [[28, 38], [38, 24], [58, 20], [76, 30], [82, 48], [72, 64], [50, 68], [34, 58]], STONE, { seed: 104, size: 14, lift: 0.04 });
    finger(pc, [[69, 38], [87, 44], [95, 62]], 11, 14, 0.02);
    finger(pc, [[62, 52], [80, 62], [86, 80]], 11, 18);
    finger(pc, [[48, 58], [60, 70], [64, 84]], 9.5, 23, -0.04);
    root(pc, [[36, 20], [46, 36], [66, 38], [80, 46]], 2.6);
    root(pc, [[46, 36], [46, 50], [58, 60]], 1.8);
    drape(pc, [[32, 34], [42, 25], [58, 23], [72, 30]], 15, 105, MOSS, 5, true);
  } else {
    // It comes out of the ground, with the ground
    finger(pc, [[74, 56], [90, 42], [94, 25]], 10, 5, -0.1);
    rock(pc, [[38, 70], [54, 64], [70, 70], [74, 91], [34, 91]], STONE, { seed: 111, size: 11, lift: -0.06 });
    rock(pc, [[30, 50], [40, 38], [60, 36], [78, 44], [80, 62], [70, 76], [46, 80], [33, 68]], STONE, { seed: 114, size: 14, lift: 0.02 });
    finger(pc, [[38, 56], [22, 50], [14, 35]], 10, 9, -0.02);
    finger(pc, [[43, 46], [35, 30], [38, 18]], 9.5, 14, 0);
    finger(pc, [[58, 44], [58, 25], [62, 13.5]], 10.5, 18, 0.04);
    finger(pc, [[73, 48], [80, 31], [82, 18.5]], 9.5, 23, 0.04);
    root(pc, [[36, 84], [44, 66], [60, 58], [74, 60]], 2.8);
    root(pc, [[60, 58], [56, 44]], 2);
    const soil = five('#c98f5a', '#96643f', '#6a4438', '#472e36', '#2c1e30');
    for (const [x, w, h, n] of [[20, 12, 13, 1], [86, 13, 14, 2], [34, 13, 10, 3], [70, 14, 9, 4], [52, 14, 7, 5]]) {
      rock(pc, [[x - w, 91.9], [x - w * 0.7, 91 - h * 0.7], [x, 91 - h], [x + w * 0.7, 91 - h * 0.6], [x + w, 91.9]], soil, { seed: n + 120, size: 8 });
      turf(pc, x - w * 0.6, x + w * 0.6, 90 - h, 91, 5, n + 130);
    }
  }
  pc.outline(INK);
}

// ------------------------------------------------------------------ its skin

const HIDE = 96;
// Softer than the ledges, that are in front
const SKIN = five('#b4ad8c', '#8f927e', '#69777a', '#475a68', '#2f3d55');

function paintHide(pc: PixelCanvas): void {
  // Big stones for the shape, each one cut in smaller faces
  for (let y = 0; y < HIDE; y++) {
    for (let x = 0; x < HIDE; x++) {
      facet(x + noise2(x / 8, y / 8, 3, 12, 12) * 5, y + noise2(x / 8, y / 8, 4, 12, 12) * 5, 32, 201, 3, 1);
      const gap = F.gap;
      const id = F.id;
      const u = (x - F.x) / 24;
      const v = (y - F.y) / 24;
      facet(x, y, 12, 204, 8);
      let k = 0.34 + u * 0.24 - v * 0.34 + (hash2(F.id, 3, 5) - 0.5) * 0.26 + (hash2(id, 3, 6) - 0.5) * 0.1;
      if (F.gap < 1.2) k += hash2(F.id, 3, 5) > hash2(F.id2, 3, 5) ? 0.1 : -0.08;
      pc.set(x, y, gap < 2.2 ? SEAM : gap < 3.6 && v < -0.2 ? SKIN[1] : tone(SKIN, Math.min(0.78, k), x, y));
      const m = noise2(x / 16, y / 12, 209, 6, 8) * 0.7 + noise2(x / 6, y / 4, 210, 16, 24) * 0.3;
      if (m > 0.62 && gap > 1) pc.set(x, y, tone(MOSS, 0.5 - (m - 0.62) * 0.5 - ((x + (y >> 2)) % 4 === 0 ? 0.16 : 0) - v * 0.2, x, y));
      else if (m > 0.59 && gap > 1) pc.set(x, y, SKIN[4]);
    }
  }
  // Roots that go around the world
  const way = (x0: number, y0: number, seed: number, r: number) => {
    for (let k = 0; k < HIDE * 2; k++) {
      const t = k / (HIDE * 2);
      const x = x0 + t * HIDE + Math.sin(t * Math.PI * 4 + seed) * 9;
      const y = y0 + t * HIDE + Math.sin(t * Math.PI * 6 + seed) * 7;
      for (let q = -r - 1; q <= r + 1; q++) {
        const [px, py] = [((Math.round(x + q * 0.7) % HIDE) + HIDE) % HIDE, ((Math.round(y - q * 0.7) % HIDE) + HIDE) % HIDE];
        pc.set(px, py, Math.abs(q) > r ? SEAM : ROOT[q > r * 0.4 ? 1 : q > -r * 0.5 ? 2 : 3]);
      }
    }
  };
  way(8, 40, 1, 2.2);
}

function paintLedge(pc: PixelCanvas): void {
  // Turf on a slab of stone: flat above, and a shadow below
  for (let x = 0; x < 48; x++) {
    const low = 15 + Math.round(noise2(x / 6, 0, 5, 8) * 4);
    for (let y = 4; y < low; y++) {
      facet(x, y, 8, 221, 6);
      const k = 0.66 - (y - 9) * 0.05 + (hash2(F.id, 1, 8) - 0.5) * 0.36 + (F.gap < 1.1 ? -0.14 : 0);
      pc.set(x, y, y >= low - 1 ? INK : tone(STONE, k, x, y));
    }
    const n = Math.floor(x / 4);
    const len = 5 + hash2(n, 1, 9) * 7 - Math.abs((x % 4) - 1.5) * 1.1;
    for (let k = 0; k < len; k++) pc.set(x, 4 + k, k === 0 ? MOSS[0] : tone(MOSS, 0.92 - k * 0.075 - (x % 4 === 0 ? 0.16 : 0) - (k > len - 2 ? 0.2 : 0), x, k, 0.2));
    if (4 + len >= low) pc.set(x, Math.round(4 + len), INK);
    if (hash2(x, 2, 9) > 0.7) pc.rect(x, hash2(x, 3, 9) > 0.5 ? 1 : 2, 1, 3, MOSS[hash2(x, 4, 9) > 0.5 ? 0 : 1]);
  }
  for (const x of [9, 31]) {
    pc.rect(x, 1, 2, 2, WHITE);
    pc.set(x + 1, 2, AMBER[1]);
  }
}

// ------------------------------------------------------------------ the heart

const GEM: Pt[] = [[22, 3], [32, 9], [36, 20], [31, 32], [22, 38], [13, 32], [8, 20], [12, 9]];

function paintCore(pc: PixelCanvas, frame: number): void {
  const [DARK, LIT, CRACKED, GONE] = [0, 1, 2, 3].map((n) => n === frame);
  // The hollow where it grew
  rock(pc, [[5, 40], [3, 28], [8, 14], [16, 5], [28, 5], [36, 14], [41, 28], [39, 40]], DEEP, { seed: 3, size: 10, lift: -0.08 });
  if (GONE) {
    rock(pc, [[10, 34], [9, 20], [15, 11], [28, 10], [35, 20], [34, 34], [22, 39]], five2(PIT), { line: null });
    for (const [x, y, h, w] of [[13, 36, 14, 7], [31, 36, 17, 8], [22, 38, 6, 7]]) rock(pc, [[x - w / 2, y], [x - w * 0.1, y - h], [x + w * 0.3, y - h * 0.7], [x + w / 2, y]], five('#ffd890', '#e09848', '#a86034', '#6a3c30', '#3a2428'), { seed: x, size: 6, worn: 0.06 });
    // What was asleep has gone, and left a shoot
    pc.rect(22, 24, 1, 10, MOSS[2]);
    pc.rect(19, 23, 3, 2, MOSS[1]);
    pc.rect(23, 21, 4, 2, MOSS[0]);
    pc.rect(24, 23, 2, 1, MOSS[2]);
  } else {
    const glass = DARK ? five('#ffd070', '#f08c1c', '#c05a18', '#863420', '#4c1e24') : AMBER;
    rock(pc, GEM, glass, { seed: 8, size: 11, lift: DARK ? 0 : 0.1, line: PIT, worn: 0.14 });
    // Something is asleep inside: a leaf that has not opened yet
    for (let k = 0; k < 46; k++) {
      const a = k * 0.21;
      const r = 1.2 + k * 0.15;
      const [x, y] = [22 + Math.cos(a) * r, 19 + Math.sin(a) * r];
      pc.rect(Math.round(x), Math.round(y), 2, k > 26 ? 2 : 1, DARK ? AMBER[1] : LIT || CRACKED ? WHITE : AMBER[0]);
    }
    for (let k = 0; k < 7; k++) pc.rect(28 - k * 0.6, 23 + k, 2, 1, DARK ? AMBER[1] : WHITE);
    if (LIT) for (const [x, y] of [[13, 13], [30, 12], [15, 28]]) pc.rect(x, y, 2, 2, WHITE);
    if (CRACKED) {
      for (const pts of [[[25, 2], [21, 10], [27, 16], [19, 23], [24, 30], [20, 38]], [[27, 16], [36, 18]], [[19, 23], [9, 21]], [[24, 30], [32, 32]]] as Pt[][]) {
        pts.slice(1).forEach((q, i) => {
          pc.line(pts[i][0], pts[i][1], q[0], q[1], PIT);
          pc.line(pts[i][0] + 1, pts[i][1], q[0] + 1, q[1], WHITE);
        });
      }
    }
  }
  // Stones and roots that hold it
  rock(pc, [[2, 41], [3, 32], [9, 29], [15, 35], [16, 41]], STONE, { seed: 12, size: 7 });
  rock(pc, [[28, 41], [30, 35], [36, 29], [41, 32], [42, 41]], STONE, { seed: 13, size: 7, lift: 0.06 });
  rock(pc, [[13, 41], [16, 36], [24, 35], [31, 37], [32, 41]], STONE, { seed: 14, size: 7 });
  if (!GONE) {
    root(pc, [[4, 34], [7, 24], [13, 18]], 1.6);
    root(pc, [[40, 34], [38, 25], [32, 27]], 1.6);
  }
  drape(pc, [[4, 32], [9, 30], [14, 35]], 7, 15, MOSS, 3, true);
  drape(pc, [[30, 35], [36, 30], [40, 32]], 7, 16, MOSS, 3, true);
  pc.outline(INK);
}

/** A clod, torn off with everything that lived on it. */
function paintShot(pc: PixelCanvas, frame: number): void {
  const soil = five('#d89a60', '#a06c44', '#74483a', '#4c3038', '#2e2030');
  const P = (pts: Pt[]) => turned(pts, [15, 15], frame ? 160 : 0);
  for (const l of [[[9, 19], [8, 23], [4, 25]], [[17, 21], [19, 25], [18, 27]], [[22, 18], [25, 22]]] as Pt[][]) root(pc, P(l), 1.1);
  rock(pc, P([[4, 12], [8, 6], [18, 5], [25, 9], [26, 16], [20, 22], [11, 23], [5, 18]]), soil, { seed: 5 + frame, size: 8, lift: 0.03, worn: 0.18 });
  for (const [x, y, r] of [[18, 17, 3.6], [9, 19, 2]]) {
    const [a, b] = P([[x, y]])[0];
    rock(pc, [[a - r, b], [a - r * 0.4, b - r], [a + r, b - r * 0.5], [a + r * 0.6, b + r]], STONE, { seed: x, size: 5, lift: 0.1 });
  }
  if (frame) {
    // Upside down, the grass hangs
    drape(pc, [[6, 21], [12, 23], [20, 22], [26, 17]], 6, 9, MOSS, 3);
  } else turf(pc, 3, 27, 3, 16, 8, 9);
  pc.outline(INK);
}

// ------------------------------------------------------------------ the land

const HAZE = c('#c4e6ea');
const hazy = (t: Clay, k: number, to = HAZE) => t.map((v) => mix(v, to, k)) as Clay;
const SOIL = five('#cf9258', '#a06a42', '#784a38', '#523234', '#36222c');
const BARK = five('#d8a070', '#a87450', '#7a5040', '#523636', '#35242e');

function paintSky(pc: PixelCanvas): void {
  const cols = ['#2f7fd8', '#4794e4', '#62aaee', '#82c0f4', '#a4d5f6', '#c4e7f4', '#e0f3ea', '#f7f6d8', '#ffeec0'].map((k) => c(k));
  for (let y = 0; y < pc.h; y++) {
    const t = Math.min(1, y / 176) * (cols.length - 1);
    for (let x = 0; x < pc.w; x++) pc.set(x, y, cols[Math.min(cols.length - 1, Math.floor(t + (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16))]);
  }
}

/** One dimension noise that comes back after `w`. */
const loop = (x: number, w: number, cell: number, seed: number) => {
  const n = Math.round(w / cell);
  return noise2((x / w) * n, 0.5, seed, n);
};

/** Distance to `to` going around. */
const near = (x: number, to: number, w: number) => ((((x - to) % w) + w * 1.5) % w) - w / 2;

/** Mountains: each one is a top, with its height and how wide it is. */
function peaks(pc: PixelCanvas, base: number, low: number, tops: Array<[number, number, number]>, seed: number, tones: Clay, snow: number): void {
  const w = pc.w;
  for (let x = 0; x < w; x++) {
    let h = 0;
    let side = 0;
    let top = 1;
    const shake = (loop(x, w, 14, seed) - 0.5) * 8;
    for (const [px, tall, half] of tops) {
      const d = near(x, px, w) + shake;
      const v = tall * (1 - Math.abs(d) / half);
      if (v > h) {
        h = v;
        side = d / half;
        top = tall;
      }
    }
    h += loop(x, w, 5, seed + 1) * 4;
    for (let y = base - low; y < h; y++) {
      const v = y / top;
      // Ridges that go down from the top, with the sun on their right
      const fold = noise2(((x + (top - y) * (side > 0 ? -0.55 : 0.5)) / w) * 42, y / 40, seed + 2, 42);
      const lit = side > (fold - 0.5) * 0.55;
      const k = v > snow + (fold - 0.5) * 0.3 ? (lit ? 0 : 1) : lit ? (fold > 0.62 ? 3 : 2) : fold > 0.7 ? 3 : 4;
      // The mist of the valley goes up to their feet
      pc.set(x, Math.round(base - y), v < 0.3 && (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16 > v * 3.4 ? HAZE : tones[k]);
    }
  }
}

/** A footprint as big as a village, full of rain. It points to the right. */
function footprint(pc: PixelCanvas, x: number, y: number, r: number, flat: number, side: number): void {
  const [bank, shore, water, deep, shine] = ['#6d9c78', '#f2eebc', '#7cc6ee', '#4f9fdc', '#f4fffb'].map((k) => c(k));
  const parts: Array<[number, number, number, number]> = [[-0.55, 0.02, 0.4, 0.42], [-0.1, 0.14 * side, 0.5, 0.3], [0.4, -0.04 * side, 0.4, 0.62], [0.98, -0.66 * side, 0.2, 0.17], [1.08, -0.3 * side, 0.15, 0.11], [1.07, 0, 0.14, 0.1], [1.01, 0.28 * side, 0.13, 0.1], [0.92, 0.55 * side, 0.12, 0.09]];
  const dist = (dx: number, dy: number) => {
    let d = 9;
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      const u = (dx - p[0]) / p[2];
      const v = (dy - p[1]) / p[3];
      d = Math.min(d, u * u + v * v);
    }
    return d;
  };
  // First how far each point is from the water, and then its color
  const [x0, wide, y0, tall] = [Math.floor(-r), Math.ceil(r * 2.3), Math.floor(-r * flat) - 2, Math.ceil(r * flat * 2) + 4];
  const d = new Float32Array(wide * tall);
  for (let j = 0; j < tall; j++) for (let i = 0; i < wide; i++) d[j * wide + i] = dist((x0 + i) / r, (y0 + j) / r / flat);
  for (let j = 2; j < tall; j++) {
    for (let i = 0; i < wide; i++) {
      const v = d[j * wide + i];
      const px = (((Math.round(x) + x0 + i) % pc.w) + pc.w) % pc.w;
      const py = Math.round(y) + y0 + j;
      if (v >= 1) {
        // The edge that was pushed up by the weight
        if (d[(j - 1) * wide + i] < 1) pc.set(px, py, shore);
        continue;
      }
      const wall = r > 18 && d[(j - (x0 + i > r * 0.82 ? 1 : 2)) * wide + i] >= 1;
      const band = noise2((x + x0 + i) / 9, py, 7);
      pc.set(px, py, wall ? bank : v > 0.72 ? water : band > 0.76 ? shine : band > 0.5 ? water : deep);
    }
  }
}

/** A cloud with a flat base, painted column by column: each one knows how high its puffs go. */
function cloud(pc: PixelCanvas, x: number, y: number, s: number, seed: number): void {
  const n = 5 + Math.floor(s / 8);
  const puffs = Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1) - 0.5;
    return [x + t * s * 1.7, s * (0.32 - Math.abs(t) * 0.3) * (0.8 + hash2(i, 3, seed) * 0.5)] as Pt;
  });
  const high = (px: number, k: number, up: number) => {
    let h = 0;
    for (const [cx, q] of puffs) {
      const d = (q * k) ** 2 - (px - cx - (1 - k) * q * 0.5) ** 2;
      if (d > 0) h = Math.max(h, q * 0.6 + Math.sqrt(d) + up);
    }
    return Math.round(h);
  };
  for (let px = Math.floor(x - s); px <= x + s; px++) {
    const h = high(px, 1, 0);
    if (!h) continue;
    const lit = high(px, 0.84, 1);
    pc.rect(px, y - h, 1, h, c('#cfe5f5'));
    if (lit > 4) pc.rect(px, y - Math.min(h, lit), 1, Math.min(h, lit) - 4 + Math.round(noise1(px / 5, seed) * 2), WHITE);
  }
}

function paintFar(pc: PixelCanvas): void {
  const w = pc.w;
  for (const [x, y, s, n] of [[70, 50, 34, 3], [252, 34, 42, 5], [360, 62, 30, 8], [168, 66, 26, 9]]) repeat(pc, x, s * 1.4, (k) => cloud(pc, k, y, s, n));
  peaks(pc, 92, 74, [[30, 62, 92], [150, 78, 110], [232, 58, 80], [318, 74, 104], [392, 54, 70]], 31, five('#ffffff', '#d2e6f6', '#a4c6ea', '#95b9e2', '#86abd8'), 0.66);
  peaks(pc, 92, 74, [[84, 40, 78], [196, 34, 66], [276, 42, 80], [364, 38, 72], [416, 33, 56]], 37, five('#ffffff', '#ffffff', '#8cb8d6', '#7eabcc', '#709fc0'), 2);
  // The valley: strips of meadow, clearer when they are farther
  const [mist, far, field, wood, woodL, sun] = ['#c6e6dc', '#aedbae', '#93cb88', '#5f9f82', '#7fb98f', '#cfe88e'].map((k) => c(k));
  for (let x = 0; x < w; x += 2) {
    const y0 = 71 + Math.round(loop(x, w, 60, 41) * 4);
    for (let y = y0; y < pc.h; y++) {
      const t = (y - 71) / 79;
      const n = noise2((x / w) * 14, y / (3 + t * 14), 43, 14);
      pc.rect(x, y, 2, 1, y < y0 + 2 ? mist : n > 0.7 ? sun : n > 0.4 && t > 0.12 ? field : far);
    }
  }
  // Woods, as small as grass
  for (let i = 0; i < 110; i++) {
    const row = Math.floor(hash2(i, 1, 46) * 5);
    const x = Math.floor((hash2(row, 2, 46) + 0.42 * hash2(i, 3, 46) + (i % 2) * 0.5) * w);
    const y = 77 + row * 12 + Math.floor(hash2(i, 4, 46) * 4);
    const r = 2 + row * 0.9;
    for (let k = -Math.floor(r); k <= r; k++) {
      const h = Math.sqrt(Math.max(0, 1 - (k / r) ** 2)) * r * 1.3;
      for (let q = 0; q < h; q++) pc.set((x + k + w) % w, y - q, k > 0 && q > h * 0.4 ? woodL : wood);
    }
  }
  // Somebody walked here, long ago, and it was not small
  footprint(pc, 8, 80, 15, 0.3, 1);
  footprint(pc, 70, 87, 22, 0.34, -1);
  footprint(pc, 150, 84, 27, 0.34, 1);
  footprint(pc, 240, 95, 35, 0.38, -1);
  footprint(pc, 342, 98, 42, 0.4, 1);
  footprint(pc, 92, 113, 48, 0.4, -1);
}

const LEAF = five('#f0f58a', '#c0e25a', '#83c04a', '#4a9450', '#2f6e54');

/** A treetop: balls of leaves, each one with its light and its shade, the first ones behind. */
function crown(pc: PixelCanvas, balls: Array<[number, number, number]>, tones: Clay, seed: number): void {
  const t = Math.min(...balls.map(([, y, q]) => y - q));
  const b = Math.max(...balls.map(([, y, q]) => y + q));
  for (const [bx, by, q] of balls) {
    const low = ((by - t) / (b - t)) * 0.2;
    for (let y = Math.floor(by - q - 1); y <= by + q + 1; y++) {
      for (let x = Math.floor(bx - q - 1); x <= bx + q + 1; x++) {
        const u = (x - bx) / q;
        const v = (y - by) / q;
        const j = (hash2(x >> 1, y >> 1, seed) - 0.5) * 0.36;
        const d = u * u + v * v + j;
        if (d > 1) continue;
        pc.set(x, y, tone(tones, 0.5 + u * 0.32 - v * 0.42 - low + j * 0.5, x, y, 0));
      }
    }
  }
}

/** A birch: white skin with black marks, and a top that lets the light through. */
function birch(pc: PixelCanvas, x: number, base: number, h: number, seed: number, haze: number, to?: RGBA): void {
  const [skin, shade, mark] = ['#fbf6ea', '#c3c6cc', '#4a4454'].map((k) => mix(c(k), to ?? HAZE, haze));
  const bend = (hash2(seed, 1, 3) - 0.5) * 9;
  const cx = (y: number) => x + bend * ((base - y) / h) ** 2;
  const r = h * 0.15;
  const top = base - h + r;
  const leaves = hazy(LEAF, haze, to);
  crown(pc, [[cx(top) - r * 0.7, top + r * 2.6, r * 0.8], [cx(top) + r * 0.8, top + r * 2.3, r * 0.85], [cx(top), top + r * 1.4, r]], [leaves[2], leaves[3], leaves[3], leaves[4], leaves[4]], seed + 9);
  const half = Math.max(1, h * 0.028);
  for (let y = Math.round(base - h * 0.75); y <= base; y++) {
    const w = half * (0.6 + 0.5 * (1 - (base - y) / h));
    const m = cx(y);
    for (let k = Math.round(m - w); k <= Math.round(m + w); k++) pc.set(k, y, (y * 3 + seed) % 11 < 1 + ((k + y) & 1) && hash2(y, seed, 4) > 0.25 ? mark : k < m - w * 0.2 ? shade : skin);
  }
  for (const [dy, d] of [[0.5, 1], [0.6, -1]]) for (let k = 0; k < r; k++) pc.set(Math.round(cx(base - h * dy) + k * d), Math.round(base - h * dy - k * 0.9), shade);
  const m = cx(top);
  crown(pc, [[m - r * 0.2, top + r * 0.4, r], [m + r * 0.9, top + r * 1.3, r * 0.8], [m - r * 1.15, top + r * 1.4, r * 0.75], [m + r * 0.1, top + r * 1.9, r * 0.72], [m + r * 1.25, top + r * 2.5, r * 0.55], [m - r * 1.1, top + r * 2.6, r * 0.58]], leaves, seed);
}

function paintMid(pc: PixelCanvas): void {
  const w = pc.w;
  const hill = (x: number) => 15 + loop(x, w, 112, 61) * 22 + loop(x, w, 28, 62) * 5;
  const back = (x: number) => 20 + loop(x, w, 93, 63) * 22;
  // The wood behind: only its shape, with mist between
  const dim = five('#9fd0b0', '#86c0a6', '#74b09c', '#68a494', '#5e998c');
  for (let i = 0; i < 46; i++) {
    const x = (i / 46) * w + hash2(i, 1, 64) * 8;
    const open = Math.min(...[178, 372, 548].map((g) => Math.abs(near(x, g, w))));
    if (open < 52) continue;
    const h = 24 + hash2(i, 2, 64) * 22;
    repeat(pc, x, 14, (k) => pine(pc, k, Math.round(170 - back(x) + 8), h, h * 0.27, i, dim));
  }
  const strip = five('#c4e29a', '#a6d290', '#8fc48c', '#7ab48a', '#6aa588');
  for (let x = 0; x < w; x++) {
    const h = Math.round(back(x));
    for (let y = 0; y < h - Math.floor(hill(x)) + 1; y++) pc.set(x, 170 - h + y, strip[y < 2 ? 0 : noise2((x / w) * 40, y / 4, 65, 40) > 0.6 ? 1 : 2]);
  }
  // Trees of the hill in front
  const PINES = hazy(PINE, 0.3);
  for (const [x, h] of [[20, 84], [44, 106], [66, 76], [256, 74], [276, 100], [296, 82], [446, 92], [472, 112], [494, 80]]) repeat(pc, x, 26, (k) => pine(pc, k, Math.round(170 - hill(x) + 5), h, h * 0.24, x, PINES));
  for (const [x, h] of [[84, 92], [102, 72], [238, 88], [318, 96], [428, 76], [514, 90]]) birch(pc, x, Math.round(170 - hill(x) + 5), h, x, 0.24);
  const grass = hazy(five('#e2f27a', '#abd758', '#7dbc56', '#58a060', '#458a62'), 0.22);
  for (let x = 0; x < w; x++) {
    const h = Math.round(hill(x));
    const slope = hill(x + 4) - hill(x - 4);
    for (let y = 0; y < h; y++) {
      const n = noise2((x / w) * 35, y / 4, 66, 35);
      const light = 0.72 - slope * 0.03 - (y / h) * 0.4 + (n - 0.5) * 0.34;
      pc.set(x, 170 - h + y, y < 2 ? grass[0] : tone(grass, light, x, y, 0.4));
    }
  }
  for (let i = 0; i < 90; i++) {
    const x = Math.floor(hash2(i, 1, 68) * w);
    const y = 170 - Math.floor(hash2(i, 2, 68) * (hill(x) - 5));
    pc.rect(x, y, 2, 1, i % 3 ? c('#f6fbe8') : c('#ffe58a'));
  }
  // Boulders and bushes, to know where the ground is
  const stone = hazy(STONE, 0.3);
  for (const [x, y, r] of [[150, 158, 9], [166, 162, 6], [366, 157, 11], [390, 162, 6], [544, 160, 8]]) {
    rock(pc, [[x - r, y + r * 0.6], [x - r * 0.8, y - r * 0.3], [x - r * 0.1, y - r * 0.8], [x + r * 0.8, y - r * 0.4], [x + r, y + r * 0.6]], stone, { seed: x, size: 8, line: grass[4] });
    drape(pc, [[x - r * 0.9, y - r * 0.2], [x - r * 0.1, y - r * 0.8], [x + r * 0.7, y - r * 0.5]], 5, x, grass, 3);
  }
  const bush = hazy(LEAF, 0.2);
  for (const [x, r] of [[24, 9], [124, 8], [206, 10], [344, 9], [404, 8], [468, 10], [530, 7]]) crown(pc, [[x - r, 169, r * 0.7], [x + r, 168, r * 0.75], [x, 166, r]], [bush[1], bush[2], bush[3], bush[4], bush[4]], x);
}

const LAND_BOTTOM = '#2a1a24';

function paintGround(pc: PixelCanvas): void {
  const w = pc.w;
  const last = c(LAND_BOTTOM);
  for (let x = 0; x < w; x++) {
    const wave = loop(x, w, 24, 71) * 7;
    for (let y = 6; y < pc.h; y++) {
      const n = noise2((x / w) * 24, y / 5, 72, 24) * 0.6 + noise2((x / w) * 64, y / 2.4, 73, 64) * 0.4;
      // Beds of earth, each one darker
      const bed = Math.floor((y + wave) / 17);
      const seam = (y + wave) % 17 < 1.2;
      const light = 0.76 - bed * 0.13 + (n - 0.5) * 0.42 - (seam ? 0.16 : 0);
      pc.set(x, y, y > 72 && (y - 72) / 17 > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16 ? last : tone(SOIL, light, x, y, 0.5));
    }
  }
  for (const [x, y, r, n] of [[24, 28, 8, 1], [62, 42, 11, 2], [104, 26, 6, 3], [128, 50, 9, 4], [164, 32, 10, 5], [92, 62, 7, 6], [38, 60, 6, 7], [178, 60, 7, 8], [146, 22, 4, 9], [48, 22, 4, 10]]) {
    rock(pc, [[x - r, y + r * 0.2], [x - r * 0.6, y - r * 0.6], [x + r * 0.3, y - r * 0.7], [x + r, y - r * 0.1], [x + r * 0.7, y + r * 0.6], [x - r * 0.4, y + r * 0.7]], y > 45 ? hazy(STONE, 0.35, SOIL[4]) : hazy(STONE, 0.1, SOIL[3]), { seed: n, size: 7, line: SOIL[4] });
  }
  for (const [x, l] of [[12, 22], [82, 26], [118, 18], [184, 20]]) root(pc, [[x, 8], [x + 3, 8 + l * 0.4], [x - 2, 8 + l * 0.7], [x + 2, 8 + l]], 1.5);
  // Bits of amber: it sleeps under all the valley
  for (const [x, y] of [[74, 26], [140, 38], [20, 48]]) {
    pc.rect(x, y, 3, 3, AMBER[2]);
    pc.rect(x + 1, y, 2, 1, AMBER[0]);
    pc.rect(x, y + 3, 3, 1, SOIL[4]);
  }
  // Grass: an edge that is seen from far away, and blades that fall over the earth
  for (let x = 0; x < w; x++) {
    const n = Math.floor(x / 4);
    const len = 8 + loop(x, w, 16, 74) * 4 + hash2(n, 1, 75) * 5 - Math.abs((x % 4) - 1.5) * 1.3;
    for (let y = 0; y < len; y++) pc.set(x, y, y < 1 ? c('#fbffb0') : y < 3 ? MOSS[0] : tone(MOSS, 0.86 - y * 0.058 - (x % 4 === 0 ? 0.14 : 0) - (y > len - 2 ? 0.24 : 0), x, y, 0.3));
    pc.set(x, Math.ceil(len), SOIL[4]);
  }
}

function paintRock(pc: PixelCanvas, frame: number): void {
  rock(pc, [[2, 24], [2, 12], [7, 5], [15, 3], [21, 7], [24, 15], [24, 24]], STONE, { seed: 7, size: 10, lift: 0.05, worn: 0.18, line: null });
  turf(pc, 3, 22, 0, 12, 7, 5);
  if (frame) {
    crack(pc, [[15, 4], [12, 10], [16, 14], [12, 22]], false);
    crack(pc, [[16, 14], [22, 17]], false);
    crack(pc, [[12, 10], [6, 13]], false);
  }
  pc.outline(INK);
}

function paintWall(pc: PixelCanvas, frame: number): void {
  // Stones put one over another without mortar, by hands that are not here
  const rowsOf: Array<[number, number, number[]]> = [[54, 65, [2, 13, 23]], [43, 54, [2, 9, 23]], [32, 43, [3, 14, 23]], [21, 32, [2, 11, 23]], [11, 21, [3, 13, 22]], [3, 11, [5, 19]]];
  rowsOf.forEach(([y0, y1, xs], n) => {
    for (let i = 0; i + 1 < xs.length; i++) {
      const [a, b] = [xs[i], xs[i + 1]];
      if (frame && n === 2 && i === 1) {
        pc.rect(a, y0, b - a, y1 - y0, PIT);
        continue;
      }
      rock(pc, [[a, y1], [a, y0 + 2], [a + 2, y0], [b - 2, y0 + (i ? 1 : 0)], [b, y0 + 3], [b, y1]], (n + i) % 3 === 0 ? BRICK : STONE, { seed: n * 5 + i, size: 7, lift: 0.04 + i * 0.05, worn: 0.1, line: INK });
    }
  });
  crack(pc, [[17, 4], [13, 14], [18, 23], [11, 34], [16, 46], [12, 58], [15, 64]], false);
  if (frame) {
    crack(pc, [[13, 14], [5, 20], [4, 30]], false);
    crack(pc, [[16, 46], [22, 52], [21, 62]], false);
    crack(pc, [[11, 34], [4, 42], [7, 54]], false);
  }
  turf(pc, 3, 23, 0, 14, 7, 6);
  drape(pc, [[3, 12], [10, 5]], 14, 8, MOSS, 3, true);
}

/** A trunk that fell between two trees and never got to the ground. */
function paintBeam(pc: PixelCanvas): void {
  const w = 24;
  for (const x of [5, 18]) {
    for (let y = 0; y < 12; y++) {
      const k = Math.round(x + Math.sin(y * 0.5 + x) * 1.2);
      pc.rect(k - 1, y, 4, 1, INK);
      pc.rect(k, y, 2, 1, (y + x) % 3 ? ROOT[1] : ROOT[3]);
    }
  }
  for (let x = 0; x < w; x++) {
    for (let y = 9; y < 38; y++) {
      const v = (y - 10) / 26;
      const groove = noise2((x / w) * 4, y * 0.62, 81, 4);
      const light = 0.86 - v * 0.66 + (groove - 0.5) * 0.66;
      pc.set(x, y, y === 9 || y === 37 ? INK : y === 36 ? BARK[4] : tone(BARK, light, x, y, 0.3));
    }
  }
  // A knot, and the light of the moss above
  for (let a = 0; a < 26; a++) {
    const t = a / 4;
    pc.set(Math.round(12 + Math.cos(t) * (1 + t * 0.7)), Math.round(25 + Math.sin(t) * (0.6 + t * 0.5)), a % 5 ? BARK[4] : BARK[1]);
  }
  for (let x = 0; x < w; x++) {
    const n = Math.floor(x / 4);
    const len = 7 + hash2(n, 1, 83) * 9 - Math.abs((x % 4) - 1.5) * 1.6;
    for (let k = 0; k < len; k++) pc.set(x, 8 + k, tone(MOSS, 0.95 - k * 0.055 - (x % 4 === 0 ? 0.18 : 0) - (k > len - 2 ? 0.2 : 0), x, k, 0.2));
    if (pc.alpha(x, 7) === 0) pc.set(x, 7, INK);
    // The low edge, straight: here you have to go down
    pc.set(x, 38, x % 8 < 3 ? MOSS[2] : INK);
    if (x % 8 === 1) pc.set(x, 39, MOSS[3]);
  }
}

function paintPlat(pc: PixelCanvas): void {
  for (let x = 0; x < 24; x++) {
    const low = 9 + Math.round(loop(x, 24, 6, 91) * 3);
    for (let y = 0; y < low; y++) pc.set(x, y, tone(SOIL, 0.7 - y * 0.05 + (hash2(x >> 1, y >> 1, 92) - 0.5) * 0.3, x, y));
    pc.set(x, low, INK);
    const n = Math.floor(x / 4);
    const len = 4 + hash2(n, 1, 93) * 3 - Math.abs((x % 4) - 1.5) * 0.9;
    for (let y = 0; y < len; y++) pc.set(x, y, y < 1 ? c('#fbffb0') : tone(MOSS, 0.96 - y * 0.11 - (x % 4 === 0 ? 0.16 : 0), x, y, 0.2));
  }
  // Roots that hold it, below
  for (const [x, l] of [[4, 4], [13, 3], [20, 5]]) for (let k = 0; k < l; k++) {
    pc.rect(x - 1 + (k >> 1), 9 + k, 3, 1, INK);
    pc.set(x + (k >> 1), 9 + k, ROOT[k < 2 ? 1 : 2]);
  }
  for (let x = 0; x < 24; x++) if (Math.abs(Math.sin((x / 24) * Math.PI * 2)) < 0.96) pc.set(x, 8 + Math.round(Math.sin((x / 24) * Math.PI * 4)), ROOT[1]);
}

function paintWeak(pc: PixelCanvas): void {
  const wood = five('#e8cf9c', '#bfa078', '#94765e', '#665050', '#40343c');
  // Two planks for each stretch, each one bent in its own way, with holes between them
  for (const [x0, x1, dy, n] of [[0, 10, 0, 1], [12, 23, 0, 2]]) {
    for (let x = x0; x < x1; x++) {
      const chew = Math.round(hash2(x, n, 95) * 2);
      const low = 6 + (x === x0 || x === x1 - 1 ? -chew - 1 : 0);
      for (let y = dy; y < low; y++) pc.set(x, y, y === 0 ? wood[0] : (y === 3 && hash2(x >> 1, n, 96) > 0.3) || (x + n * 3) % 9 === 4 ? wood[3] : wood[y > 3 ? 2 : 1]);
      pc.set(x, low, INK);
    }
  }
  pc.rect(5, 2, 3, 2, PIT);
  pc.rect(17, 3, 2, 3, PIT);
  // The rope under it, that is about to break
  for (let x = 0; x < 24; x++) {
    const y = 8 + Math.round(Math.sin((x / 24) * Math.PI * 2) * 1.4);
    if (x === 11) continue;
    pc.rect(x, y - 1, 1, 3, INK);
    pc.set(x, y, x % 3 ? ROOT[0] : ROOT[2]);
  }
  for (const [x, l] of [[3, 3], [10, 4], [20, 2]]) pc.rect(x, 10, 1, l, wood[3]);
}

function paintSpring(pc: PixelCanvas, frame: number): void {
  const cap = five('#ffc49a', '#ff7a5c', '#e2404c', '#a02648', '#5e1a3c');
  const [y, h, half] = frame ? [2, 11, 13] : [8, 9, 15];
  rock(pc, frame ? [[12, 11], [22, 11], [21, 17], [24, 21.9], [10, 21.9], [13, 17]] : [[11, 15], [23, 15], [25, 21.9], [9, 21.9]], PALE, { seed: 3, size: 6, hard: 0.3, line: INK });
  for (let x = -half; x <= half; x++) {
    const v = Math.sqrt(1 - (x / (half + 0.5)) ** 2);
    const top = Math.round(y + h * (1 - v) * 0.9);
    const low = Math.round(y + h - 1 + v * 2);
    for (let k = top; k <= low; k++) pc.set(17 + x, k, k > low - 2 ? (x % 3 === 0 ? PALE[3] : PALE[1]) : tone(cap, 0.96 - ((k - top) / h) * 0.72 + (x / half) * 0.22, x + 40, k, 0.4));
  }
  for (const [x, dy, r] of [[-8, 4, 1.6], [0, 2, 2.2], [8, 4, 1.8], [-3, 7, 1.2], [5, 7, 1.2]]) pc.disc(17 + x, y + dy, r, PALE[x > 2 ? 0 : 1]);
  if (frame) for (const [x, k] of [[2, 7], [31, 6], [4, 13], [29, 13]]) pc.rect(x, k, 1, 3, AMBER[0]);
  for (const x of [5, 8, 26, 29]) pc.rect(x, 19 + (x % 2), 1, 3, MOSS[x % 2]);
  pc.outline(INK);
}

/** A bush that woke up in a bad mood. It looks to the left. */
function paintCritter(pc: PixelCanvas, frame: number): void {
  const hit = frame === 2;
  const up = frame === 1 ? 1 : 0;
  // Legs of twig, with feet
  for (const [x, f] of [[10, frame === 0 ? -3 : 2], [21, frame === 0 ? 3 : -2]]) {
    const lift = (frame === 1) === (x === 10) ? 2 : 0;
    pc.line(x, 17, x + f, 23 - lift, ROOT[1]);
    pc.line(x + 1, 17, x + f + 1, 23 - lift, ROOT[2]);
    pc.rect(x + f - 3, 23 - lift, 5, 2, ROOT[1]);
    pc.rect(x + f - 3, 24 - lift, 5, 1, ROOT[3]);
  }
  const y = 12 - up;
  // It keeps the color of autumn: among so much green it has to be seen
  const coat = five('#ffe07a', '#f8a63c', '#d86a2e', '#9c3f34', '#58283a');
  crown(pc, hit ? [[17, 12, 8], [10, 13, 5], [24, 12, 5.5], [18, 7, 5]] : [[16, y, 8.5], [8, y + 2, 5.5], [24, y + 1, 6], [13, y - 4, 4.6], [21, y - 4, 4.6]], coat, 5);
  // A face in the shadow of the leaves
  for (const x of [7, 14]) {
    pc.rect(x - 2, y - 1, 6, 6, coat[4]);
    pc.rect(x - 3, y, 7, 4, coat[4]);
  }
  if (hit) {
    for (const x of [6, 13]) {
      pc.line(x, y, x + 3, y + 3, AMBER[0]);
      pc.line(x + 3, y, x, y + 3, AMBER[0]);
    }
    for (const [x, k] of [[3, 3], [28, 4], [30, 9], [6, 1], [1, 9]]) pc.rect(x, k, 2, 2, coat[x % 2]);
    pc.rect(8, y + 6, 5, 2, PIT);
  } else {
    for (const x of [6, 13]) {
      pc.rect(x, y, 3, 4, WHITE);
      pc.rect(x, y + 1, 2, 2, INK);
    }
    // Brows that meet
    for (const [d, k] of [[0, coat[4]], [-1, MOSS[2]], [-2, MOSS[1]]] as Array<[number, RGBA]>) {
      pc.line(4, y - 1 + d, 9, y + 1 + d, k);
      pc.line(12, y + 1 + d, 17, y - 1 + d, k);
    }
    // A mouth that goes down, with a tooth
    pc.rect(8, y + 6, 6, 1, PIT);
    pc.rect(7, y + 7, 2, 1, PIT);
    pc.rect(13, y + 7, 2, 1, PIT);
    pc.rect(10, y + 6, 1, 2, WHITE);
  }
  // Berries
  for (const [x, k] of [[22, y - 5], [26, y + 1], [20, y + 3]]) {
    pc.rect(x, k, 2, 2, c('#7c3ab8'));
    pc.set(x + 1, k, c('#e0b0ff'));
  }
  pc.outline(INK);
}

/** A leaf of fern, from its foot to its curled tip. */
function fern(pc: PixelCanvas, x: number, y: number, dx: number, dy: number, tones: Clay): void {
  const n = Math.round(Math.hypot(dx, dy) * 1.2);
  const sx = Math.sign(dx);
  const at = (t: number): Pt => [x + dx * t * (0.3 + 0.7 * t), y - dy * Math.sin(t * 2) * 1.05];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const [px, py] = at(t);
    const [qx, qy] = at(t + 0.04);
    const l = Math.hypot(qx - px, qy - py) || 1;
    const [ux, uy] = [(qx - px) / l, (qy - py) / l];
    // Leaflets on both sides, that look toward the tip
    if (i % 3 === 0 && t > 0.12) {
      const long = Math.sin(Math.min(1, t * 0.9 + 0.12) * Math.PI) * 7 + 1;
      for (const d of [-1, 1]) for (let k = 1; k < long; k++) {
        const [lx, ly] = [Math.round(px + ux * k * 0.55 - uy * k * d * 0.85), Math.round(py + uy * k * 0.55 + ux * k * d * 0.85)];
        const up = d * sx < 0;
        pc.set(lx, ly, tones[up ? (k > long * 0.45 ? 0 : 1) : 2]);
        if (k < long * 0.6) pc.set(lx + sx, ly, tones[up ? 1 : 3]);
      }
    }
    pc.set(Math.round(px), Math.round(py), tones[4]);
    pc.set(Math.round(px) + 1, Math.round(py), tones[3]);
  }
}

function paintDeco(pc: PixelCanvas, frame: number): void {
  const edge = c('#1d4a4a');
  if (frame === 0) {
    birch(pc, 45, 83, 62, 5, 0.08);
    birch(pc, 24, 83, 80, 8, 0);
  } else if (frame === 1) {
    pine(pc, 44, 83, 60, 16, 4, hazy(PINE, 0.1), 0);
    pine(pc, 23, 83, 80, 20, 7, PINE, 0);
  } else if (frame === 2) {
    // A door of a town that is not here
    const block = (x: number, y: number, w: number, h: number, n: number) => rock(pc, [[x, y + h], [x, y + 1], [x + 2, y], [x + w - 1, y], [x + w, y + 2], [x + w, y + h]], n % 3 ? BRICK : PALE, { seed: n, size: 8, worn: 0.08, lift: 0.02 });
    for (let i = 0; i < 6; i++) block(8 + (i % 2), 72 - i * 10.4, 12, 10, i);
    for (let i = 0; i < 4; i++) block(43 - (i % 2), 72 - i * 10.4, 12, 10, i + 9);
    for (const [a, n] of [[200, 1], [222, 2], [245, 3], [268, 4]]) {
      const [k, s] = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)];
      const [bx, by] = [31.5 + k * 18, 24 + s * 15];
      rock(pc, turned([[bx - 5.5, by - 4.5], [bx + 5.5, by - 4.5], [bx + 4, by + 4.5], [bx - 4, by + 4.5]], [bx, by], a + 90), BRICK, { seed: n + 20, size: 8, worn: 0.08, lift: 0.04 });
    }
    block(26, 75, 11, 8, 30);
    turf(pc, 8, 42, 0, 36, 4, 31);
    drape(pc, [[9, 30], [16, 22]], 26, 32, MOSS, 4, true);
    drape(pc, [[42, 42], [54, 41]], 13, 33, MOSS, 4, true);
    for (const [x, y] of [[13, 38], [10, 32], [48, 48]]) pc.rect(x, y, 2, 2, c('#ff9ab4'));
  } else {
    for (const [dx, dy] of [[-24, 38], [25, 42], [-13, 60], [12, 64]]) fern(pc, 32, 83, dx, dy, PINE);
    for (const [dx, dy] of [[-26, 20], [26, 22], [-17, 44], [18, 40], [2, 48]]) fern(pc, 32, 83, dx, dy, MOSS);
    // Bells of foxglove
    for (const [x, h] of [[12, 44], [50, 38]]) {
      pc.rect(x, 83 - h, 1, h, MOSS[2]);
      for (let k = 0; k < h * 0.62; k += 4) for (const d of [-1, 1]) {
        const s = 1 + (k / h) * 3;
        pc.rect(x + (d > 0 ? 1 : -s), 84 - h + k + (d > 0 ? 2 : 0), s, 3, c(d > 0 ? '#e487e0' : '#a855c0'));
        pc.set(x + (d > 0 ? 1 : -1), 86 - h + k + (d > 0 ? 2 : 0), c('#ffe0f6'));
      }
    }
  }
  if (frame !== 3) for (const x of [6, 12, 17, 30, 36, 47, 52, 57]) for (const [d, h] of [[0, 6], [1, 4], [-1, 3]]) pc.rect(x + d, 84 - h - (x % 3), 1, h + (x % 3), MOSS[(x + d) % 3 === 0 ? 0 : 2]);
  pc.outline(edge);
}

function paintBeacon(pc: PixelCanvas, frame: number): void {
  const LIT = frame === 1;
  rock(pc, [[6, 58], [7, 34], [6, 16], [11, 5], [20, 2], [27, 9], [28, 30], [29, 58]], LIT ? five('#ffdf98', '#d8ae70', '#8f7a68', '#5a5462', '#343a52') : STONE, { seed: 5, size: 11, lift: LIT ? -0.08 : 0.02, worn: 0.16, line: INK });
  // The rune: the foot that made the valley
  const rune = (dx: number, dy: number, grow: number, k: RGBA) => {
    for (const [x, y, rx, ry] of [[17, 38, 3.2, 4], [16.4, 32, 2.4, 4], [17.4, 26, 4.4, 4.2], [13, 19, 1.3, 1.6], [16, 17, 1.3, 1.8], [19.4, 17.2, 1.3, 1.8], [22.4, 19.4, 1.1, 1.6]]) {
      for (let yy = Math.floor(y - ry - 2); yy <= y + ry + 2; yy++) for (let xx = Math.floor(x - rx - 2); xx <= x + rx + 2; xx++) if (((xx - x) / (rx + grow)) ** 2 + ((yy - y) / (ry + grow)) ** 2 <= 1) pc.set(xx + dx, yy + dy, k);
    }
  };
  if (LIT) {
    rune(0, 0, 1.7, AMBER[3]);
    rune(0, 0, 0.8, AMBER[1]);
    rune(0, 0, 0, AMBER[0]);
  } else {
    rune(1, 1, 0.3, STONE[0]);
    rune(0, 0, 0.3, SEAM);
    rune(0, 1, -0.6, STONE[4]);
  }
  rock(pc, [[2, 59], [3, 52], [9, 50], [14, 54], [15, 59]], STONE, { seed: 8, size: 7, line: INK });
  rock(pc, [[20, 59], [22, 53], [28, 51], [32, 55], [32, 59]], STONE, { seed: 9, size: 7, line: INK });
  turf(pc, 3, 14, 48, 58, 5, 11);
  turf(pc, 21, 31, 48, 58, 5, 12);
  drape(pc, [[7, 12], [12, 6], [20, 4], [26, 9]], 6, 13, MOSS, 3, true);
  if (LIT) for (const [x, y] of [[3, 30], [31, 20], [2, 14], [31, 42]]) pc.rect(x, y, 1, 2, AMBER[1]);
  pc.outline(INK);
}

const ROPE = five('#ffe9b0', '#e2bc78', '#b08850', '#785a42', '#4a3834');

/** Rope: two threads that turn. It hangs `sag` pixels in the middle. */
function rope(pc: PixelCanvas, [x0, y0]: Pt, [x1, y1]: Pt, sag = 0, r = 1.6): void {
  const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) + Math.abs(sag)) * 1.3;
  for (const pass of [0, 1]) {
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = x0 + (x1 - x0) * t;
      const y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
      if (!pass) pc.disc(x, y, r + 1, INK);
      else pc.disc(x, y, r - 0.4, ROPE[Math.floor(i / 2.6) % 3 ? 1 : 3]);
    }
  }
}

/** A trunk seen from its side, with its rings at one end. */
function trunk(pc: PixelCanvas, [x0, y0]: Pt, [x1, y1]: Pt, r: number, seed: number): void {
  const l = Math.hypot(x1 - x0, y1 - y0);
  const [ux, uy] = [(x1 - x0) / l, (y1 - y0) / l];
  const R = r + 2;
  for (let y = Math.floor(Math.min(y0, y1) - R); y <= Math.max(y0, y1) + R; y++) {
    for (let x = Math.floor(Math.min(x0, x1) - R); x <= Math.max(x0, x1) + R; x++) {
      const [t, s] = [(x - x0) * ux + (y - y0) * uy, -(x - x0) * uy + (y - y0) * ux];
      const e = Math.hypot((t - l) / 0.45, s);
      if (e < r + 1 && t > l - r) {
        pc.set(x, y, e > r ? INK : e > r - 2 ? BARK[3] : Math.floor(e / 2.4) % 2 ? PALE[2] : PALE[1]);
        continue;
      }
      if (t < -hash2(Math.round(s), 1, seed) * 4 || t > l || Math.abs(s) > r + 1) continue;
      const side = s * ux + 0; // Down is dark, whatever its slope
      const light = 0.62 - (side / r) * 0.38 + (Math.abs(ux) < 0.5 ? (-s * Math.sign(uy) * 0.4) / r : 0) + (noise2(t / 9, s / 1.6 + 40, seed) - 0.5) * 0.6;
      pc.set(x, y, Math.abs(s) > r ? INK : tone(BARK, light, x, y, 0.3));
    }
  }
}

function paintTrap(pc: PixelCanvas, frame: number): void {
  // The posts: two dead trees with stones at their feet
  trunk(pc, [15, 104], [13, 6], 6, 3);
  trunk(pc, [85, 104], [87, 6], 6, 4);
  trunk(pc, [6, 17], [92, 15], 4.5, 5);
  for (const [x, y] of [[13, 17], [87, 15]]) for (const k of [-3, 0, 3]) rope(pc, [x - 7, y + k - 1], [x + 7, y + k + 1], 0, 1.4);
  if (frame === 0) {
    // Ready: the log hangs, and the noose waits on the ground
    rope(pc, [30, 17], [30, 36], 0);
    rope(pc, [70, 17], [70, 36], 0);
    trunk(pc, [18, 46], [80, 46], 13, 7);
    for (const x of [30, 68]) for (const k of [-2, 2]) rope(pc, [x + k, 34], [x + k, 59], 0, 1.4);
    drape(pc, [[22, 34], [40, 33], [58, 33], [74, 34]], 12, 8, MOSS, 4, true);
    // Teeth of stone under the log
    for (const x of [28, 42, 56, 68]) rock(pc, [[x - 4, 58], [x + 4, 58], [x + 1, 70], [x - 1, 70]], PALE, { seed: x, size: 6, worn: 0.08, line: INK });
    for (const pass of [0, 1]) for (let a = 0; a < 90; a++) {
      const [x, y] = [50 + Math.cos(a * 0.07) * 24, 101 + Math.sin(a * 0.07) * 5];
      pc.disc(x, y, pass ? 1.2 : 2.4, pass ? ROPE[a % 5 < 3 ? 1 : 3] : INK);
    }
    rope(pc, [74, 101], [85, 60], 4);
  } else {
    // Sprung: the log is down, and the ropes hold with all they have
    rope(pc, [30, 17], [34, 74], 0);
    rope(pc, [70, 17], [66, 68], 0);
    trunk(pc, [15, 90], [80, 84], 13, 7);
    for (const [x, y] of [[33, 88], [66, 85]]) for (const k of [-2, 2]) rope(pc, [x + k, y - 13], [x + k + 1, y + 13], 0, 1.4);
    drape(pc, [[20, 77], [40, 75], [58, 73], [74, 72]], 12, 8, MOSS, 4, true);
    rope(pc, [14, 38], [42, 54], -3);
    rope(pc, [86, 36], [58, 54], -3);
    for (const pass of [0, 1]) for (let a = 0; a < 90; a++) {
      const [x, y] = [50 + Math.cos(a * 0.07) * 8, 56 + Math.sin(a * 0.07) * 9];
      pc.disc(x, y, pass ? 1.2 : 2.4, pass ? ROPE[a % 5 < 3 ? 1 : 3] : INK);
    }
    // Dust and splinters
    const dust = five('#fff6d8', '#ecd8ac', '#c9ac84', '#a08468', '#806858');
    for (const [x, r] of [[8, 5], [20, 4], [78, 4], [92, 5]]) crown(pc, [[x, 105, r], [x + (x < 50 ? 6 : -6), 107, r * 0.6]], dust, x);
    for (const [x, y] of [[8, 66], [92, 62], [24, 62], [78, 58]]) pc.rect(x, y, 4, 2, BARK[0]);
  }
  for (const [x, n] of [[7, 1], [21, 2], [79, 3], [92, 4]]) rock(pc, [[x - 6, 108.9], [x - 5, 102], [x, 99], [x + 5, 102], [x + 6, 108.9]], STONE, { seed: n, size: 7, line: INK });
  for (const x of [8, 20, 80, 92]) turf(pc, x - 5, x + 5, 97, 108, 4, x);
  pc.outline(INK);
}
export const MUSGAR: RealmArt = {
  titan: {
    head: { w: HEAD_W, h: HEAD_H, frames: 3, pivot: [26, 78], tip: [120, 84], paint: paintHead },
    body: { w: 236, h: 204, frames: 1, pivot: [150, 108], tip: [192, 104], paint: paintBody },
    upper: { w: 60, h: 100, frames: 1, pivot: [30, 26], tip: [30, 80], paint: paintUpper },
    fore: { w: 68, h: 110, frames: 1, pivot: [33, 18], tip: [33, 92], paint: paintFore },
    hand: { w: HAND_W, h: HAND_H, frames: 4, pivot: [48, 18], tip: [64, 70], paint: paintHand },
    hide: { w: HIDE, h: HIDE, frames: 1, paint: paintHide },
    ledge: { w: 48, h: 22, frames: 1, paint: paintLedge },
    core: { w: 44, h: 44, frames: 4, paint: paintCore },
    shot: { w: 30, h: 30, frames: 2, paint: paintShot },
  },
  land: {
    top: '#2f7fd8',
    bottom: LAND_BOTTOM,
    sky: { w: 128, h: 210, frames: 1, paint: paintSky },
    far: { w: 420, h: 150, frames: 1, paint: paintFar },
    mid: { w: 560, h: 170, frames: 1, paint: paintMid },
    ground: { w: 192, h: 90, frames: 1, paint: paintGround },
    rock: { w: 26, h: 24, frames: 2, paint: paintRock },
    wall: { w: 26, h: 66, frames: 2, paint: paintWall },
    beam: { w: 24, h: 40, frames: 1, paint: paintBeam },
    plat: { w: 24, h: 14, frames: 1, paint: paintPlat },
    weak: { w: 24, h: 14, frames: 1, paint: paintWeak },
    spring: { w: 34, h: 22, frames: 2, paint: paintSpring },
    critter: { w: 32, h: 26, frames: 3, paint: paintCritter },
    deco: { w: 64, h: 84, frames: 4, paint: paintDeco },
    beacon: { w: 34, h: 60, frames: 2, paint: paintBeacon },
    trap: { w: 100, h: 110, frames: 2, paint: paintTrap },
    air: { colors: ['#f0f58a', '#ffffff', '#a8d63e'], vx: -0.8, vy: 0.3, size: 3 },
  },
};
