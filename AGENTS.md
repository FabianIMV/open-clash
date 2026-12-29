# Guide for AI Agents — Open Clash

How to work on `open-clash` smoothly with GitHub Actions building, testing, and publishing OTA updates to Expo Go.

## Golden Rules

1. **Work on a branch and open a PR against `main`.** Do not commit directly to `main` after the initial release.
2. **Never hand-edit `src/engine/generated/clashEngine.js` in PRs.** GitHub Actions (`Motor Rust`) rebuilds it from `rust/clash-engine` and auto-commits it on `main`.
3. **Bump the Rust engine version whenever you edit `rust/clash-engine`** (`VERSION` in `rust/clash-engine/src/lib.rs`, `version` in `rust/clash-engine/Cargo.toml`, and the header in `README.md`).
4. **Zero runtime dependencies in `rust/clash-engine`.** Everything must compile cleanly to `wasm32-unknown-unknown` and translate cleanly via `wasm2js`.
5. **Keep all fighters, worlds, sprites, and music 100% original.**
6. **English for game strings, comments, and commits**, with full Spanish translations in `src/i18n/index.ts`. `npm run verify` checks that every text in the menus, HUD, engine and rosters has a Spanish translation.
7. **Do not break saved progress** in `src/storage/saveStorage.ts` (`open_clash_progress_v1`, `open_clash_settings_v1`).

## Code Map

| Path | Responsibility |
|---|---|
| `rust/clash-engine/src/types.rs` | Fighters, stats, stages, projectiles, sparks, input bitflags |
| `rust/clash-engine/src/moves.rs` | Frame data of every move |
| `rust/clash-engine/src/sim.rs` | 60 Hz fighting loop: physics, pushbox, hits, cancels, guard, throws, parry, dash, supers, projectiles |
| `rust/clash-engine/src/power.rs` | Awakening: spirit gauge, the transformation and what each fighter gains. Two phases, rows of `LEVELS`: the gauge fills during the one before and the same button goes up. After touching it run `cargo test --release balance -- --ignored --nocapture` (win rate of every fighter) and `an_awakened_fighter_has_no_endless_combo` |
| `rust/clash-engine/src/ultra.rs` | The second Super, only for phase 2 (`ULTRA_POWER`): a rush, a rain or a trap per fighter, its numbers and its damage. The client repeats the timing of the rushes in `RUSH` of `ultraMoves.ts` and the phase in `ULTRA_PHASE` of `types.ts`: change both |
| `rust/clash-engine/src/ai.rs` | CPU player and training dummies |
| `rust/clash-engine/src/json.rs` | Compact JSON snapshot serialization |
| `rust/clash-engine/src/lib.rs` | `ce_*` WASM/FFI exports & `VERSION` |
| `rust/clash-engine/src/tests.rs` | Rust engine unit tests |
| `src/engine/jsEngine.ts` | JS wrapper over `src/engine/generated/clashEngine.js` |
| `src/game/types.ts` | Fighter/stage metadata, audio IDs, `MatchView`, save types |
| `src/game/story.ts`, `src/ui/StoryScreen.tsx` | The story: chapters, scenes and who unlocks each boss (`isUnlocked`), and the screens that show them. `storyChapter` in the save is how many chapters are won: never reorder them, new ones go at the end |
| `src/game/sprites/rig.ts`, `poses.ts`, `costumes.ts`, `heads.ts` | Fighter skeleton, its poses, and what each fighter wears |
| `src/game/sprites/fightersArt.ts` | Sprite sheets, portraits, and which frame each action shows (`frameOf`) |
| `src/game/sprites/fxArt.ts`, `stageArt.ts` | Effects atlas and the 11 arenas |
| `src/game/sprites/awakening.ts`, `src/game/render/awakening.ts` | Colors and aura of each awakened fighter (the normal sheet with its colors swapped, `AwakenJob`), and how the transformation is drawn |
| `src/game/sprites/awakenedFx.ts`, `src/game/render/awakenedMoves.ts` | Art of the awakened specials and Supers (one small sheet per fighter), and when each one is drawn. Only scenery: hitboxes and timing live in the engine |
| `src/game/sprites/phaseTwo.ts`, `src/game/render/ultraMoves.ts` | Phase 2: the crest, the Ultra and the tones that recolor the effects of phase 1 (`AwakenedFxJob` paints one sheet per phase), and how the Ultras are drawn. The colors of the clothes and the aura are in `HIGHER` of `awakening.ts`. Fighters in `TRANSFORMS` of `costumes.ts` (Zarek) get another body in phase 2: `phaseJob` paints them a whole sheet instead of swapping colors |
| `src/game/render/assets.ts` | Paints and caches images a few ms per frame (`prepare`) |
| `src/game/screen.ts` | The screen, always landscape: the only place where the window size and its margins are read |
| `src/game/rumble.ts` | What the phone vibrates in a match, from the player's side: steps, blows landed and taken, powers. Pure and frame by frame; `GameView` plays the taps |
| `src/game/render/scene.ts` | Camera, zoom, trails and combo counters, updated once per engine step |
| `src/game/render/renderer.ts` | Skia match renderer, HUD & versus screen |
| `src/audio/` | 4-channel chiptune tracker (`songs.ts`, `chiptune.ts`) + WAV SFX (`wavSynth.ts`) |
| `src/controls/FightTouchControls.tsx`, `stick.ts` | Landscape multi-touch arcade controls, and which of the 8 directions the thumb asks for |
| `src/ui/` & `src/GameView.tsx` | Title, Character/World select, Story/Arcade/Versus/Survival/Training loop |
| `scripts/verify-clash.ts` | Full verification suite (`npm run verify`) |
| `scripts/preview/` | Renders CPU matches to PNG in Node (`npm run preview`): look at them after touching art or rendering |
| `scripts/build-icons.ts` | Procedural pixel-art app icon generator (`npm run icons:build`) |

## Verification Commands

```bash
npm run rust:test
npm run engine:build
npm run typecheck
npm run verify
```
