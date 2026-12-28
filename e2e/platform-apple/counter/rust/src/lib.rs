#![no_std]

#[unsafe(no_mangle)]
pub extern "C" fn rust_double(value: u32) -> u32 {
    value.wrapping_mul(2)
}
