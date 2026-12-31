// ============================================================================
// 60 Hz deterministic fighting simulation: input buffer, state machine,
// physics, guard, parry, throws, projectiles and rounds. Frame data lives in
// `moves.rs` and the CPU in `ai.rs`.
// ============================================================================

use crate::inverse::{burrowed, Perk, INVERSE_REACH};
use crate::fusion::Touch;
use crate::mix::COMBO_END;
use crate::moves::{total, Hit, Level};
use crate::power::{CORA_REACH, SPIRIT_MAX};
use crate::types::*;

/// Ascua, awakened: part of each blow that burns whoever gives it, as a divisor.
const BOILING_BLOOD: i32 = 7;
const THROW_REACH: f32 = 66.0;
/// Frame a throw grabs, last frame it can be escaped, and frame it lets go.
const THROW_GRAB: u16 = 4;
const THROW_TECH: u16 = 11;
/// Zarek's leap: frame it leaves the ground, how high, frames in the air and top speed.
const LEAP_FROM: u16 = 9;
const LEAP_VY: f32 = -8.4;
const LEAP_AIR: f32 = 25.0;
const LEAP_TOP: f32 = 9.5;
const THROW_RELEASE: u16 = 18;
/// A jump takes its direction while it rises faster than this part of its first
/// speed: around ten frames, what a thumb takes to roll from one to the other.
const JUMP_AIM: f32 = 0.5;
/// Frames a mirror of Oriel stands.
const MIRROR_LIFE: u16 = 120;
/// Frames a blot of Mirela stays wet.
const BLOT_LIFE: u16 = 116;
/// Spirit a story boss has at least at the start of a round. The hero that
/// faces it has the gauge full, so the hero can awaken first.
const BOSS_SPIRIT: i32 = SPIRIT_MAX / 2;

impl MatchWorld {
    pub fn new(
        p1: FighterKind,
        p2: FighterKind,
        stage: StageKind,
        mode: GameMode,
        difficulty: u8,
    ) -> Self {
        Self::with_options(p1, p2, stage, mode, difficulty, 0, 0)
    }

    /// `rung`: how far the arcade ladder or the survival run is (the CPU gets
    /// better). `seed`: makes two equal fights play out differently.
    pub fn with_options(
        p1: FighterKind,
        p2: FighterKind,
        stage: StageKind,
        mode: GameMode,
        difficulty: u8,
        rung: u8,
        seed: u32,
    ) -> Self {
        let training = mode == GameMode::Training;
        let difficulty = difficulty.min(2);
        let mut w = Self {
            mode,
            stage,
            difficulty,
            cpu_level: (difficulty * 2 + rung.min(16) / 2).min(8),
            level_override: None,
            dummy: dummy::STAND,
            boss: false,
            fighters: [
                Fighter::new(p1, START_P1, 1),
                Fighter::new(p2, START_P2, -1),
            ],
            giants: Default::default(),
            duel: 0,
            duel_push: 0,
            projectiles: Vec::with_capacity(8),
            sparks: Vec::with_capacity(24),
            phase: if training { MatchPhase::Fight } else { MatchPhase::Intro },
            phase_timer: if training { 0 } else { 112 },
            round: 1,
            timer: ROUND_TIME_FRAMES,
            frame: 0,
            hitstop: 0,
            slowmo: 0,
            shake: 0,
            super_freeze: 0,
            super_owner: 0,
            first_hit: false,
            banner: if training { String::new() } else { "ROUND 1".to_string() },
            winner: -1,
            score: 0,
            rng: (0xC1A5_7001 ^ ((p1 as u32) << 8) ^ ((p2 as u32) << 4) ^ (stage as u32)
                ^ seed.wrapping_mul(0x9E37_79B1))
            .max(1),
            brains: [Brain { wait: 20, ..Brain::default() }; 2],
            events: Vec::with_capacity(16),
        };
        if training {
            w.fighters[0].meter = 100;
            w.fighters[0].spirit = SPIRIT_MAX;
        }
        w
    }

    /// Makes a boss of the second fighter, before the first bell.
    pub fn make_boss(&mut self) {
        self.boss = true;
        self.boss_up();
    }

    /// The second fighter spends the match in its inverse form. The hero has the
    /// gauge full, to answer in kind.
    pub fn make_wild(&mut self) {
        self.fighters[1].go_wild();
        self.boss_up();
    }

    fn boss_up(&mut self) {
        if self.boss {
            self.fighters[1].spirit = self.fighters[1].spirit.max(BOSS_SPIRIT);
        }
        if self.boss || self.fighters[1].wild {
            self.fighters[0].spirit = SPIRIT_MAX;
        }
    }

    pub(crate) fn next_rand(&mut self) -> u32 {
        let mut x = self.rng;
        x ^= x << 13;
        x ^= x >> 17;
        x ^= x << 5;
        self.rng = x;
        x
    }

    /// 0 to 99
    pub(crate) fn roll(&mut self) -> u32 {
        (self.next_rand() >> 8) % 100
    }

    pub(crate) fn emit(&mut self, sfx: &'static str) {
        if self.events.len() < 16 && !self.events.contains(&sfx) {
            self.events.push(sfx);
        }
    }

    pub(crate) fn spark(&mut self, kind: u8, x: f32, y: f32, life: u8) {
        if self.sparks.len() < 24 {
            self.sparks.push(Spark { kind, x, y, life, max_life: life });
        }
    }

    fn reset_round(&mut self) {
        for i in 0..2 {
            let old = &self.fighters[i];
            let (kind, wins, meter, input) = (old.kind, old.wins, old.meter, old.prev_input);
            let (head, core) = (old.head, old.core);
            let (spirit, power, power_timer) = (old.spirit, old.power, old.power_timer);
            let (inverse, wild, fused) = (old.inverse, old.wild, old.fused);
            let mut f = if i == 0 {
                Fighter::new(kind, START_P1, 1)
            } else {
                Fighter::new(kind, START_P2, -1)
            };
            f.head = head;
            f.core = core;
            f.wins = wins;
            f.meter = meter;
            f.spirit = spirit;
            f.power = power;
            f.power_timer = power_timer;
            f.inverse = inverse;
            f.turning = inverse;
            f.wild = wild;
            f.fused = fused;
            f.fusing = fused;
            f.prev_input = input;
            self.fighters[i] = f;
            self.brains[i] = Brain { wait: 14, ..Brain::default() };
        }
        self.boss_up();
        self.giants = Default::default();
        self.duel = 0;
        self.projectiles.clear();
        self.sparks.clear();
        self.first_hit = false;
        self.timer = ROUND_TIME_FRAMES;
        self.phase = MatchPhase::Intro;
        self.phase_timer = 96;
        self.banner = if self.round >= 3 {
            "FINAL ROUND".to_string()
        } else {
            format!("ROUND {}", self.round)
        };
        self.emit("round_bell");
    }

    /// One frame. `None` lets the CPU (or the training dummy) play a fighter.
    pub fn step(&mut self, p1_input: Option<u32>, p2_input: Option<u32>) {
        self.events.clear();
        self.frame = self.frame.wrapping_add(1);
        self.shake = self.shake.saturating_sub(1);
        for sp in &mut self.sparks {
            sp.life = sp.life.saturating_sub(1);
        }
        self.sparks.retain(|s| s.life > 0);
        for f in &mut self.fighters {
            f.note_timer = f.note_timer.saturating_sub(1);
        }

        // Buttons are read on every frame, also while the action is frozen by
        // a hit: a tap made during it comes out right after.
        let human = [p1_input, p2_input];
        for i in 0..2 {
            if let Some(bits) = human[i] {
                self.read_input(i, bits);
            }
        }

        if self.super_freeze > 0 {
            self.super_freeze -= 1;
            return;
        }
        if self.hitstop > 0 {
            self.hitstop -= 1;
            return;
        }
        if self.duel > 0 {
            return self.step_duel(human.map(|h| h.is_some()));
        }

        match self.phase {
            MatchPhase::Intro => return self.step_intro(),
            MatchPhase::RoundEnd => return self.step_round_end(),
            MatchPhase::MatchEnd => {
                self.step_physics_only();
                return;
            }
            MatchPhase::Fight => {}
        }

        let mut input = [0u32; 2];
        for i in 0..2 {
            input[i] = match human[i] {
                Some(bits) => bits,
                None => {
                    let bits = if self.mode == GameMode::Training && self.dummy != dummy::CPU {
                        self.dummy_input(i)
                    } else {
                        self.cpu_input(i)
                    };
                    self.read_input(i, bits);
                    bits
                }
            };
        }

        self.step_fighter(0, input[0]);
        self.step_fighter(1, input[1]);
        self.release_orphan_throws();
        self.face_each_other();
        self.step_physics_and_pushbox();

        // Both blows are looked up before either lands, so a trade is a trade
        let blow0 = self.melee_contact(0);
        let blow1 = self.melee_contact(1);
        if let Some(hit) = blow0 {
            self.apply_hit(0, 1, &hit, input[1], None);
        }
        if let Some(hit) = blow1 {
            self.apply_hit(1, 0, &hit, input[0], None);
        }
        self.step_projectiles(input);

        if self.mode == GameMode::Training {
            self.training_refill();
            return;
        }

        self.timer = self.timer.saturating_sub(1);
        let ko0 = self.fighters[0].hp <= 0;
        let ko1 = self.fighters[1].hp <= 0;
        if ko0 || ko1 || self.timer == 0 {
            self.finish_round(ko0, ko1);
        }
    }

    fn step_intro(&mut self) {
        let start = if self.round == 1 { 111 } else { 95 };
        if self.phase_timer == start && self.round == 1 {
            self.emit("round_bell");
        }
        if self.phase_timer == 36 {
            self.banner = "FIGHT!".to_string();
            self.emit("fight_start");
        }
        self.phase_timer = self.phase_timer.saturating_sub(1);
        if self.phase_timer == 0 {
            self.phase = MatchPhase::Fight;
            self.banner.clear();
        }
    }

    fn step_round_end(&mut self) {
        // The final blow falls in slow motion
        if self.slowmo > 0 {
            self.slowmo -= 1;
            if self.slowmo % 3 == 0 {
                self.step_physics_only();
            }
        } else {
            self.step_physics_only();
        }
        if self.phase_timer == 62 {
            for i in 0..2 {
                if self.fighters[i].hp > 0 && self.fighters[i].action != Action::Defeat && self.winner_of_round() == i as i8 {
                    self.fighters[i].set_action(Action::Victory, 0);
                }
            }
        }
        for i in 0..2 {
            self.fighters[i].action_frame = self.fighters[i].action_frame.saturating_add(1);
            self.step_giant(i, 0);
        }
        self.phase_timer = self.phase_timer.saturating_sub(1);
        if self.phase_timer > 0 {
            return;
        }
        let needed = if self.mode == GameMode::Survival { 1 } else { 2 };
        if self.fighters[0].wins >= needed {
            self.phase = MatchPhase::MatchEnd;
            self.winner = 0;
            self.banner = "YOU WIN!".to_string();
            self.emit("victory");
        } else if self.fighters[1].wins >= needed {
            self.phase = MatchPhase::MatchEnd;
            self.winner = 1;
            self.banner = "DEFEAT".to_string();
            self.emit("defeat");
        } else {
            self.round = self.round.saturating_add(1);
            self.reset_round();
        }
    }

    /// Who won the round that just ended: 0, 1 or -1 for a draw.
    fn winner_of_round(&self) -> i8 {
        let lost = |i: usize| self.fighters[i].action == Action::Defeat;
        match (lost(0), lost(1)) {
            (false, true) => 0,
            (true, false) => 1,
            _ => -1,
        }
    }

    fn finish_round(&mut self, ko0: bool, ko1: bool) {
        self.phase = MatchPhase::RoundEnd;
        self.phase_timer = 130;
        self.projectiles.clear();
        for i in 0..2 {
            self.fighters[i].invuln = 0;
            self.dismiss(i);
        }
        if ko0 || ko1 {
            self.hitstop = 14;
            self.slowmo = 48;
            self.shake = 16;
            self.emit("ko");
            for (i, ko) in [ko0, ko1].into_iter().enumerate() {
                if ko {
                    self.fighters[i].set_action(Action::Defeat, 0);
                }
            }
            if ko0 && ko1 {
                self.banner = "DOUBLE K.O.!".to_string();
            } else if ko1 {
                self.fighters[0].wins += 1;
                let perfect = self.fighters[0].hp == self.fighters[0].max_hp;
                self.banner = if perfect { "PERFECT K.O.!" } else { "K.O.!" }.to_string();
                self.score += 1000
                    + self.fighters[0].hp as u32
                    + (self.timer / 60) * 10
                    + if perfect { 1500 } else { 0 };
            } else {
                self.fighters[1].wins += 1;
                self.banner = "K.O.!".to_string();
            }
            return;
        }
        // Time over: whoever has the larger share of health left
        let share = |f: &Fighter| f.hp * 1000 / f.max_hp.max(1);
        let (r0, r1) = (share(&self.fighters[0]), share(&self.fighters[1]));
        if r0 > r1 {
            self.fighters[0].wins += 1;
            self.fighters[1].set_action(Action::Defeat, 0);
            self.banner = "TIME OVER - P1".to_string();
            self.score += 800;
        } else if r1 > r0 {
            self.fighters[1].wins += 1;
            self.fighters[0].set_action(Action::Defeat, 0);
            self.banner = "TIME OVER - CPU".to_string();
        } else {
            self.banner = "DRAW".to_string();
        }
        self.emit("round_bell");
    }

    fn training_refill(&mut self) {
        for i in 0..2 {
            let f = &mut self.fighters[i];
            if f.combo_timer == 0 && !f.reeling() && f.hp < f.max_hp {
                f.hp = (f.hp + 12).min(f.max_hp);
            }
            if f.hp <= 0 {
                f.hp = 1;
            }
        }
        if self.frame % 6 == 0 {
            self.fighters[0].add_meter(1);
            self.fighters[0].add_spirit(SPIRIT_MAX / 50);
        }
    }

    // ------------------------------------------------------------------ input

    fn read_input(&mut self, idx: usize, input: u32) {
        let f = &mut self.fighters[idx];
        let pressed = input & !f.prev_input;
        f.prev_input = input;
        f.mash = f.mash.saturating_add((pressed & IN_BUTTONS).count_ones() as u8);
        f.tap_timer = f.tap_timer.saturating_sub(1);
        for (slot, bit) in [
            (B_LIGHT, IN_LIGHT),
            (B_HEAVY, IN_HEAVY),
            (B_SPECIAL, IN_SPECIAL),
            (B_DASH, IN_DASH),
            (B_SUPER, IN_SUPER),
            (B_POWER, IN_POWER),
            (B_INVERT, IN_INVERT),
            (B_GIANT, IN_GIANT),
            (B_UP, IN_UP),
        ] {
            if pressed & bit != 0 {
                f.buf[slot] = if bit == IN_UP { 5 } else { BUFFER_FRAMES };
            }
        }
        // Tapping a direction twice dashes
        for (bit, dir) in [(IN_LEFT, -1i8), (IN_RIGHT, 1i8)] {
            if pressed & bit != 0 && input & IN_DOWN == 0 {
                if f.tap_dir == dir && f.tap_timer > 0 {
                    f.dash_dir = dir;
                    f.dash_buf = 6;
                    f.tap_timer = 0;
                } else {
                    f.tap_dir = dir;
                    f.tap_timer = 13;
                }
            }
        }
    }

    fn step_fighter(&mut self, idx: usize, input: u32) {
        self.step_giant(idx, input);
        if self.duel > 0 {
            return;
        }
        self.tick_state(idx, input);
        // The buffer only runs down on live frames
        let f = &mut self.fighters[idx];
        for b in &mut f.buf {
            *b = b.saturating_sub(1);
        }
        f.dash_buf = f.dash_buf.saturating_sub(1);
    }

    fn tick_state(&mut self, idx: usize, input: u32) {
        self.tick_power(idx);
        {
            let f = &mut self.fighters[idx];
            f.invuln = f.invuln.saturating_sub(1);
            f.parry_window = f.parry_window.saturating_sub(1);
            f.dash_cool = f.dash_cool.saturating_sub(1);
            f.special_cool = f.special_cool.saturating_sub(1);
            f.flash = f.flash.saturating_sub(1);
            f.combo_timer = f.combo_timer.saturating_sub(1);
            f.low_guard = input & IN_DOWN != 0;
        }

        match self.fighters[idx].action {
            Action::Hitstun | Action::Stagger => {
                let f = &mut self.fighters[idx];
                f.action_frame = f.action_frame.saturating_add(1);
                if f.stun > 0 {
                    f.stun -= 1;
                    return;
                }
                f.set_action(Action::Idle, 0);
            }
            Action::Thrown => return,
            Action::Knockdown => {
                let f = &mut self.fighters[idx];
                f.action_frame = f.action_frame.saturating_add(1);
                if !f.down {
                    return;
                }
                if f.stun > 0 {
                    f.stun -= 1;
                    return;
                }
                f.down = false;
                f.juggle = 0;
                f.set_action(Action::Getup, 16);
                f.invuln = 22;
                return;
            }
            Action::Block | Action::Getup => {
                let f = &mut self.fighters[idx];
                f.action_frame += 1;
                if f.action_frame < f.action_total {
                    return;
                }
                f.set_action(Action::Idle, 0);
            }
            Action::Dash
            | Action::Parry
            | Action::Light
            | Action::Heavy
            | Action::Low
            | Action::Sweep
            | Action::AirLight
            | Action::AirHeavy
            | Action::Special
            | Action::Skill
            | Action::Super
            | Action::Ultra
            | Action::AirPower
            | Action::Feral
            | Action::FeralSkill
            | Action::FeralSuper
            | Action::Fused
            | Action::Throw
            | Action::Call
            | Action::Power => {
                self.advance_move(idx, input);
                return;
            }
            Action::Victory | Action::Defeat => return,
            Action::Idle | Action::Walk | Action::Crouch | Action::Jump => {}
        }

        if self.start_power(idx) || self.start_call(idx) || self.start_attack(idx, input) || self.start_dash_or_parry(idx, input) {
            return;
        }
        self.walk(idx, input);
    }

    /// Two buttons at once also call the super (a keyboard or a gamepad).
    fn wants_super(&self, idx: usize) -> bool {
        let f = &self.fighters[idx];
        f.meter >= 100 && (f.buf[B_SUPER] > 0 || (f.buf[B_SPECIAL] > 0 && f.buf[B_DASH] > 0))
    }

    /// Starts whatever attack is in the buffer, from standing, crouching or
    /// the air. Returns whether something came out.
    fn start_attack(&mut self, idx: usize, input: u32) -> bool {
        let f = &self.fighters[idx];
        let kind = f.kind;
        let grounded = f.on_ground();
        let down = input & IN_DOWN != 0;
        if grounded {
            if self.wants_super(idx) {
                self.start_super(idx, input);
                return true;
            }
            if f.inverse {
                if self.feral_ready(idx, down) {
                    self.start_feral(idx, down);
                    return true;
                }
            } else if f.buf[B_SPECIAL] > 0 && f.special_cool == 0 {
                if down {
                    if self.skill_ready(idx) {
                        self.start_skill(idx);
                        return true;
                    }
                } else if self.shot_ready(idx) {
                    self.start_special(idx);
                    return true;
                }
            }
            if f.buf[B_HEAVY] > 0 {
                let side = input & (IN_LEFT | IN_RIGHT);
                if side != 0 && !down && self.can_throw(idx) {
                    let dir = if side & IN_RIGHT != 0 { 1 } else { -1 };
                    let f = &mut self.fighters[idx];
                    f.buf[B_HEAVY] = 0;
                    f.set_action(Action::Throw, total(kind, Action::Throw));
                    f.throw_dir = dir;
                    f.vx = 0.0;
                    self.emit("whoosh_light");
                    return true;
                }
                self.start_normal(idx, if down { Action::Sweep } else { Action::Heavy });
                return true;
            }
            if f.buf[B_LIGHT] > 0 {
                self.fighters[idx].chain = 1;
                self.start_normal(idx, if down { Action::Low } else { Action::Light });
                return true;
            }
            return false;
        }
        if f.air_used {
            return false;
        }
        if self.air_ready(idx, down) {
            self.start_air(idx);
            return true;
        }
        if f.buf[B_HEAVY] > 0 {
            self.start_normal(idx, Action::AirHeavy);
            return true;
        }
        if f.buf[B_LIGHT] > 0 {
            self.start_normal(idx, Action::AirLight);
            return true;
        }
        if f.buf[B_SPECIAL] > 0 && !down && f.special_cool == 0 && f.core.spec().special_projectile && !f.inverse && self.shot_ready(idx) {
            self.fighters[idx].air_used = true;
            self.start_special(idx);
            return true;
        }
        false
    }

    fn start_dash_or_parry(&mut self, idx: usize, input: u32) -> bool {
        let f = &self.fighters[idx];
        if f.dash_cool > 0 || !f.on_ground() {
            return false;
        }
        let side = if input & IN_LEFT != 0 {
            -1i8
        } else if input & IN_RIGHT != 0 {
            1
        } else {
            0
        };
        let dir = if f.dash_buf > 0 {
            f.dash_dir
        } else if f.buf[B_DASH] > 0 {
            side
        } else {
            return false;
        };
        let spec = f.kind.spec();
        let (x, y) = (f.x, f.y);
        let f = &mut self.fighters[idx];
        f.buf[B_DASH] = 0;
        f.dash_buf = 0;
        if dir == 0 {
            // Neutral Y: parry stance
            f.set_action(Action::Parry, 20);
            f.parry_window = 10;
            f.dash_cool = 24;
            f.vx *= 0.3;
            self.emit("parry_stance");
        } else {
            // Backwards it is safer, forwards it is faster
            let back = dir != f.facing;
            f.set_action(Action::Dash, if back { 15 } else { 13 });
            f.invuln = if back { 9 } else { 5 };
            f.dash_cool = 24;
            // Reves, awakened, steps over a fold of the floor
            let fold = if f.awakened_as(FighterKind::Reves) { 1.85 } else { 1.0 };
            f.vx = dir as f32 * spec.dash_speed * f.power_speed() * fold * if back { 0.82 } else { 1.0 };
            self.spark(4, x, y - 6.0, 12);
            self.emit("dash");
        }
        true
    }

    fn walk(&mut self, idx: usize, input: u32) {
        let spec = self.fighters[idx].kind.spec();
        let move_dir = (input & IN_RIGHT != 0) as i8 - (input & IN_LEFT != 0) as i8;
        let f = &mut self.fighters[idx];
        let speed = spec.walk_speed * f.power_speed();
        f.action_frame = f.action_frame.wrapping_add(1);
        if !f.on_ground() {
            // Subtle air control
            let top = speed * 1.15;
            f.vx = (f.vx + move_dir as f32 * 0.18).clamp(-top, top);
            // Up and then a side, a moment later, is a diagonal jump too
            if move_dir != 0 && f.vy < spec.jump_vy * JUMP_AIM {
                f.vx = move_dir as f32 * speed * 0.95;
            }
            f.action = Action::Jump;
            if f.buf[B_UP] > 0 && !f.air_jump && (f.awakened_as(FighterKind::Kairo) || f.has_perk(Perk::Wings)) {
                // Storm Heart: the wind carries him up once more
                f.buf[B_UP] = 0;
                f.air_jump = true;
                f.vy = spec.jump_vy * 0.86;
                f.vx = move_dir as f32 * speed;
                let (x, y) = (f.x, f.y);
                self.spark(5, x, y - 6.0, 12);
                self.emit("jump");
            }
            return;
        }
        f.air_used = false;
        f.air_jump = false;
        if f.buf[B_UP] > 0 {
            f.buf[B_UP] = 0;
            f.set_action(Action::Jump, 0);
            f.vy = spec.jump_vy;
            f.vx = move_dir as f32 * speed * 0.95;
            self.emit("jump");
            return;
        }
        let next = if input & IN_DOWN != 0 {
            f.vx *= 0.5;
            Action::Crouch
        } else if move_dir != 0 {
            let back = move_dir != f.facing;
            f.vx = move_dir as f32 * speed * if back { 0.8 } else { 1.0 };
            Action::Walk
        } else {
            f.vx *= 0.55;
            Action::Idle
        };
        if f.action != next {
            f.action = next;
            f.action_frame = 0;
        }
    }

    // ------------------------------------------------------------------ moves

    fn start_normal(&mut self, idx: usize, action: Action) {
        let f = &mut self.fighters[idx];
        let len = f.length(action);
        f.set_action(action, len);
        let heavy = matches!(action, Action::Heavy | Action::Sweep | Action::AirHeavy);
        f.buf[if heavy { B_HEAVY } else { B_LIGHT }] = 0;
        match action {
            Action::Light => f.vx = f.facing as f32 * 2.2,
            Action::Low => f.vx = f.facing as f32 * 1.4,
            Action::Heavy => {
                f.vx = f.facing as f32 * 3.4;
                // Nadir, awakened: nothing stops a heavy blow
                f.armor = (f.awakened_as(FighterKind::Nadir) || f.has_perk(Perk::Thick)) as u8;
            }
            Action::Sweep => f.vx = f.facing as f32 * 1.8,
            _ => f.air_used = true,
        }
        if heavy && f.on_ground() && f.touch(action) == Some(Touch::Quake) {
            self.shake = self.shake.max(5);
        }
        self.emit(if heavy { "whoosh_heavy" } else { "whoosh_light" });
    }

    /// Only one of your own flying projectiles at a time.
    pub(crate) fn shot_ready(&self, idx: usize) -> bool {
        let f = &self.fighters[idx];
        // Prism Heart: Rumbo juggles two boomerangs
        let max = if f.awakened_as(FighterKind::Rumbo) { 2 } else { 1 };
        !f.core.spec().special_projectile
            || self.projectiles.iter().filter(|p| p.owner as usize == idx && p.travels() && !p.is_super && !p.is_echo()).count() < max
    }

    fn skill_ready(&self, idx: usize) -> bool {
        !self.projectiles.iter().any(|p| p.owner as usize == idx && !p.travels() && !p.is_echo())
    }

    fn start_special(&mut self, idx: usize) {
        let f = &mut self.fighters[idx];
        let spec = f.core.spec();
        f.set_action(Action::Special, total(f.core, Action::Special));
        f.buf[B_SPECIAL] = 0;
        f.special_cool = 28;
        f.add_meter(3);
        if spec.special_lunge > 0.0 && !spec.special_projectile {
            f.vx = f.facing as f32 * spec.special_lunge;
            if f.core == FighterKind::Kairo {
                f.vy = -5.0;
            }
        } else if f.on_ground() {
            f.vx *= 0.2;
        }
        self.emit("special_cast");
    }

    fn start_skill(&mut self, idx: usize) {
        let f = &mut self.fighters[idx];
        f.set_action(Action::Skill, total(f.core, Action::Skill));
        f.buf[B_SPECIAL] = 0;
        f.special_cool = 34;
        f.add_meter(3);
        f.vx = 0.0;
        match f.core {
            FighterKind::Kairo => {
                f.vx = f.facing as f32 * 2.0;
                f.invuln = 9;
            }
            FighterKind::Cora => f.vx = f.facing as f32 * 2.6,
            _ => {}
        }
        self.emit("special_cast");
    }

    fn start_super(&mut self, idx: usize, input: u32) {
        let f = &self.fighters[idx];
        // A fusion has the Ultra too, whoever commands
        if f.inverse && !f.is_fused() {
            self.start_feral_super(idx);
            return;
        }
        if self.wants_ultra(idx, input) {
            self.start_ultra(idx);
            return;
        }
        if self.fighters[idx].is_fused() {
            self.start_fused(idx);
            return;
        }
        let f = &mut self.fighters[idx];
        f.set_action(Action::Super, total(f.head, Action::Super));
        f.meter = 0;
        f.buf = [0; BUTTONS];
        f.vx = 0.0;
        // Rumbo's Prism Star makes him untouchable while it shines
        f.invuln = if f.head == FighterKind::Rumbo { 38 } else { 16 };
        let (x, y) = (f.x, f.y - 42.0);
        self.super_freeze = 34;
        self.super_owner = idx as u8;
        self.shake = 8;
        self.spark(5, x, y, 24);
        self.emit("super_flash");
    }

    fn advance_move(&mut self, idx: usize, input: u32) {
        self.fighters[idx].action_frame += 1;
        let af = self.fighters[idx].action_frame;
        let action = self.fighters[idx].action;
        match action {
            Action::Special => {
                // Neon Overload: Vesper throws a second blade
                let again = af == 18 && self.fighters[idx].awakened_as(FighterKind::Vesper);
                if (af == 11 || again) && self.fighters[idx].core.spec().special_projectile {
                    self.spawn_special(idx);
                }
            }
            Action::Skill => self.advance_skill(idx, af),
            Action::Super => self.advance_super(idx, af),
            Action::Ultra => self.advance_ultra(idx, af),
            Action::AirPower => self.advance_air(idx, af),
            Action::Feral | Action::FeralSkill | Action::FeralSuper => self.advance_feral(idx, af),
            Action::Fused => self.advance_fused(idx, af),
            Action::Power => self.advance_power(idx, af),
            Action::Throw => {
                self.advance_throw(idx, af);
                if self.fighters[idx].action != Action::Throw {
                    return;
                }
            }
            _ => {}
        }

        self.echo_of(idx, af);

        // A dash can turn into an attack or a jump near its end
        if action == Action::Dash && af >= 8 {
            self.fighters[idx].vx *= 0.8;
            if self.fighters[idx].vx * self.fighters[idx].facing as f32 > 0.0 && self.start_attack(idx, input) {
                return;
            }
        }
        if self.fighters[idx].cancel_ok && self.cancel_move(idx, action, af, input) {
            return;
        }

        let f = &mut self.fighters[idx];
        if f.action_frame >= f.action_total {
            let next = if f.on_ground() { Action::Idle } else { Action::Jump };
            f.set_action(next, 0);
        }
    }

    /// Light > Light > Heavy > Special > Super, once the move touched.
    fn cancel_move(&mut self, idx: usize, action: Action, af: u16, input: u32) -> bool {
        let f = &self.fighters[idx];
        let down = input & IN_DOWN != 0;
        let grounded = f.on_ground();
        match action {
            Action::Light | Action::Low | Action::Heavy if grounded => {
                if self.wants_super(idx) {
                    self.start_super(idx, input);
                    return true;
                }
                if f.inverse {
                    if self.feral_ready(idx, down) {
                        self.start_feral(idx, down);
                        return true;
                    }
                } else if f.buf[B_SPECIAL] > 0 && f.special_cool == 0 {
                    if down && self.skill_ready(idx) {
                        self.start_skill(idx);
                        return true;
                    }
                    if !down && self.shot_ready(idx) {
                        self.start_special(idx);
                        return true;
                    }
                }
                if action != Action::Heavy {
                    if f.buf[B_HEAVY] > 0 {
                        self.start_normal(idx, if down { Action::Sweep } else { Action::Heavy });
                        return true;
                    }
                    if f.buf[B_LIGHT] > 0 && f.chain < 3 && af >= 7 {
                        self.fighters[idx].chain += 1;
                        self.start_normal(idx, if down { Action::Low } else { Action::Light });
                        return true;
                    }
                }
                false
            }
            Action::AirLight if f.buf[B_HEAVY] > 0 => {
                self.start_normal(idx, Action::AirHeavy);
                true
            }
            Action::Special | Action::Skill | Action::Feral | Action::FeralSkill if grounded && f.landed && self.wants_super(idx) => {
                self.start_super(idx, input);
                true
            }
            _ => false,
        }
    }

    fn advance_skill(&mut self, idx: usize, af: u16) {
        let rival_x = self.fighters[1 - idx].x;
        let f = &mut self.fighters[idx];
        let face = f.facing as f32;
        let (x, y) = (f.x, f.y);
        match f.core {
            FighterKind::Kairo => {
                if af == 4 {
                    f.vy = -12.0;
                    self.emit("whoosh_heavy");
                }
            }
            FighterKind::Bram => {
                if af == 3 {
                    f.armor = 1;
                }
                if (4..=20).contains(&af) {
                    f.vx = face * 7.6;
                    if af % 6 == 0 {
                        self.spark(4, x - face * 18.0, y - 4.0, 12);
                    }
                }
                if af == 21 {
                    self.fighters[idx].armor = 0;
                }
            }
            FighterKind::Vesper => {
                if af == 7 {
                    f.invuln = 9;
                }
                if af == 13 {
                    // Appears behind the rival, or in front when a wall is there
                    let side = if rival_x >= x { 1.0 } else { -1.0 };
                    let mut to = rival_x + side * 50.0;
                    if !(ARENA_LEFT..=ARENA_RIGHT).contains(&to) {
                        to = rival_x - side * 50.0;
                    }
                    f.x = to;
                    f.facing = if rival_x >= to { 1 } else { -1 };
                    self.spark(5, x, y - 42.0, 14);
                    self.spark(5, to, y - 42.0, 14);
                    self.emit("warp");
                }
            }
            FighterKind::Cora => {
                if af == 5 {
                    self.emit("whoosh_heavy");
                }
            }
            FighterKind::Solis => {
                if af == 8 {
                    let at = rival_x.clamp(ARENA_LEFT, ARENA_RIGHT);
                    self.spawn_ground_shot(idx, shot::SUN_PILLAR, at, 40.0, 112.0, 96, 20);
                }
            }
            FighterKind::Umbra => {
                if af == 10 {
                    let at = (x + face * 150.0).clamp(ARENA_LEFT, ARENA_RIGHT);
                    self.spawn_ground_shot(idx, shot::GRAVITY_WELL, at, 46.0, 70.0, 74, 34);
                }
            }
            FighterKind::Niva => {
                if af == 9 {
                    // Ice Spires: a row that grows away from her
                    let many = if f.power > 0 { 5 } else { 3 };
                    for k in 0..many {
                        let at = x + face * (62.0 + 46.0 * k as f32);
                        if (ARENA_LEFT - 20.0..=ARENA_RIGHT + 20.0).contains(&at) {
                            self.spawn_ground_shot(idx, shot::ICE, at, 34.0, 76.0, 72, 4 + 6 * k);
                        }
                    }
                }
            }
            FighterKind::Tambo => {
                if af == 4 {
                    // Comes down right when the stomp hits
                    f.vy = -4.9;
                }
                if af == 18 {
                    self.shake = self.shake.max(8);
                    for side in [-1.0, 1.0] {
                        self.spark(4, x + side * 40.0, GROUND_Y - 4.0, 14);
                        self.spark(4, x + side * 84.0, GROUND_Y - 4.0, 18);
                    }
                    self.emit("thud");
                }
            }
            FighterKind::Oriel => {
                if af == 9 {
                    // Looking Glass: sends shots back; awakened, one on each side
                    let sides: &[f32] = if f.power > 0 { &[1.0, -1.0] } else { &[1.0] };
                    for side in sides {
                        let at = (x + face * side * 66.0).clamp(ARENA_LEFT, ARENA_RIGHT);
                        self.spawn_ground_shot(idx, shot::MIRROR, at, 26.0, 104.0, 70, 10);
                        if let Some(p) = self.projectiles.last_mut() {
                            p.life = MIRROR_LIFE;
                        }
                    }
                }
            }
            FighterKind::Nadir => {
                if af == 10 {
                    // Falling Stars: one where the rival is, one where it would run to
                    for (away, delay) in [(0.0, 20), (92.0, 30)] {
                        let at = rival_x + face * away;
                        if (ARENA_LEFT..=ARENA_RIGHT).contains(&at) {
                            self.spawn_ground_shot(idx, shot::METEOR, at, 46.0, 120.0, 72, delay);
                        }
                    }
                }
            }
            FighterKind::Zarek => {
                if af == LEAP_FROM {
                    // Lion's Leap: as far as the rival is, up to a point
                    let side = if rival_x >= x { 1.0 } else { -1.0 };
                    f.facing = side as i8;
                    f.vy = LEAP_VY;
                    f.vx = side * (((rival_x - x).abs() - 30.0) / LEAP_AIR).clamp(1.0, LEAP_TOP);
                    self.emit("whoosh_heavy");
                }
            }
            FighterKind::Mirela => {
                if af == 10 {
                    // Wet Ink: a blot that waits on the floor; awakened, two
                    let many = if f.power > 0 { 2 } else { 1 };
                    for k in 0..many {
                        let at = x + face * (104.0 + 96.0 * k as f32);
                        if (ARENA_LEFT..=ARENA_RIGHT).contains(&at) {
                            self.spawn_ground_shot(idx, shot::BLOT, at, 56.0, 20.0, 84, 16);
                            if let Some(p) = self.projectiles.last_mut() {
                                p.life = BLOT_LIFE;
                            }
                        }
                    }
                }
            }
            FighterKind::Boldo => {
                if af == 3 {
                    f.armor = 1;
                }
                if af == 10 {
                    // Thorn Wall: two rows that come up in front of him
                    for (away, delay) in [(56.0, 4), (102.0, 12)] {
                        let at = x + face * away;
                        if (ARENA_LEFT - 20.0..=ARENA_RIGHT + 20.0).contains(&at) {
                            self.spawn_ground_shot(idx, shot::THORN, at, 40.0, 84.0, 80, delay);
                        }
                    }
                }
                if af == 16 {
                    self.fighters[idx].armor = 0;
                }
            }
            FighterKind::Alba => {
                if af == 9 {
                    // Three Sunrises: the light walks away from her
                    for k in 0..3u16 {
                        let at = x + face * (70.0 + 72.0 * k as f32);
                        if (ARENA_LEFT - 20.0..=ARENA_RIGHT + 20.0).contains(&at) {
                            self.spawn_ground_shot(idx, shot::DAWN, at, 36.0, 104.0, 76, 8 + 9 * k);
                        }
                    }
                }
            }
            FighterKind::Reves => {
                if af == 10 {
                    // Underfoot: the floor turns over under the rival, and behind it
                    for (away, delay) in [(0.0, 18), (-84.0, 28)] {
                        let at = rival_x + face * away;
                        if (ARENA_LEFT..=ARENA_RIGHT).contains(&at) {
                            self.spawn_ground_shot(idx, shot::RIPPLE, at, 48.0, 92.0, 78, delay);
                        }
                    }
                }
            }
            FighterKind::Bruma => {
                if af == 9 {
                    // Grey Flock: three sheep of fog jump, one after another
                    for k in 0..3u16 {
                        let at = x + face * (64.0 + 58.0 * k as f32);
                        if (ARENA_LEFT - 20.0..=ARENA_RIGHT + 20.0).contains(&at) {
                            self.spawn_ground_shot(idx, shot::FLOCK, at, 44.0, 66.0, 74, 6 + 9 * k);
                        }
                    }
                }
            }
            FighterKind::Ascua => {
                if af == 3 {
                    f.armor = 1;
                }
                if af == 11 {
                    // Nest Fire: two mouths of fire open in front of her
                    for (away, delay) in [(66.0, 4), (126.0, 13)] {
                        let at = x + face * away;
                        if (ARENA_LEFT - 20.0..=ARENA_RIGHT + 20.0).contains(&at) {
                            self.spawn_ground_shot(idx, shot::EMBER, at, 44.0, 108.0, 82, delay);
                        }
                    }
                }
                if af == 16 {
                    self.fighters[idx].armor = 0;
                }
            }
            FighterKind::Rumbo => {
                if af == 1 {
                    f.vy = -10.6;
                    f.vx = face * 3.2;
                }
                if af == 15 {
                    f.vy = 9.0;
                    f.vx = face * 5.4;
                    self.emit("drill");
                }
            }
        }
    }

    fn advance_super(&mut self, idx: usize, af: u16) {
        let kind = self.fighters[idx].head;
        let spec = kind.spec();
        if spec.super_projectile {
            if af == 14 {
                self.spawn_super(idx);
            }
            return;
        }
        let rival_x = self.fighters[1 - idx].x;
        let f = &mut self.fighters[idx];
        let face = f.facing as f32;
        let x = f.x;
        if kind == FighterKind::Bram {
            if af == 6 {
                f.vx = face * 7.0;
            }
            for (k, at) in [14u16, 22, 30].into_iter().enumerate() {
                if af == at {
                    let px = x + face * (84.0 + 78.0 * k as f32);
                    if (ARENA_LEFT - 20.0..=ARENA_RIGHT + 20.0).contains(&px) {
                        self.spawn_ground_shot(idx, shot::LAVA_PILLAR, px, 44.0, 120.0, spec.super_dmg * 42 / 100, 3);
                        self.shake = 9;
                    }
                }
            }
            return;
        }
        if kind == FighterKind::Tambo {
            // Storm Festival: three bolts that follow the rival
            if [12u16, 22, 32].contains(&af) {
                let to = self.fighters[1 - idx].x.clamp(ARENA_LEFT, ARENA_RIGHT);
                self.spawn_ground_shot(idx, shot::THUNDER, to, 58.0, 170.0, spec.super_dmg / 3, 11);
                self.shake = 9;
            }
            return;
        }
        if kind == FighterKind::Boldo {
            // The Forest Walks: thorns that grow away from him, on both sides
            for (k, at) in [12u16, 21, 30].into_iter().enumerate() {
                if af == at {
                    for side in [-1.0, 1.0] {
                        let px = x + side * (62.0 + 74.0 * k as f32);
                        if (ARENA_LEFT - 20.0..=ARENA_RIGHT + 20.0).contains(&px) {
                            self.spawn_ground_shot(idx, shot::THORN, px, 58.0, 126.0, spec.super_dmg * 38 / 100, 4);
                            if let Some(p) = self.projectiles.last_mut() {
                                p.is_super = true;
                                p.hits = if k == 0 { 2 } else { 1 };
                            }
                        }
                    }
                    self.shake = 9;
                }
            }
            return;
        }
        let last = crate::moves::last_active(kind, Action::Super);
        if f.power > 0 {
            // Awakened, the rush goes after the rival
            if af + 5 < last {
                let side = if rival_x >= x { 1.0 } else { -1.0 };
                f.facing = side as i8;
                f.vx = side * (((rival_x - x).abs() - 46.0) * 0.3).clamp(0.0, if af < 8 { 26.0 } else { 14.0 });
            }
            return;
        }
        if af == 3 {
            f.vx = face * 9.5;
        } else if af > 7 && af + 5 < last {
            // Keeps pressing forward, so every hit of the rush connects
            f.vx = face * f.vx.abs().max(3.6);
        }
    }

    // ----------------------------------------------------------------- throws

    fn can_throw(&self, idx: usize) -> bool {
        let (me, rival) = (&self.fighters[idx], &self.fighters[1 - idx]);
        rival.on_ground()
            && rival.hittable()
            && !matches!(
                rival.action,
                Action::Hitstun | Action::Knockdown | Action::Block | Action::Stagger | Action::Super | Action::Ultra | Action::FeralSuper | Action::Fused
            )
            && (me.x - rival.x).abs() <= THROW_REACH
    }

    fn advance_throw(&mut self, idx: usize, af: u16) {
        let other = 1 - idx;
        if af == THROW_GRAB {
            let clash = self.fighters[other].action == Action::Throw;
            if clash {
                self.throw_tech(idx, other);
                return;
            }
            if !self.can_throw(idx) {
                return; // It misses and leaves you open
            }
            let v = &mut self.fighters[other];
            if v.buf[B_HEAVY] > 0 {
                self.throw_tech(idx, other);
                return;
            }
            v.set_action(Action::Thrown, 0);
            v.vx = 0.0;
            self.fighters[idx].landed = true;
            self.fighters[idx].action_total = 38;
            self.emit("throw");
        }
        if !self.fighters[idx].landed {
            return;
        }
        if af > THROW_GRAB && af <= THROW_TECH && self.fighters[other].buf[B_HEAVY] > 0 {
            self.throw_tech(idx, other);
            return;
        }
        let (x, face, dir) = {
            let f = &self.fighters[idx];
            (f.x, f.facing as f32, f.throw_dir as f32)
        };
        if af < THROW_RELEASE {
            let v = &mut self.fighters[other];
            let side = if af < 12 { face } else { dir };
            let to = (x + side * 30.0).clamp(ARENA_LEFT, ARENA_RIGHT);
            v.x += (to - v.x) * 0.35;
            v.facing = -(face as i8);
        } else if af == THROW_RELEASE {
            let me = &self.fighters[idx];
            let dmg = me.power_dmg(70 + me.kind.spec().heavy_dmg / 2);
            let v = &mut self.fighters[other];
            v.x = (x + dir * 44.0).clamp(ARENA_LEFT, ARENA_RIGHT);
            v.hp = (v.hp - dmg).max(0);
            v.combo_hits = 1;
            v.combo_dmg = dmg;
            v.last_hit_dmg = dmg;
            v.flash = 8;
            v.set_action(Action::Knockdown, 0);
            v.down = false;
            v.juggle = MAX_JUGGLE; // A throw cannot be juggled
            v.vx = dir * 6.0;
            v.vy = -6.4;
            v.add_meter(8);
            let (vx, vy) = (v.x, v.y);
            self.fighters[idx].add_meter(10);
            self.spirit_from_hit(idx, other, dmg);
            if idx == 0 {
                self.score += dmg as u32;
            }
            self.hitstop = 7;
            self.shake = 9;
            self.spark(1, vx, vy - 40.0, 16);
            self.emit("hit_heavy");
        }
    }

    fn throw_tech(&mut self, a: usize, b: usize) {
        for i in [a, b] {
            let away = if self.fighters[i].x >= self.fighters[1 - i].x { 1.0 } else { -1.0 };
            let f = &mut self.fighters[i];
            f.set_action(Action::Hitstun, 0);
            f.stun = 10;
            f.combo_hits = 0;
            f.vx = away * 7.0;
            f.invuln = 10;
            f.buf = [0; BUTTONS];
            f.say(note::TECH);
        }
        let x = (self.fighters[a].x + self.fighters[b].x) * 0.5;
        self.hitstop = 6;
        self.spark(2, x, GROUND_Y - 46.0, 14);
        self.emit("tech");
    }

    /// If whoever was throwing got hit (their own boomerang will do), the
    /// other one is let go.
    fn release_orphan_throws(&mut self) {
        for i in 0..2 {
            if self.fighters[i].action == Action::Thrown && self.fighters[1 - i].action != Action::Throw {
                self.fighters[i].set_action(Action::Idle, 0);
            }
        }
    }

    // ------------------------------------------------------------ projectiles

    fn spawn_special(&mut self, idx: usize) {
        let f = &self.fighters[idx];
        let dir = f.facing as f32;
        let (kind, speed, w, h, life, hits) = match f.core {
            FighterKind::Vesper => (shot::PULSE, 10.5, 24.0, 14.0, 62, 1),
            FighterKind::Solis => (shot::ORB, 6.4, 24.0, 24.0, 100, 1),
            FighterKind::Rumbo => (shot::BOOMERANG, 12.0, 24.0, 16.0, 120, 2),
            FighterKind::Tambo => (shot::WAVE, 7.6, 30.0, 34.0, 84, 1),
            FighterKind::Oriel => (shot::SHARD, 9.4, 28.0, 14.0, 70, 1),
            FighterKind::Mirela => (shot::INK, 8.4, 30.0, 22.0, 84, 1),
            FighterKind::Alba => (shot::RAY, 12.4, 44.0, 10.0, 58, 1),
            FighterKind::Reves => (shot::SHADE, 9.8, 26.0, 40.0, 70, 1),
            FighterKind::Bruma => (shot::WISP, 5.6, 26.0, 28.0, 120, 1),
            _ => (shot::GEAR, 8.0, 26.0, 24.0, 76, 1),
        };
        let dmg = f.core.spec().special_dmg;
        let (w, h, hits, dmg) = match f.core {
            // High Noon: a bigger sun that burns twice
            FighterKind::Solis if f.awakened_as(FighterKind::Solis) => (42.0, 42.0, 2, dmg * 7 / 10),
            FighterKind::Vesper if f.awakened_as(FighterKind::Vesper) => (w, h, hits, dmg * 3 / 4),
            _ => (w, h, hits, dmg),
        };
        let shot = Projectile {
            owner: idx as u8,
            kind,
            x: f.x + dir * 32.0,
            // The drum sends its wave along the ground
            y: if kind == shot::WAVE { GROUND_Y - 18.0 } else { f.y - 44.0 },
            vx: dir * speed,
            vy: 0.0,
            w,
            h,
            dmg,
            life,
            age: 0,
            delay: 0,
            hits,
            cool: 0,
            is_super: false,
            second: false,
        };
        self.projectiles.push(shot);
        self.emit("projectile");
    }

    fn spawn_super(&mut self, idx: usize) {
        let f = &self.fighters[idx];
        let dir = f.facing as f32;
        let tide = matches!(f.head, FighterKind::Cora | FighterKind::Bruma);
        let shot = Projectile {
            owner: idx as u8,
            kind: match f.head {
                FighterKind::Cora => shot::TIDE,
                FighterKind::Oriel => shot::PRISM,
                FighterKind::Alba => shot::AURORA,
                FighterKind::Bruma => shot::STAMPEDE,
                _ => shot::ECLIPSE,
            },
            x: f.x + dir * 44.0,
            y: if tide { GROUND_Y - 44.0 } else { f.y - 46.0 },
            vx: dir * if tide { 8.0 } else { 7.0 },
            vy: 0.0,
            w: 52.0,
            h: if tide { 88.0 } else { 56.0 },
            dmg: f.head.spec().super_dmg / 3,
            life: 110,
            age: 0,
            delay: 0,
            hits: 3,
            cool: 0,
            is_super: true,
            second: false,
        };
        self.projectiles.push(shot);
        self.shake = 9;
        self.emit("projectile");
    }

    /// What a fighter throws down from the air; the second one goes farther.
    pub(crate) fn spawn_air_shot(&mut self, idx: usize, n: u16) {
        self.spawn_special(idx);
        let f = &self.fighters[idx];
        let (dir, y) = (f.facing as f32, f.y);
        let dmg = crate::air::air_dmg(f.core);
        if let Some(p) = self.projectiles.last_mut() {
            p.vx = dir * if n == 0 { 6.0 } else { 8.4 };
            p.vy = 6.4;
            p.y = y - 30.0;
            p.dmg = dmg;
            if self.fighters[idx].inverse {
                (p.kind, p.w, p.h, p.hits) = (shot::SWARM, 24.0, 20.0, 1);
            }
        }
    }

    #[allow(clippy::too_many_arguments)]
    pub(crate) fn spawn_ground_shot(&mut self, idx: usize, kind: u8, x: f32, w: f32, h: f32, dmg: i32, delay: u16) {
        self.projectiles.push(Projectile {
            owner: idx as u8,
            kind,
            x,
            y: GROUND_Y - h * 0.5,
            vx: 0.0,
            vy: 0.0,
            w,
            h,
            dmg,
            life: delay + 16,
            age: 0,
            delay,
            hits: 1,
            cool: 0,
            is_super: matches!(kind, shot::LAVA_PILLAR | shot::RAIN | shot::RIFT | shot::THUNDER | shot::BEAM | shot::FANG | shot::VORTEX | shot::WALL | shot::FIST | shot::WRATH),
            second: false,
        });
        self.emit("projectile");
    }

    fn step_projectiles(&mut self, input: [u32; 2]) {
        // Two that meet in the air cancel out; a super goes through
        for i in 0..self.projectiles.len() {
            for j in (i + 1)..self.projectiles.len() {
                let (a, b) = (&self.projectiles[i], &self.projectiles[j]);
                if a.owner == b.owner || !a.travels() || !b.travels() || a.life == 0 || b.life == 0 {
                    continue;
                }
                if (a.x - b.x).abs() < (a.w + b.w) * 0.5 && (a.y - b.y).abs() < (a.h + b.h) * 0.5 {
                    // Awakened, Tambo's waves are as strong as a Super
                    let strong = |p: &Projectile| {
                        p.is_super || (p.kind == shot::WAVE && self.fighters[p.owner as usize].awakened_as(FighterKind::Tambo))
                    };
                    let (sa, sb) = (strong(a), strong(b));
                    let (x, y) = ((a.x + b.x) * 0.5, (a.y + b.y) * 0.5);
                    if sa == sb || sb {
                        self.projectiles[i].life = 0;
                    }
                    if sa == sb || sa {
                        self.projectiles[j].life = 0;
                    }
                    self.spark(2, x, y, 14);
                    self.emit("clash");
                }
            }
        }

        self.reflect_shots();
        self.step_feral_shots();
        self.step_fused_shots();

        // Cora's spinning lance breaks them
        for i in 0..2 {
            let f = &self.fighters[i];
            if f.core != FighterKind::Cora || f.action != Action::Skill || !(4..=22).contains(&f.action_frame) {
                continue;
            }
            let (fx, fy) = (f.x, f.y - 46.0);
            for k in 0..self.projectiles.len() {
                let p = &mut self.projectiles[k];
                if p.owner as usize != i && p.travels() && !p.is_super && p.life > 0
                    && (p.x - fx).abs() < 78.0 && (p.y - fy).abs() < 60.0
                {
                    p.life = 0;
                    let (x, y) = (p.x, p.y);
                    self.spark(2, x, y, 14);
                    self.emit("clash");
                }
            }
        }

        for i in 0..self.projectiles.len() {
            if self.projectiles[i].life == 0 {
                continue;
            }
            let owner = self.projectiles[i].owner as usize;
            let owner_x = self.fighters[owner].x;
            let rival = &self.fighters[1 - owner];
            let (rival_x, rival_free) = (rival.x, rival.hittable() && rival.on_ground());
            {
                let p = &mut self.projectiles[i];
                p.age += 1;
                p.life -= 1;
                p.cool = p.cool.saturating_sub(1);
                p.delay = p.delay.saturating_sub(1);
                if matches!(p.kind, shot::BOOMERANG | shot::RETURN) {
                    // Out, a stop, and back to the hand
                    let home = if owner_x >= p.x { 1.0 } else { -1.0 };
                    if p.age <= 34 {
                        p.vx *= 0.955;
                        if p.age == 34 {
                            p.hits = 1;
                            p.cool = 0;
                        }
                    } else {
                        p.vx = (p.vx + home * 0.7).clamp(-10.0, 10.0);
                        if (p.x - owner_x).abs() < 16.0 {
                            p.life = 0;
                            continue;
                        }
                    }
                }
                let sticks = p.is_super || p.kind == shot::ORB;
                p.x += p.vx * if p.cool > 0 && sticks { 0.3 } else { 1.0 };
                p.y += p.vy;
                if p.kind == shot::INK && p.vy == 0.0 {
                    // The bird flaps its wings
                    p.y += (p.age as f32 * 0.24).cos() * 2.0;
                }
                if p.vy > 0.0 && p.y > GROUND_Y - 8.0 {
                    p.life = 0;
                    let x = p.x;
                    self.spark(4, x, GROUND_Y - 4.0, 12);
                    continue;
                }
                // The great breath is longer than the arena: only its middle can be out.
                // And the walls of a fusion come from outside
                if !matches!(p.kind, shot::BEAM | shot::WALL | shot::BLOW | shot::WRATH) && (p.x < ARENA_LEFT - 60.0 || p.x > ARENA_RIGHT + 60.0) {
                    p.life = 0;
                    continue;
                }
            }
            let pulls = match self.projectiles[i].kind {
                shot::GRAVITY_WELL => self.projectiles[i].delay > 0,
                shot::RIFT => true,
                _ => false,
            };
            if pulls && rival_free {
                // Pulls the rival in until it bursts
                let dx = self.projectiles[i].x - rival_x;
                if dx.abs() < 170.0 && dx.abs() > 6.0 {
                    let v = &mut self.fighters[1 - owner];
                    v.x = (v.x + dx.signum() * 1.9).clamp(ARENA_LEFT, ARENA_RIGHT);
                }
            }
            if self.projectiles[i].delay == 1 {
                self.emit("burst");
                self.shake = self.shake.max(4);
            }
            self.projectile_contact(i, input);
        }
        self.projectiles.retain(|p| p.life > 0);
    }

    /// Oriel's mirrors send back what the rival throws. A Super breaks them.
    fn reflect_shots(&mut self) {
        for m in 0..self.projectiles.len() {
            let mirror = &self.projectiles[m];
            if mirror.kind != shot::MIRROR || mirror.delay > 0 || mirror.life == 0 {
                continue;
            }
            let (owner, mx, mw) = (mirror.owner, mirror.x, mirror.w);
            for k in 0..self.projectiles.len() {
                let p = &mut self.projectiles[k];
                if p.owner == owner || !p.travels() || p.life == 0 || (p.x - mx).abs() > (p.w + mw) * 0.5 + 4.0 {
                    continue;
                }
                let (x, y) = (p.x, p.y);
                if p.is_super {
                    self.projectiles[m].life = 0;
                } else {
                    p.owner = owner;
                    p.vx = -p.vx;
                    p.hits = 1;
                    p.cool = 0;
                    p.life = p.life.max(60);
                }
                self.spark(3, x, y, 14);
                self.emit("clash");
            }
        }
    }

    fn projectile_contact(&mut self, i: usize, input: [u32; 2]) {
        let p = self.projectiles[i].clone();
        let def_idx = 1 - p.owner as usize;
        let def = &self.fighters[def_idx];
        if p.delay > 0 || p.cool > 0 || p.hits == 0 || !def.hittable() {
            return;
        }
        let h = def.height();
        if (p.x - def.x).abs() > p.w * 0.5 + HURT_W || (p.y - (def.y - h * 0.5)).abs() > (p.h + h) * 0.5 {
            return;
        }
        let ground = !p.travels();
        if !ground && !p.is_super && self.fighters[def_idx].awakened_as(FighterKind::Bruma) && self.roll() < 50 {
            // Thick Fog: half of what flies at her gets lost in it
            self.projectiles[i].life = 0;
            self.spark(4, p.x, p.y, 16);
            self.emit("warp");
            return;
        }
        // The Ultras hold the rival on its feet until their last blow
        let holds = match p.kind {
            shot::RIFT => p.hits > 1,
            shot::RAIN | shot::FANG => p.w < crate::ultra::LAST_FALL,
            shot::BREATH | shot::BEAM | shot::VORTEX | shot::HALO => p.hits > 1,
            shot::WALL => true,
            shot::BLOW => p.hits > 1,
            shot::WRATH => p.w < crate::ultra::LAST_FALL || p.hits > 1,
            shot::FIST | shot::MISSILE => p.w < crate::ultra::LAST_FALL,
            _ => false,
        };
        let last = p.hits == 1 && !holds;
        let hit = Hit {
            from: 0,
            to: 0,
            bit: 0,
            dmg: p.dmg,
            reach: 0.0,
            back: 0.0,
            top: 0.0,
            bottom: 0.0,
            knock_x: if holds { 0.0 } else if ground { 1.8 } else if p.is_super && last { 8.6 } else if p.is_super { 2.6 } else { 4.6 },
            knock_y: if ground { -8.4 } else { -7.0 },
            stun: if p.is_super { 30 } else { 21 },
            guard: 15,
            level: Level::Mid,
            launch: (ground && !holds) || (p.is_super && last),
            heavy: true,
            is_super: p.is_super,
        };
        self.projectiles[i].hits -= 1;
        self.projectiles[i].cool = 9;
        // A boomerang flies on after hitting; the rest go out with their last hit
        if self.projectiles[i].hits == 0 && !matches!(p.kind, shot::BOOMERANG | shot::RETURN) && !ground {
            self.projectiles[i].life = 0;
        }
        if matches!(p.kind, shot::BOOMERANG | shot::RETURN) {
            self.projectiles[i].hits = 0;
        }
        if matches!(p.kind, shot::MIRROR | shot::BLOT | shot::MINE) {
            self.projectiles[i].life = 8; // It breaks on whoever walks into it
        }
        let from = if ground { None } else { Some(p.vx) };
        if self.apply_hit(p.owner as usize, def_idx, &hit, input[def_idx], Some((p.x, from))) {
            self.projectiles[i].life = 0; // Parried
        } else if p.kind == shot::BLOW {
            self.giant_pulls(p.owner as usize);
        }
    }

    // ---------------------------------------------------------------- physics

    fn face_each_other(&mut self) {
        let dx = self.fighters[1].x - self.fighters[0].x;
        if dx.abs() <= 4.0 {
            return;
        }
        let f0 = if dx >= 0.0 { 1 } else { -1 };
        for (i, face) in [(0, f0), (1, -f0)] {
            let f = &mut self.fighters[i];
            if f.on_ground() && (f.can_act() || f.action == Action::Getup || f.action == Action::Block) {
                f.facing = face;
            }
        }
    }

    fn step_physics_only(&mut self) {
        for i in 0..2 {
            self.integrate(i);
        }
        self.keep_together();
    }

    fn integrate(&mut self, i: usize) {
        let f = &mut self.fighters[i];
        let was_air = !f.on_ground();
        f.x += f.vx;
        f.y += f.vy;
        if f.y < GROUND_Y {
            f.vy += GRAVITY;
        } else {
            f.y = GROUND_Y;
            f.vy = 0.0;
            if f.action != Action::Walk && f.action != Action::Dash {
                f.vx *= 0.84;
            }
            if was_air {
                f.air_used = false;
                match f.action {
                    Action::Jump | Action::AirLight | Action::AirHeavy => f.set_action(Action::Idle, 0),
                    Action::AirPower => {
                        self.land_air(i);
                        self.emit("land");
                        return self.keep_inside(i);
                    }
                    Action::Knockdown => {
                        f.down = true;
                        f.stun = 24;
                        f.vx *= 0.5;
                    }
                    _ => {}
                }
                let (x, down) = (f.x, f.down);
                let drill = f.core == FighterKind::Rumbo && f.action == Action::Skill;
                self.spark(4, x, GROUND_Y - 4.0, 12);
                if down || drill {
                    self.shake = self.shake.max(5);
                    self.emit("thud");
                } else {
                    self.emit("land");
                }
            }
        }
        self.keep_inside(i);
    }

    fn keep_inside(&mut self, i: usize) {
        let f = &mut self.fighters[i];
        f.x = f.x.clamp(ARENA_LEFT, ARENA_RIGHT);
    }

    /// Neither can walk out of the screen: the one who moves away stops.
    fn keep_together(&mut self) {
        let dx = self.fighters[1].x - self.fighters[0].x;
        let extra = dx.abs() - MAX_SEPARATION;
        if extra <= 0.0 {
            return;
        }
        let sign = dx.signum();
        let out0 = (-sign * self.fighters[0].vx).max(0.0);
        let out1 = (sign * self.fighters[1].vx).max(0.0);
        let sum = out0 + out1;
        let part0 = if sum > 0.0 { out0 / sum } else { 0.5 };
        self.fighters[0].x += sign * extra * part0;
        self.fighters[1].x -= sign * extra * (1.0 - part0);
    }

    fn step_physics_and_pushbox(&mut self) {
        self.integrate(0);
        self.integrate(1);
        self.keep_together();

        let [a, b] = &self.fighters;
        let through = |f: &Fighter| f.action == Action::Thrown || burrowed(f) || f.is_away() || (f.action == Action::Knockdown && f.down);
        if through(a) || through(b) || (a.y - b.y).abs() >= 54.0 {
            return;
        }
        let dx = b.x - a.x;
        if dx.abs() >= FIGHTER_W {
            return;
        }
        let sign = if dx > 0.0 || (dx == 0.0 && a.facing > 0) { 1.0 } else { -1.0 };
        let push = (FIGHTER_W - dx.abs()) * 0.5;
        self.fighters[0].x -= sign * push;
        self.fighters[1].x += sign * push;
        // Against a wall, whoever is not at it gives way
        for i in 0..2 {
            let x = self.fighters[i].x;
            let clamped = x.clamp(ARENA_LEFT, ARENA_RIGHT);
            if x != clamped {
                self.fighters[i].x = clamped;
                let o = &mut self.fighters[1 - i];
                o.x = (o.x + clamped - x).clamp(ARENA_LEFT, ARENA_RIGHT);
            }
        }
    }

    // ----------------------------------------------------------------- combat

    fn melee_contact(&mut self, atk_idx: usize) -> Option<Hit> {
        let atk = &self.fighters[atk_idx];
        if !atk.is_attacking() {
            return None;
        }
        let mut hit = atk.hit_on(atk.action_frame)?;
        if atk.awakened_as(FighterKind::Cora) {
            hit.reach *= CORA_REACH;
        }
        if atk.has_perk(Perk::Reach) && !hit.is_super {
            hit.reach *= INVERSE_REACH;
        }
        if atk.action == Action::FeralSuper {
            hit.dmg = atk.feral_super_dmg(hit.dmg);
        }
        let def = &self.fighters[1 - atk_idx];
        if atk.hit_mask & hit.bit != 0 || !def.hittable() {
            return None;
        }
        // A grab needs somebody on the ground who is not already blocking a blow
        if hit.level == Level::Grab && (!def.on_ground() || def.action == Action::Block) {
            return None;
        }
        // Rectangle of the attack against the body of the defender
        let ahead = (def.x - atk.x) * atk.facing as f32;
        if ahead - HURT_W > hit.reach || ahead + HURT_W < -hit.back {
            return None;
        }
        let (top, bottom) = (atk.y - hit.top, atk.y - hit.bottom);
        if bottom < def.y - def.height() || top > def.y {
            return None;
        }
        self.fighters[atk_idx].hit_mask |= hit.bit;
        Some(hit)
    }

    fn guards(&self, def_idx: usize, hit: &Hit, input: u32, from_x: f32) -> bool {
        let def = &self.fighters[def_idx];
        let blocking = def.action == Action::Block;
        if !def.on_ground() || !(blocking || matches!(def.action, Action::Idle | Action::Walk | Action::Crouch)) {
            return false;
        }
        let back = if from_x >= def.x { IN_LEFT } else { IN_RIGHT };
        if !blocking && input & back == 0 {
            return false;
        }
        // On easy, the player's guard covers every height
        if self.difficulty == 0 && def_idx == 0 && hit.level != Level::Grab {
            return true;
        }
        match hit.level {
            Level::Grab => false,
            Level::Mid => true,
            Level::Low => input & IN_DOWN != 0,
            Level::Over => input & IN_DOWN == 0,
        }
    }

    /// Lands a hit: parry, armor, guard or damage. `shot` is set for
    /// projectiles: where it is and how fast it flies. Returns whether it was
    /// parried.
    fn apply_hit(&mut self, atk_idx: usize, def_idx: usize, hit: &Hit, def_input: u32, shot: Option<(f32, Option<f32>)>) -> bool {
        let hit = &Hit { dmg: self.fighters[atk_idx].power_dmg(hit.dmg), ..*hit };
        let atk_x = self.fighters[atk_idx].x;
        let atk_face = self.fighters[atk_idx].facing as f32;
        let def_x = self.fighters[def_idx].x;
        // Where it comes from, and the way it pushes
        let (from_x, push) = match shot {
            Some((_, Some(vx))) => (def_x - vx.signum(), vx.signum()),
            Some((x, None)) => (atk_x, if def_x >= x { 1.0 } else { -1.0 }),
            None => {
                let dx = def_x - atk_x;
                (atk_x, if dx.abs() > 8.0 { dx.signum() } else { atk_face })
            }
        };
        let spark_x = match shot {
            Some((x, _)) => (x + def_x) * 0.5,
            None => def_x - push * 16.0,
        };
        let spark_y = match hit.level {
            Level::Low => self.fighters[def_idx].y - 14.0,
            _ => self.fighters[def_idx].y - self.fighters[def_idx].height() * 0.62,
        };

        if self.fighters[def_idx].parry_window > 0 {
            let def = &mut self.fighters[def_idx];
            def.parry_window = 0;
            def.set_action(Action::Idle, 0);
            def.invuln = 14;
            def.dash_cool = 0;
            def.add_meter(22);
            def.add_spirit(70);
            def.say(note::PARRY);
            if shot.is_none() {
                // The attacker is left wide open
                let atk = &mut self.fighters[atk_idx];
                atk.set_action(Action::Stagger, 0);
                atk.stun = 26;
                atk.vx = -push * 3.0;
            }
            self.hitstop = 11;
            self.shake = 5;
            self.spark(3, spark_x, spark_y, 20);
            self.emit("parry");
            return true;
        }

        if self.fighters[def_idx].armor > 0 && !hit.is_super {
            let def = &mut self.fighters[def_idx];
            def.armor -= 1;
            def.hp = (def.hp - hit.dmg / 2).max(1);
            def.flash = 6;
            def.say(note::ARMOR);
            self.hitstop = 5;
            self.spark(2, spark_x, spark_y, 14);
            self.emit("armor");
            return false;
        }

        if shot.is_none() {
            self.fighters[atk_idx].cancel_ok = true;
        }

        if shot.is_none() && self.fighters[def_idx].awakened_as(FighterKind::Ascua) {
            // Blood That Boils: whoever touches her burns, but never to the end
            let atk = &mut self.fighters[atk_idx];
            atk.hp = (atk.hp - (hit.dmg / BOILING_BLOOD).max(4)).max(1);
            atk.flash = atk.flash.max(3);
        }

        if self.guards(def_idx, hit, def_input, from_x) {
            let chip = if hit.is_super {
                (hit.dmg / 5).max(4)
            } else if hit.heavy {
                (hit.dmg / self.fighters[atk_idx].chip_of()).max(3)
            } else {
                0
            };
            let def = &mut self.fighters[def_idx];
            def.hp = (def.hp - chip).max(1); // A block never knocks out
            def.set_action(Action::Block, hit.guard);
            def.low_guard = def_input & IN_DOWN != 0;
            def.vx = push * (hit.knock_x * 0.7 + 1.2);
            def.add_meter(4);
            def.add_spirit(16);
            self.fighters[atk_idx].add_meter(4);
            self.fighters[atk_idx].add_spirit(10);
            self.push_back_at_wall(atk_idx, def_idx, push, shot.is_some());
            self.hitstop = if hit.heavy { 6 } else { 4 };
            self.shake = 2;
            self.spark(2, spark_x, spark_y, 12);
            self.emit("block");
            return false;
        }

        // A clean hit. Longer combos do less damage per hit.
        let def = &self.fighters[def_idx];
        let counter = def.is_attacking() && def.action_frame <= def.last_active();
        let punish = (def.is_attacking() && !counter) || def.action == Action::Stagger;
        let combo = if def.reeling() && def.action != Action::Stagger { def.combo_hits + 1 } else { 1 };
        let airborne = !def.on_ground();
        let scale = (100 - (combo as i32 - 1) * 11).max(if hit.is_super { 55 } else { 35 });
        let mut dmg = def.power_guard(hit.dmg * scale / 100);
        if counter {
            dmg = dmg * 120 / 100;
        }
        let dmg = self.giant_guard(def_idx, dmg).max(6);

        let mixed = self.fighters[atk_idx].is_mixed();
        let def = &mut self.fighters[def_idx];
        def.hp = (def.hp - dmg).max(0);
        def.combo_dmg = if combo > 1 { def.combo_dmg + dmg } else { dmg };
        def.combo_hits = combo;
        def.combo_timer = 60;
        def.last_hit_dmg = dmg;
        def.flash = 8;
        def.vx = push * hit.knock_x;
        def.parry_window = 0;
        let ko = def.hp == 0;
        // Powers that were never made to go together can hold a rival for too long
        let enough = mixed && !hit.is_super && combo >= COMBO_END;
        if hit.launch || airborne || ko || enough {
            let juggle = if enough { MAX_JUGGLE } else { def.juggle };
            def.set_action(Action::Knockdown, 0);
            def.down = false;
            def.juggle = juggle + 1;
            def.vy = if ko { hit.knock_y.min(-6.4) } else if hit.launch { hit.knock_y } else { -4.6 };
        } else {
            def.set_action(Action::Hitstun, 0);
            def.juggle = 0;
            def.stun = hit.stun + if counter { 5 } else { 0 };
        }
        def.add_meter(if hit.heavy { 9 } else { 5 });
        self.fighters[atk_idx].add_meter(if hit.is_super { 0 } else if hit.heavy { 13 } else { 8 });
        self.spirit_from_hit(atk_idx, def_idx, dmg);
        self.fighters[atk_idx].landed = true;
        self.push_back_at_wall(atk_idx, def_idx, push, shot.is_some());
        if atk_idx == 0 {
            self.score += dmg as u32 * combo.min(8) as u32;
        }
        if !self.first_hit && self.mode != GameMode::Training {
            self.first_hit = true;
            self.fighters[atk_idx].say(note::FIRST_HIT);
        } else if counter {
            self.fighters[atk_idx].say(note::COUNTER);
        } else if punish {
            self.fighters[atk_idx].say(note::PUNISH);
        }

        self.hitstop = if hit.is_super { 7 } else if hit.heavy { 8 } else { 5 } + if counter { 3 } else { 0 };
        self.shake = if hit.is_super { 10 } else if hit.heavy { 7 } else { 2 };
        let (kind, life) = if counter {
            (6, 18)
        } else if hit.is_super {
            (5, 16)
        } else if hit.heavy {
            (1, 16)
        } else {
            (0, 12)
        };
        self.spark(kind, spark_x, spark_y, life);
        self.emit(if hit.is_super {
            "hit_super"
        } else if hit.heavy {
            "hit_heavy"
        } else {
            "hit_light"
        });
        if counter {
            self.emit("counter");
        }
        false
    }

    /// With the defender against the wall, the attacker is pushed instead.
    fn push_back_at_wall(&mut self, atk_idx: usize, def_idx: usize, push: f32, is_shot: bool) {
        let x = self.fighters[def_idx].x;
        let at_wall = if push > 0.0 { x >= ARENA_RIGHT - 2.0 } else { x <= ARENA_LEFT + 2.0 };
        if at_wall && !is_shot && !matches!(self.fighters[atk_idx].action, Action::Super | Action::Ultra | Action::FeralSuper | Action::Fused) {
            let v = self.fighters[def_idx].vx;
            self.fighters[atk_idx].vx = -v * 0.8;
        }
    }

    // --------------------------------------------------------------- training

    fn dummy_input(&mut self, idx: usize) -> u32 {
        let (me, rival) = (&self.fighters[idx], &self.fighters[1 - idx]);
        let away = if rival.x >= me.x { IN_LEFT } else { IN_RIGHT };
        match self.dummy {
            dummy::CROUCH => IN_DOWN,
            dummy::JUMP => {
                if self.frame % 70 < 2 {
                    IN_UP
                } else {
                    0
                }
            }
            dummy::GUARD => {
                // Guards every attack at the right height, without walking away
                let near = (rival.x - me.x).abs() < 170.0;
                let shot = self.projectiles.iter().any(|p| p.owner as usize != idx && (p.x - me.x).abs() < 120.0);
                if !(rival.is_attacking() && near) && !shot {
                    return 0;
                }
                let low = hit_level(rival) != Level::Over;
                away | if low { IN_DOWN } else { 0 }
            }
            _ => 0,
        }
    }
}

/// How the move a fighter is doing has to be blocked.
pub(crate) fn hit_level(f: &Fighter) -> Level {
    for af in f.action_frame..=f.action_total {
        if let Some(h) = f.hit_on(af) {
            return h.level;
        }
    }
    Level::Mid
}
