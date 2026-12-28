// ============================================================================
// Generates pixel-art app icons (iOS, Android adaptive, splash & web favicon)
// for Open Clash from the actual in-game fighter sprite builder.
// ============================================================================

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { FIGHTERS } from '../src/game/types';
import { buildClashAtlas } from '../src/game/sprites/fightersArt';
import { hex, mix, PixelCanvas, type RGBA } from '../src/game/sprites/pixels';
import { encodePng } from './png';

const N = 64;

function upscale(src: PixelCanvas, k: number): PixelCanvas {
  const out = new PixelCanvas(src.w * k, src.h * k);
  for (let y = 0; y < src.h; y++) {
    for (let x = 0; x < src.w; x++) {
      const c = src.get(x, y);
      if (c[3] === 0) continue;
      out.rect(x * k, y * k, k, k, c);
    }
  }
  return out;
}

function blitFrame(
  dst: PixelCanvas,
  atlasPixels: Uint8Array,
  atlasW: number,
  frame: { x: number; y: number; w: number; h: number },
  dx: number,
  dy: number
): void {
  for (let y = 0; y < frame.h; y++) {
    for (let x = 0; x < frame.w; x++) {
      const i = ((frame.y + y) * atlasW + (frame.x + x)) * 4;
      const a = atlasPixels[i + 3];
      if (a === 0) continue;
      dst.set(dx + x, dy + y, [atlasPixels[i], atlasPixels[i + 1], atlasPixels[i + 2], a]);
    }
  }
}

function drawBackground(): PixelCanvas {
  const pc = new PixelCanvas(N, N);
  const top = hex('#09071a');
  const mid = hex('#1e1b4b');
  const glow = hex('#7c2d12');
  for (let y = 0; y < N; y++) {
    const t = y / (N - 1);
    const c = t < 0.65 ? mix(top, mid, t / 0.65) : mix(mid, glow, (t - 0.65) / 0.35);
    pc.rect(0, y, N, 1, c);
  }
  // Diagonal arena energy bands
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const d = Math.abs(x + y - N);
      if (d < 4) pc.set(x, y, hex('#facc15', 38));
    }
  }
  // Distant stars
  for (const [sx, sy] of [
    [8, 9],
    [18, 6],
    [45, 7],
    [55, 13],
    [32, 5],
    [12, 18],
    [52, 22],
  ]) {
    pc.set(sx, sy, hex('#e0f2fe'));
  }
  // Arena stone floor
  pc.rect(0, 50, N, 2, hex('#facc15'));
  pc.rect(0, 52, N, 12, hex('#1e293b'));
  for (let x = 0; x < N; x += 8) {
    pc.rect(x, 52, 1, 12, hex('#334155'));
  }
  return pc;
}

function drawClashForeground(withBg: boolean): PixelCanvas {
  const pc = withBg ? drawBackground() : new PixelCanvas(N, N);
  const atlas = buildClashAtlas();

  // Golden impact radial burst in the center
  const cx = 32;
  const cy = 31;
  pc.disc(cx, cy, 13, hex('#f97316', withBg ? 95 : 130));
  pc.disc(cx, cy, 8, hex('#facc15', 190));
  pc.disc(cx, cy, 4, hex('#ffffff'));

  // Star rays
  const rayC: RGBA = hex('#fef08a');
  pc.line(cx - 17, cy, cx + 17, cy, rayC);
  pc.line(cx, cy - 17, cx, cy + 17, rayC);
  pc.line(cx - 12, cy - 12, cx + 12, cy + 12, hex('#fb923c'));
  pc.line(cx - 12, cy + 12, cx + 12, cy - 12, hex('#38bdf8'));

  // Left fighter: Kairo performing Gale Kick (special), Right fighter: Bram Heavy strike (mirrored)
  const kairo = atlas.frames.get(`f_${FIGHTERS[0].id}_special`)!;
  const bram = atlas.frames.get(`f_${FIGHTERS[1].id}_heavy_l`)!;
  blitFrame(pc, atlas.pixels, atlas.width, kairo, -4, 18);
  blitFrame(pc, atlas.pixels, atlas.width, bram, 24, 18);

  // Foreground impact sparks on top of the clash point
  pc.disc(cx, cy, 3.2, hex('#ffffff'));
  for (const [dx, dy, c] of [
    [-7, -9, '#38bdf8'],
    [8, -8, '#f97316'],
    [-9, 8, '#fde047'],
    [9, 7, '#fde047'],
  ] as const) {
    pc.rect(cx + dx, cy + dy, 2, 2, hex(c));
  }
  return pc;
}

function drawMonochrome(): PixelCanvas {
  const pc = new PixelCanvas(N, N);
  const w = hex('#ffffff');
  const cx = 32;
  const cy = 32;
  // Bold 8-point clash emblem
  pc.disc(cx, cy, 9, w);
  for (let d = -20; d <= 20; d++) {
    const t = Math.max(1, Math.round(4 * (1 - Math.abs(d) / 21)));
    pc.rect(cx + d - Math.floor(t / 2), cy - Math.floor(t / 2), t, t, w);
    pc.rect(cx - Math.floor(t / 2), cy + d - Math.floor(t / 2), t, t, w);
  }
  for (let d = -14; d <= 14; d++) {
    pc.rect(cx + d - 1, cy + d - 1, 3, 3, w);
    pc.rect(cx + d - 1, cy - d - 1, 3, 3, w);
  }
  return pc;
}

const root = process.cwd();
const assetsDir = join(root, 'assets');
mkdirSync(assetsDir, { recursive: true });

const full = drawClashForeground(true);
const fg = drawClashForeground(false);
const bg = drawBackground();
const mono = drawMonochrome();

const icon1024 = encodePng(N * 16, N * 16, upscale(full, 16).data);
writeFileSync(join(assetsDir, 'icon.png'), icon1024);
writeFileSync(join(assetsDir, 'splash-icon.png'), icon1024);
writeFileSync(join(assetsDir, 'android-icon-foreground.png'), encodePng(N * 16, N * 16, upscale(fg, 16).data));
writeFileSync(join(assetsDir, 'android-icon-background.png'), encodePng(N * 16, N * 16, upscale(bg, 16).data));
writeFileSync(join(assetsDir, 'android-icon-monochrome.png'), encodePng(N * 16, N * 16, upscale(mono, 16).data));
writeFileSync(join(assetsDir, 'favicon.png'), encodePng(N, N, full.data));

console.log(
  '✔ Generated assets/icon.png, splash-icon.png, android-icon-{foreground,background,monochrome}.png, favicon.png'
);
