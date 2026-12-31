// ============================================================================
// Two of the same fighter, in the forms that both can reach, in a single sheet.
//   npm run preview -- twins [output folder] [fighter stage wild]...
// With `wild` at 1 the rival is in its inverse form, as in the chapters that ask for
// it; at 0, each row has a pair of forms of an ordinary match. The forms have the
// numbers of `moves`. With `ES=1`, in Spanish.
// ============================================================================

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Skia } from '@shopify/react-native-skia';
import { clashEngine } from '../../src/engine/jsEngine';
import { paintLater, prepare } from '../../src/game/render/assets';
import { drawMatch, drawVersus, type HudInfo } from '../../src/game/render/renderer';
import { MatchScene } from '../../src/game/render/scene';
import { setLang } from '../../src/i18n';
import { packInput, STAGES, type InputState } from '../../src/game/types';

const args = process.argv.slice(3);
const out = args[0] ?? 'preview-out';
const [W, H] = [844, 390];
mkdirSync(out, { recursive: true });
if (process.env.ES) setLang('es');

const face = Skia.Typeface.MakeFreeTypeFaceFromData(Skia.Data.fromBytes((globalThis as unknown as { __FONT__: Uint8Array }).__FONT__))!;
const font = Skia.Font(face, 16);
const info: HudInfo = { label: 'CHAPTER 1', insetLeft: 0, insetRight: 0, insetTop: 0, training: false };
const press = (keys: Partial<InputState>) =>
  packInput({ left: false, right: false, up: false, down: false, light: false, heavy: false, special: false, dash: false, superMove: false, power: false, invert: false, ...keys });

const WILD: Array<[number, number]> = [[0, 0], [1, 0], [3, 0], [11, 0], [13, 0], [22, 0], [32, 0]];
const PLAIN: Array<[number, number]> = [[0, 0], [1, 1], [2, 2], [3, 3], [11, 11], [13, 13], [22, 22], [32, 32], [11, 0]];

const list = args.slice(1).map(Number);
for (let i = 0; i + 2 < list.length; i += 3) {
  const [who, stage, wild] = [list[i], list[i + 1], list[i + 2] === 1];
  const rows = wild ? WILD : PLAIN;
  const surface = Skia.Surface.MakeOffscreen(W * 3, H * rows.length)!;
  const c = surface.getCanvas();
  let id = '';
  rows.forEach((forms, row) => {
    const h = clashEngine.create(who, who, stage, 3, 1);
    if (wild) clashEngine.setWild(h);
    let m = clashEngine.snapshot(h);
    const scene = new MatchScene(m);
    id = m.fighters[0].kind;
    while (prepare(1000, STAGES[stage].id, [[m.fighters[0].kind, scene.looks[0]], [m.fighters[1].kind, scene.looks[1]]]) < 1);
    // In an ordinary match the gauge of the rival takes long: it is shown in the form of the player
    const step = (a: number, b: number) => {
      m = clashEngine.step(h, a, b);
      if (!wild && forms[1]) {
        const { power, powerTimer, powerTotal, inverse, fused } = m.fighters[0];
        Object.assign(m.fighters[1], { power, powerTimer, powerTotal, inverse, fused });
      }
      scene.update(m);
    };
    const shot = (at: number) => {
      while (paintLater(m, scene.looks, true, scene.wild, 1000) > 0);
      c.save();
      c.translate(W * at, H * row);
      c.clipRect(Skia.XYWHRect(0, 0, W, H), 1, false);
      if (row === 0 && at === 0) drawVersus(c, who, who, stage, 'CHAPTER 1', W, H, font, 60, 0.6, wild);
      else drawMatch(c, m, scene, W, H, font, info);
      c.restore();
    };
    for (let n = 0; n < 160; n++) step(0, 0);
    // The button that takes each one to its form, when its gauge lets it
    const wants = (f: number, form: number, n: number) => {
      const me = m.fighters[f];
      if (me.spirit < 100 || me.power >= form % 10 || n % 9) return 0;
      const inverse = [1, 2].includes(Math.floor(form / 10));
      return press(inverse !== (form > 20 && me.power > 0) ? { invert: true } : { power: true });
    };
    const there = () => forms.every((form, f) => f === 1 || m.fighters[f].power >= form % 10);
    for (let n = 0; n < 2400 && !there(); n++) step(wants(0, forms[0], n), 0);
    if (!there()) console.log(id, forms, 'did not get there');
    for (let n = 0; n < 100; n++) step(0, 0);
    shot(0);
    for (let n = 0; n < 90 && Math.abs(m.fighters[1].x - m.fighters[0].x) > 90; n++) step(press({ right: true }), 0);
    shot(1);
    for (let n = 0; n < 24; n++) step(n ? 0 : press({ up: true, right: true }), n ? 0 : press({ heavy: true }));
    shot(2);
    clashEngine.destroy(h);
  });
  surface.flush();
  writeFileSync(join(out, `${id}_twins${wild ? '_wild' : ''}.png`), surface.makeImageSnapshot().encodeToBytes());
  console.log(id, wild);
}
