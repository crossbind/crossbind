// The guide's "Migrating from cpp.js 1.x" page (src/guide/pages/migration.js) in Italian, keyed by its English.
export default {
    'Migrating from cpp.js 1.x': 'Migrazione da cpp.js 1.x',
    'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.':
        'Cosa è cambiato tra cpp.js 1.0.4 e crossbind 2.0: nomi, pacchetti, configurazione, CLI e API runtime, con i passaggi per migrare un progetto.',
    'crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](https://v1.crossbind.dev) stays online.':
        'crossbind è cpp.js con un nuovo nome, con lo stesso modello di import dei file di intestazione (header). Segui i passaggi nell’ordine; alla maggior parte dei progetti bastano i primi cinque. La [documentazione di cpp.js 1.x](https://v1.crossbind.dev) resta online.',
    'What was renamed': 'Cosa è stato rinominato',
    'cpp.js 1.x': 'cpp.js 1.x',
    'crossbind 2.x': 'crossbind 2.x',
    '`cpp.js`, the CLI and core': '`cpp.js`, la CLI e il core',
    '`@cpp.js/plugin-*`, the seven plugins': '`@cpp.js/plugin-*`, i sette plugin',
    '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))':
        '`crossbind()` da `crossbind`, un solo plugin per ogni bundler ([passaggio 4](#bundler))',
    '`@cpp.js/package-<name>`, every platform in one package':
        '`@cpp.js/package-<name>`, tutte le piattaforme in un solo pacchetto',
    '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`':
        '`@crossbind/extension-<name>`, diviso per piattaforma: `-wasm`, `-android`, `-ios`, `-wasi`',
    '`cppjs.build.js`, package authors only': '`cppjs.build.js`, solo per chi crea pacchetti',
    '`.cppjs/` cache directory': 'cartella della cache `.cppjs/`',
    '`~/.cppjs.json` system config': 'configurazione di sistema `~/.cppjs.json`',
    '`_CPPJS_DATA_PATH_` placeholder in `env`': 'segnaposto `_CPPJS_DATA_PATH_` in `env`',
    '`org.js.cpp.<name>` iOS bundle and framework identifiers':
        'identificatori di bundle e framework iOS `org.js.cpp.<name>`',
    '`bugra9/cpp.js` Docker image': 'immagine Docker `bugra9/cpp.js`',
    '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI':
        '`ghcr.io/crossbind/web` e `ghcr.io/crossbind/android`, fissate per digest nella CLI',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4, di gennaio 2025, è stata l’ultima versione 1.x. crossbind {release} è la versione attuale, sul tag npm `{tag}`; le [note di rilascio](/changelog/) coprono entrambe le linee.',
    'Coming from a cpp.js 2.0 beta?': 'Arrivi da una beta di cpp.js 2.0?',
    'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).':
        'Le beta 2.0 pubblicate come cpp.js avevano già la configurazione, la CLI e l’API runtime descritte qui; ti riguardano solo le ridenominazioni della tabella: nomi dei pacchetti, nome del file di configurazione, nome della CLI e identificatori nativi. L’ultima documentazione di cpp.js resta online su [cpp.js.org](https://cpp.js.org/).',
    '1. Requirements': '1. Requisiti',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.':
        'crossbind richiede **Node.js 24.20 o versioni successive**; cpp.js richiedeva la 18. Docker, CMake 3.28+ per il mobile e Xcode con CocoaPods per iOS restano invariati. Fino alla prima versione stabile, i pacchetti crossbind sono sul tag npm `{tag}`, quindi i comandi di installazione contengono `{suffix}`.',
    '2. Replace the packages': '2. Sostituire i pacchetti',
    'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.':
        'Un pacchetto 1.x conteneva insieme i binari web, Android e iOS. Una libreria 2.x è suddivisa per piattaforma: `-wasm` per il browser, Node.js e l’edge, `-android` e `-ios` per le app e React Native, `-wasi` per WASI. `crossbind add` installa il metapacchetto, `@crossbind/extension-gdal`, con la variante di ogni piattaforma che compili.',
    'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.':
        'Tutte le undici librerie 1.x (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP e zlib) sono pubblicate, accanto a librerie nuove; [Librerie](/extensions/#libraries) le elenca.',
    '3. Rename and update the config': '3. Rinominare e aggiornare la configurazione',
    'Rename `cppjs.config.js` to `crossbind.config.js`. Move project settings to the top level and list the extensions the project uses.':
        'Rinomina `cppjs.config.js` in `crossbind.config.js`. Sposta le impostazioni del progetto al livello superiore ed elenca le estensioni che il progetto usa.',
    '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.':
        '**Le librerie diventano estensioni.** `dependencies: [proj]` diventa `extensions: [proj()]`, importata da `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` la installa con i suoi pacchetti per le piattaforme che compili.',
    '**Per-platform settings move.** Select platforms and outputs in the project. Write data, environment and flags as functions when they vary by target.':
        '**Le impostazioni per piattaforma si spostano.** Seleziona piattaforme e output nel progetto. Scrivi dati, ambiente e flag come funzioni quando variano con il target.',
    'For the settings available in the new format, see [Configuration](/reference/config/crossbind-config/).':
        'Per le impostazioni disponibili nel nuovo formato, vedi [Configurazione](/reference/config/crossbind-config/).',
    '4. Swap the bundler plugin': '4. Sostituire il plugin del bundler',
    "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).":
        'Rollup, Webpack e Rspack accettano lo stesso `crossbind()` dove c’era il plugin di cpp.js; Webpack e Rspack eliminano anche le righe `getRule()` e `getDevServerConfig()` del plugin, perché `crossbind()` aggiunge entrambe le cose. La configurazione di Metro va dentro `crossbind(...)`, e un’app React Native installa `@crossbind/extension-react-native` e `@crossbind/extension-react-native-ios` al posto di `@cpp.js/plugin-react-native`. Vedi [Plugin per bundler](/reference/extension-options/tools/) e [React Native](/guide/react-native/#metro).',
    '5. Update the JavaScript': '5. Aggiornare il JavaScript',
    'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).':
        'Gli import dei file di intestazione mantengono i loro percorsi, con i nuovi nomi dei pacchetti per le librerie, come `@crossbind/extension-gdal/gdal.h`. `initNative()` accetta opzioni, a differenza di `initCppJs()`: modalità worker, archiviazione persistente, variabili d’ambiente ([API runtime](/reference/js/init-native/#options)).',
    'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:':
        'Le funzioni di supporto del modulo restituito mantengono i loro nomi: `toArray`, `toVector`, `getFileBytes`, `getFileList` e `autoMountFiles`. Due cose sono cambiate:',
    '`generateVirtualPath()` is now `getRandomPath()`.': '`generateVirtualPath()` ora è `getRandomPath()`.',
    'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.':
        'I file del browser non stanno più in `/virtual/`. Vengono montati in `/memfs/<app>/`, o in `/opfs/<app>/` con l’archiviazione persistente ([File](/guide/files/)). `autoMountFiles` restituisce i nuovi percorsi, quindi il codice che usa solo ciò che restituisce continua a funzionare; i percorsi `/virtual/...` scritti a mano no.',
    '`process.env.CROSSBIND_APP_PLATFORM`, from earlier 2.0 betas, is now `process.env.CROSSBIND_PLATFORM` ([Page and device](/reference/app/page/#the-device)): the build replaces only the new name.':
        '`process.env.CROSSBIND_APP_PLATFORM`, delle beta 2.0 precedenti, ora è `process.env.CROSSBIND_PLATFORM` ([Pagina e dispositivo](/reference/app/page/#the-device)): la build sostituisce solo il nuovo nome.',
    '6. CLI and output names': '6. CLI e nomi dell’output',
    'Run `crossbind build`. Use `-p` for platforms, `-a` for architectures, `-t` for threading (`st` or `mt`), `-o` for outputs and `-b` for the build type. For example, `crossbind build -p wasm -o node -t st` builds the single-threaded Node module.':
        'Esegui `crossbind build`. Usa `-p` per le piattaforme, `-a` per le architetture, `-t` per il threading (`st` o `mt`), `-o` per gli output e `-b` per il tipo di build. Per esempio, `crossbind build -p wasm -o node -t st` compila il modulo Node a thread singolo.',
    'Run `crossbind config` to inspect the settings, `crossbind config set NAME value` to change one or `crossbind config delete NAME` to remove it.':
        'Esegui `crossbind config` per vedere le impostazioni, `crossbind config set NAME value` per cambiarne una o `crossbind config delete NAME` per rimuoverla.',
    'With `CROSSBIND_RUNNER=docker-exec crossbind build` the container starts automatically. `crossbind docker-exec delete` removes the containers for the workspace and interrupts any builds still using them.':
        'Con `CROSSBIND_RUNNER=docker-exec crossbind build` il container si avvia automaticamente. `crossbind docker-exec delete` rimuove i container del workspace e interrompe le build che li stanno ancora usando.',
    'Earlier versions could save a default runner when you changed another setting. Crossbind reads `DOCKER_RUN`, `DOCKER_EXEC` and `LOCAL` in `~/.crossbind/config.json` as `docker`, `docker-exec` and `local` without rewriting the file. To save the new name, run `crossbind config set RUNNER docker`, for example. For `REMOTE`, choose `remote` for your own server or `cloud` for crossbind cloud. `CROSSBIND_RUNNER` takes precedence over the file and requires the new names.':
        'Le versioni precedenti potevano salvare un runner predefinito quando cambiavi un’altra impostazione. crossbind legge `DOCKER_RUN`, `DOCKER_EXEC` e `LOCAL` in `~/.crossbind/config.json` come `docker`, `docker-exec` e `local` senza riscrivere il file. Per salvare il nuovo nome, esegui per esempio `crossbind config set RUNNER docker`. Per `REMOTE`, scegli `remote` per il tuo server o `cloud` per crossbind cloud. `CROSSBIND_RUNNER` ha la precedenza sul file e richiede i nuovi nomi.',
    'New in 2.x.': 'Novità della 2.x.',
    '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.':
        '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: il target fa parte del nome del file.',
    '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`. Only a library writes it: an app keeps its own archive in `.crossbind/prebuilt/`, and a `dist/prebuilt/` an earlier version left in an app is no longer used, so delete it.':
        '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, per esempio `wasm-wasm32-mt-release` o `android-arm64-v8a-mt-release`. Solo una libreria scrive questa cartella: un’app tiene il proprio archivio in `.crossbind/prebuilt/`, e una `dist/prebuilt/` lasciata in un’app da una versione precedente non serve più, quindi eliminala.',
    'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.':
        'Uno script o un Cloudflare Worker che importa il modulo compilato per nome di file ha bisogno del nuovo percorso; [Node.js](/guide/node/) ed [Edge](/guide/edge/) mostrano i nomi attuali.',
    '7. Rebuild native apps': '7. Ricompilare le app native',
    'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.':
        'I framework iOS sono identificati come `dev.crossbind.<name>` invece di `org.js.cpp.<name>`. In un progetto React Native esegui di nuovo `pod install` e ricompila entrambe le piattaforme; il lato JavaScript non richiede altro oltre al passaggio 5.',
    'What you gain, optional': 'Cosa guadagni, facoltativo',
    '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.':
        '[Rust](/guide/rust/): import `.rs`, `cargo({ … })` e pacchetti `rust({ crate })`.',
    "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.":
        "[Eseguibili](/guide/executables/): build `platform: 'wasi'` e gli strumenti da riga di comando `-standalone-wasi`.",
    "[Threads and workers](/guide/threads/): `threading: 'mt'` and worker mode.":
        "[Thread e worker](/guide/threads/): `threading: 'mt'` e la modalità worker.",
    '[Files](/guide/files/): persistent OPFS storage in the browser.':
        '[File](/guide/files/): archiviazione OPFS persistente nel browser.',
    'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).':
        'Tipi TypeScript generati tramite `dts`, vedi [Configurazione](/reference/config/crossbind-config/).',
    Checklist: 'Elenco di controllo',
    'Node.js 24.20 or newer.': 'Node.js 24.20 o versioni successive.',
    'Packages swapped; one library variant per platform.':
        'Pacchetti sostituiti; una variante di libreria per piattaforma.',
    '`crossbind.config.js` renamed, dependency imports and target settings updated.':
        '`crossbind.config.js` rinominato, import delle dipendenze e impostazioni del target aggiornati.',
    'Bundler plugin import renamed.': 'Import del plugin del bundler rinominato.',
    '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.':
        '`initCppJs` è diventato `initNative`; nessun percorso `/virtual/` scritto a mano.',
    'Build scripts use the new CLI flags and output names.':
        'Gli script di build usano i nuovi flag della CLI e i nuovi nomi dell’output.',
    'Mobile: pods reinstalled, both apps rebuilt.': 'Mobile: pod reinstallati, entrambe le app ricompilate.',
    Versions: 'Versioni',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4, di gennaio 2025, è stata l’ultima versione 1.x. crossbind {release} è la versione attuale; le [note di rilascio](/changelog/) coprono entrambe le linee.',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.':
        'crossbind richiede **Node.js 24.20 o versioni successive**; cpp.js richiedeva la 18. Docker, CMake 3.28+ per il mobile e Xcode con CocoaPods per iOS restano invariati.',
};
