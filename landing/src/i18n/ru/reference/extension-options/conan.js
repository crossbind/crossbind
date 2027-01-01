// The reference's "conan()" page (src/reference/pages/extension-options/conan.js) in Russian, keyed by its English.
export default {
    'conan()': 'conan()',
    'The options of conan(), what a recipe can reach, conan.lock, types, licenses and limits.':
        'Опции conan(), то, до чего может дотянуться рецепт, conan.lock, типы, лицензии и ограничения.',
    '`conan()` gives a project the C and C++ packages of ConanCenter. This page lists what it needs, what a recipe can reach, its lock file, the types it binds, the licenses it reports and its limits.':
        '`conan()` даёт проекту пакеты C и C++ из ConanCenter. На этой странице перечислено, что ему нужно, до чего может дотянуться рецепт, его lock-файл, типы, которые он делает доступными, лицензии, о которых он сообщает, и его ограничения.',
    Options: 'Параметры',
    '`conan({ … })` takes the packages `conan:` imports, each by its Conan package name:':
        '`conan({ … })` принимает пакеты, которые импортирует `conan:`, каждый по имени пакета Conan:',
    'A value is a version, a Conan version range, or `{ version, options, cmake }`. `options` holds options the recipe defines. `cmake` holds CMake variables for what the recipe has no option for, as in `cmake: { HDF5_ENABLE_THREADS: false }`.':
        'Значение — версия, диапазон версий Conan или `{ version, options, cmake }`. В `options` указывают опции, которые определяет рецепт. В `cmake` указывают переменные CMake для того, на что у рецепта нет опции, например `cmake: { HDF5_ENABLE_THREADS: false }`.',
    "Where the project links the zlib port, as `gdal()` and `tiff()` do, packages that require zlib are built against it, at the port's version.":
        'Если проект линкует порт библиотеки zlib, как делают `gdal()` и `tiff()`, пакеты, которым нужна zlib, собираются с этим портом и с его версией.',
    "A library or an extension the project uses may declare packages of its own the same way, as gdal's `jpeg2000` feature declares openjpeg. Each package is installed once: the project's own declaration wins, else the highest version where their options agree, which a line says; options that differ stop the build until the project declares the package.":
        'Библиотека или расширение, которые использует проект, могут так же объявлять собственные пакеты, как фича `jpeg2000` у gdal объявляет openjpeg. Каждый пакет устанавливается один раз: побеждает собственное объявление проекта, иначе самая высокая версия при совпадающих опциях, о чём сообщает строка; различающиеся опции останавливают сборку, пока проект не объявит этот пакет.',
    'An option the recipe does not have stops the build after `conan install`. A default option the recipe drops for a target, as zlib drops `fPIC` on Windows, is skipped there.':
        'Опция, которой нет у рецепта, останавливает сборку после `conan install`. Опция по умолчанию, которую рецепт убирает для цели, как zlib убирает `fPIC` в Windows, там пропускается.',
    "`conan:<package>/<header>` names a header under the package's include directory, subdirectories included: `conan:libxml2/libxml/parser.h`.":
        '`conan:<package>/<header>` называет заголовочный файл в папке include пакета, включая подпапки: `conan:libxml2/libxml/parser.h`.',
    'Importing a package that `conan({ … })` does not declare fails the build. A package that another one requires, as zlib under libpng, is built and linked either way, and importable once it is declared.':
        'Импорт пакета, который не объявляет `conan({ … })`, приводит сборку к сбою. Пакет, который нужен другому, как zlib для libpng, собирается и линкуется в любом случае, а импортировать его можно, когда он объявлен.',
    'A `conan:` import in a project that does not list conan stops the build, naming `crossbind add @crossbind/extension-conan`.':
        'Импорт `conan:` в проекте, в списке которого нет conan, останавливает сборку и называет `crossbind add @crossbind/extension-conan`.',
    '`shared` is not an option you can set: every package links statically into the module.':
        '`shared`\u00a0— не та опция, которую можно задать: каждый пакет линкуется в модуль статически.',
    Requirement: 'Требования',
    'With the default Docker runner, web, Android, Linux addon and Windows addon builds need nothing installed: the toolchain images carry Conan (2.33, from image family 1.0.11). iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH` (`brew install conan`, or `pipx install conan`); a Conan release older than your Xcode still takes its clang. `crossbind doctor` says whether the `conan` on the `PATH` does. The first build of a package needs the network, for ConanCenter and the sources its recipe downloads.':
        'С раннером Docker по умолчанию сборкам для веба, Android, аддонов Linux и аддонов Windows ничего устанавливать не нужно: Conan есть в образах тулчейна (2.33, начиная с семейства образов 1.0.11). Пакеты для iOS и macOS собираются на вашем Mac с Xcode при любом раннере, поэтому им нужны Conan 2.19 или новее и CMake в `PATH` (`brew install conan` или `pipx install conan`); выпуск Conan старше вашего Xcode всё равно принимает его clang. `crossbind doctor` сообщает, подходит ли `conan` в `PATH`. Первой сборке пакета нужна сеть\u00a0— для ConanCenter и исходников, которые скачивает его рецепт.',
    "Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`. Android, Linux and Windows packages are refused there: they need the images' NDK, sysroots and llvm-mingw.":
        'При `RUNNER=local` веб-сборкам нужны Conan 2.19 или новее, Emscripten и CMake в `PATH`. Пакеты для Android, Linux и Windows там отклоняются: им нужны NDK, sysroot и llvm-mingw из образов.',
    'What a recipe can reach': 'Что доступно рецепту',
    "A recipe is Python, and it runs the package's own build system. crossbind keeps that away from everything else:":
        'Рецепт\u00a0— это код на Python, который запускает собственную систему сборки пакета. crossbind изолирует это от всего остального:',
    "Every `conan install` gets a work directory and a Conan home of its own, both deleted when it ends. Plugins, hooks, remotes or settings a recipe writes there never reach the next install, and no remote login carries over: packages come from ConanCenter, Conan's default remote.":
        'Каждый `conan install` получает собственную рабочую папку и домашнюю папку Conan, которые удаляются по его завершении. Плагины, хуки, удалённые репозитории или настройки, которые там пишет рецепт, никогда не доходят до следующей установки, и вход в удалённый репозиторий не переносится: пакеты берутся из ConanCenter, удалённого репозитория Conan по умолчанию.',
    "With the default `RUNNER=docker`, the container sees the package store and that work directory, not your project. What it reports back is checked before anything is copied: names and library names must be plain names, and every path, links followed, must stay inside the package's own folder in the store.":
        'С `RUNNER=docker` по умолчанию контейнер видит хранилище пакетов и эту рабочую папку, но не ваш проект. То, что он возвращает, проверяется до какого-либо копирования: имена и имена библиотек должны быть простыми именами, а каждый путь, с учётом ссылок, должен оставаться внутри собственной папки пакета в хранилище.',
    'A define a recipe declares for the code that uses it reaches your compile as one argument, and only as a plain name with a plain value (letters, digits and `_`, and `. + - / , :` in the value); any other is left out, with a notice.':
        'Макрос, который рецепт объявляет для использующего его кода, доходит до вашей компиляции как один аргумент и только как простое имя с простым значением (буквы, цифры и `_`, а в значении ещё `. + - / , :`); любой другой пропускается с уведомлением.',
    "The store itself is shared and writable: a recipe built for one project can change what another project later takes from it, as a crate's build script can change cargo's registry cache. Delete `~/.crossbind/cache/conan/store` to build every package again.":
        'Само хранилище общее и доступно для записи: рецепт, собранный для одного проекта, может изменить то, что позже возьмёт из него другой проект, как скрипт сборки крейта может изменить кеш реестра cargo. Удалите `~/.crossbind/cache/conan/store`, чтобы собрать все пакеты заново.',
    'With `CROSSBIND_RUNNER=docker-exec`, conan runs in the long-lived container the runner starts for the workspace.':
        'С `CROSSBIND_RUNNER=docker-exec` Conan выполняется в долгоживущем контейнере, который раннер запускает для рабочего пространства.',
    "With `RUNNER=remote`, conan runs on the runner of the package's image: the work directory travels, sources and build folders stay on the runner, and the built packages come back into the local store ([Remote builds](/guide/remote-builds/)).":
        'С `RUNNER=remote` conan выполняется на раннере образа пакета: рабочая папка передаётся, исходники и папки сборки остаются на раннере, а собранные пакеты возвращаются в локальное хранилище ([Удалённые сборки](/guide/remote-builds/)).',
    'With `RUNNER=local`, and for iOS and macOS whatever the runner, recipes run on your machine with your permissions, like any other host build.':
        'При `RUNNER=local`, а также для iOS и macOS при любом раннере рецепты выполняются на вашей машине с вашими правами, как любая другая сборка на хосте.',
    'conan.lock': 'conan.lock',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it and add requirements it does not list yet; delete it to resolve every version again.':
        'Первая установка записывает `conan.lock` рядом с `crossbind.config.js`. Он закрепляет версию и ревизию рецепта каждого пакета: закоммитьте его. Последующие установки следуют ему и добавляют зависимости, которых в нём ещё нет; удалите его, чтобы заново разрешить все версии.',
    Types: 'Типы',
    "Each `conan:` import is typed by an ambient module, `declare module 'conan:zlib/zlib.h'`, under `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes (see [TypeScript](/reference/js/typescript/)).":
        "Каждый импорт `conan:` типизируется окружающим модулем `declare module 'conan:zlib/zlib.h'` в `.crossbind/conan/types/`, который включает `@crossbind/typescript-config` (см. [TypeScript](/reference/js/typescript/)).",
    "The declarations list every bindable function of the header, even before the app imports it; only the imported ones are compiled in. A package's `ignoredDeclarations` still apply.":
        'Объявления перечисляют каждую функцию заголовочного файла, которую можно сделать доступной, ещё до того, как приложение её импортирует; в сборку компилируются только импортированные. `ignoredDeclarations` пакета по-прежнему действуют.',
    Licenses: 'Лицензии',
    "`crossbind licenses` lists every Conan package of the build with the license its recipe declares (a recipe's list as all of them, joined with `AND`), the source URL and SHA-256 the recipe downloads, and the license texts the package ships. The SBOM names it `pkg:conan/<package>@<version>`. It reads what the last build installed, so on a fresh checkout build first; until then it stops with an error instead of leaving the packages out.":
        '`crossbind licenses` перечисляет каждый пакет Conan в сборке с лицензией, которую объявляет его рецепт (список в рецепте\u00a0— как все они вместе, через `AND`), URL исходников и SHA-256, которые скачивает рецепт, и тексты лицензий, которые поставляет пакет. SBOM называет его `pkg:conan/<package>@<version>`. Он читает то, что установила последняя сборка, поэтому в свежем клоне сначала выполните сборку; до этого он останавливается с ошибкой, а не пропускает пакеты.',
    Limits: 'Ограничения',
    'No WASI builds: Conan has no WASI target at all, so `-p wasi` stops while conan is listed.':
        'Без сборок WASI: у Conan вообще нет цели WASI, поэтому `-p wasi` останавливается, пока conan есть в списке.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails the build with Conan's own error. The recipe's options can often switch the failing part off.":
        'Рецепт, который не собирается для Emscripten, NDK, iOS, macOS, sysroot Linux или llvm-mingw, приводит сборку к сбою с собственной ошибкой Conan. Часто опции рецепта позволяют отключить проблемную часть.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added, so a package that needs one there stops the build at its symbols.":
        'Сборки для веба и React Native линкуют только собственные архивы пакета: системные библиотеки и фреймворки Apple, которые запрашивает его рецепт, не добавляются, поэтому пакет, которому там нужна такая библиотека, останавливает сборку на её символах.',
    "A header binds as far as a prebuilt library's headers do ([C++ types](/reference/bindings/cpp/)): C APIs bind, and variadic functions such as `gzprintf` when imported by name; templates do not.":
        'Заголовочный файл становится доступным в той же мере, что и заголовочные файлы готовой библиотеки ([Типы C++](/reference/bindings/cpp/)): C API доступны, функции с переменным числом аргументов, такие как `gzprintf`,\u00a0— при импорте по имени, шаблоны\u00a0— нет.',
    'Packages come from ConanCenter only; another remote or a login to one is not supported.':
        'Пакеты берутся только из ConanCenter; другой удалённый репозиторий или вход в него не поддерживаются.',
};
