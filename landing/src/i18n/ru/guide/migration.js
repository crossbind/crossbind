// The guide's "Migrating from cpp.js 1.x" page (src/guide/pages/migration.js) in Russian, keyed by its English.
export default {
    'Migrating from cpp.js 1.x': 'Переход с cpp.js 1.x',
    'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.':
        'Что изменилось между cpp.js 1.0.4 и crossbind 2.0: имена, пакеты, конфигурация, CLI и runtime API, а также шаги по переносу проекта.',
    'crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](https://v1.crossbind.dev) stays online.':
        'crossbind\u00a0— это cpp.js под новым именем, с той же моделью импорта заголовочных файлов. Выполняйте шаги по порядку; большинству проектов нужны первые пять. [Документация cpp.js 1.x](https://v1.crossbind.dev) остаётся доступной.',
    'What was renamed': 'Что переименовано',
    'cpp.js 1.x': 'cpp.js 1.x',
    'crossbind 2.x': 'crossbind 2.x',
    '`cpp.js`, the CLI and core': '`cpp.js`\u00a0— CLI и ядро',
    '`@cpp.js/plugin-*`, the seven plugins': '`@cpp.js/plugin-*`\u00a0— семь плагинов',
    '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))':
        '`crossbind()` из `crossbind`\u00a0— один плагин для любого бандлера ([шаг 4](#bundler))',
    '`@cpp.js/package-<name>`, every platform in one package':
        '`@cpp.js/package-<name>`\u00a0— все платформы в одном пакете',
    '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`':
        '`@crossbind/extension-<name>`, разделённый по платформам: `-wasm`, `-android`, `-ios`, `-wasi`',
    '`cppjs.build.js`, package authors only': '`cppjs.build.js`, только для авторов пакетов',
    '`.cppjs/` cache directory': 'папка кеша `.cppjs/`',
    '`~/.cppjs.json` system config': 'системная конфигурация `~/.cppjs.json`',
    '`_CPPJS_DATA_PATH_` placeholder in `env`': 'заполнитель `_CPPJS_DATA_PATH_` в `env`',
    '`org.js.cpp.<name>` iOS bundle and framework identifiers':
        'идентификаторы бандлов и фреймворков iOS `org.js.cpp.<name>`',
    '`bugra9/cpp.js` Docker image': 'Docker-образ `bugra9/cpp.js`',
    '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI':
        '`ghcr.io/crossbind/web` и `ghcr.io/crossbind/android`, закреплённые по дайджесту внутри CLI',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4 от января 2025 года был последним релизом 1.x. Текущая версия\u00a0— crossbind {release} с тегом npm `{tag}`; [список изменений](/changelog/) охватывает обе линейки.',
    'Coming from a cpp.js 2.0 beta?': 'Переходите с беты cpp.js 2.0?',
    'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).':
        'В бетах 2.0, опубликованных как cpp.js, уже были описанные здесь конфигурация, CLI и runtime API; к вам относятся только переименования из таблицы: имена пакетов, имя файла конфигурации, имя CLI и нативные идентификаторы. Последняя документация cpp.js остаётся доступной на [cpp.js.org](https://cpp.js.org/).',
    '1. Requirements': '1. Требования',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.':
        'crossbind нужен **Node.js 24.20 или новее**; cpp.js нужен был 18. Docker, CMake 3.28+ для мобильных платформ и Xcode с CocoaPods для iOS не изменились. До первого стабильного релиза пакеты crossbind публикуются с тегом npm `{tag}`, поэтому команды установки содержат `{suffix}`.',
    '2. Replace the packages': '2. Замените пакеты',
    'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.':
        'Пакет 1.x содержал бинарники для веба, Android и iOS вместе. Библиотека 2.x разделена по платформам: `-wasm` для браузера, Node.js и edge, `-android` и `-ios` для приложений и React Native, `-wasi` для WASI. `crossbind add` устанавливает метапакет `@crossbind/extension-gdal` с вариантом каждой собираемой платформы.',
    'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.':
        'Все одиннадцать библиотек 1.x (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP и zlib) опубликованы, а рядом с ними появились новые; их список\u00a0— в разделе [Библиотеки](/extensions/#libraries).',
    '3. Rename and update the config': '3. Переименуйте и обновите конфигурацию',
    'Rename `cppjs.config.js` to `crossbind.config.js`. Move project settings to the top level and list the extensions the project uses.':
        'Переименуйте `cppjs.config.js` в `crossbind.config.js`. Перенесите настройки проекта на верхний уровень и перечислите расширения, которые использует проект.',
    '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.':
        '**Библиотеки становятся расширениями.** `dependencies: [proj]` становится `extensions: [proj()]` с импортом из `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` устанавливает его с пакетами для собираемых платформ.',
    '**Per-platform settings move.** Select platforms and outputs in the project. Write data, environment and flags as functions when they vary by target.':
        '**Настройки для платформ переезжают.** Выбирайте платформы и результаты в проекте. Данные, окружение и флаги записывайте функциями, когда они зависят от цели.',
    'For the settings available in the new format, see [Configuration](/reference/config/crossbind-config/).':
        'Настройки, доступные в новом формате, описаны на странице [Конфигурация](/reference/config/crossbind-config/).',
    '4. Swap the bundler plugin': '4. Замените плагин бандлера',
    "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).":
        'Rollup, Webpack и Rspack принимают тот же `crossbind()` там, где был плагин cpp.js; в Webpack и Rspack также удалите строки `getRule()` и `getDevServerConfig()` плагина, поскольку `crossbind()` добавляет и то и другое. Конфигурация Metro помещается внутрь `crossbind(...)`, а приложение React Native устанавливает `@crossbind/extension-react-native` и `@crossbind/extension-react-native-ios` вместо `@cpp.js/plugin-react-native`. См. [Плагины бандлеров](/reference/extension-options/tools/) и [React Native](/guide/react-native/#metro).',
    '5. Update the JavaScript': '5. Обновите JavaScript',
    'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).':
        'Импорты заголовочных файлов сохраняют свои пути, с новыми именами пакетов для библиотек, например `@crossbind/extension-gdal/gdal.h`. `initNative()` принимает параметры, чего не делал `initCppJs()`: режим worker, постоянное хранилище, переменные окружения ([Runtime API](/reference/js/init-native/#options)).',
    'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:':
        'Функции возвращаемого модуля сохраняют свои имена: `toArray`, `toVector`, `getFileBytes`, `getFileList` и `autoMountFiles`. Изменились две вещи:',
    '`generateVirtualPath()` is now `getRandomPath()`.': '`generateVirtualPath()` теперь называется `getRandomPath()`.',
    'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.':
        'Файлы в браузере больше не лежат в `/virtual/`. Они монтируются в `/memfs/<app>/` или, с постоянным хранилищем, в `/opfs/<app>/` ([Файлы](/guide/files/)). `autoMountFiles` возвращает новые пути, поэтому код, который использует только то, что она возвращает, продолжает работать; жёстко прописанные пути `/virtual/...`\u00a0— нет.',
    '`process.env.CROSSBIND_APP_PLATFORM`, from earlier 2.0 betas, is now `process.env.CROSSBIND_PLATFORM` ([Page and device](/reference/app/page/#the-device)): the build replaces only the new name.':
        '`process.env.CROSSBIND_APP_PLATFORM` из ранних бета-версий 2.0 теперь называется `process.env.CROSSBIND_PLATFORM` ([Страница и устройство](/reference/app/page/#the-device)): сборка заменяет только новое имя.',
    '6. CLI and output names': '6. CLI и имена результатов',
    'Run `crossbind build`. Use `-p` for platforms, `-a` for architectures, `-t` for threading (`st` or `mt`), `-o` for outputs and `-b` for the build type. For example, `crossbind build -p wasm -o node -t st` builds the single-threaded Node module.':
        'Запустите `crossbind build`. Используйте `-p` для платформ, `-a` для архитектур, `-t` для многопоточности (`st` или `mt`), `-o` для результатов и `-b` для типа сборки. Например, `crossbind build -p wasm -o node -t st` собирает однопоточный модуль Node.',
    'Run `crossbind config` to inspect the settings, `crossbind config set NAME value` to change one or `crossbind config delete NAME` to remove it.':
        'Запустите `crossbind config`, чтобы посмотреть настройки, `crossbind config set NAME value`, чтобы изменить одну из них, или `crossbind config delete NAME`, чтобы удалить её.',
    'With `CROSSBIND_RUNNER=docker-exec crossbind build` the container starts automatically. `crossbind docker-exec delete` removes the containers for the workspace and interrupts any builds still using them.':
        'С `CROSSBIND_RUNNER=docker-exec crossbind build` контейнер запускается автоматически. `crossbind docker-exec delete` удаляет контейнеры рабочего пространства и прерывает сборки, которые ещё их используют.',
    'Earlier versions could save a default runner when you changed another setting. Crossbind reads `DOCKER_RUN`, `DOCKER_EXEC` and `LOCAL` in `~/.crossbind/config.json` as `docker`, `docker-exec` and `local` without rewriting the file. To save the new name, run `crossbind config set RUNNER docker`, for example. For `REMOTE`, choose `remote` for your own server or `cloud` for crossbind cloud. `CROSSBIND_RUNNER` takes precedence over the file and requires the new names.':
        'Прежние версии могли сохранить раннер по умолчанию, когда вы меняли другую настройку. crossbind читает `DOCKER_RUN`, `DOCKER_EXEC` и `LOCAL` в `~/.crossbind/config.json` как `docker`, `docker-exec` и `local`, не перезаписывая файл. Чтобы сохранить новое имя, выполните, например, `crossbind config set RUNNER docker`. Для `REMOTE` выберите `remote` для собственного сервера или `cloud` для crossbind cloud. `CROSSBIND_RUNNER` имеет приоритет над файлом и требует новых имён.',
    'New in 2.x.': 'Новое в 2.x.',
    '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.':
        '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: цель входит в имя файла.',
    '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`. Only a library writes it: an app keeps its own archive in `.crossbind/prebuilt/`, and a `dist/prebuilt/` an earlier version left in an app is no longer used, so delete it.':
        '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, например `wasm-wasm32-mt-release` или `android-arm64-v8a-mt-release`. В эту папку пишет только библиотека: приложение хранит свой архив в `.crossbind/prebuilt/`, а папка `dist/prebuilt/`, оставленная в приложении более ранней версией, больше не используется, поэтому удалите её.',
    'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.':
        'Скрипту или Cloudflare Worker, который импортирует собранный модуль по имени файла, нужен новый путь; текущие имена показаны в разделах [Node.js](/guide/node/) и [Edge](/guide/edge/).',
    '7. Rebuild native apps': '7. Пересоберите нативные приложения',
    'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.':
        'Фреймворки iOS идентифицируются как `dev.crossbind.<name>` вместо `org.js.cpp.<name>`. В проекте React Native снова выполните `pod install` и пересоберите обе платформы; стороне JavaScript ничего, кроме шага 5, не нужно.',
    'What you gain, optional': 'Что вы получаете (необязательно)',
    '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.':
        '[Rust](/guide/rust/): импорты `.rs`, `cargo({ … })` и пакеты `rust({ crate })`.',
    "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.":
        "[Исполняемые файлы](/guide/executables/): сборки `platform: 'wasi'` и командные инструменты `-standalone-wasi`.",
    "[Threads and workers](/guide/threads/): `threading: 'mt'` and worker mode.":
        "[Потоки и worker](/guide/threads/): `threading: 'mt'` и режим worker.",
    '[Files](/guide/files/): persistent OPFS storage in the browser.':
        '[Файлы](/guide/files/): постоянное хранилище OPFS в браузере.',
    'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).':
        'Сгенерированные типы TypeScript через `dts`, см. [Конфигурация](/reference/config/crossbind-config/).',
    Checklist: 'Чек-лист',
    'Node.js 24.20 or newer.': 'Node.js 24.20 или новее.',
    'Packages swapped; one library variant per platform.':
        'Пакеты заменены; по одному варианту библиотеки на платформу.',
    '`crossbind.config.js` renamed, dependency imports and target settings updated.':
        '`crossbind.config.js` переименован, импорты зависимостей и настройки целей обновлены.',
    'Bundler plugin import renamed.': 'Импорт плагина бандлера переименован.',
    '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.':
        '`initCppJs` стал `initNative`; нет жёстко прописанных путей `/virtual/`.',
    'Build scripts use the new CLI flags and output names.':
        'Скрипты сборки используют новые флаги CLI и имена результатов.',
    'Mobile: pods reinstalled, both apps rebuilt.':
        'Мобильные платформы: поды переустановлены, оба приложения пересобраны.',
    Versions: 'Версии',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4 от января 2025 года был последним релизом 1.x. Текущая версия\u00a0— crossbind {release}; [список изменений](/changelog/) охватывает обе линейки.',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.':
        'crossbind нужен **Node.js 24.20 или новее**; cpp.js нужен был 18. Docker, CMake 3.28+ для мобильных платформ и Xcode с CocoaPods для iOS не изменились.',
};
