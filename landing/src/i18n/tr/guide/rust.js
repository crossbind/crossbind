// The guide's "Rust" page (src/guide/pages/rust.js) in Turkish, keyed by its English.
export default {
    'Rust':
        'Rust',
    'Write Rust next to your C++ and import a .rs file from JavaScript, the way you import a header.':
        "Rust kodunu C++ kodunuzun yanına yazın ve bir .rs dosyasını, bir başlık dosyasını içe aktardığınız gibi JavaScript'ten içe aktarın.",
    'Rust binds the way a C++ header does: `struct`s, `impl` blocks and `pub fn`s become classes and functions, with no macros or glue to write. Write the file next to your other native sources and import it.':
        "Rust, bir C++ başlık dosyası (header) gibi JavaScript'e açılır: `struct`'lar, `impl` blokları ve `pub fn`'ler, yazmanız gereken hiçbir makro ya da yapıştırıcı kod olmadan sınıflara ve fonksiyonlara dönüşür. Dosyayı diğer native kaynaklarınızın yanına yazın ve içe aktarın.",
    'Setup':
        'Kurulum',
    'With the default Docker runner, builds for the web, Android, Linux and Windows need no Rust on your machine: cargo runs in the toolchain image. iOS and macOS builds run cargo on your Mac, as every build does under `RUNNER=LOCAL`, so those need `cargo` and the platform targets. Unchanged code does not rebuild.':
        "Varsayılan Docker çalıştırıcısıyla (runner) web, Android, Linux ve Windows derlemeleri makinenizde Rust gerektirmez: cargo, araç zinciri imajında çalışır. iOS ve macOS derlemeleri cargo'yu Mac'inizde çalıştırır, `RUNNER=LOCAL` altında her derlemenin yaptığı gibi; bu yüzden bunlar için `cargo` ve platform hedefleri gerekir. Değişmeyen kod yeniden derlenmez.",
    'The binding layer is one dev dependency. The Vite, Rollup, Webpack and React Native plugins already bring it, so most projects have it:':
        'Binding katmanı tek bir geliştirme bağımlılığıdır. Vite, Rollup, Webpack ve React Native eklentileri onu zaten getirir; bu yüzden çoğu projede zaten vardır:',
    'Two limits':
        'İki sınır',
    "`platform: 'wasi'` skips Rust: there is no `wasm32-wasip3` Rust target yet. And under `RUNNER=LOCAL`, the wasm `mt` runtime needs a std built with atomics: with the pinned `rustc`, crossbind downloads one; with any other, it rebuilds std on nightly, which needs `rustup toolchain install nightly --component rust-src` once.":
        "`platform: 'wasi'` Rust'ı atlar: henüz bir `wasm32-wasip3` Rust hedefi yok. Ayrıca `RUNNER=LOCAL` altında wasm `mt` çalışma zamanı, atomics ile derlenmiş bir std gerektirir: sabitlenmiş `rustc` ile crossbind hazırını indirir; başka bir sürümle std'yi nightly üzerinde yeniden derler, bunun için bir kez `rustup toolchain install nightly --component rust-src` gerekir.",
    'Import a .rs file':
        'Bir .rs dosyasını içe aktarın',
    'Write Rust next to your C++ in `src/native` and import the file like a header:':
        'Rust kodunu `src/native` içinde C++ kodunuzun yanına yazın ve dosyayı bir başlık dosyası gibi içe aktarın:',
    "The bridge reads that file's public items. Crates the file uses go in `packages.cargo` in `crossbind.config.js`, the same map that lets you import a crate directly ([crates.io](/guide/crates-io/)):":
        "Köprü o dosyanın public öğelerini okur. Dosyanın kullandığı crate'ler `crossbind.config.js` içindeki `packages.cargo` alanına yazılır; bir crate'i doğrudan içe aktarmanızı sağlayan eşleme de budur ([crates.io](/guide/crates-io/)):",
    'What plain Rust maps to':
        'Sade Rust neye karşılık gelir',
    'JavaScript':
        'JavaScript',
    '`struct` + `impl` methods':
        '`struct` + `impl` metotları',
    'class with methods (`Type::new` becomes the constructor)':
        'metotlu sınıf (`Type::new` yapıcı olur)',
    '`&str` / `&String` parameters, `String` returns':
        '`&str` / `&String` parametreleri, `String` dönüş değerleri',
    'strings':
        "string'ler",
    '`i32` / `f64` / `bool`':
        '`i32` / `f64` / `bool`',
    'number / boolean':
        'number / boolean',
    '`i64` / `u64`':
        '`i64` / `u64`',
    '`BigInt`, both directions':
        '`BigInt`, iki yönde de',
    '`null` / `undefined` ↔ `None`':
        '`null` / `undefined` ↔ `None`',
    '`Result<T, E>` returns':
        '`Result<T, E>` dönüş değerleri',
    'throws an `Error` on `Err`':
        '`Err` durumunda bir `Error` fırlatır',
    'free `pub fn`':
        'bağımsız `pub fn`',
    'plain exported function':
        'dışa aktarılan sade bir fonksiyon',
    '`&OtherClass` parameters':
        '`&OtherClass` parametreleri',
    "pass the other class's instance":
        'diğer sınıfın bir örneğini verin',
    'real JS values, deep-copied at the boundary':
        'sınırda derinlemesine kopyalanan gerçek JS değerleri',
    'shared ownership across several JS handles':
        "birden fazla JS handle'ı arasında ortak sahiplik",
    '`embind_rs::JsValue` / `JsFunction`':
        '`embind_rs::JsValue` / `JsFunction`',
    'live JS values by identity, and callbacks into JS':
        "kimliğiyle taşınan canlı JS değerleri ve JS'e callback'ler",
    'Slices, collections, serde types and `std::io` streams are in the [full table](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). A function the bridge cannot carry, such as one with more than six parameters (seven for `new`), is left out.':
        "Slice'lar, koleksiyonlar, serde tipleri ve `std::io` akışları [tam tabloda](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). Köprünün taşıyamadığı bir fonksiyon, örneğin altıdan fazla parametresi olan bir fonksiyon (`new` için yedi), dışarıda bırakılır.",
    'JsValue and JsFunction need a synchronous runtime':
        'JsValue ve JsFunction eşzamanlı bir çalışma ortamı gerektirir',
    'They work on React Native, in a Node.js addon, and in wasm `st` on the page thread (`useWorker: false` in a browser). Behind a worker, the browser default, use `serde_json::Value`: functions cannot cross and identity is lost.':
        "React Native'de, bir Node.js eklentisinde ve sayfa iş parçacığındaki wasm `st` içinde çalışırlar (tarayıcıda `useWorker: false`). Tarayıcının varsayılanı olan worker'ın arkasında `serde_json::Value` kullanın: fonksiyonlar geçemez ve kimlik kaybolur.",
    "A panic reaches JavaScript as an `Error` with the panic message. Treat it as a crash: on wasm the instance is unusable afterwards, so start a fresh module. A wasm build that links Rust gets a 1 MiB stack instead of Emscripten's 64 KiB; for more, set `-sSTACK_SIZE` in `targetSpecs` `binary.emccFlags`.":
        "Bir panic, JavaScript'e panic mesajını taşıyan bir `Error` olarak ulaşır. Bunu bir çökme sayın: wasm'da örnek bundan sonra kullanılamaz, bu yüzden yeni bir modül başlatın. Rust bağlayan bir wasm derlemesi, Emscripten'in 64 KiB'ı yerine 1 MiB'lık bir yığın alır; daha fazlası için `targetSpecs` içindeki `binary.emccFlags` alanında `-sSTACK_SIZE` belirleyin.",
    'To ship Rust for other projects to install, publish the crate as a package: see [Publishing packages](/guide/publishing/#rust).':
        "Rust kodunu başka projelerin kurması için yayınlamak istiyorsanız, crate'i bir paket olarak yayınlayın: [Paket yayınlama](/guide/publishing/#rust) sayfasına bakın.",
    'TypeScript':
        'TypeScript',
    'A `.rs` import is typed like a header, through `@crossbind/typescript-config`; set it up as in [Runtime API](/guide/runtime-api/#types).':
        'Bir `.rs` içe aktarması, `@crossbind/typescript-config` üzerinden bir başlık dosyası gibi tiplenir; [Runtime API](/guide/runtime-api/#types) sayfasındaki gibi kurun.',
};
