// ============================================================================
// Rust fighting engine compiled to pure JS (wasm2js) — runs in Expo Go & Node.
// ============================================================================

import * as Engine from './generated/clashEngine';
import { MIX_BASE, partsAt } from '../game/mix';
import { FIGHTERS, type FighterId, type MatchView } from '../game/types';

type Decoder = { decode(input: Uint8Array): string };
const nativeDecoder: Decoder | null = (() => {
  try {
    const TD = (globalThis as { TextDecoder?: new (label?: string) => Decoder }).TextDecoder;
    return TD ? new TD('utf-8') : null;
  } catch {
    return null;
  }
})();

export function decodeUtf8(bytes: Uint8Array): string {
  if (nativeDecoder) return nativeDecoder.decode(bytes);
  let out = '';
  for (let i = 0; i < bytes.length; ) {
    const b = bytes[i++];
    let cp = b;
    if (b >= 0xf0) {
      cp = ((b & 0x07) << 18) | ((bytes[i++] & 0x3f) << 12) | ((bytes[i++] & 0x3f) << 6) | (bytes[i++] & 0x3f);
    } else if (b >= 0xe0) {
      cp = ((b & 0x0f) << 12) | ((bytes[i++] & 0x3f) << 6) | (bytes[i++] & 0x3f);
    } else if (b >= 0xc0) {
      cp = ((b & 0x1f) << 6) | (bytes[i++] & 0x3f);
    }
    out += String.fromCodePoint(cp);
  }
  return out;
}

function readOut(len: number): string {
  return decodeUtf8(new Uint8Array(Engine.memory.buffer, Engine.ce_out_ptr(), len));
}

/** As the input of a player: the engine's CPU plays it. */
export const CPU_INPUT = 0xffffffff;

export const clashEngine = {
  version: (): string => readOut(Engine.ce_version()),
  /** `p1` and `p2`: of the roster, or forged. `rung` (arcade ladder) and `seed` make the CPU grow and never repeat itself. */
  create: (p1: number, p2: number, stage: number, mode: number, difficulty: number, rung = 0, seed = 0): number => {
    const roster = (id: FighterId) => FIGHTERS.findIndex((f) => f.id === id);
    const [a, b] = [p1, p2].map((p) => roster(partsAt(p).body));
    const cfgA = (a & 0xff) | ((b & 0xff) << 8) | ((stage & 0xff) << 16) | ((mode & 0xff) << 24);
    const cfgB = (difficulty & 0xff) | ((rung & 0xff) << 8) | ((seed & 0xffff) << 16);
    const handle = Engine.ce_create(cfgA >>> 0, cfgB >>> 0);
    [p1, p2].forEach((p, side) => {
      if (p < MIX_BASE) return;
      const { head, power } = partsAt(p);
      Engine.ce_forge(handle, ((side << 16) | (roster(power) << 8) | roster(head)) >>> 0);
    });
    return handle;
  },
  destroy: (handle: number): void => {
    Engine.ce_destroy(handle);
  },
  snapshot: (handle: number): MatchView => JSON.parse(readOut(Engine.ce_snapshot(handle))) as MatchView,
  step: (handle: number, p1Bits: number, p2Bits = CPU_INPUT): MatchView =>
    JSON.parse(readOut(Engine.ce_step(handle, p1Bits >>> 0, p2Bits >>> 0))) as MatchView,
  setP1Hp: (handle: number, hp: number): void => {
    Engine.ce_set_hp(handle, hp >>> 0);
  },
  /** Story: the rival is a boss that awakens soon, and the hero starts with the gauge full. */
  setBoss: (handle: number): void => {
    Engine.ce_set_boss(handle);
  },
  /** Story: the rival never leaves its inverse form, and the hero starts every round with the gauge full. */
  setWild: (handle: number): void => {
    Engine.ce_set_wild(handle);
  },
  /** Training: what the rival does (index of DUMMIES). */
  setDummy: (handle: number, dummy: number): void => {
    Engine.ce_set_dummy(handle, dummy >>> 0);
  },
};
