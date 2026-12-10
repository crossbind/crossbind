// The guide's "crates.io" page (src/guide/pages/crates-io.js) in Russian, keyed by its English.
export default {
    'crates.io': 'crates.io',
    'Import a Rust crate from crates.io into JavaScript with the cargo: scheme, without writing Rust.':
        'Импортируйте крейт Rust с crates.io в JavaScript через схему cargo:, не написав ни строчки на Rust.',
    "Declare a crate in `cargo({ … })` in `crossbind.config.js` and import it with the `cargo:` prefix. crossbind reads the crate's sources and generates the bridge: you write no Rust and no glue.":
        'Объявите крейт в `cargo({ … })` в `crossbind.config.js` и импортируйте его с префиксом `cargo:`. crossbind читает исходники крейта и генерирует мост: вы не пишете ни Rust, ни связующего кода.',
    'What you need': 'Что нужно',
    'The same as for [Rust](/guide/rust/#setup): with the default Docker runner, you need Rust on your machine only for iOS and macOS builds. The first build of a crate needs the network to reach crates.io.':
        'То же, что для [Rust](/guide/rust/#setup): с раннером Docker по умолчанию Rust на вашей машине нужен только для сборок iOS и macOS. Первой сборке крейта нужна сеть, чтобы обратиться к crates.io.',
    'Declare the crate': 'Объявите крейт',
    '`crossbind add @crossbind/extension-cargo` installs cargo, which brings Rust, and lists it. Declare crates in its call: the key is the crate name; the value is a version requirement, as a `Cargo.toml` writes one, or `{ version, features, defaultFeatures }`.':
        '`crossbind add @crossbind/extension-cargo` устанавливает cargo, которое приносит Rust, и добавляет его в список. Объявляйте крейты в его вызове: ключ\u00a0— имя крейта; значение\u00a0— требование к версии в том виде, в каком его пишет `Cargo.toml`, или `{ version, features, defaultFeatures }`.',
    'Import it': 'Импортируйте его',
    'The prefix keeps a crate apart from an npm package of the same name, as `node:` does. One `initNative()` binds every module. Importing a crate that `cargo({ … })` does not declare fails the build.':
        'Префикс отделяет крейт от npm-пакета с тем же именем, как это делает `node:`. Один `initNative()` связывает все модули. Импорт крейта, который не объявлен в `cargo({ … })`, ломает сборку.',
    'In a browser the module runs in a worker by default, so each call returns a promise ([Browser](/guide/browser/#runtime)). Node.js without a bundler resolves `cargo:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        'В браузере модуль по умолчанию работает в worker, поэтому каждый вызов возвращает промис ([Браузер](/guide/browser/#runtime)). Node.js без бандлера разрешает импорты `cargo:` через хуки, которые записывает `crossbind build -e node` ([Node.js](/guide/node/)).',
    'Two crates may export the same name, as `semver::Version` and `uuid::Version` do. Import each from its `cargo:` module and rename with `as`; on the module object `initNative()` resolves to, they have prefixed names.':
        'Два крейта могут экспортировать одно и то же имя, как `semver::Version` и `uuid::Version`. Импортируйте каждое из своего модуля `cargo:` и переименуйте через `as`; в объекте модуля, которым завершается `initNative()`, у них имена с префиксами.',
    'One module at a time': 'По одному модулю за раз',
    'A crate that keeps its API in modules is imported one public module at a time, with `/` between the crate and each module level. xxhash-rust exports nothing from its root:':
        'Крейт, который держит свой API в модулях, импортируется по одному публичному модулю за раз, с `/` между крейтом и каждым уровнем модуля. xxhash-rust ничего не экспортирует из корня:',
    'The module must be public all the way from the crate root and enabled by the features you declare; an inline `mod x { ... }` block cannot be imported. All imports of one crate share one bridge, so a type is the same JavaScript class whichever module you reach it through.':
        'Модуль должен быть публичным на всём пути от корня крейта и включённым объявленными вами features; встроенный блок `mod x { ... }` импортировать нельзя. Все импорты одного крейта используют один мост, поэтому тип остаётся одним и тем же классом JavaScript, через какой бы модуль вы до него ни добрались.',
    'Through your own .rs file': 'Через ваш собственный файл .rs',
    'A declared crate is also a dependency of your `.rs` files in `src/native`. Write a small Rust surface over it to reach an API that does not bind as it is, such as a generic one. See [Rust](/guide/rust/#local-rs).':
        'Объявленный крейт также является зависимостью ваших файлов `.rs` в `src/native`. Напишите над ним небольшой слой на Rust, чтобы добраться до API, который не становится доступным как есть, например обобщённого. См. [Rust](/guide/rust/#local-rs).',
    'What binds': 'Что становится доступным',
    "crossbind reads the crate's own sources, following its `mod` trees, `pub use` re-exports and modules declared inside macros, with the features you enabled. An item behind a disabled feature does not bind, and one that only some targets compile (`target_arch`, `target_os`) is left out everywhere, so one bridge builds on every platform.":
        'crossbind читает собственные исходники крейта, следуя его деревьям `mod`, реэкспортам `pub use` и модулям, объявленным внутри макросов, с включёнными вами features. Элемент за выключенной feature недоступен, а элемент, который компилируют только некоторые цели (`target_arch`, `target_os`), пропускается везде, чтобы один мост собирался на любой платформе.',
    'Types map as on the [Rust](/guide/rust/#mapping) page. A crate whose API is generic, or that only re-exports other crates, may have nothing to bind; the build then warns.':
        'Типы сопоставляются так же, как на странице [Rust](/guide/rust/#mapping). У крейта с обобщённым API или крейта, который только реэкспортирует другие крейты, может не оказаться ничего доступного; тогда сборка выводит предупреждение.',
    'Where it builds': 'Где он собирается',
    'Crates download into `~/.crossbind/cache/cargo`, which every project shares, and build for:':
        'Крейты скачиваются в `~/.crossbind/cache/cargo`, общий для всех проектов, и собираются для:',
    'WebAssembly, wasm32, `st` and `mt`.': 'WebAssembly, wasm32, `st` и `mt`.',
    'React Native on Android and iOS.': 'React Native на Android и iOS.',
    'Node.js addons for macOS, Linux (glibc and musl) and Windows.':
        'Аддонов Node.js для macOS, Linux (glibc и musl) и Windows.',
    'Versions and the lockfile': 'Версии и lock-файл',
    "The value becomes the crate's line in a generated `Cargo.toml`, so Cargo's rules apply: `'1'` accepts any 1.x release, and `features` and `default-features` work in the inline table.":
        "Значение становится строкой крейта в сгенерированном `Cargo.toml`, поэтому действуют правила Cargo: `'1'` принимает любой релиз 1.x, а `features` и `default-features` работают во встроенной таблице.",
    'The first build writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it; delete it to resolve every version again.':
        'Первая сборка записывает `crossbind.cargo.lock` рядом с `crossbind.config.js`. Он закрепляет каждый крейт, который линкует сборка, включая зависимости: закоммитьте его. Последующие сборки следуют ему; удалите его, чтобы заново разрешить все версии.',
    TypeScript: 'TypeScript',
    "Each `cargo:` import is typed by an ambient module, `declare module 'cargo:uuid'`, under `.crossbind/rust-crates/types/`, which `@crossbind/typescript-config` includes. A tsconfig that defines its own `include` replaces that list rather than adding to it, so keep the folder in yours:":
        "Каждый импорт `cargo:` типизируется окружающим модулем `declare module 'cargo:uuid'` в `.crossbind/rust-crates/types/`, который включает `@crossbind/typescript-config`. tsconfig, задающий собственный `include`, заменяет этот список, а не дополняет его, поэтому сохраните эту папку в своём:",
    "For worker mode, set `dts: 'promise'`; see [Runtime API](/reference/js/init-native/#types).":
        "Для режима worker задайте `dts: 'promise'`; см. [Runtime API](/reference/js/init-native/#types).",
    Limits: 'Ограничения',
    'No WASI builds: there is no `wasm32-wasip3` Rust target yet.':
        'Нет сборок WASI: целевой платформы Rust `wasm32-wasip3` пока нет.',
    'In React Native, Metro learns `cargo:<crate>/<module>` imports by scanning your sources when it starts, so a specifier assembled at run time, or written in a package outside the app, fails at first and is found from the next Metro start.':
        'В React Native Metro узнаёт об импортах `cargo:<crate>/<module>`, сканируя ваши исходники при запуске, поэтому путь импорта, собранный во время выполнения или записанный в пакете вне приложения, сначала не находится и находится только со следующего запуска Metro.',
};
