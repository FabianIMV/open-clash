// ============================================================================
// The world of the titans, from the map to the last blow. It is a screen of
// its own, with its own canvas and its own loop at 60 steps a second; the
// loop of `GameView` does nothing while this one is on.
// ============================================================================

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, BackHandler, Pressable, StyleSheet, View } from 'react-native';
import { Canvas, Picture, createPicture, type SkFont } from '@shopify/react-native-skia';
import { useSharedValue } from 'react-native-reanimated';
import { type EdgeInsets } from 'react-native-safe-area-context';

import { soundManager } from './audio/soundManager';
import { RunControls } from './controls/RunControls';
import { getSheet, prepare } from './game/render/assets';
import { TAPS, type Tap } from './game/rumble';
import { isUnlocked } from './game/story';
import { drawIntro, drawRace, drawVeil, prepareRace, prepareRealm, RunScene } from './game/titans/draw';
import { isOpen, REALMS, realmOf, starsOf } from './game/titans/realms';
import { RunRumble } from './game/titans/rumble';
import { EMPTY_INPUT, RunSim } from './game/titans/run';
import { RUN_SFX } from './game/titans/sounds';
import type { Act, RunInput, RunResult, TitanId } from './game/titans/types';
import { fighterAt } from './game/mix';
import { STAGES, type BgmTrackId, type GameSettings, type SaveProgress } from './game/types';
import { STRIP_H } from './ui/SelectScreen';
import { TitanMap } from './ui/TitanMap';
import { TitanCaught, TitanHelp, TitanPause, TitanResult, type TitanEnd } from './ui/TitanOverlays';

interface Props {
  progress: SaveProgress;
  settings: GameSettings;
  width: number;
  height: number;
  insets: EdgeInsets;
  font: SkFont | null;
  /** Who was chosen last in the rest of the game. */
  fighter: number;
  vibrate: (tap: Tap) => void;
  /** A race is over: whoever holds the save keeps it. */
  record: (r: RunResult) => void;
  onExit: () => void;
}

type Stage = 'map' | 'intro' | 'play';
type Cover = 'help' | 'pause' | 'caught' | null;

const STEP = 1 / 60;
const INTRO_FRAMES = 110;
/** Steps to see what happened before a menu covers it. */
const AFTER_LOSS = 55;
const AFTER_WIN = 130;

const MUSIC: Record<Act, BgmTrackId> = { run: 'titan_chase', climb: 'titan_climb', duel: 'titan_duel' };
const anySeed = () => Math.floor(Math.random() * 0x7fffffff);

/** The race that somebody is in. */
interface Race {
  sim: RunSim;
  scene: RunScene;
  rumble: RunRumble;
  act: Act;
  /** Its end is already on screen. */
  told: boolean;
}

function race(titan: TitanId, fighter: number, difficulty: 0 | 1 | 2, endless: boolean): Race {
  const sim = new RunSim({ titan, fighter, difficulty, endless, seed: anySeed() });
  return { sim, scene: new RunScene(sim), rumble: new RunRumble(), act: 'run', told: false };
}

/** The land of the map: nobody runs. The titan breathes, and now and then it roars. */
function idle(r: Race, steps: number): void {
  const w = r.sim;
  for (let i = 0; i < steps; i++) {
    w.frame++;
    w.runner.at++;
    w.titan.x = w.runner.x - 300 + Math.sin(w.frame * 0.012) * 14;
    w.titan.gait = (w.titan.gait + 0.0032) % 1;
    const beat = w.frame % 420;
    w.titan.mood = beat > 60 && beat < 170 ? 'roar' : 'chase';
    w.titan.moodAt = beat > 60 && beat < 170 ? beat - 60 : beat;
    r.scene.update(w);
  }
}

export const TitanView: React.FC<Props> = ({ progress, settings, width, height, insets, font, fighter, vibrate, record, onExit }) => {
  // The first one that has not fallen yet
  const [titan, setTitan] = useState<TitanId>(() => (REALMS.find((r, i) => isOpen(i, progress) && !starsOf(r.id, progress)) ?? REALMS[0]).id);
  const [who, setWho] = useState(() => (isUnlocked(fighterAt(fighter), progress) ? fighter : 0));
  const [stage, setStage] = useState<Stage>('map');
  const [cover, setCover] = useState<Cover>(null);
  const [end, setEnd] = useState<TitanEnd | null>(null);
  const [superReady, setSuperReady] = useState(false);
  const [powerReady, setPowerReady] = useState(false);
  const [form, setForm] = useState(0);
  const [, breakScreen] = useState(0);

  // The loop reads these without restarting
  const stageRef = useRef<Stage>('map');
  const stopped = useRef(false);
  const live = useRef<Race | null>(null);
  const land = useRef<{ key: string; race: Race } | null>(null);
  const chosen = useRef({ titan, who, endless: false });
  const introAge = useRef(0);
  const veilAge = useRef(0);
  const inputRef = useRef<RunInput>({ ...EMPTY_INPUT });
  const tapsRef = useRef<RunInput>({ ...EMPTY_INPUT });
  const progressRef = useRef(progress);
  const helped = useRef(Object.keys(progress.titans).length + Object.keys(progress.titanRuns).length > 0);
  progressRef.current = progress;
  stageRef.current = stage;
  stopped.current = cover !== null;
  chosen.current.titan = titan;
  chosen.current.who = who;

  const cool = useSharedValue(0);
  const dashCool = useSharedValue(0);
  const [blank] = useState(() => createPicture(() => {}));
  const picture = useSharedValue(blank);

  useEffect(() => {
    soundManager.playBgm('select');
  }, []);

  const touched = useCallback((what: 'pad' | 'button') => vibrate(what === 'pad' ? 'buzz' : 'heavy'), [vibrate]);

  const go = useCallback((to: Stage) => {
    stageRef.current = to;
    setStage(to);
  }, []);

  /** Shows a race from its first moment. */
  const enter = useCallback(
    (id: TitanId, endless: boolean) => {
      live.current = race(id, chosen.current.who, settings.difficulty, endless);
      chosen.current.endless = endless;
      introAge.current = 0;
      setTitan(id);
      setEnd(null);
      setCover(null);
      setSuperReady(false);
      setPowerReady(false);
      setForm(0);
      go('intro');
      soundManager.setPaused(false);
      soundManager.playSfx('menu_select');
      soundManager.playBgm(MUSIC.run);
    },
    [go, settings.difficulty]
  );

  const toMap = useCallback(() => {
    live.current = null;
    setEnd(null);
    setCover(null);
    go('map');
    soundManager.setPaused(false);
    soundManager.playSfx('menu_move');
    soundManager.playBgm('select');
  }, [go]);

  const exit = useCallback(() => {
    soundManager.setPaused(false);
    onExit();
  }, [onExit]);

  const pause = useCallback((on: boolean) => {
    setCover(on ? 'pause' : null);
    soundManager.setPaused(on);
    soundManager.playSfx('menu_move');
  }, []);

  const retry = () => {
    const r = live.current;
    if (!r) return;
    r.sim.retry();
    r.scene = new RunScene(r.sim);
    r.told = false;
    r.act = r.sim.act;
    setEnd(null);
    setCover(null);
    soundManager.playSfx('menu_select');
    soundManager.playBgm(MUSIC[r.act]);
  };

  /** The race is over, and what it was worth goes to the save. */
  const finish = useCallback(
    (r: Race) => {
      const run = r.sim.result();
      const p = progressRef.current;
      const before = run.endless ? (p.titanRuns[run.titan] ?? 0) : starsOf(run.titan, p);
      setEnd({ run, fighter: r.sim.fighter, form: r.sim.runner.form, before, opens: run.won && !run.endless && before === 0 });
      record(run);
    },
    [record]
  );

  // The app goes to the background: the race waits
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      const r = live.current;
      if (state !== 'active') {
        if (stageRef.current === 'play' && r && !r.told) setCover((c) => c ?? 'pause');
      } else if (stopped.current && stageRef.current === 'play') soundManager.setPaused(true);
    });
    return () => sub.remove();
  }, []);

  // Android's back button
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stage === 'map') exit();
      else if (stage === 'intro' || end || cover === 'caught') toMap();
      else if (cover === 'help') setCover(null);
      else pause(cover !== 'pause');
      return true;
    });
    return () => sub.remove();
  }, [stage, cover, end, exit, toMap, pause]);

  // ---------------------------------------------------------------- loop

  useEffect(() => {
    if (width <= 0 || height <= 0) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const size = { width, height };
    const margins = { left: insets.left, right: insets.right, top: insets.top };

    const stepRace = (r: Race): Tap | null => {
      const { sim } = r;
      sim.step(inputRef.current, tapsRef.current);
      Object.assign(tapsRef.current, EMPTY_INPUT);
      r.scene.update(sim);
      for (const e of sim.events) {
        const sfx = RUN_SFX[e];
        if (sfx) soundManager.playSfx(sfx);
      }
      if (sim.act !== r.act) {
        r.act = sim.act;
        soundManager.playBgm(MUSIC[r.act]);
      }
      if (sim.events.includes('won')) soundManager.playBgm('victory');
      if (!r.told && sim.phase === 'lost' && sim.phaseAt >= AFTER_LOSS) {
        r.told = true;
        if (sim.endless) finish(r);
        else setCover('caught');
      }
      if (!r.told && sim.phase === 'won' && sim.phaseAt >= AFTER_WIN) {
        r.told = true;
        finish(r);
      }
      return r.rumble.step(sim);
    };

    const play = (now: number) => {
      acc = Math.min(acc + Math.min(0.1, (now - last) / 1000), STEP * 4);
      last = now;
      let steps = 0;
      while (acc >= STEP) {
        acc -= STEP;
        steps++;
      }
      if (steps === 0) return;
      const { titan: id, who: f, endless } = chosen.current;

      if (stageRef.current === 'map') {
        const meta = fighterAt(f);
        const painted = prepareRealm(id, 7);
        if (painted >= 1 && !getSheet(meta.id, 0)) prepare(6, STAGES[meta.homeStage].id, [[meta.id, 0]]);
        const high = height - STRIP_H;
        if (painted < 1) {
          veilAge.current += steps;
          const age = veilAge.current;
          picture.value = createPicture((c) => drawVeil(c, id, width, high, age, painted), size);
          return;
        }
        veilAge.current = 0;
        const key = `${id}/${f}`;
        if (land.current?.key !== key) land.current = { key, race: race(id, f, 1, false) };
        const r = land.current.race;
        idle(r, steps);
        picture.value = createPicture((c) => drawRace(c, r.sim, r.scene, width, high, font, null), size);
        return;
      }

      const r = live.current;
      if (!r) return;
      if (stageRef.current === 'intro') {
        introAge.current += steps;
        const age = introAge.current;
        const done = prepareRace(id, f, 9);
        if (done >= 1 && age >= INTRO_FRAMES) {
          if (!helped.current) setCover('help');
          stopped.current = !helped.current;
          helped.current = true;
          go('play');
        } else {
          const shown = Math.min(done, age / INTRO_FRAMES);
          picture.value = createPicture((c) => drawIntro(c, id, f, width, height, font, age, shown, endless), size);
          return;
        }
      }
      if (!stopped.current) {
        // One tap per picture: when several steps run at once, the strongest
        let tap = -1;
        for (let i = 0; i < steps; i++) {
          const t = stepRace(r);
          if (t) tap = Math.max(tap, TAPS.indexOf(t));
        }
        if (tap >= 0) vibrate(TAPS[tap]);
        const me = r.sim.runner;
        setSuperReady(me.meter >= 100);
        setPowerReady(me.spirit >= 100);
        setForm(me.form);
        const wait = Math.max(0, me.cool / Math.max(1, me.coolTotal));
        if (wait !== cool.value) cool.value = wait;
        const dash = Math.min(1, Math.max(0, me.dashCool / 40));
        if (dash !== dashCool.value) dashCool.value = dash;
      }
      picture.value = createPicture((c) => drawRace(c, r.sim, r.scene, width, height, font, margins), size);
    };

    let failed = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      try {
        play(now);
        failed = 0;
      } catch (e) {
        console.error('A frame of the race broke:', e);
        failed++;
        try {
          // The race cannot go on: back to the map, with everything new
          if (failed === 1) {
            land.current = null;
            toMap();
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
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [width, height, insets.left, insets.right, insets.top, font, picture, cool, dashCool, vibrate, finish, toMap, go]);

  const next = REALMS[realmOf(titan).index + 1];
  const playing = stage === 'play' && !cover && !end;
  return (
    <View style={styles.root}>
      {/* Never memoize this Canvas, as in GameView: when iOS detaches its view,
          only a new render brings the picture back */}
      <Canvas style={StyleSheet.absoluteFill}>
        <Picture picture={picture} />
      </Canvas>

      {stage === 'map' && (
        <TitanMap
          titan={titan}
          fighter={who}
          progress={progress}
          insets={insets}
          width={width}
          onTitan={(id) => {
            soundManager.playSfx('menu_move');
            setTitan(id);
          }}
          onFighter={(i) => {
            soundManager.playSfx('menu_move');
            setWho(i);
          }}
          onRun={(endless) => enter(titan, endless)}
          onBack={exit}
        />
      )}

      {stage === 'intro' && (
        <Pressable
          accessibilityLabel={realmOf(titan).name}
          style={StyleSheet.absoluteFill}
          onPress={() => {
            introAge.current = Math.max(introAge.current, INTRO_FRAMES);
          }}
        />
      )}

      {playing && (
        <RunControls inputRef={inputRef} tapsRef={tapsRef} superReady={superReady} powerReady={powerReady} form={form} cool={cool} dashCool={dashCool} width={width} height={height} insets={insets} onPause={() => pause(true)} onTouch={touched} />
      )}

      {stage === 'play' && cover === 'help' && (
        <TitanHelp
          height={height}
          onDone={() => {
            soundManager.playSfx('menu_select');
            setCover(null);
          }}
        />
      )}
      {stage === 'play' && cover === 'pause' && !end && (
        <TitanPause height={height} endless={chosen.current.endless} onResume={() => pause(false)} onRestart={() => enter(titan, chosen.current.endless)} onMap={toMap} onExit={exit} />
      )}
      {stage === 'play' && cover === 'caught' && live.current && <TitanCaught titan={titan} climbing={live.current.sim.act} onRetry={retry} onMap={toMap} />}
      {stage === 'play' && end && (
        <TitanResult end={end} onNext={end.run.won && next ? () => enter(next.id, false) : null} onAgain={() => (end.run.endless ? retry() : enter(titan, false))} onMap={toMap} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#0a0a18',
  },
});
