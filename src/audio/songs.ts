// ============================================================================
// Original 4-channel chiptune soundtrack for Open Clash (19 themes).
// ============================================================================

import { noteToMidi, seq, type Instrument, type Song } from './chiptune';
import type { BgmTrackId } from '../game/types';

function bars(...src: string[]): string[] {
  const out: string[] = [];
  src.forEach((b, i) => {
    const t = seq(b);
    if (t.length !== 16) throw new Error(`bar ${i} has ${t.length} steps: ${b}`);
    out.push(...t);
  });
  return out;
}

function midiName(m: number): string {
  const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  return names[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
}

const QUALITY: Record<string, number[]> = {
  '': [0, 4, 7],
  m: [0, 3, 7],
  '7': [0, 4, 7, 10],
  m7: [0, 3, 7, 10],
  dim: [0, 3, 6],
};

function chord(name: string, octave: number): number[] {
  const m = /^([A-G][#b]?)(.*)$/.exec(name)!;
  const root = noteToMidi(m[1] + octave)!;
  return (QUALITY[m[2]] ?? QUALITY['']).map((i) => root + i);
}

function bassLine(chords: string[], pattern: string, octave = 2): string[] {
  const pat = seq(pattern);
  const out: string[] = [];
  for (const ch of chords) {
    const notes = chord(ch, octave);
    const root = notes[0];
    for (const p of pat) {
      if (p === '.' || p === '-') out.push(p);
      else if (p === 'R') out.push(midiName(root));
      else if (p === '5') out.push(midiName(root + 7));
      else if (p === '8') out.push(midiName(root + 12));
      else if (p === '3') out.push(midiName(notes[1]));
      else out.push('-');
    }
  }
  return out;
}

function arp(chords: string[], pattern: string, octave = 4): string[] {
  const pat = seq(pattern);
  const out: string[] = [];
  for (const ch of chords) {
    const notes = chord(ch, octave);
    for (const p of pat) {
      if (p === '.' || p === '-') {
        out.push(p);
        continue;
      }
      const up = p.endsWith('+');
      const idx = parseInt(p, 10) % notes.length;
      out.push(midiName(notes[idx] + (up ? 12 : 0)));
    }
  }
  return out;
}

function drumLoop(pattern: string, barsN: number, fill?: string): string[] {
  const p = seq(pattern);
  const f = fill ? seq(fill) : p;
  const out: string[] = [];
  for (let i = 0; i < barsN; i++) out.push(...(i % 4 === 3 ? f : p));
  return out;
}

const LEAD: Instrument = { duty: 0.25, gain: 0.19, attack: 0.003, decay: 0.09, sustain: 0.7, release: 0.05, vibrato: 0.3, vibratoRate: 6 };
const LEAD_SHARP: Instrument = { duty: 0.125, gain: 0.17, attack: 0.002, decay: 0.08, sustain: 0.65, release: 0.04, vibrato: 0.25 };
const ARP: Instrument = { duty: 0.125, gain: 0.075, attack: 0.002, decay: 0.05, sustain: 0.35, release: 0.03 };
const BASS: Instrument = { duty: 'tri', gain: 0.34, attack: 0.002, decay: 0.04, sustain: 0.85, release: 0.03 };

function titleSong(): Song {
  const ch = ['Em', 'C', 'D', 'Bm', 'Em', 'C', 'G', 'B7'];
  const lead = bars(
    'E5 . . . G5 . B5 . E6 . . . D6 . B5 .',
    'C6 . . . G5 . E5 . C5 . E5 . G5 . C6 .',
    'D6 . . . A5 . F#5 . D5 . F#5 . A5 . D6 .',
    'B5 . . . F#5 . D5 . B4 . D5 . F#5 . B5 .',
    'E5 . G5 . B5 . E6 . G6 . . . E6 . B5 .',
    'C6 . G5 . E5 . C6 . B5 . A5 . G5 . E5 .',
    'G5 . B5 . D6 . G6 . D6 . B5 . G5 . D5 .',
    'F#5 . A5 . B5 . D#6 . F#6 . . . - . . .'
  );
  return {
    bpm: 146,
    stepsPerBeat: 4,
    lead: { inst: LEAD, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 1 2 0+ 1 2 0+ 2 0 1 2 0+ 2 1 0 2', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . 8 . R . 5 . R . 8 . 5 . 8 .') },
    drums: { steps: drumLoop('K . H . S . H K K . H . S . H H', 8, 'K . S . S . K S K S S S S . S .'), gain: 0.08 },
  };
}

function selectSong(): Song {
  const ch = ['Am', 'G', 'F', 'E7', 'Am', 'G', 'Dm', 'E7'];
  const lead = bars(
    'A4 . C5 . E5 . . . A5 . G5 . E5 . C5 .',
    'G4 . B4 . D5 . . . G5 . F5 . D5 . B4 .',
    'F4 . A4 . C5 . . . F5 . E5 . C5 . A4 .',
    'E5 . G#5 . B5 . . . - . . . E5 . . .',
    'A5 . E5 . C5 . A4 . C5 . E5 . A5 . . .',
    'G5 . D5 . B4 . G4 . B4 . D5 . G5 . . .',
    'F5 . D5 . A4 . F4 . A4 . D5 . F5 . . .',
    'E5 . B4 . G#4 . E4 . E5 . G#5 . B5 . . .'
  );
  return {
    bpm: 132,
    stepsPerBeat: 4,
    lead: { inst: LEAD_SHARP, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '. 0 . 1 . 2 . 0+ . 0 . 1 . 2 . 0+', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . R . 8 . 5 . R . R . 5 . 8 .') },
    drums: { steps: drumLoop('K . H . S . H . K K H . S . H .', 8), gain: 0.07 },
  };
}

function skyPagodaSong(): Song {
  const ch = ['Dm', 'C', 'Bb', 'A7', 'Dm', 'F', 'Gm', 'A7'];
  const lead = bars(
    'D5 . F5 . A5 . . . G5 . F5 . E5 . D5 .',
    'C5 . E5 . G5 . . . C6 . G5 . E5 . C5 .',
    'Bb4 . D5 . F5 . . . Bb5 . A5 . G5 . F5 .',
    'E5 . A5 . C#6 . . . A5 . . . - . . .',
    'D6 . A5 . F5 . D5 . F5 . A5 . D6 . . .',
    'C6 . A5 . F5 . C5 . F5 . A5 . C6 . . .',
    'Bb5 . G5 . D5 . Bb4 . D5 . G5 . Bb5 . . .',
    'A5 . G5 . F5 . E5 . C#5 . E5 . A5 . . .'
  );
  return {
    bpm: 150,
    stepsPerBeat: 4,
    lead: { inst: LEAD, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 . 1 2 0+ . 2 1 0 . 1 2 0+ 2 1 0', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . 5 . R . 8 . R . 5 . 8 . 5 .') },
    drums: { steps: drumLoop('K . H . S . H K K . H K S . H .', 8, 'K . S K S . K S K S K S S S . .'), gain: 0.08 },
  };
}

function moltenAnvilSong(): Song {
  const ch = ['Em', 'Em', 'C', 'D', 'Em', 'G', 'C', 'B7'];
  const lead = bars(
    'E4 . E4 . G4 . B4 . E5 . . . D5 . B4 .',
    'E4 . E4 . G4 . A4 . B4 . . . G4 . . .',
    'C5 . . . G4 . E4 . C5 . D5 . E5 . G5 .',
    'F#5 . . . D5 . A4 . D5 . . . - . . .',
    'E5 . B4 . G4 . E4 . G4 . B4 . E5 . G5 .',
    'D5 . B4 . G4 . D4 . G4 . B4 . D5 . G5 .',
    'E5 . C5 . G4 . E4 . C5 . E5 . G5 . . .',
    'F#5 . D#5 . B4 . F#4 . B4 . D#5 . F#5 . . .'
  );
  return {
    bpm: 138,
    stepsPerBeat: 4,
    lead: { inst: { ...LEAD, duty: 0.5 }, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 0 . 2 1 . 0 2 0 0 . 2 1 2 0+ .', 3) },
    bass: { inst: BASS, steps: bassLine(ch, 'R R . 5 R . 8 . R R . 5 8 . 5 .') },
    drums: { steps: drumLoop('K . K . S . H . K K . H S . H .', 8, 'K . S . K . S . K K S S S . S .'), gain: 0.09 },
  };
}

function cyberRooftopSong(): Song {
  const ch = ['Cm', 'Ab', 'Bb', 'G7', 'Cm', 'Eb', 'Fm', 'G7'];
  const lead = bars(
    'C5 . Eb5 . G5 . C6 . Bb5 . G5 . Eb5 . C5 .',
    'Ab5 . . . Eb5 . C5 . Ab4 . C5 . Eb5 . Ab5 .',
    'Bb5 . . . F5 . D5 . Bb4 . D5 . F5 . Bb5 .',
    'G5 . B5 . D6 . . . B5 . G5 . D5 . . .',
    'C6 . G5 . Eb5 . C6 . D6 . C6 . Bb5 . G5 .',
    'Eb6 . Bb5 . G5 . Eb5 . G5 . Bb5 . Eb6 . . .',
    'F6 . C6 . Ab5 . F5 . Ab5 . C6 . F6 . . .',
    'G6 . D6 . B5 . G5 . F5 . D5 . B4 . G4 .'
  );
  return {
    bpm: 156,
    stepsPerBeat: 4,
    lead: { inst: LEAD_SHARP, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 2 1 0+ 2 1 0 2 0 2 1 0+ 2 0+ 1 2', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . 8 . R 8 . 5 R . 8 . 5 . 8 .') },
    drums: { steps: drumLoop('K . H H S . H K K . H H S . H H', 8), gain: 0.085 },
  };
}

function coralHarborSong(): Song {
  const ch = ['G', 'D', 'Em', 'C', 'G', 'D', 'C', 'D'];
  const lead = bars(
    'G5 . . B5 . . D6 . B5 . G5 . D5 . . .',
    'A5 . . F#5 . . D5 . F#5 . A5 . D6 . . .',
    'E6 . . B5 . . G5 . E5 . G5 . B5 . . .',
    'C6 . . G5 . . E5 . C5 . E5 . G5 . C6 .',
    'D6 . B5 . G5 . D5 . G5 . B5 . D6 . . .',
    'F#6 . D6 . A5 . F#5 . A5 . D6 . F#6 . . .',
    'E6 . C6 . G5 . E5 . G5 . C6 . E6 . . .',
    'D6 . . . A5 . F#5 . D5 . . . - . . .'
  );
  return {
    bpm: 142,
    stepsPerBeat: 4,
    lead: { inst: LEAD, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 . 1 . 2 . 0+ . 1 . 2 . 0+ . 2 .', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . . 5 R . 8 . R . . 5 8 . 5 .') },
    drums: { steps: drumLoop('K . H . S . H . K . K H S . H .', 8), gain: 0.075 },
  };
}

function amberObservatorySong(): Song {
  const ch = ['Am', 'F', 'C', 'G', 'Dm', 'Am', 'E7', 'Am'];
  const lead = bars(
    'A5 . E5 . C5 . E5 . A5 . B5 . C6 . . .',
    'F5 . C5 . A4 . C5 . F5 . G5 . A5 . . .',
    'G5 . E5 . C5 . E5 . G5 . C6 . E6 . . .',
    'D6 . B5 . G5 . D5 . G5 . B5 . D6 . . .',
    'F6 . D6 . A5 . F5 . A5 . D6 . F6 . . .',
    'E6 . C6 . A5 . E5 . A5 . C6 . E6 . . .',
    'E6 . D6 . B5 . G#5 . E5 . G#5 . B5 . E6 .',
    'A5 . . . E5 . C5 . A4 . . . - . . .'
  );
  return {
    bpm: 144,
    stepsPerBeat: 4,
    lead: { inst: LEAD, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 1 2 0+ 2 1 0 1 2 0+ 2 1 0 2 1 0+', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . 5 . 8 . 5 . R . 5 . 8 . 3 .') },
    drums: { steps: drumLoop('K . H . S . H . K . H K S . H .', 8), gain: 0.075 },
  };
}

function clockworkSanctumSong(): Song {
  const ch = ['Bm', 'G', 'F#7', 'Bm', 'Em', 'Bm', 'F#7', 'Bm'];
  const lead = bars(
    'B5 . F#5 . D5 . B4 . D5 . F#5 . B5 . D6 .',
    'B5 . G5 . D5 . B4 . G5 . B5 . D6 . G6 .',
    'F#6 . C#6 . A#5 . F#5 . A#5 . C#6 . F#6 . . .',
    'D6 . B5 . F#5 . D5 . B4 . D5 . F#5 . B5 .',
    'E6 . B5 . G5 . E5 . G5 . B5 . E6 . G6 .',
    'F#6 . D6 . B5 . F#5 . B5 . D6 . F#6 . . .',
    'C#6 . A#5 . F#5 . C#5 . F#5 . A#5 . C#6 . F#6 .',
    'B5 . . . F#5 . D5 . B4 . . . - . . .'
  );
  return {
    bpm: 162,
    stepsPerBeat: 4,
    lead: { inst: LEAD_SHARP, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 1 2 0+ 1 2 0+ 2 0 1 2 0+ 2 1 0 2', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R 8 R 5 R 8 5 8 R 8 R 5 8 5 8 5') },
    drums: { steps: drumLoop('K . H K S . H K K K H . S . H H', 8, 'K S K S K S S S K K S S S S S S'), gain: 0.09 },
  };
}

function rootVillageSong(): Song {
  const ch = ['G', 'D', 'Em', 'C', 'G', 'D', 'C', 'D', 'Em', 'C', 'G', 'D', 'Em', 'C', 'D', 'G'];
  const lead = bars(
    'D5 . B4 D5 G5 . . F#5 E5 . D5 . B4 . D5 .',
    'A4 . . D5 F#5 . E5 . D5 . . . A4 . . .',
    'G5 . E5 G5 B5 . . A5 G5 . E5 . B4 . E5 .',
    'C5 . E5 . G5 . . . E5 . D5 . C5 . . .',
    'D5 . B4 D5 G5 . . A5 B5 . A5 . G5 . D5 .',
    'F#5 . . A5 D6 . . . C6 . B5 . A5 . F#5 .',
    'E5 . G5 . C6 . B5 . A5 . G5 . E5 . . .',
    'F#5 . . E5 D5 . . . - . . . . . . .',
    'B5 . B5 . G5 . E5 . B5 . . A5 G5 . . .',
    'C6 . . B5 A5 . G5 . E5 . . . G5 . . .',
    'D6 . . B5 G5 . . . B5 . A5 . G5 . D5 .',
    'A5 . . . F#5 . D5 . A5 . . B5 A5 . . .',
    'B5 . B5 . G5 . E5 . G5 . . A5 B5 . . .',
    'C6 . D6 . E6 . D6 . C6 . B5 . A5 . G5 .',
    'F#5 . A5 . D6 . C6 . B5 . A5 . F#5 . A5 .',
    'G5 . . . D5 . B4 . G5 . . . - . . .'
  );
  return {
    bpm: 148,
    stepsPerBeat: 4,
    lead: { inst: LEAD, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 . 1 2 . 1 0+ . 2 . 1 2 . 0+ 2 1', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . . R 5 . R . 8 . . 8 5 . 5 .') },
    drums: { steps: drumLoop('K . H . S . H K . K H . S . H H', 16, 'K . H . S . S . K S . S S S S S'), gain: 0.07 },
  };
}

// Bells under the ice: the lead rings alone, very high
function frozenCarillonSong(): Song {
  const ch = ['F#m', 'D', 'A', 'E', 'F#m', 'D', 'Bm', 'C#7'];
  const lead = bars(
    'F#5 . . C#6 . . A5 . F#6 . . . C#6 . . .',
    'D6 . . A5 . . F#5 . D6 . . . A5 . . .',
    'E6 . . C#6 . . A5 . E6 . . . C#6 . A5 .',
    'B5 . . G#5 . . E5 . B5 . . . E6 . . .',
    'F#6 . . C#6 . . A5 . C#6 . . . F#6 . G#6 .',
    'A6 . . F#6 . . D6 . A5 . . . D6 . . .',
    'B5 . D6 . F#6 . . . D6 . B5 . F#5 . . .',
    'G#5 . B5 . C#6 . F6 . G#6 . . . - . . .'
  );
  return {
    bpm: 138,
    stepsPerBeat: 4,
    lead: { inst: LEAD_SHARP, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0+ . 2 . 1+ . 2 . 0+ . 2 . 1+ . 0+ .', 5) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . . 5 . . 8 . R . . 5 . . 8 .') },
    drums: { steps: drumLoop('K . . H . . S . K . H . S . H .', 8), gain: 0.065 },
  };
}

// Drums first; the melody only answers them
function stormFestivalSong(): Song {
  const ch = ['Dm', 'Dm', 'C', 'Dm', 'F', 'C', 'A#', 'A7'];
  const lead = bars(
    'D5 . D5 F5 . D5 A5 . . G5 . F5 D5 . . .',
    'D5 . D5 F5 . D5 C6 . . A5 . G5 A5 . . .',
    'E5 . E5 G5 . E5 C6 . . G5 . E5 C5 . . .',
    'D5 . F5 A5 . D6 . . A5 . F5 . D5 . . .',
    'F5 . F5 A5 . F5 C6 . . D6 . C6 A5 . . .',
    'E5 . G5 C6 . E6 . . D6 . C6 . G5 . . .',
    'D6 . . A#5 . F5 D5 . F5 . A#5 . D6 . F6 .',
    'E6 . C#6 . A5 . E5 . A5 . C#6 . E6 . . .'
  );
  return {
    bpm: 156,
    stepsPerBeat: 4,
    lead: { inst: LEAD, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 . . 1 . . 2 . 0+ . . 2 . 1 . .', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . R . . R . R . 5 . R 8 . 5 .') },
    drums: { steps: drumLoop('K K . S K . S K K . S . K S S H', 8, 'K S K S K S S S K S S S S S S S'), gain: 0.1 },
  };
}

// Every pair of bars is the same one, forwards and backwards
function mirrorPalaceSong(): Song {
  const ch = ['Cm', 'Cm', 'G#', 'G#', 'Fm', 'Fm', 'G7', 'G7'];
  const lead = bars(
    'C5 . D#5 . G5 . C6 . D#6 . D6 . C6 . G5 .',
    'G5 . C6 . D6 . D#6 . C6 . G5 . D#5 . C5 .',
    'G#5 . C6 . D#6 . G#6 . G6 . D#6 . C6 . A#5 .',
    'A#5 . C6 . D#6 . G6 . G#6 . D#6 . C6 . G#5 .',
    'F5 . G#5 . C6 . F6 . G6 . F6 . C6 . G#5 .',
    'G#5 . C6 . F6 . G6 . F6 . C6 . G#5 . F5 .',
    'G5 . B5 . D6 . F6 . G6 . F6 . D6 . B5 .',
    'B5 . D6 . F6 . G6 . F6 . D6 . B5 . G5 .'
  );
  return {
    bpm: 144,
    stepsPerBeat: 4,
    lead: { inst: LEAD_SHARP, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 2 1 0+ 0+ 1 2 0 0 2 1 0+ 0+ 1 2 0', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . . . 8 . 5 . 5 . 8 . . . R .') },
    drums: { steps: drumLoop('K . H . S . . H H . . S . H . K', 8), gain: 0.075 },
  };
}

// The last night: slow steps under a lead that cannot stop
function edgeOfNightSong(): Song {
  const ch = ['C#m', 'A', 'F#m', 'G#7', 'C#m', 'A', 'D#dim', 'G#7'];
  const lead = bars(
    'C#6 . G#5 . E5 . G#5 . C#6 . D#6 . E6 . . .',
    'E6 . C#6 . A5 . C#6 . E6 . F#6 . E6 . C#6 .',
    'F#6 . C#6 . A5 . F#5 . A5 . C#6 . F#6 . G#6 .',
    'G#6 . D#6 . C6 . G#5 . C6 . D#6 . F#6 . . .',
    'C#6 E6 G#6 . E6 . C#6 . G#5 . C#6 . E6 . G#6 .',
    'A6 . E6 . C#6 . A5 . C#6 . E6 . A6 . . .',
    'A6 . F#6 . D#6 . A5 . D#6 . F#6 . A6 . F#6 .',
    'G#6 . F#6 . D#6 . C6 . G#5 . . . - . . .'
  );
  return {
    bpm: 160,
    stepsPerBeat: 4,
    lead: { inst: LEAD, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 1 2 1 0+ 1 2 1 0 1 2 1 0+ 2 1 2', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R R . R R . 5 . R R . R 8 . 5 .') },
    drums: { steps: drumLoop('K . H K S . K H K K H . S . H S', 8, 'K S K S K S S S K K S S S S S S'), gain: 0.09 },
  };
}

// Under the moon: a drum that walks, and a melody that answers from far away
function moonlitSavannaSong(): Song {
  const ch = ['Em', 'G', 'D', 'Em', 'C', 'G', 'Am', 'B7'];
  const lead = bars(
    'E5 . . G5 . . A5 . B5 . . . A5 . G5 .',
    'D5 . . G5 . . B5 . D6 . . . B5 . . .',
    'A5 . . F#5 . . D5 . F#5 . A5 . . . F#5 .',
    'E5 . . . B4 . E5 . G5 . . . - . . .',
    'G5 . . E5 . . C5 . E5 . G5 . C6 . . .',
    'B5 . . G5 . . D5 . G5 . B5 . D6 . . .',
    'C6 . . A5 . . E5 . A5 . C6 . E6 . D6 .',
    'D#6 . . B5 . . A5 . F#5 . . . D#5 . . .'
  );
  return {
    bpm: 138,
    stepsPerBeat: 4,
    lead: { inst: LEAD, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 . 2 . . 1 . 2 . 0+ . . 2 . 1 .', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . . R . . 5 . R . . 8 . . 5 .') },
    drums: { steps: drumLoop('K . H K . H S . K . H K . H S H', 8, 'K . K S . K S . K K S . S S S S'), gain: 0.085 },
  };
}

// Five notes and a lot of air: a poem read out loud
function paperGardenSong(): Song {
  const ch = ['Dm', 'Dm', 'A#', 'C', 'Dm', 'Am', 'Gm', 'A7'];
  const lead = bars(
    'D5 . . . F5 . G5 . A5 . . . C6 . A5 .',
    'G5 . A5 . F5 . . . D5 . . . F5 . . .',
    'D6 . . . C6 . A#5 . F5 . . . A#5 . . .',
    'C6 . A5 . G5 . . . E5 . G5 . C6 . . .',
    'D6 . F6 . D6 . C6 . A5 . . . G5 . A5 .',
    'C6 . . . A5 . E5 . A5 . . . C6 . D6 .',
    'A#5 . . . G5 . D5 . G5 . A#5 . D6 . . .',
    'C#6 . . . A5 . G5 . E5 . . . - . . .'
  );
  return {
    bpm: 126,
    stepsPerBeat: 4,
    lead: { inst: LEAD_SHARP, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 . 1 2 . . 0+ . 2 . 1 . 0 . . 2', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . . . . . 5 . 8 . . . 5 . . .') },
    drums: { steps: drumLoop('K . . H . . S . . H K . S . H .', 8, 'K . . H . . S . K . K . S . S S'), gain: 0.06 },
  };
}

// Roots: low, slow and impossible to stop
function elderForestSong(): Song {
  const ch = ['Gm', 'Gm', 'D#', 'F', 'Gm', 'A#', 'Cm', 'D7'];
  const lead = bars(
    'G4 . . . A#4 . . . D5 . . . C5 . A#4 .',
    'G5 . . . F5 . D5 . A#4 . . . D5 . . .',
    'D#5 . . . G5 . . . A#5 . . . G5 . D#5 .',
    'F5 . . . A5 . . . C6 . . . A5 . F5 .',
    'G5 . A#5 . D6 . . . C6 . A#5 . G5 . . .',
    'F5 . A#5 . D6 . . . F6 . D6 . A#5 . . .',
    'D#6 . . . C6 . G5 . C6 . D#6 . G6 . . .',
    'F#6 . . . D6 . C6 . A5 . F#5 . D5 . . .'
  );
  return {
    bpm: 118,
    stepsPerBeat: 4,
    lead: { inst: LEAD, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 . . 2 . . 1 . 0+ . . 2 . . 1 .', 3) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . R . . . R . 5 . R . . . 8 .') },
    drums: { steps: drumLoop('K . . . S . . K K . . . S . H .', 8, 'K . K . S . K . K . K . S S S S'), gain: 0.095 },
  };
}

// A march that shines so much that it frightens
function crownOfNoonSong(): Song {
  const ch = ['A', 'E', 'F#m', 'D', 'A', 'C#7', 'D', 'E7'];
  const lead = bars(
    'A5 . . C#6 E6 . . . C#6 . E6 . A6 . . .',
    'G#6 . . E6 B5 . . . E6 . G#6 . B6 . . .',
    'A6 . F#6 . C#6 . A5 . C#6 . F#6 . A6 . C#7 .',
    'B6 . A6 . F#6 . D6 . F#6 . A6 . D7 . . .',
    'C#7 . . A6 E6 . . . A6 . C#7 . E7 . C#7 .',
    'C#7 . G#6 . F6 . C#6 . F6 . G#6 . B6 . . .',
    'A6 . F#6 . D6 . A5 . D6 . F#6 . A6 . F#6 .',
    'G#6 . B6 . D7 . B6 . G#6 . E6 . D6 . B5 .'
  );
  return {
    bpm: 164,
    stepsPerBeat: 4,
    lead: { inst: LEAD_SHARP, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 1 2 0+ 2 1 0 1 0 1 2 0+ 2 0+ 2 1', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . R 8 . R 5 . R . R 8 . 5 8 5') },
    drums: { steps: drumLoop('K H S H K K S H K H S H K S S H', 8, 'K S K S K S S S K S S S S S S S'), gain: 0.085 },
  };
}

// The story between one match and the next
function storySong(): Song {
  const ch = ['Am', 'F', 'C', 'G', 'Dm', 'Am', 'E7', 'Am'];
  const lead = bars(
    'A4 . . . E5 . . . C5 . . . B4 . A4 .',
    'F4 . . . C5 . . . A4 . . . G4 . F4 .',
    'G4 . . . E5 . . . G5 . . . E5 . C5 .',
    'D5 . . . B4 . . . G4 . . . B4 . D5 .',
    'F5 . . . D5 . . . A4 . . . D5 . F5 .',
    'E5 . . . C5 . . . A4 . . . C5 . E5 .',
    'G#5 . . . E5 . . . B4 . . . D5 . E5 .',
    'A5 . . . - . . . E5 . . . C5 . . .'
  );
  return {
    bpm: 104,
    stepsPerBeat: 4,
    lead: { inst: LEAD_SHARP, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 . . . 1 . . . 2 . . . 1 . . .', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . . . . . . . 5 . . . . . . .') },
    drums: { steps: drumLoop('K . . . . . H . S . . . . . H .', 8), gain: 0.04 },
  };
}

function victorySong(): Song {
  const ch = ['C', 'G', 'Am', 'F', 'C', 'G', 'C', 'C'];
  const lead = bars(
    'C5 . E5 . G5 . . . C6 . . . G5 . E5 .',
    'D5 . G5 . B5 . . . D6 . . . B5 . G5 .',
    'E5 . A5 . C6 . . . E6 . D6 . C6 . A5 .',
    'F5 . A5 . C6 . . . F6 . . . C6 . A5 .',
    'G5 . C6 . E6 . . . G6 . E6 . C6 . G5 .',
    'B5 . . . G5 . D5 . G5 . B5 . D6 . . .',
    'C6 . . . G5 . E5 . C6 . . . E6 . . .',
    'C6 . . . - . . . - . . . - . . .'
  );
  return {
    bpm: 136,
    stepsPerBeat: 4,
    lead: { inst: LEAD, steps: lead },
    harmony: { inst: ARP, steps: arp(ch, '0 . 1 . 2 . 0+ . 2 . 1 . 0 . 2 .', 4) },
    bass: { inst: BASS, steps: bassLine(ch, 'R . 5 . 8 . 5 . R . 5 . 8 . . .') },
    drums: { steps: drumLoop('K . H . S . H . K . H . S . H H', 8), gain: 0.065 },
  };
}

const BUILDERS: Record<BgmTrackId, () => Song> = {
  title: titleSong,
  select: selectSong,
  sky_pagoda: skyPagodaSong,
  molten_anvil: moltenAnvilSong,
  cyber_rooftop: cyberRooftopSong,
  coral_harbor: coralHarborSong,
  amber_observatory: amberObservatorySong,
  clockwork_sanctum: clockworkSanctumSong,
  root_village: rootVillageSong,
  frozen_carillon: frozenCarillonSong,
  storm_festival: stormFestivalSong,
  mirror_palace: mirrorPalaceSong,
  edge_of_night: edgeOfNightSong,
  moonlit_savanna: moonlitSavannaSong,
  paper_garden: paperGardenSong,
  elder_forest: elderForestSong,
  crown_of_noon: crownOfNoonSong,
  story: storySong,
  victory: victorySong,
};

export function getSong(track: BgmTrackId): Song {
  return BUILDERS[track]();
}
