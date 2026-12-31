// ============================================================================
// Game shell: runs the Rust engine at 60 Hz, draws it, and moves between the
// title, the selection, the versus screen, the match and its results.
// ============================================================================

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, BackHandler, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Canvas, Picture, createPicture, useFont } from '@shopify/react-native-skia';
import { PressStart2P_400Regular, useFonts } from '@expo-google-fonts/press-start-2p';
import * as Haptics from 'expo-haptics';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useKeepAwake } from 'expo-keep-awake';
import { useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { soundManager } from './audio/soundManager';
import { FightTouchControls } from './controls/FightTouchControls';
import { clashEngine, CPU_INPUT } from './engine/jsEngine';
import { paintGiant, prepare } from './game/render/assets';
import { drawMatch, drawVersus, type HudInfo } from './game/render/renderer';
import { MatchScene } from './game/render/scene';
import { showcase, WITH_GIANT } from './game/render/showcase';
import { fighterAt, isMix, partsOf, putOnShelf, shelfOf, winsKey } from './game/mix';
import { DEFAULT_PROGRESS, mergeProgress, sameProgress } from './game/progress';
import { afterChapter, arcOf, arcToGoOn, chapterWon, fighterIndex, isUnlocked, stageIndex, rungOf, wonOf, type ArcId } from './game/story';
import { landscape, type Screen as Landscape } from './game/screen';
import { callOf, type GiantCall } from './game/giants';
import { Rumble, TAPS, type Tap } from './game/rumble';
import {
  FIGHTERS,
  formOf,
  INVERSE_FORM,
  isFusion,
  STAGES,
  packInput,
  type GameModeId,
  type GameSettings,
  ULTRA_PHASE,
  type InputState,
  type MatchView,
  type SaveProgress,
} from './game/types';
import { setLang } from './i18n';
import { phoneLanguage } from './i18n/phoneLanguage';
import { DEFAULT_SETTINGS, loadProgress, loadSettings, saveProgress, saveSettings } from './storage/saveStorage';
import { useCloud } from './storage/useCloud';
import { anyMix, ForgeScreen } from './ui/ForgeScreen';
import { PauseMenu, ResultPanel, type MatchResult } from './ui/Overlays';
import { SelectScreen, STRIP_H, type Picks } from './ui/SelectScreen';
import { SceneScreen, StoryScreen } from './ui/StoryScreen';
import { TitleScreen, TITLE_STRIP_H } from './ui/TitleScreen';
import { afterRun } from './game/titans/record';
import type { RunResult } from './game/titans/types';
import { TitanView } from './TitanView';

type Screen = 'title' | 'select' | 'forge' | 'story' | 'scene' | 'versus' | 'fight' | 'titans';
/** Screens where two fighters pose over a strip of buttons. */
const POSING: Screen[] = ['select', 'forge', 'story', 'scene'];

const STEP = 1 / 60;
const VERSUS_FRAMES = 100;
const MODE_CODES: Record<GameModeId, number> = { story: 0, arcade: 0, versus: 1, survival: 2, training: 3 };
const UMBRA = fighterIndex('umbra');
const BOSSES = FIGHTERS.filter((f) => f.boss).map((f) => f.index);
const LADDER = 5;

const emptyInput = (): InputState => ({ left: false, right: false, up: false, down: false, light: false, heavy: false, special: false, dash: false, superMove: false, power: false, invert: false, giant: false });
const anySeed = () => Math.floor(Math.random() * 0x10000);

function shuffled(list: number[]): number[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** The match on the canvas, whoever plays it. */
interface Session {
  handle: number;
  view: MatchView;
  scene: MatchScene;
  rumble: Rumble;
  p1: number;
  p2: number;
  stage: number;
  mode: GameModeId;
  /** Story and chapter it belongs to, from 0. */
  arc: ArcId;
  chapter: number;
  /** The rival is in its inverse form from the start. */
  wild: boolean;
  /** The longest combo of the player. */
  combo: number;
  label: string;
  ready: boolean;
  recorded: boolean;
}

/** The workshop: what is on the bench, and for whom it is. */
interface Bench {
  at: number;
  form: number;
  from: 'title' | 'select';
  slot: 'p1' | 'p2';
  /** Frames since the last change. */
  age: number;
}

/** An arcade ladder or a survival streak. */
interface Run {
  rivals: number[];
  at: number;
  score: number;
  streak: number;
}

export const GameView: React.FC = () => {
  useKeepAwake();
  const win = useWindowDimensions();
  const margins = useSafeAreaInsets();
  const seen = useRef<Landscape | null>(null);
  seen.current = landscape(win.width, win.height, margins, seen.current);
  const { width, height, insets } = seen.current;
  useFonts({ PressStart2P_400Regular });
  const pixelFont = useFont(PressStart2P_400Regular, 16);

  const [screen, setScreen] = useState<Screen>('title');
  const [mode, setMode] = useState<GameModeId>('arcade');
  const [picks, setPicks] = useState<Picks>({ p1: 0, p2: 1, stage: 0 });
  const [bench, setBench] = useState<Bench>({ at: 0, form: 0, from: 'title', slot: 'p1', age: 0 });
  /** Story, chapter, and which of its conversations is on. */
  const [arc, setArc] = useState<ArcId>('night');
  const [chapter, setChapter] = useState(0);
  const [talk, setTalk] = useState<'before' | 'after'>('before');
  /** The story that has just been finished, to say so on the list. */
  const [finished, setFinished] = useState<ArcId | null>(null);
  const [paused, setPaused] = useState(false);
  const [dummy, setDummy] = useState(0);
  const [superReady, setSuperReady] = useState(false);
  const [powerReady, setPowerReady] = useState(false);
  const [ultra, setUltra] = useState(false);
  /** The form and the phase of the player, for the names of the buttons. */
  const [form, setForm] = useState(0);
  const [level, setLevel] = useState(0);
  const [giant, setGiant] = useState<GiantCall>('');
  const [result, setResult] = useState<MatchResult | null>(null);
  const [progress, setProgress] = useState<SaveProgress>(DEFAULT_PROGRESS);
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);

  // The loop reads these without restarting
  const session = useRef<Session | null>(null);
  const run = useRef<Run>({ rivals: [], at: 0, score: 0, streak: 0 });
  const inputRef = useRef<InputState>(emptyInput());
  const tapsRef = useRef<InputState>(emptyInput());
  const progressRef = useRef(progress);
  const settingsRef = useRef(settings);
  const screenRef = useRef(screen);
  const pausedRef = useRef(paused);
  const picksRef = useRef({ ...picks, a: 999, b: 999 });
  const benchRef = useRef(bench);
  /** The rival of the chapter on screen waits in its inverse form. */
  const wildRef = useRef(false);
  const pickRival = mode === 'versus' || mode === 'training' || mode === 'story';
  const pickRivalRef = useRef(pickRival);
  const versusAge = useRef(0);
  screenRef.current = screen;
  pausedRef.current = paused;
  pickRivalRef.current = pickRival;
  wildRef.current = (screen === 'story' || screen === 'scene') && arcOf(arc).chapters[chapter]?.wild === true;
  const [, breakScreen] = useState(0);
  const [blank] = useState(() => createPicture(() => {}));
  const picture = useSharedValue(blank);

  const currentProgress = useCallback(() => progressRef.current, []);
  /** What other phones did goes on top of what this one has. */
  const joinProgress = useCallback((other: SaveProgress) => {
    const joined = mergeProgress(progressRef.current, other);
    if (sameProgress(joined, progressRef.current)) return;
    progressRef.current = joined;
    setProgress(joined);
    void saveProgress(joined);
  }, []);
  const cloud = useCloud(currentProgress, joinProgress);
  const { begin: beginCloud, sync: syncCloud } = cloud;

  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE).catch(() => {});
    void (async () => {
      const [p, s] = await Promise.all([loadProgress(), loadSettings(phoneLanguage)]);
      // A match may have been won while the phone was reading
      progressRef.current = mergeProgress(p, progressRef.current);
      settingsRef.current = s;
      setLang(s.language);
      setProgress(progressRef.current);
      setSettings(s);
      soundManager.setConfig(s.soundEnabled, s.musicEnabled);
      soundManager.playBgm('title');
      void beginCloud();
    })();
  }, [beginCloud]);

  const vibrate = useCallback((tap: Tap) => {
    if (!settingsRef.current.hapticsEnabled) return;
    const strong = tap === 'buzz';
    void Haptics.impactAsync(strong ? Haptics.ImpactFeedbackStyle.Heavy : (tap as Haptics.ImpactFeedbackStyle)).catch(() => {});
    if (strong) void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {});
  }, []);

  const touched = useCallback((what: 'pad' | 'button') => vibrate(what === 'pad' ? 'buzz' : 'heavy'), [vibrate]);

  const updateSettings = useCallback((patch: Partial<GameSettings>) => {
    const next = { ...settingsRef.current, ...patch };
    settingsRef.current = next;
    setLang(next.language);
    soundManager.setConfig(next.soundEnabled, next.musicEnabled);
    soundManager.playSfx('menu_move');
    // Switching it on lets you feel it (and know that the phone allows it)
    if (patch.hapticsEnabled) vibrate('buzz');
    void saveSettings(next);
    setSettings(next);
  }, [vibrate]);

  // ------------------------------------------------------------- matches

  const open = useCallback((p1: number, p2: number, stage: number, m: GameModeId, difficulty: number, rung: number, label: string, hp?: number, at = 0, story: ArcId = 'night') => {
    if (session.current) clashEngine.destroy(session.current.handle);
    const handle = clashEngine.create(p1, p2, stage, MODE_CODES[m], difficulty, rung, anySeed());
    if (hp) clashEngine.setP1Hp(handle, hp);
    const told = m === 'story' ? arcOf(story).chapters[at] : null;
    if (told?.boss) clashEngine.setBoss(handle);
    if (told?.wild) clashEngine.setWild(handle);
    const view = clashEngine.snapshot(handle);
    session.current = { handle, view, scene: new MatchScene(view), rumble: new Rumble(), p1, p2, stage, mode: m, arc: story, chapter: at, wild: told?.wild === true, combo: 0, label, ready: false, recorded: false };
  }, []);

  const openDemo = useCallback(() => {
    const [a, b] = shuffled(FIGHTERS.map((f) => f.index));
    open(a, b, Math.floor(Math.random() * STAGES.length), 'versus', 1, 0, '');
  }, [open]);

  const launch = useCallback(
    (p1: number, p2: number, stage: number, m: GameModeId, hp?: number, at = 0, story: ArcId = 'night') => {
      const r = run.current;
      const label = m === 'arcade' ? `STAGE ${r.at + 1}/${r.rivals.length}` : m === 'survival' ? `STREAK ${r.streak}` : m === 'training' ? 'TRAINING' : m === 'story' ? `CHAPTER ${at + 1}` : '';
      const rung = m === 'arcade' ? r.at : m === 'survival' ? r.streak : m === 'story' ? rungOf(at, story) : 0;
      open(p1, p2, stage, m, settingsRef.current.difficulty, rung, label, hp, at, story);
      inputRef.current = emptyInput();
      tapsRef.current = emptyInput();
      versusAge.current = 0;
      setResult(null);
      setPaused(false);
      setSuperReady(false);
      setPowerReady(false);
      setUltra(false);
      setForm(0);
      setLevel(0);
      setGiant('');
      setDummy(0);
      setScreen('versus');
      soundManager.setPaused(false);
      soundManager.playBgm(STAGES[stage].music);
    },
    [open]
  );

  const startRun = useCallback(
    (p1: number, m: 'arcade' | 'survival') => {
      const others = shuffled(FIGHTERS.filter((f) => f.index !== p1 && !f.boss).map((f) => f.index));
      const bosses = BOSSES.filter((b) => b !== p1);
      // Umbra waits at the end of the ladder; once he is yours, any boss may
      const last = progressRef.current.umbraUnlocked ? shuffled(bosses)[0] : UMBRA;
      const rivals = m === 'arcade' ? [...others.slice(0, LADDER), last] : shuffled([...others, ...bosses]);
      run.current = { rivals, at: 0, score: 0, streak: 0 };
      launch(p1, rivals[0], FIGHTERS[rivals[0]].homeStage, m);
    },
    [launch]
  );

  const start = () => {
    soundManager.playSfx('menu_select');
    if (mode === 'arcade' || mode === 'survival') startRun(picks.p1, mode);
    else launch(picks.p1, picks.p2, picks.stage, mode);
  };

  const next = () => {
    const s = session.current;
    if (!s) return;
    soundManager.playSfx('menu_select');
    if (s.mode === 'story') return openScene('after');
    const r = run.current;
    r.at++;
    const rival = r.rivals[r.at % r.rivals.length];
    const me = s.view.fighters[0];
    const healed = s.mode === 'survival' ? Math.min(me.maxHp, Math.max(1, me.hp) + Math.round(me.maxHp * 0.35)) : undefined;
    launch(s.p1, rival, FIGHTERS[rival].homeStage, s.mode, healed);
  };

  const rematch = () => {
    const s = session.current;
    if (!s) return;
    soundManager.playSfx('menu_select');
    if (s.mode === 'survival') return startRun(s.p1, 'survival');
    if (s.mode === 'arcade') run.current.score = 0; // Continues cost the score
    launch(s.p1, s.p2, s.stage, s.mode, undefined, s.chapter, s.arc);
  };

  const goTo = useCallback(
    (to: 'title' | 'select' | 'story') => {
      soundManager.playSfx('menu_move');
      soundManager.setPaused(false);
      soundManager.playBgm(to);
      setResult(null);
      setPaused(false);
      if (to === 'title') openDemo();
      setScreen(to);
    },
    [openDemo]
  );

  /** Shows the fighters and the arena of a chapter. */
  const openChapter = (i: number, id: ArcId = arc) => {
    const c = arcOf(id).chapters[i];
    setArc(id);
    setChapter(i);
    pick({ p1: fighterIndex(c.hero), p2: fighterIndex(c.rival), stage: stageIndex(c.stage) }, null);
  };

  /** The next chapter to win of a story, or the last one if it is over. */
  const openArc = (id: ArcId) => openChapter(Math.min(wonOf(id, progressRef.current), arcOf(id).chapters.length - 1), id);

  const openScene = (part: 'before' | 'after') => {
    setTalk(part);
    setFinished(null);
    setResult(null);
    if (part === 'after') soundManager.playBgm('story');
    setScreen('scene');
  };

  /** The conversation is over: to the match, or to the next chapter or story. */
  const endScene = () => {
    soundManager.playSfx('menu_select');
    if (talk === 'before') return launch(picks.p1, picks.p2, picks.stage, 'story', undefined, chapter, arc);
    const to = afterChapter(arc, chapter, progressRef.current);
    setFinished(chapter === arcOf(arc).chapters.length - 1 ? arc : null);
    openChapter(to.at, to.arc);
    setScreen('story');
  };

  const pause = useCallback((on: boolean) => {
    setPaused(on);
    soundManager.setPaused(on);
    soundManager.playSfx('menu_move');
  }, []);

  useEffect(() => {
    openDemo();
    return () => {
      if (session.current) clashEngine.destroy(session.current.handle);
      session.current = null;
    };
  }, [openDemo]);

  // ------------------------------------------------------------ workshop

  const work = useCallback((next: Bench) => {
    benchRef.current = next;
    setBench(next);
  }, []);

  const openBench = (from: Bench['from'], slot: Bench['slot']) => {
    soundManager.playSfx('menu_select');
    if (from === 'title') soundManager.playBgm('select');
    const now = picks[slot];
    const free = FIGHTERS.filter((f) => isUnlocked(f, progressRef.current));
    // It starts with the one in use, or with something to be surprised by
    work({ at: from === 'select' && isMix(fighterAt(now).id) ? now : anyMix(free), form: 0, from, slot, age: 0 });
    setScreen('forge');
  };

  const leaveBench = useCallback(() => {
    if (benchRef.current.from === 'title') return goTo('title');
    soundManager.playSfx('menu_move');
    setScreen('select');
  }, [goTo]);

  const keep = (place: number, at: number | null) => {
    soundManager.playSfx('menu_select');
    const after = { ...progressRef.current, forge: putOnShelf(progressRef.current, place, at) };
    progressRef.current = after;
    setProgress(after);
    void saveProgress(after);
    void syncCloud();
  };

  /** To fight with what is on the bench. If there is room, it is also kept. */
  const takeBench = () => {
    const { at, from, slot } = benchRef.current;
    const shelf = shelfOf(progressRef.current);
    if (isMix(fighterAt(at).id) && !shelf.includes(at) && shelf.includes(null)) keep(shelf.indexOf(null), at);
    else soundManager.playSfx('menu_select');
    if (from === 'title') setMode('versus');
    pick({ ...picks, [slot]: at }, slot);
    setScreen('select');
  };

  // The app goes to the background: the match waits
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      const s = session.current;
      if (state === 'active') {
        if (!pausedRef.current) soundManager.setPaused(false);
        void syncCloud();
        return;
      }
      soundManager.setPaused(true);
      if (screenRef.current === 'fight' && s && !s.recorded) setPaused(true);
    });
    return () => sub.remove();
  }, [syncCloud]);

  // Android's back button
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      // The world of the titans answers on its own
      if (screen === 'title' || screen === 'titans') return false;
      if (screen === 'scene') goTo('story');
      else if (screen === 'forge') leaveBench();
      else if (screen === 'select' || screen === 'story' || result) goTo('title');
      else if (screen === 'fight') pause(!paused);
      return true;
    });
    return () => sub.remove();
  }, [screen, paused, result, goTo, pause, leaveBench]);

  // ------------------------------------------------------------- results

  const finish = useCallback((s: Session) => {
    s.recorded = true;
    const won = s.view.winner === 0;
    const r = run.current;
    const before = progressRef.current;
    if (won) soundManager.playBgm('victory');
    if (won && s.mode === 'survival') r.streak++;
    if (s.mode === 'arcade') r.score += s.view.score;
    const arcadeDone = won && s.mode === 'arcade' && r.at >= r.rivals.length - 1;
    const score = s.mode === 'arcade' ? r.score : s.view.score;
    const counts = won && s.mode !== 'training';
    const me = winsKey(fighterAt(s.p1).id);
    const stats: SaveProgress = {
      ...before,
      arcadeClears: arcadeDone ? { ...before.arcadeClears, [me]: true } : before.arcadeClears,
      bestArcadeScore: s.mode === 'arcade' ? Math.max(before.bestArcadeScore, score) : before.bestArcadeScore,
      bestSurvivalStreak: s.mode === 'survival' ? Math.max(before.bestSurvivalStreak, r.streak) : before.bestSurvivalStreak,
      totalWins: before.totalWins + (counts ? 1 : 0),
      umbraUnlocked: before.umbraUnlocked || arcadeDone,
      fighterWins: counts ? { ...before.fighterWins, [me]: (before.fighterWins[me] ?? 0) + 1 } : before.fighterWins,
      bestCombo: s.mode === 'training' ? before.bestCombo : Math.max(before.bestCombo, s.combo),
    };
    const after = won && s.mode === 'story' ? chapterWon(s.arc, s.chapter, stats) : stats;
    progressRef.current = after;
    setProgress(after);
    setResult({
      won,
      mode: s.mode,
      p1: s.p1,
      p2: s.p2,
      looks: s.scene.looks,
      score,
      streak: r.streak,
      record: (after.bestArcadeScore > before.bestArcadeScore && (arcadeDone || !won)) || after.bestSurvivalStreak > before.bestSurvivalStreak,
      arcadeDone,
      unlocked: FIGHTERS.filter((f) => isUnlocked(f, after) && !isUnlocked(f, before)).map((f) => f.index),
    });
    void saveProgress(after).then((saved) => setResult((r) => r && { ...r, saved }));
    void syncCloud();
  }, [syncCloud]);

  const recordRun = useCallback((r: RunResult) => {
    const after = afterRun(progressRef.current, r);
    progressRef.current = after;
    setProgress(after);
    void saveProgress(after);
    void syncCloud();
  }, [syncCloud]);

  // ---------------------------------------------------------------- loop

  useEffect(() => {
    if (width <= 0 || height <= 0) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let frame = 0;
    let shown: Screen | null = null;
    let select: { key: string; scene: MatchScene } | null = null;

    const size = { width, height };
    const cast = (s: Session) => s.view.fighters.map((f, i) => [f.kind, s.scene.looks[i]] as [typeof f.kind, 0 | 1]);

    const stepMatch = (s: Session, playing: boolean): Tap | null => {
      s.view = clashEngine.step(s.handle, playing ? packInput(inputRef.current) | packInput(tapsRef.current) : CPU_INPUT, CPU_INPUT);
      tapsRef.current = emptyInput();
      s.scene.update(s.view);
      if (!playing) {
        if (s.view.phase === 'match_end') openDemo();
        return null;
      }
      for (const e of s.view.events) soundManager.playSfx(e);
      // The hits are counted on whoever takes them
      s.combo = Math.max(s.combo, s.view.fighters[1].comboHits);
      const full = s.view.fighters[0].meter >= 100;
      setSuperReady((prev) => (prev === full ? prev : full));
      const awakens = s.view.fighters[0].spirit >= 100;
      setPowerReady((prev) => (prev === awakens ? prev : awakens));
      const now = formOf(s.view.fighters[0]);
      const top = isFusion(now) || (s.view.fighters[0].power >= ULTRA_PHASE && now !== INVERSE_FORM);
      setUltra((prev) => (prev === top ? prev : top));
      setForm(now);
      setLevel(s.view.fighters[0].power);
      setGiant(callOf(s.view.giants[0], s.view.giants[1]));
      if (s.view.phase === 'match_end' && !s.recorded) finish(s);
      return s.rumble.step(s.view);
    };

    let failed = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      try {
        play(now);
        failed = 0;
      } catch (e) {
        console.error('A frame broke:', e);
        failed++;
        try {
          // The match cannot go on: back to the title with another one
          if (failed === 1) {
            select = null;
            goTo('title');
          }
        } catch {
          failed = 99;
        }
        if (failed > 20) {
          cancelAnimationFrame(raf);
          breakScreen(() => {
            throw e;
          });
        }
      }
    };

    const play = (now: number) => {
      acc = Math.min(acc + Math.min(0.1, (now - last) / 1000), STEP * 4);
      last = now;
      let steps = 0;
      while (acc >= STEP) {
        acc -= STEP;
        steps++;
      }
      const scr = screenRef.current;
      if (scr === 'titans' || (steps === 0 && scr === shown)) return;
      shown = scr;
      const s = session.current;
      frame += steps;

      if (POSING.includes(scr)) {
        const p = picksRef.current;
        p.a += steps;
        p.b += steps;
        const forging = scr === 'forge' ? benchRef.current : null;
        if (forging) forging.age += steps;
        const rival = pickRivalRef.current && !forging ? p.p2 : null;
        const view = forging ? showcase(forging.at, null, p.stage, frame, forging.age, 999, false, forging.form) : showcase(p.p1, rival, p.stage, frame, p.a, p.b, wildRef.current);
        const giant = forging?.form === WITH_GIANT;
        const key = `${forging?.at ?? p.p1}/${rival}/${giant}`;
        if (!select || select.key !== key) {
          select = { key, scene: new MatchScene(view) };
          select.scene.giants.x[0] = view.fighters[0].x - 36;
        }
        const { scene } = select;
        scene.camX = 540;
        scene.zoom = giant ? 1 : 1.3;
        scene.zoomX = 540;
        if (!giant || paintGiant(partsOf(view.fighters[0].kind).power, 6) >= 1) prepare(6, STAGES[p.stage].id, view.fighters.slice(0, rival === null ? 1 : 2).map((f, i) => [f.kind, scene.looks[i]] as [typeof f.kind, 0 | 1]));
        picture.value = createPicture((c) => drawMatch(c, view, scene, width, height - STRIP_H, pixelFont, null), size);
        return;
      }
      if (!s) return;

      if (scr === 'versus') {
        versusAge.current += steps;
        const age = versusAge.current;
        const done = prepare(9, STAGES[s.stage].id, cast(s));
        s.ready = done >= 1;
        if (s.ready && age >= VERSUS_FRAMES) setScreen('fight');
        const shownProgress = Math.min(done, age / VERSUS_FRAMES);
        picture.value = createPicture((c) => drawVersus(c, s.p1, s.p2, s.stage, s.label, width, height, pixelFont, age, shownProgress, s.wild), size);
        return;
      }

      const playing = scr === 'fight';
      if (!s.ready) {
        // Demo: the last picture stays until the next pair is painted
        s.ready = prepare(5, STAGES[s.stage].id, cast(s)) >= 1;
        if (!s.ready) return;
      }
      if (!(playing && pausedRef.current)) {
        // One tap per picture: when several steps run at once, the strongest
        let tap = -1;
        for (let i = 0; i < steps; i++) {
          const t = stepMatch(s, playing);
          if (t) tap = Math.max(tap, TAPS.indexOf(t));
        }
        if (tap >= 0) vibrate(TAPS[tap]);
      }
      const cur = session.current;
      if (!cur || !cur.ready) return;
      const info: HudInfo | null = playing
        ? { label: cur.label, insetLeft: insets.left, insetRight: insets.right, insetTop: insets.top, training: cur.mode === 'training' }
        : null;
      picture.value = createPicture((c) => {
        drawMatch(c, cur.view, cur.scene, width, playing ? height : height - TITLE_STRIP_H, pixelFont, info);
      }, size);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [width, height, insets.left, insets.right, insets.top, pixelFont, picture, finish, openDemo, goTo, vibrate]);

  // Without `changed`, everybody is already standing there
  const pick = useCallback((p: Picks, changed: 'p1' | 'p2' | 'stage' | null) => {
    if (changed) soundManager.playSfx('menu_move');
    const old = picksRef.current;
    picksRef.current = { ...p, a: changed === 'p1' ? 0 : changed ? old.a : 999, b: changed === 'p2' ? 0 : changed ? old.b : 999 };
    setPicks(p);
  }, []);

  const chooseMode = (m: GameModeId) => {
    soundManager.playSfx('menu_select');
    setMode(m);
    if (m === 'story') {
      soundManager.playBgm('story');
      setFinished(null);
      openArc(arcToGoOn(progress));
      return setScreen('story');
    }
    soundManager.playBgm('select');
    // A boss may not be available in this mode
    const p1 = !isUnlocked(fighterAt(picks.p1), progress) && m !== 'training' ? 0 : picks.p1;
    pick({ ...picks, p1 }, 'p1');
    setScreen('select');
  };

  const s = session.current;
  return (
    <View style={styles.root}>
      {/* Never memoize this Canvas: when iOS detaches its view, Skia throws the
          recording away, and only a new render of the Canvas brings it back */}
      <Canvas style={StyleSheet.absoluteFill}>
        <Picture picture={picture} />
      </Canvas>

      {screen === 'title' && (
        <TitleScreen progress={progress} cloud={cloud} settings={settings} insets={insets} width={width} height={height} onSelectMode={chooseMode} onUpdateSettings={updateSettings} onForge={() => openBench('title', 'p1')} onTitans={() => setScreen('titans')} />
      )}

      {screen === 'titans' && (
        <TitanView progress={progress} settings={settings} width={width} height={height} insets={insets} font={pixelFont} fighter={picks.p1} vibrate={vibrate} record={recordRun} onExit={() => goTo('title')} />
      )}

      {screen === 'select' && (
        <SelectScreen mode={mode} progress={progress} insets={insets} width={width} picks={picks} onPick={pick} onBack={() => goTo('title')} onStart={start} onForge={(slot) => openBench('select', slot)} first={pickRival && bench.from === 'select' ? bench.slot : 'p1'} />
      )}

      {screen === 'forge' && (
        <ForgeScreen
          progress={progress}
          insets={insets}
          width={width}
          height={height}
          at={bench.at}
          form={bench.form}
          open={bench.from === 'select' && (mode === 'training' || bench.slot === 'p2')}
          done={bench.from === 'title' ? 'FIGHT' : 'USE'}
          onChange={(at) => {
            soundManager.playSfx('menu_move');
            work({ ...benchRef.current, at, age: 0 });
          }}
          onForm={(form) => {
            soundManager.playSfx('menu_move');
            work({ ...benchRef.current, form, age: 0 });
          }}
          onKeep={keep}
          onBack={leaveBench}
          onDone={takeBench}
        />
      )}

      {screen === 'story' && (
        <StoryScreen
          arc={arc}
          progress={progress}
          finished={finished}
          at={chapter}
          insets={insets}
          onArc={(id) => {
            soundManager.playSfx('menu_move');
            setFinished(null);
            openArc(id);
          }}
          onPick={(i) => {
            soundManager.playSfx('menu_move');
            openChapter(i);
          }}
          onBack={() => goTo('title')}
          onStart={() => {
            soundManager.playSfx('menu_select');
            openScene('before');
          }}
        />
      )}

      {screen === 'scene' && (
        <SceneScreen key={`${arc}${chapter}${talk}`} chapter={arcOf(arc).chapters[chapter]} lines={arcOf(arc).chapters[chapter][talk]} insets={insets} onLine={() => soundManager.playSfx('menu_move')} onDone={endScene} />
      )}

      {screen === 'versus' && (
        <Pressable
          accessibilityLabel="VS"
          style={StyleSheet.absoluteFill}
          onPress={() => {
            versusAge.current = Math.max(versusAge.current, VERSUS_FRAMES);
          }}
        />
      )}

      {screen === 'fight' && !paused && !result && (
        <FightTouchControls inputRef={inputRef} tapsRef={tapsRef} superReady={superReady} powerReady={powerReady} ultra={ultra} form={form} level={level} giant={giant} width={width} height={height} insets={insets} onPause={() => pause(true)} onTouch={touched} />
      )}

      {screen === 'fight' && paused && !result && s && (
        <PauseMenu
          fighter={s.p1}
          mode={s.mode}
          dummy={dummy}
          height={height}
          onDummy={(d) => {
            soundManager.playSfx('menu_move');
            clashEngine.setDummy(s.handle, d);
            setDummy(d);
          }}
          onResume={() => pause(false)}
          onRematch={rematch}
          onFighters={() => goTo(mode === 'story' ? 'story' : 'select')}
          onExit={() => goTo('title')}
        />
      )}

      {screen === 'fight' && result && (
        <ResultPanel result={result} onNext={next} onRematch={rematch} onFighters={() => goTo(mode === 'story' ? 'story' : 'select')} onExit={() => goTo('title')} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0a0a18',
  },
});
