// The reference's "Rust types" page (src/reference/pages/bindings/rust.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Rust types': 'Rust 型別',
    'What plain Rust maps to in JavaScript.': '一般 Rust 在 JavaScript 中對應到什麼。',
    'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.':
        '一般 Rust 在 JavaScript 中會變成什麼：類別、方法、自由函式，以及它們接受和回傳的型別。',
    '`struct` + `impl` methods: class with methods (`Type::new` → constructor).':
        '`struct` + `impl` 方法：帶有方法的類別（`Type::new` → 建構子）。',
    'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.':
        '帶有 `Default`（衍生或 `impl Default`）且沒有 `new` 的結構：沒有引數的建構子。',
    'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).':
        '不回傳 `Self` 的關聯函式：類別上的靜態函式（`Class.name(..)`）。',
    'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.':
        '在 `Clone` 或 `Copy` 結構上接受 `self` 的方法：在副本上執行，因此 JS 實例會保持原值；建構器鏈的每一步都會回傳一個新實例。',
    'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.':
        '以傳值方式傳遞的結構（`fn new(params: Params)`）：傳入實例；它會被複製，因此該結構必須是 `Clone` 或 `Copy`。',
    'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).':
        '以一個 `W: Write` 或 `R: Read` 為泛型參數的結構（`XzWriter<W>`、`XzReader<R>`）：以記憶體中位元組為基礎的串流類別（見下文）。',
    '`pub` fields on a class: JS properties (read and write).': '類別上的 `pub` 欄位：JS 屬性（可讀寫）。',
    'a method returning `Self` or another class: a new JS instance the caller owns.':
        '回傳 `Self` 或另一個類別的方法：由呼叫者擁有的新 JS 實例。',
    'a method returning `&mut Self`: the same instance back, for chaining.': '回傳 `&mut Self` 的方法：回傳同一個實例，用於鏈式呼叫。',
    '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).':
        '`fn x(&self) -> T` 與 `fn set_x(&mut self, v: T)` 並存：一個 JS 屬性 `x`（setter 必須不回傳任何值）。',
    '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.':
        'i32、f64、bool 或 `&str` 型別的 `pub const` / `pub static`：模組常數。',
    '`&str` / `&String` params, `String` returns: JS strings.': '`&str` / `&String` 參數、`String` 回傳值：JS 字串。',
    "`&'static str` and `Cow<'_, str>` returns: JS strings (owned on the way out).":
        "`&'static str` 和 `Cow<'_, str>` 回傳值：JS 字串（傳出時取得擁有權）。",
    '`i32` / `f64` / `bool`: number / boolean.': '`i32` / `f64` / `bool`：number / boolean。',
    '`i64` / `u64`: `BigInt` (both directions).': '`i64` / `u64`：`BigInt`（雙向）。',
    '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.':
        '`Option<T>` 參數和回傳值：傳入時 `null`/`undefined` → `None`；傳出時 `None` → `null`。',
    '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.':
        '`Option<i64>` / `Option<u64>`、`Option<&[u8]>` / `Option<&[f64]>` 參數：`BigInt`（或安全整數範圍內的 number）或型別陣列，`None` 則用 `null`/`undefined`；僅限參數。',
    "`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer's `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.":
        '作為參數的 `NonZeroU32`、`NonZeroU64` 和其他 `NonZero` 整數，在一般整數的 `Option` 可以傳遞的地方，也可以放在 `Option` 中：傳入整數（64 位元時為 `BigInt`）；`0` 會在呼叫之前拋出例外。',
    '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.':
        '`Result<T, E>` 回傳值：遇到 `Err` 時拋出 JS `Error`；同時實作了 `AsRef<str>` 的錯誤型別會把該字串放在 `error.code` 上。',
    '`impl Display`: `toString()`.': '`impl Display`：`toString()`。',
    'free `pub fn`: plain exported function.': '自由的 `pub fn`：一般的匯出函式。',
    "`&OtherClass` params: pass the other class's instance.": '`&OtherClass` 參數：傳入另一個類別的實例。',
    '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.':
        '`&[u8]` / `&[f64]` 參數：`Uint8Array` / `Float64Array`，在原生執行環境中就地讀取，在 wasm 中則複製一次到 wasm 記憶體；子陣列會保留其位移，其他型別陣列或一般陣列會被轉換，其他任何值都會拋出例外。',
    '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).':
        '`Vec<u8>` / `Vec<f64>`：`Uint8Array` / `Float64Array`（每個方向複製一次）。',
    "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde's limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.":
        '`Vec<T>`、`&[T]`、`[T; N]`、`&[T; N]`、元組：JS 陣列（深層複製）；固定長度的陣列需要不超過 32 的常值長度（serde 的限制），因此 `[u8; 64]` 或 `[u8; SIZE]` 會讓該函式被略過。',
    '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).': '以字串為鍵的 `HashMap`/`BTreeMap`：JS 物件（深層複製）。',
    '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.':
        '`HashSet`/`BTreeSet`：接受 JS `Set`；回傳值會以陣列形式傳回。',
    '`impl Iterator<Item = T>` return: the collected array.': '`impl Iterator<Item = T>` 回傳值：收集後的陣列。',
    '`Option<collection>`: the array/object, or `null`.': '`Option<collection>`：陣列/物件，或 `null`。',
    'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).':
        '衍生了 `Serialize` + `Deserialize` 的結構：一般 JS 物件（資料，而不是類別——其方法仍留在原生端）。',
    "a data-carrying `enum` that derives them: serde's own representation (`{ Variant: value }`), reshaped by serde attributes.":
        '衍生了它們、攜帶資料的 `enum`：serde 自己的表示形式（`{ Variant: value }`），可由 serde 屬性調整結構。',
    '`Option<record>` / `Option<value object>`: the object, or `null`.':
        '`Option<record>` / `Option<value object>`：該物件，或 `null`。',
    'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.':
        '集合中的結構：需要 `#[derive(Serialize, Deserialize)]`；它以 JSON 形式傳遞。',
    '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.':
        '`serde_json::Value` 參數和回傳值：真正的 JS 值（物件/陣列/原始值），在邊界處深層複製。',
    '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).':
        '`Arc<Class>` 工廠函式、參數和回傳值：共享擁有權：多個 JS handle 共同擁有一個實例，最後一次 `delete()` 會釋放它（共享的類別使用 `&self` 方法和 Arc 工廠函式）。',
    '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).':
        '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` 參數：JS 函式；Rust 端會在呼叫期間回呼它（引數和結果：數字、布林值、字串）。',
    '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).':
        '`embind_rs::JsValue` / `JsFunction` 參數和回傳值：依同一性傳遞的即時 JS 值（不複製），以及回呼到 JS 的函式；JS 拋出的例外會以 `Err` 呈現（從 `embind_rs` 匯入它們，這是使用者程式碼中唯一需要的引擎匯入）。',
    "`#[cfg]` attributes are read against the crate's enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.":
        '`#[cfg]` 屬性會依照 crate 啟用的 feature 讀取：你啟用的 feature 背後的項目會被綁定，停用的 feature 背後的項目不會；只在部分目標上編譯的項目（`target_arch`、`target_os` 等）在所有目標上都會被略過，這樣同一個橋接層才能在每個平台上建置。如果某個列舉的隱含判別值會因這樣的變體而偏移，整個列舉都會被略過。',
    "A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer's `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type's other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:":
        '以單一 `std::io::Write` 或 `std::io::Read` 為泛型參數的結構，會成為以記憶體中位元組為基礎的串流類別。它的建構子接受 `new` 中除了串流以外的引數。寫入器的 `write(bytes)` 和 `flush()` 會回傳該次呼叫產生的輸出，在編碼器緩衝期間可能為空；消耗寫入器並交回 `W` 的方法（例如 `finish()`）會回傳剩餘的輸出並結束串流。讀取器由作為 `Uint8Array` 的完整輸入建立，提供 `read(max)`（只有到達結尾時才會回傳少於 `max` 的位元組）和 `readAll()`。該型別的其他 `&self` 和 `&mut self` 方法仍然可以呼叫，在已結束的串流上呼叫會拋出 `<Name> is finished`：',
    "The in-memory input also satisfies a reader's `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.":
        "記憶體中的輸入也滿足讀取器的 `BufRead` 和 `Seek` 約束。約束超出 `Write`、`Send`、`Sync` 和 `'static` 的寫入器（例如同時要求 `Seek` 的寫入器）沒有記憶體中的替代品，因此該型別會被略過。",
    "On a native runtime a `&[u8]` or `&[f64]` parameter is the caller's own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.":
        '在原生執行環境中，`&[u8]` 或 `&[f64]` 參數在呼叫期間就是呼叫者自己的緩衝區：呼叫中發起的回呼不得寫入、轉移或縮小該緩衝區。',
    '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.':
        '`JsValue`/`JsFunction` 需要同步的執行環境：原生 JSI，或主執行緒上的 wasm `st`。在 worker 後方（`useWorker: true`，瀏覽器的預設方式），函式無法跨越邊界，同一性也無法在結構化複製後保留，因此在那裡請使用 `serde_json::Value`。',
    'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.':
        '完整的語法、傳輸約定和建構器 API 請見 `extensions/rust/crate/README.md`。',
    'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.':
        '綁定中的 Rust panic 會以帶有 panic 訊息的 `Error` 到達 JavaScript。在 wasm 上，實例之後將無法使用：請回報錯誤並啟動一個新的模組。請把這個錯誤當作當機報告，而不是可以復原的失敗，因為狀態就是 panic 留下的樣子。',
    "A wasm build that links Rust gets a 1 MiB stack, the size rustc's own wasm targets reserve; emscripten's default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:":
        '連結了 Rust 的 wasm 建置會取得 1 MiB 的堆疊，與 rustc 自己的 wasm 目標所保留的大小相同；Emscripten 預設的 64 KiB 對以傳值方式移動大型結構的 crate 來說太小，而 wasm 堆疊溢位會覆寫記憶體，而不是觸發 trap。除錯版本的建置還會加上 `-sSTACK_OVERFLOW_CHECK=1`，讓溢位自行回報。設定中指定的大小優先：',
};
