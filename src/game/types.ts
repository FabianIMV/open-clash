// ============================================================================
// Core TypeScript types, fighter roster, stage worlds, audio IDs & save types.
// ============================================================================

export type FighterId = 'kairo' | 'bram' | 'vesper' | 'cora' | 'solis' | 'umbra' | 'rumbo';
export type StageId =
  | 'sky_pagoda'
  | 'molten_anvil'
  | 'cyber_rooftop'
  | 'coral_harbor'
  | 'amber_observatory'
  | 'clockwork_sanctum'
  | 'root_village';

export type GameModeId = 'arcade' | 'versus' | 'survival' | 'training';
export type Difficulty = 0 | 1 | 2;

export type BgmTrackId =
  | 'title'
  | 'select'
  | 'sky_pagoda'
  | 'molten_anvil'
  | 'cyber_rooftop'
  | 'coral_harbor'
  | 'amber_observatory'
  | 'clockwork_sanctum'
  | 'root_village'
  | 'victory';

export const ALL_BGM: BgmTrackId[] = [
  'title',
  'select',
  'sky_pagoda',
  'molten_anvil',
  'cyber_rooftop',
  'coral_harbor',
  'amber_observatory',
  'clockwork_sanctum',
  'root_village',
  'victory',
];

export type SfxId =
  | 'menu_move'
  | 'menu_select'
  | 'round_bell'
  | 'fight_start'
  | 'jump'
  | 'land'
  | 'dash'
  | 'parry_stance'
  | 'parry'
  | 'whoosh_light'
  | 'whoosh_heavy'
  | 'special_cast'
  | 'projectile'
  | 'clash'
  | 'block'
  | 'hit_light'
  | 'hit_heavy'
  | 'hit_super'
  | 'super_flash'
  | 'ko'
  | 'victory'
  | 'defeat'
  | 'throw'
  | 'tech'
  | 'armor'
  | 'warp'
  | 'drill'
  | 'burst'
  | 'thud'
  | 'counter'
  | 'power_up'
  | 'power_down';

export const ALL_SFX: SfxId[] = [
  'menu_move',
  'menu_select',
  'round_bell',
  'fight_start',
  'jump',
  'land',
  'dash',
  'parry_stance',
  'parry',
  'whoosh_light',
  'whoosh_heavy',
  'special_cast',
  'projectile',
  'clash',
  'block',
  'hit_light',
  'hit_heavy',
  'hit_super',
  'super_flash',
  'ko',
  'victory',
  'defeat',
  'throw',
  'tech',
  'armor',
  'warp',
  'drill',
  'burst',
  'thud',
  'counter',
  'power_up',
  'power_down',
];

export interface FighterMeta {
  index: number;
  id: FighterId;
  name: string;
  title: string;
  style: string;
  /** X */
  specialName: string;
  /** Down + X */
  skillName: string;
  superName: string;
  /** The awakening, and what only this fighter does with it. */
  powerName: string;
  powerPerk: string;
  /** What the Super becomes while awakened. */
  powerSuper: string;
  /** Phase 2, and the Super that only it has (down + the star). */
  phaseTwoName: string;
  ultraName: string;
  homeStage: number;
  accent: string;
  power: number; // 1..5
  speed: number; // 1..5
  reach: number; // 1..5
  boss?: boolean;
  /** Said after winning. */
  quote: string;
  /** Shown when the arcade ladder is cleared. */
  ending: string;
}

export const FIGHTERS: FighterMeta[] = [
  {
    index: 0,
    id: 'kairo',
    name: 'KAIRO',
    title: 'Wind Monk',
    style: 'Rushdown',
    specialName: 'Gale Kick',
    skillName: 'Rising Gust',
    quote: 'The wind does not push. It waits for you to lean.',
    ending: 'With the last gear silent, Kairo opened the pagoda doors and let the wind go wherever it wanted.',
    superName: 'Tempest Cyclone',
    powerSuper: 'Heaven Storm',
    phaseTwoName: 'Living Hurricane',
    ultraName: 'Hundred Gale Palms',
    powerName: 'Storm Heart',
    powerPerk: 'Jumps again in the air',
    homeStage: 0,
    accent: '#38bdf8',
    power: 3,
    speed: 5,
    reach: 3,
  },
  {
    index: 1,
    id: 'bram',
    name: 'BRAM',
    title: 'Forge Knight',
    style: 'Powerhouse',
    specialName: 'Magma Slam',
    skillName: 'Anvil Charge',
    quote: 'Good steel. A little more heat and you will hold.',
    ending: 'Bram melted the crown of Umbra and forged seven bells, one for each world.',
    superName: 'Volcano Quake',
    powerSuper: 'White Eruption',
    phaseTwoName: 'Volcano Heart',
    ultraName: 'Falling Anvils',
    powerName: 'White Steel',
    powerPerk: 'Heavy blows burn through blocks',
    homeStage: 1,
    accent: '#f97316',
    power: 5,
    speed: 2,
    reach: 4,
  },
  {
    index: 2,
    id: 'vesper',
    name: 'VESPER',
    title: 'Neon Rogue',
    style: 'Zoner / Agile',
    specialName: 'Pulse Blade',
    skillName: 'Shade Step',
    quote: 'You were fighting where I used to be.',
    ending: 'Vesper left her name in lights over the whole city. By morning, nobody could find her.',
    superName: 'Phantom Blitz',
    powerSuper: 'Thousand Neon Cuts',
    phaseTwoName: 'Zero Signal',
    ultraName: 'City Blackout',
    powerName: 'Neon Overload',
    powerPerk: 'Throws two blades',
    homeStage: 2,
    accent: '#e879f9',
    power: 3,
    speed: 5,
    reach: 4,
  },
  {
    index: 3,
    id: 'cora',
    name: 'CORA',
    title: 'Tide Lancer',
    style: 'Long Reach',
    specialName: 'Wave Thrust',
    skillName: 'Spiral Tide',
    quote: 'The sea has a longer reach than you.',
    ending: 'Cora brought the harbor clock back from the deep. The tide has been on time ever since.',
    superName: 'Tidal Surge',
    powerSuper: 'Leviathan',
    phaseTwoName: 'Abyss Queen',
    ultraName: 'Jaws of the Deep',
    powerName: 'High Tide',
    powerPerk: 'Reaches much farther',
    homeStage: 3,
    accent: '#2dd4bf',
    power: 4,
    speed: 4,
    reach: 5,
  },
  {
    index: 4,
    id: 'solis',
    name: 'SOLIS',
    title: 'Sun Alchemist',
    style: 'Arcane Zoner',
    specialName: 'Solar Orb',
    skillName: 'Sun Pillar',
    quote: 'An excellent experiment. Shall we repeat it?',
    ending: 'Solis charted a new star with the light he took back, and gave it no name at all.',
    superName: 'Eclipse Nova',
    powerSuper: 'Last Noon',
    phaseTwoName: 'Second Sun',
    ultraName: 'Rain of Suns',
    powerName: 'High Noon',
    powerPerk: 'A bigger sun that burns twice',
    homeStage: 4,
    accent: '#facc15',
    power: 4,
    speed: 3,
    reach: 5,
  },
  {
    index: 5,
    id: 'umbra',
    name: 'UMBRA',
    title: 'Clockwork Boss',
    style: 'All-Rounder Boss',
    specialName: 'Gear Slash',
    skillName: 'Gravity Well',
    quote: 'Your time ran out long before the bell.',
    ending: 'Umbra stopped the great clock with one hand. For the first time, it was he who chose the hour.',
    superName: 'Void Rend',
    powerSuper: 'End of Time',
    phaseTwoName: 'Beyond Time',
    ultraName: 'Hourglass Prison',
    powerName: 'Thirteenth Hour',
    powerPerk: 'Every hit gives him life',
    homeStage: 5,
    accent: '#a78bfa',
    power: 5,
    speed: 4,
    reach: 4,
    boss: true,
  },
  {
    index: 6,
    id: 'rumbo',
    name: 'RUMBO',
    title: 'Realm Explorer',
    style: 'Tricky All-Rounder',
    specialName: 'Boomerang',
    skillName: 'Drill Drop',
    quote: 'Great match! Which way to the next world?',
    ending: 'Rumbo went home to Root Village with a new story, and a new door to look behind.',
    superName: 'Prism Rush',
    powerSuper: 'Rainbow Star',
    phaseTwoName: 'Keeper of Realms',
    ultraName: 'Every Door at Once',
    powerName: 'Prism Heart',
    powerPerk: 'Juggles two boomerangs',
    homeStage: 6,
    accent: '#ff7051',
    power: 3,
    speed: 4,
    reach: 3,
  },
];

export interface StageMeta {
  index: number;
  id: StageId;
  code: string;
  name: string;
  subtitle: string;
  music: BgmTrackId;
  accent: string;
}

export const STAGES: StageMeta[] = [
  {
    index: 0,
    id: 'sky_pagoda',
    code: 'W-1',
    name: 'SKY PAGODA',
    subtitle: 'Cloudtop Shrine of the Wind',
    music: 'sky_pagoda',
    accent: '#38bdf8',
  },
  {
    index: 1,
    id: 'molten_anvil',
    code: 'W-2',
    name: 'MOLTEN ANVIL',
    subtitle: 'Volcanic Foundry of Brass',
    music: 'molten_anvil',
    accent: '#f97316',
  },
  {
    index: 2,
    id: 'cyber_rooftop',
    code: 'W-3',
    name: 'CYBER ROOFTOP',
    subtitle: 'Midnight Neon Skyline',
    music: 'cyber_rooftop',
    accent: '#e879f9',
  },
  {
    index: 3,
    id: 'coral_harbor',
    code: 'W-4',
    name: 'CORAL HARBOR',
    subtitle: 'Sunlit Pier & Reef Arch',
    music: 'coral_harbor',
    accent: '#2dd4bf',
  },
  {
    index: 4,
    id: 'amber_observatory',
    code: 'W-5',
    name: 'AMBER OBSERVATORY',
    subtitle: 'Golden Dome Under the Stars',
    music: 'amber_observatory',
    accent: '#facc15',
  },
  {
    index: 5,
    id: 'clockwork_sanctum',
    code: 'W-6',
    name: 'CLOCKWORK SANCTUM',
    subtitle: 'Final Arena of Infinite Gears',
    music: 'clockwork_sanctum',
    accent: '#a78bfa',
  },
  {
    index: 6,
    id: 'root_village',
    code: 'W-7',
    name: 'ROOT VILLAGE',
    subtitle: 'Where the Open Realms Begin',
    music: 'root_village',
    accent: '#84cc16',
  },
];

export interface InputState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  light: boolean;
  heavy: boolean;
  special: boolean;
  dash: boolean;
  superMove: boolean;
  power: boolean;
}

export function packInput(i: InputState): number {
  return (
    (i.left ? 1 << 0 : 0) |
    (i.right ? 1 << 1 : 0) |
    (i.up ? 1 << 2 : 0) |
    (i.down ? 1 << 3 : 0) |
    (i.light ? 1 << 4 : 0) |
    (i.heavy ? 1 << 5 : 0) |
    (i.special ? 1 << 6 : 0) |
    (i.dash ? 1 << 7 : 0) |
    (i.superMove ? 1 << 8 : 0) |
    (i.power ? 1 << 9 : 0)
  );
}

export interface FighterView {
  kind: FighterId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: number;
  hp: number;
  maxHp: number;
  meter: number;
  /** Gauge of the awakening, 0 to 100. */
  spirit: number;
  /** Awakening level: 0 none. */
  power: number;
  /** Frames left of it, and how many it lasts. */
  powerTimer: number;
  powerTotal: number;
  action: string;
  actionFrame: number;
  actionTotal: number;
  comboHits: number;
  comboDmg: number;
  comboTimer: number;
  lastHitDmg: number;
  wins: number;
  flash: number;
  invuln: number;
  /** Shrugs off the next hit while above 0. */
  armor: number;
  /** 1 while crouching (guard, hitstun). */
  low: number;
  /** 1 while lying on the ground. */
  down: number;
  stun: number;
  /** Where a throw sends the rival: -1 or 1. */
  throwDir: number;
  /** Floating note: 0 none, or an index of NOTES. */
  note: number;
  noteTimer: number;
  /** Set by the renderer: chained light attacks change hands. */
  lightHand?: boolean;
}

/** Frame of the 'power' action when the light bursts (as in the Rust engine). */
export const POWER_BURST = 20;

/** The phase of the awakening that has an Ultra, the last one (`LEVELS` in the Rust engine). */
export const ULTRA_PHASE = 2;

/** What `note` says (see `note` in the Rust engine). */
export const NOTES = ['', 'COUNTER', 'PARRY!', 'TECH', 'PUNISH', 'ARMOR', 'FIRST HIT'] as const;

/** Projectile kinds, in the order of the Rust engine. */
export const SHOTS = ['pulse', 'orb', 'gear', 'tide', 'eclipse', 'pillar', 'well', 'boomerang', 'lava', 'rain', 'rift'] as const;

/** What the training dummy does, in the order of the Rust engine. */
export const DUMMIES = ['STAND', 'CROUCH', 'JUMP', 'GUARD', 'CPU'] as const;

export interface ProjectileView {
  owner: number;
  kind: number;
  x: number;
  y: number;
  vx: number;
  w: number;
  h: number;
  age: number;
  /** Frames before it can hit (pillars, wells). */
  delay: number;
  life: number;
  super: number;
}

export interface SparkView {
  kind: number;
  x: number;
  y: number;
  life: number;
  maxLife: number;
}

export interface MatchView {
  frame: number;
  mode: number;
  stage: StageId;
  phase: 'intro' | 'fight' | 'round_end' | 'match_end';
  phaseTimer: number;
  round: number;
  timerSec: number;
  hitstop: number;
  /** Above 0 while the last blow plays in slow motion. */
  slowmo: number;
  shake: number;
  superFreeze: number;
  superOwner: number;
  banner: string;
  winner: number; // -1 none, 0 p1, 1 p2
  score: number;
  fighters: [FighterView, FighterView];
  projectiles: ProjectileView[];
  sparks: SparkView[];
  events: SfxId[];
}

export interface SaveProgress {
  arcadeClears: Record<string, boolean>;
  bestArcadeScore: number;
  bestSurvivalStreak: number;
  totalWins: number;
  umbraUnlocked: boolean;
}

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  hapticsEnabled: boolean;
  difficulty: Difficulty;
  language: 'en' | 'es';
}
