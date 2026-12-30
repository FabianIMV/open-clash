// ============================================================================
// Plays real CPU matches in Node and saves screenshots of their best moments.
//   npm run preview -- [output folder] [fighter fighter stage]...
// ============================================================================

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Skia } from '@shopify/react-native-skia';
import { clashEngine, CPU_INPUT } from '../../src/engine/jsEngine';
import { paintLater, prepare } from '../../src/game/render/assets';
import { drawMatch, drawVersus, type HudInfo } from '../../src/game/render/renderer';
import { MatchScene } from '../../src/game/render/scene';
import { STAGES, type MatchView } from '../../src/game/types';

const args = process.argv.slice(3);
const out = args[0] ?? 'preview-out';
const W = Number(process.env.PREVIEW_W ?? 1688);
const H = Number(process.env.PREVIEW_H ?? 780);
mkdirSync(out, { recursive: true });

const face = Skia.Typeface.MakeFreeTypeFaceFromData(Skia.Data.fromBytes((globalThis as unknown as { __FONT__: Uint8Array }).__FONT__))!;
const font = Skia.Font(face, 16);
const info: HudInfo = { label: 'STAGE 2/6', insetLeft: 0, insetRight: 0, insetTop: 0, training: false };

function save(name: string, draw: (c: ReturnType<NonNullable<ReturnType<typeof Skia.Surface.MakeOffscreen>>['getCanvas']>) => void): void {
  const surface = Skia.Surface.MakeOffscreen(W, H)!;
  draw(surface.getCanvas());
  surface.flush();
  writeFileSync(join(out, `${name}.png`), surface.makeImageSnapshot().encodeToBytes());
}

/** Each moment is saved once per match. */
const MOMENTS: Array<[string, (m: MatchView) => boolean]> = [
  ['intro', (m) => m.phase === 'intro' && m.frame === 60],
  ['fight', (m) => m.banner === 'FIGHT!' && m.phase === 'fight'],
  ['super', (m) => m.superFreeze === 14],
  ['superhit', (m) => m.fighters.some((f, i) => f.action === 'super' && m.fighters[1 - i].comboHits >= 2)],
  ['shot', (m) => m.projectiles.some((p) => p.age > p.delay + 5)],
  ['skill', (m) => m.fighters.some((f) => f.action === 'skill' && f.actionFrame === 16)],
  ['heavy', (m) => m.hitstop > 2 && m.fighters.some((f) => f.action === 'heavy')],
  ['gather', (m) => m.fighters.some((f) => f.action === 'power' && f.actionFrame === 14)],
  ['burst', (m) => m.fighters.some((f) => f.action === 'power' && f.actionFrame === 26)],
  ['awake', (m) => m.hitstop === 0 && m.fighters.some((f) => f.power > 0 && f.powerTimer < f.powerTotal - 100 && f.powerTimer > 200 && !f.down)],
  ['wild', (m) => m.hitstop === 0 && m.fighters.some((f) => f.inverse && f.powerTimer < f.powerTotal - 100 && f.powerTimer > 200 && !f.down)],
  ['feral', (m) => m.fighters.some((f) => f.action === 'feral' && f.actionFrame === 18)],
  ['fusing', (m) => m.fighters.some((f) => f.action === 'power' && f.fusing && f.actionFrame === 14)],
  ['fusion', (m) => m.fighters.some((f) => f.action === 'power' && f.fused && f.actionFrame === 26)],
  ['fused', (m) => m.fighters.some((f) => f.action === 'fused' && f.actionFrame === 44)],
  ['throw', (m) => m.fighters.some((f) => f.action === 'throw' && f.actionFrame === 14)],
  ['air', (m) => m.fighters.some((f) => f.action === 'air_heavy' && f.actionFrame === 10)],
  ['combo', (m) => m.fighters.some((f) => f.comboHits >= 4)],
  ['ko', (m) => m.banner.includes('K.O.') && m.phaseTimer === 100],
  ['win', (m) => m.phase === 'match_end'],
];

const list = args.slice(1).map(Number);
for (let i = 0; i + 2 < list.length + 0; i += 3) {
  const [a, b, stage] = [list[i], list[i + 1], list[i + 2]];
  const h = clashEngine.create(a, b, stage, 1, 2, 5, 77 + i);
  let m = clashEngine.snapshot(h);
  const scene = new MatchScene(m);
  while (prepare(1000, STAGES[stage].id, [[m.fighters[0].kind, scene.looks[0]], [m.fighters[1].kind, scene.looks[1]]]) < 1);
  const tag = `${a}${b}${stage}`;
  save(`${tag}_versus`, (c) => drawVersus(c, a, b, stage, 'STAGE 2/6', W, H, font, 60, 0.6));
  const seen = new Set<string>();
  for (let n = 0; n < 12000; n++) {
    m = clashEngine.step(h, CPU_INPUT, CPU_INPUT);
    scene.update(m);
    for (const [name, test] of MOMENTS) {
      if (seen.has(name) || !test(m)) continue;
      seen.add(name);
      while (paintLater(m, scene.looks, true, scene.wild, 1000) > 0);
      save(`${tag}_${name}`, (c) => drawMatch(c, m, scene, W, H, font, info));
    }
    if (m.phase === 'match_end') break;
  }
  clashEngine.destroy(h);
  console.log(tag, [...seen].join(' '));
}
