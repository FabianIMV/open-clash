// ============================================================================
// Touch controls of the races. The pad and the rules are those of the matches:
// every touch belongs to the nearest button, and a tap that begins and ends
// between two pictures counts. Only the buttons change: the jump is the big
// one, under the thumb. They are fainter, because the way comes from there.
// ============================================================================

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { type EdgeInsets } from 'react-native-safe-area-context';
import { EMPTY_INPUT } from '../game/titans/run';
import type { RunInput } from '../game/titans/types';
import { INVERSE_FORM, isFusion } from '../game/types';
import { tr } from '../i18n';
import { C, Txt } from '../ui/kit';
import { aimOf, steerStick } from './stick';

interface Props {
  inputRef: React.MutableRefObject<RunInput>;
  /** Buttons touched since the last step. */
  tapsRef: React.MutableRefObject<RunInput>;
  superReady: boolean;
  powerReady: boolean;
  /** As `formOf` says. */
  form: number;
  /** What X and the dash still have to wait, from 1 to 0. */
  cool: SharedValue<number>;
  dashCool: SharedValue<number>;
  width: number;
  height: number;
  insets: EdgeInsets;
  onPause: () => void;
  onTouch: (what: 'pad' | 'button') => void;
}

type Key = 'jump' | 'hit' | 'shot' | 'dash' | 'best' | 'power' | 'invert';

interface Button {
  key: Key;
  letter: string;
  name: string;
  color: string;
  x: number;
  y: number;
  r: number;
}

/** What each Z does now. In a form, the other one fuses both. */
export function runTurn(key: 'power' | 'invert', form: number): string {
  const own = form === INVERSE_FORM ? 'invert' : 'power';
  return isFusion(form) || (form && key !== own) ? 'FUSION' : key === 'power' ? 'AWAKEN' : 'INVERSE';
}

/** The dark cover of a button that is not ready: it goes down as the time goes by. */
const Cover: React.FC<{ wait: SharedValue<number>; size: number }> = ({ wait, size }) => {
  const style = useAnimatedStyle(() => ({ height: size * wait.value }));
  return <Animated.View style={[styles.cover, style]} />;
};

export const RunControls: React.FC<Props> = ({ inputRef, tapsRef, superReady, powerReady, form, cool, dashCool, width, height, insets, onPause, onTouch }) => {
  const k = Math.max(0.85, Math.min(1.35, height / 390));
  const padR = 62 * k;
  const home = useMemo(() => ({ x: Math.max(insets.left, 10) + padR + 12 * k, y: height - Math.max(insets.bottom, 8) - padR - 10 * k }), [insets.left, insets.bottom, padR, height, k]);

  // ------------------------------------------------------------------ pad
  const knobX = useSharedValue(0);
  const knobY = useSharedValue(0);
  const aim = useSharedValue(0);
  const lit = useSharedValue(0);
  const padTouch = useRef<string | null>(null);

  const steer = useCallback(
    (px: number, py: number) => {
      const dx = px - home.x;
      const dy = py - home.y;
      const d = Math.hypot(dx, dy);
      const i = inputRef.current;
      const next = steerStick(dx, dy, i);
      const jumps = next.up && !i.up;
      if (jumps || (next.left && !i.left) || (next.right && !i.right) || (next.down && !i.down)) onTouch('pad');
      // A flick can begin and end between two pictures too
      if (jumps) tapsRef.current.up = true;
      if (next.down && !i.down) tapsRef.current.down = true;
      Object.assign(i, next);
      const to = aimOf(next);
      lit.value = to === null ? 0 : 1;
      if (to !== null) aim.value = to;
      const reach = to === null ? 0 : Math.min(d, padR * 0.6) / d;
      knobX.value = dx * reach;
      knobY.value = dy * reach;
    },
    [aim, home, inputRef, knobX, knobY, lit, onTouch, padR, tapsRef]
  );

  const letGo = useCallback(() => {
    padTouch.current = null;
    const i = inputRef.current;
    i.left = i.right = i.up = i.down = false;
    knobX.value = 0;
    knobY.value = 0;
    lit.value = 0;
  }, [inputRef, knobX, knobY, lit]);

  useEffect(letGo, [letGo, home]);

  // The system can take a finger away without telling: whatever a missing
  // finger was holding is released with the next touch
  const held = useRef(new Map<string, Key>());
  const forgetMissing = (e: GestureResponderEvent) => {
    const here = new Set(Array.from(e.nativeEvent.touches, (t) => String(t.identifier)));
    if (padTouch.current !== null && !here.has(padTouch.current)) letGo();
    for (const id of held.current.keys()) if (!here.has(id)) held.current.delete(id);
    refresh();
  };

  const padStart = (e: GestureResponderEvent) => {
    forgetMissing(e);
    if (padTouch.current !== null) return;
    const t = e.nativeEvent.changedTouches[0] ?? e.nativeEvent;
    padTouch.current = String(t.identifier);
    steer(t.pageX, t.pageY);
  };
  const padMove = (e: GestureResponderEvent) => {
    for (const t of e.nativeEvent.changedTouches) if (String(t.identifier) === padTouch.current) steer(t.pageX, t.pageY);
  };
  const padEnd = (e: GestureResponderEvent) => {
    for (const t of e.nativeEvent.changedTouches) if (String(t.identifier) === padTouch.current) letGo();
  };

  // -------------------------------------------------------------- buttons
  const buttons: Button[] = useMemo(() => {
    const big = 40 * k;
    const r = 31 * k;
    const x = width - Math.max(insets.right, 10) - big - 6 * k;
    const y = height - Math.max(insets.bottom, 8) - big - 8 * k;
    return [
      { key: 'jump', letter: 'A', name: 'JUMP', color: '#1f86d6', x, y, r: big },
      { key: 'hit', letter: 'B', name: 'HIT', color: '#e0641f', x: x - 79 * k, y: y + 7 * k, r },
      { key: 'shot', letter: 'X', name: 'POWER', color: '#8443d6', x: x - 71 * k, y: y - 66 * k, r },
      { key: 'dash', letter: 'Y', name: 'DASH', color: '#1f9d63', x: x + 5 * k, y: y - 79 * k, r },
      { key: 'best', letter: '★', name: 'SUPER', color: '#e0a012', x: x - 147 * k, y: y - 26 * k, r: r * 0.9 },
      { key: 'power', letter: 'Z', name: 'AWAKEN', color: '#d6336c', x: x - 141 * k, y: y - 98 * k, r: r * 0.9 },
      // The same letter, turned around
      { key: 'invert', letter: 'Z', name: 'INVERSE', color: '#14101f', x: x - 213 * k, y: y - 62 * k, r: r * 0.9 },
    ];
  }, [width, height, insets.right, insets.bottom, k]);

  const [down, setDown] = useState('');
  const refresh = () => {
    const keys = new Set(held.current.values());
    for (const b of buttons) inputRef.current[b.key] = keys.has(b.key);
    const next = [...keys].sort().join();
    setDown((prev) => (prev === next ? prev : next));
  };
  const nearest = (px: number, py: number): Key | null => {
    let best: Button | null = null;
    let bd = 1.75; // In radii
    for (const b of buttons) {
      const d = Math.hypot(px - b.x, py - b.y) / b.r;
      if (d < bd) {
        bd = d;
        best = b;
      }
    }
    return best?.key ?? null;
  };
  const press = (e: GestureResponderEvent) => {
    for (const t of e.nativeEvent.changedTouches) {
      const key = nearest(t.pageX, t.pageY);
      if (key && held.current.get(String(t.identifier)) !== key) {
        tapsRef.current[key] = true;
        onTouch('button');
      }
      if (key) held.current.set(String(t.identifier), key);
      else held.current.delete(String(t.identifier));
    }
    refresh();
  };
  const pressStart = (e: GestureResponderEvent) => {
    forgetMissing(e);
    press(e);
  };
  const release = (e: GestureResponderEvent) => {
    for (const t of e.nativeEvent.changedTouches) held.current.delete(String(t.identifier));
    refresh();
  };

  // Nothing stays pressed when the controls go away
  useEffect(
    () => () => {
      Object.assign(inputRef.current, EMPTY_INPUT);
      Object.assign(tapsRef.current, EMPTY_INPUT);
    },
    [inputRef, tapsRef]
  );

  const knobStyle = useAnimatedStyle(() => ({ transform: [{ translateX: knobX.value }, { translateY: knobY.value }] }));
  const aimStyle = useAnimatedStyle(() => ({ opacity: lit.value, transform: [{ rotate: `${aim.value}deg` }] }));
  const knob = padR * 0.78;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <View testID="pad" style={[styles.zone, { left: 0, width: width * 0.45, top: height * 0.3 }]} onTouchStart={padStart} onTouchMove={padMove} onTouchEnd={padEnd} onTouchCancel={padEnd} />
      <View testID="buttons" style={[styles.zone, { right: 0, width: width * 0.45, top: height * 0.3 }]} onTouchStart={pressStart} onTouchMove={press} onTouchEnd={release} onTouchCancel={release} />

      <View pointerEvents="none" testID="pad-ring" style={[styles.pad, { left: home.x - padR, top: home.y - padR, width: padR * 2, height: padR * 2, borderRadius: padR }]}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <View key={deg} style={[styles.spoke, { transform: [{ rotate: `${deg}deg` }] }]}>
            <Txt size={(deg % 90 ? 9 : 12) * k} color={`rgba(255,255,255,${deg % 90 ? 0.5 : 0.75})`}>
              ▶
            </Txt>
          </View>
        ))}
        <Animated.View style={[styles.spoke, aimStyle]}>
          <Txt size={14 * k} color={C.gold}>
            ▶
          </Txt>
        </Animated.View>
        <Animated.View style={[styles.knob, { width: knob, height: knob, borderRadius: knob / 2 }, knobStyle]} />
      </View>

      {buttons.map((b) => {
        const on = down.split(',').includes(b.key);
        const turns = b.key === 'power' || b.key === 'invert';
        const ready = (b.key === 'best' && superReady) || (turns && powerReady);
        const turn = b.key === 'power' || b.key === 'invert' ? runTurn(b.key, ready ? form : 0) : b.name;
        const fuses = ready && turn === 'FUSION';
        const off = (b.key === 'best' || turns) && !ready;
        const wait = b.key === 'shot' ? cool : b.key === 'dash' ? dashCool : null;
        return (
          <View
            key={b.key}
            testID={`run-${b.key}`}
            pointerEvents="none"
            style={[
              styles.btn,
              { left: b.x - b.r, top: b.y - b.r + (on ? 3 : 0), width: b.r * 2, height: b.r * 2, borderRadius: b.r, backgroundColor: fuses ? FUSED : b.color, opacity: off ? 0.24 : on ? 1 : ready ? 0.9 : 0.64 },
              ready && styles.ready,
              fuses && styles.fuses,
            ]}
          >
            {wait && <Cover wait={wait} size={b.r * 2} />}
            <Txt size={(b.key === 'jump' ? 18 : 14) * k} style={b.key === 'invert' && styles.turned}>
              {b.letter}
            </Txt>
            <Txt size={(b.key === 'jump' ? 6.5 : 5.5) * k} lines={1}>
              {tr(turn)}
            </Txt>
          </View>
        );
      })}

      <View accessibilityRole="button" accessibilityLabel={tr('PAUSE')} testID="pause" style={[styles.pause, { top: Math.max(insets.top, 0) + 4, right: Math.max(insets.right, 0) + 6 }]} onTouchEnd={onPause}>
        <View style={styles.pauseBar} />
        <View style={styles.pauseBar} />
      </View>
    </View>
  );
};

/** Both forms in one. */
const FUSED = '#8a1fd0';

const styles = StyleSheet.create({
  zone: { position: 'absolute', bottom: 0 },
  pad: {
    position: 'absolute',
    backgroundColor: 'rgba(10, 10, 24, 0.3)',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.32)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spoke: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, paddingRight: 7, alignItems: 'flex-end', justifyContent: 'center' },
  knob: { backgroundColor: 'rgba(255, 255, 255, 0.3)', borderWidth: 2, borderColor: 'rgba(255, 255, 255, 0.55)' },
  btn: { position: 'absolute', borderWidth: 3, borderColor: 'rgba(255, 255, 255, 0.6)', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  cover: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(6, 6, 20, 0.62)' },
  turned: { transform: [{ scaleX: -1 }] },
  ready: { borderColor: C.cream, borderWidth: 4 },
  fuses: { borderColor: C.gold, borderWidth: 5 },
  pause: { position: 'absolute', width: 48, height: 44, flexDirection: 'row', gap: 5, alignItems: 'center', justifyContent: 'center' },
  pauseBar: { width: 6, height: 16, backgroundColor: 'rgba(255, 255, 255, 0.8)', borderWidth: 1, borderColor: C.ink },
});
