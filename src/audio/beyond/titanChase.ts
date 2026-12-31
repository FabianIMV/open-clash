// ============================================================================
// The chase. A gallop that never stops, and over it a call that jumps down,
// gets up and runs further. Then the land opens and there is hope; then the
// breath is held, close to the ground, until the call can start again.
// ============================================================================

import type { Instrument, Song } from '../chiptune';
import { arp, BASS, bassLine, bars, drumLoop, LEAD } from '../compose';

/** The shared lead, rounder and with less edge: it is heard for minutes. */
const RUNNER: Instrument = { ...LEAD, gain: 0.175, sustain: 0.62, echo: 0.12 };
const DUST: Instrument = { duty: 0.125, gain: 0.068, attack: 0.002, decay: 0.05, sustain: 0.32, release: 0.03 };

export function titanChaseSong(): Song {
  const run = ['Fm', 'Fm', 'Db', 'Eb', 'Fm', 'Ab', 'Bbm', 'C7'];
  const hope = ['Db', 'Ab', 'Bbm', 'Fm', 'Db', 'Ab', 'Bbm7', 'Eb'];
  const hide = ['Fm', 'Eb', 'Db', 'Eb'];
  const rise = ['Fm', 'Eb', 'Db', 'C7'];
  const lead = bars(
    // The call: two bars ask, two bars answer
    'F5 . . C5 . . F5 . Ab5 . . . G5 . F5 .',
    'C6 . . . . . Ab5 . F5 . G5 . Ab5 . . .',
    'Db6 . . Ab5 . . F5 . Ab5 . . . Db6 . C6 .',
    'Bb5 . . . . . G5 . Eb5 . F5 . G5 . . .',
    'F5 . . C5 . . F5 . Ab5 . . . Bb5 . C6 .',
    'Eb6 . . . . . C6 . Ab5 . Bb5 . C6 . . .',
    'Db6 . . Bb5 . . F5 . Bb5 . . . Db6 . F6 .',
    'E6 . . . . . C6 . G5 . Bb5 . C6 . - .',
    // The land opens
    'F6 . . . . . Eb6 . Db6 . . . Ab5 . . .',
    'C6 . . . . . Db6 . Eb6 . . . . . . .',
    'F6 . . . . . Db6 . Bb5 . . . Db6 . . .',
    'C6 . . . . . Bb5 . Ab5 . . . . . . .',
    'F6 . . . . . Eb6 . Db6 . . . F6 . . .',
    'Ab6 . . . . . G6 . Eb6 . . . C6 . . .',
    'Db6 . . . F6 . . . Ab6 . . . F6 . . .',
    'G6 . . . . . F6 . Eb6 . . . Bb5 . . .',
    // Close to the ground, then up again
    'C5 . . F5 . . C5 . Ab5 . G5 . F5 . . .',
    'Bb4 . . Eb5 . . Bb4 . G5 . F5 . Eb5 . . .',
    'Ab4 . . Db5 . . F5 . Ab5 . G5 . F5 . . .',
    'G5 . . . Bb5 . . . . . - . Bb4 . Eb5 .',
    'F5 . . Ab5 . . F5 . C6 . Bb5 . Ab5 . . .',
    'G5 . . Bb5 . . G5 . Eb6 . Db6 . Bb5 . . .',
    'Db6 . . F6 . . Db6 . Ab5 . Db6 . F6 . . .',
    'E6 . . C6 . . G5 . E5 . G5 . Bb5 . C6 .'
  );
  return {
    bpm: 166,
    stepsPerBeat: 4,
    lead: { inst: RUNNER, steps: lead },
    harmony: {
      inst: DUST,
      steps: [
        ...arp(run, '0 . 1 2 . 1 0+ . 2 . 1 2 . 0+ 2 .', 4),
        ...arp(hope, '0 1 2 0+ 2 1 2 0+ 1+ 0+ 2 1 2 1 0 1', 4),
        ...arp(hide, '- . 2 . . . 0+ . . . 2 . . . 1 .', 4),
        ...arp(rise, '0 . 1 2 . 1 0+ . 2 . 0+ 1+ . 0+ 2 1', 4),
      ],
    },
    bass: {
      inst: BASS,
      steps: [
        ...bassLine(run, 'R . R R R . R R 8 . R R 5 . R R'),
        ...bassLine(hope, 'R . R R 5 . 5 5 8 . 8 8 5 . 3 5'),
        ...bassLine(hide, 'R . R R R . R R R . R R R . 5 5'),
        ...bassLine(rise, 'R . R R 8 . R R 5 . R R 8 . 8 5'),
      ],
    },
    drums: {
      steps: [
        ...drumLoop('K . H H S . H H K . H K S . H H', 8, 'K . H H S . H K K . S S S . T T'),
        ...drumLoop('K . H H S . H H K K H . S . O .', 8, 'K . H H S . K K S . T T S S S S'),
        ...drumLoop('K . T T . . T T K . T T . . H H', 4, 'K . T T . . T T K . S . S . S S'),
        ...drumLoop('K . H H S . H H K . H K S . H H', 4, 'K . S S K . S S K S S S S S T T'),
      ],
      gain: 0.078,
    },
  };
}
