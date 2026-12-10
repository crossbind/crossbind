// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Polish, keyed by its English.
export default {
    'Build state and targets': 'Stan budowania i cele',
    'The state and target objects a build hook receives, and every built-in target.':
        'Obiekty stanu i celu, które otrzymuje hook budowania, oraz każdy wbudowany cel.',
    'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.':
        'Hook `crossbind.build.js` otrzymuje obiekt `state` i obiekt `target`. Ta strona wymienia każdy klucz obu obiektów oraz wbudowane cele.',
    'The state object': 'Obiekt stanu',
    'state.config (the resolved configuration)': 'state.config (rozwiązana konfiguracja)',
    'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:':
        'Wynik `loadConfig()` z `src/state/loadConfig.js`. Każdy klucz:',
    'state.cache': 'state.cache',
    'Persisted to `.crossbind/cache.json` between builds:': 'Zapisywany w `.crossbind/cache.json` między budowaniami:',
    '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.':
        '`isSourceNewer` porównuje mtime z tą pamięcią podręczną, aby zdecydować, czy ponownie zbudować cel.',
    'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:':
        'Oprócz `cache.json` budowanie zapisuje pliki odcisków obok swoich artefaktów i traktuje niezgodność jako chybienie pamięci podręcznej, nawet gdy artefakt istnieje:',
    "The Bridge lib's bridge-file set (names + contents, and each bridge's `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.":
        'Zestaw plików mostu biblioteki Bridge (nazwy + zawartość oraz `.key` każdego mostu: skrót tego, z czego go utworzono, łącznie z plikiem nagłówkowym), więc biblioteka zbudowana z mniejszego zestawu mostów albo z pliku nagłówkowego, który się od tego czasu zmienił, nie może spełnić późniejszych budowań.',
    'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).':
        '`emccFlags` z konfiguracji, które zasilają też stan w czasie kompilacji (`CROSSBIND_JSPI`).',
    "The final link's inputs: resolved `emccFlags`, the lib list with each archive's size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).":
        'Dane wejściowe końcowego linkowania: rozwiązane `emccFlags`, lista bibliotek z rozmiarem i mtime każdego archiwum, mapa wstępnie wczytywanych danych, zasoby środowiska uruchomieniowego dołączone do artefaktu (`assets/js-runtime` + `assets/cpp-runtime`, ze skrótem zawartości) oraz układ linkowania (które archiwa są linkowane z `--whole-archive`, więc przełączenie `export.wholeArchive` automatycznie powoduje ponowne linkowanie).',
    'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).':
        'Dlatego zmiana `emccFlags`, dodanie lub usunięcie importu `.h`, ponowne zbudowanie pakietu zależności albo edycja środowiska uruchomieniowego crossbind same powodują ponowne linkowanie, bez czyszczenia `.crossbind`. `crossbind build` nie zatrzymuje się też na istniejącym pliku dist: decyduje odcisk linkowania, a wyczyszczony dist wymusza nowe linkowanie. Czyść `.crossbind` tylko wtedy, gdy zmienia się sam łańcuch narzędzi (obraz Docker lub emsdk).',
    'state.system': 'state.system',
    'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:':
        'Wczytywany z `~/.crossbind/config.json` i scalany z wartościami domyślnymi z `core/crossbind/src/utils/systemKeys.js`:',
    'The target object': 'Obiekt celu',
    'A single entry from `state.targets[]`. Every key:': 'Pojedynczy wpis z `state.targets[]`. Każdy klucz:',
    'The 32 built-in targets': '32 wbudowane cele',
    'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):':
        'Z `core/crossbind/src/utils/targets.js` (jedyne źródło; odczytują je zarówno stan, jak i program uruchamiający bin wasi):',
    Wasm32: 'Wasm32',
    platform: 'platform',
    arch: 'arch',
    runtime: 'runtime',
    buildType: 'buildType',
    runtimeEnv: 'runtimeEnv',
    wasm: 'wasm',
    wasm32: 'wasm32',
    st: 'st',
    release: 'release',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    debug: 'debug',
    mt: 'mt',
    "**mt has no `edge` runtimeEnv.** Edge runtimes (Cloudflare Workers, Deno Deploy) don't expose Web Workers / SharedArrayBuffer. See [Edge](/guide/edge/#limits).":
        '**mt nie ma `edge` w runtimeEnv.** Środowiska uruchomieniowe edge (Cloudflare Workers, Deno Deploy) nie udostępniają Web Workers / SharedArrayBuffer. Zobacz [Edge](/guide/edge/#limits).',
    'Wasm64 (memory-64; same axes)': 'Wasm64 (memory-64; te same osie)',
    "Same shape as wasm32 above, but `arch: 'wasm64'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).":
        "Taki sam kształt jak wasm32 powyżej, ale `arch: 'wasm64'`. Używany, gdy potrzebujesz pamięci liniowej >4GB. Obsługa w przeglądarkach jest częściowa (Chrome 119+).",
    WASI: 'WASI',
    wasi: 'wasi',
    http: 'http',
    '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).':
        '**Kompilacje jednomodułowe** (`wasm32-wasip3`): `wasi` tworzy polecenie, a `http` komponent HTTP (eksport `wasi:http/handler`) z tych samych archiwów; oba działają w środowisku uruchomieniowym WASI, takim jak wasmtime, a nie w hoście JS. Zobacz [Programy i WASI](/guide/executables/#wasi).',
    Android: 'Android',
    android: 'android',
    'arm64-v8a': 'arm64-v8a',
    x86_64: 'x86_64',
    '**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.':
        '**Android zawsze jest `mt`.** Brak wariantu jednowątkowego. NDK API 33, NDK {ndk}.',
    iOS: 'iOS',
    ios: 'ios',
    iphoneos: 'iphoneos',
    iphonesimulator: 'iphonesimulator',
    "**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native's floor is 15.1); bitcode embedded.":
        '**iOS zawsze jest `mt`.** Brak wariantu jednowątkowego. Docelowa wersja wdrożenia iOS 15.1 (Xcode 27 nie przyjmuje niczego poniżej 15.0; minimum frameworka React Native to 15.1); osadzony bitcode.',
    targetSpecs: 'targetSpecs',
    'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).':
        'Wpisy `targetSpecs[]` znajdują się na stronie konfiguracji: [targetSpecs](/reference/config/crossbind-config/#target-specs).',
    "When you write a hook, here's what to do": 'Co zrobić, gdy piszesz hook',
    'You want to': 'Chcesz',
    'Use this': 'Użyj tego',
    'Read which target is being built': 'Odczytaj, który cel jest budowany',
    'Find where source code is': 'Znajdź, gdzie jest kod źródłowy',
    '`state.config.paths.build` (extracted upstream sources land here)':
        '`state.config.paths.build` (tu trafiają rozpakowane źródła projektu źródłowego)',
    'Find where artifacts go': 'Znajdź, dokąd trafiają artefakty',
    "Find a dep's installed headers/libs": 'Znajdź zainstalowane pliki nagłówkowe/biblioteki zależności',
    '`state.allDependencyPaths[target.path][libName].header` / `.lib`':
        '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
    'Add a CMake configure flag (`-D…`) to a recipe build':
        'Dodaj flagę konfiguracji CMake (`-D…`) do budowania z przepisu',
    '`getBuildParams` return value': 'wartość zwracana przez `getBuildParams`',
    'Add a compiler flag to the sources crossbind compiles itself':
        'Dodaj flagę kompilatora do źródeł, które crossbind kompiluje sam',
    'Add an emcc flag': 'Dodaj flagę emcc',
    'Inject env to the running Wasm': 'Przekaż zmienne środowiskowe do działającego modułu Wasm',
    'Patch upstream source': 'Nanieś poprawki na źródła projektu źródłowego',
    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook':
        '`replaceList` w `crossbind.build.js` lub hook `sourceReplaceList(target, depPaths)`',
    'Bundle data files into the .data preload': 'Dołącz pliki danych do wstępnie wczytywanego pliku .data',
    '`targetSpecs[].specs.data` or platform-variant `data: {}`':
        '`targetSpecs[].specs.data` lub `data: {}` wariantu platformy',
    'Run something before cmake': 'Uruchom coś przed cmake',
};
