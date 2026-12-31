// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in German, keyed by its English.
export default {
    Configuration: 'Konfiguration',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'Lege Build-Standardwerte in crossbind.config.js oder crossbind.config.mjs im Stammordner des Projekts fest.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'Lege Build-Standardwerte in `crossbind.config.js` oder `crossbind.config.mjs` im Stammordner des Projekts fest. Die Datei exportiert ein Objekt. Laufzeitoptionen gehören zu [initNative](/reference/js/init-native/).',
    'A browser project': 'Ein Browser-Projekt',
    'Project and extensions': 'Projekt und Erweiterungen',
    'Base name for files. Defaults to the package name without its scope.':
        'Basisname für Dateien. Standard ist der Paketname ohne seinen Scope.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'Ein Array von Erweiterungsdeskriptoren oder eine Funktion von `{ platform }`, die eines zurückgibt. Importiere das Paket und rufe seinen Standardexport mit seinen Optionen auf.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "Namen von Erweiterungen, die ausgelassen werden, zum Beispiel `['deb', 'zip']`. Ein benötigtes Paket kann diese Auswahl ungültig machen.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'Ändere [Bibliothekseinstellungen](/reference/config/overrides/) nach Erweiterungsname.',
    Directories: 'Verzeichnisse',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'Ein Ordner oder eine Liste von Ordnern mit nativen Quellen. Pfade sind relativ zum Projekt.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'Ordner für die fertigen Dateien. Standard ist `dist`. Verwende `release` für eine App, deren Web-Tool nach `dist` schreibt. Die beiden Verzeichnisse müssen getrennt sein, auch über Symlinks.',
    'C++ sources': 'C++-Quellen',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "Gib der [C++-Erweiterung](/reference/extension-options/cpp/) zusätzliche Verzeichnisse, zum Beispiel `cpp({ headerDir: ['include'] })`.",
    Targets: 'Ziele',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'Ein Name oder eine Liste. Zu den eingebauten Möglichkeiten gehören `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` und `wasi-http`. Erweiterungen können Ausgaben wie `app` und `react-native` hinzufügen.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'Liste von Plattformen. Verwende `host` für diesen Rechner oder wähle `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` oder `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'Eine Architektur, ein Array oder eine Funktion, die Architekturen wählt. Eine macOS-App vereint standardmäßig arm64 und x64.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'Wähle `st` oder `mt` oder ein Array für Ausgaben, die eine Wahl unterstützen.',
    'Settings that vary by target': 'Einstellungen, die vom Ziel abhängen',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'Die folgenden Einstellungen nehmen auch Funktionen des Ziels an. Gibt eine `null` oder `undefined` zurück, behält die Einstellung für dieses Ziel ihren Standardwert. Gib einer festen Einstellung einen Wert des deklarierten Typs.',
    'List of compiler arguments for project sources.': 'Liste von Compiler-Argumenten für die Quellen des Projekts.',
    'List of linker arguments.': 'Liste von Linker-Argumenten.',
    'Map environment names to string values.': 'Ordnet Umgebungsnamen Zeichenkettenwerte zu.',
    'Map data files to their destinations in the build.': 'Ordnet Datendateien ihren Zielen im Build zu.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "Namen oder auf `*` endende Präfixe, die an WASI-Programme weitergereicht werden. Nur das Anwendungsprojekt kann mit `['*']` jede Variable freigeben.",
    'Apps and stores': 'Apps und Stores',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "Wähle ein Tool per Name, wenn mehrere Konfigurationsdateien haben. Für einen eigenen Build gib ein Befehls-Array wie `['node', 'build.mjs']` an.",
    'List of store names to use by default for upload, release and store commands.':
        'Liste von Store-Namen, die standardmäßig für Upload-, Freigabe- und Store-Befehle verwendet werden.',
    'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.':
        'Ein explizites `page` gilt für alle Seitenausgaben. Lass es weg, damit jede statische Ausgabe neben dem Bundler ihre eigene `source` nutzt. Gib in `files` genaue relative Pfade mit festen ASCII-Dateinamen ohne Leerzeichen an.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'Die Ausgabeerweiterung deklariert, was sie erzeugt. Lege Identität und Anzeigeoptionen der App an [app()](/reference/app/window/) fest. Lege Archiv- und Rezeptdetails einer Bibliothek an [library](/reference/extension-api/libraries/) fest.',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        'Mit der [QuickJS-Erweiterung](/extensions/quickjs/) erstellst du unter macOS oder für Linux auf ARM64 eine ausführbare Datei im Release-Modus. Gib eine Rust-Datei, eine C++-Header-Datei mit Deklarationen im Namensraum `quickjs_api` oder beides an. Dieses Beispiel verwendet Rust auf einem Mac mit Apple-Chip.',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        'Das Skript gibt `42` aus. Jedes Skript läuft in seinem eigenen Kontext. Wenn du C++ verwendest, füge `header` als Option zu `quickjs()` hinzu und liste die Quellordner in `nativeDir` auf.',
    'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.':
        'QuickJS führt wartende Promise-Jobs aus. Auf oberster Ebene muss `await` ohne externe Ereignisse abgeschlossen werden.',
    'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.':
        'Setze `CROSSBIND_QUICKJS_CACHE` auf den absoluten Pfad eines Verzeichnisses außerhalb von `node_modules`, um das QuickJS-Quellarchiv dort abzulegen. Der Standardpfad ist `~/.crossbind/cache/quickjs`.',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        'Die [Lambda-Erweiterung](/extensions/lambda/) verpackt `index.mjs` mit dem Einstiegspunkt `index.handler`. Mit `handler` wählst du eine andere Quelldatei. Lass `prebuilt` weg, um [aus dem Quellcode zu bauen](/guide/node/#functions).',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        'Für Lambda und Vercel gibt `prebuilt` ein Verzeichnis relativ zum Projektstamm an. Füge für jede Architektur `{arch}` die Dateien `<name>.linux-<arch>.node` und `<name>.native.cjs` sowie alle Dateien aus `data/` hinzu. Ersetze `<name>` durch den Projektnamen.',
    'Lambda and Vercel dependencies': 'Abhängigkeiten für Lambda und Vercel',
    'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.':
        'In installierten Abhängigkeiten bündelt der Build JavaScript und JSON, die `import` oder `require` über feste Pfadangaben laden. `#imports` muss auf Dateien im selben Paket verweisen. Projektcode kann keine `.json`-Dateien über relative Pfade importieren.',
    'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.':
        'Verwende `runtimePackages` für Pakete, die zur Laufzeit Dateien lesen, Pfade für `require` berechnen oder `__dirname` oder `__filename` nutzen. Ordne jeder direkten Abhängigkeit paketrelative Dateipfade zu. Der Build nimmt `package.json` automatisch auf und ersetzt `{arch}` durch die Zielarchitektur.',
    'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.':
        'Verwende für eine JSON-Datei in `runtimePackages` beim ESM-Import `with { type: \'json\' }`. JSON exportiert nur `default`.',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        'Nur mit `prebuilt` gebaute Handler können Bindings aus dem virtuellen Modul `crossbind/native` importieren. Node.js kann es nicht direkt laden. Diese Beispiele nutzen ein Addon, das `rustDouble` exportiert.',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        'Die [Vercel-Erweiterung](/extensions/vercel/) bündelt den Standardexport von `serve.mjs` für die Node.js-Laufzeit. Mit `handler` wechselst du die Quelldatei. Jede Architektur erhält ein eigenes Verzeichnis für die Build Output API v3.',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        'Die [Raspberry Pi-Erweiterung](/extensions/raspberry-pi/) erstellt ein Debian-Paket für eine Kiosk-App im Vollbildmodus unter Linux ARM64. `labwc: true` schreibt eine separate `.labwc`-Datei und lässt den Autostart unverändert. Nutzt deine App bereits einen Bundler, verwende `piDeb()` und setze `without` auf `["deb", "tar-gz"]`.',
    'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.':
        'Bearbeite in `piKiosk()` mit einer synchronen Funktion `prepare(directory)` nur die aufgelisteten Kopien.',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        'Die [FreeBSD-Erweiterung](/extensions/freebsd/) nutzt Clang unter FreeBSD amd64. Zum Cross-Kompilieren müssen `clang`, `clang++` und `ld.lld` im `PATH` liegen. Gib mit `CROSSBIND_FREEBSD_SYSROOT` oder der Option `sysroot` den absoluten Pfad zum entpackten Basissystem von FreeBSD 14.4 amd64 an.',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        'Die [Fastly-Erweiterung](/extensions/fastly/) verpackt einen HTTP-Handler lokal. Verwende in `fastly.toml` denselben Projektnamen. Ein vorkompiliertes Wasm-Modul muss `_start` exportieren und `fastly_http_resp.send_downstream` importieren.',
    'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.':
        'Der Build lädt fehlende Archive herunter und prüft ihre Hashwerte, bevor er `Fastly CLI 18.0.0` und für C++ zusätzlich `WASI SDK 35` ausführt. Rust-Builds laden auch die Standardbibliothek für `wasm32-wasip1`.',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        'Führe `npx crossbind build` aus, um `handler.tar.gz` zu erstellen. Für einen Build aus dem Quellcode wählst du `fastly-cpp` für `main.cpp` oder `fastly-rust` für `main.rs` mit `Cargo.toml` und `Cargo.lock`. Mit `cpp` oder `rust` kannst du diese Pfade überschreiben. Liste weitere Quelldateien in `inputs` auf.',
    '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.':
        '`fastly-rust` erfordert Rust 1.99.1. Um das Cache-Verzeichnis von `~/.crossbind/cache/fastly` zu ändern, setze `CROSSBIND_FASTLY_CACHE` auf einen absoluten Pfad. Mit `CROSSBIND_FASTLY_OFFLINE=1` bricht der Build bei fehlenden Archiven ab und Cargo verwendet `--frozen`.',
    'Browser extensions': 'Browser-Erweiterungen',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        'Das [Paket für Browser-Erweiterungen](/extensions/web-extension/) kopiert die aufgelisteten Dateien aus `source`. Füge für Manifest V3 ein Pop-up und einen Service Worker hinzu. Firefox verwendet den Worker als Hintergrundskript. Gib an, welche Daten deine Erweiterung tatsächlich erhebt.',
    'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.':
        'Für Chrome und Firefox muss `zip` im `PATH` liegen. Alle drei Browser verwenden das Offline-Profil. Setze `connect-src \'self\'` und `script-src \'self\' \'wasm-unsafe-eval\'` genau wie gezeigt.',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        'Führe `npx crossbind build` aus, um die beiden ZIP-Dateien und ein Quellcodearchiv für Firefox zu erstellen. Importiere unter macOS mit Xcode zusätzlich `safari`. Ergänze `output` um `safari` und `extensions` um den folgenden Aufruf. Lege eine PNG-Datei mit 1024 × 1024 Pixeln im Stammordner des Projekts ab. Die macOS-App und die iOS-App sind beide unsigniert.',
    'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.':
        'Alle drei Erweiterungen können in `prepare(directory, context, manifest)` die bereitgestellten Dateien und das Manifest bearbeiten. Gib neue Dateien in `{ files: [...] }` zurück.',
    Figma: 'Figma',
    'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.':
        'Die [Figma-Erweiterung](/extensions/figma/) kopiert die aufgeführten Dateien nach `figma/`. Setze in `src/manifest.json` den Wert von `main` auf `code.js` und den von `ui` auf `ui.html`. Füge `new Uint8Array([/* crossbind.wasm */])` genau einmal in das Skript der Benutzeroberfläche ein.',
    Obsidian: 'Obsidian',
    'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.':
        'Die [Obsidian-Erweiterung](/extensions/obsidian/) benennt den Plugin-Ordner nach der `id` in `manifest.json`. Füge `new Uint8Array([/* crossbind.wasm */])` genau einmal in `main.js` ein. Entferne `styles.css` aus `files`, wenn du die Datei nicht brauchst.',
    'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.':
        'Für Figma und Obsidian kannst du als `wasm` einen Pfad relativ zu `root` oder eine Funktion angeben, die den Build-Kontext erhält und ein `Uint8Array` direkt oder als Promise zurückgibt. Lass `wasm` weg, wenn die Bytes bereits im Skript stehen.',
    'VS Code': 'VS Code',
    'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.':
        'Die [VS-Code-Erweiterung](/extensions/vscode/) erstellt mit `vsce` aus dem `PATH` zwei VSIX-Pakete. Bündle zuerst die in `package.json` unter `main` und `browser` angegebenen Skripte. Jedes Paket enthält sein Skript und die gemeinsamen Dateien aus `files`. Liste zusätzliche Dateien unter `host` oder `web` auf.',
    'Build on macOS or Linux with `@vscode/vsce` 4.1.1.':
        'Erstelle die Pakete unter macOS oder Linux mit `@vscode/vsce` 4.1.1.',
    'Adobe UXP': 'Adobe UXP',
    'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.':
        'Unter macOS liest die [Adobe UXP-Erweiterung](/extensions/uxp/) ein Photoshop-Manifest der Version 6. Setze `host.app` auf `PS`, `host.minVersion` auf `24.2.0` oder neuer, `requiredPermissions.enableAddon` auf `true` und `addon.name` auf `counter.uxpaddon`.',
    'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.':
        'Ordne jedem Plugin-Pfad in `files` eine Quelldatei unter `root` zu. Setze `main` auf `main.js`. Aktiviere die Node-API-Registrierung nur bei definiertem `CROSSBIND_NODE_CHECK`. Mit `npx crossbind build` erstellst du `dist/counter.node` für lokale Tests. Falls die Node-Header woanders liegen, setze `NODE_INCLUDE_DIR`.',
    'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.':
        'Wähle für Photoshop `uxp` und lass `UXP_HYBRID_SDK` auf das entpackte SDK zeigen. Alternativ kannst du `cpp`, `headers` und `rust` durch `prebuilt: "counter.uxpaddon"` ersetzen. Das lokale Plugin unter `dist/<id>/` enthält `mac/<arch>/counter.uxpaddon`. Das Paket im Format `.ccx` erstellst du separat.',
    '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.':
        '`uxp-node` testet den nativen Code in Node.js. Prüfe das Plugin separat in Photoshop.',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        'Die [TV-Erweiterung](/extensions/tv/) verpackt dieselbe Seite für Samsung und LG. Lege `config.xml`, `appinfo.json` und eine quadratische PNG-Datei im Projektstamm ab. Beide Manifeste sollten auf `index.html` und `icon.png` verweisen.',
    'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.':
        'Beide Ausgaben akzeptieren einen eigenen Pfad für `manifest`. Gib in `prepare(directory, context)` die erzeugten Dateien als `{ files: [...] }` zurück. Bei Tizen legt `archive` den Dateinamen des Widgets fest.',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        'Mit `source: null` verwendet webOS die unter `page` ausgewählte Seite. Liste die Dateien in `files` auf und lass `exclude` in `appinfo.json` weg.',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        'Für das unsignierte Tizen-Widget brauchst du `zip` und `unzip`. Das webOS-IPK benötigt `ares-package` und das Profil `tv` in `ares-config`. Führe `npx crossbind build` aus, um beide Archive zu erstellen.',
    'Android TV / Wear OS': 'Android TV / Wear OS',
    'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.':
        'Setze für Android TV und Wear OS `ANDROID_HOME` auf ein SDK mit Plattform 36, Build Tools 37.0.0 und NDK 30.0.16248370. Installiere JDK 17 oder neuer und Gradle 9.8.1. Gradle läuft offline und benötigt seine Abhängigkeiten im Cache. Prüfe die Werkzeuge mit `npx crossbind doctor`.',
    'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).':
        'Führe unter macOS oder Linux den Befehl für dein Ziel einmal online aus. `prepare()` lädt die Gradle-Abhängigkeiten nach `GRADLE_USER_HOME` herunter (Standard `~/.gradle`).',
    'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.':
        'Lege unter `main` die Datei `AndroidManifest.xml`, die Ordner `java/` und `res/` sowie bei Bedarf `assets/` ab. Verwende den Java-Namensraum als `id`. Liste die JNI-Quelldateien in `cpp` und weitere Header in `headers` auf. Der Standardname für `library` ist `screen`.',
    'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.':
        'Wähle einmal `arm64`, um für beide ABIs zu bauen. Jede Ausgabe erzeugt in `dist/` die Dateien `<name>-<output>.apk` und `<name>-<output>.aab`, die für Tests mit einem Debug-Schlüssel signiert sind.',
    'Android TV': 'Android TV',
    'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.':
        'Neben [`app()`](/guide/apps/#config) gibt `androidTV({ banner })` der App ein eigenes Paket für Fernseher. Das Banner ist ein PNG mit 320 × 180 Pixeln, mit dem der Fernseher die App anzeigt.',
    '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.':
        '`crossbind build -p android -o android-tv` baut nur dieses Paket: `<name>-android-tv.apk` und mit einem Uploadschlüssel eine `.aab`. Es läuft ab Android 12 und enthält auch 32-Bit-Code, den viele Fernseher als einzigen ausführen. Google Play nimmt es getrennt vom Paket für Smartphones an, auf einem Track für TV und mit eigener Build-Nummer.',
    'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.':
        'In 32-Bit-Code springt `std::fstream` in einer Datei nicht über 2 GiB hinaus, und `std::filesystem::resize_file` vergrößert keine Datei darüber hinaus. Das ist eine Grenze der C++-Bibliothek des NDK. Verwenden Sie für solche Dateien `fopen` und `fseeko`.',
    'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.':
        'Auf der Seite lässt `takeArrows()` aus `@crossbind/extension-android-tv/page` die Pfeiltasten der Fernbedienung den Fokus von einem Bedienelement zum nächsten bewegen. Auf jedem anderen Gerät tut es nichts.',
    'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:':
        'Ohne `app()` baut die Erweiterung eine TV-App aus deinen eigenen Android-Quellen. Bereite sie einmal vor:',
    'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.':
        'Diese wird ab API 31 für ARMv7 und ARM64 gebaut. Lege im Manifest `android.software.leanback` als erforderlich und `android.hardware.touchscreen` als optional fest. Deklariere eine Activity mit `LEANBACK_LAUNCHER` und ein Banner.',
    'Wear OS': 'Wear OS',
    'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.':
        'Die [Wear OS-Erweiterung](/extensions/wear-os/) baut ab API 33 für ARM64 und x64. Lege im Manifest `android.hardware.type.watch` als erforderlich fest, deklariere eine Activity mit `LAUNCHER` und setze `com.google.android.wearable.standalone` auf `true`.',
    SwiftUI: 'SwiftUI',
    'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.':
        'Installiere auf einem Mac Xcode, die ausgewählten SDKs und XcodeGen. Rufe `swiftui()` einmal für alle drei Plattformen auf. Gib die Dateien in `swift`, die Quelldatei in `cpp` und den Bridging-Header in `header` relativ zu `root` an. Verwende `headers` für weitere Header und `resources` für Dateien, die ins Stammverzeichnis des App-Bundles kopiert werden.',
    'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.':
        'Die Mindestversion entspricht standardmäßig der jeweiligen SDK-Version. `deployment` überschreibt sie für alle Plattformen. Liste unter `resources` einzelne Dateien mit eindeutigen Dateinamen auf.',
    'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.':
        'Optional kannst du in `rust` das Verzeichnis eines `no_std`-Crates mit einer `Cargo.lock`-Datei angeben. Die Objektdatei darf keine unaufgelösten Symbole enthalten. Installiere Rust Nightly mit `rust-src` und wähle die Toolchain mit `CROSSBIND_APPLE_RUST_TOOLCHAIN` aus.',
    '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.':
        '`npx crossbind build` legt `Counter.app` und `lib<sdk>-arm64.a` unter `dist/<platform>/<arch>/` ab. Geräte-Apps sind unsigniert. Simulator-Apps erhalten eine Ad-hoc-Signatur.',
    visionOS: 'visionOS',
    'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.':
        'Die [visionOS-Erweiterung](/extensions/visionos/) verwendet `xros` für das Gerät und `xrsimulator` für den Simulator.',
    tvOS: 'tvOS',
    'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.':
        'Die [tvOS-Erweiterung](/extensions/tvos/) verwendet `appletvos` für Apple TV und `appletvsimulator` für den Simulator.',
    watchOS: 'watchOS',
    'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.':
        'Die [watchOS-Erweiterung](/extensions/watchos/) verwendet `watchos` für die Apple Watch und `watchsimulator` für den Simulator. Builds für ARM64-Geräte erfordern watchOS 26.0 oder neuer.',
    'HarmonyOS NEXT': 'HarmonyOS NEXT',
    'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.':
        'Die [HarmonyOS-Erweiterung](/extensions/harmonyos/) bereitet unter `dist/entry/` ein ARM64-Modul ohne SDK vor. Jeder Modulschlüssel benennt eine native Bibliothek. Importiere `libcounter.so` und `librustcounter.so` in ArkTS. Die Brücke erhält den Modulnamen über `CROSSBIND_HARMONY_NAME`.',
    'Merge `dist/entry/` into an existing application module.':
        'Führe `dist/entry/` mit einem vorhandenen App-Modul zusammen.',
    'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.':
        'Um `dist/arm64-v8a/*.so` zu kompilieren, wähle `harmonyos-native` und setze `OHOS_NDK_HOME` auf das Verzeichnis `openharmony/native` des SDK. Rust benötigt das Ziel `aarch64-unknown-linux-ohos`. Setze `OHOS_RUST_SYSROOT` für ein eigenes Sysroot. Erstelle das HAP separat in DevEco Studio. Die App muss die passende `libc++_shared.so` aus dem SDK mitliefern.',
    'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.':
        'Wähle für Tests mit Node-API 7 die Ausgabe `harmonyos-node`, die Plattform `macos` oder `linux` und `arch: process.arch`. Mit `CROSSBIND_HARMONY_NODE` wählst du in der Brücke den Node-Code aus. CMake ab Version 3.18 kompiliert `dist/host/*.node` für lokale Tests.',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.':
        'Installiere die [Godot-Erweiterung](/extensions/godot/) und die passenden Exportvorlagen. Aktiviere das crossbind-Plugin in Godot. Mit der Standardeinstellung `godot()` exportierst du für Gradle und [OpenXR](/reference/js/xr/#godot) ein ARM64-APK oder ein App-Bundle für Google Play.',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        'Für Android-Smartphones enthält diese Konfiguration `arm64-v8a` und `x86_64`. Verwende die Standardvorlage für APKs, deaktiviere Gradle und gib für `package/unique_name` eine konkrete ID wie `com.example.game` an.',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        'Installiere JDK 17 und `python3`. Setze `ANDROID_HOME` auf das Verzeichnis eines SDK mit Build Tools 35 oder neuer.',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        'Debug-Builds und Release-Builds ohne Uploadschlüssel erzeugen ein für Tests signiertes APK. Für ein Release-APK und ein AAB richte den [Uploadschlüssel](/guide/google-play/#upload-key) ein und gib in `BUNDLETOOL_CLASSPATH` die JAR-Datei von bundletool und ihre Abhängigkeiten an.',
    'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.':
        'Verwende für ein AAB Godot 4.6.3 mit passenden Vorlagen. Der Build erfordert mindestens 36 für `targetSdkVersion` und einen mindestens ebenso hohen Wert für `compileSdkVersion`.',
    "For a TV, keep `godot()` and set `arch: ['arm64', 'arm']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.":
        "Für einen Fernseher behalte `godot()` bei und setze `arch: ['arm64', 'arm']`, denn viele Fernseher führen nur 32-Bit-Code aus. Wähle in der Vorlage `arm64-v8a` und `armeabi-v7a`, verwende den Gradle-Build, setze `gradle_build/min_sdk` auf `31` und schalte `package/show_in_android_tv` ein. Für Google Play ergänze das Manifest der Android-Build-Vorlage des Projekts um ein Banner und ein optionales `android.hardware.touchscreen`.",
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        'Ändere `platforms` für andere Ziele. macOS-Builds sind standardmäßig universell. Unter Windows und Linux legt jede Exportvorgabe mit `binary_format/architecture` eine CPU-Architektur fest (`x86_64` oder `arm64`).',
    'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.':
        'Linux und Windows verwenden standardmäßig x64. Übergib für ARM64 die Option `-a arm64` und setze `binary_format/architecture` im Preset auf `arm64`. In einem Projekt mit einem Preset für jede CPU wählt `-a` das Preset.',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        'Lege auf einem Mac mit Xcode in der iOS-Exportvorgabe `application/export_project_only=true` und `application/bundle_identifier` fest. Der Build für Geräte erzeugt ein unsigniertes `.xcarchive`, der für den Simulator eine unsignierte `.app`.',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'Die Vorlage für den iOS-Simulator in Godot 4.6.1 enthält nur `x86_64`. Ein `arm64`-Simulator benötigt eine kompatible Vorlage und eine passende GDExtension.',
    'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.':
        'Rust-Abhängigkeiten erfordern eine `arm64`-Simulatorvorlage. Mit `-a device` baust du nur das Gerätearchiv.',
    Unity: 'Unity',
    'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.':
        'Unter macOS packt die [Unity-Erweiterung](/extensions/unity/) C#-Skripte und native Bibliotheken für Unity 6000.3 in ein Paket. Jeder Schlüssel in `libraries` benennt eine Bibliothek. Gib eine C++-Quelldatei, eine eigenständige Rust-Datei oder eine `.dylib` für die Architektur deines Rechners an.',
    'The package `displayName` defaults to `assembly`.':
        'Für `displayName` des Pakets gilt standardmäßig `assembly`.',
    'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.':
        'Liste zusätzliche C++-Header in `headers` und C#-Tests in `tests` auf. Mit `npx crossbind build` erstellst du `dist/org.example.counter-1.0.0.tgz` mit einer Ad-hoc-Signatur für `libcounter.dylib`. Dafür brauchst du den Unity Editor nicht.',
    'Unreal Engine': 'Unreal Engine',
    'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.':
        'Die [Unreal-Engine-Erweiterung](/extensions/unreal/) packt den Quellcode des Plugins und vorkompilierte Win64-DLLs mit `zip` in `Counter-Win64.zip`. Gib die DLLs in den Build-Regeln unter `RuntimeDependencies` an. Beim Packen wird UnrealBuildTool nicht ausgeführt.',
    'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.':
        'Setze in `Counter.uplugin` den Wert von `FileVersion` auf `3` und den von `SupportedTargetPlatforms` auf `["Win64"]`. Deklariere genau ein `Runtime`-Modul namens `Counter` und setze `PlatformAllowList` auf `["Win64"]`.',
    Defold: 'Defold',
    'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.':
        'Auf einem Mac mit Apple-Chip erstellt die [Defold-Erweiterung](/extensions/defold/) `libcounter.a` für `arm64-osx`, ohne Extender aufzurufen. Der Name in `ext.manifest` muss mit dem Namen in `DM_DECLARE_EXTENSION` in der C++-Brücke übereinstimmen.',
    'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.':
        'Gib eine C++-Datei in `cpp`, eine eigenständige Rust-Datei in `rust` oder beides an. Die Option `library` übernimmt standardmäßig den Wert von `name`. Kopiere entweder `dist/cpp/counter/` oder `dist/rust/counter/` in dein Spiel.',
    'Cocos Creator': 'Cocos Creator',
    'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.':
        'Unter macOS ordnet die [Cocos-Creator-Erweiterung](/extensions/cocos/) jedem Ziel in `files` eine Quelldatei unter `root` zu. Sie packt die TypeScript-, CMake- und nativen Quelldateien ohne Kompilierung in `Counter-Creator-3.8.7.zip`.',
    'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.':
        'Jede Quelldatei muss Daten enthalten und darf höchstens 1 MiB groß sein. Insgesamt sind 32 MiB erlaubt. Exportiere zuerst das macOS-Projekt, damit `native/engine/mac/CMakeLists.txt` vorhanden ist.',
    'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.':
        'Installiere `zip` und `unzip`. Um ein vertrauenswürdiges Archiv in ein exportiertes Creator-3.8.7-Projekt einzubinden, rufe den benannten Export `install(project, archive, { name: "Counter", files: Object.keys(files) })` auf. Deine lokalen Änderungen bleiben erhalten.',
    'Steam Deck': 'Steam Deck',
    'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.':
        'Die [Steam-Deck-Erweiterung](/extensions/steam-deck/) packt unter macOS oder Linux das gesamte Verzeichnis `export/` mit `tar`. Gib eine ausführbare Datei für Linux x64 an, die statisch oder gegen glibc gelinkt ist. Lass symbolische Links weg und reserviere `launch.sh` für das Startskript.',
    'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.':
        'Ersetze die Beispiel-IDs. Das Archiv `.steam.tar.gz` enthält eine lokale SteamPipe-Vorschau. Der Build läuft ohne Anmeldung oder Upload. Wenn deine Linux-x64-App ihre ausführbare Datei bereits angibt, behalte den bisherigen Wert von `output` und `steamDeck({ appId, depotId })` bei und lass `deckGame()` weg.',
    'Type declarations': 'Typdeklarationen',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'Verwende `sync` oder `promise` als Stil der generierten Deklarationen. Mit `-sJSPI` in `linkFlags` ist es von selbst `promise`.',
    'License metadata': 'Lizenzmetadaten',
    'Tag identifying the source revision in the license information.':
        'Tag, der die Quellrevision in den Lizenzinformationen angibt.',
    'Runtime settings': 'Laufzeiteinstellungen',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'Ein Build kann mehrere Plattformen zugleich als Ziel haben. [Wähle eine Ausgabe auf der Befehlszeile](/reference/cli/build/), um ihn einzugrenzen. Worker und Dateien konfigurierst du beim Initialisieren des Moduls.',
    none: 'keine',
    App: 'App',
    Export: 'Export',
};
