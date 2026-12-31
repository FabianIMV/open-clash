// ============================================================================
// The two fusions of each fighter: their names and the styles of their powers,
// and how the ordinary blows change with each form. All of it as in `fusion.rs`
// (`npm run verify` compares them). The first one is that of
// the inverse form in command, and then awakened; the second one, the other way.
// ============================================================================

import { giftIsAMove, isMix, metaOf, partsOf } from './mix';
import { AWAKE_FIRST, INVERSE_FIRST, INVERSE_FORM, type AnyId, type FighterId, type TOUCHES } from './types';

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

type Touch = Exclude<(typeof TOUCHES)[number], ''>;

/**
 * How the ordinary blows are in the awakening and in the inverse form (`touches`
 * in `fusion.rs`). A fusion throws the heavy ones as the form that commands, and
 * the light ones as the other.
 */
export const TOUCHES_OF: Record<FighterId, [awake: Touch, inverse: Touch]> = {
  kairo: ['swift', 'hook'],
  bram: ['breaker', 'quake'],
  vesper: ['double', 'swift'],
  cora: ['edge', 'hook'],
  solis: ['edge', 'breaker'],
  umbra: ['double', 'hook'],
  rumbo: ['rising', 'quake'],
  niva: ['swift', 'edge'],
  tambo: ['quake', 'breaker'],
  oriel: ['double', 'edge'],
  nadir: ['quake', 'rising'],
  zarek: ['rising', 'double'],
  mirela: ['hook', 'edge'],
  boldo: ['quake', 'hook'],
  alba: ['edge', 'swift'],
  reves: ['hook', 'double'],
  bruma: ['edge', 'rising'],
  ascua: ['breaker', 'edge'],
};

/** What each way to hit does: to the light blows, and to the heavy ones. */
export const TOUCH_SAYS: Record<Touch, [light: string, heavy: string]> = {
  edge: ['Longer blows', 'Longer blows'],
  double: ['Every blow lands twice', 'Every blow lands twice'],
  quake: ['Also hits behind', 'Also hits behind'],
  rising: ['Harder to escape', 'Lifts the rival'],
  swift: ['Faster blows', 'Faster blows'],
  hook: ['A bit longer', 'Pulls the rival in'],
  breaker: ['Harder blows', 'Slow and hard: only blocked standing'],
};

/** What the awakening gives to the fusion that the inverse form commands (`gift_of` in `fusion.rs`). The other one keeps both perks. */
export const GIFTS: Record<FighterId, string> = {
  kairo: 'Jumps again in the air',
  bram: 'Its heavy blows burn through blocks',
  vesper: 'Its Super bar fills faster',
  cora: 'Every blow reaches farther',
  solis: 'Its heavy blows burn through blocks',
  umbra: 'Every blow feeds it',
  rumbo: 'Jumps again in the air',
  niva: 'Every blow reaches farther',
  tambo: 'Its Super bar fills faster',
  oriel: 'Every blow hurts it less',
  nadir: 'Nothing stops its heavy blows',
  zarek: 'Runs faster than its prey',
  mirela: 'Its wounds keep hurting',
  boldo: 'Every blow hurts it less',
  alba: 'Its health comes back slowly',
  reves: 'Runs faster than its prey',
  bruma: 'Every blow hurts it less',
  ascua: 'Its heavy blows burn through blocks',
};

/** Both fusions of any fighter. Those of a forged one are its head's, with the echoes of its power. */
export function fusionsOf(id: AnyId): [inverseFirst: FusionMeta, awakeFirst: FusionMeta] {
  const { head, power } = partsOf(id);
  const mixed = (n: 0 | 1): FusionMeta => {
    const [own, echo] = [FUSIONS[head][n], FUSIONS[power][n]];
    return { ...own, special: echo.special, skill: echo.skill, styles: [echo.styles[0], echo.styles[1], own.styles[2]] };
  };
  return head === power ? FUSIONS[head] : [mixed(0), mixed(1)];
}

/** What a fighter gains when it awakens. When the gift is one of its powers, it goes with the power (`mix.rs`). */
export function awakenedPerks(id: AnyId): string[] {
  const { head, power } = partsOf(id);
  if (!isMix(id) || head === power) return [metaOf(head).powerPerk];
  return [giftIsAMove(head) ? GIFTS[head] : metaOf(head).powerPerk, ...(giftIsAMove(power) ? [metaOf(power).powerPerk] : [])];
}

/** The ordinary blows of a form: light and heavy ones. None in the usual form. */
export function blowsOf(id: FighterId, form: number): [light: Touch, heavy: Touch] | null {
  if (!form) return null;
  const [awake, inverse] = TOUCHES_OF[id];
  if (form === INVERSE_FIRST) return [awake, inverse];
  if (form === AWAKE_FIRST) return [inverse, awake];
  return form === INVERSE_FORM ? [inverse, inverse] : [awake, awake];
}
