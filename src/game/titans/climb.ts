// ============================================================================
// The climb: the titan is stuck, and somebody goes up its body to break its
// three weak points, while its free hand comes up behind.
// ============================================================================

import type { RunSim } from './run';
import { climbOf } from './routes';

/** The hand never gets farther than this. */
const LEASH = 520;
const FIRST_ATTACK = 210;
const RHYTHM = [250, 205, 165];

export function startClimb(w: RunSim): void {
  const body = climbOf(w.titanId);
  w.length = body.length;
  w.height = body.height;
  w.cores = 0;
  w.coresLeft = 3;
  w.chaser = -420;
  w.titan.mood = 'stuck';
  w.titan.moodAt = 0;
  w.goTo('climb', body, body.length / 2);
}

export function stepClimb(w: RunSim): void {
  const r = w.runner;
  w.titan.moodAt++;
  if (w.phase === 'turn') return fallen(w);
  if (w.events.includes('core_break')) broken(w);
  if (w.phase !== 'go') return;
  rise(w);
  if (r.y < w.chaser) caught(w);
  const beat = RHYTHM[w.cores] ?? RHYTHM[2];
  const t = w.phaseAt - FIRST_ATTACK;
  if (t >= 0 && t % beat === 0) {
    if ((t / beat) % 3 === 2) w.attack('shake');
    else {
      const dir = r.x < w.length / 2 ? -1 : 1;
      // The hand comes from the far side
      w.attack('swat', dir > 0 ? -90 : w.length + 90, w.floor(), dir);
    }
  }
  // It follows whoever climbs until just before it hits
  for (const a of w.attacks) if (a.kind === 'swat' && a.age < a.warn - 18) a.y = w.floor();
}

function rise(w: RunSim): void {
  const far = w.runner.y - w.chaser;
  const core = w.things.find((t) => t.kind === 'core' && !t.done && Math.abs(t.y - w.runner.y) < 100);
  // While a core is being broken it hardly moves
  const speed = core ? (far > 200 ? 0.35 : 0.06) * w.hard.chaser : w.hard.chaser * (far > 380 ? 2 : 1);
  w.chaser = Math.max(w.chaser + speed, w.runner.y - LEASH);
}

/** The hand closes, and throws up whoever it catches. */
function caught(w: RunSim): void {
  const r = w.runner;
  const hurt = w.hurt('caught');
  if (!hurt && w.phase !== 'go') return;
  if (!hurt && r.vy > 0) return;
  r.vy = 17;
  r.ground = false;
  w.slip = 0;
  w.stumble = 0;
  w.jumps = 1;
  w.chaser -= 130;
}

function broken(w: RunSim): void {
  w.attacks = [];
  w.titan.moodAt = 0;
  w.chaser = Math.min(w.chaser, w.runner.y - 330);
  if (w.coresLeft > 0) {
    w.save();
    return;
  }
  w.tell('titan_falls');
  w.runner.invuln = 0;
  w.enter('turn');
  w.say('');
}

/** The last core is broken: everything shakes, and it falls. */
function fallen(w: RunSim): void {
  const r = w.runner;
  w.quake(6 + w.phaseAt / 30);
  if (w.phaseAt % 14 === 0) w.burst('bang', r.x + (w.random() - 0.5) * 500, r.y + (w.random() - 0.4) * 320, 1 + w.random() * 1.4, 26);
  if (w.phaseAt < 170) return;
  if (w.titanId === 'ocaso') {
    w.beginDuel();
    return;
  }
  r.action = 'win';
  r.at = 0;
  w.tell('won');
  w.enter('won');
}
