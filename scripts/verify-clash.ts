// ============================================================================
// End-to-end verification suite for Open Clash:
//   - Compiled Rust/wasm2js fighting engine across all 18 fighters & 18 worlds
//   - Core fighting mechanics (combos, blocking, perfect parry, dash, projectiles,
//     super move, survival HP carry, training auto-heal, AI match stability)
//   - Both ways of the awakening: the phases, and the inverse form of each fighter
//   - The 36 fusions of both: how they come, their powers, their bodies and drawings
//   - Forged fighters: their three parts, their drawings and the shelf (`verify-forge.ts`)
//   - Every frame a real match asks for exists; portraits, effects and arenas
//   - The stories: their chapters, their bosses and what they unlock
//   - The save: damaged copies, old versions, and the copy in the cloud
//   - 25 chiptune tracks & 40 SFX WAV synthesis
//   - App icon assets & EN/ES coverage of every text in the menus, HUD and engine
// ============================================================================

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { clashEngine } from '../src/engine/jsEngine';
import {
  ALL_BGM,
  ALL_SFX,
  AWAKE_FIRST,
  DUMMIES,
  FERALS,
  FIGHTERS,
  formOf,
  INVERSE_FIRST,
  INVERSE_FORM,
  INVERSE_MOVES,
  isFusion,
  LAST_PHASE,
  NOTES,
  packInput,
  POWER_BURST,
  SHOTS,
  STAGES,
  TOUCHES,
  ULTRA_PHASE,
  type InputState,
  type MatchView,
} from '../src/game/types';
import { blowsOf, FUSIONS, GIFTS, TOUCH_SAYS } from '../src/game/fusions';
import { BLOW_SAYS, BLOWS, callOf, GIANTS, GUARD_SAYS, GUARDS, STANDS, WRATHS } from '../src/game/giants';
import { GIANT_ART } from '../src/game/sprites/giants';
import { checkGiant } from './giant-check';
import type { FusionPiece, FxArt } from '../src/game/sprites/art';
import type { PixelCanvas } from '../src/game/sprites/pixels';
import { INVERSE_ART } from '../src/game/sprites/inverse';
import { FRAME_NAMES, FighterSheetJob, frameOf, lastPhaseJob, paintPortrait, paintPose, phaseJob, type Look } from '../src/game/sprites/fightersArt';
import { AWAKENED_FX } from '../src/game/sprites/awakenedFx';
import { auraOf } from '../src/game/sprites/awakening';
import { buildFxAtlas, FX_FRAMES } from '../src/game/sprites/fxArt';
import { paintStage } from '../src/game/sprites/stageArt';
import { artOf, AwakenedFxJob, FusionFxJob, PHASE_TWO_ONLY, RecolorJob } from '../src/game/sprites/phaseTwo';
import type { AtlasData } from '../src/game/sprites/atlas';
import { Rumble, TAPS } from '../src/game/rumble';
import { landscape } from '../src/game/screen';
import { steerStick, type Dirs } from '../src/controls/stick';
import { DEFAULT_PROGRESS, mergeProgress, readProgress, sameProgress } from '../src/game/progress';
import { afterChapter, ALL_CHAPTERS, ARCS, arcToGoOn, BOSS_HINTS, CHAPTERS, chapterWon, fighterIndex, isArcOpen, isUnlocked, rungOf, stageIndex, wonOf, type ArcId } from '../src/game/story';
import { newCopy, readCode, showCode, syncCopy, type Send } from '../src/storage/cloudSave';
import { loadProgress, saveProgress, type Store } from '../src/storage/saveStorage';
import { getSong } from '../src/audio/songs';
import { renderSong } from '../src/audio/chiptune';
import { synthesizeSfxWav } from '../src/audio/wavSynth';
import { ES, langFromLocales, setLang, tr } from '../src/i18n';
import { indexOfParts } from '../src/game/mix';
import { verifyForge } from './verify-forge';
import { fallen, isOpen, REALMS } from '../src/game/titans/realms';
import { afterRun } from '../src/game/titans/record';
import { RunSim } from '../src/game/titans/run';
import { REALM_ART } from '../src/game/titans/art';
import { painted, type Drawing } from '../src/game/titans/art/kit';
import { flaws, playBot, playNaive } from './titan-bot';

let passed = 0;
let failed = 0;

function check(label: string, cond: boolean, detail = ''): void {
  if (cond) {
    passed++;
    console.log(`  ✔ ${label}`);
  } else {
    failed++;
    console.error(`  ✘ ${label}${detail ? ` — ${detail}` : ''}`);
  }
}

const EMPTY_INPUT: InputState = {
  left: false,
  right: false,
  up: false,
  down: false,
  light: false,
  heavy: false,
  special: false,
  dash: false,
  superMove: false,
  power: false,
  invert: false,
  giant: false,
};

function inp(overrides: Partial<InputState> = {}): number {
  return packInput({ ...EMPTY_INPUT, ...overrides });
}

/**
 * Whether a drawing goes on out of its canvas: one pixel out of each edge, where
 * a flat side of more than a few would show. What stands on the floor may go under it.
 */
function cutBy(at: FxArt['at'], n: number, w: number, h: number, standing = false): string {
  const out = (x: number, y: number) => at(n, x - w / 2 + 0.5, y - h / 2 + 0.5) !== null;
  const sides = {
    top: Array.from({ length: w }, (_, x) => out(x, -1)),
    bottom: standing ? [] : Array.from({ length: w }, (_, x) => out(x, h)),
    left: Array.from({ length: h }, (_, y) => out(-1, y)),
    right: Array.from({ length: h }, (_, y) => out(w, y)),
  };
  return Object.entries(sides)
    .map(([side, px]) => [side, px.filter(Boolean).length] as const)
    .filter(([, cut]) => cut > 8)
    .map(([side, cut]) => `${side}, ${cut} px`)
    .join('; ');
}

function skipIntro(h: number): MatchView {
  let v = clashEngine.snapshot(h);
  for (let i = 0; i < 120 && v.phase === 'intro'; i++) {
    v = clashEngine.step(h, 0, 0);
  }
  return v;
}

console.log('=== Open Clash Verification ===\n');

// 1. Engine version & every fighter and stage
console.log('1. Rust/wasm2js Engine & Roster');
const ver = clashEngine.version();
check(`Engine version present (${ver})`, /^open-clash-rust \d+\.\d+\.\d+$/.test(ver), `got "${ver}"`);

check(
  `${FIGHTERS.length} fighters, ${STAGES.length} worlds, ${ALL_BGM.length} songs and ${ARCS.length} stories`,
  FIGHTERS.length === 18 && STAGES.length === 18 && ALL_BGM.length === 25 && ARCS.length === 7 && FIGHTERS.every((f, i) => f.index === i) && STAGES.every((st, i) => st.index === i && st.code === `W-${i + 1}`)
);

for (let i = 0; i < FIGHTERS.length; i++) {
  const f = FIGHTERS[i];
  const opp = FIGHTERS[(i + 1) % FIGHTERS.length];
  const st = STAGES[i % STAGES.length];
  const h = clashEngine.create(f.index, opp.index, st.index, 0, 1);
  let v = skipIntro(h);
  check(
    `${f.name} vs ${opp.name} @ ${st.code} ${st.name} starts cleanly`,
    v.phase === 'fight' && v.fighters[0].kind === f.id && v.fighters[1].kind === opp.id && v.stage === st.id
  );
  // Run 240 frames of AI vs AI combat
  const t0 = performance.now();
  let hadValidState = true;
  for (let k = 0; k < 240; k++) {
    v = clashEngine.step(h, 0xffffffff, 0xffffffff);
    if (
      !Number.isFinite(v.fighters[0].x) ||
      !Number.isFinite(v.fighters[1].x) ||
      v.fighters[0].hp < 0 ||
      v.fighters[1].hp < 0
    ) {
      hadValidState = false;
      break;
    }
  }
  const msPerFrame = (performance.now() - t0) / 240;
  check(
    `  240f AI duel stable (${msPerFrame.toFixed(3)} ms/frame)`,
    hadValidState && msPerFrame < 2.0,
    `ms/f=${msPerFrame.toFixed(3)}`
  );
  clashEngine.destroy(h);
}

// The screen: upright numbers, even for a moment, never reach the controls
{
  const notch = { top: 0, right: 59, bottom: 21, left: 59 };
  const upright = { top: 59, right: 0, bottom: 34, left: 0 };
  const good = landscape(844, 390, notch, null);
  check(
    'The controls stay in place while the phone says it is upright',
    good.width === 844 &&
      landscape(390, 844, upright, good) === good &&
      landscape(844, 390, upright, good) === good &&
      landscape(844, 390, notch, good) === good &&
      landscape(390, 844, upright, null).width === 844 &&
      landscape(932, 430, notch, good).width === 932
  );
}

// The vibration, always from the player's side
{
  /** Taps of a training match: `me` and `foe` answer with each one's buttons. */
  const feel = (foeId: number, frames: number, me: (k: number, v: MatchView) => number, foe: (k: number, v: MatchView) => number = () => 0) => {
    const h = clashEngine.create(1, foeId, 0, 3, 2);
    let v = skipIntro(h);
    const rumble = new Rumble();
    const out: { k: number; w: number }[] = [];
    let lost = 0;
    for (let k = 0; k < frames; k++) {
      const hp = v.fighters[0].hp;
      v = clashEngine.step(h, me(k, v), foe(k, v));
      lost = Math.max(lost, hp - v.fighters[0].hp);
      const tap = rumble.step(v);
      if (tap) out.push({ k, w: TAPS.indexOf(tap) + 1 });
    }
    clashEngine.destroy(h);
    return { taps: out, force: out.reduce((a, t) => a + t.w, 0), lost };
  };
  const near = (v: MatchView) => v.fighters[1].x - v.fighters[0].x <= 60;
  /** One blow, given or taken, from up close. */
  const blow = (move: Partial<InputState>, mine: boolean) =>
    feel(0, 150, (k, v) => (!mine ? 0 : k < 50 && !near(v) ? inp({ right: true }) : k === 60 ? inp(move) : 0), (k, v) => (mine ? 0 : k < 50 && !near(v) ? inp({ left: true }) : k === 60 ? inp(move) : 0));

  check('Standing still does not vibrate', feel(0, 90, () => 0).taps.length === 0);
  const walk = feel(0, 60, () => inp({ left: true })).taps;
  check('Each step vibrates, from the first moment', walk.length >= 3 && walk[0].k <= 1 && walk.every((t) => t.w < TAPS.length), JSON.stringify(walk));
  check('No steps against the wall', feel(0, 500, () => inp({ left: true })).taps.every((t) => t.k < 300));
  const [light, heavy, power] = [blow({ light: true }, false), blow({ heavy: true }, false), blow({ down: true, special: true }, false)];
  check('Blows taken vibrate by how much they hurt, and powers the most', light.lost > 0 && light.force > 0 && heavy.force > light.force && power.force > heavy.force, `${light.force} ${heavy.force} ${power.force}`);
  const given = blow({ heavy: true }, true).taps.filter((t) => t.k > 60).reduce((a, t) => a + t.w, 0);
  check('Landing a blow vibrates less than taking it', given > 0 && given < heavy.force, `${given} ${heavy.force}`);
}

// 2. Core Combat Mechanics
console.log('\n2. Core Fighting Mechanics');
{
  // Light -> Heavy combo cancel
  const h = clashEngine.create(0, 1, 0, 1, 1);
  let v = skipIntro(h);
  const startHp = v.fighters[1].hp;
  for (let i = 0; i < 60 && v.fighters[1].x - v.fighters[0].x > 52; i++) {
    v = clashEngine.step(h, inp({ right: true }), 0);
  }
  v = clashEngine.step(h, inp({ light: true }), 0);
  for (let i = 0; i < 8; i++) v = clashEngine.step(h, 0, 0);
  const afterLight = v.fighters[1].hp;
  v = clashEngine.step(h, inp({ heavy: true }), 0);
  for (let i = 0; i < 20; i++) v = clashEngine.step(h, 0, 0);
  const afterHeavy = v.fighters[1].hp;
  check(
    `Light → Heavy cancel combo deals damage (${startHp} -> ${afterLight} -> ${afterHeavy})`,
    afterLight < startHp && afterHeavy < afterLight && v.fighters[0].meter > 0
  );
  clashEngine.destroy(h);
}

{
  // Blocking vs Perfect Parry
  const h = clashEngine.create(0, 1, 1, 1, 1);
  let v = skipIntro(h);
  for (let i = 0; i < 60 && v.fighters[1].x - v.fighters[0].x > 52; i++) {
    v = clashEngine.step(h, inp({ right: true }), 0);
  }
  const hpBeforeBlock = v.fighters[1].hp;
  // P1 attacks, P2 holds back (right, since P2 faces left)
  v = clashEngine.step(h, inp({ light: true }), inp({ right: true }));
  let sawBlock = false;
  for (let i = 0; i < 14; i++) {
    v = clashEngine.step(h, 0, inp({ right: true }));
    if (v.events.includes('block')) sawBlock = true;
  }
  const chipDmg = hpBeforeBlock - v.fighters[1].hp;
  check(`Hold-back blocks attack with minor chip (${chipDmg} dmg)`, sawBlock && chipDmg <= 3);

  // Neutral-Y Perfect Parry (step back into melee range after block pushback)
  for (let i = 0; i < 20; i++) v = clashEngine.step(h, 0, 0);
  for (let i = 0; i < 40 && v.fighters[1].x - v.fighters[0].x > 50; i++) {
    v = clashEngine.step(h, inp({ right: true }), 0);
  }
  const hpBeforeParry = v.fighters[1].hp;
  const meterBeforeParry = v.fighters[1].meter;
  v = clashEngine.step(h, inp({ light: true }), inp({ dash: true })); // P1 attacks while P2 neutral-Y parries
  let sawParry = false;
  for (let i = 0; i < 12; i++) {
    v = clashEngine.step(h, 0, 0);
    if (v.events.includes('parry')) sawParry = true;
  }
  check(
    `Neutral-Y Perfect Parry takes 0 dmg & builds meter (+${v.fighters[1].meter - meterBeforeParry})`,
    sawParry && v.fighters[1].hp === hpBeforeParry && v.fighters[1].meter >= meterBeforeParry + 20
  );
  clashEngine.destroy(h);
}

{
  // Projectile specials (Vesper, Solis, Umbra, Rumbo, Tambo, Oriel, Mirela, Alba, Reves, Bruma)
  for (const idx of [2, 4, 5, 6, 8, 9, 12, 14, 15, 16]) {
    const h = clashEngine.create(idx, 1, idx, 1, 1);
    let v = skipIntro(h);
    v = clashEngine.step(h, inp({ special: true }), 0);
    let spawned = false;
    for (let i = 0; i < 25; i++) {
      v = clashEngine.step(h, 0, 0);
      if (v.projectiles.length > 0) spawned = true;
    }
    check(`${FIGHTERS[idx].name} spawns ${FIGHTERS[idx].specialName} projectile`, spawned);
    clashEngine.destroy(h);
  }
}

{
  // Dash invulnerability & Survival HP carry & Training auto-heal
  const h = clashEngine.create(0, 1, 0, 2, 1); // mode 2 = survival
  clashEngine.setP1Hp(h, 77);
  let v = skipIntro(h);
  check(`Survival HP carry preserves custom HP (${v.fighters[0].hp})`, v.fighters[0].hp === 77);
  const x0 = v.fighters[0].x;
  v = clashEngine.step(h, inp({ right: true, dash: true }), 0);
  const inv = v.fighters[0].invuln;
  for (let i = 0; i < 10; i++) v = clashEngine.step(h, 0, 0);
  check(`Directional-Y Dash grants i-frames & moves forward (invuln=${inv}, dx=${Math.round(v.fighters[0].x - x0)})`, inv > 0 && v.fighters[0].x > x0 + 18);
  clashEngine.destroy(h);

  const ht = clashEngine.create(0, 1, 0, 3, 1); // mode 3 = training
  let vt = skipIntro(ht);
  for (let i = 0; i < 150; i++) vt = clashEngine.step(ht, 0, 0);
  check(`Training mode keeps infinite timer (${vt.timerSec}) & regenerates meter (${vt.fighters[0].meter})`, vt.timerSec === 99 && vt.fighters[0].meter > 0);
  clashEngine.destroy(ht);
}

{
  // Throws beat blocking, sweeps knock down, training dummies obey
  const h = clashEngine.create(0, 1, 0, 1, 1);
  let v = skipIntro(h);
  for (let i = 0; i < 80 && v.fighters[1].x - v.fighters[0].x > 42; i++) v = clashEngine.step(h, inp({ right: true }), 0);
  const hp = v.fighters[1].hp;
  let thrown = false;
  for (let i = 0; i < 45; i++) {
    v = clashEngine.step(h, i < 3 ? inp({ right: true, heavy: true }) : 0, inp({ right: true }));
    if (v.fighters[1].action === 'thrown') thrown = true;
  }
  check(`Throw beats a held block (${hp} -> ${v.fighters[1].hp})`, thrown && v.fighters[1].hp < hp);
  clashEngine.destroy(h);

  const s = clashEngine.create(0, 1, 0, 1, 1);
  v = skipIntro(s);
  for (let i = 0; i < 80 && v.fighters[1].x - v.fighters[0].x > 52; i++) v = clashEngine.step(s, inp({ right: true }), 0);
  let floored = false;
  for (let i = 0; i < 50; i++) {
    v = clashEngine.step(s, i < 4 ? inp({ down: true, heavy: true }) : 0, 0);
    if (v.fighters[1].action === 'knockdown') floored = true;
  }
  check('Down + Heavy sweeps the rival to the floor', floored);
  clashEngine.destroy(s);

  const t = clashEngine.create(0, 1, 0, 3, 1);
  clashEngine.setDummy(t, 1);
  for (let i = 0; i < 20; i++) v = clashEngine.step(t, 0, 0xffffffff);
  check('Training dummy crouches when told to', v.fighters[1].action === 'crouch');
  clashEngine.destroy(t);
}

{
  // Awakening: every fighter, with its button (training starts with the gauge full)
  const wrong: string[] = [];
  for (const f of FIGHTERS) {
    const blow = (awake: boolean): number => {
      const h = clashEngine.create(f.index, 1, 0, 3, 1);
      let v = clashEngine.snapshot(h);
      if (awake) {
        v = clashEngine.step(h, inp({ power: true }), 0);
        if (v.fighters[0].action !== 'power' || !v.events.includes('power_up')) wrong.push(`${f.name} does not awaken`);
        let burst = 0;
        for (let i = 0; i < 80; i++) {
          v = clashEngine.step(h, 0, 0);
          if (!burst && v.fighters[0].power === 1) burst = v.fighters[0].actionFrame;
        }
        const g = v.fighters[0];
        if (burst !== POWER_BURST || g.power !== 1 || g.spirit >= 100 || !(g.powerTimer > 0 && g.powerTimer < g.powerTotal)) wrong.push(`${f.name}: burst ${burst}`);
      }
      for (let i = 0; i < 200 && v.fighters[1].x - v.fighters[0].x > 50; i++) v = clashEngine.step(h, inp({ right: true }), 0);
      const hp = v.fighters[1].hp;
      v = clashEngine.step(h, inp({ light: true }), 0);
      let low = hp;
      // Some of them hit twice once awakened: the second one counts
      for (let i = 0; i < 22; i++) {
        v = clashEngine.step(h, 0, 0);
        low = Math.min(low, v.fighters[1].hp);
      }
      if (awake) {
        for (let i = 0; i < 700 && v.fighters[0].power; i++) v = clashEngine.step(h, 0, 0);
        if (v.fighters[0].power) wrong.push(`${f.name} never calms down`);
      }
      clashEngine.destroy(h);
      return hp - low;
    };
    const [calm, awake] = [blow(false), blow(true)];
    if (!(calm > 0 && awake > calm)) wrong.push(`${f.name}: ${calm} -> ${awake}`);
  }
  check(`All ${FIGHTERS.length} fighters awaken with Z, hit harder and calm down`, wrong.length === 0, wrong.join(', '));
}

{
  // Phase 2 and its Ultra: the gauge fills again, down + star, from far away
  const wrong: string[] = [];
  for (const f of FIGHTERS) {
    const h = clashEngine.create(f.index, 1, 0, 3, 1);
    let v = clashEngine.step(h, inp({ power: true }), 0);
    for (let i = 0; i < 400 && v.fighters[0].power < ULTRA_PHASE; i++) v = clashEngine.step(h, i % 20 === 0 && v.fighters[0].spirit >= 100 ? inp({ power: true }) : 0, 0);
    if (v.fighters[0].power !== ULTRA_PHASE || v.fighters[0].meter < 100) wrong.push(`${f.name} has no phase 2`);
    for (let i = 0; i < 40; i++) v = clashEngine.step(h, 0, 0);
    const hp = v.fighters[1].hp;
    v = clashEngine.step(h, inp({ down: true, superMove: true }), 0);
    if (v.fighters[0].action !== 'ultra') wrong.push(`${f.name}: ${v.fighters[0].action}`);
    let low = hp;
    for (let i = 0; i < 170; i++) {
      v = clashEngine.step(h, 0, 0);
      low = Math.min(low, v.fighters[1].hp);
    }
    if (hp - low < 200) wrong.push(`${f.name}'s Ultra only takes ${hp - low}`);
    clashEngine.destroy(h);
  }
  check('Phase 2 comes with Z again, and brings an Ultra (down + star)', wrong.length === 0, wrong.join(', '));
}

{
  // Phase 3: the last one, with a Super that fills on its own
  const wrong: string[] = [];
  for (const f of FIGHTERS) {
    const h = clashEngine.create(f.index, 1, 0, 3, 1);
    let v = clashEngine.step(h, inp({ power: true }), 0);
    for (let i = 0; i < 900 && v.fighters[0].power < LAST_PHASE; i++) v = clashEngine.step(h, i % 20 === 0 && v.fighters[0].spirit >= 100 ? inp({ power: true }) : 0, 0);
    if (v.fighters[0].power !== LAST_PHASE) wrong.push(`${f.name} stays in phase ${v.fighters[0].power}`);
    for (let i = 0; i < 1500 && v.fighters[0].power; i++) v = clashEngine.step(h, 0, 0);
    if (v.fighters[0].power) wrong.push(`${f.name} never calms down`);
    clashEngine.destroy(h);
  }
  check('Phase 3 comes with Z once more, and ends', wrong.length === 0, wrong.join(', '));
}

{
  // The power in the air: jump, then down + X
  const wrong: string[] = [];
  for (const f of FIGHTERS) {
    const h = clashEngine.create(f.index, 1, 0, 1, 1);
    let v = skipIntro(h);
    for (let i = 0; i < 18; i++) v = clashEngine.step(h, i < 3 ? inp({ up: true, right: true }) : 0, 0);
    let seen = false;
    for (let i = 0; i < 90; i++) {
      v = clashEngine.step(h, i < 2 ? inp({ down: true, special: true }) : 0, 0);
      if (v.fighters[0].action === 'air_power') seen = true;
    }
    if (!seen) wrong.push(`${f.name} has none`);
    if (v.fighters[0].action !== 'idle') wrong.push(`${f.name} ends in ${v.fighters[0].action}`);
    clashEngine.destroy(h);
  }
  check('Everybody has a power in the air, and lands from it', wrong.length === 0, wrong.join(', '));
}

{
  // The inverse form: its own button, its own X, down + X and Super, and no Ultra
  const wrong: string[] = [];
  const moves: string[] = [];
  const silent: string[] = [];
  for (const f of FIGHTERS) {
    const h = clashEngine.create(f.index, 1, 0, 3, 1);
    let v = clashEngine.step(h, inp({ invert: true }), 0);
    const rest = (frames: number, until: (m: MatchView) => boolean) => {
      for (let i = 0; i < frames && !until(v); i++) v = clashEngine.step(h, 0, 0);
    };
    const wild = () => v.fighters[0].power > 0 && v.fighters[0].inverse === 1;
    /** Its gauge fills in training: turns whenever it can, until it is wild and free to move. */
    const turn = () => {
      for (let i = 0; i < 1500 && !(wild() && v.fighters[0].action === 'idle' && v.fighters[0].powerTimer > 200); i++) v = clashEngine.step(h, !wild() && i % 9 === 0 ? inp({ invert: true }) : 0, 0);
    };
    if (v.fighters[0].action !== 'power' || v.fighters[0].turning !== 1) wrong.push(`${f.name} does not turn`);
    rest(80, () => wild());
    if (formOf(v.fighters[0]) !== INVERSE_FORM) wrong.push(`${f.name} has another form`);

    const presses: Array<[string, Partial<InputState>]> = [['feral', { special: true }], ['feral_skill', { down: true, special: true }], ['feral_super', { superMove: true }]];
    presses.forEach(([action, keys], i) => {
      turn();
      rest(600, (m) => i < 2 || m.fighters[0].meter >= 100);
      turn();
      for (let k = 0; k < 120 && Math.abs(v.fighters[1].x - v.fighters[0].x) > 100; k++) v = clashEngine.step(h, inp(v.fighters[1].x > v.fighters[0].x ? { right: true } : { left: true }), 0);
      const hp = v.fighters[1].hp;
      let low = hp;
      const styles = new Set<number>();
      for (let k = 0; k < 150; k++) {
        v = clashEngine.step(h, k < 2 ? inp(keys) : 0, 0);
        if (v.fighters[0].action === action) styles.add(v.fighters[0].feral);
        low = Math.min(low, v.fighters[1].hp);
      }
      const seen = [...styles].map((n) => FERALS[n]).join('+');
      if (seen !== INVERSE_MOVES[f.id][i]) moves.push(`${f.name} ${action}: ${seen || 'nothing'} instead of ${INVERSE_MOVES[f.id][i]}`);
      if (low >= hp) silent.push(`${f.name} ${action}`);
    });
    clashEngine.destroy(h);
  }
  check(`All ${FIGHTERS.length} fighters turn into their inverse form with its own button`, wrong.length === 0, wrong.join(', '));
  check('Its X, down + X and Super are the ones that INVERSE_MOVES says', moves.length === 0, moves.join(', '));
  check('Each one of them hurts from close by', silent.length === 0, silent.join(', '));

  // With its own button it goes up the three phases, and never has an Ultra
  const paths: string[] = [];
  for (const f of FIGHTERS) {
    const h = clashEngine.create(f.index, 1, 0, 3, 1);
    let v = clashEngine.snapshot(h);
    for (let phase = 1; phase <= LAST_PHASE; phase++) {
      for (let i = 0; i < 700 && v.fighters[0].power < phase; i++) v = clashEngine.step(h, i % 9 === 0 && v.fighters[0].spirit >= 100 ? inp({ invert: true }) : 0, 0);
      if (v.fighters[0].power !== phase || formOf(v.fighters[0]) !== INVERSE_FORM) paths.push(`${f.name}: phase ${v.fighters[0].power} instead of ${phase}, form ${formOf(v.fighters[0])}`);
    }
    // Down and the star is still its only Super
    for (let i = 0; i < 40; i++) v = clashEngine.step(h, 0, 0);
    v = clashEngine.step(h, inp({ down: true, superMove: true }), 0);
    if (v.fighters[0].action !== 'feral_super') paths.push(`${f.name}: ${v.fighters[0].action} with down and the star`);
    for (let i = 0; i < 1500 && v.fighters[0].power; i++) v = clashEngine.step(h, 0, 0);
    if (v.fighters[0].power || v.fighters[0].inverse) paths.push(`${f.name} never comes back`);
    clashEngine.destroy(h);
  }
  check('The same button takes an inverse form up to phase 3, with no Ultra', paths.length === 0, paths.join(', '));

  // A wild rival: inverse from the first frame to the last, in every round
  const tame: string[] = [];
  for (const f of FIGHTERS) {
    const h = clashEngine.create(0, f.index, 0, 1, 1, 0, 5 + f.index);
    clashEngine.setWild(h);
    let v = clashEngine.snapshot(h);
    let round = 0;
    let frames = 0;
    for (; frames < 16000 && v.phase !== 'match_end'; frames++) {
      if (v.phase === 'fight' && v.round !== round) {
        round = v.round;
        if (v.fighters[0].spirit < 100) tame.push(`${f.name}: the hero starts round ${round} with ${v.fighters[0].spirit}`);
      }
      if (formOf(v.fighters[1]) !== INVERSE_FORM) {
        tame.push(`${f.name} calms down in round ${v.round}`);
        break;
      }
      // Nobody touches the hero, so that the first round lasts
      v = clashEngine.step(h, 0, round < 2 ? 0 : 0xffffffff);
    }
    if (round < 2 || frames < 3600) tame.push(`${f.name}: only ${round} rounds and ${frames} frames`);
    clashEngine.destroy(h);
  }
  check('A wild rival stays in its inverse form for whole rounds, and the hero starts them with the bar full', tame.length === 0, tame.join(', '));
}

{
  // The fusions: in a form, the button of the other one. The form that was first commands
  const wrong: string[] = [];
  const moves: string[] = [];
  const silent: string[] = [];
  const blows: string[] = [];
  const ECHOES: readonly string[] = ['rise', 'fly', 'surge', 'drop', 'halo', 'mine', 'return'];
  for (const f of FIGHTERS) {
    /** Turns with these buttons, one after the other, as soon as the bar is full, and waits until it can move. */
    const turn = (h: number, keys: Array<'power' | 'invert'>): MatchView => {
      let v = clashEngine.snapshot(h);
      keys.forEach((key, n) => {
        for (let i = 0; i < 900 && v.fighters[0].power < n + 1; i++) v = clashEngine.step(h, i % 9 === 0 && v.fighters[0].spirit >= 100 ? inp({ [key]: true }) : 0, 0);
      });
      for (let i = 0; i < 60 && v.fighters[0].action !== 'idle'; i++) v = clashEngine.step(h, 0, 0);
      return v;
    };
    const paths: Array<[number, Array<'power' | 'invert'>]> = [
      [INVERSE_FIRST, ['invert', 'power']],
      [AWAKE_FIRST, ['power', 'invert']],
      // From phase 2, and a fusion that goes up: the button does not matter any more
      [INVERSE_FIRST, ['invert', 'invert', 'power']],
      [AWAKE_FIRST, ['power', 'power', 'invert']],
      [INVERSE_FIRST, ['invert', 'power', 'power']],
      [AWAKE_FIRST, ['power', 'invert', 'invert']],
    ];
    for (const [form, keys] of paths) {
      const h = clashEngine.create(f.index, 1, 0, 3, 1);
      let v = turn(h, keys);
      const g = v.fighters[0];
      if (formOf(g) !== form || g.power !== keys.length) wrong.push(`${f.name}: ${keys.join(' + ')} gives form ${formOf(g)} at phase ${g.power}`);
      const m = FUSIONS[f.id][form - INVERSE_FIRST];
      if (keys.length === 2) {
        // Each power, with its echo, and both Supers
        const presses: Array<[string, Partial<InputState>, string]> = [
          ['X', { special: true }, m.styles[0]],
          ['down + X', { down: true, special: true }, m.styles[1]],
          ['the star', { superMove: true }, m.styles[2]],
          ['down + the star', { down: true, superMove: true }, 'ultra'],
        ];
        for (const [name, buttons, style] of presses) {
          for (let i = 0; i < 1500 && !(formOf(v.fighters[0]) === form && v.fighters[0].action === 'idle' && v.fighters[0].powerTimer > 220 && v.projectiles.length === 0 && v.fighters[0].meter >= 100); i++) {
            // It calmed down: once again
            if (!v.fighters[0].power) v = turn(h, keys);
            else v = clashEngine.step(h, 0, 0);
          }
          for (let k = 0; k < 160 && Math.abs(v.fighters[1].x - v.fighters[0].x) > 90; k++) v = clashEngine.step(h, inp(v.fighters[1].x > v.fighters[0].x ? { right: true } : { left: true }), 0);
          const hp = v.fighters[1].hp;
          let low = hp;
          let seen = '';
          for (let k = 0; k < 190; k++) {
            v = clashEngine.step(h, k < 2 ? inp(buttons) : 0, 0);
            const g = v.fighters[0];
            low = Math.min(low, v.fighters[1].hp);
            if (g.action === 'ultra') seen = 'ultra';
            else if (g.action === 'fused') seen = FERALS[g.feral];
            const out = v.projectiles.filter((p) => p.owner === 0 && ECHOES.includes(SHOTS[p.kind]));
            if (seen || !out.length) continue;
            const kind: string = SHOTS[out[0].kind];
            seen = kind === 'rise' && out.length > 1 ? 'twin' : kind;
            if (out[0].second !== Number(name === 'down + X')) moves.push(`${f.name} ${name}: the other echo`);
          }
          if (seen !== style) moves.push(`${f.name} ${m.name}, ${name}: ${seen || 'nothing'} instead of ${style}`);
          if (low >= hp) silent.push(`${f.name} ${m.name}, ${name}`);
        }
      }
      clashEngine.destroy(h);
    }
    // The ordinary blows, in every form
    for (const [form, keys] of [[0, []], [1, ['power']], [INVERSE_FORM, ['invert']], [INVERSE_FIRST, ['invert', 'power']], [AWAKE_FIRST, ['power', 'invert']]] as Array<[number, Array<'power' | 'invert'>]>) {
      const h = clashEngine.create(f.index, 1, 0, 3, 1);
      skipIntro(h);
      if (keys.length) turn(h, keys);
      const want = blowsOf(f.id, form) ?? ['', ''];
      (['light', 'heavy'] as const).forEach((key, i) => {
        let v = clashEngine.step(h, inp({ [key]: true }), 0);
        for (let k = 0; k < 3 && v.fighters[0].action !== key; k++) v = clashEngine.step(h, 0, 0);
        const got = TOUCHES[v.fighters[0].touch];
        if (v.fighters[0].action !== key || got !== want[i]) blows.push(`${f.name} form ${form}, ${key}: ${got || 'plain'} instead of ${want[i] || 'plain'}`);
        for (let k = 0; k < 80 && v.fighters[0].action !== 'idle'; k++) v = clashEngine.step(h, 0, 0);
      });
      clashEngine.destroy(h);
    }
  }
  check(`The ${FIGHTERS.length * 2} fusions come with the button of the other form, and the first one commands`, wrong.length === 0, wrong.join(', '));
  check('Their powers bring the echoes and the Super that FUSIONS says, and they have the Ultra', moves.length === 0, moves.join(', '));
  check('Each one of those powers hurts', silent.length === 0, silent.join(', '));
  check('The ordinary blows change with the form, as TOUCHES_OF says', blows.length === 0, blows.join(', '));
  const names = FIGHTERS.flatMap((f) => FUSIONS[f.id].flatMap((m) => [m.name, m.special, m.skill, m.best]));
  check(`The ${names.length} names of the fusions are all different`, new Set(names).size === names.length, names.filter((n, i) => names.indexOf(n) !== i).join(', '));
}

{
  // The giants: called with half a bar, each one with its blow and its wrath, and the duel of two
  const table = [...readFileSync('rust/clash-engine/src/giant.rs', 'utf8').matchAll(/FighterKind::(\w+) => \((?:Blow::)?(\w+), (?:Wrath::)?(\w+), (?:Guard::)?(\w+)\)/g)];
  const said = new Map(table.map((m) => [m[1].toLowerCase(), m.slice(2, 5).map((x) => x.toLowerCase()).join()]));
  const styles = FIGHTERS.filter((f) => said.get(f.id) !== [GIANTS[f.id].blow, GIANTS[f.id].wrath, GIANTS[f.id].guard].join());
  check('Each giant strikes, leaves and stands as GIANTS says', table.length === FIGHTERS.length && styles.length === 0, styles.map((f) => f.name).join(', '));
  check('There is a giant of each kind', BLOWS.every((b) => FIGHTERS.some((f) => GIANTS[f.id].blow === b)) && WRATHS.every((w) => FIGHTERS.some((f) => GIANTS[f.id].wrath === w)) && GUARDS.every((g) => FIGHTERS.some((f) => GIANTS[f.id].guard === g)));

  const wrong: string[] = [];
  const G = inp({ giant: true });
  for (const f of FIGHTERS) {
    const h = clashEngine.create(f.index, (f.index + 1) % FIGHTERS.length, 0, 3, 1);
    let v = skipIntro(h);
    const until = (done: () => boolean, keys = 0, most = 400) => {
      for (let k = 0; k < most && !done(); k++) v = clashEngine.step(h, keys, 0);
      return done();
    };
    const near = () => until(() => Math.abs(v.fighters[1].x - v.fighters[0].x) < 170, inp({ right: true }));
    const stands = () => STANDS[v.giants[0].stand] === 'standing';
    if (callOf(v.giants[0], v.giants[1]) !== 'GIANT') wrong.push(`${f.name} cannot call it`);
    v = clashEngine.step(h, G, 0);
    if (v.fighters[0].action !== 'call' || !until(stands)) wrong.push(`${f.name} calls nobody`);
    until(() => callOf(v.giants[0], v.giants[1]) === 'STRIKE');
    for (const [name, keys] of [['blow', G], ['wrath', inp({ giant: true, down: true })]] as const) {
      near();
      until(() => v.giants[0].cool === 0 && v.fighters[1].action === 'idle');
      const hp = v.fighters[1].hp;
      v = clashEngine.step(h, keys, 0);
      if (!until(() => v.fighters[1].hp < hp, 0, 150)) wrong.push(`the ${name} of ${GIANTS[f.id].name} hits nobody`);
    }
    if (!until(() => STANDS[v.giants[0].stand] === 'gone')) wrong.push(`${GIANTS[f.id].name} does not leave`);
    clashEngine.destroy(h);
  }
  check(`The ${FIGHTERS.length} giants come, strike and leave with their wrath`, wrong.length === 0, wrong.join(', '));

  // The CPU against itself calls them, and two of them end up in a duel
  let [calls, duels] = [0, 0];
  for (const f of FIGHTERS) {
    const h = clashEngine.create(f.index, (f.index + 5) % FIGHTERS.length, 0, 2, 2, 0, 31 + f.index);
    let v = clashEngine.snapshot(h);
    let [was, duel] = [[0, 0], 0];
    for (let k = 0; k < 9000 && v.phase !== 'match_end'; k++) {
      v = clashEngine.step(h, 0xffffffff, 0xffffffff);
      v.giants.forEach((g, i) => (calls += Number(!was[i] && g.stand > 0)));
      duels += Number(!duel && v.duel > 0);
      [was, duel] = [v.giants.map((g) => g.stand), v.duel];
    }
    clashEngine.destroy(h);
  }
  check(`The CPU calls giants too (${calls} in ${FIGHTERS.length} matches, ${duels} duels)`, calls >= FIGHTERS.length && duels > 0);

  let slow = 0;
  const bad = FIGHTERS.flatMap((f) => {
    const got = checkGiant(GIANT_ART[f.id]);
    slow = Math.max(slow, got.ms);
    return got.wrong.map((w) => `${f.name}: ${w}`);
  });
  check(`The pieces of the ${FIGHTERS.length} giants are whole, and move (slowest ${slow.toFixed(0)} ms)`, bad.length === 0, bad.join(', '));
  const names = FIGHTERS.flatMap((f) => [GIANTS[f.id].name, GIANTS[f.id].wrathName]);
  check(`The ${names.length} names of the giants are all different`, new Set(names).size === names.length);
}

{
  // The stories: every chapter can be played, and in front of a boss the hero can awaken first
  const wrong: string[] = [];
  for (const arc of ARCS) {
    arc.chapters.forEach((c, i) => {
      const where = `${arc.id} ${i + 1}`;
      const [a, b, st] = [fighterIndex(c.hero), fighterIndex(c.rival), stageIndex(c.stage)];
      if (a < 0 || b < 0 || st < 0) return void wrong.push(`${where}: ${c.hero}, ${c.rival}, ${c.stage}`);
      if (!c.before.length || !c.after.length) wrong.push(`${where} says nothing`);
      const h = clashEngine.create(a, b, st, 0, 1, rungOf(i, arc.id));
      if (c.boss) clashEngine.setBoss(h);
      if (c.wild) clashEngine.setWild(h);
      const v = skipIntro(h);
      if (v.fighters[0].kind !== c.hero || v.fighters[1].kind !== c.rival || v.stage !== c.stage) wrong.push(`${where} starts another match`);
      if (c.boss && !(v.fighters[0].spirit >= 100 && v.fighters[1].spirit >= 50 && v.fighters[1].spirit < 100)) wrong.push(`${where} has no boss`);
      if (c.wild && !(v.fighters[0].spirit >= 100 && formOf(v.fighters[1]) === INVERSE_FORM)) wrong.push(`${where} is not wild`);
      clashEngine.destroy(h);
    });
  }
  check(`The ${ALL_CHAPTERS} chapters of the ${ARCS.length} stories start with their fighters and bosses`, wrong.length === 0, wrong.join(', '));
  // Saves count chapters: none may be lost
  const long: Record<ArcId, number> = { night: 10, pride: 5, ink: 5, day: 8, bruma: 6, ascua: 6, reves: 8 };
  check('Each story has its chapters', ARCS.every((a) => a.chapters.length === long[a.id]), ARCS.filter((a) => a.chapters.length !== long[a.id]).map((a) => `${a.id} has ${a.chapters.length} of ${long[a.id]}`).join(', '));
  check('Everybody has a part in some story', FIGHTERS.every((f) => ARCS.some((a) => a.chapters.some((c) => c.hero === f.id || c.rival === f.id))));

  const open = (storyChapter: number, umbraUnlocked: boolean, arcs: Record<string, number> = {}) => FIGHTERS.filter((f) => isUnlocked(f, { ...DEFAULT_PROGRESS, umbraUnlocked, storyChapter, arcs })).map((f) => f.id);
  const night = CHAPTERS.length;
  const everybody = FIGHTERS.filter((f) => !f.boss).length;
  check(
    'Each boss is locked until it is beaten, and says how',
    open(0, false).length === everybody && open(0, true).length === everybody + 1 && open(7, false).length === everybody + 1 && open(night, true).length === everybody + 3 && FIGHTERS.every((f) => !f.boss || BOSS_HINTS[f.id])
  );
  // The last chapter of a story, and not the one before, gives its boss
  const PRIZES: Partial<Record<ArcId, string>> = { night: 'nadir', day: 'alba', bruma: 'bruma', ascua: 'ascua', reves: 'reves' };
  const unpaid = ARCS.filter((a) => {
    const last = a.chapters.length - 1;
    const before = last > 0 ? chapterWon(a.id, last - 1, DEFAULT_PROGRESS) : DEFAULT_PROGRESS;
    const after = chapterWon(a.id, last, before);
    const won = FIGHTERS.filter((f) => isUnlocked(f, after) && !isUnlocked(f, before)).map((f) => f.id);
    return won.join() !== (PRIZES[a.id] ?? '');
  });
  check('Winning the last chapter of a story unlocks its boss', unpaid.length === 0, unpaid.map((a) => a.id).join(', '));

  // Playing them all in order, as a player would
  let p = DEFAULT_PROGRESS;
  const order: string[] = [];
  for (let n = 0; n < 60 && ARCS.some((a) => wonOf(a.id, p) < a.chapters.length); n++) {
    const id = arcToGoOn(p);
    if (!isArcOpen(ARCS.find((a) => a.id === id)!, p)) break;
    if (order[order.length - 1] !== id) order.push(id);
    p = chapterWon(id, wonOf(id, p), p);
  }
  check(`The stories go on one after the other (${order.join(', ')})`, order.length === ARCS.length && FIGHTERS.every((f) => f.id === 'umbra' || isUnlocked(f, p)) && sameProgress(chapterWon('ink', 0, p), p));
  // The same, but only pressing "continue": after every chapter comes one that
  // is not won yet, and the end of a story leads to the next one
  const stuck: string[] = [];
  let now = { arc: ARCS[0].id, at: 0 };
  let q = DEFAULT_PROGRESS;
  for (let n = 0; n < ALL_CHAPTERS; n++) {
    if (wonOf(now.arc, q) !== now.at) stuck.push(`${now.arc} ${now.at + 1} again`);
    q = chapterWon(now.arc, now.at, q);
    now = afterChapter(now.arc, now.at, q);
  }
  // Whoever finishes a story in any other order goes on too
  for (const a of ARCS) {
    const last = a.chapters.length - 1;
    const only = chapterWon(a.id, last, { ...DEFAULT_PROGRESS, storyChapter: night });
    const to = afterChapter(a.id, last, only);
    if (to.arc === a.id || to.at !== 0) stuck.push(`${a.id} ends in ${to.arc} ${to.at + 1}`);
  }
  check('Going on from the last chapter of a story leads to the next one', stuck.length === 0 && sameProgress(q, p) && now.arc === ARCS[ARCS.length - 1].id, stuck.join(', '));
  const late = ARCS.filter((a) => a.late);
  check('The late stories wait for the first one', late.length === 3 && ARCS.every((a) => isArcOpen(a, { ...DEFAULT_PROGRESS, storyChapter: night - 1 }) === !a.late && isArcOpen(a, { ...DEFAULT_PROGRESS, storyChapter: night })));
}

// 3. Sprites, effects & arenas
console.log('\n3. Pixel-Art Sprites, Effects & Arenas');
{
  const sheets = new Map<string, AtlasData>();
  let worst = 0;
  for (const f of FIGHTERS) {
    for (const look of [0, 1] as Look[]) {
      const job = new FighterSheetJob(f.id, look);
      const t0 = performance.now();
      let sheet: AtlasData | null = null;
      while (!sheet) sheet = job.step(1000);
      worst = Math.max(worst, performance.now() - t0);
      sheets.set(`${f.id}${look}`, sheet);
    }
  }
  check(
    `All ${FIGHTERS.length} fighters × 2 looks × ${FRAME_NAMES.length} frames paint (slowest ${worst.toFixed(0)} ms)`,
    [...sheets.values()].every((s) => FRAME_NAMES.every((n) => s.frames.has(n)) && s.height <= 2048)
  );

  // The inverse form: another body for each one, painted from nothing
  const beasts = new Map<string, AtlasData>();
  const same: string[] = [];
  let heavy = 0;
  const unlike = (a: AtlasData, b: AtlasData) => {
    let solidPx = 0;
    let other = 0;
    for (let i = 0; i < Math.min(a.pixels.length, b.pixels.length); i += 4) {
      if (a.pixels[i + 3] === 0) continue;
      solidPx++;
      if (a.pixels[i] !== b.pixels[i] || a.pixels[i + 1] !== b.pixels[i + 1] || a.pixels[i + 2] !== b.pixels[i + 2]) other++;
    }
    return other / solidPx;
  };
  for (const f of FIGHTERS) {
    for (const look of [0, 1] as Look[]) {
      const usual = sheets.get(`${f.id}${look}`)!;
      const job = phaseJob(f.id, look, usual, INVERSE_FORM);
      const t0 = performance.now();
      let sheet: AtlasData | null = null;
      while (!sheet) sheet = job.step(1000);
      heavy = Math.max(heavy, performance.now() - t0);
      beasts.set(`${f.id}${look}`, sheet);
      const lost = FRAME_NAMES.filter((n) => (sheet.frames.get(n)?.w ?? 0) < 8);
      if (lost.length || sheet.height > 2048) same.push(`${f.id}${look}: ${sheet.height} high, without ${lost.join(' ') || 'nothing'}`);
      if (unlike(sheet, usual) < 0.5) same.push(`${f.id}${look} is its usual body`);
    }
    const tint = unlike(beasts.get(`${f.id}0`)!, beasts.get(`${f.id}1`)!);
    if (tint < 0.15) same.push(`${f.id}: both looks are alike (${Math.round(tint * 100)}%)`);
  }
  check(`${FIGHTERS.length} inverse forms × 2 looks × ${FRAME_NAMES.length} frames paint (slowest ${heavy.toFixed(0)} ms)`, same.length === 0, same.join(', '));
  const owners = new Map<unknown, string[]>();
  for (const f of FIGHTERS) owners.set(INVERSE_ART[f.id].head, [...(owners.get(INVERSE_ART[f.id].head) ?? []), f.id]);
  const shared = [...owners.values()].filter((ids) => ids.length > 1);
  check('No two inverse forms are the same', shared.length === 0, shared.map((ids) => ids.join(' = ')).join(', '));

  // Its five drawings: each frame has something, and none is cut by its canvas
  const badBeastFx: string[] = [];
  let slowestBeastFx = 0;
  for (const f of FIGHTERS) {
    const job = new AwakenedFxJob(f.id, INVERSE_FORM);
    let art: AtlasData | null = null;
    while (!art) {
      const t0 = performance.now();
      art = job.step(0);
      slowestBeastFx = Math.max(slowestBeastFx, performance.now() - t0);
    }
    for (const name of ['slash', 'shot', 'burst', 'fang', 'crest']) {
      const { frames, w, h, standing, at } = artOf(f.id, name, INVERSE_FORM);
      if (name === 'crest' && frames !== 4) badBeastFx.push(`${f.id} crest has ${frames} frames`);
      for (let n = 0; n < frames; n++) {
        if ((art.frames.get(`${name}${n}`)?.w ?? 0) < 6) badBeastFx.push(`${f.id} ${name}${n} is empty`);
        const cut = cutBy(at, n, w, h, standing);
        if (cut) badBeastFx.push(`${f.id} ${name}${n} is cut (${cut})`);
      }
    }
  }
  check(`The five effects of each inverse form paint and fit (slowest frame ${slowestBeastFx.toFixed(0)} ms)`, badBeastFx.length === 0, badBeastFx.join(', '));

  // The fusions: the body of one form with something of the other
  const fused = new Map<string, AtlasData>();
  const lazy: string[] = [];
  let slowestFused = 0;
  /** How much of two pictures is not the same: of the shape, and of the colors where both have something. */
  const apart = (a: PixelCanvas, b: PixelCanvas): [shape: number, color: number] => {
    let [area, edge, both, other] = [0, 0, 0, 0];
    for (let i = 0; i < a.data.length; i += 4) {
      const [on, was] = [a.data[i + 3] > 0, b.data[i + 3] > 0];
      if (was) area++;
      if (on !== was) edge++;
      if (!on || !was) continue;
      both++;
      if (Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]) > 24) other++;
    }
    return [edge / area, other / both];
  };
  const LEADS: Array<[form: number, lead: number]> = [[INVERSE_FIRST, INVERSE_FORM], [AWAKE_FIRST, 2]];
  for (const f of FIGHTERS) {
    const stand = (form: number, look: Look = 0) => paintPose(f.id, look, 'idle0', 1, form);
    for (const [form, lead] of LEADS) {
      const who = `${f.id} ${FUSIONS[f.id][form - INVERSE_FIRST].name}`;
      const job = phaseJob(f.id, 0, sheets.get(`${f.id}0`)!, form);
      const t0 = performance.now();
      let sheet: AtlasData | null = null;
      while (!sheet) sheet = job.step(1000);
      slowestFused = Math.max(slowestFused, performance.now() - t0);
      fused.set(`${f.id}${form}`, sheet);
      const lost = FRAME_NAMES.filter((n) => (sheet!.frames.get(n)?.w ?? 0) < 8);
      if (lost.length || sheet.height > 2048) lazy.push(`${who}: ${sheet.height} high, without ${lost.join(' ') || 'nothing'}`);
      const [shape, color] = apart(stand(form), stand(lead));
      if (shape < 0.08 || color < 0.25) lazy.push(`${who} is its lead again (shape ${Math.round(shape * 100)}%, color ${Math.round(color * 100)}%)`);
      const looks = apart(stand(form, 1), stand(form))[1];
      if (looks < 0.15) lazy.push(`${who}: both looks are alike (${Math.round(looks * 100)}%)`);
    }
    const [shape] = apart(stand(INVERSE_FIRST), stand(AWAKE_FIRST));
    if (shape < 0.2) lazy.push(`${f.id}: its two fusions are alike (${Math.round(shape * 100)}%)`);
  }
  check(`${FIGHTERS.length * 2} fusions × ${FRAME_NAMES.length} frames paint, none like the form it comes from (slowest ${slowestFused.toFixed(0)} ms)`, lazy.length === 0, lazy.join(', '));

  // Their six drawings: with the shape that each style needs, whole, and moving
  const badFusedFx: string[] = [];
  const STANDS = ['rise', 'twin', 'surge', 'mine', 'pincer', 'avatar'];
  for (const f of FIGHTERS) {
    for (const [form] of LEADS) {
      const { name: who, styles } = FUSIONS[f.id][form - INVERSE_FIRST];
      const job = new FusionFxJob(f.id, form);
      let art: AtlasData | null = null;
      while (!art) art = job.step(1000);
      const flat = (name: string): string => {
        const c = art!.frames.get(name)!;
        const rows: string[] = [`${c.w}x${c.h}`];
        for (let y = 0; y < c.h; y++) rows.push(Buffer.from(art!.pixels.buffer, art!.pixels.byteOffset + ((c.y + y) * art!.width + c.x) * 4, c.w * 4).toString('latin1'));
        return rows.join();
      };
      const pieces: Array<[FusionPiece, string]> = [['edge', ''], ['echo', styles[0]], ['second', styles[1]], ['best', styles[2]], ['avatar', ''], ['crest', '']];
      for (const [name, style] of pieces) {
        const { frames, w, h, standing, at } = artOf(f.id, name, form);
        const bad = (what: string) => badFusedFx.push(`${f.id} ${who}, ${name}${style && ` (${style})`} ${what}`);
        if (w > 180 || h > 130 || w < 20 || h < 16) bad(`measures ${w}x${h}`);
        if (frames < 2 || frames > 6 || ((name === 'crest' || name === 'avatar') && frames > 4)) bad(`has ${frames} frames`);
        if (style && Boolean(standing) !== STANDS.includes(style)) bad(standing ? 'stands on the floor' : 'does not stand on the floor');
        let last = '';
        for (let n = 0; n < frames; n++) {
          if ((art.frames.get(`${name}${n}`)?.w ?? 0) < 6) {
            bad(`frame ${n} is empty`);
            continue;
          }
          const now = flat(`${name}${n}`);
          if (now === last) bad(`frame ${n} is the one before`);
          last = now;
          const cut = cutBy(at, n, w, h, standing);
          if (cut) bad(`frame ${n} is cut (${cut})`);
        }
      }
    }
  }
  check('The six drawings of each fusion paint, move, fit and stand where their style says', badFusedFx.length === 0, badFusedFx.join(', '));

  let slowest = 0;
  const plain: string[] = [];
  for (const f of FIGHTERS) {
    for (const look of [0, 1] as Look[]) {
      const sheet = sheets.get(`${f.id}${look}`)!;
      let before = sheet;
      for (let phase = 1; phase <= LAST_PHASE; phase++) {
        // Whoever turned into something else in phase 2 keeps that body in the last one
        const job = phase === LAST_PHASE && before.width !== sheet.width ? lastPhaseJob(f.id, look, before) : phaseJob(f.id, look, sheet, phase);
        const t0 = performance.now();
        let awake: AtlasData | null = null;
        while (!awake) awake = job.step(1);
        slowest = Math.max(slowest, performance.now() - t0);
        let changed = 0;
        let solidPx = 0;
        for (let i = 0; i < before.pixels.length; i += 4) {
          if (before.pixels[i + 3] === 0) continue;
          solidPx++;
          if (before.pixels[i] !== awake.pixels[i] || before.pixels[i + 1] !== awake.pixels[i + 1] || before.pixels[i + 2] !== awake.pixels[i + 2]) changed++;
        }
        // Each phase has to be another one, not the one before again
        if (changed < solidPx * (phase === 1 ? 0.08 : 0.3) || (phase > 1 && auraOf(f.id, look, phase)[0] === auraOf(f.id, look, phase - 1)[0])) plain.push(`${f.id}${look} phase ${phase} ${Math.round((changed / solidPx) * 100)}%`);
        before = awake;
      }
    }
  }
  check(`Everybody looks different in each phase of the awakening (slowest ${slowest.toFixed(0)} ms)`, plain.length === 0, plain.join(', '));

  let slowestFx = 0;
  const badFx: string[] = [];
  for (const f of FIGHTERS) {
    let second: AtlasData | null = null;
    for (let phase = 1; phase <= LAST_PHASE; phase++) {
      const job: AwakenedFxJob | RecolorJob = second ? new RecolorJob(f.id, second) : new AwakenedFxJob(f.id, phase);
      let art: AtlasData | null = null;
      while (!art) {
        const t0 = performance.now();
        art = job.step(0); // One frame at a time
        slowestFx = Math.max(slowestFx, performance.now() - t0);
      }
      if (phase === 2) second = art;
      for (const name of [...Object.keys(AWAKENED_FX[f.id]), ...(phase >= 2 ? PHASE_TWO_ONLY : [])]) {
        for (let n = 0; n < artOf(f.id, name).frames; n++) if ((art.frames.get(`${name}${n}`)?.w ?? 0) < 8) badFx.push(`${f.id} ${name}${n} phase ${phase}`);
      }
    }
  }
  check(`Specials, Supers and Ultras of the three phases paint for the ${FIGHTERS.length} fighters (slowest frame ${slowestFx.toFixed(0)} ms)`, badFx.length === 0, badFx.join(', '));

  // Whatever happens in a match, there is a frame for it
  const missing = new Set<string>();
  const actions = new Set<string>();
  const events = new Set<string>();
  /** Fusions that the CPU got to. */
  const forms = new Set<string>();
  for (const f of FIGHTERS) {
    for (let r = 1; r <= 2; r++) {
      const h = clashEngine.create(f.index, (f.index + r) % FIGHTERS.length, f.homeStage, 1, 2, 0, 7 * r + f.index);
      let v = clashEngine.snapshot(h);
      for (let k = 0; k < 6000 && v.phase !== 'match_end'; k++) {
        v = clashEngine.step(h, 0xffffffff, 0xffffffff);
        for (const e of v.events) events.add(e);
        for (const g of v.fighters) {
          actions.add(g.action);
          const name = frameOf(g, k);
          const form = formOf(g);
          const sheet = isFusion(form) ? fused.get(`${g.kind}${form}`)! : (form === INVERSE_FORM ? beasts : sheets).get(`${g.kind}0`)!;
          if (isFusion(form)) forms.add(`${g.kind}${form}`);
          if (!sheet.frames.has(name)) missing.add(`${g.kind}:${name}`);
        }
      }
      clashEngine.destroy(h);
    }
  }
  check(`${FIGHTERS.length * 2} CPU matches only use frames that exist (${actions.size} actions seen)`, missing.size === 0 && actions.size >= 15 && ['power', 'ultra', 'feral', 'feral_skill', 'feral_super', 'fused'].every((a) => actions.has(a)), [...missing].join(', '));
  check(`The CPU fuses too (${forms.size} of ${FIGHTERS.length * 2} in those matches)`, forms.size >= 10);
  check('The engine only asks for sounds that exist', [...events].every((e) => (ALL_SFX as string[]).includes(e)), [...events].join(', '));

  const alike = (a: Uint8Array, b: Uint8Array) => a.every((v, i) => v === b[i]);
  const solid = (px: Uint8Array) => px.some((v, i) => i % 4 === 3 && v > 0);
  check('Portraits of both looks, of the inverse form and of the fusions', FIGHTERS.every((f) => solid(paintPortrait(f.id, 0).data) && solid(paintPortrait(f.id, 1, true).data) && solid(paintPortrait(f.id, 0, true, INVERSE_FORM).data) && LEADS.every(([form, lead]) => !alike(paintPortrait(f.id, 0, false, form).data, paintPortrait(f.id, 0, false, lead).data))));
  const fx = buildFxAtlas();
  check(`Effects atlas (${fx.frames.size} frames)`, Object.entries(FX_FRAMES).every(([name, n]) => n > 0 && [...fx.frames.keys()].some((k) => k.startsWith(name))));
  const bare = STAGES.filter((s) => {
    const art = paintStage(s.id);
    return ![art.sky, art.far, art.mid, art.floor].every((l) => solid(l.data));
  });
  check(`All ${STAGES.length} arenas paint their four layers`, bare.length === 0, bare.map((s) => s.id).join(', '));
}

// 4. Chiptune Music & WAV SFX
console.log('\n4. Chiptune Soundtrack & SFX');
for (const track of ALL_BGM) {
  const song = getSong(track);
  const pcm = renderSong(song);
  let peak = 0;
  for (let i = 0; i < pcm.length; i += 64) peak = Math.max(peak, Math.abs(pcm[i]));
  check(`BGM '${track}' renders (${(pcm.length / 22050).toFixed(1)}s, peak=${peak.toFixed(2)})`, pcm.length > 22050 && peak > 0.05);
}

let sfxOk = true;
for (const id of ALL_SFX) {
  const wav = synthesizeSfxWav(id);
  const riff = String.fromCharCode(wav[0], wav[1], wav[2], wav[3]);
  const wave = String.fromCharCode(wav[8], wav[9], wav[10], wav[11]);
  if (riff !== 'RIFF' || wave !== 'WAVE' || wav.length < 200) {
    sfxOk = false;
    console.error(`    Bad SFX WAV for ${id}: len=${wav.length}`);
  }
}
check(`All ${ALL_SFX.length} fighting SFX synthesize valid PCM WAV`, sfxOk);

// The world of the titans: every way can be finished, but not by walking
console.log('\n   World of the Titans');
for (const r of REALMS) {
  const wrong = flaws(r.id);
  check(`${r.name}: no hole too wide, and room to avoid each attack`, wrong.length === 0, wrong.join(' | '));
  const runs = ([0, 1, 2] as const).map((difficulty) => {
    const w = new RunSim({ titan: r.id, fighter: difficulty * 5, difficulty, seed: 21 });
    return { p: playBot(w, 0.94, 7, 15), s: w.result() };
  });
  const lazy = (['right', 'mash'] as const).some((k) => playNaive(new RunSim({ titan: r.id, fighter: 0, difficulty: 0, seed: 4 }), k, 9).won);
  check(
    `${r.name} falls at the three difficulties (${runs.map((x) => `${Math.round(x.s.time)}s`).join(', ')}), and not to who only runs`,
    runs.every((x) => x.p.won && x.s.won && x.s.stars >= 1 && x.s.stars <= 3) && !lazy,
    runs.map((x) => `${x.p.won} ${x.s.stars}`).join(' | ')
  );
  const art = REALM_ART[r.id];
  const empty = [art.titan, art.land, art.giant ?? {}].flatMap((g) =>
    Object.entries(g as object)
      .filter((e): e is [string, Drawing] => typeof e[1] === 'object' && 'paint' in e[1])
      .filter(([, d]) => Array.from({ length: d.frames ?? 1 }, (_, n) => painted(d, n)).some((pc) => !pc.data.some((v, i) => i % 4 === 3 && v > 0)))
      .map(([n]) => n)
  );
  check(`${r.name} has all its drawings`, empty.length === 0, empty.join(', '));
}
{
  const forged = new RunSim({ titan: 'musgar', fighter: indexOfParts({ head: 'zarek', body: 'nadir', power: 'solis' }), difficulty: 1, seed: 21 });
  check('A forged fighter runs from a titan, and brings it down', playBot(forged, 0.94, 7, 15).won && forged.result().won);
}
{
  const w = new RunSim({ titan: 'musgar', fighter: 0, difficulty: 1, seed: 8 });
  playBot(w, 0.94, 5, 15);
  const won = afterRun(DEFAULT_PROGRESS, w.result());
  const worse = afterRun(won, { ...w.result(), stars: 1 });
  const far = afterRun(won, { ...w.result(), endless: true, metres: 812.6 });
  check(
    'A fallen titan opens the next one, and the best of each race is kept',
    !isOpen(1, DEFAULT_PROGRESS) && isOpen(1, won) && !isOpen(2, won) && fallen(won) === 1 && worse.titans.musgar === won.titans.musgar && far.titanRuns.musgar === 812 && sameProgress(readProgress(JSON.parse(JSON.stringify(far))), far) && sameProgress(mergeProgress(won, far), far) && !sameProgress(won, far)
  );
}

// 5. App Icons & Bilingual EN/ES Coverage
console.log('\n5. Assets & Bilingual i18n');
const requiredAssets = [
  'icon.png',
  'splash-icon.png',
  'favicon.png',
  'android-icon-foreground.png',
  'android-icon-background.png',
  'android-icon-monochrome.png',
];
const missingAssets = requiredAssets.filter((f) => {
  const p = join(process.cwd(), 'assets', f);
  return !existsSync(p) || statSync(p).size < 200;
});
check(`All app icon PNGs present in assets/`, missingAssets.length === 0, `missing: ${missingAssets.join(', ')}`);

// Every text the player can read: rosters, engine banners, and each tr('...')
// or `name`/`label` that the menus and the HUD pass on
const texts = new Set<string>([...NOTES.filter(Boolean), ...DUMMIES, 'READY']);
for (const f of FIGHTERS) for (const s of [f.title, f.style, f.specialName, f.skillName, f.superName, f.powerName, f.powerPerk, f.powerSuper, f.phaseTwoName, f.phaseThreeName, f.airName, f.ultraName, f.inverseName, f.inverseSpecial, f.inverseSkill, f.inverseSuper, f.inversePerk, f.quote, f.ending]) texts.add(s);
for (const f of FIGHTERS) for (const m of FUSIONS[f.id]) for (const s of [m.name, m.special, m.skill, m.best]) texts.add(s);
for (const s of [...Object.values(TOUCH_SAYS).flat(), ...Object.values(GIFTS), 'FUSION']) texts.add(s);
for (const f of FIGHTERS) for (const s of [GIANTS[f.id].name, GIANTS[f.id].wrathName]) texts.add(s);
for (const s of [...Object.values(BLOW_SAYS), ...Object.values(GUARD_SAYS), 'GIANT', 'ANSWER', 'STRIKE']) texts.add(s);
for (const st of STAGES) for (const s of [st.name, st.subtitle]) texts.add(s);
for (const r of REALMS) for (const s of [r.title, r.land, r.story, r.end]) texts.add(s);
for (const f of ['run.ts', 'climb.ts', 'duel.ts', ...readdirSync('src/game/titans/draw').map((d) => `draw/${d}`)])
  for (const m of readFileSync(`src/game/titans/${f}`, 'utf8').matchAll(/(?:say|text)\(([^;]*)\);/g)) for (const lit of m[1].matchAll(/'([A-Z][A-Z !]{2,})'/g)) texts.add(lit[1]);
for (const m of readFileSync('src/ui/TitanOverlays.tsx', 'utf8').matchAll(/\btext: '([^']+)'|^\s+\['([^']+)', /gm)) texts.add(m[1] ?? m[2]);
const files = ['src/GameView.tsx', 'src/TitanView.tsx', 'src/controls/FightTouchControls.tsx', 'src/controls/RunControls.tsx', 'src/game/render/renderer.ts', 'src/game/render/giants.ts', ...readdirSync('src/ui').map((f) => `src/ui/${f}`)];
for (const file of files) {
  const code = readFileSync(file, 'utf8');
  for (const call of code.matchAll(/\btr\(([^()]*)\)/g)) for (const lit of call[1].matchAll(/'([^']+)'/g)) texts.add(lit[1]);
  for (const m of code.matchAll(/\b(?:name|sub)(?:=|: )['"]([^'"]+)['"]/g)) texts.add(m[1]);
}
const engineSrc = readFileSync('rust/clash-engine/src/sim.rs', 'utf8');
for (const m of engineSrc.matchAll(/"([A-Z][A-Z0-9 .!-]{3,})"/g)) texts.add(m[1]);
for (const a of ARCS) texts.add(a.title);
for (const m of readFileSync('src/ui/CloudPanel.tsx', 'utf8').matchAll(/(?:text|incomplete|unknown|offline|busy): '([^']+)'/g)) texts.add(m[1]);
for (const c of ARCS.flatMap((a) => a.chapters)) for (const s of [c.title, c.synopsis, ...[...c.before, ...c.after].map((l) => l[1])]) texts.add(s);
for (const s of Object.values(BOSS_HINTS)) texts.add(s);
for (const notText of ['story', 'survival', 'versus', 'arcade', 'training', 'feral_super', 'climb', 'duel']) texts.delete(notText); // Compared, not shown

setLang('es');
const missingEs = [...texts].filter((s) => ES[s] === undefined && tr(s) === s);
const dynOk =
  tr('4 HITS') === '4 GOLPES' && tr('120 DMG') === '120 DAÑO' && tr('STAGE 3/6') === 'COMBATE 3/6' && tr('STREAK 2') === 'RACHA 2' && tr('ROUND 2') === 'RONDA 2' && tr('CHAPTER 10') === 'CAPÍTULO 10' && tr('NADIR UNLOCKED!') === '¡NADIR YA SE PUEDE ELEGIR!' && tr('LV 1') === 'NV 1' && tr('PHASE 2') === 'FASE 2';
setLang('en');
check(`All ${texts.size} texts translated to ES`, missingEs.length === 0, missingEs.join(' | '));
check('Texts with numbers are translated', dynOk);
const dashes = [...texts, ...Object.values(ES)].filter((s) => /[–—]/.test(s));
check('No long dashes in the texts', dashes.length === 0, dashes.join(' | '));
const voseo = Object.values(ES).filter((s) => /(^|[^\p{L}])(vos|sos|tenés|podés|querés|sabés|hacés|decís|vení|mirá)(?![\p{L}])/iu.test(s));
check('The Spanish is neutral, with "tú"', voseo.length === 0, voseo.join(' | '));
check(
  'First language comes from the phone',
  langFromLocales([() => ['es-CL', 'en']]) === 'es' && langFromLocales([() => 'en-US']) === 'en' && langFromLocales([() => { throw new Error('no'); }, () => 'es_MX']) === 'es' && langFromLocales([]) === 'en'
);

// The pad: eight zones, none of them hard to find, that hold on to the thumb
{
  const none: Dirs = { left: false, right: false, up: false, down: false };
  const name = (d: Dirs) => `${d.up ? 'up' : d.down ? 'down' : ''}${d.left ? 'left' : d.right ? 'right' : ''}`;
  const at = (deg: number, was = none, r = 40) => steerStick(Math.cos((deg * Math.PI) / 180) * r, Math.sin((deg * Math.PI) / 180) * r, was);
  const size: Record<string, number> = {};
  for (let deg = 0; deg < 360; deg++) size[name(at(deg + 0.5))] = (size[name(at(deg + 0.5))] ?? 0) + 1;
  check(`The pad has 8 directions of a similar size (${Object.entries(size).map(([n, s]) => `${n} ${s}°`).join(', ')})`, Object.keys(size).length === 8 && Object.values(size).every((s) => s >= 40 && s <= 52));
  check('A shaking thumb keeps its diagonal, and the center is quiet', name(at(-22, at(-45))) === 'upright' && name(at(-22)) === 'right' && name(at(-72, at(-45))) === 'upright' && name(at(-72)) === 'up' && name(at(-45, none, 8)) === '');
}

verifyForge(check);

// 6. The save, on the phone and in the cloud
async function saves(): Promise<void> {
  console.log('\n6. Saved Progress');
  const phone = (start: Record<string, string> = {}) => {
    const kept = new Map(Object.entries(start));
    const store = { getItem: async (k: string) => kept.get(k) ?? null, setItem: async (k: string, v: string) => void kept.set(k, v) } as Store;
    return { kept, store };
  };
  const MAIN = '@open_clash_progress_v1';
  // What the game wrote until 3.3.0
  const old = { arcadeClears: { kairo: true }, bestArcadeScore: 9100, bestSurvivalStreak: 6, totalWins: 41, umbraUnlocked: true, storyChapter: 8 };
  const a = phone({ [MAIN]: JSON.stringify(old) });
  const kept = await loadProgress(a.store);
  check('A save from 3.3.0 keeps everything', sameProgress(kept, { ...DEFAULT_PROGRESS, ...old }), JSON.stringify(kept));

  // What 4.0.1 wrote, with its four stories finished: the new ones come next, and nobody is locked again
  const four = { ...old, storyChapter: 10, arcs: { pride: 5, ink: 5, day: 8 }, fighterWins: { alba: 2 }, bestCombo: 12 };
  const full401 = await loadProgress(phone({ [MAIN]: JSON.stringify(four) }).store);
  const lockedNow = FIGHTERS.filter((f) => !isUnlocked(f, full401)).map((f) => f.id);
  const goOn = afterChapter('day', 7, full401);
  check(
    'A finished save from 4.0.1 keeps its fighters and goes on to a new story',
    sameProgress(full401, { ...DEFAULT_PROGRESS, ...four }) && lockedNow.join() === 'reves,bruma,ascua' && ARCS.every((a) => isArcOpen(a, full401)) && arcToGoOn(full401) === 'bruma' && goOn.arc === 'bruma' && goOn.at === 0,
    `${lockedNow.join()} locked, goes on to ${goOn.arc} ${goOn.at + 1}`
  );
  const half = await loadProgress(phone({ [MAIN]: JSON.stringify({ ...four, arcs: { pride: 5, ink: 5, day: 3 } }) }).store);
  check('A story half told in 4.0.1 goes on where it was', arcToGoOn(half) === 'day' && wonOf('day', half) === 3 && !isUnlocked(FIGHTERS[fighterIndex('alba')], half));
  const [mine, yours] = [
    { ...full401, arcs: { ...full401.arcs, bruma: 6, reves: 1 } },
    { ...full401, arcs: { bruma: 2, ascua: 4 } },
  ];
  const both = mergeProgress(mine, yours);
  check('Two saves joined keep the best of the new stories', sameProgress(both, mergeProgress(yours, mine)) && JSON.stringify(readProgress(JSON.parse(JSON.stringify(both))).arcs) === JSON.stringify(both.arcs) && both.arcs.bruma === 6 && both.arcs.ascua === 4 && both.arcs.reves === 1 && both.arcs.day === 8);

  const later = { ...kept, arcs: { ink: 2 }, fighterWins: { mirela: 3 }, bestCombo: 9, totalWins: 44 };
  check('It is saved, and read again', (await saveProgress(later, a.store)) && sameProgress(await loadProgress(a.store), later));
  a.kept.set(MAIN, a.kept.get(MAIN)!.slice(0, 40));
  check('A damaged save is recovered from the spare copy', sameProgress(await loadProgress(a.store), later));
  await saveProgress({ ...DEFAULT_PROGRESS, totalWins: 1 }, a.store);
  check('Nothing can write a smaller save over a bigger one', sameProgress(await loadProgress(a.store), later));

  let broken = true;
  const b = phone({ [MAIN]: JSON.stringify(old) });
  const flaky = { ...b.store, getItem: async (k: string) => (broken ? Promise.reject(new Error('disk')) : b.store.getItem(k)) } as Store;
  const blind = await loadProgress(flaky);
  const refused = await saveProgress(blind, flaky);
  broken = false;
  check('A phone that cannot read does not erase', !refused && sameProgress(await loadProgress(flaky), { ...DEFAULT_PROGRESS, ...old }));
  check('Nonsense is read as an empty save', [null, 5, 'x', [], { storyChapter: -3, arcs: [1], totalWins: 'NaN', fighterWins: { a: null } }].every((v) => sameProgress(readProgress(v), DEFAULT_PROGRESS)));

  // The same answers as the functions in `supabase/migrations`
  const copies = new Map<string, unknown>();
  let mood: 'fine' | 'gone' | 'full' = 'fine';
  const server: Send = async (url, init) => {
    if (mood === 'gone') throw new TypeError('Network request failed');
    if (mood === 'full') return { ok: false, status: 429, json: async () => ({}) };
    const body = JSON.parse(init.body) as { code?: string; data: unknown };
    let out: unknown = null;
    if (url.endsWith('clash_save_new')) {
      out = 'ABCDE01234FGHJK56789';
      copies.set(out as string, body.data);
    } else if (copies.has(body.code!)) {
      out = mergeProgress(readProgress(copies.get(body.code!)), readProgress(body.data));
      copies.set(body.code!, out);
    }
    return { ok: true, status: 200, json: async () => out };
  };
  const made = await newCopy(later, server);
  const code = made.ok ? made.value : '';
  check(`A copy in the cloud has a code (${showCode(code)})`, readCode(showCode(code).toLowerCase()) === code && readCode('ABCDE-O1234-FGHJK-56789') === code && readCode('ABCDE') === null);
  const other = { ...DEFAULT_PROGRESS, storyChapter: 10, arcs: { ink: 1, pride: 5 }, bestCombo: 4 };
  const joined = await syncCopy(code, other, server);
  check('Another phone with the code gets the best of both', joined.ok && sameProgress(joined.value, mergeProgress(later, other)) && joined.value.storyChapter === 10 && joined.value.arcs.ink === 2 && joined.value.arcs.pride === 5);
  const wrong = await syncCopy('00000000000000000000', other, server);
  mood = 'gone';
  const alone = await syncCopy(code, other, server);
  mood = 'full';
  const full = await newCopy(other, server);
  check('A wrong code, no connection and a full server are told apart', !wrong.ok && wrong.why === 'unknown' && !alone.ok && alone.why === 'offline' && !full.ok && full.why === 'busy');
}

void saves()
  .catch((e: unknown) => check('The saves can be tested', false, String(e)))
  .then(() => {
    console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
    if (failed > 0) process.exit(1);
  });
