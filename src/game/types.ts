// ============================================================================
// Core TypeScript types, fighter roster, stage worlds, audio IDs & save types.
// ============================================================================

export type FighterId = 'kairo' | 'bram' | 'vesper' | 'cora' | 'solis' | 'umbra';
export type StageId =
  | 'sky_pagoda'
  | 'molten_anvil'
  | 'cyber_rooftop'
  | 'coral_harbor'
  | 'amber_observatory'
  | 'clockwork_sanctum';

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
  | 'defeat';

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
];

export interface FighterMeta {
  index: number;
  id: FighterId;
  name: string;
  title: string;
  style: string;
  specialName: string;
  superName: string;
  homeStage: number;
  accent: string;
  power: number; // 1..5
  speed: number; // 1..5
  reach: number; // 1..5
  boss?: boolean;
  palette: {
    skin: string;
    skinShade: string;
    primary: string;
    primaryDark: string;
    secondary: string;
    accent: string;
    hair: string;
    boot: string;
    weapon: string;
  };
}

export const FIGHTERS: FighterMeta[] = [
  {
    index: 0,
    id: 'kairo',
    name: 'KAIRO',
    title: 'Wind Monk',
    style: 'Rushdown',
    specialName: 'Gale Kick',
    superName: 'Tempest Cyclone',
    homeStage: 0,
    accent: '#38bdf8',
    power: 3,
    speed: 5,
    reach: 3,
    palette: {
      skin: '#f4c69e',
      skinShade: '#cc9164',
      primary: '#0ea5e9',
      primaryDark: '#0369a1',
      secondary: '#f8fafc',
      accent: '#fde047',
      hair: '#1e293b',
      boot: '#334155',
      weapon: '#bae6fd',
    },
  },
  {
    index: 1,
    id: 'bram',
    name: 'BRAM',
    title: 'Forge Knight',
    style: 'Powerhouse',
    specialName: 'Magma Slam',
    superName: 'Volcano Quake',
    homeStage: 1,
    accent: '#f97316',
    power: 5,
    speed: 2,
    reach: 4,
    palette: {
      skin: '#e0ac84',
      skinShade: '#b57b52',
      primary: '#dc2626',
      primaryDark: '#7f1d1d',
      secondary: '#64748b',
      accent: '#fb923c',
      hair: '#451a03',
      boot: '#1f2937',
      weapon: '#fde047',
    },
  },
  {
    index: 2,
    id: 'vesper',
    name: 'VESPER',
    title: 'Neon Rogue',
    style: 'Zoner / Agile',
    specialName: 'Pulse Blade',
    superName: 'Phantom Blitz',
    homeStage: 2,
    accent: '#e879f9',
    power: 3,
    speed: 5,
    reach: 4,
    palette: {
      skin: '#f2ccb0',
      skinShade: '#c29274',
      primary: '#9333ea',
      primaryDark: '#581c87',
      secondary: '#1e1b4b',
      accent: '#22d3ee',
      hair: '#f472b6',
      boot: '#0f172a',
      weapon: '#67e8f9',
    },
  },
  {
    index: 3,
    id: 'cora',
    name: 'CORA',
    title: 'Tide Lancer',
    style: 'Long Reach',
    specialName: 'Wave Thrust',
    superName: 'Tidal Surge',
    homeStage: 3,
    accent: '#2dd4bf',
    power: 4,
    speed: 4,
    reach: 5,
    palette: {
      skin: '#eab994',
      skinShade: '#bd835b',
      primary: '#0d9488',
      primaryDark: '#115e59',
      secondary: '#fed7aa',
      accent: '#fb7185',
      hair: '#0f766e',
      boot: '#1e3a8a',
      weapon: '#99f6e4',
    },
  },
  {
    index: 4,
    id: 'solis',
    name: 'SOLIS',
    title: 'Sun Alchemist',
    style: 'Arcane Zoner',
    specialName: 'Solar Orb',
    superName: 'Eclipse Nova',
    homeStage: 4,
    accent: '#facc15',
    power: 4,
    speed: 3,
    reach: 5,
    palette: {
      skin: '#d99e73',
      skinShade: '#a86c43',
      primary: '#d97706',
      primaryDark: '#92400e',
      secondary: '#fef3c7',
      accent: '#facc15',
      hair: '#fef9c3',
      boot: '#451a03',
      weapon: '#fef08a',
    },
  },
  {
    index: 5,
    id: 'umbra',
    name: 'UMBRA',
    title: 'Clockwork Boss',
    style: 'All-Rounder Boss',
    specialName: 'Gear Slash',
    superName: 'Void Rend',
    homeStage: 5,
    accent: '#a78bfa',
    power: 5,
    speed: 4,
    reach: 4,
    boss: true,
    palette: {
      skin: '#94a3b8',
      skinShade: '#475569',
      primary: '#312e81',
      primaryDark: '#1e1b4b',
      secondary: '#cbd5e1',
      accent: '#f43f5e',
      hair: '#e2e8f0',
      boot: '#0f172a',
      weapon: '#c084fc',
    },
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
  sky: string[];
  floorTop: string;
  floorBody: string;
  floorTrim: string;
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
    sky: ['#1d4ed8', '#2563eb', '#38bdf8', '#7dd3fc', '#e0f2fe'],
    floorTop: '#cbd5e1',
    floorBody: '#475569',
    floorTrim: '#f59e0b',
  },
  {
    index: 1,
    id: 'molten_anvil',
    code: 'W-2',
    name: 'MOLTEN ANVIL',
    subtitle: 'Volcanic Foundry of Brass',
    music: 'molten_anvil',
    accent: '#f97316',
    sky: ['#1c0b0b', '#450a0a', '#7c2d12', '#c2410c', '#ea580c'],
    floorTop: '#57534e',
    floorBody: '#292524',
    floorTrim: '#fb923c',
  },
  {
    index: 2,
    id: 'cyber_rooftop',
    code: 'W-3',
    name: 'CYBER ROOFTOP',
    subtitle: 'Midnight Neon Skyline',
    music: 'cyber_rooftop',
    accent: '#e879f9',
    sky: ['#09071a', '#1e1b4b', '#3b0764', '#581c87', '#701a75'],
    floorTop: '#334155',
    floorBody: '#0f172a',
    floorTrim: '#22d3ee',
  },
  {
    index: 3,
    id: 'coral_harbor',
    code: 'W-4',
    name: 'CORAL HARBOR',
    subtitle: 'Sunlit Pier & Reef Arch',
    music: 'coral_harbor',
    accent: '#2dd4bf',
    sky: ['#0369a1', '#0284c7', '#0ea5e9', '#38bdf8', '#99f6e4'],
    floorTop: '#d97706',
    floorBody: '#78350f',
    floorTrim: '#2dd4bf',
  },
  {
    index: 4,
    id: 'amber_observatory',
    code: 'W-5',
    name: 'AMBER OBSERVATORY',
    subtitle: 'Golden Dome Under the Stars',
    music: 'amber_observatory',
    accent: '#facc15',
    sky: ['#1e1b4b', '#312e81', '#5b21b6', '#92400e', '#d97706'],
    floorTop: '#eab308',
    floorBody: '#451a03',
    floorTrim: '#fef08a',
  },
  {
    index: 5,
    id: 'clockwork_sanctum',
    code: 'W-6',
    name: 'CLOCKWORK SANCTUM',
    subtitle: 'Final Arena of Infinite Gears',
    music: 'clockwork_sanctum',
    accent: '#a78bfa',
    sky: ['#09090b', '#18181b', '#27272a', '#312e81', '#4c1d95'],
    floorTop: '#6366f1',
    floorBody: '#1e1b4b',
    floorTrim: '#f43f5e',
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
    (i.superMove ? 1 << 8 : 0)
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
  action: string;
  actionFrame: number;
  actionTotal: number;
  comboHits: number;
  comboTimer: number;
  lastHitDmg: number;
  wins: number;
  flash: number;
  invuln: number;
}

export interface ProjectileView {
  owner: number;
  kind: number;
  x: number;
  y: number;
  w: number;
  h: number;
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
