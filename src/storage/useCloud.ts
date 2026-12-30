// ============================================================================
// Keeps the cloud copy up to date while the game is played. The first copy is
// made on its own as soon as there is something to keep.
// ============================================================================

import { useCallback, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEFAULT_PROGRESS, sameProgress } from '../game/progress';
import type { SaveProgress } from '../game/types';
import { newCopy, readCode, syncCopy, type Trouble } from './cloudSave';

const CLOUD_KEY = '@open_clash_cloud_v1';

/** `off`: not used on this phone. `new`: on, but there is no copy yet. */
export type CloudState = 'off' | 'new' | 'saving' | 'saved' | Trouble;

export interface Cloud {
  state: CloudState;
  code: string | null;
  /** Reads what this phone had, and makes the first sync. */
  begin: () => Promise<void>;
  /** Sends the progress and brings back what other phones did. */
  sync: () => Promise<void>;
  /** Turns it on, or makes a new copy when the old one is gone. */
  create: () => Promise<void>;
  /** Moves this phone to the copy of another one. */
  use: (text: string) => Promise<'joined' | 'incomplete' | Trouble>;
  forget: () => void;
}

/** `current` reads the progress of the game; `join` adds to it what came from the cloud. */
export function useCloud(current: () => SaveProgress, join: (p: SaveProgress) => void): Cloud {
  const [state, setState] = useState<CloudState>('off');
  const [code, setCode] = useState<string | null>(null);
  const mine = useRef<{ code: string | null; off: boolean; ready: boolean }>({ code: null, off: false, ready: false });
  const busy = useRef(false);
  const again = useRef(false);

  const remember = useCallback((next: string | null, off: boolean) => {
    mine.current = { code: next, off, ready: true };
    setCode(next);
    void AsyncStorage.setItem(CLOUD_KEY, JSON.stringify({ code: next, off })).catch(() => {});
  }, []);

  const sync = useCallback(async () => {
    if (!mine.current.ready || mine.current.off) return;
    // One at a time; what changes meanwhile goes in the next one
    if (busy.current) {
      again.current = true;
      return;
    }
    busy.current = true;
    try {
      do {
        again.current = false;
        const used = mine.current.code;
        const data = current();
        if (!used && sameProgress(data, DEFAULT_PROGRESS)) return setState('new');
        setState('saving');
        if (used) {
          const r = await syncCopy(used, data);
          // Turned off, or moved to another code, while it was talking
          if (mine.current.code !== used) continue;
          if (r.ok) join(r.value);
          setState(r.ok ? 'saved' : r.why);
        } else {
          const r = await newCopy(data);
          if (mine.current.off || mine.current.code) continue;
          if (r.ok) remember(r.value, false);
          setState(r.ok ? 'saved' : r.why);
        }
      } while (again.current && !mine.current.off);
    } finally {
      busy.current = false;
    }
  }, [current, join, remember]);

  const begin = useCallback(async () => {
    let saved: { code?: unknown; off?: unknown } = {};
    try {
      saved = (JSON.parse((await AsyncStorage.getItem(CLOUD_KEY)) ?? '{}') as typeof saved | null) ?? {};
    } catch {
      // Damaged: a new copy will be made
    }
    const had = typeof saved.code === 'string' ? readCode(saved.code) : null;
    mine.current = { code: had, off: saved.off === true, ready: true };
    setCode(had);
    await sync();
  }, [sync]);

  const create = useCallback(async () => {
    remember(null, false);
    await sync();
  }, [remember, sync]);

  const use = useCallback(
    async (text: string) => {
      const other = readCode(text);
      if (!other) return 'incomplete' as const;
      const r = await syncCopy(other, current());
      if (!r.ok) return r.why;
      remember(other, false);
      join(r.value);
      setState('saved');
      return 'joined' as const;
    },
    [current, join, remember]
  );

  const forget = useCallback(() => {
    remember(null, true);
    setState('off');
  }, [remember]);

  return { state, code, begin, sync, create, use, forget };
}
