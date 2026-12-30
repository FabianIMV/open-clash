// ============================================================================
// The chapters of the story, and the conversations around each match. The
// canvas behind shows both fighters in their arena, as in the selection.
// ============================================================================

import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { type EdgeInsets } from 'react-native-safe-area-context';
import { Canvas, FilterMode, Group, Image, MipmapMode } from '@shopify/react-native-skia';
import { getPortrait } from '../game/render/assets';
import { tr } from '../i18n';
import { arcOf, ARCS, fighterIndex, isArcOpen, wonOf, type ArcId, type Chapter, type Line } from '../game/story';
import { FIGHTERS, type SaveProgress } from '../game/types';
import { Btn, C, Face, styles as kit, Txt } from './kit';
import { STRIP_H } from './SelectScreen';

interface ChaptersProps {
  arc: ArcId;
  progress: SaveProgress;
  /** The story that has just been finished. */
  finished: ArcId | null;
  at: number;
  insets: EdgeInsets;
  onArc: (id: ArcId) => void;
  onPick: (i: number) => void;
  onBack: () => void;
  onStart: () => void;
}

const TILE_W = 92;
const GAP = 7;
const FACE = 38;

/** The faces of every open chapter. One canvas for all: twenty would be too many. */
const Faces: React.FC<{ chapters: Chapter[]; won: number; at: number }> = React.memo(({ chapters, won, at }) => {
  const w = chapters.length * (TILE_W + GAP);
  const sampling = { filter: FilterMode.Nearest, mipmap: MipmapMode.None };
  return (
    <View pointerEvents="none" style={[styles.faces, { width: w }]}>
      <Canvas style={{ width: w, height: FACE + 4 }}>
        {chapters.slice(0, won + 1).map((c, i) => {
          const x = i * (TILE_W + GAP) + TILE_W / 2;
          const y = i === at ? 0 : 4;
          const [a, b] = [getPortrait(c.hero, 0).image, getPortrait(c.rival, c.hero === c.rival ? 1 : 0).image];
          return (
            <Group key={c.title}>
              <Image image={a} x={x - FACE - 2} y={y} width={FACE} height={FACE} fit="fill" sampling={sampling} />
              <Group transform={[{ translateX: x + FACE + 2 }, { scaleX: -1 }]}>
                <Image image={b} x={0} y={y} width={FACE} height={FACE} fit="fill" sampling={sampling} />
              </Group>
            </Group>
          );
        })}
      </Canvas>
    </View>
  );
});

export const StoryScreen: React.FC<ChaptersProps> = ({ arc, progress, finished, at, insets, onArc, onPick, onBack, onStart }) => {
  const side = Math.max(insets.left, insets.right, 12);
  const { chapters } = arcOf(arc);
  const won = wonOf(arc, progress);
  const chapter = chapters[Math.min(at, chapters.length - 1)];
  const [hint, setHint] = useState(false);
  const list = useRef<ScrollViewInstance>(null);
  useEffect(() => {
    list.current?.scrollTo({ x: Math.max(0, (at - 2) * (TILE_W + GAP)), animated: false });
  }, [arc, at]);
  return (
    <View style={[kit.cover, { paddingHorizontal: side, paddingTop: Math.max(insets.top, 10) }]}>
      <View style={styles.header}>
        <Btn label={`◀ ${tr('BACK')}`} onPress={onBack} />
        <View style={[kit.panel, styles.title]}>
          <Txt size={9} color={C.cream}>
            {tr('STORIES')}
          </Txt>
        </View>
        <Btn label={`${tr('START')} ▶`} color={C.gold} dark size={11} onPress={onStart} />
      </View>
      <View style={styles.arcs}>
        {ARCS.map((a) => {
          const open = isArcOpen(a, progress);
          const on = a.id === arc;
          return (
            <Pressable
              key={a.id}
              accessibilityRole="tab"
              accessibilityLabel={`${tr(a.title)}${open ? '' : `, ${tr('LOCKED')}`}`}
              onPress={() => {
                setHint(!open);
                if (open && !on) onArc(a.id);
              }}
              hitSlop={3}
              style={[styles.arc, on && styles.arcOn]}
            >
              <Txt size={7} lines={2} color={on ? C.ink : open ? C.text : '#7780b0'} style={{ flexShrink: 1 }}>
                {tr(a.title)}
              </Txt>
              <Txt size={7} color={on ? '#7a2a10' : C.soft}>
                {open ? `${wonOf(a.id, progress)}/${a.chapters.length}` : '🔒'}
              </Txt>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.news}>
        {finished && !hint && (
          <View style={[kit.panel, styles.hint, styles.finished]} pointerEvents="none">
            <Txt size={9} color={C.green}>
              {`${tr(arcOf(finished).title)} ✔`}
            </Txt>
            <Txt size={8} color={C.gold} style={{ marginTop: 4 }}>
              {tr(arc === finished ? 'You finished every story!' : 'Story finished! This is the next one.')}
            </Txt>
          </View>
        )}
        {hint && (
          <View style={[kit.panel, styles.hint]} pointerEvents="none">
            <Txt size={7} color={C.red}>
              {tr('Finish The Longest Night to open this story')}
            </Txt>
          </View>
        )}
      </View>
      <View style={[kit.panel, styles.synopsis]} pointerEvents="none">
        <Txt size={7} color={chapter.boss ? C.red : C.soft}>
          {`${tr(`CHAPTER ${at + 1}`)}${chapter.boss ? ` · ${tr('BOSS')}` : ''}${at < won ? ' ✔' : ''}`}
        </Txt>
        <Txt size={11} color={C.gold} style={{ marginVertical: 5 }}>
          {tr(chapter.title)}
        </Txt>
        <Txt size={7.5} style={{ lineHeight: 14 }}>
          {tr(chapter.synopsis)}
        </Txt>
      </View>
      <View style={[styles.strip, { height: STRIP_H + insets.bottom * 0.5, paddingHorizontal: side }]}>
        <ScrollView ref={list} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tiles}>
          {chapters.map((c, i) => {
            const open = i <= won;
            return (
              <Pressable
                key={c.title}
                accessibilityRole="button"
                accessibilityLabel={`${tr(`CHAPTER ${i + 1}`)}: ${open ? tr(c.title) : tr('LOCKED')}`}
                disabled={!open}
                onPress={() => onPick(i)}
                style={[styles.tile, { borderColor: i === at ? C.gold : C.ink }, i === at && styles.tileOn, !open && styles.closed]}
              >
                <Txt size={8} color={!open ? '#7780b0' : c.boss ? C.red : i < won ? C.green : C.gold} style={{ textAlign: 'center' }}>
                  {`${i + 1}${i < won ? ' ✔' : ''}`}
                </Txt>
                {!open && (
                  <Txt size={14} style={{ textAlign: 'center', marginTop: 9 }}>
                    🔒
                  </Txt>
                )}
              </Pressable>
            );
          })}
          <Faces key={arc} chapters={chapters} won={won} at={at} />
        </ScrollView>
      </View>
    </View>
  );
};

interface SceneProps {
  chapter: Chapter;
  lines: Line[];
  insets: EdgeInsets;
  onLine: () => void;
  onDone: () => void;
}

/** One conversation: a tap goes to the next line. */
export const SceneScreen: React.FC<SceneProps> = ({ chapter, lines, insets, onLine, onDone }) => {
  const [at, setAt] = useState(0);
  const side = Math.max(insets.left, insets.right, 14);
  const { hero, rival } = chapter;
  const [who, said] = lines[Math.min(at, lines.length - 1)];
  const speaker = who === 'n' ? null : FIGHTERS[fighterIndex(who === 'a' ? hero : rival)];
  const face = speaker && (
    <View style={[styles.face, { borderColor: speaker.accent }]}>
      <Face id={speaker.id} look={who === 'b' && hero === rival ? 1 : 0} size={70} flip={who === 'b'} />
    </View>
  );
  const next = () => {
    if (at >= lines.length - 1) return onDone();
    onLine();
    setAt(at + 1);
  };
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={tr('NEXT')} onPress={next} style={[kit.cover, { paddingHorizontal: side, paddingTop: Math.max(insets.top, 10) }]}>
      <View style={styles.header}>
        <View />
        <Btn label={`${tr('SKIP')} ▶`} size={8} onPress={onDone} />
      </View>
      <View style={[styles.strip, styles.box, { height: STRIP_H + insets.bottom * 0.5, paddingHorizontal: side, borderTopColor: speaker?.accent ?? C.edge }]}>
        {who === 'a' && face}
        <View style={{ flex: 1 }}>
          {speaker && (
            <Txt size={9} color={speaker.accent} style={{ textAlign: who === 'b' ? 'right' : 'left', marginBottom: 5 }}>
              {speaker.name}
            </Txt>
          )}
          <Txt size={9} color={speaker ? C.text : C.cream} style={{ lineHeight: 17, textAlign: who === 'n' ? 'center' : who === 'b' ? 'right' : 'left' }}>
            {tr(said)}
          </Txt>
        </View>
        {who === 'b' && face}
        <View style={styles.dots} pointerEvents="none">
          {lines.map((_, i) => (
            <View key={i} style={[styles.dot, { backgroundColor: i <= at ? C.gold : '#3a3f70' }]} />
          ))}
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { paddingHorizontal: 16, paddingVertical: 7 },
  arcs: { flexDirection: 'row', gap: 7, marginTop: 9 },
  arc: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 6, paddingHorizontal: 8, paddingVertical: 6, borderRadius: 4, borderWidth: 2, borderColor: C.ink, backgroundColor: 'rgba(38, 42, 85, 0.94)' },
  arcOn: { backgroundColor: C.gold },
  synopsis: { marginTop: 8, padding: 10, width: 240 },
  /** Hangs under the tabs, over the arena, and moves nothing. */
  news: { height: 0, zIndex: 1 },
  finished: { borderColor: C.gold, paddingVertical: 8 },
  hint: { paddingHorizontal: 10, paddingVertical: 4, position: 'absolute', top: 6, right: 0 },
  strip: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#12132e', borderTopWidth: 3, borderTopColor: C.gold, paddingTop: 11 },
  tiles: { gap: GAP, paddingTop: 4, marginHorizontal: 'auto', alignItems: 'flex-start' },
  tile: { width: TILE_W, height: 70, borderWidth: 3, borderRadius: 5, backgroundColor: '#262a55', paddingTop: 5 },
  tileOn: { transform: [{ translateY: -4 }] },
  closed: { backgroundColor: '#191b3a' },
  faces: { position: 'absolute', left: 0, top: 25 },
  box: { flexDirection: 'row', gap: 14 },
  face: { borderWidth: 3, borderRadius: 4, overflow: 'hidden', alignSelf: 'flex-start' },
  dots: { position: 'absolute', top: -14, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 5 },
  dot: { width: 7, height: 7, borderWidth: 1, borderColor: C.ink },
});
