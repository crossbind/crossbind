use std::alloc::{Layout, alloc, dealloc};
use std::ptr;

#[repr(C)]
pub struct Buffer {
    data: *mut u8,
    len: usize,
}

const OK: i32 = 0;
const INVALID: i32 = 1;
const NO_MEMORY: i32 = 2;

#[unsafe(no_mangle)]
pub extern "C" fn probe_add(left: i32, right: i32) -> i64 {
    i64::from(left) + i64::from(right)
}

/// # Safety
/// A non-null slot is exclusively writable. For lengths in 1..=isize::MAX a
/// non-null input spans len readable bytes disjoint from that slot.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn probe_copy(data: *const u8, len: usize, out: *mut Buffer) -> i32 {
    let Some(out) = (unsafe { out.as_mut() }) else {
        return INVALID;
    };
    if !out.data.is_null() || out.len != 0 || (data.is_null() && len != 0) {
        return INVALID;
    }
    if len == 0 {
        return OK;
    }
    let Ok(layout) = Layout::array::<u8>(len) else {
        return INVALID;
    };
    let copy = unsafe { alloc(layout) };
    if copy.is_null() {
        return NO_MEMORY;
    }
    unsafe { ptr::copy_nonoverlapping(data, copy, len) };
    *out = Buffer { data: copy, len };
    OK
}

/// # Safety
/// A non-null slot is exclusively writable and either zeroed or unchanged since probe_copy.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn probe_free(slot: *mut Buffer) {
    let Some(slot) = (unsafe { slot.as_mut() }) else {
        return;
    };
    if !slot.data.is_null() {
        unsafe { dealloc(slot.data, Layout::from_size_align_unchecked(slot.len, 1)) };
        slot.data = ptr::null_mut();
        slot.len = 0;
    }
}
