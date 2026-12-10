// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Russian, keyed by its English.
export default {
    '33': '33',
    'Override points': 'Точки переопределения',
    'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.':
        'Шестнадцать мест, где можно изменить сборку, от наименее до наиболее инвазивного, и значения по умолчанию, которые они меняют.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.':
        'crossbind выбирает значение по умолчанию для каждого флага сборки, переменной окружения, пути и тулчейна. Вот шестнадцать мест, где их можно изменить, в пяти уровнях от наименее до наиболее инвазивного; начинайте с наименее инвазивного, которое решает задачу.',
    'Layer 1: Target filter (narrow the build matrix)': 'Уровень 1: фильтр целей (сужение матрицы сборки)',
    '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}':
        '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
    'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.':
        'Ограничивает, какие встроенные цели собираются. Не меняет ни одного значения по умолчанию; пропускает цели, которые вам не нужны.',
    "When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).":
        'Когда обращаться к этому **в первую очередь**: чтобы поставлять быстрее (не собирайте iOS для внутреннего инструмента на Node) или чтобы ограничить сборку отдельного пакета (пакету только для wasm незачем определять варианты ios/android).',
    'Layer 2: Per-target declarative overrides': 'Уровень 2: декларативные переопределения для отдельных целей',
    '2. targetSpecs[].specs.cmake.compileOptions': '2. targetSpecs[].specs.cmake.compileOptions',
    "Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.":
        'Добавляет флаги компилятора для исходников, которые crossbind компилирует собственным CMakeLists (ваши нативные исходники и сгенерированные биндинги), для подходящих целей. Элементы из зависимостей тоже добавляются. Флаги конфигурации CMake (`-D…`) для оригинальной библиотеки задаются в `getBuildParams` её рецепта (#11); массив в `specs.cmake` отклоняется.',
    '3. targetSpecs[].specs.binary.emccFlags': '3. targetSpecs[].specs.binary.emccFlags',
    'Append `-s` / `-O` flags to emcc command. Wasm only.': 'Добавляет флаги `-s` / `-O` к команде emcc. Только wasm.',
    '4. targetSpecs[].specs.env': '4. targetSpecs[].specs.env',
    'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.':
        'Переменные окружения работающего модуля. Значение может быть чистой функцией от `(state, target)`, которую crossbind вызывает везде, где читает окружение ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), а `_CROSSBIND_DATA_PATH_` в значении становится папкой данных во время выполнения. У `crossbind.config.js` нет `env` верхнего уровня.',
    '5. targetSpecs[].specs.data': '5. targetSpecs[].specs.data',
    'Bundle data files into the `.data` preload.': 'Включает файлы данных в предзагрузку `.data`.',
    '6. targetSpecs[].specs.ignoreLibName': '6. targetSpecs[].specs.ignoreLibName',
    'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.':
        'Исключает определённые имена `.a` из строки линковки. Используйте, когда оригинальная библиотека конфликтует с другой транзитивной зависимостью.',
    'Layer 3: crossbind.config.js global': 'Уровень 3: глобальные настройки crossbind.config.js',
    '7. functions.isEnabled: (target) => boolean': '7. functions.isEnabled: (target) => boolean',
    'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.':
        'Переопределяет проверку по умолчанию «можно ли собрать эту цель?» (по умолчанию возвращает true, если выходной бинарник цели уже существует). Полезно, чтобы пропускать тяжёлые цели в подмножествах CI.',
    '8. extensions: [...], without and overrides': '8. extensions: [...], without и overrides',
    "`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.":
        "`extensions` перечисляет то, с чем собирается проект: библиотеки, источники пакетов, языки и расширения приложения, каждое вызванное со своими опциями, например `gdal({ features: ['jpeg2000'] })` ([Граф](/reference/extension-api/libraries/#the-graph)). Платформенные пакеты библиотеки линкуются в порядке, который задают их файлы `package.json` (топологический порядок pnpm согласно ADR-0002), а библиотека графа, у которой `target.runtime` равен `'mt'`, автоматически переводит вас на `mt`.",
    "`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.":
        "`without: ['lerc']` исключает библиотеку или расширение, которые принёс бы граф, а `overrides: { proj: { getBuildParams } }` пересобирает библиотеку из исходников с другими флагами ([Настройка сборки](/guide/customizing-a-build/)). Оба читаются только в собираемом проекте.",
    '9. paths.cmake': '9. paths.cmake',
    "Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind's bundled CMakeLists works for almost every project.":
        'Указывает на собственный `CMakeLists.txt` вместо стандартного для проекта. Нужно редко: встроенный CMakeLists crossbind подходит почти для любого проекта.',
    'Layer 4: crossbind.build.js hooks (package authors only)':
        'Уровень 4: хуки crossbind.build.js (только для авторов пакетов)',
    "These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.":
        'Они предназначены для авторов семейств библиотек в `extensions/`, которые оборачивают оригинальную библиотеку. Приложения-потребители не пишут `crossbind.build.js`.',
    '10. getURL: (version) => string': '10. getURL: (version) => string',
    'Source acquisition: the CLI downloads the tarball at this URL and extracts it.':
        'Получение исходников: CLI скачивает архив по этому URL и распаковывает его.',
    '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]':
        '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
    "Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.":
        "Возвращает флаги, добавляемые к `cmake configure` (или к `configureProgram`, по умолчанию `./configure`, если `buildType: 'configure'`). Получает текущую `target`, пути зависимостей этой цели (`depPaths.<libName>.header`, `.lib`), расширение библиотеки (`'so'` на Android, `'a'` в остальных случаях) и папку сборки цели.",
    '12. getExtraLibs: (target) => string[]': '12. getExtraLibs: (target) => string[]',
    'Returns extra libs to add to the link line beyond what `dependencies` already wires up.':
        'Возвращает дополнительные библиотеки для строки линковки сверх того, что уже подключает `dependencies`.',
    '13. env: ((target) => string[]) | string[]': '13. env: ((target) => string[]) | string[]',
    'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.':
        'Переменные окружения во время сборки (CFLAGS, CXXFLAGS, LDFLAGS в виде строковых литералов). В отличие от `targetSpecs[].specs.env` (#4), который относится ко времени выполнения.',
    '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>':
        '14. replaceList: [{regex, replacement, paths}] или sourceReplaceList: (target, depPaths) => Array<...>',
    "Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.":
        'Изменяет исходники оригинального проекта через регулярное выражение. Используйте, когда в оригинальной библиотеке есть встроенные функции процессора, сырые указатели или платформенный ассемблер, которые не компилируются для вашей цели.',
    'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.':
        'Реальный пример: gdal-wasm использует это, чтобы отключить встроенные функции процессора; curl-wasm\u00a0— чтобы заменить вызовы сокетов на `emscripten_fetch`.',
    "`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.":
        '`replaceList` изменяет распакованные исходники один раз, для всех целей. `sourceReplaceList` выполняется для каждой цели в сборке `configure`, на копии исходников этой цели.',
    "An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).":
        "Исправление оригинального проекта, которого нет в закреплённом релизе, вместо этого помещается в `patches`\u00a0— в виде унифицированного diff, который опубликовал оригинальный проект: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. Он применяется через `git apply` перед `replaceList`, а патч, который не применяется, останавливает сборку ([crossbind.build.js](/reference/config/crossbind-build/)).",
    '15. beforeRun: (cmakeDir) => Array<{program, parameters}>':
        '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
    'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).':
        'Выполняет команды оболочки перед конфигурацией cmake (например, `autoreconf -fi` для проектов на autotools).',
    "16. copyToSource / copyToDist: { 'src': ['dest', ...] }":
        "16. copyToSource / copyToDist: { 'src': ['dest', ...] }",
    "`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).":
        '`copyToSource` добавляет файлы в папку сборки перед конфигурацией (подсказка линковщику empty.cpp в gdal). `copyToDist` поставляет дополнительные файлы рядом с артефактами (cacert.pem в openssl).',
    'Layer 5: System (machine-wide)': 'Уровень 5: система (для всей машины)',
    '~/.crossbind/config.json: host-wide keys': '~/.crossbind/config.json: ключи для всей машины',
    'Required for iOS device builds (not the simulator).': 'Нужен для сборок для устройств iOS (не для симулятора).',
    "This machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.":
        'Ключ загрузки этой машины, который подписывает релиз приложения для Android и его бандл; его задаёт `crossbind app key upload` ([Ключ загрузки](/guide/google-play/#upload-key)). Окружение: `CROSSBIND_ANDROID_KEYSTORE`.',
    "The upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'Псевдоним ключа загрузки в `ANDROID_KEYSTORE`. Окружение: `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.":
        'Файл `.p8` ключа API App Store Connect, с которым `crossbind app store --send` и `crossbind app release` обращаются к App Store Connect, загрузки идут вместо аккаунта Xcode, а Apple нотаризует приложение для macOS ([Подпись приложения для macOS](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` хранит его полный путь и отклоняет сам текст ключа. Окружение: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.":
        'ID ключа, который видно в имени файла, если это `AuthKey_<key id>.p8`. Окружение: `CROSSBIND_APPLE_API_KEY_ID`.',
    "The key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.":
        'Issuer ID ключа, который App Store Connect показывает над своими ключами. Окружение: `CROSSBIND_APPLE_API_ISSUER`.',
    "Where toolchain steps run. `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `'LOCAL'` skips Docker and needs every toolchain installed. `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.":
        "Где выполняются шаги тулчейна. `'DOCKER_EXEC'` повторно использует долгоживущий контейнер, который вы создаёте сами. crossbind никогда его не создаёт; если его нет или он неправильный, crossbind выводит точную команду `docker run`, имя и оба монтирования. `'LOCAL'` обходится без Docker, и ему нужны все установленные тулчейны. `'REMOTE'` отправляет шаги каждого образа на раннер этого образа, не дожидаясь описанной ниже блокировки, и останавливает шаг, у образа которого нет адреса ([Удалённые сборки](/guide/remote-builds/)). На Mac `@crossbind/bridge-tools` делает все мосты, кроме моста Android, при любом раннере, поэтому сборка для macOS или iOS, которую компилирует Xcode, выполняется только на Mac. При любом из раннеров Docker одновременно запущенные сборки компилируются по очереди, поскольку их контейнеры делят память виртуальной машины Docker; ожидающая сборка сообщает об этом и называет `~/.crossbind/docker-compile.lock`. Окружение: `CROSSBIND_RUNNER`.",
    "Under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.":
        'При `RUNNER=REMOTE`\u00a0— адрес раннера этого образа. Его токен берётся только из `CROSSBIND_TOKEN_<IMAGE>` в окружении. Окружение: `CROSSBIND_REMOTE_URL_<IMAGE>`.',
    'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.':
        'При `RUNNER=REMOTE`\u00a0— раннер каждого образа, у которого нет собственного адреса; его токен берётся из `CROSSBIND_TOKEN`. Окружение: `CROSSBIND_REMOTE_URL`.',
    'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.':
        'Префикс реестра, из которого скачиваются образы сборки, например `registry.example.dev/crossbind`. crossbind добавляет дайджест релиза, поэтому сборки остаются воспроизводимыми. Окружение: `CROSSBIND_REGISTRY_MIRROR`.',
    'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.':
        'Образ для сборок wasm и wasi вместо закреплённого. Ссылка без дайджеста релиза теряет гарантию воспроизводимости. Окружение: `CROSSBIND_IMAGE_WEB`.',
    'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.':
        'То же для сборок android. Окружение: `CROSSBIND_IMAGE_ANDROID`.',
    'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.':
        'То же для приложений для Android, которые собираются и упаковываются в образе android-app. Окружение: `CROSSBIND_IMAGE_ANDROID_APP`.',
    "Environment only. An image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.":
        'Только окружение. Образ из Docker этой машины, который сборки этого образа монтируют как образ инструментов Rust, чтобы его протестировать. Гарантия воспроизводимости теряется. Для монтирования образа нужен Docker Engine 28 или новее.',
    "These apply to every crossbind project on the machine. Use them sparingly: they don't travel with the project.":
        'Они действуют для всех проектов crossbind на машине. Используйте их экономно: они не переносятся вместе с проектом.',
    "`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.":
        '`~/.crossbind/` хранит всё остальное, что есть у crossbind на машине: вход в облако crossbind (`credentials.json`), ключ загрузки Android (`keys/`), отладочный ключ Android (`android/`) и, в Windows, секреты расширений (`secrets/`). То, что crossbind скачивает или собирает заново (крейты, пакеты Conan, Hermes, кеши Gradle), находится в `~/.crossbind/cache/`, которую можно удалить, когда не выполняется ни одна сборка. Ранние релизы хранили настройки в `~/.crossbind.json`, а свои кеши\u00a0— в самой `~/.crossbind/`; первый запуск после обновления с такого релиза переносит настройки в `~/.crossbind/config.json` и удаляет эти кеши, которые сборки затем заново скачивают в `cache/`. Контейнер `RUNNER=DOCKER_EXEC` монтирует части `cache/`: создайте его заново после обновления и после удаления `cache/`.',
    '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.':
        '`CROSSBIND_SCCACHE=1`, заданная только в окружении, направляет каждую компиляцию C, C++, Objective-C и Objective-C++ через [sccache](https://github.com/mozilla/sccache), который собственные переменные `SCCACHE_*` направляют на кеш: по умолчанию на папку, либо на S3 и R2 с `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` и ключами `AWS_*`.',
    "A wasm build compiles without it: sccache can cache none of emscripten's compiles.":
        'Wasm-сборка компилируется без него: sccache не может кешировать ни одну компиляцию emscripten.',
    "crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.":
        'crossbind добавляет платформу и архитектуру цели к `SCCACHE_C_CUSTOM_CACHE_BUSTER`, которую sccache включает в хеш каждого ключа, поскольку компиляторы образа Windows берут свою цель из собственных имён.',
    "A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.":
        'На Mac sccache должен быть в `PATH` (`brew install sccache`). Сборки в Docker запускают собственный sccache образа, начиная с семейства образов 1.0.21, и получают настройки по имени, поэтому ни один ключ не попадает в командную строку; `SCCACHE_DIR` монтируется, а при `DOCKER_EXEC` он должен находиться внутри проекта.',
    "`RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.":
        '`RUNNER=REMOTE` его отклоняет, поскольку раннеру понадобились бы ключи вашего кеша.',
    'Defaults reference': 'Справочник значений по умолчанию',
    'Emscripten flags (always-on, set by buildWasm.js)': 'Флаги Emscripten (всегда включены, задаются в buildWasm.js)',
    '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.':
        '🔒 не меняйте, ✅ можно безопасно переопределить, ⚠️ меняйте только по указанной причине.',
    '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.':
        '🔒 **`-O3`**, release: максимальная оптимизация. Не меняйте, если только не отлаживаете проблему генерации кода.',
    '✅ **`-O0`**, debug: no optimization.': '✅ **`-O0`**, debug: без оптимизации.',
    '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.': '🔒 **`-msimd128`**, wasm: набор инструкций SIMD128.',
    '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.':
        '🔒 **`-sMEMORY64=1`**, только wasm64: 64-битная память, задаётся через `target.arch`, а не флагом.',
    "✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten's 64KB. A size in the config wins (see `STACK_SIZE` below).":
        '✅ **`-sSTACK_SIZE=1MB`** (и `-sSTACK_OVERFLOW_CHECK=1` в debug), когда линковка включает Rust: стек для кода Rust; сборка C++ сохраняет 64KB Emscripten. Размер в конфигурации имеет приоритет (см. `STACK_SIZE` ниже).',
    '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).':
        '✅ **`-pthread`** и **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, только mt: пул потоков не более чем из 2 worker, 1 там, где `hardwareConcurrency` недоступен. `PTHREAD_POOL_SIZE` настраивается (см. ниже).',
    '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.':
        '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, только mt: аварийное завершение, когда запрашивается больше pthread, чем вмещает пул; без роста. Уменьшайте до `1` (предупреждать и расти) или `0` (расти молча), только если ваш код запускает потоки без ограничений.',
    '🔒 **`-lembind`**, always: the embind binding library. Required.':
        '🔒 **`-lembind`**, всегда: библиотека биндингов embind. Обязателен.',
    '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.':
        '✅ **`-Wl,--whole-archive`**, только архив Bridge: сохраняет регистрации embind (статические инициализаторы). `export.wholeArchive: true` в приложении возвращает старую схему со всеми архивами; библиотека может объявить то же в собственной конфигурации.',
    '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.':
        '🔒 **`-fwasm-exceptions`**, всегда: исключения C++ через Wasm EH. Необходим, чтобы работал `throw`.',
    '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.': '🔒 **`-sWASM=1`**, всегда: вывод wasm, а не asm.js.',
    "🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind's bundling depends on.":
        '🔒 **`-sMODULARIZE=1`**, всегда: обёртка ES-модуля, от которой зависит бандлинг crossbind.',
    '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.':
        '🔒 **`-sDYNAMIC_EXECUTION=0`**, всегда: без `eval` и `new Function`. Необходим при строгой Content Security Policy.',
    '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".':
        '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, всегда: размер таблицы функций. Увеличьте при «Cannot enlarge function table».',
    '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.':
        '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, всегда: куча растёт во время выполнения. Не отключайте.',
    "🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind's fs adapters depend on.":
        '🔒 **`-sFORCE_FILESYSTEM=1`**, всегда: всегда включает файловую систему, от которой зависят адаптеры fs crossbind.',
    '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.':
        '🔒 **`-sWASMFS`**, browser и node: новый бэкенд файловой системы, от которого зависит OPFS.',
    "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS's Node backend.":
        '🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` и `fdatasync` для файла хоста завершаются успешно, а не ловушкой в бэкенде Node у WasmFS.',
    "🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind's bundling depends on.":
        '🔒 **`-sEXPORT_NAME=Module2`**, всегда: пространство имён JavaScript, от которого зависит бандлинг crossbind.',
    'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.':
        'Emscripten 6.0.13 включает интеграцию WebAssembly с BigInt для всех поддерживаемых движков. Поэтому crossbind полагается на это значение тулчейна по умолчанию, а не передаёт устаревшую настройку `WASM_BIGINT`; значения `i64` по-прежнему пересекают границу JavaScript как `bigint`.',
    'Per-runtimeEnv flags': 'Флаги для каждого runtimeEnv',
    runtimeEnv: 'runtimeEnv',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    'CMake flags (set by getCmakeParameters.js)': 'Флаги CMake (задаются в getCmakeParameters.js)',
    '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.': '🔒 **`-DPROJECT_NAME`**: `general.name`; внутренний.',
    '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.':
        '🔒 **`-DPROJECT_TARGET_*`**: платформа, arch, runtime и buildType, для маршрутизации.',
    '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.':
        '🔒 **`-DBUILD_TYPE=STATIC`**, wasm и ios: статические библиотеки, которых требуют emcc и фреймворки iOS.',
    "🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android's dynamic loading requires.":
        '🔒 **`-DBUILD_TYPE=SHARED`**, android: разделяемые библиотеки, которых требует динамическая загрузка Android.',
    '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.':
        '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm и ios: обратное к предыдущему.',
    '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.':
        '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, для каждой платформы: закреплённый тулчейн.',
    '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).':
        '🔒 **`-DANDROID_PLATFORM=android-33`**, android: уровень API NDK, фиксированный (см. уровень API Android ниже).',
    '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.':
        '🔒 **`-DANDROID_STL=c++_shared`**, android: один рантайм C++. Каждая библиотека приложения линкует единственный `libc++_shared.so`, который оно поставляет, поскольку Android сравнивает `type_info` по адресу.',
    '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).':
        '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: минимальная версия iOS, фиксированная (см. минимальную версию развёртывания iOS ниже).',
    'System defaults': 'Системные значения по умолчанию',
    Variable: 'Переменная',
    Source: 'Исходный код',
    'Android NDK': 'Android NDK',
    'Docker image pin': 'Закрепление образа Docker',
    'Android API': 'Android API',
    'CMake flag': 'Флаг CMake',
    'iOS deployment': 'Развёртывание iOS',
    '15.1': '15.1',
    Bitcode: 'Bitcode',
    'embedded (release) / marker (debug)': 'встроенный (release) / маркер (debug)',
    'iOS only': 'только iOS',
    'Emscripten cache': 'Кеш Emscripten',
    '`/emsdk/upstream/emscripten/cache` in the web image': '`/emsdk/upstream/emscripten/cache` в образе web',
    'WASI flags (`-p wasi`)': 'Флаги WASI (`-p wasi`)',
    "Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk's clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc's `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.":
        'Компиляция (C и C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` для C++). Явный `--target` важен: clang из sdk по-прежнему по умолчанию использует wasip1. Возможность цели `-mexception-handling` открывает `setjmp.h` из wasi-libc; движки выполняют только стандартный формат EH, отсюда и переключатель legacy.',
    'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).':
        'Линковка (после всех архивов, поскольку порядок важен): `-lunwind -lsetjmp -lwasi-emulated-*`, а также `assets/wasi-runtime/stubs.c` (семейство `dlopen`, которое корректно завершается ошибкой, и `pthread_atfork` без действия).',
    "`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34's p3 libc, including negative end-relative offsets.":
        '`-Wl,--wrap=lseek` направляет `SEEK_END` через `fstat` и абсолютный `SEEK_SET`. Благодаря этому последующие записи идут в возвращённую позицию с libc p3 из wasi-sdk 34, в том числе при отрицательных смещениях относительно конца.',
    'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.':
        'Дополнительные флаги для каждой цели: `targetSpecs[].specs.binary.wasiFlags`.',
};
