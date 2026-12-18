// The guide's "Publishing packages" page (src/guide/pages/publishing-a-library.js) in Russian, keyed by its English.
export default {
    'Publishing packages': 'Публикация пакетов',
    'A library package exports its descriptor from the package root.':
        'Пакет библиотеки экспортирует свой дескриптор из корня пакета.',
    'A library package exports its descriptor from the package root. A project installs it for the build and lists the extension in its config.':
        'Пакет библиотеки экспортирует свой дескриптор из корня пакета. Проект устанавливает его для сборки и перечисляет расширение в своей конфигурации.',
    'Choose the package layout': 'Выбор структуры пакета',
    'Start with `npm create crossbind@beta -- my-lib Library Prebuilt` for a prebuilt library. Use one package if the source and supported architectures fit together. For large archives, put the descriptor in a base package and list [platform packages](/reference/extension-api/libraries/#libraries) in `library.packages`.':
        'Для готовой библиотеки начните с `npm create crossbind@beta -- my-lib Library Prebuilt`. Используйте один пакет, если исходники и поддерживаемые архитектуры помещаются вместе. Для больших архивов поместите дескриптор в базовый пакет, а [пакеты платформ](/reference/extension-api/libraries/#libraries) перечислите в `library.packages`.',
    'Write the descriptor': 'Написание дескриптора',
    'Declare the packages the descriptor imports as dependencies. Set `type` to `module`, export `./index.js` and include the `crossbind-extension` keyword. Include the headers and archives in the published files. Install build tools as development dependencies.':
        'Объявите пакеты, которые импортирует дескриптор, как зависимости. Задайте `type` равным `module`, экспортируйте `./index.js` и добавьте ключевое слово `crossbind-extension`. Включите заголовочные файлы и архивы в публикуемые файлы. Установите инструменты сборки как зависимости для разработки.',
    'Build and try it': 'Сборка и проверка',
    'Use `npm pack` to make a tarball. In a clean consumer, run `crossbind add ./paper-1.0.0.tgz` and call one of its functions. Check every architecture you intend to publish.':
        'Создайте tarball с помощью `npm pack`. В чистом проекте, использующем библиотеку, выполните `crossbind add ./paper-1.0.0.tgz` и вызовите одну из её функций. Проверьте каждую архитектуру, которую собираетесь опубликовать.',
    'Platform packages': 'Пакеты платформ',
    'The base package tells crossbind where each platform’s archives are available. Build each platform package before packing it. The iOS build links the archives for the requested SDK through the React Native module.':
        'Базовый пакет сообщает crossbind, где доступны архивы каждой платформы. Соберите каждый пакет платформы перед упаковкой. Сборка для iOS линкует архивы для запрошенного SDK через модуль React Native.',
    'Building upstream sources': 'Сборка исходников оригинального проекта',
    'A [recipe](/reference/config/crossbind-build/) can download, verify and patch a source archive. Pin the upstream version with `nativeVersion` and the download with `sha256`.':
        '[Рецепт](/reference/config/crossbind-build/) может скачать, проверить и пропатчить архив исходников. Закрепите версию оригинального проекта с помощью `nativeVersion`, а загрузку\u00a0— с помощью `sha256`.',
    'Native dependencies': 'Нативные зависимости',
    'Declare the extension dependencies and their npm packages together. The resolved dependency graph determines build order and which archives a consumer links.':
        'Объявляйте зависимости расширений и их npm-пакеты вместе. Разрешённый граф зависимостей определяет порядок сборки и то, какие архивы линкует проект, использующий библиотеку.',
    Licenses: 'Лицензии',
    'Ship the upstream license, identify the source revision and include notices for bundled code. [Check the licenses](/reference/cli/licenses/) in a consumer build before publishing.':
        'Поставляйте лицензию оригинального проекта, укажите ревизию исходников и включите уведомления о лицензиях для встроенного кода. Перед публикацией [проверьте лицензии](/reference/cli/licenses/) в сборке проекта, использующего пакет.',
    'Rust crates': 'Крейты Rust',
    "A package that ships a Rust crate lists `rust({ crate: '.' })` in the descriptor. Include its sources and Cargo.toml so consumers can generate bindings.":
        "Пакет, поставляющий Rust-крейт, указывает `rust({ crate: '.' })` в дескрипторе. Включите его исходники и Cargo.toml, чтобы проекты, использующие пакет, могли генерировать биндинги.",
};
