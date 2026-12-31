// ============================================================================
// Forged fighters, for `npm run verify`: that the engine and the client split a
// fighter in the same way, that they paint in every form, that a match has a
// frame for whatever they do, and that the shelf survives the save.
// ============================================================================

import { clashEngine } from '../src/engine/jsEngine';
import { awakenedPerks, fusionsOf } from '../src/game/fusions';
import { fighterAt, FORGED_ENDING, FORGED_TITLE, idOf, indexOfParts, isMix, MIX_BASE, partsAt, partsOf, putOnShelf, SHELF, shelfOf, winsKey } from '../src/game/mix';
import { DEFAULT_PROGRESS, mergeProgress, readProgress, sameProgress } from '../src/game/progress';
import { awakenedColors } from '../src/game/sprites/awakening';
import type { AtlasData } from '../src/game/sprites/atlas';
import { FighterSheetJob, FRAME_NAMES, frameOf, paintPortrait } from '../src/game/sprites/fightersArt';
import { ALL_CHAPTERS, ARCS, CHAPTERS, isUnlocked } from '../src/game/story';
import { AWAKE_FIRST, FIGHTERS, formOf, INVERSE_FIRST, INVERSE_FORM, type AnyId } from '../src/game/types';
import { ES } from '../src/i18n';

type Check = (label: string, ok: boolean, detail?: string) => void;

const COUNT = FIGHTERS.length;
const ALL = COUNT ** 3;

export function verifyForge(check: Check): void {
  console.log('\nForged fighters');

  // ------------------------------------------------ the same three parts
  const ids = new Set<string>();
  const names = new Map<string, string>();
  const odd: string[] = [];
  for (let n = 0; n < ALL; n++) {
    const parts = partsAt(MIX_BASE + n);
    const index = indexOfParts(parts);
    const f = fighterAt(index);
    if (index !== MIX_BASE + n && index >= COUNT) odd.push(`${n} comes back as ${index}`);
    if (JSON.stringify(partsOf(idOf(parts))) !== JSON.stringify(parts)) odd.push(`${n} loses its parts`);
    ids.add(f.id);
    if (!isMix(f.id)) continue;
    if (names.has(f.name)) odd.push(`${f.name} is ${names.get(f.name)} and ${f.id}`);
    if (f.name.length > 11) odd.push(`${f.name} does not fit`);
    names.set(f.name, f.id);
  }
  check(`${names.size} forged fighters, each with its own name`, odd.length === 0 && ids.size === ALL && names.size === ALL - COUNT, odd.slice(0, 5).join(', '));

  const other: string[] = [];
  // One of each head, body and power, with steps that share no divisor with 18
  const some = Array.from({ length: COUNT }, (_, i) => indexOfParts({ head: FIGHTERS[i].id, body: FIGHTERS[(i * 5 + 3) % COUNT].id, power: FIGHTERS[(i * 7 + 8) % COUNT].id }));
  some.forEach((index, i) => {
    const rival = some[(i + 4) % COUNT];
    const h = clashEngine.create(index, rival, i, 1, 1, 0, i);
    const [a, b] = clashEngine.snapshot(h).fighters;
    clashEngine.destroy(h);
    if (a.kind !== fighterAt(index).id || b.kind !== fighterAt(rival).id) other.push(`${a.kind} and ${fighterAt(index).id}`);
    // Its health is that of its body
    const pure = clashEngine.create(FIGHTERS.findIndex((f) => f.id === partsAt(index).body), 0, i, 1, 1);
    if (clashEngine.snapshot(pure).fighters[0].maxHp !== a.maxHp) other.push(`${a.kind} has ${a.maxHp} of health`);
    clashEngine.destroy(pure);
  });
  check('The engine forges the same fighters as the menus', other.length === 0, other.join(', '));

  // --------------------------------------------------------- how they look
  const sheets = new Map<string, AtlasData>();
  const bad: string[] = [];
  let slowest = 0;
  const FORMS = [0, 2, INVERSE_FORM, INVERSE_FIRST, AWAKE_FIRST];
  // Six that between them have the bodies and the heads that are hardest to join
  const cast = (
    [
      ['ascua', 'niva', 'rumbo'],
      ['niva', 'ascua', 'reves'],
      ['zarek', 'nadir', 'mirela'],
      ['bruma', 'zarek', 'cora'],
      ['oriel', 'tambo', 'vesper'],
      ['kairo', 'bruma', 'boldo'],
    ] as const
  ).map(([head, body, power]) => indexOfParts({ head, body, power }));
  for (const index of cast) {
    const { id } = fighterAt(index);
    for (const form of FORMS) {
      const job = new FighterSheetJob(id, 0, form);
      const t0 = performance.now();
      let sheet: AtlasData | null = null;
      while (!sheet) sheet = job.step(1000);
      slowest = Math.max(slowest, performance.now() - t0);
      sheets.set(`${id}${form}`, sheet);
      const lost = FRAME_NAMES.filter((n) => (sheet.frames.get(n)?.w ?? 0) < 8);
      if (lost.length || sheet.height > 2048) bad.push(`${id} in form ${form}: ${sheet.height} high, without ${lost.join(' ') || 'nothing'}`);
      if (!paintPortrait(id, 0, true, form).data.some((v, i) => i % 4 === 3 && v > 0)) bad.push(`${id} has no face in form ${form}`);
    }
  }
  check(`${cast.length} of them paint every frame in ${FORMS.length} forms (slowest ${slowest.toFixed(0)} ms)`, bad.length === 0, bad.join(', '));
  const [mix, head, body] = [fighterAt(cast[2]).id, 'zarek', 'nadir'].map((id) => JSON.stringify(awakenedColors(id as AnyId, 0, 1)));
  check('A forged fighter has colors of its own', mix !== head && mix !== body);

  const missing = new Set<string>();
  const actions = new Set<string>();
  cast.forEach((index, i) => {
    const h = clashEngine.create(index, cast[(i + 1) % cast.length], i, 1, 2, 0, 11 * i + 5);
    let v = clashEngine.snapshot(h);
    for (let k = 0; k < 20000 && v.phase !== 'match_end'; k++) {
      v = clashEngine.step(h, 0xffffffff, 0xffffffff);
      for (const g of v.fighters) {
        actions.add(g.action);
        const form = formOf(g);
        if (!sheets.get(`${g.kind}${form && form < INVERSE_FORM ? 2 : form}`)!.frames.has(frameOf(g, k))) missing.add(`${g.kind}:${frameOf(g, k)}`);
      }
    }
    if (v.phase !== 'match_end') missing.add(`${fighterAt(index).id}: a match without an end`);
    clashEngine.destroy(h);
  });
  check(`${cast.length} CPU matches between them end, and have a frame for everything (${actions.size} actions seen)`, missing.size === 0 && ['special', 'skill', 'super', 'power'].every((a) => actions.has(a)), [...missing].join(', '));

  // ------------------------------------------------------ what they say
  const says = new Set<string>([FORGED_TITLE, FORGED_ENDING]);
  for (const index of some) {
    const f = fighterAt(index);
    for (const s of [...awakenedPerks(f.id), ...fusionsOf(f.id).flatMap((m) => [m.name, m.special, m.skill, m.best]), f.specialName, f.superName, f.quote]) says.add(s);
  }
  // The names of the parts and of the forms are in tables, out of reach of the search in the menus
  for (const s of ['HEAD', 'BODY', 'ELEMENT', 'The Super, the Ultra, and what each form gives', 'Health, speed, throws, and A and B in every form', 'X, down + X, the power in the air, the giant and the aura', 'Usual form', 'FIGHT', 'USE']) says.add(s);
  const silent = [...says].filter((s) => ES[s] === undefined);
  check('What the menus say about them is translated', silent.length === 0, silent.join(' | '));

  // ------------------------------------------------------------ the shelf
  const [one, two] = [some[2], some[9]];
  let p = readProgress({ totalWins: 41, storyChapter: 8, fighterWins: { alba: 2 } });
  check('A save from 6.0.0 opens with an empty shelf', p.totalWins === 41 && shelfOf(p).length === SHELF && shelfOf(p).every((x) => x === null));
  p = { ...p, forge: putOnShelf(p, 0, one) };
  p = { ...p, forge: putOnShelf(p, SHELF - 1, two), fighterWins: { ...p.fighterWins, [winsKey(fighterAt(one).id)]: 3 } };
  const again = readProgress(JSON.parse(JSON.stringify(p)));
  check('What is kept is there after closing the game', sameProgress(again, p) && shelfOf(again)[0] === one && shelfOf(again)[SHELF - 1] === two);
  // Deleted here while the other phone still has it, and another one in its place
  const gone = { ...p, forge: putOnShelf(p, 0, null) };
  const swapped = { ...gone, forge: putOnShelf(gone, 0, two) };
  check(
    'A fighter that was deleted does not come back from another phone',
    shelfOf(mergeProgress(gone, p))[0] === null && shelfOf(mergeProgress(p, gone))[0] === null && shelfOf(mergeProgress(p, swapped))[0] === two && shelfOf(mergeProgress(DEFAULT_PROGRESS, p))[0] === one
  );
  // The rules of the function of the cloud: short plain keys, and whole numbers
  check('The cloud takes the shelf as it is', [...Object.entries(swapped.forge), ...Object.entries(swapped.fighterWins)].every(([k, v]) => /^[A-Za-z][A-Za-z0-9_]{0,31}$/.test(k) && Number.isInteger(v) && v >= 0));
  check('A shelf with nonsense is empty places', shelfOf(readProgress({ forge: { s1: ALL + 7, s2: -4, s3: 'x', s4: 10000, zz: 5 } })).every((x) => x === null));

  const fresh = readProgress({});
  const done = readProgress({ umbraUnlocked: true, storyChapter: CHAPTERS.length, arcs: Object.fromEntries(ARCS.map((a) => [a.id, ALL_CHAPTERS])) });
  const boss = fighterAt(indexOfParts({ head: 'kairo', body: 'cora', power: 'ascua' }));
  const plain = fighterAt(indexOfParts({ head: 'kairo', body: 'cora', power: 'bram' }));
  check('A part of a boss has to be won first', isUnlocked(plain, fresh) && !isUnlocked(boss, fresh) && isUnlocked(boss, done));
}
