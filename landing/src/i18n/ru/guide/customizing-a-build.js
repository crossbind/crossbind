// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Russian, keyed by its English.
export default {
    'Customizing a build': 'Настройка сборки',
    "Change what crossbind builds: a setting per target, a dependency built your way, or a library's own recipe, starting with the least invasive.":
        'Измените то, что собирает crossbind: настройку для цели, зависимость, собранную по-своему, или собственный рецепт библиотеки, начиная с наименее радикального.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.':
        'crossbind выбирает значение по умолчанию для каждого флага сборки, переменной окружения, пути и тулчейна. Если какое-то не подходит, меняйте как можно меньше: запись `targetSpecs` раньше, чем переопределение зависимости, а переопределение раньше, чем собственный рецепт.',
    'Start with the least invasive': 'Начните с наименее радикального',
    'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:':
        'Каждое переопределение отличает сборку от сборки по умолчанию так, что это легко упустить: хук `crossbind.build.js`, который делает то, что мог бы сделать `targetSpecs[].specs.binary.emccFlags`, усложняет поддержку проекта и его понимание. В порядке предпочтения:',
    'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).':
        'Без переопределения: сформулируйте ограничение как [фильтр целей](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).',
    "`targetSpecs[].specs`, for a declarative change per target, the running module's environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).":
        '`targetSpecs[].specs` для декларативного изменения по целям, включая переменные окружения работающего модуля ([targetSpecs](/reference/config/crossbind-config/#target-specs)).',
    "`crossbind.build.js` hooks, which a library's author writes to fetch its source and run its build ([below](#recipes)).":
        'Хуки `crossbind.build.js`, которые автор библиотеки пишет, чтобы получить её исходники и запустить её сборку ([ниже](#recipes)).',
    "`~/.crossbind/config.json`, for this machine's defaults.":
        '`~/.crossbind/config.json` для значений по умолчанию на этой машине.',
    'You want to': 'Вам нужно',
    Use: 'Использование',
    'Change something for every build': 'Изменить что-то для каждой сборки',
    'Probably nothing: a `targetSpecs` entry with a precise filter':
        'Скорее всего, ничего: запись `targetSpecs` с точным фильтром',
    'Change something for one platform, runtime or build type':
        'Изменить что-то для одной платформы, среды выполнения или типа сборки',
    'A `targetSpecs` entry with that filter': 'Запись `targetSpecs` с этим фильтром',
    'Pass an environment variable to the running module': 'Передать переменную окружения работающему модулю',
    '`targetSpecs[].specs.env`, a function where it depends on the state':
        '`targetSpecs[].specs.env`, функция, если значение зависит от состояния',
    'Build a dependency another way, or leave it out': 'Собрать зависимость иначе или исключить её',
    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))':
        '`overrides` или `without` в `crossbind.config.js` ([ниже](#dependencies))',
    'Patch the source of a library you wrap': 'Пропатчить исходники библиотеки, которую вы оборачиваете',
    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`':
        '`replaceList` или `sourceReplaceList` в её `crossbind.build.js`',
    'Set the Xcode team, or pick a runner other than Docker':
        'Задать команду Xcode или выбрать раннер, отличный от Docker',
    'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).':
        'Все точки переопределения, с тем, что каждая меняет, и примером: [Точки переопределения](/reference/config/overrides/).',
    'Build a dependency your way': 'Сборка зависимости по-своему',
    "An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library's own config changes nothing for the app that links it.":
        'Приложение, которому библиотека, например `@crossbind/extension-zlib`, нужна собранной иначе, чем её опубликованная готовая сборка (другая версия, больше флагов сборки, пропатченные исходники, фича, которой нет в готовой сборке), или исключённой, или заменённой, указывает это с помощью `overrides` и `without` в своём `crossbind.config.js`. Тогда crossbind пересобирает названные библиотеки из исходников на каждой платформе: wasm через плагины бандлеров, Android через Gradle-плагин React Native, iOS через `pod install`, и линкует их вместо готовых. Оба параметра читаются только в собираемом проекте: собственная конфигурация библиотеки ничего не меняет для приложения, которое её линкует.',
    "A library's own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).":
        'Собственные фичи библиотеки, например `gdal({ features: { jpeg2000: true, curl: false } })`, не требуют переопределения: их запрашивает вызов библиотеки, а готовая сборка, собранная иначе, пересобирается из исходников так же, как сборка с переопределённым рецептом ([Библиотеки](/reference/extension-api/libraries/#libraries)).',
    "Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe's own arguments, which it must pass on to `base`), `targetSpecs`, `export`.":
        'Ключи рецепта, которые можно переопределить: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (по умолчанию добавляет; `{ set: [...] }` заменяет), `getBuildParams` (по цепочке: сначала получает базовую функцию рецепта, затем собственные аргументы рецепта, которые должна передать в `base`), `targetSpecs`, `export`.',
    'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.':
        'Разовая пересборка без файла: переменная окружения `CROSSBIND_REBUILD_DEPS=all` (или список имён через запятую) либо `crossbind build --rebuild-deps <names>`.',
    "In a library's own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.":
        'В собственной сборке библиотеки о переопределении или `without`, которое меняет зависимость, сообщается при каждой сборке, и оно останавливает сборку, которую npm запускает перед публикацией (`prepublishOnly`, `prepack`): её пользователи линковали бы зависимость так, как говорит её рецепт. Старый `crossbind.overrides.js` останавливает сборку и сообщает, куда теперь переносятся его записи.',
    'How a rebuild works': 'Как работает пересборка',
    "The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency's package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.":
        'Сборка компилирует зависимость из исходников в `<app>/.crossbind/deps/<name>/` и записывает маркер `.crossbind-rebuild.json` с ключом\u00a0— хешем её имени, `nativeVersion`, версии пакета и переопределения. Новый релиз пакета зависимости пересобирает её, поскольку его рецепт может собрать тот же релиз оригинальной библиотеки иначе, как это делает рецепт, добавляющий патч.',
    "Every config load takes a marker whose key still matches, and the dependency's paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake's configure step picks the new paths up.":
        'Каждая загрузка конфигурации принимает маркер, ключ которого всё ещё совпадает, и пути зависимости переключаются на пересобранный `dist`. Это работает между процессами: Android пересобирается во время конфигурации Gradle, а шаг конфигурации CMake подхватывает новые пути.',
    "The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake's configure again, with no `.cxx` folder to clean by hand.":
        'Android-плагин передаёт в CMake отметку пересобранного набора (`-DCROSSBIND_DEPS_STAMP`), поэтому изменение переопределений снова запускает конфигурацию CMake, и папку `.cxx` не нужно чистить вручную.',
    'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).':
        'Пересборка идёт по целям: если позже добавить платформу или ABI, компилируются только недостающие цели. Одновременные сборки одной и той же зависимости ждут друг друга на файле блокировки (`<name>.lock`).',
    'Removing an override': 'Удаление переопределения',
    "An override that changes the recipe, anything beyond `rebuild: true`, changes the marker's key, so deleting it goes back to the prebuilt artifacts at the next build.":
        'Переопределение, которое меняет рецепт, то есть всё, кроме `rebuild: true`, меняет ключ маркера, поэтому после его удаления следующая сборка возвращается к готовым артефактам.',
    'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:':
        'Голый `{ rebuild: true }` имеет тот же ключ, что и отсутствие переопределения, ведь результат у него тот же, поэтому его артефакты продолжают использоваться и после удаления. Чтобы вернуть готовые, удалите кеш:',
    'Sharp edges': 'Тонкие моменты',
    '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.':
        '**Ключ функций переопределения\u00a0— их исходный текст.** Значение, которое они захватывают извне, не меняет ключ, поэтому после его правки остаётся старый кеш: пишите все значения внутри функции.',
    'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.':
        'Незавершённая пересборка, например оставшаяся от прерванной сборки или без `dist/prebuilt/CMakeLists.txt`, считается отсутствующей и собирается снова; процесс, который её только читает, пишет строку в лог и возвращается к готовым артефактам.',
    'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.':
        'Зависимость без рецепта `crossbind.build`, которая не публикует сборку из исходников, пишет в лог `using prebuilt` и не пересобирается.',
    "**iOS takes overrides as the pods install:** the podspec's prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.":
        '**iOS применяет переопределения при установке pod:** команда prepare из podspec запускает пересборку и поставляет xcframework. После изменения `overrides` или `without` снова запустите `pod install`, потому что одна только сборка Xcode сохраняет прежние артефакты.',
    "A library's recipe": 'Рецепт библиотеки',
    "A library's `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind's own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        '`crossbind.build.js` библиотеки описывает, как получить и собрать код оригинального проекта, который она оборачивает; приложение такой файл никогда не пишет. В собственных библиотеках crossbind он есть у каждого платформенного варианта, в `extensions/<name>/<platform>/crossbind.build.js`, и импортирует или расширяет общий рецепт из `extensions/<name>/base/build.mjs`. Сборка объединяет его экспорты с `config.build` из лежащего рядом `crossbind.config.js`.',
    'You need to': 'Вам нужно',
    'Download an upstream tarball': 'Скачать tarball оригинального проекта',
    'Pass CMake or configure flags': 'Передать флаги CMake или configure',
    'Patch source files between the download and the build': 'Пропатчить исходные файлы между скачиванием и сборкой',
    '`replaceList`, or `sourceReplaceList` per target in a `configure` build':
        '`replaceList` или `sourceReplaceList` для каждой цели в сборке `configure`',
    'Backport an upstream fix the pinned release lacks':
        'Перенести исправление из оригинального проекта, которого нет в закреплённом релизе',
    'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:':
        'Начните с самого простого хука, который работает: большинству библиотек нужны только `getURL`, `buildType` и `getBuildParams`. zlib, самая маленькая:',
    "An autotools build, as OpenSSL's, names its configure program and passes flags per platform:":
        'Сборка autotools, как у OpenSSL, называет свою программу configure и передаёт флаги для каждой платформы:',
    "`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target's copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target's build directory, and its `paths` are relative to that directory.":
        '`replaceList` патчит распакованные исходники один раз для всех целей. Сборка `configure` может также патчить копию каждой цели: `sourceReplaceList(target, depPaths)` выполняется после копирования исходников в каталог сборки цели, и его `paths` указываются относительно этого каталога.',
    'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).':
        'Все хуки с их аргументами: [crossbind.build.js](/reference/config/crossbind-build/), а `state` и `target`, которые они получают: [Состояние сборки и цели](/reference/config/build-state/). Как сделать собственный пакет библиотеки: [Публикация пакетов](/guide/publishing-a-library/).',
    'Anti-patterns': 'Антипаттерны',
    'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.':
        'Замена исполнителя сборки на `build: async (state)` там, где хватило бы `getBuildParams`: вы заново реализуете то, что crossbind уже делает. Сначала переопределяйте флаги.',
    "A project's settings in `~/.crossbind/config.json`: it is this machine's, and CI does not have it. They go in `crossbind.config.js`.":
        'Настройки проекта в `~/.crossbind/config.json`: этот файл принадлежит этой машине, и в CI его нет. Им место в `crossbind.config.js`.',
    'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.':
        'Флаги Emscripten и в `targetSpecs`, и в `getBuildParams`: выберите одно место.',
    'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.':
        'Ручная правка распакованных исходников оригинального проекта вместо `replaceList`: патч `replaceList` переживает обновления версий, а ручная правка\u00a0— нет.',
};
