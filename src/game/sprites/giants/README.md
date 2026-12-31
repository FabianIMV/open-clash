# The giants

A file for each fighter, that exports one `GiantArt` (`export const KAIRO: GiantArt = {...}`). `kit.ts` has the shape and
the brushes, and `bram.ts` is a finished one: read both first. Files here import values only from `./kit`, `../pixels` and `../art`.

Everything is original: no creature, character or logo that exists somewhere else, and nothing that could be taken for one.
In particular nothing of the summoned beasts and spirit armors of well known ninja stories (no fox with many tails, no toad, snake or slug,
no raccoon, no armored spirit with a long-nosed or samurai mask, no wooden man).

## How it moves

A giant is a **puppet**: each piece is painted once, and `render/giants.ts` turns and moves it. It stands behind its fighter, looking
right, and comes out of the ground: its base is on the floor. One pixel here is two units; a fighter is 42 pixels tall and stands in front of the
**lower middle** of the giant, about 18 pixels to the right of its center. So put what matters (face, eyes, what tells who it is) **above** pixel -45 from the floor.

- `body`: about 116 x 92, one frame. `pivot`: middle of the base (y near the bottom edge). It may touch the bottom edge and no other one. Its base has to
  sit on the floor: earth, waves, clouds, a rug of ink... whatever it comes out of.
- `head`: about 74 x 60, two frames: calm and roaring (mouth open, eyes on fire: a big difference). `pivot`: where it joins the body; it overlaps it.
  `mouth`: where its breath comes out. `neck`: on the body, where that pivot goes.
- Total height (floor to the top of the head) between 84 and 128 pixels, best around 105 to 118. Taller goes under the life bars.
- `arms` (paws, fins, wings, tentacles, pincers): `upper` and `fore` hang straight down from `pivot` to `tip`, with round ends so they join well at any angle.
  `hand`: `pivot` is the wrist, above, and the fingers look down; frame 0 at rest, frame 1 striking (claws out, white-hot...). From shoulder to finger tips, 90 to 125 pixels in all.
  The game takes the hand to the rival, so the arm turns to any angle. `rest`: where the hands are when it only stands, from each shoulder.
- `whip`: a chain of `links` that goes to `tip`: trunk, tongue, tentacle. The link looks right, about 14 to 20 pixels long, and overlaps the next one (paint it as a round bead or a ring, so bends don't show gaps).
  With `strikes: 'head'` it is the neck, and it has no `tip`.
- `strikes`: what lands the blow. A slam comes from above, a sweep goes along the floor, a cut goes from behind the head to the chest of the rival,
  a grasp takes the rival from far away. In a breath nothing touches: it comes out of `mouth`, so the head has to be spectacular.
- `back`: behind it all (wings, a fan of feathers, a tail, a halo), up to 130 x 120. `at`: on the body. One frame, or two that go around.
- `shot`: about 36 x 40, two frames, held by its middle. In a "rain" it falls from the sky pointing down, and it is seen big. In the others it is not used much: something simple.
- `tones`: five colors from the brightest to the darkest: breath, trails, sparks and pieces of the floor.

## How it has to look

Pixel art as `bram.ts`: big readable shapes, volume with light from the upper right, dark outline (`pc.outline(INK)` at the end of every piece),
saturated colors with much contrast, few details in the right place. `grain` low (0 to 0.12): too much looks like noise on a phone. A silhouette nobody could mistake
for another one, and a **face with an expression**: it has to impress and be a bit wonderful. It belongs to the world of its fighter, and must not look like
the fighter, its inverse form or its fusions. The fighter is seen in front of it: big calm areas in the lower middle, details above and at the sides.

It is painted on a phone with no compiler: at most 60000 pixels in all (every canvas and frame added), and about 35 ms in Node.
No loops over a whole canvas for small details.

## To see it

    npm run preview -- giants /tmp/giants 0 3 0      (fighter, rival, world, by index)

It saves `/tmp/giants/giant_kairo.png`: rows with the call, the blow, the wrath and a duel; and it prints what is wrong. Look at the picture, judge it as a player
would on a small phone, and improve it until you would be proud of it. Also run `npx tsc --noEmit`. The rows can be chosen with `ROWS=01`.

## The giants

Blow and wrath are those of `src/game/giants.ts`.

- **kairo** (0), *Whale of the High Winds*. Sweep with a fin (`arm`), crush. A whale of cloud and jade that jumps out of a sea of clouds, upright, with a long smiling mouth, a wise eye,
  grooves in the pale throat, wind bells and a small red pagoda roof tied to its head, long fins like sails with ribbons. Turquoise, white, red. Base: rolls of cloud.
- **bram** (1): done.
- **vesper** (2), *Chameleon of a Thousand Signs*. Grasp with its tongue (`whip` from the mouth, that is only seen when it strikes), rain of broken neon signs. A chameleon on a pile of rooftop antennas and
  cables: skin of dark tiles that light in pink, cyan and yellow like advertisements (invented glyphs, no letters), a crest of antennas, a big turret eye like a camera lens, a curled tail behind (`back`).
- **cora** (3), *Octopus of the Drowned Lighthouse*. Sweep with a tentacle (`whip` from the body, or `arm`), rain of anchors. A coral-pink octopus with a huge soft head that wears a small lighthouse as a crown, with its lamp on; golden
  eyes with flat pupils, barnacles, a necklace of buoys; tentacles come out of the waves of its base (paint several in the body and in `back`).
- **solis** (4), *Giant of Boiling Glass*. Breath. A figure blown in amber glass: a round flask for a belly with a small sun boiling inside, brass collars and valves, a head like an alembic with a long
  bent spout and two bright eyes behind the glass, arms of glass tubes with brass joints. Highlights of glass, golds, a bit of violet. Base: a brass tripod over embers.
- **umbra** (5), *The Bell Tower That Walks*. Cut with an arm that ends in the blade of a pendulum, ray. A crooked tower of violet stone and brass: a bronze bell for a head under a pointed roof, with two eyes in its dark mouth and a clapper as a tongue,
  a big clock without numbers in the chest, buttresses as shoulders, chains. Violet, brass, cold light in the windows.
- **rumbo** (6), *The Inn on the Snail*. Slam with its head (`head`, with a `whip` of neck links), crush. A kind and stubborn snail as big as a hill, moss-green and cream, with stalk eyes, whose shell is an inn: a spiral of timber and
  plaster with warm lit windows, a crooked chimney with smoke, a hanging sign with a drawing of a boot, laundry on a rope. The most charming one.
- **niva** (7), *Mammoth of the Frozen Bells*. Sweep with its trunk (`whip` from the head, with `rest`), rain of icicles. A mammoth of blue-white long fur with icicles, tusks of clear ice that curl, bells of silver frozen in its fur and
  hanging from the tusks, small deep blue eyes, a ribbon of aurora (green and pink) over its back. Base: snow.
- **tambo** (8), *Rhino of the First Storm*. Slam with an arm that is a leg as thick as a drum, crush. A rhinoceros standing up out of a storm cloud: plates of indigo hide laced with rope like drums, big round drum skins on the shoulders with invented spiral marks, a horn that is a golden
  lightning bolt, small furious eyes. Indigo, gold, red rope.
- **oriel** (9), *Peacock of Mirrors*. Breath. A proud peacock of silver and teal with a neck like an S, a crown of glass needles, a mask-like face with a sharp beak, and a huge fan behind (`back`): each feather ends in an oval mirror with a pink or teal
  shine. Wings folded as `arms`. Base: a pedestal of broken mirrors.
- **nadir** (10), *The Moth That Ate the Moon*. Grasp with a long feathered leg (`arm`), rain of pieces of moon. A moth of midnight velvet: wide wings behind (`back`) with the phases of the moon as eyespots and a border of stars, feathery antennas, a fluffy collar,
  big calm silver eyes, a crescent bitten in its mouth, glow of the swallowed moon in its belly.
- **zarek** (11), *Crocodile of the Moon River*. Cut with its jaws (`head`, `whip` of thick neck links), crush. A crocodile that rises out of dark water full of moon reflections: silver and deep blue-green scales, ridges as a crown, scars, gold rings on a fang, one eye of gold and the other of moon, a crane bird that
  sits calmly on its shoulder. Enormous jaws: the roar has to be seen from far away.
- **mirela** (12), *Tiger of Seven Brushstrokes*. Cut with a paw (`arm`), rain of ink drops that are falling seals. A tiger painted on paper: cream body with torn edges, stripes as bold strokes of black ink with dry brush ends, red seals on
  the forehead and the shoulders, eyes of vermilion, ink that drips. Flat and graphic, unlike the others: fewer volumes, more line. Base: a pool of ink on a scroll.
- **boldo** (13), *The Tortoise With a Valley*. Slam with a leg (`arm`), crush. A tortoise as old as the forest: on its shell a whole valley with pines, a lake, a waterfall that falls by the side, tiny lights of a village, a small cloud around the top; a wrinkled, bearded, kind head with moss eyebrows and amber eyes.
- **alba** (14), *The Rooster That Wakes the Sun*. Breath (its crow is light). A rooster of dawn: a chest of rose, gold and white feathers, a comb that is a sun coming up with rays, a tail of long arcs of light behind (`back`) from gold to violet, wings as arms, a fierce and noble eye.
- **reves** (15), *The Puppet Without Strings*. Grasp with a huge jointed hand (`arm`), ray. A marionette of dark lacquered wood and ivory in a theater coat, half red and half teal, that nobody moves: cut strings float up from its shoulders and wrists, a face that is a smiling moon-white mask on one side and
  a weeping dark one on the other, a tall crooked hat upside down with a small stage curtain as a collar. Unsettling and elegant.
- **bruma** (16), *The Dog That Guards the Fog*. Slam with a paw (`arm`), rain of small lanterns. A giant shaggy sheepdog of grey fog: long hair that falls over its eyes (two soft lights show through), a black wet nose, a huge tongue when it barks, a collar with a big bell and an old lantern that lights the fur from below. Lovable and enormous.
- **ascua** (17), *Mother of Ash*. Breath. The mother of the last dragon, made of what was left of her: a colossal long-necked dragon of ash and obsidian with cracks of ember light, a crown of broken horns, one empty eye socket with a flame and one gentle eye, torn wings of smoke behind (`back`) with sparks,
  and in her chest, behind the ribs, a warm light with the shape of an egg. Majestic and sad.
