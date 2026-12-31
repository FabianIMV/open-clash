// ============================================================================
// Fighter, rival and world selection. The canvas behind shows the choice live,
// so this only draws the panels, the tabs and the strip of tiles.
// ============================================================================

import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { type EdgeInsets } from 'react-native-safe-area-context';
import { tr } from '../i18n';
import { fusionsOf } from '../game/fusions';
import { GIANTS } from '../game/giants';
import { fighterAt, isMix, MIX_BASE, PARTS, partsOf, shelfOf } from '../game/mix';
import { BOSS_HINTS, fighterIndex, isUnlocked } from '../game/story';
import { FIGHTERS, STAGES, type AnyId, type FighterMeta, type GameModeId, type SaveProgress } from '../game/types';
import { Btn, C, Face, styles as kit, TurnedZ, Txt } from './kit';

export interface Picks {
  p1: number;
  p2: number;
  stage: number;
}

interface Props {
  mode: GameModeId;
  progress: SaveProgress;
  insets: EdgeInsets;
  width: number;
  picks: Picks;
  onPick: (p: Picks, changed: 'p1' | 'p2' | 'stage') => void;
  onBack: () => void;
  onStart: () => void;
  /** To the workshop, to forge the fighter of a side. */
  onForge: (slot: 'p1' | 'p2') => void;
  /** The tab that is open to begin with. */
  first?: Slot;
}

/** Height of the strip of tiles: the canvas leaves this part free. */
export const STRIP_H = 104;
const GAP = 5;
/** Smaller faces are hard to tell apart, and to touch. */
const MIN_TILE = 46;
/** Room for the name of a giant, that has to fit in a line. */
const GIANT_W = 148;

type Slot = 'p1' | 'p2' | 'stage';

const Stat: React.FC<{ name: string; value: number; color: string }> = ({ name, value, color }) => (
  <View style={styles.stat}>
    <Txt size={6.5} color={C.soft} style={{ width: 72 }}>
      {tr(name)}
    </Txt>
    {[1, 2, 3, 4, 5].map((i) => (
      <View key={i} style={[styles.pip, { backgroundColor: i <= value ? color : '#2b2f55' }]} />
    ))}
  </View>
);

/** Who a forged fighter is made of. */
export const madeOf = (id: AnyId): string => PARTS.map((p) => fighterAt(fighterIndex(partsOf(id)[p])).name).join(' + ');

/** Why a fighter cannot be used yet: what is missing for it, or for the first of its parts that is locked. */
export function hintOf(f: FighterMeta, progress: SaveProgress): string {
  const { head, body, power } = partsOf(f.id);
  const no = [head, body, power].find((id) => !isUnlocked(fighterAt(fighterIndex(id)), progress));
  return (no && BOSS_HINTS[no]) ?? '';
}

export const Info: React.FC<{ f: FighterMeta; wins?: number }> = ({ f, wins = 0 }) => (
  <View style={[kit.panel, styles.info]} pointerEvents="none">
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <Txt size={14} color={f.accent}>
        {f.name}
      </Txt>
      {wins > 0 && !isMix(f.id) && <Txt size={6.5} color={C.gold}>{`${tr('WINS')}: ${wins}`}</Txt>}
    </View>
    <Txt size={7} style={{ marginBottom: 4 }}>
      {isMix(f.id) ? madeOf(f.id) : tr(f.title)}
    </Txt>
    <Stat name="POWER" value={f.power} color="#ff7a5c" />
    <Stat name="SPEED" value={f.speed} color={C.blue} />
    <Stat name="REACH" value={f.reach} color={C.green} />
    <View style={{ height: 5 }} />
    <Txt size={6.5} color="#d9bcff">{`X   ${tr(f.specialName)}`}</Txt>
    <Txt size={6.5} color="#d9bcff">{`▼X  ${tr(f.skillName)}`}</Txt>
    <Txt size={6.5} color="#d9bcff">{`▲▼X ${tr(f.airName)}`}</Txt>
    <Txt size={6.5} color={C.gold}>{`★   ${tr(f.superName)}`}</Txt>
    <Txt size={6.5} color={C.pink}>{`Z   ${tr(f.powerName)}`}</Txt>
    <View style={styles.inverse}>
      <TurnedZ size={6.5} />
      <Txt size={6.5} color={C.inverse} style={{ flex: 1 }}>
        {tr(f.inverseName)}
      </Txt>
    </View>
    <View style={styles.fusion}>
      <Txt size={6.5} color={C.giant}>G</Txt>
      <Txt size={Math.min(5.8, GIANT_W / tr(GIANTS[partsOf(f.id).power].name).length)} lines={1} color={C.giant} style={{ flex: 1, marginLeft: 6.5 * 3 }}>
        {tr(GIANTS[partsOf(f.id).power].name)}
      </Txt>
    </View>
    {fusionsOf(f.id).map((m, i) => (
      <View key={m.name} style={styles.fusion}>
        {i === 0 ? <TurnedZ size={6.5} /> : <Txt size={6.5} color={C.pink}>Z</Txt>}
        {i === 0 ? <Txt size={6.5} color={C.pink}>Z</Txt> : <TurnedZ size={6.5} />}
        <Txt size={5.8} color={C.cream} style={styles.fusionName}>
          {tr(m.name)}
        </Txt>
      </View>
    ))}
  </View>
);

export const SelectScreen: React.FC<Props> = ({ mode, progress, insets, width, picks, onPick, onBack, onStart, onForge, first = 'p1' }) => {
  const [slot, setSlot] = useState<Slot>(first);
  const pickRival = mode === 'versus' || mode === 'training';
  const locked = (f: FighterMeta) => !isUnlocked(f, progress) && mode !== 'training';
  const [hint, setHint] = useState('');
  const side = Math.max(insets.left, insets.right, 12);
  const tile = Math.max(MIN_TILE, Math.min(58, (width - side * 2 - FIGHTERS.length * GAP) / (FIGHTERS.length + 1) - 6));
  // The chosen one always starts in sight
  const list = useRef<ScrollViewInstance>(null);
  const chosen = slot === 'stage' ? 0 : picks[slot];
  // First the forged ones: those on the shelf, and one that is in use without being kept
  const forged = [...new Set([...shelfOf(progress), chosen].filter((i): i is number => i !== null && i >= MIX_BASE))].map(fighterAt);
  const roster: FighterMeta[] = [...forged, ...FIGHTERS];
  const place = roster.findIndex((f) => f.index === chosen);
  useEffect(() => {
    if (slot !== 'stage') list.current?.scrollTo({ x: Math.max(0, (place - 4) * (tile + 6 + GAP)), animated: true });
  }, [slot, place, tile]);

  const choose = (i: number) => {
    if (slot === 'stage') return onPick({ ...picks, stage: i }, 'stage');
    if (slot === 'p1' && locked(fighterAt(i))) return setHint(hintOf(fighterAt(i), progress));
    setHint('');
    onPick({ ...picks, [slot]: i }, slot);
  };
  const random = () => {
    const open = FIGHTERS.filter((f) => slot !== 'p1' || !locked(f));
    choose(slot === 'stage' ? Math.floor(Math.random() * STAGES.length) : open[Math.floor(Math.random() * open.length)].index);
  };

  const tabs: Array<[Slot, string, string]> = pickRival
    ? [
        ['p1', 'YOU', fighterAt(picks.p1).name],
        ['p2', 'RIVAL', fighterAt(picks.p2).name],
        ['stage', 'WORLD', tr(STAGES[picks.stage].name)],
      ]
    : [];

  return (
    <View style={[kit.cover, { paddingHorizontal: side, paddingTop: Math.max(insets.top, 10) }]}>
      <View style={styles.header}>
        <Btn label={`◀ ${tr('BACK')}`} onPress={onBack} />
        <View style={[kit.panel, styles.title]}>
          <Txt size={9} color={C.cream}>
            {tr(mode === 'versus' ? 'VERSUS CPU' : mode.toUpperCase())}
          </Txt>
        </View>
        <Btn label={`${tr('START')} ▶`} color={C.gold} dark size={11} onPress={onStart} />
      </View>

      <View style={styles.middle} pointerEvents="none">
        <Info f={fighterAt(picks.p1)} wins={progress.fighterWins[fighterAt(picks.p1).id]} />
        {pickRival && <Info f={fighterAt(picks.p2)} />}
      </View>

      <View style={[styles.strip, { height: STRIP_H + insets.bottom * 0.5, left: 0, right: 0, paddingHorizontal: side }]}>
        <View style={styles.tabs}>
          {pickRival ? (
            tabs.map(([id, name, value]) => (
              <Pressable key={id} accessibilityRole="tab" accessibilityLabel={`${tr(name)}: ${value}`} onPress={() => setSlot(id)} hitSlop={4} style={[styles.tab, slot === id && styles.tabOn]}>
                <Txt size={7} color={slot === id ? C.ink : C.soft}>
                  {tr(name)}
                </Txt>
                <Txt size={7} color={slot === id ? '#7a2a10' : C.text}>
                  {value}
                </Txt>
              </Pressable>
            ))
          ) : (
            <Txt size={8} color={hint ? C.red : C.cream}>
              {hint ? tr(hint) : tr('SELECT FIGHTER')}
            </Txt>
          )}
        </View>
        {pickRival && hint !== '' && (
          <Txt size={7} color={C.red} style={{ textAlign: 'center' }}>
            {tr(hint)}
          </Txt>
        )}
        {slot === 'stage' ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tiles}>
            {STAGES.map((s) => (
              <Pressable
                key={s.id}
                accessibilityRole="button"
                accessibilityLabel={tr(s.name)}
                onPress={() => choose(s.index)}
                style={[styles.world, { borderColor: picks.stage === s.index ? C.gold : C.ink, backgroundColor: s.accent }]}
              >
                <Txt size={7} color={C.ink}>
                  {s.code}
                </Txt>
                <Txt size={7} color={C.ink}>
                  {tr(s.name)}
                </Txt>
              </Pressable>
            ))}
          </ScrollView>
        ) : (
          <ScrollView ref={list} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.tiles, { paddingTop: 4 }]}>
            <Pressable accessibilityRole="button" accessibilityLabel={tr('FORGE A FIGHTER')} onPress={() => onForge(slot)} style={[styles.tile, styles.extra, { borderColor: C.gold, width: tile + 6, height: tile + 6 }]}>
              <Txt size={18} color={C.gold}>
                +
              </Txt>
              <Txt size={5.5} color={C.cream}>
                {tr('FORGE')}
              </Txt>
            </Pressable>
            {roster.map((f) => {
              const no = slot === 'p1' && locked(f);
              const mine = picks[slot] === f.index;
              return (
                <Pressable
                  key={f.id}
                  accessibilityRole="button"
                  accessibilityLabel={no ? `${f.name}, ${tr('LOCKED')}` : f.name}
                  onPress={() => choose(f.index)}
                  style={[styles.tile, { borderColor: mine ? C.gold : C.ink }, mine && styles.tileOn]}
                >
                  <Face id={f.id} size={tile} dim={no} />
                  {no && (
                    <View style={[kit.cover, styles.lock]} pointerEvents="none">
                      <Txt size={14}>🔒</Txt>
                    </View>
                  )}
                </Pressable>
              );
            })}
            <Pressable accessibilityRole="button" accessibilityLabel={tr('RANDOM')} onPress={random} style={[styles.tile, styles.extra, { borderColor: C.ink, width: tile + 6, height: tile + 6 }]}>
              <Txt size={20} color={C.gold}>
                ?
              </Txt>
            </Pressable>
          </ScrollView>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { paddingHorizontal: 16, paddingVertical: 7 },
  middle: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  info: { width: 202, padding: 11 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 3, marginBottom: 3 },
  /** The name starts under the ones above: three letters after the Z. */
  inverse: { flexDirection: 'row', gap: 6.5 * 3 },
  /** Two letters before the name, that starts where the others do. The longest one fits in a line. */
  fusion: { flexDirection: 'row', alignItems: 'center' },
  fusionName: { flex: 1, marginLeft: 6.5 * 2 },
  pip: { width: 17, height: 7, borderWidth: 1, borderColor: C.ink },
  strip: { position: 'absolute', bottom: 0, backgroundColor: '#12132e', borderTopWidth: 3, borderTopColor: C.gold, paddingTop: 6 },
  tabs: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, height: 22, marginBottom: 5 },
  tab: { flexDirection: 'row', gap: 7, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 4, borderWidth: 2, borderColor: C.ink, backgroundColor: '#262a55' },
  tabOn: { backgroundColor: C.gold },
  tiles: { flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-start', gap: GAP, flexGrow: 1 },
  tile: { borderWidth: 3, borderRadius: 4, overflow: 'hidden', backgroundColor: C.ink },
  extra: { backgroundColor: '#2c3270', alignItems: 'center', justifyContent: 'center' },
  tileOn: { transform: [{ translateY: -4 }] },
  lock: { alignItems: 'center', justifyContent: 'center' },
  world: { borderWidth: 3, borderRadius: 5, paddingHorizontal: 11, paddingVertical: 9, justifyContent: 'center', gap: 3, height: 52 },
});
