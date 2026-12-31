// ============================================================================
// Pure JS 8-bit/16-bit fighting SFX synthesizer (PCM WAV bytes for Expo Audio).
// ============================================================================

import { encodeWav } from './chiptune';
import type { SfxId } from '../game/types';

type WaveKind = 'pulse12' | 'pulse25' | 'pulse50' | 'triangle' | 'noise';

interface ToneEvent {
  wave: WaveKind;
  startSec: number;
  durSec: number;
  freqStart: number;
  freqEnd?: number;
  gain: number;
  decay?: boolean;
}

const SR = 22050;

function midiFreq(m: number): number {
  return 440 * Math.pow(2, (m - 69) / 12);
}

function renderToneEvents(events: ToneEvent[], totalSec: number): Uint8Array {
  const len = Math.max(64, Math.ceil(totalSec * SR));
  const buf = new Float32Array(len);
  let lfsr = 0x7fff;

  for (const ev of events) {
    const i0 = Math.max(0, Math.floor(ev.startSec * SR));
    const n = Math.max(1, Math.floor(ev.durSec * SR));
    const i1 = Math.min(len, i0 + n);
    let phase = 0;
    const f0 = ev.freqStart;
    const f1 = ev.freqEnd ?? f0;

    for (let i = i0; i < i1; i++) {
      const k = (i - i0) / n;
      const freq = f0 + (f1 - f0) * k;
      const env = ev.decay === false ? 1 : Math.max(0, 1 - k);
      let s = 0;
      if (ev.wave === 'noise') {
        if ((i & 3) === 0 || freq > 2400) {
          const bit = ((lfsr >> 0) ^ (lfsr >> 1)) & 1;
          lfsr = (lfsr >> 1) | (bit << 14);
        }
        s = lfsr & 1 ? 1 : -1;
      } else {
        phase = (phase + freq / SR) % 1;
        if (ev.wave === 'triangle') {
          s = phase < 0.5 ? 4 * phase - 1 : 3 - 4 * phase;
        } else {
          const duty = ev.wave === 'pulse12' ? 0.125 : ev.wave === 'pulse25' ? 0.25 : 0.5;
          s = phase < duty ? 1 : -1;
        }
      }
      buf[i] += s * ev.gain * env;
    }
  }

  return encodeWav(buf, SR);
}

export function synthesizeSfxWav(id: SfxId): Uint8Array {
  switch (id) {
    case 'menu_move':
      return renderToneEvents([{ wave: 'pulse25', startSec: 0, durSec: 0.05, freqStart: midiFreq(79), gain: 0.16 }], 0.06);
    case 'menu_select':
      return renderToneEvents(
        [
          { wave: 'pulse25', startSec: 0, durSec: 0.06, freqStart: midiFreq(76), gain: 0.18 },
          { wave: 'pulse25', startSec: 0.05, durSec: 0.12, freqStart: midiFreq(83), gain: 0.2 },
        ],
        0.18
      );
    case 'round_bell':
      return renderToneEvents(
        [
          { wave: 'triangle', startSec: 0, durSec: 0.5, freqStart: midiFreq(81), gain: 0.28 },
          { wave: 'pulse12', startSec: 0, durSec: 0.3, freqStart: midiFreq(93), gain: 0.1 },
        ],
        0.52
      );
    case 'fight_start':
      return renderToneEvents(
        [
          { wave: 'pulse25', startSec: 0, durSec: 0.12, freqStart: midiFreq(72), gain: 0.2 },
          { wave: 'pulse25', startSec: 0.08, durSec: 0.24, freqStart: midiFreq(79), gain: 0.24 },
          { wave: 'noise', startSec: 0, durSec: 0.15, freqStart: 3200, freqEnd: 800, gain: 0.16 },
        ],
        0.34
      );
    case 'jump':
      return renderToneEvents([{ wave: 'pulse25', startSec: 0, durSec: 0.14, freqStart: 220, freqEnd: 560, gain: 0.16 }], 0.15);
    case 'land':
      return renderToneEvents(
        [
          { wave: 'triangle', startSec: 0, durSec: 0.07, freqStart: 140, freqEnd: 65, gain: 0.22 },
          { wave: 'noise', startSec: 0, durSec: 0.05, freqStart: 900, gain: 0.08 },
        ],
        0.08
      );
    case 'dash':
      return renderToneEvents(
        [
          { wave: 'noise', startSec: 0, durSec: 0.14, freqStart: 2800, freqEnd: 700, gain: 0.18 },
          { wave: 'triangle', startSec: 0, durSec: 0.12, freqStart: 420, freqEnd: 180, gain: 0.16 },
        ],
        0.15
      );
    case 'parry_stance':
      return renderToneEvents([{ wave: 'pulse12', startSec: 0, durSec: 0.09, freqStart: midiFreq(84), freqEnd: midiFreq(91), gain: 0.14 }], 0.1);
    case 'parry':
      return renderToneEvents(
        [
          { wave: 'pulse12', startSec: 0, durSec: 0.22, freqStart: midiFreq(96), gain: 0.24 },
          { wave: 'triangle', startSec: 0.02, durSec: 0.28, freqStart: midiFreq(88), gain: 0.24 },
          { wave: 'noise', startSec: 0, durSec: 0.06, freqStart: 6000, gain: 0.18 },
        ],
        0.32
      );
    case 'whoosh_light':
      return renderToneEvents([{ wave: 'noise', startSec: 0, durSec: 0.08, freqStart: 2600, freqEnd: 900, gain: 0.14 }], 0.09);
    case 'whoosh_heavy':
      return renderToneEvents(
        [
          { wave: 'noise', startSec: 0, durSec: 0.16, freqStart: 1800, freqEnd: 400, gain: 0.2 },
          { wave: 'triangle', startSec: 0, durSec: 0.14, freqStart: 260, freqEnd: 110, gain: 0.16 },
        ],
        0.18
      );
    case 'special_cast':
      return renderToneEvents(
        [
          { wave: 'pulse25', startSec: 0, durSec: 0.2, freqStart: 320, freqEnd: 980, gain: 0.2 },
          { wave: 'noise', startSec: 0, durSec: 0.18, freqStart: 3200, freqEnd: 1400, gain: 0.12 },
        ],
        0.22
      );
    case 'projectile':
      return renderToneEvents(
        [
          { wave: 'pulse12', startSec: 0, durSec: 0.16, freqStart: 980, freqEnd: 420, gain: 0.18 },
          { wave: 'triangle', startSec: 0, durSec: 0.14, freqStart: 640, freqEnd: 280, gain: 0.16 },
        ],
        0.18
      );
    case 'clash':
      return renderToneEvents(
        [
          { wave: 'pulse12', startSec: 0, durSec: 0.18, freqStart: 1400, freqEnd: 780, gain: 0.22 },
          { wave: 'noise', startSec: 0, durSec: 0.14, freqStart: 4800, gain: 0.22 },
        ],
        0.2
      );
    case 'block':
      return renderToneEvents(
        [
          { wave: 'triangle', startSec: 0, durSec: 0.1, freqStart: 260, freqEnd: 120, gain: 0.26 },
          { wave: 'pulse25', startSec: 0, durSec: 0.07, freqStart: 620, freqEnd: 340, gain: 0.14 },
        ],
        0.12
      );
    case 'hit_light':
      return renderToneEvents(
        [
          { wave: 'noise', startSec: 0, durSec: 0.08, freqStart: 3400, freqEnd: 900, gain: 0.28 },
          { wave: 'triangle', startSec: 0, durSec: 0.09, freqStart: 220, freqEnd: 85, gain: 0.3 },
        ],
        0.1
      );
    case 'hit_heavy':
      return renderToneEvents(
        [
          { wave: 'noise', startSec: 0, durSec: 0.16, freqStart: 2400, freqEnd: 400, gain: 0.34 },
          { wave: 'triangle', startSec: 0, durSec: 0.18, freqStart: 180, freqEnd: 52, gain: 0.38 },
          { wave: 'pulse50', startSec: 0, durSec: 0.1, freqStart: 340, freqEnd: 90, gain: 0.16 },
        ],
        0.2
      );
    case 'hit_super':
      return renderToneEvents(
        [
          { wave: 'noise', startSec: 0, durSec: 0.26, freqStart: 4200, freqEnd: 300, gain: 0.36 },
          { wave: 'triangle', startSec: 0, durSec: 0.28, freqStart: 220, freqEnd: 42, gain: 0.42 },
          { wave: 'pulse25', startSec: 0, durSec: 0.22, freqStart: 880, freqEnd: 160, gain: 0.2 },
        ],
        0.3
      );
    // The giants: a horn that comes from below, a limb as big as a house, its weight, and stone that breaks
    case 'giant_call':
      return renderToneEvents(
        [
          { wave: 'pulse50', startSec: 0, durSec: 0.75, freqStart: 58, freqEnd: 87, gain: 0.2, decay: false },
          { wave: 'triangle', startSec: 0, durSec: 0.85, freqStart: 44, freqEnd: 66, gain: 0.34 },
          { wave: 'pulse25', startSec: 0.16, durSec: 0.62, freqStart: 116, freqEnd: 174, gain: 0.14 },
          { wave: 'noise', startSec: 0, durSec: 0.8, freqStart: 260, freqEnd: 900, gain: 0.1 },
        ],
        0.9
      );
    case 'giant_swing':
      return renderToneEvents(
        [
          { wave: 'noise', startSec: 0, durSec: 0.42, freqStart: 500, freqEnd: 2600, gain: 0.14 },
          { wave: 'triangle', startSec: 0, durSec: 0.4, freqStart: 70, freqEnd: 150, gain: 0.24 },
        ],
        0.44
      );
    case 'giant_blow':
      return renderToneEvents(
        [
          { wave: 'triangle', startSec: 0, durSec: 0.5, freqStart: 110, freqEnd: 28, gain: 0.42 },
          { wave: 'noise', startSec: 0, durSec: 0.34, freqStart: 1600, freqEnd: 200, gain: 0.26 },
          { wave: 'pulse50', startSec: 0, durSec: 0.12, freqStart: 90, freqEnd: 40, gain: 0.2 },
        ],
        0.52
      );
    case 'giant_break':
      return renderToneEvents(
        [
          { wave: 'noise', startSec: 0, durSec: 0.6, freqStart: 4200, freqEnd: 300, gain: 0.24 },
          { wave: 'pulse25', startSec: 0, durSec: 0.4, freqStart: 700, freqEnd: 90, gain: 0.16 },
          { wave: 'pulse12', startSec: 0.08, durSec: 0.4, freqStart: 1200, freqEnd: 160, gain: 0.12 },
          { wave: 'triangle', startSec: 0.05, durSec: 0.5, freqStart: 90, freqEnd: 34, gain: 0.3 },
        ],
        0.66
      );
    case 'super_flash':
      return renderToneEvents(
        [
          ...[72, 76, 79, 84, 88].map((m, i) => ({
            wave: 'pulse12' as WaveKind,
            startSec: i * 0.035,
            durSec: 0.18,
            freqStart: midiFreq(m),
            gain: 0.16,
          })),
          { wave: 'noise', startSec: 0, durSec: 0.25, freqStart: 5000, freqEnd: 1200, gain: 0.14 },
        ],
        0.36
      );
    case 'ko':
      return renderToneEvents(
        [
          { wave: 'noise', startSec: 0, durSec: 0.48, freqStart: 3600, freqEnd: 180, gain: 0.36 },
          { wave: 'triangle', startSec: 0, durSec: 0.5, freqStart: 160, freqEnd: 38, gain: 0.4 },
          { wave: 'pulse50', startSec: 0.05, durSec: 0.35, freqStart: 440, freqEnd: 88, gain: 0.16 },
        ],
        0.54
      );
    case 'victory':
      return renderToneEvents(
        [72, 76, 79, 84].map((m, i) => ({
          wave: 'pulse25' as WaveKind,
          startSec: i * 0.08,
          durSec: i === 3 ? 0.36 : 0.09,
          freqStart: midiFreq(m),
          gain: 0.2,
        })),
        0.65
      );
    case 'defeat':
      return renderToneEvents(
        [67, 64, 60, 55].map((m, i) => ({
          wave: 'triangle' as WaveKind,
          startSec: i * 0.12,
          durSec: 0.18,
          freqStart: midiFreq(m),
          gain: 0.24,
        })),
        0.66
      );
    case 'throw':
      return renderToneEvents(
        [
          { wave: 'noise', startSec: 0, durSec: 0.05, freqStart: 1200, gain: 0.2 },
          { wave: 'pulse25', startSec: 0.03, durSec: 0.2, freqStart: 180, freqEnd: 620, gain: 0.16 },
          { wave: 'noise', startSec: 0.06, durSec: 0.16, freqStart: 2600, freqEnd: 900, gain: 0.13 },
        ],
        0.25
      );
    case 'tech':
      return renderToneEvents(
        [
          { wave: 'pulse12', startSec: 0, durSec: 0.07, freqStart: midiFreq(88), gain: 0.2 },
          { wave: 'pulse12', startSec: 0.06, durSec: 0.12, freqStart: midiFreq(81), gain: 0.2 },
          { wave: 'noise', startSec: 0, durSec: 0.06, freqStart: 4200, gain: 0.2 },
        ],
        0.2
      );
    case 'armor':
      return renderToneEvents(
        [
          { wave: 'triangle', startSec: 0, durSec: 0.22, freqStart: 520, freqEnd: 470, gain: 0.28 },
          { wave: 'pulse12', startSec: 0, durSec: 0.14, freqStart: 1310, freqEnd: 1180, gain: 0.14 },
          { wave: 'noise', startSec: 0, durSec: 0.04, freqStart: 5200, gain: 0.2 },
        ],
        0.24
      );
    case 'warp':
      return renderToneEvents(
        [
          { wave: 'pulse25', startSec: 0, durSec: 0.1, freqStart: 1200, freqEnd: 260, gain: 0.15 },
          { wave: 'pulse25', startSec: 0.1, durSec: 0.12, freqStart: 300, freqEnd: 1500, gain: 0.15 },
        ],
        0.24
      );
    case 'drill':
      return renderToneEvents(
        [
          ...[0, 1, 2, 3, 4, 5].map((i) => ({
            wave: 'pulse50' as WaveKind,
            startSec: i * 0.035,
            durSec: 0.032,
            freqStart: 150 + i * 26,
            freqEnd: 220 + i * 26,
            gain: 0.14,
          })),
          { wave: 'noise', startSec: 0, durSec: 0.21, freqStart: 2600, gain: 0.08 },
        ],
        0.23
      );
    case 'burst':
      return renderToneEvents(
        [
          { wave: 'noise', startSec: 0, durSec: 0.32, freqStart: 3000, freqEnd: 300, gain: 0.26 },
          { wave: 'triangle', startSec: 0, durSec: 0.3, freqStart: 110, freqEnd: 330, gain: 0.3 },
          { wave: 'pulse25', startSec: 0.02, durSec: 0.2, freqStart: 260, freqEnd: 760, gain: 0.12 },
        ],
        0.34
      );
    case 'thud':
      return renderToneEvents(
        [
          { wave: 'triangle', startSec: 0, durSec: 0.16, freqStart: 130, freqEnd: 40, gain: 0.42 },
          { wave: 'noise', startSec: 0, durSec: 0.09, freqStart: 900, gain: 0.18 },
        ],
        0.18
      );
    case 'counter':
      return renderToneEvents(
        [
          { wave: 'pulse12', startSec: 0, durSec: 0.06, freqStart: midiFreq(86), gain: 0.2 },
          { wave: 'pulse12', startSec: 0.05, durSec: 0.2, freqStart: midiFreq(93), gain: 0.22 },
          { wave: 'noise', startSec: 0, durSec: 0.12, freqStart: 4600, freqEnd: 900, gain: 0.26 },
          { wave: 'triangle', startSec: 0, durSec: 0.18, freqStart: 240, freqEnd: 60, gain: 0.34 },
        ],
        0.28
      );
    case 'power_up':
      // The riser lasts until the burst (20 frames), then it opens up
      return renderToneEvents(
        [
          { wave: 'noise', startSec: 0, durSec: 0.34, freqStart: 500, freqEnd: 4200, gain: 0.14 },
          { wave: 'triangle', startSec: 0, durSec: 0.34, freqStart: 70, freqEnd: 300, gain: 0.3 },
          { wave: 'pulse25', startSec: 0, durSec: 0.34, freqStart: 160, freqEnd: 900, gain: 0.12 },
          { wave: 'noise', startSec: 0.34, durSec: 0.42, freqStart: 5200, freqEnd: 300, gain: 0.26 },
          { wave: 'triangle', startSec: 0.34, durSec: 0.4, freqStart: 180, freqEnd: 42, gain: 0.4 },
          ...[60, 67, 72, 79].map((n, i) => ({ wave: 'pulse25' as WaveKind, startSec: 0.36 + i * 0.05, durSec: 0.5 - i * 0.05, freqStart: midiFreq(n), gain: 0.1 })),
        ],
        0.95
      );
    case 'power_down':
      return renderToneEvents(
        [
          { wave: 'pulse25', startSec: 0, durSec: 0.32, freqStart: 700, freqEnd: 120, gain: 0.16 },
          { wave: 'noise', startSec: 0, durSec: 0.28, freqStart: 2400, freqEnd: 300, gain: 0.1 },
        ],
        0.34
      );
    case 'titan_step':
      // Far away and very low; the short knock on top is what a phone can play
      return renderToneEvents(
        [
          { wave: 'triangle', startSec: 0, durSec: 0.26, freqStart: 84, freqEnd: 34, gain: 0.4 },
          { wave: 'pulse50', startSec: 0, durSec: 0.1, freqStart: 150, freqEnd: 60, gain: 0.11 },
          { wave: 'noise', startSec: 0.01, durSec: 0.12, freqStart: 500, gain: 0.06 },
        ],
        0.28
      );
    case 'titan_roar':
      // A throat made of short grains: each one falls a little, and all of them swell, shake and sink
      return renderToneEvents(
        [
          ...Array.from({ length: 26 }, (_, i): ToneEvent[] => {
            const t = i / 25;
            const swell = t < 0.25 ? 0.25 + t * 3 : 1 - ((t - 0.25) / 0.75) * 0.75;
            const f = (t < 0.25 ? 80 + t * 240 : 140 - (t - 0.25) * 110) * (i % 2 ? 1.12 : 0.94);
            return [
              { wave: 'pulse50', startSec: i * 0.046, durSec: 0.062, freqStart: f, freqEnd: f * 0.86, gain: 0.27 * swell },
              { wave: 'pulse25', startSec: i * 0.046, durSec: 0.062, freqStart: f * 2.03, freqEnd: f * 1.7, gain: 0.14 * swell },
              { wave: 'noise', startSec: i * 0.046, durSec: 0.055, freqStart: 700, gain: 0.17 * swell },
            ];
          }).flat(),
          { wave: 'triangle', startSec: 0, durSec: 1.24, freqStart: 98, freqEnd: 40, gain: 0.3 },
        ],
        1.26
      );
    case 'titan_slam':
      return renderToneEvents(
        [
          { wave: 'noise', startSec: 0, durSec: 0.42, freqStart: 3800, freqEnd: 200, gain: 0.32 },
          { wave: 'triangle', startSec: 0, durSec: 0.6, freqStart: 150, freqEnd: 30, gain: 0.42 },
          { wave: 'pulse50', startSec: 0, durSec: 0.24, freqStart: 210, freqEnd: 44, gain: 0.16 },
          // The rubble that falls after
          ...[0.3, 0.39, 0.46, 0.56, 0.64, 0.76].map((at, i) => ({ wave: 'noise' as WaveKind, startSec: at, durSec: 0.07, freqStart: i % 2 ? 1500 : 3000, gain: 0.17 - i * 0.02 })),
          ...[0.32, 0.47, 0.65].map((at, i) => ({ wave: 'triangle' as WaveKind, startSec: at, durSec: 0.07, freqStart: 260 - i * 40, freqEnd: 110, gain: 0.18 - i * 0.04 })),
        ],
        0.86
      );
    case 'titan_warn':
      // Two round pips, the second one longer. C and F belong to the three titan songs
      return renderToneEvents(
        [
          ...[0, 0.11].flatMap((at, i): ToneEvent[] => [
            { wave: 'triangle', startSec: at, durSec: 0.09 + i * 0.09, freqStart: midiFreq(84), gain: 0.24 },
            { wave: 'pulse25', startSec: at, durSec: 0.07 + i * 0.07, freqStart: midiFreq(77), gain: 0.1 },
          ]),
        ],
        0.3
      );
    case 'spark':
      return renderToneEvents(
        [
          { wave: 'triangle', startSec: 0, durSec: 0.04, freqStart: midiFreq(96), gain: 0.14 },
          { wave: 'triangle', startSec: 0.028, durSec: 0.07, freqStart: midiFreq(101), gain: 0.15 },
          { wave: 'pulse12', startSec: 0.028, durSec: 0.04, freqStart: midiFreq(101), gain: 0.035 },
        ],
        0.1
      );
    case 'smash':
      return renderToneEvents(
        [
          { wave: 'noise', startSec: 0, durSec: 0.15, freqStart: 4200, freqEnd: 600, gain: 0.3 },
          { wave: 'triangle', startSec: 0, durSec: 0.14, freqStart: 260, freqEnd: 70, gain: 0.3 },
          { wave: 'pulse50', startSec: 0, durSec: 0.05, freqStart: 520, freqEnd: 190, gain: 0.14 },
          // The pieces
          ...[0.09, 0.15, 0.22].flatMap((at, i): ToneEvent[] => [
            { wave: 'noise', startSec: at, durSec: 0.05, freqStart: 3000, gain: 0.15 - i * 0.03 },
            { wave: 'pulse50', startSec: at, durSec: 0.03, freqStart: 430 - i * 70, freqEnd: 200, gain: 0.08 },
          ]),
        ],
        0.3
      );
    case 'core_break':
      return renderToneEvents(
        [
          { wave: 'noise', startSec: 0, durSec: 0.16, freqStart: 6000, gain: 0.24 },
          { wave: 'triangle', startSec: 0, durSec: 0.24, freqStart: 210, freqEnd: 46, gain: 0.34 },
          { wave: 'pulse12', startSec: 0, durSec: 0.12, freqStart: 2300, freqEnd: 1300, gain: 0.14 },
          // The glitter goes up
          ...[84, 89, 91, 96, 101, 103, 108].flatMap((n, i): ToneEvent[] => [
            { wave: 'triangle', startSec: 0.08 + i * 0.055, durSec: 0.2, freqStart: midiFreq(n), gain: 0.15 },
            { wave: 'pulse12', startSec: 0.08 + i * 0.055, durSec: 0.1, freqStart: midiFreq(n), gain: 0.06 },
          ]),
        ],
        0.64
      );
    case 'grow':
      // Every beat is higher and louder than the last, and then the whole chord stands up
      return renderToneEvents(
        [
          ...[41, 48, 53, 57, 60, 65, 69, 72].flatMap((n, i): ToneEvent[] => [
            { wave: 'pulse25', startSec: i * 0.08, durSec: 0.13, freqStart: midiFreq(n), freqEnd: midiFreq(n + 2), gain: 0.09 + i * 0.012 },
            { wave: 'triangle', startSec: i * 0.08, durSec: 0.1, freqStart: 60 + i * 16, freqEnd: 74 + i * 18, gain: 0.16 + i * 0.012 },
            { wave: 'noise', startSec: i * 0.08, durSec: 0.08, freqStart: 1200 + i * 400, gain: 0.02 + i * 0.012 },
          ]),
          { wave: 'triangle', startSec: 0.64, durSec: 0.44, freqStart: 175, freqEnd: 44, gain: 0.34 },
          { wave: 'noise', startSec: 0.64, durSec: 0.26, freqStart: 4600, freqEnd: 400, gain: 0.16 },
          ...[65, 72, 77, 81].map((n) => ({ wave: 'pulse25' as WaveKind, startSec: 0.64, durSec: 0.46, freqStart: midiFreq(n), gain: 0.07 })),
        ],
        1.12
      );
  }
}
