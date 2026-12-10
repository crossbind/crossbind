// The reference's "Rust types" page (src/reference/pages/bindings/rust.js) in Russian, keyed by its English.
export default {
    'Rust types': 'Типы Rust',
    'What plain Rust maps to in JavaScript.': 'Во что обычный Rust превращается в JavaScript.',
    'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.':
        'Во что обычный Rust превращается в JavaScript: классы, методы, свободные функции и типы, которые они принимают и возвращают.',
    '`struct` + `impl` methods: class with methods (`Type::new` → constructor).':
        '`struct` + методы `impl`: класс с методами (`Type::new` → конструктор).',
    'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.':
        'структура с `Default` (выведенным или `impl Default`) и без `new`: конструктор без аргументов.',
    'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).':
        'ассоциированная fn, которая не возвращает `Self`: статическая функция класса (`Class.name(..)`).',
    'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.':
        'метод, принимающий `self`, у структуры `Clone` или `Copy`: выполняется на копии, поэтому экземпляр JS сохраняет своё значение; цепочка builder на каждом шаге возвращает новый экземпляр.',
    'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.':
        'структура, передаваемая по значению (`fn new(params: Params)`): передайте экземпляр; он копируется, поэтому структура должна быть `Clone` или `Copy`.',
    'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).':
        'структура, обобщённая по одному `W: Write` или `R: Read` (`XzWriter<W>`, `XzReader<R>`): класс потока данных над байтами в памяти (см. ниже).',
    '`pub` fields on a class: JS properties (read and write).': 'поля `pub` класса: свойства JS (чтение и запись).',
    'a method returning `Self` or another class: a new JS instance the caller owns.':
        'метод, возвращающий `Self` или другой класс: новый экземпляр JS, которым владеет вызывающий код.',
    'a method returning `&mut Self`: the same instance back, for chaining.':
        'метод, возвращающий `&mut Self`: тот же экземпляр, для цепочек вызовов.',
    '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).':
        '`fn x(&self) -> T` рядом с `fn set_x(&mut self, v: T)`: одно свойство JS `x` (сеттер не должен ничего возвращать).',
    '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.':
        '`pub const` / `pub static` типа i32, f64, bool или `&str`: константа модуля.',
    '`&str` / `&String` params, `String` returns: JS strings.':
        'параметры `&str` / `&String`, возврат `String`: строки JS.',
    "`&'static str` and `Cow<'_, str>` returns: JS strings (owned on the way out).":
        "возврат `&'static str` и `Cow<'_, str>`: строки JS (при выходе копируются во владение).",
    '`i32` / `f64` / `bool`: number / boolean.': '`i32` / `f64` / `bool`: number / boolean.',
    '`i64` / `u64`: `BigInt` (both directions).': '`i64` / `u64`: `BigInt` (в обе стороны).',
    '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.':
        'параметры и возвращаемые значения `Option<T>`: `null`/`undefined` → `None` на входе; `None` → `null` на выходе.',
    '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.':
        'параметры `Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>`: `BigInt` (или number в пределах безопасных целых) либо типизированный массив, или `null`/`undefined` для `None`; только параметры.',
    "`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer's `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.":
        '`NonZeroU32`, `NonZeroU64` и другие целые `NonZero` как параметры, в том числе внутри `Option` там, где передаётся `Option` обычного целого: целое число (`BigInt` для 64 бит); `0` выбрасывает ошибку до вызова.',
    '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.':
        'возврат `Result<T, E>`: при `Err` выбрасывает `Error` JS; тип ошибки, который также реализует `AsRef<str>`, помещает эту строку в `error.code`.',
    '`impl Display`: `toString()`.': '`impl Display`: `toString()`.',
    'free `pub fn`: plain exported function.': 'свободная `pub fn`: обычная экспортированная функция.',
    "`&OtherClass` params: pass the other class's instance.":
        'параметры `&OtherClass`: передайте экземпляр другого класса.',
    '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.':
        'параметры `&[u8]` / `&[f64]`: `Uint8Array` / `Float64Array`, которые в нативных средах выполнения читаются на месте, а в память wasm копируются один раз; subarray сохраняет своё смещение, другой типизированный массив или обычный массив преобразуется, всё остальное выбрасывает ошибку.',
    '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).':
        '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (по одной копии в каждую сторону).',
    "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde's limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.":
        '`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, кортежи: массив JS (глубокая копия); массиву фиксированного размера нужна литеральная длина не больше 32 (ограничение serde), поэтому `[u8; 64]` или `[u8; SIZE]` исключает функцию.',
    '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).':
        '`HashMap`/`BTreeMap` со строковыми ключами: объект JS (глубокая копия).',
    '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.':
        '`HashSet`/`BTreeSet`: принимается `Set` JS; возвращаемые значения приходят как массив.',
    '`impl Iterator<Item = T>` return: the collected array.': 'возврат `impl Iterator<Item = T>`: собранный массив.',
    '`Option<collection>`: the array/object, or `null`.': '`Option<collection>`: массив/объект или `null`.',
    'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).':
        'структура, которая выводит `Serialize` + `Deserialize`: обычный объект JS (данные, а не класс: её методы остаются нативными).',
    "a data-carrying `enum` that derives them: serde's own representation (`{ Variant: value }`), reshaped by serde attributes.":
        '`enum` с данными, который их выводит: собственное представление serde (`{ Variant: value }`), изменяемое атрибутами serde.',
    '`Option<record>` / `Option<value object>`: the object, or `null`.':
        '`Option<record>` / `Option<value object>`: объект или `null`.',
    'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.':
        'структура внутри коллекции: нужен `#[derive(Serialize, Deserialize)]`; она передаётся как JSON.',
    '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.':
        'параметры и возвращаемые значения `serde_json::Value`: настоящие значения JS (объекты/массивы/примитивы), глубоко копируемые на границе.',
    '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).':
        'фабрики, параметры и возвращаемые значения `Arc<Class>`: совместное владение: несколько дескрипторов JS совместно владеют одним экземпляром, последний `delete()` освобождает его (разделяемые классы используют методы `&self` и фабрики Arc).',
    '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).':
        'параметр `impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>`: функция JS; сторона Rust вызывает её во время вызова (аргументы и результат: числа, логические значения, строки).',
    '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).':
        'параметры и возвращаемые значения `embind_rs::JsValue` / `JsFunction`: живые значения JS с сохранением идентичности (без копии) и колбэки в JS; исключение JS приходит как `Err` (импортируйте их из `embind_rs`\u00a0— это единственный импорт движка в пользовательском коде).',
    "`#[cfg]` attributes are read against the crate's enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.":
        'Атрибуты `#[cfg]` читаются с учётом включённых features крейта: элемент за включённой вами feature доступен, за выключенной\u00a0— нет, а элемент, который компилируют только некоторые цели (`target_arch`, `target_os` и подобные), пропускается на всех целях, чтобы один мост собирался везде. Перечисление, неявные дискриминанты которого сдвинулись бы из-за такого варианта, пропускается целиком.',
    "A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer's `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type's other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:":
        'Структура, обобщённая по одному параметру `std::io::Write` или `std::io::Read`, становится классом потока данных над байтами в памяти. Её конструктор принимает аргументы `new`, кроме потока. `write(bytes)` и `flush()` записывающего потока возвращают вывод, который произвёл этот вызов и который может быть пустым, пока кодировщик буферизует данные; метод, который поглощает записывающий поток и возвращает `W`, например `finish()`, возвращает остаток и завершает поток. Читающий поток строится из всего входа в виде `Uint8Array` и предлагает `read(max)`, который возвращает меньше `max` байт только в конце, и `readAll()`. Остальные методы `&self` и `&mut self` типа по-прежнему можно вызывать, а вызов на завершённом потоке выбрасывает `<Name> is finished`:',
    "The in-memory input also satisfies a reader's `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.":
        "Вход в памяти также удовлетворяет ограничениям `BufRead` и `Seek` читающего потока. У записывающего потока с ограничениями сверх `Write`, `Send`, `Sync` и `'static` (например, если он должен поддерживать ещё и `Seek`) нет замены в памяти, поэтому такой тип пропускается.",
    "On a native runtime a `&[u8]` or `&[f64]` parameter is the caller's own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.":
        'В нативной среде выполнения параметр `&[u8]` или `&[f64]`\u00a0— это собственный буфер вызывающего кода на время вызова: колбэк, который делает этот вызов, не должен записывать в этот буфер, передавать или уменьшать его.',
    '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.':
        '`JsValue`/`JsFunction` нужна синхронная среда выполнения: нативный JSI или wasm `st` в основном потоке. За worker (`useWorker: true`, по умолчанию в браузере) функции не могут пересечь границу, а идентичность не переживает структурированного клонирования, поэтому там используйте `serde_json::Value`.',
    'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.':
        'Полная грамматика, формат передачи и API builder описаны в `extensions/rust/crate/README.md`.',
    'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.':
        'Паника Rust внутри биндинга приходит в JavaScript как `Error` с сообщением паники. На wasm экземпляр после этого непригоден: сообщите об ошибке и запустите новый модуль. Считайте эту ошибку отчётом об аварии, а не восстановимым сбоем, поскольку состояние\u00a0— это то, что оставила паника.',
    "A wasm build that links Rust gets a 1 MiB stack, the size rustc's own wasm targets reserve; emscripten's default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:":
        'Wasm-сборка, которая линкует Rust, получает стек 1 MiB\u00a0— столько резервируют собственные wasm-цели rustc; значение Emscripten по умолчанию, 64 KiB, слишком мало для крейтов, которые перемещают большие структуры по значению, а переполнение стека wasm перезаписывает память вместо ловушки. Отладочные сборки также добавляют `-sSTACK_OVERFLOW_CHECK=1`, чтобы переполнение сообщало о себе. Размер в конфигурации имеет приоритет:',
};
