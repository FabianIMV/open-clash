// ============================================================================
// Persistent save progress & settings via AsyncStorage.
// ============================================================================

import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEFAULT_PROGRESS, mergeProgress, readProgress } from '../game/progress';
import type { GameSettings, SaveProgress } from '../game/types';
import type { Lang } from '../i18n';

const PROGRESS_KEY = '@open_clash_progress_v1';
const SPARE_KEY = '@open_clash_progress_v1_spare';
const SETTINGS_KEY = '@open_clash_settings_v1';

/** The part of AsyncStorage that is used here; the tests bring their own. */
export type Store = Pick<typeof AsyncStorage, 'getItem' | 'setItem'>;

export const DEFAULT_SETTINGS: GameSettings = {
  soundEnabled: true,
  musicEnabled: true,
  hapticsEnabled: true,
  difficulty: 1,
  language: 'en',
};

/** One copy on the phone. Nothing when it was never written, or cannot be understood. */
async function readCopy(store: Store, key: string): Promise<SaveProgress | null> {
  const raw = await store.getItem(key);
  if (!raw) return null;
  try {
    const v: unknown = JSON.parse(raw);
    return v && typeof v === 'object' ? readProgress(v) : null;
  } catch {
    return null;
  }
}

/** The progress and its spare copy joined: one that got damaged costs nothing. */
async function readBoth(store: Store): Promise<SaveProgress> {
  const [main, spare] = [await readCopy(store, PROGRESS_KEY), await readCopy(store, SPARE_KEY)];
  return mergeProgress(main ?? DEFAULT_PROGRESS, spare ?? DEFAULT_PROGRESS);
}

export async function loadProgress(store: Store = AsyncStorage): Promise<SaveProgress> {
  try {
    return await readBoth(store);
  } catch {
    return DEFAULT_PROGRESS;
  }
}

let writing: Promise<unknown> = Promise.resolve();

/** Answers whether it was really saved. It joins what is already there: a save
 *  that could not be read at the start is never overwritten with less. */
export function saveProgress(prog: SaveProgress, store: Store = AsyncStorage): Promise<boolean> {
  const write = async () => {
    try {
      const text = JSON.stringify(mergeProgress(await readBoth(store), prog));
      // One after the other, so that a phone that dies halfway leaves one whole
      await store.setItem(PROGRESS_KEY, text);
      await store.setItem(SPARE_KEY, text);
      return true;
    } catch {
      return false;
    }
  };
  const done = writing.then(write);
  writing = done;
  return done;
}

/** `phoneLanguage` is only asked on the very first start (nothing saved yet). */
export async function loadSettings(phoneLanguage: () => Lang = () => 'en'): Promise<GameSettings> {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS, language: phoneLanguage() };
    const s = JSON.parse(raw) as Partial<GameSettings>;
    return {
      soundEnabled: s.soundEnabled !== false,
      musicEnabled: s.musicEnabled !== false,
      hapticsEnabled: s.hapticsEnabled !== false,
      difficulty: s.difficulty === 0 || s.difficulty === 1 || s.difficulty === 2 ? s.difficulty : 1,
      language: s.language === 'es' ? 'es' : 'en',
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveSettings(settings: GameSettings): Promise<void> {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {}
}
