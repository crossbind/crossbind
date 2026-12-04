// The guide's "Publishing packages" page (src/guide/pages/publishing.js) in Russian, keyed by its English.
export default {
    'Publishing packages': 'Публикация пакетов',
    'Ship your own C, C++ or Rust to npm as prebuilt packages for every platform, the way the ports are built.':
        'Поставляйте собственный C, C++ или Rust в npm как готовые пакеты для каждой платформы\u00a0— так же, как собраны порты.',
    'A crossbind package is an npm package with a `crossbind.config.js` that apps list in their `dependencies`. You build it once per platform and publish the libraries; apps link them without compiling your code. Every `@crossbind/port-*` package is made this way.':
        'Пакет crossbind\u00a0— это npm-пакет с `crossbind.config.js`, который приложения перечисляют в своих `dependencies`. Вы собираете его один раз для каждой платформы и публикуете библиотеки; приложения линкуют их, не компилируя ваш код. Так сделан каждый пакет `@crossbind/port-*`.',
    'Package types': 'Типы пакетов',
    'The default. Compiled libraries per platform under `dist/prebuilt/`, so the app compiles nothing of yours. The ports are prebuilt, and so is what the rest of this page builds.':
        'По умолчанию. Скомпилированные библиотеки для каждой платформы в `dist/prebuilt/`, поэтому приложение не компилирует ничего вашего. Порты готовые, как и то, что собирается в остальной части этой страницы.',
    "Your headers and sources, compiled in the app's own build.":
        'Ваши заголовочные файлы и исходники, компилируемые в собственной сборке приложения.',
    "Your own `CMakeLists.txt`, with `paths.output: '.'`: the app adds it with `add_subdirectory` and builds it. Name the library target after the `CROSSBIND_LIB_NAME` the app's build passes in, since only that target's `PUBLIC` include directories reach the app.":
        "Ваш собственный `CMakeLists.txt` с `paths.output: '.'`: приложение добавляет его через `add_subdirectory` и собирает. Назовите цель библиотеки по `CROSSBIND_LIB_NAME`, которое передаёт сборка приложения, поскольку до приложения доходят только папки include с `PUBLIC` этой цели.",
    'A Rust crate built per platform; see [Rust crates](#rust).':
        'Крейт Rust, собираемый под каждую платформу; см. [Крейты Rust](#rust).',
    'Each C++ type has a template: `{create} -- my-lib Library Prebuilt`, with `Source` or `CMake` in place of `Prebuilt`.':
        'У каждого типа C++ есть шаблон: `{create} -- my-lib Library Prebuilt`, с `Source` или `CMake` вместо `Prebuilt`.',
    'The package config': 'Конфигурация пакета',
    "`export.libName` lists the archives the package ships, one per library (`['ssl', 'crypto']` for OpenSSL); it defaults to `general.name`. `paths.output` is the folder you publish. `types: true` writes one declaration file for the package's headers and points `package.json`'s `types` at it, so imports of `mylib/<header>.h` get types. The other `export` fields are in [Configuration](/guide/configuration/#export).":
        "`export.libName` перечисляет архивы, которые поставляет пакет, по одному на библиотеку (`['ssl', 'crypto']` для OpenSSL); по умолчанию\u00a0— `general.name`. `paths.output`\u00a0— папка, которую вы публикуете. `types: true` записывает один файл объявлений для заголовочных файлов пакета и указывает на него в поле `types` файла `package.json`, чтобы импорты `mylib/<header>.h` получали типы. Остальные поля `export` описаны в разделе [Конфигурация](/guide/configuration/#export).",
    "A package's `targetSpecs` reach every app that depends on it: the `data` and `env` it declares ([Data files](/guide/assets/#packages)), and flags such as `binary.addonFlags` for a system library a Node.js addon must link, or `cmake.compileOptions` for a define your headers expect.":
        '`targetSpecs` пакета доходят до каждого приложения, которое от него зависит: объявленные в нём `data` и `env` ([Файлы данных](/guide/assets/#packages)), а также флаги, например `binary.addonFlags` для системной библиотеки, которую должен слинковать аддон Node.js, или `cmake.compileOptions` для define, которого ожидают ваши заголовочные файлы.',
    'Build once per platform': 'Соберите по разу для каждой платформы',
    'Without `-e`, `crossbind build` makes only the libraries, which is what a package publishes: static archives, and shared libraries on Android. Run it for each platform you support; iOS and macOS build on a Mac, the rest in the toolchain images:':
        'Без `-e` `crossbind build` создаёт только библиотеки\u00a0— именно то, что публикует пакет: статические архивы, а на Android\u00a0— разделяемые библиотеки. Запустите её для каждой поддерживаемой платформы; iOS и macOS собираются на Mac, остальное\u00a0— в образах тулчейнов:',
    'Each target gets a folder named `<platform>-<arch>-<runtime>-<buildType>`:':
        'Каждая цель получает папку с именем `<platform>-<arch>-<runtime>-<buildType>`:',
    "`dist/prebuilt/CMakeLists.txt` is how an app's build finds your libraries, and an import path after your package name resolves in the target's `include/`. An iOS build also writes `<libName>.xcframework` at the package root, and a `.podspec` beside it when the package has none.":
        'По `dist/prebuilt/CMakeLists.txt` сборка приложения находит ваши библиотеки, а путь импорта после имени вашего пакета разрешается в `include/` цели. Сборка для iOS также записывает `<libName>.xcframework` в корень пакета и `.podspec` рядом с ним, если у пакета его нет.',
    "Publish `dist/`, the xcframework and the podspec, and keep `.crossbind/` out, as the ports' `.npmignore` does. A `prepublishOnly` script that runs the build keeps `npm publish` from shipping stale libraries.":
        'Публикуйте `dist/`, xcframework и podspec и не включайте `.crossbind/`, как это делает `.npmignore` портов. Скрипт `prepublishOnly`, который запускает сборку, не даёт `npm publish` выпустить устаревшие библиотеки.',
    'One package, or a family': 'Один пакет или семейство',
    'One package can carry every platform, as [lib-prebuilt-matrix](https://github.com/crossbind/crossbind/tree/main/examples/lib-prebuilt-matrix) does, but then every app downloads all of them. The ports split each library into a family instead: a meta package, `@crossbind/port-zlib`, with the shared recipe and config, and one package per platform (`-wasm`, `-android`, `-ios`, `-darwin`, `-linux`, `-linuxmusl`, `-win32`, `-wasi`), each depending on the meta package and built with its own `crossbind build -p <platform>`.':
        'Один пакет может нести все платформы, как [lib-prebuilt-matrix](https://github.com/crossbind/crossbind/tree/main/examples/lib-prebuilt-matrix), но тогда каждое приложение скачивает их все. Порты же разделяют каждую библиотеку на семейство: метапакет `@crossbind/port-zlib` с общим рецептом и конфигурацией и по одному пакету на платформу (`-wasm`, `-android`, `-ios`, `-darwin`, `-linux`, `-linuxmusl`, `-win32`, `-wasi`), каждый из которых зависит от метапакета и собирается своей `crossbind build -p <platform>`.',
    "`general.alias` makes the variants one library to an app: every variant names the meta package there, so `@crossbind/port-zlib/zlib.h` resolves to the variant in the app's `dependencies` that has libraries for the target. The config of zlib's wasm variant comes down to:":
        '`general.alias` превращает варианты в одну библиотеку для приложения: каждый вариант указывает там метапакет, поэтому `@crossbind/port-zlib/zlib.h` разрешается в тот вариант из `dependencies` приложения, у которого есть библиотеки для цели. Конфигурация wasm-варианта zlib сводится к следующему:',
    "zlib writes the shared part once, in the meta package's `mergeConfig.mjs`, and each variant's config calls it; each variant's `crossbind.build.js` is one line, `export { default } from '@crossbind/port-zlib/build.mjs';`, re-exporting the recipe.":
        "zlib записывает общую часть один раз, в `mergeConfig.mjs` метапакета, а конфигурация каждого варианта её вызывает; `crossbind.build.js` каждого варианта\u00a0— одна строка, `export { default } from '@crossbind/port-zlib/build.mjs';`, реэкспортирующая рецепт.",
    'Wrapping an upstream project': 'Обёртка для оригинального проекта',
    "To package a library you do not maintain, put a `crossbind.build.js` next to the config. `crossbind build` then downloads the tarball of the `nativeVersion` in `package.json`, checks its SHA-256, applies your patches and builds it with the upstream's own build system for each target. zlib's recipe, shortened:":
        'Чтобы упаковать библиотеку, которую вы не поддерживаете, положите `crossbind.build.js` рядом с конфигурацией. Тогда `crossbind build` скачивает архив версии `nativeVersion` из `package.json`, проверяет его SHA-256, применяет ваши патчи и собирает его собственной системой сборки оригинального проекта для каждой цели. Рецепт zlib в сокращении:',
    'Name the upstream tarball and pin it; a different download refuses to build.':
        'Назовите архив оригинального проекта и закрепите его; другая загрузка не будет собираться.',
    "`'cmake'` (the default) or `'configure'` for autotools; `configureProgram` and `makePhases` adjust the two steps.":
        "`'cmake'` (по умолчанию) или `'configure'` для autotools; `configureProgram` и `makePhases` настраивают эти два шага.",
    '`-D` flags or configure arguments, per target.': 'Флаги `-D` или аргументы configure для каждой цели.',
    '`CFLAGS`, `LDFLAGS` and the like for the upstream build, as a list or a function of the target.':
        '`CFLAGS`, `LDFLAGS` и подобные для сборки оригинального проекта\u00a0— списком или функцией от цели.',
    'Upstream fixes the pinned release lacks, as the diffs upstream published; one that no longer applies stops the build.':
        'Исправления, которых нет в закреплённом релизе, в виде diff, опубликованных оригинальным проектом; если какое-то больше не применяется, сборка останавливается.',
    "Patch the extracted source once, or each target's copy.":
        'Исправьте распакованный исходник один раз или копию каждой цели.',
    "Add a file to the source before the build, or ship one in each target's folder.":
        'Добавьте файл в исходники перед сборкой или поставьте его в папке каждой цели.',
    'Commands to run first, such as `autoreconf -fi`.':
        'Команды, которые нужно выполнить первыми, например `autoreconf -fi`.',
    'Link libraries the dependencies do not bring.': 'Линкуйте библиотеки, которые не приносят зависимости.',
    'Third-party code the upstream compiles in, per platform, so its license is listed and shipped.':
        'Сторонний код, который оригинальный проект вкомпилирует в себя, для каждой платформы, чтобы его лицензия была указана и поставлена.',
    "The build already puts your native dependencies' include and library folders on `CFLAGS` and `LDFLAGS`; `depPaths.<libName>.header` and `.lib` name them per target for flags like GDAL's `-DZLIB_INCLUDE_DIR`. When a recipe builds a static library on Android, say so in the config with `targetSpecs: [{ platform: 'android', specs: { libType: 'static' } }]`, as zlib does, so apps link the archive instead of looking for a `.so`. Every argument: [crossbind-build.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-build.md).":
        "Сборка уже добавляет папки include и библиотек ваших нативных зависимостей в `CFLAGS` и `LDFLAGS`; `depPaths.<libName>.header` и `.lib` называют их для каждой цели\u00a0— для флагов вроде `-DZLIB_INCLUDE_DIR` у GDAL. Если рецепт собирает статическую библиотеку на Android, укажите это в конфигурации через `targetSpecs: [{ platform: 'android', specs: { libType: 'static' } }]`, как делает zlib, чтобы приложения линковали архив, а не искали `.so`. Все аргументы: [crossbind-build.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-build.md).",
    'Native dependencies': 'Нативные зависимости',
    "A package that links another declares it twice, each time with the variant that matches its own (a `-wasm` package depends on `-wasm` packages). The config's `dependencies` is what crossbind links and puts on the include path. The `dependencies` of `package.json` install it with your package and, in a workspace, build it before yours. Neither does the other's job.":
        'Пакет, который линкует другой, объявляет его дважды, каждый раз с вариантом, соответствующим своему (пакет `-wasm` зависит от пакетов `-wasm`). `dependencies` в конфигурации\u00a0— это то, что crossbind линкует и добавляет в путь include. `dependencies` в `package.json` устанавливают его вместе с вашим пакетом и в рабочем пространстве собирают его раньше вашего. Ни одно из них не делает работу другого.',
    'Rust crates': 'Крейты Rust',
    "A Rust crate ships as one package for every platform. Set `export.type: 'cargo'` and point `export.crate` at the folder holding `Cargo.toml`. The crate stays plain Rust: crossbind generates the bindings from the public items of its `src/lib.rs`.":
        "Крейт Rust поставляется одним пакетом для всех платформ. Задайте `export.type: 'cargo'` и укажите в `export.crate` папку с `Cargo.toml`. Крейт остаётся обычным Rust: crossbind генерирует биндинги из публичных элементов его `src/lib.rs`.",
    '`crossbind build -p <platform>` builds the crate for each target and puts the static library in `dist/prebuilt/<target>/lib/`, like any prebuilt; WASI is skipped. Add `@crossbind/core-embind-rust` as a dev dependency. `bindings.vectors` declares standalone `Vec<T>` classes of `i32`, `f64` or `bool`.':
        '`crossbind build -p <platform>` собирает крейт для каждой цели и кладёт статическую библиотеку в `dist/prebuilt/<target>/lib/`, как любой готовый пакет; WASI пропускается. Добавьте `@crossbind/core-embind-rust` как dev-зависимость. `bindings.vectors` объявляет отдельные классы `Vec<T>` из `i32`, `f64` или `bool`.',
    "Apps import the package by name, as in `import { initNative, RustyCounter } from '@crossbind/embind-rust-demo'`, with types mapped as on the [Rust](/guide/rust/#mapping) page. An app that finds no prebuilt for its target, or one built against another embind-rs, builds it first, with the toolchain any Rust build needs ([Rust](/guide/rust/#setup)).":
        "Приложения импортируют пакет по имени, например `import { initNative, RustyCounter } from '@crossbind/embind-rust-demo'`, с типами, сопоставленными как на странице [Rust](/guide/rust/#mapping). Приложение, которое не находит готовой сборки для своей цели или находит собранную под другой embind-rs, сначала собирает её с тулчейном, нужным любой сборке Rust ([Rust](/guide/rust/#setup)).",
    Licenses: 'Лицензии',
    'An app that ships your package takes on its license and those of everything linked in, so make that checkable, as the ports do:':
        'Приложение, которое поставляет ваш пакет, принимает его лицензию и лицензии всего, что в нём слинковано, поэтому сделайте это проверяемым, как порты:',
    'Pin the upstream source with `sha256` in the recipe. A mismatch refuses the build; without a pin the download is not checked.':
        'Закрепите исходники оригинального проекта через `sha256` в рецепте. При несовпадении сборка отказывается выполняться; без закрепления загрузка не проверяется.',
    "Ship the upstream license text as `LICENSE` in every package that carries binaries, and set the npm `license` field to the wrapped library's license as an SPDX expression.":
        'Поставляйте текст лицензии оригинального проекта как `LICENSE` в каждом пакете с бинарниками и задайте в поле `license` npm лицензию оборачиваемой библиотеки в виде выражения SPDX.',
    "In a family, record the upstream license once, in the meta package's `package.json` under `crossbind.upstream.license`: `declared`, `selected` for your pick of an `OR` expression, `files` and `copyright`. `crossbind licenses` reads it there; a package outside a family it lists from its `license` field and `LICENSE` file.":
        'В семействе запишите лицензию оригинального проекта один раз, в `package.json` метапакета в `crossbind.upstream.license`: `declared`, `selected`\u00a0— ваш выбор из выражения с `OR`, `files` и `copyright`. `crossbind licenses` читает её оттуда; пакет вне семейства он перечисляет по его полю `license` и файлу `LICENSE`.',
    'Declare third-party code the upstream compiles in under `bundled` in the recipe. The build copies its license texts to `dist/licenses/<name>/`, and `crossbind licenses --platform <platform>` lists it.':
        'Объявите сторонний код, который оригинальный проект вкомпилирует в себя, в `bundled` в рецепте. Сборка копирует его тексты лицензий в `dist/licenses/<name>/`, а `crossbind licenses --platform <platform>` его перечисляет.',
    'Run `crossbind licenses --check` in each platform package before you publish. Apps then write notices and an SBOM for everything they link with `--notices` and `--sbom` ([CLI](/guide/cli/#licenses)).':
        'Перед публикацией запустите `crossbind licenses --check` в каждом платформенном пакете. Тогда приложения запишут уведомления и SBOM для всего, что они линкуют, через `--notices` и `--sbom` ([CLI](/guide/cli/#licenses)).',
};
