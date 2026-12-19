// The guide's "How it works" page (src/guide/pages/how-it-works.js) in German, keyed by its English.
export default {
    'How it works': 'Funktionsweise',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.':
        'Was beim Bauen passiert: Ziele, Bridges, die Grenze der Toolchain und der Cache.',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        'Du rufst den Compiler nie selbst auf, daher hilft es zu wissen, was ein crossbind-Build tut, von `crossbind build` bis zu den Dateien, die dein Bundler aufnimmt.',
    'The pipeline': 'Die Pipeline',
    '**Config.** `crossbind.config.js` is read and merged with the extensions listed by the project and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**Konfiguration.** Die Datei `crossbind.config.js` wird gelesen und mit den Erweiterungen, die das Projekt aufführt, und den lokalen Einstellungen in `~/.crossbind/config.json` zusammengeführt. Abhängigkeiten von Abhängigkeiten kommen mit; nutzt eine davon mehrere Threads, baut das Projekt `mt`.',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, threading, output, buildType}` combinations this machine can build.':
        '**Ziele.** CLI-Optionen grenzen die Zielmatrix auf die Kombinationen aus `{platform, arch, threading, output, buildType}` ein, die dieser Rechner bauen kann.',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        '**Bibliothek.** Je Ziel kompiliert dein C++ mit CMake oder configure zu einer statischen Bibliothek: in Docker für wasm, Android und WASI, über Xcode für iOS.',
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        '**Bridges.** Jede importierte Header-Datei wird zu einer Bridge-Quelldatei, die ihre Bindings registriert; dadurch erscheinen Klassen und Funktionen in JavaScript.',
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and for iOS, Xcode links the archives the build lists.":
        '**Linken.** Die Archive werden in das wasm-Modul oder den WASI-Befehl gelinkt, das Archiv eines Rust-Crates wird bereitgestellt, und für iOS linkt Xcode die Archive, die der Build auflistet.',
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**Loader.** Der JavaScript-Loader für die Laufzeitumgebung wird neben die Binärdatei geschrieben.',
    'Targets are the unit of work': 'Ziele sind die Arbeitseinheit',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        'Alles nach der Konfiguration geschieht je Ziel, und das Ziel steht in jedem Dateinamen: `myapp-wasm-wasm32-st-release.browser.js` sind Plattform, Architektur, Laufzeit, Build-Typ und Laufzeitumgebung. So lassen sich `st`- und `mt`-Builds nicht verwechseln, und wer sie in einem Bundle mischt, bekommt einen deutlichen Fehler.',
    'The JavaScript runtime layer': 'Die JavaScript-Laufzeitschicht',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        'Der Loader besteht aus einem Kern mit einem kleinen Adapter je Umgebung: wie Dateien gefunden werden (URLs im Browser, das Dateisystem in Node.js und in Edge-Laufzeitumgebungen), OPFS und das Einbinden von Dateien im Browser sowie die Bridge zu einem Worker. So verhält sich `initNative()` überall gleich.',
    'Where the toolchain lives': 'Wo die Toolchain läuft',
    Target: 'Ziel',
    'Runs in': 'Läuft in',
    Needs: 'Braucht',
    'wasm, Android': 'wasm, Android',
    'the digest-pinned Docker image': 'dem per Digest festgelegten Docker-Image',
    Docker: 'Docker',
    WASI: 'WASI',
    'Docker, or a local wasi-sdk when configured': 'Docker oder einem lokalen wasi-sdk, wenn konfiguriert',
    'Docker or wasi-sdk 34+': 'Docker oder wasi-sdk 34+',
    iOS: 'iOS',
    'the host': 'dem eigenen Rechner',
    'macOS, Xcode, CocoaPods': 'macOS, Xcode, CocoaPods',
    Rust: 'Rust',
    "Rust's tool image beside the platform's; the host for iOS and macOS":
        'Rusts Tool-Image neben dem der Plattform; für iOS und macOS der Host',
    'Docker; on a Mac, the cargo toolchain': 'Docker; auf einem Mac die cargo-Toolchain',
    "Docker sees the project's workspace root, the nearest folder up with a `pnpm-workspace.yaml` or a `package.json` that has `workspaces`, else the project folder, and each package linked in from outside it, read-only.":
        'Docker sieht die Workspace-Wurzel des Projekts – den nächstgelegenen Ordner aufwärts mit einer `pnpm-workspace.yaml` oder einer `package.json` mit `workspaces`, sonst den Projektordner – und jedes Paket, das von außerhalb eingebunden ist, schreibgeschützt.',
    'Cache and rebuilds': 'Cache und erneute Builds',
    Path: 'Pfad',
    'What it holds': 'Inhalt',
    'Safe to delete': 'Löschbar',
    "build cache: CMake output, the project's own archive, generated bridges, generated types":
        'Build-Cache: CMake-Ausgabe, das eigene Archiv des Projekts, generierte Bridges, generierte Typen',
    'yes; the next build remakes it': 'ja; der nächste Build erzeugt ihn neu',
    "a library's static archive and headers, which other packages link against":
        'das statische Archiv und die Header-Dateien einer Bibliothek, gegen die andere Pakete linken',
    'yes, but dependents must rebuild': 'ja, aber abhängige Pakete müssen neu gebaut werden',
    'what your app loads': 'was deine App lädt',
    yes: 'ja',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        'Ein Build wird übersprungen, wenn seine Ausgabe neuer ist als der Quellcode. Im Entwicklungsmodus bauen die Bundler-Plugins neu, wenn sich eine `.h`- oder `.cpp`-Datei ändert.',
    'When a change is not picked up': 'Wenn eine Änderung nicht übernommen wird',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `nativeDir` does not point where you think it does.':
        'Starte zuerst den Entwicklungsserver neu. Ein veraltetes Artefakt bedeutet fast immer, dass der Quellcode älter ist als die Ausgabe oder `nativeDir` nicht dorthin zeigt, wo du denkst.',
    'The override hierarchy': 'Die Hierarchie der Überschreibungen',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        'Um zu ändern, was der Build tut, nutze die **höchste** Ebene, die funktioniert: Je höher die Ebene, desto weniger vom Build liegt in deiner Verantwortung.',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        'Eingrenzen, welche Ziele gebaut werden: `target.{platform, arch, runtime, buildType}`.',
    'Compiler and linker options: `compileFlags` and `linkFlags` take lists or functions of the target.':
        'Compiler- und Linker-Optionen: `compileFlags` und `linkFlags` nehmen Listen oder Funktionen des Ziels.',
    'Project-wide: `extensions`, `overrides`, `without`, `platforms`, `output`.':
        'Projektweit: `extensions`, `overrides`, `without`, `platforms`, `output`.',
    'Package authoring: `library.recipe` hooks - source fetch, patches, build parameters, extra libs.':
        'Paketerstellung: Hooks in `library.recipe` – Abruf des Quellcodes, Patches, Build-Parameter, zusätzliche Bibliotheken.',
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        'Rechnerweit: `~/.crossbind/config.json` (Runner, Xcode-Team, lokales wasi-sdk).',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        'Die Ebenen eins bis drei stehen in [Konfiguration](/reference/config/crossbind-config/), die vierte in [Pakete veröffentlichen](/guide/publishing-a-library/#build-hooks). Jede Ebene vollständig: [Überschreibungspunkte](/reference/config/overrides/).',
};
