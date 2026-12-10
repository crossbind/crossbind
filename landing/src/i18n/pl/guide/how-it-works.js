// The guide's "How it works" page (src/guide/pages/how-it-works.js) in Polish, keyed by its English.
export default {
    'How it works': 'Jak to działa',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.':
        'Co dzieje się podczas budowania: cele, mosty, granica łańcucha narzędzi i pamięć podręczna.',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        'Nigdy nie wywołujesz kompilatora samodzielnie, więc warto wiedzieć, co robi budowanie crossbind, od `crossbind build` po pliki, które pobiera bundler.',
    'The pipeline': 'Potok',
    '**Config.** `crossbind.config.js` is read and merged with `crossbind.build.js` (packages only) and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**Konfiguracja.** Plik `crossbind.config.js` jest odczytywany i scalany z `crossbind.build.js` (tylko w pakietach) oraz z ustawieniami maszyny w `~/.crossbind/config.json`. Zależności zależności też są dołączane; jeśli którakolwiek jest wielowątkowa, projekt jest budowany jako `mt`.',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, runtime, runtimeEnv, buildType}` combinations this machine can build.':
        '**Cele.** Opcje CLI zawężają macierz celów do kombinacji `{platform, arch, runtime, runtimeEnv, buildType}`, które ta maszyna potrafi zbudować.',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        '**Biblioteka.** Dla każdego celu Twój kod C++ jest kompilowany do biblioteki statycznej przez narzędzie CMake lub skrypt configure: w kontenerze Docker dla platform wasm, Android i WASI, a dla systemu iOS przez środowisko Xcode.',
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        '**Mosty.** Każdy importowany plik nagłówkowy staje się źródłem mostu, które rejestruje jego bindingi; dzięki temu klasy i funkcje pojawiają się w kodzie JavaScript.',
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and the iOS slices become an xcframework.":
        "**Linkowanie.** Archiwa są linkowane do modułu wasm lub polecenia WASI, archiwum crate'a Rust jest przygotowywane, a pliki dla poszczególnych architektur iOS stają się pakietem xcframework.",
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**Moduł ładujący.** Moduł ładujący JavaScript dla środowiska uruchomieniowego jest zapisywany obok pliku binarnego.',
    'Targets are the unit of work': 'Jednostką pracy jest cel',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        'Wszystko po konfiguracji odbywa się dla każdego celu osobno, a cel jest w każdej nazwie pliku: `myapp-wasm-wasm32-st-release.browser.js` to platforma, architektura, wariant runtime, typ kompilacji i środowisko uruchomieniowe. Dzięki temu nie da się pomylić kompilacji `st` i `mt`, a ich połączenie w jednym bundlu kończy się wyraźnym błędem.',
    'The JavaScript runtime layer': 'Warstwa uruchomieniowa JavaScript',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        'Moduł ładujący to jeden rdzeń z małym adapterem dla każdego środowiska: jak znajdowane są pliki (adresy URL w przeglądarce, system plików w środowisku Node.js i na brzegu sieci), OPFS i montowanie plików w przeglądarce oraz most do workera. Dzięki temu `initNative()` działa wszędzie tak samo.',
    'Where the toolchain lives': 'Gdzie działa łańcuch narzędzi',
    Target: 'Cel',
    'Runs in': 'Działa w',
    Needs: 'Wymaga',
    'wasm, Android': 'wasm, Android',
    'the digest-pinned Docker image': 'obraz Docker przypięty skrótem',
    Docker: 'Docker',
    WASI: 'WASI',
    'Docker, or a local wasi-sdk when configured': 'Docker albo lokalny wasi-sdk, gdy jest skonfigurowany',
    'Docker or wasi-sdk 34+': 'Docker albo wasi-sdk 34+',
    iOS: 'iOS',
    'the host': 'system hosta',
    'macOS, Xcode, CocoaPods': 'macOS, Xcode, CocoaPods',
    Rust: 'Rust',
    "Rust's tool image beside the platform's; the host for iOS and macOS":
        'Obraz narzędzi Rust obok obrazu platformy; host dla iOS i macOS',
    'Docker; on a Mac, the cargo toolchain': 'Docker; na komputerze Mac łańcuch narzędzi cargo',
    'Docker sees nothing above the project folder; in a monorepo, set `paths.base` ([Configuration](/reference/config/crossbind-config/#paths)).':
        'Docker nie widzi niczego powyżej folderu projektu; w monorepo ustaw `paths.base` ([Konfiguracja](/reference/config/crossbind-config/#paths)).',
    'Cache and rebuilds': 'Pamięć podręczna i ponowne budowanie',
    Path: 'Ścieżka',
    'What it holds': 'Co zawiera',
    'Safe to delete': 'Czy można usunąć',
    'build cache: CMake output, generated bridges, generated types':
        'pamięć podręczna budowania: wynik CMake, wygenerowane mosty, wygenerowane typy',
    'yes; the next build remakes it': 'tak; następne budowanie ją odtworzy',
    'the static library and headers other packages link against':
        'biblioteka statyczna i pliki nagłówkowe, z którymi linkują się inne pakiety',
    'yes, but dependents must rebuild': 'tak, ale zależne pakiety muszą zostać zbudowane ponownie',
    'what your app loads': 'to, co ładuje aplikacja',
    yes: 'tak',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        'Budowanie jest pomijane, gdy jego wynik jest nowszy niż źródła. W trybie deweloperskim wtyczki bundlerów budują ponownie, gdy zmieni się plik `.h` lub `.cpp`.',
    'When a change is not picked up': 'Gdy zmiana nie zostaje wykryta',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `paths.native` does not point where you think it does.':
        'Najpierw uruchom ponownie serwer deweloperski. Nieaktualny artefakt prawie zawsze oznacza, że źródło jest starsze niż wynik albo że `paths.native` nie wskazuje tam, gdzie myślisz.',
    'The override hierarchy': 'Hierarchia nadpisań',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        'Aby zmienić działanie budowania, użyj **najwyższej** warstwy, która wystarcza: im wyższa warstwa, tym mniejszą część budowania przejmujesz.',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        'Zawęź budowane cele: `target.{platform, arch, runtime, buildType}`.',
    'Per-target flags and data, declaratively: `targetSpecs[].specs.{cmake.compileOptions, binary.emccFlags, env, data, ignoreLibName, binary.wasiFlags}`.':
        'Flagi i dane dla poszczególnych celów, deklaratywnie: `targetSpecs[].specs.{cmake.compileOptions, binary.emccFlags, env, data, ignoreLibName, binary.wasiFlags}`.',
    'Project-wide: `extensions`, `overrides`, `without`, `functions.isEnabled`, `paths.cmake`.':
        'Dla całego projektu: `extensions`, `overrides`, `without`, `functions.isEnabled`, `paths.cmake`.',
    'Package authoring: `crossbind.build.js` hooks - source fetch, patches, build parameters, extra libs.':
        'Tworzenie pakietów: hooki `crossbind.build.js` – pobieranie źródeł, poprawki, parametry budowania, dodatkowe biblioteki.',
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        'Dla całej maszyny: `~/.crossbind/config.json` (runner, zespół Xcode, lokalny wasi-sdk).',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        'Warstwy od pierwszej do trzeciej są opisane na stronie [Konfiguracja](/reference/config/crossbind-config/), czwarta na stronie [Publikowanie pakietów](/guide/publishing-a-library/#build-hooks). Wszystkie warstwy w całości: [Punkty nadpisania](/reference/config/overrides/).',
};
