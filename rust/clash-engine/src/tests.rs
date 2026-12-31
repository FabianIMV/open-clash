use crate::fusion::{fusions, gift_of, touches, Echo, Form, Touch, FUSED_TIME};
use crate::inverse::{feral_super, ferals, perk_of, Feral, FeralSuper, Perk};
use crate::moves::{hit_at, last_active, total, Level};
use crate::power::{LEVELS, POWER_BURST, POWER_FRAMES, SPIRIT_MAX};
use crate::types::*;

const ALL: [FighterKind; FighterKind::COUNT] = FighterKind::ALL;

fn fight(p1: FighterKind, p2: FighterKind, mode: GameMode, difficulty: u8) -> MatchWorld {
    let mut w = MatchWorld::new(p1, p2, StageKind::SkyPagoda, mode, difficulty);
    for _ in 0..130 {
        if w.phase == MatchPhase::Fight {
            break;
        }
        w.step(Some(0), Some(0));
    }
    assert_eq!(w.phase, MatchPhase::Fight);
    w
}

/// Two fighters `gap` apart in the middle of the arena.
fn close(p1: FighterKind, p2: FighterKind, gap: f32) -> MatchWorld {
    let mut w = fight(p1, p2, GameMode::Versus, 1);
    w.fighters[0].x = 500.0;
    w.fighters[1].x = 500.0 + gap;
    w
}

fn run(w: &mut MatchWorld, frames: u32, p1: u32, p2: u32) -> Vec<&'static str> {
    let mut seen = Vec::new();
    for _ in 0..frames {
        w.step(Some(p1), Some(p2));
        seen.extend(w.events.iter().copied());
    }
    seen
}

fn tap(w: &mut MatchWorld, p1: u32, p2: u32, wait: u32) -> Vec<&'static str> {
    let mut seen = run(w, 1, p1, p2);
    seen.extend(run(w, wait, p1 & !IN_BUTTONS, p2 & !IN_BUTTONS));
    seen
}

#[test]
fn every_fighter_has_valid_moves_and_json() {
    for f in ALL {
        let s = StageKind::from_u8(f as u8);
        let mut w = MatchWorld::new(f, FighterKind::Umbra, s, GameMode::Versus, 1);
        run(&mut w, 120, 0, 0);
        w.step(Some(IN_LIGHT), Some(0));
        let j = w.to_json();
        assert!(j.starts_with('{') && j.ends_with('}'));
        assert!(j.contains(f.id_str()) && j.contains(s.id_str()));
        for a in [
            Action::Light, Action::Heavy, Action::Low, Action::Sweep, Action::AirLight,
            Action::AirHeavy, Action::Special, Action::Skill, Action::Super, Action::AirPower,
        ] {
            assert!(total(f, a) > last_active(f, a), "{f:?} {a:?} has recovery");
        }
    }
}

#[test]
fn basic_combo_connects_for_every_fighter() {
    for f in ALL {
        let mut w = close(f, FighterKind::Kairo, 50.0);
        let hp = w.fighters[1].hp;
        tap(&mut w, IN_LIGHT, 0, 11);
        tap(&mut w, IN_LIGHT, 0, 11);
        tap(&mut w, IN_HEAVY, 0, 18);
        assert_eq!(w.fighters[1].combo_hits, 3, "{f:?}: light, light, heavy");
        tap(&mut w, IN_SPECIAL, 0, 40);
        assert!(w.fighters[1].combo_hits >= 4, "{f:?}: into special, {} hits", w.fighters[1].combo_hits);
        assert!(w.fighters[1].hp < hp - 200 && w.fighters[1].hp > hp - 420, "{f:?}: {} damage", hp - w.fighters[1].hp);
        assert!(w.fighters[0].meter > 20);
    }
}

#[test]
fn rush_supers_land_every_hit() {
    for f in ALL {
        let mut w = close(f, FighterKind::Bram, 60.0);
        w.fighters[0].meter = 100;
        let hp = w.fighters[1].hp;
        w.step(Some(IN_SUPER), Some(0));
        assert_eq!(w.fighters[0].meter, 0);
        assert!(w.super_freeze > 0);
        run(&mut w, 190, 0, 0);
        let dealt = hp - w.fighters[1].hp;
        let full = f.spec().super_dmg;
        assert!(dealt * 100 >= full * 68 && dealt <= full * 13 / 10, "{f:?}: {dealt} of {full}");
    }
}

#[test]
fn taps_during_hitstop_and_a_little_early_are_not_lost() {
    let mut w = close(FighterKind::Kairo, FighterKind::Bram, 50.0);
    w.step(Some(IN_LIGHT), Some(0));
    while w.hitstop == 0 {
        w.step(Some(0), Some(0));
    }
    // Pressed and released while everything is frozen
    w.step(Some(IN_HEAVY), Some(0));
    w.step(Some(0), Some(0));
    run(&mut w, 26, 0, 0);
    assert_eq!(w.fighters[1].combo_hits, 2, "the heavy came out after the freeze");
}

#[test]
fn guard_needs_the_right_height() {
    // (attack, guard that works, guard that fails)
    let stand = IN_RIGHT;
    let crouch = IN_RIGHT | IN_DOWN;
    for (attack, good, bad) in [(IN_DOWN | IN_LIGHT, crouch, stand), (IN_DOWN | IN_HEAVY, crouch, stand)] {
        for (guard, blocks) in [(good, true), (bad, false)] {
            let mut w = close(FighterKind::Kairo, FighterKind::Bram, 50.0);
            let hp = w.fighters[1].hp;
            w.step(Some(attack), Some(guard));
            let seen = run(&mut w, 20, IN_DOWN, guard);
            assert_eq!(seen.contains(&"block"), blocks);
            assert_eq!(w.fighters[1].hp > hp - 12, blocks);
        }
    }
    // A jumping attack goes over a crouching guard
    for (guard, blocks) in [(stand, true), (crouch, false)] {
        let mut w = close(FighterKind::Kairo, FighterKind::Bram, 44.0);
        w.fighters[0].y = GROUND_Y - 60.0;
        w.fighters[0].vy = 1.0;
        w.fighters[0].action = Action::Jump;
        w.step(Some(IN_LIGHT), Some(guard));
        let seen = run(&mut w, 20, 0, guard);
        assert_eq!(seen.contains(&"block"), blocks, "guard {guard}");
    }
}

#[test]
fn easy_mode_guards_every_height_for_the_player() {
    let mut w = fight(FighterKind::Kairo, FighterKind::Bram, GameMode::Versus, 0);
    w.fighters[0].x = 500.0;
    w.fighters[1].x = 550.0;
    let hp = w.fighters[0].hp;
    w.step(Some(IN_LEFT), Some(IN_DOWN | IN_LIGHT));
    run(&mut w, 14, IN_LEFT, IN_DOWN);
    assert_eq!(w.fighters[0].hp, hp);
}

#[test]
fn a_blocked_attack_leaves_you_in_blockstun() {
    let mut w = close(FighterKind::Bram, FighterKind::Kairo, 50.0);
    w.step(Some(IN_HEAVY), Some(IN_RIGHT));
    let seen = run(&mut w, 18, 0, IN_RIGHT);
    assert!(seen.contains(&"block"));
    assert_eq!(w.fighters[1].action, Action::Block);
    // No acting out of it at once
    w.step(Some(0), Some(IN_LIGHT));
    assert_eq!(w.fighters[1].action, Action::Block);
}

#[test]
fn parry_takes_nothing_and_opens_the_attacker() {
    let mut w = close(FighterKind::Bram, FighterKind::Cora, 52.0);
    let hp = w.fighters[1].hp;
    w.step(Some(IN_HEAVY), Some(0));
    run(&mut w, 4, 0, 0);
    w.step(Some(0), Some(IN_DASH));
    let seen = run(&mut w, 8, 0, 0);
    assert!(seen.contains(&"parry"));
    assert_eq!(w.fighters[1].hp, hp);
    assert!(w.fighters[1].meter >= 22);
    assert_eq!(w.fighters[0].action, Action::Stagger);
    let hp0 = w.fighters[0].hp;
    tap(&mut w, 0, IN_HEAVY, 30);
    assert!(w.fighters[0].hp < hp0, "the parry is always worth a heavy");
}

#[test]
fn throws_beat_the_guard_and_can_be_escaped() {
    let mut w = close(FighterKind::Bram, FighterKind::Cora, 48.0);
    let hp = w.fighters[1].hp;
    w.step(Some(IN_RIGHT | IN_HEAVY), Some(IN_RIGHT));
    let seen = run(&mut w, 40, 0, 0);
    assert!(seen.contains(&"throw"));
    assert!(w.fighters[1].hp <= hp - 100);

    // Back + heavy throws to the other side
    let mut w = close(FighterKind::Bram, FighterKind::Cora, 48.0);
    w.step(Some(IN_LEFT | IN_HEAVY), Some(0));
    run(&mut w, 70, 0, 0);
    assert!(w.fighters[1].x < w.fighters[0].x);

    let mut w = close(FighterKind::Bram, FighterKind::Cora, 48.0);
    w.step(Some(IN_RIGHT | IN_HEAVY), Some(0));
    run(&mut w, 6, 0, 0);
    let seen = tap(&mut w, 0, IN_HEAVY, 10);
    assert!(seen.contains(&"tech"));
    assert_eq!(w.fighters[1].hp, hp);
}

#[test]
fn both_hit_at_once_and_nobody_has_priority() {
    let mut w = close(FighterKind::Kairo, FighterKind::Kairo, 50.0);
    w.step(Some(IN_HEAVY), Some(IN_HEAVY));
    run(&mut w, 20, 0, 0);
    assert_eq!(w.fighters[0].hp, w.fighters[1].hp);
    assert!(w.fighters[0].hp < w.fighters[0].max_hp);
}

#[test]
fn projectiles_cross_the_screen_and_the_boomerang_comes_back() {
    for f in [FighterKind::Vesper, FighterKind::Solis, FighterKind::Umbra, FighterKind::Rumbo, FighterKind::Tambo, FighterKind::Oriel, FighterKind::Mirela, FighterKind::Alba] {
        let mut w = close(f, FighterKind::Bram, 240.0);
        let hp = w.fighters[1].hp;
        tap(&mut w, IN_SPECIAL, 0, 80);
        assert!(w.fighters[1].hp < hp, "{f:?}");
    }
    let mut w = close(FighterKind::Rumbo, FighterKind::Bram, 600.0);
    tap(&mut w, IN_SPECIAL, 0, 34);
    assert_eq!(w.projectiles.len(), 1);
    let far = w.projectiles[0].x;
    run(&mut w, 28, 0, 0);
    assert!(w.projectiles.first().is_none_or(|p| p.x < far), "it turned around");
    run(&mut w, 50, 0, 0);
    assert!(w.projectiles.is_empty(), "and was caught");
}

#[test]
fn every_skill_does_its_thing() {
    let skill = IN_DOWN | IN_SPECIAL;
    // Rising Gust catches a jump
    let mut w = close(FighterKind::Kairo, FighterKind::Bram, 60.0);
    w.fighters[1].y = GROUND_Y - 70.0;
    w.fighters[1].vy = 2.0;
    w.fighters[1].action = Action::Jump;
    let hp = w.fighters[1].hp;
    tap(&mut w, skill, 0, 20);
    assert!(w.fighters[1].hp < hp);

    // Anvil Charge goes through a jab
    let mut w = close(FighterKind::Bram, FighterKind::Kairo, 90.0);
    let hp = w.fighters[1].hp;
    run(&mut w, 1, skill, 0);
    let seen = run(&mut w, 30, 0, IN_LIGHT);
    assert!(seen.contains(&"armor") && w.fighters[1].hp < hp, "{seen:?}");

    // Shade Step ends up behind
    let mut w = close(FighterKind::Vesper, FighterKind::Bram, 160.0);
    let hp = w.fighters[1].hp;
    tap(&mut w, skill, 0, 32);
    assert!(w.fighters[0].x > w.fighters[1].x && w.fighters[1].hp < hp);

    // Spiral Tide breaks a projectile
    let mut w = close(FighterKind::Cora, FighterKind::Solis, 150.0);
    run(&mut w, 1, 0, IN_SPECIAL);
    run(&mut w, 11, 0, 0);
    let seen = tap(&mut w, skill, 0, 24);
    assert!(seen.contains(&"clash"));
    assert_eq!(w.fighters[0].hp, w.fighters[0].max_hp);

    // Sun Pillar opens under the rival, and moving away avoids it
    for (walk, hits) in [(0, true), (IN_RIGHT, false)] {
        let mut w = close(FighterKind::Solis, FighterKind::Kairo, 220.0);
        let hp = w.fighters[1].hp;
        run(&mut w, 1, skill, walk);
        run(&mut w, 45, 0, walk);
        assert_eq!(w.fighters[1].hp < hp, hits);
    }

    // Gravity Well pulls
    let mut w = close(FighterKind::Umbra, FighterKind::Kairo, 250.0);
    tap(&mut w, skill, 0, 40);
    assert!(w.fighters[1].x < 740.0);

    // Drill Drop has to be blocked standing
    let mut w = close(FighterKind::Rumbo, FighterKind::Bram, 90.0);
    let hp = w.fighters[1].hp;
    run(&mut w, 1, skill, IN_DOWN | IN_RIGHT);
    run(&mut w, 40, 0, IN_DOWN | IN_RIGHT);
    assert!(w.fighters[1].hp < hp - 60);
    assert_eq!(hit_at(FighterKind::Rumbo, Action::Skill, 20).unwrap().level, Level::Over);
}

#[test]
fn the_new_skills_do_their_thing() {
    let skill = IN_DOWN | IN_SPECIAL;
    // Ice Spires grow away from her: near and far
    for gap in [66.0, 150.0] {
        let mut w = close(FighterKind::Niva, FighterKind::Bram, gap);
        let hp = w.fighters[1].hp;
        tap(&mut w, skill, 0, 40);
        assert!(w.fighters[1].hp < hp, "at {gap}");
    }

    // Quake Step hits on both sides, and only a low block stops it
    for (side, block, hurt) in [(1.0, 0, true), (-1.0, 0, true), (1.0, IN_RIGHT, true), (1.0, IN_RIGHT | IN_DOWN, false)] {
        let mut w = close(FighterKind::Tambo, FighterKind::Kairo, 80.0);
        // With a wall behind, or holding back would only walk away
        w.fighters[1].x = ARENA_RIGHT;
        w.fighters[0].x = ARENA_RIGHT - 80.0;
        w.fighters[0].facing = side as i8;
        w.fighters[0].action = Action::Dash; // Keeps looking where it was
        w.fighters[0].action_total = 1;
        w.step(Some(0), Some(block));
        let hp = w.fighters[1].hp;
        w.step(Some(skill), Some(block));
        run(&mut w, 34, 0, block);
        assert_eq!(w.fighters[1].hp < hp - 40, hurt, "side {side}, block {block}");
    }
    // ...and a jump goes over it
    let mut w = close(FighterKind::Tambo, FighterKind::Kairo, 80.0);
    let hp = w.fighters[1].hp;
    run(&mut w, 8, skill, 0);
    run(&mut w, 1, 0, IN_UP);
    run(&mut w, 18, 0, 0);
    assert_eq!(w.fighters[1].hp, hp);

    // Looking Glass sends the shot back to whoever threw it
    let mut w = close(FighterKind::Oriel, FighterKind::Solis, 300.0);
    let hp = w.fighters.clone().map(|f| f.hp);
    run(&mut w, 1, skill, IN_SPECIAL);
    run(&mut w, 100, 0, 0);
    assert_eq!(w.fighters[0].hp, hp[0]);
    assert!(w.fighters[1].hp < hp[1]);
    // A Super goes through it
    let mut w = close(FighterKind::Oriel, FighterKind::Solis, 300.0);
    w.fighters[1].meter = 100;
    run(&mut w, 1, skill, IN_SUPER);
    run(&mut w, 110, 0, 0);
    assert!(w.fighters[0].hp < hp[0]);

    // Falling Stars: standing still hurts, going forward does not
    for (walk, hits) in [(0, true), (IN_LEFT, false)] {
        let mut w = close(FighterKind::Nadir, FighterKind::Kairo, 260.0);
        let hp = w.fighters[1].hp;
        run(&mut w, 1, skill, walk);
        run(&mut w, 50, 0, walk);
        assert_eq!(w.fighters[1].hp < hp, hits);
    }
}

#[test]
fn a_story_boss_is_a_fair_fight_and_awakens() {
    let mut w = MatchWorld::with_options(FighterKind::Kairo, FighterKind::Nadir, StageKind::EdgeOfNight, GameMode::Arcade, 1, 8, 3);
    w.make_boss();
    let mut rounds = 0;
    let mut awake = false;
    while w.phase != MatchPhase::MatchEnd {
        if w.round != rounds {
            // Every round the hero can awaken from the start, and the boss can't yet
            rounds = w.round;
            assert_eq!(w.fighters[1].max_hp, FighterKind::Nadir.spec().max_hp);
            assert!(w.fighters[0].power_ready());
            assert!(rounds > 1 || !w.fighters[1].power_ready());
        }
        w.step(Some(0), None);
        awake |= w.fighters[1].power > 0;
    }
    assert!(w.winner == 1 && rounds == 2 && awake);
}

/// The rushes miss from afar, and awakened they go after the rival.
#[test]
fn awakened_rush_supers_go_after_the_rival() {
    for f in [FighterKind::Kairo, FighterKind::Vesper, FighterKind::Umbra, FighterKind::Rumbo, FighterKind::Niva, FighterKind::Nadir, FighterKind::Zarek, FighterKind::Mirela] {
        let cast = |power: u8, guard: u32| {
            let mut w = awakened(f, FighterKind::Bram, 300.0);
            w.fighters[0].power = power;
            w.fighters[0].meter = 100;
            let hp = w.fighters[1].hp;
            w.step(Some(IN_SUPER), Some(guard));
            run(&mut w, 190, 0, guard);
            hp - w.fighters[1].hp
        };
        let full = f.spec().super_dmg;
        assert!(cast(0, 0) < full / 2, "{f:?}");
        for power in [1, 2] {
            let dealt = cast(power, 0);
            assert!(dealt > full * 7 / 10, "{f:?}: {dealt} of {full}");
            assert!(cast(power, IN_RIGHT) < dealt / 2, "{f:?}: it can be blocked");
        }
    }
}

#[test]
fn nobody_can_be_hit_on_the_ground_or_juggled_forever() {
    let mut w = close(FighterKind::Kairo, FighterKind::Bram, 50.0);
    w.step(Some(IN_DOWN | IN_HEAVY), Some(0));
    let mut hits = 0;
    let mut serial_hp = w.fighters[1].hp;
    for f in 0..90 {
        w.step(Some(if f % 2 == 0 { IN_LIGHT } else { IN_HEAVY }), Some(0));
        if w.fighters[1].hp < serial_hp {
            serial_hp = w.fighters[1].hp;
            hits += 1;
        }
        if w.fighters[1].down {
            break;
        }
    }
    assert!(hits <= MAX_JUGGLE as i32);
    let hp = w.fighters[1].hp;
    while w.fighters[1].down {
        w.step(Some(if w.frame % 2 == 0 { IN_LIGHT } else { IN_HEAVY }), Some(0));
    }
    assert_eq!(w.fighters[1].hp, hp);
}

#[test]
fn double_tap_dashes() {
    let mut w = close(FighterKind::Kairo, FighterKind::Bram, 240.0);
    for bits in [IN_RIGHT, 0, 0, IN_RIGHT] {
        w.step(Some(bits), Some(0));
    }
    run(&mut w, 1, IN_RIGHT, 0);
    assert_eq!(w.fighters[0].action, Action::Dash);
}

#[test]
fn the_two_always_fit_on_screen() {
    let mut w = fight(FighterKind::Vesper, FighterKind::Kairo, GameMode::Versus, 1);
    run(&mut w, 200, IN_LEFT, IN_RIGHT);
    let gap = (w.fighters[1].x - w.fighters[0].x).abs();
    assert!(gap <= MAX_SEPARATION + 0.5, "{gap}");
}

#[test]
fn a_ko_ends_the_round_and_two_rounds_the_match() {
    let mut w = close(FighterKind::Kairo, FighterKind::Vesper, 50.0);
    for round in 1..=2 {
        while w.phase != MatchPhase::Fight {
            w.step(Some(0), Some(0));
        }
        w.fighters[0].x = 500.0;
        w.fighters[1].x = 550.0;
        w.fighters[1].hp = 20;
        tap(&mut w, IN_HEAVY, 0, 30);
        assert_eq!(w.phase, MatchPhase::RoundEnd);
        assert_eq!(w.fighters[0].wins, round);
    }
    run(&mut w, 200, 0, 0);
    assert_eq!((w.phase, w.winner), (MatchPhase::MatchEnd, 0));
}

#[test]
fn the_cpu_plays_both_sides_and_matches_always_end() {
    for (i, a) in ALL.into_iter().enumerate() {
        let b = ALL[(i + 2) % ALL.len()];
        let mut w = MatchWorld::with_options(a, b, StageKind::RootVillage, GameMode::Versus, 1, 4, i as u32 + 7);
        let mut frames = 0;
        while w.phase != MatchPhase::MatchEnd {
            w.step(None, None);
            frames += 1;
            assert!(frames < 60 * 420, "{a:?} vs {b:?} never ends");
            for f in &w.fighters {
                assert!(f.x.is_finite() && (ARENA_LEFT..=ARENA_RIGHT).contains(&f.x) && f.y <= GROUND_Y);
            }
        }
        assert!(w.fighters.iter().all(|f| f.hp < f.max_hp || f.wins == 2));
    }
}

#[test]
fn a_better_cpu_wins_more() {
    let mut wins = 0;
    for seed in 0..24u32 {
        let f = ALL[seed as usize % ALL.len()];
        let mut w = MatchWorld::with_options(f, f, StageKind::SkyPagoda, GameMode::Survival, 0, 0, seed);
        let mut frames = 0;
        while w.phase != MatchPhase::MatchEnd && frames < 60 * 120 {
            w.level_override = Some([0, 6]);
            w.step(None, None);
            frames += 1;
        }
        wins += (w.winner == 1) as u32;
    }
    assert!(wins >= 18, "level 6 won {wins} of 24 against level 0");
}

// ------------------------------------------------------------- awakening

/// Like `close`, with the first fighter already awakened.
fn awakened(p1: FighterKind, p2: FighterKind, gap: f32) -> MatchWorld {
    let mut w = close(p1, p2, gap);
    w.fighters[0].power = 1;
    w.fighters[0].power_timer = LEVELS[0].frames;
    w
}

#[test]
fn the_awakening_needs_a_full_gauge_and_wears_off() {
    for f in ALL {
        let mut w = close(f, FighterKind::Bram, 90.0);
        w.fighters[0].spirit = SPIRIT_MAX - 1;
        tap(&mut w, IN_POWER, 0, 3);
        assert_ne!(w.fighters[0].action, Action::Power, "{f:?}: not full yet");

        w.fighters[0].spirit = SPIRIT_MAX;
        let hp = [w.fighters[0].hp, w.fighters[1].hp];
        // The rival attacks all along, and cannot stop it
        let seen = run(&mut w, 1, IN_POWER, IN_LIGHT);
        assert_eq!(w.fighters[0].action, Action::Power);
        assert!(seen.contains(&"power_up"));
        let gap = w.fighters[1].x - w.fighters[0].x;
        for k in 0..(POWER_FRAMES + 12) as u32 {
            w.step(Some(0), Some(if k % 9 == 0 { IN_LIGHT } else { 0 }));
        }
        assert_eq!((w.fighters[0].power, w.fighters[0].spirit), (1, 0), "{f:?}");
        assert_eq!([w.fighters[0].hp, w.fighters[1].hp], hp, "the shockwave does not hurt");
        assert!(w.fighters[1].x - w.fighters[0].x > gap + 20.0, "it makes room");
        assert!(w.fighters[0].can_act() && w.to_json().contains("\"power\":1"));

        // The gauge fills again: phase 2, with the Super bar full
        w.fighters[0].add_spirit(SPIRIT_MAX);
        w.fighters[0].meter = 0;
        tap(&mut w, IN_POWER, 0, (POWER_FRAMES + 12) as u32);
        assert_eq!((w.fighters[0].power, w.fighters[0].spirit, w.fighters[0].meter), (2, 0, 100), "{f:?}");

        // Once more: the last form, whose Super bar fills by itself
        w.fighters[0].add_spirit(SPIRIT_MAX);
        tap(&mut w, IN_POWER, 0, (POWER_FRAMES + 12) as u32);
        assert_eq!((w.fighters[0].power, w.fighters[0].spirit, w.fighters[0].meter), (3, 0, 100), "{f:?}");
        w.fighters[0].meter = 0;
        run(&mut w, 120, 0, 0);
        assert!((15..=25).contains(&w.fighters[0].meter), "{f:?}: {}", w.fighters[0].meter);

        // At the last level the gauge rests, and the button does nothing
        w.fighters[0].add_spirit(SPIRIT_MAX);
        assert_eq!(w.fighters[0].spirit, 0);
        let seen = run(&mut w, LEVELS[2].frames as u32, 0, 0);
        assert!(seen.contains(&"power_down"));
        assert_eq!(w.fighters[0].power, 0);
    }
}

#[test]
fn the_gauge_fills_by_fighting_more_for_whoever_suffers() {
    let mut w = close(FighterKind::Kairo, FighterKind::Bram, 50.0);
    tap(&mut w, IN_HEAVY, 0, 30);
    let [a, b] = [w.fighters[0].spirit, w.fighters[1].spirit];
    assert!(a > 0 && b > a, "{a} {b}");
}

#[test]
fn awakened_blows_hurt_more_and_it_carries_over_to_the_next_round() {
    for f in ALL {
        let dealt = |mut w: MatchWorld, input: u32| {
            let hp = w.fighters[1].hp;
            tap(&mut w, input, 0, 45);
            hp - w.fighters[1].hp
        };
        for input in [IN_LIGHT, IN_HEAVY, IN_HEAVY | IN_RIGHT] {
            let normal = dealt(close(f, FighterKind::Bram, 48.0), input);
            let strong = dealt(awakened(f, FighterKind::Bram, 48.0), input);
            // A throw is the same in every form; the blows also change in how they land
            let more = normal * LEVELS[0].damage / 100;
            assert!(if input & IN_RIGHT != 0 { strong == more } else { (more * 88 / 100..=more * 126 / 100).contains(&strong) }, "{f:?}: {normal} {strong}");
        }
    }
    let mut w = awakened(FighterKind::Kairo, FighterKind::Vesper, 50.0);
    w.fighters[1].hp = 10;
    tap(&mut w, IN_LIGHT, 0, 20);
    let left = w.fighters[0].power_timer;
    assert_eq!(w.phase, MatchPhase::RoundEnd);
    while w.phase != MatchPhase::Fight {
        w.step(Some(0), Some(0));
    }
    assert_eq!((w.round, w.fighters[0].power, w.fighters[0].power_timer), (2, 1, left));
}

#[test]
fn everybody_awakens_in_their_own_way() {
    // Kairo jumps again in the air, once
    let top = |mut w: MatchWorld| {
        let mut y = GROUND_Y;
        for k in 0..90 {
            w.step(Some(if k % 14 < 2 { IN_UP } else { 0 }), Some(0));
            if w.fighters[0].on_ground() && k > 5 {
                break;
            }
            y = y.min(w.fighters[0].y);
        }
        GROUND_Y - y
    };
    let once = top(close(FighterKind::Kairo, FighterKind::Bram, 240.0));
    let twice = top(awakened(FighterKind::Kairo, FighterKind::Bram, 240.0));
    assert!(twice > once + 50.0 && twice < once * 2.0, "{once} {twice}");

    // Bram burns through a block, but never knocks out with it
    let burnt = |mut w: MatchWorld, left: i32| {
        w.fighters[1].hp = left;
        w.step(Some(IN_HEAVY), Some(IN_RIGHT));
        let seen = run(&mut w, 18, 0, IN_RIGHT);
        assert!(seen.contains(&"block"));
        left - w.fighters[1].hp
    };
    assert!(burnt(close(FighterKind::Bram, FighterKind::Kairo, 50.0), 900) < 15);
    assert!(burnt(awakened(FighterKind::Bram, FighterKind::Kairo, 50.0), 900) > 60);
    assert_eq!(burnt(awakened(FighterKind::Bram, FighterKind::Kairo, 50.0), 20), 19);

    // Vesper throws two blades, Rumbo two boomerangs, Solis one big sun
    let shots = |f: FighterKind| {
        let mut w = awakened(f, FighterKind::Bram, 500.0);
        let (mut most, mut wide) = (0, 0.0f32);
        for k in 0..60 {
            w.step(Some(if k % 4 == 0 { IN_SPECIAL } else { 0 }), Some(0));
            most = most.max(w.projectiles.len());
            wide = w.projectiles.iter().fold(wide, |a, p| a.max(p.w));
        }
        (most, wide)
    };
    assert_eq!(shots(FighterKind::Vesper).0, 2);
    assert_eq!(shots(FighterKind::Rumbo).0, 2);
    assert_eq!(shots(FighterKind::Solis), (1, 42.0));
    let mut w = awakened(FighterKind::Solis, FighterKind::Bram, 240.0);
    tap(&mut w, IN_SPECIAL, 0, 60);
    assert_eq!(w.fighters[1].combo_hits, 2, "it burns twice");

    // Cora reaches where she did not
    let far = FighterKind::Cora.spec().heavy_range + 54.0;
    for (mut w, hits) in [(close(FighterKind::Cora, FighterKind::Bram, far), false), (awakened(FighterKind::Cora, FighterKind::Bram, far), true)] {
        let hp = w.fighters[1].hp;
        w.fighters[0].vx = 0.0;
        tap(&mut w, IN_HEAVY, 0, 20);
        assert_eq!(w.fighters[1].hp < hp, hits);
    }

    // Niva raises five spires, Oriel two mirrors
    for (f, normal, more) in [(FighterKind::Niva, 3, 5), (FighterKind::Oriel, 1, 2)] {
        for (mut w, n) in [(close(f, FighterKind::Bram, 400.0), normal), (awakened(f, FighterKind::Bram, 400.0), more)] {
            tap(&mut w, IN_DOWN | IN_SPECIAL, 0, 10);
            assert_eq!(w.projectiles.len(), n, "{f:?}");
        }
    }

    // Tambo's waves run over other shots
    for (mut w, left) in [(close(FighterKind::Tambo, FighterKind::Rumbo, 300.0), 0), (awakened(FighterKind::Tambo, FighterKind::Rumbo, 300.0), 1)] {
        w.step(Some(IN_SPECIAL), Some(0));
        run(&mut w, 11, 0, 0);
        let mut rock = w.projectiles[0].clone();
        rock.owner = 1;
        rock.kind = shot::GEAR;
        rock.vx = -rock.vx;
        rock.x += 90.0;
        w.projectiles.push(rock);
        run(&mut w, 12, 0, 0);
        assert_eq!(w.projectiles.len(), left);
    }

    // Nadir's heavy goes through a jab
    let jabbed = |mut w: MatchWorld| {
        w.step(Some(IN_HEAVY), Some(IN_LIGHT));
        run(&mut w, 20, 0, 0).contains(&"armor")
    };
    assert!(!jabbed(close(FighterKind::Nadir, FighterKind::Bram, 50.0)));
    assert!(jabbed(awakened(FighterKind::Nadir, FighterKind::Bram, 50.0)));

    // Zarek runs faster than anybody else gets by awakening
    let ran = |mut w: MatchWorld| {
        let from = w.fighters[0].x;
        run(&mut w, 40, IN_RIGHT, 0);
        w.fighters[0].x - from
    };
    let gain = |f: FighterKind| ran(awakened(f, FighterKind::Bram, 500.0)) / ran(close(f, FighterKind::Bram, 500.0));
    assert!(gain(FighterKind::Zarek) > gain(FighterKind::Cora) + 0.1);

    // Umbra gets some health back
    let mut w = awakened(FighterKind::Umbra, FighterKind::Bram, 50.0);
    w.fighters[0].hp = 500;
    tap(&mut w, IN_HEAVY, 0, 20);
    assert!((505..545).contains(&w.fighters[0].hp), "{}", w.fighters[0].hp);
}

#[test]
fn the_ultra_is_only_for_phase_two_and_it_reaches_everywhere() {
    for f in ALL {
        let cast = |power: u8, gap: f32, held: u32, guard: bool| {
            let mut w = awakened(f, FighterKind::Bram, gap);
            w.fighters[0].power = power;
            w.fighters[0].meter = 100;
            let hp = w.fighters[1].hp;
            let block = if guard { IN_RIGHT } else { 0 };
            w.step(Some(IN_SUPER | held), Some(block));
            let done = w.fighters[0].action;
            assert_eq!(w.fighters[0].meter, 0, "{f:?}");
            run(&mut w, 190, 0, block);
            assert!(w.projectiles.is_empty(), "{f:?}");
            (done, hp - w.fighters[1].hp)
        };
        assert_eq!(cast(1, 90.0, IN_DOWN, false).0, Action::Super, "{f:?}: not in phase 1");
        assert_eq!(cast(2, 90.0, 0, false).0, Action::Super);
        let normal = cast(2, 90.0, 0, false).1;
        for gap in [60.0, 200.0, 420.0] {
            let (done, dealt) = cast(2, gap, IN_DOWN, false);
            assert_eq!(done, Action::Ultra);
            // Around 40% of the health of Bram
            assert!((380..=460).contains(&dealt), "{f:?} at {gap}: {dealt}");
            if gap < 100.0 {
                assert!(dealt > normal, "{f:?}: ultra {dealt}, super {normal}");
            }
            let guarded = cast(2, gap, IN_DOWN, true).1;
            assert!(guarded < dealt / 2, "{f:?} at {gap}: {guarded} through a block");
        }
    }
}

/// No awakened fighter can lock a rival that wants to block, mashing anything.
#[test]
fn an_awakened_fighter_has_no_endless_combo() {
    for (f, inverse) in ALL.into_iter().flat_map(|f| [(f, false), (f, true)]) {
        for (n, input) in [IN_SPECIAL, IN_DOWN | IN_SPECIAL, IN_HEAVY, IN_LIGHT, IN_RIGHT | IN_SPECIAL].into_iter().enumerate() {
            for (gap, power) in [(50.0, 1), (120.0, 1), (220.0, 1), (50.0, 2), (120.0, 2), (220.0, 2), (50.0, 3), (120.0, 3), (220.0, 3)] {
                for beat in [2, 5, 9, 14] {
                    let mut w = awakened(f, FighterKind::Bram, gap);
                    w.fighters[0].power = power;
                    w.fighters[0].inverse = inverse;
                    let mut worst = 0;
                    for k in 0..LEVELS[0].frames as u32 {
                        let hold = input & !IN_BUTTONS;
                        w.step(Some(if k % beat == 0 { input } else { hold }), Some(IN_RIGHT));
                        worst = worst.max(w.fighters[1].combo_hits);
                        if w.phase != MatchPhase::Fight {
                            break;
                        }
                    }
                    assert!(worst <= 8, "{f:?} inverse {inverse} move {n} gap {gap} beat {beat}: {worst} hits");
                }
            }
        }
    }
}

#[test]
fn the_cpu_awakens_too() {
    let mut used = 0;
    for (i, a) in ALL.into_iter().enumerate() {
        let mut w = MatchWorld::with_options(a, ALL[(i + 3) % ALL.len()], StageKind::SkyPagoda, GameMode::Versus, 1, 4, 11);
        while w.phase != MatchPhase::MatchEnd {
            w.step(None, None);
            used += w.fighters.iter().filter(|f| f.action == Action::Power && f.action_frame == POWER_BURST && w.hitstop == 9).count();
        }
    }
    assert!((15..=ALL.len() * 7).contains(&used), "{used} awakenings in {} matches", ALL.len());
}

/// `cargo test --release balance -- --ignored --nocapture`: every pair of
/// fighters, CPU against CPU, to tune the damage and frame data.
#[test]
#[ignore]
fn balance() {
    let mut rate = [0u32; ALL.len()];
    let (mut frames, mut rounds) = (0u64, 0u64);
    const N: u32 = 60;
    for a in ALL {
        let mut line = String::new();
        for b in ALL {
            let mut won = 0;
            for seed in 0..N {
                let mut w = MatchWorld::with_options(a, b, StageKind::SkyPagoda, GameMode::Versus, 1, 4, seed * 31 + 1);
                while w.phase != MatchPhase::MatchEnd {
                    w.step(None, None);
                    frames += (w.phase == MatchPhase::Fight) as u64;
                }
                rounds += w.round as u64;
                won += (w.winner == 0) as u32;
            }
            line += &format!("{:4}", won * 100 / N);
            if a != b {
                rate[a as usize] += won;
                rate[b as usize] += N - won;
            }
        }
        println!("{:8}{line}", a.id_str());
    }
    for a in ALL {
        println!("{:8} {}%", a.id_str(), rate[a as usize] * 100 / (2 * (ALL.len() as u32 - 1) * N));
    }
    println!("{:.1} s per round", frames as f64 / rounds as f64 / 60.0);
}

/// The same as above for the side: neither player may have an advantage.
#[test]
fn neither_side_has_an_advantage() {
    let (mut p1, mut n) = (0, 0);
    for seed in 0..700u32 {
        let f = ALL[seed as usize % ALL.len()];
        let mut w = MatchWorld::with_options(f, f, StageKind::SkyPagoda, GameMode::Survival, 1, 4, seed + 1);
        while w.phase != MatchPhase::MatchEnd {
            w.step(None, None);
        }
        p1 += (w.winner == 0) as u32;
        n += 1;
    }
    let pct = p1 * 100 / n;
    assert!((44..=56).contains(&pct), "P1 wins {pct}%");
}

/// Up first and the side a few frames later goes as far as both at once.
#[test]
fn a_late_side_still_makes_a_diagonal_jump() {
    for f in ALL {
        let jump = |late: u32, side: u32| {
            let mut w = close(f, FighterKind::Bram, 300.0);
            w.fighters[1].x = 900.0;
            let from = w.fighters[0].x;
            run(&mut w, 1 + late, if late == 0 { IN_UP | side } else { IN_UP }, 0);
            run(&mut w, 26, side, 0);
            w.fighters[0].x - from
        };
        let (right, left) = (jump(0, IN_RIGHT), jump(0, IN_LEFT));
        assert!(right > 60.0 && left < -60.0, "{f:?}: {right} {left}");
        for late in 1..=8 {
            assert!(jump(late, IN_RIGHT) > right * 0.75, "{f:?}: {late} frames late");
            assert!(jump(late, IN_LEFT) < left * 0.75, "{f:?}: {late} frames late");
        }
        // Later than that, only the usual control in the air
        assert!(jump(15, IN_RIGHT) < right * 0.6, "{f:?}");
        assert_eq!(jump(0, 0), 0.0);
    }
}

/// Lion's Leap lands on the rival from any middle distance, over a low guard,
/// and a standing guard stops it.
#[test]
fn zarek_leaps_on_the_rival() {
    for gap in [60.0, 130.0, 200.0, 260.0] {
        let leap = |guard: u32| {
            let mut w = close(FighterKind::Zarek, FighterKind::Bram, gap);
            let hp = w.fighters[1].hp;
            w.step(Some(IN_DOWN | IN_SPECIAL), Some(guard));
            run(&mut w, 60, 0, guard);
            assert!(w.fighters[0].on_ground() && w.fighters[0].can_act(), "at {gap}: stuck");
            hp - w.fighters[1].hp
        };
        let (open, low, high) = (leap(0), leap(IN_RIGHT | IN_DOWN), leap(IN_RIGHT));
        assert!(open > 90, "at {gap}: {open}");
        assert!(low > 90, "at {gap}: {low} on a low guard");
        assert!(high < 30, "at {gap}: {high} on a high guard");
    }
}

// ---------------------------------------------------- 4.0: new fighters, air powers

/// A grab cannot be blocked; a jump, a parry or some distance beat it.
#[test]
fn boldo_grabs_whoever_blocks() {
    let grabbed = |gap: f32, foe: &dyn Fn(u32) -> u32| {
        let mut w = close(FighterKind::Boldo, FighterKind::Kairo, gap);
        let hp = w.fighters[1].hp;
        for k in 0..34 {
            w.step(Some(if k == 0 { IN_SPECIAL } else { 0 }), Some(foe(k)));
        }
        hp - w.fighters[1].hp > 100
    };
    assert!(grabbed(60.0, &|_| 0));
    assert!(grabbed(60.0, &|k| if k > 6 { IN_RIGHT | IN_DOWN } else { 0 }), "a block does not help");
    assert!(!grabbed(60.0, &|k| if k == 4 { IN_UP } else { 0 }), "a jump does");
    assert!(!grabbed(60.0, &|k| if k == 10 { IN_DASH } else { 0 }), "and a parry");
    assert!(!grabbed(170.0, &|_| 0), "it does not reach that far");
    // On easy too: it is the one thing the player's guard does not cover
    let mut w = fight(FighterKind::Kairo, FighterKind::Boldo, GameMode::Versus, 0);
    w.fighters[0].x = 500.0;
    w.fighters[1].x = 556.0;
    let hp = w.fighters[0].hp;
    w.step(Some(0), Some(IN_SPECIAL));
    run(&mut w, 30, 0, 0);
    assert!(w.fighters[0].hp < hp);
}

#[test]
fn the_newest_skills_do_their_thing() {
    let skill = IN_DOWN | IN_SPECIAL;
    // Wet Ink: waits on the floor for whoever steps on it, and dries
    let mut w = close(FighterKind::Mirela, FighterKind::Kairo, 300.0);
    let hp = w.fighters[1].hp;
    tap(&mut w, skill, 0, 40);
    assert_eq!((w.projectiles.len(), w.fighters[1].hp), (1, hp));
    run(&mut w, 45, 0, IN_LEFT);
    assert!(w.fighters[1].hp < hp, "stepped on it");
    let mut w = close(FighterKind::Mirela, FighterKind::Kairo, 300.0);
    tap(&mut w, skill, 0, 140);
    assert!(w.projectiles.is_empty(), "dry");
    // ...and a jump goes over it
    let mut w = close(FighterKind::Mirela, FighterKind::Kairo, 170.0);
    tap(&mut w, skill, 0, 26);
    let hp = w.fighters[1].hp;
    run(&mut w, 24, 0, IN_UP | IN_LEFT);
    assert_eq!(w.fighters[1].hp, hp);

    // Thorn Wall: goes through a jab, near and a little farther
    for gap in [60.0, 110.0] {
        let mut w = close(FighterKind::Boldo, FighterKind::Bram, gap);
        let hp = w.fighters[1].hp;
        tap(&mut w, skill, 0, 40);
        assert!(w.fighters[1].hp < hp, "at {gap}");
    }
    let mut w = close(FighterKind::Boldo, FighterKind::Kairo, 56.0);
    run(&mut w, 1, skill, 0);
    let seen = run(&mut w, 30, 0, IN_LIGHT);
    assert!(seen.contains(&"armor"), "{seen:?}");

    // Three Sunrises: close, in the middle and far
    for gap in [70.0, 142.0, 214.0] {
        let mut w = close(FighterKind::Alba, FighterKind::Bram, gap);
        let hp = w.fighters[1].hp;
        tap(&mut w, skill, 0, 50);
        assert!(w.fighters[1].hp < hp, "at {gap}");
    }

    // Awakened: two blots, thicker bark, and daylight that heals
    let mut w = awakened(FighterKind::Mirela, FighterKind::Bram, 500.0);
    tap(&mut w, skill, 0, 12);
    assert_eq!(w.projectiles.len(), 2);
    let hurt = |mut w: MatchWorld| {
        let hp = w.fighters[0].hp;
        tap(&mut w, 0, IN_HEAVY, 20);
        hp - w.fighters[0].hp
    };
    let (soft, bark) = (hurt(close(FighterKind::Boldo, FighterKind::Bram, 50.0)), hurt(awakened(FighterKind::Boldo, FighterKind::Bram, 50.0)));
    assert!(bark < soft * 9 / 10 && bark > soft * 7 / 10, "{bark} {soft}");
    let mut w = awakened(FighterKind::Alba, FighterKind::Bram, 400.0);
    w.fighters[0].hp = 500;
    run(&mut w, 240, 0, 0);
    assert!((525..=535).contains(&w.fighters[0].hp), "{}", w.fighters[0].hp);
}

/// From the top of a jump, straight at the rival or from as far as it needs.
#[test]
fn everybody_has_an_air_power() {
    use crate::air::{air_style, AirStyle};
    for f in ALL {
        let style = air_style(f);
        let gap = match style {
            AirStyle::Dive(..) => 130.0,
            AirStyle::Cast(_) => 170.0,
            _ => 40.0,
        };
        let from_the_air = |guard: u32, buttons: u32| {
            let mut w = close(f, FighterKind::Bram, gap);
            let hp = w.fighters[1].hp;
            w.step(Some(IN_UP), Some(guard));
            // Those who spin do it on the way down
            let wait = if matches!(style, AirStyle::Spin(_)) { 26 } else { 14 };
            run(&mut w, wait, 0, guard);
            w.step(Some(buttons), Some(guard));
            let done = w.fighters[0].action;
            let mut again = 0;
            let mut was = done;
            for k in 0..110u32 {
                // Mashing does not bring a second one in the same jump
                w.step(Some(if k % 3 == 0 { buttons } else { 0 }), Some(guard));
                let now = w.fighters[0].action;
                again += (now == Action::AirPower && was != Action::AirPower && !w.fighters[0].on_ground()) as u32;
                was = now;
                if w.fighters[0].can_act() && w.fighters[0].on_ground() {
                    break;
                }
            }
            assert!(w.fighters[0].on_ground(), "{f:?} came down");
            assert_eq!(again, 0, "{f:?}");
            run(&mut w, 40, 0, guard);
            (done, hp - w.fighters[1].hp)
        };
        let (done, dealt) = from_the_air(0, IN_DOWN | IN_SPECIAL);
        assert_eq!(done, Action::AirPower, "{f:?}");
        assert!((60..=230).contains(&dealt), "{f:?} takes {dealt}");
        let blocked = from_the_air(IN_RIGHT, IN_DOWN | IN_SPECIAL).1;
        assert!(blocked < dealt / 2, "{f:?}: {blocked} through a block");
        // Without down, only those who have no shot
        let plain = from_the_air(0, IN_SPECIAL).0;
        assert_eq!(plain == Action::AirPower, !f.spec().special_projectile, "{f:?}");
    }
    // Whoever misses pays for it
    let mut w = close(FighterKind::Bram, FighterKind::Kairo, 90.0);
    w.step(Some(IN_UP), Some(0));
    run(&mut w, 14, 0, 0);
    w.step(Some(IN_DOWN | IN_SPECIAL), Some(0));
    while !w.fighters[0].on_ground() {
        w.step(Some(0), Some(IN_RIGHT));
    }
    assert!(!w.fighters[0].can_act());
}

// ------------------------------------------------------------ inverse forms

fn inverted(p1: FighterKind, p2: FighterKind, gap: f32) -> MatchWorld {
    let mut w = awakened(p1, p2, gap);
    w.fighters[0].inverse = true;
    w
}

/// From how far each move is meant to be used.
fn feral_gap(m: Feral) -> f32 {
    match m {
        Feral::Pounce | Feral::Inhale | Feral::Swarm(_) => 190.0,
        Feral::Charge => 130.0,
        Feral::Burrow => 240.0,
        Feral::Lash(_) => 120.0,
        Feral::Rend(_) | Feral::Roar | Feral::Breath => 70.0,
    }
}

#[test]
fn the_same_gauge_goes_either_way() {
    for f in ALL {
        let mut w = close(f, FighterKind::Bram, 200.0);
        w.fighters[0].spirit = SPIRIT_MAX;
        tap(&mut w, IN_INVERT, 0, 60);
        assert_eq!((w.fighters[0].power, w.fighters[0].inverse), (1, true), "{f:?}");
        assert!(w.fighters[0].spirit < SPIRIT_MAX);
        // At the next full gauge both go up: its own button in the same form, the other one fusing them
        for (button, form) in [(IN_POWER, Form::InverseFirst), (IN_INVERT, Form::Inverse)] {
            let mut w = w.clone();
            w.fighters[0].spirit = SPIRIT_MAX;
            tap(&mut w, button, 0, 60);
            assert_eq!((w.fighters[0].power, w.fighters[0].form()), (2, form), "{f:?}");
            assert_eq!(w.fighters[0].meter, 100);
        }
        run(&mut w, LEVELS[0].frames as u32, 0, 0);
        assert_eq!((w.fighters[0].power, w.fighters[0].inverse), (0, false), "{f:?} calms down");
        // Without the gauge, nothing
        w.fighters[0].spirit = SPIRIT_MAX - 1;
        tap(&mut w, IN_INVERT, 0, 3);
        assert_ne!(w.fighters[0].action, Action::Power);
    }
}

#[test]
fn every_inverse_move_lands_from_its_place_and_can_be_blocked() {
    for f in ALL {
        for (k, buttons) in [IN_SPECIAL, IN_DOWN | IN_SPECIAL].into_iter().enumerate() {
            let m = ferals(f)[k];
            let action = [Action::Feral, Action::FeralSkill][k];
            let dealt = |guard: u32| {
                let mut w = inverted(f, FighterKind::Bram, feral_gap(m));
                let hp = w.fighters[1].hp;
                w.step(Some(buttons), Some(guard));
                assert_eq!(w.fighters[0].action, action, "{f:?} {m:?}");
                run(&mut w, 130, 0, guard);
                assert!(w.fighters[0].can_act() && w.fighters[0].on_ground(), "{f:?} {m:?} ends");
                hp - w.fighters[1].hp
            };
            let clean = dealt(0);
            assert!((85..=222).contains(&clean), "{f:?} {m:?} takes {clean}");
            // Where the guard is: away from the attacker, at the right height. Whoever
            // comes out under the rival can come out on either side
            let best = [IN_RIGHT, IN_LEFT, IN_RIGHT | IN_DOWN].into_iter().map(dealt).min().unwrap();
            assert!(best < 80, "{f:?} {m:?} blocked takes {best}");
        }
    }
}

#[test]
fn an_inverse_super_reaches_and_grows_with_the_phase() {
    for f in ALL {
        let gap = if feral_super(f) == FeralSuper::Beam { 200.0 } else { 260.0 };
        let dealt = |power: u8, guard: u32| {
            let mut w = inverted(f, FighterKind::Bram, gap);
            w.fighters[0].power = power;
            w.fighters[0].meter = 100;
            let hp = w.fighters[1].hp;
            // Down does not call an Ultra: there is none
            w.step(Some(IN_DOWN | IN_SUPER), Some(guard));
            assert_eq!(w.fighters[0].action, Action::FeralSuper, "{f:?}");
            assert_eq!(w.fighters[0].meter, 0);
            run(&mut w, 230, 0, guard);
            hp - w.fighters[1].hp
        };
        let (one, two) = (dealt(1, 0), dealt(2, 0));
        assert!((180..=365).contains(&one), "{f:?} {:?} takes {one}", feral_super(f));
        assert!(two > one * 14 / 10 && two < 740, "{f:?} takes {two} at phase 2 and {one} at 1");
        assert!(dealt(1, IN_RIGHT) < one / 2, "{f:?} blocked");
    }
}

#[test]
fn under_the_floor_nothing_touches_it() {
    for f in ALL.into_iter().filter(|f| ferals(*f)[1] == Feral::Burrow) {
        let mut w = inverted(f, FighterKind::Bram, 60.0);
        run(&mut w, 11, IN_DOWN | IN_SPECIAL, 0);
        let hp = w.fighters[0].hp;
        run(&mut w, 1, 0, IN_HEAVY);
        run(&mut w, 15, 0, 0);
        assert_eq!(w.fighters[0].hp, hp, "{f:?}");
    }
}

#[test]
fn a_roar_breaks_the_shots_around() {
    let mut w = inverted(FighterKind::Bram, FighterKind::Solis, 400.0);
    w.step(Some(0), Some(IN_SPECIAL));
    let hp = w.fighters[0].hp;
    for _ in 0..120 {
        let near = w.projectiles.iter().any(|p| p.x - w.fighters[0].x < 150.0);
        w.step(Some(if near { IN_DOWN | IN_SPECIAL } else { 0 }), Some(0));
    }
    assert_eq!(w.fighters[0].hp, hp);
}

#[test]
fn each_perk_does_its_thing() {
    let with = |perk: Perk| ALL.into_iter().find(|f| perk_of(*f) == perk).unwrap();
    let blow = |w: &mut MatchWorld| {
        let hp = w.fighters[1].hp;
        w.step(Some(IN_HEAVY), Some(0));
        run(w, 26, 0, 0);
        hp - w.fighters[1].hp
    };
    let mut w = inverted(with(Perk::Drain), FighterKind::Bram, 50.0);
    w.fighters[0].hp = 500;
    blow(&mut w);
    assert!(w.fighters[0].hp > 505);

    let mut w = inverted(with(Perk::Venom), FighterKind::Bram, 50.0);
    blow(&mut w);
    let (hp, venom) = (w.fighters[1].hp, w.fighters[1].venom);
    run(&mut w, 400, 0, 0);
    assert!(venom > 10 && w.fighters[1].venom == 0 && w.fighters[1].hp == hp - venom, "{hp} {venom} {}", w.fighters[1].hp);
    // ...but it does not finish anybody
    w.fighters[1].hp = 3;
    w.fighters[1].venom = 50;
    run(&mut w, 100, 0, 0);
    assert_eq!(w.fighters[1].hp, 1);

    let hurt = |mut w: MatchWorld| {
        let hp = w.fighters[0].hp;
        tap(&mut w, 0, IN_HEAVY, 20);
        hp - w.fighters[0].hp
    };
    let f = with(Perk::Hide);
    assert!(hurt(inverted(f, FighterKind::Bram, 50.0)) < hurt(close(f, FighterKind::Bram, 50.0)));

    let mut w = inverted(with(Perk::Fury), FighterKind::Bram, 50.0);
    let calm = blow(&mut w);
    let mut w = inverted(with(Perk::Fury), FighterKind::Bram, 50.0);
    w.fighters[0].hp = 200;
    assert!(blow(&mut w) > calm);

    let f = with(Perk::Thick);
    let mut w = inverted(f, FighterKind::Kairo, 50.0);
    w.step(Some(IN_HEAVY), Some(0));
    assert_eq!(w.fighters[0].armor, 1);
}

#[test]
fn the_new_bosses_do_what_their_awakening_says() {
    let dash = |awake: bool| {
        let mut w = close(FighterKind::Reves, FighterKind::Bram, 400.0);
        w.fighters[0].power = awake as u8;
        w.fighters[0].power_timer = 700;
        let x = w.fighters[0].x;
        run(&mut w, 1, IN_RIGHT | IN_DASH, 0);
        run(&mut w, 16, 0, 0);
        w.fighters[0].x - x
    };
    assert!(dash(true) > dash(false) * 1.7, "{} {}", dash(true), dash(false));

    let mut w = awakened(FighterKind::Ascua, FighterKind::Kairo, 50.0);
    let hp = w.fighters[1].hp;
    run(&mut w, 1, 0, IN_LIGHT);
    run(&mut w, 12, 0, 0);
    assert!(w.fighters[1].hp < hp && w.fighters[0].hp < w.fighters[0].max_hp);

    let mut lost = 0;
    let mut w = awakened(FighterKind::Bruma, FighterKind::Solis, 260.0);
    for _ in 0..20 {
        w.fighters[0].power_timer = 700;
        w.fighters[0].hp = w.fighters[0].max_hp;
        run(&mut w, 1, 0, IN_SPECIAL);
        run(&mut w, 130, 0, 0);
        w.fighters[0].x = 400.0;
        w.fighters[1].x = 660.0;
        lost += (w.fighters[0].hp == w.fighters[0].max_hp) as u32;
    }
    assert!((4..=16).contains(&lost), "{lost} of 20 shots got lost in the fog");
}

#[test]
fn a_beam_works_with_the_back_of_the_rival_to_the_wall() {
    for f in ALL.into_iter().filter(|f| feral_super(*f) == FeralSuper::Beam) {
        let mut w = inverted(f, FighterKind::Bram, 90.0);
        w.fighters[1].x = ARENA_RIGHT;
        w.fighters[0].x = ARENA_RIGHT - 90.0;
        w.fighters[0].meter = 100;
        let hp = w.fighters[1].hp;
        run(&mut w, 1, IN_SUPER, 0);
        run(&mut w, 200, 0, 0);
        assert!(hp - w.fighters[1].hp > 180, "{f:?}");
    }
}

#[test]
fn a_wild_rival_never_comes_back_and_the_hero_can_answer() {
    let mut w = MatchWorld::with_options(FighterKind::Kairo, FighterKind::Zarek, StageKind::MoonlitSavanna, GameMode::Arcade, 1, 4, 3);
    w.make_wild();
    let mut rounds = 0;
    while w.phase != MatchPhase::MatchEnd {
        if w.round != rounds {
            rounds = w.round;
            assert!(w.fighters[0].power_ready());
        }
        w.step(Some(0), None);
        assert!(w.fighters[1].inverse && w.fighters[1].power > 0);
    }
    assert_eq!(w.winner, 1);
}

/// `cargo test --release sides -- --ignored --nocapture`: the same fighter on both
/// sides, one that only goes inverse against one that only awakens.
#[test]
#[ignore]
fn sides() {
    let (mut all, mut n) = (0, 0);
    for f in ALL {
        let (mut won, mut tries) = (0, 0);
        for seed in 0..240u32 {
            let rival = ALL[(seed as usize) % ALL.len()];
            let me = (seed % 2) as usize;
            let (a, b) = if me == 0 { (f, rival) } else { (rival, f) };
            let mut w = MatchWorld::with_options(a, b, StageKind::SkyPagoda, GameMode::Versus, 1, 4, seed * 7 + 1);
            while w.phase != MatchPhase::MatchEnd {
                w.step(None, None);
                for i in 0..2 {
                    w.fighters[i].turning = i == me;
                }
            }
            won += (w.winner as usize == me) as u32;
            tries += 1;
        }
        println!("{:8} inverse wins {}%", f.id_str(), won * 100 / tries);
        all += won;
        n += tries;
    }
    println!("all {}%", all * 100 / n);
}

// ----------------------------------------------------------------- fusions

/// Phase 2 of a fusion. `beast`: the inverse form commands.
fn fused(p1: FighterKind, p2: FighterKind, gap: f32, beast: bool) -> MatchWorld {
    let mut w = awakened(p1, p2, gap);
    let f = &mut w.fighters[0];
    f.power = 2;
    f.inverse = beast;
    f.fused = true;
    f.power_timer = f.power_total();
    w
}

#[test]
fn the_other_button_fuses_and_the_first_form_commands() {
    for f in ALL {
        for (first, second, form) in [(IN_INVERT, IN_POWER, Form::InverseFirst), (IN_POWER, IN_INVERT, Form::AwakeFirst)] {
            let mut w = close(f, FighterKind::Bram, 200.0);
            w.fighters[0].spirit = SPIRIT_MAX;
            tap(&mut w, first, 0, 60);
            assert!(!w.fighters[0].is_fused());
            w.fighters[0].spirit = SPIRIT_MAX;
            let left = [first, second].map(|b| {
                let mut w = w.clone();
                tap(&mut w, b, 0, 60);
                (w.fighters[0].form(), w.fighters[0].power_timer)
            });
            assert_ne!(left[0].0, form, "{f:?}: its own button does not fuse");
            assert_eq!(left[1].0, form, "{f:?}");
            assert!(left[1].1.abs_diff(left[0].1 + FUSED_TIME) < 8, "{left:?}");

            // Full once more: either button goes up, and it is still the same fusion
            tap(&mut w, second, 0, 60);
            for b in [first, second] {
                let mut w = w.clone();
                w.fighters[0].spirit = SPIRIT_MAX;
                tap(&mut w, b, 0, 60);
                assert_eq!((w.fighters[0].form(), w.fighters[0].power), (form, 3), "{f:?}");
            }
            // It goes on in the next round, and ends
            w.fighters[1].hp = 1;
            w.fighters[1].x = w.fighters[0].x + 50.0;
            tap(&mut w, IN_LIGHT, 0, 20);
            while w.phase != MatchPhase::Fight {
                w.step(Some(0), Some(0));
            }
            assert_eq!((w.round, w.fighters[0].form()), (2, form));
            run(&mut w, LEVELS[1].frames as u32 + FUSED_TIME as u32, 0, 0);
            assert_eq!((w.fighters[0].form(), w.fighters[0].inverse), (Form::Usual, false));
        }
    }
}

#[test]
fn every_fusion_has_powers_of_its_own() {
    let all: Vec<_> = ALL.into_iter().flat_map(fusions).map(|f| (f.echoes, f.best)).collect();
    for f in ALL {
        let [a, b] = fusions(f);
        assert!(a.echoes != b.echoes && a.best != b.best && a.echoes[0] != a.echoes[1] && b.echoes[0] != b.echoes[1], "{f:?}");
        assert_ne!(gift_of(f), perk_of(f), "{f:?}");
        let [awake, inverse] = touches(f);
        assert_ne!(awake, inverse, "{f:?}");
    }
    assert_eq!(all.len(), 36);
}

/// From how far the echo of a move can find the rival.
fn echo_gap(e: Echo) -> f32 {
    match e {
        Echo::Twin | Echo::Halo | Echo::Mine => 74.0,
        _ => 170.0,
    }
}

#[test]
fn every_power_of_a_fusion_has_its_echo() {
    for f in ALL {
        for beast in [true, false] {
            let fusion = &fusions(f)[!beast as usize];
            for (k, buttons) in [IN_SPECIAL, IN_DOWN | IN_SPECIAL].into_iter().enumerate() {
                let e = fusion.echoes[k];
                let dealt = |fused_: bool, guard: u32| {
                    let mut w = fused(f, FighterKind::Bram, echo_gap(e), beast);
                    w.fighters[0].fused = fused_;
                    let hp = w.fighters[1].hp;
                    w.step(Some(buttons), Some(guard));
                    let mut echoes = 0;
                    for _ in 0..240 {
                        w.step(Some(0), Some(guard));
                        echoes = echoes.max(w.projectiles.iter().filter(|p| p.is_echo()).count());
                        assert!(w.projectiles.iter().all(|p| !p.is_echo() || p.second == (k == 1)));
                    }
                    assert!(w.fighters[0].can_act() && w.projectiles.iter().all(|p| !p.is_echo()), "{f:?} {beast} {e:?} ends {:?} {:?} {:?}", w.fighters[0].action, w.phase, w.projectiles);
                    (echoes, hp - w.fighters[1].hp)
                };
                let (echoes, clean) = dealt(true, 0);
                assert!(echoes > 0, "{f:?} {beast} {e:?}");
                assert_eq!(dealt(false, 0).0, 0);
                assert!((60..=430).contains(&clean), "{f:?} {beast} {k} {e:?} takes {clean}");
                let best = [IN_RIGHT, IN_LEFT, IN_RIGHT | IN_DOWN, IN_UP].into_iter().map(|g| dealt(true, g).1).min().unwrap();
                assert!(best <= 200 && best < clean, "{f:?} {beast} {k} {e:?} blocked takes {best} of {clean}");
            }
            // In the air too
            let mut w = fused(f, FighterKind::Bram, 90.0, beast);
            run(&mut w, 14, IN_UP, 0);
            run(&mut w, 2, IN_DOWN | IN_SPECIAL, 0);
            assert_eq!(w.fighters[0].action, Action::AirPower);
            let mut seen = false;
            for _ in 0..30 {
                w.step(Some(0), Some(0));
                seen |= w.projectiles.iter().any(|p| p.is_echo());
            }
            assert!(seen, "{f:?} {beast} in the air");
        }
    }
}

#[test]
fn the_super_of_a_fusion_reaches_everywhere_and_can_be_blocked() {
    for f in ALL {
        for beast in [true, false] {
            let best = fusions(f)[!beast as usize].best;
            let cast = |gap: f32, x: f32, down: u32, guard: u32| {
                let mut w = fused(f, FighterKind::Bram, gap, beast);
                w.fighters[0].x = x;
                w.fighters[1].x = x + gap;
                w.fighters[0].meter = 100;
                let hp = w.fighters[1].hp;
                w.step(Some(IN_SUPER | down), Some(guard));
                let done = w.fighters[0].action;
                run(&mut w, 260, 0, guard);
                assert!(w.projectiles.is_empty() && w.fighters[0].can_act(), "{f:?} {best:?} {:?} {:?}", w.projectiles, w.fighters[0].action);
                (done, hp - w.fighters[1].hp)
            };
            for (gap, x) in [(60.0, 500.0), (200.0, 300.0), (420.0, 300.0), (100.0, ARENA_RIGHT - 100.0), (500.0, ARENA_LEFT)] {
                let (done, dealt) = cast(gap, x, 0, 0);
                assert_eq!(done, Action::Fused);
                assert!((440..=620).contains(&dealt), "{f:?} {best:?} at {gap}, {x}: {dealt}");
                let guarded = [IN_RIGHT, IN_LEFT].map(|g| cast(gap, x, 0, g).1).into_iter().min().unwrap();
                assert!(guarded < dealt / 2, "{f:?} {best:?} at {gap}: {guarded} through a block");
            }
            // And the Ultra is still there
            assert_eq!(cast(200.0, 300.0, IN_DOWN, 0).0, Action::Ultra);
        }
    }
}

#[test]
fn every_form_hits_in_its_own_way() {
    let blow = |w: &MatchWorld, input: u32| {
        let mut w = w.clone();
        let hp = w.fighters[1].hp;
        w.step(Some(input), Some(0));
        let touch = w.fighters[0].touch(w.fighters[0].action);
        let start = w.frame;
        let (mut hits, mut first, mut air, mut near) = (0, 0, false, w.fighters[1].x);
        for _ in 0..80 {
            w.step(Some(0), Some(0));
            // Not by its health: a poisoned wound goes on taking it
            if w.events.iter().any(|e| e.starts_with("hit_")) {
                hits += 1;
                if first == 0 {
                    first = w.frame - start;
                }
            }
            air |= w.fighters[1].y < GROUND_Y - 10.0;
            near = near.min(w.fighters[1].x);
        }
        assert!(w.fighters[0].can_act());
        (touch, hits, first, air, near, hp - w.fighters[1].hp)
    };
    for f in ALL {
        let [awake, inverse] = touches(f);
        let forms = [
            (awakened(f, FighterKind::Bram, 46.0), awake, awake),
            (inverted(f, FighterKind::Bram, 46.0), inverse, inverse),
            (fused(f, FighterKind::Bram, 46.0, true), awake, inverse),
            (fused(f, FighterKind::Bram, 46.0, false), inverse, awake),
        ];
        let usual = close(f, FighterKind::Bram, 46.0);
        assert_eq!(blow(&usual, IN_HEAVY).0, None);
        for (w, light, heavy) in forms {
            for (input, want) in [(IN_LIGHT, light), (IN_DOWN | IN_LIGHT, light), (IN_HEAVY, heavy), (IN_DOWN | IN_HEAVY, heavy)] {
                let (touch, hits, first, air, _, dealt) = blow(&w, input);
                let plain = blow(&usual, input);
                assert_eq!(touch, Some(want), "{f:?}");
                assert!(dealt > plain.5, "{f:?} {want:?} {input}: {dealt} and {} before", plain.5);
                match want {
                    Touch::Double => assert_eq!(hits, 2, "{f:?} {input}"),
                    Touch::Swift => assert!(first < plain.2, "{f:?} {input}"),
                    Touch::Rising if input == IN_HEAVY => assert!(air && !plain.3, "{f:?}"),
                    Touch::Hook if input == IN_HEAVY => {
                        // From farther, where there is room to pull
                        let mut w = w.clone();
                        w.fighters[1].x = 568.0;
                        assert!(blow(&w, input).4 < 566.0, "{f:?}");
                    }
                    Touch::Breaker if input == IN_HEAVY => assert!(first > plain.2),
                    _ => assert_eq!(hits, 1, "{f:?} {want:?} {input}"),
                }
            }
        }
    }
}

/// The same as `an_awakened_fighter_has_no_endless_combo`, for the fusions.
#[test]
fn a_fusion_has_no_endless_combo() {
    for (f, beast) in ALL.into_iter().flat_map(|f| [(f, false), (f, true)]) {
        // The last ones take turns, as a good player would
        let mashed = [IN_SPECIAL, IN_DOWN | IN_SPECIAL, IN_HEAVY, IN_LIGHT, IN_DOWN | IN_LIGHT, IN_RIGHT | IN_SPECIAL].map(|b| [b, b]);
        for turns in mashed.into_iter().chain([[IN_LIGHT, IN_HEAVY], [IN_DOWN | IN_LIGHT, IN_HEAVY], [IN_LIGHT, IN_DOWN | IN_HEAVY], [IN_HEAVY, IN_SPECIAL]]) {
            for gap in [50.0, 120.0, 220.0] {
                for beat in [2, 5, 9, 14] {
                    let mut w = fused(f, FighterKind::Bram, gap, beast);
                    let mut worst = 0;
                    for k in 0..LEVELS[1].frames as u32 {
                        let input = turns[(k / beat % 2) as usize];
                        let hold = input & !IN_BUTTONS;
                        w.step(Some(if k % beat == 0 { input } else { hold }), Some(IN_RIGHT));
                        worst = worst.max(w.fighters[1].combo_hits);
                        if w.phase != MatchPhase::Fight {
                            break;
                        }
                    }
                    assert!(worst <= 9, "{f:?} beast {beast} {turns:?} gap {gap} beat {beat}: {worst} hits");
                }
            }
        }
    }
}

#[test]
fn the_cpu_fuses_both_ways_and_uses_what_it_gets() {
    let mut forms = [0, 0];
    let mut seen = std::collections::HashSet::new();
    for (i, a) in ALL.into_iter().enumerate() {
        for seed in 0..3 {
            let mut w = MatchWorld::with_options(a, ALL[(i + 5) % ALL.len()], StageKind::SkyPagoda, GameMode::Versus, 2, 4, 21 + seed);
            while w.phase != MatchPhase::MatchEnd {
                w.step(None, None);
                for f in w.fighters.iter().filter(|f| f.is_fused()) {
                    seen.insert(f.action.as_str());
                    if f.action == Action::Power && f.action_frame == POWER_BURST && w.hitstop == 14 {
                        forms[!f.inverse as usize] += 1;
                    }
                }
            }
        }
    }
    assert!(forms[0] > 8 && forms[1] > 8, "{forms:?}");
    for action in ["fused", "ultra", "special", "skill", "feral", "feral_skill", "heavy", "light"] {
        assert!(seen.contains(action), "{action}");
    }
}

/// `cargo test --release fusions_side -- --ignored --nocapture`: one that only wants to
/// fuse in one of its two ways, against everybody else. Both have to be worth it.
#[test]
#[ignore]
fn fusions_side() {
    let mut all = [0, 0];
    for f in ALL {
        let mut line = String::new();
        for (k, beast) in [true, false].into_iter().enumerate() {
            let mut won = 0;
            const N: u32 = 340;
            for seed in 0..N {
                let rival = ALL[(seed as usize) % ALL.len()];
                let me = (seed / 18 % 2) as usize;
                let (a, b) = if me == 0 { (f, rival) } else { (rival, f) };
                let mut w = MatchWorld::with_options(a, b, StageKind::SkyPagoda, GameMode::Versus, 1, 4, seed * 7 + 1);
                while w.phase != MatchPhase::MatchEnd {
                    w.step(None, None);
                    let g = &mut w.fighters[me];
                    g.turning = beast;
                    g.fusing = g.power > 0;
                }
                won += (w.winner as usize == me) as u32;
            }
            line += &format!(" {:4}%", won * 100 / N);
            all[k] += won * 100 / N;
        }
        println!("{:8} inverse first, awake first:{line}", f.id_str());
    }
    println!("all {} {}", all[0] / ALL.len() as u32, all[1] / ALL.len() as u32);
}

// ------------------------------------------------------------ forged fighters

/// Wins out of `n` of a mix (head, body, core) against everybody, from both sides.
fn forged_wins([head, body, core]: [FighterKind; 3], n: u32, level: u8) -> u32 {
    (0..n)
        .filter(|&seed| {
            let rival = ALL[seed as usize % ALL.len()];
            let me = (seed / ALL.len() as u32 % 2) as usize;
            let (a, b) = if me == 0 { (body, rival) } else { (rival, body) };
            let mut w = MatchWorld::with_options(a, b, StageKind::SkyPagoda, GameMode::Versus, 1, level, seed * 7 + 1);
            w.forge(me, head, core);
            while w.phase != MatchPhase::MatchEnd {
                w.step(None, None);
            }
            w.winner as usize == me
        })
        .count() as u32
}

/// Every mix there is, in as many threads as the computer has. `f` answers a number for each one.
fn every_mix(f: impl Fn([FighterKind; 3]) -> u32 + Sync) -> Vec<([FighterKind; 3], u32)> {
    let mixes: Vec<_> = ALL.into_iter().flat_map(|h| ALL.into_iter().flat_map(move |b| ALL.into_iter().map(move |c| [h, b, c]))).collect();
    let threads = std::thread::available_parallelism().map_or(4, |n| n.get());
    std::thread::scope(|s| {
        let (mixes, f) = (&mixes, &f);
        let jobs: Vec<_> = (0..threads).map(|t| s.spawn(move || mixes.iter().skip(t).step_by(threads).map(|&m| (m, f(m))).collect::<Vec<_>>())).collect();
        jobs.into_iter().flat_map(|j| j.join().unwrap()).collect()
    })
}

/// `cargo test --release forged_balance -- --ignored --nocapture`: every mix against the
/// fighters of one piece. With `FORGED_CSV=file` it leaves the wins there, to tune `WEIGHT`.
#[test]
#[ignore]
fn forged_balance() {
    let n: u32 = std::env::var("FORGED_N").ok().and_then(|v| v.parse().ok()).unwrap_or(36);
    let mut all = every_mix(|m| forged_wins(m, n, 4));
    if let Ok(path) = std::env::var("FORGED_CSV") {
        let lines: Vec<_> = all.iter().map(|([h, b, c], won)| format!("{},{},{},{won},{n}", *h as u8, *b as u8, *c as u8)).collect();
        std::fs::write(path, lines.join("\n")).unwrap();
    }
    all.sort_by_key(|m| m.1);
    let rate = |k: usize| all[k].1 * 100 / n;
    println!("worst {}%, 1 in 20 below {}%, half {}%, 1 in 20 above {}%, best {}%", rate(0), rate(all.len() / 20), rate(all.len() / 2), rate(all.len() * 19 / 20), rate(all.len() - 1));
    for (m, won) in all.iter().take(12).chain(all.iter().rev().take(12)) {
        println!("{:3}% {}", won * 100 / n, m.map(|k| k.id_str()).join(" "));
    }
}

/// The longest string of hits that a forged fighter gets by mashing, against somebody that
/// only wants to block, and what did it.
fn longest_mash([head, body, core]: [FighterKind; 3], thorough: bool) -> (u16, String) {
    let mut worst = (0, String::new());
    // Not awakened, awakened, inverse and the two fusions
    for (form, (power, inverse, both)) in [(0, false, false), (1, false, false), (3, false, false), (1, true, false), (3, true, false), (2, true, true), (2, false, true)].into_iter().enumerate() {
        let single = [IN_SPECIAL, IN_DOWN | IN_SPECIAL, IN_HEAVY, IN_LIGHT, IN_DOWN | IN_LIGHT, IN_RIGHT | IN_SPECIAL].map(|b| [b, b]);
        for turns in single.into_iter().chain([[IN_LIGHT, IN_HEAVY], [IN_DOWN | IN_LIGHT, IN_HEAVY], [IN_LIGHT, IN_DOWN | IN_HEAVY], [IN_HEAVY, IN_SPECIAL], [IN_HEAVY, IN_DOWN | IN_SPECIAL]]) {
            for gap in if thorough { vec![50.0, 120.0, 220.0] } else { vec![50.0] } {
                for beat in if thorough { vec![2, 5, 9, 14] } else { vec![5, 9] } {
                    let mut w = awakened(body, FighterKind::Bram, gap);
                    w.forge(0, head, core);
                    let f = &mut w.fighters[0];
                    (f.power, f.inverse, f.fused) = (power, inverse, both);
                    f.power_timer = f.power_total();
                    for k in 0..600u32 {
                        let input = turns[(k / beat % 2) as usize];
                        w.step(Some(if k % beat == 0 { input } else { input & !IN_BUTTONS }), Some(IN_RIGHT));
                        let hits = w.fighters[1].combo_hits;
                        if hits > worst.0 {
                            worst = (hits, format!("form {form} {turns:?} gap {gap} beat {beat}"));
                        }
                        if w.phase != MatchPhase::Fight {
                            break;
                        }
                    }
                }
            }
        }
    }
    worst
}

/// `cargo test --release forged_combos -- --ignored --nocapture`: the same for every mix there is.
#[test]
#[ignore]
fn forged_combos() {
    let mut all = every_mix(|m| longest_mash(m, true).0 as u32);
    all.sort_by_key(|m| std::cmp::Reverse(m.1));
    for (m, hits) in all.iter().take(20) {
        println!("{hits} hits: {} {}", m.map(|k| k.id_str()).join(" "), longest_mash(*m, true).1);
    }
    assert!(all[0].1 <= 9, "{} hits", all[0].1);
}

/// A few mixes, always the same ones, with every fighter in every part.
fn some_mixes() -> impl Iterator<Item = [FighterKind; 3]> {
    (0..ALL.len()).flat_map(|i| [(5, 11), (7, 1), (13, 4)].map(|(b, c)| [ALL[i], ALL[(i + b) % ALL.len()], ALL[(i * 5 + c) % ALL.len()]]))
}

#[test]
fn forging_a_fighter_with_its_own_parts_changes_nothing() {
    for f in ALL {
        let play = |forged: bool| {
            let mut w = MatchWorld::with_options(f, FighterKind::Bram, StageKind::SkyPagoda, GameMode::Versus, 1, 4, 5);
            if forged {
                w.forge(0, f, f);
            }
            for _ in 0..4000 {
                w.step(None, None);
            }
            w.to_json()
        };
        assert_eq!(play(false), play(true), "{f:?}");
    }
}

/// Each part brings what it says, in the usual form and in the others, and round after round.
#[test]
fn each_part_of_a_forged_fighter_brings_its_own() {
    for mix in some_mixes() {
        let [head, body, core] = mix;
        for (power, inverse, both) in [(0, false, false), (2, false, false), (2, true, false), (2, true, true), (2, false, true)] {
            let world = |forged: bool, who: FighterKind| {
                let mut w = awakened(who, FighterKind::Bram, 120.0);
                if forged {
                    w.forge(0, head, core);
                }
                let f = &mut w.fighters[0];
                (f.power, f.inverse, f.fused) = (power, inverse, both);
                f.power_timer = f.power_total().max(1);
                f.meter = 100;
                w
            };
            for (input, owner) in [(IN_LIGHT, body), (IN_HEAVY, body), (IN_DOWN | IN_HEAVY, body), (IN_SPECIAL, core), (IN_DOWN | IN_SPECIAL, core), (IN_SUPER, head), (IN_DOWN | IN_SUPER, head)] {
                let does = |mut w: MatchWorld| {
                    // A dash and X would be a Super too, but nobody presses both here
                    w.step(Some(input), Some(0));
                    let f = &w.fighters[0];
                    (f.action, f.action_total, crate::inverse::style_of(f.part(f.action), f.action))
                };
                assert_eq!(does(world(true, body)), does(world(false, owner)), "{mix:?} power {power} inverse {inverse} fused {both} {input}");
            }
        }
        let mut w = MatchWorld::with_options(FighterKind::Bram, body, StageKind::SkyPagoda, GameMode::Versus, 1, 4, 3);
        w.forge(1, head, core);
        assert_eq!(w.fighters[1].max_hp, body.spec().max_hp);
        while w.phase != MatchPhase::MatchEnd {
            w.step(None, None);
            let f = &w.fighters[1];
            assert_eq!([f.head, f.kind, f.core], mix);
        }
        assert!(w.to_json().contains(&format!("\"kind\":\"{}_{}_{}\"", head.id_str(), body.id_str(), core.id_str())) || (head == body && body == core));
    }
}

/// The awakening of any head does something, whatever the powers are.
#[test]
fn every_head_gives_something_when_it_awakens() {
    for mix in some_mixes() {
        let [head, body, core] = mix;
        let mut w = awakened(body, FighterKind::Bram, 120.0);
        w.forge(0, head, core);
        let f = &w.fighters[0];
        assert!(f.awakened_as(head) || f.lent_gift().is_some_and(|p| f.has_perk(p)), "{mix:?}");
    }
}

/// A sample of what `forged_combos` and `forged_balance` measure for all of them.
#[test]
fn no_forged_fighter_is_endless_or_hopeless() {
    let mut rates = Vec::new();
    for mix in some_mixes() {
        let (hits, how) = longest_mash(mix, false);
        assert!(hits <= 9, "{mix:?}: {hits} hits, {how}");
        rates.push((forged_wins(mix, 72, 4) * 100 / 72, mix));
    }
    rates.sort_by_key(|r| r.0);
    assert!(rates[0].0 >= 25 && rates[rates.len() - 1].0 <= 75, "{:?} {:?}", rates[0], rates[rates.len() - 1]);
}
