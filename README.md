# Open Clash (`v3.3.0`)

An original 16-bit pixel-art **1v1 arcade fighting game** for iPhone and Android (Expo Go, React Native, Skia) powered by a deterministic 60 Hz **Rust fighting engine** (`rust/clash-engine`) compiled to pure JavaScript via `wasm2js`, with a built-in 4-channel chiptune tracker and procedural WAV SFX.

It is the sibling of **Open Realms**: its hero Rumbo is one of the fighters, and Root Village is one of the arenas.

| | |
|---|---|
| ![Title screen](docs/title.png) | ![Fighter selection](docs/select.png) |
| ![A match in Root Village](docs/fight.png) | ![Super move](docs/super.png) |
| ![A scene of the story](docs/story.png) | ![Nadir, the last boss](docs/nadir.png) |
| ![Umbra awakens](docs/awakening.png) | ![Vesper and Cora, both awakened](docs/awakened.png) |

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
| 12 | **ZAREK** | Silver Mane | Savage Brawler | Royal Claws | Lion's Leap | Fury of the Pride | W-5 Amber Observatory (a guest) |

Bosses have to be earned (Training always has them):

- **UMBRA**: beat Arcade once.
- **ORIEL**: beat her in chapter 7 of the story.
- **NADIR**: finish the story.

## Vibration

The phone tells you what happens to your fighter, and only to yours:

- **Touching**: the pad and the buttons answer at once, before the fighter moves.
- **Moving**: a tap with each step (quick fighters step faster), and others for jumps, landings and dashes. Pushing against a wall doesn't vibrate.
- **Blows you take**: stronger and longer the more they hurt. Punches are dry; specials and Supers roll.
- **Blows you land**: the same idea, always shorter.
- **Super, awakening, parry, guard, falls and K.O.** have their own pattern.

It can be switched off on the title screen; switching it on gives a strong buzz to test it. If an iPhone stays still, check *Settings → Sounds & Haptics → System Haptics*.

## Game Modes

- **Story**: *The Longest Night*, in ten chapters. The great clock has stopped and the night forgot to end. Every chapter is a fight with its own hero, with a scene before and another after, and it is saved when you win it. Won chapters can be played again. Against a boss, your spirit gauge is full at the start of every round, and the boss's is half full: awaken first.
- **Arcade**: five rivals in random order and then a boss (Umbra, and any of the three once he is unlocked), each in their own world, with the score adding up and an ending per fighter. Rivals get smarter on the way.
- **Versus CPU**: pick your fighter, rival and arena with 3 CPU difficulty levels.
- **Survival**: endless gauntlet carrying your HP forward with a 35% heal between victories.
- **Training**: infinite timer, auto-healing, a dummy that can stand, crouch, jump, guard or fight, and the move list in the pause menu.

## Combat System & Controls

- **Pad** (always in the same place): eight directions of the same size. Move, jump (`▲`), crouch (`▼`), double-tap to dash. The diagonals jump forwards or backwards, even if the side comes a moment after `▲`. **Hold away from the rival to block**; down-back blocks low attacks, standing blocks air attacks.
- **`A` (Light)**: fast jab that chains up to three times and cancels into everything. `▼`+`A` hits low.
- **`B` (Heavy)**: big damage, cancels into specials. `▼`+`B` sweeps the rival to the floor.
- **`◀`/`▶` + `B` up close**: **throw**, which beats blocking. Press `B` to escape one.
- **`X` (Special)** and **`▼`+`X` (Skill)**: two signature moves per fighter.
- **`Y`**: **parry** without a direction (no damage and more meter), **dash** with one.
- **`★ SUPER`**: with the bar full, a cinematic freeze-frame and your fighter's Super move.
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

Specials and Supers also look different while awakened, and the Super gets a new name. They hit the same way, with one difference: the Supers that rush (Kairo, Vesper, Umbra, Rumbo, Niva, Nadir and Zarek) go after the rival, however far it is.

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

Only in phase 2, `▼ + ★` is an **Ultra**, a second Super that reaches the rival wherever it is and takes around 40% of its health. It can be blocked.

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

Zarek goes one step further: in phase 2 he has another body, the one of a golden lion.

![The three forms of Zarek](docs/zarek.png)

![Jaws of the Deep, the Ultra of Cora](docs/ultra.png)

The phases are rows of `LEVELS` in `rust/clash-engine/src/power.rs`, and the Ultras live in `ultra.rs`.

## Architecture

- **Rust Engine** (`rust/clash-engine`): zero-dependency 60 Hz simulation (`types.rs`, `moves.rs`, `sim.rs`, `power.rs`, `ultra.rs`, `ai.rs`, `json.rs`, `lib.rs`, `tests.rs`) compiled to `wasm32-unknown-unknown` and converted to pure JS (`src/engine/generated/clashEngine.js`) using Binaryen's `wasm2js`.
- **TypeScript + Skia Client** (`src/`):
  - `src/game/sprites/`: procedural pixel art. Fighters are skeletons with poses and costumes, painted into 74 frames per fighter and look while the versus screen is up; effects and eleven arenas in parallax layers.
  - `src/game/render/`: camera, afterimages, hit effects, HUD, versus screen and Super cut-in.
  - `src/game/story.ts`: the chapters of the story and what everybody says in them.
  - `src/audio/`: 15 original 4-channel chiptune tracks + 32 synthesized combat SFX.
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
npm start             # Launch in Expo Go
```

After changing `rust/`, run `npm run engine:build` before `npm run verify`, and leave the generated file out of the PR.

GitHub Actions automatically runs **Motor Rust** on every PR and push to `main` (regenerating `clashEngine.js` on `main`), and **Expo Workflows** (`.eas/workflows/publish-update.yml`) automatically publishes OTA updates to the `main` branch via the Expo GitHub App.
