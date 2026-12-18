// The guide's "Rollup" page (src/guide/pages/rollup.js) in Russian, keyed by its English.
export default {
    Rollup: 'Rollup',
    'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.':
        'Собирайте библиотеку или инструмент с Rollup или Rolldown и crossbind(): заголовочные файлы как модули, наблюдение за нативными исходниками и связующий код рядом с бандлом.',
    "For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup's plugin hooks, crossbind's among them, with a dev server and the isolation headers.":
        'Для библиотеки или инструмента, которые вы собираете в бандл напрямую с Rollup или Rolldown. Приложению вместо этого нужен [Vite](/guide/vite/), который выполняет хуки плагинов Rollup, в том числе хуки crossbind, и даёт dev-сервер и заголовки изоляции.',
    'Set up': 'Настройка',
    'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.':
        'Rolldown принимает тот же `crossbind()` в `rolldown.config.js`. Он сам разрешает пакеты, поэтому плагин node-resolve ему не нужен.',
    'What the plugin does': 'Что делает плагин',
    "Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies' headers to their files.":
        'Не включает в бандл связующий код `/crossbind.js`, который бандл загружает во время работы, и разрешает импорты `cargo:` и заголовочные файлы зависимостей в их файлы.',
    'Turns each header and `.rs` file into the JavaScript of its bindings.':
        'Превращает каждый заголовочный файл и файл `.rs` в JavaScript его биндингов.',
    "Builds the dependencies, and adds the native sources, `nativeDir`, to Rollup's watch.":
        'Собирает зависимости и добавляет нативные исходники, `nativeDir`, в наблюдение Rollup.',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        'Линкует wasm и выпускает `crossbind.js`, `crossbind.wasm` и `crossbind.data.txt` как ресурсы бандла.',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        'У обычного Rollup нет базового пути, поэтому бандл загружает их из корня сайта. Dev-сервера у него тоже нет: `rollup -c -w` пересобирает wasm при изменении нативного файла, но страницу ничто не перезагружает.',
    "As an app's page": 'Как страница приложения',
    "For an [app](/guide/apps/), `crossbind build` runs `rollup -c` or `rolldown -c`. Include a Rolldown config file to select Rolldown. If both configs exist, set `page: 'rolldown'` or `page: 'rollup'`. See [Page tool](/reference/cli/app/#tool) for the commands each tool runs.":
        "Для [приложения](/guide/apps/) `crossbind build` запускает `rollup -c` или `rolldown -c`. Добавьте файл конфигурации Rolldown, чтобы выбрать Rolldown. Если есть обе конфигурации, задайте `page: 'rolldown'` или `page: 'rollup'`. Команды, которые запускает каждый инструмент, описаны в разделе [Инструмент страницы](/reference/cli/app/#tool).",
    '`crossbind app dev` serves the page and runs the build command again when a file changes. If the build fails, the app keeps showing the last working page.':
        '`crossbind app dev` раздаёт страницу и снова запускает команду сборки, когда меняется файл. Если сборка завершается ошибкой, приложение продолжает показывать последнюю рабочую страницу.',
    "The app receives the entire `output.dir` folder or the folder containing `output.file`. Files left over from earlier builds go into the app too. Use a clean folder for the page and keep the app outside it with `outDir: 'release'`.":
        "Приложение получает всю папку `output.dir` или папку, содержащую `output.file`. Файлы, оставшиеся от прошлых сборок, тоже попадают в приложение. Используйте для страницы чистую папку и держите приложение вне её с помощью `outDir: 'release'`.",
    Threads: 'Потоки',
    "A library built with `threading: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "Библиотеке, собранной с `threading: 'mt'`, нужны заголовки изоляции везде, где она работает, а Rollup только записывает бандл: их отправляет приложение, которое её использует ([Потоки и worker](/guide/threads/#coop-coep)).",
    'Check it': 'Проверка',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c` выполняется без ошибок, а в `dist/` лежат ваш бандл, `crossbind.js` и `crossbind.wasm`.',
    'With `-w`, editing a `.cpp` file builds again.': 'С `-w` правка файла `.cpp` запускает повторную сборку.',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        'Проект, который использует библиотеку, вызывает её: `await initNative()`, затем функцию.',
    Pitfalls: 'Подводные камни',
    '**Native sources elsewhere.** The watch takes `nativeDir`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**Нативные исходники в другом месте.** Наблюдение использует `nativeDir`, по умолчанию `src/native`: для перенесённых исходников его нужно задать, иначе их правки ничего не собирают.',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**Библиотека IIFE или UMD для Node.** Загрузчик ожидает стандартные модули: используйте `esm` или `cjs`.',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**Связующий код в бандле библиотеки.** Плагин не включает `/crossbind.js`, чтобы проект, который использует библиотеку, загружал собранный: не включайте его в бандл.',
};
