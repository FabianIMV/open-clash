// ============================================================================
// Overturned Lake. The theme is heard as it is; then its first half in the
// mirror, where every step that went up goes down, and then from end to start.
// ============================================================================

import { noteToMidi, type Song } from '../chiptune';
import { arp, bars, BASS, bassLine, drumLoop, LEAD, LEAD_SHARP } from '../compose';

const MINOR = [0, 2, 3, 5, 7, 8, 11]; // D minor, with the seventh that pulls home
const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const ROOT = 62;

/** A note turned over around the third of the scale: what was above it, the same number of steps below. */
function mirror(token: string): string {
  const midi = noteToMidi(token);
  if (midi === null) return token;
  const from = midi - ROOT;
  const octave = Math.floor(from / 12);
  const step = MINOR.indexOf(from - octave * 12) + octave * 7;
  const over = 18 - step;
  const at = Math.floor(over / 7);
  const to = ROOT + at * 12 + MINOR[over - at * 7];
  return NAMES[to % 12] + (Math.floor(to / 12) - 1);
}

/** The same notes from the last to the first, each one as long as it was. */
function backwards(steps: string[]): string[] {
  const out: string[] = [];
  let end = steps.length;
  for (let i = steps.length - 1; i >= 0; i--) {
    if (steps[i] === '.') continue;
    out.push(...steps.slice(i, end));
    end = i;
  }
  return out;
}

export function overturnedLakeSong(): Song {
  const theme = [
    'D5 . . A5 . . F5 . E5 . . D5 . . C#5 .',
    'D5 . . A#5 . . A5 . G5 . F5 . E5 . . .',
    'F5 . . D6 . . C#6 . D6 . . A5 . . F5 .',
    'G5 . A5 . A#5 . . G5 E5 . . . C#5 . E5 .',
    'D5 . . A5 . . F5 . E5 . F5 . G5 . A5 .',
    'A#5 . . D6 . . F6 . E6 . D6 . C#6 . . .',
    'D6 . F6 . E6 . D6 . A5 . . A#5 . . G5 .',
    'F5 . . E5 . . C#5 . D5 . . . - . . .',
  ];
  const lead = bars(...theme);
  const half = lead.slice(0, 64);
  const straight = ['Dm', 'Gm', 'A#', 'A7', 'Dm', 'A#', 'Gm', 'A7'];
  const mirrored = ['Dm', 'A7', 'A#', 'A7'];
  const reversed = ['A7', 'A#', 'Gm', 'Dm'];
  const turned = [...mirrored, ...reversed];
  return {
    bpm: 132,
    stepsPerBeat: 4,
    lead: { inst: LEAD, steps: [...lead, ...half.map(mirror), ...backwards(half)] },
    harmony: { inst: { ...LEAD_SHARP, gain: 0.08 }, steps: [...arp(straight, '0 . 1 2 . 1 0+ . 2 . 1 0 . 1 2 .', 4), ...arp(turned, '2 0+ . 1 2 . 0 . 1 . 2 0+ . 2 1 .', 4)] },
    bass: { inst: BASS, steps: [...bassLine([...straight, ...mirrored], 'R . . R . . 8 . R . . 5 . . 8 .'), ...bassLine(reversed, '8 . . R . . 5 . 8 . R . 5 . R .')] },
    drums: { steps: [...drumLoop('K . H S . H K . K . H S . H H .', 8, 'K . H S . H K . K . S S . S S S'), ...drumLoop('K . . H . . S . . H . K . . S .', 4), ...drumLoop('K . H S . H K . K . H S . H H .', 4, 'K . S K . S K . S S K S S S S S')], gain: 0.07 },
  };
}
