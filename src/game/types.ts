// ============================================================================
// Core TypeScript types, fighter roster, stage worlds, audio IDs & save types.
// ============================================================================

import type { GiantView } from './giants';

export type FighterId = 'kairo' | 'bram' | 'vesper' | 'cora' | 'solis' | 'umbra' | 'rumbo' | 'niva' | 'tambo' | 'oriel' | 'nadir' | 'zarek' | 'mirela' | 'boldo' | 'alba' | 'reves' | 'bruma' | 'ascua';
/** A fighter of the roster, or a forged one (`mix.ts`): `head_body_power`. */
export type AnyId = FighterId | (string & { readonly forged: true });
export type StageId =
  | 'sky_pagoda'
  | 'molten_anvil'
  | 'cyber_rooftop'
  | 'coral_harbor'
  | 'amber_observatory'
  | 'clockwork_sanctum'
  | 'root_village'
  | 'frozen_carillon'
  | 'storm_festival'
  | 'mirror_palace'
  | 'edge_of_night'
  | 'moonlit_savanna'
  | 'paper_garden'
  | 'elder_forest'
  | 'crown_of_noon'
  | 'overturned_lake'
  | 'fog_moor'
  | 'dragons_cradle';

export type GameModeId = 'story' | 'arcade' | 'versus' | 'survival' | 'training';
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
  | 'frozen_carillon'
  | 'storm_festival'
  | 'mirror_palace'
  | 'edge_of_night'
  | 'moonlit_savanna'
  | 'paper_garden'
  | 'elder_forest'
  | 'crown_of_noon'
  | 'overturned_lake'
  | 'fog_moor'
  | 'dragons_cradle'
  | 'story'
  | 'victory'
  | 'titan_chase'
  | 'titan_climb'
  | 'titan_duel';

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
  'frozen_carillon',
  'storm_festival',
  'mirror_palace',
  'edge_of_night',
  'moonlit_savanna',
  'paper_garden',
  'elder_forest',
  'crown_of_noon',
  'overturned_lake',
  'fog_moor',
  'dragons_cradle',
  'story',
  'victory',
  'titan_chase',
  'titan_climb',
  'titan_duel',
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
  | 'power_down'
  | 'giant_call'
  | 'giant_swing'
  | 'giant_blow'
  | 'giant_break'
  | 'titan_step'
  | 'titan_roar'
  | 'titan_slam'
  | 'titan_warn'
  | 'spark'
  | 'smash'
  | 'core_break'
  | 'grow';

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
  'giant_call',
  'giant_swing',
  'giant_blow',
  'giant_break',
  'titan_step',
  'titan_roar',
  'titan_slam',
  'titan_warn',
  'spark',
  'smash',
  'core_break',
  'grow',
];

export interface FighterMeta {
  index: number;
  id: AnyId;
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
  /** Phase 3, the last one: the bar of the Super fills by itself. */
  phaseThreeName: string;
  /** Down + X in the air. */
  airName: string;
  /** The inverse form (`inverse.rs`): its X, down + X, Super and what it does. */
  inverseName: string;
  inverseSpecial: string;
  inverseSkill: string;
  inverseSuper: string;
  inversePerk: string;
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

export const FIGHTERS: Array<FighterMeta & { id: FighterId }> = [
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
    phaseThreeName: 'Eye of the Storm',
    airName: 'Falling Hawk',
    powerName: 'Storm Heart',
    powerPerk: 'Jumps again in the air',
    inverseName: 'Hollow Vulture',
    inverseSpecial: 'Carrion Dive',
    inverseSkill: 'Stolen Breath',
    inverseSuper: 'Famine Flight',
    inversePerk: 'Every blow feeds it',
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
    ending: 'Bram melted the crown of Umbra and forged a bell for every world.',
    superName: 'Volcano Quake',
    powerSuper: 'White Eruption',
    phaseTwoName: 'Volcano Heart',
    ultraName: 'Falling Anvils',
    phaseThreeName: 'Heart of the World',
    airName: 'Meteor Hammer',
    powerName: 'White Steel',
    powerPerk: 'Heavy blows burn through blocks',
    inverseName: 'Rust Bull',
    inverseSpecial: 'Cold Horns',
    inverseSkill: 'Dead Forge',
    inverseSuper: 'Field of Nails',
    inversePerk: 'Nothing stops its heavy blows',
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
    phaseThreeName: 'White Signal',
    airName: 'Night Rain',
    powerName: 'Neon Overload',
    powerPerk: 'Throws two blades',
    inverseName: 'Blind Colony',
    inverseSpecial: 'Bats of Static',
    inverseSkill: 'Hanging Fang',
    inverseSuper: 'Nobody Turned Off the Light',
    inversePerk: 'Jumps again in the air',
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
    phaseThreeName: 'Mother of Tides',
    airName: 'Harpoon Dive',
    powerName: 'High Tide',
    powerPerk: 'Reaches much farther',
    inverseName: 'Salt Scorpion',
    inverseSpecial: 'Drought Sting',
    inverseSkill: 'Under the Dunes',
    inverseSuper: 'The Sea That Left',
    inversePerk: 'Its wounds keep hurting',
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
    phaseThreeName: 'White Zenith',
    airName: 'Falling Ember',
    powerName: 'High Noon',
    powerPerk: 'A bigger sun that burns twice',
    inverseName: 'Eclipse Owl',
    inverseSpecial: 'Black Corona',
    inverseSkill: 'Moths to the Dark',
    inverseSuper: 'Midnight at Noon',
    inversePerk: 'Its health comes back slowly',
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
    phaseThreeName: 'Hour Zero',
    airName: 'Broken Pendulum',
    powerName: 'Thirteenth Hour',
    powerPerk: 'Every hit gives him life',
    inverseName: 'The Wild Hour',
    inverseSpecial: 'Eight Hands',
    inverseSkill: 'Between Two Seconds',
    inverseSuper: 'Nest of Hours',
    inversePerk: 'Its Super bar fills faster',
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
    phaseThreeName: 'The Open Realm',
    airName: 'Compass Wheel',
    powerName: 'Prism Heart',
    powerPerk: 'Juggles two boomerangs',
    inverseName: 'Lost Pangolin',
    inverseSpecial: 'Rolling Home',
    inverseSkill: 'Wrong Door',
    inverseSuper: 'No Way Out',
    inversePerk: 'Every blow hurts it less',
    homeStage: 6,
    accent: '#ff7051',
    power: 3,
    speed: 4,
    reach: 3,
  },
  {
    index: 7,
    id: 'niva',
    name: 'NIVA',
    title: 'Frost Dancer',
    style: 'Agile Rushdown',
    specialName: 'Axel Cut',
    skillName: 'Ice Spires',
    quote: 'You fell on the third step. Everybody does.',
    ending: 'Niva thawed the last bell and danced to the first note it had given in a hundred winters.',
    superName: 'Winter Waltz',
    powerSuper: 'White Night Ballet',
    phaseTwoName: 'Heart of Winter',
    ultraName: 'Falling Glaciers',
    phaseThreeName: 'Eternal Aurora',
    airName: 'Winter Spiral',
    powerName: 'First Snow',
    powerPerk: 'Raises five spires of ice',
    inverseName: 'Cinder Swan',
    inverseSpecial: 'Song of Embers',
    inverseSkill: 'Burning Lake',
    inverseSuper: 'The Last Summer',
    inversePerk: 'Its heavy blows burn through blocks',
    homeStage: 7,
    accent: '#7fe0ff',
    power: 3,
    speed: 5,
    reach: 4,
  },
  {
    index: 8,
    id: 'tambo',
    name: 'TAMBO',
    title: 'Thunder Drummer',
    style: 'Heavy Zoner',
    specialName: 'Boom Wave',
    skillName: 'Quake Step',
    quote: 'You had no rhythm. Now you have a headache.',
    ending: 'Tambo hung his drum over the gate of the festival. When it thunders, everybody dances.',
    superName: 'Three Thunders',
    powerSuper: 'Sky Drumline',
    phaseTwoName: 'Voice of Thunder',
    ultraName: 'Inside the Drum',
    phaseThreeName: 'First Thunder',
    airName: 'Sky Drum',
    powerName: 'Storm Beat',
    powerPerk: 'His waves run over other shots',
    inverseName: 'Mute Colossus',
    inverseSpecial: 'Deaf Fists',
    inverseSkill: 'Dead Silence',
    inverseSuper: 'The Floor Hears It',
    inversePerk: 'Nothing stops its heavy blows',
    homeStage: 8,
    accent: '#4ade80',
    power: 5,
    speed: 2,
    reach: 4,
  },
  {
    index: 9,
    id: 'oriel',
    name: 'ORIEL',
    title: 'Mirror Queen',
    style: 'Trickster Boss',
    specialName: 'Mirror Shard',
    skillName: 'Looking Glass',
    quote: 'I only showed you what you brought with you.',
    ending: 'Oriel turned every mirror to the wall. For one night, she did not know what she looked like, and she laughed.',
    superName: 'Great Prism',
    powerSuper: 'Thousand Faces',
    phaseTwoName: 'Broken Reflection',
    ultraName: 'Endless Gallery',
    phaseThreeName: 'Unbroken Mirror',
    airName: 'Falling Glass',
    powerName: 'Silver Truth',
    powerPerk: 'Raises two mirrors at once',
    inverseName: 'Obsidian Mantis',
    inverseSpecial: 'Black Glass Scythes',
    inverseSkill: 'Cut Reflection',
    inverseSuper: 'The Mirror Prays',
    inversePerk: 'Every blow reaches farther',
    homeStage: 9,
    accent: '#5eead4',
    power: 4,
    speed: 3,
    reach: 5,
    boss: true,
  },
  {
    index: 10,
    id: 'nadir',
    name: 'NADIR',
    title: 'The Last Night',
    style: 'Colossal Boss',
    specialName: 'Comet Fist',
    skillName: 'Falling Stars',
    quote: 'Close your eyes. It is late for all of you.',
    ending: 'Nadir lifted a hand to put out the last star, and stopped. He had never looked at one so closely.',
    superName: 'Fall of Constellations',
    powerSuper: 'Last Star Standing',
    phaseTwoName: 'Starless Sky',
    ultraName: 'The Day That Never Came',
    phaseThreeName: 'Birth of a Star',
    airName: 'Fallen Moon',
    powerName: 'Dying Sun',
    powerPerk: 'Nothing stops his heavy blows',
    inverseName: 'Stag of the First Day',
    inverseSpecial: 'Antlers of Stars',
    inverseSkill: 'A Hungry Dawn',
    inverseSuper: 'The Day That Eats',
    inversePerk: 'Its health comes back slowly',
    homeStage: 10,
    accent: '#ffb545',
    power: 5,
    speed: 2,
    reach: 4,
    boss: true,
  },
  {
    index: 11,
    id: 'zarek',
    name: 'ZAREK',
    title: 'Silver Mane',
    style: 'Savage Brawler',
    specialName: 'Royal Claws',
    skillName: "Lion's Leap",
    quote: 'You ran well. The hunt was worth it.',
    ending: 'They offered Zarek a throne. He smelled it, turned around twice and fell asleep on it.',
    superName: 'Fury of the Pride',
    powerSuper: 'Silver Stampede',
    phaseTwoName: 'Golden Beast',
    ultraName: 'The King Is Hungry',
    phaseThreeName: 'Moon Lion',
    airName: "King's Pounce",
    powerName: 'Wild Blood',
    powerPerk: 'Runs much faster than anybody',
    inverseName: 'Laughing Hyena',
    inverseSpecial: 'Borrowed Laugh',
    inverseSkill: 'At the Throat',
    inverseSuper: 'The Pack Eats First',
    inversePerk: 'Hits harder when it is hurt',
    homeStage: 11,
    accent: '#f0a52e',
    power: 4,
    speed: 4,
    reach: 3,
  },
  {
    index: 12,
    id: 'mirela',
    name: 'MIRELA',
    title: 'Ink Poet',
    style: 'Tricky Zoner',
    specialName: 'Ink Swallow',
    skillName: 'Wet Ink',
    quote: 'I wrote how this ended before you came in. I only changed the last word.',
    ending: 'Mirela left the last page of her book blank. Every night somebody dreams what goes on it.',
    superName: 'Last Verse',
    powerSuper: 'Poem Without a Period',
    phaseTwoName: 'Ink Dragon',
    ultraName: 'The Page Closes',
    phaseThreeName: 'Blank Page',
    airName: 'Ink Drops',
    powerName: 'Red Seal',
    powerPerk: 'Spills two traps of ink',
    inverseName: 'Paper Crane',
    inverseSpecial: 'Thousand Folds',
    inverseSkill: 'Beak That Cuts',
    inverseSuper: 'What Was Never Written',
    inversePerk: 'Jumps again in the air',
    homeStage: 12,
    accent: '#ff5a4a',
    power: 3,
    speed: 4,
    reach: 5,
  },
  {
    index: 13,
    id: 'boldo',
    name: 'BOLDO',
    title: 'Forest Giant',
    style: 'Colossal Grappler',
    specialName: 'Old Embrace',
    skillName: 'Thorn Wall',
    quote: 'I have been standing here for nine hundred years. You did well to try.',
    ending: 'Boldo went back to his clearing and stood still. By spring, there were nests in both his hands.',
    superName: 'The Forest Walks',
    powerSuper: 'A Thousand Roots',
    phaseTwoName: 'Living Mountain',
    ultraName: 'The Mountain Comes Down',
    phaseThreeName: 'The First Forest',
    airName: 'Landslide',
    powerName: 'Thick Bark',
    powerPerk: 'Every blow hurts him less',
    inverseName: 'Rot Bear',
    inverseSpecial: 'Cloud of Spores',
    inverseSkill: 'Fallen Trunk',
    inverseSuper: 'What the Forest Swallows',
    inversePerk: 'Its wounds keep hurting',
    homeStage: 13,
    accent: '#8fd14f',
    power: 5,
    speed: 1,
    reach: 3,
  },
  {
    index: 14,
    id: 'alba',
    name: 'ALBA',
    title: 'The Endless Day',
    style: 'Radiant Boss',
    specialName: 'First Light',
    skillName: 'Three Sunrises',
    quote: 'Do not cover your eyes. There is nothing left to hide from.',
    ending: 'Alba closed her eyes for the first time, and found out that the dark was full of colors.',
    superName: 'Crown of Dawn',
    powerSuper: 'Aurora of Every Color',
    phaseTwoName: 'Midday Queen',
    ultraName: 'The Day Without End',
    phaseThreeName: 'Light Without Shadow',
    airName: 'First Ray',
    powerName: 'Eternal Morning',
    powerPerk: 'The daylight heals her',
    inverseName: 'Wolf of the First Night',
    inverseSpecial: 'First Bite of Dark',
    inverseSkill: 'Howl With No Moon',
    inverseSuper: 'The Night Has Teeth',
    inversePerk: 'Runs faster than its prey',
    homeStage: 14,
    accent: '#ff9fb2',
    power: 4,
    speed: 3,
    reach: 5,
    boss: true,
  },
  {
    index: 15,
    id: 'reves',
    name: 'REVES',
    title: 'The Other Side',
    style: 'Two-Faced Boss',
    specialName: 'The Other Half',
    skillName: 'Underfoot',
    quote: 'You hit me with your right hand. Or was it the left?',
    ending: 'Reves walked across the lake and nobody looked back at him from the water. It was the first time he had been alone, and he liked it.',
    superName: 'Heads or Tails',
    powerSuper: 'Both Sides of the Coin',
    phaseTwoName: 'Face Up',
    ultraName: 'The World Turns Over',
    phaseThreeName: 'No Side at All',
    airName: 'Coin Toss',
    powerName: 'Open Seam',
    powerPerk: 'Steps twice as far when he dashes',
    inverseName: 'The Whole Beast',
    inverseSpecial: 'Both Hands at Once',
    inverseSkill: 'Two Mouths',
    inverseSuper: 'Heads and Tails',
    inversePerk: 'Hits harder when it is hurt',
    homeStage: 15,
    accent: '#e8b4ff',
    power: 4,
    speed: 4,
    reach: 4,
    boss: true,
  },
  {
    index: 16,
    id: 'bruma',
    name: 'BRUMA',
    title: 'The Fog Shepherd',
    style: 'Patient Zoner Boss',
    specialName: 'Lost Lantern',
    skillName: 'Grey Flock',
    quote: 'Do not be ashamed. Everybody gets lost in here.',
    ending: 'Bruma counted the sheep one last time. For once there was one too many, and it was her.',
    superName: 'The Flock Comes Down',
    powerSuper: 'A Moor With No End',
    phaseTwoName: 'Mother of Clouds',
    ultraName: 'Everybody Is Asleep',
    phaseThreeName: 'The First Mist',
    airName: 'Low Cloud',
    powerName: 'Thick Fog',
    powerPerk: 'Half of the shots fade before they touch her',
    inverseName: 'The Black Ram',
    inverseSpecial: 'Bell That Charges',
    inverseSkill: 'Lights of the Bog',
    inverseSuper: 'The Flock Turns Around',
    inversePerk: 'Every blow feeds it',
    homeStage: 16,
    accent: '#a9c8d8',
    power: 4,
    speed: 2,
    reach: 5,
    boss: true,
  },
  {
    index: 17,
    id: 'ascua',
    name: 'ASCUA',
    title: 'The Last Dragon',
    style: 'Colossal Boss',
    specialName: 'Ember Fangs',
    skillName: 'Nest Fire',
    quote: 'I was old when your mountains were sand. Sit. Get warm.',
    ending: 'Ascua went back to the cradle and lay down around the empty shell. Something inside it knocked twice.',
    superName: 'The Mountain Wakes',
    powerSuper: 'Wings of Lava',
    phaseTwoName: 'Queen of the Crater',
    ultraName: 'It Rains Fire',
    phaseThreeName: 'The First Flame',
    airName: 'Broken Wing',
    powerName: 'Blood That Boils',
    powerPerk: 'Her fire burns whoever touches her',
    inverseName: 'Drowned Dragon',
    inverseSpecial: 'Tail of the Deep',
    inverseSkill: 'Scalding Mist',
    inverseSuper: 'The Flood of the First Age',
    inversePerk: 'Nothing stops its heavy blows',
    homeStage: 17,
    accent: '#ff6a3c',
    power: 5,
    speed: 2,
    reach: 4,
    boss: true,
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
  {
    index: 7,
    id: 'frozen_carillon',
    code: 'W-8',
    name: 'FROZEN CARILLON',
    subtitle: 'Bells Asleep Under the Ice',
    music: 'frozen_carillon',
    accent: '#7fe0ff',
  },
  {
    index: 8,
    id: 'storm_festival',
    code: 'W-9',
    name: 'STORM FESTIVAL',
    subtitle: 'Where the Thunder Is Invited',
    music: 'storm_festival',
    accent: '#4ade80',
  },
  {
    index: 9,
    id: 'mirror_palace',
    code: 'W-10',
    name: 'MIRROR PALACE',
    subtitle: 'Every Wall Looks Back',
    music: 'mirror_palace',
    accent: '#5eead4',
  },
  {
    index: 10,
    id: 'edge_of_night',
    code: 'W-11',
    name: 'EDGE OF NIGHT',
    subtitle: 'The Place With No Morning',
    music: 'edge_of_night',
    accent: '#ffb545',
  },
  {
    index: 11,
    id: 'moonlit_savanna',
    code: 'W-12',
    name: 'MOONLIT SAVANNA',
    subtitle: 'Where the Pride Used to Sleep',
    music: 'moonlit_savanna',
    accent: '#8fb4ff',
  },
  {
    index: 12,
    id: 'paper_garden',
    code: 'W-13',
    name: 'PAPER GARDEN',
    subtitle: 'Every Petal Was Written',
    music: 'paper_garden',
    accent: '#ff5a4a',
  },
  {
    index: 13,
    id: 'elder_forest',
    code: 'W-14',
    name: 'ELDER FOREST',
    subtitle: 'Older Than Its Own Name',
    music: 'elder_forest',
    accent: '#8fd14f',
  },
  {
    index: 14,
    id: 'crown_of_noon',
    code: 'W-15',
    name: 'CROWN OF NOON',
    subtitle: 'The Place With No Shadow',
    music: 'crown_of_noon',
    accent: '#ffc3a0',
  },
  {
    index: 15,
    id: 'overturned_lake',
    code: 'W-16',
    name: 'OVERTURNED LAKE',
    subtitle: 'The Sky Is Under Your Feet',
    music: 'overturned_lake',
    accent: '#c9a0ff',
  },
  {
    index: 16,
    id: 'fog_moor',
    code: 'W-17',
    name: 'FOG MOOR',
    subtitle: 'Nobody Has Counted the Bells',
    music: 'fog_moor',
    accent: '#a9c8d8',
  },
  {
    index: 17,
    id: 'dragons_cradle',
    code: 'W-18',
    name: "DRAGON'S CRADLE",
    subtitle: 'It Is Still Warm',
    music: 'dragons_cradle',
    accent: '#ff7a45',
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
  /** The other way to spend the spirit gauge: the inverse form. */
  invert: boolean;
  /** Calls the giant, and tells it to strike. */
  giant: boolean;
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
    (i.power ? 1 << 9 : 0) |
    (i.invert ? 1 << 10 : 0) |
    (i.giant ? 1 << 11 : 0)
  );
}

export interface FighterView {
  kind: AnyId;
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
  /** 1 in the inverse form. */
  inverse: number;
  /** While it transforms, whether it is going to the inverse form. */
  turning: number;
  /** 1 in a fusion: `inverse` says which of the two forms commands. */
  fused: number;
  /** While it transforms, whether it is going to be a fusion. */
  fusing: number;
  /** Which style of inverse move, or of Super of a fusion, it is doing (`FERALS`). */
  feral: number;
  /** How the ordinary blow it is throwing is (`TOUCHES`). 0: like the usual ones. */
  touch: number;
  /** Health that its wounds will still take. */
  venom: number;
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
  /** Set by the renderer: the last fusion it was in. What it threw then can outlive it. */
  lastFusion?: number;
}

/** A fighter of one piece, or the part of a forged one that acts. */
export type PureView = Omit<FighterView, 'kind'> & { kind: FighterId };

/** Frame of the 'power' action when the light bursts (as in the Rust engine). */
export const POWER_BURST = 20;

/** The phase of the awakening from which there is an Ultra. */
export const ULTRA_PHASE = 2;

/** The last phase of the awakening (`LEVELS` in the Rust engine). */
export const LAST_PHASE = 3;

/**
 * The looks of a fighter that awakens: 0 is the usual one, 1 to 3 the phases, and
 * this one the inverse form, the same body for every phase.
 */
export const INVERSE_FORM = 4;
/** The two fusions: inverse and then awakened, and the other way around. The first one commands. */
export const INVERSE_FIRST = 5;
export const AWAKE_FIRST = 6;
export const isFusion = (form: number): boolean => form > INVERSE_FORM;
/** Whether a form has the body of a beast, or that body with something else. */
export const isBeast = (form: number): boolean => form === INVERSE_FORM || form === INVERSE_FIRST;
export const formOf = (f: Pick<FighterView, 'power' | 'inverse' | 'fused'>): number => (f.power <= 0 ? 0 : f.fused ? (f.inverse ? INVERSE_FIRST : AWAKE_FIRST) : f.inverse ? INVERSE_FORM : f.power);

/** Styles of the inverse moves, by the number that the Rust engine gives (`style_of`). */
export const FERALS = ['', 'pounce', 'charge', 'rend', 'roar', 'inhale', 'burrow', 'breath', 'swarm', 'tail', 'sting', 'frenzy', 'beam', 'eruption', 'hunt', 'comet', 'maelstrom', 'barrage', 'pincer', 'avatar'] as const;
type FeralStyle = Exclude<(typeof FERALS)[number], ''>;
/** The style of the X, the down + X and the Super of each inverse form, as in `inverse.rs`. */
export const INVERSE_MOVES: Record<FighterId, [FeralStyle, FeralStyle, FeralStyle]> = {
  kairo: ['pounce', 'inhale', 'frenzy'],
  bram: ['charge', 'roar', 'eruption'],
  vesper: ['swarm', 'pounce', 'hunt'],
  cora: ['sting', 'burrow', 'hunt'],
  solis: ['breath', 'swarm', 'beam'],
  umbra: ['rend', 'burrow', 'eruption'],
  rumbo: ['charge', 'burrow', 'hunt'],
  niva: ['breath', 'pounce', 'beam'],
  tambo: ['rend', 'roar', 'eruption'],
  oriel: ['rend', 'tail', 'frenzy'],
  nadir: ['charge', 'inhale', 'beam'],
  zarek: ['rend', 'pounce', 'frenzy'],
  mirela: ['swarm', 'sting', 'eruption'],
  boldo: ['breath', 'charge', 'eruption'],
  alba: ['pounce', 'roar', 'hunt'],
  reves: ['rend', 'breath', 'hunt'],
  bruma: ['charge', 'swarm', 'frenzy'],
  ascua: ['tail', 'breath', 'beam'],
};
/** As in `inverse.rs`: when it is all under the floor, and when it comes out. */
export const BURROW = { under: 10, out: 28 };
/** The bites of a hunt: the first one, frames between them, and how long each one is up. */
export const HUNT = { first: 12, gap: 17, up: 7 };

/** As in `fusion.rs`: the falls of a comet. `up` and `fall` are how long it is seen after and before each blow. */
export const COMET = { first: 14, gap: 18, up: 7, fall: 5 };

/** How the ordinary blows of a form are, by the number that the engine gives (`Touch` in `fusion.rs`). */
export const TOUCHES = ['', 'edge', 'double', 'quake', 'rising', 'swift', 'hook', 'breaker'] as const;

/** What `note` says (see `note` in the Rust engine). */
export const NOTES = ['', 'COUNTER', 'PARRY!', 'TECH', 'PUNISH', 'ARMOR', 'FIRST HIT'] as const;

/** Projectile kinds, in the order of the Rust engine. */
export const SHOTS = ['pulse', 'orb', 'gear', 'tide', 'eclipse', 'pillar', 'well', 'boomerang', 'lava', 'rain', 'rift', 'ice', 'wave', 'thunder', 'shard', 'mirror', 'meteor', 'prism', 'shock', 'ink', 'blot', 'thorn', 'ray', 'dawn', 'aurora', 'shade', 'ripple', 'wisp', 'flock', 'stampede', 'ember', 'breath', 'swarm', 'beam', 'fang', 'rise', 'fly', 'surge', 'drop', 'halo', 'mine', 'return', 'vortex', 'missile', 'wall', 'fist', 'blow', 'wrath'] as const;

/** What the training dummy does, in the order of the Rust engine. */
export const DUMMIES = ['STAND', 'CROUCH', 'JUMP', 'GUARD', 'CPU'] as const;

export interface ProjectileView {
  owner: number;
  kind: number;
  x: number;
  y: number;
  vx: number;
  /** Above 0 when it falls: the shots thrown from the air. */
  vy: number;
  w: number;
  h: number;
  age: number;
  /** Frames before it can hit (pillars, wells). */
  delay: number;
  life: number;
  super: number;
  /** 1 when it is the echo of a down + X, in a fusion. */
  second: number;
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
  giants: [GiantView, GiantView];
  /** Frames of the duel of the giants, 0 when there is none. */
  duel: number;
  /** Who is winning it: from -100, the second one, to 100. */
  duelPush: number;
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
  /** Chapters of the first story already won. */
  storyChapter: number;
  /** The same, for every other story. */
  arcs: Record<string, number>;
  /** Matches won with each fighter. */
  fighterWins: Record<string, number>;
  /** The longest combo ever landed. */
  bestCombo: number;
  /** The shelf of the workshop, by place (`shelfOf` in `mix.ts`). */
  forge: Record<string, number>;
  /** Stars won against each titan, from 1 to 3. */
  titans: Record<string, number>;
  /** Metres of the longest endless race in front of each titan. */
  titanRuns: Record<string, number>;
}

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  hapticsEnabled: boolean;
  difficulty: Difficulty;
  language: 'en' | 'es';
}
