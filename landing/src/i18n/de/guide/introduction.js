// The guide's "Introduction" page (src/guide/pages/introduction.js) in German, keyed by its English.
export default {
    Introduction: 'Einführung',
    'What crossbind does, what one import buys you, and where the output runs.':
        'Was crossbind tut, was dir ein einziger Import bringt und wo das Ergebnis läuft.',
    'crossbind compiles C++ and Rust into WebAssembly, Node-API addons and native iOS and Android libraries, and hands them to JavaScript as an ordinary module. You import a header; the bindings are generated from it. The same sources also build into apps around a page of yours, and into executables that need no JavaScript.':
        'crossbind kompiliert C++ und Rust zu WebAssembly, Node-API-Add-ons und nativen Bibliotheken für iOS und Android und übergibt sie JavaScript als gewöhnliches Modul. Du importierst eine Header-Datei; die Bindings werden daraus generiert. Aus demselben Quellcode entstehen auch Apps rund um eine eigene Seite und ausführbare Dateien, die kein JavaScript brauchen.',
    'No glue code, no second build system. Whatever the header declares (functions, classes, inheritance, overloads, vectors, maps, enums) shows up in JavaScript under the same names.':
        'Kein Glue-Code, kein zweites Build-System. Was die Header-Datei deklariert (Funktionen, Klassen, Vererbung, Überladungen, Vektoren, Maps, Enums), erscheint in JavaScript unter denselben Namen.',
    'One import, no glue': 'Ein Import, kein Glue-Code',
    'Put your C++ in `src/native` and import the header from JavaScript. Call `initNative()` once; after it resolves, everything the header declares is callable. In a browser the module runs in a Web Worker by default, so calls return promises.':
        'Lege dein C++ in `src/native` ab und importiere die Header-Datei aus JavaScript. Rufe `initNative()` einmal auf; sobald es aufgelöst ist, ist alles aufrufbar, was die Header-Datei deklariert. Im Browser läuft das Modul standardmäßig in einem Web Worker, daher geben Aufrufe Promises zurück.',
    'Rust works the same way: import a `.rs` file of the app, or a crates.io crate with `cargo:`. See [Rust](/guide/rust/).':
        'Rust funktioniert genauso: Importiere eine `.rs`-Datei der App oder ein Crate von crates.io mit `cargo:`. Siehe [Rust](/guide/rust/).',
    'Libraries you do not have to build': 'Bibliotheken, die du nicht bauen musst',
    '16 C and C++ libraries ship prebuilt as `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ and more, built from upstream sources at pinned versions. Install the variant for your platform and import its header; only your own code, the bindings and the final link are compiled.':
        '16 C- und C++-Bibliotheken werden vorkompiliert als `@crossbind/extension-<name>` ausgeliefert: GDAL, OpenSSL, SQLite, GEOS, PROJ und weitere, gebaut aus dem Upstream-Quellcode in festgelegten Versionen. Installiere die Variante für deine Plattform und importiere ihre Header-Datei; kompiliert werden nur dein eigener Code, die Bindings und das abschließende Linken.',
    'One `initNative()` covers every header you import. More in [Prebuilt libraries](/guide/prebuilt-libraries/); every library is listed under [Libraries](/extensions/#libraries).':
        'Ein einziges `initNative()` deckt jede Header-Datei ab, die du importierst. Mehr unter [Vorkompilierte Bibliotheken](/guide/prebuilt-libraries/); jede Bibliothek ist unter [Bibliotheken](/extensions/#libraries) aufgeführt.',
    'The same import reaches two registries: a Rust crate from [crates.io](/guide/crates-io/) with `cargo:`, and a C or C++ package from [ConanCenter](/guide/conan/) with `conan:`.':
        'Derselbe Import erreicht zwei Registrys: ein Rust-Crate von [crates.io](/guide/crates-io/) mit `cargo:` und ein C- oder C++-Paket von [ConanCenter](/guide/conan/) mit `conan:`.',
    'Where the output runs': 'Wo das Ergebnis läuft',
    'What is produced': 'Was entsteht',
    '[Browser](/guide/browser/)': '[Browser](/guide/browser/)',
    'WebAssembly and a JavaScript loader, through your bundler':
        'WebAssembly und ein JavaScript-Loader, über deinen Bundler',
    '[Node.js](/guide/node/)': '[Node.js](/guide/node/)',
    'WebAssembly, or a native Node-API addon': 'WebAssembly oder ein natives Node-API-Add-on',
    '[Edge](/guide/edge/)': '[Edge](/guide/edge/)',
    'WebAssembly for Cloudflare Workers, or a `wasi:http` component':
        'WebAssembly für Cloudflare Workers oder eine `wasi:http`-Komponente',
    '[Electron](/guide/electron/)': '[Electron](/guide/electron/)',
    'The Node-API addon, loaded in the main process': 'Das Node-API-Add-on, im Hauptprozess geladen',
    '[Apps](/guide/apps/)': '[Apps](/guide/apps/)',
    'A macOS, Linux, Windows, iOS or Android app around your page':
        'Eine App für macOS, Linux, Windows, iOS oder Android rund um deine Seite',
    '[React Native](/guide/react-native/)': '[React Native](/guide/react-native/)',
    'Native iOS and Android code over JSI, no wasm': 'Nativer Code für iOS und Android über JSI, kein wasm',
    '[Executables](/guide/executables/)': '[Ausführbare Dateien](/guide/executables/)',
    'Native programs for macOS, Linux and Windows, or a WASI command':
        'Native Programme für macOS, Linux und Windows oder ein WASI-Befehl',
    'Your JavaScript stays the same across these platforms; only the build target changes. Executables and `wasi:http` components run without a JavaScript host.':
        'Dein JavaScript bleibt auf all diesen Plattformen gleich; nur das Build-Ziel ändert sich. Ausführbare Dateien und `wasi:http`-Komponenten laufen ohne JavaScript-Host.',
    'What ends up in your bundle': 'Was in deinem Bundle landet',
    'Only the code your imported headers reach is linked in: two functions of a large library cost those functions, not the whole library. Android is the exception: its builds link whole archives.':
        'Gelinkt wird nur der Code, den deine importierten Header-Dateien erreichen: Zwei Funktionen einer großen Bibliothek kosten diese Funktionen, nicht die ganze Bibliothek. Android ist die Ausnahme: Seine Builds linken ganze Archive.',
    'What you can tune: [Performance and size](/guide/performance/).':
        'Was du optimieren kannst: [Leistung und Größe](/guide/performance/).',
    'Two ways to use it': 'Zwei Arten, es zu nutzen',
    '**Write C++ or Rust yourself.** Your own sources in `src/native`, imported by header. Best when the work belongs on the native side: a whole pipeline in one call.':
        '**C++ oder Rust selbst schreiben.** Dein eigener Quellcode in `src/native`, über die Header-Datei importiert. Am besten, wenn die Arbeit auf die native Seite gehört: eine ganze Pipeline in einem Aufruf.',
    "**Call a prebuilt library from JavaScript.** Import the package's header and call it. The quickest start.":
        '**Eine vorkompilierte Bibliothek aus JavaScript aufrufen.** Importiere die Header-Datei des Pakets und rufe sie auf. Der schnellste Einstieg.',
    'Both use the same `initNative()` and mix freely in one project.':
        'Beide nutzen dasselbe `initNative()` und lassen sich in einem Projekt frei kombinieren.',
    'Build time and run time': 'Build-Zeit und Laufzeit',
    'Two files and one call set crossbind up, each read at its own time:':
        'Zwei Dateien und ein Aufruf richten crossbind ein, jedes zu seiner eigenen Zeit gelesen:',
    "`crossbind.config.js`, read when you build, by `crossbind build` and your bundler's plugin: what to build, for which platforms, with which extensions. Every project has one: [crossbind.config.js](/reference/config/crossbind-config/).":
        '`crossbind.config.js`, beim Bauen gelesen, von `crossbind build` und dem Plugin deines Bundlers: was gebaut wird, für welche Plattformen, mit welchen Erweiterungen. Jedes Projekt hat eine: [crossbind.config.js](/reference/config/crossbind-config/).',
    '`initNative(opts)`, called when your app runs: the worker, the files and the environment the module starts with. Every app calls it: [initNative()](/reference/js/init-native/).':
        '`initNative(opts)`, aufgerufen, wenn deine App läuft: der Worker, die Dateien und die Umgebung, mit denen das Modul startet. Jede App ruft es auf: [initNative()](/reference/js/init-native/).',
    '`library.recipe`, read when you build, only in a package that wraps a C or C++ library: [Library recipes](/reference/extension-api/libraries/).':
        '`library.recipe`, beim Bauen gelesen, nur in einem Paket, das eine C- oder C++-Bibliothek kapselt: [Bibliotheksrezepte](/reference/extension-api/libraries/).',
    "An option goes where it is read: `useWorker: true` in `crossbind.config.js` does nothing, as it is an option of `initNative()`. And `useWorker` and `threading: 'mt'` are separate choices: a worker without threads, or threads without a worker.":
        "Eine Option gehört dorthin, wo sie gelesen wird: `useWorker: true` in `crossbind.config.js` bewirkt nichts, da es eine Option von `initNative()` ist. Und `useWorker` und `threading: 'mt'` sind getrennte Entscheidungen: ein Worker ohne Threads oder Threads ohne Worker.",
    'Why crossbind': 'Warum crossbind',
    'Beneath the header import, crossbind distributes native libraries for JavaScript runtimes: versioned packages, binaries per target, their dependencies, build recipes and runtime adapters.':
        'Unter dem Import der Header-Datei verteilt crossbind native Bibliotheken für JavaScript-Laufzeitumgebungen: versionierte Pakete, Binärdateien je Ziel, ihre Abhängigkeiten, Build-Rezepte und Laufzeitadapter.',
    '**Target-aware distribution.** One package family carries WebAssembly, iOS, Android, desktop and WASI variants, and each build takes only the one for its target.':
        '**Verteilung nach Ziel.** Eine Paketfamilie enthält Varianten für WebAssembly, iOS, Android, Desktop und WASI, und jeder Build nimmt nur die für sein Ziel.',
    '**Native dependency resolution.** Packages declare their native dependencies, so they are built and linked in the right order.':
        '**Auflösung nativer Abhängigkeiten.** Pakete deklarieren ihre nativen Abhängigkeiten, sodass sie in der richtigen Reihenfolge gebaut und gelinkt werden.',
    '**A reproducible package contract.** Library recipes pin upstream versions, source hashes and licenses.':
        '**Ein reproduzierbarer Paketvertrag.** Bibliotheksrezepte legen Upstream-Versionen, Quell-Hashes und Lizenzen fest.',
    '**No hand-written binding glue.** Functions, classes, enums, containers and standard-library types bind from the header you already have.':
        '**Kein handgeschriebener Binding-Code.** Funktionen, Klassen, Enums, Container und Typen der Standardbibliothek werden aus der Header-Datei, die du schon hast, in JavaScript verfügbar.',
    '**C++ and Rust.** Import your own sources, a `cargo:` crate or a native package the same way.':
        '**C++ und Rust.** Importiere deinen eigenen Quellcode, ein `cargo:`-Crate oder ein natives Paket auf dieselbe Weise.',
    '**First-party integrations and libraries.** Bundler plugins rebuild only what changed, and prebuilt libraries bring GDAL, SQLite, OpenSSL, GEOS, PROJ and more.':
        '**Eigene Integrationen und Bibliotheken.** Bundler-Plugins bauen nur neu, was sich geändert hat, und vorkompilierte Bibliotheken bringen GDAL, SQLite, OpenSSL, GEOS, PROJ und weitere mit.',
    'When you may not need it': 'Wann du es vielleicht nicht brauchst',
    'A narrower problem may have a simpler answer:': 'Ein engeres Problem hat vielleicht eine einfachere Antwort:',
    "A Node.js project whose Node-API packages already do what it needs can keep them: one of crossbind's libraries is no reason by itself to replace them.":
        'Ein Node.js-Projekt, dessen Node-API-Pakete bereits tun, was es braucht, kann sie behalten: Eine Bibliothek von crossbind ist für sich allein kein Grund, sie zu ersetzen.',
    "An Electron app can stay on Electron and take its C++ through crossbind as a Node-API addon in its main process ([Electron](/guide/electron/)). A crossbind app runs its page in the system's webview, with no Node.js in it.":
        'Eine Electron-App kann bei Electron bleiben und ihr C++ über crossbind als Node-API-Add-on in ihrem Hauptprozess nutzen ([Electron](/guide/electron/)). Eine crossbind-App führt ihre Seite in der Webview des Systems aus, ohne Node.js darin.',
    'A small C module for the browser alone may need only Emscripten.':
        'Ein kleines C-Modul nur für den Browser braucht vielleicht nur Emscripten.',
    'A service your app calls may be simpler than shipping a large native library to every client.':
        'Ein Dienst, den deine App aufruft, ist vielleicht einfacher, als eine große native Bibliothek an jeden Client auszuliefern.',
    'Limits worth knowing': 'Grenzen, die du kennen solltest',
    'Browser OPFS needs `useWorker: true`: browsers give synchronous file access only in workers.':
        'OPFS im Browser braucht `useWorker: true`: Browser erlauben synchronen Dateizugriff nur in Workern.',
    "Browser multithread builds (`runtime: 'mt'`) need COOP/COEP headers in production. The thread pool has two workers by default; its size is configurable.":
        "Multithread-Builds für den Browser (`runtime: 'mt'`) brauchen in der Produktion die COOP/COEP-Header. Der Thread-Pool hat standardmäßig zwei Worker; seine Größe ist konfigurierbar.",
    'Edge runtimes such as Cloudflare Workers run single-threaded with an in-memory filesystem: no workers, no OPFS.':
        'Edge-Laufzeitumgebungen wie Cloudflare Workers laufen mit einem Thread und einem Dateisystem im Arbeitsspeicher: keine Worker, kein OPFS.',
    'Android builds link whole archives: unused code is not dropped there.':
        'Android-Builds linken ganze Archive: Ungenutzter Code wird dort nicht entfernt.',
    'iOS and macOS builds need Xcode on a Mac, and iOS also CocoaPods. Rust for those platforms needs a local cargo. WASI commands need wasmtime on PATH.':
        'Builds für iOS und macOS brauchen Xcode auf einem Mac, iOS zusätzlich CocoaPods. Rust für diese Plattformen braucht ein lokales cargo. WASI-Befehle brauchen wasmtime im PATH.',
    'crossbind makes no general performance guarantee: speed depends on the workload, the runtime and the data that crosses the native boundary, and a hand-written loop in JIT JavaScript can match the same algorithm in Wasm. [Published comparisons](/compare/) include their method and raw results.':
        'crossbind gibt kein allgemeines Leistungsversprechen: Die Geschwindigkeit hängt von der Aufgabe, der Laufzeitumgebung und den Daten ab, die die Grenze zum nativen Code überqueren, und eine handgeschriebene Schleife in JIT-kompiliertem JavaScript kann mit demselben Algorithmus in Wasm mithalten. [Veröffentlichte Vergleiche](/compare/) enthalten ihre Methode und die Rohdaten.',
    'crossbind 2.0 is in beta: prereleases carry no compatibility guarantee until the first stable release.':
        'crossbind 2.0 ist in der Beta: Vorabversionen haben bis zur ersten stabilen Version keine Kompatibilitätsgarantie.',
    'Every option and default is in [Configuration](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) and [CLI](/reference/cli/).':
        'Jede Option und jeder Standardwert steht unter [Konfiguration](/reference/config/crossbind-config/), [Runtime-API](/reference/js/init-native/) und [CLI](/reference/cli/).',
    'Where to next': 'Wie geht es weiter',
    '[Quick start](/guide/quick-start/): from an empty folder to a running app.':
        '[Schnellstart](/guide/quick-start/): von einem leeren Ordner zu einer laufenden App.',
    '[Tutorial](/tutorial/): short steps that run in your browser, with nothing to install.':
        '[Tutorial](/tutorial/): kurze Schritte, die in deinem Browser laufen, ohne Installation.',
    '[C++](/guide/cpp/): the rules your headers follow, and the type table.':
        '[C++](/guide/cpp/): die Regeln für deine Header-Dateien und die Typentabelle.',
    '[Troubleshooting](/guide/troubleshooting/): the most common errors and their fixes.':
        '[Fehlerbehebung](/guide/troubleshooting/): die häufigsten Fehler und ihre Lösungen.',
    Guide: 'Leitfaden',
    Platform: 'Plattform',
};
