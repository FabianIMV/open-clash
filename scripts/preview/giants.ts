// ============================================================================
// The giant of a fighter from the call to the end, in a single sheet:
//   npm run preview -- giants [output folder] [fighter rival stage]...
// Rows: the call, its blow, its wrath, and a duel with the giant of the rival.
// `ROWS=012`: only some of them. `SMALL=1`: as it is seen on a small phone.
// `ES=1`: in Spanish.
// ============================================================================

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Skia } from '@shopify/react-native-skia';
import { clashEngine } from '../../src/engine/jsEngine';
import { paintLater, prepare } from '../../src/game/render/assets';
import { drawMatch, type HudInfo } from '../../src/game/render/renderer';
import { MatchScene } from '../../src/game/render/scene';
import { GIANT_ART } from '../../src/game/sprites/giants';
import { checkGiant } from '../giant-check';
import { setLang } from '../../src/i18n';
import { partsOf } from '../../src/game/mix';
import { packInput, STAGES, type AnyId, type InputState } from '../../src/game/types';

const args = process.argv.slice(3);
const out = args[0] ?? 'preview-out';
const [W, H] = process.env.SMALL ? [667, 375] : [844, 390];
mkdirSync(out, { recursive: true });
if (process.env.ES) setLang('es');

const face = Skia.Typeface.MakeFreeTypeFaceFromData(Skia.Data.fromBytes((globalThis as unknown as { __FONT__: Uint8Array }).__FONT__))!;
const font = Skia.Font(face, 16);
const info: HudInfo = { label: 'TRAINING', insetLeft: 0, insetRight: 0, insetTop: 0, training: true };
const press = (keys: Partial<InputState>) =>
  packInput({ left: false, right: false, up: false, down: false, light: false, heavy: false, special: false, dash: false, superMove: false, power: false, invert: false, giant: false, ...keys });
const G = press({ giant: true });

/** The frames that are kept of each row, from the moment the button is pressed. */
const ROWS: Array<[string, number[]]> = [
  ['call', [14, 46, 90]],
  ['blow', [15, 25, 33]],
  ['wrath', [18, 66, 88]],
  ['duel', [14, 40, 90]],
];
const rows = [...(process.env.ROWS ?? '0123')].map((k) => ROWS[Number(k)]);

const list = args.slice(1).map(Number);
for (let i = 0; i + 2 < list.length; i += 3) {
  const [who, rival, stage] = [list[i], list[i + 1], list[i + 2]];
  const surface = Skia.Surface.MakeOffscreen(W * 3, H * rows.length)!;
  const c = surface.getCanvas();
  let kind = '';
  rows.forEach(([name, keep], row) => {
    const h = clashEngine.create(who, rival, stage, 3, 1);
    let m = clashEngine.snapshot(h);
    const scene = new MatchScene(m);
    kind = m.fighters[0].kind;
    while (prepare(1000, STAGES[stage].id, [[m.fighters[0].kind, scene.looks[0]], [m.fighters[1].kind, scene.looks[1]]]) < 1);
    const step = (a: number, b = 0) => {
      m = clashEngine.step(h, a, b);
      scene.update(m);
    };
    for (let n = 0; n < 120; n++) step(0);
    if (name !== 'call') {
      step(G);
      for (let n = 0; n < 110; n++) step(0);
      if (name === 'duel') {
        // The rival earns its own by hitting
        for (let n = 0; n < 900 && m.fighters[1].meter < 25; n++) step(0, m.fighters[1].x - m.fighters[0].x > 54 ? press({ left: true }) : n % 24 === 0 ? press({ heavy: true }) : 0);
        for (let n = 0; n < 60; n++) step(0);
        for (let n = 0; n < 60; n++) step(0, press({ right: true }));
        step(0, G);
        for (let n = 0; n < 110; n++) step(0);
        if (!m.giants[0].stand) {
          for (let n = 0; n < 200 && !m.giants[0].ready; n++) step(0);
          step(G);
          for (let n = 0; n < 100; n++) step(0);
        }
      } else for (let n = 0; n < 60 && m.fighters[1].x - m.fighters[0].x > 170; n++) step(press({ right: true }));
    }
    for (let n = 0; n < 200 && m.giants[0].cool > 0; n++) step(0);
    step(name === 'wrath' ? press({ giant: true, down: true }) : G);
    for (let n = 1; n <= keep[2]; n++) {
      step(name === 'duel' && n % 7 === 0 ? press({ light: true }) : 0);
      const at = keep.indexOf(n);
      if (at < 0) continue;
      while (paintLater(m, scene.looks, true, scene.wild, 1000) > 0);
      c.save();
      c.translate(W * at, H * row);
      c.clipRect(Skia.XYWHRect(0, 0, W, H), 1, false);
      drawMatch(c, m, scene, W, H, font, info);
      c.restore();
    }
    clashEngine.destroy(h);
  });
  surface.flush();
  writeFileSync(join(out, `giant_${kind}.png`), surface.makeImageSnapshot().encodeToBytes());
  const { wrong, ms, pixels } = checkGiant(GIANT_ART[partsOf(kind as AnyId).power]);
  console.log(`${kind}: ${pixels} pixels in ${ms.toFixed(0)} ms${wrong.length ? `. WRONG: ${wrong.join('; ')}` : ''}`);
}
