// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Russian, keyed by its English.
export default {
    'Library recipes': 'Рецепты библиотек',
    'Describe how to build a library under library.recipe in the extension descriptor.':
        'Опишите, как собрать библиотеку, в library.recipe в дескрипторе расширения.',
    'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.':
        'Опишите, как собрать библиотеку, в `library.recipe` в дескрипторе расширения. Его пути начинаются в корне пакета.',
    'A local CMake library': 'Локальная CMake-библиотека',
    'Source trees': 'Деревья исходников',
    'A local directory or a download URL. A function can choose a source for a version or platform.':
        'Локальный каталог или URL для скачивания. Функция может выбрать источник для версии или платформы.',
    'Required for a download. Pin the source version and verify the digest when updating it.':
        'Обязательно для скачивания. Закрепите версию исходников и проверяйте дайджест при её обновлении.',
    'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.':
        'Локальная копия пропускает `.git`, `node_modules`, `.crossbind`, `dist` рядом с package.json, папки сборки, кеша и результатов, собственный `outDir` библиотеки и отдельные проекты внутри пакета. У вложенного проекта есть собственный package.json и собственная конфигурация crossbind. Это действует и тогда, когда пакет\u00a0— подпапка исходников.',
    'Prepare a copy': 'Подготовка копии',
    'Patch files applied to the prepared source.': 'Файлы патчей, применяемые к подготовленным исходникам.',
    'Text changes, each with `files`, `find` and a string `replace`.':
        'Текстовые правки, каждая с `files`, `find` и строкой `replace`.',
    'Map files from the package to paths inside the prepared source.':
        'Сопоставляет файлы из пакета путям внутри подготовленных исходников.',
    'Map files to destinations in the package.': 'Сопоставляет файлы местам назначения в пакете.',
    'Build the archive': 'Сборка архива',
    'Arguments for the build system. A function can inspect the platform and the paths in `deps`.':
        'Аргументы для системы сборки. Функция может проверить платформу и пути в `deps`.',
    'Environment for the build tools.': 'Окружение для инструментов сборки.',
    'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.':
        'Используйте `cmake`, `configure` или `make` из `crossbind/kit` либо передайте собственную функцию сборки.',
    'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.':
        'Набор также предоставляет `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` и `iconPng`.',
    'For page outputs, import `localPage` from `crossbind/kit`. Set `name` and `files`. Supply a `source` directory or let the project build the page. Use `prepare(directory, context)` to edit the staged copy.':
        'Для вывода страниц импортируйте `localPage` из `crossbind/kit`. Задайте `name` и `files`. Укажите каталог в `source` или доверьте сборку страницы проекту. Используйте `prepare(directory, context)` для правки копии, подготовленной к упаковке.',
    '`checkProgram(source, { target, machine, loader })` checks an ELF64 executable from a file path or a `Buffer`. Optional settings include `abi`, `libraries` and `allowStatic`.':
        '`checkProgram(source, { target, machine, loader })` проверяет исполняемый файл ELF64 по пути к файлу или объекту `Buffer`. Параметры `abi`, `libraries` и `allowStatic` необязательны.',
    '`checkFiles(page, files)` rejects duplicate paths and symbolic links. `copyPage(page, directory, files)` checks and copies the listed files into a new or empty directory. `await embedWasm(file, bytes)` replaces one `/* crossbind.wasm */` marker with the validated Wasm bytes as a list of decimal numbers.':
        '`checkFiles(page, files)` отклоняет повторяющиеся пути и символические ссылки. `copyPage(page, directory, files)` проверяет перечисленные файлы и копирует их в новый или пустой каталог. `await embedWasm(file, bytes)` заменяет единственный маркер `/* crossbind.wasm */` проверенными байтами Wasm в виде списка десятичных чисел.',
    'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.':
        'Используйте `args` для флагов конфигурации, специфичных для проекта. Пути зависимостей разрешайте из `deps`, включая пакеты, которые предоставляют источники пакетов.',
    Reuse: 'Повторное использование',
    'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.':
        'Несколько целей могут использовать одно подготовленное дерево. Изменения исходников или правок создают новое дерево. Когда старое дерево больше не использует ни одна цель, сборка может его удалить.',
    'Consumer builds': 'Сборки проектов, использующих библиотеку',
    '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.':
        '[Переопределите рецепт](/reference/config/overrides/#dependencies), чтобы проверить патч до публикации новой версии.',
    Source: 'Исходный код',
};
