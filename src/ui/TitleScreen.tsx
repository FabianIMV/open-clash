// ============================================================================
// Retro 16-bit Arcade Title Screen overlaid on a live CPU-vs-CPU demo fight.
// ============================================================================

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { tr } from '../i18n';
import type { GameModeId, GameSettings, SaveProgress } from '../game/types';

interface Props {
  progress: SaveProgress;
  settings: GameSettings;
  onSelectMode: (mode: GameModeId) => void;
  onUpdateSettings: (patch: Partial<GameSettings>) => void;
}

const DIFF_LABELS = ['EASY', 'NORMAL', 'HARD'] as const;

export const TitleScreen: React.FC<Props> = ({ progress, settings, onSelectMode, onUpdateSettings }) => {
  const nextDiff = () => onUpdateSettings({ difficulty: ((settings.difficulty + 1) % 3) as 0 | 1 | 2 });

  return (
    <View style={styles.backdrop}>
      <View style={styles.panel}>
        <Text style={styles.logo}>OPEN CLASH</Text>
        <Text style={styles.tagline}>{tr('16-BIT PIXEL ART FIGHTER • 6 WORLDS • RUST ENGINE')}</Text>

        <View style={styles.modesGrid}>
          <Pressable style={[styles.modeBtn, styles.modeArcade]} onPress={() => onSelectMode('arcade')}>
            <Text style={styles.modeTitle}>🏆 {tr('ARCADE')}</Text>
            <Text style={styles.modeSub}>6 {tr('SELECT WORLD').split(' ').pop()}</Text>
          </Pressable>
          <Pressable style={[styles.modeBtn, styles.modeVersus]} onPress={() => onSelectMode('versus')}>
            <Text style={styles.modeTitle}>⚔️ {tr('VERSUS CPU')}</Text>
            <Text style={styles.modeSub}>1V1</Text>
          </Pressable>
          <Pressable style={[styles.modeBtn, styles.modeSurvival]} onPress={() => onSelectMode('survival')}>
            <Text style={styles.modeTitle}>🔥 {tr('SURVIVAL')}</Text>
            <Text style={styles.modeSub}>{tr('BEST STREAK')}: {progress.bestSurvivalStreak}</Text>
          </Pressable>
          <Pressable style={[styles.modeBtn, styles.modeTrain]} onPress={() => onSelectMode('training')}>
            <Text style={styles.modeTitle}>🥋 {tr('TRAINING')}</Text>
            <Text style={styles.modeSub}>COMBO LAB</Text>
          </Pressable>
        </View>

        <View style={styles.settingsRow}>
          <Pressable style={styles.chip} onPress={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}>
            <Text style={styles.chipTxt}>🔊 {tr('SOUND')}: {tr(settings.soundEnabled ? 'ON' : 'OFF')}</Text>
          </Pressable>
          <Pressable style={styles.chip} onPress={() => onUpdateSettings({ musicEnabled: !settings.musicEnabled })}>
            <Text style={styles.chipTxt}>🎵 {tr('MUSIC')}: {tr(settings.musicEnabled ? 'ON' : 'OFF')}</Text>
          </Pressable>
          <Pressable style={styles.chip} onPress={nextDiff}>
            <Text style={styles.chipTxt}>⚡ {tr(DIFF_LABELS[settings.difficulty])}</Text>
          </Pressable>
          <Pressable
            style={styles.chip}
            onPress={() => onUpdateSettings({ language: settings.language === 'en' ? 'es' : 'en' })}
          >
            <Text style={styles.chipTxt}>🌍 {settings.language.toUpperCase()}</Text>
          </Pressable>
        </View>

        <View style={styles.footerRow}>
          <Text style={styles.statTxt}>
            {tr('SCORE')}: {progress.bestArcadeScore} • {tr('WIN STREAK')}: {progress.bestSurvivalStreak}
            {progress.umbraUnlocked ? ' • 👑 UMBRA' : ''}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(6, 8, 22, 0.72)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  panel: {
    width: '92%',
    maxWidth: 660,
    backgroundColor: 'rgba(11, 16, 36, 0.92)',
    borderWidth: 2,
    borderColor: '#facc15',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  logo: {
    color: '#fef08a',
    fontSize: 24,
    fontFamily: 'PressStart2P_400Regular',
    letterSpacing: 2,
  },
  tagline: {
    color: '#38bdf8',
    fontSize: 7.5,
    fontFamily: 'PressStart2P_400Regular',
    marginTop: 6,
    marginBottom: 14,
    textAlign: 'center',
  },
  modesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    width: '100%',
    marginBottom: 14,
  },
  modeBtn: {
    width: '47%',
    borderRadius: 10,
    borderWidth: 2,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  modeArcade: { backgroundColor: '#1e1b4b', borderColor: '#facc15' },
  modeVersus: { backgroundColor: '#172554', borderColor: '#38bdf8' },
  modeSurvival: { backgroundColor: '#450a0a', borderColor: '#f97316' },
  modeTrain: { backgroundColor: '#064e3b', borderColor: '#2dd4bf' },
  modeTitle: {
    color: '#ffffff',
    fontSize: 10.5,
    fontFamily: 'PressStart2P_400Regular',
  },
  modeSub: {
    color: '#cbd5e1',
    fontSize: 7,
    fontFamily: 'PressStart2P_400Regular',
    marginTop: 5,
  },
  settingsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 10,
  },
  chip: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#475569',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  chipTxt: {
    color: '#f8fafc',
    fontSize: 7.5,
    fontFamily: 'PressStart2P_400Regular',
  },
  footerRow: {
    marginTop: 2,
  },
  statTxt: {
    color: '#94a3b8',
    fontSize: 7,
    fontFamily: 'PressStart2P_400Regular',
  },
});
