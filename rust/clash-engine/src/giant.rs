// ============================================================================
// Giants: with half of the Super bar, a fighter calls a colossal being of its
// own. It is not a form: the fighter stays as it is, and the giant stands with
// it for a while. It takes part of every blow in its place, strikes when it is
// told (the same button), and with down and the button it spends all it has left
// and leaves. Throws go under it.
// With both giants out, the first one that strikes is stopped by the other: they
// lock hands and whoever pushes more buttons breaks the other one (`step_duel`).
// Each fighter has one row in `giant_of`; a forged one, that of its core. The client repeats the styles in
// `src/game/giants.ts`: change both, `npm run verify` compares them.
// ============================================================================

use crate::types::*;
use crate::ultra::LAST_FALL;

/// Part of the Super bar that it costs.
pub const CALL_COST: i32 = 50;
/// The same, to answer a giant that is already out.
pub const ANSWER_COST: i32 = 25;
/// Length of the call. The giant comes up while it lasts.
pub const CALL_FRAMES: u16 = 38;
/// Frame of the giant at which the floor breaks and the rival is pushed away.
const ARRIVES: u16 = 12;
const RISE: u16 = 34;
const LEAVE: u16 = 30;
/// How long it stays, once it is up.
pub const STAYS: u16 = 600;
/// Frames until it can be called again.
pub const REST: u16 = 540;
const REST_TRAINING: u16 = 90;
/// What is left of a blow after it lands, for the giant to come back to its place.
const RECOVER: u16 = 24;
const WRATH_FRAMES: u16 = 84;
const BLOW_DMG: i32 = 84;

/// Frames of a duel: the giants run into each other, and then they push.
pub const DUEL_LOCK: u16 = 30;
pub const DUEL_FRAMES: u16 = DUEL_LOCK + 120;
/// What each button pushes, out of 100.
const PUSH: i32 = 5;
const DUEL_DMG: i32 = 120;

/// What it does when it is told to strike.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
#[repr(u8)]
pub enum Blow {
    /// Falls on the rival, wherever it is in front.
    Slam = 0,
    /// Goes along the floor: jump over it.
    Sweep = 1,
    /// Crosses at the height of the chest: crouch under it.
    Cut = 2,
    /// Comes out of its mouth and burns three times.
    Breath = 3,
    /// Takes the rival from far away and throws it to its owner.
    Grasp = 4,
}

/// How it leaves, with all it has.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
#[repr(u8)]
pub enum Wrath {
    /// Throws its whole body on the rival.
    Crush = 0,
    /// Things fall from the sky, one after another.
    Rain = 1,
    /// A light that goes from one side to the other.
    Ray = 2,
}

/// How it stands with its fighter.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
#[repr(u8)]
pub enum Guard {
    /// Wraps it: takes more than half of each blow.
    Shell = 0,
    /// Hunts by its side: takes less, and strikes again sooner.
    Beast = 1,
    /// Stands behind it: hits the hardest.
    Colossus = 2,
}

impl Guard {
    /// Percent of a blow that it takes in place of its fighter.
    fn takes(self) -> i32 {
        [52, 38, 44][self as usize]
    }
    pub fn health(self) -> i32 {
        [250, 190, 230][self as usize]
    }
    /// Frames between two of its blows.
    fn pause(self) -> u16 {
        [128, 88, 136][self as usize]
    }
    /// Percent that it hits.
    fn hits(self) -> i32 {
        [94, 100, 114][self as usize]
    }
}

pub fn giant_of(kind: FighterKind) -> (Blow, Wrath, Guard) {
    match kind {
        FighterKind::Kairo => (Blow::Sweep, Wrath::Crush, Guard::Colossus),
        FighterKind::Bram => (Blow::Slam, Wrath::Crush, Guard::Colossus),
        FighterKind::Vesper => (Blow::Grasp, Wrath::Rain, Guard::Beast),
        FighterKind::Cora => (Blow::Sweep, Wrath::Rain, Guard::Shell),
        FighterKind::Solis => (Blow::Breath, Wrath::Ray, Guard::Shell),
        FighterKind::Umbra => (Blow::Cut, Wrath::Ray, Guard::Colossus),
        FighterKind::Rumbo => (Blow::Slam, Wrath::Crush, Guard::Shell),
        FighterKind::Niva => (Blow::Sweep, Wrath::Rain, Guard::Shell),
        FighterKind::Tambo => (Blow::Slam, Wrath::Crush, Guard::Colossus),
        FighterKind::Oriel => (Blow::Breath, Wrath::Ray, Guard::Shell),
        FighterKind::Nadir => (Blow::Grasp, Wrath::Rain, Guard::Shell),
        FighterKind::Zarek => (Blow::Cut, Wrath::Crush, Guard::Beast),
        FighterKind::Mirela => (Blow::Cut, Wrath::Rain, Guard::Beast),
        FighterKind::Boldo => (Blow::Slam, Wrath::Crush, Guard::Shell),
        FighterKind::Alba => (Blow::Breath, Wrath::Ray, Guard::Beast),
        FighterKind::Reves => (Blow::Grasp, Wrath::Ray, Guard::Colossus),
        FighterKind::Bruma => (Blow::Slam, Wrath::Rain, Guard::Beast),
        FighterKind::Ascua => (Blow::Breath, Wrath::Ray, Guard::Colossus),
    }
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
#[repr(u8)]
pub enum Stand {
    #[default]
    Gone = 0,
    Rising = 1,
    Standing = 2,
    Striking = 3,
    Wrath = 4,
    Leaving = 5,
    Broken = 6,
}

#[derive(Clone, Copy, Debug, Default)]
pub struct Giant {
    pub stand: Stand,
    /// Frames in that state, and how many it lasts (0 while it only stands).
    pub frame: u16,
    pub total: u16,
    pub hp: i32,
    pub max_hp: i32,
    /// Frames until it leaves on its own.
    pub timer: u16,
    /// Frames until it can strike again, and until another one can be called.
    pub cool: u16,
    pub rest: u16,
    /// Where its blow lands, and the side it strikes to.
    pub at: f32,
    pub side: i8,
    pub flash: u8,
}

impl Giant {
    pub fn is_out(&self) -> bool {
        self.stand != Stand::Gone
    }

    /// It can take blows, and stop another giant.
    pub fn stands(&self) -> bool {
        matches!(self.stand, Stand::Standing | Stand::Striking)
    }

    fn turn(&mut self, stand: Stand, total: u16) {
        self.stand = stand;
        self.frame = 0;
        self.total = total;
    }
}

impl MatchWorld {
    pub fn call_cost(&self, idx: usize) -> i32 {
        if self.giants[1 - idx].stands() { ANSWER_COST } else { CALL_COST }
    }

    pub fn can_call(&self, idx: usize) -> bool {
        let g = &self.giants[idx];
        !g.is_out() && g.rest == 0 && self.fighters[idx].meter >= self.call_cost(idx)
    }

    pub(crate) fn start_call(&mut self, idx: usize) -> bool {
        let f = &self.fighters[idx];
        if f.buf[B_GIANT] == 0 || !f.on_ground() || !self.can_call(idx) {
            return false;
        }
        let (rival_x, cost) = (self.fighters[1 - idx].x, self.call_cost(idx));
        let f = &mut self.fighters[idx];
        f.meter -= cost;
        f.buf = [0; BUTTONS];
        f.vx = 0.0;
        f.set_action(Action::Call, CALL_FRAMES);
        f.invuln = CALL_FRAMES;
        let (x, y) = (f.x, f.y - 42.0);
        let health = giant_of(f.core).2.health();
        self.giants[idx] = Giant {
            hp: health,
            max_hp: health,
            timer: STAYS,
            side: if rival_x >= x { 1 } else { -1 },
            at: x,
            ..Giant::default()
        };
        self.giants[idx].turn(Stand::Rising, RISE);
        self.super_freeze = 34;
        self.super_owner = idx as u8;
        self.shake = 8;
        self.spark(5, x, y, 24);
        self.emit("giant_call");
        true
    }

    /// Runs on live frames only, before its fighter moves.
    pub(crate) fn step_giant(&mut self, idx: usize, input: u32) {
        let g = &mut self.giants[idx];
        g.flash = g.flash.saturating_sub(1);
        if !g.is_out() {
            g.rest = g.rest.saturating_sub(1);
            return;
        }
        g.frame += 1;
        g.cool = g.cool.saturating_sub(1);
        let (frame, over) = (g.frame, g.total > 0 && g.frame >= g.total);
        match g.stand {
            Stand::Gone => {}
            Stand::Rising => {
                if frame == ARRIVES {
                    self.arrive(idx);
                }
                if over {
                    self.giants[idx].turn(Stand::Standing, 0);
                }
            }
            Stand::Standing | Stand::Striking => {
                if over {
                    g.turn(Stand::Standing, 0);
                }
                g.timer = g.timer.saturating_sub(1);
                if g.timer == 0 && g.stand == Stand::Standing {
                    self.dismiss(idx);
                    return;
                }
                let f = &self.fighters[idx];
                if f.buf[B_GIANT] > 0 && self.giants[idx].stand == Stand::Standing && !f.reeling() && f.hp > 0 {
                    let last = input & IN_DOWN != 0;
                    if last || self.giants[idx].cool == 0 {
                        self.fighters[idx].buf[B_GIANT] = 0;
                        if self.giants[1 - idx].stands() && self.can_duel() {
                            self.start_duel();
                        } else if last {
                            self.start_wrath(idx);
                        } else {
                            self.start_blow(idx);
                        }
                    }
                }
            }
            Stand::Wrath => {
                self.advance_wrath(idx, frame);
                if over {
                    self.dismiss(idx);
                }
            }
            Stand::Leaving | Stand::Broken => {
                if over {
                    let rest = if self.mode == GameMode::Training { REST_TRAINING } else { REST };
                    self.giants[idx] = Giant { rest, ..Giant::default() };
                }
            }
        }
    }

    /// The floor opens. It does not hurt: it makes room.
    fn arrive(&mut self, idx: usize) {
        let x = self.fighters[idx].x;
        self.shake = 16;
        self.hitstop = 6;
        for side in [-1.0, 1.0] {
            self.spark(4, x + side * 50.0, GROUND_Y - 4.0, 16);
            self.spark(4, x + side * 104.0, GROUND_Y - 4.0, 20);
        }
        self.emit("giant_blow");
        let v = &mut self.fighters[1 - idx];
        if (v.x - x).abs() > 150.0 || !v.hittable() || v.action == Action::Call {
            return;
        }
        if v.on_ground() {
            v.set_action(Action::Hitstun, 0);
            v.stun = 12;
            v.combo_hits = 0;
        }
        v.parry_window = 0;
        v.vx = if v.x >= x { 10.0 } else { -10.0 };
    }

    /// It goes back to where it came from.
    pub(crate) fn dismiss(&mut self, idx: usize) {
        let g = &mut self.giants[idx];
        if g.is_out() && !matches!(g.stand, Stand::Leaving | Stand::Broken) {
            g.turn(Stand::Leaving, LEAVE);
        }
    }

    fn shatter(&mut self, idx: usize) {
        self.giants[idx].turn(Stand::Broken, 40);
        // The blow that was on its way goes with it
        for p in &mut self.projectiles {
            if p.owner as usize == idx && p.kind == shot::BLOW && p.delay > 0 {
                p.life = 0;
            }
        }
        let x = self.fighters[idx].x;
        self.shake = 16;
        self.spark(5, x, GROUND_Y - 130.0, 22);
        self.spark(2, x - 40.0, GROUND_Y - 90.0, 18);
        self.spark(2, x + 40.0, GROUND_Y - 170.0, 18);
        self.emit("giant_break");
    }

    /// The part of a blow that gets to the fighter: its giant takes the rest.
    pub(crate) fn giant_guard(&mut self, idx: usize, dmg: i32) -> i32 {
        if !self.giants[idx].stands() {
            return dmg;
        }
        let part = dmg * giant_of(self.fighters[idx].core).2.takes() / 100;
        let g = &mut self.giants[idx];
        g.hp -= part;
        g.flash = 8;
        if g.hp <= 0 {
            g.hp = 0;
            self.shatter(idx);
        }
        dmg - part
    }

    // ------------------------------------------------------------- its blows

    fn start_blow(&mut self, idx: usize) {
        let (me, rival_x) = (&self.fighters[idx], self.fighters[1 - idx].x);
        let (blow, _, guard) = giant_of(me.core);
        let x = me.x;
        let side = if rival_x >= x { 1.0 } else { -1.0 };
        let away = (rival_x - x).abs();
        let dmg = BLOW_DMG * guard.hits() / 100;
        let (at, w, h, up, delay, hits, dmg) = match blow {
            Blow::Slam => (x + side * away.clamp(46.0, 262.0), 92.0, 150.0, 75.0, 24, 1, dmg),
            Blow::Sweep => (x + side * 152.0, 236.0, 34.0, 17.0, 22, 1, dmg),
            Blow::Cut => (x + side * 150.0, 226.0, 60.0, 88.0, 21, 1, dmg),
            Blow::Breath => (x + side * 168.0, 236.0, 84.0, 44.0, 25, 3, dmg * 3 / 8),
            Blow::Grasp => (x + side * away.clamp(46.0, 330.0), 66.0, 110.0, 55.0, 26, 1, dmg * 4 / 5),
        };
        let g = &mut self.giants[idx];
        g.turn(Stand::Striking, delay + RECOVER + if hits > 1 { 14 } else { 0 });
        g.cool = guard.pause();
        g.at = at;
        g.side = side as i8;
        self.spawn_ground_shot(idx, shot::BLOW, at, w, h, dmg, delay);
        if let Some(p) = self.projectiles.last_mut() {
            p.y = GROUND_Y - up;
            p.hits = hits;
            p.life = delay + if hits > 1 { 34 } else { 8 };
        }
        self.emit("giant_swing");
    }

    fn start_wrath(&mut self, idx: usize) {
        let (x, rival_x) = (self.fighters[idx].x, self.fighters[1 - idx].x);
        let g = &mut self.giants[idx];
        g.turn(Stand::Wrath, WRATH_FRAMES);
        g.side = if rival_x >= x { 1 } else { -1 };
        g.at = rival_x;
        self.super_freeze = 30;
        self.super_owner = idx as u8;
        self.shake = 10;
        self.emit("giant_call");
    }

    fn advance_wrath(&mut self, idx: usize, af: u16) {
        let (kind, x) = (self.fighters[idx].core, self.fighters[idx].x);
        let (_, wrath, guard) = giant_of(kind);
        let rival_x = self.fighters[1 - idx].x.clamp(ARENA_LEFT, ARENA_RIGHT);
        let side = self.giants[idx].side as f32;
        let all = 190 * guard.hits() / 100;
        match wrath {
            Wrath::Crush => {
                if af == 26 {
                    self.giants[idx].at = rival_x;
                    self.spawn_ground_shot(idx, shot::WRATH, rival_x, 168.0, 170.0, all, 18);
                }
                if af == 44 {
                    self.shake = 18;
                    self.emit("giant_blow");
                }
            }
            Wrath::Rain => {
                const N: u16 = 6;
                if af >= 12 && (af - 12) % 8 == 0 && (af - 12) / 8 < N {
                    let last = (af - 12) / 8 == N - 1;
                    let share = all * 8 / 6 / (N as i32 + 1);
                    let (w, dmg) = if last { (LAST_FALL + 4.0, share * 2) } else { (64.0, share) };
                    self.giants[idx].at = rival_x;
                    self.spawn_ground_shot(idx, shot::WRATH, rival_x, w, 130.0, dmg, 15);
                    self.shake = 6;
                }
            }
            Wrath::Ray => {
                if af == 14 {
                    self.giants[idx].at = x + side * 330.0;
                    self.spawn_ground_shot(idx, shot::WRATH, x + side * 336.0, 610.0, 84.0, all * 8 / 6 / 5, 16);
                    if let Some(p) = self.projectiles.last_mut() {
                        p.y = GROUND_Y - 50.0;
                        p.hits = 5;
                        p.life = 16 + 48;
                    }
                }
                if af > 30 && af < 74 {
                    self.shake = self.shake.max(6);
                }
            }
        }
    }

    /// The hand that took the rival brings it.
    pub(crate) fn giant_pulls(&mut self, owner: usize) {
        if giant_of(self.fighters[owner].core).0 != Blow::Grasp {
            return;
        }
        let to = self.fighters[owner].x;
        let v = &mut self.fighters[1 - owner];
        if v.action == Action::Knockdown {
            let away = to - v.x;
            v.vx = away.signum() * ((away.abs() - 50.0) / 26.0).clamp(0.0, 10.0);
        }
    }

    // -------------------------------------------------------------- the duel

    fn can_duel(&self) -> bool {
        self.fighters.iter().all(|f| {
            f.on_ground()
                && f.hp > 0
                && !f.reeling()
                && !matches!(f.action, Action::Super | Action::Ultra | Action::FeralSuper | Action::Fused | Action::Power | Action::Throw | Action::Getup)
        })
    }

    fn start_duel(&mut self) {
        self.projectiles.clear();
        self.duel = 1;
        // Whoever is in better shape starts a bit ahead
        let share = |i: usize| self.giants[i].hp * 100 / self.giants[i].max_hp.max(1);
        self.duel_push = (share(0) - share(1)) * 18 / 100;
        for i in 0..2 {
            let side = if self.fighters[1 - i].x >= self.fighters[i].x { 1 } else { -1 };
            self.giants[i].turn(Stand::Standing, 0);
            self.giants[i].side = side;
            let f = &mut self.fighters[i];
            f.set_action(Action::Call, CALL_FRAMES);
            f.action_frame = CALL_FRAMES / 2;
            f.vx = 0.0;
            f.facing = side;
            f.mash = 0;
            f.buf = [0; BUTTONS];
        }
        self.emit("giant_call");
    }

    /// The fight waits while they push. `None`: the CPU pushes on its own.
    pub(crate) fn step_duel(&mut self, human: [bool; 2]) {
        self.duel += 1;
        // They need room between them
        let [a, b] = [self.fighters[0].x, self.fighters[1].x];
        let left = if a <= b { 0 } else { 1 };
        let half = ((a - b).abs() * 0.5).max(150.0);
        let mid = ((a + b) * 0.5).clamp(ARENA_LEFT + half, ARENA_RIGHT - half);
        self.fighters[left].x += (mid - half - self.fighters[left].x) * 0.16;
        self.fighters[1 - left].x += (mid + half - self.fighters[1 - left].x) * 0.16;
        if self.duel < DUEL_LOCK {
            for f in &mut self.fighters {
                f.mash = 0;
            }
            return;
        }
        if self.duel == DUEL_LOCK {
            self.shake = 18;
            self.spark(5, mid, GROUND_Y - 150.0, 24);
            self.emit("giant_blow");
        }
        self.shake = self.shake.max(3);
        for i in 0..2 {
            if !human[i] {
                // Around what a thumb can do, more with the level
                let chance = 7 + self.level_of(i) as u32;
                let idle = self.mode == GameMode::Training && self.dummy != dummy::CPU;
                self.fighters[i].mash = (!idle && self.roll() < chance) as u8;
            }
            let push = self.fighters[i].mash as i32 * PUSH;
            self.fighters[i].mash = 0;
            self.duel_push += if i == 0 { push } else { -push };
            if push > 0 && self.duel % 4 == 0 {
                self.emit("clash");
            }
        }
        self.duel_push = self.duel_push.clamp(-100, 100);
        if self.duel >= DUEL_FRAMES || self.duel_push.abs() >= 100 {
            self.end_duel(mid);
        }
    }

    fn end_duel(&mut self, mid: f32) {
        self.duel = 0;
        self.spark(5, mid, GROUND_Y - 150.0, 24);
        self.emit("hit_super");
        let draw = self.duel_push.abs() < PUSH;
        for i in 0..2 {
            let won = if i == 0 { self.duel_push > 0 } else { self.duel_push < 0 };
            if won && !draw {
                let g = &mut self.giants[i];
                g.hp = g.hp.max(g.max_hp / 2);
                g.cool = 36;
                continue;
            }
            self.shatter(i);
            let away = if self.fighters[i].x >= mid { 1.0 } else { -1.0 };
            let f = &mut self.fighters[i];
            // It never decides a round by itself
            let dmg = if draw { 40 } else { DUEL_DMG };
            f.hp = (f.hp - dmg).max(1);
            f.last_hit_dmg = dmg;
            f.combo_hits = 1;
            f.combo_dmg = dmg;
            f.combo_timer = 40;
            f.flash = 10;
            f.set_action(Action::Knockdown, 0);
            f.down = false;
            f.juggle = MAX_JUGGLE;
            f.vx = away * 8.0;
            f.vy = -8.0;
        }
        self.duel_push = 0;
        self.shake = 20;
        self.hitstop = 14;
    }

    // --------------------------------------------------------------- the CPU

    /// Pressed on top of whatever it is doing: the giant fights on its own.
    pub(crate) fn cpu_giant(&mut self, me: usize, lv: usize) -> u32 {
        let (my, foe) = (&self.fighters[me], &self.fighters[1 - me]);
        let dist = (foe.x - my.x).abs();
        let g = self.giants[me];
        if g.stand == Stand::Standing {
            let ends = g.timer < 130 || g.hp * 100 < g.max_hp * 30;
            if !(ends || g.cool == 0) || !foe.hittable() || my.reeling() {
                return 0;
            }
            let reaches = match giant_of(my.core).0 {
                Blow::Slam => dist < 300.0,
                Blow::Grasp => (90.0..370.0).contains(&dist),
                Blow::Sweep => dist < 270.0 && foe.on_ground(),
                Blow::Cut => dist < 260.0 && !foe.crouching(),
                Blow::Breath => dist < 285.0,
            };
            let r = self.roll();
            return if ends && r < 4 + lv as u32 {
                IN_GIANT | IN_DOWN
            } else if g.cool == 0 && reaches && r < 2 + lv as u32 {
                IN_GIANT
            } else {
                0
            };
        }
        if !self.can_call(me) || !my.can_act() || !my.on_ground() || foe.is_attacking() && dist < 160.0 || dist < 90.0 {
            return 0;
        }
        // A bar that is almost full waits for the Super, but a giant is answered with another
        let wish = if self.giants[1 - me].stands() { 5 + lv as u32 } else if my.meter > 80 { 1 } else { 1 + lv as u32 / 3 };
        if self.roll() < wish { IN_GIANT } else { 0 }
    }
}
