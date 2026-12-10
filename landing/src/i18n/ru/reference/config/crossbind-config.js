// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Russian, keyed by its English.
export default {
    Configuration: 'Конфигурация',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'Всё, что может объявить crossbind.config.js, и как разрешаются его пути.',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        '`crossbind.config.js` лежит в корне проекта и настраивает сборку. Параметры времени выполнения передаются в `initNative(opts)`. Большинству проектов хватает строк ниже.',
    'The minimum': 'Минимум',
    'Always set paths.config': 'Всегда задавайте paths.config',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        'Относительные пути разрешаются от этого файла. Без него сборка, запущенная из другой папки, ищет ваши исходники не там.',
    'Identity and extensions': 'Идентификация и расширения',
    'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.':
        'Называет результат, `lib<name>.a` и `<name>.xcframework`, и папки браузера `/opfs/<name>/` и `/memfs/<name>/`.',
    'your package name, else `crossbindsample`': 'имя вашего пакета, иначе `crossbindsample`',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package's `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).":
        'Библиотеки, источники пакетов, языки и расширения приложения\u00a0— каждое как `crossbind.extension.js` своего пакета, вызванный с его опциями, который `crossbind add` устанавливает и добавляет в список. Собственные библиотеки библиотеки приходят вместе с ней, а многопоточная делает вашу сборку `mt` ([Потоки и worker](/guide/threads/#mt)). `cpp({ … })` делает доступными ваши собственные заголовочные файлы C и C++ ([ниже](#cpp)), `cargo({ … })` содержит крейты, которые импортирует `cargo:`, а `conan({ … })`\u00a0— пакеты, которые импортирует `conan:`: см. [Rust](/guide/rust/) и [Conan](/guide/conan/). Расширение можно также написать прямо в конфигурации\u00a0— как объект той формы, которую даёт `crossbind.extension.js` пакета ([Дескриптор и роли](/reference/extension-api/descriptor/)).',
    "The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind's own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.":
        'Библиотеки и расширения, которые проект исключает, по имени: библиотека, которую слинковал бы его граф, расширение, которое приносит граф, или одно из собственных расширений crossbind, которые есть у приложения, например `menu`, вместе с тем, что страница из него вызывает, его командами, магазинами и установщиками. Опция приложения, которую читает одно из них, останавливает сборку. Читается только в собираемом проекте.',
    none: 'нет',
    "The libraries the project builds from source otherwise than their recipes say, by name, with the recipe's keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library's feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal's call. Read in the project being built alone: in a library's own build, one that changes a dependency is reported, and stops the build npm runs before publishing.":
        "Библиотеки, которые проект собирает из исходников не так, как говорят их рецепты, по имени, с ключами рецепта, например `zlib: { rebuild: true }` или `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: см. [Пересборка из исходников](/guide/prebuilt-libraries/#rebuild) и [Настройка сборки](/guide/customizing-a-build/). Сюда же относится фича библиотеки, которую её автор не включил, например `gdal: { features: { gpsbabel: { getBuildParams } } }`; проект включает её в вызове gdal. Читается только в собираемом проекте: в собственной сборке библиотеки о переопределении, которое меняет зависимость, сообщается, и оно останавливает сборку, которую npm запускает перед публикацией.",
    "`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project's targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).":
        '`crossbind add <package>` устанавливает расширение и добавляет его в `extensions`; для библиотеки он также устанавливает платформенные пакеты целей проекта. Расширения, которые приносит расширение, приходят вместе с ним, в одном графе из этого списка, правила которого описаны в разделе [Граф](/reference/extension-api/libraries/#the-graph).',
    "A library's features are its optional parts: a list turns them on, as `gdal({ features: ['jpeg2000'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.":
        "Фичи библиотеки\u00a0— это её необязательные части: список включает их, например `gdal({ features: ['jpeg2000'] })`, а `{ curl: false }` выключает одну из них. Готовая сборка, в которой нет того, что запрашивает граф, один раз собирается из исходников со всем, что запросил каждый, кто её объявил.",
    "A package source takes its packages as its call's parameters: `conan` a version, a Conan range such as `'[>=1.3 <2]'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).":
        "Источник пакетов принимает свои пакеты как параметры своего вызова: `conan`\u00a0— версию, диапазон Conan, например `'[>=1.3 <2]'`, или `{ version, options }`, а `cargo`\u00a0— версию или `{ version, features, defaultFeatures }`, принося с собой `rust`. Библиотека или расширение объявляют свои пакеты так же, каждый источник объединяет то, что ему передано, а при расхождении решает проект. Необъявленный импорт `conan:` или `cargo:` останавливает сборку. Их опции: [conan()](/reference/extension-options/conan/) и [rust() и cargo()](/reference/extension-options/rust/).",
    Paths: 'Пути',
    'Always `import.meta.url`.': 'Всегда `import.meta.url`.',
    'The project root.': 'Корень проекта.',
    'the folder of `config`, else the current folder': 'папка `config`, иначе текущая папка',
    'A root above the project, for a monorepo (see below).': 'Корень выше проекта, для монорепозитория (см. ниже).',
    'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.':
        'Корни исходников C++, **массив**. Их порядок задаёт приоритет include. `cpp()` ищет здесь заголовочные файлы и модули SWIG, если его `paths` не указывают иное.',
    'The build cache.': 'Кеш сборки.',
    'The staging folder.': 'Промежуточная папка.',
    'Where the built files go.': 'Куда попадают собранные файлы.',
    'the same as `build`': 'то же, что `build`',
    'The path of `CMakeLists.txt`. Set it only when your layout differs.':
        'Путь к `CMakeLists.txt`. Задавайте его, только если ваша структура отличается.',
    'They resolve in this order:': 'Они разрешаются в таком порядке:',
    'With `paths.config`, `paths.project` defaults to its folder.':
        'При заданном `paths.config` значение `paths.project` по умолчанию\u00a0— его папка.',
    'A `paths.project` given resolves to an absolute path.': 'Заданный `paths.project` разрешается в абсолютный путь.',
    'With neither, the project is the current folder.':
        'Если не задано ни то ни другое, проект\u00a0— это текущая папка.',
    'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.':
        'Все остальные пути\u00a0— `base`, `cache`, `build`, `output`, `native` и `cmake`\u00a0— затем разрешаются относительно `paths.project`.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker не видит ничего выше папки проекта. В монорепозитории укажите в `base` корень репозитория:',
    'C and C++ headers': 'Заголовочные файлы C и C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'Ваши собственные заголовочные файлы становятся доступны в JavaScript через `cpp` из `@crossbind/extension-cpp`, который `crossbind add @crossbind/extension-cpp` устанавливает и добавляет в список. Библиотека, поставляющая заголовочные файлы, приносит его сама, поэтому проекту, который импортирует только заголовочные файлы своих библиотек, больше ничего добавлять не нужно. Его настройки\u00a0— опции его вызова:',
    '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.':
        '[cpp()](/reference/extension-options/cpp/) перечисляет все опции с их значениями по умолчанию.',
    Target: 'Цель',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).":
        "`target` сужает то, что собирается. Большинство проектов задают только `runtime`: `'st'` (по умолчанию) или `'mt'`. `mt` требует больше от хостинга; см. [Потоки и worker](/guide/threads/).",
    "`'st'`, single-threaded, or `'mt'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser's production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `'mt'` makes it `'mt'`.":
        "`'st'`\u00a0— однопоточный или `'mt'`\u00a0— многопоточный wasm, которому нужен `SharedArrayBuffer`, а значит, и заголовки COOP/COEP в браузерном продакшене ([Потоки и worker](/guide/threads/)). Библиотека из `extensions`, которая является `'mt'`, делает его `'mt'`.",
    "The binary a build makes: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` or `'app'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `'node'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `'native'` an executable on those four. Under `-p wasi`, `'wasi'` is a command and `'http'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `'app'` is an app's host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin's build the app's ([Apps](/guide/apps/)).":
        "Бинарник, который создаёт сборка: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` или `'app'`. Обычно не задаётся: плагины бандлеров выбирают свой, а в командной строке `-e` выбирает один или несколько и имеет приоритет над этим значением. Если нет ни того ни другого, `crossbind build` создаёт только статические архивы в `<paths.output>/prebuilt/<target>/`. `'node'`\u00a0— это wasm-модуль при `-p wasm` и аддон Node-API при `-p darwin`, `linux`, `linuxmusl` или `win32`, а `'native'`\u00a0— исполняемый файл на этих четырёх. При `-p wasi` `'wasi'`\u00a0— это команда, а `'http'`\u00a0— сервисный компонент wasi:http ([Исполняемые файлы и WASI](/guide/executables/)). `'app'`\u00a0— это хост приложения при `-p darwin` или `linux`, проект Xcode при `-p ios` и проект Gradle при `-p android`; если задать его здесь, он также делает сборку плагина Vite сборкой приложения ([Приложения](/guide/apps/)).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Настройки только для некоторых целей. Запись применяется, когда каждое заданное в ней поле (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) совпадает с целью.',
    'An entry applies where each of these it sets matches:':
        'Элемент применяется там, где совпадает каждое из заданных в нём значений:',
    "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` or `'win32'`":
        "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` или `'win32'`",
    "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` or `'x64'`":
        "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` или `'x64'`",
    "`'st'` or `'mt'`": "`'st'` или `'mt'`",
    "`'release'` or `'debug'`": "`'release'` или `'debug'`",
    "`'browser'`, `'node'` or `'edge'`": "`'browser'`, `'node'` или `'edge'`",
    'And its `specs`:': 'И его `specs`:',
    'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).':
        'Флаги компилятора для исходников, которые crossbind компилирует сам ([Точки переопределения](/reference/config/overrides/)).',
    '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.':
        'Флаги `-s` и `-O` для emcc, только на wasm. Они идут после `-O3` по умолчанию, поэтому `-Oz` или `-Os` имеет приоритет.',
    "Flags added to the link of a wasi command, on platform `'wasi'` alone ([Executables and WASI](/guide/executables/)).":
        "Флаги, добавляемые к линковке команды wasi, только на платформе `'wasi'` ([Исполняемые файлы и WASI](/guide/executables/)).",
    "The system libraries the native link of an addon, an executable or an app needs, on every platform but `'wasm'` and `'wasi'`. Dependencies' flags add up.":
        "Системные библиотеки, которые нужны нативной линковке аддона, исполняемого файла или приложения, на всех платформах, кроме `'wasm'` и `'wasi'`. Флаги зависимостей суммируются.",
    "Environment variables of the running module. A value may be a function of `(state, target)`, and the app's value wins over a dependency's.":
        'Переменные окружения работающего модуля. Значение может быть функцией от `(state, target)`, и значение приложения имеет приоритет над значением зависимости.',
    "Data files bundled into the `.data` preload, as `{ 'src-dir': 'dest-dir' }`.":
        "Файлы данных, включаемые в предзагрузку `.data`, в виде `{ 'src-dir': 'dest-dir' }`.",
    '`.a` names left off the link line.': 'Имена `.a`, исключаемые из строки линковки.',
    "On platform `'wasi'`, `env` and `data` are also the runtime contract of a `-bin` command's runner: data folders become `--dir` preopens, and `env` the guest's environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.":
        "На платформе `'wasi'` `env` и `data`\u00a0— это также контракт среды выполнения для средства запуска команды `-bin`: папки данных становятся предоткрытыми каталогами `--dir`, а `env`\u00a0— окружением гостя, где `_CROSSBIND_DATA_PATH_` обозначает смонтированный `/data`.",
    'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).':
        'Её самому частому применению, поставке файлов данных, посвящена отдельная страница: [Файлы данных](/guide/data-files/).',
    App: 'Приложение',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` в `extensions` описывает приложение (`target: { runtimeEnv: 'app' }`) своими опциями: его имя, id, значок и окно, ссылки, которые его открывают, и причины, которые оно указывает для доступа к устройствам. Все опции перечислены на странице [Настройки приложения](/reference/app/window/). `extensions` перечисляет и другие расширения приложения, каждое вызванное со своими опциями, например `updater({ url, publicKey })`.",
    'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.':
        'Опция, переданная `app()`, которую не читает ни crossbind, ни одно из расширений, перечисленных в конфигурации, останавливает сборку.',
    Export: 'Экспорт',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` важен только при публикации пакета: он описывает, что получают его пользователи.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).":
        "`'cmake'` для C и C++. Крейт Rust вместо этого указывает `rust({ crate: '.' })` в своих `extensions` ([Публикация пакетов](/guide/publishing-a-library/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Базовые имена файлов `.a`, которые создаёт сборка, по одному на запись.',
    'The include and library folder names inside `dist`.': 'Имена папок include и библиотек внутри `dist`.',
    "By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package's own config, for members that register themselves from static initializers and must never be dropped.":
        'По умолчанию целиком линкуется только сгенерированный архив моста, а каждый другой архив сокращается до того, до чего доходит мост. `true` линкует каждый архив целиком: в приложении\u00a0— старая схема; в собственной конфигурации пакета\u00a0— для членов, которые регистрируют себя из статических инициализаторов и никогда не должны отбрасываться.',
    'A library of its own C++:': 'Библиотека с собственным кодом C++:',
    'TypeScript output': 'Результат для TypeScript',
    "`'sync'` types the bindings as they are. `'promise'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).":
        "`'sync'` типизирует биндинги как есть. `'promise'` оборачивает каждый сгенерированный тип возвращаемого значения в `Promise<...>`\u00a0— для приложения, которое работает с `initNative({ useWorker: true })` или другим асинхронным мостом, где каждый вызов разрешается позже. Конструкторы в любом случае остаются типизированными как синхронные: пишите `await new X(...)`, который ничего не делает в синхронной среде выполнения и нужен под worker ([TypeScript](/reference/js/typescript/)).",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Для авторов пакетов: записывает один `.d.ts` по публичным заголовочным файлам и настраивает `package.json`, чтобы импорты `<pkg>/<any>.h` получали типы.',
    'The rest': 'Остальное',
    "The endings of C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Расширения файлов исходников C и C++; расширения заголовочных файлов и модулей SWIG задаёт cpp ([выше](#cpp)).',
    'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.':
        'Не задавайте его здесь: хуки сборки находятся в [crossbind.build.js](/reference/config/crossbind-build/), который объединяется с конфигурацией.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Переопределяет проверку того, включена ли цель; по умолчанию она проверяет, существует ли результат цели.',
    "The git tag a published package's source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package's own; a project that tags each release once writes `'v{version}'`. The tag must exist where the repository is public.":
        "Тег git, на котором находятся исходники опубликованного пакета и на который ссылаются шаги перелинковки библиотеки LGPL, в виде `{repository}/tree/{tag}`. `{name}` и `{version}`\u00a0— собственные значения пакета; проект, который ставит тег на каждый релиз один раз, пишет `'v{version}'`. Тег должен существовать там, где репозиторий публичен.",
    'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).':
        'Собственная команда WASI проекта как команда npm: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` делает `main()` из `src/native`, который собирает `crossbind build -p wasi -e wasi`, командой npm `wordfreq-wasi`. Для этого нужны `paths: { output: \'dist\' }` и, в `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Исполняемые файлы и WASI](/guide/executables/)).',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).':
        'Настройки машины (раннер, команда Xcode, локальный wasi-sdk) находятся в `~/.crossbind/config.json`, а не в конфигурации проекта. Если настройку может изменить несколько уровней, используйте самый высокий: см. [Точки переопределения](/reference/config/overrides/).',
    'Not in this file: runtime options': 'Не в этом файле: параметры времени выполнения',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` в `crossbind.config.js` ничего не делает. Параметры времени выполнения передаются в `initNative`:',
    'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).':
        'Все параметры описаны в разделе [Runtime API](/reference/js/init-native/#options). Сильнее всего на поведение влияют [Потоки и worker](/guide/threads/) и [Файлы](/guide/files/).',
};
