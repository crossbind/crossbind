// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Russian, keyed by its English.
export default {
    'Build state and targets': 'Состояние сборки и цели',
    'The state and target objects a build hook receives, and every built-in target.':
        'Объекты состояния и цели, которые получает хук сборки, и все встроенные цели.',
    'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.':
        'Хук `crossbind.build.js` получает объект `state` и объект `target`. Эта страница перечисляет все ключи обоих и встроенные цели.',
    'The state object': 'Объект состояния',
    'state.config (the resolved configuration)': 'state.config (разрешённая конфигурация)',
    'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:':
        'Результат `loadConfig()` из `src/state/loadConfig.js`. Все ключи:',
    'state.cache': 'state.cache',
    'Persisted to `.crossbind/cache.json` between builds:': 'Сохраняется в `.crossbind/cache.json` между сборками:',
    '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.':
        '`isSourceNewer` сравнивает mtime с этим кешем, чтобы решить, пересобирать ли цель.',
    'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:':
        'Помимо `cache.json`, сборка записывает файлы отпечатков рядом со своими артефактами и считает несовпадение промахом кеша, даже если артефакт существует:',
    "The Bridge lib's bridge-file set (names + contents, and each bridge's `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.":
        'Набор файлов моста библиотеки Bridge (имена + содержимое и `.key` каждого моста: хеш того, из чего он сделан, включая его заголовочный файл), чтобы библиотека, собранная из меньшего набора мостов или из заголовочного файла, который с тех пор изменился, не могла удовлетворить последующие сборки.',
    'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).':
        '`emccFlags` конфигурации, которые также влияют на состояние во время компиляции (`CROSSBIND_JSPI`).',
    "The final link's inputs: resolved `emccFlags`, the lib list with each archive's size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).":
        'Входные данные финальной линковки: разрешённые `emccFlags`, список библиотек с размером+mtime каждого архива, карта предзагружаемых данных, ресурсы рантайма, включённые в артефакт (`assets/js-runtime` + `assets/cpp-runtime`, с хешем содержимого), и схема линковки (какие архивы линкуются с `--whole-archive`, поэтому переключение `export.wholeArchive` само запускает перелинковку).',
    'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).':
        'Поэтому изменение `emccFlags`, добавление или удаление импорта `.h`, пересборка пакета зависимости или правка рантайма crossbind сами запускают перелинковку, без очистки `.crossbind`. `crossbind build` не останавливается и на существующем файле dist: решает отпечаток линковки, а очищенный dist вызывает новую линковку. Очищайте `.crossbind`, только когда меняется сам тулчейн (образ Docker или emsdk).',
    'state.system': 'state.system',
    'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:':
        'Загружается из `~/.crossbind/config.json` и объединяется со значениями по умолчанию из `core/crossbind/src/utils/systemKeys.js`:',
    'The target object': 'Объект цели',
    'A single entry from `state.targets[]`. Every key:': 'Один элемент из `state.targets[]`. Все ключи:',
    'The 32 built-in targets': '32 встроенные цели',
    'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):':
        'Из `core/crossbind/src/utils/targets.js` (единственный источник; его читают и state, и средство запуска wasi bin):',
    Wasm32: 'Wasm32',
    platform: 'platform',
    arch: 'arch',
    runtime: 'runtime',
    buildType: 'buildType',
    runtimeEnv: 'runtimeEnv',
    wasm: 'wasm',
    wasm32: 'wasm32',
    st: 'st',
    release: 'release',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    debug: 'debug',
    mt: 'mt',
    "**mt has no `edge` runtimeEnv.** Edge runtimes (Cloudflare Workers, Deno Deploy) don't expose Web Workers / SharedArrayBuffer. See [Edge](/guide/edge/#limits).":
        '**У mt нет runtimeEnv `edge`.** Edge-среды (Cloudflare Workers, Deno Deploy) не предоставляют Web Workers / SharedArrayBuffer. См. [Edge](/guide/edge/#limits).',
    'Wasm64 (memory-64; same axes)': 'Wasm64 (memory-64; те же оси)',
    "Same shape as wasm32 above, but `arch: 'wasm64'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).":
        "Та же структура, что у wasm32 выше, но с `arch: 'wasm64'`. Используется, когда нужно >4GB линейной памяти. Поддержка в браузерах частичная (Chrome 119+).",
    WASI: 'WASI',
    wasi: 'wasi',
    http: 'http',
    '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).':
        '**Сборки из одного модуля** (`wasm32-wasip3`): `wasi` делает из тех же архивов команду, а `http`\u00a0— HTTP-компонент (экспорт `wasi:http/handler`); оба работают в среде выполнения WASI, такой как wasmtime, а не в хосте JS. См. [Исполняемые файлы и WASI](/guide/executables/#wasi).',
    Android: 'Android',
    android: 'android',
    'arm64-v8a': 'arm64-v8a',
    x86_64: 'x86_64',
    '**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.':
        '**Android\u00a0— всегда `mt`.** Однопоточного варианта нет. NDK API 33, NDK {ndk}.',
    iOS: 'iOS',
    ios: 'ios',
    iphoneos: 'iphoneos',
    iphonesimulator: 'iphonesimulator',
    "**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native's floor is 15.1); bitcode embedded.":
        '**iOS\u00a0— всегда `mt`.** Однопоточного варианта нет. Минимальная версия развёртывания iOS\u00a0— 15.1 (Xcode 27 не принимает ничего ниже 15.0; минимум React Native\u00a0— 15.1); bitcode встроен.',
    targetSpecs: 'targetSpecs',
    'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).':
        'Элементы `targetSpecs[]` описаны на странице конфигурации: [targetSpecs](/reference/config/crossbind-config/#target-specs).',
    "When you write a hook, here's what to do": 'Что использовать при написании хука',
    'You want to': 'Вам нужно',
    'Use this': 'Используйте',
    'Read which target is being built': 'Узнать, какая цель собирается',
    'Find where source code is': 'Найти исходный код',
    '`state.config.paths.build` (extracted upstream sources land here)':
        '`state.config.paths.build` (сюда попадают распакованные исходники оригинального проекта)',
    'Find where artifacts go': 'Узнать, куда попадают артефакты',
    "Find a dep's installed headers/libs": 'Найти установленные заголовочные файлы/библиотеки зависимости',
    '`state.allDependencyPaths[target.path][libName].header` / `.lib`':
        '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
    'Add a CMake configure flag (`-D…`) to a recipe build':
        'Добавить флаг конфигурации CMake (`-D…`) в сборку по рецепту',
    '`getBuildParams` return value': 'возвращаемое значение `getBuildParams`',
    'Add a compiler flag to the sources crossbind compiles itself':
        'Добавить флаг компилятора для исходников, которые crossbind компилирует сам',
    'Add an emcc flag': 'Добавить флаг emcc',
    'Inject env to the running Wasm': 'Передать переменные окружения работающему Wasm',
    'Patch upstream source': 'Изменить исходники оригинального проекта',
    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook':
        'хук `replaceList` или `sourceReplaceList(target, depPaths)` в `crossbind.build.js`',
    'Bundle data files into the .data preload': 'Включить файлы данных в предзагрузку .data',
    '`targetSpecs[].specs.data` or platform-variant `data: {}`':
        '`targetSpecs[].specs.data` или `data: {}` платформенного варианта',
    'Run something before cmake': 'Запустить что-либо перед cmake',
};
