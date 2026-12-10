// The reference's "Rust types" page (src/reference/pages/bindings/rust.js) in Japanese, keyed by its English.
export default {
    'Rust types': 'Rust の型',
    'What plain Rust maps to in JavaScript.': '通常の Rust が JavaScript で何に対応するか。',
    'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.':
        '通常の Rust が JavaScript で何になるか：クラス、メソッド、フリー関数と、それらが受け取って返す型。',
    '`struct` + `impl` methods: class with methods (`Type::new` → constructor).':
        '`struct` + `impl` のメソッド：メソッドを持つクラス（`Type::new` → コンストラクター）。',
    'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.':
        '`Default` を持ち（derive または `impl Default`）、`new` のない構造体：引数のないコンストラクター。',
    'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).':
        '`Self` を返さない関連関数：クラスの静的関数（`Class.name(..)`）。',
    'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.':
        '`Clone` か `Copy` の構造体で `self` を受け取るメソッド：コピーに対して実行されるので、JS のインスタンスは値を保ちます。ビルダーのチェーンは各段階で新しいインスタンスを返します。',
    'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.':
        '値で渡す構造体（`fn new(params: Params)`）：インスタンスを渡します。コピーされるので、構造体は `Clone` か `Copy` である必要があります。',
    'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).':
        '1 つの `W: Write` か `R: Read` についてジェネリックな構造体（`XzWriter<W>`、`XzReader<R>`）：メモリ上のバイトに対するストリームのクラス（下記を参照）。',
    '`pub` fields on a class: JS properties (read and write).': 'クラスの `pub` フィールド：JS のプロパティ（読み書き可能）。',
    'a method returning `Self` or another class: a new JS instance the caller owns.':
        '`Self` やほかのクラスを返すメソッド：呼び出し元が所有する新しい JS のインスタンス。',
    'a method returning `&mut Self`: the same instance back, for chaining.':
        '`&mut Self` を返すメソッド：チェーンのために同じインスタンスが返ります。',
    '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).':
        '`fn set_x(&mut self, v: T)` と並ぶ `fn x(&self) -> T`：1 つの JS のプロパティ `x`（セッターは何も返してはいけません）。',
    '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.':
        'i32、f64、bool、`&str` の `pub const` / `pub static`：モジュールの定数。',
    '`&str` / `&String` params, `String` returns: JS strings.': '`&str` / `&String` の引数、`String` の戻り値：JS の文字列。',
    "`&'static str` and `Cow<'_, str>` returns: JS strings (owned on the way out).":
        "`&'static str` と `Cow<'_, str>` の戻り値：JS の文字列（返すときに所有権を持つ値になります）。",
    '`i32` / `f64` / `bool`: number / boolean.': '`i32` / `f64` / `bool`：number / boolean。',
    '`i64` / `u64`: `BigInt` (both directions).': '`i64` / `u64`：`BigInt`（双方向）。',
    '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.':
        '`Option<T>` の引数と戻り値：渡すときは `null`/`undefined` → `None`、返すときは `None` → `null`。',
    '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.':
        '`Option<i64>` / `Option<u64>`、`Option<&[u8]>` / `Option<&[f64]>` の引数：`BigInt`（または安全な整数の number）か型付き配列、`None` には `null`/`undefined`。引数のみ。',
    "`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer's `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.":
        '引数としての `NonZeroU32`、`NonZeroU64` とそのほかの `NonZero` 整数（通常の整数の `Option` が渡る場合は `Option` の中でも）：整数（64 ビットでは `BigInt`）。`0` は呼び出しの前に例外を投げます。',
    '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.':
        '`Result<T, E>` の戻り値：`Err` では JS の `Error` を投げます。`AsRef<str>` でもあるエラー型は、その文字列を `error.code` に入れます。',
    '`impl Display`: `toString()`.': '`impl Display`：`toString()`。',
    'free `pub fn`: plain exported function.': 'フリーな `pub fn`：通常のエクスポートされた関数。',
    "`&OtherClass` params: pass the other class's instance.": '`&OtherClass` の引数：ほかのクラスのインスタンスを渡します。',
    '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.':
        '`&[u8]` / `&[f64]` の引数：`Uint8Array` / `Float64Array`。ネイティブのランタイムではその場で読まれ、wasm のメモリには 1 回コピーされます。サブ配列はオフセットを保ち、ほかの型付き配列や通常の配列は変換され、それ以外は例外を投げます。',
    '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).':
        '`Vec<u8>` / `Vec<f64>`：`Uint8Array` / `Float64Array`（各方向に 1 回コピー）。',
    "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde's limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.":
        '`Vec<T>`、`&[T]`、`[T; N]`、`&[T; N]`、タプル：JS の配列（ディープコピー）。固定長配列には 32 以下のリテラルの長さが必要（serde の制限）なので、`[u8; 64]` や `[u8; SIZE]` があると関数は除外されます。',
    '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).':
        '文字列をキーとする `HashMap`/`BTreeMap`：JS のオブジェクト（ディープコピー）。',
    '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.':
        '`HashSet`/`BTreeSet`：JS の `Set` を受け付けます。戻り値は配列として返ります。',
    '`impl Iterator<Item = T>` return: the collected array.': '`impl Iterator<Item = T>` の戻り値：集めた配列。',
    '`Option<collection>`: the array/object, or `null`.': '`Option<collection>`：配列／オブジェクト、または `null`。',
    'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).':
        '`Serialize` + `Deserialize` を derive する構造体：通常の JS のオブジェクト（クラスではなくデータ。メソッドはネイティブのままです）。',
    "a data-carrying `enum` that derives them: serde's own representation (`{ Variant: value }`), reshaped by serde attributes.":
        'それらを derive する、データを持つ `enum`：serde 自身の表現（`{ Variant: value }`）。serde の属性で形を変えられます。',
    '`Option<record>` / `Option<value object>`: the object, or `null`.':
        '`Option<record>` / `Option<value object>`：オブジェクト、または `null`。',
    'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.':
        'コレクションの中の構造体：`#[derive(Serialize, Deserialize)]` が必要で、JSON として渡ります。',
    '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.':
        '`serde_json::Value` の引数と戻り値：実際の JS の値（オブジェクト／配列／プリミティブ）。境界でディープコピーされます。',
    '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).':
        '`Arc<Class>` のファクトリ、引数、戻り値：共有所有権。複数の JS のハンドルが 1 つのインスタンスを共有し、最後の `delete()` がそれを解放します（共有されるクラスは `&self` のメソッドと Arc のファクトリを使います）。',
    '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).':
        '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` の引数：JS の関数。Rust 側は呼び出しの間にそれをコールバックします（引数と結果は数値、真偽値、文字列）。',
    '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).':
        '`embind_rs::JsValue` / `JsFunction` の引数と戻り値：同一性を保った実際の JS の値（コピーなし）と JS へのコールバック。JS での throw は `Err` として現れます（これらは `embind_rs` からインポートします。ユーザーのコードでエンジンからインポートするのはこれだけです）。',
    "`#[cfg]` attributes are read against the crate's enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.":
        '`#[cfg]` 属性は、クレートで有効な feature に照らして読まれます：有効にした feature の背後にあるアイテムはバインドされ、無効な feature の背後にあるものはバインドされず、一部のターゲットでしかコンパイルされないもの（`target_arch`、`target_os` など）はすべてのターゲットで除外されるので、1 つのブリッジがどこでもビルドできます。そのようなバリアントによって暗黙の判別値がずれる列挙型は、全体が除外されます。',
    "A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer's `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type's other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:":
        '1 つの `std::io::Write` か `std::io::Read` の型引数についてジェネリックな構造体は、メモリに保持したバイトに対するストリームのクラスになります。そのコンストラクターは、`new` の引数のうちストリーム以外のものを受け取ります。ライターの `write(bytes)` と `flush()` はその呼び出しが生成した出力を返し、エンコーダーがバッファリングしている間は空のこともあります。`finish()` のように、ライターを消費して `W` を返すメソッドは、残りを返してストリームを終了します。リーダーは入力全体を `Uint8Array` として受け取って作られ、末尾でだけ `max` バイト未満を返す `read(max)` と、`readAll()` を提供します。その型のほかの `&self` と `&mut self` のメソッドは引き続き呼び出せ、終了したストリームに対する呼び出しは `<Name> is finished` を投げます：',
    "The in-memory input also satisfies a reader's `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.":
        "メモリ上の入力は、リーダーの `BufRead` と `Seek` の境界も満たします。`Write`、`Send`、`Sync`、`'static` 以外の境界を持つライター（たとえば `Seek` も必要なライター）にはメモリ上の代替がないので、その型は除外されます。",
    "On a native runtime a `&[u8]` or `&[f64]` parameter is the caller's own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.":
        'ネイティブのランタイムでは、`&[u8]` や `&[f64]` の引数は、呼び出しの間は呼び出し元自身のバッファーです：その呼び出しが行うコールバックは、そのバッファーに書き込んだり、転送したり、縮小したりしてはいけません。',
    '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.':
        '`JsValue`/`JsFunction` には同期的なランタイムが必要です：ネイティブの JSI か、メインスレッドでの wasm の `st` です。ワーカーの背後（ブラウザーの既定である `useWorker: true`）では、関数は境界を越えられず、同一性は構造化複製で失われるので、そこでは `serde_json::Value` を使ってください。',
    'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.':
        '完全な文法、ワイヤーの契約、ビルダー API は `extensions/rust/crate/README.md` にあります。',
    'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.':
        'バインディング内での Rust のパニックは、パニックのメッセージを持つ `Error` として JavaScript に届きます。wasm では、その後インスタンスは使えなくなります：エラーを報告し、新しいモジュールを開始してください。状態はパニックが残したままなので、このエラーは回復可能な失敗ではなく、クラッシュレポートとして扱ってください。',
    "A wasm build that links Rust gets a 1 MiB stack, the size rustc's own wasm targets reserve; emscripten's default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:":
        'Rust をリンクする wasm のビルドには、rustc 自身の wasm ターゲットが確保するサイズである 1 MiB のスタックが与えられます。emscripten の既定の 64 KiB は、大きな構造体を値で移動するクレートには小さすぎ、wasm のスタックオーバーフローはトラップせずにメモリを上書きします。デバッグビルドでは `-sSTACK_OVERFLOW_CHECK=1` も追加されるので、オーバーフローは自ら報告されます。設定でサイズを指定すると、そちらが優先されます：',
};
