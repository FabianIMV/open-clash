# Guide for AI Agents — Open Clash

How to work on `open-clash` smoothly with GitHub Actions building, testing, and publishing OTA updates to Expo Go.

## Golden Rules

1. **Work on a branch and open a PR against `main`.** Do not commit directly to `main` after the initial release.
2. **Never hand-edit `src/engine/generated/clashEngine.js` in PRs.** GitHub Actions (`Motor Rust`) rebuilds it from `rust/clash-engine` and auto-commits it on `main`.
3. **Bump the Rust engine version whenever you edit `rust/clash-engine`** (`VERSION` in `rust/clash-engine/src/lib.rs`, `version` in `rust/clash-engine/Cargo.toml`, and the header in `README.md`).
4. **Zero runtime dependencies in `rust/clash-engine`.** Everything must compile cleanly to `wasm32-unknown-unknown` and translate cleanly via `wasm2js`.
5. **Keep all fighters, worlds, sprites, and music 100% original.**
6. **English for game strings, comments, and commits**, with full Spanish translations in `src/i18n/` (neutral Spanish, `tú`). `npm run verify` checks that every text in the menus, HUD, engine and rosters has a Spanish translation.
7. **Do not break saved progress** in `src/storage/saveStorage.ts` (`open_clash_progress_v1`, `open_clash_settings_v1`). New fields go in `readProgress` and `mergeProgress` of `src/game/progress.ts`, and can only grow: numbers, flags, or one level of groups of them. That is also all that the cloud accepts.
8. **The cloud is live.** Published phones talk to the functions in `supabase/migrations`: add a new migration instead of editing one, never break the arguments of the old functions, and never put any key but the publishable one in the app.

## Code Map

| Path | Responsibility |
|---|---|
| `rust/clash-engine/src/types.rs` | Fighters, stats, stages, projectiles, sparks, input bitflags |
| `rust/clash-engine/src/moves.rs` | Frame data of every move |
| `rust/clash-engine/src/sim.rs` | 60 Hz fighting loop: physics, pushbox, hits, cancels, guard, throws, parry, dash, supers, projectiles |
| `rust/clash-engine/src/power.rs` | Awakening: spirit gauge, the transformation and what each fighter gains. Three phases, rows of `LEVELS`: the gauge fills during the one before and the same button goes up. After touching it run `cargo test --release balance -- --ignored --nocapture` (win rate of every fighter) and `an_awakened_fighter_has_no_endless_combo` |
| `rust/clash-engine/src/ultra.rs` | The second Super, from phase 2 on (`ULTRA_POWER`): a rush, a rain or a trap per fighter, its numbers and its damage. The client repeats the timing of the rushes in `RUSH` of `ultraMoves.ts` and the phase in `ULTRA_PHASE` of `types.ts`: change both |
| `rust/clash-engine/src/inverse.rs` | Inverse forms: which style of move is the `X`, the `▼`+`X` and the Super of each fighter (`ferals`, `feral_super`), their numbers, and the perk (`perk_of`). The client repeats the styles in `INVERSE_MOVES`, `FERALS`, `BURROW` and `HUNT` of `types.ts`: change both, `npm run verify` compares them. `make_wild` in `sim.rs` keeps the rival of a chapter in it for the whole match |
| `rust/clash-engine/src/fusion.rs` | The two fusions of each fighter (`fusions`: the echoes of `X` and `▼`+`X`, and the Super), what the awakening gives to the first one (`gift_of`), how much each one hits (`weight_of`), and how the ordinary blows are in every form (`touches`, `Touch`). The client repeats the styles and the blows in `src/game/fusions.ts`, and the falls in `COMET` of `types.ts`: change both, `npm run verify` compares them. After touching it run `balance` and `cargo test --release fusions_side -- --ignored --nocapture` (win rate of each fusion) |
| `rust/clash-engine/src/mix.rs` | Forged fighters: a head, a body and a core (the element) of three fighters. `Fighter.kind` is the body; anything that belongs to the head asks for `f.head`, and to a power or the giant, for `f.core` (`Fighter::part` says which part an action is of). `WEIGHT` evens them out. The client repeats the split in `partOf` of `src/game/mix.ts`, and the gifts that go with the core in `MOVE_GIFTS`: change both. After touching a move, a perk or this, run `cargo test --release forged -- --ignored --nocapture` (win rate of all the mixes, and their longest combo; about three minutes) |
| `rust/clash-engine/src/giant.rs`, `giant_tests.rs` | The giants: the blow, the wrath and the kind of each one (`giant_of`), what they cost, their life, and the duel. The client repeats the styles, the costs and the frames of the duel in `src/game/giants.ts`: change both, `npm run verify` compares the styles. After touching it run `balance`, `cargo test --release giants_side -- --ignored --nocapture` (how much whoever uses them wins) and `a_giant_gives_no_endless_combo` |
| `rust/clash-engine/src/air.rs` | The power in the air of each fighter (`▼`+`X` from a jump) |
| `rust/clash-engine/src/ai.rs` | CPU player and training dummies |
| `rust/clash-engine/src/json.rs` | Compact JSON snapshot serialization |
| `rust/clash-engine/src/lib.rs` | `ce_*` WASM/FFI exports & `VERSION` |
| `rust/clash-engine/src/tests.rs` | Rust engine unit tests |
| `src/engine/jsEngine.ts` | JS wrapper over `src/engine/generated/clashEngine.js` |
| `src/game/types.ts` | Fighter/stage metadata, audio IDs, `MatchView`, save types |
| `src/game/story.ts`, `storyDay.ts`, `stories/`, `src/ui/StoryScreen.tsx` | The seven stories (`ARCS`): chapters, scenes and who unlocks each boss (`isUnlocked`), and the screens that show them. New stories have a file of their own in `stories/`, and another one in `src/i18n/`. `wild: true` in a chapter: the rival fights it all in its inverse form. The save keeps how many chapters of each are won (`storyChapter` for the first, `arcs` for the others): never reorder them, new ones go at the end |
| `src/game/fusions.ts`, `src/i18n/fusions.ts` | The fusions: names, styles, perks, and what the blows of each form do, for the menus and `verify` |
| `src/game/mix.ts`, `src/ui/ForgeScreen.tsx`, `src/i18n/forge.ts` | Forged fighters in the client. Their id is `head_body_power` and their index starts at `MIX_BASE`: use `fighterAt(index)` and `metaOf(id)`, not `FIGHTERS[...]`, for whoever a player can pick. `AnyId` is any fighter and `FighterId` one of the 18; what is drawn or named by fighter takes one piece of it (`pieceOf`, `acting`, `partsOf`), so the compiler points at what is missing. The shelf (`shelfOf`, `putOnShelf`) is the group `forge` of the save: a number for each place, that only grows |
| `src/game/progress.ts`, `src/storage/` | What a save holds and how two are joined; the save on the phone with its spare copy; the copy in the cloud (`cloudSave.ts`, `useCloud.ts`) |
| `supabase/migrations/` | The server side of the cloud copy: one table that the API cannot reach and two functions |
| `src/ui/Crash.tsx` | What is shown if a screen breaks. A frame that breaks goes back to the title first (`tick` in `GameView`) |
| `src/game/sprites/rig.ts`, `poses.ts`, `costumes.ts`, `heads.ts` | Fighter skeleton, its poses, and what each fighter wears |
| `src/game/sprites/art.ts`, `kit.ts` | What a fighter with a file of its own has to bring (`BodyArt`, `InverseArt`, `FusionArt`, `BossArt`, `FxArt`), and the colors and brushes to paint it. Those files import values only from here, `rig.ts` and `pixels.ts`: anything else makes an import cycle |
| `src/game/sprites/inverse/` | The inverse forms, a file for each: body, head, colors, poses and its five effects. `base.ts` has the poses that go with each style of move |
| `src/game/sprites/fusion/` | The fusions, a file for each fighter with both: what is added to the body of the form that commands, colors, poses and six drawings. Its `README.md` has the shape that each drawing needs and what each fusion is. Their sheets are painted during the match (`RigPainter.work`, `FusionFxJob`), so a frame cannot cost much more than one of its lead |
| `src/game/sprites/giants/`, `src/game/render/giants.ts` | The giants, a file for each: a puppet of pieces painted once in the versus screen (`GiantJob`), and how every one is moved. Its `README.md` has the pieces and their limits, `scripts/giant-check.ts` checks them. Look at them with `npm run preview -- giants out 3 1 3` (fighter, rival, arena; `ROWS=03` only the call and the duel, `SMALL=1` a small phone, `ES=1` in Spanish) |
| `src/game/sprites/bosses/`, `remade/` | Fighters painted in one file: the bosses of 5.0.0 with everything they have, and the older ones whose body was painted again (`costumes.ts` and `heads.ts` have only the rest) |
| `src/game/sprites/fightersArt.ts` | Sprite sheets, portraits, and which frame each action shows (`frameOf`) |
| `src/game/sprites/fxArt.ts`, `stageArt.ts`, `stageArtDay.ts`, `stages/`, `stageKit.ts` | Effects atlas, the 18 arenas (the last three, a file each in `stages/`) and the brushes they share |
| `src/game/sprites/awakening.ts`, `src/game/render/awakening.ts` | Colors and aura of each awakened fighter (the normal sheet with its colors swapped, `AwakenJob`), and how the transformation is drawn |
| `src/game/sprites/awakenedFx.ts`, `src/game/render/awakenedMoves.ts` | Art of the awakened specials and Supers (one small sheet per fighter), and when each one is drawn. Only scenery: hitboxes and timing live in the engine |
| `src/game/sprites/phaseTwo.ts`, `src/game/render/ultraMoves.ts` | Phase 2, and the colors of phase 3 (`HIGHEST` and `RecolorJob`): the crest, the Ultra and the tones that recolor the effects of phase 1 (`AwakenedFxJob` paints one sheet per phase), and how the Ultras are drawn. The colors of the clothes and the aura are in `HIGHER` of `awakening.ts`. Fighters in `TRANSFORMS` of `costumes.ts` (Zarek) get another body in phase 2: `phaseJob` paints them a whole sheet instead of swapping colors |
| `src/game/render/inverseMoves.ts` | How the moves of the inverse forms are drawn: one way for each style, with the effects and colors of each fighter |
| `src/game/render/fusionMoves.ts` | How the fusions are drawn: their echoes, their five Supers, and the marks of the ordinary blows of each form |
| `src/game/render/bosses/` | What only Reves, Bruma and Ascua draw: their shots, what goes around their moves, and what drifts in their arenas |
| `src/game/render/assets.ts` | Paints and caches images a few ms per frame (`prepare`). A form is 0 (usual), 1 to 3 (phases), `INVERSE_FORM`, or a fusion (`INVERSE_FIRST`, `AWAKE_FIRST`): `formOf` in `types.ts` says which one a fighter is in |
| `src/game/screen.ts` | The screen, always landscape: the only place where the window size and its margins are read |
| `src/game/rumble.ts` | What the phone vibrates in a match, from the player's side: steps, blows landed and taken, powers. Pure and frame by frame; `GameView` plays the taps |
| `src/game/render/twins.ts` | Two of the same fighter in a match: the arrow over the player's head and the red edge of the rival. Look at them with `npm run preview -- twins out 6 6 1` (fighter, arena, and 1 if the rival comes in its inverse form) |
| `src/game/render/scene.ts` | Camera, zoom, trails and combo counters, updated once per engine step |
| `src/game/render/renderer.ts` | Skia match renderer, HUD & versus screen |
| `src/game/titans/` | The World of the Titans: a mode of its own that never touches the Rust engine. `run.ts` is the simulation (race, titan, attacks, hearts), with `climb.ts` and `duel.ts`; `routes.ts` has the ways, written with letters piece by piece; `realms.ts` the five titans; `record.ts` what is kept. After touching any of them run `npx tsx scripts/titan-bot.ts`: every titan has to fall at the three levels, and never to who only runs |
| `src/game/titans/art/` | The titans and their lands, a file for each one; its `README.md` has the shape that each drawing needs |
| `src/game/titans/draw/`, `src/TitanView.tsx` | How it is drawn (`drawRace`, `drawIntro`), and the screen with its own canvas and loop. Look at it with `npm run preview -- titans out musgar 0 run` (or `climb`, `duel`, `intro`) |
| `src/ui/TitanMap.tsx`, `TitanOverlays.tsx`, `src/controls/RunControls.tsx`, `src/i18n/titans.ts` | The map, the panels, the buttons and the Spanish of that world |
| `src/audio/` | 4-channel chiptune tracker (`songs.ts`, `chiptune.ts`), the tools to write songs with (`compose.ts`), the songs that have a file of their own (`beyond/`), and WAV SFX (`wavSynth.ts`) |
| `src/i18n/` | Spanish of every text (`index.ts`), split in files: `day.ts`, one for each story (`bruma.ts`, `ascua.ts`, `reves.ts`), the names of 5.0.0 (`inverse.ts`), of the fusions (`fusions.ts`) and of the giants (`giants.ts`) and the menus (`screens.ts`) |
| `src/controls/FightTouchControls.tsx`, `stick.ts` | Landscape multi-touch arcade controls, and which of the 8 directions the thumb asks for |
| `src/ui/` & `src/GameView.tsx` | Title, Character/World select, Story/Arcade/Versus/Survival/Training loop |
| `scripts/verify-clash.ts`, `verify-forge.ts` | Full verification suite (`npm run verify`), and its part about the forged fighters |
| `scripts/preview/` | Renders CPU matches to PNG in Node (`npm run preview`), or every power of a fighter, by index: `npm run preview -- moves out 11 14 3` is Zarek at the Crown of Noon in phase 3 (0 not awakened, 1 to 3 the phases, 11 to 13 the inverse form at each one, 22 and 23 the fusion that it commands, 32 and 33 that of the awakening). `npx tsx scripts/preview/roster.ts out.png 2 4 idle0,face kairo,bram` is a contact sheet of frames in any form (4: inverse, 5 and 6: the fusions), `... 3 fx 4 kairo` the effects of one, and `... 3 stage fog_moor` a world. The ids of forged fighters also work in the sheets (`zarek_kairo_solis`), and their indexes in the matches (`1000 + head + 18 × body + 324 × power`). Look at them after touching art or rendering |
| `scripts/build-icons.ts` | Procedural pixel-art app icon generator (`npm run icons:build`) |

## Verification Commands

```bash
npm run rust:test
npm run engine:build
npm run typecheck
npm run verify
```
