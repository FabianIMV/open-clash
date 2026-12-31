// ============================================================================
// Tests of the giants (`giant.rs`): calling them, what they take and give, the
// duel of two of them, and how much they weigh in a match.
// ============================================================================

use crate::giant::*;
use crate::power::LEVELS;
use crate::types::*;

const ALL: [FighterKind; FighterKind::COUNT] = FighterKind::ALL;

fn place(p1: FighterKind, p2: FighterKind, gap: f32) -> MatchWorld {
    let mut w = MatchWorld::new(p1, p2, StageKind::SkyPagoda, GameMode::Versus, 2);
    w.phase = MatchPhase::Fight;
    w.fighters[0].x = 540.0 - gap * 0.5;
    w.fighters[1].x = 540.0 + gap * 0.5;
    w
}

fn run(w: &mut MatchWorld, frames: u32, p1: u32, p2: u32) {
    for _ in 0..frames {
        w.step(Some(p1), Some(p2));
    }
}

/// With its giant already standing. The rival is put where it was told.
fn called(p1: FighterKind, p2: FighterKind, gap: f32) -> MatchWorld {
    let mut w = place(p1, p2, 420.0);
    w.fighters[0].meter = CALL_COST;
    run(&mut w, 1, IN_GIANT, 0);
    run(&mut w, 100, 0, 0);
    assert_eq!(w.giants[0].stand, Stand::Standing, "{p1:?}");
    w.fighters[0].x = 540.0 - gap * 0.5;
    w.fighters[1].x = 540.0 + gap * 0.5;
    w
}

#[test]
fn half_a_bar_calls_a_giant_and_it_leaves_on_its_own() {
    for f in ALL {
        let mut w = place(f, FighterKind::Bram, 420.0);
        w.fighters[0].meter = CALL_COST - 1;
        run(&mut w, 20, IN_GIANT, 0);
        assert!(!w.giants[0].is_out(), "{f:?}: not enough");
        w.fighters[0].meter = 70;
        run(&mut w, 1, 0, 0);
        run(&mut w, 1, IN_GIANT, 0);
        assert_eq!((w.fighters[0].action, w.fighters[0].meter), (Action::Call, 70 - CALL_COST), "{f:?}");
        run(&mut w, 100, 0, 0);
        assert_eq!(w.giants[0].stand, Stand::Standing, "{f:?}");
        run(&mut w, STAYS as u32 + 60, 0, 0);
        assert!(!w.giants[0].is_out(), "{f:?}: it stays");
        // It has to rest before it comes again
        w.fighters[0].meter = 100;
        run(&mut w, 1, IN_GIANT, 0);
        run(&mut w, 1, 0, 0);
        assert!(!w.giants[0].is_out(), "{f:?}: too soon");
        run(&mut w, REST as u32, 0, 0);
        run(&mut w, 1, IN_GIANT, 0);
        assert!(w.giants[0].is_out(), "{f:?}: again");
    }
}

/// The giant of a forged fighter is that of its core, whoever gives the rest.
#[test]
fn a_forged_fighter_calls_the_giant_of_its_core() {
    for (i, core) in ALL.into_iter().enumerate() {
        let (head, body) = (ALL[(i + 5) % ALL.len()], ALL[(i + 11) % ALL.len()]);
        let strikes = |mut w: MatchWorld| {
            w.fighters[0].meter = CALL_COST;
            run(&mut w, 1, IN_GIANT, 0);
            run(&mut w, 100, 0, 0);
            let health = w.giants[0].max_hp;
            run(&mut w, 1, IN_GIANT, 0);
            let p = w.projectiles.iter().find(|p| p.kind == shot::BLOW).expect("a blow");
            (health, p.w, p.h, p.delay, p.hits, p.dmg)
        };
        let mut forged = place(body, FighterKind::Bram, 200.0);
        forged.forge(0, head, core);
        assert_eq!(strikes(forged), strikes(place(core, FighterKind::Bram, 200.0)), "{head:?} {body:?} {core:?}");
    }
}

/// A place from which each blow lands.
fn blow_gap(f: FighterKind) -> f32 {
    if giant_of(f).0 == Blow::Grasp { 260.0 } else { 170.0 }
}

#[test]
fn every_giant_lands_its_blow_and_it_can_be_blocked() {
    for f in ALL {
        for guard in [false, true] {
            let mut w = called(f, FighterKind::Bram, blow_gap(f));
            let hp = w.fighters[1].hp;
            let hold = if guard { IN_RIGHT } else { 0 };
            // Holding the guard would walk away: only when it is about to land
            run(&mut w, 1, IN_GIANT, 0);
            assert_eq!(w.giants[0].stand, Stand::Striking, "{f:?}");
            let mut low = hp;
            for k in 0..90 {
                w.step(Some(0), Some(if k > 18 { hold } else { 0 }));
                low = low.min(w.fighters[1].hp);
            }
            let hurt = hp - low;
            assert!(if guard { (1..40).contains(&hurt) } else { (60..160).contains(&hurt) }, "{f:?} guard {guard}: {hurt}");
            assert_eq!(w.giants[0].stand, Stand::Standing, "{f:?}");
        }
    }
}

#[test]
fn a_sweep_is_jumped_a_cut_is_ducked_and_a_grasp_pulls() {
    for f in ALL {
        let mut w = called(f, FighterKind::Bram, blow_gap(f));
        let (hp, x) = (w.fighters[1].hp, w.fighters[1].x);
        run(&mut w, 1, IN_GIANT, 0);
        match giant_of(f).0 {
            Blow::Sweep => {
                run(&mut w, 8, 0, 0);
                run(&mut w, 30, 0, IN_UP);
                assert_eq!(w.fighters[1].hp, hp, "{f:?}");
            }
            Blow::Cut => {
                run(&mut w, 40, 0, IN_DOWN);
                assert_eq!(w.fighters[1].hp, hp, "{f:?}");
            }
            Blow::Grasp => {
                run(&mut w, 80, 0, 0);
                assert!(w.fighters[1].x < x - 100.0, "{f:?}: {x} {}", w.fighters[1].x);
            }
            _ => {}
        }
    }
}

#[test]
fn the_wrath_reaches_and_the_giant_goes_away() {
    for f in ALL {
        let mut w = called(f, FighterKind::Bram, 200.0);
        let mut low = w.fighters[1].hp;
        let hp = low;
        run(&mut w, 1, IN_GIANT | IN_DOWN, 0);
        assert_eq!(w.giants[0].stand, Stand::Wrath, "{f:?}");
        for _ in 0..200 {
            w.step(Some(0), Some(0));
            low = low.min(w.fighters[1].hp);
        }
        assert!((130..330).contains(&(hp - low)), "{f:?}: {}", hp - low);
        assert!(!w.giants[0].is_out(), "{f:?}");
        // Blocked, it only scratches
        let mut w = called(f, FighterKind::Bram, 200.0);
        run(&mut w, 1, IN_GIANT | IN_DOWN, 0);
        run(&mut w, 200, 0, IN_RIGHT);
        assert!(hp - w.fighters[1].hp < 80, "{f:?}: {}", hp - w.fighters[1].hp);
    }
}

#[test]
fn it_takes_blows_until_it_breaks() {
    for f in ALL {
        let hurt = |giant: bool| {
            let mut w = called(f, FighterKind::Bram, 50.0);
            if !giant {
                w.giants[0] = Giant::default();
            }
            let hp = w.fighters[0].hp;
            run(&mut w, 1, 0, IN_HEAVY);
            run(&mut w, 40, 0, 0);
            hp - w.fighters[0].hp
        };
        let (alone, with) = (hurt(false), hurt(true));
        assert!(with > 0 && with < alone * 3 / 4, "{f:?}: {alone} {with}");
        let mut w = called(f, FighterKind::Bram, 50.0);
        let mut blows = 0;
        while w.giants[0].stands() && blows < 30 {
            w.fighters[0].hp = w.fighters[0].max_hp;
            w.fighters[1].x = w.fighters[0].x + 50.0;
            w.giants[0].timer = STAYS;
            run(&mut w, 1, 0, IN_HEAVY);
            run(&mut w, 100, 0, 0);
            blows += 1;
        }
        assert!((3..=8).contains(&blows), "{f:?}: {blows} blows");
    }
}

fn both(p1: FighterKind, p2: FighterKind) -> MatchWorld {
    let mut w = place(p1, p2, 420.0);
    w.fighters[0].meter = CALL_COST;
    run(&mut w, 1, IN_GIANT, 0);
    run(&mut w, 80, 0, 0);
    // To answer costs half
    w.fighters[1].meter = ANSWER_COST;
    run(&mut w, 1, 0, IN_GIANT);
    run(&mut w, 100, 0, 0);
    assert!(w.giants.iter().all(|g| g.stands()));
    w
}

#[test]
fn two_giants_have_a_duel_and_whoever_pushes_more_wins() {
    for f in ALL {
        for winner in 0..2usize {
            let mut w = both(f, FighterKind::Cora);
            let hp = w.fighters[1 - winner].hp;
            run(&mut w, 1, IN_GIANT, 0);
            assert!(w.duel > 0, "{f:?}");
            let mut frames = 0;
            while w.duel > 0 {
                let mut keys = [0, 0];
                keys[winner] = if frames % 6 < 3 { IN_LIGHT } else { 0 };
                keys[1 - winner] = if frames % 12 < 6 { IN_HEAVY } else { 0 };
                w.step(Some(keys[0]), Some(keys[1]));
                frames += 1;
                assert!(frames <= DUEL_FRAMES as u32 + 2);
            }
            assert_eq!(w.giants[1 - winner].stand, Stand::Broken, "{f:?} {winner}");
            assert!(w.giants[winner].stands(), "{f:?} {winner}");
            assert!(w.fighters[1 - winner].hp < hp && w.fighters[winner].hp == w.fighters[winner].max_hp);
        }
        // Nobody pushes: both break
        let mut w = both(f, FighterKind::Cora);
        run(&mut w, 1, 0, IN_GIANT);
        run(&mut w, DUEL_FRAMES as u32 + 20, 0, 0);
        assert!(w.duel == 0 && w.giants.iter().all(|g| !g.stands()), "{f:?}");
        assert!(w.fighters.iter().all(|g| g.hp > 0));
    }
}

/// With its giant out in any form, whoever knows how to use it cannot keep the rival up.
#[test]
fn a_giant_gives_no_endless_combo() {
    let mut most = 0;
    for f in ALL {
        for form in 0..5 {
            for turns in [[IN_LIGHT, IN_HEAVY], [IN_HEAVY, IN_SPECIAL], [IN_SPECIAL, IN_LIGHT], [IN_DOWN | IN_SPECIAL, IN_HEAVY]] {
                for gap in [50.0, 170.0] {
                    for beat in [4, 9] {
                        let mut w = called(f, FighterKind::Bram, gap);
                        let me = &mut w.fighters[0];
                        me.power = [0, 1, 1, 3, 3][form];
                        me.inverse = form == 2 || form == 4;
                        me.fused = form > 2;
                        me.power_timer = LEVELS[0].frames;
                        let mut worst = 0;
                        for k in 0..STAYS as u32 {
                            let input = turns[(k / beat % 2) as usize];
                            let press = if k % beat == 0 { input } else { input & !IN_BUTTONS };
                            w.giants[0].hp = w.giants[0].max_hp;
                            // Never with down: that would be the end of it
                            let giant = if k % 3 == 0 && input & IN_DOWN == 0 { IN_GIANT } else { 0 };
                            w.step(Some(press | giant), Some(IN_RIGHT));
                            worst = worst.max(w.fighters[1].combo_hits);
                            if w.phase != MatchPhase::Fight {
                                break;
                            }
                        }
                        most = most.max(worst);
                        assert!(worst <= 11, "{f:?} form {form} {turns:?} gap {gap} beat {beat}: {worst} hits");
                    }
                }
            }
        }
    }
    println!("longest: {most}");
}

#[test]
fn the_cpu_calls_strikes_and_has_duels() {
    let (mut calls, mut blows, mut wraths, mut duels, mut first, mut rounds) = (0, 0, 0, 0, 0u32, 0u32);
    for (i, a) in ALL.into_iter().enumerate() {
        let mut w = MatchWorld::with_options(a, ALL[(i + 7) % ALL.len()], StageKind::SkyPagoda, GameMode::Versus, 1, 4, 5);
        let mut round = 0;
        while w.phase != MatchPhase::MatchEnd {
            let before = (w.giants, w.duel);
            w.step(None, None);
            for k in 0..2 {
                let new = |s: Stand| (w.giants[k].stand == s && before.0[k].stand != s) as u32;
                calls += new(Stand::Rising);
                blows += new(Stand::Striking);
                wraths += new(Stand::Wrath);
                if new(Stand::Rising) > 0 && round != w.round {
                    round = w.round;
                    first += ROUND_TIME_FRAMES - w.timer;
                    rounds += 1;
                }
            }
            duels += (w.duel == 1 || (w.duel == 2 && before.1 == 0)) as u32;
        }
    }
    println!("{calls} calls, {blows} blows, {wraths} wraths, {duels} duels; the first one of a round at {} s", first / rounds.max(1) / 60);
    assert!(calls > 30 && blows > 40 && wraths > 8 && duels > 3);
}

/// `cargo test --release giants_side -- --ignored --nocapture`: a CPU that calls its giant against
/// one that never does. It has to be worth it, and no more than that; and the same for each kind.
#[test]
#[ignore]
fn giants_side() {
    let mut all = 0;
    const N: u32 = 340;
    for f in ALL {
        let mut won = 0;
        for seed in 0..N {
            let rival = ALL[(seed as usize) % ALL.len()];
            let me = (seed / 18 % 2) as usize;
            let (a, b) = if me == 0 { (f, rival) } else { (rival, f) };
            let mut w = MatchWorld::with_options(a, b, StageKind::SkyPagoda, GameMode::Versus, 1, 4, seed * 7 + 1);
            while w.phase != MatchPhase::MatchEnd {
                w.giants[1 - me].rest = 60;
                w.step(None, None);
            }
            won += (w.winner as usize == me) as u32;
        }
        println!("{:8} {:?}: {}%", f.id_str(), giant_of(f), won * 100 / N);
        all += won * 100 / N;
    }
    println!("all {}", all / ALL.len() as u32);
}
