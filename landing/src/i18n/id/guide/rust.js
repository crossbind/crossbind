// The guide's "Rust" page (src/guide/pages/rust.js) in Indonesian, keyed by its English.
export default {
    Rust: 'Rust',
    'Write Rust next to your C++ and import a .rs file from JavaScript, the way you import a header.':
        'Tulis Rust di samping C++ Anda dan impor file .rs dari JavaScript, seperti Anda mengimpor file header.',
    'Rust binds the way a C++ header does: `struct`s, `impl` blocks and `pub fn`s become classes and functions, with no macros or glue to write. Write the file next to your other native sources and import it.':
        'Rust tersedia di JavaScript dengan cara yang sama seperti file header C++: `struct`, blok `impl`, dan `pub fn` menjadi kelas dan fungsi, tanpa makro atau kode perekat (glue code) yang perlu ditulis. Tulis file tersebut di samping kode sumber native Anda yang lain, lalu impor.',
    Setup: 'Penyiapan',
    'With the default Docker runner, builds for the web, Android, Linux and Windows need no Rust on your machine: cargo runs in the toolchain image. iOS and macOS builds run cargo on your Mac, as every build does under `RUNNER=LOCAL`, so those need `cargo` and the platform targets. Unchanged code does not rebuild.':
        'Dengan runner Docker default, build untuk web, Android, Linux, dan Windows tidak memerlukan Rust di mesin Anda: cargo berjalan di image toolchain. Build iOS dan macOS menjalankan cargo di Mac Anda, seperti setiap build dengan `RUNNER=LOCAL`, sehingga keduanya memerlukan `cargo` dan target platform. Kode yang tidak berubah tidak dibangun ulang.',
    'The binding layer is one dev dependency. The Vite, Rollup, Webpack and React Native plugins already bring it, so most projects have it:':
        'Lapisan binding adalah satu dependensi pengembangan. Plugin Vite, Rollup, Webpack, dan React Native sudah menyertakannya, jadi sebagian besar proyek sudah memilikinya:',
    'Two limits': 'Dua batasan',
    "`platform: 'wasi'` skips Rust: there is no `wasm32-wasip3` Rust target yet. And under `RUNNER=LOCAL`, the wasm `mt` runtime needs a std built with atomics: with the pinned `rustc`, crossbind downloads one; with any other, it rebuilds std on nightly, which needs `rustup toolchain install nightly --component rust-src` once.":
        "`platform: 'wasi'` melewati Rust: belum ada target Rust `wasm32-wasip3`. Selain itu, dengan `RUNNER=LOCAL`, runtime wasm `mt` memerlukan std yang dibangun dengan atomics: dengan `rustc` yang versinya terkunci, crossbind mengunduh std tersebut; dengan versi lain, crossbind membangun ulang std di nightly, dan untuk itu Anda perlu menjalankan `rustup toolchain install nightly --component rust-src` sekali.",
    'Import a .rs file': 'Mengimpor file .rs',
    'Write Rust next to your C++ in `src/native` and import the file like a header:':
        'Tulis Rust di samping C++ Anda di `src/native`, lalu impor file tersebut seperti file header:',
    "The bridge reads that file's public items. Crates the file uses go in `packages.cargo` in `crossbind.config.js`, the same map that lets you import a crate directly ([crates.io](/guide/crates-io/)):":
        'Bridge membaca item publik dari file tersebut. Crate yang dipakai file itu dimasukkan ke `packages.cargo` di `crossbind.config.js`, map yang sama yang memungkinkan Anda mengimpor crate secara langsung ([crates.io](/guide/crates-io/)):',
    'What plain Rust maps to': 'Pemetaan Rust biasa',
    JavaScript: 'JavaScript',
    '`struct` + `impl` methods': '`struct` + metode `impl`',
    'class with methods (`Type::new` becomes the constructor)': 'kelas dengan metode (`Type::new` menjadi konstruktor)',
    '`&str` / `&String` parameters, `String` returns': 'parameter `&str` / `&String`, nilai kembalian `String`',
    strings: 'string',
    '`i32` / `f64` / `bool`': '`i32` / `f64` / `bool`',
    'number / boolean': 'number / boolean',
    '`i64` / `u64`': '`i64` / `u64`',
    '`BigInt`, both directions': '`BigInt`, dua arah',
    '`null` / `undefined` ↔ `None`': '`null` / `undefined` ↔ `None`',
    '`Result<T, E>` returns': 'nilai kembalian `Result<T, E>`',
    'throws an `Error` on `Err`': 'melempar `Error` saat `Err`',
    'free `pub fn`': '`pub fn` bebas',
    'plain exported function': 'fungsi ekspor biasa',
    '`&OtherClass` parameters': 'parameter `&OtherClass`',
    "pass the other class's instance": 'teruskan instans kelas lain tersebut',
    'real JS values, deep-copied at the boundary': 'nilai JS sungguhan, disalin penuh saat melintasi batas',
    'shared ownership across several JS handles': 'kepemilikan bersama di beberapa handel JS',
    '`embind_rs::JsValue` / `JsFunction`': '`embind_rs::JsValue` / `JsFunction`',
    'live JS values by identity, and callbacks into JS': 'nilai JS langsung berdasarkan identitas, dan callback ke JS',
    'Slices, collections, serde types and `std::io` streams are in the [full table](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). A function the bridge cannot carry, such as one with more than six parameters (seven for `new`), is left out.':
        'Slice, koleksi, tipe serde, dan aliran `std::io` ada di [tabel lengkap](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). Fungsi yang tidak dapat dibawa oleh bridge, misalnya fungsi dengan lebih dari enam parameter (tujuh untuk `new`), tidak disertakan.',
    'JsValue and JsFunction need a synchronous runtime': 'JsValue dan JsFunction memerlukan runtime sinkron',
    'They work on React Native, in a Node.js addon, and in wasm `st` on the page thread (`useWorker: false` in a browser). Behind a worker, the browser default, use `serde_json::Value`: functions cannot cross and identity is lost.':
        'Keduanya berfungsi di React Native, di addon Node.js, dan di wasm `st` pada thread halaman (`useWorker: false` di browser). Di balik worker, yang menjadi default di browser, gunakan `serde_json::Value`: fungsi tidak dapat melintasi batas dan identitas hilang.',
    "A panic reaches JavaScript as an `Error` with the panic message. Treat it as a crash: on wasm the instance is unusable afterwards, so start a fresh module. A wasm build that links Rust gets a 1 MiB stack instead of Emscripten's 64 KiB; for more, set `-sSTACK_SIZE` in `targetSpecs` `binary.emccFlags`.":
        'Panic sampai ke JavaScript sebagai `Error` dengan pesan panic tersebut. Perlakukan sebagai crash: di wasm, instans tidak dapat digunakan lagi setelahnya, jadi mulai modul baru. Build wasm yang menautkan Rust mendapatkan stack 1 MiB, bukan 64 KiB milik Emscripten; untuk ukuran yang lebih besar, atur `-sSTACK_SIZE` di `binary.emccFlags` pada `targetSpecs`.',
    'To ship Rust for other projects to install, publish the crate as a package: see [Publishing packages](/guide/publishing/#rust).':
        'Untuk merilis kode Rust yang dapat diinstal oleh proyek lain, terbitkan crate tersebut sebagai paket (package): lihat [Menerbitkan paket](/guide/publishing/#rust).',
    TypeScript: 'TypeScript',
    'A `.rs` import is typed like a header, through `@crossbind/typescript-config`; set it up as in [Runtime API](/guide/runtime-api/#types).':
        'Impor `.rs` diberi tipe seperti file header, melalui `@crossbind/typescript-config`; siapkan seperti di [Runtime API](/guide/runtime-api/#types).',
};
