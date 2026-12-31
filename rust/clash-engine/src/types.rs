// ============================================================================
// Core data types, fighter specs, frame data, and constants for Open Clash.
// ============================================================================

use crate::giant::Giant;

/// The arena is wider than the screen: the client's camera follows the fight.
pub const WORLD_W: f32 = 1080.0;
pub const ARENA_LEFT: f32 = 44.0;
pub const ARENA_RIGHT: f32 = WORLD_W - 44.0;
/// The two fighters can never be further apart than this, so both fit on screen.
pub const MAX_SEPARATION: f32 = 600.0;
pub const START_P1: f32 = 420.0;
pub const START_P2: f32 = 660.0;
pub const GROUND_Y: f32 = 296.0;
pub const GRAVITY: f32 = 0.68;
pub const FIGHTER_W: f32 = 44.0;
pub const FIGHTER_H: f32 = 76.0;
pub const CROUCH_H: f32 = 50.0;
pub const AIR_H: f32 = 62.0;
/// Half the width of the hurtbox.
pub const HURT_W: f32 = 20.0;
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
pub const IN_POWER: u32 = 1 << 9;
/// Turns into the inverse form (see `inverse.rs`), with the same gauge.
pub const IN_INVERT: u32 = 1 << 10;
/// Calls the giant, and tells it to strike (see `giant.rs`).
pub const IN_GIANT: u32 = 1 << 11;
pub const IN_BUTTONS: u32 = IN_LIGHT | IN_HEAVY | IN_SPECIAL | IN_DASH | IN_SUPER | IN_POWER | IN_INVERT | IN_GIANT;
/// Passed instead of a bitmask: the CPU plays that fighter.
pub const IN_CPU: u32 = 0xFFFF_FFFF;

/// A press is remembered this many frames, also during hitstop, so a tap made
/// a little early still comes out.
pub const BUFFER_FRAMES: u8 = 9;
pub const B_LIGHT: usize = 0;
pub const B_HEAVY: usize = 1;
pub const B_SPECIAL: usize = 2;
pub const B_DASH: usize = 3;
pub const B_SUPER: usize = 4;
pub const B_UP: usize = 5;
pub const B_POWER: usize = 6;
pub const B_INVERT: usize = 7;
pub const B_GIANT: usize = 8;
pub const BUTTONS: usize = 9;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
#[repr(u8)]
pub enum FighterKind {
    Kairo = 0,  // Wind Monk (Sky Pagoda)
    Bram = 1,   // Forge Knight (Molten Anvil)
    Vesper = 2, // Neon Rogue (Cyber Rooftop)
    Cora = 3,   // Tide Lancer (Coral Harbor)
    Solis = 4,  // Sun Alchemist (Amber Observatory)
    Umbra = 5,  // Shadow Automaton (Clockwork Sanctum)
    Rumbo = 6,  // Realm Explorer, the hero of Open Realms (Root Village)
    Niva = 7,   // Frost Dancer (Frozen Carillon)
    Tambo = 8,  // Thunder Drummer (Storm Festival)
    Oriel = 9,  // Mirror Queen, a boss (Mirror Palace)
    Nadir = 10, // The Last Night, the final boss (Edge of Night)
    Zarek = 11, // Silver Mane (Moonlit Savanna)
    Mirela = 12, // Ink Poet (Paper Garden)
    Boldo = 13, // Forest Giant (Elder Forest)
    Alba = 14,  // The Endless Day, the boss of the second night (Crown of Noon)
    Reves = 15, // The Other Side, a boss (Overturned Lake)
    Bruma = 16, // The Fog Shepherd, a boss (Fog Moor)
    Ascua = 17, // The Last Dragon, a boss (Dragon's Cradle)
}

impl FighterKind {
    /// In the order of the client's roster.
    pub const ALL: [Self; 18] = [
        Self::Kairo,
        Self::Bram,
        Self::Vesper,
        Self::Cora,
        Self::Solis,
        Self::Umbra,
        Self::Rumbo,
        Self::Niva,
        Self::Tambo,
        Self::Oriel,
        Self::Nadir,
        Self::Zarek,
        Self::Mirela,
        Self::Boldo,
        Self::Alba,
        Self::Reves,
        Self::Bruma,
        Self::Ascua,
    ];
    pub const COUNT: usize = Self::ALL.len();
    pub fn from_u8(v: u8) -> Self {
        Self::ALL[v as usize % Self::COUNT]
    }
    pub fn is_boss(self) -> bool {
        matches!(self, Self::Umbra | Self::Oriel | Self::Nadir | Self::Alba | Self::Reves | Self::Bruma | Self::Ascua)
    }
    pub fn id_str(self) -> &'static str {
        match self {
            Self::Kairo => "kairo",
            Self::Bram => "bram",
            Self::Vesper => "vesper",
            Self::Cora => "cora",
            Self::Solis => "solis",
            Self::Umbra => "umbra",
            Self::Rumbo => "rumbo",
            Self::Niva => "niva",
            Self::Tambo => "tambo",
            Self::Oriel => "oriel",
            Self::Nadir => "nadir",
            Self::Zarek => "zarek",
            Self::Mirela => "mirela",
            Self::Boldo => "boldo",
            Self::Alba => "alba",
            Self::Reves => "reves",
            Self::Bruma => "bruma",
            Self::Ascua => "ascua",
        }
    }
    pub fn spec(self) -> FighterSpec {
        match self {
            Self::Kairo => FighterSpec {
                max_hp: 1120,
                walk_speed: 4.8,
                jump_vy: -13.6,
                dash_speed: 9.8,
                light_dmg: 60,
                light_range: 62.0,
                heavy_dmg: 120,
                heavy_range: 76.0,
                special_dmg: 140,
                special_range: 82.0,
                special_projectile: false,
                special_lunge: 6.8,
                super_dmg: 230,
                super_projectile: false,
            },
            Self::Bram => FighterSpec {
                max_hp: 1090,
                walk_speed: 3.7,
                jump_vy: -12.4,
                dash_speed: 7.8,
                light_dmg: 59,
                light_range: 56.0,
                heavy_dmg: 118,
                heavy_range: 71.0,
                special_dmg: 145,
                special_range: 84.0,
                special_projectile: false,
                special_lunge: 5.2,
                super_dmg: 270,
                super_projectile: false,
            },
            Self::Vesper => FighterSpec {
                max_hp: 1060,
                walk_speed: 5.2,
                jump_vy: -14.2,
                dash_speed: 11.0,
                light_dmg: 56,
                light_range: 57.0,
                heavy_dmg: 115,
                heavy_range: 71.0,
                special_dmg: 94,
                special_range: 50.0,
                special_projectile: true,
                special_lunge: 0.0,
                super_dmg: 225,
                super_projectile: false,
            },
            Self::Cora => FighterSpec {
                max_hp: 1035,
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
                max_hp: 1020,
                walk_speed: 4.3,
                jump_vy: -13.0,
                dash_speed: 8.8,
                light_dmg: 50,
                light_range: 54.0,
                heavy_dmg: 108,
                heavy_range: 68.0,
                special_dmg: 94,
                special_range: 50.0,
                special_projectile: true,
                special_lunge: 0.0,
                super_dmg: 245,
                super_projectile: true,
            },
            Self::Umbra => FighterSpec {
                max_hp: 1040,
                walk_speed: 4.6,
                jump_vy: -13.6,
                dash_speed: 10.2,
                light_dmg: 58,
                light_range: 62.0,
                heavy_dmg: 118,
                heavy_range: 73.0,
                special_dmg: 110,
                special_range: 60.0,
                special_projectile: true,
                special_lunge: 3.5,
                super_dmg: 260,
                super_projectile: false,
            },
            Self::Rumbo => FighterSpec {
                max_hp: 990,
                walk_speed: 4.7,
                jump_vy: -14.0,
                dash_speed: 10.0,
                light_dmg: 50,
                light_range: 54.0,
                heavy_dmg: 106,
                heavy_range: 70.0,
                special_dmg: 72,
                special_range: 50.0,
                special_projectile: true,
                special_lunge: 0.0,
                super_dmg: 235,
                super_projectile: false,
            },
            Self::Niva => FighterSpec {
                max_hp: 1190,
                walk_speed: 5.0,
                jump_vy: -13.8,
                dash_speed: 10.6,
                light_dmg: 58,
                light_range: 64.0,
                heavy_dmg: 124,
                heavy_range: 82.0,
                special_dmg: 144,
                special_range: 80.0,
                special_projectile: false,
                special_lunge: 7.6,
                super_dmg: 245,
                super_projectile: false,
            },
            Self::Tambo => FighterSpec {
                max_hp: 1000,
                walk_speed: 4.0,
                jump_vy: -12.6,
                dash_speed: 8.4,
                light_dmg: 56,
                light_range: 58.0,
                heavy_dmg: 116,
                heavy_range: 74.0,
                special_dmg: 92,
                special_range: 50.0,
                special_projectile: true,
                special_lunge: 0.0,
                super_dmg: 255,
                super_projectile: false,
            },
            Self::Oriel => FighterSpec {
                max_hp: 1050,
                walk_speed: 4.4,
                jump_vy: -13.4,
                dash_speed: 9.6,
                light_dmg: 54,
                light_range: 64.0,
                heavy_dmg: 110,
                heavy_range: 78.0,
                special_dmg: 90,
                special_range: 50.0,
                special_projectile: true,
                special_lunge: 0.0,
                super_dmg: 250,
                super_projectile: true,
            },
            Self::Zarek => FighterSpec {
                max_hp: 1100,
                walk_speed: 4.7,
                jump_vy: -13.4,
                dash_speed: 9.8,
                light_dmg: 58,
                light_range: 63.0,
                heavy_dmg: 120,
                heavy_range: 79.0,
                special_dmg: 140,
                special_range: 80.0,
                special_projectile: false,
                special_lunge: 7.0,
                super_dmg: 250,
                super_projectile: false,
            },
            Self::Mirela => FighterSpec {
                max_hp: 1030,
                walk_speed: 4.6,
                jump_vy: -13.8,
                dash_speed: 9.8,
                light_dmg: 54,
                light_range: 63.0,
                heavy_dmg: 110,
                heavy_range: 82.0,
                special_dmg: 88,
                special_range: 50.0,
                special_projectile: true,
                special_lunge: 0.0,
                super_dmg: 240,
                super_projectile: false,
            },
            Self::Boldo => FighterSpec {
                max_hp: 1050,
                walk_speed: 3.7,
                jump_vy: -12.4,
                dash_speed: 8.0,
                light_dmg: 57,
                light_range: 62.0,
                heavy_dmg: 116,
                heavy_range: 78.0,
                special_dmg: 152,
                special_range: 62.0,
                special_projectile: false,
                special_lunge: 5.4,
                super_dmg: 265,
                super_projectile: false,
            },
            Self::Alba => FighterSpec {
                max_hp: 1080,
                walk_speed: 4.5,
                jump_vy: -13.6,
                dash_speed: 10.0,
                light_dmg: 56,
                light_range: 63.0,
                heavy_dmg: 114,
                heavy_range: 79.0,
                special_dmg: 88,
                special_range: 50.0,
                special_projectile: true,
                special_lunge: 0.0,
                super_dmg: 255,
                super_projectile: true,
            },
            Self::Reves => FighterSpec {
                max_hp: 1060,
                walk_speed: 4.7,
                jump_vy: -13.8,
                dash_speed: 10.4,
                light_dmg: 56,
                light_range: 62.0,
                heavy_dmg: 115,
                heavy_range: 78.0,
                special_dmg: 92,
                special_range: 50.0,
                special_projectile: true,
                special_lunge: 0.0,
                super_dmg: 255,
                super_projectile: false,
            },
            Self::Bruma => FighterSpec {
                max_hp: 950,
                walk_speed: 4.1,
                jump_vy: -12.8,
                dash_speed: 9.0,
                light_dmg: 54,
                light_range: 64.0,
                heavy_dmg: 102,
                heavy_range: 86.0,
                special_dmg: 62,
                special_range: 50.0,
                special_projectile: true,
                special_lunge: 0.0,
                super_dmg: 235,
                super_projectile: true,
            },
            Self::Ascua => FighterSpec {
                max_hp: 1100,
                walk_speed: 4.3,
                jump_vy: -13.0,
                dash_speed: 9.2,
                light_dmg: 58,
                light_range: 61.0,
                heavy_dmg: 118,
                heavy_range: 77.0,
                special_dmg: 140,
                special_range: 82.0,
                special_projectile: false,
                special_lunge: 6.8,
                super_dmg: 262,
                super_projectile: false,
            },
            Self::Nadir => FighterSpec {
                max_hp: 1020,
                walk_speed: 4.0,
                jump_vy: -12.8,
                dash_speed: 8.8,
                light_dmg: 57,
                light_range: 61.0,
                heavy_dmg: 113,
                heavy_range: 76.0,
                special_dmg: 134,
                special_range: 84.0,
                special_projectile: false,
                special_lunge: 6.0,
                super_dmg: 265,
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
    RootVillage = 6, // R-1 of Open Realms
    FrozenCarillon = 7,
    StormFestival = 8,
    MirrorPalace = 9,
    EdgeOfNight = 10,
    MoonlitSavanna = 11,
    PaperGarden = 12,
    ElderForest = 13,
    CrownOfNoon = 14,
    OverturnedLake = 15,
    FogMoor = 16,
    DragonsCradle = 17,
}

impl StageKind {
    /// In the order of the client's worlds.
    pub const ALL: [Self; 18] = [
        Self::SkyPagoda,
        Self::MoltenAnvil,
        Self::CyberRooftop,
        Self::CoralHarbor,
        Self::AmberObservatory,
        Self::ClockworkSanctum,
        Self::RootVillage,
        Self::FrozenCarillon,
        Self::StormFestival,
        Self::MirrorPalace,
        Self::EdgeOfNight,
        Self::MoonlitSavanna,
        Self::PaperGarden,
        Self::ElderForest,
        Self::CrownOfNoon,
        Self::OverturnedLake,
        Self::FogMoor,
        Self::DragonsCradle,
    ];
    pub const COUNT: usize = Self::ALL.len();
    pub fn from_u8(v: u8) -> Self {
        Self::ALL[v as usize % Self::COUNT]
    }
    pub fn id_str(self) -> &'static str {
        match self {
            Self::SkyPagoda => "sky_pagoda",
            Self::MoltenAnvil => "molten_anvil",
            Self::CyberRooftop => "cyber_rooftop",
            Self::CoralHarbor => "coral_harbor",
            Self::AmberObservatory => "amber_observatory",
            Self::ClockworkSanctum => "clockwork_sanctum",
            Self::RootVillage => "root_village",
            Self::FrozenCarillon => "frozen_carillon",
            Self::StormFestival => "storm_festival",
            Self::MirrorPalace => "mirror_palace",
            Self::EdgeOfNight => "edge_of_night",
            Self::MoonlitSavanna => "moonlit_savanna",
            Self::PaperGarden => "paper_garden",
            Self::ElderForest => "elder_forest",
            Self::CrownOfNoon => "crown_of_noon",
            Self::OverturnedLake => "overturned_lake",
            Self::FogMoor => "fog_moor",
            Self::DragonsCradle => "dragons_cradle",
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
    Low = 15,      // Crouching light: has to be blocked low
    Sweep = 16,    // Crouching heavy: low, knocks down, punishable
    AirLight = 17, // Jumping attacks: have to be blocked standing
    AirHeavy = 18,
    Skill = 19, // Down + Special: the second signature move
    Throw = 20,
    Thrown = 21,
    Getup = 22,
    Stagger = 23, // Parried: wide open
    Power = 24,   // Awakening (see `power.rs`)
    Ultra = 25,   // The Super of phase 2 (see `ultra.rs`)
    AirPower = 26, // The signature move in the air (see `air.rs`)
    // The three moves of the inverse form (see `inverse.rs`)
    Feral = 27,
    FeralSkill = 28,
    FeralSuper = 29,
    Fused = 30, // The Super of a fusion (see `fusion.rs`)
    Call = 31, // Calls its giant (see `giant.rs`)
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
            Self::Low => "low",
            Self::Sweep => "sweep",
            Self::AirLight => "air_light",
            Self::AirHeavy => "air_heavy",
            Self::Skill => "skill",
            Self::Throw => "throw",
            Self::Thrown => "thrown",
            Self::Getup => "getup",
            Self::Stagger => "stagger",
            Self::Power => "power",
            Self::Ultra => "ultra",
            Self::AirPower => "air_power",
            Self::Feral => "feral",
            Self::FeralSkill => "feral_skill",
            Self::FeralSuper => "feral_super",
            Self::Fused => "fused",
            Self::Call => "call",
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

/// Short callouts shown next to a fighter.
pub mod note {
    pub const COUNTER: u8 = 1;
    pub const PARRY: u8 = 2;
    pub const TECH: u8 = 3;
    pub const PUNISH: u8 = 4;
    pub const ARMOR: u8 = 5;
    pub const FIRST_HIT: u8 = 6;
}

#[derive(Clone, Debug)]
pub struct Fighter {
    /// Its body. The next two are the same one, unless it is forged (see `mix.rs`).
    pub kind: FighterKind,
    pub head: FighterKind,
    pub core: FighterKind,
    pub x: f32,
    pub y: f32,
    pub vx: f32,
    pub vy: f32,
    pub facing: i8, // +1 right, -1 left
    pub hp: i32,
    pub max_hp: i32,
    pub meter: i32, // 0..=100
    /// Gauge of the awakening, 0..=`SPIRIT_MAX`.
    pub spirit: i32,
    /// Awakening level (0 none) and frames left of it.
    pub power: u8,
    pub power_timer: u16,
    /// The awakening went the other way: the inverse form.
    pub inverse: bool,
    /// The way it goes when the light bursts.
    pub turning: bool,
    /// Both ways at once (see `fusion.rs`): `inverse` says which one commands.
    pub fused: bool,
    /// It is going to be fused when the light bursts.
    pub fusing: bool,
    /// Story: it never leaves its inverse form.
    pub wild: bool,
    /// Health that a poisoned wound still has to take, little by little.
    pub venom: i32,
    pub action: Action,
    pub action_frame: u16,
    pub action_total: u16,
    /// Goes up with every new move, so the CPU decides once per move.
    pub serial: u32,
    pub hit_mask: u8,
    /// The current move touched the rival and can be cancelled into another.
    pub cancel_ok: bool,
    /// ...and it was a clean hit, not a block.
    pub landed: bool,
    /// Lights chained in a row.
    pub chain: u8,
    pub air_used: bool,
    /// Already jumped a second time (Kairo, awakened).
    pub air_jump: bool,
    pub stun: u16,
    /// Lying on the ground after a knockdown.
    pub down: bool,
    /// Hits taken in the air since the launch.
    pub juggle: u8,
    pub invuln: u16,
    pub armor: u8,
    pub parry_window: u16,
    pub dash_cool: u16,
    pub special_cool: u16,
    pub throw_dir: i8,
    pub combo_hits: u16,
    pub combo_dmg: i32,
    pub combo_timer: u16,
    pub last_hit_dmg: i32,
    pub wins: u8,
    pub flash: u8,
    pub note: u8,
    pub note_timer: u8,
    pub low_guard: bool,
    pub prev_input: u32,
    /// Buttons pressed since the last frame of a duel of giants.
    pub mash: u8,
    pub buf: [u8; BUTTONS],
    pub tap_dir: i8,
    pub tap_timer: u8,
    pub dash_dir: i8,
    pub dash_buf: u8,
}

impl Fighter {
    pub fn new(kind: FighterKind, x: f32, facing: i8) -> Self {
        let spec = kind.spec();
        Self {
            kind,
            head: kind,
            core: kind,
            x,
            y: GROUND_Y,
            vx: 0.0,
            vy: 0.0,
            facing,
            hp: spec.max_hp,
            max_hp: spec.max_hp,
            meter: 0,
            spirit: 0,
            power: 0,
            power_timer: 0,
            inverse: false,
            turning: false,
            fused: false,
            fusing: false,
            wild: false,
            venom: 0,
            action: Action::Idle,
            action_frame: 0,
            action_total: 0,
            serial: 0,
            hit_mask: 0,
            cancel_ok: false,
            landed: false,
            chain: 0,
            air_used: false,
            air_jump: false,
            stun: 0,
            down: false,
            juggle: 0,
            invuln: 0,
            armor: 0,
            parry_window: 0,
            dash_cool: 0,
            special_cool: 0,
            throw_dir: 0,
            combo_hits: 0,
            combo_dmg: 0,
            combo_timer: 0,
            last_hit_dmg: 0,
            wins: 0,
            flash: 0,
            note: 0,
            note_timer: 0,
            low_guard: false,
            prev_input: 0,
            mash: 0,
            buf: [0; BUTTONS],
            tap_dir: 0,
            tap_timer: 0,
            dash_dir: 0,
            dash_buf: 0,
        }
    }

    pub fn on_ground(&self) -> bool {
        self.y >= GROUND_Y - 0.5 && self.vy >= 0.0
    }

    pub fn crouching(&self) -> bool {
        matches!(self.action, Action::Crouch | Action::Low | Action::Sweep)
            || (self.action == Action::Block && self.low_guard)
    }

    pub fn height(&self) -> f32 {
        if !self.on_ground() {
            AIR_H
        } else if self.crouching() {
            CROUCH_H
        } else {
            FIGHTER_H
        }
    }

    pub fn is_attacking(&self) -> bool {
        matches!(
            self.action,
            Action::Light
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
        )
    }

    pub fn can_act(&self) -> bool {
        matches!(
            self.action,
            Action::Idle | Action::Walk | Action::Crouch | Action::Jump
        )
    }

    /// Stunned by a hit: the next one continues the combo.
    pub fn reeling(&self) -> bool {
        matches!(self.action, Action::Hitstun | Action::Knockdown | Action::Thrown | Action::Stagger)
    }

    pub fn hittable(&self) -> bool {
        self.invuln == 0
            && !matches!(self.action, Action::Getup | Action::Thrown | Action::Victory | Action::Defeat)
            && !(self.action == Action::Knockdown && (self.down || self.juggle >= MAX_JUGGLE))
    }

    pub fn set_action(&mut self, action: Action, total: u16) {
        self.action = action;
        self.action_frame = 0;
        self.action_total = total;
        self.hit_mask = 0;
        self.cancel_ok = false;
        self.landed = false;
        self.armor = 0;
        self.serial = self.serial.wrapping_add(1);
    }

    pub fn say(&mut self, note: u8) {
        self.note = note;
        self.note_timer = 54;
    }

    pub fn add_meter(&mut self, delta: i32) {
        self.meter = (self.meter + delta).clamp(0, 100);
    }
}

pub const MAX_JUGGLE: u8 = 4;

/// What a projectile is. The numbers are what the client draws.
pub mod shot {
    pub const PULSE: u8 = 0;
    pub const ORB: u8 = 1;
    pub const GEAR: u8 = 2;
    pub const TIDE: u8 = 3;
    pub const ECLIPSE: u8 = 4;
    pub const SUN_PILLAR: u8 = 5;
    pub const GRAVITY_WELL: u8 = 6;
    pub const BOOMERANG: u8 = 7;
    pub const LAVA_PILLAR: u8 = 8;
    /// Ultras: what falls from the sky, and the trap.
    pub const RAIN: u8 = 9;
    pub const RIFT: u8 = 10;
    pub const ICE: u8 = 11;
    pub const WAVE: u8 = 12;
    pub const THUNDER: u8 = 13;
    pub const SHARD: u8 = 14;
    pub const MIRROR: u8 = 15;
    pub const METEOR: u8 = 16;
    pub const PRISM: u8 = 17;
    /// The wave of whoever lands with all its weight.
    pub const SHOCK: u8 = 18;
    pub const INK: u8 = 19;
    pub const BLOT: u8 = 20;
    pub const THORN: u8 = 21;
    pub const RAY: u8 = 22;
    pub const DAWN: u8 = 23;
    pub const AURORA: u8 = 24;
    /// Those of Reves, Bruma and Ascua.
    pub const SHADE: u8 = 25;
    pub const RIPPLE: u8 = 26;
    pub const WISP: u8 = 27;
    pub const FLOCK: u8 = 28;
    pub const STAMPEDE: u8 = 29;
    pub const EMBER: u8 = 30;
    /// Those of the inverse forms: what comes out of the mouth, what hunts on
    /// its own, the great breath, and the jaws that rise from the floor.
    pub const BREATH: u8 = 31;
    pub const SWARM: u8 = 32;
    pub const BEAM: u8 = 33;
    pub const FANG: u8 = 34;
    /// The echoes of a fusion, from `RISE` to `RETURN`, and then what its Super throws.
    pub const RISE: u8 = 35;
    pub const FLY: u8 = 36;
    pub const SURGE: u8 = 37;
    pub const DROP: u8 = 38;
    pub const HALO: u8 = 39;
    pub const MINE: u8 = 40;
    pub const RETURN: u8 = 41;
    pub const VORTEX: u8 = 42;
    pub const MISSILE: u8 = 43;
    pub const WALL: u8 = 44;
    pub const FIST: u8 = 45;
    /// Those of the giants: a blow, and all they have.
    pub const BLOW: u8 = 46;
    pub const WRATH: u8 = 47;
}

#[derive(Clone, Debug)]
pub struct Projectile {
    pub owner: u8,
    pub kind: u8,
    pub x: f32,
    pub y: f32,
    pub vx: f32,
    /// Only what is thrown from the air goes down.
    pub vy: f32,
    pub w: f32,
    pub h: f32,
    pub dmg: i32,
    pub life: u16,
    pub age: u16,
    /// Frames of warning before it can hit.
    pub delay: u16,
    /// Hits it still has, and frames until the next one.
    pub hits: u8,
    pub cool: u8,
    pub is_super: bool,
    /// An echo: the one of down + X, not the one of X. Only for its looks.
    pub second: bool,
}

impl Projectile {
    /// Flies across the screen (it can be cancelled out by another one).
    pub fn travels(&self) -> bool {
        !matches!(
            self.kind,
            shot::SUN_PILLAR | shot::GRAVITY_WELL | shot::LAVA_PILLAR | shot::RAIN | shot::RIFT
                | shot::ICE | shot::THUNDER | shot::MIRROR | shot::METEOR
                | shot::BLOT | shot::THORN | shot::DAWN | shot::RIPPLE | shot::FLOCK | shot::EMBER
                | shot::BREATH | shot::BEAM | shot::FANG
                | shot::RISE | shot::DROP | shot::HALO | shot::MINE | shot::VORTEX | shot::WALL | shot::FIST
                | shot::BLOW | shot::WRATH
        )
    }
}

#[derive(Clone, Debug)]
pub struct Spark {
    pub kind: u8, // 0 hit, 1 heavy, 2 block, 3 parry, 4 dust, 5 super, 6 counter
    pub x: f32,
    pub y: f32,
    pub life: u8,
    pub max_life: u8,
}

/// What the training dummy does.
pub mod dummy {
    pub const STAND: u8 = 0;
    pub const CROUCH: u8 = 1;
    pub const JUMP: u8 = 2;
    pub const GUARD: u8 = 3;
    pub const CPU: u8 = 4;
}

/// What the CPU remembers between frames, one per fighter.
#[derive(Clone, Copy, Debug, Default)]
pub struct Brain {
    pub last: u32,
    pub wait: u16,
    pub hold: u32,
    pub hold_timer: u16,
    pub guard_timer: u16,
    pub guard_low: bool,
    pub seen_attack: u32,
    pub seen_jump: u32,
    pub seen_punish: u32,
    pub seen_shot: u32,
    pub combo_serial: u32,
    pub jump_attack: bool,
}

#[derive(Clone, Debug)]
pub struct MatchWorld {
    pub mode: GameMode,
    pub stage: StageKind,
    pub difficulty: u8, // 0 easy, 1 normal, 2 hard
    /// 0 to 8: difficulty plus how far the arcade ladder or survival run is.
    pub cpu_level: u8,
    /// Tests only: a CPU level for each side.
    pub level_override: Option<[u8; 2]>,
    pub dummy: u8,
    /// Story: the second fighter is a boss, tougher and always ready to awaken.
    pub boss: bool,
    pub fighters: [Fighter; 2],
    pub giants: [Giant; 2],
    /// Frames of the duel of the giants, 0 when there is none, and who is winning it: 100 is the first one.
    pub duel: u16,
    pub duel_push: i32,
    pub projectiles: Vec<Projectile>,
    pub sparks: Vec<Spark>,
    pub phase: MatchPhase,
    pub phase_timer: u16,
    pub round: u8,
    pub timer: u32,
    pub frame: u32,
    pub hitstop: u8,
    pub slowmo: u8,
    pub shake: u8,
    pub super_freeze: u8,
    pub super_owner: u8,
    pub first_hit: bool,
    pub banner: String,
    pub winner: i8, // -1 none, 0 p1, 1 p2
    pub score: u32,
    pub rng: u32,
    pub brains: [Brain; 2],
    pub events: Vec<&'static str>,
}
