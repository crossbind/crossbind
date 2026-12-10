// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in German, keyed by its English.
export default {
    'Build state and targets': 'Build-Zustand und Ziele',
    'The state and target objects a build hook receives, and every built-in target.':
        'Die Zustands- und Zielobjekte, die ein Build-Hook erhält, und jedes eingebaute Ziel.',
    'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.':
        'Ein Hook in `crossbind.build.js` erhält ein `state`-Objekt und ein `target`-Objekt. Diese Seite listet jeden Schlüssel beider und die eingebauten Ziele auf.',
    'The state object': 'Das Zustandsobjekt',
    'state.config (the resolved configuration)': 'state.config (die aufgelöste Konfiguration)',
    'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:':
        'Die Ausgabe von `loadConfig()` in `src/state/loadConfig.js`. Jeder Schlüssel:',
    'state.cache': 'state.cache',
    'Persisted to `.crossbind/cache.json` between builds:': 'Zwischen Builds in `.crossbind/cache.json` gespeichert:',
    '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.':
        '`isSourceNewer` prüft die mtime gegen diesen Cache, um zu entscheiden, ob ein Ziel neu gebaut wird.',
    'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:':
        'Neben `cache.json` schreibt der Build Fingerabdruckdateien neben seine Artefakte und behandelt eine Abweichung als Cache-Miss, auch wenn das Artefakt existiert:',
    "The Bridge lib's bridge-file set (names + contents, and each bridge's `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.":
        'Die Menge der Bridge-Dateien der Bridge-Bibliothek (Namen + Inhalte und der `.key` jeder Bridge: der Hash dessen, woraus sie erstellt wurde, einschließlich ihrer Header-Datei), sodass eine Bibliothek, die aus einer kleineren Menge von Bridges oder aus einer seither geänderten Header-Datei gebaut wurde, spätere Builds nicht erfüllen kann.',
    'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).':
        'Die `emccFlags` der Konfiguration, die auch in den Zustand zur Kompilierzeit einfließen (`CROSSBIND_JSPI`).',
    "The final link's inputs: resolved `emccFlags`, the lib list with each archive's size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).":
        'Die Eingaben des finalen Linkens: aufgelöste `emccFlags`, die Bibliotheksliste mit Größe+mtime jedes Archivs, die Karte der vorab geladenen Daten, die in das Artefakt gebündelten Laufzeit-Assets (`assets/js-runtime` + `assets/cpp-runtime`, mit Inhalts-Hash) und das Link-Layout (welche Archive mit `--whole-archive` gelinkt werden, sodass ein Umschalten von `export.wholeArchive` automatisch neu linkt).',
    'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).':
        'Daher linkt eine Änderung von `emccFlags`, das Hinzufügen oder Entfernen eines `.h`-Imports, das Neubauen eines Abhängigkeitspakets oder das Bearbeiten der Laufzeit von crossbind von selbst neu, ohne `.crossbind` zu leeren. `crossbind build` hält auch nicht bei einer vorhandenen dist-Datei an: Der Link-Fingerabdruck entscheidet, und ein gelöschtes dist erzwingt ein frisches Linken. Leere `.crossbind` nur, wenn sich die Toolchain selbst ändert (das Docker-Image oder emsdk).',
    'state.system': 'state.system',
    'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:':
        'Aus `~/.crossbind/config.json` geladen, zusammengeführt mit Standardwerten aus `core/crossbind/src/utils/systemKeys.js`:',
    'The target object': 'Das Zielobjekt',
    'A single entry from `state.targets[]`. Every key:':
        'Ein einzelner Eintrag aus `state.targets[]`. Jeder Schlüssel:',
    'The 32 built-in targets': 'Die 32 eingebauten Ziele',
    'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):':
        'Aus `core/crossbind/src/utils/targets.js` (die einzige Quelle; der Zustand und der wasi-bin-Runner lesen sie beide):',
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
        '**mt hat kein `edge`-runtimeEnv.** Edge-Laufzeitumgebungen (Cloudflare Workers, Deno Deploy) bieten keine Web Worker / SharedArrayBuffer. Siehe [Edge](/guide/edge/#limits).',
    'Wasm64 (memory-64; same axes)': 'Wasm64 (memory-64; dieselben Achsen)',
    "Same shape as wasm32 above, but `arch: 'wasm64'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).":
        "Dieselbe Form wie wasm32 oben, aber `arch: 'wasm64'`. Wird verwendet, wenn du mehr als 4 GB linearen Speicher brauchst. Die Browserunterstützung ist lückenhaft (Chrome 119+).",
    WASI: 'WASI',
    wasi: 'wasi',
    http: 'http',
    '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).':
        '**Builds mit einem Modul** (`wasm32-wasip3`): `wasi` erstellt einen Befehl und `http` eine HTTP-Komponente (einen `wasi:http/handler`-Export) aus denselben Archiven; beide laufen unter einer WASI-Laufzeitumgebung wie wasmtime, nicht unter einem JS-Host. Siehe [Ausführbare Dateien und WASI](/guide/executables/#wasi).',
    Android: 'Android',
    android: 'android',
    'arm64-v8a': 'arm64-v8a',
    x86_64: 'x86_64',
    '**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.':
        '**Android ist immer `mt`.** Keine Single-Thread-Variante. NDK API 33, NDK {ndk}.',
    iOS: 'iOS',
    ios: 'ios',
    iphoneos: 'iphoneos',
    iphonesimulator: 'iphonesimulator',
    "**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native's floor is 15.1); bitcode embedded.":
        '**iOS ist immer `mt`.** Keine Single-Thread-Variante. iOS-Deployment-Target 15.1 (Xcode 27 nimmt nichts unter 15.0 an; die Untergrenze von React Native ist 15.1); Bitcode eingebettet.',
    targetSpecs: 'targetSpecs',
    'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).':
        'Die Einträge von `targetSpecs[]` stehen auf der Konfigurationsseite: [targetSpecs](/reference/config/crossbind-config/#target-specs).',
    "When you write a hook, here's what to do": 'Was du in einem Hook tun willst',
    'You want to': 'Du willst',
    'Use this': 'Verwende',
    'Read which target is being built': 'Lesen, welches Ziel gebaut wird',
    'Find where source code is': 'Finden, wo der Quellcode liegt',
    '`state.config.paths.build` (extracted upstream sources land here)':
        '`state.config.paths.build` (hier landen die entpackten Upstream-Quellen)',
    'Find where artifacts go': 'Finden, wohin Artefakte kommen',
    "Find a dep's installed headers/libs": 'Die installierten Header-Dateien/Bibliotheken einer Abhängigkeit finden',
    '`state.allDependencyPaths[target.path][libName].header` / `.lib`':
        '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
    'Add a CMake configure flag (`-D…`) to a recipe build':
        'Einem Rezept-Build ein Configure-Flag für CMake (`-D…`) hinzufügen',
    '`getBuildParams` return value': 'Rückgabewert von `getBuildParams`',
    'Add a compiler flag to the sources crossbind compiles itself':
        'Den Quellen, die crossbind selbst kompiliert, ein Compiler-Flag hinzufügen',
    'Add an emcc flag': 'Ein emcc-Flag hinzufügen',
    'Inject env to the running Wasm': 'Umgebungsvariablen in das laufende Wasm einspeisen',
    'Patch upstream source': 'Upstream-Quellen patchen',
    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook':
        '`replaceList` in `crossbind.build.js` oder Hook `sourceReplaceList(target, depPaths)`',
    'Bundle data files into the .data preload': 'Datendateien in den .data-Preload bündeln',
    '`targetSpecs[].specs.data` or platform-variant `data: {}`':
        '`targetSpecs[].specs.data` oder `data: {}` einer Plattformvariante',
    'Run something before cmake': 'Etwas vor cmake ausführen',
};
