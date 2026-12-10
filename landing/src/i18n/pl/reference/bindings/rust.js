// The reference's "Rust types" page (src/reference/pages/bindings/rust.js) in Polish, keyed by its English.
export default {
    'Rust types': 'Typy Rust',
    'What plain Rust maps to in JavaScript.': 'Odpowiedniki zwykłego kodu Rust po stronie JavaScript.',
    'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.':
        'Czym zwykły kod Rust staje się po stronie JavaScript: klasami, metodami, wolnymi funkcjami oraz typami, które przyjmują i zwracają.',
    '`struct` + `impl` methods: class with methods (`Type::new` → constructor).':
        '`struct` + metody `impl`: klasa z metodami (`Type::new` → konstruktor).',
    'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.':
        'struktura z `Default` (wyprowadzonym przez derive lub `impl Default`) i bez `new`: konstruktor bez argumentów.',
    'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).':
        'funkcja powiązana, która nie zwraca `Self`: funkcja statyczna klasy (`Class.name(..)`).',
    'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.':
        'metoda przyjmująca `self` w strukturze `Clone` lub `Copy`: działa na kopii, więc instancja JS zachowuje swoją wartość; łańcuch wywołań w stylu budowniczego (builder) zwraca nową instancję na każdym kroku.',
    'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.':
        'struktura przekazywana przez wartość (`fn new(params: Params)`): przekaż instancję; jest kopiowana, więc struktura musi być `Clone` lub `Copy`.',
    'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).':
        'struktura generyczna względem jednego `W: Write` lub `R: Read` (`XzWriter<W>`, `XzReader<R>`): klasa strumienia na bajtach w pamięci (zobacz niżej).',
    '`pub` fields on a class: JS properties (read and write).': 'pola `pub` klasy: właściwości JS (odczyt i zapis).',
    'a method returning `Self` or another class: a new JS instance the caller owns.':
        'metoda zwracająca `Self` lub inną klasę: nowa instancja JS, której właścicielem jest wywołujący.',
    'a method returning `&mut Self`: the same instance back, for chaining.':
        'metoda zwracająca `&mut Self`: ta sama instancja z powrotem, do łączenia wywołań w łańcuch.',
    '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).':
        '`fn x(&self) -> T` obok `fn set_x(&mut self, v: T)`: jedna właściwość JS `x` (metoda ustawiająca nie może niczego zwracać).',
    '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.':
        '`pub const` / `pub static` typu i32, f64, bool lub `&str`: stała modułu.',
    '`&str` / `&String` params, `String` returns: JS strings.':
        'parametry `&str` / `&String`, zwracany `String`: ciągi znaków JS.',
    "`&'static str` and `Cow<'_, str>` returns: JS strings (owned on the way out).":
        "zwracane `&'static str` i `Cow<'_, str>`: ciągi znaków JS (przy zwracaniu zamieniane na wartości posiadane).",
    '`i32` / `f64` / `bool`: number / boolean.': '`i32` / `f64` / `bool`: liczba / wartość logiczna.',
    '`i64` / `u64`: `BigInt` (both directions).': '`i64` / `u64`: `BigInt` (w obu kierunkach).',
    '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.':
        'parametry i wartości zwracane `Option<T>`: `null`/`undefined` → `None` na wejściu; `None` → `null` na wyjściu.',
    '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.':
        'parametry `Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>`: `BigInt` (lub liczba będąca bezpieczną liczbą całkowitą) albo tablica typowana, albo `null`/`undefined` dla `None`; tylko parametry.',
    "`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer's `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.":
        '`NonZeroU32`, `NonZeroU64` i pozostałe liczby całkowite `NonZero` jako parametry, także wewnątrz `Option` tam, gdzie przechodzi `Option` zwykłej liczby całkowitej: liczba całkowita (`BigInt` dla 64 bitów); `0` rzuca błąd przed wywołaniem.',
    '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.':
        'zwracany `Result<T, E>`: przy `Err` rzuca `Error` JS; typ błędu, który jest też `AsRef<str>`, umieszcza ten ciąg w `error.code`.',
    '`impl Display`: `toString()`.': '`impl Display`: `toString()`.',
    'free `pub fn`: plain exported function.': 'wolna `pub fn`: zwykła eksportowana funkcja.',
    "`&OtherClass` params: pass the other class's instance.":
        'parametry `&OtherClass`: przekaż instancję tej drugiej klasy.',
    '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.':
        'parametry `&[u8]` / `&[f64]`: `Uint8Array` / `Float64Array`, odczytywane w miejscu w natywnych środowiskach uruchomieniowych i kopiowane raz do pamięci wasm; podtablica zachowuje swoje przesunięcie, inna tablica typowana lub zwykła tablica jest konwertowana, a wszystko inne rzuca błąd.',
    '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).':
        '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (jedna kopia w każdą stronę).',
    "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde's limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.":
        '`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, krotki: tablica JS (głęboka kopia); tablica o stałym rozmiarze wymaga długości podanej literałem, najwyżej 32 (limit serde), więc `[u8; 64]` lub `[u8; SIZE]` powoduje pominięcie funkcji.',
    '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).':
        '`HashMap`/`BTreeMap` z kluczami tekstowymi: obiekt JS (głęboka kopia).',
    '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.':
        '`HashSet`/`BTreeSet`: przyjmowany jest `Set` JS; wartości zwracane przychodzą jako tablica.',
    '`impl Iterator<Item = T>` return: the collected array.': 'zwracany `impl Iterator<Item = T>`: zebrana tablica.',
    '`Option<collection>`: the array/object, or `null`.': '`Option<collection>`: tablica/obiekt albo `null`.',
    'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).':
        'struktura, która wyprowadza `Serialize` + `Deserialize`: zwykły obiekt JS (dane, nie klasa – jej metody pozostają natywne).',
    "a data-carrying `enum` that derives them: serde's own representation (`{ Variant: value }`), reshaped by serde attributes.":
        '`enum` przenoszący dane, który je wyprowadza: własna reprezentacja serde (`{ Variant: value }`), kształtowana przez atrybuty serde.',
    '`Option<record>` / `Option<value object>`: the object, or `null`.':
        '`Option<record>` / `Option<value object>`: obiekt albo `null`.',
    'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.':
        'struktura wewnątrz kolekcji: wymaga `#[derive(Serialize, Deserialize)]`; przechodzi jako JSON.',
    '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.':
        'parametry i wartości zwracane `serde_json::Value`: prawdziwe wartości JS (obiekty/tablice/wartości prymitywne), głęboko kopiowane na granicy.',
    '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).':
        'fabryki, parametry i wartości zwracane `Arc<Class>`: współdzielona własność: kilka uchwytów JS współdzieli jedną instancję, a ostatnie `delete()` ją zwalnia (klasy współdzielone używają metod `&self` i fabryk Arc).',
    '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).':
        'parametr `impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>`: funkcja JS; strona Rust wywołuje ją zwrotnie w trakcie wywołania (argumenty i wynik: liczby, wartości logiczne, ciągi znaków).',
    '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).':
        'parametry i wartości zwracane `embind_rs::JsValue` / `JsFunction`: żywe wartości JS przekazywane przez tożsamość (bez kopii) i funkcje zwrotne do JS; wyjątek rzucony w JS pojawia się jako `Err` (importuj je z `embind_rs`, jedynego importu silnika w kodzie użytkownika).',
    "`#[cfg]` attributes are read against the crate's enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.":
        "Atrybuty `#[cfg]` są odczytywane względem włączonych flag funkcji crate'a: element za włączoną przez Ciebie flagą jest udostępniany, element za wyłączoną flagą nie, a element kompilowany tylko dla niektórych celów (`target_arch`, `target_os` i podobne) jest pomijany na każdym celu, więc jeden most buduje się wszędzie. Typ wyliczeniowy, którego niejawne dyskryminanty przesunęłyby się przez taki wariant, jest pomijany w całości.",
    "A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer's `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type's other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:":
        'Struktura generyczna względem jednego parametru `std::io::Write` lub `std::io::Read` staje się klasą strumienia na bajtach przechowywanych w pamięci. Jej konstruktor przyjmuje argumenty `new` poza strumieniem. `write(bytes)` i `flush()` obiektu zapisującego zwracają dane wyjściowe wytworzone przez to wywołanie, które mogą być puste, gdy koder buforuje; metoda, która konsumuje obiekt zapisujący i oddaje `W`, taka jak `finish()`, zwraca resztę i kończy strumień. Obiekt odczytujący jest budowany z całego wejścia jako `Uint8Array` i oferuje `read(max)`, które zwraca mniej niż `max` bajtów tylko na końcu, oraz `readAll()`. Pozostałe metody `&self` i `&mut self` typu można nadal wywoływać, a wywołanie na zakończonym strumieniu rzuca `<Name> is finished`:',
    "The in-memory input also satisfies a reader's `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.":
        "Wejście w pamięci spełnia też ograniczenia `BufRead` i `Seek` obiektu odczytującego. Obiekt zapisujący z ograniczeniem wykraczającym poza `Write`, `Send`, `Sync` i `'static` (na przykład taki, który musi też implementować `Seek`) nie ma zastępnika w pamięci, więc ten typ jest pomijany.",
    "On a native runtime a `&[u8]` or `&[f64]` parameter is the caller's own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.":
        'W natywnym środowisku uruchomieniowym parametr `&[u8]` lub `&[f64]` jest własnym buforem wywołującego przez czas wywołania: funkcja zwrotna wywołana w jego trakcie nie może do tego bufora zapisywać, przekazywać go ani go zmniejszać.',
    '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.':
        '`JsValue`/`JsFunction` wymagają synchronicznego środowiska uruchomieniowego: natywnego JSI albo wasm `st` w wątku głównym. Za workerem (`useWorker: true`, domyślnie w przeglądarce) funkcje nie mogą przekroczyć granicy, a tożsamość nie przetrwa klonowania strukturalnego, więc tam używaj `serde_json::Value`.',
    'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.':
        'Pełna gramatyka, kontrakt formatu przesyłania i API budowniczego znajdują się w `extensions/rust/crate/README.md`.',
    'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.':
        'Panika Rust wewnątrz bindingu trafia do kodu JavaScript jako `Error` z komunikatem paniki. W wasm instancja jest potem bezużyteczna: zgłoś błąd i uruchom nowy moduł. Traktuj ten błąd jako raport o awarii, a nie błąd, po którym można kontynuować, bo stan jest taki, jaki zostawiła panika.',
    "A wasm build that links Rust gets a 1 MiB stack, the size rustc's own wasm targets reserve; emscripten's default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:":
        "Kompilacja wasm, która linkuje kod Rust, dostaje stos 1 MiB, czyli rozmiar, który rezerwują własne cele wasm narzędzia rustc; domyślne 64 KiB narzędzia Emscripten to za mało dla crate'ów, które przenoszą duże struktury przez wartość, a przepełnienie stosu w wasm nadpisuje pamięć zamiast wywołać pułapkę (trap). Kompilacje debug dodają też `-sSTACK_OVERFLOW_CHECK=1`, więc przepełnienie samo się zgłasza. Rozmiar w konfiguracji ma pierwszeństwo:",
};
