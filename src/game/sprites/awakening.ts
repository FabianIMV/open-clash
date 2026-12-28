// ============================================================================
// How every fighter looks once awakened: the colors that change (hair, cloth,
// metal) and the two colors of the aura. The sheet is not painted again: the
// colors of the normal one are swapped, a few rows at a time.
// A higher level would be another table like `LOOKS`.
// ============================================================================

import type { FighterId } from '../types';
import type { AtlasData } from './atlas';
import { COLORS, dark, type Colors } from './costumes';
import { ramp } from './rig';

interface AwakeLook {
  colors: Partial<Omit<Colors, 'glow' | 'skin'>>;
  /** Outer flame and inner flame. */
  aura: [string, string];
}

/** Rumbo's aura goes around the prism. */
export const PRISM = ['#ff7051', '#ffc93d', '#8fe05a', '#4fd8e8', '#6f8dff', '#e07bff'];

const LOOKS: Record<FighterId, [AwakeLook, AwakeLook]> = {
  // Storm Heart: lightning in his hair, a sky-blue gale
  kairo: [
    { colors: { hair: '#6fdcff', primary: '#22b8ff', accent: '#ffe14a' }, aura: ['#38bdf8', '#d8f6ff'] },
    { colors: { hair: '#9dff8f', primary: '#2fd98a', accent: '#ffb27a' }, aura: ['#3ddc84', '#e0ffe8'] },
  ],
  // White Steel: the armor just out of the forge
  bram: [
    { colors: { hair: '#ff8c1f', metal: '#fff1c4', primary: '#ff3d1f', accent: '#ffe14a' }, aura: ['#ff6a1f', '#ffe08a'] },
    { colors: { hair: '#f4fbff', metal: '#fff0c0', primary: '#3f8dff', accent: '#dffcff' }, aura: ['#4f9dff', '#dff2ff'] },
  ],
  // Neon Overload: every light at once
  vesper: [
    { colors: { hair: '#6ffbff', primary: '#c04dff', secondary: '#4b2a94', accent: '#ffe95c' }, aura: ['#e44dff', '#9ffcff'] },
    { colors: { hair: '#fff27a', primary: '#ff4f8f', secondary: '#6b2350', accent: '#8dffb0' }, aura: ['#ff4f8f', '#fff6b0'] },
  ],
  // High Tide: the foam in her hair
  cora: [
    { colors: { hair: '#7ff5ea', primary: '#1ed6c6', accent: '#ffd3e6', boot: '#3a86e8' }, aura: ['#16c9c0', '#d6fff6'] },
    { colors: { hair: '#ffd08a', primary: '#6f7dff', accent: '#fff0b8', boot: '#c25a80' }, aura: ['#6f7dff', '#e6eaff'] },
  ],
  // High Noon: robes of pure light
  solis: [
    { colors: { hair: '#ffffff', primary: '#ffc21f', secondary: '#d9551f', accent: '#fff8d0', metal: '#fff2b0' }, aura: ['#ffb81f', '#fffbd6'] },
    { colors: { hair: '#ffffff', primary: '#7a68f0', secondary: '#3a35a0', accent: '#e4f6ff', metal: '#f4f8ff' }, aura: ['#8f9dff', '#eef4ff'] },
  ],
  // Thirteenth Hour: the brass turns to blood
  umbra: [
    { colors: { primary: '#7420d8', secondary: '#3f1190', accent: '#ff2850', metal: '#ff5a6e' }, aura: ['#9a3dff', '#ff7d9a'] },
    { colors: { primary: '#d42452', secondary: '#701234', accent: '#5cffd6', metal: '#7dffe0' }, aura: ['#e0325f', '#a8fff0'] },
  ],
  // Prism Heart: cap and scarf of light
  rumbo: [
    { colors: { hair: '#ffe9a8', primary: '#fff0b0', secondary: '#ff7fd0', accent: '#5fe4ff' }, aura: ['#ffc93d', '#ffffff'] },
    { colors: { hair: '#ffe0f4', primary: '#ffb8e0', secondary: '#7df0c0', accent: '#fff8b0' }, aura: ['#e07bff', '#ffffff'] },
  ],
};

export function auraOf(id: FighterId, look: 0 | 1): [string, string] {
  return LOOKS[id][look].aura;
}

export function awakenedColors(id: FighterId, look: 0 | 1): Colors {
  return { ...COLORS[id][look], ...LOOKS[id][look].colors };
}

const pack = (c: ArrayLike<number>, i = 0) => (c[i] << 16) | (c[i + 1] << 8) | c[i + 2];

/** Swaps the colors of a painted sheet, working for about `ms` at a time. */
export class AwakenJob {
  private swaps = new Map<number, ArrayLike<number>>();
  private out: Uint8Array;
  private at = 0;

  constructor(
    id: FighterId,
    look: 0 | 1,
    private data: AtlasData
  ) {
    this.out = data.pixels.slice();
    const from = COLORS[id][look];
    const to = LOOKS[id][look].colors;
    for (const key of Object.keys(to) as Array<keyof typeof to>) {
      const [a, b] = [ramp(from[key]), ramp(to[key]!)];
      const [da, db] = [dark(a), dark(b)];
      for (let i = 0; i < 3; i++) {
        this.swaps.set(pack(a[i]), b[i]);
        this.swaps.set(pack(da[i]), db[i]);
      }
    }
  }

  get progress(): number {
    return this.at / this.out.length;
  }

  step(ms: number): AtlasData | null {
    const end = Date.now() + ms;
    const px = this.out;
    const row = this.data.width * 4;
    while (this.at < px.length) {
      for (const stop = this.at + row; this.at < stop; this.at += 4) {
        if (px[this.at + 3] === 0) continue;
        const c = this.swaps.get(pack(px, this.at));
        if (!c) continue;
        px[this.at] = c[0];
        px[this.at + 1] = c[1];
        px[this.at + 2] = c[2];
      }
      if (Date.now() >= end && this.at < px.length) return null;
    }
    return { ...this.data, pixels: px };
  }
}
