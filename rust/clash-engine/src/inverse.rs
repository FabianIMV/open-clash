// ============================================================================
// Inverse forms: the other way an awakening can go. Whoever turns inverse gets
// the numbers of the phase it reaches (`LEVELS` in `power.rs`), but with the
// body and the nature it keeps on the other side: X, down + X and the Super
// are other moves, there is no Ultra, and a perk of its own lasts as long as
// the form does. The Super hits harder from phase 2 on, to make up for it.
// The moves are a few styles with the same numbers for everybody; the client
// draws each one in its own way.
// ============================================================================

use crate::moves::{Hit, Level, BLOW};
use crate::types::*;
use crate::ultra::{LAST_FALL, ULTRA_POWER};

#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Feral {
    /// Jumps on the rival, wherever it stands. Has to be blocked standing.
    Pounce,
    /// Runs through with the head down, and through one blow.
    Charge,
    /// How many blows of the claws, going forward.
    Rend(u16),
    /// Hits on both sides and breaks what was flying.
    Roar,
    /// Pulls the rival in, and bites.
    Inhale,
    /// Goes under the floor and comes out where the rival is.
    Burrow,
    /// A cloud in front of the mouth that hits three times.
    Breath,
    /// How many small beasts that look for the rival on their own.
    Swarm(u16),
    /// Very long. True: along the floor, to block low; false: from above.
    Lash(bool),
}

#[derive(Clone, Copy, Debug, PartialEq)]
pub enum FeralSuper {
    /// How many blows, and the frames between them. Goes after the rival.
    Frenzy(u16, u16),
    /// The great breath, from side to side.
    Beam,
    /// How many jaws rise under the rival.
    Eruption(u16),
    /// How many times it vanishes and bites.
    Hunt(u16),
}

/// What only this fighter gets while inverse.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Perk {
    /// Part of the damage comes back as health.
    Drain,
    /// Nothing stops a heavy blow.
    Thick,
    /// A second jump in the air.
    Wings,
    /// Wounds go on hurting for a while.
    Venom,
    /// The health comes back little by little.
    Regen,
    /// The Super bar fills more with every blow.
    Rage,
    /// Every blow hurts less.
    Hide,
    /// Heavy blows burn through a block.
    Burn,
    /// Every blow reaches farther.
    Reach,
    /// Runs faster.
    Hunt,
    /// Hits harder when it is hurt.
    Fury,
}

/// X and down + X.
pub fn ferals(kind: FighterKind) -> [Feral; 2] {
    use Feral::*;
    match kind {
        FighterKind::Kairo => [Pounce, Inhale],
        FighterKind::Bram => [Charge, Roar],
        FighterKind::Vesper => [Swarm(2), Pounce],
        FighterKind::Cora => [Lash(false), Burrow],
        FighterKind::Solis => [Breath, Swarm(3)],
        FighterKind::Umbra => [Rend(4), Burrow],
        FighterKind::Rumbo => [Charge, Burrow],
        FighterKind::Niva => [Breath, Pounce],
        FighterKind::Tambo => [Rend(2), Roar],
        FighterKind::Oriel => [Rend(3), Lash(true)],
        FighterKind::Nadir => [Charge, Inhale],
        FighterKind::Zarek => [Rend(3), Pounce],
        FighterKind::Mirela => [Swarm(3), Lash(false)],
        FighterKind::Boldo => [Breath, Charge],
        FighterKind::Alba => [Pounce, Roar],
        FighterKind::Reves => [Rend(3), Breath],
        FighterKind::Bruma => [Charge, Swarm(2)],
        FighterKind::Ascua => [Lash(true), Breath],
    }
}

pub fn feral_super(kind: FighterKind) -> FeralSuper {
    use FeralSuper::*;
    match kind {
        FighterKind::Kairo => Frenzy(6, 6),
        FighterKind::Bram => Eruption(5),
        FighterKind::Vesper => Hunt(4),
        FighterKind::Cora => Hunt(3),
        FighterKind::Solis => Beam,
        FighterKind::Umbra => Eruption(6),
        FighterKind::Rumbo => Hunt(3),
        FighterKind::Niva => Beam,
        FighterKind::Tambo => Eruption(4),
        FighterKind::Oriel => Frenzy(7, 6),
        FighterKind::Nadir => Beam,
        FighterKind::Zarek => Frenzy(6, 6),
        FighterKind::Mirela => Eruption(6),
        FighterKind::Boldo => Eruption(5),
        FighterKind::Alba => Hunt(4),
        FighterKind::Reves => Hunt(3),
        FighterKind::Bruma => Frenzy(5, 7),
        FighterKind::Ascua => Beam,
    }
}

pub fn perk_of(kind: FighterKind) -> Perk {
    match kind {
        FighterKind::Kairo | FighterKind::Bruma => Perk::Drain,
        FighterKind::Bram | FighterKind::Tambo | FighterKind::Ascua => Perk::Thick,
        FighterKind::Vesper | FighterKind::Mirela => Perk::Wings,
        FighterKind::Cora | FighterKind::Boldo => Perk::Venom,
        FighterKind::Solis | FighterKind::Nadir => Perk::Regen,
        FighterKind::Umbra => Perk::Rage,
        FighterKind::Rumbo => Perk::Hide,
        FighterKind::Niva => Perk::Burn,
        FighterKind::Oriel => Perk::Reach,
        FighterKind::Alba => Perk::Hunt,
        FighterKind::Zarek | FighterKind::Reves => Perk::Fury,
    }
}

pub const INVERSE_REACH: f32 = 1.22;

/// Frame the leap leaves the floor, and how high.
const LEAP: u16 = 9;
const LEAP_VY: f32 = -8.2;
const LEAP_AIR: f32 = 24.0;
/// The run of a charge.
const RUN: (u16, u16) = (9, 26);
/// Claws: first blow and frames between them.
const CLAWS: (u16, u16) = (8, 7);
const ROAR: u16 = 13;
const ROAR_REACH: f32 = 108.0;
/// Frames it breathes in, and the bite.
const PULL: (u16, u16) = (7, 22);
/// Frame it is all under the floor, the last one it follows the rival, and
/// the one it comes out. The client draws it by the first and the last.
pub const UNDER: u16 = 10;
const LOSES_TRACK: u16 = 21;
pub const OUT: u16 = 28;
const SPIT: u16 = 12;
const FLY: (u16, u16) = (11, 6);
/// The Supers: frame of the first blow.
const FIRST: u16 = 12;
const BITE_GAP: u16 = 17;
const JAWS_GAP: u16 = 8;
const JAWS_WARN: u16 = 16;

const SUPER_DMG: i32 = 268;

/// The number the client knows each style by, or 0 when it is none of them.
pub fn style_of(kind: FighterKind, action: Action) -> u8 {
    let feral = |f: Feral| match f {
        Feral::Pounce => 1,
        Feral::Charge => 2,
        Feral::Rend(_) => 3,
        Feral::Roar => 4,
        Feral::Inhale => 5,
        Feral::Burrow => 6,
        Feral::Breath => 7,
        Feral::Swarm(_) => 8,
        Feral::Lash(true) => 9,
        Feral::Lash(false) => 10,
    };
    match action {
        Action::Feral => feral(ferals(kind)[0]),
        Action::FeralSkill => feral(ferals(kind)[1]),
        Action::FeralSuper => match feral_super(kind) {
            FeralSuper::Frenzy(..) => 11,
            FeralSuper::Beam => 12,
            FeralSuper::Eruption(_) => 13,
            FeralSuper::Hunt(_) => 14,
        },
        _ => 0,
    }
}

fn feral_of(kind: FighterKind, action: Action) -> Feral {
    ferals(kind)[(action == Action::FeralSkill) as usize]
}

pub fn feral_total(kind: FighterKind, action: Action) -> u16 {
    if action == Action::FeralSuper {
        return match feral_super(kind) {
            FeralSuper::Frenzy(n, gap) => FIRST + n * gap + 18,
            FeralSuper::Beam => 78,
            FeralSuper::Eruption(n) => FIRST + n * JAWS_GAP + 16,
            FeralSuper::Hunt(n) => FIRST + n * BITE_GAP + 14,
        };
    }
    match feral_of(kind, action) {
        Feral::Pounce => 44,
        Feral::Charge => 44,
        Feral::Rend(n) => CLAWS.0 + n * CLAWS.1 + 15,
        Feral::Roar => 40,
        Feral::Inhale => 44,
        Feral::Burrow => 52,
        Feral::Breath => 48,
        Feral::Swarm(n) => FLY.0 + n * FLY.1 + 13,
        Feral::Lash(_) => 40,
    }
}

/// Under the floor, or vanished: nothing touches it and it pushes nobody.
pub fn burrowed(f: &Fighter) -> bool {
    match f.action {
        Action::Feral | Action::FeralSkill => {
            feral_of(f.kind, f.action) == Feral::Burrow && (UNDER..OUT).contains(&f.action_frame)
        }
        Action::FeralSuper => {
            let FeralSuper::Hunt(n) = feral_super(f.kind) else {
                return false;
            };
            // Between two bites
            let af = f.action_frame;
            af >= 4 && af < FIRST + n * BITE_GAP - 8 && !(af >= FIRST && (af - FIRST) % BITE_GAP < 7)
        }
        _ => false,
    }
}

/// The blows of the body. The clouds, the small beasts and the jaws are shots.
pub fn feral_hit(kind: FighterKind, action: Action, af: u16) -> Option<Hit> {
    if action == Action::FeralSuper {
        // Whoever blocks the first bite of a hunt stays in guard until the next
        let (n, gap, lasts, guard) = match feral_super(kind) {
            FeralSuper::Frenzy(n, gap) => (n, gap, gap - 2, 16),
            FeralSuper::Hunt(n) => (n, BITE_GAP, 5, BITE_GAP + 5),
            _ => return None,
        };
        let i = (af.checked_sub(FIRST)? / gap).min(n - 1);
        let from = FIRST + i * gap;
        let last = i == n - 1;
        // A frenzy is seen coming, and most of it can be blocked
        let whole = if gap == BITE_GAP { SUPER_DMG } else { SUPER_DMG * 115 / 100 };
        let share = whole / (n as i32 + 1);
        return Some(Hit {
            from,
            to: from + lasts,
            bit: 1 << i,
            dmg: if last { share * 2 } else { share },
            reach: 92.0,
            back: 56.0,
            top: 110.0,
            bottom: -10.0,
            knock_x: if last { 9.0 } else { 1.0 },
            knock_y: if last { -8.6 } else { 0.0 },
            stun: 28,
            guard,
            launch: last,
            is_super: true,
            ..BLOW
        });
    }
    Some(match feral_of(kind, action) {
        Feral::Pounce => Hit {
            from: LEAP + 5,
            to: LEAP + LEAP_AIR as u16,
            dmg: 116,
            reach: 46.0,
            back: 18.0,
            top: 58.0,
            bottom: -12.0,
            knock_x: 4.6,
            knock_y: -6.2,
            level: Level::Over,
            launch: true,
            ..BLOW
        },
        Feral::Charge => Hit {
            from: RUN.0,
            to: RUN.1,
            dmg: 122,
            reach: 54.0,
            knock_x: 8.0,
            knock_y: -6.0,
            guard: 16,
            launch: true,
            ..BLOW
        },
        Feral::Rend(n) => {
            let i = (af.checked_sub(CLAWS.0)? / CLAWS.1).min(n - 1);
            let from = CLAWS.0 + i * CLAWS.1;
            let last = i == n - 1;
            Hit {
                from,
                to: from + 4,
                bit: 1 << i,
                dmg: 152 / n as i32,
                reach: 76.0,
                top: 86.0,
                bottom: 14.0,
                knock_x: if last { 6.4 } else { 1.6 },
                knock_y: if last { -6.2 } else { 0.0 },
                stun: 20,
                launch: last,
                ..BLOW
            }
        }
        Feral::Roar => Hit {
            from: ROAR,
            to: ROAR + 4,
            dmg: 98,
            reach: ROAR_REACH,
            back: ROAR_REACH,
            top: 104.0,
            bottom: 0.0,
            knock_x: 8.6,
            knock_y: -5.6,
            launch: true,
            ..BLOW
        },
        Feral::Inhale => Hit {
            from: PULL.1 + 2,
            to: PULL.1 + 6,
            dmg: 122,
            reach: 72.0,
            top: 88.0,
            bottom: 10.0,
            knock_x: 6.0,
            knock_y: -6.8,
            launch: true,
            ..BLOW
        },
        Feral::Burrow => Hit {
            from: OUT,
            to: OUT + 6,
            dmg: 112,
            reach: 42.0,
            back: 42.0,
            top: 100.0,
            bottom: 0.0,
            knock_x: 2.4,
            knock_y: -9.0,
            launch: true,
            ..BLOW
        },
        Feral::Lash(low) => Hit {
            from: 12,
            to: 16,
            dmg: 104,
            reach: 134.0,
            top: if low { 24.0 } else { 96.0 },
            bottom: if low { 0.0 } else { 22.0 },
            knock_x: 4.0,
            knock_y: -5.6,
            level: if low { Level::Low } else { Level::Over },
            launch: true,
            ..BLOW
        },
        Feral::Breath | Feral::Swarm(_) => return None,
    })
}

impl Fighter {
    /// From phase 2 on, the Super of an inverse form makes up for the Ultra it does not have.
    pub fn feral_super_dmg(&self, dmg: i32) -> i32 {
        if self.power >= ULTRA_POWER {
            dmg * 9 / 5
        } else {
            dmg
        }
    }
}

impl MatchWorld {
    pub(crate) fn feral_ready(&self, idx: usize, down: bool) -> bool {
        let f = &self.fighters[idx];
        if f.buf[B_SPECIAL] == 0 || f.special_cool > 0 {
            return false;
        }
        // One cloud and one swarm at a time
        let own = |kind: u8| self.projectiles.iter().any(|p| p.owner as usize == idx && p.kind == kind);
        match ferals(f.kind)[down as usize] {
            Feral::Breath => !own(shot::BREATH),
            Feral::Swarm(_) => !own(shot::SWARM),
            _ => true,
        }
    }

    pub(crate) fn start_feral(&mut self, idx: usize, down: bool) {
        let f = &mut self.fighters[idx];
        let action = if down { Action::FeralSkill } else { Action::Feral };
        f.set_action(action, feral_total(f.kind, action));
        f.buf[B_SPECIAL] = 0;
        f.special_cool = 34;
        f.add_meter(3);
        f.vx *= 0.2;
        self.emit("special_cast");
    }

    pub(crate) fn start_feral_super(&mut self, idx: usize) {
        let f = &mut self.fighters[idx];
        f.set_action(Action::FeralSuper, feral_total(f.kind, Action::FeralSuper));
        f.meter = 0;
        f.buf = [0; BUTTONS];
        f.vx = 0.0;
        f.invuln = 18;
        let (x, y) = (f.x, f.y - 42.0);
        self.super_freeze = 34;
        self.super_owner = idx as u8;
        self.shake = 11;
        self.spark(5, x, y, 24);
        self.emit("super_flash");
    }

    pub(crate) fn advance_feral(&mut self, idx: usize, af: u16) {
        let rival = &self.fighters[1 - idx];
        let (rival_x, rival_free) = (rival.x, rival.hittable() && rival.on_ground() && rival.action != Action::Super);
        let f = &mut self.fighters[idx];
        let side = if rival_x >= f.x { 1.0f32 } else { -1.0 };
        let (x, y, face) = (f.x, f.y, f.facing as f32);
        let action = f.action;
        if burrowed(f) {
            f.invuln = f.invuln.max(2);
        }
        if action == Action::FeralSuper {
            return self.advance_feral_super(idx, af);
        }
        match feral_of(f.kind, action) {
            Feral::Pounce => {
                if af == LEAP {
                    f.facing = side as i8;
                    f.vy = LEAP_VY;
                    f.vx = side * (((rival_x - x).abs() - 30.0) / LEAP_AIR).clamp(1.0, 10.4);
                    self.emit("whoosh_heavy");
                }
            }
            Feral::Charge => {
                if af == 3 {
                    f.armor = 1;
                }
                if (RUN.0 - 2..=RUN.1).contains(&af) {
                    f.vx = face * 8.2;
                    if af % 6 == 0 {
                        self.spark(4, x - face * 18.0, y - 4.0, 12);
                    }
                    if af == RUN.0 {
                        self.emit("drill");
                    }
                }
                if af == RUN.1 + 1 {
                    self.fighters[idx].armor = 0;
                }
            }
            Feral::Rend(n) => {
                let end = CLAWS.0 + n * CLAWS.1;
                if af + 2 >= CLAWS.0 && af < end {
                    f.vx = face * 3.8;
                    if af >= CLAWS.0 && (af - CLAWS.0) % CLAWS.1 == 0 {
                        self.emit("whoosh_light");
                    }
                }
            }
            Feral::Roar => {
                if af == ROAR {
                    self.shake = self.shake.max(10);
                    self.spark(5, x, y - 46.0, 18);
                    for s in [-1.0, 1.0] {
                        self.spark(4, x + s * 50.0, GROUND_Y - 4.0, 16);
                    }
                    self.emit("burst");
                }
            }
            Feral::Inhale => {
                if af == PULL.0 {
                    self.emit("warp");
                }
                let away = (rival_x - x).abs();
                if (PULL.0..=PULL.1).contains(&af) && rival_free && (rival_x - x) * face > 0.0 && away < 330.0 && away > 48.0 {
                    let v = &mut self.fighters[1 - idx];
                    v.x = (v.x - side * 7.4).clamp(ARENA_LEFT, ARENA_RIGHT);
                }
                if af == PULL.1 + 2 {
                    self.emit("whoosh_heavy");
                }
            }
            Feral::Burrow => {
                if (UNDER..=LOSES_TRACK).contains(&af) {
                    f.vx = ((rival_x - x) * 0.24).clamp(-24.0, 24.0);
                } else if af < OUT {
                    f.vx = 0.0;
                }
                if af == UNDER - 2 {
                    self.spark(4, x, GROUND_Y - 4.0, 18);
                    self.emit("drill");
                }
                if af == OUT {
                    let f = &mut self.fighters[idx];
                    f.facing = side as i8;
                    f.invuln = 0;
                    self.spark(4, x - 16.0, GROUND_Y - 4.0, 18);
                    self.spark(4, x + 16.0, GROUND_Y - 4.0, 18);
                    self.shake = self.shake.max(8);
                    self.emit("thud");
                }
            }
            Feral::Breath => {
                if af == SPIT {
                    let at = x + face * 78.0;
                    self.spawn_ground_shot(idx, shot::BREATH, at, 110.0, 66.0, 52, 1);
                    if let Some(p) = self.projectiles.last_mut() {
                        p.y = y - 40.0;
                        p.hits = 3;
                        p.life = 30;
                    }
                }
            }
            Feral::Swarm(n) => {
                if af >= FLY.0 && (af - FLY.0) % FLY.1 == 0 && (af - FLY.0) / FLY.1 < n {
                    let k = (af - FLY.0) / FLY.1;
                    self.projectiles.push(Projectile {
                        owner: idx as u8,
                        kind: shot::SWARM,
                        x: x + face * 26.0,
                        y: y - 52.0 - 14.0 * (k % 2) as f32,
                        vx: face * (4.4 + 0.5 * k as f32),
                        vy: if k % 2 == 0 { -1.4 } else { 0.8 },
                        w: 24.0,
                        h: 20.0,
                        dmg: 128 / n as i32,
                        life: 112,
                        age: 0,
                        delay: 0,
                        hits: 1,
                        cool: 0,
                        is_super: false,
                        second: false,
                    });
                    self.emit("projectile");
                }
            }
            Feral::Lash(_) => {
                if af == 9 {
                    f.vx = face * 2.6;
                    self.emit("whoosh_heavy");
                }
            }
        }
    }

    fn advance_feral_super(&mut self, idx: usize, af: u16) {
        let rival_x = self.fighters[1 - idx].x;
        let f = &mut self.fighters[idx];
        let side = if rival_x >= f.x { 1.0f32 } else { -1.0 };
        let (x, y, face) = (f.x, f.y, f.facing as f32);
        let dmg = f.feral_super_dmg(SUPER_DMG);
        match feral_super(f.kind) {
            FeralSuper::Frenzy(n, gap) => {
                if (4..FIRST + n * gap).contains(&af) {
                    let away = (rival_x - x).abs();
                    f.facing = side as i8;
                    f.vx = side * ((away - 46.0) * 0.3).clamp(0.0, if af < FIRST { 26.0 } else { 14.0 });
                }
            }
            FeralSuper::Beam => {
                if af == 15 {
                    self.spawn_ground_shot(idx, shot::BEAM, x + face * 214.0, 372.0, 86.0, dmg * 2 / 9, 1);
                    if let Some(p) = self.projectiles.last_mut() {
                        p.y = y - 44.0;
                        p.hits = 6;
                        p.life = 56;
                    }
                    self.shake = 10;
                }
            }
            FeralSuper::Eruption(n) => {
                if af >= FIRST && (af - FIRST) % JAWS_GAP == 0 && (af - FIRST) / JAWS_GAP < n {
                    let last = (af - FIRST) / JAWS_GAP == n - 1;
                    let share = dmg / (n as i32 + 1);
                    let to = rival_x.clamp(ARENA_LEFT, ARENA_RIGHT);
                    let (w, dmg) = if last { (LAST_FALL, share * 2) } else { (64.0, share) };
                    self.spawn_ground_shot(idx, shot::FANG, to, w, 112.0, dmg, JAWS_WARN);
                    self.shake = 7;
                }
            }
            FeralSuper::Hunt(n) => {
                let next = if af < FIRST { FIRST } else { FIRST + ((af - FIRST) / BITE_GAP + 1) * BITE_GAP };
                if af + 4 == next && next < FIRST + n * BITE_GAP {
                    // Comes out in front the first time, to give time to block, and then from each side
                    let k = (next - FIRST) / BITE_GAP;
                    let mut to = rival_x - side * 48.0 * if k == 0 { 1.0 } else { -1.0 };
                    if !(ARENA_LEFT..=ARENA_RIGHT).contains(&to) {
                        to = rival_x * 2.0 - to;
                    }
                    f.x = to;
                    f.facing = if rival_x >= to { 1 } else { -1 };
                    f.vx = 0.0;
                    self.spark(4, to, GROUND_Y - 4.0, 14);
                    self.emit("whoosh_heavy");
                }
                if af == 4 {
                    self.emit("warp");
                }
            }
        }
    }

    /// The small beasts look for the rival; a roar breaks what flies near; a
    /// breath ends with whoever breathes it.
    pub(crate) fn step_feral_shots(&mut self) {
        for i in 0..2 {
            let f = &self.fighters[i];
            let roars = matches!(f.action, Action::Feral | Action::FeralSkill)
                && feral_of(f.kind, f.action) == Feral::Roar
                && (ROAR - 2..ROAR + 8).contains(&f.action_frame);
            let blows = matches!(f.action, Action::Feral | Action::FeralSkill | Action::FeralSuper);
            let (fx, fy) = (f.x, f.y - 46.0);
            let (gx, gy) = (self.fighters[1 - i].x, self.fighters[1 - i].y - 44.0);
            for k in 0..self.projectiles.len() {
                let p = &mut self.projectiles[k];
                if p.owner as usize != i {
                    if roars && p.travels() && !p.is_super && p.life > 0 && (p.x - fx).abs() < 124.0 && (p.y - fy).abs() < 90.0 {
                        p.life = 0;
                        let (x, y) = (p.x, p.y);
                        self.spark(2, x, y, 14);
                        self.emit("clash");
                    }
                    continue;
                }
                match p.kind {
                    shot::BREATH | shot::BEAM if !blows => p.life = p.life.min(1),
                    // What was thrown down from the air does not turn
                    shot::SWARM if p.vy.abs() < 3.0 && p.age > 6 && (gx - p.x) * p.vx > 0.0 => {
                        p.vy = (p.vy + (gy - p.y).signum() * 0.16).clamp(-1.8, 1.8);
                        p.vx = (p.vx * 1.012).clamp(-8.0, 8.0);
                    }
                    _ => {}
                }
            }
        }
    }
}
