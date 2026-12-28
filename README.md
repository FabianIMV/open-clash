# Open Clash (`v1.0.0`)

An original 16-bit pixel-art **1v1 arcade fighting game** for iPhone and Android (Expo Go, React Native, Skia) powered by a deterministic 60 Hz **Rust fighting engine** (`rust/clash-engine`) compiled to pure JavaScript via `wasm2js`, with a built-in 4-channel chiptune tracker and procedural WAV SFX.

## Roster & Worlds

| # | Fighter | Title | Style | Special (`X`) | Super (`★` 100%) | Home World |
|---|---|---|---|---|---|---|
| 1 | **KAIRO** | Wind Monk | Rushdown | Gale Kick | Tempest Cyclone | **W-1 Sky Pagoda** |
| 2 | **BRAM** | Forge Knight | Powerhouse | Magma Slam | Volcano Quake | **W-2 Molten Anvil** |
| 3 | **VESPER** | Neon Rogue | Zoner / Agile | Pulse Blade *(proj.)* | Phantom Blitz | **W-3 Cyber Rooftop** |
| 4 | **CORA** | Tide Lancer | Long Reach | Wave Thrust | Tidal Surge *(proj.)* | **W-4 Coral Harbor** |
| 5 | **SOLIS** | Sun Alchemist | Arcane Zoner | Solar Orb *(proj.)* | Eclipse Nova *(proj.)* | **W-5 Amber Observatory** |
| 6 | **UMBRA** *(Boss)* | Clockwork Boss | All-Rounder Boss | Gear Slash *(proj.)* | Void Rend | **W-6 Clockwork Sanctum** |

*Beat **Arcade** mode once to permanently unlock **UMBRA** as a playable fighter!*

## Game Modes

- **Arcade**: 6-stage ladder across all 6 worlds culminating in the boss battle against Umbra.
- **Versus CPU**: Pick your fighter, opponent, and arena with 3 CPU difficulty levels.
- **Survival**: Endless gauntlet carrying your HP forward with a 35% heal between victories.
- **Training**: Infinite timer, auto-healing dummy, and regenerating Super meter for practicing combos and parries.

## Combat System & Controls

- **D-Pad**: Move, jump (`▲`), crouch (`▼`), or **hold away from the opponent to block**.
- **`A` (Light)**: Fast jab that cancels on hit into Heavy, Special, or Super.
- **`B` (Heavy)**: High-damage strike that cancels on hit into Special or Super.
- **`X` (Special)**: Fighter signature attack or projectile.
- **`Y` (Parry / Dash)**:
  - **Neutral `Y`**: 10-frame **Perfect Parry** — negates incoming damage and awards `+22%` Super meter.
  - **Left/Right + `Y`**: Quick **Dash** with 8 frames of invulnerability.
- **`★ SUPER`**: Lights up at `100%` meter — triggers a cinematic freeze-frame and unleashes your fighter's Super move.

## Architecture

- **Rust Engine** (`rust/clash-engine`): Zero-dependency 60 Hz simulation (`types.rs`, `sim.rs`, `json.rs`, `lib.rs`, `tests.rs`) compiled to `wasm32-unknown-unknown` and converted to pure JS (`src/engine/generated/clashEngine.js`) using Binaryen's `wasm2js`.
- **TypeScript + Skia Client** (`src/`):
  - `src/game/sprites/`: Procedural 16-bit pixel-art fighter atlas (6 fighters × 14 mirrored poses + portraits) and 6 parallax stage backdrops.
  - `src/game/render/renderer.ts`: Skia GPU renderer with `FilterMode.Nearest` crisp pixels, screen shake, hitstop flashes, Super freeze spotlight, and arcade HUD.
  - `src/audio/`: 9 original 4-channel chiptune tracks + 22 synthesized 8-bit/16-bit combat SFX.
  - `src/i18n/`: Full bilingual **English / Español** support.

## Development & CI

```bash
npm install
npm run rust:test     # Rust unit tests
npm run engine:build  # Compile Rust -> wasm32 -> src/engine/generated/clashEngine.js
npm run icons:build   # Regenerate pixel-art app icons in assets/
npm run typecheck     # TypeScript strict typecheck
npm run verify        # End-to-end engine, sprite, audio, asset & i18n checks
npm start             # Launch in Expo Go
```

GitHub Actions automatically runs **Motor Rust** on every PR and push to `main` (regenerating `clashEngine.js` on `main`), and **Expo Workflows** (`.eas/workflows/publish-update.yml`) automatically publishes OTA updates to the `main` branch via the Expo GitHub App.
