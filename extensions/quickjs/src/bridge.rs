use std::ffi::c_void;
use std::panic::{AssertUnwindSafe, catch_unwind};

// Matches the C++ Input view. Neither side retains a borrowed argument across calls.
#[repr(C)]
struct Input {
    data: *const u8,
    len: usize,
}

#[allow(dead_code)] // A consumer can opt into just one of these conversions.
impl Input {
    // The generated wrapper pairs each pointer with its element count and keeps it alive through send.
    unsafe fn slice<T>(&self) -> &[T] {
        // An empty C++ vector can supply null. A Rust slice always needs a non-null pointer.
        if self.len == 0 {
            return &[];
        }
        unsafe { std::slice::from_raw_parts(self.data.cast(), self.len) }
    }

    fn bytes(&self) -> &[u8] {
        unsafe { self.slice() }
    }

    fn integers(&self) -> &[i32] {
        unsafe { self.slice() }
    }

    fn strings(&self) -> Result<Vec<String>, String> {
        unsafe { self.slice::<Input>() }
            .iter()
            .map(|input| input.read().map(str::to_owned))
            .collect()
    }

    fn read(&self) -> Result<&str, String> {
        std::str::from_utf8(self.bytes()).map_err(|e| e.to_string())
    }
}

unsafe extern "C" {
    fn quickjs_instance(out: *mut c_void, instance: *mut c_void);
    fn quickjs_integer(out: *mut c_void, number: i32);
    fn quickjs_integers(out: *mut c_void, data: *const i32, len: usize);
    fn quickjs_strings(out: *mut c_void, data: *const Input, len: usize);
    fn quickjs_bytes(out: *mut c_void, data: *const u8, len: usize);
    fn quickjs_text(out: *mut c_void, data: *const u8, len: usize, error: bool);
}

trait Reply {
    fn send(self, out: *mut c_void);
}

impl<T> Reply for Box<T> {
    fn send(self, out: *mut c_void) {
        // Ownership passes to Native::adopt, which uses the generated Rust drop function.
        unsafe { quickjs_instance(out, Box::into_raw(self).cast()) }
    }
}

impl Reply for i32 {
    fn send(self, out: *mut c_void) {
        unsafe { quickjs_integer(out, self) }
    }
}

impl Reply for &[i32] {
    fn send(self, out: *mut c_void) {
        unsafe { quickjs_integers(out, self.as_ptr(), self.len()) }
    }
}

impl Reply for Vec<i32> {
    fn send(self, out: *mut c_void) {
        self.as_slice().send(out);
    }
}

impl Reply for Vec<String> {
    fn send(self, out: *mut c_void) {
        let views: Vec<Input> = self
            .iter()
            .map(|s| Input {
                data: s.as_ptr(),
                len: s.len(),
            })
            .collect();
        unsafe { quickjs_strings(out, views.as_ptr(), views.len()) }
    }
}

impl Reply for &[u8] {
    fn send(self, out: *mut c_void) {
        unsafe { quickjs_bytes(out, self.as_ptr(), self.len()) }
    }
}

impl Reply for Vec<u8> {
    fn send(self, out: *mut c_void) {
        self.as_slice().send(out);
    }
}

impl Reply for String {
    fn send(self, out: *mut c_void) {
        unsafe { quickjs_text(out, self.as_ptr(), self.len(), false) }
    }
}

impl Reply for &str {
    fn send(self, out: *mut c_void) {
        unsafe { quickjs_text(out, self.as_ptr(), self.len(), false) }
    }
}

fn invoke<T: Reply>(out: *mut c_void, call: impl FnOnce() -> Result<T, String>) {
    // The FFI boundary must contain panics even for receivers with interior
    // mutability. Never retry a call or reuse its result after a panic.
    match catch_unwind(AssertUnwindSafe(call)).unwrap_or_else(|_| Err("Rust panic".into())) {
        Ok(value) => value.send(out),
        Err(error) => unsafe { quickjs_text(out, error.as_ptr(), error.len(), true) },
    }
}
