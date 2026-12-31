# Open Clash (`v9.0.0`)

An original 16-bit pixel-art **1v1 arcade fighting game** for iPhone and Android (Expo Go, React Native, Skia) powered by a deterministic 60 Hz **Rust fighting engine** (`rust/clash-engine`) compiled to pure JavaScript via `wasm2js`, with a built-in 4-channel chiptune tracker and procedural WAV SFX.

It is the sibling of **Open Realms**: its hero Rumbo is one of the fighters, and Root Village is one of the arenas.

| | |
|---|---|
| ![Title screen](docs/title.png) | ![Fighter selection](docs/select.png) |
| ![A match in Root Village](docs/fight.png) | ![Super move](docs/super.png) |
| ![A scene of the story](docs/story.png) | ![Nadir, the last boss](docs/nadir.png) |
| ![Umbra awakens](docs/awakening.png) | ![Vesper and Cora, both awakened](docs/awakened.png) |
| ![Running from Musgar](docs/titans.png) | ![Climbing Abisma](docs/titan-climb.png) |

## Roster & Worlds

| # | Fighter | Title | Style | Special (`X`) | Skill (`▼`+`X`) | Super (`★`) | Home World |
|---|---|---|---|---|---|---|---|
| 1 | **KAIRO** | Wind Monk | Rushdown | Gale Kick | Rising Gust | Tempest Cyclone | **W-1 Sky Pagoda** |
| 2 | **BRAM** | Forge Knight | Powerhouse | Magma Slam | Anvil Charge | Volcano Quake | **W-2 Molten Anvil** |
| 3 | **VESPER** | Neon Rogue | Zoner / Agile | Pulse Blade | Shade Step | Phantom Blitz | **W-3 Cyber Rooftop** |
| 4 | **CORA** | Tide Lancer | Long Reach | Wave Thrust | Spiral Tide | Tidal Surge | **W-4 Coral Harbor** |
| 5 | **SOLIS** | Sun Alchemist | Arcane Zoner | Solar Orb | Sun Pillar | Eclipse Nova | **W-5 Amber Observatory** |
| 6 | **UMBRA** *(Boss)* | Clockwork Boss | All-Rounder Boss | Gear Slash | Gravity Well | Void Rend | **W-6 Clockwork Sanctum** |
| 7 | **RUMBO** | Realm Explorer | Tricky All-Rounder | Boomerang | Drill Drop | Prism Rush | **W-7 Root Village** |
| 8 | **NIVA** | Frost Dancer | Agile Rushdown | Axel Cut | Ice Spires | Winter Waltz | **W-8 Frozen Carillon** |
| 9 | **TAMBO** | Thunder Drummer | Heavy Zoner | Boom Wave | Quake Step | Three Thunders | **W-9 Storm Festival** |
| 10 | **ORIEL** *(Boss)* | Mirror Queen | Trickster Boss | Mirror Shard | Looking Glass | Great Prism | **W-10 Mirror Palace** |
| 11 | **NADIR** *(Boss)* | The Last Night | Colossal Boss | Comet Fist | Falling Stars | Fall of Constellations | **W-11 Edge of Night** |
| 12 | **ZAREK** | Silver Mane | Savage Brawler | Royal Claws | Lion's Leap | Fury of the Pride | **W-12 Moonlit Savanna** |
| 13 | **MIRELA** | Ink Poet | Tricky Zoner | Ink Swallow | Wet Ink | Last Verse | **W-13 Paper Garden** |
| 14 | **BOLDO** | Forest Giant | Colossal Grappler | Old Embrace | Thorn Wall | The Forest Walks | **W-14 Elder Forest** |
| 15 | **ALBA** *(Boss)* | The Endless Day | Radiant Boss | First Light | Three Sunrises | Crown of Dawn | **W-15 Crown of Noon** |
| 16 | **REVES** *(Boss)* | The Other Side | Two-Faced Boss | The Other Half | Underfoot | Heads or Tails | **W-16 Overturned Lake** |
| 17 | **BRUMA** *(Boss)* | The Fog Shepherd | Patient Zoner Boss | Lost Lantern | Grey Flock | The Flock Comes Down | **W-17 Fog Moor** |
| 18 | **ASCUA** *(Boss)* | The Last Dragon | Colossal Boss | Ember Fangs | Nest Fire | The Mountain Wakes | **W-18 Dragon's Cradle** |

![Alba and Boldo at the Crown of Noon](docs/alba.png)

Bosses have to be earned (Training always has them):

- **UMBRA**: beat Arcade once.
- **ORIEL**: beat her in chapter 7 of the story.
- **NADIR**: finish *The Longest Night*.
- **ALBA**: finish *The Longest Day*.
- **BRUMA**: finish *The Flock of Fog*.
- **ASCUA**: finish *The Last Egg*.
- **REVES**: finish *The Other Side*.

## Vibration

The phone tells you what happens to your fighter, and only to yours:

- **Touching**: the pad and the buttons answer at once, before the fighter moves.
- **Moving**: a tap with each step (quick fighters step faster), and others for jumps, landings and dashes. Pushing against a wall doesn't vibrate.
- **Blows you take**: stronger and longer the more they hurt. Punches are dry; specials and Supers roll.
- **Blows you land**: the same idea, always shorter.
- **Super, awakening, parry, guard, falls and K.O.** have their own pattern.

It can be switched off on the title screen; switching it on gives a strong buzz to test it. If an iPhone stays still, check *Settings → Sounds & Haptics → System Haptics*.

## Game Modes

- **Story**: seven stories, 48 chapters.
  - *The Longest Night* (10): the great clock has stopped and the night forgot to end.
  - *The King Without a Pride* (5): Zarek wakes up alone and follows nine lions across the worlds.
  - *The Ink That Dreams* (5): somebody is writing warnings with the ink of Mirela, and one of them is on the back of Boldo.
  - *The Longest Day* (8): the dawn came back, and does not know how to leave. It opens when the first one is finished.
  - *The Flock of Fog* (6): a fog with bells in it goes from world to world, and whoever walks into it falls asleep.
  - *The Last Egg* (6): Bram finds a stone that stays warm on its own, and something inside it knocks. It opens when the first one is finished.
  - *The Other Side* (8): a lake has turned over, and everybody meets who they could have been. It opens when the first one is finished.

  Every chapter is a fight with its own hero, with a scene before and another after, and it is saved when you win it. Won chapters can be played again, and the end of a story leads to the next one. Against a boss, your spirit gauge is full at the start of every round, and the boss's is half full: awaken first. In the chapters marked *Inverse form* the rival fights the whole match in it, and your spirit gauge is full at the start of every round too.
- **Arcade**: five rivals in random order and then a boss (Umbra, and any of the seven once he is unlocked), each in their own world, with the score adding up and an ending per fighter. Rivals get smarter on the way.
- **Versus CPU**: pick your fighter, rival and arena with 3 CPU difficulty levels. When both are the same fighter, in any mode, an arrow says which one is yours and the rival is a shadow with a red edge.
- **Survival**: endless gauntlet carrying your HP forward with a 35% heal between victories.
- **Training**: infinite timer, auto-healing, a dummy that can stand, crouch, jump, guard or fight, and the move list in the pause menu.
- **World of the Titans**: no rival here, only something enormous that comes after you, and no giant to call (`G`). See below.

## World of the Titans

New in 8.0.0, from the wide button of the title screen. Five titans wait on a road, and each one opens when the one before has fallen. Any fighter you have can run, forged ones too.

| Titan | Who it is | Land |
|---|---|---|
| **MUSGAR** | The Hill That Woke Up | Valley of Footprints |
| **ABISMA** | The Tide That Walks | Drowned Causeway |
| **OSARIO** | What the Desert Kept | Glass Dunes |
| **FRAGUA** | The Mountain That Swallowed a Factory | Burning Stairs |
| **OCASO** | The Last Evening | Roof Of The Sky |

1. **Run.** It is behind you all the way, and it does not get tired. Jump (`A`, twice in the air), slide (`▼`), break walls (`B`), and dash through what you cannot avoid (`Y`). Its hands slam, sweep and come out of the ground, always with a mark before. A shot (`X`) or the Super (`★`) slows it down, and the orange sparks fill the bar for the awakening, the inverse form and the fusions.
2. **Climb.** At the end of the way a trap holds it, and you go up its body while its other hand looks for you. Break its three cores.
3. **Grow.** Only the last one: your fighter becomes as big as it is, and they settle it.

Each titan gives up to three stars: for beating it, for doing it without being caught, and for 80% of the sparks. A fallen titan can be run from **without an end**, faster and faster, and the farthest metre is kept. The CPU level of the title screen also counts here: hearts, how close it runs, and how long the marks last.

## Combat System & Controls

- **Pad** (always in the same place): eight directions of the same size. Move, jump (`▲`), crouch (`▼`), double-tap to dash. The diagonals jump forwards or backwards, even if the side comes a moment after `▲`. **Hold away from the rival to block**; down-back blocks low attacks, standing blocks air attacks.
- **`A` (Light)**: fast jab that chains up to three times and cancels into everything. `▼`+`A` hits low.
- **`B` (Heavy)**: big damage, cancels into specials. `▼`+`B` sweeps the rival to the floor.
- **`◀`/`▶` + `B` up close**: **throw**, which beats blocking. Press `B` to escape one.
- **`X` (Special)** and **`▼`+`X` (Skill)**: two signature moves per fighter.
- **`▼`+`X` in the air**: a third one, only from a jump.
- **`Y`**: **parry** without a direction (no damage and more meter), **dash** with one.
- **`★ SUPER`**: with the bar full, a cinematic freeze-frame and your fighter's Super move.
- **`G`**: with half of the Super bar, your fighter's **giant** (see below).
- Hitting a rival in the middle of an attack is a **counter**: more damage and more stun.

## Awakening (`Z`)

The thin bar under the Super meter is the **spirit gauge**. It fills by fighting, and fastest for whoever is taking the hits. With it full, `Z` transforms your fighter for **12 seconds**: +25% damage, +14% speed, a new look and an aura. The burst cannot be interrupted and shoves the rival away without hurting. What is left when a round ends carries over to the next one, and the CPU awakens too.

| Fighter | Form | Only while awakened |
|---|---|---|
| KAIRO | Storm Heart | Jumps a second time in the air |
| BRAM | White Steel | Half the damage of his heavy blows burns through a block (it never knocks out) |
| VESPER | Neon Overload | Pulse Blade throws two blades |
| CORA | High Tide | Every blow of the lance reaches 30% farther |
| SOLIS | High Noon | Solar Orb is much bigger and burns twice |
| UMBRA | Thirteenth Hour | Gets back 10% of the damage he deals as health |
| RUMBO | Prism Heart | Can have two boomerangs in the air |
| NIVA | First Snow | Ice Spires raises five spires |
| TAMBO | Storm Beat | His waves run over other shots |
| ORIEL | Silver Truth | Raises two mirrors at once |
| NADIR | Dying Sun | Nothing stops his heavy blows |
| ZAREK | Wild Blood | Runs much faster than anybody |
| MIRELA | Red Seal | Spills two traps of ink |
| BOLDO | Thick Bark | Every blow hurts him less |
| ALBA | Eternal Morning | The daylight heals her |
| REVES | Open Seam | Steps twice as far when he dashes |
| BRUMA | Thick Fog | Half of the shots fade before they touch her |
| ASCUA | Blood That Boils | Her fire burns whoever touches her |

Specials and Supers also look different while awakened, and the Super gets a new name. They hit the same way, with one difference: the Supers that rush (Kairo, Vesper, Umbra, Rumbo, Niva, Nadir, Zarek, Mirela, Reves and Ascua) go after the rival, however far it is.

| Fighter | Special | Skill | Super |
|---|---|---|---|
| KAIRO | A tornado and a lightning bolt | A twister that lifts him | Heaven Storm |
| BRAM | White-hot metal out of the ground | Turns into a comet | White Eruption |
| VESPER | Neon stars | Crossed neon cuts | Thousand Neon Cuts |
| CORA | A water serpent | Three rings of water | Leviathan |
| SOLIS | A sun with a ring | The whole noon falls down | Last Noon |
| UMBRA | A clock whose hands run | A hole in the night | End of Time |
| RUMBO | Three-armed prism boomerang | A drill of light | Rainbow Star |
| NIVA | A turning snowflake | Tall spires of ice | White Night Ballet |
| TAMBO | Rings of sound | The floor breaks open | Sky Drumline |
| ORIEL | A shard of stained glass | Two standing mirrors | Thousand Faces |
| NADIR | A fist with a comet's tail | A burning star | Last Star Standing |
| ZAREK | Two sets of claw marks | A lion's head of light | Silver Stampede |

![Leviathan, the Super of an awakened Cora](docs/leviathan.png)

### Phase 2

While awakened, the spirit gauge fills again, twice as fast. Press `Z` with it full and the fighter goes up to **phase 2** for another 12 seconds: +40% damage, +22% speed, the Super bar full, and a different fighter to look at, with other colors, a crest that floats behind them and lightning around. Their specials, skill and Super come back bigger and in the colors of the new form.

From phase 2 on, `▼ + ★` is an **Ultra**, a second Super that reaches the rival wherever it is and takes around 40% of its health. It can be blocked.

| Fighter | Phase 2 | Ultra | What it does |
|---|---|---|---|
| KAIRO | Living Hurricane | Hundred Gale Palms | Eight giant palms of wind, the last one from the sky |
| BRAM | Volcano Heart | Falling Anvils | Five burning anvils fall on the rival |
| VESPER | Zero Signal | City Blackout | The lights go out and seven cuts cross the screen |
| CORA | Abyss Queen | Jaws of the Deep | Jaws as big as a boat come out of the floor and bite six times |
| SOLIS | Second Sun | Rain of Suns | Six suns fall where the rival stands |
| UMBRA | Beyond Time | Hourglass Prison | Locks the rival in an hourglass until it breaks |
| RUMBO | Keeper of Realms | Every Door at Once | Goes through the rival from door to door |
| NIVA | Heart of Winter | Falling Glaciers | Six glaciers fall where the rival stands |
| TAMBO | Voice of Thunder | Inside the Drum | Two giant drums close on the rival, and lightning strikes between them |
| ORIEL | Broken Reflection | Endless Gallery | Shuts the rival in a gallery of mirrors that crack with every hit |
| NADIR | Starless Sky | The Day That Never Came | Hands made of night close on the rival, the last one from the sky |
| ZAREK | Golden Beast | The King Is Hungry | Lions of fire jump across the rival, and the biggest one bites |
| MIRELA | Ink Dragon | The Page Closes | Shuts the rival inside a page |
| BOLDO | Living Mountain | The Mountain Comes Down | A mountain falls where the rival stands |
| ALBA | Midday Queen | The Day Without End | Rays of light fall where the rival stands |
| REVES | Face Up | The World Turns Over | The floor turns over with the rival on it |
| BRUMA | Mother of Clouds | Everybody Is Asleep | Six clouds of fog fall where the rival stands |
| ASCUA | Queen of the Crater | It Rains Fire | Five rocks of fire fall where the rival stands |

Zarek goes one step further: in phase 2 he has another body, the one of a golden lion.

![The three forms of Zarek](docs/zarek.png)

![Jaws of the Deep, the Ultra of Cora](docs/ultra.png)

### Phase 3

Fill the gauge once more during phase 2 and press `Z`: the last form, hotter and with a crown over the head. It lasts 10 seconds: +52% damage, +28% speed, and a Super bar that fills on its own.

| Fighter | Phase 3 | Power in the air |
|---|---|---|
| KAIRO | Eye of the Storm | Falling Hawk |
| BRAM | Heart of the World | Meteor Hammer |
| VESPER | White Signal | Night Rain |
| CORA | Mother of Tides | Harpoon Dive |
| SOLIS | White Zenith | Falling Ember |
| UMBRA | Hour Zero | Broken Pendulum |
| RUMBO | The Open Realm | Compass Wheel |
| NIVA | Eternal Aurora | Winter Spiral |
| TAMBO | First Thunder | Sky Drum |
| ORIEL | Unbroken Mirror | Falling Glass |
| NADIR | Birth of a Star | Fallen Moon |
| ZAREK | Moon Lion | King's Pounce |
| MIRELA | Blank Page | Ink Drops |
| BOLDO | The First Forest | Landslide |
| ALBA | Light Without Shadow | First Ray |
| REVES | No Side at All | Coin Toss |
| BRUMA | The First Mist | Low Cloud |
| ASCUA | The First Flame | Broken Wing |

## Inverse Form (the turned `Z`)

The same gauge has another way out. With the thin bar full, the button with the `Z` turned around (*Inverse*) gives you a different body: the one that your fighter keeps on the other side. It lasts as long as an awakening and has the damage and the speed of its phase, and also:

- **Its own `X`, `▼`+`X` and `★`**, in place of the usual ones. The Super is much stronger from phase 2 on.
- **A perk of its own**, for as long as it lasts.
- **It hits a little harder and takes less**, because it has **no Ultra**.

Each time the thin bar fills again, the same button goes up one phase, and the other one [fuses both forms](#fusions). The CPU chooses one or the other too.

| Fighter | Inverse form | `X` | `▼`+`X` | `★` | Perk |
|---|---|---|---|---|---|
| KAIRO | Hollow Vulture | Carrion Dive | Stolen Breath | Famine Flight | Every blow feeds it |
| BRAM | Rust Bull | Cold Horns | Dead Forge | Field of Nails | Nothing stops its heavy blows |
| VESPER | Blind Colony | Bats of Static | Hanging Fang | Nobody Turned Off the Light | Jumps again in the air |
| CORA | Salt Scorpion | Drought Sting | Under the Dunes | The Sea That Left | Its wounds keep hurting |
| SOLIS | Eclipse Owl | Black Corona | Moths to the Dark | Midnight at Noon | Its health comes back slowly |
| UMBRA | The Wild Hour | Eight Hands | Between Two Seconds | Nest of Hours | Its Super bar fills faster |
| RUMBO | Lost Pangolin | Rolling Home | Wrong Door | No Way Out | Every blow hurts it less |
| NIVA | Cinder Swan | Song of Embers | Burning Lake | The Last Summer | Its heavy blows burn through blocks |
| TAMBO | Mute Colossus | Deaf Fists | Dead Silence | The Floor Hears It | Nothing stops its heavy blows |
| ORIEL | Obsidian Mantis | Black Glass Scythes | Cut Reflection | The Mirror Prays | Every blow reaches farther |
| NADIR | Stag of the First Day | Antlers of Stars | A Hungry Dawn | The Day That Eats | Its health comes back slowly |
| ZAREK | Laughing Hyena | Borrowed Laugh | At the Throat | The Pack Eats First | Hits harder when it is hurt |
| MIRELA | Paper Crane | Thousand Folds | Beak That Cuts | What Was Never Written | Jumps again in the air |
| BOLDO | Rot Bear | Cloud of Spores | Fallen Trunk | What the Forest Swallows | Its wounds keep hurting |
| ALBA | Wolf of the First Night | First Bite of Dark | Howl With No Moon | The Night Has Teeth | Runs faster than its prey |
| REVES | The Whole Beast | Both Hands at Once | Two Mouths | Heads and Tails | Hits harder when it is hurt |
| BRUMA | The Black Ram | Bell That Charges | Lights of the Bog | The Flock Turns Around | Every blow feeds it |
| ASCUA | Drowned Dragon | Tail of the Deep | Scalding Mist | The Flood of the First Age | Nothing stops its heavy blows |

Each move is one of a few styles (a leap, a charge, claws, a roar, a pull, a dive under the floor, a breath, small beasts, a tail) with the same numbers for everybody, and drawn by each one in its own way. They live in `rust/clash-engine/src/inverse.rs`.

## Fusions

New in 6.0.0. Inside a form, when the thin bar is full again, the button of the **other** form lights up as *Fusion*: press it and both forms become one, with a body of its own. The form you were in first **leads**, and the other one leaves its mark on it, so each fighter has two:

- **Turned `Z`, then `Z`**: the inverse form leads.
- **`Z`, then turned `Z`**: the awakening leads.

A fusion goes up a phase like any other form (it comes at phase 2, or at 3 if you were already at 2), lasts three seconds more, and takes a little less from every blow. It has:

- **The `X` and `▼`+`X` of the form that leads, each one with an echo**: a second power that comes from the other form. The power in the air brings the first echo too.
- **Its own `★`**, that neither form has: it falls from the sky, drags everything into a whirl, fires a volley, closes two walls or strikes as a giant.
- **The Ultra**, `▼ + ★`, always.
- **The perks of both forms.**
- **Its own `A` and `B`**, as every form does (see below).

With the bar full once more, either button takes it to phase 3.

### Inverse form first

| Fighter | Fusion | `X` | `▼`+`X` | `★` |
|---|---|---|---|---|
| KAIRO | Storm Vulture | Lightning on the Bones | Stolen Hurricane | A Sky Without Air |
| BRAM | Furnace Bull | Red-Hot Horns | Living Slag | Between Hammer and Anvil |
| VESPER | Neon Colony | Short Circuit | Fang of Light | The City Takes Flight |
| CORA | Reef Scorpion | High Tide Sting | Spring Under the Dunes | The Sea Comes Back |
| SOLIS | Corona Owl | Ring of Fire | Moths of the Sun | The Eye That Is the Sun |
| UMBRA | The Hour That Hunts | Twelve Hands | Planted Second | Feeding Time |
| RUMBO | Prism Pangolin | Rainbow Wheel | Door of Scales | Every Way Home |
| NIVA | Swan of Blue Fire | Burning Hail | Frozen Blaze | Winter Against Summer |
| TAMBO | Thunder Idol | Fist With Thunder | The Silence Breaks | The Mountain Plays the Drum |
| ORIEL | Silver Mantis | Scythe and Reflection | A Cut on Both Sides | A Thousand Scythes |
| NADIR | Stag of the Last Sun | Antlers in Flames | Dawn of Comets | The Sun Comes Down to Drink |
| ZAREK | Crowned Hyena | A Laugh With Claws | The King's Throat | The Whole Pack |
| MIRELA | Crane of Red Ink | Folded Seals | The Beak That Signs | Storm of Pages |
| BOLDO | Bear in Bloom | Spores in Bloom | A Trunk With Roots | Spring Is Hungry |
| ALBA | Wolf of the White Night | A Bite of Dawn | Howl at the Sun | The Night Swallows the Sun |
| REVES | Beast of Two Truths | Four Hands and One Blow | The Mouth Below | Both Sides Close |
| BRUMA | Ram of White Fog | A Bell in the Fog | Lights That Wait | The Moor Breathes |
| ASCUA | Dragon of the Boiling Sea | The Tail That Boils | Tide of Steam | The Crater Floods |

### Awakening first

| Fighter | Fusion | `X` | `▼`+`X` | `★` |
|---|---|---|---|---|
| KAIRO | Monk of Black Wings | Gale of Feathers | The Sky Sheds | The Monk Who Fell Upward |
| BRAM | Horned Smith | Molten Stampede | Nails and Horns | The Bull Inside the Bell |
| VESPER | Thief of Echoes | Blade That Comes Back | A Step With an Echo | Midnight Upside Down |
| CORA | Queen of Salt | Salt Harpoon | Crown of Stingers | The Claws of the Sea |
| SOLIS | Night Alchemist | Moon in Orbit | Noon Falls Down | Every Eclipse at Once |
| UMBRA | Clock With a Pulse | Runaway Gear | Web of Minutes | Time Bites Its Tail |
| RUMBO | Armored Explorer | Boomerang and Trap | Drill Between Worlds | Open Doors |
| NIVA | Dancer of Ash | Ring of Embers | The Thaw | Last Dance of the Swan |
| TAMBO | Stone Drummer | Stone Beat | Rockslide on the Beat | The Eye of the Drum |
| ORIEL | Queen of Black Glass | Black Splinters | A Mirror With Hunger | Between Two Mirrors |
| NADIR | Antlered Night | Fist of Constellations | Herd of Stars | The First Day and the Last |
| ZAREK | The Lion That Laughs | Claws of Two Kings | Leap of the Pack | The King Laughs Last |
| MIRELA | Poet of a Thousand Folds | A Letter That Comes Back | Rain of Cranes | The Verse That Folds the World |
| BOLDO | Giant of the Mushrooms | Embrace of Spores | The Bramble Walks | The Forest Closes |
| ALBA | Queen of Dusk | The Light That Hunts | A Sunset That Runs | The Moons She Never Saw |
| REVES | The Torn Mask | Half and Half | A Coin That Never Falls | The Lake Inside Out |
| BRUMA | Shepherd With Horns | Flock of Lanterns | Black Sheep | The Ram Counts You Too |
| ASCUA | Dragon of Rain and Fire | Fangs and Downpour | The Egg Under the Water | Storm Over the Nest |

## Giants (`G`)

New in 7.0.0. With **half of the Super bar**, `G` calls the giant of your fighter: a creature that fills the screen behind them and fights by their side for **10 seconds**. Nothing has to be awakened first, so it is the earliest of the great powers, and it goes with any form.

- **`G` again**: the giant strikes. Every few moments, as the light of the button says.
- **`▼` + `G`**: its **wrath**, the strongest blow it has, and it leaves.
- **It covers you**: it takes part of every blow that you take, throws aside, and has a life of its own (the small bar under your feet). It breaks when it runs out.
- **Answer**: with the giant of the rival out, yours costs only a **quarter** of the bar.
- **Duel**: when two giants stand and one strikes, they lock hands. Any button pushes: whoever presses faster shatters the other one, and hurts the fighter behind it (it never finishes a round).

A light blue edge is always yours, and a red one, of the rival. With two of the same fighter, the giant of the rival is red all over. The CPU calls them, answers and has duels too.

| Fighter | Giant | Blow | Wrath | Kind |
|---|---|---|---|---|
| KAIRO | Whale of the High Winds | Sweep | The Sky Falls In (crush) | Colossus |
| BRAM | The Anvil That Stood Up | Slam | Last Blow of the Shift (crush) | Colossus |
| VESPER | Chameleon of a Thousand Signs | Grasp | Every Sign Goes Out (rain) | Beast |
| CORA | Octopus of the Drowned Lighthouse | Sweep | Night of Shipwrecks (rain) | Shell |
| SOLIS | Giant of Boiling Glass | Breath | Noon in a Bottle (ray) | Shell |
| UMBRA | The Bell Tower That Walks | Cut | The Hour Nobody Rang (ray) | Colossus |
| RUMBO | The Inn on the Snail | Slam | No Vacancies (crush) | Shell |
| NIVA | Mammoth of the Frozen Bells | Sweep | Avalanche in C Major (rain) | Shell |
| TAMBO | Rhino of the First Storm | Slam | The Ground Claps (crush) | Colossus |
| ORIEL | Peacock of Mirrors | Breath | A Hundred Eyes of Light (ray) | Shell |
| NADIR | The Moth That Ate the Moon | Grasp | Crumbs of the Moon (rain) | Shell |
| ZAREK | Crocodile of the Moon River | Cut | The River Closes Its Mouth (crush) | Beast |
| MIRELA | Tiger of Seven Brushstrokes | Cut | The Inkwell Tips Over (rain) | Beast |
| BOLDO | The Tortoise With a Valley | Slam | The Valley Sits Down (crush) | Shell |
| ALBA | The Rooster That Wakes the Sun | Breath | First Crow of the World (ray) | Beast |
| REVES | The Puppet Without Strings | Grasp | The Theater Turns Around (ray) | Colossus |
| BRUMA | The Dog That Guards the Fog | Slam | The Moon Rains Lanterns (rain) | Beast |
| ASCUA | Mother of Ash | Breath | What the Mother Kept (ray) | Colossus |

- **Blows**: a *slam* falls on the rival, a *sweep* has to be jumped, a *cut* can be ducked, a *breath* burns three times and a *grasp* brings the rival from far away. All of them can be blocked.
- **Wraths**: *crush* (it falls on the rival), *rain* (all over the arena) and *ray* (from side to side).
- **Kinds**: a *shell* takes half of each blow, a *beast* strikes more often and a *colossus* hits the hardest.

The rules live in `rust/clash-engine/src/giant.rs`, and the art in `src/game/sprites/giants/`, a file for each.

## Blows of Each Form

`A` and `B` also change with the form, in one of seven ways:

- **Edge**: they reach farther.
- **Double**: every blow lands twice.
- **Quake**: they shake the floor and also hit behind.
- **Rising**: the heavy ones lift the rival.
- **Swift**: they come out sooner.
- **Hook**: the heavy ones pull the rival in.
- **Breaker**: slower and harder, and the heavy one has to be blocked standing.

A fusion throws the heavy ones of the form that leads and the light ones of the other.

| Fighter | Awakened | Inverse form |
|---|---|---|
| KAIRO | Swift | Hook |
| BRAM | Breaker | Quake |
| VESPER | Double | Swift |
| CORA | Edge | Hook |
| SOLIS | Edge | Breaker |
| UMBRA | Double | Hook |
| RUMBO | Rising | Quake |
| NIVA | Swift | Edge |
| TAMBO | Quake | Breaker |
| ORIEL | Double | Edge |
| NADIR | Quake | Rising |
| ZAREK | Rising | Double |
| MIRELA | Hook | Edge |
| BOLDO | Quake | Hook |
| ALBA | Edge | Swift |
| REVES | Hook | Double |
| BRUMA | Edge | Rising |
| ASCUA | Breaker | Edge |

The numbers of the fusions and of the blows live in `rust/clash-engine/src/fusion.rs`. The phases are rows of `LEVELS` in `rust/clash-engine/src/power.rs`, the Ultras live in `ultra.rs` and the powers in the air in `air.rs`.

## Forged Fighters

New in 9.0.0. In the **Workshop** (the gold button of the title, or the `+` before the faces when choosing a fighter) you put together a fighter out of three others, and see it move in any of its forms while you do. There are 5814 of them, and each one has a name of its own.

| Part | What it brings |
|---|---|
| **Head** | The Super, the Ultra, the Super of the inverse form and of the fusions, and what each form gives |
| **Body** | Health, speed, jump, throws, its weapon, and `A` and `B` in every form |
| **Element** | `X`, `▼`+`X`, the power in the air, those of the inverse form, the echoes of the fusions, the giant, the hands and the aura |

- Twelve can be kept, and they go with the save and its copy in the cloud.
- They fight in Arcade, Versus (also as the rival), Survival and Training, and run from the titans. The stories keep their own heroes.
- A boss can be used as a part once it can be played.
- When what a head gives was meant for one of its own powers (two blades, a bigger sun), that gift goes with the element, and the head brings another one.
- Each part hits a bit more or less so that no mix wins too much, and the eighth blow of a combo always knocks down.

The rules are in `rust/clash-engine/src/mix.rs`.

## Saved Progress

The phone keeps the progress twice, so a damaged copy costs nothing, and a save is always joined with what was already there: it never goes back.

From the first win there is also a copy in the cloud (Supabase), with no account and no personal data: chapters, bosses, records and wins. Its **code** is under *Cloud* on the title screen; writing it on another phone joins both games. Without a connection everything works the same, and it is sent later. The game carries only the publishable key, the table is out of reach of the API, and the two functions that are not (`supabase/migrations`) only touch the copy whose code you already know, stored as a hash.

## Architecture

- **Rust Engine** (`rust/clash-engine`): zero-dependency 60 Hz simulation (`types.rs`, `moves.rs`, `sim.rs`, `power.rs`, `ultra.rs`, `inverse.rs`, `fusion.rs`, `giant.rs`, `air.rs`, `ai.rs`, `json.rs`, `lib.rs`, `tests.rs`) compiled to `wasm32-unknown-unknown` and converted to pure JS (`src/engine/generated/clashEngine.js`) using Binaryen's `wasm2js`.
- **TypeScript + Skia Client** (`src/`):
  - `src/game/sprites/`: procedural pixel art. Fighters are skeletons with poses and costumes, painted into 78 frames per fighter and look while the versus screen is up, and as many again for the body of the inverse form; the two fusions are painted while the match goes on; giants are puppets, whose pieces are painted once and moved every frame; effects and eighteen arenas in parallax layers.
  - `src/game/render/`: camera, afterimages, hit effects, HUD, versus screen and Super cut-in.
  - `src/game/story.ts`, `storyDay.ts`, `stories/`: the chapters of the stories and what everybody says in them.
  - `src/game/titans/`: the World of the Titans, a game of its own (TypeScript, without the Rust engine): the race, the climb and the duel, the five titans and their lands.
  - `src/storage/`: the save on the phone and its copy in the cloud.
  - `src/audio/`: 25 original 4-channel chiptune tracks + 44 synthesized SFX.
  - `src/i18n/`: full **English / Español** support; the first start follows the phone's language.

## Development & CI

```bash
npm install
npm run rust:test     # Rust unit tests
npm run engine:build  # Compile Rust -> wasm32 -> src/engine/generated/clashEngine.js
npm run icons:build   # Regenerate pixel-art app icons in assets/
npm run typecheck     # TypeScript strict typecheck
npm run verify        # End-to-end engine, sprite, audio, asset & i18n checks
npm run preview       # Play CPU matches in Node and save screenshots to preview-out/
npm run preview -- moves out 0 0 11   # Every power of a fighter (Kairo, in the first world) at a phase: 0 to 3, 11 to 13 for the inverse form, or 22, 23, 32, 33 for the fusions
npm run preview -- giants out 3 1 3   # The giant of a fighter (Cora against Bram, in her harbor): call, blow, wrath and duel
npm run preview -- titans out musgar 0 run   # A race from a titan (or climb, duel, intro) with a fighter, by index
npx tsx scripts/titan-bot.ts          # Bots run from every titan: who wins, and how close it was
npx tsx scripts/preview/roster.ts out.png 2 4 idle0,face kairo   # Contact sheets of fighters, effects and worlds
npm start             # Launch in Expo Go
```

After changing `rust/`, run `npm run engine:build` before `npm run verify`, and leave the generated file out of the PR.

GitHub Actions automatically runs **Motor Rust** on every PR and push to `main` (regenerating `clashEngine.js` on `main`), and **Expo Workflows** (`.eas/workflows/publish-update.yml`) automatically publishes OTA updates to the `main` branch via the Expo GitHub App.
