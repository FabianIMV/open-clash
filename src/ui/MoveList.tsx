// ============================================================================
// What every button does, for the pause menu and the title screen.
// ============================================================================

import React from 'react';
import { ScrollView, View } from 'react-native';
import { awakenedPerks, blowsOf, fusionsOf, GIFTS, TOUCH_SAYS } from '../game/fusions';
import { BLOW_SAYS, GIANTS, GUARD_SAYS } from '../game/giants';
import { fighterAt, partsOf } from '../game/mix';
import { AWAKE_FIRST, INVERSE_FIRST, INVERSE_FORM, type AnyId, type FighterMeta } from '../game/types';
import { tr } from '../i18n';
import { C, TurnedZ, Txt } from './kit';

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

/** The same for the inverse form: its turned Z, and the buttons after it. */
const Turned: React.FC<{ keys?: string; what: string }> = ({ keys = '', what }) => (
  <View style={{ flexDirection: 'row', gap: 8, marginBottom: 5 }}>
    <View style={{ flexDirection: 'row', gap: 8, width: 62 }}>
      <TurnedZ />
      <Txt color={C.inverse}>{keys}</Txt>
    </View>
    <Txt size={7} style={{ flex: 1 }}>
      {what}
    </Txt>
  </View>
);

/** What A and B do in a form. When both do the same, it is said once. */
const Blows: React.FC<{ id: AnyId; form: number; before?: string; color?: string }> = ({ id, form, before = '', color }) => {
  const [light, heavy] = blowsOf(partsOf(id).body, form)!;
  const [a, b] = [TOUCH_SAYS[light][0], TOUCH_SAYS[heavy][1]];
  const rows: Array<[string, string]> = a === b ? [['A B', a]] : [['A', a], ['B', b]];
  return (
    <>
      {rows.map(([keys, what]) => (color ? <Row key={keys} keys={`${before}${keys}`} what={tr(what)} color={color} /> : <Turned key={keys} keys={keys} what={tr(what)} />))}
    </>
  );
};

/** One of the two fusions: how it is reached, and everything that it changes. */
const Fused: React.FC<{ f: FighterMeta; form: number }> = ({ f, form }) => {
  const beast = form === INVERSE_FIRST;
  const m = fusionsOf(f.id)[form - INVERSE_FIRST];
  const color = beast ? C.inverse : C.pink;
  return (
    <View style={{ flex: 1 }}>
      <Fuse beast={beast} what={tr(m.name)} size={8} />
      <Row keys="X" what={tr(m.special)} color={color} />
      <Row keys="▼ X" what={tr(m.skill)} color={color} />
      <Row keys="★" what={tr(m.best)} color={color} />
      <Row keys="▼ ★" what={tr(f.ultraName)} color={color} />
      <Blows id={f.id} form={form} color={color} />
      <Row keys="+" what={[...new Set(beast ? [f.inversePerk, GIFTS[partsOf(f.id).head]] : [...awakenedPerks(f.id), f.inversePerk])].map(tr).join('. ')} color={color} />
    </View>
  );
};

/** One Z after the other, in the order in which they are pressed. */
const Fuse: React.FC<{ beast: boolean; what: string; size?: number }> = ({ beast, what, size = 7 }) => {
  const usual = <Txt color={C.pink}>Z</Txt>;
  return (
    <View style={{ flexDirection: 'row', gap: 8, marginBottom: 5 }}>
      <View style={{ flexDirection: 'row', gap: 4, width: 62 }}>
        {beast ? <TurnedZ /> : usual}
        <Txt color={C.gold}>▶</Txt>
        {beast ? usual : <TurnedZ />}
      </View>
      <Txt size={size} color={size > 7 ? C.gold : C.text} style={{ flex: 1 }}>
        {what}
      </Txt>
    </View>
  );
};

/** The giant: the one of a fighter, or what any of them does. */
const Called: React.FC<{ id?: AnyId }> = ({ id }) => {
  const g = id && GIANTS[partsOf(id).power];
  return (
    <>
      <Txt size={9} color={C.gold} style={{ textAlign: 'center' }}>
        {tr('GIANTS')}
      </Txt>
      <Txt size={7} color={C.soft} style={{ textAlign: 'center', marginBottom: 4 }}>
        {tr('It stays 10 seconds and takes part of the blows meant for you. Two giants face to face fight a duel: press any button faster than the rival')}
      </Txt>
      <View style={{ flexDirection: 'row', gap: 16 }}>
        <View style={{ flex: 1 }}>
          <Row keys="G" what={`${g ? `${tr(g.name)}. ` : ''}${tr('Call your giant: half of the Super bar')}`} color={C.giant} />
          <Row keys="G +" what={`${g ? `${tr(GUARD_SAYS[g.guard])}. ` : ''}${tr('If the rival has one out, yours costs half as much')}`} color={C.giant} />
        </View>
        <View style={{ flex: 1 }}>
          <Row keys="G G" what={g ? tr(BLOW_SAYS[g.blow]) : tr('With it by your side: it strikes')} color={C.giant} />
          <Row keys="▼ G" what={`${g ? `${tr(g.wrathName)}. ` : ''}${tr('Its last blow, the strongest one, and it leaves')}`} color={C.giant} />
        </View>
      </View>
    </>
  );
};

/** With a fighter, their own moves come with their names. */
export const MoveList: React.FC<{ fighter?: number; height: number }> = ({ fighter, height }) => {
  const f = fighter === undefined ? null : fighterAt(fighter);
  return (
    <ScrollView style={{ maxHeight: height }} contentContainerStyle={{ gap: 6 }}>
      <View style={{ flexDirection: 'row', gap: 16 }}>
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
          <Turned what={`${f ? `${tr(f.inverseName)}. ` : ''}${tr('Inverse form: with the thin bar full')}`} />
          {f ? (
            <>
              <Turned keys="X" what={tr(f.inverseSpecial)} />
              <Turned keys="▼ X" what={tr(f.inverseSkill)} />
              <Turned keys="★" what={`${tr(f.inverseSuper)}. ${tr('Stronger from phase 2 on')}`} />
            </>
          ) : (
            <Turned keys="X ★" what={tr('Another body, with other specials and another Super')} />
          )}
          {f && <Blows id={f.id} form={INVERSE_FORM} />}
          <Turned keys="+" what={`${f ? `${tr(f.inversePerk)}. ` : ''}${tr('It has no Ultra')}`} />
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
          {f ? <Blows id={f.id} form={1} before="Z " color={C.pink} /> : <Row keys="Z A B" what={tr('Each form also has its own A and B')} color={C.pink} />}
          <Row keys="Z +" what={f ? `${awakenedPerks(f.id).map(tr).join('. ')}. ${tr('Stronger and faster for 12 seconds')}` : tr('Stronger and faster for 12 seconds')} color={C.pink} />
          <Row keys="Z Z" what={f ? `${tr(f.phaseTwoName)}. ${tr('Phase 2: fill the thin bar again')}` : tr('Phase 2: fill the thin bar again')} color={C.pink} />
          <Row keys="▼ ★" what={f ? `${tr(f.ultraName)}. ${tr('Ultra: from phase 2 on')}` : tr('Ultra: from phase 2 on')} color={C.pink} />
          <Row keys="Z Z Z" what={`${f ? `${tr(f.phaseThreeName)}. ` : ''}${tr('Phase 3: fill it once more. The star fills by itself')}`} color={C.pink} />
        </View>
      </View>
      <Called id={f?.id} />
      <Txt size={9} color={C.gold} style={{ textAlign: 'center' }}>
        {tr('FUSIONS')}
      </Txt>
      <Txt size={7} color={C.soft} style={{ textAlign: 'center', marginBottom: 4 }}>
        {tr('In a form, with the thin bar full again: its button goes up a phase, and the other one fuses both. The first form leads')}
      </Txt>
      <View style={{ flexDirection: 'row', gap: 16 }}>
        {f ? (
          <>
            <Fused f={f} form={INVERSE_FIRST} />
            <Fused f={f} form={AWAKE_FIRST} />
          </>
        ) : (
          <>
            <View style={{ flex: 1 }}>
              <Fuse beast what={tr('The inverse form leads, with powers of the awakening')} />
              <Row keys="X ▼X" what={tr('Each one brings a second power out of the other form')} />
            </View>
            <View style={{ flex: 1 }}>
              <Fuse beast={false} what={tr('The awakening leads, with powers of the inverse form')} />
              <Row keys="★ ▼★" what={tr('A Super that neither form has, and the Ultra')} />
            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
};
