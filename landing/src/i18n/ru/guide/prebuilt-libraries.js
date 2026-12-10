// The guide's "Prebuilt libraries" page (src/guide/pages/prebuilt-libraries.js) in Russian, keyed by its English.
export default {
    'Prebuilt libraries': 'Готовые библиотеки',
    'Use a prebuilt C or C++ library from npm: add it, import its headers.':
        'Используйте готовую библиотеку C или C++ из npm: добавьте её и импортируйте её заголовочные файлы.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. `crossbind add` installs one with its package for each platform you build and lists it in `crossbind.config.js`; then import the library's own headers.":
        '16 нативных библиотек опубликованы как готовые npm-пакеты: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF и другие. `crossbind add` устанавливает библиотеку с её пакетом для каждой собираемой платформы и добавляет её в список в `crossbind.config.js`; затем импортируйте собственные заголовочные файлы библиотеки.',
    'Add, import': 'Добавить, импортировать',
    '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        '`crossbind add` устанавливает библиотеку с её пакетами для платформ, которые собирает проект,\u00a0— веба, Android и iOS, если `-p` не называет другие,\u00a0— и добавляет её в `extensions`. Ваша сборка компилирует только биндинги для импортируемых заголовочных файлов и линкует готовую библиотеку.',
    "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/cpp/#imports).":
        'Путь после `@crossbind/extension-gdal/` отсчитывается от папки include библиотеки: `@crossbind/extension-gdal/gdal.h`\u00a0— это собственный `gdal.h` GDAL. В JavaScript становится доступным только то, что вы импортируете; см. [что даёт заголовочный файл библиотеки](/guide/cpp/#imports).',
    'Meta package and platform variants': 'Метапакет и варианты для платформ',
    'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.':
        'Каждая библиотека\u00a0— это семейство. Метапакет `@crossbind/extension-gdal` содержит рецепт и метаданные лицензии, даёт имя, по которому вы импортируете заголовочные файлы, и именно его указывает ваша конфигурация; каждый платформенный пакет зависит от него. Каждая сборка линкует платформенный пакет своей цели: `-p` устанавливает пакеты других платформ, а сборка для платформы, пакета которой нет, останавливается и называет его.',
    'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.':
        'Рецепт, метаданные лицензии, имя заголовочных файлов и то, что указывает ваша конфигурация. Устанавливается с каждым вариантом.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'Библиотеки wasm32, `st` и `mt`, для браузера, Node.js и edge.',
    'arm64-v8a and x86_64 libraries, for [React Native](/guide/react-native/).':
        'Библиотеки arm64-v8a и x86_64 для [React Native](/guide/react-native/).',
    'Device and simulator libraries as an xcframework, for [React Native](/guide/react-native/).':
        'Библиотеки для устройства и симулятора в виде xcframework для [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'Библиотеки arm64 и x64 для [аддонов Node.js](/guide/node/#addon), [Electron](/guide/electron/) и [нативных исполняемых файлов](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        'Библиотеки `wasm32-wasip3` для команд и компонентов [WASI](/guide/executables/#wasi).',
    'Prebuilt Node-API addons: Node.js with nothing to build.': 'Готовые аддоны Node-API: Node.js без всякой сборки.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'Инструменты командной строки оригинального проекта в виде npm-команд, работающих на wasmtime.',
    Licenses: 'Лицензии',
    "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/reference/cli/licenses/)).":
        'Поле `license` библиотеки в npm\u00a0— это лицензия её оригинального проекта, и каждый платформенный пакет содержит текст лицензии в файле `LICENSE` (у GDAL\u00a0— ещё и лицензии библиотек, которые он в себя компилирует, в `dist/licenses/`). Пакеты не содержат файла уведомлений или SBOM: создайте их для того, что линкует ваша сборка, командой `crossbind licenses --notices --sbom`, которая также отмечает копилефт-лицензии, например LGPL у GEOS и libiconv ([CLI](/reference/cli/licenses/)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing-a-library/).':
        'Вашу собственную библиотеку можно распространять так же: см. [Публикация пакетов](/guide/publishing-a-library/).',
    'The catalog': 'Каталог',
    "[The catalog](/extensions/#libraries) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[Каталог](/extensions/#libraries) перечисляет все библиотеки с их версиями оригинальных проектов и лицензиями. На странице каждой библиотеки есть команды установки для всех платформ и, где они есть, живые приложения, работающие в браузере, разобранные примеры и инструменты командной строки.',
    'Nothing to build': 'Ничего не нужно собирать',
    'Two kinds of package need no crossbind build. Every library has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Двум видам пакетов сборка crossbind не нужна. У каждой библиотеки есть пакет `-standalone-napi` для Node.js: npm устанавливает готовый аддон для вашей машины, а пакет экспортирует все функции, классы и константы публичных заголовочных файлов ([Node.js](/guide/node/#addon)). Для части библиотек (сейчас их {count}) пакет `-standalone-wasi` публикует инструменты командной строки оригинального проекта как npm-команды (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`), работающие на wasmtime ([Исполняемые файлы](/guide/executables/#tools)). Оба вида содержат SBOM и поле `license`, охватывающее всё, что в них слинковано.',
    'Rebuilding from source': 'Пересборка из исходников',
    "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.":
        'Фичи библиотеки включают то, что её готовая сборка опускает, или выключают то, что в ней есть: `gdal({ features: { jpeg2000: true, curl: false } })`. Библиотека, у которой запрошены фичи, отличные от фич готовой сборки, или которая указана в `overrides`, чтобы изменить её версию, флаг или патч, пересобирается из исходников в `.crossbind/deps/` для каждой собираемой платформы и линкуется вместо готовой.',
    '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`without` исключает библиотеку везде, где граф её линкует. `overrides` и `without` читаются только в собираемом проекте и останавливают публикацию библиотеки, в которой они есть. `crossbind build --rebuild-deps <names>` один раз пересобирает без переопределения. iOS подхватывает переопределения при `pod install`, поэтому запустите его снова после их изменения.',
};
