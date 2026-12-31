// ============================================================================
// Touch controls. The left side of the screen is one big pad that never
// moves; on the right, every touch belongs to the nearest button, so thumbs
// can slide from one to another and miss by a little.
// ============================================================================

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { type EdgeInsets } from 'react-native-safe-area-context';
import { type GiantCall } from '../game/giants';
import { INVERSE_FORM, isFusion, LAST_PHASE, type InputState } from '../game/types';
import { tr } from '../i18n';
import { C, Txt } from '../ui/kit';
import { aimOf, steerStick } from './stick';

interface Props {
  inputRef: React.MutableRefObject<InputState>;
  /** Buttons touched since the engine last looked: a quick tap can begin and end between two frames. */
  tapsRef: React.MutableRefObject<InputState>;
  superReady: boolean;
  powerReady: boolean;
  /** From phase 2 on, and in the fusions: down and the star is an Ultra. */
  ultra: boolean;
  /** The form it is in, as `formOf` says, and its phase: what the two Z do depends on them. */
  form: number;
  level: number;
  /** What the button of the giant does now. */
  giant: GiantCall;
  width: number;
  height: number;
  insets: EdgeInsets;
  onPause: () => void;
  /** Answers the thumb at once, before the engine moves: a new direction or a button. */
  onTouch: (what: 'pad' | 'button') => void;
}

type Key = 'light' | 'heavy' | 'special' | 'dash' | 'superMove' | 'power' | 'invert' | 'giant';

interface Button {
  key: Key;
  letter: string;
  name: string;
  color: string;
  x: number;
  y: number;
  r: number;
}

/** With the bar full inside a form, its own button goes up a phase and the other one fuses both. In a fusion, either goes up. */
export function turnName(key: 'power' | 'invert', form: number, level: number): string {
  if (!form) return key === 'power' ? 'AWAKEN' : 'INVERSE';
  const own = form === INVERSE_FORM ? 'invert' : 'power';
  return isFusion(form) || key === own ? `PHASE ${Math.min(level + 1, LAST_PHASE)}` : 'FUSION';
}

export const FightTouchControls: React.FC<Props> = ({ inputRef, tapsRef, superReady, powerReady, ultra, form, level, giant, width, height, insets, onPause, onTouch }) => {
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
      Object.assign(i, next);
      // A flick up can begin and end between two frames too
      if (jumps) Object.assign(tapsRef.current, { up: true, left: next.left, right: next.right });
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

  // The system can take a finger away without telling (its own gestures do):
  // whatever a missing finger was holding is released with the next touch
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
    const right = width - Math.max(insets.right, 10);
    const bottom = height - Math.max(insets.bottom, 8);
    const r = 31 * k;
    const g = 70 * k;
    const x = right - r - 8 * k;
    const y = bottom - r - 10 * k;
    return [
      { key: 'light', letter: 'A', name: 'LIGHT', color: '#1f86d6', x: x - g * 1.04, y, r },
      { key: 'heavy', letter: 'B', name: 'HEAVY', color: '#e0641f', x, y: y - g * 0.34, r },
      { key: 'special', letter: 'X', name: 'SPECIAL', color: '#8443d6', x: x - g * 1.04, y: y - g, r },
      { key: 'dash', letter: 'Y', name: 'PARRY', color: '#1f9d63', x, y: y - g * 1.34, r },
      { key: 'superMove', letter: '★', name: 'SUPER', color: '#e0a012', x: x - g * 2.02, y: y - g * 0.42, r: r * 0.92 },
      { key: 'power', letter: 'Z', name: 'AWAKEN', color: '#d6336c', x: x - g * 2.02, y: y - g * 1.42, r: r * 0.92 },
      // The same letter, turned around
      { key: 'invert', letter: 'Z', name: 'INVERSE', color: '#14101f', x: x - g * 2.96, y: y - g * 0.94, r: r * 0.92 },
      { key: 'giant', letter: 'G', name: 'GIANT', color: '#0f8f8a', x: x - g * 2.98, y: y + g * 0.06, r: r * 0.92 },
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
      const i = inputRef.current;
      (Object.keys(i) as Array<keyof InputState>).forEach((key) => {
        i[key] = false;
      });
    },
    [inputRef]
  );

  const knobStyle = useAnimatedStyle(() => ({ transform: [{ translateX: knobX.value }, { translateY: knobY.value }] }));
  const aimStyle = useAnimatedStyle(() => ({ opacity: lit.value, transform: [{ rotate: `${aim.value}deg` }] }));
  const knob = padR * 0.78;
  const pauseTop = Math.max(insets.top, 0) + 62 * k;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <View
        testID="pad"
        style={[styles.zone, { left: 0, width: width * 0.45, top: height * 0.3 }]}
        onTouchStart={padStart}
        onTouchMove={padMove}
        onTouchEnd={padEnd}
        onTouchCancel={padEnd}
      />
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
        const on = down.includes(b.key);
        const ready = (b.key === 'superMove' && superReady) || ((b.key === 'power' || b.key === 'invert') && powerReady) || (b.key === 'giant' && giant !== '' && giant !== 'busy');
        const two = b.key === 'superMove' && ultra;
        // What it does right now, only when it can be pressed
        const turn = (b.key === 'power' || b.key === 'invert') && ready ? turnName(b.key, form, level) : '';
        const fuses = turn === 'FUSION';
        const off = (b.key === 'superMove' || b.key === 'power' || b.key === 'invert' || b.key === 'giant') && !ready;
        const called = b.key === 'giant' && ready ? giant : '';
        return (
          <View
            key={b.key}
            pointerEvents="none"
            style={[
              styles.btn,
              { left: b.x - b.r, top: b.y - b.r + (on ? 3 : 0), width: b.r * 2, height: b.r * 2, borderRadius: b.r, backgroundColor: fuses ? FUSED : b.color, opacity: off ? 0.28 : on ? 1 : 0.74 },
              ready && styles.ready,
              fuses && styles.fuses,
            ]}
          >
            <Txt size={(two ? 11 : 14) * k} style={b.key === 'invert' && styles.turned}>
              {two ? '▼★' : b.letter}
            </Txt>
            <Txt size={5.5 * k} lines={1}>
              {tr(two ? 'ULTRA' : turn || called || b.name)}
            </Txt>
          </View>
        );
      })}

      <View accessibilityRole="button" accessibilityLabel={tr('PAUSE')} testID="pause" style={[styles.pause, { top: pauseTop, left: width / 2 - 24 }]} onTouchEnd={onPause}>
        <View style={styles.pauseBar} />
        <View style={styles.pauseBar} />
      </View>
    </View>
  );
};

/** Both forms in one: neither the color of one button nor that of the other. */
const FUSED = '#8a1fd0';

const styles = StyleSheet.create({
  zone: { position: 'absolute', bottom: 0 },
  pad: {
    position: 'absolute',
    backgroundColor: 'rgba(10, 10, 24, 0.36)',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.32)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spoke: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, paddingRight: 7, alignItems: 'flex-end', justifyContent: 'center' },
  knob: { backgroundColor: 'rgba(255, 255, 255, 0.3)', borderWidth: 2, borderColor: 'rgba(255, 255, 255, 0.55)' },
  btn: { position: 'absolute', borderWidth: 3, borderColor: 'rgba(255, 255, 255, 0.6)', alignItems: 'center', justifyContent: 'center' },
  turned: { transform: [{ scaleX: -1 }] },
  ready: { borderColor: C.cream, borderWidth: 4 },
  fuses: { borderColor: C.gold, borderWidth: 5 },
  pause: { position: 'absolute', width: 48, height: 34, flexDirection: 'row', gap: 5, alignItems: 'center', justifyContent: 'center' },
  pauseBar: { width: 6, height: 16, backgroundColor: 'rgba(255, 255, 255, 0.8)', borderWidth: 1, borderColor: C.ink },
});
