// ============================================================================
// Persistent save progress & settings via AsyncStorage.
// ============================================================================

import AsyncStorage from '@react-native-async-storage/async-storage';
import type { GameSettings, SaveProgress } from '../game/types';
import type { Lang } from '../i18n';

const PROGRESS_KEY = '@open_clash_progress_v1';
const SETTINGS_KEY = '@open_clash_settings_v1';

export const DEFAULT_PROGRESS: SaveProgress = {
  arcadeClears: {},
  bestArcadeScore: 0,
  bestSurvivalStreak: 0,
  totalWins: 0,
  umbraUnlocked: false,
  storyChapter: 0,
};

export const DEFAULT_SETTINGS: GameSettings = {
  soundEnabled: true,
  musicEnabled: true,
  hapticsEnabled: true,
  difficulty: 1,
  language: 'en',
};

export async function loadProgress(): Promise<SaveProgress> {
  try {
    const raw = await AsyncStorage.getItem(PROGRESS_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const p = JSON.parse(raw) as Partial<SaveProgress>;
    return {
      arcadeClears: p.arcadeClears && typeof p.arcadeClears === 'object' ? p.arcadeClears : {},
      bestArcadeScore: typeof p.bestArcadeScore === 'number' ? p.bestArcadeScore : 0,
      bestSurvivalStreak: typeof p.bestSurvivalStreak === 'number' ? p.bestSurvivalStreak : 0,
      totalWins: typeof p.totalWins === 'number' ? p.totalWins : 0,
      umbraUnlocked: Boolean(p.umbraUnlocked),
      storyChapter: typeof p.storyChapter === 'number' && p.storyChapter > 0 ? Math.floor(p.storyChapter) : 0,
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

/** Answers whether it was really saved. */
export async function saveProgress(prog: SaveProgress): Promise<boolean> {
  try {
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(prog));
    return true;
  } catch {
    return false;
  }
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
