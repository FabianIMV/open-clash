// ============================================================================
// Hand-written compact JSON serializer for Open Clash (zero dependencies).
// ============================================================================

use crate::types::*;

struct Json {
    s: String,
}

impl Json {
    fn new() -> Self {
        Self { s: String::with_capacity(1536) }
    }
    fn raw(&mut self, v: &str) {
        self.s.push_str(v);
    }
    fn key(&mut self, k: &str) {
        self.s.push('"');
        self.s.push_str(k);
        self.s.push_str("\":");
    }
    fn str_val(&mut self, v: &str) {
        self.s.push('"');
        for ch in v.chars() {
            match ch {
                '"' => self.s.push_str("\\\""),
                '\\' => self.s.push_str("\\\\"),
                _ => self.s.push(ch),
            }
        }
        self.s.push('"');
    }
    fn kstr(&mut self, k: &str, v: &str) {
        self.key(k);
        self.str_val(v);
        self.s.push(',');
    }
    fn kint(&mut self, k: &str, v: i64) {
        self.key(k);
        let _ = std::fmt::Write::write_fmt(&mut self.s, format_args!("{}", v));
        self.s.push(',');
    }
    fn kf1(&mut self, k: &str, v: f32) {
        self.key(k);
        let scaled = (v * 10.0).round() as i64;
        if scaled < 0 {
            self.s.push('-');
        }
        let abs = scaled.abs();
        let _ = std::fmt::Write::write_fmt(&mut self.s, format_args!("{}.{}", abs / 10, abs % 10));
        self.s.push(',');
    }
}

impl MatchWorld {
    pub fn to_json(&self) -> String {
        let mut j = Json::new();
        j.raw("{");
        j.kint("frame", self.frame as i64);
        j.kint("mode", self.mode as i64);
        j.kstr("stage", self.stage.id_str());
        j.kstr("phase", self.phase.as_str());
        j.kint("phaseTimer", self.phase_timer as i64);
        j.kint("round", self.round as i64);
        j.kint("timerSec", ((self.timer + 59) / 60) as i64);
        j.kint("hitstop", self.hitstop as i64);
        j.kint("slowmo", self.slowmo as i64);
        j.kint("shake", self.shake as i64);
        j.kint("superFreeze", self.super_freeze as i64);
        j.kint("superOwner", self.super_owner as i64);
        j.kstr("banner", &self.banner);
        j.kint("winner", self.winner as i64);
        j.kint("score", self.score as i64);

        j.key("fighters");
        j.raw("[");
        for (i, f) in self.fighters.iter().enumerate() {
            if i > 0 {
                j.raw(",");
            }
            j.raw("{");
            j.kstr("kind", &f.id());
            j.kf1("x", f.x);
            j.kf1("y", f.y);
            j.kf1("vx", f.vx);
            j.kf1("vy", f.vy);
            j.kint("facing", f.facing as i64);
            j.kint("hp", f.hp as i64);
            j.kint("maxHp", f.max_hp as i64);
            j.kint("meter", f.meter as i64);
            j.kint("spirit", (f.spirit / 10) as i64);
            j.kint("power", f.power as i64);
            j.kint("powerTimer", f.power_timer as i64);
            j.kint("powerTotal", f.power_total() as i64);
            j.kint("inverse", f.inverse as i64);
            j.kint("turning", f.turning as i64);
            j.kint("fused", f.is_fused() as i64);
            j.kint("fusing", f.fusing as i64);
            j.kint("feral", crate::inverse::style_of(f.part(f.action), f.action).max(crate::fusion::fused_style(f)) as i64);
            j.kint("touch", f.touch(f.action).map_or(0, |t| t as i64));
            j.kint("venom", f.venom as i64);
            j.kstr("action", f.action.as_str());
            j.kint("actionFrame", f.action_frame as i64);
            j.kint("actionTotal", f.action_total as i64);
            j.kint("comboHits", f.combo_hits as i64);
            j.kint("comboDmg", f.combo_dmg as i64);
            j.kint("comboTimer", f.combo_timer as i64);
            j.kint("lastHitDmg", f.last_hit_dmg as i64);
            j.kint("wins", f.wins as i64);
            j.kint("flash", f.flash as i64);
            j.kint("invuln", f.invuln as i64);
            j.kint("armor", f.armor as i64);
            j.kint("low", f.crouching() as i64);
            j.kint("down", f.down as i64);
            j.kint("stun", f.stun as i64);
            j.kint("throwDir", f.throw_dir as i64);
            j.kint("note", if f.note_timer > 0 { f.note as i64 } else { 0 });
            j.kint("noteTimer", f.note_timer as i64);
            // Strip trailing comma
            if j.s.ends_with(',') {
                j.s.pop();
            }
            j.raw("}");
        }
        j.raw("],");

        j.kint("duel", self.duel as i64);
        j.kint("duelPush", self.duel_push as i64);
        j.key("giants");
        j.raw("[");
        for (i, g) in self.giants.iter().enumerate() {
            if i > 0 {
                j.raw(",");
            }
            j.raw("{");
            j.kint("stand", g.stand as i64);
            j.kint("frame", g.frame as i64);
            j.kint("total", g.total as i64);
            j.kint("hp", g.hp as i64);
            j.kint("maxHp", g.max_hp as i64);
            j.kint("timer", g.timer as i64);
            j.kint("cool", g.cool as i64);
            j.kint("rest", g.rest as i64);
            j.kint("ready", self.can_call(i) as i64);
            j.kf1("at", g.at);
            j.kint("side", g.side as i64);
            j.kint("flash", g.flash as i64);
            if j.s.ends_with(',') {
                j.s.pop();
            }
            j.raw("}");
        }
        j.raw("],");

        j.key("projectiles");
        j.raw("[");
        for (i, p) in self.projectiles.iter().enumerate() {
            if i > 0 {
                j.raw(",");
            }
            j.raw("{");
            j.kint("owner", p.owner as i64);
            j.kint("kind", p.kind as i64);
            j.kf1("x", p.x);
            j.kf1("y", p.y);
            j.kf1("vx", p.vx);
            j.kf1("vy", p.vy);
            j.kf1("w", p.w);
            j.kf1("h", p.h);
            j.kint("age", p.age as i64);
            j.kint("delay", p.delay as i64);
            j.kint("life", p.life as i64);
            j.kint("super", if p.is_super { 1 } else { 0 });
            j.kint("second", p.second as i64);
            if j.s.ends_with(',') {
                j.s.pop();
            }
            j.raw("}");
        }
        j.raw("],");

        j.key("sparks");
        j.raw("[");
        for (i, sp) in self.sparks.iter().enumerate() {
            if i > 0 {
                j.raw(",");
            }
            j.raw("{");
            j.kint("kind", sp.kind as i64);
            j.kf1("x", sp.x);
            j.kf1("y", sp.y);
            j.kint("life", sp.life as i64);
            j.kint("maxLife", sp.max_life as i64);
            if j.s.ends_with(',') {
                j.s.pop();
            }
            j.raw("}");
        }
        j.raw("],");

        j.key("events");
        j.raw("[");
        for (i, ev) in self.events.iter().enumerate() {
            if i > 0 {
                j.raw(",");
            }
            j.str_val(ev);
        }
        j.raw("]}");
        j.s
    }
}
