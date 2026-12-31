// What is wrong with the pieces of a giant, for `verify` and for the preview.
import { piecesOf } from '../src/game/sprites/giants';
import type { GiantArt } from '../src/game/sprites/giants/kit';
import { PixelCanvas } from '../src/game/sprites/pixels';

export function checkGiant(art: GiantArt): { wrong: string[]; ms: number; pixels: number } {
  const wrong: string[] = [];
  const t0 = performance.now();
  const done = piecesOf(art).flatMap(([name, piece]) =>
    Array.from({ length: piece.frames }, (_, n) => {
      const pc = new PixelCanvas(piece.w, piece.h);
      piece.paint(pc, n);
      return { name: `${name}${n}`, base: name === 'body', pc };
    })
  );
  const ms = performance.now() - t0;
  for (const { name, base, pc } of done) {
    let [px, cut] = [0, 0];
    for (let y = 0; y < pc.h; y++) for (let x = 0; x < pc.w; x++) {
      if (pc.alpha(x, y) === 0) continue;
      px++;
      if (x === 0 || y === 0 || x === pc.w - 1 || (y === pc.h - 1 && !base)) cut++;
    }
    if (px < 60) wrong.push(`${name} is empty`);
    if (cut > 6) wrong.push(`${name} goes out of its canvas (${cut} px)`);
  }
  const frames = new Map(done.map((d) => [d.name, d.pc.data.join()]));
  for (const [name, piece] of piecesOf(art)) if (piece.frames > 1 && frames.get(`${name}0`) === frames.get(`${name}1`)) wrong.push(`${name} does not move`);
  if (art.head.frames !== 2) wrong.push('head needs 2 frames');
  if (art.arms && art.arms.hand.frames !== 2) wrong.push('hand needs 2 frames');
  if ((art.strikes === 'arm' && !art.arms) || (art.strikes !== 'arm' && !art.whip)) wrong.push(`it cannot strike with its ${art.strikes}`);
  const tall = art.body.pivot[1] - art.neck[1] + art.head.pivot[1];
  if (tall < 84 || tall > 128) wrong.push(`${tall} px tall`);
  const pixels = done.reduce((s, d) => s + d.pc.w * d.pc.h, 0);
  if (pixels > 62000) wrong.push(`${pixels} pixels to paint`);
  return { wrong, ms, pixels };
}
