// ============================================================================
// If a screen breaks, a way back into the game instead of closing it.
// ============================================================================

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { tr } from '../i18n';
import { Btn, C, Txt } from './kit';

interface State {
  broken: boolean;
  /** Changes with every restart, so that the game starts from nothing. */
  life: number;
}

export class Crash extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { broken: false, life: 0 };

  static getDerivedStateFromError(): Partial<State> {
    return { broken: true };
  }

  componentDidCatch(error: unknown): void {
    console.error('Open Clash broke:', error);
  }

  render() {
    if (!this.state.broken) return <React.Fragment key={this.state.life}>{this.props.children}</React.Fragment>;
    return (
      <View style={styles.root}>
        <Txt size={14} color={C.gold}>
          {tr('SOMETHING BROKE')}
        </Txt>
        <Txt size={8}>{tr('Your progress is saved. You can go on.')}</Txt>
        <Btn label={tr('RESTART')} color={C.gold} dark onPress={() => this.setState((s) => ({ broken: false, life: s.life + 1 }))} />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.ink, alignItems: 'center', justifyContent: 'center', gap: 18 },
});
