// ============================================================================
// Frame data: when every move hits, how far, how high and what it does.
// Frames count from the start of the move at 60 per second.
// ============================================================================

use crate::types::*;

/// How a hit has to be blocked.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Level {
    /// Standing or crouching.
    Mid,
    /// Only crouching.
    Low,
    /// Only standing.
    Over,
    /// Cannot be blocked: jump, parry or get away.
    Grab,
}

#[derive(Clone, Copy, Debug)]
pub struct Hit {
    pub from: u16,
    pub to: u16,
    /// Each hit of a move has its own bit, so it only connects once.
    pub bit: u8,
    pub dmg: i32,
    /// Reach in front of and behind the attacker, from its center.
    pub reach: f32,
    pub back: f32,
    /// Height of the box above the attacker's feet.
    pub top: f32,
    pub bottom: f32,
    pub knock_x: f32,
    pub knock_y: f32,
    pub stun: u16,
    pub guard: u16,
    pub level: Level,
    pub launch: bool,
    pub heavy: bool,
    pub is_super: bool,
}

pub(crate) const JAB: Hit = Hit {
    from: 4,
    to: 8,
    bit: 1,
    dmg: 0,
    reach: 0.0,
    back: 6.0,
    top: 66.0,
    bottom: 34.0,
    knock_x: 2.8,
    knock_y: 0.0,
    stun: 15,
    guard: 10,
    level: Level::Mid,
    launch: false,
    heavy: false,
    is_super: false,
};

pub(crate) const BLOW: Hit = Hit {
    from: 8,
    to: 13,
    top: 74.0,
    bottom: 26.0,
    knock_x: 5.6,
    stun: 23,
    guard: 15,
    heavy: true,
    ..JAB
};

/// The rush supers: how many hits, first frame and frames between them.
fn rush(kind: FighterKind) -> (u16, u16, u16) {
    match kind {
        FighterKind::Kairo => (5, 10, 6),
        FighterKind::Vesper => (4, 9, 7),
        FighterKind::Rumbo => (5, 8, 6),
        FighterKind::Niva => (5, 9, 6),
        FighterKind::Nadir => (4, 10, 8),
        FighterKind::Zarek => (5, 9, 6),
        FighterKind::Mirela => (5, 9, 6),
        FighterKind::Reves => (5, 9, 6),
        FighterKind::Ascua => (4, 10, 8),
        _ => (3, 10, 9),
    }
}

/// Total length of a move, startup and recovery included.
pub fn total(kind: FighterKind, action: Action) -> u16 {
    match action {
        Action::Light => 15,
        Action::Low => 15,
        // The two quick ones recover sooner
        Action::Heavy if matches!(kind, FighterKind::Kairo | FighterKind::Vesper) => 24,
        Action::Heavy => 27,
        Action::Sweep => 34,
        Action::AirLight => 28,
        Action::AirHeavy => 32,
        Action::Special if kind == FighterKind::Boldo => 42,
        Action::Special => {
            if kind.spec().special_projectile {
                32
            } else {
                34
            }
        }
        Action::Skill => match kind {
            FighterKind::Kairo => 38,
            FighterKind::Bram => 40,
            FighterKind::Vesper => 36,
            FighterKind::Cora => 38,
            FighterKind::Solis => 34,
            FighterKind::Umbra => 34,
            FighterKind::Rumbo => 46,
            FighterKind::Niva => 38,
            FighterKind::Tambo => 42,
            FighterKind::Oriel => 32,
            FighterKind::Nadir => 38,
            FighterKind::Zarek => 44,
            FighterKind::Mirela => 34,
            FighterKind::Boldo => 40,
            FighterKind::Alba => 38,
            FighterKind::Reves | FighterKind::Bruma | FighterKind::Ascua => 38,
        },
        Action::Super => {
            if kind.spec().super_projectile {
                44
            } else if matches!(kind, FighterKind::Bram | FighterKind::Tambo | FighterKind::Boldo) {
                52
            } else {
                let (n, start, gap) = rush(kind);
                start + n * gap + 16
            }
        }
        Action::Ultra => crate::ultra::ultra_total(kind),
        Action::AirPower => crate::air::TOTAL,
        Action::Feral | Action::FeralSkill | Action::FeralSuper => crate::inverse::feral_total(kind, action),
        Action::Throw => 30,
        _ => 0,
    }
}

/// Last frame a move can still hit: after it, it is open to a punish.
pub fn last_active(kind: FighterKind, action: Action) -> u16 {
    let mut last = 0;
    for f in 0..=total(kind, action) {
        if hit_at(kind, action, f).is_some() {
            last = f;
        }
    }
    if last == 0 {
        14
    } else {
        last
    }
}

/// The hit a move has out on one of its frames, if any.
pub fn hit_at(kind: FighterKind, action: Action, af: u16) -> Option<Hit> {
    let spec = kind.spec();
    let hit = match action {
        Action::Light => Hit { dmg: spec.light_dmg, reach: spec.light_range * 1.05, ..JAB },
        Action::Low => Hit {
            from: 5,
            to: 8,
            dmg: spec.light_dmg * 8 / 10,
            reach: spec.light_range * 1.08,
            top: 24.0,
            bottom: 0.0,
            level: Level::Low,
            ..JAB
        },
        Action::Heavy => Hit { dmg: spec.heavy_dmg, reach: spec.heavy_range * 1.05, ..BLOW },
        Action::Sweep => Hit {
            from: 9,
            to: 13,
            dmg: spec.heavy_dmg * 85 / 100,
            reach: spec.heavy_range * 1.05,
            top: 22.0,
            bottom: 0.0,
            knock_x: 3.4,
            knock_y: -5.0,
            level: Level::Low,
            launch: true,
            ..BLOW
        },
        Action::AirLight => Hit {
            from: 4,
            to: 18,
            dmg: spec.light_dmg * 9 / 10,
            reach: spec.light_range * 0.95,
            top: 48.0,
            bottom: -12.0,
            stun: 17,
            level: Level::Over,
            ..JAB
        },
        Action::AirHeavy => Hit {
            from: 7,
            to: 18,
            dmg: spec.heavy_dmg * 85 / 100,
            reach: spec.heavy_range * 0.92,
            top: 48.0,
            bottom: -18.0,
            knock_x: 4.6,
            level: Level::Over,
            ..BLOW
        },
        // Old Embrace: a grab, so a block does not stop it
        Action::Special if kind == FighterKind::Boldo => Hit {
            from: 14,
            to: 18,
            dmg: spec.special_dmg,
            reach: spec.special_range,
            bottom: 0.0,
            knock_x: 6.0,
            knock_y: -8.6,
            level: Level::Grab,
            launch: true,
            ..BLOW
        },
        Action::Special if !spec.special_projectile => {
            if af < 15 {
                Hit {
                    from: 9,
                    to: 13,
                    dmg: spec.special_dmg / 2,
                    reach: spec.special_range * 1.05,
                    knock_x: 3.6,
                    stun: 20,
                    ..BLOW
                }
            } else {
                Hit {
                    from: 16,
                    to: 21,
                    bit: 2,
                    dmg: (spec.special_dmg + 1) / 2,
                    reach: spec.special_range * 1.05 + 8.0,
                    knock_x: 7.0,
                    knock_y: -6.0,
                    launch: true,
                    ..BLOW
                }
            }
        }
        Action::Skill => skill_hit(kind, af)?,
        Action::Super => super_hit(kind, af)?,
        Action::Ultra => crate::ultra::ultra_hit(kind, af, BLOW)?,
        Action::AirPower => crate::air::air_hit(kind, af)?,
        Action::Feral | Action::FeralSkill | Action::FeralSuper => crate::inverse::feral_hit(kind, action, af)?,
        _ => return None,
    };
    if af >= hit.from && af <= hit.to {
        Some(hit)
    } else {
        None
    }
}

fn skill_hit(kind: FighterKind, af: u16) -> Option<Hit> {
    let spec = kind.spec();
    Some(match kind {
        // Rising Gust: straight up, beats jumps, a long way down if it misses
        FighterKind::Kairo => Hit {
            from: 4,
            to: 15,
            dmg: 122,
            reach: 54.0,
            back: 16.0,
            top: 100.0,
            bottom: 14.0,
            knock_x: 3.2,
            knock_y: -9.2,
            launch: true,
            ..BLOW
        },
        // Anvil Charge: runs through one hit
        FighterKind::Bram => Hit {
            from: 11,
            to: 20,
            dmg: 128,
            reach: 56.0,
            knock_x: 8.0,
            knock_y: -5.6,
            launch: true,
            guard: 16,
            ..BLOW
        },
        // Shade Step: cuts from behind
        FighterKind::Vesper => Hit {
            from: 18,
            to: 22,
            dmg: 78,
            reach: spec.heavy_range,
            knock_x: 4.0,
            stun: 24,
            ..BLOW
        },
        // Spiral Tide: the lance spins on both sides and breaks projectiles
        FighterKind::Cora => {
            let part = |from: u16, bit: u8, dmg: i32| Hit {
                from,
                to: from + 3,
                bit,
                dmg,
                reach: 66.0,
                back: 58.0,
                top: 92.0,
                bottom: 14.0,
                knock_x: 1.2,
                stun: 18,
                ..BLOW
            };
            match af {
                0..=9 => part(5, 1, 32),
                10..=15 => part(11, 2, 32),
                _ => Hit { knock_x: 6.4, knock_y: -6.8, launch: true, to: 21, ..part(17, 4, 48) },
            }
        }
        // Drill Drop: Rumbo's drill, straight from Open Realms
        FighterKind::Rumbo => Hit {
            from: 15,
            to: 40,
            dmg: 108,
            reach: 38.0,
            back: 24.0,
            top: 40.0,
            bottom: -14.0,
            knock_x: 4.4,
            knock_y: -5.4,
            level: Level::Over,
            launch: true,
            ..BLOW
        },
        // Quake Step: the ground shakes on both sides, block it low or jump
        FighterKind::Tambo => Hit {
            from: 18,
            to: 22,
            dmg: 116,
            reach: 98.0,
            back: 98.0,
            top: 24.0,
            bottom: 0.0,
            knock_x: 3.0,
            knock_y: -8.0,
            level: Level::Low,
            launch: true,
            ..BLOW
        },
        // Lion's Leap: lands on the rival from above, wherever it stands
        FighterKind::Zarek => Hit {
            from: 16,
            to: 33,
            dmg: 112,
            reach: 46.0,
            back: 18.0,
            top: 56.0,
            bottom: -12.0,
            knock_x: 4.6,
            knock_y: -6.0,
            level: Level::Over,
            launch: true,
            ..BLOW
        },
        // The rest are projectiles
        FighterKind::Solis | FighterKind::Umbra | FighterKind::Niva | FighterKind::Oriel | FighterKind::Nadir
        | FighterKind::Mirela | FighterKind::Boldo | FighterKind::Alba | FighterKind::Reves | FighterKind::Bruma
        | FighterKind::Ascua => return None,
    })
}

fn super_hit(kind: FighterKind, af: u16) -> Option<Hit> {
    let spec = kind.spec();
    if spec.super_projectile || matches!(kind, FighterKind::Tambo | FighterKind::Boldo) {
        return None;
    }
    if kind == FighterKind::Bram {
        // Volcano Quake: the hammer lands first, then the ground opens
        return Some(Hit {
            from: 12,
            to: 16,
            dmg: spec.super_dmg / 2,
            reach: 92.0,
            top: 86.0,
            bottom: 0.0,
            knock_x: 6.6,
            knock_y: -8.4,
            guard: 18,
            launch: true,
            is_super: true,
            ..BLOW
        });
    }
    let (n, start, gap) = rush(kind);
    if af < start {
        return None;
    }
    let i = ((af - start) / gap).min(n - 1);
    let from = start + i * gap;
    let share = spec.super_dmg / n as i32;
    let last = i == n - 1;
    Some(Hit {
        from,
        to: from + gap - 2,
        bit: 1 << i,
        dmg: if last { spec.super_dmg - share * (n as i32 - 1) } else { share },
        reach: 92.0,
        back: if kind == FighterKind::Kairo { 70.0 } else { 20.0 },
        top: 92.0,
        bottom: 0.0,
        knock_x: if last { 9.6 } else { 2.4 },
        knock_y: if last { -8.2 } else { 0.0 },
        stun: 26,
        guard: 16,
        launch: last,
        is_super: true,
        ..BLOW
    })
}
