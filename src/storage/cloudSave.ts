// ============================================================================
// The copy of the progress in the cloud (Supabase). No accounts: each copy has
// a secret code, and whoever has the code has the game. The server side is in
// `supabase/migrations`. The phone always has the progress too, so without a
// connection nothing changes, and everything is joined the next time.
// ============================================================================

import { readProgress } from '../game/progress';
import type { SaveProgress } from '../game/types';

const URL = 'https://thaizwnbiiyzudqxajtx.supabase.co/rest/v1/rpc/';
/** Made to be public: on its own it only allows calling the two functions below. */
const KEY = 'sb_publishable_D8kr1NzjhjuBkG-4R92rMg_XuI_L5oz';
const PATIENCE_MS = 8000;
export const CODE_LENGTH = 20;

export type Send = (url: string, init: { method: string; headers: Record<string, string>; body: string; signal: AbortSignal }) => Promise<{ ok: boolean; status: number; json: () => Promise<unknown> }>;

/** Why the cloud did not answer what was asked. */
export type Trouble = 'offline' | 'busy' | 'unknown';
export type Answer<T> = { ok: true; value: T } | { ok: false; why: Trouble };

/** A code as it was written by hand, or null if it cannot be one. The letters
 *  that look like a number are never used, so they are read as that number. */
export function readCode(text: string): string | null {
  const code = text
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1');
  return code.length === CODE_LENGTH && !code.includes('U') ? code : null;
}

/** In groups of five, to be read aloud or copied by hand. */
export const showCode = (code: string): string => code.match(/.{1,5}/g)?.join('-') ?? '';

async function call(name: string, body: object, send: Send): Promise<Answer<unknown>> {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), PATIENCE_MS);
  try {
    const r = await send(URL + name, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: stop.signal });
    if (!r.ok) return { ok: false, why: r.status === 429 ? 'busy' : 'offline' };
    return { ok: true, value: await r.json() };
  } catch {
    return { ok: false, why: 'offline' };
  } finally {
    clearTimeout(timer);
  }
}

const byFetch: Send = (url, init) => fetch(url, init);

/** Makes a copy and answers its code. */
export async function newCopy(data: SaveProgress, send: Send = byFetch): Promise<Answer<string>> {
  const r = await call('clash_save_new', { data }, send);
  if (!r.ok) return r;
  const code = typeof r.value === 'string' ? readCode(r.value) : null;
  return code ? { ok: true, value: code } : { ok: false, why: 'offline' };
}

/** Joins the progress of this phone with its copy, and answers the result. */
export async function syncCopy(code: string, data: SaveProgress, send: Send = byFetch): Promise<Answer<SaveProgress>> {
  const r = await call('clash_save_sync', { code, data }, send);
  if (!r.ok) return r;
  if (r.value === null) return { ok: false, why: 'unknown' };
  if (typeof r.value !== 'object') return { ok: false, why: 'offline' };
  return { ok: true, value: readProgress(r.value) };
}
