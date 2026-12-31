// ============================================================================
// The fighter in this world: the same body and the same light as in a match,
// with a run of its own, and what it throws at the titan.
// ============================================================================

import type { SkCanvas } from '@shopify/react-native-skia';
import { fighterAt, partsOf } from '../../mix';
import { drawAura, drawAuraSparks, drawBurst } from '../../render/awakening';
import { getFx, getPaints, getSheet, silhouette, type Sheet } from '../../render/assets';
import { oval, poly, rect, sprite } from '../../render/draw';
import { auraOf } from '../../sprites/awakening';
import { frameOf } from '../../sprites/fightersArt';
import { FX_FRAMES } from '../../sprites/fxArt';
import { INVERSE_FORM, isBeast, isFusion, type FighterId, type FighterView } from '../../types';
import type { Bolt, World } from '../types';
import { getRunner, RUN_FRAMES } from './assets';
import type { RunScene } from './scene';
import { INK } from './world';

/** The floor that the drawings of a match are made for. */
const FLOOR = 296;
const PX = 2;

const ACTIONS: Partial<Record<World['runner']['action'], string>> = { jump: 'jump', dash: 'dash', shot: 'special', best: 'super', power: 'power', hurt: 'hitstun', win: 'victory', lose: 'defeat' };

/** The runner as the engine of the matches would describe it. */
export function viewOf(w: World, floor: number): FighterView {
  const r = w.runner;
  const inverse = isBeast(r.form) ? 1 : 0;
  const air = !r.ground;
  const action = r.action === 'hit' ? (air ? 'air_heavy' : 'heavy') : (ACTIONS[r.action] ?? 'idle');
  return {
    kind: fighterAt(w.fighter).id,
    x: r.x,
    y: FLOOR - Math.max(0, r.y - floor),
    vx: r.vx,
    vy: -r.vy,
    facing: r.facing,
    hp: r.hearts,
    maxHp: r.maxHearts,
    meter: r.meter,
    spirit: r.spirit,
    power: r.form ? (isFusion(r.form) ? 2 : r.form === INVERSE_FORM ? 1 : r.form) : 0,
    powerTimer: r.formLeft,
    powerTotal: r.formTotal,
    inverse,
    turning: 0,
    fused: isFusion(r.form) ? 1 : 0,
    fusing: 0,
    feral: 0,
    touch: 0,
    venom: 0,
    action,
    actionFrame: r.action === 'hit' ? Math.round(r.at * 1.1) + 1 : r.at,
    actionTotal: 40,
    comboHits: 0,
    comboDmg: 0,
    comboTimer: 0,
    lastHitDmg: 40,
    wins: 0,
    flash: 0,
    invuln: r.invuln,
    armor: 0,
    low: r.low ? 1 : 0,
    down: r.action === 'lose' && !air ? 1 : 0,
    stun: 10,
    throwDir: 0,
    note: 0,
    noteTimer: 0,
  };
}

/** The frame it shows, and whether it is one of its run. */
function shownBy(w: World, f: FighterView, scene: RunScene): { frame: string; run: boolean } {
  const r = w.runner;
  if (r.low && (r.action === 'slide' || r.action === 'idle' || r.action === 'run')) return Math.abs(r.vx) > 1.4 ? { frame: 'slide', run: true } : { frame: w.act === 'climb' ? 'cling' : 'crouch', run: w.act === 'climb' };
  // A giant in a fight walks, also backwards
  if (r.action === 'run' && r.ground && w.act === 'duel') return { frame: frameOf({ ...f, action: 'walk' }, w.frame), run: false };
  if (r.action === 'run' && r.ground) return { frame: `run${Math.floor(scene.stride) % RUN_FRAMES}`, run: true };
  return { frame: frameOf(f, w.frame), run: false };
}

/** The body with everything around it. The canvas is that of the world. */
export function drawRunner(c: SkCanvas, w: World, scene: RunScene, still = false): void {
  const r = w.runner;
  const floor = w.act === 'duel' ? 0 : scene.floor;
  const f = viewOf(w, floor);
  const body = getSheet(f.kind, 0, r.form);
  const runs = getRunner(f.kind, r.form);
  if (!body) return;
  const now = shownBy(w, f, scene);
  if (!still) scene.shown = now;
  if (now.run && !runs) return;
  const sheet: Sheet = now.run && runs ? runs : body;
  const { sprite: paint } = getPaints();
  const flip = r.facing < 0;

  c.save();
  // The effects of a match think that the floor is where it was
  c.translate(0, -floor - FLOOR);
  if (floor > -900) {
    const k = Math.max(0.3, 1 - (r.y - floor) / 260);
    oval(c, r.x, FLOOR + 1, 34 * k, 6 * k, INK, 0.45 * k);
  }
  if (w.act !== 'duel') {
    const tint = silhouette(r.form ? auraOf(f.kind, 0, r.form)[0] : fighterAt(w.fighter).accent);
    for (const g of scene.ghosts) {
      const s = g.run ? getRunner(f.kind, g.form) : getSheet(f.kind, 0, isBeast(g.form) || isFusion(g.form) ? g.form : 0);
      if (!s) continue;
      tint.setAlphaf(0.4 * (1 - g.age / 12));
      sprite(c, s, g.frame, g.x, FLOOR + floor - g.y, PX, g.facing < 0, tint);
    }
  }
  drawAura(c, sheet, now.frame, f, 0, r.x, w.frame);
  const blink = r.invuln > 0 && r.action !== 'dash' && r.action !== 'power' && r.action !== 'best' && w.frame % 6 < 3;
  paint.setAlphaf(blink ? 0.45 : 1);
  sprite(c, sheet, now.frame, r.x, f.y, PX, flip, paint);
  paint.setAlphaf(1);
  if (r.action === 'hurt' && r.at < 8) {
    const p = silhouette('#ffffff');
    p.setAlphaf(0.8 - r.at * 0.1);
    sprite(c, sheet, now.frame, r.x, f.y, PX, flip, p);
  }
  // The blow: a mark ahead of the fist, so that its reach can be learnt
  if (r.action === 'hit' && r.at >= 3 && r.at <= 10) {
    const [outer, inner] = r.form ? auraOf(f.kind, 0, r.form) : [fighterAt(w.fighter).accent, '#ffffff'];
    const k = (r.at - 3) / 8;
    const d = r.facing;
    for (const [size, color] of [[1, outer], [0.68, inner]] as const) {
      const pts: number[] = [];
      for (let i = 0; i <= 8; i++) pts.push(r.x + d * Math.cos(-1.25 + i * 0.31) * 78 * size, f.y - 44 + Math.sin(-1.25 + i * 0.31) * 50 * size);
      for (let i = 8; i >= 0; i--) pts.push(r.x + d * (Math.cos(-1.25 + i * 0.31) * 56 * size - 6), f.y - 44 + Math.sin(-1.25 + i * 0.31) * 44 * size);
      poly(c, pts, color, 0.95 * (1 - k));
    }
  }
  if (r.action === 'dash') for (let i = 0; i < 5; i++) rect(c, r.x - r.facing * (40 + i * 24) - 30, f.y - 14 - i * 17, 60, 3, '#ffffff', 0.7 - i * 0.1);
  drawAuraSparks(c, f, 0, w.frame);
  drawBurst(c, f, 0, w.frame);
  c.restore();
}

/** What some of them already throw in a match. The others throw a ball of their own light. */
const OWN: Partial<Record<FighterId, string>> = { vesper: 'pulse', solis: 'orb', umbra: 'gear', rumbo: 'boomerang', oriel: 'shard' };

export function drawBolt(c: SkCanvas, w: World, b: Bolt): void {
  const meta = fighterAt(w.fighter);
  const [outer, inner] = w.runner.form ? auraOf(meta.id, 0, w.runner.form) : [meta.accent, '#ffffff'];
  const big = b.kind === 'best' ? 2.6 : 1;
  const y = -b.y;
  const speed = Math.hypot(b.vx, b.vy) || 1;
  const [ux, uy] = [b.vx / speed, -b.vy / speed];
  // Its tail
  for (let i = 5; i > 0; i--) oval(c, b.x - ux * i * 13 * big, y - uy * i * 13 * big, (15 - i * 2) * big, (12 - i * 1.6) * big, i % 2 ? outer : inner, 0.62 - i * 0.09);
  oval(c, b.x, y, 26 * big, 24 * big, outer, 0.35);
  const own = OWN[partsOf(meta.id).power];
  if (own) {
    const { sprite: paint } = getPaints();
    sprite(c, getFx(), `${own}${Math.floor(w.frame / 3) % FX_FRAMES[own]}`, b.x, y, PX * big, b.vx < 0, paint);
    return;
  }
  const beat = 1 + Math.sin(b.age * 0.9) * 0.12;
  oval(c, b.x, y, 17 * big * beat, 16 * big * beat, outer);
  oval(c, b.x + 2, y - 2, 11 * big * beat, 10 * big * beat, inner);
  for (let i = 0; i < 4; i++) {
    const a = b.age * 0.4 + i * 1.57;
    rect(c, b.x + Math.cos(a) * 24 * big - 3, y + Math.sin(a) * 22 * big - 3, 6, 6, i % 2 ? outer : inner);
  }
}
