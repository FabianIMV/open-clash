// ============================================================================
// What every button does, for the pause menu and the title screen.
// ============================================================================

import React from 'react';
import { ScrollView, View } from 'react-native';
import { FIGHTERS } from '../game/types';
import { tr } from '../i18n';
import { C, Txt } from './kit';

const Row: React.FC<{ keys: string; what: string; color?: string }> = ({ keys, what, color = C.gold }) => (
  <View style={{ flexDirection: 'row', gap: 8, marginBottom: 5 }}>
    <Txt size={8} color={color} style={{ width: 62 }}>
      {keys}
    </Txt>
    <Txt size={7} style={{ flex: 1 }}>
      {what}
    </Txt>
  </View>
);

/** With a fighter, their own moves come with their names. */
export const MoveList: React.FC<{ fighter?: number; height: number }> = ({ fighter, height }) => {
  const f = fighter === undefined ? null : FIGHTERS[fighter];
  return (
    <ScrollView style={{ maxHeight: height }} contentContainerStyle={{ flexDirection: 'row', gap: 16 }}>
      <View style={{ flex: 1 }}>
        <Row keys="A" what={tr('Light attack')} color={C.blue} />
        <Row keys="B" what={tr('Heavy attack')} color="#ff9a4d" />
        <Row keys="▼ A" what={tr('Low kick')} color={C.blue} />
        <Row keys="▼ B" what={tr('Sweep: knocks down')} color="#ff9a4d" />
        <Row keys="X" what={f ? tr(f.specialName) : tr('SPECIAL')} color="#c79bff" />
        <Row keys="▼ X" what={f ? tr(f.skillName) : tr('SPECIAL')} color="#c79bff" />
        <Row keys="▲ ▼X" what={`${f ? `${tr(f.airName)}. ` : ''}${tr('Air power: jump, then down + X')}`} color="#c79bff" />
        <Row keys="★" what={f ? `${tr(f.superName)}. ${tr('Super: with the bar full')}` : tr('Super: with the bar full')} />
        <Row keys="Z" what={f ? `${tr(f.powerName)}. ${tr('Awaken: with the thin bar full')}` : tr('Awaken: with the thin bar full')} color={C.pink} />
      </View>
      <View style={{ flex: 1 }}>
        <Row keys="◀" what={tr('Hold back: block')} color={C.green} />
        <Row keys="◀ ▼" what={tr('Down + back: block low')} color={C.green} />
        <Row keys="Y" what={tr('Parry: no direction')} color={C.green} />
        <Row keys="▶ Y" what={tr('Dash: with a direction')} color={C.green} />
        <Row keys="▶ B" what={tr('Throw: beats blocking')} color="#ff9a4d" />
        <Row keys="▲ A/B" what={tr('Air attacks: block standing')} color={C.blue} />
        <Row keys="A A B X" what={tr('Combo: A, A, B, X')} />
        <Row keys="Z ★" what={f ? `${tr(f.powerSuper)}. ${tr('New specials and a new Super')}` : tr('New specials and a new Super')} color={C.pink} />
        <Row keys="Z +" what={f ? `${tr(f.powerPerk)}. ${tr('Stronger and faster for 12 seconds')}` : tr('Stronger and faster for 12 seconds')} color={C.pink} />
        <Row keys="Z Z" what={f ? `${tr(f.phaseTwoName)}. ${tr('Phase 2: fill the thin bar again')}` : tr('Phase 2: fill the thin bar again')} color={C.pink} />
        <Row keys="▼ ★" what={f ? `${tr(f.ultraName)}. ${tr('Ultra: from phase 2 on')}` : tr('Ultra: from phase 2 on')} color={C.pink} />
        <Row keys="Z Z Z" what={`${f ? `${tr(f.phaseThreeName)}. ` : ''}${tr('Phase 3: fill it once more. The star fills by itself')}`} color={C.pink} />
      </View>
    </ScrollView>
  );
};
