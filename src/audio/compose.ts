// ============================================================================
// Tools to write songs with: bars of sixteen steps, chords, arpeggios, drums
// and the instruments that the whole soundtrack shares.
// ============================================================================

import { noteToMidi, seq, type Instrument } from './chiptune';

export function bars(...src: string[]): string[] {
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

export function bassLine(chords: string[], pattern: string, octave = 2): string[] {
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

export function arp(chords: string[], pattern: string, octave = 4): string[] {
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

export function drumLoop(pattern: string, barsN: number, fill?: string): string[] {
  const p = seq(pattern);
  const f = fill ? seq(fill) : p;
  const out: string[] = [];
  for (let i = 0; i < barsN; i++) out.push(...(i % 4 === 3 ? f : p));
  return out;
}

export const LEAD: Instrument = { duty: 0.25, gain: 0.19, attack: 0.003, decay: 0.09, sustain: 0.7, release: 0.05, vibrato: 0.3, vibratoRate: 6 };
export const LEAD_SHARP: Instrument = { duty: 0.125, gain: 0.17, attack: 0.002, decay: 0.08, sustain: 0.65, release: 0.04, vibrato: 0.25 };
export const ARP: Instrument = { duty: 0.125, gain: 0.075, attack: 0.002, decay: 0.05, sustain: 0.35, release: 0.03 };
export const BASS: Instrument = { duty: 'tri', gain: 0.34, attack: 0.002, decay: 0.04, sustain: 0.85, release: 0.03 };
