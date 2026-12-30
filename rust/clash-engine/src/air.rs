// ============================================================================
// Air powers: the signature move of each fighter in the air (▼ + X, or only X
// for those who do not throw anything with it). One for every jump, and
// whoever lands with it is open for a moment. Each one is one of four kinds:
//   Dive: falls on the rival, forwards.
//   Drop: straight down, and the ground shakes on both sides.
//   Spin: stays in the air, hitting all around.
//   Cast: throws down what it usually throws ahead.
// ============================================================================

use crate::moves::{Hit, Level, BLOW};
use crate::types::*;

#[derive(Clone, Copy, Debug, PartialEq)]
pub enum AirStyle {
    /// Speed ahead and down.
    Dive(f32, f32),
    Drop,
    /// How many blows.
    Spin(u16),
    /// How many shots.
    Cast(u16),
}

/// Longer than any jump: what ends it is the ground.
pub const TOTAL: u16 = 72;
/// Frames on the ground after landing with it.
const RECOVER: u16 = 15;
/// The heaviest ones take longer to get up.
const RECOVER_DROP: u16 = 21;
/// Frame it starts to hurt, and the last one it can.
const START: u16 = 8;
const LAST: u16 = 52;
const SPIN_GAP: u16 = 6;
const CAST_GAP: u16 = 8;
/// So close to the ground it does not come out.
const LEAST_HEIGHT: f32 = 26.0;
const SHOCK_SPEED: f32 = 7.4;

pub fn air_style(kind: FighterKind) -> AirStyle {
    match kind {
        FighterKind::Kairo => AirStyle::Dive(8.6, 7.4),
        FighterKind::Cora => AirStyle::Dive(6.4, 9.6),
        FighterKind::Zarek => AirStyle::Dive(7.6, 8.4),
        FighterKind::Ascua => AirStyle::Dive(7.2, 8.8),
        FighterKind::Bram | FighterKind::Tambo | FighterKind::Nadir | FighterKind::Boldo => AirStyle::Drop,
        FighterKind::Umbra => AirStyle::Spin(3),
        FighterKind::Rumbo | FighterKind::Niva | FighterKind::Reves => AirStyle::Spin(4),
        FighterKind::Solis => AirStyle::Cast(1),
        FighterKind::Vesper | FighterKind::Oriel | FighterKind::Mirela | FighterKind::Alba | FighterKind::Bruma => AirStyle::Cast(2),
    }
}

/// Damage of all of its blows. A Cast hits with its shots instead.
pub fn air_dmg(kind: FighterKind) -> i32 {
    match air_style(kind) {
        AirStyle::Dive(..) => 104,
        AirStyle::Drop => 100,
        AirStyle::Spin(_) => 124,
        AirStyle::Cast(n) => 108 / n as i32,
    }
}

pub fn air_hit(kind: FighterKind, af: u16) -> Option<Hit> {
    let dmg = air_dmg(kind);
    match air_style(kind) {
        AirStyle::Dive(..) => Some(Hit {
            from: START,
            to: LAST,
            dmg,
            reach: if kind == FighterKind::Cora { 54.0 } else { 44.0 },
            back: 14.0,
            top: 52.0,
            bottom: -14.0,
            knock_x: 5.0,
            knock_y: -5.4,
            level: Level::Over,
            launch: true,
            ..BLOW
        }),
        AirStyle::Drop => Some(Hit {
            from: START + 1,
            to: LAST,
            dmg,
            reach: 34.0,
            back: 30.0,
            top: 46.0,
            bottom: -16.0,
            knock_x: 4.0,
            knock_y: -6.4,
            level: Level::Over,
            launch: true,
            ..BLOW
        }),
        AirStyle::Spin(n) => {
            let i = af.checked_sub(START)? / SPIN_GAP;
            if i >= n {
                return None;
            }
            let last = i == n - 1;
            let from = START + i * SPIN_GAP;
            Some(Hit {
                from,
                to: from + SPIN_GAP - 2,
                bit: 1 << i,
                dmg: dmg / n as i32,
                reach: 58.0,
                back: 50.0,
                top: 72.0,
                bottom: -34.0,
                knock_x: if last { 5.4 } else { 1.0 },
                knock_y: if last { -6.0 } else { 0.0 },
                stun: 18,
                launch: last,
                ..BLOW
            })
        }
        AirStyle::Cast(_) => None,
    }
}

impl MatchWorld {
    /// `down`: whether the pad points down. Without it, X in the air belongs to
    /// the shot of those who have one.
    pub(crate) fn air_ready(&self, idx: usize, down: bool) -> bool {
        let f = &self.fighters[idx];
        f.buf[B_SPECIAL] > 0
            && f.special_cool == 0
            && !f.air_used
            && f.y < GROUND_Y - LEAST_HEIGHT
            && (down || f.inverse || !f.kind.spec().special_projectile)
            && (!matches!(air_style(f.kind), AirStyle::Cast(_)) || self.shot_ready(idx))
    }

    pub(crate) fn start_air(&mut self, idx: usize) {
        let f = &mut self.fighters[idx];
        f.set_action(Action::AirPower, TOTAL);
        f.buf[B_SPECIAL] = 0;
        f.air_used = true;
        f.special_cool = 40;
        f.add_meter(3);
        // It hangs in the air for a moment: the warning
        f.vx *= 0.3;
        f.vy = -3.0;
        self.emit("special_cast");
    }

    pub(crate) fn advance_air(&mut self, idx: usize, af: u16) {
        let f = &mut self.fighters[idx];
        if f.on_ground() {
            f.vx = 0.0;
            return;
        }
        let face = f.facing as f32;
        match air_style(f.kind) {
            AirStyle::Dive(vx, vy) => {
                if af == START {
                    f.vx = face * vx;
                    f.vy = vy;
                    self.emit("whoosh_heavy");
                }
            }
            AirStyle::Drop => {
                if af == START {
                    f.vx = face * 1.4;
                    f.vy = 13.0;
                    self.emit("whoosh_heavy");
                }
            }
            AirStyle::Spin(n) => {
                if af >= START && af < START + n * SPIN_GAP {
                    f.vy = 0.3;
                    f.vx = face * 3.6;
                    if (af - START) % SPIN_GAP == 0 {
                        self.emit("whoosh_light");
                    }
                }
            }
            AirStyle::Cast(n) => {
                if af < START + n * CAST_GAP {
                    f.vy = f.vy.min(0.2);
                }
                if af >= START && (af - START) % CAST_GAP == 0 && (af - START) / CAST_GAP < n {
                    self.spawn_air_shot(idx, (af - START) / CAST_GAP);
                }
            }
        }
    }

    /// The feet touch the ground: the blow is over.
    pub(crate) fn land_air(&mut self, idx: usize) {
        let f = &mut self.fighters[idx];
        f.action_frame = TOTAL - if air_style(f.kind) == AirStyle::Drop { RECOVER_DROP } else { RECOVER };
        f.hit_mask = 0xff;
        f.vx *= 0.2;
        if air_style(f.kind) != AirStyle::Drop || self.phase != MatchPhase::Fight {
            return;
        }
        let (kind, x) = (f.kind, f.x);
        self.shake = self.shake.max(9);
        self.emit("thud");
        for side in [-1.0f32, 1.0] {
            self.spark(4, x + side * 34.0, GROUND_Y - 4.0, 16);
            self.projectiles.push(Projectile {
                owner: idx as u8,
                kind: shot::SHOCK,
                x: x + side * 30.0,
                y: GROUND_Y - 13.0,
                vx: side * SHOCK_SPEED,
                vy: 0.0,
                w: 30.0,
                h: 26.0,
                dmg: air_dmg(kind) * 2 / 5,
                life: 22,
                age: 0,
                delay: 0,
                hits: 1,
                cool: 0,
                is_super: false,
                second: false,
            });
        }
    }
}
