// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Russian, keyed by its English.
export default {
    'crossbind.build.js': 'crossbind.build.js',
    "Every export of a package's build hooks file, and when the CLI calls each.":
        'Каждый экспорт файла хуков сборки пакета и когда CLI вызывает каждый из них.',
    "A package author's file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'Файл автора пакета: как получить и собрать оригинальную библиотеку, которую оборачивает пакет. Приложения его никогда не пишут. Сборка объединяет его экспорты с `config.build` файла `crossbind.config.js`, лежащего рядом.',
    Shape: 'Структура',
    Source: 'Исходный код',
    'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.':
        'URL архива оригинального проекта, который CLI скачивает и распаковывает в `state.config.paths.build`. `version`\u00a0— это поле `nativeVersion` из `package.json`.',
    'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.':
        'Другие URL https, которые раздают тот же архив. Если загрузка по `getURL` не удаётся или её байты не совпадают с `sha256`, CLI по очереди пробует эти адреса. Строки лицензий и SBOM по-прежнему называют `getURL`.',
    'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.':
        'Контрольная сумма архива, который возвращает `getURL`, проверяемая при загрузке. Строки лицензий и SBOM и блок происхождения пакета `-bin` берут её отсюда, и пакету, который публикует бинарники, она нужна.',
    'Build system': 'Система сборки',
    "`'cmake'` runs CMake's configure and build steps. `'configure'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.":
        "`'cmake'` выполняет шаги конфигурации и сборки CMake. `'configure'` выполняет `./configure && make` для проекта на autotools, как это делает [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl).",
    "With `buildType: 'configure'`: the configure script to run. OpenSSL's is `./Configure`, with a capital C.":
        "При `buildType: 'configure'`: скрипт конфигурации, который нужно запустить. У OpenSSL это `./Configure`, с заглавной C.",
    "With `buildType: 'configure'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.":
        "При `buildType: 'configure'`: шаг make, разделённый на фазы, если одного `make` недостаточно,\u00a0— так, OpenSSL нужны `make all`, а затем `make install`.",
    'Tools and vendored copies': 'Инструменты и включённые в исходники копии',
    'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).':
        'Только в пакете `-bin`: карта его инструментов. Из неё сборка выводит обёртки команд npm, `.npmignore`, `crossbind-bin.json` и multicall-инструмент, а также записывает `crossbind.provenance` и составную лицензию в `package.json`. Её схема описана в [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).',
    "Third-party code the upstream compiles into the artifact, by platform, as GDAL's built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.":
        'Сторонний код, который оригинальный проект компилирует в артефакт, по платформам, например встроенные кодеки GDAL. `crossbind licenses` делает из него строки уведомлений и SBOM с текстами лицензий из дерева исходников, которые сборка копирует в `dist/licenses/<name>/`, поэтому они есть и у пакета, установленного из npm.',
    'Configure step': 'Шаг конфигурации',
    "Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target's dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `'so'` on Android and `'a'` elsewhere; and `buildPath` the target's build folder. Branch on `target.platform`, as `'wasm'`, `'android'` or `'ios'`, and on `target.runtime`, `'st'` or `'mt'`.":
        "Дополнительные флаги CMake `-D` или аргументы `configure`. `target`\u00a0— цель сборки, `{ platform, arch, runtime, … }`; `depPaths`\u00a0— пути зависимостей этой цели, `depPaths.<libName>.header` и `.lib`; `ext`\u00a0— `'so'` на Android и `'a'` в остальных случаях; а `buildPath`\u00a0— папка сборки цели. Ветвитесь по `target.platform`, например `'wasm'`, `'android'` или `'ios'`, и по `target.runtime`, `'st'` или `'mt'`.",
    'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.':
        'Переменные окружения сборки, например `CFLAGS`, `CXXFLAGS` и `LDFLAGS`, каждая\u00a0— строка `NAME=value`. Не путайте с `targetSpecs[].specs.env` из `crossbind.config.js`, который задаёт окружение, в котором работает код.',
    'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.':
        'Библиотеки, добавляемые в строку линковки сверх тех, которые линкуют `dependencies`. Нужны редко: большинство оригинальных библиотек объявляют свои сами.',
    'Changing the source': 'Изменение исходников',
    "Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL's wasm build gates a CPU intrinsic this way, curl's swaps in Emscripten's Fetch API, and SQLite's Android build fixes its Makefile.":
        'Изменяет распакованные исходники перед конфигурацией: `regex` сопоставляется с файлами, которые называет `paths` (glob-шаблоны относительно `state.config.paths.build`), и заменяется на `replacement`. Так wasm-сборка GDAL отключает встроенную функцию процессора, сборка curl подставляет Fetch API Emscripten, а сборка SQLite для Android исправляет свой Makefile.',
    "`replaceList` as a function, for a regex or a replacement made from the target and its dependencies' paths.":
        '`replaceList` в виде функции\u00a0— для регулярного выражения или замены, составленных из цели и путей её зависимостей.',
    'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.':
        'Унифицированные diff-файлы относительно выпущенных исходников, с путями относительно их корня, применяемые один раз через `git apply` перед `replaceList`, поэтому git должен быть в `PATH`. Патч, который не применяется, останавливает сборку, а добавление, изменение или удаление патча заново распаковывает исходники и пересобирает все цели. `advisories` называет то, что исправляет патч, чтобы бот зависимостей перестал сообщать об этих бюллетенях безопасности для закреплённого релиза. Патч удаляется, как только его включит релиз. Так zlib, jpegturbo и expat несут исправления безопасности из оригинальных проектов.',
    'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.':
        'Файлы, которые копируются в папку сборки перед конфигурацией, каждый по путям, которые он перечисляет. Так GDAL добавляет пустой `.cpp`, благодаря которому линковщик включает объектные файлы, которые иначе пропустил бы.',
    'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.':
        'Файлы, поставляемые рядом с собранными артефактами, каждый по путям, которые он перечисляет внутри папки вывода. Так OpenSSL поставляет свой набор сертификатов CA.',
    Lifecycle: 'Жизненный цикл',
    'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.':
        'Изменяет `state` один раз\u00a0— после загрузки конфигурации и до сборки любой цели. Большинству пакетов это не нужно.',
    "Commands run before CMake's configure step, as an autotools project regenerates its configure script after `replaceList` changes it.":
        'Команды, которые выполняются перед шагом конфигурации CMake,\u00a0— например, когда проект на autotools заново генерирует свой скрипт конфигурации после того, как его изменит `replaceList`.',
    'How the CLI uses these hooks': 'Как CLI использует эти хуки',
    'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:':
        'Для каждого платформенного пакета (`-wasm`, `-android`, `-ios` и остальных) сборка:',
    "Reads the package's `nativeVersion` from `package.json`.": 'Читает `nativeVersion` пакета из `package.json`.',
    'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.':
        'Вызывает `getURL(version)`, чтобы заполнить `state.config.paths.build`, а затем по очереди каждый из `getMirrors(version)`, пока загрузка не удаётся или не совпадает с `sha256`.',
    "Builds it: with `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.":
        "Собирает его: при `buildType: 'cmake'`\u00a0— `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; при `buildType: 'configure'`\u00a0— `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.",
    'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.':
        'Собирает артефакты (`.a`, `include/`, …) в `state.config.paths.output`.',
};
