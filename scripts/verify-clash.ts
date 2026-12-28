// ============================================================================
// End-to-end verification suite for Open Clash:
//   - Compiled Rust/wasm2js fighting engine across all 6 fighters & 6 worlds
//   - Core fighting mechanics (combos, blocking, perfect parry, dash, projectiles,
//     super move, survival HP carry, training auto-heal, AI match stability)
//   - Sprite atlas completeness & stage backdrops
//   - 9 chiptune tracks & 22 SFX WAV synthesis
//   - App icon assets & bilingual EN/ES i18n coverage
// ============================================================================

import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { clashEngine } from '../src/engine/jsEngine';
import {
  ALL_BGM,
  ALL_SFX,
  FIGHTERS,
  packInput,
  STAGES,
  type InputState,
  type MatchView,
} from '../src/game/types';
import { buildClashAtlas, buildStageBackdrops, type PoseName } from '../src/game/sprites/fightersArt';
import { getSong } from '../src/audio/songs';
import { renderSong } from '../src/audio/chiptune';
import { synthesizeSfxWav } from '../src/audio/wavSynth';
import { ES, setLang, tr } from '../src/i18n';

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

// 1. Engine version & all 6 fighters × 6 stages
console.log('1. Rust/wasm2js Engine & Roster');
const ver = clashEngine.version();
check(`Engine version present (${ver})`, /^open-clash-rust \d+\.\d+\.\d+$/.test(ver), `got "${ver}"`);

for (let i = 0; i < FIGHTERS.length; i++) {
  const f = FIGHTERS[i];
  const opp = FIGHTERS[(i + 1) % FIGHTERS.length];
  const st = STAGES[i];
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
  // Projectile specials (Vesper, Solis, Umbra)
  for (const idx of [2, 4, 5]) {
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

// 3. Sprite Atlas & Stage Backdrops
console.log('\n3. Pixel-Art Sprite Atlas & Backdrops');
const atlas = buildClashAtlas();
check(`Atlas builds cleanly (${atlas.width}x${atlas.height}, ${atlas.frames.size} frames)`, atlas.width === 512 && atlas.height <= 1024);
const poses: PoseName[] = [
  'idle0',
  'idle1',
  'walk0',
  'walk1',
  'crouch',
  'jump',
  'block',
  'light',
  'heavy',
  'special',
  'super',
  'hit',
  'ko',
  'win',
];
let missingFrames = 0;
for (const f of FIGHTERS) {
  if (!atlas.frames.has(`portrait_${f.id}`)) missingFrames++;
  for (const pose of poses) {
    if (!atlas.frames.has(`f_${f.id}_${pose}`)) missingFrames++;
    if (!atlas.frames.has(`f_${f.id}_${pose}_l`)) missingFrames++;
  }
}
check(`All 6 fighters × 14 mirrored poses + 6 portraits present`, missingFrames === 0, `missing=${missingFrames}`);

const bgs = buildStageBackdrops();
check(`All 6 stage parallax backdrops built`, bgs.length === STAGES.length && STAGES.every((s) => bgs.some((b) => b.name === `bg_${s.id}`)));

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
check(`All 6 app icon PNGs present in assets/`, missingAssets.length === 0, `missing: ${missingAssets.join(', ')}`);

const missingEs: string[] = [];
for (const f of FIGHTERS) {
  for (const s of [f.title, f.style, f.specialName, f.superName]) {
    if (!ES[s]) missingEs.push(s);
  }
}
for (const st of STAGES) {
  for (const s of [st.name, st.subtitle]) {
    if (!ES[s]) missingEs.push(s);
  }
}
setLang('es');
const dynOk =
  tr('4 HITS!') === '¡4 GOLPES!' &&
  tr('SUPER 75%') === 'SÚPER 75%' &&
  tr('STAGE 3/6') === 'COMBATE 3/6';
setLang('en');
check(`All fighter & stage labels translated to ES + dynamic templates work`, missingEs.length === 0 && dynOk, missingEs.join(', '));

console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
