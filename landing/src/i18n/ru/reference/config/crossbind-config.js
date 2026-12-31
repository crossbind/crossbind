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
    'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.':
        'Явная настройка `page` действует на все страницы. Опустите её, чтобы наряду со сборщиком каждая статическая страница использовала свой `source`. В `files` укажите точные относительные пути с постоянными именами файлов в ASCII без пробелов.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'Расширение результата объявляет, что оно создаёт. Удостоверение приложения и параметры отображения задайте в [app()](/reference/app/window/). Архив библиотеки и детали рецепта задайте в [library](/reference/extension-api/libraries/).',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        'С помощью [расширения QuickJS](/extensions/quickjs/) соберите исполняемый файл в режиме Release на macOS или для Linux ARM64. Укажите файл на Rust, заголовочный файл C++ с объявлениями в пространстве имён `quickjs_api` или оба файла. В примере используется Rust на Mac с процессором Apple.',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        'Скрипт выводит `42`. Каждый скрипт выполняется в собственном контексте. Для C++ добавьте `header` в параметры `quickjs()` и перечислите каталоги с исходным кодом в `nativeDir`.',
    'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.':
        'QuickJS выполняет задания промисов из очереди. На верхнем уровне `await` должен завершаться без внешних событий.',
    'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.':
        'Чтобы сохранить архив исходного кода QuickJS, укажите в `CROSSBIND_QUICKJS_CACHE` абсолютный путь к каталогу вне `node_modules`. Путь по умолчанию — `~/.crossbind/cache/quickjs`.',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        '[Расширение Lambda](/extensions/lambda/) упаковывает `index.mjs` с точкой входа `index.handler`. Чтобы выбрать другой исходный файл, укажите `handler`. Для [сборки из исходного кода](/guide/node/#functions) опустите `prebuilt`.',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        'Для Lambda и Vercel параметр `prebuilt` задаёт каталог относительно корня проекта. Для каждой архитектуры `{arch}` добавьте `<name>.linux-<arch>.node`, `<name>.native.cjs` и все файлы из `data/`, если они есть. Замените `<name>` именем проекта.',
    'Lambda and Vercel dependencies': 'Зависимости Lambda и Vercel',
    'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.':
        'В установленных зависимостях сборка упаковывает JavaScript и JSON, которые `import` или `require` загружают по путям, заданным строковыми литералами. `#imports` должен указывать на файлы того же пакета. Код проекта не может импортировать файлы `.json` по относительным путям.',
    'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.':
        'Используйте `runtimePackages` для пакетов, которые во время выполнения читают файлы, вычисляют пути для `require` или используют `__dirname` или `__filename`. Для каждой прямой зависимости укажите пути к файлам относительно пакета. При сборке `package.json` добавляется автоматически, а `{arch}` заменяется целевой архитектурой.',
    'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.':
        'При импорте файла JSON из `runtimePackages` в ESM используйте `with { type: \'json\' }`. JSON экспортирует только `default`.',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        'Только обработчики, собранные с `prebuilt`, могут импортировать привязки из виртуального модуля `crossbind/native`. Node.js не может загрузить его напрямую. В этих примерах используется аддон, который экспортирует `rustDouble`.',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        '[Расширение Vercel](/extensions/vercel/) упаковывает экспорт по умолчанию из `serve.mjs` для среды выполнения Node.js. Чтобы сменить исходный файл, задайте `handler`. Для каждой архитектуры создаётся отдельный каталог Build Output API v3.',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        '[Расширение Raspberry Pi](/extensions/raspberry-pi/) собирает полноэкранное приложение в режиме киоска для Linux ARM64 в пакет Debian. Параметр `labwc: true` сохраняет фрагмент конфигурации в отдельном файле `.labwc` и оставляет автозапуск без изменений. Если в приложении уже есть бандлер, вызовите `piDeb()` и задайте для `without` значение `["deb", "tar-gz"]`.',
    'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.':
        'В `piKiosk()` используйте синхронную функцию `prepare(directory)`, чтобы изменять только копии файлов из списка.',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        '[Расширение FreeBSD](/extensions/freebsd/) использует Clang во FreeBSD amd64. Для кросс-компиляции добавьте `clang`, `clang++` и `ld.lld` в `PATH`. Укажите в `CROSSBIND_FREEBSD_SYSROOT` или параметре `sysroot` абсолютный путь к распакованной базовой системе FreeBSD 14.4 amd64.',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        '[Расширение Fastly](/extensions/fastly/) локально упаковывает обработчик HTTP-запросов. Укажите то же имя проекта, что и в `fastly.toml`. Готовый модуль Wasm должен экспортировать `_start` и импортировать `fastly_http_resp.send_downstream`.',
    'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.':
        'Перед запуском `Fastly CLI 18.0.0` и, для C++, `WASI SDK 35` сборка загружает недостающие архивы и проверяет их хеши. Для Rust также загружается стандартная библиотека `wasm32-wasip1`.',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        'Выполните `npx crossbind build`, чтобы создать `handler.tar.gz`. Для сборки из исходного кода выберите `fastly-cpp` для `main.cpp` или `fastly-rust` для `main.rs` с файлами `Cargo.toml` и `Cargo.lock`. Изменить эти пути можно с помощью `cpp` или `rust`. Дополнительные исходные файлы перечислите в `inputs`.',
    '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.':
        'Для `fastly-rust` нужен Rust 1.99.1. Чтобы изменить каталог кеша по умолчанию `~/.crossbind/cache/fastly`, укажите абсолютный путь в `CROSSBIND_FASTLY_CACHE`. При `CROSSBIND_FASTLY_OFFLINE=1` сборка прерывается, если не хватает архива, а Cargo использует `--frozen`.',
    'Browser extensions': 'Расширения для браузеров',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        '[Пакет для создания браузерных расширений](/extensions/web-extension/) копирует перечисленные вами файлы из каталога `source`. Добавьте всплывающее окно и сервис-воркер в соответствии с Manifest V3. Firefox использует сервис-воркер как фоновый скрипт. Укажите, какие данные на самом деле собирает расширение.',
    'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.':
        'Для Chrome и Firefox добавьте `zip` в `PATH`. Все три браузера используют автономный профиль. Задайте `connect-src \'self\'` и `script-src \'self\' \'wasm-unsafe-eval\'` в точности как в примере.',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        'Выполните `npx crossbind build`, чтобы создать два ZIP-архива и архив с исходным кодом расширения для Firefox. Если вы работаете на macOS с Xcode, также импортируйте `safari`, добавьте `safari` в `output` и включите в `extensions` приведённый ниже вызов. Поместите в корень проекта изображение PNG размером 1024 × 1024 пикселя. Приложения для macOS и iOS собираются без подписи.',
    'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.':
        'Во всех трёх расширениях можно изменять подготовленные файлы и манифест в `prepare(directory, context, manifest)`. Верните `{ files: [...] }` со списком новых файлов.',
    Figma: 'Figma',
    'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.':
        '[Расширение Figma](/extensions/figma/) копирует перечисленные файлы в `figma/`. В файле `src/manifest.json` укажите `code.js` для `main` и `ui.html` для `ui`. Вставьте `new Uint8Array([/* crossbind.wasm */])` в скрипт интерфейса ровно один раз.',
    Obsidian: 'Obsidian',
    'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.':
        '[Расширение Obsidian](/extensions/obsidian/) берёт имя папки плагина из поля `id` в `manifest.json`. Вставьте `new Uint8Array([/* crossbind.wasm */])` в `main.js` ровно один раз. Удалите `styles.css` из списка `files`, если не используете этот файл.',
    'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.':
        'Для Figma и Obsidian в `wasm` можно указать путь относительно `root` или функцию, которая принимает контекст сборки и возвращает `Uint8Array` напрямую или через промис. Если скрипт уже содержит байты, опустите `wasm`.',
    'VS Code': 'VS Code',
    'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.':
        '[Расширение VS Code](/extensions/vscode/) создаёт два пакета VSIX с помощью `vsce` из `PATH`. Сначала соберите скрипты, указанные в полях `main` и `browser` файла `package.json`. В каждый пакет входят свой скрипт и общие файлы из списка `files`. Перечислите дополнительные файлы в `host` или `web`.',
    'Build on macOS or Linux with `@vscode/vsce` 4.1.1.':
        'Выполните сборку в macOS или Linux с помощью `@vscode/vsce` 4.1.1.',
    'Adobe UXP': 'Adobe UXP',
    'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.':
        'В macOS [расширение Adobe UXP](/extensions/uxp/) читает манифест Photoshop версии 6. Укажите для `host.app` значение `PS`, для `host.minVersion` — `24.2.0` или новее, для `requiredPermissions.enableAddon` — `true`, а для `addon.name` — `counter.uxpaddon`.',
    'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.':
        'Сопоставьте каждый путь плагина в `files` с исходным файлом в каталоге `root`. Задайте для `main` значение `main.js`. Регистрируйте модуль Node-API только при наличии макроса `CROSSBIND_NODE_CHECK`. Выполните `npx crossbind build`, чтобы создать `dist/counter.node` для локальных тестов. Если заголовки Node находятся в другом месте, задайте `NODE_INCLUDE_DIR`.',
    'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.':
        'Для Photoshop выберите `uxp` и укажите в `UXP_HYBRID_SDK` путь к распакованному SDK. Также можно заменить `cpp`, `headers` и `rust` на `prebuilt: "counter.uxpaddon"`. Локальный плагин в `dist/<id>/` содержит `mac/<arch>/counter.uxpaddon`. Пакет `.ccx` создаётся отдельно.',
    '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.':
        '`uxp-node` тестирует нативный код в Node.js. Отдельно проверьте плагин в Photoshop.',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        '[Расширение TV](/extensions/tv/) упаковывает одну страницу для телевизоров Samsung и LG. Поместите в корень проекта `config.xml`, `appinfo.json` и квадратное изображение PNG. Оба манифеста должны ссылаться на `index.html` и `icon.png`.',
    'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.':
        'Для обоих вариантов можно задать путь `manifest`. Верните из `prepare(directory, context)` объект `{ files: [...] }` с созданными файлами. В Tizen параметр `archive` задаёт имя файла виджета.',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        'При `source: null` webOS использует страницу, выбранную в `page`. Перечислите файлы в `files` и опустите `exclude` в `appinfo.json`.',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        'Для неподписанного виджета Tizen нужны `zip` и `unzip`. Для пакета IPK под webOS нужны `ares-package` и профиль `tv` в `ares-config`. Выполните `npx crossbind build`, чтобы создать оба архива.',
    'Android TV / Wear OS': 'Android TV / Wear OS',
    'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.':
        'Для Android TV и Wear OS укажите в `ANDROID_HOME` путь к SDK с платформой 36, Build Tools 37.0.0 и NDK 30.0.16248370. Установите JDK 17 или новее и Gradle 9.8.1. Gradle работает без сети, поэтому зависимости должны быть в кеше. Проверьте инструменты командой `npx crossbind doctor`.',
    'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).':
        'В macOS или Linux один раз выполните команду для нужной платформы с доступом к сети. `prepare()` загрузит зависимости Gradle в `GRADLE_USER_HOME` (по умолчанию `~/.gradle`).',
    'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.':
        'Поместите в `main` файл `AndroidManifest.xml`, каталоги `java/` и `res/` и при необходимости `assets/`. В качестве `id` используйте пространство имён Java. Перечислите исходные файлы JNI в `cpp`, а дополнительные заголовки в `headers`. Имя `library` по умолчанию — `screen`.',
    'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.':
        'Выберите `arm64` один раз для сборки под оба ABI. Для каждого варианта в `dist/` создаются файлы `<name>-<output>.apk` и `<name>-<output>.aab`, подписанные отладочным ключом для тестирования.',
    'Android TV': 'Android TV',
    'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.':
        'Вместе с [`app()`](/guide/apps/#config) вызов `androidTV({ banner })` даёт приложению отдельный пакет для телевизоров. Баннер — это PNG размером 320 × 180, которым телевизор показывает приложение.',
    '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.':
        '`crossbind build -p android -o android-tv` собирает только этот пакет: `<name>-android-tv.apk`, а с ключом загрузки ещё и `.aab`. Он работает начиная с Android 12 и содержит также 32-битный код: многие телевизоры выполняют только его. Google Play принимает его отдельно от пакета для телефона, в треке для TV и с собственным номером сборки.',
    'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.':
        'В 32-битном коде `std::fstream` не переходит в файле дальше 2 GiB, а `std::filesystem::resize_file` не увеличивает файл сверх этого размера. Это ограничение библиотеки C++ из NDK. Для таких файлов используйте `fopen` и `fseeko`.',
    'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.':
        'На странице `takeArrows()` из `@crossbind/extension-android-tv/page` позволяет стрелкам пульта переводить фокус с одного элемента управления на другой. На любом другом устройстве функция ничего не делает.',
    'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:':
        'Без `app()` расширение собирает TV-приложение из ваших собственных исходников Android. Подготовьте его один раз:',
    'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.':
        'Это приложение собирается для ARMv7 и ARM64 начиная с API 31. В манифесте укажите `android.software.leanback` как обязательную возможность, а `android.hardware.touchscreen` как необязательную. Объявите активность с категорией `LEANBACK_LAUNCHER` и баннер.',
    'Wear OS': 'Wear OS',
    'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.':
        '[Расширение Wear OS](/extensions/wear-os/) собирает приложение для ARM64 и x64 начиная с API 33. В манифесте укажите `android.hardware.type.watch` как обязательную возможность, объявите активность с категорией `LAUNCHER` и задайте для `com.google.android.wearable.standalone` значение `true`.',
    SwiftUI: 'SwiftUI',
    'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.':
        'На Mac установите Xcode, выбранные SDK и XcodeGen. Вызовите `swiftui()` один раз для всех трёх платформ. Укажите файлы `swift`, исходный файл `cpp` и связующий заголовок `header` относительно `root`. В `headers` перечислите дополнительные заголовки, а в `resources` файлы для копирования в корень пакета приложения.',
    'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.':
        'По умолчанию минимальная версия ОС совпадает с версией каждого SDK. Параметр `deployment` меняет её для всех платформ. В `resources` перечислите отдельные файлы с уникальными именами.',
    'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.':
        'При желании укажите в `rust` каталог крейта `no_std` с файлом `Cargo.lock`. В объектном файле не должно быть неразрешённых символов. Установите Rust nightly с `rust-src` и выберите набор инструментов через `CROSSBIND_APPLE_RUST_TOOLCHAIN`.',
    '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.':
        '`npx crossbind build` записывает `Counter.app` и `lib<sdk>-arm64.a` в `dist/<platform>/<arch>/`. Приложения для устройств остаются без подписи. Для симулятора используется подпись ad hoc.',
    visionOS: 'visionOS',
    'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.':
        '[Расширение visionOS](/extensions/visionos/) использует `xros` для устройства и `xrsimulator` для симулятора.',
    tvOS: 'tvOS',
    'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.':
        '[Расширение tvOS](/extensions/tvos/) использует `appletvos` для Apple TV и `appletvsimulator` для симулятора.',
    watchOS: 'watchOS',
    'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.':
        '[Расширение watchOS](/extensions/watchos/) использует `watchos` для Apple Watch и `watchsimulator` для симулятора. Для сборки под устройства ARM64 требуется watchOS 26.0 или новее.',
    'HarmonyOS NEXT': 'HarmonyOS NEXT',
    'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.':
        '[Расширение HarmonyOS](/extensions/harmonyos/) готовит модуль ARM64 в каталоге `dist/entry/` без SDK. Каждый ключ модуля задаёт имя нативной библиотеки. Импортируйте `libcounter.so` и `librustcounter.so` в ArkTS. Мост получает имя модуля через макрос `CROSSBIND_HARMONY_NAME`.',
    'Merge `dist/entry/` into an existing application module.':
        'Объедините `dist/entry/` с существующим модулем приложения.',
    'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.':
        'Чтобы собрать `dist/arm64-v8a/*.so`, выберите `harmonyos-native` и укажите в `OHOS_NDK_HOME` путь к каталогу `openharmony/native` из SDK. Для Rust нужна целевая платформа `aarch64-unknown-linux-ohos`. Если вы используете свой sysroot, задайте `OHOS_RUST_SYSROOT`. Соберите HAP отдельно в DevEco Studio. Включите в приложение подходящую версию `libc++_shared.so` из SDK.',
    'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.':
        'Для тестов с Node-API 7 выберите вариант сборки `harmonyos-node`, платформу `macos` или `linux` и настройку `arch: process.arch`. Используйте `CROSSBIND_HARMONY_NODE`, чтобы выбрать код Node в мосте. CMake 3.18 или новее собирает `dist/host/*.node` для локальных тестов.',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.':
        'Установите [расширение Godot](/extensions/godot/) и соответствующие шаблоны экспорта. Включите плагин crossbind в Godot. Для Gradle и [OpenXR](/reference/js/xr/#godot) оставьте `godot()`, чтобы экспортировать APK для ARM64 или app bundle для Google Play.',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        'Для телефонов с Android эта конфигурация включает `arm64-v8a` и `x86_64`. Используйте стандартный шаблон APK, отключите Gradle и явно задайте идентификатор в `package/unique_name`, например `com.example.game`.',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        'Установите JDK 17 и `python3`. Укажите в `ANDROID_HOME` путь к SDK с Build Tools версии 35 или выше.',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        'Отладочные сборки и релизные сборки без ключа загрузки создают APK с тестовой подписью. Чтобы получить релизные APK и AAB, настройте [ключ загрузки](/guide/google-play/#upload-key) и укажите в `BUNDLETOOL_CLASSPATH` JAR-файл bundletool и его зависимости.',
    'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.':
        'Для AAB используйте Godot 4.6.3 с соответствующими шаблонами. Сборка требует значения `targetSdkVersion` не ниже 36 и такого же или более высокого значения `compileSdkVersion`.',
    "For a TV, keep `godot()` and set `arch: ['arm64', 'arm']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.":
        "Для телевизора оставьте `godot()` и задайте `arch: ['arm64', 'arm']`: многие телевизоры выполняют только 32-битный код. В пресете выберите `arm64-v8a` и `armeabi-v7a`, используйте сборку Gradle, задайте для `gradle_build/min_sdk` значение `31` и включите `package/show_in_android_tv`. Для Google Play добавьте в манифест шаблона сборки Android в проекте баннер и необязательную возможность `android.hardware.touchscreen`.",
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        'Для других платформ измените `platforms`. Сборки для macOS по умолчанию универсальны. В Windows и Linux в каждом профиле экспорта параметр `binary_format/architecture` задаёт одну архитектуру процессора (`x86_64` или `arm64`).',
    'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.':
        'По умолчанию для Linux и Windows используется x64. Для ARM64 передайте `-a arm64` и задайте для `binary_format/architecture` значение `arm64` в профиле экспорта. В проекте с отдельным профилем для каждого процессора `-a` выбирает профиль.',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        'На Mac с Xcode задайте `application/export_project_only=true` и `application/bundle_identifier` в профиле экспорта для iOS. Сборка для устройства создаёт неподписанный архив `.xcarchive`, а сборка для симулятора — неподписанное приложение `.app`.',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'Шаблон симулятора iOS в Godot 4.6.1 содержит только `x86_64`. Для симулятора `arm64` нужны совместимые шаблон и GDExtension.',
    'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.':
        'Для зависимостей Rust нужен шаблон симулятора `arm64`. Используйте `-a device`, чтобы собрать только архив для устройства.',
    Unity: 'Unity',
    'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.':
        'В macOS [расширение Unity](/extensions/unity/) упаковывает скрипты C# и нативные библиотеки для Unity 6000.3. Каждый ключ в `libraries` задаёт имя библиотеки. Укажите исходный файл C++, самостоятельный файл Rust или библиотеку `.dylib` для архитектуры вашего компьютера.',
    'The package `displayName` defaults to `assembly`.':
        'По умолчанию `displayName` пакета совпадает с `assembly`.',
    'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.':
        'Перечислите дополнительные заголовочные файлы C++ в `headers`, а тесты C# в `tests`. Выполните `npx crossbind build`, чтобы создать архив `dist/org.example.counter-1.0.0.tgz` с подписью ad hoc для `libcounter.dylib`. Для упаковки не нужен редактор Unity.',
    'Unreal Engine': 'Unreal Engine',
    'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.':
        '[Расширение Unreal Engine](/extensions/unreal/) с помощью `zip` упаковывает исходники плагина и готовые DLL для Win64 в `Counter-Win64.zip`. Объявите DLL в `RuntimeDependencies` в правилах сборки. При упаковке UnrealBuildTool не запускается.',
    'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.':
        'В `Counter.uplugin` задайте для `FileVersion` значение `3`, а для `SupportedTargetPlatforms` значение `["Win64"]`. Объявите один модуль типа `Runtime` с именем `Counter` и задайте для `PlatformAllowList` значение `["Win64"]`.',
    Defold: 'Defold',
    'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.':
        'На Mac с чипом Apple [расширение Defold](/extensions/defold/) собирает `libcounter.a` для `arm64-osx` без вызова Extender. Имя в `ext.manifest` должно совпадать с именем, указанным в `DM_DECLARE_EXTENSION` в коде моста на C++.',
    'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.':
        'Укажите исходный файл C++ в `cpp`, самостоятельный файл Rust в `rust` или оба файла. По умолчанию `library` принимает значение `name`. Скопируйте в игру только одну из папок `dist/cpp/counter/` и `dist/rust/counter/`.',
    'Cocos Creator': 'Cocos Creator',
    'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.':
        'В macOS [расширение Cocos Creator](/extensions/cocos/) сопоставляет каждому пути назначения в `files` исходный файл из `root`. Оно упаковывает файлы TypeScript, CMake и исходники нативного кода в `Counter-Creator-3.8.7.zip` без компиляции.',
    'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.':
        'Каждый исходный файл должен содержать данные и занимать не более 1 МиБ. Общий лимит составляет 32 МиБ. Сначала экспортируйте проект для macOS, чтобы создать `native/engine/mac/CMakeLists.txt`.',
    'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.':
        'Установите `zip` и `unzip`. Чтобы добавить проверенный архив в проект, экспортированный из Creator 3.8.7, вызовите именованный экспорт `install(project, archive, { name: "Counter", files: Object.keys(files) })`. Локальные изменения сохранятся.',
    'Steam Deck': 'Steam Deck',
    'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.':
        '[Расширение Steam Deck](/extensions/steam-deck/) использует `tar` в macOS или Linux для упаковки всего каталога `export/`. Укажите исполняемый файл для Linux x64, скомпонованный статически или с glibc. Исключите символические ссылки и оставьте имя `launch.sh` для скрипта запуска.',
    'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.':
        'Замените идентификаторы из примера своими. Архив `.steam.tar.gz` содержит локальный предпросмотр SteamPipe. Сборка проходит без входа в аккаунт и отправки файлов. Если приложение для Linux x64 уже объявляет свой исполняемый файл, оставьте текущее значение `output` и вызов `steamDeck({ appId, depotId })` и уберите `deckGame()`.',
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
