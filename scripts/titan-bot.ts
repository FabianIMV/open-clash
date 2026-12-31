// ============================================================================
// Bots that run in front of the titans, to know that every way can be finished
// and that it is not a walk:
//   npx tsx scripts/titan-bot.ts            everything, in about a minute
//   npx tsx scripts/titan-bot.ts musgar 1   one titan at one difficulty, told in detail
// `playBot` is also used by `verify` and by the preview.
// ============================================================================

import { pathToFileURL } from 'node:url';
import { FIGHTERS } from '../src/game/types';
import { REALMS } from '../src/game/titans/realms';
import { climbOf, wayOf } from '../src/game/titans/routes';
import { EMPTY_INPUT, HARDNESS, RunSim, SLAM_R, TALL } from '../src/game/titans/run';
import { CELL, type Attack, type RunInput, type Thing, type TitanId } from '../src/game/titans/types';

type Keys = { input: RunInput; taps: RunInput };

/** How a hazard is taken: frames late (or early), or not seen at all. */
interface Slip {
  late: number;
  blind: boolean;
}

export class Bot {
  private slips = new Map<number, Slip>();
  private seed: number;
  private lastForm = 0;
  private stuck = 0;
  private lastY = 0;
  private want = 0;

  /** `skill` from 0 to 1. */
  constructor(
    readonly skill: number,
    seed: number
  ) {
    this.seed = seed || 1;
  }

  private random(): number {
    this.seed = Math.imul(this.seed ^ (this.seed >>> 13), 1274126177) + 0x5bd1e995;
    return ((this.seed ^ (this.seed >>> 16)) >>> 0) / 4294967296;
  }

  private slip(id: number): Slip {
    let s = this.slips.get(id);
    if (!s) {
      const bad = 1 - this.skill;
      s = { late: (this.random() - 0.35) * bad * 18, blind: this.random() < bad * 0.22 };
      this.slips.set(id, s);
    }
    return s;
  }

  think(w: RunSim): Keys {
    const keys: Keys = { input: { ...EMPTY_INPUT }, taps: { ...EMPTY_INPUT } };
    if (w.phase !== 'go') return keys;
    if (w.act === 'run') this.race(w, keys);
    else if (w.act === 'climb') this.climb(w, keys);
    else this.battle(w, keys);
    if (w.runner.vy > 0) keys.input.jump = true;
    this.powers(w, keys);
    return keys;
  }

  private powers(w: RunSim, { taps }: Keys): void {
    const r = w.runner;
    if (r.spirit >= 100 && (r.form === 0 || r.formLeft < 260 || r.form < 5) && r.ground) {
      // One form, then the other
      if (r.form === 1) taps.invert = true;
      else if (r.form === 4) taps.power = true;
      else taps[this.lastForm++ % 2 ? 'power' : 'invert'] = true;
    }
    if (w.act === 'run') {
      const gap = r.x - w.titan.x;
      if (r.cool <= 0 && gap < 420) taps.shot = true;
      if (r.meter >= 100 && (gap < 260 || w.attacks.length > 1)) taps.best = true;
    } else if (w.act === 'climb') {
      const core = w.things.some((t) => t.kind === 'core' && !t.done && Math.abs(t.y - r.y) < 60);
      if (r.cool <= 0 && (core || r.y - w.chaser < 160)) taps.shot = true;
      if (r.meter >= 100 && (core || r.y - w.chaser < 90)) taps.best = true;
    } else if (w.duel?.move === 'tired') {
      if (r.cool <= 0) taps.shot = true;
      if (r.meter >= 100) taps.best = true;
    }
  }

  // ------------------------------------------------------------------ the race

  /** Whether flying on from here ends on something. */
  private lands(w: RunSim, vy: number, vx = Math.max(w.runner.vx, 5)): boolean {
    let { x, y } = w.runner;
    for (let n = 0; n < 90; n++) {
      vy = Math.max(-16, vy - 0.62);
      const was = y;
      x += vx;
      y += vy;
      if (vy <= 0 && w.solids.some((s) => s.at < 20 && x > s.x0 - 4 && x < s.x1 && s.y <= was && s.y >= y)) return true;
      // The side of higher ground
      if (w.solids.some((s) => s.kind === 'ground' && s.y > y + 24 && x + 14 > s.x0 && x < s.x1)) return false;
      if (y < -60) return false;
    }
    return false;
  }

  private race(w: RunSim, { input, taps }: Keys): void {
    const r = w.runner;
    input.right = true;
    const ahead = w.things.filter((t) => !t.done && t.x + t.w / 2 > r.x - 20 && t.x - t.w / 2 < r.x + 240);
    if (r.ground) {
      const edge = 24 + this.slip(-Math.floor(r.x / 200)).late;
      const floor = (x: number) => w.solids.some((s) => x > s.x0 && x < s.x1 && Math.abs(s.y - r.y) <= 24 && s.at < 28);
      if (!floor(r.x + edge) && !this.lands(w, 0)) taps.jump = true;
      if (w.solids.some((s) => s.kind === 'ground' && s.y > r.y + 24 && s.x0 > r.x && s.x0 - r.x < 80)) taps.jump = true;
    } else {
      if (r.vy < 1 && !this.lands(w, r.vy)) {
        if (w.jumps > 0) taps.jump = true;
        else if (r.vy < -4 && r.dashCool <= 0) taps.dash = true;
      }
      if (r.vy < 1 && w.jumps > 0 && w.solids.some((s) => s.kind === 'ground' && s.y > r.y + 10 && s.x0 > r.x - 20 && s.x0 - r.x < 120)) taps.jump = true;
    }
    for (const t of ahead) this.pass(w, t, input, taps);
    for (const a of w.attacks) this.dodge(w, a, input, taps);
  }

  /** Something on the way: it breaks it, slides under it or jumps over it. */
  private pass(w: RunSim, t: Thing, input: RunInput, taps: RunInput): void {
    const r = w.runner;
    const d = t.x - t.w / 2 - r.x;
    const s = this.slip(t.id);
    if (t.y > r.y + TALL || t.y + t.h < r.y) return;
    if (s.blind && w.stumble === 0) return;
    s.blind = false;
    const near = 100 - s.late * 5;
    if (t.kind === 'beam' && d < 66 - s.late * 4 && !w.wild) {
      input.down = true;
      taps.jump = false;
    }
    if ((t.kind === 'rock' || t.kind === 'critter') && d < near && !w.wild) taps.hit = true;
    if (t.kind === 'wall' && d < near + 10 && !w.wild) {
      taps.hit = true;
      if (d < 46) input.right = false;
    }
  }

  private dodge(w: RunSim, a: Attack, input: RunInput, taps: RunInput): void {
    const r = w.runner;
    const s = this.slip(a.id);
    if (s.blind || a.age < 8 + (1 - this.skill) * 14) return;
    const left = a.warn - a.age;
    const late = s.late * 0.7;
    if (a.kind === 'slam' || a.kind === 'burst' || a.kind === 'rocks') {
      const wide = (a.kind === 'rocks' ? 40 : SLAM_R) + 30;
      if (left > 0) {
        const there = r.x + r.vx * left;
        if (Math.abs(there - a.x) > wide) return;
        if (left <= 7 - late && r.dashCool <= 0) taps.dash = true;
        else if (r.dashCool > left - 4 && r.x < a.x) input.right = false;
      } else if (a.hp > 0 && a.age >= a.warn + a.live && a.x > r.x - 30 && a.x - r.x < 130) {
        taps.hit = true;
        if (a.kind === 'burst' && a.x - r.x < 80) input.right = false;
      }
      return;
    }
    if (a.kind === 'breath') {
      if (left < 9 + late && a.age < a.warn + a.live) input.down = true;
      return;
    }
    const passed = a.x > r.x + 70;
    if (passed || a.age > a.warn + a.live) return;
    const when = Math.max(0, left) + (r.x - 60 - a.x) / Math.max(2, 14 - r.vx);
    if (a.kind === 'high') {
      if (when < 7 - late) {
        input.down = true;
        taps.jump = false;
      }
    } else if (when < 9 - late && when > -8 && (r.ground || (r.vy < 0 && r.y < 90))) taps.jump = true;
  }

  // ----------------------------------------------------------------- the climb

  private climb(w: RunSim, { input, taps }: Keys): void {
    const r = w.runner;
    for (const a of w.attacks) {
      const s = this.slip(a.id);
      if (s.blind) continue;
      const left = a.warn - a.age;
      if (a.kind === 'shake' && left < 8 + s.late && a.age < a.warn + a.live) {
        input.down = true;
        return;
      }
      if (a.kind === 'swat' && Math.abs(a.y - r.y) < 60) {
        const when = Math.max(0, left) + ((r.x - a.x) * a.dir - 56) / 20;
        if (when < 9 - s.late && when > -4 && (r.ground || r.vy < 0)) taps.jump = true;
      }
    }
    const core = w.things.find((t) => t.kind === 'core' && !t.done && t.after <= w.cores && Math.abs(t.y - r.y) < 70);
    if (core) {
      const d = core.x - r.x;
      if (Math.abs(d) > 70) input[d > 0 ? 'right' : 'left'] = true;
      else {
        if (d * r.facing < 0) input[d > 0 ? 'right' : 'left'] = true;
        else taps.hit = true;
      }
      return;
    }
    for (const t of w.things) if (t.kind === 'critter' && !t.done && Math.abs(t.y - r.y) < 60 && Math.abs(t.x - r.x) < 100) taps.hit = true;
    this.goUp(w, input, taps);
  }

  /** The next ledge that can be reached, and how to get there. */
  private goUp(w: RunSim, input: RunInput, taps: RunInput): void {
    const r = w.runner;
    if (r.ground && Math.abs(r.y - this.lastY) > 4) {
      this.lastY = r.y;
      this.stuck = 0;
      this.want = 0;
    } else this.stuck++;
    if (this.stuck > 240) {
      this.want = Math.floor(this.random() * 4);
      this.stuck = 60;
    }
    const base = r.ground ? r.y : this.lastY;
    const place = (s: { x0: number; x1: number }) => Math.max(s.x0 + 24, Math.min(s.x1 - 24, r.x));
    const list = w.solids
      .filter((s) => s.after <= w.cores && s.at < 24 && s.y > base + 20 && s.y <= base + 180)
      .map((s) => ({ s, x: place(s), k: (s.y - base) * 0.9 - Math.abs(place(s) - r.x) }))
      .sort((a, b) => b.k - a.k);
    const to = list[Math.min(this.want, list.length - 1)];
    const spring = w.things.find((t) => t.kind === 'spring' && Math.abs(t.y - r.y) < 10 && r.ground);
    if (!to || (spring && !w.solids.some((s) => s.y > base + 20 && s.y <= base + 160 && s.after <= w.cores))) {
      if (spring) input[spring.x > r.x ? 'right' : 'left'] = true;
      return;
    }
    const d = to.x - r.x;
    if (Math.abs(d) > 8) input[d > 0 ? 'right' : 'left'] = true;
    if (r.ground && Math.abs(d) < 130) taps.jump = true;
    if (!r.ground && r.vy < 1.5 && w.jumps > 0 && r.y < to.s.y + 4) taps.jump = true;
  }

  // ------------------------------------------------------------ the last battle

  private battle(w: RunSim, { input, taps }: Keys): void {
    const r = w.runner;
    const d = w.duel;
    if (!d) return;
    const s = this.slip(-1e6 - Math.floor((w.frame - d.at) / 4));
    const left = d.warn - d.at;
    const on = d.at < d.warn + d.live + 2;
    if (d.move === 'tired') {
      if (r.x < 310) input.right = true;
      else if (r.facing > 0) taps.hit = true;
      else input.right = true;
      return;
    }
    if (r.facing < 0) input.right = true;
    if (s.blind) return;
    if ((d.move === 'high' || d.move === 'beam') && left < 7 + s.late && on) input.down = true;
    else if (d.move === 'low' && left < 9 - s.late && left > -4 && r.ground) taps.jump = true;
    else if (d.move === 'slam' && left < 15 && on && Math.abs(r.x - d.x) < 110) {
      const back = d.x > 190;
      input.right = !back;
      input.left = back;
      if (left < 7 - s.late && r.dashCool <= 0) taps.dash = true;
    } else if (d.move === 'wait') input[r.x > 300 ? 'left' : 'right'] = Math.abs(r.x - 300) > 20;
  }
}

/** Those who do not look: `right` only runs, `mash` also touches everything. */
export function naive(kind: 'right' | 'mash', seed: number): (w: RunSim) => Keys {
  let n = seed;
  const random = () => {
    n = Math.imul(n ^ (n >>> 13), 1274126177) + 0x5bd1e995;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  };
  return () => {
    const keys: Keys = { input: { ...EMPTY_INPUT, right: true }, taps: { ...EMPTY_INPUT } };
    if (kind === 'mash') for (const k of ['jump', 'hit', 'shot', 'dash', 'best', 'power', 'invert'] as const) keys.taps[k] = random() < 0.05;
    if (kind === 'mash' && random() < 0.05) keys.input.down = true;
    return keys;
  };
}

export interface Played {
  won: boolean;
  falls: number;
  hurts: number;
  frames: number;
  /** The closest that the titan was, and the mean. */
  gap: number;
  mean: number;
  /** Where each heart was lost: act, place. */
  pains: string[];
  acts: Record<string, number>;
}

function play(w: RunSim, think: (w: RunSim) => Keys, tries: number, limit = 60 * 420): Played {
  const p: Played = { won: false, falls: 0, hurts: 0, frames: 0, gap: 9999, mean: 0, pains: [], acts: {} };
  let near = 0;
  for (; p.frames < limit; p.frames++) {
    const { input, taps } = think(w);
    const before = w.attacks.map((a) => a.kind).join('+');
    w.step(input, taps);
    if (w.phase === 'go') p.acts[w.act] = (p.acts[w.act] ?? 0) + 1;
    for (const e of w.events) {
      if (e !== 'hurt' && e !== 'caught') continue;
      p.hurts++;
      p.pains.push(`${w.act}@${Math.round(w.act === 'run' ? w.runner.x / CELL : w.runner.y / 40)}:${w.events.includes('fall') ? 'pit' : e === 'caught' ? 'caught' : before || w.duel?.move || 'critter'}`);
    }
    if (w.act === 'run' && w.phase === 'go' && w.clock > 120) {
      const gap = w.runner.x - w.titan.x;
      p.gap = Math.min(p.gap, gap);
      p.mean += gap;
      near++;
    }
    if (w.phase === 'won') {
      p.won = true;
      break;
    }
    if (w.phase === 'lost' && w.phaseAt > 5) {
      if (p.falls >= tries || w.endless) break;
      p.falls++;
      w.retry();
    }
  }
  p.mean /= Math.max(1, near);
  return p;
}

/** Plays until the end, going back `tries` times at most. */
export function playBot(w: RunSim, skill: number, seed: number, tries = 0): Played {
  const bot = new Bot(skill, seed);
  return play(w, (s) => bot.think(s), tries);
}

export const playNaive = (w: RunSim, kind: 'right' | 'mash', seed: number, tries = 0): Played => play(w, naive(kind, seed), tries, 60 * 150);

/** What is wrong with a way: holes too wide, or attacks where there is no room to avoid them. */
export function flaws(id: TitanId): string[] {
  const lv = wayOf(id);
  const out: string[] = [];
  const cols = Math.round(lv.length / CELL);
  const mid = (i: number) => (i + 0.5) * CELL;
  const any = Array.from({ length: cols }, (_, i) => lv.solids.some((s) => s.x0 < mid(i) && s.x1 > mid(i)));
  const ground = Array.from({ length: cols }, (_, i) => lv.solids.find((s) => s.kind === 'ground' && s.x0 < mid(i) && s.x1 > mid(i))?.y ?? null);
  let hole = 0;
  // A spring before it throws farther than two jumps
  const thrown = (i: number) => lv.things.some((t) => t.kind === 'spring' && t.x < mid(i) && t.x > mid(i - 12));
  any.forEach((on, i) => {
    hole = on ? 0 : hole + 1;
    if (hole === 8 && !thrown(i)) out.push(`a hole of 8 or more at ${i}`);
  });
  const blocked = (i: number, kinds: string) => lv.things.some((t) => kinds.includes(t.kind) && Math.abs(t.x - mid(i)) < t.w / 2 + CELL / 2);
  for (const m of lv.marks) {
    const at = Math.floor(m.x / CELL);
    const [from, to] = m.kind === 'breath' ? [3, 17] : m.kind === 'low' || m.kind === 'wave' || m.kind === 'high' ? [5, 14] : m.kind === 'rocks' ? [4, 17] : [4, 11];
    for (let i = at; i <= at + to; i++) {
      if (ground[i] === null || ground[i] !== ground[at]) out.push(`${m.kind} at ${at}: the ground changes at ${i}`);
      else if (i >= at + from && blocked(i, m.kind === 'low' || m.kind === 'wave' ? 'beam wall' : 'rock wall beam')) out.push(`${m.kind} at ${at}: something is in the way at ${i}`);
      else continue;
      break;
    }
  }
  return out;
}

// -------------------------------------------------------------------- the table

function main(): void {
  const [only, level] = process.argv.slice(2);
  const cast = [0, 1, 2, 13]; // Kairo, Bram, Vesper and Boldo: from the quickest to the slowest
  const names = ['easy', 'normal', 'hard'];
  const sum = (l: number[]) => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length);
  for (const r of REALMS) {
    const f = flaws(r.id);
    const lv = wayOf(r.id);
    console.log(`${r.name}: ${Math.round(lv.length / CELL)} letters, ${lv.marks.length} attacks, height ${climbOf(r.id).height}${f.length ? `\n  ${f.join('\n  ')}` : ''}`);
  }
  if (only) {
    const w = new RunSim({ titan: only as TitanId, fighter: 0, difficulty: Number(level ?? 1) as 0 | 1 | 2, seed: 5 });
    const p = playBot(w, 0.92, 9, 12);
    console.log(p, w.result());
    return;
  }
  console.log('\ntitan    level    who      wins  goes back  hearts lost   time  sparks  gap min/mean  race/climb/duel');
  for (const r of REALMS) {
    for (const d of [0, 1, 2] as const) {
      for (const [who, skill] of [['good', 0.94], ['sloppy', 0.55]] as const) {
        const all = cast.flatMap((fighter) =>
          Array.from({ length: 6 }, (_, k) => {
            const w = new RunSim({ titan: r.id, fighter, difficulty: d, seed: 11 + k * 7 });
            const p = playBot(w, skill, 101 + k * 13 + fighter, 15);
            return { p, w, s: w.result() };
          })
        );
        const clean = all.filter((a) => a.p.won && a.p.falls === 0).length;
        const lost = all.filter((a) => !a.p.won).length;
        const act = (k: string) => Math.round(sum(all.map((a) => (a.p.acts[k] ?? 0) / 60)));
        console.log(
          `${r.id.padEnd(8)} ${names[d].padEnd(8)} ${who.padEnd(8)} ${String(Math.round((clean / all.length) * 100)).padStart(3)}%  ${sum(all.map((a) => a.p.falls)).toFixed(1).padStart(6)}${lost ? ` (${lost} never)` : ''}  ${sum(all.map((a) => a.p.hurts)).toFixed(1).padStart(9)}  ${String(Math.round(sum(all.map((a) => a.s.time)))).padStart(6)}  ${String(Math.round(sum(all.map((a) => (a.s.sparks / a.s.sparksTotal) * 100)))).padStart(5)}%  ${Math.round(sum(all.map((a) => a.p.gap)))}/${Math.round(sum(all.map((a) => a.p.mean)))}  ${act('run')}/${act('climb')}/${act('duel')}`
        );
      }
      const blind = (['right', 'mash'] as const).map((k) => Array.from({ length: 6 }, (_, i) => playNaive(new RunSim({ titan: r.id, fighter: cast[i % 4], difficulty: d, seed: i + 3 }), k, 31 + i)).filter((p) => p.won).length);
      if (blind.some(Boolean)) console.log(`   !! without looking: ${blind.join(' and ')} of 6 win`);
    }
  }
  for (const r of REALMS) {
    const run = (skill: number) => Array.from({ length: 6 }, (_, i) => {
      const w = new RunSim({ titan: r.id, fighter: cast[i % 4], difficulty: 1, endless: true, seed: 50 + i });
      playBot(w, skill, 70 + i);
      return w.metres;
    });
    console.log(`endless ${r.id.padEnd(8)} good ${run(0.94).join(' ')}   sloppy ${run(0.55).join(' ')}`);
  }
  // How long a step takes
  const w = new RunSim({ titan: 'ocaso', fighter: 0, difficulty: 1, seed: 3 });
  const bot = new Bot(0.95, 4);
  let spent = 0;
  let steps = 0;
  for (; steps < 5000 && w.phase !== 'won'; steps++) {
    const k = bot.think(w);
    const t = performance.now();
    w.step(k.input, k.taps);
    spent += performance.now() - t;
    if (w.phase === 'lost') w.retry();
  }
  console.log(`A step takes ${(spent / steps).toFixed(3)} ms (hearts ${HARDNESS.map((h) => h.hearts).join('/')}, ${FIGHTERS.length} fighters)`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
