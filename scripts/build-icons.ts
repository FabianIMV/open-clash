// ============================================================================
// Generates pixel-art app icons (iOS, Android adaptive, splash & web favicon)
// for Open Clash from the actual in-game fighter sprite builder.
// ============================================================================

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { paintPortrait } from '../src/game/sprites/fightersArt';
import { hex, mix, PixelCanvas } from '../src/game/sprites/pixels';
import { encodePng } from './png';

const N = 128;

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

/** x of the slanted line between both sides, like in the versus screen. */
const seam = (y: number) => N / 2 + Math.round((N / 2 - y) * 0.28);

function drawBackground(): PixelCanvas {
  const pc = new PixelCanvas(N, N);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const left = x < seam(y);
      const step = Math.floor((y / N) * 6 + ((x + y * 2) % 4) * 0.08) / 6;
      pc.set(x, y, left ? mix(hex('#2f9be8'), hex('#123a7a'), step) : mix(hex('#ff9a3d'), hex('#a3261c'), step));
    }
  }
  // Speed lines
  for (const [x, y, w] of [
    [4, 16, 34],
    [0, 40, 16],
    [8, 98, 22],
    [84, 12, 30],
    [108, 34, 20],
    [100, 104, 28],
  ]) {
    pc.rect(x, y, w, 2, hex('#ffffff', 90));
  }
  return pc;
}

/** Android cuts the edges of its icons, so there both faces are smaller. */
function drawFaces(pc: PixelCanvas, size: number, bottom: number): void {
  const faces = [paintPortrait('kairo', 0, true), paintPortrait('bram', 0, true)];
  faces.forEach((face, i) => {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const c = face.get(Math.floor((x / size) * face.w), Math.floor((y / size) * face.h));
        if (c[3] === 0) continue;
        const px = i === 0 ? Math.round(N / 2 - size * 0.8) + x : Math.round(N / 2 + size * 0.84) - x;
        const py = bottom - size + y;
        if (px < 0 || px >= N || py < 0 || py >= N) continue;
        if (i === 0 ? px < seam(py) : px >= seam(py)) pc.set(px, py, c);
      }
    }
  });
  for (let y = 0; y < N; y++) {
    pc.rect(seam(y) - 3, y, 6, 1, hex('#12102a'));
    pc.rect(seam(y) - 1, y, 2, 1, hex('#ffd83d'));
  }
}

function drawMonochrome(): PixelCanvas {
  const pc = new PixelCanvas(N, N);
  const w = hex('#ffffff');
  const cx = N / 2;
  const cy = N / 2;
  // Bold 8-point clash emblem
  pc.disc(cx, cy, 17, w);
  for (let d = -40; d <= 40; d++) {
    const t = Math.max(1, Math.round(9 * (1 - Math.abs(d) / 41)));
    pc.rect(cx + d - Math.floor(t / 2), cy - Math.floor(t / 2), t, t, w);
    pc.rect(cx - Math.floor(t / 2), cy + d - Math.floor(t / 2), t, t, w);
  }
  for (let d = -27; d <= 27; d++) {
    pc.rect(cx + d - 2, cy + d - 2, 5, 5, w);
    pc.rect(cx + d - 2, cy - d - 2, 5, 5, w);
  }
  return pc;
}

const root = process.cwd();
const assetsDir = join(root, 'assets');
mkdirSync(assetsDir, { recursive: true });

const full = drawBackground();
drawFaces(full, 98, N);
const fg = new PixelCanvas(N, N);
drawFaces(fg, 66, 109);
const bg = drawBackground();
const mono = drawMonochrome();

const icon1024 = encodePng(N * 8, N * 8, upscale(full, 8).data);
writeFileSync(join(assetsDir, 'icon.png'), icon1024);
writeFileSync(join(assetsDir, 'splash-icon.png'), icon1024);
writeFileSync(join(assetsDir, 'android-icon-foreground.png'), encodePng(N * 8, N * 8, upscale(fg, 8).data));
writeFileSync(join(assetsDir, 'android-icon-background.png'), encodePng(N * 8, N * 8, upscale(bg, 8).data));
writeFileSync(join(assetsDir, 'android-icon-monochrome.png'), encodePng(N * 8, N * 8, upscale(mono, 8).data));
writeFileSync(join(assetsDir, 'favicon.png'), encodePng(N, N, full.data));

console.log(
  '✔ Generated assets/icon.png, splash-icon.png, android-icon-{foreground,background,monochrome}.png, favicon.png'
);
