// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Polish, keyed by its English.
export default {
    'crossbind build': 'crossbind build',
    build: 'build',
    "Compiles the project's native code for each platform, architecture and runtime.":
        'Kompiluje kod natywny projektu dla każdej platformy, architektury i środowiska uruchomieniowego.',
    "`crossbind build` compiles the project's native code. Bundler plugins and React Native run it for you.":
        '`crossbind build` kompiluje kod natywny projektu. Wtyczki bundlerów i React Native uruchamiają je za Ciebie.',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32` lub `host` dla platformy desktopowej tej maszyny.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android` i `ios`; platformy desktopowe są budowane tylko wtedy, gdy zostaną wskazane',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` lub `x64`.',
    'every arch but `wasm64`': 'każda architektura oprócz `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (jednowątkowy) lub `mt` (wielowątkowy).',
    both: 'oba',
    '`release` or `debug`.': '`release` lub `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'Pliki binarne do utworzenia: `browser`, `edge`, `node`, `native`, `wasi`, `http` lub `app`. Zobacz niżej.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` z `crossbind.config.js`; bez niego tylko archiwa',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'Buduje ze źródeł do `.crossbind/deps/` wszystkie zależności (`all`) albo tylko wskazane (rozdzielone przecinkami). `CROSSBIND_REBUILD_DEPS` robi to samo.',
    'the prebuilt dependencies': 'gotowe zależności',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'Udostępnia też w kodzie JavaScript to, co importuje kod JavaScript aplikacji, w module `browser` i zapisuje `browser/imports.json`, dla strony, która sama rozwiązuje swoje importy, tak jak playground. Z bundlerem robi to wtyczka.',
    'a `browser` module binds only the headers in `paths.native`':
        'moduł `browser` tworzy bindingi tylko do plików nagłówkowych z `paths.native`',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'Opcja z listą przyjmuje przecinki lub powtórzenia: `-p darwin,linux` lub `-p darwin -p linux`. Nie każda kombinacja istnieje: `android`, `ios` i platformy desktopowe są budowane tylko w wariancie `mt`, `wasi` i `edge` są jednowątkowe, a `ios` i `darwin` są budowane tylko na komputerze Mac (gdzie indziej są pomijane).',
    'What `-e` makes on each platform:': 'Co tworzy `-e` na każdej platformie:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'Na `wasm`: `browser`, `edge` i `node` tworzą każdy swój moduł i jego moduł ładujący.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'Na platformie desktopowej: `node` tworzy natywny addon Node-API, a `native` plik wykonywalny.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'Na `wasi`: `wasi` tworzy polecenie, a `http` komponent wasi:http.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'Na każdej platformie aplikacji: `app` tworzy aplikację bez strony, którą dodaje `app build`. Na `darwin`, `linux` i `win32` to sama aplikacja, a na `ios` i `android` projekt Xcode lub Gradle.',
    'Android and iOS take no other value: React Native links their archives.':
        'Systemy Android i iOS nie przyjmują innej wartości: ich archiwa linkuje React Native.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'Więcej na stronach [Przeglądarka](/guide/browser/), [Node.js](/guide/node/) i [Programy](/guide/executables/).',
    '**What it touches:**': '**Na co wpływa:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'Każdy krok działa w kontenerze przypiętego obrazu łańcucha narzędzi albo tam, gdzie wysyła go [Zdalne budowanie](/guide/remote-builds/). `ios` i `darwin` kompilują się w środowisku Xcode na komputerze Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'Zapisuje pamięć podręczną w `.crossbind/`, folder wynikowy (`paths.output`, domyślnie `.crossbind/build`) i wspólne pamięci podręczne w `~/.crossbind/cache/`, które można usunąć, gdy nie działa żadne budowanie; kontener `DOCKER_EXEC` jest potem tworzony ponownie.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        "Projekt z pakietami Conan lub crate'ami dostaje `conan.lock` i `crossbind.cargo.lock` obok swojej konfiguracji.",
    'It downloads the crates, Conan packages and sources a build needs.':
        "Pobiera crate'y, pakiety Conan i źródła potrzebne do budowania.",
};
