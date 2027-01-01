// The reference's "conan()" page (src/reference/pages/extension-options/conan.js) in Polish, keyed by its English.
export default {
    'conan()': 'conan()',
    'The options of conan(), what a recipe can reach, conan.lock, types, licenses and limits.':
        'Opcje conan(), do czego może sięgać przepis, conan.lock, typy, licencje i ograniczenia.',
    '`conan()` gives a project the C and C++ packages of ConanCenter. This page lists what it needs, what a recipe can reach, its lock file, the types it binds, the licenses it reports and its limits.':
        '`conan()` daje projektowi pakiety C i C++ z ConanCenter. Ta strona opisuje, czego wymaga, do czego może sięgać przepis, jego plik blokady wersji, typy, które udostępnia, licencje, które zgłasza, oraz jego ograniczenia.',
    Options: 'Opcje',
    '`conan({ … })` takes the packages `conan:` imports, each by its Conan package name:':
        '`conan({ … })` przyjmuje pakiety importowane przez `conan:`, każdy pod jego nazwą pakietu Conan:',
    'A value is a version, a Conan version range, or `{ version, options, cmake }`. `options` holds options the recipe defines. `cmake` holds CMake variables for what the recipe has no option for, as in `cmake: { HDF5_ENABLE_THREADS: false }`.':
        'Wartość to wersja, zakres wersji Conan lub `{ version, options, cmake }`. `options` zawiera opcje zdefiniowane przez przepis. `cmake` zawiera zmienne CMake dla tego, na co przepis nie ma opcji, na przykład `cmake: { HDF5_ENABLE_THREADS: false }`.',
    "Where the project links the zlib port, as `gdal()` and `tiff()` do, packages that require zlib are built against it, at the port's version.":
        'Gdy projekt linkuje port biblioteki zlib, jak robią to `gdal()` i `tiff()`, pakiety wymagające zlib są budowane z tym portem i w jego wersji.',
    "A library or an extension the project uses may declare packages of its own the same way, as gdal's `jpeg2000` feature declares openjpeg. Each package is installed once: the project's own declaration wins, else the highest version where their options agree, which a line says; options that differ stop the build until the project declares the package.":
        'Biblioteka lub rozszerzenie używane przez projekt może w ten sam sposób deklarować własne pakiety, tak jak flaga funkcji `jpeg2000` biblioteki gdal deklaruje openjpeg. Każdy pakiet jest instalowany raz: wygrywa deklaracja samego projektu, a w przeciwnym razie najwyższa wersja, gdy ich opcje są zgodne, o czym informuje jeden wiersz; różne opcje zatrzymują budowanie, dopóki projekt nie zadeklaruje pakietu.',
    'An option the recipe does not have stops the build after `conan install`. A default option the recipe drops for a target, as zlib drops `fPIC` on Windows, is skipped there.':
        'Opcja, której przepis nie ma, zatrzymuje budowanie po `conan install`. Domyślna opcja, którą przepis pomija dla danego celu, tak jak zlib pomija `fPIC` w systemie Windows, jest tam pomijana.',
    "`conan:<package>/<header>` names a header under the package's include directory, subdirectories included: `conan:libxml2/libxml/parser.h`.":
        '`conan:<package>/<header>` wskazuje plik nagłówkowy w katalogu include pakietu, łącznie z podkatalogami: `conan:libxml2/libxml/parser.h`.',
    'Importing a package that `conan({ … })` does not declare fails the build. A package that another one requires, as zlib under libpng, is built and linked either way, and importable once it is declared.':
        'Import pakietu, którego `conan({ … })` nie deklaruje, kończy budowanie błędem. Pakiet wymagany przez inny, na przykład zlib pod libpng, jest budowany i linkowany tak czy inaczej, a można go importować, gdy zostanie zadeklarowany.',
    'A `conan:` import in a project that does not list conan stops the build, naming `crossbind add @crossbind/extension-conan`.':
        'Import `conan:` w projekcie, który nie wymienia conan, zatrzymuje budowanie i wskazuje `crossbind add @crossbind/extension-conan`.',
    '`shared` is not an option you can set: every package links statically into the module.':
        '`shared` nie jest opcją, którą możesz ustawić: każdy pakiet jest linkowany statycznie do modułu.',
    Requirement: 'Wymagania',
    'With the default Docker runner, web, Android, Linux addon and Windows addon builds need nothing installed: the toolchain images carry Conan (2.33, from image family 1.0.11). iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH` (`brew install conan`, or `pipx install conan`); a Conan release older than your Xcode still takes its clang. `crossbind doctor` says whether the `conan` on the `PATH` does. The first build of a package needs the network, for ConanCenter and the sources its recipe downloads.':
        'Z domyślnym runnerem Docker budowanie dla przeglądarki, systemu Android oraz addonów dla systemów Linux i Windows nie wymaga niczego zainstalowanego: obrazy łańcuchów narzędzi zawierają narzędzie Conan (2.33, od rodziny obrazów 1.0.11). Pakiety dla systemów iOS i macOS są budowane na Twoim komputerze Mac przy użyciu środowiska Xcode z każdym runnerem, więc wymagają w `PATH` narzędzi Conan 2.19 lub nowszego i CMake (`brew install conan` albo `pipx install conan`); wydanie Conan starsze niż Twoje środowisko Xcode nadal przyjmuje jego clang. `crossbind doctor` informuje, czy `conan` w `PATH` to spełnia. Pierwsze budowanie pakietu wymaga dostępu do sieci, do ConanCenter i do źródeł pobieranych przez jego przepis.',
    "Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`. Android, Linux and Windows packages are refused there: they need the images' NDK, sysroots and llvm-mingw.":
        'Z `RUNNER=local` budowanie dla przeglądarki wymaga w `PATH` narzędzi Conan 2.19 lub nowszego, Emscripten i CMake. Pakiety dla systemów Android, Linux i Windows są tam odrzucane: wymagają NDK, sysrootów i llvm-mingw z obrazów.',
    'What a recipe can reach': 'Do czego może sięgnąć przepis',
    "A recipe is Python, and it runs the package's own build system. crossbind keeps that away from everything else:":
        'Przepis to kod Python, który uruchamia własny system budowania pakietu. crossbind odgradza go od wszystkiego innego:',
    "Every `conan install` gets a work directory and a Conan home of its own, both deleted when it ends. Plugins, hooks, remotes or settings a recipe writes there never reach the next install, and no remote login carries over: packages come from ConanCenter, Conan's default remote.":
        'Każde `conan install` dostaje własny katalog roboczy i własny katalog domowy Conan, oba usuwane po jego zakończeniu. Wtyczki, hooki, repozytoria zdalne ani ustawienia zapisane tam przez przepis nigdy nie trafiają do następnej instalacji i nie jest przenoszone żadne logowanie do repozytorium zdalnego: pakiety pochodzą z ConanCenter, domyślnego repozytorium zdalnego Conan.',
    "With the default `RUNNER=docker`, the container sees the package store and that work directory, not your project. What it reports back is checked before anything is copied: names and library names must be plain names, and every path, links followed, must stay inside the package's own folder in the store.":
        'Przy domyślnym `RUNNER=docker` kontener widzi magazyn pakietów i ten katalog roboczy, a nie Twój projekt. To, co zgłasza, jest sprawdzane, zanim cokolwiek zostanie skopiowane: nazwy i nazwy bibliotek muszą być zwykłymi nazwami, a każda ścieżka, po rozwinięciu dowiązań, musi pozostać w folderze pakietu w magazynie.',
    'A define a recipe declares for the code that uses it reaches your compile as one argument, and only as a plain name with a plain value (letters, digits and `_`, and `. + - / , :` in the value); any other is left out, with a notice.':
        'Definicja makra, którą przepis deklaruje dla kodu, który go używa, trafia do Twojej kompilacji jako jeden argument i tylko jako zwykła nazwa ze zwykłą wartością (litery, cyfry i `_`, a w wartości także `. + - / , :`); każda inna jest pomijana z komunikatem.',
    "The store itself is shared and writable: a recipe built for one project can change what another project later takes from it, as a crate's build script can change cargo's registry cache. Delete `~/.crossbind/cache/conan/store` to build every package again.":
        "Sam magazyn jest wspólny i zapisywalny: przepis zbudowany dla jednego projektu może zmienić to, co inny projekt później z niego pobierze, tak jak skrypt budowania crate'a może zmienić pamięć podręczną rejestru cargo. Usuń `~/.crossbind/cache/conan/store`, aby zbudować wszystkie pakiety od nowa.",
    'With `CROSSBIND_RUNNER=docker-exec`, conan runs in the long-lived container the runner starts for the workspace.':
        'Z `CROSSBIND_RUNNER=docker-exec` Conan działa w długo działającym kontenerze, który runner uruchamia dla obszaru roboczego.',
    "With `RUNNER=remote`, conan runs on the runner of the package's image: the work directory travels, sources and build folders stay on the runner, and the built packages come back into the local store ([Remote builds](/guide/remote-builds/)).":
        'Z `RUNNER=remote` conan działa na runnerze obrazu pakietu: katalog roboczy jest przesyłany, foldery źródeł i budowania pozostają na runnerze, a zbudowane pakiety wracają do lokalnego magazynu ([Zdalne budowanie](/guide/remote-builds/)).',
    'With `RUNNER=local`, and for iOS and macOS whatever the runner, recipes run on your machine with your permissions, like any other host build.':
        'Z `RUNNER=local`, a dla systemów iOS i macOS niezależnie od runnera, przepisy działają na Twojej maszynie z Twoimi uprawnieniami, tak jak każde inne budowanie na hoście.',
    'conan.lock': 'conan.lock',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it and add requirements it does not list yet; delete it to resolve every version again.':
        'Pierwsza instalacja zapisuje `conan.lock` obok `crossbind.config.js`. Przypina on wersję i rewizję przepisu każdego pakietu: zatwierdź go w repozytorium. Kolejne instalacje się do niego stosują i dodają wymagania, których jeszcze nie zawiera; usuń go, aby ponownie rozwiązać wszystkie wersje.',
    Types: 'Typy',
    "Each `conan:` import is typed by an ambient module, `declare module 'conan:zlib/zlib.h'`, under `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes (see [TypeScript](/reference/js/typescript/)).":
        "Każdy import `conan:` jest typowany przez deklarację modułu ambient, `declare module 'conan:zlib/zlib.h'`, w folderze `.crossbind/conan/types/`, który obejmuje `@crossbind/typescript-config` (zobacz [TypeScript](/reference/js/typescript/)).",
    "The declarations list every bindable function of the header, even before the app imports it; only the imported ones are compiled in. A package's `ignoredDeclarations` still apply.":
        'Deklaracje wymieniają każdą funkcję pliku nagłówkowego, którą można udostępnić, jeszcze zanim aplikacja ją zaimportuje; wkompilowywane są tylko zaimportowane. `ignoredDeclarations` pakietu nadal obowiązują.',
    Licenses: 'Licencje',
    "`crossbind licenses` lists every Conan package of the build with the license its recipe declares (a recipe's list as all of them, joined with `AND`), the source URL and SHA-256 the recipe downloads, and the license texts the package ships. The SBOM names it `pkg:conan/<package>@<version>`. It reads what the last build installed, so on a fresh checkout build first; until then it stops with an error instead of leaving the packages out.":
        '`crossbind licenses` wymienia każdy pakiet Conan użyty w kompilacji z licencją zadeklarowaną przez jego przepis (lista z przepisu oznacza wszystkie licencje, połączone przez `AND`), adresem URL źródła i skrótem SHA-256 tego, co pobiera przepis, oraz tekstami licencji dostarczanymi z pakietem. SBOM nazywa go `pkg:conan/<package>@<version>`. Czyta to, co zainstalowało ostatnie budowanie, więc w świeżo pobranym repozytorium najpierw zbuduj projekt; do tego czasu zatrzymuje się z błędem, zamiast pomijać pakiety.',
    Limits: 'Ograniczenia',
    'No WASI builds: Conan has no WASI target at all, so `-p wasi` stops while conan is listed.':
        'Bez kompilacji WASI: Conan w ogóle nie ma celu WASI, więc `-p wasi` zatrzymuje się, dopóki conan jest na liście.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails the build with Conan's own error. The recipe's options can often switch the failing part off.":
        'Przepis, który nie buduje się dla kompilatora Emscripten, NDK, systemów iOS i macOS, sysrootu systemu Linux ani llvm-mingw, kończy budowanie własnym błędem narzędzia Conan. Opcje przepisu często pozwalają wyłączyć problematyczną część.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added, so a package that needs one there stops the build at its symbols.":
        'Kompilacje dla przeglądarki i React Native linkują tylko własne archiwa pakietu: biblioteki systemowe i frameworki Apple, których wymaga jego przepis, nie są dodawane, więc pakiet, który tam ich potrzebuje, zatrzymuje budowanie na swoich symbolach.',
    "A header binds as far as a prebuilt library's headers do ([C++ types](/reference/bindings/cpp/)): C APIs bind, and variadic functions such as `gzprintf` when imported by name; templates do not.":
        'Plik nagłówkowy jest udostępniany w takim samym zakresie jak pliki nagłówkowe gotowej biblioteki ([Typy C++](/reference/bindings/cpp/)): API języka C są udostępniane, funkcje ze zmienną liczbą argumentów, takie jak `gzprintf`, gdy są importowane po nazwie, a szablony nie.',
    'Packages come from ConanCenter only; another remote or a login to one is not supported.':
        'Pakiety pochodzą tylko z rejestru ConanCenter; inne repozytorium zdalne ani logowanie do niego nie są obsługiwane.',
};
