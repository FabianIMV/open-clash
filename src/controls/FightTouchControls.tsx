// ============================================================================
// Landscape arcade fighting touch controls (multi-touch D-pad + 4 buttons +
// glowing SUPER button when meter reaches 100%).
// ============================================================================

import React, { useRef } from 'react';
import { Pressable, StyleSheet, Text, View, type GestureResponderEvent } from 'react-native';
import { tr } from '../i18n';
import type { InputState } from '../game/types';

interface Props {
  inputRef: React.MutableRefObject<InputState>;
  superReady: boolean;
  onPause: () => void;
}

const PAD_SIZE = 136;

export const FightTouchControls: React.FC<Props> = ({ inputRef, superReady, onPause }) => {
  const padOrigin = useRef({ x: 0, y: 0 });

  const updateDpad = (e: GestureResponderEvent) => {
    const t = e.nativeEvent;
    const dx = t.locationX - PAD_SIZE / 2;
    const dy = t.locationY - PAD_SIZE / 2;
    const dead = 14;
    inputRef.current.left = dx < -dead;
    inputRef.current.right = dx > dead;
    inputRef.current.up = dy < -24;
    inputRef.current.down = dy > 22;
  };

  const releaseDpad = () => {
    inputRef.current.left = false;
    inputRef.current.right = false;
    inputRef.current.up = false;
    inputRef.current.down = false;
  };

  const bindBtn = (key: keyof InputState) => ({
    onTouchStart: () => {
      inputRef.current[key] = true;
    },
    onTouchEnd: () => {
      inputRef.current[key] = false;
    },
    onTouchCancel: () => {
      inputRef.current[key] = false;
    },
  });

  return (
    <View style={styles.overlay} pointerEvents="box-none">
      {/* Top-center subtle Pause trigger right below timer */}
      <Pressable style={styles.pauseBtn} onPress={onPause}>
        <Text style={styles.pauseTxt}>❚❚</Text>
      </Pressable>

      {/* Left thumb: Multi-directional Fighting D-Pad */}
      <View
        style={styles.dpadWrap}
        onLayout={(ev) => {
          padOrigin.current = { x: ev.nativeEvent.layout.x, y: ev.nativeEvent.layout.y };
        }}
        onTouchStart={updateDpad}
        onTouchMove={updateDpad}
        onTouchEnd={releaseDpad}
        onTouchCancel={releaseDpad}
      >
        <View style={styles.dpadRing}>
          <Text style={[styles.arrow, styles.arrowUp]}>▲</Text>
          <Text style={[styles.arrow, styles.arrowDown]}>▼</Text>
          <Text style={[styles.arrow, styles.arrowLeft]}>◀</Text>
          <Text style={[styles.arrow, styles.arrowRight]}>▶</Text>
          <View style={styles.dpadCenter} />
        </View>
      </View>

      {/* Right thumb: Fighting action diamond + SUPER trigger */}
      <View style={styles.actionsWrap} pointerEvents="box-none">
        {superReady && (
          <View style={[styles.btn, styles.btnSuper]} {...bindBtn('superMove')}>
            <Text style={styles.superTitle}>★ {tr('SUPER')}</Text>
          </View>
        )}
        <View style={styles.rowTop}>
          <View style={[styles.btn, styles.btnSpecial]} {...bindBtn('special')}>
            <Text style={styles.btnLetter}>X</Text>
            <Text style={styles.btnSub}>{tr('SPECIAL')}</Text>
          </View>
          <View style={[styles.btn, styles.btnParry]} {...bindBtn('dash')}>
            <Text style={styles.btnLetter}>Y</Text>
            <Text style={styles.btnSub}>{tr('PARRY')}</Text>
          </View>
        </View>
        <View style={styles.rowBot}>
          <View style={[styles.btn, styles.btnLight]} {...bindBtn('light')}>
            <Text style={styles.btnLetter}>A</Text>
            <Text style={styles.btnSub}>{tr('LIGHT')}</Text>
          </View>
          <View style={[styles.btn, styles.btnHeavy]} {...bindBtn('heavy')}>
            <Text style={styles.btnLetter}>B</Text>
            <Text style={styles.btnSub}>{tr('HEAVY')}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
  },
  pauseBtn: {
    position: 'absolute',
    top: 52,
    alignSelf: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.72)',
    borderColor: 'rgba(250, 204, 21, 0.65)',
    borderWidth: 1.5,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  pauseTxt: {
    color: '#fef08a',
    fontSize: 10,
    fontFamily: 'PressStart2P_400Regular',
  },
  dpadWrap: {
    position: 'absolute',
    left: 22,
    bottom: 24,
    width: PAD_SIZE,
    height: PAD_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dpadRing: {
    width: PAD_SIZE,
    height: PAD_SIZE,
    borderRadius: PAD_SIZE / 2,
    backgroundColor: 'rgba(15, 23, 42, 0.42)',
    borderWidth: 2,
    borderColor: 'rgba(148, 163, 184, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dpadCenter: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
  },
  arrow: {
    position: 'absolute',
    color: 'rgba(248, 250, 252, 0.8)',
    fontSize: 18,
  },
  arrowUp: { top: 10 },
  arrowDown: { bottom: 10 },
  arrowLeft: { left: 12 },
  arrowRight: { right: 12 },
  actionsWrap: {
    position: 'absolute',
    right: 22,
    bottom: 22,
    alignItems: 'center',
    gap: 8,
  },
  rowTop: {
    flexDirection: 'row',
    gap: 14,
  },
  rowBot: {
    flexDirection: 'row',
    gap: 14,
    marginRight: 20,
  },
  btn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnLight: {
    backgroundColor: 'rgba(14, 165, 233, 0.48)',
    borderColor: '#7dd3fc',
  },
  btnHeavy: {
    backgroundColor: 'rgba(249, 115, 22, 0.5)',
    borderColor: '#fdba74',
  },
  btnSpecial: {
    backgroundColor: 'rgba(147, 51, 234, 0.5)',
    borderColor: '#d8b4fe',
  },
  btnParry: {
    backgroundColor: 'rgba(16, 185, 129, 0.48)',
    borderColor: '#6ee7b7',
  },
  btnSuper: {
    width: 132,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(234, 179, 8, 0.85)',
    borderColor: '#fef08a',
  },
  btnLetter: {
    color: '#ffffff',
    fontSize: 13,
    fontFamily: 'PressStart2P_400Regular',
  },
  btnSub: {
    color: '#f8fafc',
    fontSize: 6,
    marginTop: 2,
    fontFamily: 'PressStart2P_400Regular',
  },
  superTitle: {
    color: '#0f172a',
    fontSize: 9,
    fontFamily: 'PressStart2P_400Regular',
  },
});
