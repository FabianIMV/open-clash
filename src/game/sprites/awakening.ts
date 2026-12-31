// ============================================================================
// How every fighter looks once awakened: the colors that change (hair, cloth,
// metal) and the two colors of the aura. The sheet is not painted again: the
// colors of the normal one are swapped, a few rows at a time.
// `LOOKS` is phase 1; `HIGHER` is phase 2 and `HIGHEST` phase 3, which also
// light up the outline. What else those have is in `phaseTwo.ts`.
// ============================================================================

import { isMix, partsOf } from '../mix';
import type { AnyId, FighterId } from '../types';
import { INVERSE_FIRST, INVERSE_FORM, isFusion } from '../types';
import type { AwakeLook } from './art';
import type { AtlasData } from './atlas';
import { BOSS_ART } from './bosses';
import { blend, COLORS, colorsOf, dark, type Colors } from './costumes';
import { FUSION_ART } from './fusion';
import { INVERSE_ART } from './inverse';
import { hex } from './pixels';
import { OUTLINE, ramp } from './rig';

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
  // Red Seal: the ink turns to vermilion
  mirela: [
    { colors: { hair: '#ff5a3a', primary: '#fff6e0', secondary: '#b81f2f', accent: '#ffc23a', metal: '#ffe9a0' }, aura: ['#ff4a2e', '#ffe9c2'] },
    { colors: { hair: '#ffd25a', primary: '#3f7dd6', secondary: '#fff6d0', accent: '#ff7a3a', metal: '#ffffff' }, aura: ['#4f9dff', '#fff2b8'] },
  ],
  // Thick Bark: the sap lights up
  boldo: [
    { colors: { hair: '#a8e04a', primary: '#8a5a2a', secondary: '#c9b45a', accent: '#fff07a', metal: '#cfd6a0', boot: '#6b4a20' }, aura: ['#8fd13a', '#f6ffc2'] },
    { colors: { hair: '#ffb03a', primary: '#7a3f6b', secondary: '#c08fd0', accent: '#8afff0', metal: '#d8c0ec', boot: '#5a2f5c' }, aura: ['#ff9a3a', '#ffeec2'] },
  ],
  // Eternal Morning: every color warmer
  alba: [
    { colors: { hair: '#ffffff', primary: '#ffe3c2', secondary: '#ff6f8f', accent: '#ffd23f', metal: '#fff0a8', boot: '#ff7a5c' }, aura: ['#ff8fa6', '#fff4c2'] },
    { colors: { hair: '#eaf4ff', primary: '#8fe0ff', secondary: '#5a7dff', accent: '#ffffff', metal: '#ffffff', boot: '#3f6be0' }, aura: ['#6fb8ff', '#ffffff'] },
  ],
  reves: BOSS_ART.reves.phases[0],
  bruma: BOSS_ART.bruma.phases[0],
  ascua: BOSS_ART.ascua.phases[0],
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
  // Ink Dragon: black paper, white strokes and gold scales
  mirela: [
    { colors: { hair: '#f6f2ff', primary: '#2a2350', secondary: '#ffd05a', accent: '#ff3f2a', metal: '#ffe9a8', boot: '#ffb01f' }, aura: ['#5a3fd6', '#ffd86b'], line: '#120a3a' },
    { colors: { hair: '#c9fff0', primary: '#0f4a52', secondary: '#ffe0f0', accent: '#ff5fa0', metal: '#ffffff', boot: '#1fb8a0' }, aura: ['#1fd0b8', '#ffe0f0'], line: '#032f36' },
  ],
  // Living Mountain: stone outside, fire inside
  boldo: [
    { colors: { hair: '#ff8f2a', primary: '#3f4a5c', secondary: '#5f6f86', accent: '#ffe45c', metal: '#8fa4c0', boot: '#2f3a4c' }, aura: ['#ff7a1f', '#ffeaa0'], line: '#1a2136' },
    { colors: { hair: '#6ff0ff', primary: '#e4e9f4', secondary: '#b8c4dc', accent: '#3f7dff', metal: '#ffffff', boot: '#a4b2d0' }, aura: ['#5fc8ff', '#ffffff'], line: '#1f3a6b' },
  ],
  // Midday Queen: gold on gold, with the blue of a sky with no clouds
  alba: [
    { colors: { hair: '#fff2b0', primary: '#ffc21f', secondary: '#3fb0ff', accent: '#ffffff', metal: '#fff6d0', boot: '#1f8fe0' }, aura: ['#ffbe1f', '#dff6ff'], line: '#8a4a00' },
    { colors: { hair: '#ffe0f4', primary: '#ff5f9f', secondary: '#ffe95c', accent: '#ffffff', metal: '#fff0fa', boot: '#ffb81f' }, aura: ['#ff5fa8', '#fff6b0'], line: '#7a0f4a' },
  ],
  reves: BOSS_ART.reves.phases[1],
  bruma: BOSS_ART.bruma.phases[1],
  ascua: BOSS_ART.ascua.phases[1],
};

/** Phase 3: hardly a body any more. Each one is almost a single light. */
const HIGHEST: Record<FighterId, [AwakeLook, AwakeLook]> = {
  // Eye of the Storm: the calm in the middle, white and clear blue
  kairo: [
    { colors: { hair: '#ffffff', primary: '#8fe8ff', secondary: '#ffffff', accent: '#2f6bff', boot: '#c4f2ff' }, aura: ['#7ae4ff', '#ffffff'], line: '#0f4fae' },
    { colors: { hair: '#ffffff', primary: '#b8ffc4', secondary: '#ffffff', accent: '#12a86b', boot: '#dcffe2' }, aura: ['#8affa8', '#ffffff'], line: '#0a6b45' },
  ],
  // Heart of the World: molten gold in a white-hot armor
  bram: [
    { colors: { hair: '#ffffff', metal: '#ffd84a', primary: '#fff3c4', secondary: '#ff7a1f', accent: '#ff2f1f', boot: '#ffb01f' }, aura: ['#ffc21f', '#ffffff'], line: '#a32a00' },
    { colors: { hair: '#ffffff', metal: '#b0f4ff', primary: '#f0ffff', secondary: '#4f8dff', accent: '#7a4dff', boot: '#7fd8ff' }, aura: ['#7ae0ff', '#ffffff'], line: '#1f3fae' },
  ],
  // White Signal: every channel at the same time
  vesper: [
    { colors: { hair: '#ff6bf0', primary: '#ffffff', secondary: '#c4b0ff', accent: '#19e4ff', boot: '#8f6bff' }, aura: ['#c46bff', '#ffffff'], line: '#5a1fc0' },
    { colors: { hair: '#5cffc4', primary: '#ffffff', secondary: '#ffc4b0', accent: '#ff3f6b', boot: '#ff8a5c' }, aura: ['#ff8a6b', '#ffffff'], line: '#b01f3f' },
  ],
  // Mother of Tides: pearl and foam
  cora: [
    { colors: { hair: '#ffffff', primary: '#c4fff4', secondary: '#ffd8ec', accent: '#ff9fc8', boot: '#8fe8e0', metal: '#ffffff' }, aura: ['#8ffff0', '#fff0f8'], line: '#0f7a8a' },
    { colors: { hair: '#fff6d8', primary: '#e0d8ff', secondary: '#ffffff', accent: '#8f7aff', boot: '#b8a8ff', metal: '#ffffff' }, aura: ['#b0a0ff', '#ffffff'], line: '#4a35b0' },
  ],
  // White Zenith
  solis: [
    { colors: { hair: '#ffffff', primary: '#ffffff', secondary: '#ffe27a', accent: '#ffc21f', metal: '#fffbe0' }, aura: ['#fff07a', '#ffffff'], line: '#b87a00' },
    { colors: { hair: '#ffffff', primary: '#eaf0ff', secondary: '#9fd0ff', accent: '#5fa8ff', metal: '#ffffff' }, aura: ['#a8d4ff', '#ffffff'], line: '#2f5fc0' },
  ],
  // Hour Zero: the clock before the first tick
  umbra: [
    { colors: { primary: '#e8dcff', secondary: '#a88fff', accent: '#ffffff', metal: '#fff4d0' }, aura: ['#b48aff', '#ffffff'], line: '#4a1fa0' },
    { colors: { primary: '#141020', secondary: '#0a0814', accent: '#ffffff', metal: '#f43f5e' }, aura: ['#f43f5e', '#ffffff'], line: '#7a0f2a' },
  ],
  // The Open Realm: all the doors, open
  rumbo: [
    { colors: { hair: '#ffffff', primary: '#ffffff', secondary: '#7ff0c0', accent: '#ff7fd0', boot: '#ffe27a' }, aura: ['#7ff0e0', '#ffffff'], line: '#1f8a7a' },
    { colors: { hair: '#ffffff', primary: '#ffe9f8', secondary: '#8fb8ff', accent: '#ffb03a', boot: '#c4a8ff' }, aura: ['#c49fff', '#ffffff'], line: '#6a3fc0' },
  ],
  // Eternal Aurora
  niva: [
    { colors: { hair: '#d8fff0', primary: '#ffffff', secondary: '#c4e8ff', accent: '#4fe0d0', metal: '#ffffff', boot: '#a8f0ff' }, aura: ['#7affd8', '#f0e0ff'], line: '#1f7ab0' },
    { colors: { hair: '#ffe0f4', primary: '#ffffff', secondary: '#ffd8b8', accent: '#ff8fb8', metal: '#ffffff', boot: '#ffc4a8' }, aura: ['#ffb0c8', '#ffffff'], line: '#b03f6b' },
  ],
  // First Thunder: the one that woke up all the others
  tambo: [
    { colors: { hair: '#fff27a', primary: '#ffffff', secondary: '#ffd23f', accent: '#5a7dff', metal: '#ffffff', boot: '#ffe9a0' }, aura: ['#ffe93f', '#ffffff'], line: '#8a6a00' },
    { colors: { hair: '#8affe8', primary: '#ffffff', secondary: '#5ce0c8', accent: '#ff5a7a', metal: '#ffffff', boot: '#b8fff0' }, aura: ['#5cffd8', '#ffffff'], line: '#0f8a78' },
  ],
  // Unbroken Mirror: only what is in front of it
  oriel: [
    { colors: { hair: '#ffffff', primary: '#e8f8ff', secondary: '#b0e0ff', accent: '#7ac8ff', metal: '#ffffff', boot: '#c4ecff' }, aura: ['#74d8ff', '#ffffff'], line: '#2a4fa0' },
    { colors: { hair: '#fff0d0', primary: '#fffaf0', secondary: '#ffd0b8', accent: '#ffb08a', metal: '#ffffff', boot: '#ffe0c4' }, aura: ['#ffba7a', '#ffffff'], line: '#8a4520' },
  ],
  // Birth of a Star: after the last night, this
  nadir: [
    { colors: { hair: '#ffffff', primary: '#ffd8a0', secondary: '#ff8fb0', accent: '#ffffff', metal: '#fff4d0', boot: '#ffb87a' }, aura: ['#ffb07a', '#fff0ff'], line: '#a0306b' },
    { colors: { hair: '#ffffff', primary: '#a0ffe8', secondary: '#7ab0ff', accent: '#ffffff', metal: '#e0fff8', boot: '#8ae0ff' }, aura: ['#8affe8', '#ffffff'], line: '#1f6ba0' },
  ],
  // Moon Lion: silver fur and a mane of night light
  zarek: [
    { colors: { hair: '#ffffff', primary: '#7a5cff', secondary: '#c4d0f4', accent: '#8f7aff', metal: '#ffffff', boot: '#8fa0d8' }, aura: ['#a8b8ff', '#ffffff'], line: '#2f2a8a' },
    { colors: { hair: '#ffe9b0', primary: '#ff5a4a', secondary: '#fff0d8', accent: '#ff8a5c', metal: '#ffffff', boot: '#ffc49a' }, aura: ['#ffd08a', '#ffffff'], line: '#a0401f' },
  ],
  // Blank Page: nothing is written yet
  mirela: [
    { colors: { hair: '#ffffff', primary: '#ffffff', secondary: '#ffc4b8', accent: '#ff3f2a', metal: '#fff0d8', boot: '#ffd8d0' }, aura: ['#ff8a70', '#fff4e4'], line: '#8a1226' },
    { colors: { hair: '#ffffff', primary: '#e8f4ff', secondary: '#ffe27a', accent: '#2f6bff', metal: '#ffffff', boot: '#c4dcff' }, aura: ['#8ab8ff', '#fff2c0'], line: '#1a3a8a' },
  ],
  // The First Forest: green like the first day
  boldo: [
    { colors: { hair: '#eaff9a', primary: '#5fe08a', secondary: '#b8ffd0', accent: '#ffffff', metal: '#f0fff0', boot: '#8affb0' }, aura: ['#7aff9a', '#fbffe0'], line: '#0f7a4a' },
    { colors: { hair: '#ffd0ec', primary: '#ffa0c8', secondary: '#ffe0f0', accent: '#ffffff', metal: '#fff4fa', boot: '#ffb8d8' }, aura: ['#ff9fd0', '#ffffff'], line: '#b02f7a' },
  ],
  // Light Without Shadow
  alba: [
    { colors: { hair: '#ffffff', primary: '#ffffff', secondary: '#ffe4f0', accent: '#ff9fd0', metal: '#ffffff', boot: '#ffd0e0' }, aura: ['#ff8fc4', '#fff0c8'], line: '#a01f5a' },
    { colors: { hair: '#ffffff', primary: '#ffffff', secondary: '#d8ecff', accent: '#8fc8ff', metal: '#ffffff', boot: '#c4e4ff' }, aura: ['#8fc0ff', '#fff6d0'], line: '#2a4fb0' },
  ],
  reves: BOSS_ART.reves.phases[2],
  bruma: BOSS_ART.bruma.phases[2],
  ascua: BOSS_ART.ascua.phases[2],
};

/** `form` is a phase, `INVERSE_FORM` or a fusion. */
const lookOf = (id: FighterId, look: 0 | 1, form: number): AwakeLook => {
  if (form < INVERSE_FORM) return (form > 2 ? HIGHEST : form > 1 ? HIGHER : LOOKS)[id][look];
  const art = isFusion(form) ? FUSION_ART[id][form - INVERSE_FIRST] : INVERSE_ART[id];
  return { colors: art.colors[look], aura: art.aura[look], line: art.line[look] };
};

/** The light around a fighter: in a forged one, that of its power. */
export function auraOf(id: AnyId, look: 0 | 1, phase = 1): [string, string] {
  return lookOf(partsOf(id).power, look, phase).aura;
}

/** Color of the outline of a phase. */
export const lineOf = (id: AnyId, look: 0 | 1, phase: number): string => (phase ? lookOf(partsOf(id).power, look, phase).line : undefined) ?? '#0c0a14';

const blended = new Map<string, Colors>();

export function awakenedColors(any: AnyId, look: 0 | 1, phase = 1): Colors {
  if (isMix(any)) {
    const key = `${any}${look}${phase}`;
    let c = blended.get(key);
    if (!c) {
      const { head, body, power } = partsOf(any);
      blended.set(key, (c = blend(awakenedColors(head, look, phase), awakenedColors(body, look, phase), awakenedColors(power, look, phase))));
    }
    return c;
  }
  const id = any as FighterId;
  if (phase === INVERSE_FORM) return INVERSE_ART[id].colors[look];
  if (isFusion(phase)) return FUSION_ART[id][phase - INVERSE_FIRST].colors[look];
  return { ...COLORS[id][look], ...lookOf(id, look, phase).colors };
}

const pack = (c: ArrayLike<number>, i = 0) => (c[i] << 16) | (c[i + 1] << 8) | c[i + 2];

/** Swaps the colors of a painted sheet, working for about `ms` at a time. */
export class AwakenJob {
  private swaps = new Map<number, ArrayLike<number>>();
  private out: Uint8Array;
  private at = 0;

  constructor(
    id: AnyId,
    look: 0 | 1,
    private data: AtlasData,
    phase = 1,
    /** The sheet already has the colors: only the outline changes. */
    onlyLine = false,
    /** The phase of the sheet it starts from. */
    fromPhase = 0
  ) {
    this.out = data.pixels.slice();
    const from = fromPhase ? awakenedColors(id, look, fromPhase) : colorsOf(id, look);
    const to = awakenedColors(id, look, phase);
    this.swaps.set(pack(fromPhase ? hex(lineOf(id, look, fromPhase)) : OUTLINE), hex(lineOf(id, look, phase)));
    if (onlyLine) return;
    for (const key of Object.keys(to) as Array<keyof Colors>) {
      if (from[key] === to[key]) continue;
      const [a, b] = [ramp(from[key]), ramp(to[key])];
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
