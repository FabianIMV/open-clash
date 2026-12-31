// ============================================================================
// The last battle: the runner has grown as big as the titan. It announces each
// blow, and after a few of them it gets tired: that is the moment to hit.
// ============================================================================

import type { RunSim } from './run';
import { solid } from './routes';
import type { Duel } from './types';

/** Shorter with each fury: how long a blow is announced, how long it rests, and how many come in a row. */
const WARN = [54, 44, 36];
const TIRED = [112, 96, 80];
const ROW_OF = [2, 3, 4];
const LIVE = { high: 16, low: 14, slam: 8, beam: 44 };
const PLACE = 610;
/** How much it leans when it is tired: its face is in reach. */
const BOW = 170;
export const DUEL_SLAM_R = 88;

export function startDuel(w: RunSim): void {
  w.length = 780;
  w.height = 0;
  w.chaser = -9999;
  w.duelRow = 0;
  w.duel = { hp: 1000, maxHp: 1000, lean: 0, move: 'wait', at: 0, warn: 0, live: 0, x: 200, fury: 0 };
  w.runner.hearts = Math.min(w.runner.maxHearts, w.runner.hearts + 2);
  w.goTo('duel', { solids: [solid('ground', -200, 980, 0)], things: [], marks: [], length: 780 }, 180);
  w.tell('grow');
}

function next(d: Duel, move: Duel['move'], warn = 0, live = 0): void {
  d.move = move;
  d.at = 0;
  d.warn = warn;
  d.live = live;
}

export function stepDuel(w: RunSim): void {
  const d = w.duel;
  if (!d) return;
  d.at++;
  const goal = d.move === 'tired' ? BOW : d.move === 'slam' && d.at > d.warn - 14 ? 70 : d.move === 'hurt' ? -30 : 0;
  d.lean += (goal - d.lean) * 0.14;
  if (d.move === 'fall') {
    w.quake(8);
    if (d.at % 12 === 0) w.burst('bang', PLACE + (w.random() - 0.5) * 240, 80 + w.random() * 260, 1.4 + w.random(), 28);
    if (d.at >= 170 && w.phase === 'turn') {
      w.runner.action = 'win';
      w.runner.at = 0;
      w.tell('won');
      w.enter('won');
    }
    return;
  }
  // Whoever fights a giant never turns its back on it
  w.runner.facing = 1;
  if (w.phase !== 'go') return;
  blows(w, d);
  if (d.hp <= 0) {
    next(d, 'fall');
    w.hitstop = 24;
    w.quake(18);
    w.tell('titan_falls');
    w.enter('turn');
    w.say('');
    return;
  }
  // Each third of its life makes it angrier
  const fury = d.hp > 667 ? 0 : d.hp > 334 ? 1 : 2;
  if (fury > d.fury) {
    d.fury = fury;
    w.duelRow = 0;
    next(d, 'hurt');
    w.save();
    w.tell('roar');
    w.quake(12);
    return;
  }
  act(w, d);
}

/** What the runner does to it. */
function blows(w: RunSim, d: Duel): void {
  const r = w.runner;
  if (w.hitAt !== 6 || r.x + 90 < PLACE - 80 - d.lean) return;
  w.hitTitan(17 + 3.2 * w.power);
  w.hitstop = d.move === 'tired' ? 4 : 1;
  w.burst('hit', PLACE - 70 - d.lean, r.y + 60, 1.8);
}

function act(w: RunSim, d: Duel): void {
  const r = w.runner;
  const warn = Math.round(WARN[d.fury] * (w.hard.warn / 50));
  switch (d.move) {
    case 'wait':
    case 'hurt':
      if (d.at < (d.move === 'hurt' ? 70 : 26 - d.fury * 5)) return;
      if (w.duelRow >= ROW_OF[d.fury]) {
        w.duelRow = 0;
        w.tell('roar');
        return next(d, 'tired');
      }
      return choose(w, d, warn);
    case 'tired':
      if (d.at >= TIRED[d.fury]) next(d, 'wait');
      return;
    default:
  }
  if (d.at === 1) w.tell('warn');
  if (d.at < d.warn - 16) d.x = r.x;
  if (d.at === d.warn) {
    w.tell(d.move === 'slam' ? 'slam' : d.move === 'beam' ? 'breath' : 'sweep');
    w.quake(d.move === 'slam' ? 12 : 5);
    if (d.move === 'slam') w.burst('dust', d.x, 0, 3, 34);
  }
  if (d.at >= d.warn && d.at < d.warn + d.live && touches(w, d)) w.hurt('blow');
  if (d.at >= d.warn + d.live + 14) {
    w.duelRow++;
    next(d, 'wait');
  }
}

function choose(w: RunSim, d: Duel, warn: number): void {
  const moves: Array<'high' | 'low' | 'slam' | 'beam'> = d.fury === 0 ? ['high', 'low', 'slam'] : ['high', 'low', 'slam', 'beam'];
  const move = moves[Math.floor(w.random() * moves.length)];
  next(d, move, move === 'beam' ? warn + 8 : warn, LIVE[move]);
  d.x = w.runner.x;
}

function touches(w: RunSim, d: Duel): boolean {
  const r = w.runner;
  switch (d.move) {
    case 'high':
    case 'beam':
      return r.y + w.tall > 50;
    case 'low':
      return r.y < 56;
    default:
      return Math.abs(r.x - d.x) < DUEL_SLAM_R && r.y < 190;
  }
}
