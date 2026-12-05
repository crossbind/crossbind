// The guide's "Rust" page (src/guide/pages/rust.js) in Polish, keyed by its English.
export default {
    Rust: 'Rust',
    'Write Rust next to your C++ and import a .rs file from JavaScript, the way you import a header.':
        'Pisz kod Rust obok kodu C++ i importuj plik .rs w kodzie JavaScript tak samo jak plik nagłówkowy.',
    'Rust binds the way a C++ header does: `struct`s, `impl` blocks and `pub fn`s become classes and functions, with no macros or glue to write. Write the file next to your other native sources and import it.':
        'Kod Rust jest udostępniany tak jak plik nagłówkowy C++: struktury `struct`, bloki `impl` i funkcje `pub fn` stają się klasami i funkcjami, bez makr ani kodu sklejającego do napisania. Napisz plik obok innych źródeł natywnych i zaimportuj go.',
    Setup: 'Konfiguracja',
    'With the default Docker runner, builds for the web, Android, Linux and Windows need no Rust on your machine: cargo runs in the toolchain image. iOS and macOS builds run cargo on your Mac, as every build does under `RUNNER=LOCAL`, so those need `cargo` and the platform targets. Unchanged code does not rebuild.':
        'Z domyślnym runnerem Docker kompilacje dla przeglądarki oraz systemów Android, Linux i Windows nie wymagają łańcucha narzędzi Rust na Twoim komputerze: cargo działa w obrazie łańcucha narzędzi. Kompilacje dla systemów iOS i macOS uruchamiają cargo na komputerze Mac, tak jak każde budowanie z `RUNNER=LOCAL`, więc wymagają `cargo` i celów kompilacji dla tych platform. Niezmieniony kod nie jest budowany ponownie.',
    'The binding layer is one dev dependency. The Vite, Rollup, Webpack and React Native plugins already bring it, so most projects have it:':
        'Warstwa bindingów to jedna zależność deweloperska. Wtyczki Vite, Rollup, Webpack i React Native już ją dostarczają, więc większość projektów ją ma:',
    'Two limits': 'Dwa ograniczenia',
    "`platform: 'wasi'` skips Rust: there is no `wasm32-wasip3` Rust target yet. And under `RUNNER=LOCAL`, the wasm `mt` runtime needs a std built with atomics: with the pinned `rustc`, crossbind downloads one; with any other, it rebuilds std on nightly, which needs `rustup toolchain install nightly --component rust-src` once.":
        "`platform: 'wasi'` pomija kod Rust: nie ma jeszcze celu kompilacji Rust `wasm32-wasip3`. A z `RUNNER=LOCAL` środowisko wasm `mt` wymaga biblioteki std zbudowanej z obsługą operacji atomowych: z przypiętym `rustc` crossbind pobiera gotową, a z każdym innym buduje std ponownie w wersji nightly, co wymaga jednorazowego `rustup toolchain install nightly --component rust-src`.",
    'Import a .rs file': 'Importowanie pliku .rs',
    'Write Rust next to your C++ in `src/native` and import the file like a header:':
        'Pisz kod Rust obok kodu C++ w `src/native` i importuj plik jak plik nagłówkowy:',
    "The bridge reads that file's public items. Crates the file uses go in `packages.cargo` in `crossbind.config.js`, the same map that lets you import a crate directly ([crates.io](/guide/crates-io/)):":
        "Most czyta publiczne elementy tego pliku. Crate'y, których używa plik, trafiają do `packages.cargo` w `crossbind.config.js`, tej samej mapy, która pozwala zaimportować crate bezpośrednio ([crates.io](/guide/crates-io/)):",
    'What plain Rust maps to': 'Na co mapuje się czysty Rust',
    JavaScript: 'JavaScript',
    '`struct` + `impl` methods': '`struct` + metody `impl`',
    'class with methods (`Type::new` becomes the constructor)':
        'klasa z metodami (`Type::new` staje się konstruktorem)',
    '`&str` / `&String` parameters, `String` returns': 'parametry `&str` / `&String`, zwracany `String`',
    strings: 'ciągi znaków',
    '`i32` / `f64` / `bool`': '`i32` / `f64` / `bool`',
    'number / boolean': 'number / boolean',
    '`i64` / `u64`': '`i64` / `u64`',
    '`BigInt`, both directions': '`BigInt` w obu kierunkach',
    '`null` / `undefined` ↔ `None`': '`null` / `undefined` ↔ `None`',
    '`Result<T, E>` returns': 'zwracany `Result<T, E>`',
    'throws an `Error` on `Err`': 'rzuca `Error` przy `Err`',
    'free `pub fn`': 'samodzielna funkcja `pub fn`',
    'plain exported function': 'zwykła eksportowana funkcja',
    '`&OtherClass` parameters': 'parametry `&OtherClass`',
    "pass the other class's instance": 'przekaż instancję tej drugiej klasy',
    'real JS values, deep-copied at the boundary': 'prawdziwe wartości JS, kopiowane głęboko na granicy',
    'shared ownership across several JS handles': 'współdzielona własność między kilkoma uchwytami JS',
    '`embind_rs::JsValue` / `JsFunction`': '`embind_rs::JsValue` / `JsFunction`',
    'live JS values by identity, and callbacks into JS': 'żywe wartości JS według tożsamości i funkcje zwrotne do JS',
    'Slices, collections, serde types and `std::io` streams are in the [full table](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). A function the bridge cannot carry, such as one with more than six parameters (seven for `new`), is left out.':
        'Wycinki, kolekcje, typy serde i strumienie `std::io` są w [pełnej tabeli](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). Funkcja, której most nie potrafi przenieść, na przykład taka z więcej niż sześcioma parametrami (siedmioma dla `new`), jest pomijana.',
    'JsValue and JsFunction need a synchronous runtime':
        'JsValue i JsFunction wymagają synchronicznego środowiska uruchomieniowego',
    'They work on React Native, in a Node.js addon, and in wasm `st` on the page thread (`useWorker: false` in a browser). Behind a worker, the browser default, use `serde_json::Value`: functions cannot cross and identity is lost.':
        'Działają we frameworku React Native, w addonie Node.js i w wasm `st` w wątku strony (`useWorker: false` w przeglądarce). Za workerem, czyli domyślnie w przeglądarce, użyj `serde_json::Value`: funkcje nie mogą przejść, a tożsamość jest tracona.',
    "A panic reaches JavaScript as an `Error` with the panic message. Treat it as a crash: on wasm the instance is unusable afterwards, so start a fresh module. A wasm build that links Rust gets a 1 MiB stack instead of Emscripten's 64 KiB; for more, set `-sSTACK_SIZE` in `targetSpecs` `binary.emccFlags`.":
        'Panika trafia do kodu JavaScript jako `Error` z komunikatem paniki. Traktuj ją jak awarię: w wasm instancja jest potem bezużyteczna, więc uruchom nowy moduł. Kompilacja wasm, która linkuje kod Rust, dostaje stos 1 MiB zamiast domyślnych 64 KiB narzędzia Emscripten; aby uzyskać więcej, ustaw `-sSTACK_SIZE` w `targetSpecs` `binary.emccFlags`.',
    'To ship Rust for other projects to install, publish the crate as a package: see [Publishing packages](/guide/publishing/#rust).':
        'Aby udostępnić kod Rust innym projektom do instalacji, opublikuj crate jako pakiet: zobacz [Publikowanie pakietów](/guide/publishing/#rust).',
    TypeScript: 'TypeScript',
    'A `.rs` import is typed like a header, through `@crossbind/typescript-config`; set it up as in [Runtime API](/guide/runtime-api/#types).':
        'Import `.rs` jest typowany jak plik nagłówkowy, przez `@crossbind/typescript-config`; skonfiguruj go jak na stronie [Runtime API](/guide/runtime-api/#types).',
};
