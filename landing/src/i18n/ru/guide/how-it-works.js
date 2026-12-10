// The guide's "How it works" page (src/guide/pages/how-it-works.js) in Russian, keyed by its English.
export default {
    'How it works': 'Как это работает',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.':
        'Что выполняется при сборке: целевые платформы, мосты, граница тулчейна и кеш.',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        'Вы никогда не вызываете компилятор сами, поэтому полезно знать, что делает сборка crossbind\u00a0— от `crossbind build` до файлов, которые подхватывает ваш бандлер.',
    'The pipeline': 'Конвейер',
    '**Config.** `crossbind.config.js` is read and merged with `crossbind.build.js` (packages only) and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**Конфигурация.** `crossbind.config.js` читается и объединяется с `crossbind.build.js` (только у пакетов) и настройками машины в `~/.crossbind/config.json`. Подтягиваются и зависимости зависимостей; если какая-то из них многопоточная, проект собирается как `mt`.',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, runtime, runtimeEnv, buildType}` combinations this machine can build.':
        '**Целевые платформы.** Параметры CLI сужают матрицу целей до сочетаний `{platform, arch, runtime, runtimeEnv, buildType}`, которые может собрать эта машина.',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        '**Библиотека.** Для каждой цели ваш C++ компилируется в статическую библиотеку с помощью CMake или configure: в Docker для wasm, Android и WASI, через Xcode для iOS.',
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        '**Мосты.** Каждый импортированный заголовочный файл становится исходником моста, который регистрирует свои биндинги; именно это делает классы и функции видимыми в JavaScript.',
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and the iOS slices become an xcframework.":
        '**Линковка.** Архивы линкуются в wasm-модуль или команду WASI, архив крейта Rust подготавливается, а срезы iOS собираются в xcframework.',
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**Загрузчик.** Загрузчик JavaScript для среды выполнения записывается рядом с бинарником.',
    'Targets are the unit of work': 'Единица работы\u00a0— целевая платформа',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        'Всё после конфигурации выполняется для каждой цели, и цель есть в каждом имени файла: `myapp-wasm-wasm32-st-release.browser.js`\u00a0— это платформа, архитектура, рантайм, тип сборки и среда выполнения. Поэтому сборки `st` и `mt` нельзя перепутать, а их смешение в одном бандле приводит к явной ошибке.',
    'The JavaScript runtime layer': 'Слой рантайма JavaScript',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        'Загрузчик\u00a0— это одно ядро и небольшой адаптер для каждой среды: как находятся файлы (URL в браузере, файловая система в Node.js и на edge), OPFS и монтирование файлов в браузере и мост к worker. Поэтому `initNative()` ведёт себя одинаково везде.',
    'Where the toolchain lives': 'Где находится тулчейн',
    Target: 'Цель',
    'Runs in': 'Где работает',
    Needs: 'Что нужно',
    'wasm, Android': 'wasm, Android',
    'the digest-pinned Docker image': 'Docker-образ, закреплённый по дайджесту',
    Docker: 'Docker',
    WASI: 'WASI',
    'Docker, or a local wasi-sdk when configured': 'Docker или локальный wasi-sdk, если он настроен',
    'Docker or wasi-sdk 34+': 'Docker или wasi-sdk 34+',
    iOS: 'iOS',
    'the host': 'хост',
    'macOS, Xcode, CocoaPods': 'macOS, Xcode, CocoaPods',
    Rust: 'Rust',
    "Rust's tool image beside the platform's; the host for iOS and macOS":
        'Образ инструментов Rust рядом с образом платформы; хост для iOS и macOS',
    'Docker; on a Mac, the cargo toolchain': 'Docker; на Mac\u00a0— тулчейн cargo',
    'Docker sees nothing above the project folder; in a monorepo, set `paths.base` ([Configuration](/reference/config/crossbind-config/#paths)).':
        'Docker не видит ничего выше папки проекта; в монорепозитории задайте `paths.base` ([Конфигурация](/reference/config/crossbind-config/#paths)).',
    'Cache and rebuilds': 'Кеш и пересборка',
    Path: 'Путь',
    'What it holds': 'Что хранит',
    'Safe to delete': 'Можно удалить',
    'build cache: CMake output, generated bridges, generated types':
        'кеш сборки: вывод CMake, сгенерированные мосты, сгенерированные типы',
    'yes; the next build remakes it': 'да; следующая сборка создаст его заново',
    'the static library and headers other packages link against':
        'статическая библиотека и заголовочные файлы, с которыми линкуются другие пакеты',
    'yes, but dependents must rebuild': 'да, но зависимые пакеты нужно будет пересобрать',
    'what your app loads': 'то, что загружает ваше приложение',
    yes: 'да',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        'Сборка пропускается, если её результат новее исходников. В режиме разработки плагины бандлеров пересобирают при изменении `.h` или `.cpp`.',
    'When a change is not picked up': 'Когда изменение не подхватывается',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `paths.native` does not point where you think it does.':
        'Сначала перезапустите dev-сервер. Устаревший артефакт почти всегда значит, что исходник старше результата или `paths.native` указывает не туда, куда вы думаете.',
    'The override hierarchy': 'Иерархия переопределений',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        'Чтобы изменить поведение сборки, используйте **самый высокий** уровень, который подходит: чем выше уровень, тем меньшей частью сборки вы владеете.',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        'Сузить набор собираемых целей: `target.{platform, arch, runtime, buildType}`.',
    'Per-target flags and data, declaratively: `targetSpecs[].specs.{cmake.compileOptions, binary.emccFlags, env, data, ignoreLibName, binary.wasiFlags}`.':
        'Флаги и данные для каждой цели, декларативно: `targetSpecs[].specs.{cmake.compileOptions, binary.emccFlags, env, data, ignoreLibName, binary.wasiFlags}`.',
    'Project-wide: `extensions`, `overrides`, `without`, `functions.isEnabled`, `paths.cmake`.':
        'Для всего проекта: `extensions`, `overrides`, `without`, `functions.isEnabled`, `paths.cmake`.',
    'Package authoring: `crossbind.build.js` hooks - source fetch, patches, build parameters, extra libs.':
        'Создание пакетов: хуки `crossbind.build.js`\u00a0— загрузка исходников, патчи, параметры сборки, дополнительные библиотеки.',
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        'На всю машину: `~/.crossbind/config.json` (раннер, команда Xcode, локальный wasi-sdk).',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        'Уровни с первого по третий описаны в разделе [Конфигурация](/reference/config/crossbind-config/), четвёртый\u00a0— в разделе [Публикация пакетов](/guide/publishing-a-library/#build-hooks). Все уровни полностью: [Точки переопределения](/reference/config/overrides/).',
};
