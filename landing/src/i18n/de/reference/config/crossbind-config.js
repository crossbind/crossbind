// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in German, keyed by its English.
export default {
    Configuration: 'Konfiguration',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'Alles, was crossbind.config.js deklarieren kann, und wie seine Pfade aufgelöst werden.',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        'Die Datei `crossbind.config.js` liegt im Stammverzeichnis deines Projekts und konfiguriert den Build. Laufzeitoptionen gehören stattdessen in `initNative(opts)`. Die meisten Projekte brauchen nur die Zeilen unten.',
    'The minimum': 'Das Minimum',
    'Always set paths.config': 'Setze immer paths.config',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        'Relative Pfade werden von dieser Datei aus aufgelöst. Ohne diesen Wert sucht ein Build, der aus einem anderen Ordner gestartet wird, deinen Quellcode am falschen Ort.',
    'Identity and extensions': 'Identität und Erweiterungen',
    'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.':
        'Benennt die Ausgabe, `lib<name>.a` und `<name>.xcframework`, und die Browser-Ordner `/opfs/<name>/` und `/memfs/<name>/`.',
    'your package name, else `crossbindsample`': 'dein Paketname, sonst `crossbindsample`',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package's `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).":
        'Bibliotheken, Paketquellen, Sprachen und die Erweiterungen einer App, jeweils die `crossbind.extension.js` ihres Pakets, aufgerufen mit ihren Optionen, die `crossbind add` installiert und einträgt. Die eigenen Bibliotheken einer Bibliothek kommen mit, und eine Multithread-Bibliothek macht deinen Build zu `mt` ([Threads und Worker](/guide/threads/#mt)). `cpp({ … })` macht deine eigenen C- und C++-Header-Dateien verfügbar ([unten](#cpp)), `cargo({ … })` enthält die Crates, die `cargo:` importiert, und `conan({ … })` die Pakete, die `conan:` importiert: siehe [Rust](/guide/rust/) und [Conan](/guide/conan/). Eine Erweiterung kann auch in der Konfiguration selbst geschrieben werden, als Objekt der Form, die die `crossbind.extension.js` eines Pakets liefert ([Deskriptor und Rollen](/reference/extension-api/descriptor/)).',
    "The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind's own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.":
        'Die Bibliotheken und Erweiterungen, die das Projekt weglässt, nach Name: eine Bibliothek, die sein Graph linken würde, eine Erweiterung, die der Graph mitbringt, oder eine der eigenen von crossbind, die eine App hat, etwa `menu`, mit dem, was die Seite davon aufruft, ihren Befehlen, Stores und Installern. Eine App-Option, die eine davon liest, bricht den Build ab. Wird nur im gerade gebauten Projekt gelesen.',
    none: 'keine',
    "The libraries the project builds from source otherwise than their recipes say, by name, with the recipe's keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library's feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal's call. Read in the project being built alone: in a library's own build, one that changes a dependency is reported, and stops the build npm runs before publishing.":
        "Die Bibliotheken, die das Projekt anders aus dem Quellcode baut, als ihre Rezepte es vorsehen, nach Name, mit den Schlüsseln des Rezepts, etwa `zlib: { rebuild: true }` oder `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: siehe [Aus dem Quellcode neu bauen](/guide/prebuilt-libraries/#rebuild) und [Einen Build anpassen](/guide/customizing-a-build/). Ein Feature einer Bibliothek, das ihr Autor weggelassen hat, gehört ebenfalls hierher, etwa `gdal: { features: { gpsbabel: { getBuildParams } } }`, das das Projekt im Aufruf von gdal einschaltet. Wird nur im gerade gebauten Projekt gelesen: Im eigenen Build einer Bibliothek wird eines, das eine Abhängigkeit ändert, gemeldet und bricht den Build ab, den npm vor dem Veröffentlichen ausführt.",
    "`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project's targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).":
        '`crossbind add <package>` installiert eine Erweiterung und trägt sie in `extensions` ein; bei einer Bibliothek installiert es auch die Plattformpakete der Ziele des Projekts. Die Erweiterungen, die eine Erweiterung mitbringt, kommen mit, in einem Graphen aus dieser Liste, dessen Regeln unter [Der Graph](/reference/extension-api/libraries/#the-graph) stehen.',
    "A library's features are its optional parts: a list turns them on, as `gdal({ features: ['jpeg2000'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.":
        "Die Features einer Bibliothek sind ihre optionalen Teile: Eine Liste schaltet sie ein, etwa `gdal({ features: ['jpeg2000'] })`, und `{ curl: false }` schaltet eines aus. Eine vorkompilierte Bibliothek, der fehlt, was der Graph verlangt, wird einmal aus dem Quellcode gebaut, mit allem, was jeder Deklarierende verlangt hat.",
    "A package source takes its packages as its call's parameters: `conan` a version, a Conan range such as `'[>=1.3 <2]'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).":
        "Eine Paketquelle nimmt ihre Pakete als Parameter ihres Aufrufs an: `conan` eine Version, einen Conan-Bereich wie `'[>=1.3 <2]'` oder `{ version, options }` und `cargo` eine Version oder `{ version, features, defaultFeatures }`, wobei es `rust` mitbringt. Eine Bibliothek oder eine Erweiterung deklariert ihre eigenen Pakete genauso, jede Quelle führt zusammen, was ihr übergeben wird, und das Projekt entscheidet, wo sich zwei widersprechen. Ein nicht deklarierter `conan:`- oder `cargo:`-Import bricht den Build ab. Ihre Optionen: [conan()](/reference/extension-options/conan/) und [rust() und cargo()](/reference/extension-options/rust/).",
    Paths: 'Pfade',
    'Always `import.meta.url`.': 'Immer `import.meta.url`.',
    'The project root.': 'Das Stammverzeichnis des Projekts.',
    'the folder of `config`, else the current folder': 'der Ordner von `config`, sonst der aktuelle Ordner',
    'A root above the project, for a monorepo (see below).':
        'Ein Stammverzeichnis oberhalb des Projekts, für ein Monorepo (siehe unten).',
    'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.':
        'Die C++-Quellwurzeln, **ein Array**. Ihre Reihenfolge bestimmt den Vorrang beim Include. `cpp()` findet hier Header-Dateien und SWIG-Module, sofern seine `paths` nichts anderes sagen.',
    'The build cache.': 'Der Build-Cache.',
    'The staging folder.': 'Der Staging-Ordner.',
    'Where the built files go.': 'Wohin die gebauten Dateien kommen.',
    'the same as `build`': 'wie `build`',
    'The path of `CMakeLists.txt`. Set it only when your layout differs.':
        'Der Pfad von `CMakeLists.txt`. Setze ihn nur, wenn dein Layout abweicht.',
    'They resolve in this order:': 'Sie werden in dieser Reihenfolge aufgelöst:',
    'With `paths.config`, `paths.project` defaults to its folder.':
        'Mit `paths.config` ist `paths.project` standardmäßig dessen Ordner.',
    'A `paths.project` given resolves to an absolute path.':
        'Ein angegebenes `paths.project` wird zu einem absoluten Pfad aufgelöst.',
    'With neither, the project is the current folder.': 'Ohne beides ist das Projekt der aktuelle Ordner.',
    'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.':
        'Jeder andere Pfad, `base`, `cache`, `build`, `output`, `native` und `cmake`, wird dann gegen `paths.project` aufgelöst.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker sieht nichts oberhalb des Projektordners. Richte in einem Monorepo `base` auf das Stammverzeichnis des Repositorys:',
    'C and C++ headers': 'C- und C++-Header-Dateien',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'Deine eigenen Header-Dateien werden über `cpp` aus `@crossbind/extension-cpp` gebunden, das `crossbind add @crossbind/extension-cpp` installiert und listet. Eine Bibliothek, die Header-Dateien ausliefert, bringt es mit, sodass ein Projekt, das nur die Header-Dateien seiner Bibliotheken importiert, nichts weiter listet. Seine Einstellungen sind die Optionen seines Aufrufs:',
    '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.':
        '[cpp()](/reference/extension-options/cpp/) führt jede Option mit ihrem Standardwert auf.',
    Target: 'Ziel',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).":
        "`target` grenzt ein, was gebaut wird. Die meisten Projekte setzen nur `runtime`: `'st'` (der Standard) oder `'mt'`. `mt` stellt mehr Anforderungen an den Server; siehe [Threads und Worker](/guide/threads/).",
    "`'st'`, single-threaded, or `'mt'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser's production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `'mt'` makes it `'mt'`.":
        "`'st'`, Single-Thread, oder `'mt'`, Multithread-wasm, das `SharedArrayBuffer` und damit COOP/COEP-Header in der Produktion eines Browsers braucht ([Threads und Worker](/guide/threads/)). Eine Bibliothek aus `extensions`, die `'mt'` ist, macht es zu `'mt'`.",
    "The binary a build makes: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` or `'app'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `'node'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `'native'` an executable on those four. Under `-p wasi`, `'wasi'` is a command and `'http'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `'app'` is an app's host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin's build the app's ([Apps](/guide/apps/)).":
        "Die Binärdatei, die ein Build erstellt: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` oder `'app'`. Meist nicht gesetzt: Die Bundler-Plugins wählen ihre eigene, und auf der Kommandozeile wählt `-e` eine oder mehrere und hat Vorrang. Ohne beides erstellt `crossbind build` nur die statischen Archive in `<paths.output>/prebuilt/<target>/`. `'node'` ist unter `-p wasm` ein wasm-Modul und unter `-p darwin`, `linux`, `linuxmusl` oder `win32` ein Node-API-Add-on, und `'native'` auf diesen vier eine ausführbare Datei. Unter `-p wasi` ist `'wasi'` ein Befehl und `'http'` eine wasi:http-Dienstkomponente ([Ausführbare Dateien und WASI](/guide/executables/)). `'app'` ist unter `-p darwin` oder `linux` der Host einer App, unter `-p ios` ein Xcode-Projekt und unter `-p android` ein Gradle-Projekt; hier gesetzt, macht es auch den Build des Vite-Plugins zu dem der App ([Apps](/guide/apps/)).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Einstellungen nur für bestimmte Ziele. Ein Eintrag gilt, wenn jedes Feld, das er setzt (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`), zum Ziel passt.',
    'An entry applies where each of these it sets matches:':
        'Ein Eintrag gilt dort, wo jeder dieser Werte passt, die er setzt:',
    "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` or `'win32'`":
        "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` oder `'win32'`",
    "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` or `'x64'`":
        "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` oder `'x64'`",
    "`'st'` or `'mt'`": "`'st'` oder `'mt'`",
    "`'release'` or `'debug'`": "`'release'` oder `'debug'`",
    "`'browser'`, `'node'` or `'edge'`": "`'browser'`, `'node'` oder `'edge'`",
    'And its `specs`:': 'Und seine `specs`:',
    'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).':
        'Compiler-Flags für die Quellen, die crossbind selbst kompiliert ([Überschreibungspunkte](/reference/config/overrides/)).',
    '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.':
        '`-s`- und `-O`-Flags für emcc, nur unter wasm. Sie folgen auf das standardmäßige `-O3`, daher hat `-Oz` oder `-Os` Vorrang.',
    "Flags added to the link of a wasi command, on platform `'wasi'` alone ([Executables and WASI](/guide/executables/)).":
        "Flags, die dem Linken eines wasi-Befehls hinzugefügt werden, nur auf der Plattform `'wasi'` ([Ausführbare Dateien und WASI](/guide/executables/)).",
    "The system libraries the native link of an addon, an executable or an app needs, on every platform but `'wasm'` and `'wasi'`. Dependencies' flags add up.":
        "Die Systembibliotheken, die das native Linken eines Add-ons, einer ausführbaren Datei oder einer App braucht, auf jeder Plattform außer `'wasm'` und `'wasi'`. Die Flags der Abhängigkeiten summieren sich.",
    "Environment variables of the running module. A value may be a function of `(state, target)`, and the app's value wins over a dependency's.":
        'Umgebungsvariablen des laufenden Moduls. Ein Wert kann eine Funktion von `(state, target)` sein, und der Wert der App hat Vorrang vor dem einer Abhängigkeit.',
    "Data files bundled into the `.data` preload, as `{ 'src-dir': 'dest-dir' }`.":
        "Datendateien, die in den `.data`-Preload gebündelt werden, etwa `{ 'src-dir': 'dest-dir' }`.",
    '`.a` names left off the link line.': '`.a`-Namen, die aus der Link-Zeile weggelassen werden.',
    "On platform `'wasi'`, `env` and `data` are also the runtime contract of a `-bin` command's runner: data folders become `--dir` preopens, and `env` the guest's environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.":
        "Auf der Plattform `'wasi'` sind `env` und `data` auch der Laufzeitvertrag des Runners eines `-bin`-Befehls: Datenordner werden zu `--dir`-Preopens und `env` zur Umgebung des Gasts, wobei `_CROSSBIND_DATA_PATH_` für das eingebundene `/data` steht.",
    'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).':
        'Sein häufigster Einsatz, das Ausliefern von Datendateien, hat eine eigene Seite: [Datendateien](/guide/data-files/).',
    App: 'App',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` in `extensions` beschreibt eine App (`target: { runtimeEnv: 'app' }`) über ihre Optionen: ihren Namen, ihre ID, ihr Symbol und ihr Fenster, die Links, die sie öffnen, und die Gründe, die sie für Geräte angibt. [App-Einstellungen](/reference/app/window/) führt jede Option auf. `extensions` führt auch die anderen Erweiterungen der App auf, jede mit ihren Optionen aufgerufen, etwa `updater({ url, publicKey })`.",
    'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.':
        'Eine an `app()` übergebene Option, die weder crossbind noch eine in der Konfiguration eingetragene Erweiterung liest, bricht den Build ab.',
    Export: 'Export',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` zählt nur, wenn du ein Paket veröffentlichst: Es beschreibt, was dessen Nutzer erhalten.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).":
        "`'cmake'` für C und C++. Ein Rust-Crate listet stattdessen `rust({ crate: '.' })` in seinen `extensions` ([Pakete veröffentlichen](/guide/publishing-a-library/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Die Basisnamen der `.a`-Dateien, die der Build erzeugt, einer je Eintrag.',
    'The include and library folder names inside `dist`.': 'Die Namen der Include- und Bibliotheksordner in `dist`.',
    "By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package's own config, for members that register themselves from static initializers and must never be dropped.":
        'Standardmäßig wird nur das generierte Bridge-Archiv ganz gelinkt, und jedes andere Archiv wird auf das gekürzt, was die Bridge erreicht. `true` linkt jedes Archiv ganz: in einer App das ältere Layout; in der eigenen Konfiguration eines Pakets für Member, die sich über statische Initialisierer selbst registrieren und nie wegfallen dürfen.',
    'A library of its own C++:': 'Eine Bibliothek aus eigenem C++:',
    'TypeScript output': 'TypeScript-Ausgabe',
    "`'sync'` types the bindings as they are. `'promise'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).":
        "`'sync'` typisiert die Bindings, wie sie sind. `'promise'` umhüllt jeden generierten Rückgabetyp mit `Promise<...>`, für eine App, die mit `initNative({ useWorker: true })` läuft, oder eine andere asynchrone Bridge, bei der jeder Aufruf später aufgelöst wird. Konstruktoren bleiben in beiden Fällen synchron typisiert: Schreibe `await new X(...)`, was in einer synchronen Laufzeitumgebung nichts tut und unter einem Worker nötig ist ([TypeScript](/reference/js/typescript/)).",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Beim Veröffentlichen von Paketen: schreibt eine `.d.ts`-Datei über die öffentlichen Header-Dateien und richtet `package.json` ein, sodass Importe von `<pkg>/<any>.h` Typen bekommen.',
    'The rest': 'Der Rest',
    "The endings of C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Die Endungen von C- und C++-Quellen; die von Header-Dateien und SWIG-Modulen gehören zu cpp ([oben](#cpp)).',
    'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.':
        'Setze es nicht hier: Build-Hooks gehören in [crossbind.build.js](/reference/config/crossbind-build/), das hier zusammengeführt wird.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Überschreibt die Prüfung, ob ein Ziel aktiviert ist, die standardmäßig fragt, ob seine Ausgabe existiert.',
    "The git tag a published package's source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package's own; a project that tags each release once writes `'v{version}'`. The tag must exist where the repository is public.":
        "Das Git-Tag, auf dem der Quellcode eines veröffentlichten Pakets steht und auf das die Schritte zum Neulinken einer LGPL-Bibliothek verweisen, etwa `{repository}/tree/{tag}`. `{name}` und `{version}` sind die des Pakets; ein Projekt, das jede Version einmal taggt, schreibt `'v{version}'`. Das Tag muss dort existieren, wo das Repository öffentlich ist.",
    'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).':
        'Der eigene WASI-Befehl des Projekts als npm-Befehl: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` macht das `main()` aus `src/native`, das `crossbind build -p wasi -e wasi` baut, zum npm-Befehl `wordfreq-wasi`. Es braucht `paths: { output: \'dist\' }` und in `package.json` `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Ausführbare Dateien und WASI](/guide/executables/)).',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).':
        'Einstellungen des Rechners (Runner, Xcode-Team, lokales wasi-sdk) gehören in `~/.crossbind/config.json`, nie in die Konfiguration des Projekts. Wenn mehr als eine Ebene eine Einstellung ändern kann, verwende die höchste: siehe [Überschreibungspunkte](/reference/config/overrides/).',
    'Not in this file: runtime options': 'Nicht in dieser Datei: Laufzeitoptionen',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` in `crossbind.config.js` bewirkt nichts. Laufzeitoptionen gehören in `initNative`:',
    'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).':
        'Jede Option steht unter [Runtime-API](/reference/js/init-native/#options). Die, die das Verhalten am stärksten ändern: [Threads und Worker](/guide/threads/) und [Dateien](/guide/files/).',
};
