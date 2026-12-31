// ============================================================================
// Title screen over a live CPU match.
// ============================================================================

import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { type EdgeInsets } from 'react-native-safe-area-context';
import { tr } from '../i18n';
import { ALL_CHAPTERS, ARCS, wonOf } from '../game/story';
import { fallen, REALMS } from '../game/titans/realms';
import type { GameModeId, GameSettings, SaveProgress } from '../game/types';
import type { Cloud } from '../storage/useCloud';
import { CloudPanel } from './CloudPanel';
import { Btn, C, Chip, styles as kit, Txt } from './kit';
import { MoveList } from './MoveList';

interface Props {
  progress: SaveProgress;
  cloud: Cloud;
  settings: GameSettings;
  insets: EdgeInsets;
  width: number;
  height: number;
  onSelectMode: (mode: GameModeId) => void;
  onUpdateSettings: (patch: Partial<GameSettings>) => void;
  onForge: () => void;
  onTitans: () => void;
}

/** The demo match leaves this part of the screen to the buttons. */
export const TITLE_STRIP_H = 136;

const DIFFICULTIES = ['EASY', 'NORMAL', 'HARD'] as const;

const MODES: Array<{ id: GameModeId; name: string; sub: string; color: string; edge: string }> = [
  { id: 'story', name: 'STORY', sub: 'Seven stories', color: '#4a3aa8', edge: '#c4b0ff' },
  { id: 'arcade', name: 'ARCADE', sub: 'Five rivals and a boss', color: '#c4431f', edge: '#ffb347' },
  { id: 'versus', name: 'VERSUS CPU', sub: 'Pick rival and world', color: '#1f6fc4', edge: '#8fd0ff' },
  { id: 'survival', name: 'SURVIVAL', sub: 'One life, no rest', color: '#8a2468', edge: '#ff8fc4' },
  { id: 'training', name: 'TRAINING', sub: 'Practice every move', color: '#1f7f56', edge: '#8ff0b8' },
];

export const TitleScreen: React.FC<Props> = ({ progress, cloud, settings, insets, width, height, onSelectMode, onUpdateSettings, onForge, onTitans }) => {
  const [help, setHelp] = useState(false);
  const [clouds, setClouds] = useState(false);
  const chapters = ARCS.reduce((n, a) => n + wonOf(a.id, progress), 0);
  const onOff = (v: boolean) => tr(v ? 'ON' : 'OFF');
  const side = Math.max(insets.left, insets.right, 14);
  // The longest name has to fit in its button
  const name = Math.min(10, ((width - side * 2 - 8 * 4) / 5 - 20) / 13.2);
  const logo = Math.min(40, height * 0.1);

  return (
    <View style={[kit.cover, { paddingHorizontal: side, paddingBottom: Math.max(insets.bottom, 10), paddingTop: Math.max(insets.top, height * 0.07) }, styles.root]}>
      <View style={styles.logo} pointerEvents="box-none">
        <Txt size={logo} color={C.gold} style={styles.logoText}>
          OPEN CLASH
        </Txt>
        <View style={styles.under} pointerEvents="box-none">
          <View style={styles.sub}>
            <Txt size={8} color={C.cream}>
              {tr('18 fighters, and those you forge')}
            </Txt>
          </View>
          <Btn label={`+ ${tr('FORGE A FIGHTER')}`} color={C.gold} dark size={8} style={styles.forge} onPress={onForge} />
        </View>
      </View>

      <View>
        <Pressable accessibilityRole="button" accessibilityLabel={tr('WORLD OF THE TITANS')} onPress={onTitans} style={({ pressed }) => [styles.mode, styles.titans, pressed && kit.btnDown]}>
          <Txt size={12} color={C.gold} lines={1}>
            {tr('WORLD OF THE TITANS')}
          </Txt>
          <Txt size={7} color={C.cream} lines={1}>
            {`${tr('Run, climb and bring them down')}  ${fallen(progress)}/${REALMS.length}`}
          </Txt>
        </Pressable>
        <View style={styles.modes}>
          {MODES.map((m) => (
            <Pressable
              key={m.id}
              accessibilityRole="button"
              accessibilityLabel={tr(m.name)}
              onPress={() => onSelectMode(m.id)}
              style={({ pressed }) => [styles.mode, { backgroundColor: m.color, borderTopColor: m.edge }, pressed && kit.btnDown]}
            >
              <Txt size={name} lines={1}>
                {tr(m.name)}
              </Txt>
              <Txt size={7} color="rgba(255,255,255,0.82)" style={{ marginTop: 5 }}>
                {tr(m.sub)}
              </Txt>
              <Txt size={7} color={C.cream} style={{ marginTop: 6 }}>
                {m.id === 'story' && chapters > 0
                  ? `${chapters}/${ALL_CHAPTERS}`
                  : m.id === 'arcade' && progress.bestArcadeScore > 0
                  ? `${tr('BEST')}: ${progress.bestArcadeScore}`
                  : m.id === 'survival' && progress.bestSurvivalStreak > 0
                    ? `${tr('BEST STREAK')}: ${progress.bestSurvivalStreak}`
                    : m.id === 'versus' && progress.bestCombo > 1
                      ? `${tr('BEST COMBO')}: ${progress.bestCombo}`
                      : ' '}
              </Txt>
            </Pressable>
          ))}
        </View>
        <View style={styles.chips}>
          <Chip label={tr('HOW TO PLAY')} onPress={() => setHelp(true)} />
          <Chip label="CPU" value={tr(DIFFICULTIES[settings.difficulty])} onPress={() => onUpdateSettings({ difficulty: ((settings.difficulty + 1) % 3) as 0 | 1 | 2 })} />
          <Chip label={tr('MUSIC')} value={onOff(settings.musicEnabled)} on={settings.musicEnabled} onPress={() => onUpdateSettings({ musicEnabled: !settings.musicEnabled })} />
          <Chip label={tr('SOUND')} value={onOff(settings.soundEnabled)} on={settings.soundEnabled} onPress={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })} />
          <Chip label={tr('VIBRATION')} value={onOff(settings.hapticsEnabled)} on={settings.hapticsEnabled} onPress={() => onUpdateSettings({ hapticsEnabled: !settings.hapticsEnabled })} />
          <Chip label={tr('CLOUD')} value={cloud.state === 'saved' || cloud.state === 'saving' ? '✔' : cloud.state === 'off' ? tr('OFF') : '...'} on={cloud.state === 'saved'} onPress={() => setClouds(true)} />
          <Chip label={settings.language === 'es' ? 'ESPAÑOL' : 'ENGLISH'} onPress={() => onUpdateSettings({ language: settings.language === 'en' ? 'es' : 'en' })} />
        </View>
      </View>

      {clouds && <CloudPanel cloud={cloud} onClose={() => setClouds(false)} />}

      {help && (
        <View style={[kit.cover, styles.help]}>
          <View style={[kit.panel, styles.helpBox]}>
            <Txt size={11} color={C.gold} style={{ textAlign: 'center', marginBottom: 12 }}>
              {tr('HOW TO PLAY')}
            </Txt>
            <MoveList height={height - 170} />
            <Txt size={7} color={C.soft} style={{ marginVertical: 8 }}>
              {tr('Hold ◀ or ▶ and press B near a rival to throw. Press B to escape one.')}
            </Txt>
            <Btn label={tr('BACK')} onPress={() => setHelp(false)} />
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  root: { justifyContent: 'space-between' },
  logo: { alignItems: 'center' },
  logoText: { textShadowColor: '#a11d1d', textShadowOffset: { width: 4, height: 5 }, textShadowRadius: 0.1, letterSpacing: 2 },
  sub: { backgroundColor: C.panel, borderRadius: 4, paddingHorizontal: 10, paddingVertical: 6 },
  under: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 7 },
  modes: { flexDirection: 'row', gap: 8 },
  mode: {
    flex: 1,
    borderRadius: 7,
    borderWidth: 2,
    borderTopWidth: 4,
    borderBottomWidth: 6,
    borderColor: C.ink,
    paddingHorizontal: 8,
    paddingVertical: 11,
  },
  forge: { paddingVertical: 6, borderBottomWidth: 4 },
  /** Over the others, and as wide as three of them. */
  titans: { flex: 0, flexDirection: 'row', alignSelf: 'center', alignItems: 'center', gap: 16, paddingHorizontal: 16, paddingVertical: 8, marginBottom: 8, backgroundColor: '#0f5a4c', borderTopColor: '#6ff0c8' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 11 },
  help: { backgroundColor: 'rgba(6, 6, 20, 0.7)', alignItems: 'center', justifyContent: 'center' },
  helpBox: { width: '88%', maxWidth: 680, padding: 16 },
});
