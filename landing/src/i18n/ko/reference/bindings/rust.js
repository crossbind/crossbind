// The reference's "Rust types" page (src/reference/pages/bindings/rust.js) in Korean, keyed by its English.
export default {
    'Rust types': 'Rust 타입',
    'What plain Rust maps to in JavaScript.': '일반 Rust가 JavaScript에서 대응되는 것.',
    'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.':
        '일반 Rust가 JavaScript에서 되는 것: 클래스, 메서드, 자유 함수, 그리고 그것들이 받고 반환하는 타입.',
    '`struct` + `impl` methods: class with methods (`Type::new` → constructor).':
        '`struct` + `impl` 메서드: 메서드가 있는 클래스(`Type::new` → 생성자).',
    'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.':
        '`new` 없이 `Default`(derive 또는 `impl Default`)가 있는 구조체: 인자 없는 생성자.',
    'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).':
        '`Self`를 반환하지 않는 연관 함수: 클래스의 정적 함수(`Class.name(..)`).',
    'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.':
        '`Clone`이나 `Copy` 구조체에서 `self`를 받는 메서드: 복사본에서 실행되므로 JS 인스턴스는 값을 유지하며, 빌더 체인은 단계마다 새 인스턴스를 반환합니다.',
    'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.':
        '값으로 전달되는 구조체(`fn new(params: Params)`): 인스턴스를 넘기세요. 인스턴스는 복사되므로 구조체는 `Clone`이나 `Copy`여야 합니다.',
    'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).':
        '`W: Write`나 `R: Read` 하나에 대해 제네릭인 구조체(`XzWriter<W>`, `XzReader<R>`): 메모리 안의 바이트를 다루는 스트림 클래스(아래 참고).',
    '`pub` fields on a class: JS properties (read and write).': '클래스의 `pub` 필드: JS 프로퍼티(읽기와 쓰기).',
    'a method returning `Self` or another class: a new JS instance the caller owns.':
        '`Self`나 다른 클래스를 반환하는 메서드: 호출자가 소유하는 새 JS 인스턴스.',
    'a method returning `&mut Self`: the same instance back, for chaining.':
        '`&mut Self`를 반환하는 메서드: 체이닝을 위해 같은 인스턴스를 돌려줍니다.',
    '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).':
        '`fn set_x(&mut self, v: T)` 옆의 `fn x(&self) -> T`: JS 프로퍼티 `x` 하나(setter는 아무것도 반환하지 않아야 함).',
    '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.':
        'i32, f64, bool 또는 `&str`의 `pub const` / `pub static`: 모듈 상수.',
    '`&str` / `&String` params, `String` returns: JS strings.': '`&str` / `&String` 매개변수, `String` 반환값: JS 문자열.',
    "`&'static str` and `Cow<'_, str>` returns: JS strings (owned on the way out).":
        "`&'static str`과 `Cow<'_, str>` 반환값: JS 문자열(나갈 때 소유됨).",
    '`i32` / `f64` / `bool`: number / boolean.': '`i32` / `f64` / `bool`: 숫자 / 불리언.',
    '`i64` / `u64`: `BigInt` (both directions).': '`i64` / `u64`: `BigInt`(양방향).',
    '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.':
        '`Option<T>` 매개변수와 반환값: 들어올 때 `null`/`undefined` → `None`, 나갈 때 `None` → `null`.',
    '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.':
        '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` 매개변수: `BigInt`(또는 안전한 정수 범위의 숫자)나 형식화 배열, `None`이면 `null`/`undefined`. 매개변수에만 해당합니다.',
    "`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer's `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.":
        '`NonZeroU32`, `NonZeroU64`, 그 밖의 `NonZero` 정수 매개변수(일반 정수의 `Option`이 전달되는 곳에서는 `Option` 안에서도): 정수(64비트는 `BigInt`). `0`은 호출 전에 예외를 던집니다.',
    '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.':
        '`Result<T, E>` 반환값: `Err`이면 JS `Error`를 던집니다. `AsRef<str>`이기도 한 오류 타입은 그 문자열을 `error.code`에 넣습니다.',
    '`impl Display`: `toString()`.': '`impl Display`: `toString()`.',
    'free `pub fn`: plain exported function.': '자유 `pub fn`: 일반 내보낸 함수.',
    "`&OtherClass` params: pass the other class's instance.": '`&OtherClass` 매개변수: 다른 클래스의 인스턴스를 넘깁니다.',
    '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.':
        '`&[u8]` / `&[f64]` 매개변수: `Uint8Array` / `Float64Array`. 네이티브 런타임에서는 제자리에서 읽고 wasm 메모리에는 한 번 복사됩니다. subarray는 오프셋을 유지하고, 다른 형식화 배열이나 일반 배열은 변환되며, 그 밖의 것은 예외를 던집니다.',
    '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).':
        '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array`(방향마다 복사 한 번).',
    "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde's limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.":
        '`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, 튜플: JS 배열(깊은 복사). 고정 배열은 길이가 32 이하의 리터럴이어야 하므로(serde의 제한), `[u8; 64]`나 `[u8; SIZE]`가 있으면 그 함수는 제외됩니다.',
    '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).': '문자열 키를 쓰는 `HashMap`/`BTreeMap`: JS 객체(깊은 복사).',
    '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.':
        '`HashSet`/`BTreeSet`: JS `Set`을 받으며, 반환값은 배열로 돌아옵니다.',
    '`impl Iterator<Item = T>` return: the collected array.': '`impl Iterator<Item = T>` 반환값: 수집된 배열.',
    '`Option<collection>`: the array/object, or `null`.': '`Option<collection>`: 배열/객체 또는 `null`.',
    'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).':
        '`Serialize` + `Deserialize`를 derive하는 구조체: 일반 JS 객체(클래스가 아닌 데이터이며, 메서드는 네이티브에 남음).',
    "a data-carrying `enum` that derives them: serde's own representation (`{ Variant: value }`), reshaped by serde attributes.":
        '그것들을 derive하는, 데이터를 담는 `enum`: serde 자체 표현(`{ Variant: value }`)이며, serde 속성으로 형태가 바뀝니다.',
    '`Option<record>` / `Option<value object>`: the object, or `null`.':
        '`Option<record>` / `Option<value object>`: 객체 또는 `null`.',
    'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.':
        '컬렉션 안의 구조체: `#[derive(Serialize, Deserialize)]`가 필요하며, JSON으로 전달됩니다.',
    '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.':
        '`serde_json::Value` 매개변수와 반환값: 경계에서 깊은 복사되는 실제 JS 값(객체/배열/원시 값).',
    '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).':
        '`Arc<Class>` 팩토리, 매개변수, 반환값: 공유 소유권. 여러 JS 핸들이 인스턴스 하나를 함께 소유하며, 마지막 `delete()`가 이를 해제합니다(공유 클래스는 `&self` 메서드와 Arc 팩토리를 씀).',
    '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).':
        '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` 매개변수: JS 함수. Rust 쪽이 호출 중에 이를 다시 호출합니다(인자와 결과: 숫자, 불리언, 문자열).',
    '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).':
        '`embind_rs::JsValue` / `JsFunction` 매개변수와 반환값: 동일성을 유지하는(복사 없는) 살아 있는 JS 값과 JS로의 콜백. JS에서 던진 예외는 `Err`로 나타납니다(사용자 코드에서 유일한 엔진 가져오기인 `embind_rs`에서 가져오세요).',
    "`#[cfg]` attributes are read against the crate's enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.":
        '`#[cfg]` 속성은 크레이트에서 활성화된 feature를 기준으로 읽힙니다. 활성화한 feature 뒤의 항목은 바인딩되고, 비활성화된 feature 뒤의 항목은 바인딩되지 않으며, 일부 타깃에서만 컴파일되는 항목(`target_arch`, `target_os` 등)은 모든 타깃에서 제외되므로 하나의 브리지가 모든 곳에서 빌드됩니다. 그런 변형 때문에 암시적 판별값이 밀리는 열거형은 통째로 제외됩니다.',
    "A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer's `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type's other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:":
        '`std::io::Write`나 `std::io::Read` 매개변수 하나에 대해 제네릭인 구조체는 메모리에 담긴 바이트를 다루는 스트림 클래스가 됩니다. 생성자는 스트림을 제외한 `new`의 인자를 받습니다. writer의 `write(bytes)`와 `flush()`는 그 호출이 만든 출력을 반환하며, 인코더가 버퍼링하는 동안에는 비어 있을 수 있습니다. `finish()`처럼 writer를 소비하고 `W`를 돌려주는 메서드는 나머지를 반환하고 스트림을 끝냅니다. reader는 전체 입력을 `Uint8Array`로 받아 만들어지며, 끝에서만 `max`바이트보다 적게 반환하는 `read(max)`와 `readAll()`을 제공합니다. 타입의 다른 `&self`, `&mut self` 메서드는 계속 호출할 수 있으며, 끝난 스트림에 호출하면 `<Name> is finished`를 던집니다.',
    "The in-memory input also satisfies a reader's `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.":
        "메모리 안의 입력은 reader의 `BufRead`와 `Seek` 바운드도 충족합니다. `Write`, `Send`, `Sync`, `'static` 이외의 바운드가 있는 writer(예를 들어 `Seek`도 해야 하는 writer)는 메모리 안에서 대신할 것이 없으므로, 그 타입은 제외됩니다.",
    "On a native runtime a `&[u8]` or `&[f64]` parameter is the caller's own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.":
        '네이티브 런타임에서 `&[u8]`이나 `&[f64]` 매개변수는 호출 동안 호출자 자신의 버퍼입니다. 호출이 실행하는 콜백은 그 버퍼에 쓰거나, 전송하거나, 줄여서는 안 됩니다.',
    '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.':
        '`JsValue`/`JsFunction`에는 동기 런타임이 필요합니다. 네이티브 JSI, 또는 메인 스레드의 wasm `st`입니다. 워커 뒤에서는(`useWorker: true`, 브라우저 기본값) 함수가 경계를 넘을 수 없고 구조화된 복제에서 동일성이 유지되지 않으므로, 그곳에서는 `serde_json::Value`를 쓰세요.',
    'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.':
        '전체 문법, 전송 계약, 빌더 API는 `extensions/rust/crate/README.md`에 있습니다.',
    'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.':
        '바인딩 안의 Rust 패닉은 패닉 메시지를 담은 `Error`로 JavaScript에 도달합니다. wasm에서는 그 뒤로 인스턴스를 쓸 수 없으므로, 오류를 보고하고 새 모듈을 시작하세요. 상태는 패닉이 남긴 그대로이므로, 이 오류는 복구 가능한 실패가 아니라 비정상 종료 보고로 다루세요.',
    "A wasm build that links Rust gets a 1 MiB stack, the size rustc's own wasm targets reserve; emscripten's default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:":
        'Rust를 링크하는 wasm 빌드는 rustc 자체 wasm 타깃이 예약하는 크기인 1 MiB 스택을 받습니다. emscripten의 기본값 64 KiB는 큰 구조체를 값으로 옮기는 크레이트에는 너무 작고, wasm 스택 오버플로는 트랩 대신 메모리를 덮어씁니다. 디버그 빌드는 `-sSTACK_OVERFLOW_CHECK=1`도 추가하므로 오버플로가 스스로 보고됩니다. 설정에 지정한 크기가 우선합니다.',
};
