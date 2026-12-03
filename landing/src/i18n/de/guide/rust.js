// The guide's "Rust" page (src/guide/pages/rust.js) in German, keyed by its English.
export default {
    Rust: 'Rust',
    'Write Rust next to your C++ and import a .rs file from JavaScript, the way you import a header.':
        'Schreibe Rust neben dein C++ und importiere eine .rs-Datei aus JavaScript, so wie du eine Header-Datei importierst.',
    'Rust binds the way a C++ header does: `struct`s, `impl` blocks and `pub fn`s become classes and functions, with no macros or glue to write. Write the file next to your other native sources and import it.':
        'Rust wird so verfügbar wie eine C++-Header-Datei: `struct`s, `impl`-Blöcke und `pub fn`s werden zu Klassen und Funktionen, ohne Makros oder Glue-Code, den du schreiben musst. Schreibe die Datei neben deinen übrigen nativen Quellcode und importiere sie.',
    Setup: 'Einrichtung',
    'With the default Docker runner, builds for the web, Android, Linux and Windows need no Rust on your machine: cargo runs in the toolchain image. iOS and macOS builds run cargo on your Mac, as every build does under `RUNNER=LOCAL`, so those need `cargo` and the platform targets. Unchanged code does not rebuild.':
        'Mit dem standardmäßigen Docker-Runner brauchen Builds für Web, Android, Linux und Windows kein Rust auf deinem Rechner: cargo läuft im Toolchain-Image. iOS- und macOS-Builds führen cargo auf deinem Mac aus, wie jeder Build unter `RUNNER=LOCAL`, daher brauchen sie `cargo` und die Plattformziele. Unveränderter Code wird nicht neu gebaut.',
    'The binding layer is one dev dependency. The Vite, Rollup, Webpack and React Native plugins already bring it, so most projects have it:':
        'Die Binding-Schicht ist eine Entwicklungsabhängigkeit. Die Plugins für Vite, Rollup, Webpack und React Native bringen sie bereits mit, daher haben die meisten Projekte sie:',
    'Two limits': 'Zwei Grenzen',
    "`platform: 'wasi'` skips Rust: there is no `wasm32-wasip3` Rust target yet. And under `RUNNER=LOCAL`, the wasm `mt` runtime needs a std built with atomics: with the pinned `rustc`, crossbind downloads one; with any other, it rebuilds std on nightly, which needs `rustup toolchain install nightly --component rust-src` once.":
        "`platform: 'wasi'` überspringt Rust: Es gibt noch kein Rust-Ziel `wasm32-wasip3`. Und unter `RUNNER=LOCAL` braucht die wasm-Laufzeit `mt` eine mit Atomics gebaute std: Mit dem festgelegten `rustc` lädt crossbind eine herunter; mit jedem anderen baut es die std mit nightly neu, wofür einmal `rustup toolchain install nightly --component rust-src` nötig ist.",
    'Import a .rs file': 'Eine .rs-Datei importieren',
    'Write Rust next to your C++ in `src/native` and import the file like a header:':
        'Schreibe Rust neben dein C++ in `src/native` und importiere die Datei wie eine Header-Datei:',
    "The bridge reads that file's public items. Crates the file uses go in `packages.cargo` in `crossbind.config.js`, the same map that lets you import a crate directly ([crates.io](/guide/crates-io/)):":
        'Die Bridge liest die öffentlichen Elemente dieser Datei. Crates, die die Datei nutzt, gehören in `packages.cargo` in `crossbind.config.js`, dieselbe Zuordnung, mit der du ein Crate direkt importierst ([crates.io](/guide/crates-io/)):',
    'What plain Rust maps to': 'Worauf reines Rust abgebildet wird',
    JavaScript: 'JavaScript',
    '`struct` + `impl` methods': '`struct` + `impl`-Methoden',
    'class with methods (`Type::new` becomes the constructor)':
        'Klasse mit Methoden (`Type::new` wird zum Konstruktor)',
    '`&str` / `&String` parameters, `String` returns': 'Parameter `&str` / `&String`, Rückgabe `String`',
    strings: 'Strings',
    '`i32` / `f64` / `bool`': '`i32` / `f64` / `bool`',
    'number / boolean': 'number / boolean',
    '`i64` / `u64`': '`i64` / `u64`',
    '`BigInt`, both directions': '`BigInt`, in beide Richtungen',
    '`null` / `undefined` ↔ `None`': '`null` / `undefined` ↔ `None`',
    '`Result<T, E>` returns': 'Rückgabe `Result<T, E>`',
    'throws an `Error` on `Err`': 'wirft bei `Err` einen `Error`',
    'free `pub fn`': 'freie `pub fn`',
    'plain exported function': 'einfache exportierte Funktion',
    '`&OtherClass` parameters': 'Parameter `&OtherClass`',
    "pass the other class's instance": 'übergib die Instanz der anderen Klasse',
    'real JS values, deep-copied at the boundary': 'echte JS-Werte, an der Grenze tief kopiert',
    'shared ownership across several JS handles': 'geteilter Besitz über mehrere JS-Handles',
    '`embind_rs::JsValue` / `JsFunction`': '`embind_rs::JsValue` / `JsFunction`',
    'live JS values by identity, and callbacks into JS': 'lebendige JS-Werte über ihre Identität und Callbacks nach JS',
    'Slices, collections, serde types and `std::io` streams are in the [full table](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). A function the bridge cannot carry, such as one with more than six parameters (seven for `new`), is left out.':
        'Slices, Sammlungen, serde-Typen und `std::io`-Streams stehen in der [vollständigen Tabelle](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). Eine Funktion, die die Bridge nicht transportieren kann, etwa eine mit mehr als sechs Parametern (sieben für `new`), wird ausgelassen.',
    'JsValue and JsFunction need a synchronous runtime': 'JsValue und JsFunction brauchen eine synchrone Laufzeit',
    'They work on React Native, in a Node.js addon, and in wasm `st` on the page thread (`useWorker: false` in a browser). Behind a worker, the browser default, use `serde_json::Value`: functions cannot cross and identity is lost.':
        'Sie funktionieren in React Native, in einem Node.js-Add-on und in wasm `st` im Thread der Seite (`useWorker: false` im Browser). Hinter einem Worker, dem Standard im Browser, nutze `serde_json::Value`: Funktionen kommen nicht hinüber, und die Identität geht verloren.',
    "A panic reaches JavaScript as an `Error` with the panic message. Treat it as a crash: on wasm the instance is unusable afterwards, so start a fresh module. A wasm build that links Rust gets a 1 MiB stack instead of Emscripten's 64 KiB; for more, set `-sSTACK_SIZE` in `targetSpecs` `binary.emccFlags`.":
        'Eine Panik (Panic) erreicht JavaScript als `Error` mit ihrer Meldung. Behandle sie wie einen Absturz: Unter wasm ist die Instanz danach unbrauchbar, daher starte ein neues Modul. Ein wasm-Build, der Rust linkt, bekommt einen Stack von 1 MiB statt der 64 KiB von Emscripten; für mehr setze `-sSTACK_SIZE` in `binary.emccFlags` von `targetSpecs`.',
    'To ship Rust for other projects to install, publish the crate as a package: see [Publishing packages](/guide/publishing/#rust).':
        'Um Rust für andere Projekte zur Installation auszuliefern, veröffentliche das Crate als Paket: siehe [Pakete veröffentlichen](/guide/publishing/#rust).',
    TypeScript: 'TypeScript',
    'A `.rs` import is typed like a header, through `@crossbind/typescript-config`; set it up as in [Runtime API](/guide/runtime-api/#types).':
        'Ein `.rs`-Import wird wie eine Header-Datei typisiert, über `@crossbind/typescript-config`; richte es wie unter [Runtime-API](/guide/runtime-api/#types) ein.',
};
