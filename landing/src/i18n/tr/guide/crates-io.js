// The guide's "crates.io" page (src/guide/pages/crates-io.js) in Turkish, keyed by its English.
export default {
    'crates.io': 'crates.io',
    'Import a Rust crate from crates.io into JavaScript with the cargo: scheme, without writing Rust.':
        "crates.io'daki bir Rust crate'ini, Rust yazmadan, cargo: şemasıyla JavaScript'e içe aktarın.",
    "Declare a crate in `cargo({ … })` in `crossbind.config.js` and import it with the `cargo:` prefix. crossbind reads the crate's sources and generates the bridge: you write no Rust and no glue.":
        "Bir crate'i `crossbind.config.js` içinde `cargo({ … })` çağrısında bildirin ve `cargo:` önekiyle içe aktarın. crossbind crate'in kaynaklarını okur ve köprüyü üretir: ne Rust ne de yapıştırıcı kod yazarsınız.",
    'What you need': 'Gerekenler',
    'The same as for [Rust](/guide/rust/#setup): with the default Docker runner, you need Rust on your machine only for iOS and macOS builds. The first build of a crate needs the network to reach crates.io.':
        "[Rust](/guide/rust/#setup) için gerekenlerin aynısı: varsayılan Docker çalıştırıcısıyla (runner) makinenizde Rust yalnızca iOS ve macOS derlemeleri için gerekir. Bir crate'in ilk derlemesi crates.io'ya ulaşmak için ağ bağlantısı ister.",
    'Declare the crate': "Crate'i bildirin",
    '`crossbind add @crossbind/extension-cargo` installs cargo, which brings Rust, and lists it. Declare crates in its call: the key is the crate name; the value is a version requirement, as a `Cargo.toml` writes one, or `{ version, features, defaultFeatures }`.':
        "`crossbind add @crossbind/extension-cargo`, Rust'ı da getiren cargo'yu kurar ve listeler. Crate'leri onun çağrısında bildirin: anahtar crate'in adıdır; değer, bir `Cargo.toml` dosyasının yazdığı gibi bir sürüm koşulu ya da `{ version, features, defaultFeatures }` nesnesidir.",
    'Import it': 'İçe aktarın',
    'The prefix keeps a crate apart from an npm package of the same name, as `node:` does. One `initNative()` binds every module. Importing a crate that `cargo({ … })` does not declare fails the build.':
        "Önek, `node:` gibi, bir crate'i aynı adlı bir npm paketinden ayırır. Tek bir `initNative()` her modülü JavaScript'e açar. `cargo({ … })` içinde bildirilmemiş bir crate'i içe aktarmak derlemeyi başarısız kılar.",
    'In a browser the module runs in a worker by default, so each call returns a promise ([Browser](/guide/browser/#runtime)). Node.js without a bundler resolves `cargo:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        "Tarayıcıda modül varsayılan olarak bir worker'da çalışır, bu yüzden her çağrı bir promise döndürür ([Tarayıcı](/guide/browser/#runtime)). Paketleyici olmadan Node.js, `cargo:` içe aktarmalarını `crossbind build -e node` komutunun yazdığı hook'lar üzerinden çözer ([Node.js](/guide/node/)).",
    'Two crates may export the same name, as `semver::Version` and `uuid::Version` do. Import each from its `cargo:` module and rename with `as`; on the module object `initNative()` resolves to, they have prefixed names.':
        'İki crate aynı adı dışa aktarabilir; `semver::Version` ve `uuid::Version` gibi. Her birini kendi `cargo:` modülünden içe aktarın ve `as` ile yeniden adlandırın; `initNative()` fonksiyonunun döndürdüğü modül nesnesinde önekli adlarla yer alırlar.',
    'One module at a time': 'Her seferinde bir modül',
    'A crate that keeps its API in modules is imported one public module at a time, with `/` between the crate and each module level. xxhash-rust exports nothing from its root:':
        "API'sini modüllerde tutan bir crate, crate ile her modül düzeyi arasına `/` konarak, her seferinde bir public modül olarak içe aktarılır. xxhash-rust kökünden hiçbir şey dışa aktarmaz:",
    'The module must be public all the way from the crate root and enabled by the features you declare; an inline `mod x { ... }` block cannot be imported. All imports of one crate share one bridge, so a type is the same JavaScript class whichever module you reach it through.':
        "Modül, crate kökünden itibaren tüm yol boyunca public olmalı ve bildirdiğiniz feature'larla etkinleşmelidir; satır içi bir `mod x { ... }` bloğu içe aktarılamaz. Bir crate'in tüm içe aktarmaları tek bir köprüyü paylaşır; bu yüzden bir tip, hangi modül üzerinden ulaşırsanız ulaşın aynı JavaScript sınıfıdır.",
    'Through your own .rs file': 'Kendi .rs dosyanız üzerinden',
    'A declared crate is also a dependency of your `.rs` files in `src/native`. Write a small Rust surface over it to reach an API that does not bind as it is, such as a generic one. See [Rust](/guide/rust/#local-rs).':
        "Bildirilen bir crate, `src/native` içindeki `.rs` dosyalarınızın da bağımlılığıdır. Olduğu gibi JavaScript'e açılmayan bir API'ye, örneğin generic bir API'ye ulaşmak için üzerine küçük bir Rust katmanı yazın. [Rust](/guide/rust/#local-rs) sayfasına bakın.",
    'What binds': "Neler JavaScript'e açılır",
    "crossbind reads the crate's own sources, following its `mod` trees, `pub use` re-exports and modules declared inside macros, with the features you enabled. An item behind a disabled feature does not bind, and one that only some targets compile (`target_arch`, `target_os`) is left out everywhere, so one bridge builds on every platform.":
        "crossbind, crate'in kendi kaynaklarını, etkinleştirdiğiniz feature'larla birlikte `mod` ağaçlarını, `pub use` yeniden dışa aktarımlarını ve makroların içinde bildirilen modülleri izleyerek okur. Devre dışı bir feature'ın arkasındaki bir öğe JavaScript'e açılmaz; yalnızca bazı hedeflerin derlediği bir öğe (`target_arch`, `target_os`) ise her yerde dışarıda bırakılır, böylece tek bir köprü her platformda derlenir.",
    'Types map as on the [Rust](/guide/rust/#mapping) page. A crate whose API is generic, or that only re-exports other crates, may have nothing to bind; the build then warns.':
        "Tipler [Rust](/guide/rust/#mapping) sayfasındaki gibi eşlenir. API'si generic olan ya da yalnızca başka crate'leri yeniden dışa aktaran bir crate'te JavaScript'e açılacak hiçbir şey olmayabilir; bu durumda derleme uyarı verir.",
    'Where it builds': 'Nerede derlenir',
    'Crates download into `~/.crossbind/cache/cargo`, which every project shares, and build for:':
        "Crate'ler, her projenin paylaştığı `~/.crossbind/cache/cargo` klasörüne iner ve şunlar için derlenir:",
    'WebAssembly, wasm32, `st` and `mt`.': 'WebAssembly, wasm32, `st` ve `mt`.',
    'React Native on Android and iOS.': "Android ve iOS'ta React Native.",
    'Node.js addons for macOS, Linux (glibc and musl) and Windows.':
        'macOS, Linux (glibc ve musl) ve Windows için Node.js eklentileri.',
    'Versions and the lockfile': 'Sürümler ve kilit dosyası',
    "The value becomes the crate's line in a generated `Cargo.toml`, so Cargo's rules apply: `'1'` accepts any 1.x release, and `features` and `default-features` work in the inline table.":
        "Değer, üretilen bir `Cargo.toml` içinde crate'in satırı olur; bu yüzden Cargo'nun kuralları geçerlidir: `'1'` her 1.x sürümünü kabul eder; satır içi tabloda `features` ve `default-features` çalışır.",
    'The first build writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it; delete it to resolve every version again.':
        "İlk derleme `crossbind.config.js` dosyasının yanına `crossbind.cargo.lock` yazar. Bu dosya, derlemenin bağladığı her crate'i bağımlılıklarıyla birlikte sabitler: onu commit'leyin. Sonraki derlemeler ona uyar; her sürümü yeniden çözmek için silin.",
    TypeScript: 'TypeScript',
    "Each `cargo:` import is typed by an ambient module, `declare module 'cargo:uuid'`, under `.crossbind/rust-crates/types/`, which `@crossbind/typescript-config` includes. A tsconfig that defines its own `include` replaces that list rather than adding to it, so keep the folder in yours:":
        "Her `cargo:` içe aktarması `.crossbind/rust-crates/types/` altındaki bir ambient modülle tiplenir (`declare module 'cargo:uuid'`); bu klasörü `@crossbind/typescript-config` dahil eder. Kendi `include` listesini tanımlayan bir tsconfig o listeye eklemez, onu değiştirir; bu yüzden klasörü kendi listenizde tutun:",
    "For worker mode, set `dts: 'promise'`; see [Runtime API](/reference/js/init-native/#types).":
        "Worker modu için `dts: 'promise'` belirleyin; [Runtime API](/reference/js/init-native/#types) sayfasına bakın.",
    Limits: 'Sınırlar',
    'No WASI builds: there is no `wasm32-wasip3` Rust target yet.':
        'WASI derlemesi yok: henüz bir `wasm32-wasip3` Rust hedefi yok.',
    'In React Native, Metro learns `cargo:<crate>/<module>` imports by scanning your sources when it starts, so a specifier assembled at run time, or written in a package outside the app, fails at first and is found from the next Metro start.':
        "React Native'de Metro, `cargo:<crate>/<module>` içe aktarmalarını başlarken kaynaklarınızı tarayarak öğrenir; bu yüzden çalışma anında birleştirilen ya da uygulamanın dışındaki bir pakette yazılan bir içe aktarma yolu önce başarısız olur ve Metro'nun bir sonraki başlangıcından itibaren bulunur.",
};
