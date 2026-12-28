// ============================================================================
// 60 Hz deterministic fighting simulation, combat hitboxes, cancels & CPU AI.
// ============================================================================

use crate::types::*;

impl MatchWorld {
    pub fn new(
        p1: FighterKind,
        p2: FighterKind,
        stage: StageKind,
        mode: GameMode,
        difficulty: u8,
    ) -> Self {
        let mut w = Self {
            mode,
            stage,
            difficulty: difficulty.min(2),
            fighters: [
                Fighter::new(p1, 220.0, 1),
                Fighter::new(p2, 560.0, -1),
            ],
            projectiles: Vec::with_capacity(8),
            sparks: Vec::with_capacity(24),
            phase: if mode == GameMode::Training {
                MatchPhase::Fight
            } else {
                MatchPhase::Intro
            },
            phase_timer: if mode == GameMode::Training { 0 } else { 96 },
            round: 1,
            timer: ROUND_TIME_FRAMES,
            frame: 0,
            hitstop: 0,
            shake: 0,
            super_freeze: 0,
            super_owner: 0,
            banner: if mode == GameMode::Training {
                String::new()
            } else {
                "ROUND 1".to_string()
            },
            winner: -1,
            score: 0,
            rng: 0xC1A5_7001 ^ ((p1 as u32) << 8) ^ ((p2 as u32) << 4) ^ (stage as u32),
            ai_plan: 0,
            ai_timer: 20,
            events: Vec::with_capacity(16),
        };
        if mode == GameMode::Training {
            w.fighters[0].meter = 100;
        }
        w
    }

    fn next_rand(&mut self) -> u32 {
        let mut x = self.rng;
        x ^= x << 13;
        x ^= x >> 17;
        x ^= x << 5;
        self.rng = x;
        x
    }

    fn emit(&mut self, sfx: &'static str) {
        if self.events.len() < 16 {
            self.events.push(sfx);
        }
    }

    fn reset_round(&mut self) {
        let keep_w0 = self.fighters[0].wins;
        let keep_w1 = self.fighters[1].wins;
        let keep_m0 = self.fighters[0].meter;
        let keep_m1 = self.fighters[1].meter;
        let k0 = self.fighters[0].kind;
        let k1 = self.fighters[1].kind;
        self.fighters[0] = Fighter::new(k0, 220.0, 1);
        self.fighters[1] = Fighter::new(k1, 560.0, -1);
        self.fighters[0].wins = keep_w0;
        self.fighters[1].wins = keep_w1;
        self.fighters[0].meter = keep_m0;
        self.fighters[1].meter = keep_m1;
        self.projectiles.clear();
        self.sparks.clear();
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

    pub fn step(&mut self, p1_input: u32, p2_input_opt: Option<u32>) {
        self.events.clear();
        self.frame = self.frame.wrapping_add(1);
        if self.shake > 0 {
            self.shake -= 1;
        }

        // Decay sparks even during hitstop/super-freeze
        for sp in &mut self.sparks {
            if sp.life > 0 {
                sp.life -= 1;
            }
        }
        self.sparks.retain(|s| s.life > 0);

        if self.super_freeze > 0 {
            self.super_freeze -= 1;
            return;
        }
        if self.hitstop > 0 {
            self.hitstop -= 1;
            return;
        }

        match self.phase {
            MatchPhase::Intro => {
                if self.phase_timer == 95 {
                    self.emit("round_bell");
                }
                if self.phase_timer == 36 {
                    self.banner = "FIGHT!".to_string();
                    self.emit("fight_start");
                }
                if self.phase_timer > 0 {
                    self.phase_timer -= 1;
                }
                if self.phase_timer == 0 {
                    self.phase = MatchPhase::Fight;
                    self.banner.clear();
                }
                return;
            }
            MatchPhase::RoundEnd => {
                self.step_physics_only();
                if self.phase_timer > 0 {
                    self.phase_timer -= 1;
                }
                if self.phase_timer == 0 {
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
                return;
            }
            MatchPhase::MatchEnd => {
                self.step_physics_only();
                return;
            }
            MatchPhase::Fight => {}
        }

        let p2_input = match p2_input_opt {
            Some(bits) => bits,
            None => {
                if self.mode == GameMode::Training {
                    0
                } else {
                    self.compute_ai_input()
                }
            }
        };

        // Update both fighters' controls & state machines
        self.step_fighter(0, p1_input);
        self.step_fighter(1, p2_input);

        // Auto-facing when grounded and idle/walking/crouching
        let dx = self.fighters[1].x - self.fighters[0].x;
        if dx.abs() > 4.0 {
            let f0 = if dx >= 0.0 { 1 } else { -1 };
            let f1 = -f0;
            if self.fighters[0].on_ground() && self.fighters[0].can_act() {
                self.fighters[0].facing = f0;
            }
            if self.fighters[1].on_ground() && self.fighters[1].can_act() {
                self.fighters[1].facing = f1;
            }
        }

        // Physics + pushbox separation
        self.step_physics_and_pushbox();

        // Combat: melee hitboxes & projectiles
        self.resolve_melee(0, 1, p2_input);
        self.resolve_melee(1, 0, p1_input);
        self.step_projectiles(p1_input, p2_input);

        // Training mode auto-heal + meter refill
        if self.mode == GameMode::Training {
            if self.fighters[1].combo_timer == 0 && self.fighters[1].stun == 0 && self.fighters[1].hp < self.fighters[1].max_hp {
                self.fighters[1].hp = (self.fighters[1].hp + 12).min(self.fighters[1].max_hp);
            }
            if self.fighters[0].meter < 100 && self.frame % 6 == 0 {
                self.fighters[0].meter += 1;
            }
            return;
        }

        // Countdown timer
        if self.timer > 0 {
            self.timer -= 1;
        }

        // Check KO or Timeout
        let ko0 = self.fighters[0].hp <= 0;
        let ko1 = self.fighters[1].hp <= 0;
        if ko0 || ko1 || self.timer == 0 {
            self.finish_round(ko0, ko1);
        }
    }

    fn finish_round(&mut self, ko0: bool, ko1: bool) {
        self.phase = MatchPhase::RoundEnd;
        self.phase_timer = 110;
        self.projectiles.clear();
        if ko0 && ko1 {
            self.banner = "DOUBLE K.O.!".to_string();
            self.fighters[0].action = Action::Defeat;
            self.fighters[1].action = Action::Defeat;
            self.emit("ko");
        } else if ko1 {
            self.fighters[0].wins += 1;
            self.fighters[0].action = Action::Victory;
            self.fighters[1].action = Action::Defeat;
            let perfect = self.fighters[0].hp == self.fighters[0].max_hp;
            self.banner = if perfect { "PERFECT K.O.!" } else { "K.O.!" }.to_string();
            self.score += 1000 + (self.fighters[0].hp as u32) + if perfect { 1500 } else { 0 };
            self.hitstop = 14;
            self.shake = 14;
            self.emit("ko");
        } else if ko0 {
            self.fighters[1].wins += 1;
            self.fighters[1].action = Action::Victory;
            self.fighters[0].action = Action::Defeat;
            self.banner = "K.O.!".to_string();
            self.hitstop = 14;
            self.shake = 14;
            self.emit("ko");
        } else {
            // Timeout
            let r0 = self.fighters[0].hp * 1000 / self.fighters[0].max_hp.max(1);
            let r1 = self.fighters[1].hp * 1000 / self.fighters[1].max_hp.max(1);
            if r0 > r1 {
                self.fighters[0].wins += 1;
                self.fighters[0].action = Action::Victory;
                self.fighters[1].action = Action::Defeat;
                self.banner = "TIME OVER — P1".to_string();
                self.score += 800;
            } else if r1 > r0 {
                self.fighters[1].wins += 1;
                self.fighters[1].action = Action::Victory;
                self.fighters[0].action = Action::Defeat;
                self.banner = "TIME OVER — CPU".to_string();
            } else {
                self.banner = "DRAW".to_string();
            }
            self.emit("round_bell");
        }
    }

    fn step_fighter(&mut self, idx: usize, input: u32) {
        let prev = self.fighters[idx].prev_input;
        let pressed = input & !prev;
        self.fighters[idx].prev_input = input;

        let spec = self.fighters[idx].kind.spec();
        {
            let f = &mut self.fighters[idx];
            if f.invuln > 0 {
                f.invuln -= 1;
            }
            if f.parry_window > 0 {
                f.parry_window -= 1;
            }
            if f.dash_cool > 0 {
                f.dash_cool -= 1;
            }
            if f.special_cool > 0 {
                f.special_cool -= 1;
            }
            if f.flash > 0 {
                f.flash -= 1;
            }
            if f.combo_timer > 0 {
                f.combo_timer -= 1;
                if f.combo_timer == 0 {
                    f.combo_hits = 0;
                }
            }
        }

        // Advance active action or stun
        let action = self.fighters[idx].action;
        if action == Action::Hitstun || action == Action::Knockdown {
            if self.fighters[idx].stun > 0 {
                self.fighters[idx].stun -= 1;
                self.fighters[idx].action_frame = self.fighters[idx].action_frame.saturating_add(1);
                return;
            }
            // Recover from knockdown with brief wakeup invulnerability
            if action == Action::Knockdown {
                self.fighters[idx].invuln = 18;
            }
            self.fighters[idx].action = Action::Idle;
            self.fighters[idx].action_frame = 0;
        } else if matches!(
            action,
            Action::Dash | Action::Parry | Action::Light | Action::Heavy | Action::Special | Action::Super
        ) {
            self.fighters[idx].action_frame = self.fighters[idx].action_frame.saturating_add(1);

            // Spawn projectile on Special / Super fire frame
            if action == Action::Special && self.fighters[idx].action_frame == 11 && spec.special_projectile {
                self.spawn_special_projectile(idx);
            }
            if action == Action::Super && self.fighters[idx].action_frame == 14 && spec.super_projectile {
                self.spawn_super_projectile(idx);
            }

            // Combo cancel windows: Light -> Heavy/Special/Super, Heavy -> Special/Super
            let af = self.fighters[idx].action_frame;
            let hit_landed = self.fighters[idx].hit_mask != 0;
            if hit_landed && action == Action::Light && af >= 4 && af <= 14 {
                if (pressed & IN_SUPER != 0 || ((input & IN_SPECIAL != 0) && (input & IN_DASH != 0)))
                    && self.fighters[idx].meter >= 100
                {
                    self.start_super(idx);
                    return;
                }
                if pressed & IN_SPECIAL != 0 && self.fighters[idx].special_cool == 0 {
                    self.start_special(idx);
                    return;
                }
                if pressed & IN_HEAVY != 0 {
                    self.start_heavy(idx);
                    return;
                }
            } else if hit_landed && action == Action::Heavy && af >= 8 && af <= 24 {
                if (pressed & IN_SUPER != 0 || ((input & IN_SPECIAL != 0) && (input & IN_DASH != 0)))
                    && self.fighters[idx].meter >= 100
                {
                    self.start_super(idx);
                    return;
                }
                if pressed & IN_SPECIAL != 0 && self.fighters[idx].special_cool == 0 {
                    self.start_special(idx);
                    return;
                }
            }

            if self.fighters[idx].action_frame >= self.fighters[idx].action_total {
                self.fighters[idx].action = if self.fighters[idx].on_ground() {
                    Action::Idle
                } else {
                    Action::Jump
                };
                self.fighters[idx].action_frame = 0;
                self.fighters[idx].hit_mask = 0;
            }
            return;
        }

        // Can act now! Check Super -> Special -> Heavy -> Light -> Dash/Parry -> Movement
        let want_super = (pressed & IN_SUPER != 0)
            || ((pressed & IN_SPECIAL != 0) && (input & IN_DASH != 0))
            || ((pressed & IN_DASH != 0) && (input & IN_SPECIAL != 0));
        if want_super && self.fighters[idx].meter >= 100 {
            self.start_super(idx);
            return;
        }
        if pressed & IN_SPECIAL != 0 && self.fighters[idx].special_cool == 0 {
            self.start_special(idx);
            return;
        }
        if pressed & IN_HEAVY != 0 {
            self.start_heavy(idx);
            return;
        }
        if pressed & IN_LIGHT != 0 {
            self.start_light(idx);
            return;
        }
        if pressed & IN_DASH != 0 && self.fighters[idx].dash_cool == 0 {
            let dir = if input & IN_LEFT != 0 {
                -1
            } else if input & IN_RIGHT != 0 {
                1
            } else {
                0
            };
            if dir == 0 {
                // Neutral Y = Parry stance (10f active parry window)
                let f = &mut self.fighters[idx];
                f.action = Action::Parry;
                f.action_frame = 0;
                f.action_total = 18;
                f.parry_window = 10;
                f.dash_cool = 22;
                f.vx *= 0.3;
                self.emit("parry_stance");
            } else {
                // Directional Y = Dash with brief i-frames
                let f = &mut self.fighters[idx];
                f.action = Action::Dash;
                f.action_frame = 0;
                f.action_total = 13;
                f.invuln = 8;
                f.dash_cool = 24;
                f.vx = (dir as f32) * spec.dash_speed;
                let sx = f.x;
                let sy = f.y;
                self.sparks.push(Spark {
                    kind: 4,
                    x: sx,
                    y: sy - 8.0,
                    life: 12,
                    max_life: 12,
                });
                self.emit("dash");
            }
            return;
        }

        // Ground movement / crouch / jump
        let on_ground = self.fighters[idx].on_ground();
        if on_ground {
            if pressed & IN_UP != 0 {
                let move_x = if input & IN_RIGHT != 0 {
                    spec.walk_speed * 0.9
                } else if input & IN_LEFT != 0 {
                    -spec.walk_speed * 0.9
                } else {
                    0.0
                };
                let f = &mut self.fighters[idx];
                f.vy = spec.jump_vy;
                f.vx = move_x;
                f.action = Action::Jump;
                f.action_frame = 0;
                self.emit("jump");
                return;
            }
            if input & IN_DOWN != 0 {
                let f = &mut self.fighters[idx];
                f.vx *= 0.5;
                f.action = Action::Crouch;
                f.action_frame = f.action_frame.wrapping_add(1);
                return;
            }
            let move_dir = (if input & IN_RIGHT != 0 { 1 } else { 0 })
                - (if input & IN_LEFT != 0 { 1 } else { 0 });
            let f = &mut self.fighters[idx];
            if move_dir != 0 {
                let back = move_dir as i8 != f.facing;
                f.vx = (move_dir as f32) * spec.walk_speed * if back { 0.82 } else { 1.0 };
                f.action = Action::Walk;
            } else {
                f.vx *= 0.55;
                f.action = Action::Idle;
            }
            f.action_frame = f.action_frame.wrapping_add(1);
        } else {
            // Subtle air drift control
            let move_dir = (if input & IN_RIGHT != 0 { 1 } else { 0 })
                - (if input & IN_LEFT != 0 { 1 } else { 0 });
            let f = &mut self.fighters[idx];
            f.vx = (f.vx + (move_dir as f32) * 0.18).clamp(-spec.walk_speed * 1.1, spec.walk_speed * 1.1);
            f.action = Action::Jump;
            f.action_frame = f.action_frame.wrapping_add(1);
        }
    }

    fn start_light(&mut self, idx: usize) {
        let f = &mut self.fighters[idx];
        f.action = Action::Light;
        f.action_frame = 0;
        f.action_total = 15;
        f.hit_mask = 0;
        if f.on_ground() {
            f.vx = (f.facing as f32) * 1.4;
        }
        self.emit("whoosh_light");
    }

    fn start_heavy(&mut self, idx: usize) {
        let f = &mut self.fighters[idx];
        f.action = Action::Heavy;
        f.action_frame = 0;
        f.action_total = 26;
        f.hit_mask = 0;
        if f.on_ground() {
            f.vx = (f.facing as f32) * 2.4;
        }
        self.emit("whoosh_heavy");
    }

    fn start_special(&mut self, idx: usize) {
        let spec = self.fighters[idx].kind.spec();
        let f = &mut self.fighters[idx];
        f.action = Action::Special;
        f.action_frame = 0;
        f.action_total = 32;
        f.hit_mask = 0;
        f.special_cool = 28;
        f.add_meter(6);
        if spec.special_lunge > 0.0 {
            f.vx = (f.facing as f32) * spec.special_lunge;
            if f.kind == FighterKind::Kairo && f.on_ground() {
                f.vy = -5.5;
            }
        } else if f.on_ground() {
            f.vx *= 0.2;
        }
        self.emit("special_cast");
    }

    fn start_super(&mut self, idx: usize) {
        let spec = self.fighters[idx].kind.spec();
        let (sx, sy) = {
            let f = &mut self.fighters[idx];
            f.meter = 0;
            f.action = Action::Super;
            f.action_frame = 0;
            f.action_total = 42;
            f.hit_mask = 0;
            f.invuln = 20;
            if !spec.super_projectile {
                f.vx = (f.facing as f32) * 8.5;
            } else {
                f.vx = 0.0;
            }
            (f.x, f.y - 42.0)
        };
        self.super_freeze = 18;
        self.super_owner = idx as u8;
        self.shake = 10;
        self.sparks.push(Spark {
            kind: 5,
            x: sx,
            y: sy,
            life: 24,
            max_life: 24,
        });
        self.emit("super_flash");
    }

    fn spawn_special_projectile(&mut self, idx: usize) {
        let f = &self.fighters[idx];
        let spec = f.kind.spec();
        let (kind, speed, w, h, life) = match f.kind {
            FighterKind::Vesper => (0u8, 10.5, 24.0, 14.0, 62),
            FighterKind::Solis => (1u8, 6.8, 22.0, 22.0, 95),
            _ => (2u8, 8.2, 26.0, 24.0, 72), // Umbra shadow wave
        };
        self.projectiles.push(Projectile {
            owner: idx as u8,
            kind,
            x: f.x + (f.facing as f32) * 32.0,
            y: f.y - 42.0,
            vx: (f.facing as f32) * speed,
            vy: 0.0,
            w,
            h,
            dmg: spec.special_dmg,
            life,
            is_super: false,
        });
        self.emit("projectile");
    }

    fn spawn_super_projectile(&mut self, idx: usize) {
        let f = &self.fighters[idx];
        let spec = f.kind.spec();
        let kind = if f.kind == FighterKind::Cora { 3u8 } else { 4u8 };
        self.projectiles.push(Projectile {
            owner: idx as u8,
            kind,
            x: f.x + (f.facing as f32) * 40.0,
            y: f.y - 44.0,
            vx: (f.facing as f32) * 9.5,
            vy: 0.0,
            w: 44.0,
            h: 48.0,
            dmg: spec.super_dmg,
            life: 80,
            is_super: true,
        });
        self.emit("projectile");
    }

    fn step_physics_only(&mut self) {
        for i in 0..2 {
            let f = &mut self.fighters[i];
            f.x += f.vx;
            f.y += f.vy;
            if f.y < GROUND_Y {
                f.vy += GRAVITY;
            }
            if f.y >= GROUND_Y {
                f.y = GROUND_Y;
                f.vy = 0.0;
                f.vx *= 0.8;
            }
            f.x = f.x.clamp(ARENA_LEFT, ARENA_RIGHT);
        }
    }

    fn step_physics_and_pushbox(&mut self) {
        for i in 0..2 {
            let was_air = !self.fighters[i].on_ground();
            let mut landed_x: Option<f32> = None;
            {
                let f = &mut self.fighters[i];
                f.x += f.vx;
                f.y += f.vy;
                if f.y < GROUND_Y {
                    f.vy += GRAVITY;
                }
                if f.y >= GROUND_Y {
                    f.y = GROUND_Y;
                    f.vy = 0.0;
                    if matches!(f.action, Action::Light | Action::Heavy | Action::Special | Action::Super | Action::Hitstun | Action::Knockdown) {
                        f.vx *= 0.84;
                    }
                    if was_air {
                        if f.action == Action::Jump {
                            f.action = Action::Idle;
                            f.action_frame = 0;
                        }
                        landed_x = Some(f.x);
                    }
                }
                f.x = f.x.clamp(ARENA_LEFT, ARENA_RIGHT);
            }
            if let Some(sx) = landed_x {
                self.sparks.push(Spark {
                    kind: 4,
                    x: sx.clamp(ARENA_LEFT, ARENA_RIGHT),
                    y: GROUND_Y - 4.0,
                    life: 10,
                    max_life: 10,
                });
                self.emit("land");
            }
        }

        // Pushbox separation when at similar elevation
        let dy = (self.fighters[0].y - self.fighters[1].y).abs();
        if dy < 54.0 {
            let dx = self.fighters[1].x - self.fighters[0].x;
            let min_dist = FIGHTER_W;
            if dx.abs() < min_dist {
                let push = (min_dist - dx.abs()) * 0.5;
                let sign = if dx >= 0.0 { 1.0 } else { -1.0 };
                self.fighters[0].x = (self.fighters[0].x - sign * push).clamp(ARENA_LEFT, ARENA_RIGHT);
                self.fighters[1].x = (self.fighters[1].x + sign * push).clamp(ARENA_LEFT, ARENA_RIGHT);
            }
        }
    }

    fn resolve_melee(&mut self, atk_idx: usize, def_idx: usize, def_input: u32) {
        let atk = &self.fighters[atk_idx];
        let spec = atk.kind.spec();
        let af = atk.action_frame;

        let (active, hit_bit, dmg, range, knock_x, knock_y, stun, is_heavy, is_super) = match atk.action {
            Action::Light => (af >= 4 && af <= 8, 1u8, spec.light_dmg, spec.light_range, 4.2, 0.0, 13u16, false, false),
            Action::Heavy => (af >= 8 && af <= 14, 1u8, spec.heavy_dmg, spec.heavy_range, 7.6, -2.5, 22u16, true, false),
            Action::Special if !spec.special_projectile => {
                // 2-hit lunging special
                if af >= 9 && af <= 13 {
                    (true, 1u8, spec.special_dmg / 2, spec.special_range, 4.0, -3.5, 18u16, true, false)
                } else if af >= 16 && af <= 21 {
                    (true, 2u8, (spec.special_dmg + 1) / 2, spec.special_range + 8.0, 9.0, -6.0, 28u16, true, false)
                } else {
                    (false, 0, 0, 0.0, 0.0, 0.0, 0, false, false)
                }
            }
            Action::Super if !spec.super_projectile => {
                // 3-hit cinematic super rush
                if af >= 10 && af <= 13 {
                    (true, 1u8, spec.super_dmg / 3, 92.0, 3.0, -2.5, 20u16, true, true)
                } else if af >= 17 && af <= 20 {
                    (true, 2u8, spec.super_dmg / 3, 96.0, 3.5, -3.5, 22u16, true, true)
                } else if af >= 25 && af <= 30 {
                    (true, 4u8, spec.super_dmg - 2 * (spec.super_dmg / 3), 104.0, 11.5, -8.2, 42u16, true, true)
                } else {
                    (false, 0, 0, 0.0, 0.0, 0.0, 0, false, false)
                }
            }
            _ => (false, 0, 0, 0.0, 0.0, 0.0, 0, false, false),
        };

        if !active || (atk.hit_mask & hit_bit) != 0 {
            return;
        }

        // Check hitbox vs defender hurtbox
        let atk_x = atk.x + (atk.facing as f32) * (range * 0.55);
        let atk_y = atk.y - atk.height() * 0.55;
        let def = &self.fighters[def_idx];
        if def.invuln > 0 {
            return;
        }
        let dx = (atk_x - def.x).abs();
        let dy = (atk_y - (def.y - def.height() * 0.5)).abs();
        if dx <= (range * 0.5 + FIGHTER_W * 0.45) && dy <= (def.height() * 0.62 + 16.0) {
            self.fighters[atk_idx].hit_mask |= hit_bit;
            self.apply_hit(atk_idx, def_idx, def_input, dmg, knock_x, knock_y, stun, is_heavy, is_super);
        }
    }

    fn step_projectiles(&mut self, p1_input: u32, p2_input: u32) {
        let mut to_remove = vec![false; self.projectiles.len()];

        // Projectile-vs-projectile clash
        for i in 0..self.projectiles.len() {
            for j in (i + 1)..self.projectiles.len() {
                if self.projectiles[i].owner != self.projectiles[j].owner {
                    let dx = (self.projectiles[i].x - self.projectiles[j].x).abs();
                    let dy = (self.projectiles[i].y - self.projectiles[j].y).abs();
                    if dx < 28.0 && dy < 28.0 {
                        if !self.projectiles[i].is_super {
                            to_remove[i] = true;
                        }
                        if !self.projectiles[j].is_super {
                            to_remove[j] = true;
                        }
                        let sx = (self.projectiles[i].x + self.projectiles[j].x) * 0.5;
                        let sy = (self.projectiles[i].y + self.projectiles[j].y) * 0.5;
                        self.sparks.push(Spark { kind: 2, x: sx, y: sy, life: 14, max_life: 14 });
                        self.emit("clash");
                    }
                }
            }
        }

        for i in 0..self.projectiles.len() {
            if to_remove[i] {
                continue;
            }
            self.projectiles[i].x += self.projectiles[i].vx;
            self.projectiles[i].y += self.projectiles[i].vy;
            if self.projectiles[i].life > 0 {
                self.projectiles[i].life -= 1;
            }
            let p = self.projectiles[i].clone();
            if p.life == 0 || p.x < ARENA_LEFT - 40.0 || p.x > ARENA_RIGHT + 40.0 {
                to_remove[i] = true;
                continue;
            }
            let def_idx = if p.owner == 0 { 1 } else { 0 };
            let def_input = if def_idx == 0 { p1_input } else { p2_input };
            let def = &self.fighters[def_idx];
            if def.invuln > 0 {
                continue;
            }
            let dx = (p.x - def.x).abs();
            let dy = (p.y - (def.y - def.height() * 0.5)).abs();
            if dx <= (p.w * 0.5 + FIGHTER_W * 0.45) && dy <= (p.h * 0.5 + def.height() * 0.5) {
                to_remove[i] = true;
                self.apply_hit(
                    p.owner as usize,
                    def_idx,
                    def_input,
                    p.dmg,
                    if p.is_super { 10.5 } else { 6.2 },
                    if p.is_super { -7.0 } else { -2.0 },
                    if p.is_super { 36 } else { 18 },
                    true,
                    p.is_super,
                );
            }
        }

        let mut keep_idx = 0;
        self.projectiles.retain(|_| {
            let k = !to_remove[keep_idx];
            keep_idx += 1;
            k
        });
    }

    #[allow(clippy::too_many_arguments)]
    fn apply_hit(
        &mut self,
        atk_idx: usize,
        def_idx: usize,
        def_input: u32,
        base_dmg: i32,
        knock_x: f32,
        knock_y: f32,
        stun: u16,
        is_heavy: bool,
        is_super: bool,
    ) {
        let atk_facing = self.fighters[atk_idx].facing as f32;
        let spark_x = (self.fighters[atk_idx].x + self.fighters[def_idx].x) * 0.5;
        let spark_y = self.fighters[def_idx].y - self.fighters[def_idx].height() * 0.55;

        // Check Perfect Parry!
        if self.fighters[def_idx].parry_window > 0 {
            let def = &mut self.fighters[def_idx];
            def.parry_window = 0;
            def.invuln = 14;
            def.action = Action::Idle;
            def.action_frame = 0;
            def.add_meter(22);
            self.hitstop = 10;
            self.shake = 5;
            self.sparks.push(Spark {
                kind: 3,
                x: spark_x,
                y: spark_y,
                life: 18,
                max_life: 18,
            });
            self.emit("parry");
            return;
        }

        // Check Guard (holding back while grounded & able to act)
        let holding_back = if self.fighters[def_idx].facing > 0 {
            def_input & IN_LEFT != 0
        } else {
            def_input & IN_RIGHT != 0
        };
        let can_block = self.fighters[def_idx].on_ground()
            && self.fighters[def_idx].can_act()
            && holding_back;

        if can_block {
            let chip = if is_super {
                (base_dmg / 5).max(12)
            } else if is_heavy {
                (base_dmg / 8).max(4)
            } else {
                0
            };
            {
                let def = &mut self.fighters[def_idx];
                def.hp = (def.hp - chip).max(1); // Chip never KOs on standard block
                def.action = Action::Block;
                def.action_frame = 0;
                def.action_total = 12;
                def.vx = atk_facing * (knock_x * 0.55);
                def.add_meter(7);
            }
            self.fighters[atk_idx].add_meter(5);
            self.hitstop = if is_heavy { 5 } else { 3 };
            self.shake = 3;
            self.sparks.push(Spark {
                kind: 2,
                x: spark_x,
                y: spark_y,
                life: 12,
                max_life: 12,
            });
            self.emit("block");
            return;
        }

        // Direct hit! Combo scaling keeps combos rewarding without infinite 100-0s
        let next_combo = self.fighters[def_idx].combo_hits.saturating_add(1);
        let scale_pct = (100 - ((next_combo.saturating_sub(1) as i32) * 12)).max(45);
        let dmg = (base_dmg * scale_pct / 100).max(10);

        {
            let def = &mut self.fighters[def_idx];
            def.hp = (def.hp - dmg).max(0);
            def.combo_hits = next_combo;
            def.combo_timer = 55;
            def.last_hit_dmg = dmg;
            def.flash = 8;
            def.vx = atk_facing * knock_x;
            if knock_y < -4.5 || def.hp == 0 {
                def.vy = knock_y.min(-5.2);
                def.action = Action::Knockdown;
                def.stun = stun.max(30);
            } else {
                if !def.on_ground() {
                    def.vy = knock_y.min(-3.8);
                }
                def.action = Action::Hitstun;
                def.stun = stun;
            }
            def.action_frame = 0;
            def.add_meter(if is_heavy { 11 } else { 7 });
        }
        self.fighters[atk_idx].add_meter(if is_super { 0 } else if is_heavy { 14 } else { 9 });
        if atk_idx == 0 {
            self.score += (dmg as u32) * (next_combo as u32);
        }

        self.hitstop = if is_super { 9 } else if is_heavy { 6 } else { 3 };
        self.shake = if is_super { 11 } else if is_heavy { 7 } else { 3 };
        self.sparks.push(Spark {
            kind: if is_super { 5 } else if is_heavy { 1 } else { 0 },
            x: spark_x,
            y: spark_y,
            life: if is_heavy { 16 } else { 11 },
            max_life: if is_heavy { 16 } else { 11 },
        });
        self.emit(if is_super {
            "hit_super"
        } else if is_heavy {
            "hit_heavy"
        } else {
            "hit_light"
        });
    }

    fn compute_ai_input(&mut self) -> u32 {
        let r = self.next_rand() % 100;
        let p0 = &self.fighters[0];
        let p1 = &self.fighters[1];
        let dx = p0.x - p1.x;
        let dist = dx.abs();
        let toward = if dx >= 0.0 { IN_RIGHT } else { IN_LEFT };
        let away = if dx >= 0.0 { IN_LEFT } else { IN_RIGHT };
        let spec = p1.kind.spec();

        // React to incoming threat (attacks or projectiles) based on difficulty
        let incoming_proj = self.projectiles.iter().any(|pr| pr.owner == 0 && (pr.x - p1.x).abs() < 120.0);
        let threat = (p0.is_attacking() && dist < 110.0) || incoming_proj;
        let block_chance = match self.difficulty {
            0 => 22,
            1 => 48,
            _ => 72,
        };
        if threat && r < block_chance {
            if self.difficulty >= 2 && r < 14 && p1.dash_cool == 0 {
                return IN_DASH; // Hard AI occasionally perfect-parries!
            }
            return away;
        }

        // Unleash Super when meter is full and opponent is in range
        if p1.meter >= 100 && (dist < 130.0 || spec.super_projectile) && r < (20 + self.difficulty as u32 * 25) {
            return IN_SUPER;
        }

        // Combo follow-up after landing a light hit
        if p1.action == Action::Light && p1.hit_mask != 0 && self.difficulty >= 1 {
            return if r < 60 { IN_HEAVY } else { IN_SPECIAL };
        }
        if p1.action == Action::Heavy && p1.hit_mask != 0 && self.difficulty >= 2 {
            return IN_SPECIAL;
        }

        // Re-plan every few frames for natural human-like pacing
        if self.ai_timer > 0 {
            self.ai_timer -= 1;
        } else {
            self.ai_timer = match self.difficulty {
                0 => 26 + (r % 24) as u16,
                1 => 14 + (r % 16) as u16,
                _ => 8 + (r % 10) as u16,
            };
            self.ai_plan = (r % 5) as u8;
        }

        let aggro = match self.difficulty {
            0 => 24,
            1 => 48,
            _ => 74,
        };

        if dist > 175.0 {
            if spec.special_projectile && p1.special_cool == 0 && r < aggro / 2 {
                return IN_SPECIAL;
            }
            if r < 12 && p1.dash_cool == 0 {
                return toward | IN_DASH;
            }
            return toward;
        }

        if dist > 84.0 {
            if p1.special_cool == 0 && r < aggro / 3 {
                return IN_SPECIAL;
            }
            if self.ai_plan == 0 {
                return toward;
            }
            if self.ai_plan == 1 && r < 10 {
                return toward | IN_UP;
            }
            return if self.ai_plan == 2 { away } else { toward };
        }

        // Close quarters combat
        if r < aggro {
            match r % 4 {
                0 => IN_LIGHT,
                1 => IN_HEAVY,
                2 => if p1.special_cool == 0 { IN_SPECIAL } else { IN_LIGHT },
                _ => toward | IN_LIGHT,
            }
        } else if self.ai_plan == 3 {
            away
        } else {
            0
        }
    }
}
