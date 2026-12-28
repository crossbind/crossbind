pub fn rust_total(left: i32, right: i32) -> Result<i32, String> {
    left.checked_add(right).ok_or("Rust overflow".into())
}

pub fn rust_text(value: &str) -> String {
    format!("Rust {value}")
}

pub fn rust_repeat(value: String, count: i32) -> Result<String, String> {
    if !(0..=4).contains(&count) {
        return Err("Rust invalid count".into());
    }
    Ok(value.repeat(count as usize))
}

pub fn rust_xor(value: &[u8], mask: i32) -> Result<Vec<u8>, String> {
    let mask = u8::try_from(mask).map_err(|_| "Rust invalid mask".to_owned())?;
    Ok(value.iter().map(|byte| byte ^ mask).collect())
}

pub fn rust_reverse(mut value: Vec<u8>) -> Vec<u8> {
    value.reverse();
    value
}

pub fn rust_scan(values: &[i32]) -> Result<Vec<i32>, String> {
    let mut total = 0;
    let mut sums = Vec::with_capacity(values.len());
    for &value in values {
        total = rust_total(total, value)?;
        sums.push(total);
    }
    Ok(sums)
}

pub fn rust_reverse_labels(mut values: Vec<String>) -> Vec<String> {
    values.reverse();
    values
}

use std::sync::atomic::{AtomicI32, Ordering};

static LIVE_COUNTERS: AtomicI32 = AtomicI32::new(0);

pub fn rust_live_counters() -> i32 {
    LIVE_COUNTERS.load(Ordering::Relaxed)
}

pub struct RustCounter {
    value: i32,
}

impl RustCounter {
    pub fn new(initial: i32) -> Result<Self, String> {
        if initial < 0 {
            return Err("Rust invalid initial value".into());
        }
        LIVE_COUNTERS.fetch_add(1, Ordering::Relaxed);
        Ok(Self { value: initial })
    }

    pub fn add(&mut self, delta: i32) -> Result<i32, String> {
        self.value = rust_total(self.value, delta)?;
        Ok(self.value)
    }

    pub fn current_value(&self) -> i32 {
        self.value
    }

    pub fn finish(self, changes: Vec<i32>) -> Result<i32, String> {
        changes.into_iter().try_fold(self.value, rust_total)
    }
}

// The shared Rust parser exposes consuming methods only on Clone or Copy types.
// QuickJS moves the original object into finish, even when the method returns an error.
impl Clone for RustCounter {
    fn clone(&self) -> Self {
        LIVE_COUNTERS.fetch_add(1, Ordering::Relaxed);
        Self { value: self.value }
    }
}

impl Drop for RustCounter {
    fn drop(&mut self) {
        LIVE_COUNTERS.fetch_sub(1, Ordering::Relaxed);
    }
}
