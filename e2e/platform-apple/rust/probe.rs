#![no_std]

// Keep the probe independent of allocation, unwinding and platform runtimes.
#[unsafe(no_mangle)]
pub extern "C" fn crossbind_rust_probe(value: i32) -> i32 {
    value.wrapping_add(42)
}
