// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in Russian, keyed by its English.
export default {
    'Libraries and package sources': 'Библиотеки и источники пакетов',
    'A library extension describes the native archive, the files consumed with it and how to build it.':
        'Расширение библиотеки описывает нативный архив, файлы, используемые вместе с ним, и способ его сборки.',
    'A library extension describes the native archive, the files consumed with it and how to build it. A project lists the library once in `extensions`.':
        'Расширение библиотеки описывает нативный архив, файлы, используемые вместе с ним, и способ его сборки. Проект перечисляет библиотеку один раз в `extensions`.',
    'Map platform names to the packages that supply their archives. A single package can serve all of its own platforms.':
        'Сопоставляет имена платформ пакетам, которые предоставляют их архивы. Один пакет может обслуживать все свои платформы.',
    'Use `false` to compile from source in the consuming project.':
        'Используйте `false`, чтобы компилировать из исходников в проекте, использующем библиотеку.',
    'A source directory or list of directories. Mutually exclusive with `recipe`.':
        'Каталог исходников или список каталогов. Несовместимо с `recipe`.',
    '[Prepare and build a source tree](/reference/config/crossbind-build/).':
        '[Подготовка и сборка дерева исходников](/reference/config/crossbind-build/).',
    'The library’s output folder, relative to its package.': 'Папка результатов библиотеки относительно её пакета.',
    'Library name or names in link order. A function can choose them per target.':
        'Имя или имена библиотеки в порядке линковки. Функция может выбрать их для цели.',
    'Choose `static` or `shared` where supported.': 'Выберите `static` или `shared`, где это поддерживается.',
    'Require a threading mode, for example `mt`.': 'Требует режим многопоточности, например `mt`.',
    'Compiler arguments required by consumers.': 'Аргументы компилятора, нужные проектам, использующим библиотеку.',
    'Linker arguments required by consumers.': 'Аргументы линкера, нужные проектам, использующим библиотеку.',
    'Default environment for consumers.': 'Окружение по умолчанию для проектов, использующих библиотеку.',
    'Data files from the library’s built files.': 'Файлы данных из собранных файлов библиотеки.',
    'The library’s own environment names or prefixes. A library cannot request every variable with `*`.':
        'Собственные имена или префиксы переменных окружения библиотеки. Библиотека не может запросить все переменные с помощью `*`.',
    'Commands the recipe can build from the library’s source.':
        'Команды, которые рецепт может собрать из исходников библиотеки.',
    'License information for code bundled with the library.': 'Сведения о лицензиях кода, поставляемого с библиотекой.',
    'Dependency graph': 'Граф зависимостей',
    'List other libraries in `extensions` and declare their packages in package.json. Use `features` for optional components. The recipe’s `deps` includes the dependencies it uses. A project can [override fields](/reference/config/overrides/) without editing an installed library.':
        'Перечислите другие библиотеки в `extensions` и объявите их пакеты в package.json. Для необязательных компонентов используйте `features`. `deps` рецепта включает зависимости, которые он использует. Проект может [переопределять поля](/reference/config/overrides/), не редактируя установленную библиотеку.',
    "A Rust library declares `rust({ crate: '.' })` in its descriptor’s `extensions`. A consumer then sees the crate’s bindings while retaining its own language and build options.":
        "Rust-библиотека объявляет `rust({ crate: '.' })` в `extensions` своего дескриптора. Проект, который её использует, тогда видит биндинги крейта и сохраняет собственный язык и параметры сборки.",
    'Package sources': 'Источники пакетов',
    'Choose one source for each library in a link. The rule includes indirect dependencies. For example, `gdal()` brings the expat port. Conan’s `libkml` also brings expat, even when you omit `expat` from `conan({ … })`. zlib is the exception: Conan’s packages [use the port](/reference/extension-options/conan/#options).':
        'Выберите один источник для каждой библиотеки в линковке. Правило распространяется и на косвенные зависимости. Например, `gdal()` приносит порт библиотеки expat. `libkml` из Conan тоже приносит expat, даже если вы не указали `expat` в `conan({ … })`. Исключение — zlib: пакеты Conan [используют порт](/reference/extension-options/conan/#options).',
    'Crossbind checks declared names first. After resolving packages, it checks the package and library names for each target before compiling your code. For example, `tiff()` and Conan’s `libtiff` both provide `tiff`. The error names both sources. Keep the port or get the libraries that need to share a dependency from the same package manager. Changing their order cannot select a version.':
        'crossbind сначала проверяет объявленные имена. После разрешения пакетов он проверяет имена пакетов и библиотек для каждой цели, прежде чем компилировать ваш код. Например, `tiff()` и `libtiff` из Conan оба предоставляют `tiff`. Ошибка называет оба источника. Оставьте порт или получайте библиотеки, которым нужна общая зависимость, из одного менеджера пакетов. Изменение их порядка не выбирает версию.',
    'A package source resolves named packages from another package manager. For example, [Conan](/reference/extension-options/conan/) supplies C and C++ libraries. List the source in `extensions` where it is needed. Its package names also appear in the recipe’s `deps`.':
        'Источник пакетов разрешает именованные пакеты из другого менеджера пакетов. Например, [Conan](/reference/extension-options/conan/) предоставляет библиотеки C и C++. Перечислите источник в `extensions` там, где он нужен. Его имена пакетов также появляются в `deps` рецепта.',
};
