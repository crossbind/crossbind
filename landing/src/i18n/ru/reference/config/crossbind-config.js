// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Russian, keyed by its English.
export default {
    Configuration: 'Конфигурация',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'Задайте значения сборки по умолчанию в crossbind.config.js или crossbind.config.mjs в корне проекта.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'Задайте значения сборки по умолчанию в `crossbind.config.js` или `crossbind.config.mjs` в корне проекта. Файл экспортирует один объект. Параметры времени выполнения относятся к [initNative](/reference/js/init-native/).',
    'A browser project': 'Проект для браузера',
    'Project and extensions': 'Проект и расширения',
    'Base name for files. Defaults to the package name without its scope.':
        'Базовое имя файлов. По умолчанию\u00a0— имя пакета без области (scope).',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'Массив дескрипторов расширений или функция от `{ platform }`, которая его возвращает. Импортируйте пакет и вызовите его экспорт по умолчанию с его параметрами.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "Имена расширений, которые нужно исключить, например `['deb', 'zip']`. Обязательный пакет может сделать этот выбор недопустимым.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'Измените [настройки библиотеки](/reference/config/overrides/) по имени расширения.',
    Directories: 'Каталоги',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'Одна папка или список папок с нативными исходниками. Пути указываются относительно проекта.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'Папка для готовых файлов. По умолчанию `dist`. Используйте `release` для приложения, веб-инструмент которого пишет в `dist`. Два каталога должны быть разными, в том числе через символические ссылки.',
    'C++ sources': 'Исходники C++',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "Передайте [расширению C++](/reference/extension-options/cpp/) дополнительные каталоги, например `cpp({ headerDir: ['include'] })`.",
    Targets: 'Цели',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'Имя или список. Встроенные варианты включают `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` и `wasi-http`. Расширения могут добавлять результаты, например `app` и `react-native`.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'Список платформ. Используйте `host` для этой машины или выберите `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` или `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'Архитектура, массив или функция, которая выбирает архитектуры. Приложение для macOS по умолчанию объединяет arm64 и x64.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'Выберите `st` или `mt` либо массив для результатов, которые допускают выбор.',
    'Settings that vary by target': 'Настройки, зависящие от цели',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'Следующие настройки также принимают функции от цели. Если вернуть `null` или `undefined`, настройка сохранит значение по умолчанию для этой цели. Литеральной настройке задайте значение объявленного типа.',
    'List of compiler arguments for project sources.': 'Список аргументов компилятора для исходников проекта.',
    'List of linker arguments.': 'Список аргументов линкера.',
    'Map environment names to string values.': 'Сопоставляет имена переменных окружения строковым значениям.',
    'Map data files to their destinations in the build.': 'Сопоставляет файлы данных их местам назначения в сборке.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "Имена или префиксы, оканчивающиеся на `*`, которые передаются WASI-программам. Только проект приложения может разрешить все переменные с помощью `['*']`.",
    'Apps and stores': 'Приложения и магазины',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "Выберите инструмент по имени, когда файлы конфигурации есть у нескольких. Для собственной сборки укажите массив команды, например `['node', 'build.mjs']`.",
    'List of store names to use by default for upload, release and store commands.':
        'Список названий магазинов, которые по умолчанию используют команды загрузки, выпуска и магазина.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'Расширение результата объявляет, что оно создаёт. Удостоверение приложения и параметры отображения задайте в [app()](/reference/app/window/). Архив библиотеки и детали рецепта задайте в [library](/reference/extension-api/libraries/).',
    'Type declarations': 'Объявления типов',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'Используйте `sync` или `promise` как стиль генерируемых объявлений. С `-sJSPI` в `linkFlags` это само становится `promise`.',
    'License metadata': 'Метаданные лицензии',
    'Tag identifying the source revision in the license information.':
        'Тег, который указывает ревизию исходников в информации о лицензии.',
    'Runtime settings': 'Настройки времени выполнения',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'Сборка может нацеливаться сразу на несколько платформ. [Выберите результат в командной строке](/reference/cli/build/), чтобы сузить её. Настраивайте worker и файлы при инициализации модуля.',
    none: 'нет',
    App: 'Приложение',
    Export: 'Экспорт',
};
