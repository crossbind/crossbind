// The guide's "Migrating from cpp.js 1.x" page (src/guide/pages/migration.js) in German, keyed by its English.
export default {
    'Migrating from cpp.js 1.x': 'Migration von cpp.js 1.x',
    'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.':
        'Was sich zwischen cpp.js 1.0.4 und crossbind 2.0 geändert hat: Namen, Pakete, Konfiguration, CLI und Runtime-API, mit den Schritten, um ein Projekt umzustellen.',
    'crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](https://v1.crossbind.dev) stays online.':
        'crossbind ist cpp.js unter einem neuen Namen, mit demselben Modell für den Import von Header-Dateien. Arbeite die Schritte der Reihe nach ab; die meisten Projekte brauchen die ersten fünf. Die [Dokumentation von cpp.js 1.x](https://v1.crossbind.dev) bleibt online.',
    'What was renamed': 'Was umbenannt wurde',
    'cpp.js 1.x': 'cpp.js 1.x',
    'crossbind 2.x': 'crossbind 2.x',
    '`cpp.js`, the CLI and core': '`cpp.js`, die CLI und der Kern',
    '`@cpp.js/plugin-*`, the seven plugins': '`@cpp.js/plugin-*`, die sieben Plugins',
    '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))':
        '`crossbind()` aus `crossbind`, ein Plugin für jeden Bundler ([Schritt 4](#bundler))',
    '`@cpp.js/package-<name>`, every platform in one package':
        '`@cpp.js/package-<name>`, alle Plattformen in einem Paket',
    '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`':
        '`@crossbind/extension-<name>`, je Plattform aufgeteilt: `-wasm`, `-android`, `-ios`, `-wasi`',
    '`cppjs.build.js`, package authors only': '`cppjs.build.js`, nur beim Veröffentlichen von Paketen',
    '`.cppjs/` cache directory': 'Cache-Verzeichnis `.cppjs/`',
    '`~/.cppjs.json` system config': 'Systemkonfiguration `~/.cppjs.json`',
    '`_CPPJS_DATA_PATH_` placeholder in `env`': 'Platzhalter `_CPPJS_DATA_PATH_` in `env`',
    '`org.js.cpp.<name>` iOS bundle and framework identifiers':
        'iOS-Bundle- und Framework-Kennungen `org.js.cpp.<name>`',
    '`bugra9/cpp.js` Docker image': 'Docker-Image `bugra9/cpp.js`',
    '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI':
        '`ghcr.io/crossbind/web` und `ghcr.io/crossbind/android`, in der CLI per Digest festgelegt',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4 vom Januar 2025 war die letzte Version der Reihe 1.x. Aktuell ist crossbind {release}, mit dem npm-Tag `{tag}`; das [Änderungsprotokoll](/changelog/) deckt beide Reihen ab.',
    'Coming from a cpp.js 2.0 beta?': 'Du kommst von einer Beta von cpp.js 2.0?',
    'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).':
        'Die als cpp.js veröffentlichten Betas von 2.0 hatten bereits die hier beschriebene Konfiguration, CLI und Runtime-API; für dich gelten nur die Umbenennungen in der Tabelle: Paketnamen, der Name der Konfigurationsdatei, der Name der CLI und die nativen Kennungen. Die letzte Dokumentation zu cpp.js bleibt unter [cpp.js.org](https://cpp.js.org/) online.',
    '1. Requirements': '1. Voraussetzungen',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.':
        'crossbind braucht **Node.js 24.20 oder neuer**; cpp.js brauchte 18. Docker, CMake 3.28+ für Mobilgeräte und Xcode mit CocoaPods für iOS bleiben unverändert. Bis zur ersten stabilen Version liegen die crossbind-Pakete auf dem npm-Tag `{tag}`, daher enthalten Installationsbefehle `{suffix}`.',
    '2. Replace the packages': '2. Die Pakete ersetzen',
    'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.':
        'Ein 1.x-Paket trug die Binärdateien für Web, Android und iOS zusammen. Eine 2.x-Bibliothek ist pro Plattform aufgeteilt: `-wasm` für Browser, Node.js und Edge, `-android` und `-ios` für Apps und React Native, `-wasi` für WASI. `crossbind add` installiert das Metapaket, `@crossbind/extension-gdal`, mit der Variante jeder Plattform, die du baust.',
    'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.':
        'Alle elf Bibliotheken der Reihe 1.x (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP und zlib) sind veröffentlicht, dazu neue; [Bibliotheken](/extensions/#libraries) listet sie auf.',
    '3. Rename and update the config': '3. Die Konfiguration umbenennen und aktualisieren',
    'Rename `cppjs.config.js` to `crossbind.config.js`. Move project settings to the top level and list the extensions the project uses.':
        'Benenne `cppjs.config.js` in `crossbind.config.js` um. Verschiebe die Projekteinstellungen auf die oberste Ebene und liste die Erweiterungen auf, die das Projekt nutzt.',
    '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.':
        '**Bibliotheken werden zu Erweiterungen.** Aus `dependencies: [proj]` wird `extensions: [proj()]`, importiert aus `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` installiert sie mit ihren Paketen für die Plattformen, die du baust.',
    '**Per-platform settings move.** Select platforms and outputs in the project. Write data, environment and flags as functions when they vary by target.':
        '**Plattformspezifische Einstellungen ziehen um.** Wähle Plattformen und Ausgaben im Projekt. Schreibe Daten, Umgebung und Flags als Funktionen, wenn sie vom Ziel abhängen.',
    'For the settings available in the new format, see [Configuration](/reference/config/crossbind-config/).':
        'Die Einstellungen im neuen Format findest du unter [Konfiguration](/reference/config/crossbind-config/).',
    '4. Swap the bundler plugin': '4. Das Bundler-Plugin austauschen',
    "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).":
        'Rollup, Webpack und Rspack nehmen dasselbe `crossbind()` an der Stelle des cpp.js-Plugins; bei Webpack und Rspack entfallen außerdem die Zeilen `getRule()` und `getDevServerConfig()` des Plugins, da `crossbind()` beides hinzufügt. Die Konfiguration von Metro kommt in `crossbind(...)`, und eine React-Native-App installiert `@crossbind/extension-react-native` und `@crossbind/extension-react-native-ios` anstelle von `@cpp.js/plugin-react-native`. Siehe [Bundler-Plugins](/reference/extension-options/tools/) und [React Native](/guide/react-native/#metro).',
    '5. Update the JavaScript': '5. Das JavaScript aktualisieren',
    'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).':
        'Importe von Header-Dateien behalten ihre Pfade, mit den neuen Paketnamen für Bibliotheken, etwa `@crossbind/extension-gdal/gdal.h`. `initNative()` nimmt Optionen an, was `initCppJs()` nicht tat: Worker-Modus, dauerhafte Speicherung, Umgebungsvariablen ([Runtime-API](/reference/js/init-native/#options)).',
    'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:':
        'Die Hilfsfunktionen des zurückgegebenen Moduls behalten ihre Namen: `toArray`, `toVector`, `getFileBytes`, `getFileList` und `autoMountFiles`. Zwei Dinge haben sich geändert:',
    '`generateVirtualPath()` is now `getRandomPath()`.': '`generateVirtualPath()` heißt jetzt `getRandomPath()`.',
    'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.':
        'Dateien im Browser liegen nicht mehr unter `/virtual/`. Sie werden unter `/memfs/<app>/` eingebunden oder mit dauerhafter Speicherung unter `/opfs/<app>/` ([Dateien](/guide/files/)). `autoMountFiles` gibt die neuen Pfade zurück, daher funktioniert Code weiter, der nur nutzt, was es zurückgibt; fest codierte Pfade `/virtual/...` nicht.',
    '`process.env.CROSSBIND_APP_PLATFORM`, from earlier 2.0 betas, is now `process.env.CROSSBIND_PLATFORM` ([Page and device](/reference/app/page/#the-device)): the build replaces only the new name.':
        '`process.env.CROSSBIND_APP_PLATFORM` aus früheren 2.0-Betas heißt jetzt `process.env.CROSSBIND_PLATFORM` ([Seite und Gerät](/reference/app/page/#the-device)): Der Build ersetzt nur den neuen Namen.',
    '6. CLI and output names': '6. CLI und Namen der Ausgabe',
    'Run `crossbind build`. Use `-p` for platforms, `-a` for architectures, `-t` for threading (`st` or `mt`), `-o` for outputs and `-b` for the build type. For example, `crossbind build -p wasm -o node -t st` builds the single-threaded Node module.':
        'Führe `crossbind build` aus. Verwende `-p` für Plattformen, `-a` für Architekturen, `-t` für das Threading (`st` oder `mt`), `-o` für Ausgaben und `-b` für den Build-Typ. Zum Beispiel baut `crossbind build -p wasm -o node -t st` das Node-Modul mit einem einzigen Thread.',
    'Run `crossbind config` to inspect the settings, `crossbind config set NAME value` to change one or `crossbind config delete NAME` to remove it.':
        'Führe `crossbind config` aus, um die Einstellungen anzusehen, `crossbind config set NAME value`, um eine zu ändern, oder `crossbind config delete NAME`, um sie zu entfernen.',
    'With `CROSSBIND_RUNNER=docker-exec crossbind build` the container starts automatically. `crossbind docker-exec delete` removes the containers for the workspace and interrupts any builds still using them.':
        'Mit `CROSSBIND_RUNNER=docker-exec crossbind build` startet der Container automatisch. `crossbind docker-exec delete` entfernt die Container des Workspace und unterbricht Builds, die sie noch nutzen.',
    'Earlier versions could save a default runner when you changed another setting. Crossbind reads `DOCKER_RUN`, `DOCKER_EXEC` and `LOCAL` in `~/.crossbind/config.json` as `docker`, `docker-exec` and `local` without rewriting the file. To save the new name, run `crossbind config set RUNNER docker`, for example. For `REMOTE`, choose `remote` for your own server or `cloud` for crossbind cloud. `CROSSBIND_RUNNER` takes precedence over the file and requires the new names.':
        'Frühere Versionen konnten einen Standard-Runner speichern, wenn du eine andere Einstellung geändert hast. crossbind liest `DOCKER_RUN`, `DOCKER_EXEC` und `LOCAL` in `~/.crossbind/config.json` als `docker`, `docker-exec` und `local`, ohne die Datei neu zu schreiben. Um den neuen Namen zu speichern, führe zum Beispiel `crossbind config set RUNNER docker` aus. Wähle für `REMOTE` den Wert `remote` für deinen eigenen Server oder `cloud` für die crossbind cloud. `CROSSBIND_RUNNER` hat Vorrang vor der Datei und verlangt die neuen Namen.',
    'New in 2.x.': 'Neu in 2.x.',
    '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.':
        '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: Das Ziel ist Teil des Dateinamens.',
    '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`. Only a library writes it: an app keeps its own archive in `.crossbind/prebuilt/`, and a `dist/prebuilt/` an earlier version left in an app is no longer used, so delete it.':
        '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, zum Beispiel `wasm-wasm32-mt-release` oder `android-arm64-v8a-mt-release`. Nur eine Bibliothek schreibt diesen Ordner: Eine App hält ihr eigenes Archiv in `.crossbind/prebuilt/`. Einen `dist/prebuilt/`-Ordner, den eine frühere Version in einer App hinterlassen hat, nutzt crossbind nicht mehr: Lösche ihn.',
    'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.':
        'Wer das gebaute Modul in einem Skript oder einem Cloudflare Worker über den Dateinamen importiert, braucht den neuen Pfad; [Node.js](/guide/node/) und [Edge](/guide/edge/) zeigen die aktuellen Namen.',
    '7. Rebuild native apps': '7. Native Apps neu bauen',
    'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.':
        'iOS-Frameworks werden als `dev.crossbind.<name>` statt `org.js.cpp.<name>` gekennzeichnet. Führe in einem React-Native-Projekt `pod install` erneut aus und baue beide Plattformen neu; die JavaScript-Seite braucht nichts über Schritt 5 hinaus.',
    'What you gain, optional': 'Was du gewinnst, optional',
    '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.':
        '[Rust](/guide/rust/): `.rs`-Importe, `cargo({ … })` und `rust({ crate })`-Pakete.',
    "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.":
        "[Ausführbare Dateien](/guide/executables/): Builds mit `platform: 'wasi'` und die Kommandozeilen-Tools der `-standalone-wasi`-Pakete.",
    "[Threads and workers](/guide/threads/): `threading: 'mt'` and worker mode.":
        "[Threads und Worker](/guide/threads/): `threading: 'mt'` und der Worker-Modus.",
    '[Files](/guide/files/): persistent OPFS storage in the browser.':
        '[Dateien](/guide/files/): dauerhafte Speicherung mit OPFS im Browser.',
    'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).':
        'Generierte TypeScript-Typen über `dts`, siehe [Konfiguration](/reference/config/crossbind-config/).',
    Checklist: 'Checkliste',
    'Node.js 24.20 or newer.': 'Node.js 24.20 oder neuer.',
    'Packages swapped; one library variant per platform.':
        'Pakete ausgetauscht; eine Bibliotheksvariante je Plattform.',
    '`crossbind.config.js` renamed, dependency imports and target settings updated.':
        '`crossbind.config.js` umbenannt, Importe von Abhängigkeiten und Zieleinstellungen aktualisiert.',
    'Bundler plugin import renamed.': 'Import des Bundler-Plugins umbenannt.',
    '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.':
        '`initCppJs` heißt `initNative`; keine fest codierten Pfade `/virtual/`.',
    'Build scripts use the new CLI flags and output names.':
        'Build-Skripte nutzen die neuen Flags der CLI und die neuen Namen der Ausgabe.',
    'Mobile: pods reinstalled, both apps rebuilt.': 'Mobilgeräte: Pods neu installiert, beide Apps neu gebaut.',
    Versions: 'Versionen',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4 vom Januar 2025 war die letzte Version der Reihe 1.x. Aktuell ist crossbind {release}; das [Änderungsprotokoll](/changelog/) deckt beide Reihen ab.',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.':
        'crossbind braucht **Node.js 24.20 oder neuer**; cpp.js brauchte 18. Docker, CMake 3.28+ für Mobilgeräte und Xcode mit CocoaPods für iOS bleiben unverändert.',
};
