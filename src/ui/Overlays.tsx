// ============================================================================
// Pause menu and the panel after each match.
// ============================================================================

import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { tr } from '../i18n';
import { fighterAt } from '../game/mix';
import { DUMMIES, FIGHTERS, type GameModeId } from '../game/types';
import type { Look } from '../game/sprites/fightersArt';
import { Btn, C, Face, styles as kit, Txt } from './kit';
import { MoveList } from './MoveList';

interface PauseProps {
  fighter: number;
  mode: GameModeId;
  dummy: number;
  height: number;
  onDummy: (d: number) => void;
  onResume: () => void;
  onRematch: () => void;
  onFighters: () => void;
  onExit: () => void;
}

export const PauseMenu: React.FC<PauseProps> = ({ fighter, mode, dummy, height, onDummy, onResume, onRematch, onFighters, onExit }) => {
  const [moves, setMoves] = useState(false);
  return (
    <View style={[kit.cover, styles.shade]}>
      <View style={[kit.panel, styles.box, moves && styles.wide]}>
        <Txt size={12} color={C.gold} style={styles.center}>
          {moves ? `${fighterAt(fighter).name} · ${tr('MOVES')}` : tr('PAUSE')}
        </Txt>
        {moves ? (
          <>
            <MoveList fighter={fighter} height={height - 130} />
            <Btn label={tr('BACK')} onPress={() => setMoves(false)} />
          </>
        ) : (
          <>
            <Btn label={tr('RESUME')} color={C.gold} dark onPress={onResume} />
            <Btn label={tr('MOVES')} onPress={() => setMoves(true)} />
            {mode === 'training' && <Btn label={`${tr('DUMMY')}: ${tr(DUMMIES[dummy])}`} color="#1f7f56" onPress={() => onDummy((dummy + 1) % DUMMIES.length)} />}
            {/* Starting over in the arcade or in survival would be a free retry */}
            {(mode === 'versus' || mode === 'training') && <Btn label={tr('REMATCH')} onPress={onRematch} />}
            <View style={styles.row}>
              <Btn label={tr(mode === 'story' ? 'CHAPTERS' : 'CHANGE FIGHTER')} size={7} style={styles.half} onPress={onFighters} />
              <Btn label={tr('MAIN MENU')} size={7} style={styles.half} onPress={onExit} />
            </View>
          </>
        )}
      </View>
    </View>
  );
};

export interface MatchResult {
  won: boolean;
  mode: GameModeId;
  p1: number;
  p2: number;
  looks: [Look, Look];
  /** Points of the whole arcade run, or of this match. */
  score: number;
  streak: number;
  record: boolean;
  arcadeDone: boolean;
  /** Bosses that can be played from now on. */
  unlocked: number[];
  /** The phone has confirmed that the progress is saved. */
  saved?: boolean;
}

interface ResultProps {
  result: MatchResult;
  onNext: () => void;
  onRematch: () => void;
  onFighters: () => void;
  onExit: () => void;
}

export const ResultPanel: React.FC<ResultProps> = ({ result: r, onNext, onRematch, onFighters, onExit }) => {
  const winner = fighterAt(r.won ? r.p1 : r.p2);
  const goesOn = r.won && ((r.mode === 'arcade' && !r.arcadeDone) || r.mode === 'survival' || r.mode === 'story');
  const title = r.arcadeDone ? 'ARCADE CHAMPION!' : r.won && r.mode === 'story' ? 'CHAPTER CLEARED!' : r.won ? 'YOU WIN!' : r.mode === 'survival' ? 'SURVIVAL OVER' : 'DEFEAT';
  return (
    <View style={[kit.cover, styles.shade]}>
      <View style={[kit.panel, styles.box, styles.wide, { borderColor: winner.accent }]}>
        <Txt size={13} color={r.won ? C.gold : C.red} style={styles.center}>
          {tr(title)}
        </Txt>
        <View style={styles.speech}>
          <View style={[styles.face, { borderColor: winner.accent }]}>
            <Face id={winner.id} look={r.looks[r.won ? 0 : 1]} size={84} />
          </View>
          <View style={{ flex: 1 }}>
            <Txt size={8} color={winner.accent}>
              {winner.name}
            </Txt>
            <Txt size={8} style={{ marginTop: 6, lineHeight: 15 }}>
              {tr(r.arcadeDone ? winner.ending : winner.quote)}
            </Txt>
          </View>
        </View>
        <View style={styles.facts}>
          <Txt size={8} color={C.soft}>
            {r.mode === 'survival' ? `${tr('WIN STREAK')}: ${r.streak}` : `${tr('SCORE')}: ${r.score}`}
          </Txt>
          {r.saved && r.won && r.mode === 'story' && (
            <Txt size={8} color={C.green}>
              {tr('PROGRESS SAVED')}
            </Txt>
          )}
          {r.record && (
            <Txt size={8} color={C.green}>
              {tr('NEW RECORD!')}
            </Txt>
          )}
          {r.unlocked.map((i) => (
            <Txt key={i} size={8} color="#c79bff">
              {tr(`${FIGHTERS[i].name} UNLOCKED!`)}
            </Txt>
          ))}
        </View>
        <View style={styles.row}>
          {goesOn ? (
            <Btn label={`${tr(r.mode === 'story' ? 'CONTINUE' : 'NEXT CHALLENGER')} ▶`} color={C.gold} dark style={styles.main} onPress={onNext} />
          ) : (
            <Btn label={tr(r.won && !r.arcadeDone ? 'REMATCH' : r.arcadeDone ? 'THE END' : 'TRY AGAIN')} color={C.gold} dark style={styles.main} onPress={r.arcadeDone ? onExit : onRematch} />
          )}
          <Btn label={tr(r.mode === 'story' ? 'CHAPTERS' : 'CHANGE FIGHTER')} size={7} style={styles.half} onPress={onFighters} />
          {!r.arcadeDone && <Btn label={tr('MAIN MENU')} size={7} style={styles.half} onPress={onExit} />}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  shade: { backgroundColor: 'rgba(6, 6, 20, 0.62)', alignItems: 'center', justifyContent: 'center' },
  box: { width: 330, padding: 15, gap: 9 },
  wide: { width: '84%', maxWidth: 640 },
  center: { textAlign: 'center' },
  row: { flexDirection: 'row', gap: 8 },
  half: { flex: 1, paddingHorizontal: 4 },
  main: { flex: 1.5, paddingHorizontal: 4 },
  speech: { flexDirection: 'row', gap: 14, alignItems: 'center', marginVertical: 4 },
  face: { borderWidth: 3, borderRadius: 4, overflow: 'hidden' },
  facts: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 },
});
