// The guide's "How it works" page (src/guide/pages/how-it-works.js) in Russian, keyed by its English.
export default {
    'How it works': 'Как это работает',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.':
        'Что выполняется при сборке: целевые платформы, мосты, граница тулчейна и кеш.',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        'Вы никогда не вызываете компилятор сами, поэтому полезно знать, что делает сборка crossbind\u00a0— от `crossbind build` до файлов, которые подхватывает ваш бандлер.',
    'The pipeline': 'Конвейер',
    '**Config.** `crossbind.config.js` is read and merged with the extensions listed by the project and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**Конфигурация.** `crossbind.config.js` читается и объединяется с расширениями, которые перечисляет проект, и настройками машины в `~/.crossbind/config.json`. Подтягиваются и зависимости зависимостей; если какая-то из них многопоточная, проект собирается как `mt`.',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, threading, output, buildType}` combinations this machine can build.':
        '**Целевые платформы.** Параметры CLI сужают матрицу целей до сочетаний `{platform, arch, threading, output, buildType}`, которые может собрать эта машина.',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        '**Библиотека.** Для каждой цели ваш C++ компилируется в статическую библиотеку с помощью CMake или configure: в Docker для wasm, Android и WASI, через Xcode для iOS.',
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        '**Мосты.** Каждый импортированный заголовочный файл становится исходником моста, который регистрирует свои биндинги; именно это делает классы и функции видимыми в JavaScript.',
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and for iOS, Xcode links the archives the build lists.":
        '**Линковка.** Архивы линкуются в wasm-модуль или команду WASI, архив крейта Rust подготавливается, а для iOS Xcode линкует архивы, которые перечисляет сборка.',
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
    "Docker sees the project's workspace root, the nearest folder up with a `pnpm-workspace.yaml` or a `package.json` that has `workspaces`, else the project folder, and each package linked in from outside it, read-only.":
        'Docker видит корень рабочего пространства проекта\u00a0— ближайшую папку выше, где есть `pnpm-workspace.yaml` или `package.json` с полем `workspaces`, а иначе папку проекта,\u00a0— и каждый пакет, подключённый извне, только для чтения.',
    'Cache and rebuilds': 'Кеш и пересборка',
    Path: 'Путь',
    'What it holds': 'Что хранит',
    'Safe to delete': 'Можно удалить',
    "build cache: CMake output, the project's own archive, generated bridges, generated types":
        'кеш сборки: вывод CMake, собственный архив проекта, сгенерированные мосты, сгенерированные типы',
    'yes; the next build remakes it': 'да; следующая сборка создаст его заново',
    "a library's static archive and headers, which other packages link against":
        'статический архив и заголовочные файлы библиотеки, с которыми линкуются другие пакеты',
    'yes, but dependents must rebuild': 'да, но зависимые пакеты нужно будет пересобрать',
    'what your app loads': 'то, что загружает ваше приложение',
    yes: 'да',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        'Сборка пропускается, если её результат новее исходников. В режиме разработки плагины бандлеров пересобирают при изменении `.h` или `.cpp`.',
    'When a change is not picked up': 'Когда изменение не подхватывается',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `nativeDir` does not point where you think it does.':
        'Сначала перезапустите dev-сервер. Устаревший артефакт почти всегда значит, что исходник старше результата или `nativeDir` указывает не туда, куда вы думаете.',
    'The override hierarchy': 'Иерархия переопределений',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        'Чтобы изменить поведение сборки, используйте **самый высокий** уровень, который подходит: чем выше уровень, тем меньшей частью сборки вы владеете.',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        'Сузить набор собираемых целей: `target.{platform, arch, runtime, buildType}`.',
    'Compiler and linker options: `compileFlags` and `linkFlags` take lists or functions of the target.':
        'Параметры компилятора и линкера: `compileFlags` и `linkFlags` принимают списки или функции от цели.',
    'Project-wide: `extensions`, `overrides`, `without`, `platforms`, `output`.':
        'Для всего проекта: `extensions`, `overrides`, `without`, `platforms`, `output`.',
    'Package authoring: `library.recipe` hooks - source fetch, patches, build parameters, extra libs.':
        'Создание пакетов: хуки `library.recipe`\u00a0— загрузка исходников, патчи, параметры сборки, дополнительные библиотеки.',
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        'На всю машину: `~/.crossbind/config.json` (раннер, команда Xcode, локальный wasi-sdk).',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        'Уровни с первого по третий описаны в разделе [Конфигурация](/reference/config/crossbind-config/), четвёртый\u00a0— в разделе [Публикация пакетов](/guide/publishing-a-library/#build-hooks). Все уровни полностью: [Точки переопределения](/reference/config/overrides/).',
};
