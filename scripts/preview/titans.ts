// ============================================================================
// The world of the titans in pictures:
//   npm run preview -- titans [output folder] [titan] [fighter] [act]
// `act`: run, climb, duel, intro, or nothing for all. Somebody who cannot lose
// plays it, and the best moments are saved, each one in a file and all of them
// in one sheet. `BIG=1`: at twice the size. `TIME=1`: how long a picture takes.
// ============================================================================

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Skia, type SkCanvas } from '@shopify/react-native-skia';
import { clashEngine, CPU_INPUT } from '../../src/engine/jsEngine';
import { paintLater, prepare } from '../../src/game/render/assets';
import { drawMatch } from '../../src/game/render/renderer';
import { MatchScene } from '../../src/game/render/scene';
import { startClimb } from '../../src/game/titans/climb';
import { prepareRace } from '../../src/game/titans/draw/assets';
import { drawIntro, drawRace, RunScene } from '../../src/game/titans/draw';
import { startDuel } from '../../src/game/titans/duel';
import { EMPTY_INPUT, RunSim } from '../../src/game/titans/run';
import type { RunInput, TitanId, World } from '../../src/game/titans/types';
import { AWAKE_FIRST, FIGHTERS, INVERSE_FORM, STAGES } from '../../src/game/types';
import { setLang } from '../../src/i18n';

const [out = 'preview-out', titan = 'musgar', who = '0', only = ''] = process.argv.slice(3);
const K = process.env.BIG ? 2 : 1;
const [W, H] = [Number(process.env.PREVIEW_W ?? 844), Number(process.env.PREVIEW_H ?? 390)];
const fighter = Number(who);
if (process.env.ES) setLang('es');
mkdirSync(out, { recursive: true });
const face = Skia.Typeface.MakeFreeTypeFaceFromData(Skia.Data.fromBytes((globalThis as unknown as { __FONT__: Uint8Array }).__FONT__))!;
const font = Skia.Font(face, 16);

const shots: Array<[string, Uint8Array]> = [];
function save(name: string, draw: (c: SkCanvas) => void): void {
  const surface = Skia.Surface.MakeOffscreen(W * K, H * K)!;
  const c = surface.getCanvas();
  c.scale(K, K);
  draw(c);
  surface.flush();
  const png = surface.makeImageSnapshot().encodeToBytes();
  writeFileSync(join(out, `${titan}_${name}.png`), png);
  shots.push([name, png]);
}

const id = titan as TitanId;
let t0 = performance.now();
while (prepareRace(id, fighter, 1000) < 1);
console.log(`Painted in ${(performance.now() - t0).toFixed(0)} ms`);

const attack = (w: World, kind: string, from: number) => w.attacks.some((a) => a.kind === kind && a.age === Math.round(from < 1 ? a.warn * from : a.warn + from));
const thing = (w: World, kind: string, near: number) => w.things.some((t) => t.kind === kind && !t.done && Math.abs(t.x - w.runner.x - near) < 9);

const RUN: Array<[string, (w: World) => boolean]> = [
  ['ready', (w) => w.phase === 'ready' && w.phaseAt === 60],
  ['go', (w) => w.phase === 'go' && w.phaseAt === 30],
  ['rock', (w) => thing(w, 'rock', 150)],
  ['wall', (w) => thing(w, 'wall', 130)],
  ['beam', (w) => thing(w, 'beam', 0)],
  ['critter', (w) => thing(w, 'critter', 160)],
  ['spring', (w) => thing(w, 'spring', 90)],
  ['beacon', (w) => w.events.includes('beacon')],
  ['near', (w) => w.phase === 'go' && w.runner.x - w.titan.x < 170],
  ['far', (w) => w.phase === 'go' && w.runner.x - w.titan.x > 620],
  ...['slam', 'low', 'high', 'wave', 'rocks', 'burst', 'breath'].flatMap((k) => [[`${k}_warn`, (w: World) => attack(w, k, 0.7)], [`${k}_hit`, (w: World) => attack(w, k, k === 'breath' ? 16 : k === 'low' || k === 'high' || k === 'wave' ? 24 : 5)]] as Array<[string, (w: World) => boolean]>),
  ['hand_rests', (w) => attack(w, 'slam', 30)],
  ['shot', (w) => w.bolts.some((b) => b.age === 6 && b.kind === 'shot')],
  ['best', (w) => w.runner.action === 'best' && w.runner.at === 14],
  ['best_hits', (w) => w.bursts.some((b) => b.kind === 'bang' && b.size === 3 && b.age === 8)],
  ['awake', (w) => w.runner.form === 1 && w.runner.formLeft === 380],
  ['inverse', (w) => w.runner.form === INVERSE_FORM && w.runner.formLeft === 380],
  ['fusion', (w) => w.runner.form === AWAKE_FIRST && w.runner.formLeft === 500],
  ['hurt', (w) => w.events.includes('hurt')],
  ['trap', (w) => w.phase === 'turn' && w.phaseAt === 34],
  ['stuck', (w) => w.phase === 'turn' && w.phaseAt === 120],
];
const CLIMB: typeof RUN = [
  ['c_start', (w) => w.phaseAt === 60],
  ['c_core', (w) => w.things.some((t) => t.kind === 'core' && !t.done && Math.abs(t.y - w.runner.y) < 20 && Math.abs(t.x - w.runner.x) < 90)],
  ['c_swat_warn', (w) => attack(w, 'swat', 0.7)],
  ['c_swat', (w) => attack(w, 'swat', 20)],
  ['c_shake', (w) => attack(w, 'shake', 0.7)],
  ['c_chaser', (w) => w.runner.y - w.chaser < 130],
  ['c_top', (w) => w.runner.y > w.height - 200],
  ['c_falls', (w) => w.phase === 'turn' && w.phaseAt === 60],
];
const DUEL: typeof RUN = [
  ['d_start', (w) => w.phaseAt === 20],
  ...(['high', 'low', 'slam', 'beam'] as const).flatMap((k) => [[`d_${k}_warn`, (w: World) => w.duel?.move === k && w.duel.at === Math.round(w.duel.warn * 0.8)], [`d_${k}`, (w: World) => w.duel?.move === k && w.duel.at === w.duel.warn + (k === 'beam' ? 20 : 5)]] as Array<[string, (w: World) => boolean]>),
  ['d_tired', (w) => w.duel?.move === 'tired' && w.duel.at === 50],
  ['d_hit', (w) => w.events.includes('duel_hit')],
  ['d_falls', (w) => w.duel?.move === 'fall' && w.duel.at === 60],
];

/** Runs, jumps what it sees and never loses a heart. */
function play(sim: RunSim, n: number): { hold: RunInput; tap: RunInput } {
  const r = sim.runner;
  r.hearts = r.maxHearts;
  const hold = { ...EMPTY_INPUT };
  const tap = { ...EMPTY_INPUT };
  if (sim.act === 'run') {
    hold.right = !(n % 900 > 840);
    const gap = r.ground && !sim.solids.some((s) => s.x0 < r.x + 60 && s.x1 > r.x + 60 && Math.abs(s.y - r.y) < 30);
    const block = sim.things.find((t) => !t.done && t.x > r.x && t.x - r.x < 95 && ['rock', 'wall', 'critter'].includes(t.kind) && t.y < r.y + 60);
    const beam = sim.things.some((t) => !t.done && t.kind === 'beam' && Math.abs(t.x - r.x) < t.w / 2 + 90);
    if (beam) hold.down = true;
    else if (gap || (block && block.kind !== 'wall' && n % 3)) tap.jump = hold.jump = true;
    if (!r.ground && r.vy > 0) hold.jump = true;
    if (block || n % 97 === 0) tap.hit = true;
    if (n % 140 === 0) tap.shot = true;
    if (sim.attacks.some((a) => a.age > a.warn - 12 && a.age < a.warn && ['low', 'wave'].includes(a.kind))) tap.jump = hold.jump = true;
    if (sim.attacks.some((a) => a.age > a.warn - 4 && a.age < a.warn + a.live && ['high', 'breath'].includes(a.kind))) hold.down = true;
    if (n === 500) r.meter = 100;
    if (n > 520 && r.meter >= 100) tap.best = true;
    if (n === 900 || n === 1150) r.spirit = 100;
    if (n === 901) tap.power = true;
    if (n === 1151) tap.invert = true;
    if (n === 2300) r.spirit = 100;
    if (n === 2301) tap.invert = true;
  } else if (sim.act === 'climb') {
    // Up by the shortest way: from one ledge to the next one
    const core = sim.things.find((t) => t.kind === 'core' && !t.done && t.after <= sim.cores);
    if (n % 26 === 0 && r.ground && !(core && Math.abs(core.y - r.y) < 30)) {
      const next = sim.solids.filter((s) => s.kind !== 'ground' && s.after <= sim.cores && s.y > r.y + 5).sort((a, b) => a.y - b.y)[0];
      if (next) Object.assign(r, { x: core && Math.abs(core.y - next.y) < 30 ? core.x - 50 : (next.x0 + next.x1) / 2, y: next.y + 60, vy: 4, ground: false });
    }
    if (core && Math.abs(core.y - r.y) < 30) {
      r.x = core.x - 50;
      r.facing = 1;
      if (n % 60 > 30) tap.hit = true;
    }
    if (sim.attacks.some((a) => a.kind === 'shake')) hold.down = true;
  } else {
    const d = sim.duel!;
    hold.right = d.move === 'tired' && r.x < 400;
    hold.left = d.move !== 'tired' && r.x > 230;
    if (d.move === 'tired') tap.hit = true;
    if ((d.move === 'high' || d.move === 'beam') && d.at > d.warn - 10) hold.down = true;
    if (d.move === 'low' && d.at > d.warn - 12) tap.jump = hold.jump = true;
    if (d.move === 'tired' && d.at === 60) r.facing = 1;
  }
  return { hold, tap };
}

function go(act: 'run' | 'climb' | 'duel', list: typeof RUN): void {
  const sim = new RunSim({ titan: id, fighter, difficulty: 1, seed: 7 });
  if (act !== 'run') {
    for (let n = 0; n < 110; n++) sim.step(EMPTY_INPUT, EMPTY_INPUT);
    if (act === 'climb') startClimb(sim);
    else startDuel(sim);
  }
  const scene = new RunScene(sim);
  const seen = new Set<string>();
  const picture = (c: SkCanvas) => drawRace(c, sim, scene, W, H, font, { left: 0, right: 0, top: 0 });
  let [time, times] = [0, 0];
  const pad = Skia.Surface.MakeOffscreen(W, H)!;
  for (let n = 0; n < 9000 && seen.size < list.length; n++) {
    const { hold, tap } = play(sim, n);
    sim.step(hold, tap);
    scene.update(sim);
    if (sim.phase === 'won' || (act === 'run' && sim.act !== 'run')) break;
    if (process.env.TIME && n % 7 === 0) {
      const t = performance.now();
      picture(pad.getCanvas());
      time += performance.now() - t;
      times++;
    } else if (sim.runner.form && n % 5 === 0) picture(pad.getCanvas());
    for (const [name, test] of list) {
      if (seen.has(name) || !test(sim)) continue;
      seen.add(name);
      picture(pad.getCanvas());
      save(name, picture);
    }
  }
  console.log(`${act}: ${seen.size}/${list.length}; missing ${list.filter(([n]) => !seen.has(n)).map(([n]) => n).join(' ')}`);
  if (times) console.log(`A picture of ${act}: ${(time / times).toFixed(2)} ms`);
}

if (!only || only === 'intro') save('intro', (c) => drawIntro(c, id, fighter, W, H, font, 60, 0.6, false));
if (!only || only === 'run') go('run', RUN);
if (!only || only === 'climb') go('climb', CLIMB);
if ((!only && id === 'ocaso') || only === 'duel') go('duel', DUEL);

if (process.env.TIME) {
  // The same for a match, to compare
  const h = clashEngine.create(fighter, 1, 0, 1, 2, 5, 77);
  let m = clashEngine.snapshot(h);
  const scene = new MatchScene(m);
  while (prepare(1000, STAGES[0].id, [[FIGHTERS[fighter].id, 0], [FIGHTERS[1].id, scene.looks[1]]]) < 1);
  const pad = Skia.Surface.MakeOffscreen(W, H)!;
  let [time, times] = [0, 0];
  for (let n = 0; n < 3000 && m.phase !== 'match_end'; n++) {
    m = clashEngine.step(h, CPU_INPUT, CPU_INPUT);
    scene.update(m);
    if (n % 7) continue;
    while (paintLater(m, scene.looks, true, false, 1000) > 0);
    t0 = performance.now();
    drawMatch(pad.getCanvas(), m, scene, W, H, font, { label: '', insetLeft: 0, insetRight: 0, insetTop: 0, training: false });
    time += performance.now() - t0;
    times++;
  }
  console.log(`A picture of a match: ${(time / times).toFixed(2)} ms`);
}

// All of them together
const cols = 4;
const [w, h] = [W * 0.62, H * 0.62];
const surface = Skia.Surface.MakeOffscreen(w * cols, h * Math.ceil(shots.length / cols))!;
const c = surface.getCanvas();
shots.forEach(([, png], i) => {
  const img = Skia.Image.MakeImageFromEncoded(Skia.Data.fromBytes(png))!;
  c.drawImageRect(img, Skia.XYWHRect(0, 0, W * K, H * K), Skia.XYWHRect((i % cols) * w, Math.floor(i / cols) * h, w - 3, h - 3), Skia.Paint());
});
surface.flush();
writeFileSync(join(out, `${titan}_sheet${only ? `_${only}` : ''}.png`), surface.makeImageSnapshot().encodeToBytes());
console.log(shots.map(([n]) => n).join(' '));
