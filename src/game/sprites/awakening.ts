// ============================================================================
// How every fighter looks once awakened: the colors that change (hair, cloth,
// metal) and the two colors of the aura. The sheet is not painted again: the
// colors of the normal one are swapped, a few rows at a time.
// `LOOKS` is phase 1 and `HIGHER` phase 2, which also lights up the outline.
// What else phase 2 has is in `phaseTwo.ts`.
// ============================================================================

import type { FighterId } from '../types';
import type { AtlasData } from './atlas';
import { COLORS, dark, type Colors } from './costumes';
import { hex } from './pixels';
import { OUTLINE, ramp } from './rig';

interface AwakeLook {
  colors: Partial<Omit<Colors, 'glow' | 'skin'>>;
  /** Outer flame and inner flame. */
  aura: [string, string];
  /** Color of the outline, instead of black. */
  line?: string;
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
  // First Snow: her jacket turns to ice
  niva: [
    { colors: { hair: '#ffffff', primary: '#5fc8f2', accent: '#ff9fc0', metal: '#ffffff', boot: '#8fdcf5' }, aura: ['#6fdcff', '#ffffff'] },
    { colors: { hair: '#ffb3dd', primary: '#e8589a', accent: '#b8f4ff', metal: '#ffffff', boot: '#ff9fcf' }, aura: ['#ff7fc0', '#ffffff'] },
  ],
  // Storm Beat: hair and vest full of thunder
  tambo: [
    { colors: { hair: '#ffe95c', primary: '#8fe03a', secondary: '#fff6a0', accent: '#ff8a1f', metal: '#fffbe0' }, aura: ['#c8f03c', '#fffbd0'] },
    { colors: { hair: '#7dfff0', primary: '#8f6bff', secondary: '#ffd08a', accent: '#5cffe0', metal: '#ffffff' }, aura: ['#7f6bff', '#d0fff6'] },
  ],
  // Silver Truth: polished until it blinds
  oriel: [
    { colors: { hair: '#c25fd8', primary: '#ffffff', secondary: '#2fb8b0', accent: '#ff6fc0', metal: '#e0fffa', boot: '#2f9a9a' }, aura: ['#4ff0dc', '#ffe0f4'] },
    { colors: { hair: '#ff8a5c', primary: '#fff8e0', secondary: '#c23a5a', accent: '#5ce0b0', metal: '#ffffff', boot: '#a83050' }, aura: ['#ff7a8a', '#fff4d0'] },
  ],
  // Dying Sun: the fire gets to the skin
  nadir: [
    { colors: { hair: '#fff0a0', primary: '#5a1f6e', secondary: '#c2381f', accent: '#fff2b0', metal: '#ffb545' }, aura: ['#ff6a1f', '#ffe9a0'] },
    { colors: { hair: '#e0fff6', primary: '#1f4a5a', secondary: '#1f9a86', accent: '#ffffff', metal: '#a0ffe8' }, aura: ['#2fe0b8', '#e8fff8'] },
  ],
  // Wild Blood: gold armor, and a mane that shines
  zarek: [
    { colors: { hair: '#ffffff', primary: '#e0284a', secondary: '#4a2468', accent: '#ffd23f', metal: '#ffe9a0', boot: '#8a2f3a' }, aura: ['#f03a62', '#f4f6ff'] },
    { colors: { hair: '#8f7dff', primary: '#1fc0b0', secondary: '#2f4a86', accent: '#ffffff', metal: '#c4dcff', boot: '#3a5a8a' }, aura: ['#7a6bff', '#d8f6ff'] },
  ],
};

/** Phase 2: no longer the same clothes with more light, but somebody else. */
const HIGHER: Record<FighterId, [AwakeLook, AwakeLook]> = {
  // Living Hurricane: the violet of the storm and the gold of its lightning
  kairo: [
    { colors: { hair: '#fff4b0', primary: '#6a35e0', secondary: '#ffc21f', accent: '#ffffff', boot: '#3b1f8a' }, aura: ['#8a4dff', '#ffe45c'], line: '#2a0f6b' },
    { colors: { hair: '#ffffff', primary: '#0f8f7a', secondary: '#ffe27a', accent: '#c9fff0', boot: '#0c4a5a' }, aura: ['#19e0a8', '#fff6b0'], line: '#04403a' },
  ],
  // Volcano Heart: black rock and lava
  bram: [
    { colors: { hair: '#ffd23c', metal: '#4a2f3a', primary: '#ff4a12', secondary: '#2a1620', accent: '#ffb01f', boot: '#38202a' }, aura: ['#e0201f', '#ffc93d'], line: '#5a0d10' },
    { colors: { hair: '#c4f6ff', metal: '#24385a', primary: '#1fd0ff', secondary: '#131c38', accent: '#b8fbff', boot: '#1c2a4a' }, aura: ['#1f8fff', '#b8fbff'], line: '#0a2470' },
  ],
  // Zero Signal: only the light of the screens
  vesper: [
    { colors: { hair: '#eafff8', primary: '#12e6a8', secondary: '#0e2436', accent: '#ffffff', boot: '#0f5f6b' }, aura: ['#12e6a8', '#eafff8'], line: '#045a4c' },
    { colors: { hair: '#ffffff', primary: '#ff3b3b', secondary: '#1f0f1c', accent: '#ffe95c', boot: '#7a1020' }, aura: ['#ff3b3b', '#ffe9c2'], line: '#6b0a1c' },
  ],
  // Abyss Queen: the blue where the light ends
  cora: [
    { colors: { hair: '#c9e6ff', primary: '#3a34d6', secondary: '#7fe0ff', accent: '#ffe27a', boot: '#241a8a', metal: '#dff2ff' }, aura: ['#4338ff', '#a8e8ff'], line: '#160c6b' },
    { colors: { hair: '#ffd6f2', primary: '#c02a9a', secondary: '#ffb0e6', accent: '#c9fff4', boot: '#6b1470', metal: '#fff0fa' }, aura: ['#e03ac0', '#ffe0f6'], line: '#570a52' },
  ],
  // Second Sun: white robes in a red dawn
  solis: [
    { colors: { hair: '#fff0c2', primary: '#fff6ea', secondary: '#ff3d4f', accent: '#ff9a3d', metal: '#ffcf4a' }, aura: ['#ff4a4a', '#ffe9b0'], line: '#8a1436' },
    { colors: { hair: '#e9d8ff', primary: '#20164a', secondary: '#8f6bff', accent: '#ffe9a8', metal: '#ffe27a' }, aura: ['#7a4dff', '#ffe9a8'], line: '#1a0a52' },
  ],
  // Beyond Time: new brass and green flame
  umbra: [
    { colors: { primary: '#0e5a5f', secondary: '#0a2a38', accent: '#5cffe0', metal: '#ffcf4a' }, aura: ['#12c9b0', '#ffe9a8'], line: '#053a40' },
    { colors: { primary: '#f0ead8', secondary: '#8a7a5a', accent: '#ff3b6b', metal: '#ffffff' }, aura: ['#ffffff', '#ffb0c4'], line: '#6b5030' },
  ],
  // Keeper of Realms: the night with every door in it
  rumbo: [
    { colors: { hair: '#ffffff', primary: '#ffd23f', secondary: '#3a4fe0', accent: '#ffffff', boot: '#ffb01f' }, aura: ['#4f6bff', '#fff2b0'], line: '#1c1f7a' },
    { colors: { hair: '#ffffff', primary: '#f4f8ff', secondary: '#ff4f8f', accent: '#ffe95c', boot: '#8fb0ff' }, aura: ['#ff6bc4', '#ffffff'], line: '#6b1a5a' },
  ],
  // Heart of Winter: the aurora over the ice
  niva: [
    { colors: { hair: '#c0ffe0', primary: '#1a8f7a', secondary: '#eafff6', accent: '#c07bff', metal: '#d8c0ff', boot: '#5a3fb0' }, aura: ['#2fe0a0', '#d8b8ff'], line: '#0c3a52' },
    { colors: { hair: '#ffe0a8', primary: '#ff7a3a', secondary: '#fff4e0', accent: '#ff3f7a', metal: '#ffe9c0', boot: '#b02f6a' }, aura: ['#ff8a4a', '#ffe0f0'], line: '#5c1238' },
  ],
  // Voice of Thunder: a black cloud with the light inside
  tambo: [
    { colors: { hair: '#ffffff', primary: '#2a2f5c', secondary: '#8fb4ff', accent: '#fff27a', metal: '#cfe0ff', boot: '#1c2044' }, aura: ['#5a7dff', '#fff9b0'], line: '#0e1440' },
    { colors: { hair: '#ffffff', primary: '#5c1f2a', secondary: '#ff9f8f', accent: '#ffe95c', metal: '#ffe0d0', boot: '#3a1018' }, aura: ['#ff4f4f', '#fff2b0'], line: '#400a14' },
  ],
  // Broken Reflection: black glass and what shines through the cracks
  oriel: [
    { colors: { hair: '#ff4f7a', primary: '#3a2050', secondary: '#ff4f9f', accent: '#ffe9a0', metal: '#ffb8e0', boot: '#c02f7a' }, aura: ['#ff3f8f', '#ffe0a8'], line: '#3a0830' },
    { colors: { hair: '#5cf0ff', primary: '#0f3a4a', secondary: '#3fc0ff', accent: '#ffffff', metal: '#b0f0ff', boot: '#1f7ab0' }, aura: ['#2fb0ff', '#e0fbff'], line: '#062a40' },
  ],
  // Starless Sky: white, like the end of a star
  nadir: [
    { colors: { hair: '#7ab8ff', primary: '#e8ecff', secondary: '#a8b4ff', accent: '#3f5cff', metal: '#ffffff', boot: '#8a94e0' }, aura: ['#6f8cff', '#ffffff'], line: '#101a5c' },
    { colors: { hair: '#ff5a8a', primary: '#fff0e8', secondary: '#ffb8a0', accent: '#d81f4f', metal: '#ffffff', boot: '#e08a7a' }, aura: ['#ff5a6e', '#ffffff'], line: '#5c0f20' },
  ],
  // Golden Beast: a lion. `secondary` is his fur and `metal` that of his belly
  zarek: [
    { colors: { hair: '#ffd23c', primary: '#d4203a', secondary: '#e08a2a', accent: '#c02f3f', metal: '#ffe6ac', boot: '#9c5420' }, aura: ['#ffa51f', '#fff6c8'], line: '#4a1a10' },
    { colors: { hair: '#f4f8ff', primary: '#2f6fe8', secondary: '#8fa6cc', accent: '#3f55c8', metal: '#e8f0ff', boot: '#55688f' }, aura: ['#5fb0ff', '#ffffff'], line: '#101f4c' },
  ],
};

const lookOf = (id: FighterId, look: 0 | 1, phase: number) => (phase > 1 ? HIGHER : LOOKS)[id][look];

export function auraOf(id: FighterId, look: 0 | 1, phase = 1): [string, string] {
  return lookOf(id, look, phase).aura;
}

export function awakenedColors(id: FighterId, look: 0 | 1, phase = 1): Colors {
  return { ...COLORS[id][look], ...lookOf(id, look, phase).colors };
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
    private data: AtlasData,
    phase = 1,
    /** The sheet already has the colors: only the outline changes. */
    onlyLine = false
  ) {
    this.out = data.pixels.slice();
    const from = COLORS[id][look];
    const { colors: to, line } = lookOf(id, look, phase);
    if (line) this.swaps.set(pack(OUTLINE), hex(line));
    if (onlyLine) return;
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
