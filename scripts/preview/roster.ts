// ============================================================================
// Contact sheets, to judge the drawings without the game:
//   npx tsx scripts/preview/roster.ts <file.png> <zoom> <form> <frame,frame,...> [id,id,...]
//       Fighters. `form` is 0 (usual), 1 to 3 (phases), 4 (inverse), 5 (fusion that the
//       inverse form commands) or 6 (that of the awakening). `0b`, `4b`: second colors.
//       The frame `face` is the portrait.
//   npx tsx scripts/preview/roster.ts <file.png> <zoom> fx <form> <id>
//       Every frame of the effects of a form; with form 0, what a boss throws.
//   npx tsx scripts/preview/roster.ts <file.png> <zoom> stage <id>
//       A world: its layers one over another, as they are painted.
// ============================================================================

import { writeFileSync } from 'node:fs';
import { encodePng } from '../png';
import type { FxArt } from '../../src/game/sprites/art';
import { AWAKENED_FX } from '../../src/game/sprites/awakenedFx';
import { awakenedColors } from '../../src/game/sprites/awakening';
import { BOSS_ART } from '../../src/game/sprites/bosses';
import { paintFighter, FRAME_H, FRAME_W, COLORS } from '../../src/game/sprites/costumes';
import { paintPortrait, PORTRAIT } from '../../src/game/sprites/fightersArt';
import { paint } from '../../src/game/sprites/fxArt';
import { FUSION_ART } from '../../src/game/sprites/fusion';
import { INVERSE_ART } from '../../src/game/sprites/inverse';
import { PHASE_TWO, phaseColor } from '../../src/game/sprites/phaseTwo';
import { poseOf, type FrameName } from '../../src/game/sprites/poses';
import { hex, PixelCanvas } from '../../src/game/sprites/pixels';
import { paintStage, FLOOR_H, STAGE_H, STAGE_W } from '../../src/game/sprites/stageArt';
import { INVERSE_FIRST, INVERSE_FORM, isFusion, type FighterId, type StageId } from '../../src/game/types';

const [file, z, kind, ...rest] = process.argv.slice(2);
const zoom = Number(z);
const BG = hex('#3a4468');

function sheet(w: number, h: number, rows: PixelCanvas[][], big = 1): void {
  const out = new PixelCanvas(w * big * Math.max(...rows.map((r) => r.length)), h * big * rows.length);
  for (let y = 0; y < out.h; y++) for (let x = 0; x < out.w; x++) out.set(x, y, BG);
  rows.forEach((row, r) =>
    row.forEach((pc, k) => {
      for (let y = 0; y < Math.min(h, pc.h) * big; y++) {
        for (let x = 0; x < Math.min(w, pc.w) * big; x++) {
          const [sx, sy] = [Math.floor(x / big), Math.floor(y / big)];
          if (pc.alpha(sx, sy) > 0) out.set(x + k * w * big, y + r * h * big, pc.get(sx, sy));
        }
      }
    })
  );
  writeFileSync(file, encodePng(out.w, out.h, out.data));
}

if (kind === 'fx') {
  const form = Number(rest[0]);
  const id = rest[1] as FighterId;
  const arts: Record<string, FxArt> =
    isFusion(form)
      ? { ...FUSION_ART[id][form - INVERSE_FIRST].fx }
      : form === INVERSE_FORM
      ? { ...INVERSE_ART[id].fx }
      : form === 0
        ? BOSS_ART[id as keyof typeof BOSS_ART].shots
        : { ...AWAKENED_FX[id], ...(form > 1 ? { crest: PHASE_TWO[id].crest, ultra: PHASE_TWO[id].ultra } : {}) };
  const swap = form > 1 && form < INVERSE_FORM ? phaseColor(id, form) : null;
  const list = Object.entries(arts);
  const [w, h] = [Math.max(...list.map(([, a]) => a.w)) + 4, Math.max(...list.map(([, a]) => a.h)) + 4];
  sheet(w, h, list.map(([, a]) => Array.from({ length: a.frames }, (_, n) => paint(a.w, a.h, (x, y) => { const c = a.at(n, x, y); return c && swap ? swap(c) : c; }))), zoom);
  console.log(list.map(([name, a]) => `${name}: ${a.frames} frames, ${a.w}x${a.h}`).join('\n'));
} else if (kind === 'stage') {
  const art = paintStage(rest[0] as StageId);
  const out = new PixelCanvas(STAGE_W, STAGE_H + FLOOR_H);
  for (let y = 0; y < STAGE_H; y++) for (let x = 0; x < STAGE_W; x++) out.set(x, y, art.sky.get(x % art.sky.w, y));
  for (const layer of [art.far, art.mid]) for (let y = 0; y < STAGE_H; y++) for (let x = 0; x < STAGE_W; x++) if (layer.alpha(x, y) > 0) out.set(x, y, layer.get(x, y));
  for (let y = 0; y < FLOOR_H; y++) for (let x = 0; x < STAGE_W; x++) if (art.floor.alpha(x + 24, y) > 0) out.set(x, STAGE_H - 1 + y, art.floor.get(x + 24, y));
  sheet(out.w, out.h, [[out]], zoom);
} else {
  const form = parseInt(kind, 10);
  const look = kind.endsWith('b') ? 1 : 0;
  const who = (rest[1] ? rest[1].split(',') : Object.keys(COLORS)) as FighterId[];
  const what = rest[0].split(',') as FrameName[];
  sheet(
    FRAME_W * zoom,
    FRAME_H * zoom,
    who.map((id) =>
      what.map((f) => {
        if (f === 'face') {
          const face = paintPortrait(id, look, false, form);
          const pc = new PixelCanvas(PORTRAIT * zoom, PORTRAIT * zoom);
          for (let y = 0; y < pc.h; y++) for (let x = 0; x < pc.w; x++) pc.set(x, y, face.get(Math.floor(x / zoom), Math.floor(y / zoom)));
          return pc;
        }
        return paintFighter(id, look, poseOf(id, f, form), 0, zoom, form ? awakenedColors(id, look, form) : undefined, form).out;
      })
    )
  );
}
