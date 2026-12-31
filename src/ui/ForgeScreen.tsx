// ============================================================================
// The workshop: the head of a fighter, the body of another and the powers of a
// third. The canvas behind shows the result live, in any of its forms; this
// draws what it can do, the shelf where they are kept, and the parts.
// ============================================================================

import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { type EdgeInsets } from 'react-native-safe-area-context';
import { tr } from '../i18n';
import { fusionsOf } from '../game/fusions';
import { GIANTS } from '../game/giants';
import { WITH_GIANT } from '../game/render/showcase';
import { fighterAt, indexOfParts, isMix, PARTS, partsAt, partsOf, SHELF, shelfOf, type Part } from '../game/mix';
import { isUnlocked } from '../game/story';
import { AWAKE_FIRST, FIGHTERS, INVERSE_FIRST, INVERSE_FORM, type FighterMeta, type SaveProgress } from '../game/types';
import { Btn, C, Face, styles as kit, Txt } from './kit';
import { hintOf, Info, STRIP_H } from './SelectScreen';

interface Props {
  progress: SaveProgress;
  insets: EdgeInsets;
  width: number;
  height: number;
  /** What is on the bench, and the form that it is shown in. */
  at: number;
  form: number;
  /** Bosses that are not won yet can also be used: in training, or for a rival. */
  open: boolean;
  /** What the last button says. */
  done: string;
  onChange: (at: number) => void;
  onForm: (form: number) => void;
  /** Keeps what is on the bench in a place of the shelf, or empties the place. */
  onKeep: (place: number, at: number | null) => void;
  onBack: () => void;
  onDone: () => void;
}

const GAP = 5;
const MIN_TILE = 46;
const FORMS = [0, WITH_GIANT, 1, 2, 3, INVERSE_FORM, INVERSE_FIRST, AWAKE_FIRST];

const SAYS: Record<Part, [name: string, what: string, color: string]> = {
  head: ['HEAD', 'The Super, the Ultra, and what each form gives', C.gold],
  body: ['BODY', 'Health, speed, throws, and A and B in every form', C.green],
  power: ['ELEMENT', 'X, down + X, the power in the air, the giant and the aura', '#c79bff'],
};

/** The name of a form, for the button that goes through them. */
function formName(f: FighterMeta, form: number): string {
  if (form === WITH_GIANT) return GIANTS[partsOf(f.id).power].name;
  const [beast, awake] = fusionsOf(f.id);
  if (form === INVERSE_FIRST) return beast.name;
  if (form === AWAKE_FIRST) return awake.name;
  return form === INVERSE_FORM ? f.inverseName : ['Usual form', f.powerName, f.phaseTwoName, f.phaseThreeName][form];
}

/** Three parts by chance, of three different fighters. */
export function anyMix(open: FighterMeta[]): number {
  const bag = [...open];
  const [head, body, power] = PARTS.map(() => bag.splice(Math.floor(Math.random() * bag.length), 1)[0].index);
  return indexOfParts({ head: FIGHTERS[head].id, body: FIGHTERS[body].id, power: FIGHTERS[power].id });
}

export const ForgeScreen: React.FC<Props> = ({ progress, insets, width, height, at, form, open, done, onChange, onForm, onKeep, onBack, onDone }) => {
  const [part, setPart] = useState<Part>('head');
  const [hint, setHint] = useState('');
  const f = fighterAt(at);
  const parts = partsAt(at);
  const locked = (x: FighterMeta) => !open && !isUnlocked(x, progress);
  const free = FIGHTERS.filter((x) => !locked(x));

  const shelf = shelfOf(progress);
  const kept = shelf.filter((i) => i !== null).length;
  const mine = shelf.indexOf(at);
  const room = shelf.indexOf(null);
  const mixed = isMix(f.id);

  const side = Math.max(insets.left, insets.right, 12);
  const top = Math.max(insets.top, 10);
  const tile = Math.max(MIN_TILE, Math.min(58, (width - side * 2 - FIGHTERS.length * GAP) / (FIGHTERS.length + 1) - 6));
  // Three rows of the shelf, with the buttons over and under them
  const spot = Math.max(26, Math.min(40, Math.floor((height - STRIP_H - insets.bottom * 0.5 - top - 178) / 3)));

  const list = useRef<ScrollViewInstance>(null);
  const chosen = FIGHTERS.findIndex((x) => x.id === parts[part]);
  useEffect(() => {
    list.current?.scrollTo({ x: Math.max(0, (chosen - 5) * (tile + 6 + GAP)), animated: true });
  }, [part, chosen, tile]);

  const put = (x: FighterMeta & { id: (typeof FIGHTERS)[number]['id'] }) => {
    if (locked(x)) return setHint(hintOf(x, progress));
    setHint('');
    onChange(indexOfParts({ ...parts, [part]: x.id }));
  };
  const fromShelf = (i: number) => {
    const kept = shelf[i];
    if (kept === null) return mixed && mine < 0 ? onKeep(i, at) : undefined;
    if (locked(fighterAt(kept))) return setHint(hintOf(fighterAt(kept), progress));
    setHint('');
    onChange(kept);
  };

  const [, says, color] = SAYS[part];
  return (
    <View style={[kit.cover, { paddingHorizontal: side, paddingTop: top }]}>
      <View style={styles.header}>
        <Btn label={`◀ ${tr('BACK')}`} onPress={onBack} />
        <View style={[kit.panel, styles.title]}>
          <Txt size={9} color={C.cream}>
            {tr('WORKSHOP')}
          </Txt>
        </View>
        <Btn label={`${tr(done)} ▶`} color={C.gold} dark size={11} onPress={onDone} />
      </View>

      <View style={styles.middle} pointerEvents="box-none">
        <Info f={f} />
        <View style={styles.right}>
          <Btn label={`${tr(formName(f, form))} ▶`} color="#4a2a7c" size={Math.min(6.5, 172 / (tr(formName(f, form)).length + 2))} style={styles.form} onPress={() => onForm(FORMS[(FORMS.indexOf(form) + 1) % FORMS.length])} />
          <View style={[kit.panel, styles.shelf]}>
            <View style={styles.between}>
              <Txt size={7} color={C.cream}>
                {tr('MY FIGHTERS')}
              </Txt>
              <Txt size={7} color={C.soft}>{`${kept}/${SHELF}`}</Txt>
            </View>
            <View style={[styles.spots, { width: (spot + 4) * 4 + 4 * 3 }]}>
              {shelf.map((i, n) => {
                const x = i === null ? null : fighterAt(i);
                return (
                  <Pressable
                    key={n}
                    accessibilityRole="button"
                    accessibilityLabel={x ? x.name : tr('EMPTY')}
                    onPress={() => fromShelf(n)}
                    style={[styles.spot, { width: spot + 4, height: spot + 4, borderColor: n === mine ? C.gold : x ? C.ink : C.edge }]}
                  >
                    {x ? (
                      <Face id={x.id} size={spot} dim={locked(x)} />
                    ) : (
                      <Txt size={9} color={C.edge}>
                        +
                      </Txt>
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>
          {mine >= 0 ? (
            <Btn label={tr('DELETE')} color="#7c2440" size={8} style={styles.form} onPress={() => onKeep(mine, null)} />
          ) : (
            <Btn
              label={tr(!mixed ? 'MIX TWO OR MORE' : room < 0 ? 'THE SHELF IS FULL' : 'SAVE')}
              color={mixed && room >= 0 ? '#1f7f56' : '#33375c'}
              size={8}
              style={styles.form}
              onPress={() => mixed && room >= 0 && onKeep(room, at)}
            />
          )}
        </View>
      </View>

      <View style={[styles.strip, { height: STRIP_H + insets.bottom * 0.5, paddingHorizontal: side, borderTopColor: color }]}>
        <View style={styles.tabs}>
          {PARTS.map((p) => {
            const [name, , ink] = SAYS[p];
            const who = FIGHTERS.find((x) => x.id === parts[p])!.name;
            return (
              <Pressable
                key={p}
                accessibilityRole="tab"
                accessibilityLabel={`${tr(name)}: ${who}`}
                onPress={() => {
                  setHint('');
                  setPart(p);
                }}
                hitSlop={4}
                style={[styles.tab, part === p && { backgroundColor: ink }]}
              >
                <Txt size={7} color={part === p ? C.ink : ink}>
                  {tr(name)}
                </Txt>
                <Txt size={7} color={part === p ? '#3a2a5a' : C.text}>
                  {who}
                </Txt>
              </Pressable>
            );
          })}
        </View>
        <Txt size={6.5} lines={1} color={hint ? C.red : C.soft} style={styles.says}>
          {tr(hint || says)}
        </Txt>
        <ScrollView ref={list} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tiles}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={tr('RANDOM')}
            onPress={() => {
              setHint('');
              onChange(anyMix(free));
            }}
            style={[styles.tile, styles.extra, { width: tile + 6, height: tile + 6 }]}
          >
            <Txt size={16} color={C.gold}>
              ?
            </Txt>
            <Txt size={5} color={C.cream}>
              {tr('ANY')}
            </Txt>
          </Pressable>
          {FIGHTERS.map((x) => {
            const no = locked(x);
            const on = parts[part] === x.id;
            return (
              <Pressable
                key={x.id}
                accessibilityRole="button"
                accessibilityLabel={no ? `${x.name}, ${tr('LOCKED')}` : x.name}
                onPress={() => put(x)}
                style={[styles.tile, { borderColor: on ? color : C.ink }, on && styles.tileOn]}
              >
                <Face id={x.id} size={tile} dim={no} />
                {no && (
                  <View style={[kit.cover, styles.lock]} pointerEvents="none">
                    <Txt size={14}>🔒</Txt>
                  </View>
                )}
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { paddingHorizontal: 16, paddingVertical: 7 },
  middle: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: 10 },
  right: { width: 204, gap: 6 },
  form: { paddingVertical: 6, paddingHorizontal: 6, borderBottomWidth: 4 },
  shelf: { padding: 7, gap: 5 },
  between: { flexDirection: 'row', justifyContent: 'space-between' },
  spots: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, alignSelf: 'center' },
  spot: { borderWidth: 2, borderRadius: 4, overflow: 'hidden', backgroundColor: '#1a1c3c', alignItems: 'center', justifyContent: 'center' },
  strip: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#12132e', borderTopWidth: 3, paddingTop: 5 },
  tabs: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, height: 21 },
  tab: { flexDirection: 'row', gap: 7, paddingHorizontal: 10, paddingVertical: 3, borderRadius: 4, borderWidth: 2, borderColor: C.ink, backgroundColor: '#262a55' },
  says: { textAlign: 'center', marginTop: 2, marginBottom: 2 },
  tiles: { flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-start', gap: GAP, flexGrow: 1, paddingTop: 4 },
  tile: { borderWidth: 3, borderRadius: 4, overflow: 'hidden', backgroundColor: C.ink },
  extra: { borderColor: C.ink, backgroundColor: '#2c3270', alignItems: 'center', justifyContent: 'center' },
  tileOn: { transform: [{ translateY: -3 }] },
  lock: { alignItems: 'center', justifyContent: 'center' },
});
