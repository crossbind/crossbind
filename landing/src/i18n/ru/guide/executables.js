// The guide's "Executables" page (src/guide/pages/executables.js) in Russian, keyed by its English.
export default {
    Executables: 'Исполняемые файлы',
    'Native executables, WASI commands, prebuilt command-line tools, and library archives in your own build.':
        'Нативные исполняемые файлы, команды WASI, готовые инструменты командной строки и архивы библиотек в вашей собственной сборке.',
    "For programs with no JavaScript host, crossbind links your `main()` and the libraries it uses into a native executable for macOS, Linux and Windows, or a WASI command for wasmtime. You can also run the command-line tools of {count} libraries straight from npm, or link the libraries' archives into a build of your own.":
        'Для программ без хоста JavaScript crossbind линкует ваш `main()` и используемые им библиотеки в нативный исполняемый файл для macOS, Linux и Windows или в команду WASI для wasmtime. Также можно запускать инструменты командной строки библиотек (сейчас их {count}) прямо из npm или линковать архивы библиотек в собственную сборку.',
    '`-e native` links the `main(int, char**)` in `src/native` into an executable. A library joins through its desktop packages, which `crossbind add -p` installs for the platforms you build:':
        '`-e native` линкует `main(int, char**)` из `src/native` в исполняемый файл. Библиотека подключается через свои десктопные пакеты, которые `crossbind add -p` устанавливает для собираемых платформ:',
    'Writes `dist/<name>.linux-<arch>`. Runs on glibc 2.28 or later and needs only libc, libm, libdl, libpthread and libgcc_s.':
        'Записывает `dist/<name>.linux-<arch>`. Работает на glibc 2.28 или новее и требует только libc, libm, libdl, libpthread и libgcc_s.',
    'Writes `dist/<name>.linuxmusl-<arch>`, fully static: it runs on any Linux, musl or glibc.':
        'Записывает `dist/<name>.linuxmusl-<arch>`, полностью статический: работает на любом Linux, с musl или glibc.',
    'Writes `dist/<name>.darwin-<arch>`. Runs on macOS 11 or later.':
        'Записывает `dist/<name>.darwin-<arch>`. Работает на macOS 11 или новее.',
    'Writes `dist/<name>.win32-<arch>.exe`, with the C++ runtime linked in. Runs on Windows 10 or later.':
        'Записывает `dist/<name>.win32-<arch>.exe` со слинкованным рантаймом C++. Работает на Windows 10 или новее.',
    "`<arch>` is `arm64` or `x64`; a debug build adds `.debug` before the extension. `-p host` builds this machine's platform for both; `-p linux,linuxmusl,darwin,win32` builds all four. Linux and Windows executables build in Docker, macOS ones only on a Mac with Xcode's command line tools.":
        '`<arch>`\u00a0— это `arm64` или `x64`; отладочная сборка добавляет `.debug` перед расширением. `-p host` собирает платформу этой машины для обеих архитектур; `-p linux,linuxmusl,darwin,win32` собирает все четыре. Исполняемые файлы для Linux и Windows собираются в Docker, для macOS\u00a0— только на Mac с инструментами командной строки Xcode.',
    "Your own archive links whole; a library's archive keeps only what `main` reaches.":
        'Ваш собственный архив линкуется целиком; из архива библиотеки остаётся только то, до чего доходит `main`.',
    "A library's data, such as `GDAL_DATA` and `proj.db`, is copied to `dist/data`, but nothing points the executable at it: set `GDAL_DATA` and `PROJ_DATA` before running it.":
        'Данные библиотеки, такие как `GDAL_DATA` и `proj.db`, копируются в `dist/data`, но исполняемому файлу на них ничто не указывает: задайте `GDAL_DATA` и `PROJ_DATA` перед запуском.',
    '`-e node,native` makes the addon and the executable from the same archives. A Rust package (`rust({ crate })`) makes no executable.':
        '`-e node,native` создаёт аддон и исполняемый файл из одних и тех же архивов. Пакет Rust (`rust({ crate })`) исполняемого файла не создаёт.',
    "An executable also carries toolchain code: LLVM's C++ runtime on Linux and Windows, parts of the mingw-w64 runtime on Windows and musl's C library in the musl build. `npx crossbind licenses --platform <platform> -e native --notices` writes their notices with the packages'.":
        'Исполняемый файл также содержит код тулчейна: рантайм C++ из LLVM в Linux и Windows, части рантайма mingw-w64 в Windows и библиотеку C из musl в сборке musl. `npx crossbind licenses --platform <platform> -e native --notices` записывает их уведомления вместе с уведомлениями пакетов.',
    'WASI commands': 'Команды WASI',
    '`-p wasi -e wasi` builds the same kind of program into a `wasm32-wasip3` command, with no JavaScript. It runs on a WASI 0.3 runtime with Wasm 3.0 exceptions, such as wasmtime 47 or newer. Libraries link from their `-wasi` packages, which `crossbind add -p wasi` installs; the `-wasm` ones do not link here.':
        '`-p wasi -e wasi` собирает такую же программу в команду `wasm32-wasip3`, без JavaScript. Она запускается в среде WASI 0.3 с исключениями Wasm 3.0, например в wasmtime 47 или новее. Библиотеки линкуются из своих пакетов `-wasi`, которые устанавливает `crossbind add -p wasi`; пакеты `-wasm` здесь не линкуются.',
    "The command and its dependencies' `data/` folder land in `paths.output`. The program sees only the folders you preopen with `--dir` and the variables you pass with `--env`; sockets work once granted with `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [PROJ's page](/extensions/proj/#wasi-program) has the whole program, and every library page ends with one like it.":
        'Команда и папка `data/` её зависимостей попадают в `paths.output`. Программа видит только папки, которые вы заранее открыли через `--dir`, и переменные, переданные через `--env`; сокеты работают после разрешения через `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. Вся программа приведена на [странице PROJ](/extensions/proj/#wasi-program), и каждая страница библиотеки заканчивается похожей.',
    "curl's `-wasi` package speaks the protocols of the other platforms over `wasi:sockets`, with TLS from OpenSSL's and no CA path built in: pass `CURLOPT_CAINFO`. OpenSSL's package ships one, `ssl/certs/cacert.pem`.":
        'Пакет `-wasi` библиотеки curl поддерживает через `wasi:sockets` те же протоколы, что и на других платформах, с TLS из пакета OpenSSL и без встроенного пути к CA: передайте `CURLOPT_CAINFO`. Пакет OpenSSL содержит такой файл, `ssl/certs/cacert.pem`.',
    'The build runs in the `web` Docker image, which ships the wasi-sdk. To build on the host instead, point crossbind at a wasi-sdk 34 or newer with the `wasm32-wasip3` sysroot:':
        'Сборка выполняется в Docker-образе `web`, в котором есть wasi-sdk. Чтобы собирать на хосте, укажите crossbind на wasi-sdk 34 или новее с sysroot `wasm32-wasip3`:',
    'Single-threaded: the WASI threads ABI is still in flux.': 'Однопоточно: ABI потоков WASI ещё меняется.',
    'No processes and no dynamic loading. What crossbind stubs out, such as the `dlopen` family, fails at run time instead of at instantiation.':
        'Нет процессов и динамической загрузки. То, что crossbind заменяет заглушками, например семейство `dlopen`, завершается ошибкой во время выполнения, а не при инстанцировании.',
    'No Rust: there is no `wasm32-wasip3` Rust target yet.':
        'Нет Rust: целевой платформы Rust `wasm32-wasip3` пока нет.',
    'Prebuilt tools on npm': 'Готовые инструменты в npm',
    'Where an upstream project ships command-line tools, a `-standalone-wasi` package carries them prebuilt for `wasm32-wasip3`. Nothing compiles; wasmtime 47 or newer has to be on `PATH`:':
        'Если оригинальный проект поставляет инструменты командной строки, пакет `-standalone-wasi` содержит их готовыми для `wasm32-wasip3`. Ничего не компилируется; в `PATH` должен быть wasmtime 47 или новее:',
    "Each tool installs as `<tool>-wasi`, so it never shadows a native one. It sees only the current folder, so paths must be inside it. The data a package needs (such as GDAL's and PROJ's data and OpenSSL's CA bundle) and network access come set up. To run a tool without installing it: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.":
        'Каждый инструмент устанавливается как `<tool>-wasi`, поэтому никогда не перекрывает нативный. Он видит только текущую папку, поэтому пути должны быть внутри неё. Данные, нужные пакету (например, данные GDAL и PROJ и набор корневых сертификатов OpenSSL), и доступ к сети уже настроены. Чтобы запустить инструмент без установки: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.',
    Library: 'Библиотека',
    Commands: 'Команды',
    "A package's npm `license` field covers everything linked into it, and the package ships the license texts, an SBOM and a provenance record of its build.":
        'Поле `license` пакета в npm охватывает всё, что в нём слинковано, а пакет содержит тексты лицензий, SBOM и запись о происхождении своей сборки.',
    'Your own command on npm': 'Собственная команда в npm',
    "A `main()` of your own becomes an npm command as the libraries' tools do: name it in the config's `bin` map and give the package an output of its own.":
        'Ваша собственная `main()` становится npm-командой так же, как инструменты библиотек: назовите её в карте `bin` конфигурации и дайте пакету собственный выходной каталог.',
    'Install crossbind as a dependency, beside the libraries the config imports, since the command runs with them. `crossbind build -p wasi -e wasi -b release` then also writes `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` with its `crossbind-bin.json`, and `bin/wordfreq-wasi.mjs`, which runs the command through `crossbind/wasi-run` as the `-standalone-wasi` packages do: it mounts the working folder and the data of the libraries the config depends on. Whoever installs the package needs wasmtime 47 or newer on `PATH`:':
        'Установите crossbind как зависимость рядом с библиотеками, которые импортирует конфигурация, поскольку команда работает вместе с ними. Тогда `crossbind build -p wasi -e wasi -b release` также записывает `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` с его `crossbind-bin.json` и `bin/wordfreq-wasi.mjs`, который запускает команду через `crossbind/wasi-run`, как это делают пакеты `-standalone-wasi`: он монтирует рабочую папку и данные библиотек, от которых зависит конфигурация. Тому, кто устанавливает пакет, нужен wasmtime 47 или новее в `PATH`:',
    "The map names one command, of `kind: 'binary'`, and it becomes `<tool>-wasi`.":
        "Карта называет одну команду с `kind: 'binary'`, и она становится `<tool>-wasi`.",
    "Beside the command the build writes the `sbom.cdx.json` and `THIRD-PARTY-LICENSES.md` of what it links, the libraries and the wasi-sdk runtime. Your `LICENSE` and `package.json`'s `license` stay yours.":
        'Рядом с командой сборка записывает `sbom.cdx.json` и `THIRD-PARTY-LICENSES.md` для того, что она линкует: библиотек и рантайма wasi-sdk. Ваши `LICENSE` и `license` в `package.json` остаются вашими.',
    "The build stops, naming the line to add, when `paths.output` is the build folder or when `package.json`'s `bin` lacks the command; it never edits `package.json`.":
        'Сборка останавливается и называет строку, которую нужно добавить, когда `paths.output` совпадает с папкой сборки или когда в `bin` из `package.json` нет команды; сама она `package.json` никогда не правит.',
    "`files` names `dist/prebuilt/*/bin/*`: the folder's own pattern, `dist/prebuilt/*/bin/`, packs none of its files.":
        '`files` указывает `dist/prebuilt/*/bin/*`: шаблон самой папки, `dist/prebuilt/*/bin/`, не упаковывает ни одного её файла.',
    'Prebuilt archives in your own build': 'Готовые архивы в вашей собственной сборке',
    'Each desktop package, `@crossbind/extension-<name>-<platform>` for `darwin`, `linux`, `linuxmusl` and `win32`, ships one install tree per architecture that a C or C++ build of your own can link:':
        'Каждый десктопный пакет, `@crossbind/extension-<name>-<platform>` для `darwin`, `linux`, `linuxmusl` и `win32`, содержит по одному дереву установки на архитектуру, которое может слинковать ваша собственная сборка C или C++:',
    'Built with': 'Чем собрано',
    'Runs on': 'Где работает',
    'clang 19 and a static libc++ 19, against Debian 10 packages':
        'clang 19 и статическая libc++ 19, на пакетах Debian 10',
    'glibc 2.28 or later': 'glibc 2.28 или новее',
    'clang 19 and a static libc++ 19, against Alpine packages': 'clang 19 и статическая libc++ 19, на пакетах Alpine',
    'musl 1.2.5 or later': 'musl 1.2.5 или новее',
    "Xcode's clang and the system libc++": 'clang из Xcode и системная libc++',
    'macOS 11 or later': 'macOS 11 или новее',
    'llvm-mingw': 'llvm-mingw',
    'Windows 10 or later, through the Universal C Runtime': 'Windows 10 или новее, через Universal C Runtime',
    "**pkg-config and CMake.** The pkg-config files work wherever the tree lands, but a package names its dependencies by library name only (`-lproj`), so put every dependency's `lib/pkgconfig` on `PKG_CONFIG_PATH` too. Where upstream installs CMake configs, point `CMAKE_PREFIX_PATH` at the tree.":
        '**pkg-config и CMake.** Файлы pkg-config работают, куда бы ни попало дерево, но пакет называет свои зависимости только по имени библиотеки (`-lproj`), поэтому добавьте `lib/pkgconfig` каждой зависимости в `PKG_CONFIG_PATH`. Там, где оригинальный проект устанавливает конфигурации CMake, укажите дерево в `CMAKE_PREFIX_PATH`.',
    '**C++ means libc++.** A package with C++ code, or one that links such a package, needs clang with `-stdlib=libc++`, and libc++ 19 or later on Linux: GEOS, PROJ and Lerc, and what links them, such as libtiff, libgeotiff, SpatiaLite and GDAL. C packages such as zlib, zstd, SQLite and Expat link with any compiler.':
        '**C++ означает libc++.** Пакету с кодом на C++ или пакету, который линкует такой пакет, нужен clang с `-stdlib=libc++`, а в Linux\u00a0— libc++ 19 или новее: это GEOS, PROJ и Lerc и то, что их линкует, например libtiff, libgeotiff, SpatiaLite и GDAL. Пакеты на C, такие как zlib, zstd, SQLite и Expat, линкуются любым компилятором.',
    '**Data has to be pointed at.** Set `GDAL_DATA` and `PROJ_DATA` to the `share/gdal` and `share/proj` directories of their packages; the path compiled into the archives belongs to the machine that built them.':
        '**На данные нужно указать.** Задайте в `GDAL_DATA` и `PROJ_DATA` папки `share/gdal` и `share/proj` их пакетов; путь, вкомпилированный в архивы, принадлежит машине, которая их собрала.',
    '[examples/native-executable]({repo}/tree/main/examples/native-executable) is a complete program, a `main()` with a library linked in for every desktop platform, and `{create} -- my-tool Native Executable` scaffolds it.':
        '[examples/native-executable]({repo}/tree/main/examples/native-executable)\u00a0— готовая программа, `main()` со слинкованной библиотекой для каждой десктопной платформы, а `{create} -- my-tool Native Executable` создаёт её.',
    '[{name}]({href})': '[{name}]({href})',
    '{count} commands': 'Команд: {count}',
    'Native executables': 'Нативные программы',
    Package: 'Пакет',
    Platform: 'Платформа',
};
