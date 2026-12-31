// ============================================================================
// Open Clash — Rust 60 Hz 1v1 fighting engine with C/WASM FFI (`ce_*`).
// ============================================================================

pub mod ai;
pub mod air;
pub mod fusion;
pub mod giant;
pub mod inverse;
pub mod json;
pub mod mix;
pub mod moves;
pub mod power;
pub mod sim;
pub mod types;
pub mod ultra;

#[cfg(test)]
mod tests;
#[cfg(test)]
mod giant_tests;

use std::cell::RefCell;
use types::{FighterKind, GameMode, MatchWorld, StageKind, IN_CPU};

pub const VERSION: &str = "open-clash-rust 9.0.0";

struct Slot {
    world: Option<MatchWorld>,
}

struct State {
    slots: Vec<Slot>,
    out_buf: Vec<u8>,
}

thread_local! {
    static STATE: RefCell<State> = RefCell::new(State {
        slots: Vec::new(),
        out_buf: Vec::with_capacity(4096),
    });
}

fn write_out(s: &str) -> u32 {
    STATE.with(|st| {
        let mut st = st.borrow_mut();
        st.out_buf.clear();
        st.out_buf.extend_from_slice(s.as_bytes());
        st.out_buf.len() as u32
    })
}

#[no_mangle]
pub extern "C" fn ce_out_ptr() -> *const u8 {
    STATE.with(|st| st.borrow().out_buf.as_ptr())
}

#[no_mangle]
pub extern "C" fn ce_version() -> u32 {
    write_out(VERSION)
}

/// Packs match configuration into two u32 args:
/// `cfg_a`: p1 (bits 0..7) | p2 (bits 8..15) | stage (bits 16..23) | mode (bits 24..31)
/// `cfg_b`: difficulty (bits 0..7) | ladder rung or streak (bits 8..15) | seed (bits 16..31)
#[no_mangle]
pub extern "C" fn ce_create(cfg_a: u32, cfg_b: u32) -> u32 {
    let p1 = FighterKind::from_u8((cfg_a & 0xff) as u8);
    let p2 = FighterKind::from_u8(((cfg_a >> 8) & 0xff) as u8);
    let stage = StageKind::from_u8(((cfg_a >> 16) & 0xff) as u8);
    let mode = GameMode::from_u8(((cfg_a >> 24) & 0xff) as u8);
    let diff = (cfg_b & 0xff) as u8;
    let rung = ((cfg_b >> 8) & 0xff) as u8;
    let world = MatchWorld::with_options(p1, p2, stage, mode, diff, rung, cfg_b >> 16);

    STATE.with(|st| {
        let mut st = st.borrow_mut();
        for (i, slot) in st.slots.iter_mut().enumerate() {
            if slot.world.is_none() {
                slot.world = Some(world);
                return (i + 1) as u32;
            }
        }
        st.slots.push(Slot { world: Some(world) });
        st.slots.len() as u32
    })
}

#[no_mangle]
pub extern "C" fn ce_destroy(handle: u32) {
    if handle == 0 {
        return;
    }
    STATE.with(|st| {
        let mut st = st.borrow_mut();
        if let Some(slot) = st.slots.get_mut((handle - 1) as usize) {
            slot.world = None;
        }
    });
}

#[no_mangle]
pub extern "C" fn ce_snapshot(handle: u32) -> u32 {
    if handle == 0 {
        return write_out("{}");
    }
    let json = STATE.with(|st| {
        let st = st.borrow();
        st.slots
            .get((handle - 1) as usize)
            .and_then(|s| s.world.as_ref())
            .map(|w| w.to_json())
            .unwrap_or_else(|| "{}".to_string())
    });
    write_out(&json)
}

/// Steps one 60 Hz frame. `0xFFFF_FFFF` as an input lets the CPU play that
/// fighter (in training, `ce_set_dummy` says what it does instead).
#[no_mangle]
pub extern "C" fn ce_step(handle: u32, p1_input: u32, p2_input: u32) -> u32 {
    if handle == 0 {
        return write_out("{}");
    }
    let played = |bits: u32| if bits == IN_CPU { None } else { Some(bits) };
    let json = STATE.with(|st| {
        let mut st = st.borrow_mut();
        if let Some(Some(w)) = st.slots.get_mut((handle - 1) as usize).map(|s| &mut s.world) {
            w.step(played(p1_input), played(p2_input));
            w.to_json()
        } else {
            "{}".to_string()
        }
    });
    write_out(&json)
}

/// Restores P1 HP fraction in Survival mode for the next challenger.
#[no_mangle]
pub extern "C" fn ce_set_hp(handle: u32, p1_hp: u32) {
    if handle == 0 {
        return;
    }
    STATE.with(|st| {
        let mut st = st.borrow_mut();
        if let Some(Some(w)) = st.slots.get_mut((handle - 1) as usize).map(|s| &mut s.world) {
            w.fighters[0].hp = (p1_hp as i32).clamp(1, w.fighters[0].max_hp);
        }
    });
}

/// What the training dummy does: 0 stands, 1 crouches, 2 jumps, 3 guards
/// everything, 4 fights back.
#[no_mangle]
pub extern "C" fn ce_set_dummy(handle: u32, dummy: u32) {
    if handle == 0 {
        return;
    }
    STATE.with(|st| {
        let mut st = st.borrow_mut();
        if let Some(Some(w)) = st.slots.get_mut((handle - 1) as usize).map(|s| &mut s.world) {
            w.dummy = dummy.min(4) as u8;
        }
    });
}

/// A forged fighter: `parts` is its side (bits 16..), its head (bits 0..7) and its
/// core (bits 8..15). The body is the one it was created with. Call it right after `ce_create`.
#[no_mangle]
pub extern "C" fn ce_forge(handle: u32, parts: u32) {
    if handle == 0 {
        return;
    }
    STATE.with(|st| {
        let mut st = st.borrow_mut();
        if let Some(Some(w)) = st.slots.get_mut((handle - 1) as usize).map(|s| &mut s.world) {
            w.forge((parts >> 16) as usize, FighterKind::from_u8((parts & 0xff) as u8), FighterKind::from_u8(((parts >> 8) & 0xff) as u8));
        }
    });
}

/// Story: the second fighter becomes a boss. Every round it starts with half of
/// its spirit gauge, and the hero with all of it. Call it right after `ce_create`.
#[no_mangle]
pub extern "C" fn ce_set_boss(handle: u32) {
    if handle == 0 {
        return;
    }
    STATE.with(|st| {
        let mut st = st.borrow_mut();
        if let Some(Some(w)) = st.slots.get_mut((handle - 1) as usize).map(|s| &mut s.world) {
            w.make_boss();
        }
    });
}

/// Story: the second fighter spends the whole match in its inverse form. Call it
/// right after `ce_create`.
#[no_mangle]
pub extern "C" fn ce_set_wild(handle: u32) {
    if handle == 0 {
        return;
    }
    STATE.with(|st| {
        let mut st = st.borrow_mut();
        if let Some(Some(w)) = st.slots.get_mut((handle - 1) as usize).map(|s| &mut s.world) {
            w.make_wild();
        }
    });
}
