// ============================================================================
// Main Open Clash game shell: 60 Hz Rust simulation, Skia canvas rendering,
// arcade ladder / survival progression, audio, haptics, pause & rematch modals.
// ============================================================================

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Canvas, Picture, createPicture, useFont } from '@shopify/react-native-skia';
import { PressStart2P_400Regular, useFonts } from '@expo-google-fonts/press-start-2p';
import * as Haptics from 'expo-haptics';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useKeepAwake } from 'expo-keep-awake';
import { useSharedValue } from 'react-native-reanimated';

import { soundManager } from './audio/soundManager';
import { FightTouchControls } from './controls/FightTouchControls';
import { clashEngine } from './engine/jsEngine';
import { drawMatch } from './game/render/renderer';
import {
  FIGHTERS,
  STAGES,
  packInput,
  type GameModeId,
  type GameSettings,
  type InputState,
  type MatchView,
  type SaveProgress,
} from './game/types';
import { setLang, tr } from './i18n';
import {
  DEFAULT_PROGRESS,
  DEFAULT_SETTINGS,
  loadProgress,
  loadSettings,
  saveProgress,
  saveSettings,
} from './storage/saveStorage';
import { SelectScreen } from './ui/SelectScreen';
import { TitleScreen } from './ui/TitleScreen';

type ScreenState = 'title' | 'select' | 'fight';

function emptyInput(): InputState {
  return { left: false, right: false, up: false, down: false, light: false, heavy: false, special: false, dash: false, superMove: false };
}

function modeToCode(m: GameModeId): number {
  return m === 'arcade' ? 0 : m === 'versus' ? 1 : m === 'survival' ? 2 : 3;
}

export const GameView: React.FC = () => {
  useKeepAwake();
  const { width, height } = useWindowDimensions();
  useFonts({ PressStart2P_400Regular });
  const pixelFont = useFont(PressStart2P_400Regular, 16);

  const [screen, setScreen] = useState<ScreenState>('title');
  const [mode, setMode] = useState<GameModeId>('arcade');
  const [paused, setPaused] = useState(false);
  const [superReady, setSuperReady] = useState(false);
  const [matchResult, setMatchResult] = useState<{ winner: number; score: number; arcadeDone?: boolean; unlockedUmbra?: boolean } | null>(null);
  const [arcadeStageIdx, setArcadeStageIdx] = useState(0);
  const [survivalStreak, setSurvivalStreak] = useState(0);
  const [progress, setProgress] = useState<SaveProgress>(DEFAULT_PROGRESS);
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);

  const handleRef = useRef<number>(0);
  const matchRef = useRef<MatchView | null>(null);
  const inputRef = useRef<InputState>(emptyInput());
  const trailHpRef = useRef<[number, number]>([1000, 1000]);
  const ladderRef = useRef<number[]>([]);
  const activeFightRef = useRef({ p1: 0, p2: 1, stage: 0, mode: 'arcade' as GameModeId });
  const resultRecordedRef = useRef(false);
  const picture = useSharedValue(createPicture(() => {}));

  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE).catch(() => {});
    void soundManager.init();
    void (async () => {
      const [p, s] = await Promise.all([loadProgress(), loadSettings()]);
      setProgress(p);
      setSettings(s);
      setLang(s.language);
      soundManager.setConfig(s.soundEnabled, s.musicEnabled);
      soundManager.playBgm('title');
    })();
  }, []);

  const updateSettings = useCallback((patch: Partial<GameSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      setLang(next.language);
      soundManager.setConfig(next.soundEnabled, next.musicEnabled);
      void saveSettings(next);
      return next;
    });
  }, []);

  const launchMatch = useCallback(
    (p1: number, p2: number, stageIdx: number, m: GameModeId, carryHp?: number) => {
      if (handleRef.current) clashEngine.destroy(handleRef.current);
      const h = clashEngine.create(p1, p2, stageIdx, modeToCode(m), settings.difficulty);
      if (carryHp && carryHp > 0) clashEngine.setP1Hp(h, carryHp);
      handleRef.current = h;
      const snap = clashEngine.snapshot(h);
      matchRef.current = snap;
      trailHpRef.current = [snap.fighters[0].hp, snap.fighters[1].hp];
      activeFightRef.current = { p1, p2, stage: stageIdx, mode: m };
      resultRecordedRef.current = false;
      inputRef.current = emptyInput();
      setMatchResult(null);
      setPaused(false);
      setSuperReady(snap.fighters[0].meter >= 100);
      setScreen('fight');
      soundManager.playBgm(STAGES[stageIdx % STAGES.length].music);
    },
    [settings.difficulty]
  );

  // Start attract-mode demo fight when on Title screen
  useEffect(() => {
    if (screen === 'title') {
      if (handleRef.current) clashEngine.destroy(handleRef.current);
      const h = clashEngine.create(0, 2, 0, 1, 1);
      handleRef.current = h;
      const snap = clashEngine.snapshot(h);
      matchRef.current = snap;
      trailHpRef.current = [snap.fighters[0].hp, snap.fighters[1].hp];
      soundManager.playBgm('title');
    } else if (screen === 'select') {
      soundManager.playBgm('select');
    }
  }, [screen]);

  // 60 Hz simulation & Skia draw loop
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let acc = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      acc += dt;

      const h = handleRef.current;
      if (h && !paused) {
        while (acc >= 1 / 60) {
          acc -= 1 / 60;
          const p1Bits = screen === 'fight' ? packInput(inputRef.current) : 0;
          const view = clashEngine.step(h, p1Bits, 0xffffffff);
          matchRef.current = view;

          // Smooth trailing damage bar
          for (let i = 0; i < 2; i++) {
            const hp = view.fighters[i].hp;
            if (trailHpRef.current[i] > hp) {
              trailHpRef.current[i] = Math.max(hp, trailHpRef.current[i] - 5);
            } else {
              trailHpRef.current[i] = hp;
            }
          }

          if (screen === 'fight') {
            for (const sfx of view.events) {
              soundManager.playSfx(sfx);
              if (settings.hapticsEnabled && (sfx === 'hit_heavy' || sfx === 'hit_super' || sfx === 'parry' || sfx === 'ko')) {
                void Haptics.impactAsync(sfx === 'ko' || sfx === 'hit_super' ? Haptics.ImpactFeedbackStyle.Heavy : Haptics.ImpactFeedbackStyle.Medium);
              }
            }
            const readyNow = view.fighters[0].meter >= 100;
            setSuperReady((prev) => (prev === readyNow ? prev : readyNow));

            if (view.phase === 'match_end' && !resultRecordedRef.current) {
              resultRecordedRef.current = true;
              const won = view.winner === 0;
              if (won) soundManager.playBgm('victory');
              const cur = activeFightRef.current;
              let arcadeDone = false;
              let unlockedUmbra = false;

              if (won) {
                const nextStreak = cur.mode === 'survival' ? survivalStreak + 1 : survivalStreak;
                if (cur.mode === 'survival') setSurvivalStreak(nextStreak);
                if (cur.mode === 'arcade' && arcadeStageIdx >= ladderRef.current.length - 1) {
                  arcadeDone = true;
                }
                setProgress((prev) => {
                  unlockedUmbra = arcadeDone && !prev.umbraUnlocked;
                  const next: SaveProgress = {
                    arcadeClears: arcadeDone ? { ...prev.arcadeClears, [FIGHTERS[cur.p1].id]: true } : prev.arcadeClears,
                    bestArcadeScore: Math.max(prev.bestArcadeScore, view.score),
                    bestSurvivalStreak: Math.max(prev.bestSurvivalStreak, nextStreak),
                    totalWins: prev.totalWins + 1,
                    umbraUnlocked: prev.umbraUnlocked || arcadeDone,
                  };
                  void saveProgress(next);
                  return next;
                });
              }
              setMatchResult({ winner: view.winner, score: view.score, arcadeDone, unlockedUmbra });
            }
          } else if (view.phase === 'match_end') {
            // Restart attract demo loop seamlessly
            clashEngine.destroy(h);
            const pA = Math.floor(Math.random() * FIGHTERS.length);
            const pB = (pA + 1 + Math.floor(Math.random() * (FIGHTERS.length - 1))) % FIGHTERS.length;
            const st = Math.floor(Math.random() * STAGES.length);
            handleRef.current = clashEngine.create(pA, pB, st, 1, 1);
            break;
          }
        }
      }

      const m = matchRef.current;
      if (m && width > 0 && height > 0) {
        const tHp: [number, number] = [trailHpRef.current[0], trailHpRef.current[1]];
        picture.value = createPicture((canvas) => {
          drawMatch(canvas, m, width, height, pixelFont, tHp);
        });
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [screen, paused, width, height, pixelFont, picture, settings.hapticsEnabled, arcadeStageIdx, survivalStreak]);

  const handleStartFromSelect = (p1: number, p2: number, stageIdx: number) => {
    soundManager.playSfx('menu_select');
    if (mode === 'arcade') {
      const others = FIGHTERS.filter((f) => f.index !== p1 && !f.boss).map((f) => f.index);
      const ladder = [...others, 5]; // 5 challengers + Umbra final boss!
      ladderRef.current = ladder;
      setArcadeStageIdx(0);
      const firstOpp = ladder[0];
      launchMatch(p1, firstOpp, FIGHTERS[firstOpp].homeStage, 'arcade');
    } else if (mode === 'survival') {
      setSurvivalStreak(0);
      const opp = (p1 + 1) % FIGHTERS.length;
      launchMatch(p1, opp, FIGHTERS[opp].homeStage, 'survival');
    } else {
      launchMatch(p1, p2, stageIdx, mode);
    }
  };

  const handleNextChallenger = () => {
    const cur = activeFightRef.current;
    if (cur.mode === 'arcade') {
      const nextIdx = arcadeStageIdx + 1;
      if (nextIdx < ladderRef.current.length) {
        setArcadeStageIdx(nextIdx);
        const opp = ladderRef.current[nextIdx];
        launchMatch(cur.p1, opp, FIGHTERS[opp].homeStage, 'arcade');
        return;
      }
      setScreen('title');
      return;
    }
    if (cur.mode === 'survival') {
      const m = matchRef.current;
      const curHp = m ? m.fighters[0].hp : 500;
      const maxHp = m ? m.fighters[0].maxHp : 1000;
      const healed = Math.min(maxHp, curHp + Math.round(maxHp * 0.35));
      const nextOpp = (cur.p2 + 1) % FIGHTERS.length;
      launchMatch(cur.p1, nextOpp, FIGHTERS[nextOpp].homeStage, 'survival', healed);
    }
  };

  const handleRematch = () => {
    const cur = activeFightRef.current;
    if (cur.mode === 'survival') setSurvivalStreak(0);
    launchMatch(cur.p1, cur.p2, cur.stage, cur.mode);
  };

  return (
    <View style={styles.root}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Picture picture={picture} />
      </Canvas>

      {screen === 'fight' && !paused && !matchResult && (
        <FightTouchControls inputRef={inputRef} superReady={superReady} onPause={() => setPaused(true)} />
      )}

      {screen === 'title' && (
        <TitleScreen
          progress={progress}
          settings={settings}
          onSelectMode={(m) => {
            soundManager.playSfx('menu_select');
            setMode(m);
            setScreen('select');
          }}
          onUpdateSettings={updateSettings}
        />
      )}

      {screen === 'select' && (
        <SelectScreen
          mode={mode}
          progress={progress}
          onBack={() => {
            soundManager.playSfx('menu_move');
            setScreen('title');
          }}
          onStartMatch={handleStartFromSelect}
        />
      )}

      {/* Pause Modal */}
      {screen === 'fight' && paused && (
        <View style={styles.modalBackdrop}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>{tr('PAUSE')}</Text>
            <Pressable style={styles.modalBtn} onPress={() => setPaused(false)}>
              <Text style={styles.modalBtnTxt}>{tr('RESUME')}</Text>
            </Pressable>
            <Pressable style={styles.modalBtn} onPress={handleRematch}>
              <Text style={styles.modalBtnTxt}>{tr('REMATCH')}</Text>
            </Pressable>
            <Pressable style={[styles.modalBtn, styles.modalBtnExit]} onPress={() => { setPaused(false); setScreen('title'); }}>
              <Text style={styles.modalBtnTxt}>{tr('MAIN MENU')}</Text>
            </Pressable>
          </View>
        </View>
      )}

      {/* Post-Match Overlay */}
      {screen === 'fight' && matchResult && (
        <View style={styles.modalBackdrop}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              {matchResult.arcadeDone
                ? `👑 ${tr('ARCADE CHAMPION!')}`
                : matchResult.winner === 0
                  ? tr('YOU WIN!')
                  : tr('DEFEAT')}
            </Text>
            {matchResult.unlockedUmbra && <Text style={styles.unlockBanner}>★ {tr('UMBRA UNLOCKED!')}</Text>}
            <Text style={styles.scoreSub}>
              {tr('SCORE')}: {matchResult.score}
              {activeFightRef.current.mode === 'survival' ? ` • ${tr('WIN STREAK')}: ${survivalStreak}` : ''}
            </Text>
            {matchResult.winner === 0 &&
              ((activeFightRef.current.mode === 'arcade' && !matchResult.arcadeDone) ||
                activeFightRef.current.mode === 'survival') && (
                <Pressable style={[styles.modalBtn, styles.modalBtnGold]} onPress={handleNextChallenger}>
                  <Text style={[styles.modalBtnTxt, { color: '#0f172a' }]}>{tr('NEXT CHALLENGER')} ▶</Text>
                </Pressable>
              )}
            <Pressable style={styles.modalBtn} onPress={handleRematch}>
              <Text style={styles.modalBtnTxt}>{tr('REMATCH')}</Text>
            </Pressable>
            <Pressable style={[styles.modalBtn, styles.modalBtnExit]} onPress={() => setScreen('title')}>
              <Text style={styles.modalBtnTxt}>{tr('MAIN MENU')}</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#070914',
  },
  modalBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(6, 8, 22, 0.78)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    width: 340,
    backgroundColor: '#0f172a',
    borderWidth: 2,
    borderColor: '#facc15',
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
    gap: 10,
  },
  modalTitle: {
    color: '#fef08a',
    fontSize: 13,
    fontFamily: 'PressStart2P_400Regular',
    textAlign: 'center',
  },
  unlockBanner: {
    color: '#c084fc',
    fontSize: 9,
    fontFamily: 'PressStart2P_400Regular',
  },
  scoreSub: {
    color: '#cbd5e1',
    fontSize: 8,
    fontFamily: 'PressStart2P_400Regular',
    marginBottom: 4,
  },
  modalBtn: {
    width: '100%',
    backgroundColor: '#1e293b',
    borderWidth: 1.5,
    borderColor: '#38bdf8',
    borderRadius: 8,
    paddingVertical: 11,
    alignItems: 'center',
  },
  modalBtnGold: {
    backgroundColor: '#facc15',
    borderColor: '#fef08a',
  },
  modalBtnExit: {
    borderColor: '#64748b',
  },
  modalBtnTxt: {
    color: '#ffffff',
    fontSize: 9,
    fontFamily: 'PressStart2P_400Regular',
  },
});
