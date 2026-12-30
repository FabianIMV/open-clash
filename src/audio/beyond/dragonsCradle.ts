// ============================================================================
// Dragon's Cradle: the march of someone who was a queen and is still a mother.
// First her steps, low and heavy; then the memory of when the sky was hers.
// ============================================================================

import type { Instrument, Song } from '../chiptune';
import { arp, BASS, bassLine, bars, drumLoop } from '../compose';

/** A horn of bone: wide, with a little of the echo of the crater. */
const HORN: Instrument = { duty: 0.5, gain: 0.145, attack: 0.006, decay: 0.12, sustain: 0.72, release: 0.06, vibrato: 0.35, vibratoRate: 5.2, slide: 0.6, echo: 0.2 };
const EMBERS: Instrument = { duty: 0.125, gain: 0.07, attack: 0.002, decay: 0.05, sustain: 0.4, release: 0.03 };

export function dragonsCradleSong(): Song {
  const march = ['Cm', 'Cm', 'G#', 'A#', 'Cm', 'Fm', 'G#', 'G7'];
  const memory = ['Fm', 'A#', 'D#', 'G#', 'Fm', 'Cm', 'D7', 'G7'];
  const lead = bars(
    'C5 . . . G5 . . . F5 . D#5 . D5 . D#5 .',
    'C5 . . . . . G4 . C5 . D5 . D#5 . F5 .',
    'G#5 . . . G5 . F5 . D#5 . . . C5 . D#5 .',
    'F5 . . . D5 . A#4 . D5 . F5 . A#5 . . .',
    'C6 . . . G5 . . . D#5 . F5 . G5 . . .',
    'G#5 . G5 . F5 . . . C5 . F5 . G#5 . C6 .',
    'D#6 . . . D6 . C6 . G#5 . . . C6 . G#5 .',
    'G5 . . . B5 . D6 . F6 . . . D6 . B5 .',
    'C6 . . G#5 . . F5 . G#5 . C6 . F6 . . .',
    'D#6 . D6 . A#5 . . . F5 . A#5 . D6 . . .',
    'G6 . . . F6 . D#6 . A#5 . . . G5 . A#5 .',
    'C6 . . . . . D#6 . G#5 . . . - . G#5 .',
    'F5 . G#5 . C6 . F6 . G#6 . . . G6 . F6 .',
    'G6 . . . D#6 . C6 . G5 . . . C6 . D#6 .',
    'F#6 . . . D6 . A5 . C6 . . . A5 . F#5 .',
    'G5 . B5 . D6 . F6 . B5 . . . G5 . D5 .'
  );
  return {
    bpm: 134,
    stepsPerBeat: 4,
    lead: { inst: HORN, steps: lead },
    harmony: { inst: EMBERS, steps: [...arp(march, '0 . 0 2 . 0 1 . 0 . 0 2 . 0+ 2 1', 3), ...arp(memory, '0 1 2 0+ 2 1 0 1 2 0+ 1+ 0+ 2 1 0 1', 4)] },
    bass: { inst: BASS, steps: [...bassLine(march, 'R . R R . R R . R . R R . 5 8 5'), ...bassLine(memory, 'R . R 8 . R 5 . R . R 8 . 8 5 R')] },
    drums: {
      steps: [...drumLoop('K . T K S . K . K K T . S . T T', 8, 'K . K . S . T T K . K . S S T T'), ...drumLoop('K H S H K K S H K H S H K K S H', 8, 'K . T T S . T T K K S S S S S S')],
      gain: 0.088,
    },
  };
}
