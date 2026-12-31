// ============================================================================
// The map of the titans: five steps of one road. The land of the chosen one is
// alive in the canvas behind, on the left; here are its story, the ways in and
// the strip of titans, or of the fighters that can run.
// ============================================================================

import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { Canvas, FilterMode, Group, Image, MipmapMode } from '@shopify/react-native-skia';
import { type EdgeInsets } from 'react-native-safe-area-context';
import { fighterAt, MIX_BASE, shelfOf } from '../game/mix';
import { isUnlocked } from '../game/story';
import { getHead } from '../game/titans/draw';
import { fallen, isOpen, REALMS, starsOf } from '../game/titans/realms';
import type { TitanId } from '../game/titans/types';
import { FIGHTERS, type SaveProgress } from '../game/types';
import { tr } from '../i18n';
import { Btn, C, Face, styles as kit, Txt } from './kit';
import { hintOf, STRIP_H } from './SelectScreen';

interface Props {
  titan: TitanId;
  fighter: number;
  progress: SaveProgress;
  insets: EdgeInsets;
  width: number;
  onTitan: (id: TitanId) => void;
  onFighter: (i: number) => void;
  onRun: (endless: boolean) => void;
  onBack: () => void;
}

const GAP = 5;
const HEAD = 48;

export const Stars: React.FC<{ n: number; size?: number }> = ({ n, size = 9 }) => (
  <View style={{ flexDirection: 'row', gap: 2 }} accessibilityLabel={`${n}/3`}>
    {[1, 2, 3].map((i) => (
      <Txt key={i} size={size} color={i <= n ? C.gold : '#3c4274'}>
        ★
      </Txt>
    ))}
  </View>
);

/** The five heads on their road. One canvas for all, and a shadow for those that wait. */
const Heads: React.FC<{ tile: number; open: boolean[]; at: number }> = React.memo(({ tile, open, at }) => {
  const w = REALMS.length * (tile + GAP);
  return (
    <View pointerEvents="none" style={styles.heads}>
      <Canvas style={{ width: w, height: 62 }}>
        {REALMS.map((r, i) => {
          const head = getHead(r.id);
          const k = HEAD / Math.max(head.w, head.h);
          const [hw, hh] = [head.w * k, head.h * k];
          return (
            <Group key={r.id} opacity={open[i] ? 1 : 0.28}>
              <Image image={head.image} x={i * (tile + GAP) + 6 + (HEAD - hw) / 2} y={(i === at ? 1 : 5) + (HEAD - hh) / 2} width={hw} height={hh} fit="fill" sampling={{ filter: FilterMode.Linear, mipmap: MipmapMode.Linear }} />
            </Group>
          );
        })}
      </Canvas>
    </View>
  );
});

export const TitanMap: React.FC<Props> = ({ titan, fighter, progress, insets, width, onTitan, onFighter, onRun, onBack }) => {
  const [who, setWho] = useState(false);
  const [hint, setHint] = useState('');
  const side = Math.max(insets.left, insets.right, 12);
  const at = REALMS.findIndex((r) => r.id === titan);
  const realm = REALMS[at];
  const stars = starsOf(titan, progress);
  const far = progress.titanRuns[titan] ?? 0;
  const open = REALMS.map((_, i) => isOpen(i, progress));
  const tile = Math.max(104, Math.min(150, (width - side * 2) / REALMS.length - GAP));
  const list = useRef<ScrollViewInstance>(null);
  const face = Math.max(46, Math.min(56, (width - side * 2 - FIGHTERS.length * GAP) / FIGHTERS.length - 6));
  // The forged ones go first, as when choosing for a match
  const forged = [...new Set([...shelfOf(progress), fighter].filter((i): i is number => i !== null && i >= MIX_BASE))].map(fighterAt);
  const roster = [...forged, ...FIGHTERS];
  const place = roster.findIndex((f) => f.index === fighter);
  // The chosen one always starts in sight
  useEffect(() => {
    list.current?.scrollTo({ x: Math.max(0, who ? (place - 5) * (face + 6 + GAP) : (at - 2) * (tile + GAP)), animated: false });
  }, [who, place, face, at, tile]);

  const tab = (runner: boolean, name: string, value: string) => (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={`${name}: ${value}`}
      onPress={() => {
        setHint('');
        setWho(runner);
      }}
      hitSlop={{ top: 8, bottom: 4, left: 4, right: 4 }}
      style={[styles.tab, who === runner && styles.tabOn]}
    >
      <Txt size={7} color={who === runner ? C.ink : C.soft}>
        {name}
      </Txt>
      <Txt size={7} color={who === runner ? '#7a2a10' : C.text}>
        {value}
      </Txt>
    </Pressable>
  );

  return (
    <View style={[kit.cover, { paddingHorizontal: side, paddingTop: Math.max(insets.top, 10) }]} pointerEvents="box-none">
      <View style={styles.header} pointerEvents="box-none">
        <Btn label={`◀ ${tr('BACK')}`} onPress={onBack} />
        <View style={[kit.panel, styles.title]} pointerEvents="none">
          <Txt size={9} color={C.cream}>
            {tr('WORLD OF THE TITANS')}
          </Txt>
        </View>
        <View style={[kit.panel, styles.count]} pointerEvents="none">
          <Txt size={7} color={C.soft}>
            {tr('FALLEN')}
          </Txt>
          <Txt size={9} color={C.gold}>
            {`${fallen(progress)}/${REALMS.length}`}
          </Txt>
        </View>
      </View>

      <View style={[kit.panel, styles.realm, { borderColor: realm.accent }]}>
        <View style={styles.names}>
          <Txt size={13} color={realm.accent}>
            {realm.name}
          </Txt>
          <Stars n={stars} size={11} />
        </View>
        <Txt size={6.5} color={C.text}>
          {tr(realm.title)}
        </Txt>
        <Txt size={6.5} color={C.gold} style={{ marginVertical: 4 }}>
          {tr(realm.land)}
        </Txt>
        <Txt size={6.5} color={C.soft} style={{ lineHeight: 11 }}>
          {tr(stars ? realm.end : realm.story)}
        </Txt>
        <Btn label={`${tr('RUN')} ▶`} color={C.gold} dark size={14} style={styles.run} onPress={() => onRun(false)} />
        <Btn
          label={stars ? `${tr('ENDLESS')}${far ? ` · ${far} M` : ''}` : `🔒 ${tr('ENDLESS')}`}
          color={stars ? '#8a2468' : '#23264c'}
          size={8}
          style={!stars && styles.closed}
          onPress={() => (stars ? onRun(true) : setHint(`Beat ${realm.name} to run without an end`))}
        />
      </View>

      <View style={[styles.strip, { height: STRIP_H + insets.bottom * 0.5, paddingHorizontal: side }]}>
        <View style={styles.tabs}>
          {hint ? (
            <Pressable onPress={() => setHint('')}>
              <Txt size={7} color={C.red}>
                {tr(hint)}
              </Txt>
            </Pressable>
          ) : (
            <>
              {tab(false, tr('TITAN'), realm.name)}
              {tab(true, tr('RUNNER'), fighterAt(fighter).name)}
            </>
          )}
        </View>
        <ScrollView key={who ? 'who' : 'titans'} ref={list} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tiles}>
          {who
            ? roster.map((f) => {
                const no = !isUnlocked(f, progress);
                return (
                  <Pressable
                    key={f.id}
                    accessibilityRole="button"
                    accessibilityLabel={no ? `${f.name}, ${tr('LOCKED')}` : f.name}
                    onPress={() => {
                      setHint(no ? hintOf(f, progress) : '');
                      if (!no) onFighter(f.index);
                    }}
                    style={[styles.face, { borderColor: f.index === fighter ? C.gold : C.ink }, f.index === fighter && styles.on]}
                  >
                    <Face id={f.id} size={face} dim={no} />
                    {no && (
                      <View style={[kit.cover, styles.lock]} pointerEvents="none">
                        <Txt size={14}>🔒</Txt>
                      </View>
                    )}
                  </Pressable>
                );
              })
            : REALMS.map((r, i) => (
                <Pressable
                  key={r.id}
                  accessibilityRole="button"
                  accessibilityLabel={open[i] ? `${r.name}, ${starsOf(r.id, progress)}/3` : `${r.name}, ${tr('LOCKED')}`}
                  onPress={() => {
                    setHint(open[i] ? '' : `Beat ${REALMS[i - 1].name} to go on`);
                    if (open[i]) onTitan(r.id);
                  }}
                  style={[styles.tile, { width: tile, borderColor: i === at ? C.gold : C.ink, borderBottomColor: open[i] ? r.accent : C.ink }, i === at && styles.on, !open[i] && styles.dark]}
                >
                  <Txt size={7} lines={1} color={open[i] ? r.accent : '#7780b0'}>
                    {r.name}
                  </Txt>
                  {open[i] ? <Stars n={starsOf(r.id, progress)} /> : <Txt size={11}>🔒</Txt>}
                </Pressable>
              ))}
          {!who && <Heads tile={tile} open={open} at={at} />}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { paddingHorizontal: 16, paddingVertical: 7 },
  count: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 11, paddingVertical: 6 },
  realm: { alignSelf: 'flex-end', width: 236, marginTop: 7, paddingHorizontal: 10, paddingVertical: 7 },
  names: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  run: { marginTop: 8, marginBottom: 6, paddingVertical: 9 },
  closed: { opacity: 0.75 },
  strip: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#12132e', borderTopWidth: 3, borderTopColor: C.gold, paddingTop: 5 },
  tabs: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, height: 22, marginBottom: 5 },
  tab: { flexDirection: 'row', gap: 7, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 4, borderWidth: 2, borderColor: C.ink, backgroundColor: '#262a55' },
  tabOn: { backgroundColor: C.gold },
  tiles: { gap: GAP, paddingTop: 4, marginHorizontal: 'auto', alignItems: 'flex-start' },
  tile: { height: 60, borderWidth: 3, borderBottomWidth: 5, borderRadius: 5, backgroundColor: '#262a55', paddingLeft: HEAD + 5, justifyContent: 'center', gap: 6 },
  face: { borderWidth: 3, borderRadius: 4, overflow: 'hidden', backgroundColor: C.ink },
  on: { transform: [{ translateY: -4 }] },
  dark: { backgroundColor: '#191b3a' },
  lock: { alignItems: 'center', justifyContent: 'center' },
  heads: { position: 'absolute', left: 0, top: 3 },
});
