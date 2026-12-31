// ============================================================================
// The climb. A heart as big as a house beats under the hands, two knocks and a
// silence. Every phrase starts one step above the last one; near the top the
// chords climb too, and then somebody looks down.
// ============================================================================

import type { Instrument, Song } from '../chiptune';
import { arp, bars, bassLine, drumLoop } from '../compose';

/** A thin voice with the wind behind it. */
const VOICE: Instrument = { duty: 0.25, gain: 0.18, attack: 0.006, decay: 0.16, sustain: 0.62, release: 0.09, vibrato: 0.4, vibratoRate: 5, slide: 0.5, echo: 0.18 };
const WIND: Instrument = { duty: 0.125, gain: 0.07, attack: 0.004, decay: 0.12, sustain: 0.3, release: 0.08 };
/** The heart: it hits and lets go. */
const HEART: Instrument = { duty: 'tri', gain: 0.38, attack: 0.003, decay: 0.16, sustain: 0.6, release: 0.08 };

export function titanClimbSong(): Song {
  const grip = ['Cm', 'Cm', 'Ddim', 'G7', 'Eb', 'Cm', 'Fm', 'G7'];
  const higher = ['Cm', 'Ddim', 'Eb', 'Fm'];
  const down = ['Ab', 'Db', 'G7', 'G7'];
  const lead = bars(
    // One step higher every two bars: C, D, E flat, F
    'C5 . . . D5 . . . Eb5 . . . . . . .',
    'G5 . . . . . Eb5 . C5 . . . - . . .',
    'D5 . . . Eb5 . . . F5 . . . . . . .',
    'B5 . . . . . F5 . D5 . . . - . . .',
    'Eb5 . . . F5 . . . G5 . . . . . . .',
    'C6 . . . . . G5 . Eb5 . . . - . . .',
    'F5 . . . G5 . . . Ab5 . . . . . . .',
    'D6 . . . B5 . G5 . F5 . . . G5 . . .',
    // One step higher in every bar
    'G5 . C6 . Eb6 . . . . . D6 . C6 . . .',
    'Ab5 . D6 . F6 . . . . . Eb6 . D6 . . .',
    'Bb5 . Eb6 . G6 . . . . . F6 . Eb6 . . .',
    'C6 . F6 . Ab6 . . . . . G6 . F6 . . .',
    // The look down
    'Eb6 . . . C6 . . . Ab5 . . . C6 . . .',
    'F6 . . . Db6 . . . Ab5 . . . Db6 . . .',
    'D6 . . . B5 . . . G5 . . . B5 . . .',
    'F5 . . . D5 . . . B4 . . . - . . .'
  );
  return {
    bpm: 126,
    stepsPerBeat: 4,
    lead: { inst: VOICE, steps: lead },
    harmony: {
      inst: WIND,
      steps: [
        ...arp(grip, '0+ . . . 2 . . . 0+ . . . 1 . 2 .', 4),
        ...arp(higher, '0 . 1 . 2 . 0+ . 2 . 1 . 2 . 0+ .', 4),
        ...arp(down, '1+ . 0+ . 2 . 1 . 0+ . 2 . 1 . 0 .', 4),
      ],
    },
    bass: {
      inst: HEART,
      steps: [
        ...bassLine(grip, 'R . . R . . . - R . . R . . . -'),
        ...bassLine(higher, 'R . . R . . 5 . R . . R . . 8 .'),
        ...bassLine(down, 'R . . R . . . - R . . R . . . -'),
      ],
    },
    drums: {
      steps: [
        ...drumLoop('K . . K . . H . K . . K . . H .', 8, 'K . . K . . H . K . . K . T T .'),
        ...drumLoop('K . . K . . H . K . . K S . H .', 4, 'K . . K . . H . K . S . S . S S'),
        ...drumLoop('K . . K . . . . K . . K . . . .', 4, 'K . . K . . T . K . . K T . T T'),
      ],
      gain: 0.085,
    },
  };
}
