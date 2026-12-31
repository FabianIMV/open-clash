// ============================================================================
// The duel of the giants. Steps that shake the ground, and then the call of
// the chase comes back in a major key: whoever was running has turned around.
// ============================================================================

import type { Instrument, Song } from '../chiptune';
import { arp, BASS, bassLine, bars, drumLoop } from '../compose';

/** Wide brass, for somebody as tall as a mountain. */
const BRASS: Instrument = { duty: 0.5, gain: 0.17, attack: 0.004, decay: 0.12, sustain: 0.72, release: 0.06, vibrato: 0.35, vibratoRate: 5.4, slide: 0.5, echo: 0.14 };
const CHOIR: Instrument = { duty: 0.25, gain: 0.078, attack: 0.002, decay: 0.07, sustain: 0.42, release: 0.04 };

export function titanDuelSong(): Song {
  const steps = ['Fm', 'Fm', 'Db', 'Eb', 'Fm', 'Ab', 'Bbm', 'C7'];
  const turn = ['F', 'F', 'Db', 'Eb', 'F', 'Am', 'Bb', 'C7'];
  const summit = ['Db', 'Eb', 'F', 'F', 'Bbm', 'Fm', 'Db', 'C7'];
  const lead = bars(
    // Two giants measure each other
    'C5 . . . F5 . . . . . Eb5 . C5 . . .',
    'Ab5 . . . G5 . F5 . C5 . . . . . . .',
    'Db5 . . . F5 . . . . . Ab5 . Db6 . . .',
    'Bb5 . . . G5 . Eb5 . G5 . . . . . . .',
    'C6 . . . F5 . . . . . G5 . Ab5 . . .',
    'Eb6 . . . C6 . Ab5 . Eb5 . . . Ab5 . . .',
    'Db6 . . . F6 . . . . . Db6 . Bb5 . . .',
    'C6 . . . E6 . . . G6 . . . - . C5 .',
    // The call of the chase, in major
    'F5 . . C5 . . F5 . A5 . . . G5 . F5 .',
    'C6 . . . . . A5 . F5 . G5 . A5 . . .',
    'Db6 . . Ab5 . . F5 . Ab5 . . . Db6 . C6 .',
    'Bb5 . . . . . G5 . Eb5 . F5 . G5 . . .',
    'F5 . . C5 . . F5 . A5 . . . Bb5 . C6 .',
    'E6 . . . . . C6 . A5 . Bb5 . C6 . . .',
    'D6 . . Bb5 . . F5 . Bb5 . . . D6 . F6 .',
    'E6 . . . . . C6 . G5 . Bb5 . C6 . . .',
    // The top of it, and the shadow that falls again
    'F6 . . . . . . . Db6 . . . Ab5 . . .',
    'G6 . . . . . . . Eb6 . . . Bb5 . . .',
    'A6 . . . . . G6 . F6 . . . C6 . . .',
    'A5 . . . C6 . . . F6 . . . . . . .',
    'F6 . . . Db6 . . . Bb5 . . . Db6 . . .',
    'Ab6 . . . F6 . . . C6 . . . Ab5 . . .',
    'F6 . . . . . Db6 . Ab5 . . . F5 . . .',
    'E5 . G5 . Bb5 . . . C6 . . . - . . .'
  );
  return {
    bpm: 144,
    stepsPerBeat: 4,
    lead: { inst: BRASS, steps: lead },
    harmony: {
      inst: CHOIR,
      steps: [
        ...arp(steps, '0 . 0 0 2 . 0 . 0 . 0 0 1 . 2 .', 3),
        ...arp(turn, '0 . 1 2 . 1 0+ . 2 . 1 2 . 0+ 2 .', 4),
        ...arp(summit, '0 1 2 0+ 2 1 2 0+ 1+ 0+ 2 1 2 0+ 2 1', 4),
      ],
    },
    bass: {
      inst: BASS,
      steps: [
        ...bassLine(steps, 'R . R . . . R . R . . . 5 . 8 .'),
        ...bassLine(turn, 'R . R R 8 . R . R . R R 5 . 8 .'),
        ...bassLine(summit, 'R . R R 8 . R R 5 . R R 8 . 5 5'),
      ],
    },
    drums: {
      steps: [
        ...drumLoop('K . T . S . . K K . T . S . T T', 8, 'K . K . S . T T K . K . S S T T'),
        ...drumLoop('K . H K S . H . K K H . S . H H', 8, 'K . H K S . T T K . S S S S S S'),
        ...drumLoop('K . H H S . K K O . K K S . H H', 8, 'K . S . K . S . K S S S S S T T'),
      ],
      gain: 0.115,
    },
  };
}
