// ============================================================================
// The chapters of the story, and the conversations around each match. The
// canvas behind shows both fighters in their arena, as in the selection.
// ============================================================================

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { type EdgeInsets } from 'react-native-safe-area-context';
import { Canvas, FilterMode, Group, Image, MipmapMode } from '@shopify/react-native-skia';
import { getPortrait } from '../game/render/assets';
import { tr } from '../i18n';
import { arcOf, ARCS, fighterIndex, isArcOpen, wonOf, type ArcId, type Chapter, type Line } from '../game/story';
import { FIGHTERS, INVERSE_FORM, type SaveProgress } from '../game/types';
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
/** A tab is 34 high and answers to 44: the row leaves this much over and under it. */
const TAB_SLOP = 5;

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
          const [a, b] = [getPortrait(c.hero, 0).image, getPortrait(c.rival, c.hero === c.rival ? 1 : 0, false, c.wild ? INVERSE_FORM : 0).image];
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

/** The stories in a row that scrolls: seven do not fit. The chosen one is always in sight. */
const Tabs: React.FC<{ arc: ArcId; progress: SaveProgress; side: number; onTouch: (open: boolean) => void; onArc: (id: ArcId) => void }> = ({ arc, progress, side, onTouch, onArc }) => {
  const row = useRef<ScrollViewInstance>(null);
  const places = useRef<Partial<Record<ArcId, { x: number; width: number }>>>({});
  const [view, setView] = useState(0);
  const seen = useRef(false);
  const show = useCallback(() => {
    const at = places.current[arc];
    if (!at || view <= 0) return;
    // It starts there, and slides afterwards
    row.current?.scrollTo({ x: Math.max(0, at.x + at.width / 2 - view / 2), animated: seen.current });
    seen.current = true;
  }, [arc, view]);
  useEffect(show, [show]);
  return (
    <ScrollView
      ref={row}
      horizontal
      showsHorizontalScrollIndicator={false}
      onLayout={(e) => setView(e.nativeEvent.layout.width)}
      onContentSizeChange={show}
      style={[styles.arcs, { marginHorizontal: -side }]}
      contentContainerStyle={[styles.arcRow, { paddingHorizontal: side }]}
    >
      {ARCS.map((a) => {
        const open = isArcOpen(a, progress);
        const on = a.id === arc;
        return (
          <Pressable
            key={a.id}
            accessibilityRole="tab"
            accessibilityLabel={`${tr(a.title)}${open ? '' : `, ${tr('LOCKED')}`}`}
            onLayout={(e) => {
              places.current[a.id] = e.nativeEvent.layout;
            }}
            onPress={() => {
              onTouch(open);
              if (open && !on) onArc(a.id);
            }}
            hitSlop={{ top: TAB_SLOP, bottom: TAB_SLOP, left: 3, right: 3 }}
            style={[styles.arc, on && styles.arcOn]}
          >
            <Txt size={7} lines={1} color={on ? C.ink : open ? C.text : '#7780b0'}>
              {tr(a.title)}
            </Txt>
            <Txt size={7} color={on ? '#7a2a10' : C.soft}>
              {open ? `${wonOf(a.id, progress)}/${a.chapters.length}` : '🔒'}
            </Txt>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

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
      <Tabs arc={arc} progress={progress} side={side} onTouch={(open) => setHint(!open)} onArc={onArc} />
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
        <View style={styles.labels}>
          <Txt size={7} color={chapter.boss ? C.red : C.soft}>
            {`${tr(`CHAPTER ${at + 1}`)}${chapter.boss ? ` · ${tr('BOSS')}` : ''}${at < won ? ' ✔' : ''}`}
          </Txt>
          {chapter.wild && (
            <Txt size={7} color={C.inverse}>
              {tr('INVERSE FORM')}
            </Txt>
          )}
        </View>
        <Txt size={11} color={C.gold} style={{ marginVertical: 4 }}>
          {tr(chapter.title)}
        </Txt>
        <Txt size={7.5} style={{ lineHeight: 12.5 }}>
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
  const wild = who === 'b' && chapter.wild === true;
  const face = speaker && (
    <View style={[styles.face, { borderColor: speaker.accent }]}>
      <Face id={speaker.id} look={who === 'b' && hero === rival ? 1 : 0} form={wild ? INVERSE_FORM : 0} size={70} flip={who === 'b'} />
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
              {wild && <Txt size={7} color={C.inverse}>{`  ${tr(speaker.inverseName)}`}</Txt>}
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
  arcs: { flexGrow: 0, flexShrink: 0, height: 34 + TAB_SLOP * 2, marginTop: 9 - TAB_SLOP, marginBottom: -TAB_SLOP },
  arcRow: { gap: 7, paddingVertical: TAB_SLOP },
  arc: { height: 34, flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 9, borderRadius: 4, borderWidth: 2, borderColor: C.ink, backgroundColor: 'rgba(38, 42, 85, 0.94)' },
  arcOn: { backgroundColor: C.gold },
  /** Four lines of labels and title and six of text fit over the strip of a small phone. */
  synopsis: { marginTop: 8, padding: 9, width: 252 },
  labels: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 7 },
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
