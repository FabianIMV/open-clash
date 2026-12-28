use crate::types::*;

fn advance_to_fight(w: &mut MatchWorld) {
    for _ in 0..100 {
        if w.phase == MatchPhase::Fight {
            break;
        }
        w.step(0, Some(0));
    }
    assert_eq!(w.phase, MatchPhase::Fight);
}

#[test]
fn all_six_fighters_have_valid_specs_and_json() {
    for i in 0..FighterKind::COUNT {
        let f = FighterKind::from_u8(i as u8);
        let s = StageKind::from_u8(i as u8);
        let mut w = MatchWorld::new(f, FighterKind::Umbra, s, GameMode::Versus, 1);
        advance_to_fight(&mut w);
        w.step(IN_LIGHT, Some(0));
        let j = w.to_json();
        assert!(j.starts_with('{') && j.ends_with('}'));
        assert!(j.contains(f.id_str()));
        assert!(j.contains(s.id_str()));
    }
}

#[test]
fn melee_combo_and_cancel_deals_damage_and_builds_meter() {
    let mut w = MatchWorld::new(
        FighterKind::Kairo,
        FighterKind::Bram,
        StageKind::SkyPagoda,
        GameMode::Training,
        0,
    );
    w.fighters[0].x = 340.0;
    w.fighters[1].x = 390.0;
    let hp0 = w.fighters[1].hp;
    w.fighters[0].meter = 0;

    // Light hit
    w.step(IN_LIGHT, Some(0));
    for _ in 0..7 {
        w.step(0, Some(0));
    }
    assert!(w.fighters[1].hp < hp0, "light should hit");
    assert!(w.fighters[0].meter > 0, "light should build meter");

    // Cancel into Heavy
    let hp1 = w.fighters[1].hp;
    w.step(IN_HEAVY, Some(0));
    for _ in 0..18 {
        w.step(0, Some(0));
    }
    assert!(w.fighters[1].hp < hp1, "heavy cancel should hit");
    assert!(w.fighters[1].combo_hits >= 2, "should register 2-hit combo");
}

#[test]
fn holding_back_blocks_and_neutral_y_parries() {
    let mut w = MatchWorld::new(
        FighterKind::Bram,
        FighterKind::Cora,
        StageKind::MoltenAnvil,
        GameMode::Training,
        0,
    );
    w.fighters[0].x = 340.0;
    w.fighters[1].x = 392.0;
    let hp_start = w.fighters[1].hp;

    // P2 holds right (back when facing left) to block P1's light
    w.step(IN_LIGHT, Some(IN_RIGHT));
    for _ in 0..12 {
        w.step(0, Some(IN_RIGHT));
    }
    assert_eq!(w.fighters[1].hp, hp_start, "light attack deals 0 chip on block");

    // Now P2 neutral Y parries P1's heavy
    w.fighters[1].meter = 0;
    w.step(IN_HEAVY, Some(0));
    for _ in 0..6 {
        w.step(0, Some(0));
    }
    w.step(0, Some(IN_DASH)); // active parry window right as heavy connects!
    for _ in 0..15 {
        w.step(0, Some(0));
    }
    assert_eq!(w.fighters[1].hp, hp_start, "parry negates all heavy damage");
    assert!(w.fighters[1].meter >= 20, "perfect parry rewards meter");
}

#[test]
fn projectile_special_hits_from_across_arena() {
    let mut w = MatchWorld::new(
        FighterKind::Vesper,
        FighterKind::Solis,
        StageKind::CyberRooftop,
        GameMode::Training,
        0,
    );
    let hp0 = w.fighters[1].hp;
    w.step(IN_SPECIAL, Some(0));
    for _ in 0..70 {
        w.step(0, Some(0));
    }
    assert!(w.fighters[1].hp < hp0, "Pulse Blade projectile should travel and hit");
}

#[test]
fn super_move_consumes_meter_and_can_ko_to_win_round() {
    let mut w = MatchWorld::new(
        FighterKind::Kairo,
        FighterKind::Vesper,
        StageKind::SkyPagoda,
        GameMode::Versus,
        0,
    );
    advance_to_fight(&mut w);
    w.fighters[0].x = 340.0;
    w.fighters[1].x = 395.0;
    w.fighters[0].meter = 100;
    w.fighters[1].hp = 120;

    w.step(IN_SUPER, Some(0));
    assert_eq!(w.fighters[0].meter, 0, "super consumes 100 meter");
    assert!(w.super_freeze > 0, "super triggers cinematic freeze");

    for _ in 0..80 {
        w.step(0, Some(0));
    }
    assert_eq!(w.fighters[1].hp, 0, "super should KO opponent");
    assert_eq!(w.fighters[0].wins, 1, "P1 should earn round win");
    assert_eq!(w.phase, MatchPhase::RoundEnd);
}

#[test]
fn cpu_ai_plays_active_combat_without_panics() {
    let mut w = MatchWorld::new(
        FighterKind::Cora,
        FighterKind::Umbra,
        StageKind::ClockworkSanctum,
        GameMode::Arcade,
        2,
    );
    advance_to_fight(&mut w);
    let hp0 = w.fighters[0].hp;
    for f in 0..480 {
        let p1_in = if f % 40 < 15 { IN_RIGHT } else if f % 40 == 16 { IN_LIGHT } else { 0 };
        w.step(p1_in, None);
    }
    assert!(w.fighters[0].hp < hp0 || w.fighters[1].hp < w.fighters[1].max_hp, "CPU and P1 should trade blows");
}
