// ============================================================================
// The CPU. It plays with the same buttons as a person: it looks at the rival,
// decides once per attack, jump or projectile (after a reaction time that
// depends on the level) and otherwise follows a plan that fits the distance
// and its fighter.
// ============================================================================

use crate::air::{air_style, AirStyle};
use crate::inverse::{feral_super, ferals, Feral, FeralSuper};
use crate::moves::Level;
use crate::sim::hit_level;
use crate::types::*;
use crate::ultra::ULTRA_POWER;

/// By level, 0 (easy) to 8: frames to react, and chances out of 100.
const REACT: [u16; 9] = [22, 19, 16, 14, 12, 10, 9, 8, 7];
const GUARD: [u32; 9] = [22, 32, 44, 54, 62, 70, 76, 82, 86];
const PARRY: [u32; 9] = [0, 1, 2, 3, 5, 7, 9, 11, 13];
const ANTI_AIR: [u32; 9] = [5, 14, 26, 38, 50, 60, 68, 76, 82];
const PUNISH: [u32; 9] = [12, 24, 40, 54, 66, 76, 84, 90, 94];
const COMBO: [u32; 9] = [10, 26, 44, 58, 70, 78, 85, 90, 94];
/// Frames it hesitates between plans.
const PAUSE: [u32; 9] = [34, 26, 19, 15, 12, 9, 7, 6, 5];

/// How often each fighter prefers to come in, shoot, jump and throw.
struct Style {
    rush: u32,
    shoot: u32,
    jump: u32,
    grab: u32,
}

fn style(kind: FighterKind) -> Style {
    let s = |rush, shoot, jump, grab| Style { rush, shoot, jump, grab };
    match kind {
        FighterKind::Kairo => s(62, 0, 22, 14),
        FighterKind::Bram => s(58, 0, 10, 26),
        FighterKind::Vesper => s(44, 34, 18, 10),
        FighterKind::Cora => s(48, 0, 14, 10),
        FighterKind::Solis => s(26, 52, 10, 8),
        FighterKind::Umbra => s(46, 36, 14, 16),
        FighterKind::Rumbo => s(48, 34, 20, 12),
        FighterKind::Niva => s(58, 0, 20, 10),
        FighterKind::Tambo => s(48, 34, 10, 20),
        FighterKind::Oriel => s(38, 42, 14, 10),
        FighterKind::Nadir => s(54, 0, 10, 20),
        FighterKind::Zarek => s(60, 0, 18, 16),
        FighterKind::Mirela => s(44, 38, 14, 8),
        FighterKind::Boldo => s(58, 0, 9, 24),
        FighterKind::Alba => s(42, 40, 16, 10),
        FighterKind::Reves => s(50, 32, 16, 12),
        FighterKind::Bruma => s(40, 42, 10, 10),
        FighterKind::Ascua => s(58, 0, 14, 18),
    }
}

/// The best Super it has. A fusion has two, and `r` chooses.
fn super_buttons(my: &Fighter, r: u32) -> u32 {
    let ultra = if my.is_fused() { r % 5 < 2 } else { my.power >= ULTRA_POWER && !my.inverse };
    IN_SUPER | if ultra { IN_DOWN } else { 0 }
}

/// Whether a move of the inverse form does something from this far.
fn fits(move_: Feral, dist: f32) -> bool {
    match move_ {
        Feral::Pounce => (70.0..270.0).contains(&dist),
        Feral::Charge => (60.0..200.0).contains(&dist),
        Feral::Rend(_) => dist < 104.0,
        Feral::Roar => dist < 116.0,
        Feral::Inhale => (56.0..270.0).contains(&dist),
        Feral::Burrow => dist > 90.0,
        Feral::Breath => dist < 134.0,
        Feral::Swarm(_) => dist > 120.0,
        Feral::Lash(_) => (56.0..138.0).contains(&dist),
    }
}

/// The buttons of a move of the inverse form that fits, if there is one.
fn feral_buttons(my: &Fighter, dist: f32, r: u32) -> Option<u32> {
    let [x, down] = ferals(my.core).map(|m| fits(m, dist));
    match (x, down) {
        (true, true) => Some(if r % 2 == 0 { IN_SPECIAL } else { IN_DOWN | IN_SPECIAL }),
        (true, false) => Some(IN_SPECIAL),
        (false, true) => Some(IN_DOWN | IN_SPECIAL),
        _ => None,
    }
}

impl MatchWorld {
    pub(crate) fn cpu_input(&mut self, me: usize) -> u32 {
        let want = self.cpu_decide(me) | self.cpu_giant(me, self.level_of(me));
        // A button has to be let go before it can be pressed again
        let bits = want & !(self.brains[me].last & IN_BUTTONS);
        self.brains[me].last = bits;
        bits
    }

    /// The level of the CPU. The boss of the arcade plays one step better; in the
    /// story it plays like the rest of its chapter.
    pub(crate) fn level_of(&self, idx: usize) -> usize {
        if let Some(levels) = self.level_override {
            return levels[idx] as usize;
        }
        let boss = self.mode == GameMode::Arcade && !self.boss && self.fighters[idx].kind.is_boss();
        (self.cpu_level as usize + boss as usize).min(8)
    }

    fn cpu_decide(&mut self, me: usize) -> u32 {
        let lv = self.level_of(me);
        let foe_idx = 1 - me;
        let my = self.fighters[me].clone();
        let foe = self.fighters[foe_idx].clone();
        let mut b = self.brains[me];
        let spec = my.kind.spec();
        let dx = foe.x - my.x;
        let dist = dx.abs();
        let (toward, away) = if dx >= 0.0 { (IN_RIGHT, IN_LEFT) } else { (IN_LEFT, IN_RIGHT) };
        let r = self.roll();
        let r2 = self.roll();

        b.wait = b.wait.saturating_sub(1);
        b.guard_timer = b.guard_timer.saturating_sub(1);
        b.hold_timer = b.hold_timer.saturating_sub(1);

        // --- Break a throw
        if my.action == Action::Thrown {
            let bits = if foe.action_frame == 6 && r < GUARD[lv] / 2 { IN_HEAVY } else { 0 };
            self.brains[me] = b;
            return bits;
        }

        // --- Busy: the only choice is whether to go on with the combo
        if !my.can_act() {
            let mut bits = 0;
            if my.action == Action::Block {
                b.guard_timer = b.guard_timer.max(8);
                bits = away | if b.guard_low { IN_DOWN } else { 0 };
            } else if my.cancel_ok && b.combo_serial != my.serial {
                b.combo_serial = my.serial;
                if r < COMBO[lv] {
                    bits = self.next_in_combo(&my, r2, lv, dist);
                }
            }
            self.brains[me] = b;
            return bits;
        }

        // --- In the air: attack on the way down
        if my.action == Action::Jump {
            let mut bits = 0;
            // Its air power, once in a while and from where it can reach
            if b.jump_attack && !my.air_used && my.special_cool == 0 && my.vy > -2.0 && my.y < GROUND_Y - 60.0 {
                let fits = match air_style(my.core) {
                    AirStyle::Dive(..) => (60.0..210.0).contains(&dist),
                    AirStyle::Drop => dist < 120.0,
                    AirStyle::Spin(_) => dist < 110.0,
                    AirStyle::Cast(_) => dist > 90.0,
                };
                if fits && r < 3 + lv as u32 / 2 {
                    b.jump_attack = false;
                    self.brains[me] = b;
                    return IN_DOWN | IN_SPECIAL;
                }
            }
            if b.jump_attack && !my.air_used && my.vy > 1.0 && dist < spec.heavy_range + 24.0 && my.y > GROUND_Y - 92.0 {
                b.jump_attack = false;
                bits = if r < 65 { IN_HEAVY } else { IN_LIGHT };
            }
            self.brains[me] = b;
            return bits;
        }

        // --- An attack is coming: guard it, parry it or eat it
        // Awakened, the Supers that run go after the rival from anywhere
        let threat = dist < 150.0 || (foe.action == Action::Super && (dist < 260.0 || foe.power > 0))
            || matches!(foe.action, Action::Ultra | Action::FeralSuper | Action::Fused)
            || (matches!(foe.action, Action::Feral | Action::FeralSkill) && dist < 280.0);
        if foe.is_attacking() && threat && b.seen_attack != foe.serial && foe.action_frame >= REACT[lv] / 2 {
            b.seen_attack = foe.serial;
            let left = foe.last_active().saturating_sub(foe.action_frame);
            if hit_level(&foe) == Level::Grab {
                // Guarding does not help: over it, or away
                if left > 0 && r < GUARD[lv] {
                    self.brains[me] = b;
                    return IN_UP | if r2 < 50 { away } else { 0 };
                }
                self.brains[me] = b;
                return 0;
            }
            if left > 0 && r < GUARD[lv] {
                b.guard_timer = left + 6;
                // The better it plays, the less it guesses the height wrong
                let right = r2 < 45 + lv as u32 * 6;
                b.guard_low = (hit_level(&foe) != Level::Over) == right;
            } else if left > 0 && left < 12 && r < GUARD[lv] + PARRY[lv] && my.dash_cool == 0 {
                self.brains[me] = b;
                return IN_DASH;
            }
        }
        let shot = self
            .projectiles
            .iter()
            .filter(|p| p.owner as usize == foe_idx && p.hits > 0)
            .map(|p| ((p.x - my.x).abs() - if p.is_giant() { p.w * 0.5 - 20.0 } else { 0.0 }, p.age, p.delay, p.travels(), p.vx.abs()))
            .filter(|s| if s.3 { s.0 < s.4 * 15.0 + 20.0 } else { s.0 < 46.0 })
            .min_by(|a, b| a.0.total_cmp(&b.0));
        if let Some((_, age, delay, travels, _)) = shot {
            let id = self.frame.wrapping_sub(age as u32);
            if b.seen_shot != id {
                b.seen_shot = id;
                if r < GUARD[lv] {
                    if !travels && delay > 6 {
                        b.hold = if r2 < 50 { away } else { toward };
                        b.hold_timer = 14;
                    } else if travels && dist > 190.0 && r2 < 30 + style(my.kind).jump {
                        self.brains[me] = b;
                        return IN_UP | toward;
                    } else {
                        b.guard_timer = 18;
                        b.guard_low = r2 % 2 == 0;
                    }
                } else if r < GUARD[lv] + PARRY[lv] && my.dash_cool == 0 {
                    self.brains[me] = b;
                    return IN_DASH;
                }
            }
        }
        if b.guard_timer > 0 {
            let bits = away | if b.guard_low { IN_DOWN } else { 0 };
            self.brains[me] = b;
            return bits;
        }

        // --- The rival jumps in
        if !foe.on_ground() && foe.vy > -3.0 && dist < 120.0 && b.seen_jump != foe.serial && !foe.reeling() {
            b.seen_jump = foe.serial;
            if r < ANTI_AIR[lv] {
                let rises = !my.inverse && matches!(my.core, FighterKind::Kairo | FighterKind::Cora);
                if rises && my.special_cool == 0 {
                    self.brains[me] = b;
                    return IN_DOWN | IN_SPECIAL;
                }
                if r2 < 35 {
                    self.brains[me] = b;
                    return IN_HEAVY;
                }
                b.guard_timer = 20;
                b.guard_low = false;
            }
        }

        // --- It missed or got parried: make it pay
        let open = match foe.action {
            Action::Stagger => foe.stun > 6,
            Action::Throw => !foe.landed && foe.action_frame > 6,
            _ => foe.is_attacking()
                && foe.action_frame > foe.last_active()
                && foe.action_total > foe.action_frame + 8,
        };
        if open && dist < spec.heavy_range + 26.0 && b.seen_punish != foe.serial {
            b.seen_punish = foe.serial;
            if r < PUNISH[lv] {
                self.brains[me] = b;
                return if my.meter >= 100 && r2 < 40 + lv as u32 * 6 {
                    super_buttons(&my, r)
                } else if r2 < 60 {
                    IN_HEAVY
                } else {
                    IN_LIGHT
                };
            }
        }

        // --- Otherwise, follow the plan
        if b.hold_timer > 0 && b.wait == 0 && dist > 70.0 {
            let bits = b.hold;
            self.brains[me] = b;
            return bits;
        }
        if b.wait > 0 {
            // While it thinks it keeps its distance, it does not freeze
            let bits = if dist > 300.0 { toward } else { b.hold & (IN_LEFT | IN_RIGHT | IN_DOWN) };
            self.brains[me] = b;
            return bits;
        }
        let bits = self.next_plan(&mut b, &my, &foe, dist, toward, away, lv);
        self.brains[me] = b;
        bits
    }

    /// What to cancel the move that just touched into.
    fn next_in_combo(&mut self, my: &Fighter, r: u32, lv: usize, dist: f32) -> u32 {
        let safe = my.landed;
        if my.meter >= 100 && safe && r < 25 + lv as u32 * 8 && my.action != Action::Low {
            return super_buttons(my, r);
        }
        match my.action {
            Action::Light | Action::Low if my.chain < 2 && r < 45 => {
                if r % 3 == 0 {
                    IN_DOWN | IN_LIGHT
                } else {
                    IN_LIGHT
                }
            }
            Action::Light | Action::Low => {
                if r < 85 || lv < 2 {
                    IN_HEAVY
                } else {
                    IN_DOWN | IN_HEAVY
                }
            }
            Action::Heavy if my.inverse && my.special_cool == 0 && (safe || r < 40) => feral_buttons(my, dist, r).unwrap_or(0),
            Action::Heavy if my.special_cool == 0 && (safe || r < 40) => {
                let melee_skill = matches!(
                    my.core,
                    FighterKind::Kairo | FighterKind::Bram | FighterKind::Vesper | FighterKind::Cora | FighterKind::Niva | FighterKind::Tambo | FighterKind::Boldo
                );
                if melee_skill && r % 5 < 2 {
                    IN_DOWN | IN_SPECIAL
                } else {
                    IN_SPECIAL
                }
            }
            Action::AirLight => IN_HEAVY,
            _ => 0,
        }
    }

    #[allow(clippy::too_many_arguments)]
    fn next_plan(&mut self, b: &mut Brain, my: &Fighter, foe: &Fighter, dist: f32, toward: u32, away: u32, lv: usize) -> u32 {
        // It comes in and shoots as its powers ask, and jumps and grabs as its body does
        let st = Style { jump: style(my.kind).jump, grab: style(my.kind).grab, ..style(my.core) };
        let spec = my.kind.spec();
        let pause = PAUSE[lv];
        let r = self.roll();
        let r2 = self.roll();
        let special_ready = my.special_cool == 0;
        let sure = 30 + lv as u32 * 8; // Uses the right tool this often
        b.wait = (pause / 2 + r2 % pause.max(1)) as u16;
        b.hold = 0;
        if my.power_ready() && (dist > 160.0 || foe.reeling()) && r2 < 16 + lv as u32 * 8 {
            // One way or the other, as it comes. In a form, the other button fuses them:
            // the better it plays, the more it looks for it
            let other = if my.power == 0 { 50 } else { 50 + lv as u32 * 4 };
            return if (self.roll() < other) != my.inverse { IN_INVERT } else { IN_POWER };
        }
        let hold = |b: &mut Brain, bits: u32, frames: u16| {
            b.hold = bits;
            b.hold_timer = frames;
            b.wait = 0;
            bits
        };

        if my.meter >= 100 && !foe.reeling() && r < 10 + lv as u32 * 3 {
            let reaches = if my.is_fused() {
                true
            } else if my.inverse {
                feral_super(my.head) != FeralSuper::Beam || (60.0..330.0).contains(&dist)
            } else {
                my.head.spec().super_projectile || dist < 150.0 || my.power >= ULTRA_POWER
            };
            if reaches {
                return super_buttons(my, r2);
            }
        }
        if my.inverse && special_ready && r2 < sure * 3 / 4 {
            if let Some(bits) = feral_buttons(my, dist, r) {
                return bits;
            }
        }
        // The rest of the plan only knows the moves of the usual form
        let special_ready = special_ready && !my.inverse;

        if dist > 250.0 {
            if r < st.shoot && special_ready {
                return if my.core == FighterKind::Solis && r2 < 40 { IN_DOWN | IN_SPECIAL } else { IN_SPECIAL };
            }
            if matches!(my.core, FighterKind::Nadir | FighterKind::Zarek) && special_ready && r < 26 {
                return IN_DOWN | IN_SPECIAL;
            }
            if r2 < 18 {
                return toward | IN_DASH;
            }
            if r2 < 18 + st.jump / 2 {
                b.jump_attack = true;
                return toward | IN_UP;
            }
            return hold(b, toward, 14 + (r % 20) as u16);
        }

        let poke = spec.heavy_range + 14.0;
        if dist > poke {
            // Middle distance
            if r < st.rush {
                if special_ready && r2 < sure / 3 {
                    return match my.core {
                        FighterKind::Bram | FighterKind::Vesper | FighterKind::Zarek if r % 2 == 0 => IN_DOWN | IN_SPECIAL,
                        FighterKind::Umbra | FighterKind::Niva | FighterKind::Oriel | FighterKind::Nadir if r % 2 == 0 => IN_DOWN | IN_SPECIAL,
                        FighterKind::Tambo if dist < 112.0 => IN_DOWN | IN_SPECIAL,
                        FighterKind::Boldo if dist < 125.0 => if r % 2 == 0 { IN_SPECIAL } else { IN_DOWN | IN_SPECIAL },
                        FighterKind::Boldo => toward,
                        FighterKind::Mirela | FighterKind::Alba | FighterKind::Reves | FighterKind::Bruma | FighterKind::Ascua if r % 2 == 0 => IN_DOWN | IN_SPECIAL,
                        FighterKind::Rumbo if r % 3 == 0 && dist < 150.0 => IN_DOWN | IN_SPECIAL,
                        _ if !my.core.spec().special_projectile && dist > 175.0 => toward,
                        _ => IN_SPECIAL,
                    };
                }
                if r2 > 82 {
                    return toward | IN_DASH;
                }
                return hold(b, toward, 8 + (r2 % 14) as u16);
            }
            if r < st.rush + st.jump {
                b.jump_attack = true;
                return toward | IN_UP;
            }
            if special_ready && my.core.spec().special_projectile && r2 < 60 {
                return IN_SPECIAL;
            }
            if r2 < 30 {
                return hold(b, away, 8 + (r % 12) as u16);
            }
            return hold(b, away | IN_DOWN, 10);
        }

        // Close
        let low_guard = foe.prev_input & IN_DOWN != 0 && foe.on_ground();
        if dist < 62.0 && r < st.grab + if foe.action == Action::Crouch { 12 } else { 0 } {
            return IN_HEAVY | if r2 < 65 { toward } else { away };
        }
        match r2 {
            0..=33 => IN_LIGHT,
            34..=45 => IN_DOWN | IN_LIGHT,
            46..=60 => IN_HEAVY,
            61..=68 if !low_guard || lv < 3 => IN_DOWN | IN_HEAVY,
            61..=75 => {
                // A crouching rival has to stand up for this one
                b.jump_attack = true;
                IN_UP | toward
            }
            76..=81 if special_ready => IN_SPECIAL,
            76..=86 => away | IN_DASH,
            _ => hold(b, if r < 50 { away } else { away | IN_DOWN }, 10 + (r % 12) as u16),
        }
    }
}
