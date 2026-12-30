// ============================================================================
// End-to-end verification suite for Open Clash:
//   - Compiled Rust/wasm2js fighting engine across all 15 fighters & 15 worlds
//   - Core fighting mechanics (combos, blocking, perfect parry, dash, projectiles,
//     super move, survival HP carry, training auto-heal, AI match stability)
//   - Every frame a real match asks for exists; portraits, effects and arenas
//   - The stories: their chapters, their bosses and what they unlock
//   - The save: damaged copies, old versions, and the copy in the cloud
//   - 19 chiptune tracks & 32 SFX WAV synthesis
//   - App icon assets & EN/ES coverage of every text in the menus, HUD and engine
// ============================================================================

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { clashEngine } from '../src/engine/jsEngine';
import {
  ALL_BGM,
  ALL_SFX,
  DUMMIES,
  FIGHTERS,
  LAST_PHASE,
  NOTES,
  packInput,
  POWER_BURST,
  STAGES,
  ULTRA_PHASE,
  type InputState,
  type MatchView,
} from '../src/game/types';
import { FRAME_NAMES, FighterSheetJob, frameOf, lastPhaseJob, paintPortrait, phaseJob, type Look } from '../src/game/sprites/fightersArt';
import { AWAKENED_FX } from '../src/game/sprites/awakenedFx';
import { auraOf } from '../src/game/sprites/awakening';
import { buildFxAtlas, FX_FRAMES } from '../src/game/sprites/fxArt';
import { paintStage } from '../src/game/sprites/stageArt';
import { artOf, AwakenedFxJob, PHASE_TWO_ONLY, RecolorJob } from '../src/game/sprites/phaseTwo';
import type { AtlasData } from '../src/game/sprites/atlas';
import { Rumble, TAPS } from '../src/game/rumble';
import { landscape } from '../src/game/screen';
import { steerStick, type Dirs } from '../src/controls/stick';
import { DEFAULT_PROGRESS, mergeProgress, readProgress, sameProgress } from '../src/game/progress';
import { afterChapter, ALL_CHAPTERS, ARCS, arcToGoOn, BOSS_HINTS, CHAPTERS, chapterWon, fighterIndex, isArcOpen, isUnlocked, rungOf, stageIndex, wonOf } from '../src/game/story';
import { newCopy, readCode, showCode, syncCopy, type Send } from '../src/storage/cloudSave';
import { loadProgress, saveProgress, type Store } from '../src/storage/saveStorage';
import { getSong } from '../src/audio/songs';
import { renderSong } from '../src/audio/chiptune';
import { synthesizeSfxWav } from '../src/audio/wavSynth';
import { ES, langFromLocales, setLang, tr } from '../src/i18n';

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
};

function inp(overrides: Partial<InputState> = {}): number {
  return packInput({ ...EMPTY_INPUT, ...overrides });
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
  // Projectile specials (Vesper, Solis, Umbra, Rumbo, Tambo, Oriel, Mirela, Alba)
  for (const idx of [2, 4, 5, 6, 8, 9, 12, 14]) {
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
      for (let i = 0; i < 12; i++) {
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
      const v = skipIntro(h);
      if (v.fighters[0].kind !== c.hero || v.fighters[1].kind !== c.rival || v.stage !== c.stage) wrong.push(`${where} starts another match`);
      if (c.boss && !(v.fighters[0].spirit >= 100 && v.fighters[1].spirit >= 50 && v.fighters[1].spirit < 100)) wrong.push(`${where} has no boss`);
      clashEngine.destroy(h);
    });
  }
  check(`The ${ALL_CHAPTERS} chapters of the ${ARCS.length} stories start with their fighters and bosses`, wrong.length === 0, wrong.join(', '));
  check('Everybody has a part in some story', FIGHTERS.every((f) => ARCS.some((a) => a.chapters.some((c) => c.hero === f.id || c.rival === f.id))));

  const open = (storyChapter: number, umbraUnlocked: boolean, day = 0) => FIGHTERS.filter((f) => isUnlocked(f, { ...DEFAULT_PROGRESS, umbraUnlocked, storyChapter, arcs: { day } })).length;
  const [night, dawn] = [CHAPTERS.length, ARCS[3].chapters.length];
  check(
    'Each boss is locked until it is beaten, and says how',
    open(0, false) === FIGHTERS.filter((f) => !f.boss).length && open(0, true) === open(7, false) && open(7, true) === open(night, false) && open(night, true, dawn - 1) === FIGHTERS.length - 1 && open(night, true, dawn) === FIGHTERS.length && FIGHTERS.every((f) => !f.boss || BOSS_HINTS[f.id])
  );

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
  check('Going on from the last chapter of a story leads to the next one', stuck.length === 0 && sameProgress(q, p) && now.arc === 'day', stuck.join(', '));
  check('The last story waits for the first', !isArcOpen(ARCS[3], { ...DEFAULT_PROGRESS, storyChapter: night - 1 }) && isArcOpen(ARCS[3], { ...DEFAULT_PROGRESS, storyChapter: night }));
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
          if (!sheets.get(`${g.kind}0`)!.frames.has(name)) missing.add(`${g.kind}:${name}`);
        }
      }
      clashEngine.destroy(h);
    }
  }
  check(`${FIGHTERS.length * 2} CPU matches only use frames that exist (${actions.size} actions seen)`, missing.size === 0 && actions.size >= 15 && actions.has('power'), [...missing].join(', '));
  check('The engine only asks for sounds that exist', [...events].every((e) => (ALL_SFX as string[]).includes(e)), [...events].join(', '));

  const solid = (px: Uint8Array) => px.some((v, i) => i % 4 === 3 && v > 0);
  check('Portraits of both looks', FIGHTERS.every((f) => solid(paintPortrait(f.id, 0).data) && solid(paintPortrait(f.id, 1, true).data)));
  const fx = buildFxAtlas();
  check(`Effects atlas (${fx.frames.size} frames)`, Object.entries(FX_FRAMES).every(([name, n]) => n > 0 && [...fx.frames.keys()].some((k) => k.startsWith(name))));
  check(
    `All ${STAGES.length} arenas paint their four layers`,
    STAGES.every((s) => {
      const art = paintStage(s.id);
      return [art.sky, art.far, art.mid, art.floor].every((l) => solid(l.data));
    })
  );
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
for (const f of FIGHTERS) for (const s of [f.title, f.style, f.specialName, f.skillName, f.superName, f.powerName, f.powerPerk, f.powerSuper, f.phaseTwoName, f.phaseThreeName, f.airName, f.ultraName, f.quote, f.ending]) texts.add(s);
for (const st of STAGES) for (const s of [st.name, st.subtitle]) texts.add(s);
const files = ['src/GameView.tsx', 'src/controls/FightTouchControls.tsx', 'src/game/render/renderer.ts', ...readdirSync('src/ui').map((f) => `src/ui/${f}`)];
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
for (const notText of ['story', 'survival', 'versus', 'arcade', 'training']) texts.delete(notText); // Compared, not shown

setLang('es');
const missingEs = [...texts].filter((s) => ES[s] === undefined && tr(s) === s);
const dynOk =
  tr('4 HITS') === '4 GOLPES' && tr('120 DMG') === '120 DAÑO' && tr('STAGE 3/6') === 'COMBATE 3/6' && tr('STREAK 2') === 'RACHA 2' && tr('ROUND 2') === 'RONDA 2' && tr('CHAPTER 10') === 'CAPÍTULO 10' && tr('NADIR UNLOCKED!') === '¡NADIR YA SE PUEDE ELEGIR!' && tr('LV 1') === 'NV 1';
setLang('en');
check(`All ${texts.size} texts translated to ES`, missingEs.length === 0, missingEs.join(' | '));
check('Texts with numbers are translated', dynOk);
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
