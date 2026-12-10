// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in German, keyed by its English.
export default {
    'crossbind build': 'crossbind build',
    build: 'build',
    "Compiles the project's native code for each platform, architecture and runtime.":
        'Kompiliert den nativen Code des Projekts für jede Plattform, Architektur und Laufzeit.',
    "`crossbind build` compiles the project's native code. Bundler plugins and React Native run it for you.":
        '`crossbind build` kompiliert den nativen Code des Projekts. Bundler-Plugins und React Native führen es für dich aus.',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32` oder `host` für die Desktop-Plattform dieses Rechners.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android` und `ios`; Desktop-Plattformen werden nur gebaut, wenn sie genannt sind',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` oder `x64`.',
    'every arch but `wasm64`': 'jede Architektur außer `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (ein Thread) oder `mt` (mehrere Threads).',
    both: 'beide',
    '`release` or `debug`.': '`release` oder `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'Die zu erzeugenden Binärdateien: `browser`, `edge`, `node`, `native`, `wasi`, `http` oder `app`. Siehe unten.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` aus `crossbind.config.js`; ohne diesen Wert nur die Archive',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'Baut alle Abhängigkeiten (`all`) oder die genannten (durch Kommas getrennt) aus dem Quellcode nach `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` tut dasselbe.',
    'the prebuilt dependencies': 'die vorkompilierten Abhängigkeiten',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'Macht außerdem verfügbar, was das JavaScript der App importiert, in einem `browser`-Modul und schreibt `browser/imports.json`, für eine Seite, die ihre Importe selbst auflöst, wie es der Playground tut. Mit einem Bundler erledigt das das Plugin.',
    'a `browser` module binds only the headers in `paths.native`':
        'ein `browser`-Modul macht nur die Header-Dateien in `paths.native` verfügbar',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'Eine Listenoption nimmt Kommas oder Wiederholungen an: `-p darwin,linux` oder `-p darwin -p linux`. Nicht jede Kombination existiert: `android`, `ios` und die Desktop-Plattformen bauen nur `mt`, `wasi` und `edge` laufen mit einem Thread, und `ios` und `darwin` werden nur auf einem Mac gebaut (anderswo werden sie übersprungen).',
    'What `-e` makes on each platform:': 'Was `-e` auf jeder Plattform erzeugt:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'Auf `wasm`: `browser`, `edge` und `node` erzeugen jeweils ein Modul und seinen Loader.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'Auf einer Desktop-Plattform: `node` erzeugt ein Node-API-Add-on, `native` eine ausführbare Datei.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'Auf `wasi`: `wasi` erzeugt einen Befehl, `http` eine wasi:http-Komponente.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'Auf jeder App-Plattform: `app` erzeugt die App ohne ihre Seite, die `app build` hinzufügt. Auf `darwin`, `linux` und `win32` ist das die App selbst, auf `ios` und `android` ein Xcode- oder Gradle-Projekt.',
    'Android and iOS take no other value: React Native links their archives.':
        'Android und iOS nehmen keinen anderen Wert an: React Native linkt ihre Archive.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'Mehr unter [Browser](/guide/browser/), [Node.js](/guide/node/) und [Ausführbare Dateien](/guide/executables/).',
    '**What it touches:**': '**Auswirkungen:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'Jeder Schritt läuft in einem Container des festgelegten Toolchain-Images oder dort, wohin [Remote-Builds](/guide/remote-builds/) ihn schicken. `ios` und `darwin` kompilieren mit Xcode auf dem Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'Er schreibt den Cache in `.crossbind/`, den Ausgabeordner (`paths.output`, standardmäßig `.crossbind/build`) und gemeinsame Caches in `~/.crossbind/cache/`, die sich löschen lassen, solange kein Build läuft; ein `DOCKER_EXEC`-Container wird danach neu erstellt.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'Ein Projekt mit Conan-Paketen oder Crates bekommt `conan.lock` und `crossbind.cargo.lock` neben seiner Konfiguration.',
    'It downloads the crates, Conan packages and sources a build needs.':
        'Er lädt die Crates, Conan-Pakete und Quellen herunter, die ein Build braucht.',
};
