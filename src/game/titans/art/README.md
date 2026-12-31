# The titans and their lands

A file for each realm, that exports one `RealmArt` (`export const MUSGAR: RealmArt = { titan, land }`).
The shapes are in `kit.ts`, with the brushes. Everything is original: no creature, titan, place,
logo or character that exists somewhere else, and nothing that could be taken for one.

The player runs to the right with one of the fighters of the game, and the titan comes after them from
the left: huge, bent over, almost on all fours. Its head and its hands are what is seen most.
Later, the player climbs over its skin and breaks three weak points.

## How it has to look

Pixel art as the rest of the game: bold readable shapes, few colors with a lot of contrast between light and shade,
ordered dithering only in skies and big volumes, light from the upper right, dark outline (`pc.outline(INK)`)
around everything that moves or can be touched. Saturated and rich, never muddy. Each titan has to have a silhouette that
nobody could mistake for another one, and a face with an expression: it has to scare and be a bit
wonderful at the same time. Think of how a colossus would be made out of its land, and tell that with
big shapes first and details later (trees, barnacles, chains, stars...).

- **Titans** are painted at 3 units per pixel. A fighter is 28 of those pixels tall: the head alone is four times that.
- **Lands** are painted at 2 units per pixel, as the arenas (a fighter is 42 pixels tall).
- What the player can touch has to be told apart from the background at a glance: the background is softer
  (closer to the color of the sky), and the ground, rocks, walls and beams have clear edges.
- A **beam** says "slide under": it hangs, it has a flat low edge. A **wall** says "break me": cracks. A **weak**
  platform says "I will fall". A **spring** says "I throw you up".
- What repeats cannot show a seam: use `repeat` or `around`, and noise that wraps (`noise2` with `wrapX`).
  In `far` and `mid`, the height at x = 0 has to match the one at x = w.
- Nothing else may touch the edge of its canvas. If something does not fit, make it smaller or give the canvas a few more pixels
  (the sizes in `kit.ts` are a guide, up to 15 % more is fine).
- Arms and legs of the pieces have to join: the round ends of `upper`, `fore` and `hand` are about the same width where they meet.
- `body` goes behind the head and the near arm. Its left side can end as something that goes on (a hump, a tail, a mountain),
  as it is usually out of the screen. Its lower side is seen: a belly, ribs, roots that hang.
- It is painted on a phone without a compiler: no loops over the whole canvas for each small detail. The whole realm should
  take less than about 700 ms in Node with the preview (`Everything: ... ms`), and no single frame more than 60 ms.

## To see it

    npx tsx scripts/preview/titan-art.ts musgar /tmp/musgar_pose.png 2 pose     (as when it runs)
    ... titan | land | props | climb

Look at every picture and judge it as a player would, several times. Then improve it.

## The realms

### musgar: the Valley of Footprints

**Titan: MUSGAR, the Hill That Woke Up.** A colossus of old stone and earth that slept so long that a forest grew on its back: pines, a small
ruined watchtower on the hump, moss that hangs as a beard and as eyebrows. Round, heavy face of worn rock, with a wide jaw and
two small amber eyes, deep under the brow, that glow. Hands of boulders joined with roots. Weak points: amber hearts with light inside.
Throws clods with roots and grass.

**Land:** a green valley in the morning, with giant old footprints turned into lakes far away, soft blue mountains, birch and pine woods.
Ground of grass over brown earth with stones. Rock: a mossy stone. Wall: an old stone fence full of cracks. Beam: a fallen trunk with moss. Plat: turf on roots.
Weak: rotten planks. Spring: a big springy mushroom. Critter: a grumpy walking bush with legs, or a beetle with a moss shell. Beacon: a standing stone with
a rune that lights. Trap: a huge log and rope snare between two posts. Air: seeds and leaves.

### abisma: the Drowned Causeway

**Titan: ABISMA, the Tide That Walks.** Something from the deep that walks out of the sea: a head between an anglerfish and a diving bell of shell,
with a lure of light that hangs over its huge mouth of glass teeth, a crown of coral, pale blind eyes; body of dark blue wet skin covered with barnacles, a shipwreck
stuck on its back with its mast and torn sail. Arms like those of a crab that learned to have hands: plates, then long webbed fingers. Weak points: pearls of cyan light in open shells.
Throws sea urchins as big as carts.

**Land:** a road of old stone over a sea at sunset under a storm (violet, teal, orange line at the horizon); far away, drowned towers and arches,
a lighthouse; closer, masts, broken columns with seaweed, waves. Ground: wet blue slabs, with the sea wall under them. Rock: a barnacled boulder. Wall: a pile of crates and nets, or a coral wall.
Beam: a fallen mast with torn sail and ropes. Plat: a wooden pier on ropes. Weak: a thin plank with holes. Spring: a giant clam or an anemone. Critter: a crab with a helmet of shell. Beacon: a lantern buoy on a post. Trap: a
giant anchor hanging from a chain on a crane. Air: spray.

### osario: the Glass Dunes

**Titan: OSARIO, What the Desert Kept.** A skeleton of a beast that never existed, put together by the sand: a long skull with four eye sockets where small
turquoise fires burn, crooked horns, golden sand that pours without end through the ribs and the jaw, rags of a caravan and broken jars tied between the bones. Arms of
several bones tied with ropes, hands with too many long finger bones. Weak points: turquoise fires inside cages of ribs. Throws vertebrae.

**Land:** desert at noon that turned to gold and rose, dunes with sheets of glass that shine turquoise where lightning fell, far mesas, ruined obelisks and half buried statues (invented).
Ground: sand over sandstone with bands and fossils. Rock: a sandstone block. Wall: glass spikes, or a mudbrick wall with cracks. Beam: a giant rib that crosses the way with cloths that hang. Plat: a sandstone slab. Weak: a sheet of cracked glass.
Spring: a geyser of sand in a jar. Critter: a scorpion or a lizard with a skull hat. Beacon: a brass brazier. Trap: a huge glass bell over a pit, held by ropes. Air: golden dust.

### fragua: the Burning Stairs

**Titan: FRAGUA, the Mountain That Swallowed a Factory.** Black basalt and red-hot iron: a furnace for a mouth with a grate for teeth, chimneys that smoke on its shoulders,
one eye that is a round window with fire behind and the other a rivet, chains and gears stuck in its body, lava that shows between the plates. Hands of anvils and iron beams, with
white-hot fingertips. Weak points: valves with a white fire inside. Throws molten ingots or lava rocks.

**Land:** night in a range of volcanoes with stairs of old foundries; red and purple sky with smoke, rivers of lava far away, chimneys, aqueducts that carry lava, hanging chains. Ground: black iron and basalt with a
bright orange edge of heat and rivets. Rock: a slag block with hot cracks. Wall: rusty iron plates. Beam: a pipe that leaks steam. Plat: an iron grating on chains. Weak: a red-hot thin sheet. Spring: a steam valve or a piston. Critter: a living ember with
legs or a small walking stove. Beacon: a forge lamp. Trap: a giant ladle of molten metal, or a press. Air: embers that go up.

### ocaso: the Roof of the Sky

**Titan: OCASO, the Last Evening.** The biggest one, made of the end of the day: a smooth, elegant and terrible figure of dark indigo glass with a real night sky inside (stars, a slow nebula), the edges lit by
a sunset (gold, coral, magenta). A long calm face like a mask with a crack from which light comes out, a broken sun as a crown or halo behind the head, long hair of clouds. Slender giant arms with rings of gold
(some broken) and very long fingers. Weak points: small suns that set. Throws falling stars.

**Land:** a road of white broken marble and clouds, over a sea of clouds at twilight; far away, floating islands with towers and a huge setting sun; closer, columns, arches, chains that hold the sky, stars that begin.
Ground: white and lilac marble with a gold line over a bank of clouds. Rock: a broken capital. Wall: a carved door of marble with cracks. Beam: a stone lintel with star ornaments that hang. Plat: a slab of marble that floats on a small cloud. Weak: a slab of
thin cloud glass. Spring: a cushion of cloud with a ring of gold. Critter: a paper-thin moon with legs, or a sundial that walks. Beacon: a brazier of white fire. Trap: a sundial gate as tall as a house. Air: stars and motes of gold.

`ocaso` also brings `giant`, its body to fight standing up in the last battle: see `GiantArt` in `kit.ts`.
