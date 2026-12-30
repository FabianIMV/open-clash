// ============================================================================
// Fog Moor: a lullaby that somebody remembers almost well. It rocks in threes
// inside of a bar of four, the lead rings like small bells, and in every phrase
// there is one note that is not where it should be.
// ============================================================================

import type { Instrument, Song } from '../chiptune';
import { arp, bars, bassLine, drumLoop } from '../compose';

/** Struck and left to ring: it falls fast and stays long. */
const BELL: Instrument = { duty: 0.25, gain: 0.2, attack: 0.002, decay: 0.32, sustain: 0.22, release: 0.22, vibrato: 0.14, vibratoRate: 4.5, echo: 0.3 };
/** The music box under it. */
const BOX: Instrument = { duty: 0.125, gain: 0.075, attack: 0.002, decay: 0.12, sustain: 0.18, release: 0.12 };
const HUM: Instrument = { duty: 'tri', gain: 0.3, attack: 0.012, decay: 0.2, sustain: 0.7, release: 0.12 };

export function fogMoorSong(): Song {
  const ch = ['Dm', 'A#', 'Gm', 'A7', 'Dm', 'D#', 'Gm', 'A7', 'F', 'C7', 'D#', 'A7'];
  const lead = bars(
    'A4 . . D5 . . F5 . E5 . . D5 . . A4 .',
    'A#4 . . D5 . . G5 . F5 . . . D5 . . .',
    'G4 . . A#4 . . D5 . C#5 . . A#4 . . G4 .',
    'A4 . . C#5 . . E5 . . . . . - . . .',
    'A4 . . D5 . . F5 . A5 . . F5 . . D5 .',
    'A#4 . . D#5 . . G5 . A#5 . . G5 . . D#5 .',
    'D5 . . G5 . . F#5 . F5 . . D5 . . A#4 .',
    'C#5 . . E5 . . A4 . . . . . . . - .',
    'C6 . . . A5 . F5 . G5 . A5 . F5 . . .',
    'E5 . . . G5 . C6 . A#5 . G5 . E5 . . .',
    'D#6 . . . A#5 . G5 . A5 . G5 . D#5 . . .',
    'E5 . . C#5 . . A4 . G#4 . . A4 . . . .'
  );
  return {
    bpm: 98,
    stepsPerBeat: 4,
    lead: { inst: BELL, steps: lead },
    harmony: { inst: BOX, steps: arp(ch, '. 0 . 1 2 . 0+ . . 2 0+ . 1 . 2 .', 4) },
    bass: { inst: HUM, steps: bassLine(ch, 'R . . . . . 5 . 8 . . . . . 5 .') },
    drums: { steps: drumLoop('K . . H . . H . S . . H . . H .', 12, 'K . . H . . H . S . . H S . H H'), gain: 0.04 },
  };
}
