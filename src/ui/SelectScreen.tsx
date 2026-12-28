// ============================================================================
// Fighter, Opponent, and World/Stage Selection Screen.
// ============================================================================

import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { tr } from '../i18n';
import { FIGHTERS, STAGES, type GameModeId, type SaveProgress } from '../game/types';

interface Props {
  mode: GameModeId;
  progress: SaveProgress;
  onBack: () => void;
  onStartMatch: (p1: number, p2: number, stage: number) => void;
}

export const SelectScreen: React.FC<Props> = ({ mode, progress, onBack, onStartMatch }) => {
  const [p1, setP1] = useState(0);
  const [p2, setP2] = useState(1);
  const [stage, setStage] = useState(0);

  const f1 = FIGHTERS[p1];
  const needsOpp = mode === 'versus' || mode === 'training';
  const umbraLocked = !progress.umbraUnlocked && mode !== 'training';

  const handleStart = () => {
    const opp = needsOpp ? p2 : (p1 + 1) % 5;
    const st = needsOpp ? stage : FIGHTERS[opp].homeStage;
    onStartMatch(p1, opp, st);
  };

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backTxt}>◀ {tr('BACK')}</Text>
        </Pressable>
        <Text style={styles.title}>{tr('SELECT FIGHTER')} • {tr(mode === 'versus' ? 'VERSUS CPU' : mode.toUpperCase())}</Text>
        <Pressable style={styles.startBtn} onPress={handleStart}>
          <Text style={styles.startTxt}>{tr('START')} ▶</Text>
        </Pressable>
      </View>

      <View style={styles.body}>
        {/* Roster Grid */}
        <View style={styles.rosterCol}>
          <View style={styles.grid}>
            {FIGHTERS.map((f) => {
              const locked = f.boss && umbraLocked;
              const selected = p1 === f.index;
              return (
                <Pressable
                  key={f.id}
                  style={[
                    styles.card,
                    { borderColor: selected ? f.accent : '#334155', backgroundColor: selected ? '#1e293b' : '#0f172a' },
                    locked && styles.cardLocked,
                  ]}
                  onPress={() => {
                    if (!locked) setP1(f.index);
                  }}
                >
                  <View style={[styles.swatch, { backgroundColor: f.accent }]} />
                  <Text style={styles.cardName}>{locked ? '🔒 UMBRA' : f.name}</Text>
                  <Text style={styles.cardSub}>{tr(f.title)}</Text>
                </Pressable>
              );
            })}
          </View>

          {needsOpp && (
            <View style={styles.extraRow}>
              <Pressable style={styles.pickerChip} onPress={() => setP2((p2 + 1) % FIGHTERS.length)}>
                <Text style={styles.pickerLabel}>{tr('SELECT OPPONENT')}:</Text>
                <Text style={[styles.pickerVal, { color: FIGHTERS[p2].accent }]}>{FIGHTERS[p2].name}</Text>
              </Pressable>
              <Pressable style={styles.pickerChip} onPress={() => setStage((stage + 1) % STAGES.length)}>
                <Text style={styles.pickerLabel}>{tr('SELECT WORLD')}:</Text>
                <Text style={[styles.pickerVal, { color: STAGES[stage].accent }]}>{STAGES[stage].code} {tr(STAGES[stage].name)}</Text>
              </Pressable>
            </View>
          )}
        </View>

        {/* Selected Fighter Details */}
        <View style={[styles.detailBox, { borderColor: f1.accent }]}>
          <Text style={[styles.detailName, { color: f1.accent }]}>{f1.name}</Text>
          <Text style={styles.detailTitle}>{tr(f1.title)} • {tr(f1.style)}</Text>
          <View style={styles.statLine}>
            <Text style={styles.statKey}>PWR</Text>
            <Text style={styles.statBars}>{'█'.repeat(f1.power)}{'░'.repeat(5 - f1.power)}</Text>
          </View>
          <View style={styles.statLine}>
            <Text style={styles.statKey}>SPD</Text>
            <Text style={styles.statBars}>{'█'.repeat(f1.speed)}{'░'.repeat(5 - f1.speed)}</Text>
          </View>
          <View style={styles.statLine}>
            <Text style={styles.statKey}>RCH</Text>
            <Text style={styles.statBars}>{'█'.repeat(f1.reach)}{'░'.repeat(5 - f1.reach)}</Text>
          </View>
          <View style={styles.moveBox}>
            <Text style={styles.moveLabel}>X {tr('SPECIAL')}: {tr(f1.specialName)}</Text>
            <Text style={styles.moveLabel}>★ {tr('SUPER')}: {tr(f1.superName)}</Text>
          </View>
          {umbraLocked && <Text style={styles.unlockHint}>🔒 {tr('LOCKED — BEAT ARCADE')}</Text>}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(7, 10, 24, 0.94)',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  backBtn: {
    backgroundColor: '#1e293b',
    borderWidth: 1.5,
    borderColor: '#64748b',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  backTxt: {
    color: '#e2e8f0',
    fontSize: 8.5,
    fontFamily: 'PressStart2P_400Regular',
  },
  title: {
    color: '#fef08a',
    fontSize: 11,
    fontFamily: 'PressStart2P_400Regular',
  },
  startBtn: {
    backgroundColor: '#eab308',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  startTxt: {
    color: '#0f172a',
    fontSize: 9,
    fontFamily: 'PressStart2P_400Regular',
  },
  body: {
    flex: 1,
    flexDirection: 'row',
    gap: 14,
  },
  rosterCol: {
    flex: 1.5,
    justifyContent: 'space-between',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  card: {
    width: '31%',
    borderWidth: 2,
    borderRadius: 10,
    padding: 9,
  },
  cardLocked: {
    opacity: 0.48,
  },
  swatch: {
    width: '100%',
    height: 6,
    borderRadius: 3,
    marginBottom: 6,
  },
  cardName: {
    color: '#ffffff',
    fontSize: 8.5,
    fontFamily: 'PressStart2P_400Regular',
  },
  cardSub: {
    color: '#94a3b8',
    fontSize: 6.5,
    fontFamily: 'PressStart2P_400Regular',
    marginTop: 4,
  },
  extraRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  pickerChip: {
    flex: 1,
    backgroundColor: '#111827',
    borderWidth: 1.5,
    borderColor: '#475569',
    borderRadius: 8,
    padding: 8,
  },
  pickerLabel: {
    color: '#94a3b8',
    fontSize: 6.5,
    fontFamily: 'PressStart2P_400Regular',
  },
  pickerVal: {
    fontSize: 8,
    fontFamily: 'PressStart2P_400Regular',
    marginTop: 4,
  },
  detailBox: {
    flex: 1,
    backgroundColor: '#0f172a',
    borderWidth: 2,
    borderRadius: 12,
    padding: 14,
    justifyContent: 'space-between',
  },
  detailName: {
    fontSize: 16,
    fontFamily: 'PressStart2P_400Regular',
  },
  detailTitle: {
    color: '#cbd5e1',
    fontSize: 7.5,
    fontFamily: 'PressStart2P_400Regular',
    marginBottom: 8,
  },
  statLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 2,
  },
  statKey: {
    color: '#94a3b8',
    fontSize: 8,
    fontFamily: 'PressStart2P_400Regular',
  },
  statBars: {
    color: '#facc15',
    fontSize: 9,
    fontFamily: 'PressStart2P_400Regular',
  },
  moveBox: {
    marginTop: 10,
    backgroundColor: '#1e293b',
    borderRadius: 8,
    padding: 8,
    gap: 6,
  },
  moveLabel: {
    color: '#f8fafc',
    fontSize: 7,
    fontFamily: 'PressStart2P_400Regular',
  },
  unlockHint: {
    color: '#fb7185',
    fontSize: 6.5,
    fontFamily: 'PressStart2P_400Regular',
    marginTop: 6,
  },
});
