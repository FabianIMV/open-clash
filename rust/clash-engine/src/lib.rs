// ============================================================================
// Open Clash — Rust 60 Hz 1v1 fighting engine with C/WASM FFI (`ce_*`).
// ============================================================================

pub mod json;
pub mod sim;
pub mod types;

#[cfg(test)]
mod tests;

use std::cell::RefCell;
use types::{FighterKind, GameMode, MatchWorld, StageKind};

pub const VERSION: &str = "open-clash-rust 1.0.0";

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
/// `cfg_b`: difficulty (bits 0..7)
#[no_mangle]
pub extern "C" fn ce_create(cfg_a: u32, cfg_b: u32) -> u32 {
    let p1 = FighterKind::from_u8((cfg_a & 0xff) as u8);
    let p2 = FighterKind::from_u8(((cfg_a >> 8) & 0xff) as u8);
    let stage = StageKind::from_u8(((cfg_a >> 16) & 0xff) as u8);
    let mode = GameMode::from_u8(((cfg_a >> 24) & 0xff) as u8);
    let diff = (cfg_b & 0xff) as u8;
    let world = MatchWorld::new(p1, p2, stage, mode, diff);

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

/// Steps one 60Hz frame. `p2_input == 0xFFFF_FFFF` lets CPU AI control P2.
#[no_mangle]
pub extern "C" fn ce_step(handle: u32, p1_input: u32, p2_input: u32) -> u32 {
    if handle == 0 {
        return write_out("{}");
    }
    let p2_opt = if p2_input == 0xFFFF_FFFF {
        None
    } else {
        Some(p2_input)
    };
    let json = STATE.with(|st| {
        let mut st = st.borrow_mut();
        if let Some(Some(w)) = st.slots.get_mut((handle - 1) as usize).map(|s| &mut s.world) {
            w.step(p1_input, p2_opt);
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
