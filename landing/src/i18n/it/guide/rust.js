// The guide's "Rust" page (src/guide/pages/rust.js) in Italian, keyed by its English.
export default {
    Rust: 'Rust',
    'Write Rust next to your C++ and import a .rs file from JavaScript, the way you import a header.':
        'Scrivi Rust accanto al tuo C++ e importa un file .rs da JavaScript, come importi un file di intestazione.',
    'Rust binds the way a C++ header does: `struct`s, `impl` blocks and `pub fn`s become classes and functions, with no macros or glue to write. Write the file next to your other native sources and import it.':
        'Il codice Rust viene esposto come un file di intestazione (header) C++: le `struct`, i blocchi `impl` e le `pub fn` diventano classi e funzioni, senza macro né codice di raccordo da scrivere. Scrivi il file accanto agli altri sorgenti nativi e importalo.',
    Setup: 'Configurazione',
    'With the default Docker runner, builds for the web, Android, Linux and Windows need no Rust on your machine: cargo runs in the toolchain image. iOS and macOS builds run cargo on your Mac, as every build does under `RUNNER=LOCAL`, so those need `cargo` and the platform targets. Unchanged code does not rebuild.':
        'Con il runner Docker predefinito, le build per il web, Android, Linux e Windows non richiedono Rust sulla tua macchina: cargo gira nell’immagine della toolchain. Le build iOS e macOS eseguono cargo sul tuo Mac, come ogni build con `RUNNER=LOCAL`, quindi richiedono `cargo` e i target delle piattaforme. Il codice invariato non viene ricompilato.',
    'The binding layer is one dev dependency. The Vite, Rollup, Webpack and React Native plugins already bring it, so most projects have it:':
        'Il livello dei binding è una sola dipendenza di sviluppo. I plugin per Vite, Rollup, Webpack e React Native la includono già, quindi la maggior parte dei progetti ce l’ha:',
    'Two limits': 'Due limiti',
    "`platform: 'wasi'` skips Rust: there is no `wasm32-wasip3` Rust target yet. And under `RUNNER=LOCAL`, the wasm `mt` runtime needs a std built with atomics: with the pinned `rustc`, crossbind downloads one; with any other, it rebuilds std on nightly, which needs `rustup toolchain install nightly --component rust-src` once.":
        "`platform: 'wasi'` salta Rust: non esiste ancora un target Rust `wasm32-wasip3`. Inoltre con `RUNNER=LOCAL` il runtime `mt` di wasm richiede una std compilata con il supporto alle operazioni atomiche: con il `rustc` fissato, crossbind ne scarica una; con qualsiasi altro, ricompila la std su nightly, il che richiede una volta `rustup toolchain install nightly --component rust-src`.",
    'Import a .rs file': 'Importare un file .rs',
    'Write Rust next to your C++ in `src/native` and import the file like a header:':
        'Scrivi Rust accanto al tuo C++ in `src/native` e importa il file come un file di intestazione:',
    "The bridge reads that file's public items. Crates the file uses go in `packages.cargo` in `crossbind.config.js`, the same map that lets you import a crate directly ([crates.io](/guide/crates-io/)):":
        'Il bridge legge gli elementi pubblici di quel file. I crate che il file usa vanno in `packages.cargo` in `crossbind.config.js`, la stessa mappa che ti permette di importare direttamente un crate ([crates.io](/guide/crates-io/)):',
    'What plain Rust maps to': 'A cosa corrisponde il Rust puro',
    JavaScript: 'JavaScript',
    '`struct` + `impl` methods': '`struct` + metodi `impl`',
    'class with methods (`Type::new` becomes the constructor)':
        'classe con metodi (`Type::new` diventa il costruttore)',
    '`&str` / `&String` parameters, `String` returns': 'parametri `&str` / `&String`, valori restituiti `String`',
    strings: 'stringhe',
    '`i32` / `f64` / `bool`': '`i32` / `f64` / `bool`',
    'number / boolean': 'number / boolean',
    '`i64` / `u64`': '`i64` / `u64`',
    '`BigInt`, both directions': '`BigInt`, in entrambe le direzioni',
    '`null` / `undefined` ↔ `None`': '`null` / `undefined` ↔ `None`',
    '`Result<T, E>` returns': 'valori restituiti `Result<T, E>`',
    'throws an `Error` on `Err`': 'lancia un `Error` su `Err`',
    'free `pub fn`': '`pub fn` libera',
    'plain exported function': 'semplice funzione esportata',
    '`&OtherClass` parameters': 'parametri `&OtherClass`',
    "pass the other class's instance": 'passa l’istanza dell’altra classe',
    'real JS values, deep-copied at the boundary': 'valori JS reali, copiati in profondità al confine',
    'shared ownership across several JS handles': 'proprietà condivisa tra più handle JS',
    '`embind_rs::JsValue` / `JsFunction`': '`embind_rs::JsValue` / `JsFunction`',
    'live JS values by identity, and callbacks into JS': 'valori JS vivi per identità e callback verso JS',
    'Slices, collections, serde types and `std::io` streams are in the [full table](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). A function the bridge cannot carry, such as one with more than six parameters (seven for `new`), is left out.':
        'Slice, collezioni, tipi serde e stream `std::io` sono nella [tabella completa](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). Una funzione che il bridge non può trasportare, come una con più di sei parametri (sette per `new`), viene esclusa.',
    'JsValue and JsFunction need a synchronous runtime': 'JsValue e JsFunction richiedono un runtime sincrono',
    'They work on React Native, in a Node.js addon, and in wasm `st` on the page thread (`useWorker: false` in a browser). Behind a worker, the browser default, use `serde_json::Value`: functions cannot cross and identity is lost.':
        'Funzionano in React Native, in un addon Node.js e in wasm `st` sul thread della pagina (`useWorker: false` in un browser). Dietro un worker, l’impostazione predefinita del browser, usa `serde_json::Value`: le funzioni non possono attraversare il confine e l’identità si perde.',
    "A panic reaches JavaScript as an `Error` with the panic message. Treat it as a crash: on wasm the instance is unusable afterwards, so start a fresh module. A wasm build that links Rust gets a 1 MiB stack instead of Emscripten's 64 KiB; for more, set `-sSTACK_SIZE` in `targetSpecs` `binary.emccFlags`.":
        'Un panic raggiunge JavaScript come `Error` con il messaggio del panic. Trattalo come un crash: in wasm l’istanza non è più utilizzabile, quindi avvia un nuovo modulo. Una build wasm che collega Rust riceve uno stack di 1 MiB invece dei 64 KiB di Emscripten; per averne di più, imposta `-sSTACK_SIZE` in `binary.emccFlags` di `targetSpecs`.',
    'To ship Rust for other projects to install, publish the crate as a package: see [Publishing packages](/guide/publishing/#rust).':
        'Per distribuire Rust da installare in altri progetti, pubblica il crate come pacchetto: vedi [Pubblicazione dei pacchetti](/guide/publishing/#rust).',
    TypeScript: 'TypeScript',
    'A `.rs` import is typed like a header, through `@crossbind/typescript-config`; set it up as in [Runtime API](/guide/runtime-api/#types).':
        'Un import `.rs` è tipizzato come un file di intestazione, tramite `@crossbind/typescript-config`; configuralo come in [API runtime](/guide/runtime-api/#types).',
};
