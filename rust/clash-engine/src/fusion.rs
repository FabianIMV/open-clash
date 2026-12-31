// ============================================================================
// Fusions, and how each form throws its ordinary blows.
//
// With the gauge full again, the button of the other side does not swap one
// form for the other: it fuses them. The form it was in commands (its body, its
// X, its down + X and its perk) and the other one gives something of its own:
//   - an echo: a second power that comes out of its X, another out of its
//     down + X, and the first one again out of its power in the air;
//   - a perk;
//   - its way to throw the light blows. The heavy ones stay with who commands.
// Both together have a Super that neither had, and the Ultra.
//
// The styles are a few, with the same numbers for everybody. The client draws
// each one with the art of the fusion (`sprites/fusion/`), and has the same
// list in `FUSIONS` of `fusions.ts`: change both, `npm run verify` compares them.
// ============================================================================

use crate::inverse::Perk;
use crate::moves::{hit_at, total, Hit, Level, BLOW};
use crate::types::*;
use crate::ultra::LAST_FALL;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Form {
    Usual,
    Awake,
    Inverse,
    /// Inverse, and then awakened: the beast commands.
    InverseFirst,
    /// Awakened, and then inverse: the light commands.
    AwakeFirst,
}

/// What the form that joins adds to a power.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Echo {
    /// Something rises where the rival stands.
    Rise,
    /// The same, at both sides of whoever does it.
    Twin,
    /// How many shots fly ahead, opening up.
    Fly(u16),
    /// A tall wave that runs along the floor.
    Surge,
    /// How many things fall around the rival.
    Drop(u16),
    /// It turns around its owner for a while, and hurts whoever is close.
    Halo,
    /// It waits on the floor until somebody steps on it.
    Mine,
    /// It goes out and comes back.
    Return,
}

/// The Super of a fusion. All of them reach everywhere.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum FusedSuper {
    /// Goes up out of sight and falls on the rival this many times.
    Comet(u16),
    /// Everything turns around it: it pulls the rival in, this many blows.
    Maelstrom(u8),
    /// How many shots come from behind it, and look for the rival.
    Barrage(u16),
    /// Two walls that close on the rival, and burst.
    Pincer,
    /// What it has become stands behind it, huge, and strikes this many times.
    Avatar(u16),
}

/// How the ordinary blows of a form are. The usual form has none of these.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
#[repr(u8)]
pub enum Touch {
    /// They go on past the hand.
    Edge = 1,
    /// Every one lands twice.
    Double = 2,
    /// They shake the floor, also behind.
    Quake = 3,
    /// They lift the rival.
    Rising = 4,
    /// They come out sooner.
    Swift = 5,
    /// The heavy ones bring the rival closer.
    Hook = 6,
    /// Slow and hard. The heavy ones have to be blocked standing.
    Breaker = 7,
}

pub struct Fusion {
    /// The echoes of X and down + X.
    pub echoes: [Echo; 2],
    pub best: FusedSuper,
}

/// The two fusions of each fighter: with the inverse form in command, and with the awakening.
pub fn fusions(kind: FighterKind) -> [Fusion; 2] {
    use Echo::*;
    use FusedSuper::*;
    let two = |a: [Echo; 2], sa: FusedSuper, b: [Echo; 2], sb: FusedSuper| [Fusion { echoes: a, best: sa }, Fusion { echoes: b, best: sb }];
    match kind {
        FighterKind::Kairo => two([Rise, Surge], Maelstrom(6), [Fly(3), Drop(3)], Comet(4)),
        FighterKind::Bram => two([Twin, Mine], Pincer, [Surge, Fly(2)], Avatar(4)),
        FighterKind::Vesper => two([Halo, Twin], Barrage(7), [Return, Mine], Comet(5)),
        FighterKind::Cora => two([Surge, Twin], Maelstrom(5), [Fly(3), Halo], Pincer),
        FighterKind::Solis => two([Halo, Rise], Avatar(4), [Return, Drop(3)], Barrage(6)),
        FighterKind::Umbra => two([Fly(2), Mine], Avatar(5), [Surge, Halo], Maelstrom(6)),
        FighterKind::Rumbo => two([Twin, Fly(3)], Comet(5), [Mine, Twin], Barrage(6)),
        FighterKind::Niva => two([Drop(3), Twin], Pincer, [Halo, Surge], Comet(4)),
        FighterKind::Tambo => two([Rise, Surge], Avatar(4), [Twin, Drop(2)], Maelstrom(6)),
        FighterKind::Oriel => two([Return, Twin], Barrage(7), [Fly(2), Mine], Pincer),
        FighterKind::Nadir => two([Surge, Drop(3)], Comet(4), [Rise, Halo], Avatar(5)),
        FighterKind::Zarek => two([Fly(2), Surge], Barrage(6), [Twin, Rise], Comet(5)),
        FighterKind::Mirela => two([Rise, Mine], Maelstrom(6), [Return, Drop(3)], Avatar(4)),
        FighterKind::Boldo => two([Mine, Twin], Avatar(4), [Halo, Surge], Pincer),
        FighterKind::Alba => two([Twin, Drop(3)], Comet(5), [Return, Surge], Barrage(7)),
        FighterKind::Reves => two([Return, Rise], Pincer, [Twin, Halo], Maelstrom(5)),
        FighterKind::Bruma => two([Surge, Mine], Maelstrom(5), [Halo, Fly(3)], Avatar(5)),
        FighterKind::Ascua => two([Twin, Surge], Avatar(5), [Drop(3), Mine], Barrage(6)),
    }
}

/// What the awakening gives to the fusion that the inverse form commands: what
/// it did for the fighter, in the words of the other side.
pub fn gift_of(kind: FighterKind) -> Perk {
    match kind {
        FighterKind::Kairo | FighterKind::Rumbo => Perk::Wings,
        FighterKind::Bram | FighterKind::Solis | FighterKind::Ascua => Perk::Burn,
        FighterKind::Vesper | FighterKind::Tambo => Perk::Rage,
        FighterKind::Cora | FighterKind::Niva => Perk::Reach,
        FighterKind::Umbra => Perk::Drain,
        FighterKind::Oriel | FighterKind::Boldo | FighterKind::Bruma => Perk::Hide,
        FighterKind::Nadir => Perk::Thick,
        FighterKind::Zarek | FighterKind::Reves => Perk::Hunt,
        FighterKind::Mirela => Perk::Venom,
        FighterKind::Alba => Perk::Regen,
    }
}

/// How each fighter hits when awakened, and in its inverse form.
pub fn touches(kind: FighterKind) -> [Touch; 2] {
    use Touch::*;
    match kind {
        FighterKind::Kairo => [Swift, Hook],
        FighterKind::Bram => [Breaker, Quake],
        FighterKind::Vesper => [Double, Swift],
        FighterKind::Cora => [Edge, Hook],
        FighterKind::Solis => [Edge, Breaker],
        FighterKind::Umbra => [Double, Hook],
        FighterKind::Rumbo => [Rising, Quake],
        FighterKind::Niva => [Swift, Edge],
        FighterKind::Tambo => [Quake, Breaker],
        FighterKind::Oriel => [Double, Edge],
        FighterKind::Nadir => [Quake, Rising],
        FighterKind::Zarek => [Rising, Double],
        FighterKind::Mirela => [Hook, Edge],
        FighterKind::Boldo => [Quake, Hook],
        FighterKind::Alba => [Edge, Swift],
        FighterKind::Reves => [Hook, Double],
        FighterKind::Bruma => [Edge, Rising],
        FighterKind::Ascua => [Breaker, Edge],
    }
}

const fn is_light(action: Action) -> bool {
    matches!(action, Action::Light | Action::Low | Action::AirLight)
}

const fn is_heavy(action: Action) -> bool {
    matches!(action, Action::Heavy | Action::Sweep | Action::AirHeavy)
}

impl Touch {
    /// Frames that it adds to a blow.
    fn extra(self, action: Action) -> i32 {
        match (self, action) {
            (_, Action::AirLight | Action::AirHeavy) => 0,
            (Touch::Double, Action::Light | Action::Low) => 2,
            (Touch::Double, _) => 4,
            (Touch::Swift, Action::Light | Action::Low) => -1,
            (Touch::Swift, _) => -3,
            (Touch::Breaker, Action::Heavy | Action::Sweep) => 3,
            _ => 0,
        }
    }

    /// Frames later that it lands.
    fn late(self, action: Action) -> i32 {
        match (self, action) {
            (Touch::Swift, Action::Heavy | Action::Sweep | Action::AirHeavy) => -2,
            (Touch::Swift, _) => -1,
            (Touch::Breaker, Action::Heavy | Action::Sweep) => 3,
            _ => 0,
        }
    }

    /// The blow it has out on a frame of an ordinary move.
    fn hit(self, kind: FighterKind, action: Action, af: u16) -> Option<Hit> {
        let base = af as i32 - self.late(action);
        let mut hit = match hit_at(kind, action, base.max(0) as u16) {
            Some(h) => h,
            None if self == Touch::Double => return self.second(kind, action, af),
            None => return None,
        };
        let heavy = is_heavy(action);
        match self {
            Touch::Edge => {
                hit.reach *= 1.2;
                hit.top += 8.0;
            }
            Touch::Double => hit.dmg = hit.dmg * 66 / 100,
            Touch::Quake => {
                hit.back = hit.reach * if heavy { 0.94 } else { 0.7 };
                hit.bottom = hit.bottom.min(0.0);
                hit.dmg = hit.dmg * 97 / 100;
            }
            Touch::Rising => {
                if heavy {
                    hit.launch = true;
                    hit.knock_y = -7.6;
                    hit.knock_x *= 0.6;
                    hit.dmg = hit.dmg * 90 / 100;
                } else {
                    hit.stun += 2;
                    hit.top += 14.0;
                }
            }
            Touch::Swift => hit.dmg = hit.dmg * 94 / 100,
            Touch::Hook => {
                hit.reach *= 1.1;
                // Pulled in and for less time: enough to cancel, not to start again
                if heavy && !hit.launch {
                    hit.knock_x *= -0.4;
                    hit.stun -= 6;
                }
            }
            Touch::Breaker => {
                if heavy {
                    hit.dmg = hit.dmg * 116 / 100;
                    hit.guard += 4;
                    if action == Action::Heavy {
                        hit.level = Level::Over;
                    }
                } else {
                    hit.dmg = hit.dmg * 106 / 100;
                    hit.guard += 3;
                }
            }
        }
        Some(hit)
    }

    /// The second blow of a double one, right after the first. In the air there
    /// is no time for it: both are the same one.
    fn second(self, kind: FighterKind, action: Action, af: u16) -> Option<Hit> {
        if matches!(action, Action::AirLight | Action::AirHeavy) {
            return None;
        }
        // The last frame of the first one
        let last = (0..=total(kind, action)).rev().find(|&k| hit_at(kind, action, k).is_some())?;
        if !(last + 2..=last + 5).contains(&af) {
            return None;
        }
        let mut hit = hit_at(kind, action, last)?;
        hit.bit = 2;
        hit.dmg = hit.dmg * 46 / 100;
        hit.reach += 10.0;
        Some(hit)
    }
}

/// Percent that each fusion hits: what makes all of them worth it.
/// Measured with `fusions_side` in `tests.rs`.
fn weight_of(kind: FighterKind) -> [i32; 2] {
    match kind {
        FighterKind::Kairo => [111, 98],
        FighterKind::Bram => [98, 103],
        FighterKind::Vesper => [97, 110],
        FighterKind::Cora => [105, 113],
        FighterKind::Solis => [100, 100],
        FighterKind::Umbra => [107, 107],
        FighterKind::Rumbo => [100, 114],
        FighterKind::Niva => [97, 95],
        FighterKind::Tambo => [108, 107],
        FighterKind::Oriel => [110, 114],
        FighterKind::Nadir => [95, 96],
        FighterKind::Zarek => [105, 107],
        FighterKind::Mirela => [107, 114],
        FighterKind::Boldo => [102, 102],
        FighterKind::Alba => [107, 103],
        FighterKind::Reves => [114, 114],
        FighterKind::Bruma => [102, 114],
        FighterKind::Ascua => [110, 101],
    }
}

/// Percent of a blow that gets to a fusion.
const FUSED_SKIN: i32 = 94;
/// Frames that a fusion lasts more than the phase it is at.
pub const FUSED_TIME: u16 = 180;

/// Damage of an echo, all of its pieces together.
const ECHO_DMG: i32 = 80;
const MINE_LIFE: u16 = 190;
const HALO_LIFE: u16 = 52;

/// Frame of the first blow of the Super.
const FIRST: u16 = 14;
/// Comet: frames between two falls. As in the client (`COMET` of `fusions.ts`).
const FALL_GAP: u16 = 18;
const SHOT_GAP: u16 = 5;
const FIST_GAP: u16 = 12;
const FIST_WARN: u16 = 13;
const WALL_FROM: f32 = 250.0;
const WALL_STEPS: u16 = 30;

pub fn fused_total(best: FusedSuper) -> u16 {
    match best {
        FusedSuper::Comet(n) => FIRST + n * FALL_GAP + 16,
        FusedSuper::Maelstrom(n) => FIRST + n as u16 * 10 + 26,
        FusedSuper::Barrage(n) => FIRST + n * SHOT_GAP + 26,
        FusedSuper::Pincer => FIRST + WALL_STEPS + 26,
        FusedSuper::Avatar(n) => FIRST + n * FIST_GAP + 20,
    }
}

impl Fighter {
    pub fn form(&self) -> Form {
        match (self.power > 0, self.inverse, self.fused) {
            (false, _, _) => Form::Usual,
            (_, false, false) => Form::Awake,
            (_, true, false) => Form::Inverse,
            (_, true, true) => Form::InverseFirst,
            (_, false, true) => Form::AwakeFirst,
        }
    }

    pub fn is_fused(&self) -> bool {
        self.power > 0 && self.fused
    }

    pub fn fusion(&self) -> Option<Fusion> {
        let way = |kind: FighterKind| {
            let [a, b] = fusions(kind);
            if self.inverse { a } else { b }
        };
        self.is_fused().then(|| Fusion { best: way(self.head).best, ..way(self.core) })
    }

    /// How an ordinary blow is right now. In a fusion, the light ones are of the form that joined.
    pub fn touch(&self, action: Action) -> Option<Touch> {
        if !is_light(action) && !is_heavy(action) {
            return None;
        }
        let [awake, inverse] = touches(self.kind);
        Some(match self.form() {
            Form::Usual => return None,
            Form::Awake => awake,
            Form::Inverse => inverse,
            Form::InverseFirst => if is_light(action) { awake } else { inverse },
            Form::AwakeFirst => if is_light(action) { inverse } else { awake },
        })
    }

    /// Length of a move in the form it is in.
    pub fn length(&self, action: Action) -> u16 {
        if action == Action::Fused {
            return self.fusion().map_or(0, |f| fused_total(f.best));
        }
        let more = self.touch(action).map_or(0, |t| t.extra(action));
        (total(self.part(action), action) as i32 + more) as u16
    }

    /// What it would hit on a frame of the move it is doing.
    pub fn hit_on(&self, af: u16) -> Option<Hit> {
        if self.action == Action::Fused {
            return match self.fusion()?.best {
                FusedSuper::Comet(n) => comet_hit(n, af),
                _ => None,
            };
        }
        match self.touch(self.action) {
            Some(t) => t.hit(self.part(self.action), self.action, af),
            None => hit_at(self.part(self.action), self.action, af),
        }
    }

    /// Last frame its move can still hit: after it, it is open to a punish.
    pub fn last_active(&self) -> u16 {
        (0..=self.length(self.action)).rev().find(|&af| self.hit_on(af).is_some()).unwrap_or(14)
    }

    pub fn fused_dmg(&self) -> i32 {
        if !self.is_fused() {
            return 100;
        }
        [self.head, self.kind, self.core].map(|k| weight_of(k)[!self.inverse as usize]).iter().sum::<i32>() / 3
    }

    pub fn fused_skin(&self) -> i32 {
        if self.is_fused() { FUSED_SKIN } else { 100 }
    }

    /// High above, between two falls: nothing touches it.
    pub fn is_away(&self) -> bool {
        let Some(Fusion { best: FusedSuper::Comet(n), .. }) = self.fusion() else {
            return false;
        };
        let af = self.action_frame;
        self.action == Action::Fused && af >= 6 && af < FIRST + n * FALL_GAP - 10 && !(af >= FIRST && (af - FIRST) % FALL_GAP < 7)
    }
}

/// All of a Super, before the awakening and what a combo takes from it: the more
/// blows, the more that is. With these numbers all of them end up alike.
fn super_dmg(best: FusedSuper) -> i32 {
    match best {
        FusedSuper::Comet(n) | FusedSuper::Avatar(n) => if n < 5 { 425 } else { 462 },
        FusedSuper::Maelstrom(n) => if n < 6 { 500 } else { 530 },
        FusedSuper::Barrage(n) => if n < 7 { 465 } else { 480 },
        FusedSuper::Pincer => 475,
    }
}

fn comet_hit(n: u16, af: u16) -> Option<Hit> {
    let i = (af.checked_sub(FIRST)? / FALL_GAP).min(n - 1);
    let from = FIRST + i * FALL_GAP;
    if af > from + 5 {
        return None;
    }
    let last = i == n - 1;
    let share = super_dmg(FusedSuper::Comet(n)) / (n as i32 + 1);
    Some(Hit {
        from,
        to: from + 5,
        bit: 1 << i,
        dmg: if last { share * 2 } else { share },
        reach: if last { 110.0 } else { 78.0 },
        back: if last { 110.0 } else { 78.0 },
        top: 130.0,
        bottom: -10.0,
        knock_x: if last { 9.0 } else { 0.6 },
        knock_y: if last { -9.2 } else { 0.0 },
        stun: 28,
        // Whoever blocks the first one stays in guard until the next
        guard: FALL_GAP + 5,
        launch: last,
        is_super: true,
        ..BLOW
    })
}

/// The number the client knows the Super of a fusion by: they go on after those of `style_of`.
pub fn fused_style(f: &Fighter) -> u8 {
    if f.action != Action::Fused {
        return 0;
    }
    match f.fusion().map(|x| x.best) {
        Some(FusedSuper::Comet(_)) => 15,
        Some(FusedSuper::Maelstrom(_)) => 16,
        Some(FusedSuper::Barrage(_)) => 17,
        Some(FusedSuper::Pincer) => 18,
        Some(FusedSuper::Avatar(_)) => 19,
        None => 0,
    }
}

fn is_echo(kind: u8) -> bool {
    (shot::RISE..=shot::RETURN).contains(&kind)
}

impl Projectile {
    pub fn is_giant(&self) -> bool {
        matches!(self.kind, shot::BLOW | shot::WRATH)
    }

    /// It came out of another power, or of a giant: it does not count as one.
    pub fn is_echo(&self) -> bool {
        is_echo(self.kind) || self.is_giant()
    }
}

impl MatchWorld {
    /// Called on every frame of a power. Each one has its echo a bit after its middle.
    pub(crate) fn echo_of(&mut self, idx: usize, af: u16) {
        let f = &self.fighters[idx];
        let Some(fusion) = f.fusion() else {
            return;
        };
        let (at, second) = match f.action {
            Action::Special | Action::Feral => (f.action_total * 5 / 9, false),
            Action::Skill | Action::FeralSkill => (f.action_total * 5 / 9, true),
            Action::AirPower => (13, false),
            _ => return,
        };
        // One echo at a time
        if af != at || self.projectiles.iter().any(|p| p.owner as usize == idx && is_echo(p.kind)) {
            return;
        }
        self.cast_echo(idx, fusion.echoes[second as usize], second);
    }

    fn cast_echo(&mut self, idx: usize, echo: Echo, second: bool) {
        let f = &self.fighters[idx];
        let (x, y, face) = (f.x, f.y, f.facing as f32);
        let to = self.fighters[1 - idx].x.clamp(ARENA_LEFT, ARENA_RIGHT);
        let from = self.projectiles.len();
        let fly = |x: f32, y: f32, vx: f32, vy: f32, w: f32, h: f32, dmg: i32, life: u16, kind: u8| Projectile {
            owner: idx as u8,
            kind,
            x,
            y,
            vx,
            vy,
            w,
            h,
            dmg,
            life,
            age: 0,
            // Even against a wall, it is seen before it hits
            delay: 4,
            hits: 1,
            cool: 0,
            is_super: false,
            second,
        };
        match echo {
            Echo::Rise => self.spawn_ground_shot(idx, shot::RISE, to, 46.0, 116.0, ECHO_DMG, 14),
            Echo::Twin => {
                for side in [-1.0, 1.0] {
                    let at = x + side * 62.0;
                    if (ARENA_LEFT - 20.0..=ARENA_RIGHT + 20.0).contains(&at) {
                        self.spawn_ground_shot(idx, shot::RISE, at, 48.0, 104.0, ECHO_DMG, 6);
                    }
                }
            }
            Echo::Fly(n) => {
                for k in 0..n {
                    let turn = k as f32 - (n - 1) as f32 * 0.5;
                    self.projectiles.push(fly(x + face * (30.0 - turn.abs() * 8.0), y - 50.0 + turn * 12.0, face * 9.2, turn * 0.7, 28.0, 20.0, ECHO_DMG * 11 / 10 / n as i32, 58, shot::FLY));
                }
            }
            Echo::Surge => self.projectiles.push(fly(x + face * 40.0, GROUND_Y - 38.0, face * 6.0, 0.0, 38.0, 76.0, ECHO_DMG, 74, shot::SURGE)),
            Echo::Drop(n) => {
                for k in 0..n {
                    let at = to + (k as f32 - (n - 1) as f32 * 0.5) * 54.0;
                    if (ARENA_LEFT - 20.0..=ARENA_RIGHT + 20.0).contains(&at) {
                        self.spawn_ground_shot(idx, shot::DROP, at, 42.0, 96.0, ECHO_DMG * 9 / 10, 13 + 6 * k);
                    }
                }
            }
            Echo::Halo => {
                self.spawn_ground_shot(idx, shot::HALO, x, 128.0, 108.0, ECHO_DMG / 2, 3);
                if let Some(p) = self.projectiles.last_mut() {
                    p.y = y - 44.0;
                    p.hits = 2;
                    p.life = HALO_LIFE;
                }
            }
            Echo::Mine => {
                let at = (x + face * 78.0).clamp(ARENA_LEFT, ARENA_RIGHT);
                self.spawn_ground_shot(idx, shot::MINE, at, 48.0, 26.0, ECHO_DMG, 16);
                if let Some(p) = self.projectiles.last_mut() {
                    p.life = MINE_LIFE;
                }
            }
            Echo::Return => {
                let mut p = fly(x + face * 32.0, y - 46.0, face * 12.0, 0.0, 34.0, 26.0, ECHO_DMG * 6 / 10, 120, shot::RETURN);
                p.hits = 2;
                self.projectiles.push(p);
            }
        }
        for p in &mut self.projectiles[from..] {
            p.second = second;
        }
        self.emit("projectile");
    }

    pub(crate) fn start_fused(&mut self, idx: usize) {
        let f = &mut self.fighters[idx];
        let len = f.length(Action::Fused);
        f.set_action(Action::Fused, len);
        f.meter = 0;
        f.buf = [0; BUTTONS];
        f.vx = 0.0;
        f.invuln = 24;
        let (x, y) = (f.x, f.y - 42.0);
        self.super_freeze = 38;
        self.super_owner = idx as u8;
        self.shake = 14;
        self.spark(5, x, y, 24);
        self.emit("super_flash");
    }

    pub(crate) fn advance_fused(&mut self, idx: usize, af: u16) {
        let Some(Fusion { best, .. }) = self.fighters[idx].fusion() else {
            return;
        };
        let rival_x = self.fighters[1 - idx].x;
        let away = self.fighters[idx].is_away();
        let f = &mut self.fighters[idx];
        let side = if rival_x >= f.x { 1.0f32 } else { -1.0 };
        let (x, y, face) = (f.x, f.y, f.facing as f32);
        if away {
            f.invuln = f.invuln.max(2);
        }
        match best {
            FusedSuper::Comet(n) => {
                if af == 6 {
                    self.emit("whoosh_heavy");
                } else if af >= FIRST && af < FIRST + n * FALL_GAP && (af - FIRST) % FALL_GAP == 0 {
                    self.shake = self.shake.max(10);
                    let x = self.fighters[idx].x;
                    for s in [-1.0, 1.0] {
                        self.spark(4, x + s * 30.0, GROUND_Y - 4.0, 16);
                    }
                    self.emit("thud");
                } else if af + 5 >= FIRST && (af + 5 - FIRST) % FALL_GAP == 0 && (af + 5 - FIRST) / FALL_GAP < n {
                    // Falls in front of the rival the first time, to give time to block, and then on each side
                    let k = (af + 5 - FIRST) / FALL_GAP;
                    let turn = if k % 2 == 0 { -1.0 } else { 1.0 };
                    let mut to = rival_x + side * turn * 40.0;
                    if !(ARENA_LEFT..=ARENA_RIGHT).contains(&to) {
                        to = rival_x * 2.0 - to;
                    }
                    let f = &mut self.fighters[idx];
                    f.x = to;
                    f.facing = if rival_x >= to { 1 } else { -1 };
                    f.vx = 0.0;
                    self.emit("whoosh_heavy");
                }
            }
            FusedSuper::Maelstrom(n) => {
                if af == FIRST {
                    self.spawn_ground_shot(idx, shot::VORTEX, x, 330.0, 170.0, super_dmg(best) / (n as i32 + 1), 6);
                    if let Some(p) = self.projectiles.last_mut() {
                        p.hits = n;
                        p.life = 6 + n as u16 * 10 + 8;
                    }
                    self.shake = 10;
                    self.emit("warp");
                }
            }
            FusedSuper::Barrage(n) => {
                if af >= FIRST && (af - FIRST) % SHOT_GAP == 0 && (af - FIRST) / SHOT_GAP < n {
                    let k = (af - FIRST) / SHOT_GAP;
                    let last = k == n - 1;
                    let share = super_dmg(best) / (n as i32 + 1);
                    let size = if last { LAST_FALL } else { 38.0 };
                    self.projectiles.push(Projectile {
                        owner: idx as u8,
                        kind: shot::MISSILE,
                        x: (x - face * (46.0 + (k % 3) as f32 * 18.0)).clamp(ARENA_LEFT - 40.0, ARENA_RIGHT + 40.0),
                        y: y - 66.0 - (k % 4) as f32 * 26.0,
                        vx: face * 7.0,
                        vy: -2.4 + (k % 2) as f32 * 1.2,
                        w: size,
                        h: size * 0.8,
                        dmg: if last { share * 2 } else { share },
                        life: 110,
                        age: 0,
                        delay: 0,
                        hits: 1,
                        cool: 0,
                        is_super: true,
                        second: false,
                    });
                    self.emit("projectile");
                }
            }
            FusedSuper::Pincer => {
                if af == FIRST {
                    for s in [-1.0f32, 1.0] {
                        self.spawn_ground_shot(idx, shot::WALL, rival_x + s * WALL_FROM, 56.0, 190.0, super_dmg(best) / 8, 4);
                        if let Some(p) = self.projectiles.last_mut() {
                            p.vx = -s;
                            p.hits = 2;
                            p.life = WALL_STEPS + 12;
                        }
                    }
                    self.shake = 10;
                    self.emit("drill");
                }
                if af == FIRST + WALL_STEPS - 8 {
                    let to = rival_x.clamp(ARENA_LEFT, ARENA_RIGHT);
                    self.spawn_ground_shot(idx, shot::FIST, to, LAST_FALL + 40.0, 180.0, super_dmg(best) / 2, 16);
                }
            }
            FusedSuper::Avatar(n) => {
                if af >= FIRST && (af - FIRST) % FIST_GAP == 0 && (af - FIRST) / FIST_GAP < n {
                    let last = (af - FIRST) / FIST_GAP == n - 1;
                    let share = super_dmg(best) / (n as i32 + 1);
                    let to = rival_x.clamp(ARENA_LEFT, ARENA_RIGHT);
                    let (w, dmg) = if last { (LAST_FALL + 50.0, share * 2) } else { (74.0, share) };
                    self.spawn_ground_shot(idx, shot::FIST, to, w, 180.0, dmg, FIST_WARN);
                    self.shake = 7;
                }
            }
        }
    }

    /// What the shots of a fusion do on their own.
    pub(crate) fn step_fused_shots(&mut self) {
        for k in 0..self.projectiles.len() {
            let p = &self.projectiles[k];
            let own = p.owner as usize;
            let (me, foe) = (&self.fighters[own], &self.fighters[1 - own]);
            let (mx, my, hurt, casts) = (me.x, me.y, me.reeling(), me.action == Action::Fused);
            let (gx, gy, free) = (foe.x, foe.y - 44.0, foe.hittable() && foe.on_ground());
            let p = &mut self.projectiles[k];
            match p.kind {
                shot::HALO => {
                    p.x = mx;
                    p.y = my - 44.0;
                    if hurt {
                        p.life = p.life.min(1);
                    }
                }
                shot::VORTEX => {
                    p.x = mx;
                    if !casts {
                        p.life = p.life.min(1);
                    }
                    let dx = mx - gx;
                    if free && dx.abs() > 58.0 {
                        let v = &mut self.fighters[1 - own];
                        v.x = (v.x + dx.signum() * (dx.abs() * 0.12).clamp(3.0, 26.0)).clamp(ARENA_LEFT, ARENA_RIGHT);
                    }
                }
                shot::MISSILE if p.age > 7 => {
                    // It turns until it finds the rival
                    let (dx, dy) = (gx - p.x, gy - p.y);
                    let d = (dx * dx + dy * dy).sqrt().max(1.0);
                    p.vx += (dx / d * 13.0 - p.vx) * 0.3;
                    p.vy += (dy / d * 13.0 - p.vy) * 0.3;
                }
                shot::WALL => {
                    // Each one keeps to its side, closer and closer
                    let k = 1.0 - (p.age as f32 / WALL_STEPS as f32).min(1.0);
                    p.x = gx - p.vx * (24.0 + (WALL_FROM - 24.0) * k);
                }
                _ => {}
            }
        }
    }
}
