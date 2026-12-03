// The Libraries page (src/ports/pages.js) and the frame every library's page shares, its install tabs
// (src/ports/platforms.js) and target labels (src/ports/catalog.js), in German, keyed by the English.
export default {
    '`wasm32`, single-threaded and multi-threaded': '`wasm32`, mit einem Thread und mit mehreren Threads',
    '`arm64-v8a` devices and the `x86_64` emulator': '`arm64-v8a`-Geräte und der `x86_64`-Emulator',
    '`arm64` devices and simulators': '`arm64`-Geräte und -Simulatoren',
    macOS: 'macOS',
    '`arm64` and `x64`, macOS 11 or later': '`arm64` und `x64`, macOS 11 oder neuer',
    Linux: 'Linux',
    '`x64` and `arm64`, glibc 2.28 or later': '`x64` und `arm64`, glibc 2.28 oder neuer',
    'Linux (musl)': 'Linux (musl)',
    '`x64` and `arm64`, musl 1.2.5 or later': '`x64` und `arm64`, musl 1.2.5 oder neuer',
    Windows: 'Windows',
    '`x64` and `arm64`, Windows 10 or later': '`x64` und `arm64`, Windows 10 oder neuer',
    '`wasm32-wasip3`, single-threaded': '`wasm32-wasip3`, mit einem Thread',
    'Built for': 'Gebaut für',
    'Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.':
        'Läuft in Browsern; Node.js und Edge-Laufzeitumgebungen nutzen dasselbe Paket. Gebaut für {builds}.',
    'crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.':
        'crossbind selbst kommt mit deinem Bundler-Plugin; [Bundler-Plugins]({href}) behandelt Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun und Next.js.',
    'Prebuilt addon': 'Vorkompiliertes Add-on',
    'The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.':
        'Das vorkompilierte Paket braucht keinen Build: npm installiert das Add-on des Rechners, und jedes Binding ist ein Export.',
    'The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.':
        'Das `-wasm`-Paket läuft auch in Node.js, als eine Datei für jede Plattform und ohne nativen Build. Starte Node über crossbind, dann wird gebaut, sobald sich die nativen Importe ändern.',
    '[Node.js]({href}#wasm) has the build a deployed app starts with.':
        '[Node.js]({href}#wasm) zeigt den Build, mit dem eine bereitgestellte App startet.',
    'With C++ of your own': 'Mit eigenem C++',
    'Build the addon': 'Das Add-on bauen',
    'Your own headers and the library build into one addon. Install the platform packages you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.':
        'Deine eigenen Header-Dateien und die Bibliothek werden zu einem Add-on gebaut. Installiere die Plattformpakete, die du auslieferst; das Add-on und sein Loader, `dist/<name>.native.cjs`, landen in `dist`.',
    "`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.":
        '`-p host` baut für die Plattform dieses Rechners. [Node.js]({href}#addon) zeigt den ganzen Ablauf.',
    'Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.':
        'Cloudflare Workers und die Edge-Laufzeitumgebungen, die ihrem Modell folgen, führen das `-wasm`-Paket mit einem Thread aus, ohne Worker und ohne OPFS. Ein Worker hat kein Bundler-Plugin, daher erreicht er {name} über eine eigene Header-Datei in `src/native`.',
    "A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.":
        'Ein kostenloser Worker bekommt 10 ms CPU-Zeit pro Anfrage, und jeder Tarif begrenzt die Größe eines Workers: Prüfe die `.wasm` der Bibliothek gegen das Limit deines Tarifs. [Edge]({href}#cloudflare-workers) enthält den Rest.',
    'WASI 0.3': 'WASI 0.3',
    'Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.':
        'Spin, wasmCloud und `wasmtime serve` führen eine HTTP-Komponente aus, also eine, die `wasi:http/handler` exportiert: einen eigenen Handler in `src/native`, in den {name} aus dem `-wasi`-Paket gelinkt ist.',
    'The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.':
        'Der Handler bekommt jede Anfrage mit ihrem ganzen Body. [Edge]({href}#http) beschreibt, was er schon kann und was noch nicht.',
    "Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js.":
        'Der Hauptprozess von Electron lädt dasselbe Node-API-Add-on wie Node.js, ohne Neubau für jede Electron-Version. Lade es dort und gib dem Fenster seine Ergebnisse über IPC; das Fenster hat kein Node.js.',
    "A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.":
        "Eine paketierte App hält das Add-on und seine Daten außerhalb des asar-Archivs, wo nativer Code sie lesen kann: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) zeigt die ganze Einrichtung.",
    'Built for {platform} {builds}.': 'Gebaut für {platform} ({builds}).',
    'Built for {platform} {builds}, and {other} {otherBuilds}.':
        'Gebaut für {platform} ({builds}) und {other} ({otherBuilds}).',
    'The whole flow, Expo included, is on the [React Native]({href}) page.':
        'Den ganzen Ablauf, Expo eingeschlossen, zeigt die Seite [React Native]({href}).',
    "Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.":
        'Führe die eigenen Kommandozeilen-Tools von {name} unverändert aus oder baue ein eigenes Programm: `main(int, char**)` in `src/native`, {name} als Abhängigkeit, gebaut als native ausführbare Datei oder als WASI-Befehl.',
    'A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.':
        'Ein eigenes Programm: `main(int, char**)` in `src/native`, {name} als Abhängigkeit, gebaut als native ausführbare Datei oder als WASI-Befehl.',
    'Prebuilt tools': 'Vorkompilierte Tools',
    'One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'Ein Upstream-Befehl wird als npm-Befehle ausgeliefert, gebaut für `wasm32-wasip3`. Sie brauchen `wasmtime` im `PATH` und keinen Compiler – siehe [Ausführbare Dateien]({href}#tools).',
    '{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        '{count} Upstream-Befehle werden als npm-Befehle ausgeliefert, gebaut für `wasm32-wasip3`. Sie brauchen `wasmtime` im `PATH` und keinen Compiler – siehe [Ausführbare Dateien]({href}#tools).',
    'All {count} commands': 'Alle {count} Befehle',
    "`-p host` builds this machine's platform, `-p linux,linuxmusl,darwin,win32` all four; the musl executable is fully static.":
        '`-p host` baut für die Plattform dieses Rechners, `-p linux,linuxmusl,darwin,win32` für alle vier; die musl-Datei ist vollständig statisch gelinkt.',
    '[The command-line tool under Examples](#{id}) is a whole program built this way.':
        '[Das Kommandozeilen-Tool unter „Beispiele“](#{id}) ist ein ganzes Programm, das so gebaut wurde.',
    'With your own build system': 'Mit deinem eigenen Build-System',
    'Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.':
        'Jedes Plattformpaket liefert Header-Dateien, statische Archive und pkg-config-Dateien unter `dist/prebuilt/<platform>-<arch>-mt-release`: Nimm sein `lib/pkgconfig` in `PKG_CONFIG_PATH` auf oder den Baum in `CMAKE_PREFIX_PATH`, wo der Upstream CMake-Konfigurationen installiert. Eine C++-Bibliothek und alles, was eine linkt, braucht clang mit `-stdlib=libc++`. [Ausführbare Dateien]({href}#archives) enthält die Regeln.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.":
        'Jedes besteht aus einer kleinen C++-Header-Datei und dem JavaScript, das sie aufruft, mit dem, was es beim Bauen der Website ausgegeben hat. Der Tab **Nur JavaScript** tut dasselbe mit den eigenen Header-Dateien von {name} und ohne C++-Datei. Das letzte ist ein ganzes C++-Programm, gebaut für WASI.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.":
        'Jedes besteht aus einer kleinen C++-Header-Datei und dem JavaScript, das sie aufruft, mit dem, was es beim Bauen der Website ausgegeben hat. Der Tab **Nur JavaScript** tut dasselbe mit den eigenen Header-Dateien von {name} und ohne C++-Datei.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.':
        'Jedes besteht aus einer kleinen C++-Header-Datei und dem JavaScript, das sie aufruft, mit dem, was es beim Bauen der Website ausgegeben hat. Das letzte ist ein ganzes C++-Programm, gebaut für WASI.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.':
        'Jedes besteht aus einer kleinen C++-Header-Datei und dem JavaScript, das sie aufruft, mit dem, was es beim Bauen der Website ausgegeben hat.',
    'Setup for the JavaScript only examples': 'Einrichtung für die Beispiele „Nur JavaScript“',
    'Imported straight from JavaScript, the headers need this configuration today; its comments say why.':
        'Direkt aus JavaScript importiert, brauchen die Header-Dateien derzeit diese Konfiguration; ihre Kommentare sagen, warum.',
    '{summary}. Prebuilt for {targets}.': '{summary}. Vorkompiliert für {targets}.',
    'no published target yet': 'noch kein veröffentlichtes Ziel',
    '{summary}.': '{summary}.',
    'Port recipe': 'Port-Rezept',
    'Upstream source': 'Upstream-Quellcode',
    'Web and Node.js': 'Web und Node.js',
    'WASI library': 'WASI-Bibliothek',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.':
        'Vorkompilierte C- und C++-Bibliotheken, jede aus ihrem festgelegten Upstream-Quellcode kompiliert und für {targets} und {last} ausgeliefert.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.':
        'Vorkompilierte C- und C++-Bibliotheken, jede aus ihrem festgelegten Upstream-Quellcode kompiliert und für {last} ausgeliefert.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source.':
        'Vorkompilierte C- und C++-Bibliotheken, jede aus ihrem festgelegten Upstream-Quellcode kompiliert.',
    '{libraries} C and C++ libraries prebuilt for the web, Node.js, iOS, Android and WASI, plus the command-line tools of {tools} of them as npm executables.':
        '{libraries} C- und C++-Bibliotheken, vorkompiliert für das Web, Node.js, iOS, Android und WASI, dazu die Kommandozeilen-Tools von {tools} davon als npm-Befehle.',
    '{count} of them also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).':
        '{count} davon liefern auch ihre Kommandozeilen-Tools als npm-Befehle aus, die auf wasmtime laufen; siehe [Ausführbare Dateien]({href}#tools).',
};
