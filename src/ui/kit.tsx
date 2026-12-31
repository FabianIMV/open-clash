// ============================================================================
// Pieces shared by every menu: colors, chunky buttons, chips and faces.
// ============================================================================

import React from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { Canvas, FilterMode, Image, MipmapMode } from '@shopify/react-native-skia';
import { getPortrait } from '../game/render/assets';
import type { Look } from '../game/sprites/fightersArt';
import type { FighterId } from '../game/types';

export const FONT = 'PressStart2P_400Regular';

export const C = {
  ink: '#0a0a18',
  panel: 'rgba(16, 17, 42, 0.93)',
  edge: '#4a5290',
  text: '#ffffff',
  soft: '#aab4e0',
  gold: '#ffd83d',
  cream: '#ffe9a8',
  red: '#ff5f6d',
  blue: '#4fb4ff',
  green: '#3ddc84',
  pink: '#ff8fb8',
  /** Everything about the inverse forms. */
  inverse: '#d06bff',
  /** Everything about the giants. */
  giant: '#5fe8dc',
};

export const Txt: React.FC<{ size?: number; color?: string; style?: StyleProp<TextStyle>; lines?: number; children: React.ReactNode }> = ({
  size = 8,
  color = C.text,
  style,
  lines,
  children,
}) => (
  <Text allowFontScaling={false} numberOfLines={lines} style={[{ fontFamily: FONT, fontSize: size, lineHeight: Math.round(size * 1.6), color }, style]}>
    {children}
  </Text>
);

interface BtnProps {
  label: string;
  onPress: () => void;
  color?: string;
  dark?: boolean;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

/** The letter of the inverse form: a Z turned around. The font has no such letter. */
export const TurnedZ: React.FC<{ size?: number; color?: string }> = ({ size, color = C.inverse }) => (
  <Txt size={size} color={color} style={{ transform: [{ scaleX: -1 }] }}>
    Z
  </Txt>
);

/** A button with a thick lower edge that sinks when pressed. */
export const Btn: React.FC<BtnProps> = ({ label, onPress, color = '#2c3270', dark = false, size = 9, style }) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={label}
    onPress={onPress}
    style={({ pressed }) => [styles.btn, { backgroundColor: color }, pressed && styles.btnDown, style]}
  >
    <Txt size={size} color={dark ? C.ink : C.text} lines={1}>
      {label}
    </Txt>
  </Pressable>
);

export const Chip: React.FC<{ label: string; value?: string; on?: boolean; onPress: () => void }> = ({ label, value, on = true, onPress }) => (
  <Pressable accessibilityRole="button" accessibilityLabel={value ? `${label}: ${value}` : label} onPress={onPress} hitSlop={5} style={({ pressed }) => [styles.chip, pressed && styles.btnDown]}>
    <Txt size={7} color={C.soft}>
      {label}
    </Txt>
    {value !== undefined && (
      <Txt size={7} color={on ? C.gold : '#7780b0'}>
        {value}
      </Txt>
    )}
  </Pressable>
);

/** The portrait of a fighter in any of its forms, crisp at any size. */
export const Face: React.FC<{ id: FighterId; look?: Look; form?: number; size: number; flip?: boolean; dim?: boolean }> = React.memo(({ id, look = 0, form = 0, size, flip = false, dim = false }) => (
  <View pointerEvents="none" style={{ width: size, height: size, opacity: dim ? 0.35 : 1, transform: [{ scaleX: flip ? -1 : 1 }] }}>
    <Canvas style={{ width: size, height: size }}>
      <Image image={getPortrait(id, look, false, form).image} x={0} y={0} width={size} height={size} fit="fill" sampling={{ filter: FilterMode.Nearest, mipmap: MipmapMode.None }} />
    </Canvas>
  </View>
));

export const styles = StyleSheet.create({
  btn: {
    borderRadius: 6,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: C.ink,
    paddingHorizontal: 12,
    paddingVertical: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnDown: { opacity: 0.8, transform: [{ translateY: 2 }] },
  chip: {
    flexDirection: 'row',
    gap: 6,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: C.ink,
    backgroundColor: C.panel,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  panel: {
    backgroundColor: C.panel,
    borderWidth: 2,
    borderColor: C.edge,
    borderRadius: 8,
  },
  cover: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
