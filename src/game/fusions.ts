// ============================================================================
// The two fusions of each fighter: their names, and the styles of their powers,
// as in `fusion.rs` (`npm run verify` compares them). The first one is that of
// the inverse form in command, and then awakened; the second one, the other way.
// ============================================================================

import { INVERSE_FIRST, type FighterId } from './types';

/** What the form that joins adds to a power. */
export type EchoStyle = 'rise' | 'twin' | 'fly' | 'surge' | 'drop' | 'halo' | 'mine' | 'return';
export type FusedStyle = 'comet' | 'maelstrom' | 'barrage' | 'pincer' | 'avatar';

export interface FusionMeta {
  name: string;
  /** X, down + X and the star. */
  special: string;
  skill: string;
  best: string;
  /** The echo of X, that of down + X, and the Super. */
  styles: [EchoStyle, EchoStyle, FusedStyle];
}

export const FUSIONS: Record<FighterId, [inverseFirst: FusionMeta, awakeFirst: FusionMeta]> = {
  kairo: [
    { name: 'Storm Vulture', special: 'Lightning on the Bones', skill: 'Stolen Hurricane', best: 'A Sky Without Air', styles: ['rise', 'surge', 'maelstrom'] },
    { name: 'Monk of Black Wings', special: 'Gale of Feathers', skill: 'The Sky Sheds', best: 'The Monk Who Fell Upward', styles: ['fly', 'drop', 'comet'] },
  ],
  bram: [
    { name: 'Furnace Bull', special: 'Red-Hot Horns', skill: 'Living Slag', best: 'Between Hammer and Anvil', styles: ['twin', 'mine', 'pincer'] },
    { name: 'Horned Smith', special: 'Molten Stampede', skill: 'Nails and Horns', best: 'The Bull Inside the Bell', styles: ['surge', 'fly', 'avatar'] },
  ],
  vesper: [
    { name: 'Neon Colony', special: 'Short Circuit', skill: 'Fang of Light', best: 'The City Takes Flight', styles: ['halo', 'twin', 'barrage'] },
    { name: 'Thief of Echoes', special: 'Blade That Comes Back', skill: 'A Step With an Echo', best: 'Midnight Upside Down', styles: ['return', 'mine', 'comet'] },
  ],
  cora: [
    { name: 'Reef Scorpion', special: 'High Tide Sting', skill: 'Spring Under the Dunes', best: 'The Sea Comes Back', styles: ['surge', 'twin', 'maelstrom'] },
    { name: 'Queen of Salt', special: 'Salt Harpoon', skill: 'Crown of Stingers', best: 'The Claws of the Sea', styles: ['fly', 'halo', 'pincer'] },
  ],
  solis: [
    { name: 'Corona Owl', special: 'Ring of Fire', skill: 'Moths of the Sun', best: 'The Eye That Is the Sun', styles: ['halo', 'rise', 'avatar'] },
    { name: 'Night Alchemist', special: 'Moon in Orbit', skill: 'Noon Falls Down', best: 'Every Eclipse at Once', styles: ['return', 'drop', 'barrage'] },
  ],
  umbra: [
    { name: 'The Hour That Hunts', special: 'Twelve Hands', skill: 'Planted Second', best: 'Feeding Time', styles: ['fly', 'mine', 'avatar'] },
    { name: 'Clock With a Pulse', special: 'Runaway Gear', skill: 'Web of Minutes', best: 'Time Bites Its Tail', styles: ['surge', 'halo', 'maelstrom'] },
  ],
  rumbo: [
    { name: 'Prism Pangolin', special: 'Rainbow Wheel', skill: 'Door of Scales', best: 'Every Way Home', styles: ['twin', 'fly', 'comet'] },
    { name: 'Armored Explorer', special: 'Boomerang and Trap', skill: 'Drill Between Worlds', best: 'Open Doors', styles: ['mine', 'twin', 'barrage'] },
  ],
  niva: [
    { name: 'Swan of Blue Fire', special: 'Burning Hail', skill: 'Frozen Blaze', best: 'Winter Against Summer', styles: ['drop', 'twin', 'pincer'] },
    { name: 'Dancer of Ash', special: 'Ring of Embers', skill: 'The Thaw', best: 'Last Dance of the Swan', styles: ['halo', 'surge', 'comet'] },
  ],
  tambo: [
    { name: 'Thunder Idol', special: 'Fist With Thunder', skill: 'The Silence Breaks', best: 'The Mountain Plays the Drum', styles: ['rise', 'surge', 'avatar'] },
    { name: 'Stone Drummer', special: 'Stone Beat', skill: 'Rockslide on the Beat', best: 'The Eye of the Drum', styles: ['twin', 'drop', 'maelstrom'] },
  ],
  oriel: [
    { name: 'Silver Mantis', special: 'Scythe and Reflection', skill: 'A Cut on Both Sides', best: 'A Thousand Scythes', styles: ['return', 'twin', 'barrage'] },
    { name: 'Queen of Black Glass', special: 'Black Splinters', skill: 'A Mirror With Hunger', best: 'Between Two Mirrors', styles: ['fly', 'mine', 'pincer'] },
  ],
  nadir: [
    { name: 'Stag of the Last Sun', special: 'Antlers in Flames', skill: 'Dawn of Comets', best: 'The Sun Comes Down to Drink', styles: ['surge', 'drop', 'comet'] },
    { name: 'Antlered Night', special: 'Fist of Constellations', skill: 'Herd of Stars', best: 'The First Day and the Last', styles: ['rise', 'halo', 'avatar'] },
  ],
  zarek: [
    { name: 'Crowned Hyena', special: 'A Laugh With Claws', skill: "The King's Throat", best: 'The Whole Pack', styles: ['fly', 'surge', 'barrage'] },
    { name: 'The Lion That Laughs', special: 'Claws of Two Kings', skill: 'Leap of the Pack', best: 'The King Laughs Last', styles: ['twin', 'rise', 'comet'] },
  ],
  mirela: [
    { name: 'Crane of Red Ink', special: 'Folded Seals', skill: 'The Beak That Signs', best: 'Storm of Pages', styles: ['rise', 'mine', 'maelstrom'] },
    { name: 'Poet of a Thousand Folds', special: 'A Letter That Comes Back', skill: 'Rain of Cranes', best: 'The Verse That Folds the World', styles: ['return', 'drop', 'avatar'] },
  ],
  boldo: [
    { name: 'Bear in Bloom', special: 'Spores in Bloom', skill: 'A Trunk With Roots', best: 'Spring Is Hungry', styles: ['mine', 'twin', 'avatar'] },
    { name: 'Giant of the Mushrooms', special: 'Embrace of Spores', skill: 'The Bramble Walks', best: 'The Forest Closes', styles: ['halo', 'surge', 'pincer'] },
  ],
  alba: [
    { name: 'Wolf of the White Night', special: 'A Bite of Dawn', skill: 'Howl at the Sun', best: 'The Night Swallows the Sun', styles: ['twin', 'drop', 'comet'] },
    { name: 'Queen of Dusk', special: 'The Light That Hunts', skill: 'A Sunset That Runs', best: 'The Moons She Never Saw', styles: ['return', 'surge', 'barrage'] },
  ],
  reves: [
    { name: 'Beast of Two Truths', special: 'Four Hands and One Blow', skill: 'The Mouth Below', best: 'Both Sides Close', styles: ['return', 'rise', 'pincer'] },
    { name: 'The Torn Mask', special: 'Half and Half', skill: 'A Coin That Never Falls', best: 'The Lake Inside Out', styles: ['twin', 'halo', 'maelstrom'] },
  ],
  bruma: [
    { name: 'Ram of White Fog', special: 'A Bell in the Fog', skill: 'Lights That Wait', best: 'The Moor Breathes', styles: ['surge', 'mine', 'maelstrom'] },
    { name: 'Shepherd With Horns', special: 'Flock of Lanterns', skill: 'Black Sheep', best: 'The Ram Counts You Too', styles: ['halo', 'fly', 'avatar'] },
  ],
  ascua: [
    { name: 'Dragon of the Boiling Sea', special: 'The Tail That Boils', skill: 'Tide of Steam', best: 'The Crater Floods', styles: ['twin', 'surge', 'avatar'] },
    { name: 'Dragon of Rain and Fire', special: 'Fangs and Downpour', skill: 'The Egg Under the Water', best: 'Storm Over the Nest', styles: ['drop', 'mine', 'barrage'] },
  ],
};

export const fusionOf = (id: FighterId, form: number): FusionMeta => FUSIONS[id][form - INVERSE_FIRST];
