// The reference's "Descriptor and roles" page (src/reference/pages/extension-api/descriptor.js) in Russian, keyed by its English.
export default {
    'Extension descriptors': 'Дескрипторы расширений',
    'Import the package root in the build config and call its default export.':
        'Импортируйте корень пакета в конфигурации сборки и вызовите его экспорт по умолчанию.',
    'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.':
        'Импортируйте корень пакета в конфигурации сборки и вызовите его экспорт по умолчанию. Возвращённый дескриптор сообщает, что предоставляет это расширение и какие расширения ему нужны.',
    'A native app part': 'Нативная часть приложения',
    'Stable extension name used in diagnostics, `without` and extension commands.':
        'Стабильное имя расширения, которое используется в диагностике, в `without` и в командах расширения.',
    'Absolute package folder for the extension’s files.': 'Абсолютный путь к папке пакета для файлов расширения.',
    'Other extensions this one brings. Declare the packages it imports as dependencies.':
        'Другие расширения, которые приносит это. Пакеты, которые оно импортирует, объявите как зависимости.',
    'Platforms where the extension works.': 'Платформы, на которых работает расширение.',
    'Options received from the project.': 'Параметры, полученные от проекта.',
    'Contributions to a channel opened by another extension. An app opens `app:part`.':
        'Вклады в канал, который открывает другое расширение. Приложение открывает канал `app:part`.',
    '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.':
        '`contract` называет версию этого API, для которой написано расширение. Этот crossbind принимает версии с `13` по `15`. Укажите самую старую из тех, где есть всё, что использует расширение: тогда оно соберётся с наибольшим числом версий crossbind.',
    'The oldest version this crossbind takes.': 'Самая старая версия, которую принимает этот crossbind.',
    'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).':
        'Добавляет `usePage()` и `nativePart()` в [нативный код](/reference/extension-api/native/), `assets`, `hybridManifests` и `window.hybrid` — в [часть для Android](/reference/extension-api/mobile/), `inStore` — в [часть](/reference/extension-api/descriptor/#parts), а `output()` — в [команду](/reference/extension-api/publishers/#commands).',
    'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.':
        'Добавляет `tv` и Java-класс `BackHolder` в [часть для Android](/reference/extension-api/mobile/), а `optIn: false` — в [вывод](/reference/extension-api/api/#the-api). `install` [источника пакетов](/reference/extension-api/libraries/#package-sources) получает `libraries` — библиотеки, которые линкует проект.',
    'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.':
        'На любой другой версии сборка останавливается и сообщает, что обновить: расширение или crossbind. Расширение, которое работает и с версиями до несовместимого изменения, перечисляет их, например `contract: [12, 13]`. Чтобы использовать более новую функцию только там, где она есть у хоста, проверьте `#if CROSSBIND_EXTENSION_CONTRACT >= 15` в C++ и `Extension.CONTRACT` в Java. Какие изменения повышают версию, сказано в разделе [Контракт](/guide/using-extensions/#contract).',
    'Parts and roles': 'Части и роли',
    'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.':
        'Задайте в `roles` роли, которые реализует часть. Если часть берёт на себя `tray` только на macOS, другие платформы сохраняют трей хоста. Задайте `app:part.options` как значение JSON или верните его из функции от `{ platform, app, project }`. Нативная точка входа читает его через `registry.options()`. Часть, которая обновляет приложение, предоставляет `update`. Перечислите сторонний код в `bundled`, чтобы `crossbind licenses` мог его учесть.',
    'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.':
        'Сборка для магазина, который сам обновляет свои приложения, исключает расширение, в части которого есть `update`. Чтобы вместо неё там была другая часть, задайте её как `inStore` рядом с `update`.',
    'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).':
        'Общие файлы поместите в `sources`, а файлы для отдельных платформ\u00a0— в `macos`, `linux`, `windows`, `ios` или `android`. Платформа может при необходимости добавить `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` и `maven`. См. [мобильные части](/reference/extension-api/mobile/), [нативный код](/reference/extension-api/native/) и [запросы страницы](/reference/extension-api/page/).',
    "On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. The build writes those of the languages `app({ languages })` lists.":
        "В macOS и iOS `localizedPlist` задаёт текст из `plist` на других языках приложения, например `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. Сборка записывает тексты тех языков, которые перечисляет `app({ languages })`.",
    'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.':
        'В `app:part` используйте `ios.swiftPackages` для продуктов Swift с точной версией, `ios.xcodeSources` для файлов Swift, компилируемых в составе приложения, и `android.strings` для общедоступных идентификаторов в ресурсах Android.',
    'Other contributions': 'Другие вклады',
    '[Archives, recipes and package sources](/reference/extension-api/libraries/).':
        '[Архивы, рецепты и источники пакетов](/reference/extension-api/libraries/).',
    '[Source files and bindings](/reference/extension-api/languages/).':
        '[Исходные файлы и биндинги](/reference/extension-api/languages/).',
    '[Build and serve a page](/reference/extension-api/languages/#integrations).':
        '[Сборка и раздача страницы](/reference/extension-api/languages/#integrations).',
    'Describe a platform’s machines and toolchain.': 'Опишите машины и тулчейн платформы.',
    'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.':
        'Для каждого шага верните одну команду в виде массива строк. Шаг предоставляет `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (только имена), `hasNetwork` и `isHeavy`. Для источников пакетов `step.sourceRoot` даёт стабильное монтирование `{ host, container }`, которое охватывает хранилище пакетов и рабочий каталог. Постоянный раннер может использовать его вместо отдельных монтирований. Раннер решает, как монтировать инструменты и должны ли тяжёлые задания выполняться по очереди. Расширение приложения требует `runner.usesDocker = true` для своих локальных сборок Docker-образов. Раннер может читать собственные `settings`. Они опускаются при сериализации шага. Раннер, который передаёт файлы, задаёт `runner.transfersFiles = true`, поэтому источники пакетов должны объявить папки хранилища, которые нужно вернуть. Раннер, который обрабатывает `step.cache` (локальный каталог и имена переменных sccache), задаёт `runner.supportsSccache = true`. Необязательная функция `runner.describe(settings, { exec, hasImage })` возвращает строки для `crossbind doctor`.',
    '[Build files for selected targets](/reference/extension-api/api/).':
        '[Сборка файлов для выбранных целей](/reference/extension-api/api/).',
    '[Make a distribution file](/reference/extension-api/publishers/#installers).':
        '[Создание файла для распространения](/reference/extension-api/publishers/#installers).',
    '[Send files or a project](/reference/extension-api/publishers/).':
        '[Отправка файлов или проекта](/reference/extension-api/publishers/).',
    '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.':
        '[Добавление команд](/reference/extension-api/publishers/#commands) под именем расширения.',
    'Declare settings the extension reads on this machine.':
        'Объявите настройки, которые расширение читает на этой машине.',
    'Describe keys the project can manage with `crossbind key`.':
        'Опишите ключи, которыми проект может управлять с помощью `crossbind key`.',
};
