# The fusions

A file for each fighter, with its two fusions: `[inverse first, awakened first]`. The form that
was used first **commands**: its body, its blows and its moves are the base, and the other form
leaves on it something that nobody could miss. A fusion is not a change of color.

Everything is original: no character, creature, costume or logo that exists somewhere else.

## What each one brings (`FusionArt` in `../art.ts`)

- `colors`, `aura`, `line`, `tones`: palettes of its own, for the first and the second look. The
  two fusions of a fighter have to look different from each other, from the inverse form and from
  the awakened phases.
- `kit(c, lead)`: `lead` is the body of the form that commands, already in the new colors. The usual
  way is `{ ...lead, behind: (p, b, pose, ph) => { /* wings, tail */ lead.behind?.(p, b, pose, ph); }, over: ..., front: ... }`:
  paint behind and over it. The silhouette has to change (horns, wings, tail, spikes, a mantle...), and what is
  added has to follow the pose (`b` has the joints, `pose.wind` moves what hangs, `ph` is the time).
- `head`, `headAt`, `palette`, `face`: only if the head changes, and it should, at least with a letter
  map of its own based on that of the lead. `face` moves the portrait. A piece painted over the head from
  `over` or `front` (with the head's turn: `spin`, `tilt`, `lean`) also works.
- `poses`: on top of those of the lead. Bring your own for the normal blows (`light_c`, `light2_c`,
  `low_c`, `heavy_a`, `heavy_c`, `sweep_c`, `air_light_c`, `air_heavy_c`), for the powers that change
  most (`special_c`, `skill_c`), for `power_b` (the burst of the transformation), `win_b`, and for
  **the Super: `super_a` (gets ready), `super_b` and `super_c` (they alternate), `super_d` (the last hit)**, and
  `sky_a` / `sky_c` (the fall). They have to say what the fusion is, and `stand` can change too.
- `fx`: the six drawings below.

## The six drawings

Colors by pixel, `at(n, x, y)` measured from the middle, without antialiasing, with outline or a dark edge so they
read over any background. Things that travel look right. One pixel here is two on the screen.
Nothing may touch the edge of its canvas (`npm run verify` rejects it), and frames have to differ.

- `edge`: the mark of its normal blows, about 64 x 64. Plays once, 5 frames, from the first cut to the last sparks. Leave the
  middle readable. It has to look like what hits (claw marks, a hoof, sparks of an anvil...).
- `echo` (its X) and `second` (its down + X): the echo of the other form. The shape depends on the style:
  - Rise: what comes out of the floor under the rival. **Standing**, plays once: comes out, stays, sinks. About 52 x 74, 5 frames.
  - Twin: a shadow of the fighter, or its other half, that strikes from the other side. **Standing**, looks right, plays once: appears, strikes, fades. About 56 x 74, 5 frames.
  - Fly: a small thing that flies to the right (three of them go in a fan). Loops, 4 frames, about 34 x 26.
  - Surge: a wave that runs on the floor to the right. **Standing**, loops, 4 frames, about 52 x 56.
  - Drop: what falls from the sky, pointing down. Loops, 4 frames, about 32 x 46.
  - Halo: a ring that grows from the body, with a hole in the middle (radius of the hole more than half). Loops, 4 frames, about 86 x 76.
  - Mine: something left on the floor that waits and then bursts. **Standing**, loops, 4 frames, about 44 x 30.
  - Return: something that goes, spins and comes back. Loops, 4 frames, about 38 x 38.
- `best`: what the Super throws, by its style:
  - Comet: it falls from the sky again and again. `best` is the flame that wraps the body, with the tip pointing DOWN, open at the top. Loops, 3 frames, about 60 x 84.
  - Maelstrom: a whirl that drags the rival. `best` is a wide vortex seen from the side, like a flat ring with the front nearer. Loops, 4 frames, about 150 x 64.
  - Barrage: a volley, and a last huge one (the same drawing, 2.3 times bigger). `best` is a missile that flies to the right. Loops, 4 frames, about 46 x 34.
  - Pincer: two walls that close, one from each side. `best` is the one on the left, that leans and bites to the right. **Standing**, loops, 4 frames, about 46 x 100.
  - Avatar: the huge figure behind it strikes the floor. `best` is its fist, hoof or claw at the moment it hits the floor. **Standing**, loops, 3 frames, about 70 x 90.
- `avatar`: what it has become, huge, looking right, from the chest up: it shows up behind the fighter when it
  transforms and in its Super. About 120 x 110, 4 frames that breathe or burn. It is the best drawing of the six.
- `crest`: what floats behind its back all the time. About 96 x 96, 4 frames that loop. Light, open, so the body reads over it.

## The body cannot cost much

The sheet is painted while the match goes on. A frame of a fusion should not take more than one and a half times what its
lead takes: few big strokes read better than many small ones.

## What each fusion is

### kairo

**Storm Vulture** (inverse first). The Hollow Vulture with a storm inside: turquoise lightning runs along its bones and neck, the feathers of the wings are thundercloud with bright shafts, the headband burns with the light of the monk.
X: *Lightning on the Bones* (rise). Down + X: *Stolen Hurricane* (surge). Super: *A Sky Without Air* (maelstrom).

**Monk of Black Wings** (awakened first). The glowing monk, wrapped in his storm, with two great wings of black feathers on his back, hands turned into talons and half a beak as a mask.
X: *Gale of Feathers* (fly). Down + X: *The Sky Sheds* (drop). Super: *The Monk Who Fell Upward* (comet).

### bram

**Furnace Bull** (inverse first). The rust bull turned into a furnace: white-hot horns, molten cracks between the plates, a grate in the chest with fire behind it, two smokestacks on the hump.
X: *Red-Hot Horns* (twin). Down + X: *Living Slag* (mine). Super: *Between Hammer and Anvil* (pincer).

**Horned Smith** (awakened first). The armored smith, glowing, with a helm with the horns of the bull, a hammer that is a bull skull of iron, and hooves instead of boots.
X: *Molten Stampede* (surge). Down + X: *Nails and Horns* (fly). Super: *The Bull Inside the Bell* (avatar).

### vesper

**Neon Colony** (inverse first). The bat with neon tubes for bones in its membranes, circuits that light up along the ears and claws that are blades of light.
X: *Short Circuit* (halo). Down + X: *Fang of Light* (twin). Super: *The City Takes Flight* (barrage).

**Thief of Echoes** (awakened first). The rogue with a cloak that is a pair of bat wings, a headset with huge ears, and a visor with the waves of a sonar.
X: *Blade That Comes Back* (return). Down + X: *A Step With an Echo* (mine). Super: *Midnight Upside Down* (comet).

### cora

**Reef Scorpion** (inverse first). The scorpion covered by a reef: living coral on the carapace, glowing sea water between the joints, a stinger that is a harpoon of water.
X: *High Tide Sting* (surge). Down + X: *Spring Under the Dunes* (twin). Super: *The Sea Comes Back* (maelstrom).

**Queen of Salt** (awakened first). The lancer in armor of salt crystals, with a scorpion tail that carries a second lance, and one gauntlet that is a pincer.
X: *Salt Harpoon* (fly). Down + X: *Crown of Stingers* (halo). Super: *The Claws of the Sea* (pincer).

### solis

**Corona Owl** (inverse first). The black owl with a burning corona all around the face, and embers at the tip of each feather. Its eyes are two suns.
X: *Ring of Fire* (halo). Down + X: *Moths of the Sun* (rise). Super: *The Eye That Is the Sun* (avatar).

**Night Alchemist** (awakened first). The alchemist with a mantle of owl feathers, the mask of an owl, and an astrolabe with a moon that orbits it.
X: *Moon in Orbit* (return). Down + X: *Noon Falls Down* (drop). Super: *Every Eclipse at Once* (barrage).

### umbra

**The Hour That Hunts** (inverse first). The spider of clock hands with ghost hands (see-through violet) between its legs, a purple flame behind the dial and a second skull that shows through.
X: *Twelve Hands* (fly). Down + X: *Planted Second* (mine). Super: *Feeding Time* (avatar).

**Clock With a Pulse** (awakened first). The timekeeper with spider legs of brass on the back, a heart that beats behind a glass dial in the chest, and fangs in the mask.
X: *Runaway Gear* (surge). Down + X: *Web of Minutes* (halo). Super: *Time Bites Its Tail* (maelstrom).

### rumbo

**Prism Pangolin** (inverse first). The pangolin with scales of colored glass: each one a window to another world, with lines of light between them.
X: *Rainbow Wheel* (twin). Down + X: *Door of Scales* (fly). Super: *Every Way Home* (comet).

**Armored Explorer** (awakened first). The explorer with a cape and a helmet of pangolin scales, claws over the gloves, and a portal that opens in the backpack.
X: *Boomerang and Trap* (mine). Down + X: *Drill Between Worlds* (twin). Super: *Open Doors* (barrage).

### niva

**Swan of Blue Fire** (inverse first). The swan in blue fire: feathers of ice that burn at the tip with blue flame, a crown of icicles.
X: *Burning Hail* (drop). Down + X: *Frozen Blaze* (twin). Super: *Winter Against Summer* (pincer).

**Dancer of Ash** (awakened first). The dancer with the wings of a swan, one of ice and one on fire, and a skirt of ash and embers.
X: *Ring of Embers* (halo). Down + X: *The Thaw* (surge). Super: *Last Dance of the Swan* (comet).

### tambo

**Thunder Idol** (inverse first). The stone colossus with drums set in the shoulders and the chest, lightning in the cracks of the stone.
X: *Fist With Thunder* (rise). Down + X: *The Silence Breaks* (surge). Super: *The Mountain Plays the Drum* (avatar).

**Stone Drummer** (awakened first). The drummer with arms and drumsticks of carved stone, a mask with no mouth, and drums of rock floating around.
X: *Stone Beat* (twin). Down + X: *Rockslide on the Beat* (drop). Super: *The Eye of the Drum* (maelstrom).

### oriel

**Silver Mantis** (inverse first). The mantis with blades of silver mirror: its shell shows reflections, a second pair of scythes made only of light.
X: *Scythe and Reflection* (return). Down + X: *A Cut on Both Sides* (twin). Super: *A Thousand Scythes* (barrage).

**Queen of Black Glass** (awakened first). The lady of the mirrors with a crown of black glass and two forearms of a mantis that come out of her back.
X: *Black Splinters* (fly). Down + X: *A Mirror With Hunger* (mine). Super: *Between Two Mirrors* (pincer).

### nadir

**Stag of the Last Sun** (inverse first). The stag with the antlers in flames, holding a small dying sun between them; its fur is night with stars.
X: *Antlers in Flames* (surge). Down + X: *Dawn of Comets* (drop). Super: *The Sun Comes Down to Drink* (comet).

**Antlered Night** (awakened first). The giant of the stars with antlers that are a constellation (dots joined with lines), hooves, and a mantle of starry fur.
X: *Fist of Constellations* (rise). Down + X: *Herd of Stars* (halo). Super: *The First Day and the Last* (avatar).

### zarek

**Crowned Hyena** (inverse first). The hyena with a mane of silver and gold, a stolen crown too big for it, and the scars of the king that glow.
X: *A Laugh With Claws* (fly). Down + X: *The King's Throat* (surge). Super: *The Whole Pack* (barrage).

**The Lion That Laughs** (awakened first). The lion king (the lead body is the lion) with spotted fur, the grin of the hyena, and a collar and shoulder guards of bone.
X: *Claws of Two Kings* (twin). Down + X: *Leap of the Pack* (rise). Super: *The King Laughs Last* (comet).

### mirela

**Crane of Red Ink** (inverse first). The paper crane with vermilion calligraphy on its folds and round red seals; ink drips from the beak.
X: *Folded Seals* (rise). Down + X: *The Beak That Signs* (mine). Super: *Storm of Pages* (maelstrom).

**Poet of a Thousand Folds** (awakened first). The calligrapher with wings of folded paper, a skirt of written pages and a brush as long as a spear.
X: *A Letter That Comes Back* (return). Down + X: *Rain of Cranes* (drop). Super: *The Verse That Folds the World* (avatar).

### boldo

**Bear in Bloom** (inverse first). The rotten bear in bloom: flowers and moss come out of its wounds, glowing green sap instead of blood.
X: *Spores in Bloom* (mine). Down + X: *A Trunk With Roots* (twin). Super: *Spring Is Hungry* (avatar).

**Giant of the Mushrooms** (awakened first). The giant of the forest with the pelt of the bear on head and shoulders, and giant mushrooms on the back that let spores go.
X: *Embrace of Spores* (halo). Down + X: *The Bramble Walks* (surge). Super: *The Forest Closes* (pincer).

### alba

**Wolf of the White Night** (inverse first). The white night wolf with a mane of aurora and a small sun between its teeth, that lights its muzzle.
X: *A Bite of Dawn* (twin). Down + X: *Howl at the Sun* (drop). Super: *The Night Swallows the Sun* (comet).

**Queen of Dusk** (awakened first). The queen of the dawn with a pelt of night wolf, ears and tail, and a sun half eaten by the dark behind her.
X: *The Light That Hunts* (return). Down + X: *A Sunset That Runs* (surge). Super: *The Moons She Never Saw* (barrage).

### reves

**Beast of Two Truths** (inverse first). The beast in two halves, each in the colors of a side, with a second mouth in the belly and four hands.
X: *Four Hands and One Blow* (return). Down + X: *The Mouth Below* (rise). Super: *Both Sides Close* (pincer).

**The Torn Mask** (awakened first). The masked one with the mask torn in half, and the hand of the other side coming out from behind.
X: *Half and Half* (twin). Down + X: *A Coin That Never Falls* (halo). Super: *The Lake Inside Out* (maelstrom).

### bruma

**Ram of White Fog** (inverse first). The ram of white fog: wool that is mist, lanterns hanging from the horns, a bell with a light inside.
X: *A Bell in the Fog* (surge). Down + X: *Lights That Wait* (mine). Super: *The Moor Breathes* (maelstrom).

**Shepherd With Horns** (awakened first). The shepherd with ram horns, a cloak of black wool, a crook that ends in a lantern.
X: *Flock of Lanterns* (halo). Down + X: *Black Sheep* (fly). Super: *The Ram Counts You Too* (avatar).

### ascua

**Dragon of the Boiling Sea** (inverse first). The sea dragon that boils: lava lines between its scales, steam that comes out of the fins.
X: *The Tail That Boils* (twin). Down + X: *Tide of Steam* (surge). Super: *The Crater Floods* (avatar).

**Dragon of Rain and Fire** (awakened first). The dragon keeper with fins and rain on one side and fire on the other, a sea-dragon tail and horns of coral.
X: *Fangs and Downpour* (drop). Down + X: *The Egg Under the Water* (mine). Super: *Storm Over the Nest* (barrage).

