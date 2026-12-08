// The guide's "Introduction" page (src/guide/pages/introduction.js) in Russian, keyed by its English.
export default {
    Introduction: 'Введение',
    Guide: 'Руководство',
    'What crossbind does, what one import buys you, and where the output runs.':
        'Что делает crossbind, что даёт один импорт и где работает результат.',
    'crossbind compiles C++ and Rust into WebAssembly, Node-API addons and native iOS and Android libraries, and hands them to JavaScript as an ordinary module. You import a header; the bindings are generated from it. The same sources also build into apps around a page of yours, and into executables that need no JavaScript.':
        'crossbind компилирует C++ и Rust в WebAssembly, аддоны Node-API и нативные библиотеки для iOS и Android и отдаёт их JavaScript как обычный модуль. Вы импортируете заголовочный файл; биндинги генерируются по нему. Из тех же исходников собираются и приложения вокруг вашей страницы, и исполняемые файлы, которым не нужен JavaScript.',
    'No glue code, no second build system. Whatever the header declares (functions, classes, inheritance, overloads, vectors, maps, enums) shows up in JavaScript under the same names.':
        'Ни связующего кода, ни второй системы сборки. Всё, что объявляет заголовочный файл (функции, классы, наследование, перегрузки, векторы, словари, перечисления), появляется в JavaScript под теми же именами.',
    'One import, no glue': 'Один импорт без связующего кода',
    'Put your C++ in `src/native` and import the header from JavaScript. Call `initNative()` once; after it resolves, everything the header declares is callable. In a browser the module runs in a Web Worker by default, so calls return promises.':
        'Положите свой C++ в `src/native` и импортируйте заголовочный файл из JavaScript. Вызовите `initNative()` один раз; после того как он завершится, всё, что объявляет заголовочный файл, можно вызывать. В браузере модуль по умолчанию работает в Web Worker, поэтому вызовы возвращают промисы.',
    'Rust works the same way: import a `.rs` file of the app, or a crates.io crate with `cargo:`. See [Rust](/guide/rust/).':
        'Rust работает так же: импортируйте файл `.rs` приложения или крейт с crates.io через `cargo:`. См. [Rust](/guide/rust/).',
    'Libraries you do not have to build': 'Библиотеки, которые не нужно собирать',
    '16 C and C++ libraries ship prebuilt as `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ and more, built from upstream sources at pinned versions. Install the variant for your platform and import its header; only your own code, the bindings and the final link are compiled.':
        '16 библиотек C и C++ поставляются готовыми как `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ и другие, собранные из исходников оригинальных проектов закреплённых версий. Установите вариант для своей платформы и импортируйте его заголовочный файл; компилируются только ваш собственный код, биндинги и финальная линковка.',
    'One `initNative()` covers every header you import. More in [Prebuilt libraries](/guide/libraries/); every library is listed under [Libraries](/extensions/#libraries).':
        'Один `initNative()` охватывает все импортируемые заголовочные файлы. Подробнее\u00a0— в разделе [Готовые библиотеки](/guide/libraries/); все библиотеки перечислены в разделе [Библиотеки](/extensions/#libraries).',
    'The same import reaches two registries: a Rust crate from [crates.io](/guide/crates-io/) with `cargo:`, and a C or C++ package from [ConanCenter](/guide/conan/) with `conan:`.':
        'Тот же импорт достаёт до двух реестров: крейт Rust с [crates.io](/guide/crates-io/) через `cargo:` и пакет C или C++ из [ConanCenter](/guide/conan/) через `conan:`.',
    'Where the output runs': 'Где работает результат',
    Platform: 'Платформа',
    'What is produced': 'Что получается',
    '[Browser](/guide/browser/)': '[Браузер](/guide/browser/)',
    'WebAssembly and a JavaScript loader, through your bundler':
        'WebAssembly и загрузчик JavaScript, через ваш бандлер',
    '[Node.js](/guide/node/)': '[Node.js](/guide/node/)',
    'WebAssembly, or a native Node-API addon': 'WebAssembly или нативный аддон Node-API',
    '[Edge](/guide/edge/)': '[Edge](/guide/edge/)',
    'WebAssembly for Cloudflare Workers, or a `wasi:http` component':
        'WebAssembly для Cloudflare Workers или компонент `wasi:http`',
    '[Electron](/guide/electron/)': '[Electron](/guide/electron/)',
    'The Node-API addon, loaded in the main process': 'Аддон Node-API, загружаемый в главном процессе',
    '[Apps](/guide/apps/)': '[Приложения](/guide/apps/)',
    'A macOS, Linux, Windows, iOS or Android app around your page':
        'Приложение для macOS, Linux, Windows, iOS или Android вокруг вашей страницы',
    '[React Native](/guide/react-native/)': '[React Native](/guide/react-native/)',
    'Native iOS and Android code over JSI, no wasm': 'Нативный код для iOS и Android через JSI, без wasm',
    '[Executables](/guide/executables/)': '[Исполняемые файлы](/guide/executables/)',
    'Native programs for macOS, Linux and Windows, or a WASI command':
        'Нативные программы для macOS, Linux и Windows или команда WASI',
    'Your JavaScript stays the same across these platforms; only the build target changes. Executables and `wasi:http` components run without a JavaScript host.':
        'Ваш JavaScript на всех этих платформах остаётся одинаковым; меняется только цель сборки. Исполняемые файлы и компоненты `wasi:http` работают без хоста JavaScript.',
    'What ends up in your bundle': 'Что попадает в ваш бандл',
    'Only the code your imported headers reach is linked in: two functions of a large library cost those functions, not the whole library. Android is the exception: its builds link whole archives.':
        'Линкуется только код, до которого доходят импортированные заголовочные файлы: две функции большой библиотеки стоят этих двух функций, а не всей библиотеки. Исключение\u00a0— Android: его сборки линкуют архивы целиком.',
    'What you can tune: [Performance and size](/guide/performance/).':
        'Что можно настроить: [Производительность и размер](/guide/performance/).',
    'Two ways to use it': 'Два способа использования',
    '**Write C++ or Rust yourself.** Your own sources in `src/native`, imported by header. Best when the work belongs on the native side: a whole pipeline in one call.':
        '**Пишите C++ или Rust сами.** Ваши собственные исходники в `src/native`, импортируемые через заголовочный файл. Лучше всего, когда работа должна выполняться на нативной стороне: целый конвейер за один вызов.',
    "**Call a prebuilt library from JavaScript.** Import the package's header and call it. The quickest start.":
        '**Вызывайте готовую библиотеку из JavaScript.** Импортируйте заголовочный файл пакета и вызывайте его. Самый быстрый старт.',
    'Both use the same `initNative()` and mix freely in one project.':
        'Оба способа используют один и тот же `initNative()` и свободно сочетаются в одном проекте.',
    'Why crossbind': 'Почему crossbind',
    'Beneath the header import, crossbind distributes native libraries for JavaScript runtimes: versioned packages, binaries per target, their dependencies, build recipes and runtime adapters.':
        'За импортом заголовочного файла crossbind распространяет нативные библиотеки для сред выполнения JavaScript: версионированные пакеты, бинарники под каждую целевую платформу, их зависимости, рецепты сборки и адаптеры среды выполнения.',
    '**Target-aware distribution.** One package family carries WebAssembly, iOS, Android, desktop and WASI variants, and each build takes only the one for its target.':
        '**Распространение с учётом целевой платформы.** Одно семейство пакетов несёт варианты для WebAssembly, iOS, Android, десктопа и WASI, и каждая сборка берёт только вариант для своей платформы.',
    '**Native dependency resolution.** Packages declare their native dependencies, so they are built and linked in the right order.':
        '**Разрешение нативных зависимостей.** Пакеты объявляют свои нативные зависимости, поэтому собираются и линкуются в правильном порядке.',
    '**A reproducible package contract.** Library recipes pin upstream versions, source hashes and licenses.':
        '**Воспроизводимый контракт пакета.** Рецепты библиотек закрепляют версии оригинальных проектов, хеши исходников и лицензии.',
    '**No hand-written binding glue.** Functions, classes, enums, containers and standard-library types bind from the header you already have.':
        '**Никакого написанного вручную связующего кода.** Функции, классы, перечисления, контейнеры и типы стандартной библиотеки становятся доступны в JavaScript по уже имеющемуся заголовочному файлу.',
    '**C++ and Rust.** Import your own sources, a `cargo:` crate or a native package the same way.':
        '**C++ и Rust.** Импортируйте собственные исходники, крейт через `cargo:` или нативный пакет одинаково.',
    '**First-party integrations and libraries.** Bundler plugins rebuild only what changed, and prebuilt libraries bring GDAL, SQLite, OpenSSL, GEOS, PROJ and more.':
        '**Собственные интеграции и библиотеки.** Плагины бандлеров пересобирают только изменённое, а готовые библиотеки приносят GDAL, SQLite, OpenSSL, GEOS, PROJ и другие.',
    'Limits worth knowing': 'Ограничения, которые стоит знать',
    'Browser OPFS needs `useWorker: true`: browsers give synchronous file access only in workers.':
        'OPFS в браузере требует `useWorker: true`: браузеры дают синхронный доступ к файлам только в worker.',
    "Browser multithread builds (`runtime: 'mt'`) need COOP/COEP headers in production. The thread pool has two workers by default; its size is configurable.":
        "Многопоточным сборкам для браузера (`runtime: 'mt'`) нужны заголовки COOP/COEP в продакшене. В пуле потоков по умолчанию два worker; его размер настраивается.",
    'Edge runtimes such as Cloudflare Workers run single-threaded with an in-memory filesystem: no workers, no OPFS.':
        'Edge-среды, такие как Cloudflare Workers, работают в одном потоке с файловой системой в памяти: ни worker, ни OPFS.',
    'Android builds link whole archives: unused code is not dropped there.':
        'Сборки для Android линкуют архивы целиком: неиспользуемый код там не отбрасывается.',
    'iOS and macOS builds need Xcode on a Mac, and iOS also CocoaPods. Rust for those platforms needs a local cargo. WASI commands need wasmtime on PATH.':
        'Сборкам для iOS и macOS нужен Xcode на Mac, а для iOS ещё и CocoaPods. Rust для этих платформ требует локального cargo. Командам WASI нужен wasmtime в PATH.',
    'There is no performance claim: a hand-written loop in JIT JavaScript can match the same algorithm in Wasm. The value is the libraries you would otherwise rewrite.':
        'Никаких заявлений о производительности: написанный вручную цикл в JIT-компилируемом JavaScript может сравняться с тем же алгоритмом в Wasm. Ценность\u00a0— в библиотеках, которые иначе пришлось бы переписывать.',
    'crossbind 2.0 is in beta: prereleases carry no compatibility guarantee until the first stable release.':
        'crossbind 2.0 находится в бете: предварительные версии не дают гарантий совместимости до первого стабильного релиза.',
    'Every option and default is in [Configuration](/guide/configuration/), [Runtime API](/guide/runtime-api/) and [CLI](/guide/cli/).':
        'Все параметры и значения по умолчанию описаны в разделах [Конфигурация](/guide/configuration/), [Runtime API](/guide/runtime-api/) и [CLI](/guide/cli/).',
    'Where to next': 'Что дальше',
    '[Quick start](/guide/quick-start/): from an empty folder to a running app.':
        '[Быстрый старт](/guide/quick-start/): от пустой папки до работающего приложения.',
    '[Tutorial](/tutorial/): short steps that run in your browser, with nothing to install.':
        '[Учебник](/tutorial/): короткие шаги, которые работают в вашем браузере, без установки.',
    '[C++](/guide/bindings/): the rules your headers follow, and the type table.':
        '[C++](/guide/bindings/): правила, которым следуют ваши заголовочные файлы, и таблица типов.',
    '[Troubleshooting](/guide/troubleshooting/): the most common errors and their fixes.':
        '[Устранение неполадок](/guide/troubleshooting/): самые частые ошибки и их исправления.',
};
