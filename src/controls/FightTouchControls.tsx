// ============================================================================
// Touch controls. The left side of the screen is one big pad that never
// moves; on the right, every touch belongs to the nearest button, so thumbs
// can slide from one to another and miss by a little.
// ============================================================================

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { type EdgeInsets } from 'react-native-safe-area-context';
import type { InputState } from '../game/types';
import { tr } from '../i18n';
import { C, Txt } from '../ui/kit';

interface Props {
  inputRef: React.MutableRefObject<InputState>;
  /** Buttons touched since the engine last looked: a quick tap can begin and end between two frames. */
  tapsRef: React.MutableRefObject<InputState>;
  superReady: boolean;
  powerReady: boolean;
  /** Phase 2: down and the star is an Ultra. */
  ultra: boolean;
  width: number;
  height: number;
  insets: EdgeInsets;
  onPause: () => void;
  /** Answers the thumb at once, before the engine moves: a new direction or a button. */
  onTouch: (what: 'pad' | 'button') => void;
}

type Key = 'light' | 'heavy' | 'special' | 'dash' | 'superMove' | 'power';

interface Button {
  key: Key;
  letter: string;
  name: string;
  color: string;
  x: number;
  y: number;
  r: number;
}

const DEAD = 11;

export const FightTouchControls: React.FC<Props> = ({ inputRef, tapsRef, superReady, powerReady, ultra, width, height, insets, onPause, onTouch }) => {
  const k = Math.max(0.85, Math.min(1.35, height / 390));
  const padR = 62 * k;
  const home = useMemo(() => ({ x: Math.max(insets.left, 10) + padR + 12 * k, y: height - Math.max(insets.bottom, 8) - padR - 10 * k }), [insets.left, insets.bottom, padR, height, k]);

  // ------------------------------------------------------------------ pad
  const knobX = useSharedValue(0);
  const knobY = useSharedValue(0);
  const padTouch = useRef<string | null>(null);

  const steer = useCallback(
    (px: number, py: number) => {
      const dx = px - home.x;
      const dy = py - home.y;
      const d = Math.hypot(dx, dy);
      const i = inputRef.current;
      const was = { ...i };
      const on = d > DEAD;
      const c = on ? dx / d : 0;
      const s = on ? dy / d : 0;
      i.left = c < -0.4;
      i.right = c > 0.4;
      i.up = s < -0.55; // A bit stricter: nobody likes jumping by accident
      i.down = s > 0.42;
      if ((i.left && !was.left) || (i.right && !was.right) || (i.up && !was.up) || (i.down && !was.down)) onTouch('pad');
      const reach = Math.min(d, padR * 0.6);
      knobX.value = c * reach;
      knobY.value = s * reach;
    },
    [home, inputRef, knobX, knobY, onTouch, padR]
  );

  const letGo = useCallback(() => {
    padTouch.current = null;
    const i = inputRef.current;
    i.left = i.right = i.up = i.down = false;
    knobX.value = 0;
    knobY.value = 0;
  }, [inputRef, knobX, knobY]);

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
        {(['▲', '▼', '◀', '▶'] as const).map((a, i) => (
          <Txt
            key={a}
            size={12 * k}
            color="rgba(255,255,255,0.75)"
            style={[styles.arrow, i === 0 && { top: 5 }, i === 1 && { bottom: 5 }, i === 2 && { left: 8 }, i === 3 && { right: 8 }]}
          >
            {a}
          </Txt>
        ))}
        <Animated.View style={[styles.knob, { width: knob, height: knob, borderRadius: knob / 2 }, knobStyle]} />
      </View>

      {buttons.map((b) => {
        const on = down.includes(b.key);
        const ready = (b.key === 'superMove' && superReady) || (b.key === 'power' && powerReady);
        const two = b.key === 'superMove' && ultra;
        const off = (b.key === 'superMove' || b.key === 'power') && !ready;
        return (
          <View
            key={b.key}
            pointerEvents="none"
            style={[
              styles.btn,
              { left: b.x - b.r, top: b.y - b.r + (on ? 3 : 0), width: b.r * 2, height: b.r * 2, borderRadius: b.r, backgroundColor: b.color, opacity: off ? 0.28 : on ? 1 : 0.74 },
              ready && styles.ready,
            ]}
          >
            <Txt size={(two ? 11 : 14) * k}>{two ? '▼★' : b.letter}</Txt>
            <Txt size={5.5 * k} lines={1}>
              {tr(two ? 'ULTRA' : b.name)}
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
  arrow: { position: 'absolute' },
  knob: { backgroundColor: 'rgba(255, 255, 255, 0.3)', borderWidth: 2, borderColor: 'rgba(255, 255, 255, 0.55)' },
  btn: { position: 'absolute', borderWidth: 3, borderColor: 'rgba(255, 255, 255, 0.6)', alignItems: 'center', justifyContent: 'center' },
  ready: { borderColor: C.cream, borderWidth: 4 },
  pause: { position: 'absolute', width: 48, height: 34, flexDirection: 'row', gap: 5, alignItems: 'center', justifyContent: 'center' },
  pauseBar: { width: 6, height: 16, backgroundColor: 'rgba(255, 255, 255, 0.8)', borderWidth: 1, borderColor: C.ink },
});
