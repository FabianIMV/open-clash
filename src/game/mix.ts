// ============================================================================
// Forged fighters: the head of one, the body of another and the powers of a
// third. The engine has the same split in `rust/clash-engine/src/mix.rs`:
//   body:  health, legs, A and B in every form, throws, and its weapon
//   head:  the Super, the Ultra, and what each form gives
//   power: X, down + X, the power in the air, and the light around it
// Everywhere else a fighter is a `kind` (its id) or an index of the roster. A
// forged one has both: `zarek_kairo_solis`, and an index from `MIX_BASE` on. So
// most of the game does not know about it: what needs a fighter of one piece
// asks for the part that does the move (`pieceOf`, `acting`).
// ============================================================================

import { FIGHTERS, type AnyId, type FighterId, type FighterMeta, type FighterView, type MatchView, type PureView, type SaveProgress } from './types';

export type Part = 'head' | 'body' | 'power';
export type Parts = Record<Part, FighterId>;
export const PARTS: readonly Part[] = ['head', 'body', 'power'];

const COUNT = FIGHTERS.length;
/** The roster goes from 0 on; forged fighters, from here. */
export const MIX_BASE = 1000;
const indexOf = new Map<string, number>(FIGHTERS.map((f) => [f.id, f.index]));

const split = new Map<string, Parts>();

export const isMix = (id: AnyId): boolean => id.includes('_');

/** The three fighters behind an id. One of one piece is the three of them. */
export function partsOf(id: AnyId): Parts {
  let parts = split.get(id);
  if (!parts) {
    const [head, body = head, power = head] = id.split('_') as FighterId[];
    parts = { head, body, power };
    split.set(id, parts);
  }
  return parts;
}

/** With the three parts of the same fighter, it is that fighter. */
export function idOf({ head, body, power }: Parts): AnyId {
  return head === body && body === power ? head : (`${head}_${body}_${power}` as AnyId);
}

export function indexOfParts(p: Parts): number {
  const [h, b, w] = [p.head, p.body, p.power].map((id) => indexOf.get(id)!);
  return h === b && b === w ? h : MIX_BASE + h + b * COUNT + w * COUNT * COUNT;
}

export function partsAt(index: number): Parts {
  if (index < MIX_BASE) {
    const { id } = FIGHTERS[index] ?? FIGHTERS[0];
    return { head: id, body: id, power: id };
  }
  const n = index - MIX_BASE;
  const at = (k: number) => FIGHTERS[Math.floor(n / COUNT ** k) % COUNT].id;
  return { head: at(0), body: at(1), power: at(2) };
}

/** The same head on the same body: in a match, one has to be told from the other. */
export function lookAlike(a: AnyId, b: AnyId): boolean {
  const [p, q] = [partsOf(a), partsOf(b)];
  return p.head === q.head && p.body === q.body;
}

// ------------------------------------------------------------ which part acts

const HEAD_MOVES = ['super', 'ultra', 'feral_super', 'fused'];
const POWER_MOVES = ['special', 'skill', 'air_power', 'feral', 'feral_skill'];

/** The part that a move belongs to (`Fighter::part` in the engine). */
export const partOf = (action: string): Part => (HEAD_MOVES.includes(action) ? 'head' : POWER_MOVES.includes(action) ? 'power' : 'body');

/** The fighter that a move comes from. */
export const moverOf = (f: Pick<FighterView, 'kind' | 'action'>): FighterId => partsOf(f.kind)[partOf(f.action)];

/** The same fighter as if it were all of the one that brings a part. */
export function pieceOf(f: FighterView, part: Part): PureView {
  return isMix(f.kind) ? { ...f, kind: partsOf(f.kind)[part] } : (f as PureView);
}

export type PureMatch = Omit<MatchView, 'fighters'> & { fighters: [PureView, PureView] };

/** A match where each one is all of the fighter that brings what it is doing. */
export function acting(m: MatchView): PureMatch {
  const [a, b] = m.fighters;
  if (!isMix(a.kind) && !isMix(b.kind)) return m as PureMatch;
  return { ...m, fighters: [pieceOf(a, partOf(a.action)), pieceOf(b, partOf(b.action))] };
}

/** Those whose awakening gives something to one of their powers: it goes with the power, and the head brings another gift (`gift_is_a_move` in the engine). */
const MOVE_GIFTS: readonly FighterId[] = ['vesper', 'solis', 'rumbo', 'niva', 'tambo', 'oriel', 'mirela'];
export const giftIsAMove = (id: FighterId): boolean => MOVE_GIFTS.includes(id);

/** A match where each one is all of the fighter that brings its giant: the element. */
export const summoners = (m: MatchView): PureMatch => ({ ...m, fighters: [pieceOf(m.fighters[0], 'power'), pieceOf(m.fighters[1], 'power')] });

// ------------------------------------------------------------------ its name

/** Syllables of each fighter, as a head, as a body and as a power. */
const SOUNDS: Record<FighterId, [head: string, body: string, power: string]> = {
  kairo: ['KAIR', 'AIK', 'IRO'],
  bram: ['BRAM', 'AM', 'AX'],
  vesper: ['VESP', 'ESP', 'ER'],
  cora: ['COR', 'OR', 'A'],
  solis: ['SOL', 'IS', 'OS'],
  umbra: ['UMBR', 'UM', 'UA'],
  rumbo: ['RUMB', 'UR', 'O'],
  niva: ['NIV', 'IV', 'IA'],
  tambo: ['TAMB', 'AT', 'ON'],
  oriel: ['OR', 'EL', 'IEL'],
  nadir: ['NAD', 'AD', 'IR'],
  zarek: ['ZAR', 'EK', 'EX'],
  mirela: ['MIR', 'IL', 'ELA'],
  boldo: ['BOLD', 'OB', 'ODO'],
  alba: ['ALB', 'AL', 'ABA'],
  reves: ['REV', 'EV', 'ES'],
  bruma: ['BRUM', 'UB', 'UMA'],
  ascua: ['ASC', 'AS', 'UR'],
};

const metas = new Map<string, FighterMeta>();
const pure = (id: FighterId): FighterMeta => FIGHTERS[indexOf.get(id) ?? 0];

export const FORGED_TITLE = 'Forged fighter';
export const FORGED_ENDING = 'Nobody knew which of the three to call. It answered to all three names, and kept the new one.';

/** What the menus say about a fighter, forged or not. */
export function metaOf(id: AnyId): FighterMeta {
  if (!isMix(id)) return pure(id as FighterId);
  let meta = metas.get(id);
  if (!meta) {
    const parts = partsOf(id);
    const [head, body, power] = PARTS.map((p) => pure(parts[p]));
    meta = {
      // Its forms, its Supers and what it says are those of the head
      ...head,
      index: indexOfParts(parts),
      id,
      name: SOUNDS[head.id as FighterId][0] + SOUNDS[body.id as FighterId][1] + SOUNDS[power.id as FighterId][2],
      title: FORGED_TITLE,
      style: '',
      ending: FORGED_ENDING,
      specialName: power.specialName,
      skillName: power.skillName,
      airName: power.airName,
      inverseSpecial: power.inverseSpecial,
      inverseSkill: power.inverseSkill,
      accent: power.accent,
      homeStage: body.homeStage,
      speed: body.speed,
      reach: Math.round((body.reach + power.reach) / 2),
      power: Math.round((body.power + power.power + head.power) / 3),
      boss: false,
    };
    metas.set(id, meta);
  }
  return meta;
}

/** By its index, of the roster or forged. */
export const fighterAt = (index: number): FighterMeta => (index < MIX_BASE ? (FIGHTERS[index] ?? FIGHTERS[0]) : metaOf(idOf(partsAt(index))));

// ------------------------------------------------------------------ the shelf

/**
 * How many can be kept. Each place of the shelf is a number that only grows, as
 * everything in a save: how many times it has changed, and which fighter it has.
 */
export const SHELF = 12;
const TURN = 10000;
const place = (n: number) => `s${n + 1}`;

/** The fighters on the shelf, by place. Null where there is none. */
export function shelfOf(p: SaveProgress): Array<number | null> {
  return Array.from({ length: SHELF }, (_, n) => {
    const what = (p.forge[place(n)] ?? 0) % TURN;
    return what > 0 && what <= COUNT ** 3 ? MIX_BASE + what - 1 : null;
  });
}

/** What the save has to hold to put a fighter in a place, or to empty it. */
export function putOnShelf(p: SaveProgress, n: number, index: number | null): SaveProgress['forge'] {
  const turns = Math.floor((p.forge[place(n)] ?? 0) / TURN) + 1;
  return { ...p.forge, [place(n)]: turns * TURN + (index === null ? 0 : index - MIX_BASE + 1) };
}

/** The key of all the forged fighters in the counters of a save: there are too many for one each. */
export const winsKey = (id: AnyId): string => (isMix(id) ? 'forged' : id);
