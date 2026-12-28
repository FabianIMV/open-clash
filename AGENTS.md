# Guide for AI Agents — Open Clash

How to work on `open-clash` smoothly with GitHub Actions building, testing, and publishing OTA updates to Expo Go.

## Golden Rules

1. **Work on a branch and open a PR against `main`.** Do not commit directly to `main` after the initial release.
2. **Never hand-edit `src/engine/generated/clashEngine.js` in PRs.** GitHub Actions (`Motor Rust`) rebuilds it from `rust/clash-engine` and auto-commits it on `main`.
3. **Bump the Rust engine version whenever you edit `rust/clash-engine`** (`VERSION` in `rust/clash-engine/src/lib.rs`, `version` in `rust/clash-engine/Cargo.toml`, and the header in `README.md`).
4. **Zero runtime dependencies in `rust/clash-engine`.** Everything must compile cleanly to `wasm32-unknown-unknown` and translate cleanly via `wasm2js`.
5. **Keep all fighters, worlds, sprites, and music 100% original.**
6. **English for game strings, comments, and commits**, with full Spanish translations in `src/i18n/index.ts`. `npm run verify` checks that every fighter and stage string has a Spanish translation.
7. **Do not break saved progress** in `src/storage/saveStorage.ts` (`open_clash_progress_v1`, `open_clash_settings_v1`).

## Code Map

| Path | Responsibility |
|---|---|
| `rust/clash-engine/src/types.rs` | Fighters, stats, stages, projectiles, sparks, input bitflags |
| `rust/clash-engine/src/sim.rs` | 60 Hz fighting loop: physics, pushbox, hitboxes, cancels, guard, parry, dash, supers, AI |
| `rust/clash-engine/src/json.rs` | Compact JSON snapshot serialization |
| `rust/clash-engine/src/lib.rs` | `ce_*` WASM/FFI exports & `VERSION` |
| `rust/clash-engine/src/tests.rs` | Rust engine unit tests |
| `src/engine/jsEngine.ts` | JS wrapper over `src/engine/generated/clashEngine.js` |
| `src/game/types.ts` | Fighter/stage metadata, audio IDs, `MatchView`, save types |
| `src/game/sprites/fightersArt.ts` | 6 fighters × 14 poses + portraits + 6 parallax backdrops |
| `src/game/render/renderer.ts` | Skia GPU match renderer & HUD |
| `src/audio/` | 4-channel chiptune tracker (`songs.ts`, `chiptune.ts`) + WAV SFX (`wavSynth.ts`) |
| `src/controls/FightTouchControls.tsx` | Landscape multi-touch arcade controls |
| `src/ui/` & `src/GameView.tsx` | Title, Character/World select, Arcade/Versus/Survival/Training loop |
| `scripts/verify-clash.ts` | Full verification suite (`npm run verify`) |
| `scripts/build-icons.ts` | Procedural pixel-art app icon generator (`npm run icons:build`) |

## Verification Commands

```bash
npm run rust:test
npm run engine:build
npm run typecheck
npm run verify
```
