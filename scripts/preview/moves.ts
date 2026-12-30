// ============================================================================
// Every power of a fighter at one phase of the awakening, in a single sheet.
//   npm run preview -- moves [output folder] [fighter stage phase]...
// The phases 11, 12 and 13 are those of the inverse form, and 0 is not awakened. 22 and
// 23 are the fusion that the inverse form commands, at phases 2 and 3; 32 and 33, the
// other one. With `BLOWS=1`, the ordinary blows instead of the powers; with `TURN=1`,
// how it gets to the fusion. `LEFT=1`: from the other side. `FAR=1`: the rival, far away.
// ============================================================================

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Skia } from '@shopify/react-native-skia';
import { clashEngine } from '../../src/engine/jsEngine';
import { paintLater, prepare } from '../../src/game/render/assets';
import { drawMatch, type HudInfo } from '../../src/game/render/renderer';
import { MatchScene } from '../../src/game/render/scene';
import { packInput, STAGES, type InputState } from '../../src/game/types';

const args = process.argv.slice(3);
const out = args[0] ?? 'preview-out';
const [W, H] = [844, 390];
mkdirSync(out, { recursive: true });

const face = Skia.Typeface.MakeFreeTypeFaceFromData(Skia.Data.fromBytes((globalThis as unknown as { __FONT__: Uint8Array }).__FONT__))!;
const font = Skia.Font(face, 16);
const info: HudInfo = { label: 'TRAINING', insetLeft: 0, insetRight: 0, insetTop: 0, training: true };
const press = (keys: Partial<InputState>) =>
  packInput({ left: false, right: false, up: false, down: false, light: false, heavy: false, special: false, dash: false, superMove: false, power: false, invert: false, ...keys });

/** What is pressed, and the frames after it that are kept. */
const MOVES: Array<[Partial<InputState>, number[]]> = [
  [{ special: true }, [10, 17, 26]],
  [{ down: true, special: true }, [14, 24, 34]],
  [{ up: true }, [18, 26, 36]],
  [{ superMove: true }, [48, 62, 78]],
  [{ down: true, superMove: true }, [64, 90, 116]],
];

/** The same for an inverse form, that has no Ultra. */
const FERAL: typeof MOVES = [
  [{ special: true }, [11, 17, 25]],
  [{ special: true }, [29, 33, 38]],
  [{ down: true, special: true }, [11, 17, 25]],
  [{ down: true, special: true }, [29, 33, 38]],
  [{ superMove: true }, [44, 52, 62]],
  [{ superMove: true }, [70, 84, 98]],
];

/** A fusion has all of it: two echoes, its own Super and the Ultra. */
const FUSED: typeof MOVES = [
  [{ special: true }, [18, 24, 32]],
  [{ special: true }, [38, 46, 56]],
  [{ down: true, special: true }, [18, 24, 32]],
  [{ down: true, special: true }, [38, 46, 56]],
  [{ up: true }, [18, 28, 40]],
  [{ superMove: true }, [24, 50, 58]],
  [{ superMove: true }, [66, 74, 82]],
  [{ superMove: true }, [90, 100, 112]],
  [{ down: true, superMove: true }, [64, 90, 116]],
];

const BLOWS: typeof MOVES = [
  [{ light: true }, [5, 8, 12]],
  [{ down: true, light: true }, [6, 9, 12]],
  [{ heavy: true }, [8, 11, 16]],
  [{ down: true, heavy: true }, [9, 12, 17]],
];

/** The button of the other form, and what comes after. */
const TURN = (inverse: boolean): typeof MOVES => [[6, 14, 22], [27, 33, 42], [60, 90, 130]].map((keep) => [inverse ? { power: true } : { invert: true }, keep]);

const list = args.slice(1).map(Number);
for (let i = 0; i + 2 < list.length; i += 3) {
  const [who, stage, form] = [list[i], list[i + 1], list[i + 2]];
  const side = Math.floor(form / 10);
  const inverse = side === 1 || side === 2;
  const fused = side > 1;
  const phase = form % 10;
  let h = clashEngine.create(who, 1, stage, 3, 1);
  let m = clashEngine.snapshot(h);
  let scene = new MatchScene(m);
  while (prepare(1000, STAGES[stage].id, [[m.fighters[0].kind, scene.looks[0]], [m.fighters[1].kind, scene.looks[1]]]) < 1);
  const step = (keys: number) => {
    m = clashEngine.step(h, keys, 0);
    scene.update(m);
  };
  const turn = process.env.TURN;
  const rows = turn ? TURN(inverse) : process.env.BLOWS ? BLOWS : fused ? FUSED : inverse ? FERAL : MOVES.filter((_, k) => k < 4 || phase > 1);
  const surface = Skia.Surface.MakeOffscreen(W * 3, H * rows.length)!;
  const c = surface.getCanvas();
  rows.forEach(([keys, keep], row) => {
    // Each one in a match of its own, from the middle of the arena
    clashEngine.destroy(h);
    h = clashEngine.create(who, 1, stage, 3, 1);
    m = clashEngine.snapshot(h);
    scene = new MatchScene(m);
    for (let n = 0; n < 160; n++) step(0);
    for (let n = 0; n < 2400 && (turn ? !m.fighters[0].power || m.fighters[0].spirit < 100 : m.fighters[0].power !== phase); n++) step(m.fighters[0].spirit >= 100 && m.fighters[0].power < (turn ? 1 : phase) && n % 9 === 0 ? press(inverse !== (fused && m.fighters[0].power > 0) ? { invert: true } : { power: true }) : 0);
    for (let n = 0; n < 60 || (m.fighters[0].meter < 100 && n < 400); n++) step(0);
    // Over the rival, to hit from the other side
    for (let n = 0; process.env.LEFT && n < 400 && (m.fighters[0].x < m.fighters[1].x + 60 || m.fighters[0].y < 296); n++) step(press({ right: true, up: m.fighters[1].x - m.fighters[0].x < 120 && m.fighters[0].x < m.fighters[1].x }));
    for (let n = 0; n < 90 && Math.abs(m.fighters[1].x - m.fighters[0].x) > (process.env.FAR ? 330 : 130); n++) step(press({ right: true }));
    step(press(keys));
    for (let n = 1; n <= keep[2]; n++) {
      step(keys.up && n === 12 ? press({ down: true, special: true }) : 0);
      const at = keep.indexOf(n);
      if (at < 0) continue;
      // On the phone it is painted a bit in each picture
      while (paintLater(m, scene.looks, true, scene.wild, 1000) > 0);
      c.save();
      c.translate(W * at, H * row);
      c.clipRect(Skia.XYWHRect(0, 0, W, H), 1, false);
      drawMatch(c, m, scene, W, H, font, info);
      c.restore();
    }
  });
  surface.flush();
  writeFileSync(join(out, `${m.fighters[0].kind}_phase${form}.png`), surface.makeImageSnapshot().encodeToBytes());
  clashEngine.destroy(h);
  console.log(m.fighters[0].kind, form);
}
