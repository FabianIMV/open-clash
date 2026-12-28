// ============================================================================
// Core data types, fighter specs, frame data, and constants for Open Clash.
// ============================================================================

pub const ARENA_LEFT: f32 = 56.0;
pub const ARENA_RIGHT: f32 = 724.0;
pub const GROUND_Y: f32 = 296.0;
pub const GRAVITY: f32 = 0.68;
pub const FIGHTER_W: f32 = 44.0;
pub const FIGHTER_H: f32 = 76.0;
pub const CROUCH_H: f32 = 50.0;
pub const ROUND_TIME_FRAMES: u32 = 99 * 60;

// Input bitmask
pub const IN_LEFT: u32 = 1 << 0;
pub const IN_RIGHT: u32 = 1 << 1;
pub const IN_UP: u32 = 1 << 2;
pub const IN_DOWN: u32 = 1 << 3;
pub const IN_LIGHT: u32 = 1 << 4;
pub const IN_HEAVY: u32 = 1 << 5;
pub const IN_SPECIAL: u32 = 1 << 6;
pub const IN_DASH: u32 = 1 << 7;
pub const IN_SUPER: u32 = 1 << 8;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
#[repr(u8)]
pub enum FighterKind {
    Kairo = 0,  // Wind Monk (Sky Pagoda)
    Bram = 1,   // Forge Knight (Molten Anvil)
    Vesper = 2, // Neon Rogue (Cyber Rooftop)
    Cora = 3,   // Tide Lancer (Coral Harbor)
    Solis = 4,  // Sun Alchemist (Amber Observatory)
    Umbra = 5,  // Shadow Automaton (Clockwork Sanctum)
}

impl FighterKind {
    pub const COUNT: usize = 6;
    pub fn from_u8(v: u8) -> Self {
        match v % 6 {
            0 => Self::Kairo,
            1 => Self::Bram,
            2 => Self::Vesper,
            3 => Self::Cora,
            4 => Self::Solis,
            _ => Self::Umbra,
        }
    }
    pub fn id_str(self) -> &'static str {
        match self {
            Self::Kairo => "kairo",
            Self::Bram => "bram",
            Self::Vesper => "vesper",
            Self::Cora => "cora",
            Self::Solis => "solis",
            Self::Umbra => "umbra",
        }
    }
    pub fn spec(self) -> FighterSpec {
        match self {
            Self::Kairo => FighterSpec {
                max_hp: 1000,
                walk_speed: 4.8,
                jump_vy: -13.6,
                dash_speed: 9.8,
                light_dmg: 52,
                light_range: 54.0,
                heavy_dmg: 105,
                heavy_range: 66.0,
                special_dmg: 120,
                special_range: 74.0,
                special_projectile: false,
                special_lunge: 6.8,
                super_dmg: 230,
                super_projectile: false,
            },
            Self::Bram => FighterSpec {
                max_hp: 1150,
                walk_speed: 3.7,
                jump_vy: -12.4,
                dash_speed: 7.8,
                light_dmg: 62,
                light_range: 56.0,
                heavy_dmg: 130,
                heavy_range: 72.0,
                special_dmg: 145,
                special_range: 84.0,
                special_projectile: false,
                special_lunge: 5.2,
                super_dmg: 270,
                super_projectile: false,
            },
            Self::Vesper => FighterSpec {
                max_hp: 940,
                walk_speed: 5.2,
                jump_vy: -14.2,
                dash_speed: 11.0,
                light_dmg: 48,
                light_range: 52.0,
                heavy_dmg: 96,
                heavy_range: 64.0,
                special_dmg: 88,
                special_range: 50.0,
                special_projectile: true,
                special_lunge: 0.0,
                super_dmg: 225,
                super_projectile: false,
            },
            Self::Cora => FighterSpec {
                max_hp: 1020,
                walk_speed: 4.4,
                jump_vy: -13.2,
                dash_speed: 9.2,
                light_dmg: 54,
                light_range: 66.0,
                heavy_dmg: 112,
                heavy_range: 86.0,
                special_dmg: 125,
                special_range: 82.0,
                special_projectile: false,
                special_lunge: 7.4,
                super_dmg: 240,
                super_projectile: true,
            },
            Self::Solis => FighterSpec {
                max_hp: 970,
                walk_speed: 4.3,
                jump_vy: -13.0,
                dash_speed: 8.8,
                light_dmg: 50,
                light_range: 54.0,
                heavy_dmg: 104,
                heavy_range: 68.0,
                special_dmg: 96,
                special_range: 50.0,
                special_projectile: true,
                special_lunge: 0.0,
                super_dmg: 245,
                super_projectile: true,
            },
            Self::Umbra => FighterSpec {
                max_hp: 1080,
                walk_speed: 4.6,
                jump_vy: -13.6,
                dash_speed: 10.2,
                light_dmg: 58,
                light_range: 62.0,
                heavy_dmg: 118,
                heavy_range: 76.0,
                special_dmg: 110,
                special_range: 60.0,
                special_projectile: true,
                special_lunge: 3.5,
                super_dmg: 260,
                super_projectile: false,
            },
        }
    }
}

#[derive(Clone, Copy, Debug)]
pub struct FighterSpec {
    pub max_hp: i32,
    pub walk_speed: f32,
    pub jump_vy: f32,
    pub dash_speed: f32,
    pub light_dmg: i32,
    pub light_range: f32,
    pub heavy_dmg: i32,
    pub heavy_range: f32,
    pub special_dmg: i32,
    pub special_range: f32,
    pub special_projectile: bool,
    pub special_lunge: f32,
    pub super_dmg: i32,
    pub super_projectile: bool,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
#[repr(u8)]
pub enum StageKind {
    SkyPagoda = 0,
    MoltenAnvil = 1,
    CyberRooftop = 2,
    CoralHarbor = 3,
    AmberObservatory = 4,
    ClockworkSanctum = 5,
}

impl StageKind {
    pub fn from_u8(v: u8) -> Self {
        match v % 6 {
            0 => Self::SkyPagoda,
            1 => Self::MoltenAnvil,
            2 => Self::CyberRooftop,
            3 => Self::CoralHarbor,
            4 => Self::AmberObservatory,
            _ => Self::ClockworkSanctum,
        }
    }
    pub fn id_str(self) -> &'static str {
        match self {
            Self::SkyPagoda => "sky_pagoda",
            Self::MoltenAnvil => "molten_anvil",
            Self::CyberRooftop => "cyber_rooftop",
            Self::CoralHarbor => "coral_harbor",
            Self::AmberObservatory => "amber_observatory",
            Self::ClockworkSanctum => "clockwork_sanctum",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
#[repr(u8)]
pub enum GameMode {
    Arcade = 0,
    Versus = 1,
    Survival = 2,
    Training = 3,
}

impl GameMode {
    pub fn from_u8(v: u8) -> Self {
        match v {
            0 => Self::Arcade,
            1 => Self::Versus,
            2 => Self::Survival,
            _ => Self::Training,
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
#[repr(u8)]
pub enum Action {
    Idle = 0,
    Walk = 1,
    Crouch = 2,
    Jump = 3,
    Dash = 4,
    Block = 5,
    Parry = 6,
    Light = 7,
    Heavy = 8,
    Special = 9,
    Super = 10,
    Hitstun = 11,
    Knockdown = 12,
    Victory = 13,
    Defeat = 14,
}

impl Action {
    pub fn as_str(self) -> &'static str {
        match self {
            Self::Idle => "idle",
            Self::Walk => "walk",
            Self::Crouch => "crouch",
            Self::Jump => "jump",
            Self::Dash => "dash",
            Self::Block => "block",
            Self::Parry => "parry",
            Self::Light => "light",
            Self::Heavy => "heavy",
            Self::Special => "special",
            Self::Super => "super",
            Self::Hitstun => "hitstun",
            Self::Knockdown => "knockdown",
            Self::Victory => "victory",
            Self::Defeat => "defeat",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
#[repr(u8)]
pub enum MatchPhase {
    Intro = 0,
    Fight = 1,
    RoundEnd = 2,
    MatchEnd = 3,
}

impl MatchPhase {
    pub fn as_str(self) -> &'static str {
        match self {
            Self::Intro => "intro",
            Self::Fight => "fight",
            Self::RoundEnd => "round_end",
            Self::MatchEnd => "match_end",
        }
    }
}

#[derive(Clone, Debug)]
pub struct Fighter {
    pub kind: FighterKind,
    pub x: f32,
    pub y: f32,
    pub vx: f32,
    pub vy: f32,
    pub facing: i8, // +1 right, -1 left
    pub hp: i32,
    pub max_hp: i32,
    pub meter: i32, // 0..=100
    pub action: Action,
    pub action_frame: u16,
    pub action_total: u16,
    pub hit_mask: u8,
    pub stun: u16,
    pub invuln: u16,
    pub parry_window: u16,
    pub dash_cool: u16,
    pub special_cool: u16,
    pub combo_hits: u16,
    pub combo_timer: u16,
    pub last_hit_dmg: i32,
    pub wins: u8,
    pub flash: u8,
    pub prev_input: u32,
}

impl Fighter {
    pub fn new(kind: FighterKind, x: f32, facing: i8) -> Self {
        let spec = kind.spec();
        Self {
            kind,
            x,
            y: GROUND_Y,
            vx: 0.0,
            vy: 0.0,
            facing,
            hp: spec.max_hp,
            max_hp: spec.max_hp,
            meter: 0,
            action: Action::Idle,
            action_frame: 0,
            action_total: 0,
            hit_mask: 0,
            stun: 0,
            invuln: 0,
            parry_window: 0,
            dash_cool: 0,
            special_cool: 0,
            combo_hits: 0,
            combo_timer: 0,
            last_hit_dmg: 0,
            wins: 0,
            flash: 0,
            prev_input: 0,
        }
    }

    pub fn on_ground(&self) -> bool {
        self.y >= GROUND_Y - 0.5 && self.vy >= 0.0
    }

    pub fn height(&self) -> f32 {
        if self.action == Action::Crouch || self.action == Action::Knockdown {
            CROUCH_H
        } else {
            FIGHTER_H
        }
    }

    pub fn is_attacking(&self) -> bool {
        matches!(
            self.action,
            Action::Light | Action::Heavy | Action::Special | Action::Super
        )
    }

    pub fn can_act(&self) -> bool {
        matches!(
            self.action,
            Action::Idle | Action::Walk | Action::Crouch | Action::Jump | Action::Block
        )
    }

    pub fn add_meter(&mut self, delta: i32) {
        self.meter = (self.meter + delta).clamp(0, 100);
    }
}

#[derive(Clone, Debug)]
pub struct Projectile {
    pub owner: u8,
    pub kind: u8, // 0 pulse, 1 solar orb, 2 shadow wave, 3 tidal wave, 4 eclipse beam
    pub x: f32,
    pub y: f32,
    pub vx: f32,
    pub vy: f32,
    pub w: f32,
    pub h: f32,
    pub dmg: i32,
    pub life: u16,
    pub is_super: bool,
}

#[derive(Clone, Debug)]
pub struct Spark {
    pub kind: u8, // 0 hit, 1 heavy/crit, 2 block, 3 parry, 4 dust, 5 super
    pub x: f32,
    pub y: f32,
    pub life: u8,
    pub max_life: u8,
}

#[derive(Clone, Debug)]
pub struct MatchWorld {
    pub mode: GameMode,
    pub stage: StageKind,
    pub difficulty: u8, // 0 easy, 1 normal, 2 hard
    pub fighters: [Fighter; 2],
    pub projectiles: Vec<Projectile>,
    pub sparks: Vec<Spark>,
    pub phase: MatchPhase,
    pub phase_timer: u16,
    pub round: u8,
    pub timer: u32,
    pub frame: u32,
    pub hitstop: u8,
    pub shake: u8,
    pub super_freeze: u8,
    pub super_owner: u8,
    pub banner: String,
    pub winner: i8, // -1 none, 0 p1, 1 p2, 2 draw
    pub score: u32,
    pub rng: u32,
    pub ai_plan: u8,
    pub ai_timer: u16,
    pub events: Vec<&'static str>,
}
