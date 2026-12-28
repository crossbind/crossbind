// The guide's "Node.js" page (src/guide/pages/node.js) in Russian, keyed by its English.
export default {
    "Bun and Deno":
        "Bun и Deno",
    "After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.":
        "После сборки аддона предварительно загрузите сгенерированные хуки для импорта заголовков и модулей Rust. В примере используется Mac с процессором Apple. Разрешите Deno доступ через FFI только к файлу `.node` для вашего компьютера.",
    'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.':
        'Если у вас уже есть аддон, используйте `prebuilt` для [Lambda](/reference/config/crossbind-config/#lambda) или [Vercel](/reference/config/crossbind-config/#vercel). Существующие импорты из `@crossbind/extension-node-addon/functions` продолжают работать.',
    "Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.":
        "Запустите `crossbind doctor`, чтобы проверить обработчик и его импорты. Для Lambda также нужна утилита `zip` в `PATH`.",
    "Lambda and Vercel functions":
        "Функции Lambda и Vercel",
    "Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.":
        "Соберите функцию Node.js 24 для Linux с glibc. Для каждой архитектуры команда `crossbind build -b release` создаёт ZIP-архив для Lambda и каталог для Vercel. Выберите файлы для процессора, на котором будет выполняться функция.",
    'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).':
        'Для Lambda экспортируйте `handler` из `index.mjs`, а для Vercel укажите обработчик HTTP как экспорт по умолчанию в `serve.mjs`. Импортируйте локальные заголовочные файлы и файлы Rust как обычно. Проверьте, [какие зависимости можно включить в сборку](/reference/config/crossbind-config/#function-dependencies).',
    "For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.":
        "Если пакет загружает файлы во время выполнения, объявите его как зависимость и укажите путь к каждому нужному файлу относительно каталога установки пакета. В сборку входит файл `package.json` этого пакета. Вместо `{arch}` crossbind подставляет `arm64` или `x64`. Для каждой архитектуры процессора подготовьте двоичный файл модуля Node-API для Linux с glibc. В обработчике вызов `import(name)` принимает только имена пакетов из списка.",
    "The build creates the files locally. It does not deploy them.":
        "Сборка создаёт файлы локально без развёртывания.",
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Запускайте C++ в Node.js как WebAssembly или как нативный аддон Node-API и импортируйте заголовочные файлы напрямую.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js выполняет ваш C++ двумя способами: как WebAssembly\u00a0— один файл `.wasm` для любой операционной системы\u00a0— или как аддон Node-API\u00a0— нативный код, собранный под каждую платформу. Оба сохраняют контракт `initNative()`, поэтому один и тот же код приложения работает с любым из них.',
    'Which one': 'Что выбрать',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Аддон Node-API',
    'one `.wasm` and a loader, for every OS and CPU': 'один `.wasm` и загрузчик для любой ОС и процессора',
    'a `.node` file per platform, and a loader that picks one':
        'файл `.node` для каждой платформы и загрузчик, который выбирает нужный',
    'Built on': 'Где собирается',
    'any machine with Docker': 'на любой машине с Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'аддоны для Linux и Windows\u00a0— в Docker на любом хосте, аддоны для macOS\u00a0— на Mac',
    '`m.FS` reads and writes the host disk': '`m.FS` читает и пишет диск хоста',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ работает с ОС напрямую; `m.FS` нет',
    Threads: 'Потоки',
    '`-t mt` runs pthreads, with no setup': '`-t mt` запускает pthreads без настройки',
    'one Node environment per process, so no `worker_threads`':
        'одно окружение Node на процесс, поэтому без `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'Выбирайте аддон для главного процесса [Electron](/guide/electron/), для нативной памяти или доступа к системе либо чтобы использовать готовую библиотеку без всякой сборки. Он не быстрее автоматически: одни вызовы быстрее в аддоне, другие на wasm ([измерено](/guide/performance/#speed)), поэтому измерьте свою нагрузку, прежде чем переходить.',
    'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:':
        'Установите `crossbind`, укажите в `outDir` папку `dist` и соберите с `-o node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.':
        'Загрузчик `dist/my-app-wasm-wasm32-st-release.node.js`\u00a0— это CommonJS, поэтому его загружают и `require`, и `import`. Вызовы синхронные: Node.js выполняет модуль без worker. В модуле, слинкованном с [`-sJSPI`](/reference/bindings/cpp/#jspi), они возвращают промисы.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "Та же сборка записывает `dist/node/wasm.mjs`, который напрямую экспортирует все доступные имена: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Прямой импорт заголовочных файлов',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Приложение Node.js тоже может импортировать свой нативный код так же, как приложение с бандлером: собственный заголовочный файл, заголовочный файл библиотеки, заголовочный файл `conan:`, файл `.rs` или крейт `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'Во время разработки запускайте Node через `crossbind/node/dev`: он выполняет сборку перед запуском приложения, если изменились нативные исходники, конфигурация или импорты. Вторая строка также перезапускает приложение при изменении файла в `src/native`:',
    '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -o node` находит эти импорты в ваших исходниках, делает их доступными и записывает хуки, которые их обслуживают,\u00a0— `dist/node/wasm.register.mjs`. Развёрнутое приложение стартует с ними, и crossbind ему не нужен:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Импорт, которого сборка не видела, например путь импорта, вычисляемый во время выполнения, не работает, пока вы не соберёте снова. `require()` заголовочного файла тоже работает; читайте его имена после того, как завершится `initNative()`.',
    'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:':
        'Сборка читает `import`, `export … from`, `import()` и `require()` со строковым литералом в ваших собственных файлах `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` и `.cts` вне `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` и папок, имя которых начинается с точки. Дальше:',
    'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.':
        'Имя, впервые импортированное после последней сборки, константа или функция зависимости, останавливает Node на импорте с `does not provide an export named`, пока вы не соберёте проект снова.',
    'A `cargo:` or `conan:` import that the config does not declare fails the build.':
        'Импорт `cargo:` или `conan:`, который не объявлен в конфигурации, приводит к ошибке сборки.',
    'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.':
        'Относительному импорту нужен файл на диске во время работы приложения, поскольку Node проверяет, что он существует; импорту пакета, `conan:` или `cargo:`\u00a0— нет.',
    '`require()` takes the whole module, so the header binds every constant and function it has.':
        '`require()` берёт модуль целиком, поэтому заголовочный файл делает доступными все свои константы и функции.',
    'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.':
        'Сборка, в исходниках которой нет нативных импортов, не записывает хуки и удаляет те, что записала предыдущая сборка.',
    '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.':
        '`crossbind/node/dev` пишет вывод сборки в stderr, а неудачная сборка останавливает приложение с её ошибкой; запуск без изменений стоит несколько десятков миллисекунд. Работающий процесс не может заменить загруженный бинарник: нативный импорт, добавленный во время работы приложения, требует перезапуска, который выполняет `--watch`, а зависимость, пересобранная на месте,\u00a0— `crossbind build`. Команда, которая сама запускает Node, получает хуки через `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.',
    'Files and threads': 'Файлы и потоки',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS`\u00a0— это файловая система хоста: C++ открывает настоящие пути относительно `process.cwd()`, а `/memfs/` находится в памяти. Файлы данных, которые читает библиотека, попадают в `dist/data`; поставляйте их вместе с загрузчиком. Соберите с `-t mt`, чтобы получить многопоточный модуль, который Node запускает без настройки, хотя его первый `initNative()` занимает больше времени, пока запускаются потоки worker; `dist/node/wasm.mjs` охватывает только однопоточную сборку.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'Аддон\u00a0— это нативный код внутри процесса Node: файл `.node` для каждой платформы и архитектуры и загрузчик CommonJS, который выбирает нужный (в Linux\u00a0— ещё и по библиотеке C).',
    Prebuilt: 'Готовые аддоны',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Каждая библиотека публикует свой аддон готовым как `@crossbind/extension-<name>-standalone-napi`: без сборки, без Docker, без crossbind. npm устанавливает только аддон для этой машины. Этим пакетам нужен Node.js 22.12 или новее.',
    'Your own addon': 'Ваш собственный аддон',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Собирайте его, когда у приложения есть собственный C++. Установите хост Node-API рядом с `crossbind`, оставьте `outDir: 'dist'` в конфигурации и соберите под платформу этой машины с `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).':
        'Это записывает аддон для каждой архитектуры (например, `dist/my-app.darwin-arm64.node`), загрузчик `dist/my-app.native.cjs`, `dist/node/napi.mjs` со всеми доступными именами и файлы данных библиотек в `dist/data`; отладочная сборка (`-b debug`) записывает `my-app.native.debug.cjs` и аддоны `.debug.node`. Библиотеке нужны её десктопные пакеты, например `@crossbind/extension-zlib-linux`, которые устанавливает `crossbind add -p`; см. [Готовые библиотеки](/guide/prebuilt-libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'Хуки импорта работают так же: с установленным `@crossbind/core-embind-napi` `crossbind/node/dev` собирает аддон вместо wasm, а развёрнутое приложение стартует с `--import ./dist/node/napi.register.mjs`.',
    'Runs on': 'Где работает',
    "a Mac with Xcode's command line tools": 'Mac с инструментами командной строки Xcode',
    'macOS 11 or later': 'macOS 11 или новее',
    'any host, in Docker': 'любой хост, в Docker',
    'glibc 2.28 or later': 'glibc 2.28 или новее',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 или новее (Alpine 3.21 и новее)',
    'Windows 10 or later': 'Windows 10 или новее',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.":
        '`-p host` выбирает платформу этой машины (в Linux\u00a0— `linux` или `linuxmusl` по библиотеке C); `-p macos,linux,linuxmusl,windows` собирает все четыре, каждую для arm64 и x64. Mac собирает собственные аддоны без Docker.',
    "A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system's. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.":
        'Аддон для Linux или Windows несёт собственный рантайм C++; аддон для macOS использует системный. Аддон для Windows также несёт части рантайма mingw-w64 и winpthreads, лицензии которых требуют уведомлений при распространении: их перечисляет `crossbind licenses --platform windows --notices`.',
    "Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine's Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.":
        'Rust, файл `.rs` или крейт `cargo:`, собирается в Docker для Linux и Windows. Аддон для macOS собирает его с Rust этой машины и целью cargo для каждой архитектуры, например `rustup target add x86_64-apple-darwin` на Mac с arm64.',
    'Publish addons as packages': 'Публикация аддонов в виде пакетов',
    'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:':
        'Чтобы опубликовать библиотеку так, чтобы npm устанавливал только нужный машине аддон, разделите её так же, как пакеты `@crossbind/extension-<name>-standalone-napi`:',
    'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.':
        'По одному пакету на каждую платформу, для которой вы публикуете, с именем `<package>-<platform>-<arch>`, например `my-lib-linux-x64`. Он задаёт `os`, `cpu` и, в Linux, `libc`, указывает `main` на свой аддон в `dist` и сам его собирает: `crossbind build -p linux -a x64 -o node-addon -b release`. Его `crossbind.config.js` делает доступным то же, что и пакет, который устанавливают пользователи.',
    'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.':
        'Пакет, который устанавливают пользователи, перечисляет их в `optionalDependencies`. Его сборка, `crossbind build -p <platforms> -o node-addon -b release`, не линкует аддон: она записывает загрузчик, `dist/node/napi.mjs` с его типами и данные.',
    "List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package's `LICENSE`, `sbom.cdx.json` and `license` field.":
        'Перечислите все платформы, для которых публикуете. На машине, которую не покрывает ни одна из них, `initNative()` отклоняется и называет платформы, для которых в пакете есть аддоны. `crossbind licenses -o node --package`, с `--platform <platform>` для одной платформы, записывает `LICENSE`, `sbom.cdx.json` и поле `license` каждого пакета.',
    Limits: 'Ограничения',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**Одно окружение Node на процесс.** Аддон нельзя загрузить повторно в worker из `worker_threads`; `initNative()` там отклоняется с ошибкой.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.':
        '**Аддон для Linux загружается только с той библиотекой C, для которой он собран.** Поставляйте и `linux`, и `linuxmusl`, если приложение может работать на Alpine; загрузчик выбирает между ними, а аддон для glibc, загруженный вручную под musl, роняет процесс.',
    '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.':
        '**Браузерная сборка не работает в Node.** Загрузчик `-o browser` собирается только для веба; собирайте с `-o node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Готовые приложения: {wasm}, {native} и {standalone}. Каждое из них также шаблон: `{create} my-app Backend Node.js WebAssembly`, с `Node-API` или `Standalone` в качестве последнего слова.',
    Output: 'Вывод',
    Files: 'Файлы',
    Platform: 'Платформа',
};
