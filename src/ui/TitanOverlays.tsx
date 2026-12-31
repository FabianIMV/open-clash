// ============================================================================
// What covers a race when it stops: the pause, how to play, the moment when
// the titan catches somebody, and what was won.
// ============================================================================

import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { realmOf } from '../game/titans/realms';
import { MOST } from '../game/titans/run';
import type { RunResult } from '../game/titans/types';
import { FIGHTERS } from '../game/types';
import { tr } from '../i18n';
import { Btn, C, Face, styles as kit, TurnedZ, Txt } from './kit';

/** What each button does, in the order in which it is needed. */
const MOVES: Array<{ key: string; color: string; name: string; text: string }> = [
  { key: 'A', color: '#1f86d6', name: 'JUMP', text: 'Twice in the air. Hold it to go higher' },
  { key: '▼', color: '#4a5290', name: 'SLIDE', text: 'Under the beams and the claws' },
  { key: 'B', color: '#e0641f', name: 'HIT', text: 'Breaks rocks and walls, and hurts its hands' },
  { key: 'Y', color: '#1f9d63', name: 'DASH', text: 'Nothing touches you while it lasts' },
  { key: 'X', color: '#8443d6', name: 'POWER', text: 'Thrown at the titan: it slows down' },
  { key: '★', color: '#e0a012', name: 'SUPER', text: 'With the blue bar full, from hitting and dodging' },
  { key: 'Z', color: '#d6336c', name: 'FORMS', text: 'With the thin bar full, from the sparks' },
];

const Shade: React.FC<{ children: React.ReactNode }> = ({ children }) => <View style={[kit.cover, styles.shade]}>{children}</View>;

const Moves: React.FC<{ height: number }> = ({ height }) => (
  <ScrollView style={{ maxHeight: Math.max(120, height - 118) }} showsVerticalScrollIndicator={false}>
    {MOVES.map((m) => (
      <View key={m.key} style={styles.move}>
        <View style={[styles.key, { backgroundColor: m.color }]}>
          <Txt size={9}>{m.key}</Txt>
          {m.key === 'Z' && <TurnedZ size={9} color={C.text} />}
        </View>
        <Txt size={8} color={C.gold} style={{ width: 96 }}>
          {tr(m.name)}
        </Txt>
        <Txt size={7} style={{ flex: 1 }}>
          {tr(m.text)}
        </Txt>
      </View>
    ))}
  </ScrollView>
);

/** Before the first race of all. */
export const TitanHelp: React.FC<{ height: number; onDone: () => void }> = ({ height, onDone }) => (
  <Shade>
    <View style={[kit.panel, styles.box, styles.wide]}>
      <Txt size={11} color={C.gold} style={styles.center}>
        {tr('RUN, AND DO NOT LOOK BACK')}
      </Txt>
      <Moves height={height} />
      <Btn label={`${tr('RUN')} ▶`} color={C.gold} dark onPress={onDone} />
    </View>
  </Shade>
);

export const TitanPause: React.FC<{ height: number; endless: boolean; onResume: () => void; onRestart: () => void; onMap: () => void; onExit: () => void }> = ({ height, endless, onResume, onRestart, onMap, onExit }) => {
  const [moves, setMoves] = useState(false);
  return (
    <Shade>
      <View style={[kit.panel, styles.box, moves && styles.wide]}>
        <Txt size={12} color={C.gold} style={styles.center}>
          {tr(moves ? 'HOW TO PLAY' : 'PAUSE')}
        </Txt>
        {moves ? (
          <>
            <Moves height={height} />
            <Btn label={tr('BACK')} onPress={() => setMoves(false)} />
          </>
        ) : (
          <>
            <Btn label={tr('RESUME')} color={C.gold} dark onPress={onResume} />
            <Btn label={tr('HOW TO PLAY')} onPress={() => setMoves(true)} />
            <Btn label={tr(endless ? 'START AGAIN' : 'START FROM THE BEGINNING')} size={8} onPress={onRestart} />
            <View style={styles.row}>
              <Btn label={tr('MAP')} size={7} style={styles.half} onPress={onMap} />
              <Btn label={tr('MAIN MENU')} size={7} style={styles.half} onPress={onExit} />
            </View>
          </>
        )}
      </View>
    </Shade>
  );
};

/** What it was doing when it lost, for the words over the button. */
export const TitanCaught: React.FC<{ titan: RunResult['titan']; climbing: 'run' | 'climb' | 'duel'; onRetry: () => void; onMap: () => void }> = ({ titan, climbing, onRetry, onMap }) => {
  const realm = realmOf(titan);
  return (
    <Shade>
      <View style={[kit.panel, styles.box, { borderColor: realm.accent }]}>
        <Txt size={13} color={C.red} style={styles.center}>
          {tr(climbing === 'climb' ? 'IT SHOOK YOU OFF!' : climbing === 'duel' ? 'IT IS STILL STANDING!' : 'YOU WERE CAUGHT!')}
        </Txt>
        <Txt size={7.5} color={C.soft} style={styles.center}>
          {tr(climbing === 'climb' ? 'You go on from the last core you broke, with every heart.' : climbing === 'duel' ? 'You go on from this round, with every heart.' : 'You go on from the last beacon, with every heart.')}
        </Txt>
        <Btn label={`${tr('GO ON')} ▶`} color={C.gold} dark size={12} onPress={onRetry} />
        <Btn label={tr('MAP')} size={8} onPress={onMap} />
      </View>
    </Shade>
  );
};

export interface TitanEnd {
  run: RunResult;
  fighter: number;
  form: number;
  /** The best one before this race, in stars or in metres. */
  before: number;
  /** The next titan opens with this one. */
  opens: boolean;
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

const Fact: React.FC<{ name: string; value: string; color?: string }> = ({ name, value, color = C.text }) => (
  <View style={styles.fact}>
    <Txt size={6.5} color={C.soft}>
      {tr(name)}
    </Txt>
    <Txt size={11} color={color}>
      {value}
    </Txt>
  </View>
);

export const TitanResult: React.FC<{ end: TitanEnd; onNext: (() => void) | null; onAgain: () => void; onMap: () => void }> = ({ end, onNext, onAgain, onMap }) => {
  const { run: r, fighter, form, before, opens } = end;
  const realm = realmOf(r.titan);
  const f = FIGHTERS[fighter];
  const metres = Math.floor(r.metres);
  const record = (r.endless ? metres : r.stars) > before;
  const asks: Array<[string, boolean]> = [
    ['Beat the titan', r.won],
    ['Without being caught', r.won && r.falls === 0],
    [`${Math.round(MOST * 100)}% of the sparks`, r.won && r.sparks >= r.sparksTotal * MOST],
  ];
  return (
    <Shade>
      <View style={[kit.panel, styles.box, styles.wide, { borderColor: realm.accent }]}>
        <Txt size={r.endless ? 11 : 13} color={C.gold} style={styles.center}>
          {r.endless ? tr('END OF THE RACE') : tr(`${realm.name} HAS FALLEN!`)}
        </Txt>
        <View style={styles.body}>
          <View style={[styles.face, { borderColor: f.accent }]}>
            <Face id={f.id} form={form} size={74} />
          </View>
          {r.endless ? (
            <View style={{ flex: 1, gap: 6 }}>
              <Txt size={26} color={realm.accent}>
                {`${metres} M`}
              </Txt>
              <Txt size={7} color={record ? C.green : C.soft}>
                {record ? tr('NEW RECORD!') : `${tr('BEST')}: ${before} M`}
              </Txt>
            </View>
          ) : (
            <View style={{ flex: 1, gap: 5 }}>
              {asks.map(([text, done]) => (
                <View key={text} style={styles.ask}>
                  <Txt size={15} color={done ? C.gold : '#3c4274'}>
                    ★
                  </Txt>
                  <Txt size={7.5} color={done ? C.text : '#8890bd'} style={{ flex: 1 }}>
                    {tr(text)}
                  </Txt>
                </View>
              ))}
            </View>
          )}
          <View style={styles.facts}>
            <Fact name="TIME" value={clock(r.time)} />
            <Fact name="SPARKS" value={r.endless ? `${r.sparks}` : `${r.sparks}/${r.sparksTotal}`} color="#fff2b0" />
          </View>
        </View>
        {!r.endless && (
          <Txt size={7.5} color={C.cream} style={[styles.center, { lineHeight: 13 }]}>
            {tr(realm.end)}
          </Txt>
        )}
        {!r.endless && opens && (
          <Txt size={7} color={C.green} style={styles.center}>
            {tr('ENDLESS RACE OPEN')}
          </Txt>
        )}
        <View style={styles.row}>
          {onNext ? <Btn label={`${tr('NEXT TITAN')} ▶`} color={C.gold} dark style={styles.main} onPress={onNext} /> : <Btn label={tr('TRY AGAIN')} color={C.gold} dark style={styles.main} onPress={onAgain} />}
          {onNext && <Btn label={tr('TRY AGAIN')} size={7} style={styles.half} onPress={onAgain} />}
          <Btn label={tr('MAP')} size={7} style={styles.half} onPress={onMap} />
        </View>
      </View>
    </Shade>
  );
};

const styles = StyleSheet.create({
  shade: { backgroundColor: 'rgba(6, 6, 20, 0.62)', alignItems: 'center', justifyContent: 'center' },
  box: { width: 330, padding: 14, gap: 9 },
  wide: { width: '84%', maxWidth: 620 },
  center: { textAlign: 'center' },
  row: { flexDirection: 'row', gap: 8 },
  half: { flex: 1, paddingHorizontal: 4 },
  main: { flex: 1.5, paddingHorizontal: 4 },
  move: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 3 },
  key: { minWidth: 30, height: 26, borderRadius: 13, borderWidth: 2, borderColor: 'rgba(255, 255, 255, 0.6)', paddingHorizontal: 5, flexDirection: 'row', gap: 3, alignItems: 'center', justifyContent: 'center' },
  body: { flexDirection: 'row', gap: 14, alignItems: 'center', marginVertical: 2 },
  face: { borderWidth: 3, borderRadius: 4, overflow: 'hidden' },
  ask: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  facts: { gap: 8, alignItems: 'flex-end' },
  fact: { alignItems: 'flex-end', gap: 2 },
});
