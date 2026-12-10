// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in German, keyed by its English.
export default {
    'crossbind.build.js': 'crossbind.build.js',
    "Every export of a package's build hooks file, and when the CLI calls each.":
        'Jeder Export der Build-Hook-Datei eines Pakets und wann die CLI jeden aufruft.',
    "A package author's file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'Eine Datei für Paketautoren: wie die Upstream-Bibliothek geholt und gebaut wird, die ein Paket umschließt. Apps schreiben sie nie. Der Build führt ihre Exporte in `config.build` der `crossbind.config.js` daneben zusammen.',
    Shape: 'Form',
    Source: 'Quelle',
    'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.':
        'Die URL des Upstream-Tarballs, den die CLI herunterlädt und nach `state.config.paths.build` entpackt. `version` ist das Feld `nativeVersion` aus `package.json`.',
    'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.':
        'Weitere https-URLs, die denselben Tarball ausliefern. Wenn der Download von `getURL` fehlschlägt oder seine Bytes nicht zu `sha256` passen, versucht die CLI diese der Reihe nach. Lizenz- und SBOM-Zeilen nennen weiterhin `getURL`.',
    'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.':
        'Die Prüfsumme des Tarballs, den `getURL` liefert, beim Download geprüft. Lizenz- und SBOM-Zeilen sowie der Herkunftsblock eines `-bin`-Pakets übernehmen sie von hier, und ein Paket, das Binärdateien veröffentlicht, braucht sie.',
    'Build system': 'Build-System',
    "`'cmake'` runs CMake's configure and build steps. `'configure'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.":
        "`'cmake'` führt die Configure- und Build-Schritte von CMake aus. `'configure'` führt für ein autotools-Projekt `./configure && make` aus, wie es [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) tut.",
    "With `buildType: 'configure'`: the configure script to run. OpenSSL's is `./Configure`, with a capital C.":
        "Mit `buildType: 'configure'`: das auszuführende Configure-Skript. Das von OpenSSL ist `./Configure`, mit großem C.",
    "With `buildType: 'configure'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.":
        "Mit `buildType: 'configure'`: der make-Schritt, in Phasen aufgeteilt, wo ein `make` nicht genügt, so wie OpenSSL `make all` und dann `make install` braucht.",
    'Tools and vendored copies': 'Tools und mitgelieferte Kopien',
    'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).':
        'Nur in einem `-bin`-Paket: die Zuordnung seiner Tools. Daraus leitet der Build die npm-Befehls-Shims, `.npmignore`, `crossbind-bin.json` und das Multicall-Tool ab und schreibt `crossbind.provenance` und die zusammengesetzte Lizenz in `package.json`. Ihr Schema steht in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).',
    "Third-party code the upstream compiles into the artifact, by platform, as GDAL's built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.":
        'Code Dritter, den das Upstream-Projekt in das Artefakt kompiliert, nach Plattform, etwa die eingebauten Codecs von GDAL. `crossbind licenses` erstellt daraus Zeilen für Lizenzhinweise und SBOM, mit Lizenztexten aus dem Quellbaum, die der Build nach `dist/licenses/<name>/` kopiert, sodass ein aus npm installiertes Paket sie weiterhin hat.',
    'Configure step': 'Configure-Schritt',
    "Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target's dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `'so'` on Android and `'a'` elsewhere; and `buildPath` the target's build folder. Branch on `target.platform`, as `'wasm'`, `'android'` or `'ios'`, and on `target.runtime`, `'st'` or `'mt'`.":
        "Zusätzliche `-D`-Flags für CMake oder Argumente von `configure`. `target` ist das Build-Ziel, `{ platform, arch, runtime, … }`; `depPaths` die Pfade der Abhängigkeiten dieses Ziels, `depPaths.<libName>.header` und `.lib`; `ext` `'so'` unter Android und sonst `'a'`; und `buildPath` der Build-Ordner des Ziels. Verzweige nach `target.platform`, etwa `'wasm'`, `'android'` oder `'ios'`, und nach `target.runtime`, `'st'` oder `'mt'`.",
    'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.':
        'Umgebungsvariablen des Builds, etwa `CFLAGS`, `CXXFLAGS` und `LDFLAGS`, jeweils ein String `NAME=value`. Nicht `targetSpecs[].specs.env` aus `crossbind.config.js`, das die Umgebung setzt, in der der Code läuft.',
    'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.':
        'Bibliotheken, die der Link-Zeile über die hinaus hinzugefügt werden, die `dependencies` linken. Selten nötig: Die meisten Upstream-Bibliotheken deklarieren ihre eigenen.',
    'Changing the source': 'Den Quellcode ändern',
    "Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL's wasm build gates a CPU intrinsic this way, curl's swaps in Emscripten's Fetch API, and SQLite's Android build fixes its Makefile.":
        'Ändert den entpackten Quellcode vor configure: `regex` wird gegen die Dateien abgeglichen, die `paths` nennt, Globs relativ zu `state.config.paths.build`, und durch `replacement` ersetzt. Der wasm-Build von GDAL sperrt auf diese Weise ein CPU-Intrinsic, der von curl setzt die Fetch-API von Emscripten ein, und der Android-Build von SQLite korrigiert sein Makefile.',
    "`replaceList` as a function, for a regex or a replacement made from the target and its dependencies' paths.":
        '`replaceList` als Funktion, für einen Regex oder eine Ersetzung, die aus dem Ziel und den Pfaden seiner Abhängigkeiten gebildet wird.',
    'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.':
        'Unified Diffs gegen den veröffentlichten Quellcode, mit Pfaden relativ zu seiner Wurzel, einmal mit `git apply` vor `replaceList` angewendet, daher muss git im `PATH` sein. Ein Patch, der sich nicht anwenden lässt, bricht den Build ab, und das Hinzufügen, Ändern oder Entfernen eines Patches entpackt den Quellcode erneut und baut jedes Ziel neu. `advisories` nennt, was ein Patch behebt, damit der Abhängigkeits-Bot diese Advisories nicht mehr gegen die festgelegte Version meldet. Ein Patch fällt weg, sobald eine Version ihn enthält. zlib, jpegturbo und expat tragen auf diese Weise Sicherheitskorrekturen des Upstream-Projekts.',
    'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.':
        'Dateien, die vor configure in den Build-Ordner kopiert werden, jede an die Pfade, die sie aufführt. GDAL fügt auf diese Weise eine leere `.cpp` hinzu, die den Linker Objektdateien einbeziehen lässt, die er sonst übersehen würde.',
    'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.':
        'Dateien, die neben den gebauten Artefakten ausgeliefert werden, jede an die Pfade, die sie unter dem Ausgabeordner aufführt. OpenSSL liefert auf diese Weise sein CA-Bundle aus.',
    Lifecycle: 'Lebenszyklus',
    'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.':
        'Ändert `state` einmal, nachdem die Konfiguration geladen ist und bevor ein Ziel gebaut wird. Die meisten Pakete brauchen es nie.',
    "Commands run before CMake's configure step, as an autotools project regenerates its configure script after `replaceList` changes it.":
        'Befehle, die vor dem Configure-Schritt von CMake laufen, so wie ein autotools-Projekt sein Configure-Skript neu erzeugt, nachdem `replaceList` es geändert hat.',
    'How the CLI uses these hooks': 'Wie die CLI diese Hooks verwendet',
    'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:':
        'Für jedes Plattformpaket (`-wasm`, `-android`, `-ios` und die übrigen) tut der Build Folgendes:',
    "Reads the package's `nativeVersion` from `package.json`.":
        'Er liest `nativeVersion` des Pakets aus `package.json`.',
    'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.':
        'Er ruft `getURL(version)` auf, um `state.config.paths.build` zu füllen, dann der Reihe nach jeden von `getMirrors(version)`, solange ein Download fehlschlägt oder nicht zu `sha256` passt.',
    "Builds it: with `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.":
        "Er baut es: mit `buildType: 'cmake'` `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; mit `buildType: 'configure'` `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.",
    'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.':
        'Er sammelt Artefakte (`.a`, `include/`, …) in `state.config.paths.output`.',
};
