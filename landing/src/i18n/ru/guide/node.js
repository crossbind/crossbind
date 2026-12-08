// The guide's "Node.js" page (src/guide/pages/node.js) in Russian, keyed by its English.
export default {
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Запускайте C++ в Node.js как WebAssembly или как нативный аддон Node-API и импортируйте заголовочные файлы напрямую.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js выполняет ваш C++ двумя способами: как WebAssembly\u00a0— один файл `.wasm` для любой операционной системы\u00a0— или как аддон Node-API\u00a0— нативный код, собранный под каждую платформу. Оба сохраняют контракт `initNative()`, поэтому один и тот же код приложения работает с любым из них.',
    'Which one': 'Что выбрать',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Аддон Node-API',
    Output: 'Вывод',
    'one `.wasm` and a loader, for every OS and CPU': 'один `.wasm` и загрузчик для любой ОС и процессора',
    'a `.node` file per platform, and a loader that picks one':
        'файл `.node` для каждой платформы и загрузчик, который выбирает нужный',
    'Built on': 'Где собирается',
    'any machine with Docker': 'на любой машине с Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'аддоны для Linux и Windows\u00a0— в Docker на любом хосте, аддоны для macOS\u00a0— на Mac',
    Files: 'Файлы',
    '`m.FS` reads and writes the host disk': '`m.FS` читает и пишет диск хоста',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ работает с ОС напрямую; `m.FS` нет',
    Threads: 'Потоки',
    '`-r mt` runs pthreads, with no setup': '`-r mt` запускает pthreads без настройки',
    'one Node environment per process, so no `worker_threads`':
        'одно окружение Node на процесс, поэтому без `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'Выбирайте аддон для главного процесса [Electron](/guide/electron/), для нативной памяти или доступа к системе либо чтобы использовать готовую библиотеку без всякой сборки. Он не быстрее автоматически: одни вызовы быстрее в аддоне, другие на wasm ([измерено](/guide/performance/#speed)), поэтому измерьте свою нагрузку, прежде чем переходить.',
    'Install `crossbind`, point `paths.output` at `dist` and build with `-e node`:':
        'Установите `crossbind`, укажите в `paths.output` папку `dist` и соберите с `-e node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker.':
        'Загрузчик `dist/my-app-wasm-wasm32-st-release.node.js`\u00a0— это CommonJS, поэтому его загружают и `require`, и `import`. Вызовы синхронные: Node.js выполняет модуль без worker.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "Та же сборка записывает `dist/node/wasm.mjs`, который напрямую экспортирует все доступные имена: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Прямой импорт заголовочных файлов',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Приложение Node.js тоже может импортировать свой нативный код так же, как приложение с бандлером: собственный заголовочный файл, заголовочный файл библиотеки, заголовочный файл `conan:`, файл `.rs` или крейт `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'Во время разработки запускайте Node через `crossbind/node/dev`: он выполняет сборку перед запуском приложения, если изменились нативные исходники, конфигурация или импорты. Вторая строка также перезапускает приложение при изменении файла в `src/native`:',
    '`crossbind build -e node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -e node` находит эти импорты в ваших исходниках, делает их доступными и записывает хуки, которые их обслуживают,\u00a0— `dist/node/wasm.register.mjs`. Развёрнутое приложение стартует с ними, и crossbind ему не нужен:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Импорт, которого сборка не видела, например путь импорта, вычисляемый во время выполнения, не работает, пока вы не соберёте снова. `require()` заголовочного файла тоже работает; читайте его имена после того, как завершится `initNative()`.',
    'Files and threads': 'Файлы и потоки',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-r mt` for a multithreaded module, which Node runs with no setup; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS`\u00a0— это файловая система хоста: C++ открывает настоящие пути относительно `process.cwd()`, а `/memfs/` находится в памяти. Файлы данных, которые читает библиотека, попадают в `dist/data`; поставляйте их вместе с загрузчиком. Соберите с `-r mt`, чтобы получить многопоточный модуль, который Node запускает без настройки; `dist/node/wasm.mjs` охватывает только однопоточную сборку.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'Аддон\u00a0— это нативный код внутри процесса Node: файл `.node` для каждой платформы и архитектуры и загрузчик CommonJS, который выбирает нужный (в Linux\u00a0— ещё и по библиотеке C).',
    Prebuilt: 'Готовые аддоны',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Каждая библиотека публикует свой аддон готовым как `@crossbind/extension-<name>-standalone-napi`: без сборки, без Docker, без crossbind. npm устанавливает только аддон для этой машины. Этим пакетам нужен Node.js 22.12 или новее.',
    'Your own addon': 'Ваш собственный аддон',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `output: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Собирайте его, когда у приложения есть собственный C++. Установите хост Node-API рядом с `crossbind`, оставьте `output: 'dist'` в конфигурации и соберите под платформу этой машины с `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/libraries/).':
        'Это записывает аддон для каждой архитектуры (например, `dist/my-app.darwin-arm64.node`), загрузчик `dist/my-app.native.cjs`, `dist/node/napi.mjs` со всеми доступными именами и файлы данных библиотек в `dist/data`. Библиотеке нужны её десктопные пакеты, например `@crossbind/extension-zlib-linux`, которые устанавливает `crossbind add -p`; см. [Готовые библиотеки](/guide/libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'Хуки импорта работают так же: с установленным `@crossbind/core-embind-napi` `crossbind/node/dev` собирает аддон вместо wasm, а развёрнутое приложение стартует с `--import ./dist/node/napi.register.mjs`.',
    Platform: 'Платформа',
    'Runs on': 'Где работает',
    "a Mac with Xcode's command line tools": 'Mac с инструментами командной строки Xcode',
    'macOS 11 or later': 'macOS 11 или новее',
    'any host, in Docker': 'любой хост, в Docker',
    'glibc 2.28 or later': 'glibc 2.28 или новее',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 или новее (Alpine 3.21 и новее)',
    'Windows 10 or later': 'Windows 10 или новее',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p darwin,linux,linuxmusl,win32` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker. To publish addons so npm installs only the one a machine needs, see [Publishing packages](/guide/publishing/#package-types).":
        '`-p host` выбирает платформу этой машины (в Linux\u00a0— `linux` или `linuxmusl` по библиотеке C); `-p darwin,linux,linuxmusl,win32` собирает все четыре, каждую для arm64 и x64. Mac собирает собственные аддоны без Docker. Чтобы опубликовать аддоны так, что npm устанавливает только нужный машине, см. [Публикация пакетов](/guide/publishing/#package-types).',
    Limits: 'Ограничения',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**Одно окружение Node на процесс.** Аддон нельзя загрузить повторно в worker из `worker_threads`; `initNative()` там отклоняется с ошибкой.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them.':
        '**Аддон для Linux загружается только с той библиотекой C, для которой он собран.** Поставляйте и `linux`, и `linuxmusl`, если приложение может работать на Alpine; загрузчик выбирает между ними.',
    '**The browser build does not run in Node.** A `-e browser` loader is built for the web only; build with `-e node`.':
        '**Браузерная сборка не работает в Node.** Загрузчик `-e browser` собирается только для веба; собирайте с `-e node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Готовые приложения: {wasm}, {native} и {standalone}. Каждое из них также шаблон: `{create} my-app Backend Node.js WebAssembly`, с `Node-API` или `Standalone` в качестве последнего слова.',
};
