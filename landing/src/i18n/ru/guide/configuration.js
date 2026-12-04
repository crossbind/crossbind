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
    'Identity and dependencies': 'Имя и зависимости',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Называет результат (`lib<name>.a`) и папку браузера `/opfs/<name>/`.',
    'your package name': 'имя вашего пакета',
    "Other packages' configs, each imported from a platform variant such as `@crossbind/port-*-wasm/crossbind.config.js`, one per platform you build. Their own dependencies come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)).":
        'Конфигурации других пакетов, каждая импортируется из платформенного варианта, например `@crossbind/port-*-wasm/crossbind.config.js`, по одной на каждую платформу, под которую вы собираете. Их собственные зависимости подтягиваются, а многопоточная зависимость делает вашу сборку `mt` ([Потоки и worker](/guide/threading/#mt)).',
    'What the project takes from outside npm: `packages.cargo` holds the crates `cargo:` imports (crate name and Cargo dependency spec), `packages.conan` the packages `conan:` imports. See [Rust](/guide/rust/) and [Conan](/guide/conan/).':
        'Что проект берёт не из npm: `packages.cargo` содержит крейты, которые импортирует `cargo:` (имя крейта и спецификация зависимости Cargo), `packages.conan`\u00a0— пакеты, которые импортирует `conan:`. См. [Rust](/guide/rust/) и [Conan](/guide/conan/).',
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
    'Set them only when your layout differs.': 'Задавайте их, только если ваша структура отличается.',
    'derived from `native`': 'выводится из `native`',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker не видит ничего выше папки проекта. В монорепозитории укажите в `base` корень репозитория:',
    Target: 'Цель',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` сужает то, что собирается. Большинство проектов задают только `runtime`: `'st'` (по умолчанию) или `'mt'`. `mt` требует больше от хостинга; см. [Потоки и worker](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Настройки только для некоторых целей. Запись применяется, когда каждое заданное в ней поле (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) совпадает с целью.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'Её самому частому применению, поставке файлов данных, посвящена отдельная страница: [Файлы данных](/guide/assets/).',
    App: 'Приложение',
    "`app` describes an app (`target: { runtimeEnv: 'app' }`): its name, id, icon and window, the links that open it, the reasons it gives for devices, and its updates. [Apps](/guide/apps/#config) lists every key. `extensions` lists the app's extensions, each from its package's `crossbind.extension.js`.":
        "`app` описывает приложение (`target: { runtimeEnv: 'app' }`): его имя, идентификатор, значок и окно, ссылки, которые его открывают, причины, которые оно указывает для доступа к устройствам, и его обновления. Все ключи перечислены в разделе [Приложения](/guide/apps/#config). `extensions` перечисляет расширения приложения, каждое из `crossbind.extension.js` своего пакета.",
    Export: 'Экспорт',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` важен только при публикации пакета: он описывает, что получают его пользователи.',
    "`'cmake'` for C and C++, or `'cargo'` for a Rust crate built per platform.":
        "`'cmake'` для C и C++ или `'cargo'` для крейта Rust, собираемого под каждую платформу.",
    '`cargo` only: the folder that holds `Cargo.toml`.': 'Только `cargo`: папка, в которой лежит `Cargo.toml`.',
    'The `.a` basenames the build makes, one per entry.':
        'Базовые имена файлов `.a`, которые создаёт сборка, по одному на запись.',
    'The include and library folder names inside `dist`.': 'Имена папок include и библиотек внутри `dist`.',
    'Extra `Vec<T>` classes to expose without touching the Rust source.':
        'Дополнительные классы `Vec<T>`, которые нужно открыть, не трогая исходники Rust.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Линкует каждый архив целиком, не отбрасывая неиспользуемый код. Используйте только тогда, когда члены регистрируют себя из статических инициализаторов.',
    'TypeScript output': 'Результат для TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` оборачивает каждый сгенерированный тип возврата в `Promise<...>`\u00a0— для сред выполнения с worker.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Для авторов пакетов: записывает один `.d.ts` по публичным заголовочным файлам и настраивает `package.json`, чтобы импорты `<pkg>/<any>.h` получали типы.',
    'The rest': 'Остальное',
    'Which file extensions count as headers, sources and SWIG modules.':
        'Какие расширения файлов считаются заголовочными файлами, исходниками и модулями SWIG.',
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
