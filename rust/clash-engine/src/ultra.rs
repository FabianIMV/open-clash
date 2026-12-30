// ============================================================================
// Ultras: the second Super, only for whoever is at phase 2 of the awakening or above
// (▼ + ★ with the bar full). Each fighter has one of three kinds, and its own
// numbers and looks:
//   Rush: goes for the rival, wherever it is, and hits many times.
//   Rain: things fall where the rival stands, one after another.
//   Rift: a trap opens under the rival, holds it and bursts.
// ============================================================================

use crate::moves::{Hit, Level};
use crate::types::*;

/// The awakening level that has an Ultra.
pub const ULTRA_POWER: u8 = 2;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum UltraStyle {
    /// How many blows, and the frames between them.
    Rush(u16, u16),
    /// How many fall, and the frames between them.
    Rain(u16, u16),
    /// Blows of the trap.
    Rift(u8),
}

const START: u16 = 12;
/// Frames of warning of what falls and of the trap.
const FALL: u16 = 15;
const OPEN: u16 = 17;
/// Width of the last thing that falls, the one that knocks down.
pub const LAST_FALL: f32 = 92.0;

pub fn ultra_style(kind: FighterKind) -> UltraStyle {
    match kind {
        FighterKind::Kairo => UltraStyle::Rush(8, 6),
        FighterKind::Vesper => UltraStyle::Rush(7, 7),
        FighterKind::Rumbo => UltraStyle::Rush(7, 6),
        FighterKind::Bram => UltraStyle::Rain(5, 9),
        FighterKind::Solis => UltraStyle::Rain(6, 7),
        FighterKind::Cora => UltraStyle::Rift(6),
        FighterKind::Umbra => UltraStyle::Rift(5),
        FighterKind::Niva => UltraStyle::Rain(6, 7),
        FighterKind::Tambo => UltraStyle::Rift(5),
        FighterKind::Oriel => UltraStyle::Rift(6),
        FighterKind::Nadir => UltraStyle::Rush(6, 8),
        FighterKind::Zarek => UltraStyle::Rush(7, 7),
        FighterKind::Mirela => UltraStyle::Rift(6),
        FighterKind::Boldo => UltraStyle::Rain(5, 9),
        FighterKind::Alba => UltraStyle::Rain(7, 6),
        FighterKind::Reves => UltraStyle::Rift(5),
        FighterKind::Bruma => UltraStyle::Rain(6, 7),
        FighterKind::Ascua => UltraStyle::Rain(5, 9),
    }
}

/// Damage of all of it, before the combo scaling and the awakening. The more
/// blows, the more the scaling takes: with these numbers all of them end up
/// taking around 40% of the health of a fighter.
pub fn ultra_dmg(kind: FighterKind) -> i32 {
    match kind {
        FighterKind::Kairo => 490,
        FighterKind::Bram | FighterKind::Boldo | FighterKind::Ascua => 425,
        FighterKind::Umbra | FighterKind::Tambo | FighterKind::Reves => 415,
        FighterKind::Cora | FighterKind::Oriel | FighterKind::Mirela => 445,
        _ => 460,
    }
}

pub fn ultra_total(kind: FighterKind) -> u16 {
    match ultra_style(kind) {
        UltraStyle::Rush(n, gap) => START + n * gap + 18,
        UltraStyle::Rain(n, gap) => START + n * gap + 16,
        UltraStyle::Rift(_) => 58,
    }
}

/// The blows of a Rush. The others hit with projectiles.
pub fn ultra_hit(kind: FighterKind, af: u16, blow: Hit) -> Option<Hit> {
    let UltraStyle::Rush(n, gap) = ultra_style(kind) else {
        return None;
    };
    if af < START {
        return None;
    }
    let i = ((af - START) / gap).min(n - 1);
    let from = START + i * gap;
    let last = i == n - 1;
    let share = ultra_dmg(kind) / (n as i32 + 1);
    Some(Hit {
        from,
        to: from + gap - 2,
        bit: 1 << i,
        // The last blow is worth two
        dmg: if last { share * 2 } else { share },
        reach: 100.0,
        back: 60.0,
        top: 120.0,
        bottom: -10.0,
        knock_x: if last { 10.0 } else { 0.8 },
        knock_y: if last { -9.0 } else { 0.0 },
        stun: 28,
        guard: 16,
        level: Level::Mid,
        launch: last,
        is_super: true,
        ..blow
    })
}

impl MatchWorld {
    pub(crate) fn wants_ultra(&self, idx: usize, input: u32) -> bool {
        self.fighters[idx].power >= ULTRA_POWER && input & IN_DOWN != 0
    }

    pub(crate) fn start_ultra(&mut self, idx: usize) {
        let f = &mut self.fighters[idx];
        f.set_action(Action::Ultra, ultra_total(f.kind));
        f.meter = 0;
        f.buf = [0; BUTTONS];
        f.vx = 0.0;
        f.invuln = 24;
        let (x, y) = (f.x, f.y - 42.0);
        self.super_freeze = 34;
        self.super_owner = idx as u8;
        self.shake = 14;
        self.spark(5, x, y, 24);
        self.emit("super_flash");
    }

    pub(crate) fn advance_ultra(&mut self, idx: usize, af: u16) {
        let kind = self.fighters[idx].kind;
        let rival_x = self.fighters[1 - idx].x;
        match ultra_style(kind) {
            UltraStyle::Rush(n, gap) => {
                let last = START + n * gap;
                if !(4..last).contains(&af) {
                    return;
                }
                let f = &mut self.fighters[idx];
                let side = if rival_x >= f.x { 1.0 } else { -1.0 };
                if kind == FighterKind::Vesper && af >= START && (af - START) % gap == 0 {
                    // One cut from each side; the first, from the front, to give time to block
                    let first = af == START;
                    let other = rival_x + if first { -side } else { side } * 46.0;
                    if (ARENA_LEFT..=ARENA_RIGHT).contains(&other) {
                        f.x = other;
                        f.facing = if first { side } else { -side } as i8;
                    }
                    f.vx = 0.0;
                    self.emit("warp");
                    return;
                }
                let away = (rival_x - f.x).abs();
                f.facing = side as i8;
                f.vx = side * ((away - 46.0) * 0.3).clamp(0.0, if af < START { 26.0 } else { 14.0 });
            }
            UltraStyle::Rain(n, gap) => {
                if af >= START && (af - START) % gap == 0 && (af - START) / gap < n {
                    let last = (af - START) / gap == n - 1;
                    let share = ultra_dmg(kind) / (n as i32 + 1);
                    let to = rival_x.clamp(ARENA_LEFT, ARENA_RIGHT);
                    let (w, dmg) = if last { (LAST_FALL, share * 2) } else { (62.0, share) };
                    self.spawn_ground_shot(idx, shot::RAIN, to, w, 130.0, dmg, FALL);
                    self.shake = 8;
                }
            }
            UltraStyle::Rift(hits) => {
                if af == START {
                    let to = rival_x.clamp(ARENA_LEFT, ARENA_RIGHT);
                    self.spawn_ground_shot(idx, shot::RIFT, to, 128.0, 150.0, ultra_dmg(kind) / hits as i32, OPEN);
                    if let Some(p) = self.projectiles.last_mut() {
                        p.hits = hits;
                        p.life = OPEN + hits as u16 * 10 + 8;
                    }
                }
            }
        }
    }
}
