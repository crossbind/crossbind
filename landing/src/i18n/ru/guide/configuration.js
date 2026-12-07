// The guide's "Configuration" page (src/guide/pages/configuration.js) in Russian, keyed by its English.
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
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Называет результат (`lib<name>.a`) и папку браузера `/opfs/<name>/`.',
    'your package name': 'имя вашего пакета',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/).":
        'Библиотеки, источники пакетов, языки и расширения приложения — каждое как `crossbind.extension.js` своего пакета, вызванный с его опциями, который `crossbind add` устанавливает и добавляет в список. Собственные библиотеки библиотеки приходят вместе с ней, а многопоточная делает вашу сборку `mt` ([Потоки и worker](/guide/threading/#mt)). `cpp({ … })` делает доступными в JavaScript ваши собственные заголовочные файлы C и C++ ([ниже](#cpp)), `cargo({ … })` содержит крейты, которые импортирует `cargo:`, а `conan({ … })` — пакеты, которые импортирует `conan:`: см. [Rust](/guide/rust/) и [Conan](/guide/conan/).',
    'A library rebuilt from source with other flags, and the libraries and extensions left out, read in the project being built alone: see [Rebuilding from source](/guide/libraries/#rebuild).':
        'Библиотека, пересобранная из исходников с другими флагами, а также исключённые библиотеки и расширения читаются только в собираемом проекте: см. [Пересборка из исходников](/guide/libraries/#rebuild).',
    Paths: 'Пути',
    'Always `import.meta.url`.': 'Всегда `import.meta.url`.',
    'The project root.': 'Корень проекта.',
    'the folder of `config`': 'папка `config`',
    'A root above the project, for a monorepo (see below).': 'Корень выше проекта, для монорепозитория (см. ниже).',
    'The C++ source roots, **an array**. Their order sets include precedence.':
        'Корни исходников C++, **массив**. Их порядок задаёт приоритет include.',
    'The build cache.': 'Кеш сборки.',
    'The staging folder.': 'Промежуточная папка.',
    'Where the built files go.': 'Куда попадают собранные файлы.',
    'the same as `build`': 'то же, что `build`',
    'Set it only when your layout differs.': 'Задавайте его, только если ваша структура отличается.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker не видит ничего выше папки проекта. В монорепозитории укажите в `base` корень репозитория:',
    'C and C++ headers': 'Заголовочные файлы C и C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'Ваши собственные заголовочные файлы становятся доступны в JavaScript через `cpp` из `@crossbind/extension-cpp`, который `crossbind add @crossbind/extension-cpp` устанавливает и добавляет в список. Библиотека, поставляющая заголовочные файлы, приносит его сама, поэтому проекту, который импортирует только заголовочные файлы своих библиотек, больше ничего добавлять не нужно. Его настройки — опции его вызова:',
    'The folders of your headers and of your SWIG modules (`.i`), relative to this file.':
        'Папки ваших заголовочных файлов и ваших модулей SWIG (`.i`) относительно этого файла.',
    'The endings of headers and of SWIG modules.': 'Расширения заголовочных файлов и модулей SWIG.',
    "Your libraries' headers a package binds whole into its Node.js addons, by path or by package name.":
        'Заголовочные файлы ваших библиотек, которые пакет целиком делает доступными в своих аддонах Node.js, по пути или по имени пакета.',
    "What SWIG needs to read a library's headers, which the library gives cpp in its own `crossbind.extension.js` and which reach its headers alone: see [Publishing](/guide/publishing/#family).":
        'То, что нужно SWIG, чтобы прочитать заголовочные файлы библиотеки: библиотека передаёт это cpp в своём `crossbind.extension.js`, и это касается только её заголовочных файлов. См. [Публикация пакетов](/guide/publishing/#family).',
    Target: 'Цель',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` сужает то, что собирается. Большинство проектов задают только `runtime`: `'st'` (по умолчанию) или `'mt'`. `mt` требует больше от хостинга; см. [Потоки и worker](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Настройки только для некоторых целей. Запись применяется, когда каждое заданное в ней поле (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) совпадает с целью.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'Её самому частому применению, поставке файлов данных, посвящена отдельная страница: [Файлы данных](/guide/assets/).',
    App: 'Приложение',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [Apps](/guide/apps/#config) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` в `extensions` описывает приложение (`target: { runtimeEnv: 'app' }`) своими опциями: его имя, id, значок и окно, ссылки, которые его открывают, и причины, которые оно указывает для доступа к устройствам. [Приложения](/guide/apps/#config) перечисляют каждую опцию. `extensions` перечисляет и другие расширения приложения, каждое вызванное со своими опциями, например `updater({ url, publicKey })`.",
    Export: 'Экспорт',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` важен только при публикации пакета: он описывает, что получают его пользователи.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing/#rust)).":
        "`'cmake'` для C и C++. Крейт Rust вместо этого указывает `rust({ crate: '.' })` в своих `extensions` ([Публикация пакетов](/guide/publishing/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Базовые имена файлов `.a`, которые создаёт сборка, по одному на запись.',
    'The include and library folder names inside `dist`.': 'Имена папок include и библиотек внутри `dist`.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Линкует каждый архив целиком, не отбрасывая неиспользуемый код. Используйте только тогда, когда члены регистрируют себя из статических инициализаторов.',
    'TypeScript output': 'Результат для TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` оборачивает каждый сгенерированный тип возврата в `Promise<...>`\u00a0— для сред выполнения с worker.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Для авторов пакетов: записывает один `.d.ts` по публичным заголовочным файлам и настраивает `package.json`, чтобы импорты `<pkg>/<any>.h` получали типы.',
    'The rest': 'Остальное',
    "Which file extensions count as C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Какие расширения файлов считаются исходниками C и C++; расширения заголовочных файлов и модулей SWIG задаёт cpp ([выше](#cpp)).',
    'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.':
        'Не задавайте его здесь: хуки сборки находятся в `crossbind.build.js`, который объединяется с конфигурацией.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Переопределяет проверку того, включена ли цель; по умолчанию она проверяет, существует ли результат цели.',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).':
        'Настройки машины (раннер, команда Xcode, локальный wasi-sdk) находятся в `~/.crossbind/config.json`, а не в конфигурации проекта. Если настройку может изменить несколько уровней, используйте самый высокий: см. [иерархию переопределений](/guide/architecture/#overrides).',
    'Not in this file: runtime options': 'Не в этом файле: параметры времени выполнения',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` в `crossbind.config.js` ничего не делает. Параметры времени выполнения передаются в `initNative`:',
    'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).':
        'Все параметры описаны в разделе [Runtime API](/guide/runtime-api/#options). Сильнее всего на поведение влияют [Потоки и worker](/guide/threading/) и [Файлы](/guide/filesystem/).',
};
