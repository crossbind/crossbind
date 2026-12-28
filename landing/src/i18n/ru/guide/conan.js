// The guide's "ConanCenter" page (src/guide/pages/conan.js) in Russian, keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        'Импортируйте библиотеку C или C++ из ConanCenter через схему conan:\u00a0— crossbind соберёт её из исходников.',
    "Declare a ConanCenter package in `conan({ … })` in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a prebuilt library's.":
        'Объявите пакет ConanCenter в `conan({ … })` в `crossbind.config.js` и импортируйте его заголовочные файлы с префиксом `conan:`. crossbind собирает пакет из исходников, линкует его статически и делает заголовочный файл доступным так же, как файл готовой библиотеки.',
    'What you need': 'Что нужно',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        'С раннером Docker по умолчанию сборкам для веба, Android, Linux и Windows ничего устанавливать не нужно: Conan есть в образах. Пакеты для iOS и macOS собираются на вашем Mac с Xcode при любом раннере, поэтому им нужны Conan 2.19 или новее и CMake в `PATH`. Первой сборке пакета нужна сеть.',
    'Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        'При `RUNNER=local` веб-сборкам нужны Conan 2.19 или новее, Emscripten и CMake в `PATH`; пакеты для Android, Linux и Windows там собрать нельзя.',
    'Declare the package': 'Объявите пакет',
    "`crossbind add @crossbind/extension-conan` installs conan and lists it; its call holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        '`crossbind add @crossbind/extension-conan` устанавливает conan и добавляет его в список; его вызов содержит то, что импортирует `conan:`. Ключ\u00a0— имя пакета Conan; значение\u00a0— версия, диапазон версий Conan или `{ version, options }` с опциями рецепта в виде строк, чисел или булевых значений.',
    '`shared` cannot be set: every package links statically.':
        '`shared` задать нельзя: каждый пакет линкуется статически.',
    'Import a header': 'Импортируйте заголовочный файл',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `conan({ … })` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too. A library your project lists may declare packages to conan as well: each builds once, as your project declares it, or else at the highest version where the options agree.":
        '`conan:<package>/<header>` указывает заголовочный файл в папке include пакета, включая подпапки: `conan:libxml2/libxml/parser.h`. Импорт пакета, который не объявлен в `conan({ … })`, приводит к ошибке сборки. Пакет, который требуется другому (zlib под libpng), всё равно собирается и линкуется; объявите его, чтобы тоже импортировать. Библиотека из списка вашего проекта тоже может объявлять пакеты для conan: каждый собирается один раз, как его объявляет ваш проект, а иначе в наибольшей версии, при которой опции согласуются.',
    'The header binds like any [library header](/guide/cpp/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -o node` writes ([Node.js](/guide/node/)).':
        'Заголовочный файл становится доступным, как любой [заголовочный файл библиотеки](/guide/cpp/#imports). Без бандлера Node.js разрешает импорты `conan:` через хуки, которые записывает `crossbind build -o node` ([Node.js](/guide/node/)).',
    'Through your own header': 'Через ваш собственный заголовочный файл',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        'Заголовочные файлы каждого пакета лежат в вашем нативном пути include, поэтому ваш собственный заголовочный файл может их использовать. Так же можно добраться до того, что не становится доступным напрямую, например до шаблонов и header-only библиотек:',
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        'Исключение, выброшенное внутри пакета, например `fmt::format_error` у libfmt, доходит до вашего `catch`. Ваши исходники компилируются с define, которые рецепт объявляет для своих пользователей, например `CURL_STATICLIB` у libcurl в Windows.',
    'React Native and Node.js': 'React Native и Node.js',
    "The same imports work in a React Native app on Android and iOS. Android packages build for API level 33: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator, and the `react-native-crossbind` pod links their archives; Metro reads Android's headers for arm64-v8a, so those packages build even for an app that builds x86_64 alone. The native build installs the packages before Metro bundles the bridges, and a Metro server started before that first build picks them up once they are staged.":
        'Те же импорты работают в приложении React Native на Android и iOS. Пакеты для Android собираются под API level 33: в приложении с более низким `minSdkVersion` пакет, который вызывает более новую функцию libc, не линкуется. Пакеты для iOS собираются под iOS 15.1, для устройства и симулятора, и pod `react-native-crossbind` линкует их архивы; Metro читает заголовочные файлы Android для arm64-v8a, поэтому эти пакеты собираются даже для приложения, которое собирает только x86_64. Нативная сборка устанавливает пакеты до того, как Metro соберёт мосты в бандл, а сервер Metro, запущенный до этой первой сборки, подхватывает их, как только они подготовлены.',
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        '[Аддон Node.js](/guide/node/#addon) для macOS, Linux или Windows линкует пакеты своей цели вместе с системными библиотеками, которые запрашивают их рецепты. Их символы остаются внутри аддона, поэтому никогда не конфликтуют с zlib и OpenSSL, которые экспортирует Node.js.',
    'What a build does': 'Что делает сборка',
    "Packages install as a build starts: Vite's and Rollup's `buildStart`, Webpack's and Rspack's `beforeRun` and `watchRun`, `crossbind build`, and a React Native app's Gradle or Xcode build each run `conan install` for every release target they need, with a profile crossbind writes from its own toolchain:":
        'Пакеты устанавливаются в начале сборки: `buildStart` в Vite и Rollup, `beforeRun` и `watchRun` в Webpack и Rspack, `crossbind build` и сборка Gradle или Xcode приложения React Native запускают `conan install` для каждой нужной им релизной цели с профилем, который crossbind записывает из собственного тулчейна:',
    Target: 'Цель',
    Built: 'Где собирается',
    With: 'Чем собирается',
    wasm: 'wasm',
    'in the web image': 'в образе web',
    "the image's `emcc`, `-fwasm-exceptions -msimd128`, `-pthread` on `mt`, `-sMEMORY64=1` on wasm64":
        '`emcc` из образа, `-fwasm-exceptions -msimd128`, `-pthread` для `mt`, `-sMEMORY64=1` для wasm64',
    Android: 'Android',
    'in the android image': 'в образе android',
    "its NDK through the NDK's own CMake toolchain, API level 33 and `c++_static`":
        'его NDK через собственный тулчейн CMake из NDK, API level 33 и `c++_static`',
    iOS: 'iOS',
    'on your Mac': 'на вашем Mac',
    'the clang and archive tools of `/Applications/Xcode.app`, arm64, iOS 15.1 and `libc++`':
        'clang и инструменты для архивов из `/Applications/Xcode.app`, arm64, iOS 15.1 и `libc++`',
    'Linux addons': 'Аддоны для Linux',
    'in the linux image': 'в образе linux',
    'clang against the glibc 2.28 or musl sysroot, with `libc++`, `-fPIC` and `-pthread`':
        'clang с sysroot glibc 2.28 или musl, с `libc++`, `-fPIC` и `-pthread`',
    'macOS addons': 'Аддоны для macOS',
    'the clang `xcode-select` picks, for macOS 11.0, with `libc++` and `-pthread`':
        'clang, который выбирает `xcode-select`, для macOS 11.0, с `libc++` и `-pthread`',
    'Windows addons': 'Аддоны для Windows',
    'in the windows image': 'в образе windows',
    'llvm-mingw clang, with `libc++` and `-pthread`': 'clang из llvm-mingw, с `libc++` и `-pthread`',
    "Each matches the archives of crossbind's own libraries, and every package links in statically. On a Mac, Conan finds Xcode's `ar`, `nm`, `ranlib` and `strip` ahead of any on your `PATH`, such as Homebrew's binutils, whose archives Apple's linker cannot read, and CMake and pkg-config leave out what Homebrew and MacPorts installed.":
        'Каждый из них совпадает с архивами собственных библиотек crossbind, и каждый пакет линкуется статически. На Mac Conan находит `ar`, `nm`, `ranlib` и `strip` из Xcode раньше любых других в вашем `PATH`, например из binutils от Homebrew, чьи архивы линкер Apple не может прочитать, а CMake и pkg-config не учитывают то, что установили Homebrew и MacPorts.',
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source, slower in the android image, which runs emulated on Apple silicon. crossbind copies each package to `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, the layout of a prebuilt library, and links it like one. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=local`). A target installs again only when the packages declared to conan, the toolchain or `conan.lock` change. A debug build links the release archives. Where the headers of a package change with `NDEBUG`, as those of joltphysics do, that build compiles your code with `NDEBUG` too and says so. `assert()` is off then: a file that needs it puts `#undef NDEBUG` and `#include <cassert>` after the headers of the package.':
        'ConanCenter не публикует бинарники для этих тулчейнов, поэтому первая сборка пакета компилирует его из исходников, причём медленнее в образе android, который на Apple silicon работает в эмуляции. crossbind копирует каждый пакет в `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, в структуру готовой библиотеки, и линкует его так же. Собранные пакеты остаются в `~/.crossbind/cache/conan/store`, общем для всех проектов (`~/.crossbind/cache/conan-local/store` для iOS, macOS и `RUNNER=local`). Цель переустанавливается только при изменении пакетов, объявленных для conan, тулчейна или `conan.lock`. Отладочная сборка линкует релизные архивы. Если заголовки пакета меняются в зависимости от `NDEBUG`, как у joltphysics, эта сборка компилирует с `NDEBUG` и ваш код и сообщает об этом. Тогда `assert()` отключён: файл, которому он нужен, ставит `#undef NDEBUG` и `#include <cassert>` после заголовков пакета.',
    "Each install writes Conan's whole log to `.crossbind/conan/logs/<target>.log`; a failed one also prints its end.":
        'Каждая установка записывает полный лог Conan в `.crossbind/conan/logs/<target>.log`; неудачная также выводит его конец.',
    'What a recipe can reach': 'Что доступно рецепту',
    "A recipe is Python that runs the package's own build system, so crossbind fences it in as far as the runner allows:":
        'Рецепт\u00a0— это код на Python, который запускает собственную систему сборки пакета, поэтому crossbind ограничивает его настолько, насколько позволяет раннер:',
    'Each `conan install` gets a work directory and a Conan home of its own, deleted when it ends: plugins, hooks, remotes or settings a recipe writes never reach the next install.':
        'Каждый `conan install` получает собственную рабочую папку и домашнюю папку Conan, которые удаляются по его завершении: плагины, хуки, удалённые репозитории или настройки, которые пишет рецепт, никогда не доходят до следующей установки.',
    'In the default Docker runner the container sees the package store and that work directory, not your project, and every path it reports back is checked before anything is copied. A [remote runner](/guide/remote-builds/) sends back only the built packages.':
        'В раннере Docker по умолчанию контейнер видит хранилище пакетов и эту рабочую папку, но не ваш проект, и каждый путь, который он возвращает, проверяется перед копированием. [Удалённый раннер](/guide/remote-builds/) возвращает только собранные пакеты.',
    'The store is shared and writable, so a recipe built for one project can change what another later takes from it. Delete `~/.crossbind/cache/conan/store` to build every package again.':
        'Хранилище общее и доступно для записи, поэтому рецепт, собранный для одного проекта, может изменить то, что позже возьмёт из него другой. Удалите `~/.crossbind/cache/conan/store`, чтобы собрать все пакеты заново.',
    'Under `RUNNER=local`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        'При `RUNNER=local`, а также для iOS и macOS при любом раннере рецепты выполняются на вашей машине с вашими правами.',
    'The lockfile': 'Lock-файл',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        'Первая установка записывает `conan.lock` рядом с `crossbind.config.js`. Он закрепляет версию и ревизию рецепта каждого пакета: закоммитьте его. Последующие установки следуют ему; удалите его, чтобы заново разрешить все версии.',
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        'Каждый импорт `conan:` типизируется объявлением в `.crossbind/conan/types/`, которое включает `@crossbind/typescript-config`; tsconfig с собственным `include` должен содержать `.crossbind/conan/types/**/*.d.ts`. Типы перечисляют все функции заголовочного файла, но в сборку попадают только импортированные.',
    Licenses: 'Лицензии',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/reference/cli/licenses/)).':
        '`crossbind licenses` перечисляет каждый пакет Conan в сборке с его лицензией, исходниками и текстами лицензий. Он читает то, что установила последняя сборка, поэтому в свежем клоне сначала выполните сборку ([CLI](/reference/cli/licenses/)).',
    Limits: 'Ограничения',
    'No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Без WASI: у Conan нет цели WASI, поэтому `crossbind build -p wasi` останавливается, пока conan есть в списке.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        'Рецепт, который не собирается для Emscripten, NDK, iOS, macOS, sysroot Linux или llvm-mingw, завершается собственной ошибкой Conan; часто его опции позволяют отключить проблемную часть.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        'Сборки для веба и React Native линкуют только собственные архивы пакета: системные библиотеки и фреймворки Apple, которые запрашивает его рецепт, не добавляются.',
    "A header binds as far as a prebuilt library's does: C APIs bind, variadic functions when imported by name, templates do not.":
        'Заголовочный файл становится доступным в той же мере, что и у готовой библиотеки: C API доступны, функции с переменным числом аргументов\u00a0— при импорте по имени, шаблоны\u00a0— нет.',
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        'Пакеты берутся только из ConanCenter; другой удалённый репозиторий или вход в него не поддерживаются.',
};
