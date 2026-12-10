// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Polish, keyed by its English.
export default {
    '33': '33',
    'Override points': 'Punkty nadpisania',
    'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.':
        'Szesnaście miejsc, w których można zmienić budowanie, od najmniej do najbardziej inwazyjnego, oraz wartości domyślne, które zmieniają.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.':
        'crossbind wybiera wartość domyślną dla każdej flagi budowania, zmiennej środowiskowej, ścieżki i łańcucha narzędzi. Oto szesnaście miejsc, w których można ją zmienić, w pięciu warstwach od najmniej do najbardziej inwazyjnej; zacznij od najmniej inwazyjnego, które wystarczy.',
    'Layer 1: Target filter (narrow the build matrix)': 'Warstwa 1: filtr celów (zawężenie macierzy budowania)',
    '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}':
        '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
    'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.':
        'Ogranicz, które wbudowane cele są budowane. Nie zmienia to żadnej wartości domyślnej; pomija cele, których nie potrzebujesz.',
    "When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).":
        'Kiedy sięgnąć po to **najpierw**: aby szybciej dostarczać (nie buduj iOS dla wewnętrznego narzędzia Node.js) albo aby ograniczyć budowanie pakietu (pakiet tylko dla wasm nie ma powodu definiować wariantów ios/android).',
    'Layer 2: Per-target declarative overrides': 'Warstwa 2: deklaratywne nadpisania dla poszczególnych celów',
    '2. targetSpecs[].specs.cmake.compileOptions': '2. targetSpecs[].specs.cmake.compileOptions',
    "Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.":
        'Dodaj flagi kompilatora do źródeł, które crossbind kompiluje własnym plikiem CMakeLists (Twoje źródła natywne i wygenerowane bindingi), dla pasujących celów. Dodawane są też wpisy z zależności. Flagi konfiguracji CMake (`-D…`) dla biblioteki projektu źródłowego należą do `getBuildParams` jej przepisu (#11); tablica pod `specs.cmake` jest odrzucana.',
    '3. targetSpecs[].specs.binary.emccFlags': '3. targetSpecs[].specs.binary.emccFlags',
    'Append `-s` / `-O` flags to emcc command. Wasm only.': 'Dopisz flagi `-s` / `-O` do polecenia emcc. Tylko wasm.',
    '4. targetSpecs[].specs.env': '4. targetSpecs[].specs.env',
    'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.':
        'Zmienne środowiskowe działającego modułu. Wartość może być czystą funkcją `(state, target)`, którą crossbind wywołuje wszędzie, gdzie odczytuje środowisko ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), a `_CROSSBIND_DATA_PATH_` w wartości staje się folderem danych w czasie działania. `crossbind.config.js` nie ma `env` najwyższego poziomu.',
    '5. targetSpecs[].specs.data': '5. targetSpecs[].specs.data',
    'Bundle data files into the `.data` preload.': 'Dołącz pliki danych do wstępnie wczytywanego pliku `.data`.',
    '6. targetSpecs[].specs.ignoreLibName': '6. targetSpecs[].specs.ignoreLibName',
    'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.':
        'Usuń określone nazwy `.a` z wiersza linkowania. Używaj, gdy biblioteka projektu źródłowego koliduje z inną zależnością przechodnią.',
    'Layer 3: crossbind.config.js global': 'Warstwa 3: globalne ustawienia crossbind.config.js',
    '7. functions.isEnabled: (target) => boolean': '7. functions.isEnabled: (target) => boolean',
    'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.':
        'Nadpisz domyślne sprawdzenie „czy ten cel da się zbudować?” (domyślnie: zwraca true, jeśli plik binarny wyniku celu już istnieje). Przydatne do pomijania ciężkich celów w podzbiorach CI.',
    '8. extensions: [...], without and overrides': '8. extensions: [...], without i overrides',
    "`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.":
        "`extensions` wymienia to, z czym projekt jest budowany: biblioteki, źródła pakietów, języki i rozszerzenia aplikacji, każde wywołane ze swoimi opcjami, na przykład `gdal({ features: ['jpeg2000'] })` ([Graf](/reference/extension-api/libraries/#the-graph)). Pakiety platform biblioteki są linkowane w kolejności podanej przez ich pliki `package.json` (kolejność topologiczna pnpm według ADR-0002), a biblioteka z grafu, której `target.runtime` to `'mt'`, automatycznie przełącza Cię na `mt`.",
    "`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.":
        "`without: ['lerc']` pomija bibliotekę lub rozszerzenie, które wniósłby graf, a `overrides: { proj: { getBuildParams } }` buduje bibliotekę ze źródeł z innymi flagami ([Dostosowywanie kompilacji](/guide/customizing-a-build/)). Oba są odczytywane tylko w budowanym projekcie.",
    '9. paths.cmake': '9. paths.cmake',
    "Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind's bundled CMakeLists works for almost every project.":
        'Wskaż własny `CMakeLists.txt` zamiast domyślnego dla projektu. Rzadko potrzebne: dołączony do crossbind CMakeLists działa w prawie każdym projekcie.',
    'Layer 4: crossbind.build.js hooks (package authors only)':
        'Warstwa 4: hooki crossbind.build.js (tylko dla autorów pakietów)',
    "These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.":
        'Są przeznaczone dla autorów rodzin bibliotek w `extensions/`, które opakowują bibliotekę projektu źródłowego. Aplikacje korzystające z pakietów nie piszą `crossbind.build.js`.',
    '10. getURL: (version) => string': '10. getURL: (version) => string',
    'Source acquisition: the CLI downloads the tarball at this URL and extracts it.':
        'Pozyskanie źródeł: CLI pobiera archiwum tar spod tego adresu URL i je rozpakowuje.',
    '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]':
        '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
    "Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.":
        "Zwraca flagi dopisywane do `cmake configure` (lub `configureProgram`, domyślnie `./configure`, przy `buildType: 'configure'`). Otrzymuje bieżący `target`, ścieżki zależności tego celu (`depPaths.<libName>.header`, `.lib`), rozszerzenie biblioteki (`'so'` w systemie Android, `'a'` gdzie indziej) i folder budowania celu.",
    '12. getExtraLibs: (target) => string[]': '12. getExtraLibs: (target) => string[]',
    'Returns extra libs to add to the link line beyond what `dependencies` already wires up.':
        'Zwraca dodatkowe biblioteki do dodania do wiersza linkowania poza tym, co już podłącza `dependencies`.',
    '13. env: ((target) => string[]) | string[]': '13. env: ((target) => string[]) | string[]',
    'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.':
        'Zmienne środowiskowe w czasie budowania (CFLAGS, CXXFLAGS, LDFLAGS jako literały tekstowe). Inne niż `targetSpecs[].specs.env` (#4), które działa w czasie wykonania.',
    '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>':
        '14. replaceList: [{regex, replacement, paths}] lub sourceReplaceList: (target, depPaths) => Array<...>',
    "Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.":
        'Popraw kod źródłowy projektu źródłowego za pomocą wyrażenia regularnego. Używaj, gdy biblioteka projektu źródłowego ma funkcje wewnętrzne procesora (intrinsics), surowe wskaźniki lub asembler specyficzny dla platformy, który nie kompiluje się dla Twojego celu.',
    'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.':
        'Prawdziwy przykład: gdal-wasm używa tego do warunkowego wyłączania funkcji wewnętrznych procesora; curl-wasm – do zamiany wywołań gniazd na `emscripten_fetch`.',
    "`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.":
        '`replaceList` poprawia rozpakowany kod źródłowy raz, dla każdego celu. `sourceReplaceList` działa dla każdego celu osobno w budowaniu `configure`, na kopii kodu źródłowego tego celu.',
    "An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).":
        "Poprawka z projektu źródłowego, której brakuje w przypiętym wydaniu, trafia zamiast tego do `patches`, jako plik różnic (unified diff) opublikowany przez projekt źródłowy: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. Jest nakładana przez `git apply` przed `replaceList`, a łatka, której nie da się nałożyć, zatrzymuje budowanie ([crossbind.build.js](/reference/config/crossbind-build/)).",
    '15. beforeRun: (cmakeDir) => Array<{program, parameters}>':
        '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
    'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).':
        'Uruchom polecenia powłoki przed konfiguracją cmake (np. `autoreconf -fi` dla projektów autotools).',
    "16. copyToSource / copyToDist: { 'src': ['dest', ...] }":
        "16. copyToSource / copyToDist: { 'src': ['dest', ...] }",
    "`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).":
        '`copyToSource` wstawia pliki do folderu budowania przed konfiguracją (wskazówka dla linkera w postaci empty.cpp biblioteki gdal). `copyToDist` dostarcza dodatkowe pliki obok artefaktów (cacert.pem biblioteki openssl).',
    'Layer 5: System (machine-wide)': 'Warstwa 5: system (cała maszyna)',
    '~/.crossbind/config.json: host-wide keys': '~/.crossbind/config.json: klucze dla całego hosta',
    'Required for iOS device builds (not the simulator).':
        'Wymagane do kompilacji na urządzenia iOS (nie dla symulatora).',
    "This machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.":
        'Klucz przesyłania tej maszyny, który podpisuje wydanie aplikacji Android i jej pakiet; ustawia go `crossbind app key upload` ([Klucz przesyłania](/guide/google-play/#upload-key)). Zmienna środowiskowa: `CROSSBIND_ANDROID_KEYSTORE`.',
    "The upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'Alias klucza przesyłania w `ANDROID_KEYSTORE`. Zmienna środowiskowa: `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.":
        'Plik `.p8` klucza API App Store Connect, z którym `crossbind app store --send` i `crossbind app release` łączą się z App Store Connect, przesyłania trafiają tam zamiast przez konto w środowisku Xcode, a Apple poświadcza aplikację dla systemu macOS ([Podpisywanie aplikacji dla systemu macOS](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` zachowuje jego pełną ścieżkę i odrzuca sam tekst klucza. Zmienna środowiskowa: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.":
        'Identyfikator klucza, który wynika z nazwy pliku, gdy jest to `AuthKey_<key id>.p8`. Zmienna środowiskowa: `CROSSBIND_APPLE_API_KEY_ID`.',
    "The key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.":
        'Identyfikator wystawcy klucza, który App Store Connect pokazuje nad swoimi kluczami. Zmienna środowiskowa: `CROSSBIND_APPLE_API_ISSUER`.',
    "Where toolchain steps run. `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `'LOCAL'` skips Docker and needs every toolchain installed. `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.":
        "Gdzie wykonywane są kroki łańcucha narzędzi. `'DOCKER_EXEC'` ponownie używa długo działającego kontenera, który tworzysz sam. crossbind nigdy go nie tworzy; gdy go brakuje lub jest nieprawidłowy, wypisuje dokładne polecenie `docker run`, nazwę i oba punkty montowania. `'LOCAL'` pomija narzędzie Docker i wymaga zainstalowania każdego łańcucha narzędzi. `'REMOTE'` wysyła kroki każdego obrazu do runnera tego obrazu, bez czekania na blokadę opisaną niżej, i zatrzymuje krok, którego obraz nie ma adresu ([Zdalne budowanie](/guide/remote-builds/)). Na komputerze Mac `@crossbind/bridge-tools` tworzy każdy most poza mostem dla systemu Android przy dowolnym runnerze, więc kompilacja dla systemu macOS lub iOS, którą kompiluje Xcode, działa tylko na komputerze Mac. Przy każdym z runnerów Docker równoczesne budowania kompilują po kolei, bo ich kontenery dzielą pamięć maszyny wirtualnej narzędzia Docker; czekające budowanie informuje o tym i wskazuje `~/.crossbind/docker-compile.lock`. Zmienna środowiskowa: `CROSSBIND_RUNNER`.",
    "Under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.":
        'Przy `RUNNER=REMOTE` adres runnera tego obrazu. Jego token pochodzi tylko z `CROSSBIND_TOKEN_<IMAGE>` w środowisku. Zmienna środowiskowa: `CROSSBIND_REMOTE_URL_<IMAGE>`.',
    'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.':
        'Przy `RUNNER=REMOTE` runner każdego obrazu bez własnego adresu; jego token pochodzi z `CROSSBIND_TOKEN`. Zmienna środowiskowa: `CROSSBIND_REMOTE_URL`.',
    'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.':
        'Prefiks rejestru, z którego pobierane są obrazy budowania, na przykład `registry.example.dev/crossbind`. crossbind dopisuje skrót wydania, więc budowania pozostają powtarzalne. Zmienna środowiskowa: `CROSSBIND_REGISTRY_MIRROR`.',
    'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.':
        'Obraz dla kompilacji wasm i wasi zamiast przypiętego. Odwołanie bez skrótu wydania traci gwarancję powtarzalności. Zmienna środowiskowa: `CROSSBIND_IMAGE_WEB`.',
    'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.':
        'To samo dla kompilacji android. Zmienna środowiskowa: `CROSSBIND_IMAGE_ANDROID`.',
    'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.':
        'To samo dla aplikacji Android, które są budowane i pakowane w obrazie android-app. Zmienna środowiskowa: `CROSSBIND_IMAGE_ANDROID_APP`.',
    "Environment only. An image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.":
        'Tylko w środowisku. Obraz z narzędzia Docker tej maszyny, który budowania tego obrazu montują jako obraz narzędzi Rust, aby go przetestować. Traci gwarancję powtarzalności. Montowanie obrazu wymaga Docker Engine 28 lub nowszego.',
    "These apply to every crossbind project on the machine. Use them sparingly: they don't travel with the project.":
        'Dotyczą każdego projektu crossbind na tej maszynie. Używaj ich oszczędnie: nie przenoszą się razem z projektem.',
    "`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.":
        "`~/.crossbind/` przechowuje resztę tego, co crossbind ma na maszynie: logowanie do usługi crossbind cloud (`credentials.json`), klucz przesyłania Android (`keys/`), klucz debugowania Android (`android/`) oraz, w systemie Windows, sekrety rozszerzeń (`secrets/`). To, co crossbind ponownie pobiera lub buduje (crate'y, pakiety Conan, Hermes, pamięci podręczne Gradle), znajduje się w `~/.crossbind/cache/`, które można usunąć zawsze, gdy nie działa żadne budowanie. Wcześniejsze wydania przechowywały ustawienia w `~/.crossbind.json`, a pamięci podręczne bezpośrednio w `~/.crossbind/`; pierwsze uruchomienie po aktualizacji z takiego wydania przenosi ustawienia do `~/.crossbind/config.json` i usuwa te pamięci podręczne, które budowania potem pobierają ponownie do `cache/`. Kontener `RUNNER=DOCKER_EXEC` montuje części `cache/`: utwórz go ponownie po aktualizacji i po usunięciu `cache/`.",
    '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.':
        '`CROSSBIND_SCCACHE=1`, ustawiane tylko w środowisku, przepuszcza każdą kompilację C, C++, Objective-C i Objective-C++ przez [sccache](https://github.com/mozilla/sccache), które jego własne zmienne `SCCACHE_*` kierują do pamięci podręcznej: domyślnie folderu albo S3 i R2 z `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` i kluczami `AWS_*`.',
    "A wasm build compiles without it: sccache can cache none of emscripten's compiles.":
        'Kompilacja wasm odbywa się bez niego: sccache nie może buforować żadnej kompilacji narzędzia Emscripten.',
    "crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.":
        'crossbind dopisuje platformę i architekturę celu do `SCCACHE_C_CUSTOM_CACHE_BUSTER`, który sccache włącza do skrótu każdego klucza, bo kompilatory obrazu windows biorą swój cel z własnych nazw.',
    "A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.":
        'Komputer Mac wymaga sccache w `PATH` (`brew install sccache`). Budowania w narzędziu Docker uruchamiają sccache z obrazu, od rodziny obrazów 1.0.21, i dostają ustawienia po nazwie, więc żaden klucz nie trafia do wiersza poleceń; `SCCACHE_DIR` jest montowany, a przy `DOCKER_EXEC` musi być wewnątrz projektu.',
    "`RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.":
        '`RUNNER=REMOTE` go odrzuca, bo runner potrzebowałby kluczy Twojej pamięci podręcznej.',
    'Defaults reference': 'Spis wartości domyślnych',
    'Emscripten flags (always-on, set by buildWasm.js)':
        'Flagi Emscripten (zawsze włączone, ustawiane przez buildWasm.js)',
    '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.':
        '🔒 zostaw, ✅ można bezpiecznie nadpisać, ⚠️ zmieniaj tylko z podanego powodu.',
    '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.':
        '🔒 **`-O3`**, release: maksymalna optymalizacja. Zostaw, chyba że debugujesz problem z generowaniem kodu.',
    '✅ **`-O0`**, debug: no optimization.': '✅ **`-O0`**, debug: bez optymalizacji.',
    '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.': '🔒 **`-msimd128`**, wasm: zestaw instrukcji SIMD128.',
    '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.':
        '🔒 **`-sMEMORY64=1`**, tylko wasm64: pamięć 64-bitowa, ustawiana przez `target.arch`, a nie przez flagę.',
    "✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten's 64KB. A size in the config wins (see `STACK_SIZE` below).":
        '✅ **`-sSTACK_SIZE=1MB`** (oraz `-sSTACK_OVERFLOW_CHECK=1` w debug), gdy linkowanie obejmuje kod Rust: stos dla kodu Rust; kompilacja C++ zachowuje 64KB narzędzia Emscripten. Rozmiar w konfiguracji ma pierwszeństwo (zobacz `STACK_SIZE` niżej).',
    '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).':
        '✅ **`-pthread`** i **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, tylko mt: pula wątków z najwyżej 2 workerami, 1 tam, gdzie `hardwareConcurrency` jest niedostępne. `PTHREAD_POOL_SIZE` można dostroić (zobacz niżej).',
    '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.':
        '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, tylko mt: przerwanie, gdy zażądano więcej wątków pthread, niż mieści pula; bez powiększania. Obniż do `1` (ostrzeżenie i powiększenie) lub `0` (ciche powiększenie) tylko wtedy, gdy Twój kod uruchamia wątki bez ograniczeń.',
    '🔒 **`-lembind`**, always: the embind binding library. Required.':
        '🔒 **`-lembind`**, zawsze: biblioteka bindingów embind. Wymagana.',
    '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.':
        '✅ **`-Wl,--whole-archive`**, tylko archiwum Bridge: utrzymuje przy życiu rejestracje embind (statyczne inicjalizatory). `export.wholeArchive: true` w aplikacji przywraca stary układ ze wszystkimi archiwami; biblioteka może zadeklarować to samo we własnej konfiguracji.',
    '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.':
        '🔒 **`-fwasm-exceptions`**, zawsze: wyjątki C++ przez Wasm EH. Wymagane, aby działało `throw`.',
    '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.': '🔒 **`-sWASM=1`**, zawsze: wynik wasm, a nie asm.js.',
    "🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind's bundling depends on.":
        '🔒 **`-sMODULARIZE=1`**, zawsze: opakowanie modułu ES, od którego zależy pakowanie w crossbind.',
    '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.':
        '🔒 **`-sDYNAMIC_EXECUTION=0`**, zawsze: bez `eval` i `new Function`. Wymagane przy ścisłej zasadzie Content Security Policy.',
    '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".':
        '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, zawsze: rozmiar tablicy funkcji. Zwiększ go przy „Cannot enlarge function table”.',
    '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.':
        '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, zawsze: sterta rośnie w czasie działania. Nie wyłączaj tego.',
    "🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind's fs adapters depend on.":
        '🔒 **`-sFORCE_FILESYSTEM=1`**, zawsze: zawsze dołącza system plików, od którego zależą adaptery fs crossbind.',
    '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.':
        '🔒 **`-sWASMFS`**, browser i node: nowy backend systemu plików, od którego zależy OPFS.',
    "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS's Node backend.":
        '🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` i `fdatasync` na pliku hosta kończą się powodzeniem zamiast wywołać pułapkę w backendzie Node WasmFS.',
    "🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind's bundling depends on.":
        '🔒 **`-sEXPORT_NAME=Module2`**, zawsze: przestrzeń nazw JavaScript, od której zależy pakowanie w crossbind.',
    'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.':
        'Emscripten 6.0.13 włącza integrację BigInt w WebAssembly dla każdego obsługiwanego silnika. crossbind polega więc na tej wartości domyślnej łańcucha narzędzi zamiast przekazywać przestarzałe ustawienie `WASM_BIGINT`; wartości `i64` nadal przechodzą przez granicę JavaScript jako `bigint`.',
    'Per-runtimeEnv flags': 'Flagi dla poszczególnych runtimeEnv',
    runtimeEnv: 'runtimeEnv',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    'CMake flags (set by getCmakeParameters.js)': 'Flagi CMake (ustawiane przez getCmakeParameters.js)',
    '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.': '🔒 **`-DPROJECT_NAME`**: `general.name`; wewnętrzna.',
    '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.':
        '🔒 **`-DPROJECT_TARGET_*`**: platforma, arch, runtime i buildType, do wyboru ścieżki budowania.',
    '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.':
        '🔒 **`-DBUILD_TYPE=STATIC`**, wasm i ios: biblioteki statyczne, których wymagają emcc i frameworki iOS.',
    "🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android's dynamic loading requires.":
        '🔒 **`-DBUILD_TYPE=SHARED`**, android: biblioteki współdzielone, których wymaga dynamiczne ładowanie w systemie Android.',
    '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.':
        '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm i ios: odwrotność powyższego.',
    '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.':
        '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, dla każdej platformy: przypięty łańcuch narzędzi.',
    '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).':
        '🔒 **`-DANDROID_PLATFORM=android-33`**, android: poziom API NDK, stały (zobacz poziom API Android niżej).',
    '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.':
        '🔒 **`-DANDROID_STL=c++_shared`**, android: jedno środowisko uruchomieniowe C++. Każda biblioteka aplikacji linkuje jeden `libc++_shared.so` dostarczany przez aplikację, bo Android porównuje `type_info` po adresie.',
    '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).':
        '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: minimalna wersja iOS, stała (zobacz docelową wersję wdrożenia iOS niżej).',
    'System defaults': 'Domyślne ustawienia systemowe',
    Variable: 'Zmienna',
    Source: 'Kod źródłowy',
    'Android NDK': 'Android NDK',
    'Docker image pin': 'przypięty obraz Docker',
    'Android API': 'Android API',
    'CMake flag': 'flaga CMake',
    'iOS deployment': 'Wdrożenie iOS',
    '15.1': '15.1',
    Bitcode: 'Bitcode',
    'embedded (release) / marker (debug)': 'osadzony (release) / znacznik (debug)',
    'iOS only': 'tylko iOS',
    'Emscripten cache': 'Pamięć podręczna Emscripten',
    '`/emsdk/upstream/emscripten/cache` in the web image': '`/emsdk/upstream/emscripten/cache` w obrazie web',
    'WASI flags (`-p wasi`)': 'Flagi WASI (`-p wasi`)',
    "Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk's clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc's `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.":
        'Kompilacja (C i C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` dla C++). Jawne `--target` ma znaczenie: clang z sdk nadal domyślnie używa wasip1. To cecha celu `-mexception-handling` odblokowuje `setjmp.h` z wasi-libc; silniki uruchamiają tylko standardowy format EH, stąd przełącznik legacy.',
    'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).':
        'Linkowanie (po każdym archiwum, bo kolejność ma znaczenie): `-lunwind -lsetjmp -lwasi-emulated-*` oraz `assets/wasi-runtime/stubs.c` (rodzina `dlopen` zwracająca czysty błąd, pusty `pthread_atfork`).',
    "`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34's p3 libc, including negative end-relative offsets.":
        '`-Wl,--wrap=lseek` kieruje `SEEK_END` przez `fstat` i bezwzględne `SEEK_SET`. Dzięki temu kolejne zapisy trafiają na zwróconą pozycję z libc p3 z wasi-sdk 34, także przy ujemnych przesunięciach względem końca.',
    'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.':
        'Dodatkowe flagi dla poszczególnych celów: `targetSpecs[].specs.binary.wasiFlags`.',
};
