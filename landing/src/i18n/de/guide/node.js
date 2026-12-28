// The guide's "Node.js" page (src/guide/pages/node.js) in German, keyed by its English.
export default {
    "Bun and Deno":
        "Bun und Deno",
    "After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.":
        "Lade nach dem Build des Addons die erzeugten Hooks vorab, um Header und Rust-Module zu importieren. Das Beispiel verwendet einen Mac mit Apple-Chip. Erlaube Deno den FFI-Zugriff nur auf die `.node`-Datei für deinen Rechner.",
    'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.':
        'Wenn du bereits ein Addon hast, nutze `prebuilt` für [Lambda](/reference/config/crossbind-config/#lambda) oder [Vercel](/reference/config/crossbind-config/#vercel). Vorhandene Importe aus `@crossbind/extension-node-addon/functions` funktionieren weiterhin.',
    "Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.":
        "Prüfe den Handler und seine Importe mit `crossbind doctor`. Für Lambda muss auch `zip` im `PATH` liegen.",
    'Lambda and Vercel functions':
        'Funktionen für Lambda und Vercel',
    'Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.':
        'Baue eine Funktion für Node.js 24 unter Linux mit glibc. Für jede Architektur erstellt `crossbind build -b release` eine ZIP-Datei für Lambda und ein Verzeichnis für Vercel. Wähle die Dateien für die CPU aus, auf der die Funktion läuft.',
    'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).':
        'Exportiere für Lambda `handler` aus `index.mjs` und für Vercel einen HTTP-Handler als Standardexport aus `serve.mjs`. Importiere lokale Header-Dateien und Rust-Dateien wie gewohnt. Prüfe, [welche Abhängigkeiten der Build bündeln kann](/reference/config/crossbind-config/#function-dependencies).',
    'For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.':
        'Wenn ein Paket zur Laufzeit Dateien lädt, deklariere es als Abhängigkeit und gib für jede benötigte Datei den Pfad relativ zum Installationsverzeichnis des Pakets an. Der Build enthält die `package.json` des Pakets und ersetzt `{arch}` durch `arm64` oder `x64`. Stelle für jede CPU eine Node-API-Binärdatei für Linux mit glibc bereit. Im Handler akzeptiert `import(name)` nur die aufgelisteten Paketnamen.',
    'The build creates the files locally. It does not deploy them.':
        'Der Build erstellt die Dateien lokal. Er stellt sie nicht bereit.',
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Führe C++ in Node.js als WebAssembly oder als natives Node-API-Add-on aus und importiere Header-Dateien direkt.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js führt dein C++ auf zwei Arten aus: als WebAssembly, eine `.wasm`-Datei für jedes Betriebssystem, oder als Node-API-Add-on, nativer Code, der für jede Plattform gebaut wird. Beide halten den Vertrag von `initNative()` ein, daher läuft derselbe App-Code mit beiden.',
    'Which one': 'Welches von beiden',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Node-API-Add-on',
    'one `.wasm` and a loader, for every OS and CPU':
        'eine `.wasm`-Datei und ein Loader, für jedes Betriebssystem und jede CPU',
    'a `.node` file per platform, and a loader that picks one':
        'eine `.node`-Datei je Plattform und ein Loader, der eine auswählt',
    'Built on': 'Gebaut auf',
    'any machine with Docker': 'jedem Rechner mit Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'Add-ons für Linux und Windows in Docker auf jedem Rechner, Add-ons für macOS auf einem Mac',
    '`m.FS` reads and writes the host disk': '`m.FS` liest und schreibt die Festplatte des Rechners',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ nutzt das Betriebssystem direkt; es gibt kein `m.FS`',
    Threads: 'Threads',
    '`-t mt` runs pthreads, with no setup': '`-t mt` führt pthreads aus, ohne Einrichtung',
    'one Node environment per process, so no `worker_threads`':
        'eine Node-Umgebung je Prozess, daher keine `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'Nimm das Add-on für den Hauptprozess von [Electron](/guide/electron/), für nativen Speicher oder Systemzugriff oder um eine vorkompilierte Bibliothek zu nutzen, ohne etwas zu bauen. Es ist nicht automatisch schneller: Manche Aufrufe sind als Add-on schneller, manche mit wasm ([gemessen](/guide/performance/#speed)), daher miss deine Arbeitslast, bevor du wechselst.',
    'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:':
        'Installiere `crossbind`, richte `outDir` auf `dist` und baue mit `-o node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.':
        'Der Loader, `dist/my-app-wasm-wasm32-st-release.node.js`, ist CommonJS, daher laden ihn sowohl `require` als auch `import`. Aufrufe sind synchron: Node.js führt das Modul ohne Worker aus. In einem mit [`-sJSPI`](/reference/bindings/cpp/#jspi) gelinkten Modul geben sie Promises zurück.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "Derselbe Build schreibt `dist/node/wasm.mjs`, das jeden verfügbaren Namen direkt exportiert: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Header-Dateien direkt importieren',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Eine Node.js-App kann ihren nativen Code auch so importieren, wie es eine App mit Bundler tut: ihre eigene Header-Datei, die Header-Datei einer Bibliothek, eine `conan:`-Header-Datei, eine `.rs`-Datei oder ein `cargo:`-Crate.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'Starte Node während der Entwicklung über `crossbind/node/dev`: Es baut vor dem Start der App, wenn sich der native Quellcode, die Konfiguration oder die Importe geändert haben. Die zweite Zeile startet die App außerdem neu, wenn sich eine Datei in `src/native` ändert:',
    '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -o node` findet diese Importe in deinem Quellcode, macht sie verfügbar und schreibt die Hooks, die sie auflösen, `dist/node/wasm.register.mjs`. Eine bereitgestellte App startet mit diesen und braucht kein crossbind:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Ein Import, den der Build nicht gesehen hat, etwa ein zur Laufzeit berechneter Modulbezeichner, schlägt fehl, bis du erneut baust. `require()` einer Header-Datei funktioniert ebenfalls; lies ihre Namen, nachdem `initNative()` aufgelöst ist.',
    'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:':
        'Der Build liest `import`, `export … from`, `import()` und `require()` mit einem String-Literal in deinen eigenen `.js`-, `.mjs`-, `.cjs`-, `.ts`-, `.mts`- und `.cts`-Dateien, außerhalb von `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` und Punktordnern. Daraus folgt:',
    'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.':
        'Ein Name, der seit dem letzten Build zum ersten Mal importiert wird, eine Konstante oder eine Funktion einer Abhängigkeit, hält Node beim Import mit `does not provide an export named` an, bis du erneut baust.',
    'A `cargo:` or `conan:` import that the config does not declare fails the build.':
        'Ein `cargo:`- oder `conan:`-Import, den die Konfiguration nicht deklariert, lässt den Build fehlschlagen.',
    'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.':
        'Ein relativer Import braucht seine Datei auf der Festplatte, wenn die App läuft, da Node prüft, ob sie existiert; ein Paket-, `conan:`- oder `cargo:`-Import nicht.',
    '`require()` takes the whole module, so the header binds every constant and function it has.':
        '`require()` übernimmt das ganze Modul, daher macht die Header-Datei jede ihrer Konstanten und Funktionen verfügbar.',
    'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.':
        'Ein Build, dessen Quellen nichts Natives importieren, schreibt keine Hooks und entfernt die, die ein früherer Build geschrieben hat.',
    '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.':
        '`crossbind/node/dev` schreibt die Ausgabe des Builds nach stderr, und ein fehlgeschlagener Build hält die App mit seinem Fehler an; ein Start ohne Änderungen kostet einige zehn Millisekunden. Ein laufender Prozess kann die geladene Binärdatei nicht austauschen: Ein nativer Import, der hinzukommt, während die App läuft, erfordert einen Neustart, den `--watch` erledigt, und eine an Ort und Stelle neu gebaute Abhängigkeit erfordert ein `crossbind build`. Ein Befehl, der Node selbst startet, übernimmt die Hooks als `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.',
    'Files and threads': 'Dateien und Threads',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` ist das Dateisystem des Rechners: C++ öffnet echte Pfade, relativ zu `process.cwd()`, und `/memfs/` liegt im Speicher. Datendateien, die eine Bibliothek liest, landen in `dist/data`; liefere sie mit dem Loader aus. Baue mit `-t mt` für ein Modul mit mehreren Threads, das Node ohne Einrichtung ausführt, wobei sein erstes `initNative()` länger dauert, während die Worker-Threads starten; `dist/node/wasm.mjs` deckt nur den Build mit einem Thread ab.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'Ein Add-on ist nativer Code im Node-Prozess: eine `.node`-Datei je Plattform und Architektur und ein CommonJS-Loader, der die richtige auswählt (unter Linux auch nach C-Bibliothek).',
    Prebuilt: 'Vorkompiliert',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Jede Bibliothek veröffentlicht ihr Add-on vorkompiliert als `@crossbind/extension-<name>-standalone-napi`: kein Build, kein Docker, kein crossbind. npm installiert nur das Add-on für den Rechner. Diese Pakete brauchen Node.js 22.12 oder neuer.',
    'Your own addon': 'Dein eigenes Add-on',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Baue eines, wenn die App eigenes C++ hat. Installiere den Node-API-Host neben `crossbind`, behalte `outDir: 'dist'` in der Konfiguration und baue die Plattform dieses Rechners mit `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).':
        'Das schreibt ein Add-on pro Architektur (etwa `dist/my-app.darwin-arm64.node`), den Loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` mit jedem verfügbaren Namen und die Datendateien der Bibliotheken in `dist/data`; ein Debug-Build (`-b debug`) schreibt `my-app.native.debug.cjs` und `.debug.node`-Add-ons. Eine Bibliothek braucht ihre Desktop-Pakete, etwa `@crossbind/extension-zlib-linux`, die `crossbind add -p` installiert; siehe [Vorkompilierte Bibliotheken](/guide/prebuilt-libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'Die Import-Hooks funktionieren genauso: Ist `@crossbind/core-embind-napi` installiert, baut `crossbind/node/dev` das Add-on statt der wasm-Datei, und eine bereitgestellte App startet mit `--import ./dist/node/napi.register.mjs`.',
    'Runs on': 'Läuft auf',
    "a Mac with Xcode's command line tools": 'einem Mac mit den Command Line Tools von Xcode',
    'macOS 11 or later': 'macOS 11 oder neuer',
    'any host, in Docker': 'jedem Rechner, in Docker',
    'glibc 2.28 or later': 'glibc 2.28 oder neuer',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 oder neuer (Alpine 3.21 und neuer)',
    'Windows 10 or later': 'Windows 10 oder neuer',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.":
        '`-p host` wählt die Plattform dieses Rechners (unter Linux `linux` oder `linuxmusl`, je nach C-Bibliothek); `-p macos,linux,linuxmusl,windows` baut alle vier, jeweils für arm64 und x64. Ein Mac baut seine eigenen Add-ons ohne Docker.',
    "A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system's. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.":
        'Ein Linux- oder Windows-Add-on enthält seine C++-Laufzeit; ein macOS-Add-on verwendet die des Systems. Ein Windows-Add-on enthält außerdem Teile der mingw-w64-Laufzeit und winpthreads, deren Lizenzen bei der Weitergabe ihre Lizenzhinweise verlangen: `crossbind licenses --platform windows --notices` listet sie auf.',
    "Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine's Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.":
        'Rust, eine `.rs`-Datei oder ein `cargo:`-Crate, wird für Linux und Windows in Docker gebaut. Ein macOS-Add-on baut es mit dem Rust dieses Rechners und dem cargo-Ziel jeder Architektur, etwa `rustup target add x86_64-apple-darwin` auf einem arm64-Mac.',
    'Publish addons as packages': 'Add-ons als Pakete veröffentlichen',
    'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:':
        'Um eine Bibliothek so zu veröffentlichen, dass npm nur das Add-on installiert, das ein Rechner braucht, teile sie so auf wie die `@crossbind/extension-<name>-standalone-napi`-Pakete:',
    'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.':
        'Ein Paket pro Plattform, für die du veröffentlichst, benannt `<package>-<platform>-<arch>`, etwa `my-lib-linux-x64`. Es setzt `os`, `cpu` und unter Linux `libc`, lässt `main` auf sein Add-on in `dist` zeigen und baut es selbst: `crossbind build -p linux -a x64 -o node-addon -b release`. Seine `crossbind.config.js` macht dasselbe verfügbar wie das Paket, das Nutzer installieren.',
    'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.':
        'Das Paket, das Nutzer installieren, listet diese in `optionalDependencies`. Sein Build, `crossbind build -p <platforms> -o node-addon -b release`, linkt kein Add-on: Er schreibt den Loader, `dist/node/napi.mjs` mit seinen Typen und die Daten.',
    "List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package's `LICENSE`, `sbom.cdx.json` and `license` field.":
        'Liste so viele Plattformen auf, wie du veröffentlichst. Auf einem Rechner, den keine davon abdeckt, lehnt `initNative()` ab und nennt die Plattformen, für die das Paket Add-ons hat. `crossbind licenses -o node --package`, mit `--platform <platform>` für eine Plattform, schreibt die `LICENSE`, `sbom.cdx.json` und das Feld `license` jedes Pakets.',
    Limits: 'Grenzen',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**Eine Node-Umgebung je Prozess.** Das Add-on kann nicht noch einmal in einem `worker_threads`-Worker geladen werden; `initNative()` lehnt dort mit einem Fehler ab.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.':
        '**Ein Linux-Add-on lädt nur mit der C-Bibliothek, für die es gebaut wurde.** Liefere sowohl `linux` als auch `linuxmusl` aus, wenn die App unter Alpine laufen kann; der Loader wählt zwischen ihnen, während ein von Hand unter musl geladenes glibc-Add-on den Prozess abstürzen lässt.',
    '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.':
        '**Der Browser-Build läuft nicht in Node.** Ein Loader aus `-o browser` ist nur für das Web gebaut; baue mit `-o node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Vollständige Apps: {wasm}, {native} und {standalone}. Jede ist auch eine Vorlage: `{create} my-app Backend Node.js WebAssembly`, mit `Node-API` oder `Standalone` als letztem Wort.',
    Output: 'Ausgabe',
    Files: 'Dateien',
    Platform: 'Plattform',
};
