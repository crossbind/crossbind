// The reference's "Rust types" page (src/reference/pages/bindings/rust.js) in Chinese (China), keyed by its English.
export default {
    'Rust types': 'Rust 类型',
    'What plain Rust maps to in JavaScript.': '普通 Rust 在 JavaScript 中对应什么。',
    'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.':
        '普通 Rust 在 JavaScript 中会变成什么：类、方法、自由函数，以及它们接受和返回的类型。',
    '`struct` + `impl` methods: class with methods (`Type::new` → constructor).':
        '`struct` + `impl` 方法：带方法的类（`Type::new` → 构造函数）。',
    'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.':
        '带有 `Default`（派生或 `impl Default`）且没有 `new` 的结构体：无参数的构造函数。',
    'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).':
        '不返回 `Self` 的关联函数：类上的静态函数（`Class.name(..)`）。',
    'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.':
        '在 `Clone` 或 `Copy` 结构体上接受 `self` 的方法：在副本上运行，因此 JS 实例保持原值；构建器链的每一步都返回一个新实例。',
    'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.':
        '按值传递的结构体（`fn new(params: Params)`）：传入实例；它会被复制，因此该结构体必须是 `Clone` 或 `Copy`。',
    'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).':
        '以一个 `W: Write` 或 `R: Read` 为泛型参数的结构体（`XzWriter<W>`、`XzReader<R>`）：基于内存中字节的流类（见下文）。',
    '`pub` fields on a class: JS properties (read and write).': '类上的 `pub` 字段：JS 属性（可读写）。',
    'a method returning `Self` or another class: a new JS instance the caller owns.':
        '返回 `Self` 或另一个类的方法：由调用者拥有的新 JS 实例。',
    'a method returning `&mut Self`: the same instance back, for chaining.': '返回 `&mut Self` 的方法：返回同一个实例，用于链式调用。',
    '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).':
        '`fn x(&self) -> T` 与 `fn set_x(&mut self, v: T)` 并存：一个 JS 属性 `x`（setter 必须不返回任何值）。',
    '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.':
        'i32、f64、bool 或 `&str` 类型的 `pub const` / `pub static`：模块常量。',
    '`&str` / `&String` params, `String` returns: JS strings.': '`&str` / `&String` 参数，`String` 返回值：JS 字符串。',
    "`&'static str` and `Cow<'_, str>` returns: JS strings (owned on the way out).":
        "`&'static str` 和 `Cow<'_, str>` 返回值：JS 字符串（传出时转为拥有所有权的值）。",
    '`i32` / `f64` / `bool`: number / boolean.': '`i32` / `f64` / `bool`：number / boolean。',
    '`i64` / `u64`: `BigInt` (both directions).': '`i64` / `u64`：`BigInt`（双向）。',
    '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.':
        '`Option<T>` 参数和返回值：传入时 `null`/`undefined` → `None`；传出时 `None` → `null`。',
    '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.':
        '`Option<i64>` / `Option<u64>`、`Option<&[u8]>` / `Option<&[f64]>` 参数：`BigInt`（或安全整数范围内的 number）或类型化数组，`None` 则用 `null`/`undefined`；仅限参数。',
    "`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer's `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.":
        '作为参数的 `NonZeroU32`、`NonZeroU64` 和其他 `NonZero` 整数，在普通整数的 `Option` 可以传递的地方也可以放在 `Option` 中：传入整数（64 位时为 `BigInt`）；`0` 会在调用之前抛出异常。',
    '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.':
        '`Result<T, E>` 返回值：遇到 `Err` 时抛出 JS `Error`；同时实现了 `AsRef<str>` 的错误类型会把该字符串放在 `error.code` 上。',
    '`impl Display`: `toString()`.': '`impl Display`：`toString()`。',
    'free `pub fn`: plain exported function.': '自由的 `pub fn`：普通的导出函数。',
    "`&OtherClass` params: pass the other class's instance.": '`&OtherClass` 参数：传入另一个类的实例。',
    '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.':
        '`&[u8]` / `&[f64]` 参数：`Uint8Array` / `Float64Array`，在原生运行环境中就地读取，在 wasm 中复制一次到 wasm 内存；子数组保留其偏移量，其他类型化数组或普通数组会被转换，其他任何值都会抛出异常。',
    '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).':
        '`Vec<u8>` / `Vec<f64>`：`Uint8Array` / `Float64Array`（每个方向复制一次）。',
    "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde's limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.":
        '`Vec<T>`、`&[T]`、`[T; N]`、`&[T; N]`、元组：JS 数组（深拷贝）；固定长度的数组需要不超过 32 的字面量长度（serde 的限制），因此 `[u8; 64]` 或 `[u8; SIZE]` 会让该函数被略过。',
    '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).': '以字符串为键的 `HashMap`/`BTreeMap`：JS 对象（深拷贝）。',
    '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.':
        '`HashSet`/`BTreeSet`：接受 JS `Set`；返回值以数组形式返回。',
    '`impl Iterator<Item = T>` return: the collected array.': '`impl Iterator<Item = T>` 返回值：收集后的数组。',
    '`Option<collection>`: the array/object, or `null`.': '`Option<collection>`：数组/对象，或 `null`。',
    'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).':
        '派生了 `Serialize` + `Deserialize` 的结构体：普通 JS 对象（数据，而不是类——其方法仍留在原生端）。',
    "a data-carrying `enum` that derives them: serde's own representation (`{ Variant: value }`), reshaped by serde attributes.":
        '派生了它们、携带数据的 `enum`：serde 自己的表示形式（`{ Variant: value }`），可由 serde 属性调整形状。',
    '`Option<record>` / `Option<value object>`: the object, or `null`.':
        '`Option<record>` / `Option<value object>`：该对象，或 `null`。',
    'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.':
        '集合中的结构体：需要 `#[derive(Serialize, Deserialize)]`；它以 JSON 形式传递。',
    '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.':
        '`serde_json::Value` 参数和返回值：真正的 JS 值（对象/数组/原始值），在边界处深拷贝。',
    '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).':
        '`Arc<Class>` 工厂函数、参数和返回值：共享所有权：多个 JS 句柄共同拥有一个实例，最后一次 `delete()` 会释放它（共享的类使用 `&self` 方法和 Arc 工厂函数）。',
    '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).':
        '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` 参数：JS 函数；Rust 端在调用期间回调它（参数和结果：数字、布尔值、字符串）。',
    '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).':
        '`embind_rs::JsValue` / `JsFunction` 参数和返回值：按同一性传递的实时 JS 值（不复制），以及回调到 JS 的函数；JS 抛出的异常会表现为 `Err`（从 `embind_rs` 导入它们，这是用户代码中唯一需要导入的引擎模块）。',
    "`#[cfg]` attributes are read against the crate's enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.":
        '`#[cfg]` 属性会根据 crate 启用的 feature 读取：你启用的 feature 背后的项会被绑定，被禁用的 feature 背后的项不会；只在部分目标上编译的项（`target_arch`、`target_os` 等）在所有目标上都会被略过，这样同一个桥接层才能在每个平台上构建。如果某个 enum 的隐式判别值会因这样的变体而偏移，整个 enum 都会被略过。',
    "A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer's `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type's other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:":
        '以单个 `std::io::Write` 或 `std::io::Read` 为泛型参数的结构体，会成为基于内存中字节的流类。它的构造函数接受 `new` 中除流以外的参数。写入器的 `write(bytes)` 和 `flush()` 返回该次调用产生的输出，在编码器缓冲期间可能为空；消耗写入器并交回 `W` 的方法（例如 `finish()`）会返回剩余的输出并结束流。读取器由作为 `Uint8Array` 的完整输入构建，提供 `read(max)`（只有到达末尾时才会返回少于 `max` 的字节）和 `readAll()`。该类型的其他 `&self` 和 `&mut self` 方法仍然可以调用，在已结束的流上调用会抛出 `<Name> is finished`：',
    "The in-memory input also satisfies a reader's `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.":
        "内存中的输入也满足读取器的 `BufRead` 和 `Seek` 约束。约束超出 `Write`、`Send`、`Sync` 和 `'static` 的写入器（例如同时要求 `Seek` 的写入器）没有内存中的替代品，因此该类型会被略过。",
    "On a native runtime a `&[u8]` or `&[f64]` parameter is the caller's own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.":
        '在原生运行环境中，`&[u8]` 或 `&[f64]` 参数在调用期间就是调用者自己的缓冲区：调用中发起的回调不得写入、转移或缩小该缓冲区。',
    '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.':
        '`JsValue`/`JsFunction` 需要同步的运行环境：原生 JSI，或主线程上的 wasm `st`。在 worker 之后（`useWorker: true`，浏览器的默认方式），函数无法跨越边界，同一性也无法在结构化克隆后保留，因此在那里请使用 `serde_json::Value`。',
    'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.':
        '完整的语法、传输约定和构建器 API 见 `extensions/rust/crate/README.md`。',
    'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.':
        '绑定中的 Rust panic 会以带有 panic 消息的 `Error` 到达 JavaScript。在 wasm 上，实例此后将无法使用：请报告错误并启动一个新模块。请把这个错误当作崩溃报告，而不是可以恢复的失败，因为状态就是 panic 留下的样子。',
    "A wasm build that links Rust gets a 1 MiB stack, the size rustc's own wasm targets reserve; emscripten's default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:":
        '链接了 Rust 的 wasm 构建会获得 1 MiB 的栈，与 rustc 自己的 wasm 目标所预留的大小相同；Emscripten 默认的 64 KiB 对按值移动大型结构体的 crate 来说太小，而 wasm 栈溢出会覆盖内存，而不是触发陷阱。调试构建还会加上 `-sSTACK_OVERFLOW_CHECK=1`，让溢出自行报告。配置中指定的大小优先：',
};
