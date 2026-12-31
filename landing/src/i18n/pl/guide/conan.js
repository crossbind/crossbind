// The guide's "ConanCenter" page (src/guide/pages/conan.js) in Polish, keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        'Importuj bibliotekę C lub C++ z rejestru ConanCenter przez schemat conan:, budowaną ze źródeł przez crossbind.',
    "Declare a ConanCenter package in `conan({ … })` in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a prebuilt library's.":
        'Zadeklaruj pakiet ConanCenter w `conan({ … })` w pliku `crossbind.config.js` i importuj jego pliki nagłówkowe z prefiksem `conan:`. crossbind buduje pakiet ze źródeł, linkuje go statycznie i udostępnia plik nagłówkowy tak jak plik gotowej biblioteki.',
    'What you need': 'Czego potrzebujesz',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        'Z domyślnym runnerem Docker budowanie dla przeglądarki oraz systemów Android, Linux i Windows nie wymaga niczego zainstalowanego: obrazy zawierają narzędzie Conan. Pakiety dla systemów iOS i macOS są budowane na komputerze Mac przy użyciu środowiska Xcode z każdym runnerem, więc wymagają w `PATH` narzędzi Conan 2.19 lub nowszego i CMake. Pierwsze budowanie pakietu wymaga dostępu do sieci.',
    'Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        'Z `RUNNER=local` budowanie dla przeglądarki wymaga w `PATH` narzędzi Conan 2.19 lub nowszego, Emscripten i CMake; pakietów dla systemów Android, Linux i Windows nie da się tam zbudować.',
    'Declare the package': 'Deklarowanie pakietu',
    "`crossbind add @crossbind/extension-conan` installs conan and lists it; its call holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        '`crossbind add @crossbind/extension-conan` instaluje conan i wpisuje go na listę; jego wywołanie zawiera to, co importuje `conan:`. Kluczem jest nazwa pakietu Conan; wartością jest wersja, zakres wersji Conan albo `{ version, options }` z opcjami przepisu jako ciągami znaków, liczbami lub wartościami logicznymi.',
    '`shared` cannot be set: every package links statically.':
        'Nie można ustawić `shared`: każdy pakiet jest linkowany statycznie.',
    'Import a header': 'Importowanie pliku nagłówkowego',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `conan({ … })` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too. A library your project lists may declare packages to conan as well: each builds once, as your project declares it, or else at the highest version where the options agree.":
        '`conan:<package>/<header>` wskazuje plik nagłówkowy w katalogu include pakietu, łącznie z podkatalogami: `conan:libxml2/libxml/parser.h`. Import pakietu, którego `conan({ … })` nie deklaruje, kończy budowanie błędem. Pakiet wymagany przez inny (zlib pod libpng) jest budowany i linkowany tak czy inaczej; zadeklaruj go, aby też go importować. Biblioteka, którą projekt ma na liście, też może deklarować pakiety dla conan: każdy jest budowany raz, tak jak deklaruje go projekt, a w przeciwnym razie w najwyższej wersji, przy której opcje są zgodne.',
    'The header binds like any [library header](/guide/cpp/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -o node` writes ([Node.js](/guide/node/)).':
        'Plik nagłówkowy jest udostępniany jak każdy [plik nagłówkowy biblioteki](/guide/cpp/#imports). Bez bundlera Node.js rozwiązuje importy `conan:` przez hooki zapisywane przez `crossbind build -o node` ([Node.js](/guide/node/)).',
    'Through your own header': 'Przez własny plik nagłówkowy',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        'Pliki nagłówkowe każdego pakietu są w Twojej natywnej ścieżce include, więc może z nich korzystać Twój własny plik nagłówkowy. W ten sposób sięgniesz też do tego, czego nie da się udostępnić bezpośrednio, na przykład szablonów i bibliotek składających się tylko z plików nagłówkowych:',
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        'Wyjątek rzucony wewnątrz pakietu, taki jak `fmt::format_error` biblioteki libfmt, trafia do Twojego `catch`. Twoje źródła kompilują się z definicjami, które przepis deklaruje dla swoich użytkowników, takimi jak `CURL_STATICLIB` biblioteki libcurl w systemie Windows.',
    'React Native and Node.js': 'React Native i Node.js',
    "The same imports work in a React Native app on Android and iOS. Android packages build for API level 31: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator, and the `react-native-crossbind` pod links their archives; Metro reads Android's headers for arm64-v8a, so those packages build even for an app that builds x86_64 alone. The native build installs the packages before Metro bundles the bridges, and a Metro server started before that first build picks them up once they are staged.":
        'Te same importy działają w aplikacji React Native w systemach Android i iOS. Pakiety dla systemu Android są budowane dla poziomu API 31: w aplikacji z niższym `minSdkVersion` pakiet, który wywołuje nowszą funkcję libc, nie zlinkuje się. Pakiety dla systemu iOS są budowane dla wersji 15.1, na urządzenie i symulator, a pod `react-native-crossbind` linkuje ich archiwa; Metro czyta pliki nagłówkowe systemu Android dla arm64-v8a, więc te pakiety są budowane nawet dla aplikacji, która buduje tylko x86_64. Natywne budowanie instaluje pakiety, zanim Metro umieści mosty w bundlu, a serwer Metro uruchomiony przed tym pierwszym budowaniem wykrywa je, gdy tylko trafią do folderu pośredniego.',
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        '[Addon Node.js](/guide/node/#addon) dla systemów macOS, Linux lub Windows linkuje pakiety dla swojego celu, z bibliotekami systemowymi, których wymagają ich przepisy. Ich symbole pozostają wewnątrz addonu, więc nigdy nie kolidują z bibliotekami zlib i OpenSSL eksportowanymi przez Node.js.',
    'What a build does': 'Co robi budowanie',
    "Packages install as a build starts: Vite's and Rollup's `buildStart`, Webpack's and Rspack's `beforeRun` and `watchRun`, `crossbind build`, and a React Native app's Gradle or Xcode build each run `conan install` for every release target they need, with a profile crossbind writes from its own toolchain:":
        'Pakiety instalują się na początku budowania: `buildStart` narzędzi Vite i Rollup, `beforeRun` i `watchRun` narzędzi Webpack i Rspack, `crossbind build` oraz budowanie Gradle lub Xcode aplikacji React Native uruchamiają `conan install` dla każdego potrzebnego celu release, z profilem, który crossbind zapisuje na podstawie własnego łańcucha narzędzi:',
    Target: 'Cel',
    Built: 'Budowane',
    With: 'Za pomocą',
    wasm: 'wasm',
    'in the web image': 'w obrazie web',
    "the image's `emcc`, `-fwasm-exceptions -msimd128`, `-pthread` on `mt`, `-sMEMORY64=1` on wasm64":
        '`emcc` z obrazu, `-fwasm-exceptions -msimd128`, `-pthread` dla `mt`, `-sMEMORY64=1` dla wasm64',
    Android: 'Android',
    'in the android image': 'w obrazie android',
    "its NDK through the NDK's own CMake toolchain, API level 31 and `c++_static`":
        'jego NDK przez własny łańcuch narzędzi CMake z NDK, poziom API 31 i `c++_static`',
    iOS: 'iOS',
    'on your Mac': 'na Twoim komputerze Mac',
    'the clang and archive tools of `/Applications/Xcode.app`, arm64, iOS 15.1 and `libc++`':
        'clang i narzędzia do archiwów z `/Applications/Xcode.app`, arm64, iOS 15.1 i `libc++`',
    'Linux addons': 'Addony dla systemu Linux',
    'in the linux image': 'w obrazie linux',
    'clang against the glibc 2.28 or musl sysroot, with `libc++`, `-fPIC` and `-pthread`':
        'clang z sysrootem glibc 2.28 lub musl, z `libc++`, `-fPIC` i `-pthread`',
    'macOS addons': 'Addony dla systemu macOS',
    'the clang `xcode-select` picks, for macOS 11.0, with `libc++` and `-pthread`':
        'clang wybrany przez `xcode-select`, dla systemu macOS 11.0, z `libc++` i `-pthread`',
    'Windows addons': 'Addony dla systemu Windows',
    'in the windows image': 'w obrazie windows',
    'llvm-mingw clang, with `libc++` and `-pthread`': 'clang z llvm-mingw, z `libc++` i `-pthread`',
    "Each matches the archives of crossbind's own libraries, and every package links in statically. On a Mac, Conan finds Xcode's `ar`, `nm`, `ranlib` and `strip` ahead of any on your `PATH`, such as Homebrew's binutils, whose archives Apple's linker cannot read, and CMake and pkg-config leave out what Homebrew and MacPorts installed.":
        'Każdy z nich pasuje do archiwów własnych bibliotek crossbind, a każdy pakiet jest linkowany statycznie. Na komputerze Mac Conan znajduje `ar`, `nm`, `ranlib` i `strip` ze środowiska Xcode przed tymi ze zmiennej `PATH`, na przykład z pakietu binutils z menedżera Homebrew, którego archiwów linker Apple nie potrafi odczytać, a CMake i pkg-config pomijają to, co zainstalowały Homebrew i MacPorts.',
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source, slower in the android image, which runs emulated on Apple silicon. crossbind copies each package to `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, the layout of a prebuilt library, and links it like one. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=local`). A target installs again only when the packages declared to conan, the toolchain or `conan.lock` change. A debug build links the release archives. Where the headers of a package change with `NDEBUG`, as those of joltphysics do, that build compiles your code with `NDEBUG` too and says so. `assert()` is off then: a file that needs it puts `#undef NDEBUG` and `#include <cassert>` after the headers of the package.':
        'ConanCenter nie publikuje plików binarnych dla tych łańcuchów narzędzi, więc pierwsze budowanie pakietu kompiluje go ze źródeł, wolniej w obrazie android, który na komputerach Mac z czipem Apple działa w emulacji. crossbind kopiuje każdy pakiet do `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, czyli w układzie gotowej biblioteki, i linkuje go tak jak ją. Zbudowane pakiety zostają w folderze `~/.crossbind/cache/conan/store`, wspólnym dla wszystkich projektów (`~/.crossbind/cache/conan-local/store` dla iOS, macOS i `RUNNER=local`). Cel instaluje się ponownie tylko wtedy, gdy zmienią się pakiety zadeklarowane dla conan, łańcuch narzędzi lub `conan.lock`. Kompilacja debug linkuje archiwa release. Gdy nagłówki pakietu zmieniają się zależnie od `NDEBUG`, jak w joltphysics, ta kompilacja kompiluje z `NDEBUG` także Twój kod i o tym informuje. `assert()` jest wtedy wyłączone: plik, który go potrzebuje, umieszcza `#undef NDEBUG` i `#include <cassert>` po nagłówkach pakietu.',
    "Each install writes Conan's whole log to `.crossbind/conan/logs/<target>.log`; a failed one also prints its end.":
        'Każda instalacja zapisuje cały log narzędzia Conan w `.crossbind/conan/logs/<target>.log`; nieudana wypisuje też jego koniec.',
    'What a recipe can reach': 'Do czego może sięgnąć przepis',
    "A recipe is Python that runs the package's own build system, so crossbind fences it in as far as the runner allows:":
        'Przepis to kod Python, który uruchamia własny system budowania pakietu, więc crossbind ogranicza go na tyle, na ile pozwala runner:',
    'Each `conan install` gets a work directory and a Conan home of its own, deleted when it ends: plugins, hooks, remotes or settings a recipe writes never reach the next install.':
        'Każde `conan install` dostaje własny katalog roboczy i własny katalog domowy Conan, usuwane po zakończeniu: żadne wtyczki, hooki, repozytoria zdalne ani ustawienia zapisane przez przepis nie trafiają do następnej instalacji.',
    'In the default Docker runner the container sees the package store and that work directory, not your project, and every path it reports back is checked before anything is copied. A [remote runner](/guide/remote-builds/) sends back only the built packages.':
        'W domyślnym runnerze Docker kontener widzi magazyn pakietów i ten katalog roboczy, a nie Twój projekt, a każda zgłaszana przez niego ścieżka jest sprawdzana przed skopiowaniem czegokolwiek. [Zdalny runner](/guide/remote-builds/) odsyła tylko zbudowane pakiety.',
    'The store is shared and writable, so a recipe built for one project can change what another later takes from it. Delete `~/.crossbind/cache/conan/store` to build every package again.':
        'Magazyn jest wspólny i zapisywalny, więc przepis zbudowany dla jednego projektu może zmienić to, co inny projekt później z niego pobierze. Usuń `~/.crossbind/cache/conan/store`, aby zbudować wszystkie pakiety od nowa.',
    'Under `RUNNER=local`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        'Z `RUNNER=local`, a dla systemów iOS i macOS z każdym runnerem, przepisy działają na Twojej maszynie z Twoimi uprawnieniami.',
    'The lockfile': 'Plik blokady wersji',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        'Pierwsza instalacja zapisuje `conan.lock` obok `crossbind.config.js`. Przypina on wersję i rewizję przepisu każdego pakietu: zatwierdź go w repozytorium. Kolejne instalacje się do niego stosują; usuń go, aby ponownie rozwiązać wszystkie wersje.',
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        'Każdy import `conan:` jest typowany przez deklarację w `.crossbind/conan/types/`, którą obejmuje `@crossbind/typescript-config`; tsconfig z własnym `include` musi zawierać `.crossbind/conan/types/**/*.d.ts`. Typy wymieniają każdą funkcję pliku nagłówkowego, ale wkompilowane są tylko te, które importujesz.',
    Licenses: 'Licencje',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/reference/cli/licenses/)).':
        '`crossbind licenses` wymienia każdy pakiet Conan użyty w kompilacji z jego licencją, źródłem i tekstami licencji. Czyta to, co zainstalowało ostatnie budowanie, więc w świeżo pobranym repozytorium najpierw zbuduj projekt ([CLI](/reference/cli/licenses/)).',
    Limits: 'Ograniczenia',
    'No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Bez WASI: Conan nie ma celu WASI, więc `crossbind build -p wasi` zatrzymuje się, dopóki conan jest na liście.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        'Przepis, który nie buduje się dla kompilatora Emscripten, NDK, systemów iOS i macOS, sysrootu systemu Linux ani llvm-mingw, kończy się błędem narzędzia Conan; jego opcje często pozwalają wyłączyć problematyczną część.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        'Kompilacje dla przeglądarki i React Native linkują tylko własne archiwa pakietu: biblioteki systemowe i frameworki Apple, których wymaga jego przepis, nie są dodawane.',
    "A header binds as far as a prebuilt library's does: C APIs bind, variadic functions when imported by name, templates do not.":
        'Plik nagłówkowy jest udostępniany w takim samym zakresie jak plik nagłówkowy gotowej biblioteki: API języka C są udostępniane, funkcje ze zmienną liczbą argumentów, gdy są importowane po nazwie, a szablony nie.',
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        'Pakiety pochodzą tylko z rejestru ConanCenter; inne repozytorium zdalne ani logowanie do niego nie są obsługiwane.',
};
