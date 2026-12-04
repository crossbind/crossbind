// The guide's "crossbind ports" page (src/guide/pages/libraries.js) in Russian, keyed by its English.
export default {
    'crossbind ports': 'Порты crossbind',
    'Use a prebuilt C or C++ library from npm: install it per platform, list it, import its headers.':
        'Используйте готовую библиотеку C или C++ из npm: установите её для каждой платформы, перечислите в конфигурации и импортируйте её заголовочные файлы.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. Install the package for each platform you target, list it in `crossbind.config.js` and import the library's own headers.":
        '16 нативных библиотек опубликованы как готовые npm-пакеты: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF и другие. Установите пакет для каждой целевой платформы, перечислите его в `crossbind.config.js` и импортируйте собственные заголовочные файлы библиотеки.',
    'Install, list, import': 'Установка, перечисление, импорт',
    'Install the package for your platform and list its config in `dependencies`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        'Установите пакет для своей платформы и перечислите его конфигурацию в `dependencies`. Ваша сборка компилирует только биндинги для импортируемых заголовочных файлов и линкует готовую библиотеку.',
    "The path after `@crossbind/port-gdal/` is relative to the library's include folder: `@crossbind/port-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/bindings/#imports).":
        'Путь после `@crossbind/port-gdal/` отсчитывается от папки include библиотеки: `@crossbind/port-gdal/gdal.h`\u00a0— это собственный `gdal.h` GDAL. В JavaScript становится доступным только то, что вы импортируете; см. [что даёт заголовочный файл библиотеки](/guide/bindings/#imports).',
    'Meta package and platform variants': 'Метапакет и варианты для платформ',
    'Each library is a family. The meta package, `@crossbind/port-gdal`, holds the recipe and the license metadata and gives the name you import headers by; every platform package depends on it. Install and list the platform packages you build for: each build links the one for its target. A React Native app lists two:':
        'Каждая библиотека\u00a0— это семейство. Метапакет `@crossbind/port-gdal` содержит рецепт и метаданные лицензии и даёт имя, по которому импортируются заголовочные файлы; от него зависит каждый платформенный пакет. Установите и перечислите пакеты для платформ, под которые собираете: каждая сборка линкует пакет своей цели. Приложение React Native перечисляет два:',
    'The recipe, the license metadata and the header name. Installed with every variant.':
        'Рецепт, метаданные лицензии и имя для заголовочных файлов. Устанавливается с каждым вариантом.',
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
    "A port's npm `license` field is the wrapped library's license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/guide/cli/#licenses)).":
        'Поле `license` порта в npm\u00a0— это лицензия оборачиваемой библиотеки, и каждый платформенный пакет содержит текст лицензии в файле `LICENSE` (у GDAL\u00a0— ещё и лицензии библиотек, которые он в себя компилирует, в `dist/licenses/`). Пакеты не содержат файла уведомлений или SBOM: создайте их для того, что линкует ваша сборка, командой `crossbind licenses --notices --sbom`, которая также отмечает копилефт-лицензии, например LGPL у GEOS и libiconv ([CLI](/guide/cli/#licenses)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing/).':
        'Вашу собственную библиотеку можно распространять так же: см. [Публикация пакетов](/guide/publishing/).',
    'The catalog': 'Каталог',
    "[The catalog](/ports/) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[Каталог](/ports/) перечисляет все библиотеки с их версиями оригинальных проектов и лицензиями. На странице каждой библиотеки есть команды установки для всех платформ и, где они есть, живые приложения, работающие в браузере, разобранные примеры и инструменты командной строки.',
    'Nothing to build': 'Ничего не нужно собирать',
    'Two kinds of package need no crossbind build. Every port has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} ports, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Двум видам пакетов сборка crossbind не нужна. У каждого порта есть пакет `-standalone-napi` для Node.js: npm устанавливает готовый аддон для вашей машины, а пакет экспортирует все функции, классы и константы публичных заголовочных файлов ([Node.js](/guide/node/#addon)). Для части портов (сейчас их {count}) пакет `-standalone-wasi` публикует инструменты командной строки оригинального проекта как npm-команды (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`), работающие на wasmtime ([Исполняемые файлы](/guide/executables/#tools)). Оба вида содержат SBOM и поле `license`, охватывающее всё, что в них слинковано.',
    'Rebuilding from source': 'Пересборка из исходников',
    "To change a port's version, a flag or a patch, add `crossbind.overrides.js` next to your config. crossbind then rebuilds that dependency from source into `.crossbind/deps/` for each platform you build, and links it instead.":
        'Чтобы изменить версию порта, флаг или патч, добавьте `crossbind.overrides.js` рядом с конфигурацией. Тогда crossbind пересоберёт эту зависимость из исходников в `.crossbind/deps/` для каждой платформы, под которую вы собираете, и слинкует её вместо готовой.',
    '`crossbind build --rebuild-deps <names>` rebuilds once without the file. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`crossbind build --rebuild-deps <names>` один раз пересобирает без этого файла. iOS подхватывает переопределения при `pod install`, поэтому после их изменения выполните его снова.',
};
