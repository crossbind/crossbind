export default {
    slug: 'bindings/rust',
    title: 'Rust types',
    description: 'What plain Rust maps to in JavaScript.',
    lede: 'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.',
    blocks: [
        {
            type: 'ul',
            items: [
                '`struct` + `impl` methods: class with methods (`Type::new` → constructor).',
                'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.',
                'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).',
                'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.',
                'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.',
                'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).',
                '`pub` fields on a class: JS properties (read and write).',
                'a method returning `Self` or another class: a new JS instance the caller owns.',
                'a method returning `&mut Self`: the same instance back, for chaining.',
                '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).',
                '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.',
                '`&str` / `&String` params, `String` returns: JS strings.',
                '`&\'static str` and `Cow<\'_, str>` returns: JS strings (owned on the way out).',
                '`i32` / `f64` / `bool`: number / boolean.',
                '`i64` / `u64`: `BigInt` (both directions).',
                '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.',
                '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.',
                '`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer\'s `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.',
                '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.',
                '`impl Display`: `toString()`.',
                'free `pub fn`: plain exported function.',
                '`&OtherClass` params: pass the other class\'s instance.',
                '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.',
                '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).',
                '`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde\'s limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.',
                '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).',
                '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.',
                '`impl Iterator<Item = T>` return: the collected array.',
                '`Option<collection>`: the array/object, or `null`.',
                'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).',
                'a data-carrying `enum` that derives them: serde\'s own representation (`{ Variant: value }`), reshaped by serde attributes.',
                '`Option<record>` / `Option<value object>`: the object, or `null`.',
                'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.',
                '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.',
                '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).',
                '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).',
                '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).',
            ],
        },
        {
            type: 'p',
            text: '`#[cfg]` attributes are read against the crate\'s enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.',
        },
        {
            type: 'p',
            text: 'A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer\'s `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type\'s other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `// cargo({ 'lzma-rust2': '0.16' })
import { XzOptions, XzWriter, XzReader } from 'cargo:lzma-rust2'

const writer = new XzWriter(XzOptions.withPreset(6))
const parts = [writer.write(chunk1), writer.write(chunk2), writer.finish()]
const text = new XzReader(xzBytes, false).readAll()`,
        },
        {
            type: 'p',
            text: 'The in-memory input also satisfies a reader\'s `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `\'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.',
        },
        {
            type: 'p',
            text: 'On a native runtime a `&[u8]` or `&[f64]` parameter is the caller\'s own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.',
        },
        {
            type: 'p',
            text: '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.',
        },
        {
            type: 'p',
            text: 'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.',
        },
        {
            type: 'p',
            text: 'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.',
        },
        {
            type: 'p',
            text: 'A wasm build that links Rust gets a 1 MiB stack, the size rustc\'s own wasm targets reserve; emscripten\'s default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: 'targetSpecs: [{ platform: \'wasm\', specs: { binary: { emccFlags: [\'-sSTACK_SIZE=4MB\'] } } }],',
        },
    ],
};
