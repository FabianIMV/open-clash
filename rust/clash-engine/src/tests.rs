use crate::moves::{hit_at, last_active, total, Level};
use crate::types::*;

const ALL: [FighterKind; 7] = [
    FighterKind::Kairo,
    FighterKind::Bram,
    FighterKind::Vesper,
    FighterKind::Cora,
    FighterKind::Solis,
    FighterKind::Umbra,
    FighterKind::Rumbo,
];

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
            Action::AirHeavy, Action::Special, Action::Skill, Action::Super,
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
    for f in [FighterKind::Vesper, FighterKind::Solis, FighterKind::Umbra, FighterKind::Rumbo] {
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
        let b = ALL[(i + 2) % 7];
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
        let f = ALL[seed as usize % 7];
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

/// `cargo test --release balance -- --ignored --nocapture`: every pair of
/// fighters, CPU against CPU, to tune the damage and frame data.
#[test]
#[ignore]
fn balance() {
    let mut rate = [0u32; 7];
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
        println!("{:8} {}%", a.id_str(), rate[a as usize] * 100 / (12 * N));
    }
    println!("{:.1} s per round", frames as f64 / rounds as f64 / 60.0);
}

/// The same as above for the side: neither player may have an advantage.
#[test]
fn neither_side_has_an_advantage() {
    let (mut p1, mut n) = (0, 0);
    for seed in 0..700u32 {
        let f = ALL[seed as usize % 7];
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
