// ============================================================================
// Forged fighters: one made with the parts of three others.
//   - the body (`Fighter::kind`): health, legs, the ordinary blows and how each
//     form throws them (`touches`), and the throw.
//   - the head: the Super, the Ultra, the Super of the inverse form and of the
//     fusions, and what each form gives (`awakened_as`, `perk_of`, `gift_of`).
//   - the core: X, down + X, the power in the air, the two moves of the
//     inverse form, the echoes of the fusions, the shots and the giant.
// Whoever is of one piece has the same fighter in the three, and nothing here
// changes it. `part` says which one a move belongs to: ask it, and not `kind`,
// for anything that a move needs. The client has the same split in
// `src/game/mix.ts`, and `npm run verify` compares them.
// ============================================================================

use crate::fusion::gift_of;
use crate::inverse::Perk;
use crate::types::*;

/// What the awakening of these does to one of their own powers. In a forged
/// fighter it goes with the core, and the head brings `gift_of` instead.
pub fn gift_is_a_move(kind: FighterKind) -> bool {
    matches!(
        kind,
        FighterKind::Vesper | FighterKind::Solis | FighterKind::Rumbo | FighterKind::Niva | FighterKind::Tambo | FighterKind::Oriel | FighterKind::Mirela
    )
}

/// Percent that each part adds to what a forged fighter hits, in tenths: as head,
/// as body and as core. Measured with `forged_balance` in `tests.rs`, so that no
/// mix is much better than a fighter of one piece, or much worse.
const WEIGHT: [[i32; 3]; FighterKind::COUNT] = [
    [31, -53, 101], // kairo
    [20, -39, -12], // bram
    [-14, 25, -69], // vesper
    [-16, -9, 32], // cora
    [15, 86, -82], // solis
    [-21, 33, -3], // umbra
    [-6, 147, -144], // rumbo
    [53, -139, 44], // niva
    [-32, 55, -9], // tambo
    [-12, 8, 29], // oriel
    [-32, 1, -33], // nadir
    [8, -43, 58], // zarek
    [22, 19, -40], // mirela
    [3, -54, 1], // boldo
    [-4, -45, 28], // alba
    [-5, 11, 53], // reves
    [13, 45, -48], // bruma
    [-26, -48, 95], // ascua
];

/// The blow of a combo of a forged fighter that always knocks down, unless it is of a Super.
pub const COMBO_END: u16 = 8;

impl Fighter {
    pub fn is_mixed(&self) -> bool {
        self.head != self.kind || self.core != self.kind
    }

    /// The fighter that a move comes from.
    pub fn part(&self, action: Action) -> FighterKind {
        match action {
            Action::Special | Action::Skill | Action::AirPower | Action::Feral | Action::FeralSkill => self.core,
            Action::Super | Action::Ultra | Action::FeralSuper | Action::Fused => self.head,
            _ => self.kind,
        }
    }

    /// What the head gives to an awakening when its own gift was one of its powers.
    pub fn lent_gift(&self) -> Option<Perk> {
        (self.head != self.core && gift_is_a_move(self.head)).then(|| gift_of(self.head))
    }

    /// Percent of the usual damage.
    pub fn mixed_dmg(&self, dmg: i32) -> i32 {
        if !self.is_mixed() {
            return dmg;
        }
        let tenths = 1000 + WEIGHT[self.head as usize][0] + WEIGHT[self.kind as usize][1] + WEIGHT[self.core as usize][2];
        (dmg * tenths + 500) / 1000
    }

    /// `zarek_kairo_solis`: head, body and core. One of one piece has its name only.
    pub fn id(&self) -> String {
        if self.is_mixed() {
            format!("{}_{}_{}", self.head.id_str(), self.kind.id_str(), self.core.id_str())
        } else {
            self.kind.id_str().to_string()
        }
    }
}

impl MatchWorld {
    /// Changes the head and the core of a fighter. Call it before the first frame.
    pub fn forge(&mut self, idx: usize, head: FighterKind, core: FighterKind) {
        let f = &mut self.fighters[idx & 1];
        f.head = head;
        f.core = core;
    }
}
