// The guide's "Rust" page (src/guide/pages/rust.js) in Russian, keyed by its English.
export default {
    Rust: 'Rust',
    'Write Rust next to your C++ and import a .rs file from JavaScript, the way you import a header.':
        'Пишите Rust рядом с C++ и импортируйте файл .rs из JavaScript так же, как заголовочный файл.',
    'Rust binds the way a C++ header does: `struct`s, `impl` blocks and `pub fn`s become classes and functions, with no macros or glue to write. Write the file next to your other native sources and import it.':
        'Rust становится доступным так же, как заголовочный файл C++: `struct`, блоки `impl` и `pub fn` превращаются в классы и функции, без макросов и связующего кода. Положите файл рядом с остальными нативными исходниками и импортируйте его.',
    Setup: 'Настройка',
    'With the default Docker runner, builds for the web, Android, Linux and Windows need no Rust on your machine: cargo runs in the toolchain image. iOS and macOS builds run cargo on your Mac, as every build does under `RUNNER=LOCAL`, so those need `cargo` and the platform targets. Unchanged code does not rebuild.':
        'С раннером Docker по умолчанию сборкам для веба, Android, Linux и Windows не нужен Rust на вашей машине: cargo работает в образе тулчейна. Сборки для iOS и macOS запускают cargo на вашем Mac, как и любая сборка при `RUNNER=LOCAL`, поэтому им нужны `cargo` и целевые платформы. Неизменённый код не пересобирается.',
    'The binding layer is one dev dependency. The Vite, Rollup, Webpack and React Native plugins already bring it, so most projects have it:':
        'Слой биндингов\u00a0— одна dev-зависимость. Плагины Vite, Rollup, Webpack и React Native уже приносят её, поэтому у большинства проектов она есть:',
    'Two limits': 'Два ограничения',
    "`platform: 'wasi'` skips Rust: there is no `wasm32-wasip3` Rust target yet. And under `RUNNER=LOCAL`, the wasm `mt` runtime needs a std built with atomics: with the pinned `rustc`, crossbind downloads one; with any other, it rebuilds std on nightly, which needs `rustup toolchain install nightly --component rust-src` once.":
        "`platform: 'wasi'` пропускает Rust: целевой платформы Rust `wasm32-wasip3` пока нет. А при `RUNNER=LOCAL` wasm-рантайму `mt` нужна std, собранная с atomics: с закреплённым `rustc` crossbind скачивает готовую; с любым другим он пересобирает std на nightly, для чего один раз нужен `rustup toolchain install nightly --component rust-src`.",
    'Import a .rs file': 'Импорт файла .rs',
    'Write Rust next to your C++ in `src/native` and import the file like a header:':
        'Пишите Rust рядом с C++ в `src/native` и импортируйте файл как заголовочный:',
    "The bridge reads that file's public items. Crates the file uses go in `packages.cargo` in `crossbind.config.js`, the same map that lets you import a crate directly ([crates.io](/guide/crates-io/)):":
        'Мост читает публичные элементы этого файла. Крейты, которые использует файл, указываются в `packages.cargo` в `crossbind.config.js`\u00a0— в том же словаре, который позволяет импортировать крейт напрямую ([crates.io](/guide/crates-io/)):',
    'What plain Rust maps to': 'Во что превращается обычный Rust',
    JavaScript: 'JavaScript',
    '`struct` + `impl` methods': '`struct` + методы `impl`',
    'class with methods (`Type::new` becomes the constructor)':
        'класс с методами (`Type::new` становится конструктором)',
    '`&str` / `&String` parameters, `String` returns': 'параметры `&str` / `&String`, возврат `String`',
    strings: 'строки',
    '`i32` / `f64` / `bool`': '`i32` / `f64` / `bool`',
    'number / boolean': 'number / boolean',
    '`i64` / `u64`': '`i64` / `u64`',
    '`BigInt`, both directions': '`BigInt` в обе стороны',
    '`null` / `undefined` ↔ `None`': '`null` / `undefined` ↔ `None`',
    '`Result<T, E>` returns': 'возврат `Result<T, E>`',
    'throws an `Error` on `Err`': 'выбрасывает `Error` при `Err`',
    'free `pub fn`': 'свободная `pub fn`',
    'plain exported function': 'обычная экспортируемая функция',
    '`&OtherClass` parameters': 'параметры `&OtherClass`',
    "pass the other class's instance": 'передайте экземпляр другого класса',
    'real JS values, deep-copied at the boundary': 'настоящие значения JS, глубоко копируемые на границе',
    'shared ownership across several JS handles': 'совместное владение через несколько дескрипторов JS',
    '`embind_rs::JsValue` / `JsFunction`': '`embind_rs::JsValue` / `JsFunction`',
    'live JS values by identity, and callbacks into JS': 'живые значения JS по идентичности и колбэки в JS',
    'Slices, collections, serde types and `std::io` streams are in the [full table](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). A function the bridge cannot carry, such as one with more than six parameters (seven for `new`), is left out.':
        'Срезы, коллекции, типы serde и потоки `std::io` описаны в [полной таблице](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). Функция, которую мост не может передать, например с более чем шестью параметрами (семью для `new`), пропускается.',
    'JsValue and JsFunction need a synchronous runtime': 'JsValue и JsFunction требуют синхронной среды выполнения',
    'They work on React Native, in a Node.js addon, and in wasm `st` on the page thread (`useWorker: false` in a browser). Behind a worker, the browser default, use `serde_json::Value`: functions cannot cross and identity is lost.':
        'Они работают в React Native, в аддоне Node.js и в wasm `st` в потоке страницы (`useWorker: false` в браузере). За worker, как по умолчанию в браузере, используйте `serde_json::Value`: функции не проходят, а идентичность теряется.',
    "A panic reaches JavaScript as an `Error` with the panic message. Treat it as a crash: on wasm the instance is unusable afterwards, so start a fresh module. A wasm build that links Rust gets a 1 MiB stack instead of Emscripten's 64 KiB; for more, set `-sSTACK_SIZE` in `targetSpecs` `binary.emccFlags`.":
        'Паника приходит в JavaScript как `Error` с сообщением паники. Считайте её аварией: на wasm экземпляр после этого непригоден, поэтому запускайте новый модуль. Wasm-сборка, которая линкует Rust, получает стек 1 MiB вместо 64 KiB у Emscripten; чтобы получить больше, задайте `-sSTACK_SIZE` в `binary.emccFlags` в `targetSpecs`.',
    'To ship Rust for other projects to install, publish the crate as a package: see [Publishing packages](/guide/publishing/#rust).':
        'Чтобы поставлять Rust для установки в других проектах, опубликуйте крейт как пакет: см. [Публикация пакетов](/guide/publishing/#rust).',
    TypeScript: 'TypeScript',
    'A `.rs` import is typed like a header, through `@crossbind/typescript-config`; set it up as in [Runtime API](/guide/runtime-api/#types).':
        'Импорт `.rs` типизируется так же, как заголовочный файл, через `@crossbind/typescript-config`; настройте его, как описано в разделе [Runtime API](/guide/runtime-api/#types).',
};
