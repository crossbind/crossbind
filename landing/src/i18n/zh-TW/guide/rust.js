// The guide's "Rust" page (src/guide/pages/rust.js) in Chinese (Taiwan), keyed by its English.
export default {
    Rust: 'Rust',
    'Write Rust next to your C++ and import a .rs file from JavaScript, the way you import a header.':
        '在 C++ 旁撰寫 Rust，並像匯入標頭檔一樣從 JavaScript 匯入 .rs 檔案。',
    'Rust binds the way a C++ header does: `struct`s, `impl` blocks and `pub fn`s become classes and functions, with no macros or glue to write. Write the file next to your other native sources and import it.':
        'Rust 的綁定方式和 C++ 標頭檔相同：`struct`、`impl` 區塊和 `pub fn` 會變成類別和函式，不需要撰寫任何巨集或膠水程式碼。把檔案放在其他原生原始碼旁邊，然後匯入它。',
    Setup: '設定',
    'With the default Docker runner, builds for the web, Android, Linux and Windows need no Rust on your machine: cargo runs in the toolchain image. iOS and macOS builds run cargo on your Mac, as every build does under `RUNNER=LOCAL`, so those need `cargo` and the platform targets. Unchanged code does not rebuild.':
        '使用預設的 Docker 執行器時，為 Web、Android、Linux 和 Windows 建置不需要在你的電腦上安裝 Rust：cargo 會在工具鏈映像檔中執行。iOS 和 macOS 建置會在你的 Mac 上執行 cargo（在 `RUNNER=LOCAL` 下，所有建置都是如此），因此需要 `cargo` 和對應平台的 target。未變更的程式碼不會重新建置。',
    'The binding layer is one dev dependency. The Vite, Rollup, Webpack and React Native plugins already bring it, so most projects have it:':
        '綁定層是一個開發依賴。Vite、Rollup、Webpack 和 React Native 外掛已經附帶它，所以大多數專案都已經有了：',
    'Two limits': '兩個限制',
    "`platform: 'wasi'` skips Rust: there is no `wasm32-wasip3` Rust target yet. And under `RUNNER=LOCAL`, the wasm `mt` runtime needs a std built with atomics: with the pinned `rustc`, crossbind downloads one; with any other, it rebuilds std on nightly, which needs `rustup toolchain install nightly --component rust-src` once.":
        "`platform: 'wasi'` 會略過 Rust：目前還沒有 `wasm32-wasip3` 的 Rust target。另外，在 `RUNNER=LOCAL` 下，wasm 的 `mt` 執行階段需要一個啟用 atomics 建置的 std：使用固定版本的 `rustc` 時，crossbind 會下載一個；使用其他版本時，它會在 nightly 上重新建置 std，這需要先執行一次 `rustup toolchain install nightly --component rust-src`。",
    'Import a .rs file': '匯入 .rs 檔案',
    'Write Rust next to your C++ in `src/native` and import the file like a header:':
        '在 `src/native` 中把 Rust 寫在你的 C++ 旁邊，然後像匯入標頭檔一樣匯入這個檔案：',
    "The bridge reads that file's public items. Crates the file uses go in `packages.cargo` in `crossbind.config.js`, the same map that lets you import a crate directly ([crates.io](/guide/crates-io/)):":
        '橋接層會讀取這個檔案中的公開項目。這個檔案用到的 crate 寫在 `crossbind.config.js` 的 `packages.cargo` 中，也就是讓你可以直接匯入 crate 的同一個對應表（[crates.io](/guide/crates-io/)）：',
    'What plain Rust maps to': '一般 Rust 對應到什麼',
    JavaScript: 'JavaScript',
    '`struct` + `impl` methods': '`struct` + `impl` 方法',
    'class with methods (`Type::new` becomes the constructor)': '帶有方法的類別（`Type::new` 會成為建構子）',
    '`&str` / `&String` parameters, `String` returns': '`&str` / `&String` 參數，`String` 回傳值',
    strings: '字串',
    '`i32` / `f64` / `bool`': '`i32` / `f64` / `bool`',
    'number / boolean': 'number / boolean',
    '`i64` / `u64`': '`i64` / `u64`',
    '`BigInt`, both directions': '`BigInt`，雙向',
    '`null` / `undefined` ↔ `None`': '`null` / `undefined` ↔ `None`',
    '`Result<T, E>` returns': '`Result<T, E>` 回傳值',
    'throws an `Error` on `Err`': '遇到 `Err` 時拋出 `Error`',
    'free `pub fn`': '獨立的 `pub fn`',
    'plain exported function': '一般的匯出函式',
    '`&OtherClass` parameters': '`&OtherClass` 參數',
    "pass the other class's instance": '傳入另一個類別的實例',
    'real JS values, deep-copied at the boundary': '真正的 JS 值，在邊界處深層複製',
    'shared ownership across several JS handles': '在多個 JS handle 之間共享擁有權',
    '`embind_rs::JsValue` / `JsFunction`': '`embind_rs::JsValue` / `JsFunction`',
    'live JS values by identity, and callbacks into JS': '保留物件身分的即時 JS 值，以及對 JS 的回呼',
    'Slices, collections, serde types and `std::io` streams are in the [full table](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). A function the bridge cannot carry, such as one with more than six parameters (seven for `new`), is left out.':
        '切片、集合、serde 型別和 `std::io` 串流請見[完整對照表](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to)。橋接層無法承載的函式（例如參數超過六個的函式，`new` 則為七個）會被略過。',
    'JsValue and JsFunction need a synchronous runtime': 'JsValue 和 JsFunction 需要同步的執行環境',
    'They work on React Native, in a Node.js addon, and in wasm `st` on the page thread (`useWorker: false` in a browser). Behind a worker, the browser default, use `serde_json::Value`: functions cannot cross and identity is lost.':
        '它們可以在 React Native、Node.js 附加元件，以及頁面執行緒上的 wasm `st`（瀏覽器中的 `useWorker: false`）中使用。在 worker 後面執行時（瀏覽器的預設方式），請使用 `serde_json::Value`：函式無法跨越邊界，物件的身分也會遺失。',
    "A panic reaches JavaScript as an `Error` with the panic message. Treat it as a crash: on wasm the instance is unusable afterwards, so start a fresh module. A wasm build that links Rust gets a 1 MiB stack instead of Emscripten's 64 KiB; for more, set `-sSTACK_SIZE` in `targetSpecs` `binary.emccFlags`.":
        'panic 會以帶有 panic 訊息的 `Error` 送達 JavaScript。請把它當作程式崩潰處理：在 wasm 上，實例之後就無法使用，所以請啟動一個新的模組。連結了 Rust 的 wasm 建置會取得 1 MiB 的堆疊，而不是 Emscripten 的 64 KiB；如需更大，請在 `targetSpecs` 的 `binary.emccFlags` 中設定 `-sSTACK_SIZE`。',
    'To ship Rust for other projects to install, publish the crate as a package: see [Publishing packages](/guide/publishing/#rust).':
        '要發布 Rust 供其他專案安裝，請把 crate 當作套件發布：請參閱[發布套件](/guide/publishing/#rust)。',
    TypeScript: 'TypeScript',
    'A `.rs` import is typed like a header, through `@crossbind/typescript-config`; set it up as in [Runtime API](/guide/runtime-api/#types).':
        '`.rs` 匯入和標頭檔一樣，透過 `@crossbind/typescript-config` 取得型別；設定方式請見 [Runtime API](/guide/runtime-api/#types)。',
};
