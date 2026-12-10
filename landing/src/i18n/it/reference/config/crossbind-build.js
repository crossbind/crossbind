// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Italian, keyed by its English.
export default {
    'crossbind.build.js': 'crossbind.build.js',
    "Every export of a package's build hooks file, and when the CLI calls each.":
        'Ogni export del file degli hook di build di un pacchetto, e quando la CLI chiama ciascuno.',
    "A package author's file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'Un file di chi crea un pacchetto: come scaricare e compilare la libreria upstream che un pacchetto incapsula. Le app non lo scrivono mai. La build unisce i suoi export in `config.build` del `crossbind.config.js` accanto a esso.',
    Shape: 'Forma',
    Source: 'Codice sorgente',
    'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.':
        'L’URL del tarball upstream, che la CLI scarica ed estrae in `state.config.paths.build`. `version` è il campo `nativeVersion` di `package.json`.',
    'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.':
        'Altri URL https che servono lo stesso tarball. Quando il download da `getURL` non riesce, o i suoi byte non corrispondono a `sha256`, la CLI prova questi in ordine. Le righe di licenza e SBOM indicano comunque `getURL`.',
    'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.':
        'Il checksum del tarball restituito da `getURL`, verificato al download. Le righe di licenza e SBOM e il blocco di provenienza di un pacchetto `-bin` lo prendono da qui, e un pacchetto che pubblica binari ne ha bisogno.',
    'Build system': 'Sistema di build',
    "`'cmake'` runs CMake's configure and build steps. `'configure'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.":
        "`'cmake'` esegue i passaggi di configurazione e di build di CMake. `'configure'` esegue `./configure && make`, per un progetto autotools, come fa [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl).",
    "With `buildType: 'configure'`: the configure script to run. OpenSSL's is `./Configure`, with a capital C.":
        "Con `buildType: 'configure'`: lo script di configurazione da eseguire. Quello di OpenSSL è `./Configure`, con la C maiuscola.",
    "With `buildType: 'configure'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.":
        "Con `buildType: 'configure'`: il passaggio make suddiviso in fasi, dove un solo `make` non basta, come OpenSSL richiede `make all` e poi `make install`.",
    'Tools and vendored copies': 'Strumenti e copie incluse (vendored)',
    'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).':
        'Solo in un pacchetto `-bin`: la mappa dei suoi strumenti. Da essa la build ricava gli shim dei comandi npm, `.npmignore`, `crossbind-bin.json` e lo strumento multicall, e scrive `crossbind.provenance` e la licenza composta in `package.json`. Il suo schema è in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).',
    "Third-party code the upstream compiles into the artifact, by platform, as GDAL's built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.":
        'Codice di terzi che il progetto upstream compila nell’artefatto, per piattaforma, come i codec integrati di GDAL. `crossbind licenses` ne ricava righe di avvisi e SBOM, con i testi delle licenze dall’albero dei sorgenti, che la build copia in `dist/licenses/<name>/`, così un pacchetto installato da npm li ha ancora.',
    'Configure step': 'Passaggio di configurazione',
    "Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target's dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `'so'` on Android and `'a'` elsewhere; and `buildPath` the target's build folder. Branch on `target.platform`, as `'wasm'`, `'android'` or `'ios'`, and on `target.runtime`, `'st'` or `'mt'`.":
        "Flag `-D` aggiuntivi di CMake, o argomenti di `configure`. `target` è il target della build, `{ platform, arch, runtime, … }`; `depPaths` i percorsi delle dipendenze di questo target, `depPaths.<libName>.header` e `.lib`; `ext` `'so'` su Android e `'a'` altrove; e `buildPath` la cartella di build del target. Distingui i casi in base a `target.platform`, come `'wasm'`, `'android'` o `'ios'`, e a `target.runtime`, `'st'` o `'mt'`.",
    'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.':
        'Variabili d’ambiente della build, come `CFLAGS`, `CXXFLAGS` e `LDFLAGS`, ciascuna una stringa `NAME=value`. Non `targetSpecs[].specs.env` di `crossbind.config.js`, che imposta l’ambiente in cui gira il codice.',
    'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.':
        'Librerie aggiunte alla riga di collegamento oltre a quelle collegate da `dependencies`. Raramente necessarie: la maggior parte delle librerie upstream dichiara le proprie.',
    'Changing the source': 'Modificare il sorgente',
    "Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL's wasm build gates a CPU intrinsic this way, curl's swaps in Emscripten's Fetch API, and SQLite's Android build fixes its Makefile.":
        'Modifica il sorgente estratto prima della configurazione: `regex` viene confrontata con i file indicati da `paths`, glob relativi a `state.config.paths.build`, e sostituita con `replacement`. La build wasm di GDAL disattiva così un intrinseco della CPU, quella di curl inserisce la Fetch API di Emscripten, e la build Android di SQLite corregge il suo Makefile.',
    "`replaceList` as a function, for a regex or a replacement made from the target and its dependencies' paths.":
        '`replaceList` come funzione, per una regex o una sostituzione ricavata dal target e dai percorsi delle sue dipendenze.',
    'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.':
        'Diff unificati rispetto al sorgente rilasciato, con percorsi relativi alla sua radice, applicati una volta con `git apply` prima di `replaceList`, quindi git deve essere nel `PATH`. Una patch che non si applica ferma la build, e aggiungerne, modificarne o rimuoverne una estrae di nuovo il sorgente e ricompila ogni target. `advisories` indica cosa corregge una patch, così il bot delle dipendenze smette di segnalare quegli avvisi di sicurezza per la release fissata. Una patch se ne va quando una release la include. zlib, jpegturbo ed expat portano così correzioni di sicurezza upstream.',
    'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.':
        'File copiati nella cartella di build prima della configurazione, ciascuno nei percorsi che elenca. GDAL aggiunge così un `.cpp` vuoto, che fa includere al linker file oggetto che altrimenti tralascerebbe.',
    'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.':
        'File distribuiti accanto agli artefatti compilati, ciascuno nei percorsi che elenca sotto la cartella di output. OpenSSL distribuisce così il suo bundle di CA.',
    Lifecycle: 'Ciclo di vita',
    'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.':
        'Modifica `state` una volta, dopo il caricamento della configurazione e prima della build di qualsiasi target. La maggior parte dei pacchetti non ne ha mai bisogno.',
    "Commands run before CMake's configure step, as an autotools project regenerates its configure script after `replaceList` changes it.":
        'Comandi eseguiti prima del passaggio di configurazione di CMake, come quando un progetto autotools rigenera il suo script configure dopo che `replaceList` lo ha modificato.',
    'How the CLI uses these hooks': 'Come la CLI usa questi hook',
    'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:':
        'Per ogni pacchetto di piattaforma (`-wasm`, `-android`, `-ios` e gli altri), la build:',
    "Reads the package's `nativeVersion` from `package.json`.":
        'Legge il `nativeVersion` del pacchetto da `package.json`.',
    'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.':
        'Chiama `getURL(version)` per popolare `state.config.paths.build`, poi ciascuno di `getMirrors(version)` a turno, finché un download fallisce o non corrisponde allo `sha256`.',
    "Builds it: with `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.":
        "Lo compila: con `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; con `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.",
    'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.':
        'Raccoglie gli artefatti (`.a`, `include/`, …) in `state.config.paths.output`.',
};
