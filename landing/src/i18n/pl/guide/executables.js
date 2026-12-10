// The guide's "Executables" page (src/guide/pages/executables.js) in Polish, keyed by its English.
export default {
    Executables: 'Programy',
    'Native executables, WASI commands, prebuilt command-line tools, and library archives in your own build.':
        'Natywne pliki wykonywalne, polecenia WASI, gotowe narzędzia wiersza poleceń i archiwa bibliotek we własnej kompilacji.',
    "For programs with no JavaScript host, crossbind links your `main()` and the libraries it uses into a native executable for macOS, Linux and Windows, or a WASI command for wasmtime. You can also run the command-line tools of {count} libraries straight from npm, or link the libraries' archives into a build of your own.":
        'W przypadku programów bez hosta JavaScript crossbind linkuje Twoją funkcję `main()` i używane przez nią biblioteki do natywnego pliku wykonywalnego dla systemów macOS, Linux i Windows albo do polecenia WASI dla środowiska wasmtime. Możesz też uruchamiać narzędzia wiersza poleceń bibliotek prosto z rejestru npm (liczba takich bibliotek: {count}) albo linkować archiwa bibliotek we własnej kompilacji.',
    '`-e native` links the `main(int, char**)` in `src/native` into an executable. A library joins through its desktop packages, which `crossbind add -p` installs for the platforms you build:':
        '`-e native` linkuje `main(int, char**)` z katalogu `src/native` do pliku wykonywalnego. Biblioteka dołącza przez swoje pakiety desktopowe, które `crossbind add -p` instaluje dla budowanych platform:',
    'Writes `dist/<name>.linux-<arch>`. Runs on glibc 2.28 or later and needs only libc, libm, libdl, libpthread and libgcc_s.':
        'Zapisuje `dist/<name>.linux-<arch>`. Działa z biblioteką glibc w wersji 2.28 lub nowszej i wymaga tylko libc, libm, libdl, libpthread i libgcc_s.',
    'Writes `dist/<name>.linuxmusl-<arch>`, fully static: it runs on any Linux, musl or glibc.':
        'Zapisuje `dist/<name>.linuxmusl-<arch>`, w pełni statyczny: działa w każdym systemie Linux, z musl lub glibc.',
    'Writes `dist/<name>.darwin-<arch>`. Runs on macOS 11 or later.':
        'Zapisuje `dist/<name>.darwin-<arch>`. Działa w systemie macOS 11 lub nowszym.',
    'Writes `dist/<name>.win32-<arch>.exe`, with the C++ runtime linked in. Runs on Windows 10 or later.':
        'Zapisuje `dist/<name>.win32-<arch>.exe` z wlinkowanym środowiskiem uruchomieniowym C++. Działa w systemie Windows 10 lub nowszym.',
    "`<arch>` is `arm64` or `x64`; a debug build adds `.debug` before the extension. `-p host` builds this machine's platform for both; `-p linux,linuxmusl,darwin,win32` builds all four. Linux and Windows executables build in Docker, macOS ones only on a Mac with Xcode's command line tools.":
        '`<arch>` to `arm64` lub `x64`; kompilacja debug dodaje `.debug` przed rozszerzeniem. `-p host` buduje dla platformy tej maszyny w obu architekturach; `-p linux,linuxmusl,darwin,win32` buduje wszystkie cztery. Pliki wykonywalne dla systemów Linux i Windows są budowane w kontenerze Docker, a dla systemu macOS tylko na komputerze Mac z narzędziami wiersza poleceń Xcode.',
    "Your own archive links whole; a library's archive keeps only what `main` reaches.":
        'Twoje własne archiwum jest linkowane w całości; z archiwum biblioteki zostaje tylko to, do czego sięga `main`.',
    "A library's data, such as `GDAL_DATA` and `proj.db`, is copied to `dist/data`, but nothing points the executable at it: set `GDAL_DATA` and `PROJ_DATA` before running it.":
        'Dane biblioteki, takie jak `GDAL_DATA` i `proj.db`, są kopiowane do `dist/data`, ale nic nie wskazuje ich plikowi wykonywalnemu: przed uruchomieniem ustaw `GDAL_DATA` i `PROJ_DATA`.',
    '`-e node,native` makes the addon and the executable from the same archives. A Rust package (`rust({ crate })`) makes no executable.':
        '`-e node,native` tworzy addon i plik wykonywalny z tych samych archiwów. Pakiet Rust (`rust({ crate })`) nie tworzy pliku wykonywalnego.',
    "An executable also carries toolchain code: LLVM's C++ runtime on Linux and Windows, parts of the mingw-w64 runtime on Windows and musl's C library in the musl build. `npx crossbind licenses --platform <platform> -e native --notices` writes their notices with the packages'.":
        'Plik wykonywalny zawiera też kod łańcucha narzędzi: środowisko uruchomieniowe C++ z LLVM w systemach Linux i Windows, części środowiska uruchomieniowego mingw-w64 w systemie Windows oraz bibliotekę C musl w kompilacji musl. `npx crossbind licenses --platform <platform> -e native --notices` zapisuje informacje o ich licencjach razem z informacjami o licencjach pakietów.',
    'WASI commands': 'Polecenia WASI',
    '`-p wasi -e wasi` builds the same kind of program into a `wasm32-wasip3` command, with no JavaScript. It runs on a WASI 0.3 runtime with Wasm 3.0 exceptions, such as wasmtime 47 or newer. Libraries link from their `-wasi` packages, which `crossbind add -p wasi` installs; the `-wasm` ones do not link here.':
        '`-p wasi -e wasi` buduje ten sam rodzaj programu jako polecenie `wasm32-wasip3`, bez JavaScriptu. Działa w środowisku uruchomieniowym WASI 0.3 z wyjątkami Wasm 3.0, na przykład wasmtime 47 lub nowszym. Biblioteki są linkowane z pakietów `-wasi`, które instaluje `crossbind add -p wasi`; pakiety `-wasm` nie są tu linkowane.',
    "The command and its dependencies' `data/` folder land in `paths.output`. The program sees only the folders you preopen with `--dir` and the variables you pass with `--env`; sockets work once granted with `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [PROJ's page](/extensions/proj/#wasi-program) has the whole program, and every library page ends with one like it.":
        'Polecenie i folder `data/` jego zależności trafiają do `paths.output`. Program widzi tylko foldery otwarte z wyprzedzeniem przez `--dir` i zmienne przekazane przez `--env`; gniazda sieciowe działają po przyznaniu dostępu przez `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [Strona biblioteki PROJ](/extensions/proj/#wasi-program) zawiera cały program, a każda strona biblioteki kończy się podobnym.',
    "curl's `-wasi` package speaks the protocols of the other platforms over `wasi:sockets`, with TLS from OpenSSL's and no CA path built in: pass `CURLOPT_CAINFO`. OpenSSL's package ships one, `ssl/certs/cacert.pem`.":
        'Pakiet `-wasi` biblioteki curl obsługuje przez `wasi:sockets` te same protokoły co na pozostałych platformach, z TLS z pakietu biblioteki OpenSSL i bez wbudowanej ścieżki do certyfikatów CA: przekaż `CURLOPT_CAINFO`. Pakiet biblioteki OpenSSL zawiera taki plik, `ssl/certs/cacert.pem`.',
    'The build runs in the `web` Docker image, which ships the wasi-sdk. To build on the host instead, point crossbind at a wasi-sdk 34 or newer with the `wasm32-wasip3` sysroot:':
        'Budowanie działa w obrazie Docker `web`, który zawiera wasi-sdk. Aby zamiast tego budować na hoście, wskaż platformie crossbind wasi-sdk w wersji 34 lub nowszej z sysrootem `wasm32-wasip3`:',
    'Single-threaded: the WASI threads ABI is still in flux.': 'Jednowątkowo: ABI wątków WASI wciąż się zmienia.',
    'No processes and no dynamic loading. What crossbind stubs out, such as the `dlopen` family, fails at run time instead of at instantiation.':
        'Bez procesów i dynamicznego ładowania. To, co crossbind zastępuje zaślepkami, na przykład rodzina `dlopen`, kończy się błędem w czasie działania, a nie przy tworzeniu instancji.',
    'No Rust: there is no `wasm32-wasip3` Rust target yet.':
        'Bez kodu Rust: nie ma jeszcze celu kompilacji Rust `wasm32-wasip3`.',
    'Prebuilt tools on npm': 'Gotowe narzędzia w rejestrze npm',
    'Where an upstream project ships command-line tools, a `-standalone-wasi` package carries them prebuilt for `wasm32-wasip3`. Nothing compiles; wasmtime 47 or newer has to be on `PATH`:':
        'Gdy projekt źródłowy dostarcza narzędzia wiersza poleceń, pakiet `-standalone-wasi` zawiera je gotowe dla `wasm32-wasip3`. Nic się nie kompiluje; w `PATH` musi być wasmtime 47 lub nowszy:',
    "Each tool installs as `<tool>-wasi`, so it never shadows a native one. It sees only the current folder, so paths must be inside it. The data a package needs (such as GDAL's and PROJ's data and OpenSSL's CA bundle) and network access come set up. To run a tool without installing it: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.":
        'Każde narzędzie instaluje się jako `<tool>-wasi`, więc nigdy nie przesłania natywnego. Widzi tylko bieżący folder, więc ścieżki muszą być w jego obrębie. Dane potrzebne pakietowi (takie jak dane bibliotek GDAL i PROJ oraz pakiet certyfikatów CA biblioteki OpenSSL) i dostęp do sieci są już skonfigurowane. Aby uruchomić narzędzie bez instalowania: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.',
    Library: 'Biblioteka',
    Commands: 'Polecenia',
    "A package's npm `license` field covers everything linked into it, and the package ships the license texts, an SBOM and a provenance record of its build.":
        'Pole npm `license` pakietu obejmuje wszystko, co jest w nim zlinkowane, a pakiet zawiera teksty licencji, SBOM i zapis pochodzenia (provenance) swojego budowania.',
    'Your own command on npm': 'Własne polecenie w rejestrze npm',
    "A `main()` of your own becomes an npm command as the libraries' tools do: name it in the config's `bin` map and give the package an output of its own.":
        'Własna funkcja `main()` staje się poleceniem npm tak jak narzędzia bibliotek: wpisz ją w mapie `bin` konfiguracji i daj pakietowi własny folder wyjściowy.',
    'Install crossbind as a dependency, beside the libraries the config imports, since the command runs with them. `crossbind build -p wasi -e wasi -b release` then also writes `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` with its `crossbind-bin.json`, and `bin/wordfreq-wasi.mjs`, which runs the command through `crossbind/wasi-run` as the `-standalone-wasi` packages do: it mounts the working folder and the data of the libraries the config depends on. Whoever installs the package needs wasmtime 47 or newer on `PATH`:':
        'Zainstaluj crossbind jako zależność, obok bibliotek importowanych przez konfigurację, bo polecenie działa razem z nimi. `crossbind build -p wasi -e wasi -b release` zapisuje wtedy także `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` z jego `crossbind-bin.json` oraz `bin/wordfreq-wasi.mjs`, który uruchamia polecenie przez `crossbind/wasi-run` tak jak pakiety `-standalone-wasi`: montuje folder roboczy i dane bibliotek, od których zależy konfiguracja. Każdy, kto instaluje pakiet, potrzebuje wasmtime 47 lub nowszego w `PATH`:',
    "The map names one command, of `kind: 'binary'`, and it becomes `<tool>-wasi`.":
        "Mapa wskazuje jedno polecenie typu `kind: 'binary'`, które staje się `<tool>-wasi`.",
    "Beside the command the build writes the `sbom.cdx.json` and `THIRD-PARTY-LICENSES.md` of what it links, the libraries and the wasi-sdk runtime. Your `LICENSE` and `package.json`'s `license` stay yours.":
        'Obok polecenia budowanie zapisuje `sbom.cdx.json` i `THIRD-PARTY-LICENSES.md` tego, co linkuje, czyli bibliotek i warstwy uruchomieniowej wasi-sdk. Twój plik `LICENSE` i pole `license` w `package.json` pozostają Twoje.',
    "The build stops, naming the line to add, when `paths.output` is the build folder or when `package.json`'s `bin` lacks the command; it never edits `package.json`.":
        'Budowanie zatrzymuje się i podaje wiersz do dodania, gdy `paths.output` to folder budowania albo gdy w polu `bin` pliku `package.json` brakuje polecenia; nigdy nie edytuje `package.json`.',
    "`files` names `dist/prebuilt/*/bin/*`: the folder's own pattern, `dist/prebuilt/*/bin/`, packs none of its files.":
        '`files` wskazuje `dist/prebuilt/*/bin/*`: wzorzec samego folderu, `dist/prebuilt/*/bin/`, nie pakuje żadnego z jego plików.',
    'Prebuilt archives in your own build': 'Gotowe archiwa we własnej kompilacji',
    'Each desktop package, `@crossbind/extension-<name>-<platform>` for `darwin`, `linux`, `linuxmusl` and `win32`, ships one install tree per architecture that a C or C++ build of your own can link:':
        'Każdy pakiet desktopowy, `@crossbind/extension-<name>-<platform>` dla `darwin`, `linux`, `linuxmusl` i `win32`, zawiera po jednym drzewie instalacji na architekturę, które może zlinkować Twoje własne budowanie C lub C++:',
    'Built with': 'Łańcuch narzędzi',
    'Runs on': 'Wymagania',
    'clang 19 and a static libc++ 19, against Debian 10 packages':
        'clang 19 i statyczna biblioteka libc++ 19, z pakietami systemu Debian 10',
    'glibc 2.28 or later': 'glibc w wersji 2.28 lub nowszej',
    'clang 19 and a static libc++ 19, against Alpine packages':
        'clang 19 i statyczna biblioteka libc++ 19, z pakietami systemu Alpine',
    'musl 1.2.5 or later': 'musl w wersji 1.2.5 lub nowszej',
    "Xcode's clang and the system libc++": 'clang ze środowiska Xcode i systemowa biblioteka libc++',
    'macOS 11 or later': 'macOS w wersji 11 lub nowszej',
    'llvm-mingw': 'llvm-mingw',
    'Windows 10 or later, through the Universal C Runtime':
        'Windows w wersji 10 lub nowszej, przez Universal C Runtime',
    "**pkg-config and CMake.** The pkg-config files work wherever the tree lands, but a package names its dependencies by library name only (`-lproj`), so put every dependency's `lib/pkgconfig` on `PKG_CONFIG_PATH` too. Where upstream installs CMake configs, point `CMAKE_PREFIX_PATH` at the tree.":
        '**pkg-config i CMake.** Pliki pkg-config działają wszędzie tam, gdzie trafi drzewo, ale pakiet nazywa swoje zależności tylko nazwą biblioteki (`-lproj`), więc dodaj też do `PKG_CONFIG_PATH` katalog `lib/pkgconfig` każdej zależności. Tam, gdzie projekt źródłowy instaluje konfiguracje CMake, wskaż drzewo w `CMAKE_PREFIX_PATH`.',
    '**C++ means libc++.** A package with C++ code, or one that links such a package, needs clang with `-stdlib=libc++`, and libc++ 19 or later on Linux: GEOS, PROJ and Lerc, and what links them, such as libtiff, libgeotiff, SpatiaLite and GDAL. C packages such as zlib, zstd, SQLite and Expat link with any compiler.':
        '**C++ oznacza libc++.** Pakiet z kodem C++ albo pakiet, który taki pakiet linkuje, wymaga kompilatora clang z `-stdlib=libc++`, a w systemie Linux biblioteki libc++ 19 lub nowszej: GEOS, PROJ i Lerc oraz to, co je linkuje, na przykład libtiff, libgeotiff, SpatiaLite i GDAL. Pakiety C, takie jak zlib, zstd, SQLite i Expat, linkują się z dowolnym kompilatorem.',
    '**Data has to be pointed at.** Set `GDAL_DATA` and `PROJ_DATA` to the `share/gdal` and `share/proj` directories of their packages; the path compiled into the archives belongs to the machine that built them.':
        '**Lokalizację danych trzeba wskazać.** Ustaw `GDAL_DATA` i `PROJ_DATA` na katalogi `share/gdal` i `share/proj` ich pakietów; ścieżka wkompilowana w archiwa należy do maszyny, która je zbudowała.',
    '[examples/native-executable]({repo}/tree/main/examples/native-executable) is a complete program, a `main()` with a library linked in for every desktop platform, and `{create} -- my-tool Native Executable` scaffolds it.':
        '[examples/native-executable]({repo}/tree/main/examples/native-executable) to kompletny program, funkcja `main()` z biblioteką zlinkowaną dla każdej platformy desktopowej, a `{create} -- my-tool Native Executable` tworzy jego szkielet.',
    '[{name}]({href})': '[{name}]({href})',
    '{count} commands': 'Polecenia: {count}',
    'Native executables': 'Programy natywne',
    Package: 'Pakiet',
    Platform: 'Platforma',
};
