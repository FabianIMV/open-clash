// ============================================================================
// Awakening: with the spirit gauge full, a fighter transforms for a while.
// Every level is a row of `LEVELS`. The gauge keeps filling during phase 1,
// faster, and the same button goes up to phase 2: stronger, with the Super bar
// full, and with an Ultra (see `ultra.rs`). In phase 2 it fills even faster, and
// phase 3 is the last form: the Super bar fills by itself while it lasts. A
// phase 4 would be another row.
// What only one fighter does while awakened is asked with `awakened_as`.
// The same gauge can go the other way at any phase: the inverse form, with the
// numbers of the phase it reaches but a body and moves of its own (`inverse.rs`).
// In any of the two, the button of the other one fuses them (`fusion.rs`).
// ============================================================================

use crate::fusion::{gift_of, FUSED_TIME};
use crate::inverse::{perk_of, Perk};
use crate::mix::gift_is_a_move;
use crate::types::*;
use crate::ultra::ULTRA_POWER;

pub struct PowerLevel {
    /// How long it lasts. It runs only while the fight does.
    pub frames: u16,
    /// Percent of the normal damage.
    pub damage: i32,
    /// Times the normal walking and dashing speed.
    pub speed: f32,
}

pub const LEVELS: [PowerLevel; 3] = [
    PowerLevel { frames: 720, damage: 125, speed: 1.14 },
    PowerLevel { frames: 720, damage: 140, speed: 1.22 },
    PowerLevel { frames: 600, damage: 152, speed: 1.28 },
];
/// Times faster the gauge fills at each phase.
const HOTTER: [i32; 3] = [1, 2, 3];
/// The last form gets one point of the Super bar back every so many frames.
const LAST_FORM_METER: u16 = 6;
pub const MAX_POWER: u8 = LEVELS.len() as u8;

/// A full spirit gauge.
pub const SPIRIT_MAX: i32 = 1000;
/// Length of the transformation, and the frame its shockwave goes off.
pub const POWER_FRAMES: u16 = 42;
pub const POWER_BURST: u16 = 20;
const SHOCKWAVE: f32 = 150.0;

/// Cora, awakened: times the normal reach.
pub const CORA_REACH: f32 = 1.3;
/// Umbra, awakened: percent of the damage he gets back as health.
const UMBRA_DRAIN: i32 = 10;
/// Zarek, awakened, runs like a beast.
const ZAREK_HUNT: f32 = 1.22;
/// Boldo, awakened: percent of the damage that gets through his bark.
const BOLDO_BARK: i32 = 82;
/// Alba, awakened, gets a point of health back every so many frames.
const ALBA_DAYLIGHT: u16 = 8;
/// Bram, awakened: half of a heavy blow burns through a block.
const BRAM_BURN: i32 = 2;

/// Every inverse form, since it gives up the Ultra: percent it hits, and that gets to it.
const BEAST: i32 = 108;
const PELT: i32 = 88;
// The perks of the inverse forms.
const DRAIN: i32 = 12;
const HIDE: i32 = 94;
const HUNT: f32 = 1.16;
const BURN: i32 = 3;
const REGEN: u16 = 10;
const RAGE: i32 = 14;
/// Percent of a blow that a poisoned wound takes afterwards.
const VENOM: i32 = 16;
const MAX_VENOM: i32 = 70;
/// Below this percent of its health, it hits this percent.
const FURY_HP: i32 = 45;
const FURY: i32 = 118;

impl Fighter {
    fn level(&self) -> Option<&'static PowerLevel> {
        LEVELS.get((self.power as usize).checked_sub(1)?)
    }

    pub fn awakened_as(&self, kind: FighterKind) -> bool {
        self.power > 0 && !self.inverse && kind == if gift_is_a_move(kind) { self.core } else { self.head }
    }

    /// What its inverse form does, while it lasts. A fusion has it too.
    pub fn has_perk(&self, perk: Perk) -> bool {
        let own = perk_of(self.head) == perk;
        let lent = !self.inverse && self.lent_gift() == Some(perk);
        self.power > 0 && if self.fused { own || lent || (self.inverse && gift_of(self.head) == perk) } else { lent || (self.inverse && own) }
    }

    pub fn power_dmg(&self, dmg: i32) -> i32 {
        let fury = if self.has_perk(Perk::Fury) && self.hp * 100 < self.max_hp * FURY_HP { FURY } else { 100 };
        let beast = if self.power > 0 && self.inverse { BEAST } else { 100 };
        self.mixed_dmg(dmg) * self.level().map_or(100, |l| l.damage) / 100 * fury / 100 * beast / 100 * self.fused_dmg() / 100
    }

    pub fn power_speed(&self) -> f32 {
        let hunt = if self.awakened_as(FighterKind::Zarek) {
            ZAREK_HUNT
        } else if self.has_perk(Perk::Hunt) {
            HUNT
        } else {
            1.0
        };
        self.level().map_or(1.0, |l| l.speed) * hunt
    }

    /// Frames the current level lasts from start to end.
    pub fn power_total(&self) -> u16 {
        self.level().map_or(0, |l| l.frames + if self.fused { FUSED_TIME } else { 0 })
    }

    /// What is left of a blow once it goes through whoever takes it.
    pub fn power_guard(&self, dmg: i32) -> i32 {
        let dmg = if self.power > 0 && self.inverse { dmg * PELT / 100 } else { dmg } * self.fused_skin() / 100;
        if self.awakened_as(FighterKind::Boldo) {
            dmg * BOLDO_BARK / 100
        } else if self.has_perk(Perk::Hide) {
            dmg * HIDE / 100
        } else {
            dmg
        }
    }

    /// Part of a heavy blow that goes through a block, as a divisor.
    pub fn chip_of(&self) -> i32 {
        if self.awakened_as(FighterKind::Bram) {
            BRAM_BURN
        } else if self.has_perk(Perk::Burn) {
            BURN
        } else {
            9
        }
    }

    pub fn add_spirit(&mut self, delta: i32) {
        // At the last level there is nothing to fill it for
        if self.power < MAX_POWER {
            let delta = delta * HOTTER[self.power as usize];
            self.spirit = (self.spirit + delta).clamp(0, SPIRIT_MAX);
        }
    }

    /// The inverse form, from its first phase and with all its time.
    pub fn go_wild(&mut self) {
        self.wild = true;
        self.inverse = true;
        self.turning = true;
        self.power = 1;
        self.power_timer = self.power_total();
    }

    pub fn power_ready(&self) -> bool {
        self.spirit >= SPIRIT_MAX && self.power < MAX_POWER
    }
}

impl MatchWorld {
    /// Both gauges move with every clean hit; taking it fills the most.
    pub(crate) fn spirit_from_hit(&mut self, atk_idx: usize, def_idx: usize, dmg: i32) {
        self.fighters[atk_idx].add_spirit(dmg * 8 / 10);
        self.fighters[def_idx].add_spirit(dmg * 12 / 10);
        let atk = &mut self.fighters[atk_idx];
        if atk.awakened_as(FighterKind::Umbra) && atk.hp > 0 {
            atk.hp = (atk.hp + dmg * UMBRA_DRAIN / 100).min(atk.max_hp);
        }
        if atk.has_perk(Perk::Drain) && atk.hp > 0 {
            atk.hp = (atk.hp + dmg * DRAIN / 100).min(atk.max_hp);
        }
        if atk.has_perk(Perk::Rage) {
            atk.add_meter(RAGE);
        }
        if atk.has_perk(Perk::Venom) {
            let def = &mut self.fighters[def_idx];
            def.venom = (def.venom + dmg * VENOM / 100).min(MAX_VENOM);
        }
    }

    pub(crate) fn start_power(&mut self, idx: usize) -> bool {
        let f = &mut self.fighters[idx];
        if (f.buf[B_POWER] == 0 && f.buf[B_INVERT] == 0) || !f.power_ready() || !f.on_ground() {
            return false;
        }
        // The last one pressed says which way it goes; the wild ones have no choice
        let inverts = f.wild || f.buf[B_INVERT] > f.buf[B_POWER];
        // The other side, while in a form: both at once, and the first one commands
        f.fusing = f.is_fused() || (f.power > 0 && inverts != f.inverse);
        f.turning = if f.fusing { f.inverse } else { inverts };
        f.buf = [0; BUTTONS];
        f.set_action(Action::Power, POWER_FRAMES);
        f.vx = 0.0;
        f.invuln = POWER_FRAMES + 4;
        self.emit("power_up");
        true
    }

    pub(crate) fn advance_power(&mut self, idx: usize, af: u16) {
        if af != POWER_BURST {
            return;
        }
        let f = &mut self.fighters[idx];
        f.power += 1;
        f.inverse = f.turning;
        f.fused = f.fusing;
        f.spirit = 0;
        f.power_timer = f.power_total();
        if f.power >= ULTRA_POWER {
            f.meter = 100;
        }
        let (x, y) = (f.x, f.y);
        self.spark(5, x, y - 42.0, 24);
        self.spark(4, x, y - 6.0, 14);
        let fused = self.fighters[idx].fused;
        self.hitstop = if fused { 14 } else { 9 };
        self.shake = if fused { 18 } else { 13 };
        // The shockwave does not hurt: it makes room
        let v = &mut self.fighters[1 - idx];
        if (v.x - x).abs() > SHOCKWAVE || !v.hittable() {
            return;
        }
        let away = if v.x >= x { 1.0 } else { -1.0 };
        if v.on_ground() {
            v.set_action(Action::Hitstun, 0);
            v.stun = 12;
            v.combo_hits = 0;
        }
        v.parry_window = 0;
        v.vx = away * 10.0;
    }

    /// Runs on live frames only: freezes and round changes do not spend it.
    pub(crate) fn tick_power(&mut self, idx: usize) {
        let f = &mut self.fighters[idx];
        if f.venom > 0 && self.frame % 5 == 0 && f.hp > 1 {
            // A poisoned wound never knocks out
            f.hp -= 1;
            f.venom -= 1;
        }
        if f.power == 0 {
            return;
        }
        f.power_timer = f.power_timer.saturating_sub(1);
        if f.power == MAX_POWER && f.power_timer % LAST_FORM_METER == 0 {
            f.add_meter(1);
        }
        let heals = if f.has_perk(Perk::Regen) { REGEN } else { ALBA_DAYLIGHT };
        if (f.awakened_as(FighterKind::Alba) || f.has_perk(Perk::Regen)) && f.hp > 0 && f.power_timer % heals == 0 {
            f.hp = (f.hp + 1).min(f.max_hp);
        }
        if f.power_timer == 0 && f.wild {
            f.go_wild();
        } else if f.power_timer == 0 {
            f.power = 0;
            f.inverse = false;
            f.fused = false;
            self.emit("power_down");
        }
    }
}
